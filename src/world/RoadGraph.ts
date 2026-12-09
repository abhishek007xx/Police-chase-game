// Central persistent interconnected road network for the 6x6 km Shanghai neon city.
// Always resident in memory independently of streamed visual chunks.
// Supports straight arterials, smooth curved expressways/coastal highways,
// elevated river bridges, urban tunnels, T-junctions, alleys, and fast spatial queries,
// while preserving 100% API compatibility with existing PoliceAI, Director, and Game systems.

import { EXTENT, PITCH, LINES_HALF, ROAD_HALF } from '../core/Config';
import { hash01 } from '../utils/math';
import {
  CITY_START, CITY_DESTINATION, CITY_LANDMARKS,
  districtIdAt, isWaterAt, riverCenterX, riverHalfWidth,
} from './Districts';
import type {
  RoadNode, RoadNodeKind, RoadSegment, RoadCategory, RoadPoint, DistrictId,
} from '../types';

const CELL_SIZE = 150; // spatial grid cell size for fast O(1) segment/road queries

interface SegHit {
  seg: RoadSegment;
  x: number;
  z: number;
  y: number;
  heading: number;
  distSq: number;
  t: number; // 0..1 along polyline
}

export class RoadGraph {
  // Backward-compatible legacy grid hints (kept for any caller inspecting bounds)
  readonly n = LINES_HALF * 2 + 1;
  readonly half = LINES_HALF;

  nodes: RoadNode[] = [];
  segments: RoadSegment[] = [];
  startNodeId = 0;
  destinationNodeId = 0;
  totalRoadLengthMeters = 0;

  // Spatial hash buckets: cellKey -> segment indices + zero-GC query stamp + elevated fast-list
  private segGrid = new Map<number, number[]>();
  private nodeGrid = new Map<number, number[]>();
  private nodeLookup = new Map<string, number>();
  private edgeSet = new Set<string>();
  private segStamp = new Int32Array(0);
  private segStampGen = 0;
  private elevatedSegments: RoadSegment[] = [];
  private rand = Math.random;

  constructor() {
    this.buildShanghaiNetwork();
  }

  // ------------------------------------------------------------------
  // Deterministic 6x6 km interconnected Shanghai road network generator
  // Target: ~80-100 km of roads, 250-400+ intersections, 6 districts,
  // curved outer ring expressway, curved riverfront highways, 6 bridges,
  // 4 tunnels, downtown alleys, industrial shortcuts, and multiple escape routes.
  // ------------------------------------------------------------------
  private buildShanghaiNetwork(): void {
    const STEP = 360; // primary metropolitan arterial spacing (aligned with landmarks at odd 180m centers)
    const RING = 2760; // grand outer ring expressway coordinate

    // 1. Primary arterial coordinate bands
    // Note: x = -720 sits inside the curved Huangpu River channel, so East/West banks sit at x = -1080 and x = -360
    const xs = [-2520, -2160, -1800, -1440, -1080, -360, 0, 360, 720, 1080, 1440, 1800, 2160, 2520];
    const zs = [-2520, -2160, -1800, -1440, -1080, -720, -360, 0, 360, 720, 1080, 1440, 1800, 2160, 2520];

    const gridNode = new Map<string, number>();
    const gKey = (ix: number, iz: number) => `${ix},${iz}`;

    // Create primary intersection nodes (skipping Northern Harbor Bay water)
    for (let ix = 0; ix < xs.length; ix++) {
      for (let iz = 0; iz < zs.length; iz++) {
        const x = xs[ix], z = zs[iz];
        if (isWaterAt(x, z, 28)) continue;
        // Sculpt organic T-junctions & open plazas in outer edges (never drop start/dest/major corridors)
        const isStart = x === CITY_START.x && z === CITY_START.z;
        const isDest = x === CITY_DESTINATION.x && z === CITY_DESTINATION.z;
        const isMajorAxis = x === 0 || z === 0 || x === -1800 || x === 1080 || x === 1440 || x === 1800 || x === 2160 || z === -2160 || z === -360 || z === 360 || z === 1440 || z === 1800 || z === 2160;
        if (!isStart && !isDest && !isMajorAxis && hash01(ix * 47 + iz * 89 + 11) < 0.06) {
          continue;
        }
        const kind: RoadNodeKind = isStart ? 'start' : isDest ? 'gate' : '4way';
        const id = this.addNode(x, z, 0, kind);
        gridNode.set(gKey(ix, iz), id);
        if (isStart) this.startNodeId = id;
        if (isDest) this.destinationNodeId = id;
      }
    }

    // 2. Connect East-West primary corridors (including 6 elevated Huangpu River Bridges!)
    const bridgeZs = new Set([-2160, -1440, -720, 0, 720, 1440, 2160]);
    const tunnelEW = new Set<string>([
      '0,-360',    // Financial District central underpass (x: 0..360, z: -360)
      '0,1440',    // Expressway District underpass (x: 0..360, z: 1440)
      '1440,360',  // Industrial freight underpass (x: 1440..1800, z: 360)
      '1440,1800', // Lockdown security approach underpass (x: 1440..1800, z: 1800)
    ]);
    const tunnelNS = new Set<string>([
      '-1800,-1800', // Neon Downtown grand boulevard underpass right north of Start!
      '360,0',       // Financial Core N-S underpass
      '-1800,1080',  // Waterfront coastal boulevard underpass
      '1800,-1080',  // Industrial refinery underpass
    ]);

    for (let iz = 0; iz < zs.length; iz++) {
      const z = zs[iz];
      for (let ix = 0; ix < xs.length - 1; ix++) {
        const a = gridNode.get(gKey(ix, iz));
        const b = gridNode.get(gKey(ix + 1, iz));
        if (a === undefined || b === undefined) continue;

        const x0 = xs[ix], x1 = xs[ix + 1];
        const crossesRiver = x0 === -1080 && x1 === -360;

        if (crossesRiver) {
          // Only bridge at designated modern river bridge crossings (7 scenic bridges across the 6km river!)
          if (!bridgeZs.has(z)) continue;
          this.nodes[a].kind = 'bridge_head';
          this.nodes[b].kind = 'bridge_head';
          this.addBridgeSegment(a, b, 11.0, 26, 6);
          continue;
        }

        // Skip some secondary cross-links in Industrial/Waterfront to create organic T-junctions & loops
        const d = districtIdAt((x0 + x1) * 0.5, z);
        const keepEssential = z === -2160 || z === -1440 || z === 0 || z === 1440 || z === 2160 || z === -2520 || z === 2520;
        if (!keepEssential && (d === 'industrial' || d === 'waterfront') && hash01(ix * 29 + iz * 71) < 0.22) {
          continue;
        }

        const isTun = tunnelEW.has(`${x0},${z}`);
        const cat = isTun ? 'tunnel' : this.categoryForCorridor(d, true, x0, z);
        const { width, lanes } = this.roadSpecs(cat);
        if (isTun) {
          this.nodes[a].kind = 'tunnel_portal';
          this.nodes[b].kind = 'tunnel_portal';
        }
        this.addStraightSegment(a, b, cat, width, lanes, 0, false, isTun);
      }
    }

    // 3. Connect North-South primary corridors
    for (let ix = 0; ix < xs.length; ix++) {
      const x = xs[ix];
      for (let iz = 0; iz < zs.length - 1; iz++) {
        const a = gridNode.get(gKey(ix, iz));
        const b = gridNode.get(gKey(ix, iz + 1));
        if (a === undefined || b === undefined) continue;

        const z0 = zs[iz], z1 = zs[iz + 1];
        const d = districtIdAt(x, (z0 + z1) * 0.5);
        const keepEssential = x === -2520 || x === -1800 || x === -1080 || x === -360 || x === 0 || x === 1080 || x === 1800 || x === 2160 || x === 2520;
        if (!keepEssential && d === 'industrial' && hash01(ix * 61 + iz * 19 + 5) < 0.24) {
          continue;
        }

        const isTunNS = tunnelNS.has(`${x},${z0}`);
        const cat = isTunNS ? 'tunnel' : this.categoryForCorridor(d, false, x, z0);
        const { width, lanes } = this.roadSpecs(cat);
        if (isTunNS) {
          this.nodes[a].kind = 'tunnel_portal';
          this.nodes[b].kind = 'tunnel_portal';
        }
        this.addStraightSegment(a, b, cat, width, lanes, 0, false, isTunNS);
      }
    }

    // 4. CURVED WATERFRONT & RIVERFRONT SCENIC HIGHWAYS (The Bund West + Pudong Riverside East!)
    // Hug the sweeping S-curve of the Huangpu River and tie cleanly into every bridge head!
    const buildRiverbankHighway = (side: -1 | 1) => {
      const bankNodes: number[] = [];
      for (let iz = 1; iz <= zs.length - 2; iz++) {
        const z = zs[iz];
        if (side === -1 && z > 2160) continue;
        const offset = riverHalfWidth(z) + 52;
        const rx = riverCenterX(z) + side * offset;
        if (isWaterAt(rx, z, 10)) continue;
        const nid = this.addNode(rx, z, 0, 'curve');
        bankNodes.push(nid);
        // Connect bank node to nearest primary parallel road on that side
        const anchorIx = side === -1 ? 4 : 5; // x=-1080 (west) or x=-360 (east)
        const anchorId = gridNode.get(gKey(anchorIx, iz));
        if (anchorId !== undefined && Math.hypot(this.nodes[anchorId].x - rx, this.nodes[anchorId].z - z) > 45) {
          this.addStraightSegment(anchorId, nid, 'coastal', 22, 4, 0, false, false);
        }
      }
      for (let i = 0; i < bankNodes.length - 1; i++) {
        const a = bankNodes[i], b = bankNodes[i + 1];
        const na = this.nodes[a], nb = this.nodes[b];
        const pts: RoadPoint[] = [];
        const SUB = 6;
        for (let s = 0; s <= SUB; s++) {
          const t = s / SUB;
          const pz = na.z + (nb.z - na.z) * t;
          const px = s === 0 ? na.x : s === SUB ? nb.x : riverCenterX(pz) + side * (riverHalfWidth(pz) + 52);
          pts.push({ x: px, z: pz, y: 0 });
        }
        this.addPolylineSegment(a, b, pts, 'coastal', 24, 6, 0, false, false);
      }
    };
    buildRiverbankHighway(-1); // West Bund Waterfront Coastal Highway
    buildRiverbankHighway(1);  // East Pudong Riverside Promenade

    // 5. GRAND CURVED OUTER RING EXPRESSWAY (sweeping 8-lane highway perimeter with rounded corners!)
    this.buildOuterRingExpressway(RING, gridNode, xs, zs, STEP);

    // 6. EXPRESSWAY DISTRICT SWEEPING S-CURVES & INTERCHANGE LOOPS (District D)
    const expPairs: [number, number, number, number, number][] = [
      // [ix0, iz0, ix1, iz1, curveBow]
      [5, 11, 7, 13, 95],   // sweeping NW-to-NE interchange arc
      [7, 13, 10, 12, -85], // high-speed arc plunging toward Lockdown Zone
      [8, 10, 10, 12, 70],  // Financial -> Lockdown express diagonal bypass
      [4, 10, 6, 12, -65],  // Waterfront -> Expressway sweeping arc
    ];
    for (const [ix0, iz0, ix1, iz1, bow] of expPairs) {
      const a = gridNode.get(gKey(ix0, iz0));
      const b = gridNode.get(gKey(ix1, iz1));
      if (a === undefined || b === undefined) continue;
      // Avoid crossing water unless bridge
      const na = this.nodes[a], nb = this.nodes[b];
      const mx = (na.x + nb.x) * 0.5;
      const mz = (na.z + nb.z) * 0.5;
      const dx = nb.x - na.x, dz = nb.z - na.z;
      const len = Math.hypot(dx, dz) || 1;
      const cx = mx + (-dz / len) * bow;
      const cz = mz + (dx / len) * bow;
      const crossesW = isWaterAt(mx, mz, 12) || isWaterAt(cx, cz, 12);
      if (crossesW) continue;
      this.nodes[a].kind = 'interchange';
      this.nodes[b].kind = 'interchange';
      // Elevated multi-level expressway flyover (8.8m deck clearance over crossing city avenues!)
      this.addCurvedSegment(a, b, cx, cz, 'expressway', 26, 6, 12, 8.8);
    }

    // 7. DENSE NEON DOWNTOWN STREETS & ALLEY SHORTCUTS (District B) + INDUSTRIAL SHORTCUTS (District C)
    // Adds mid-block 180m connecting streets & alleys creating T-junctions & intense getaway routes!
    this.buildDistrictSubStreets(gridNode, xs, zs);

    // 8. FINAL LOCKDOWN ZONE FORTIFIED DIAGONAL APPROACHES (District F)
    const lockApproaches: [number, number, number, number][] = [
      [10, 11, 12, 13], // SW Financial/Industrial approach -> Escape Gate
      [9, 13, 12, 13],  // West Expressway direct security highway
    ];
    for (const [ix0, iz0, ix1, iz1] of lockApproaches) {
      const a = gridNode.get(gKey(ix0, iz0));
      const b = gridNode.get(gKey(ix1, iz1));
      if (a !== undefined && b !== undefined && !this.hasEdge(a, b)) {
        const na = this.nodes[a], nb = this.nodes[b];
        this.addCurvedSegment(
          a, b,
          (na.x + nb.x) * 0.5 + 40,
          (na.z + nb.z) * 0.5 - 40,
          'security', 24, 6, 10, 8.5
        );
      }
    }

    // 9. Classify node kinds accurately (T-junction vs 4-way vs curve) & populate connectedSegments
    this.finalizeGraphMetadata();
  }

  private buildOuterRingExpressway(
    R: number,
    gridNode: Map<string, number>,
    xs: number[],
    zs: number[],
    _step: number
  ): void {
    const C = 2520; // corner tangent point where straight legs meet sweeping 240m-radius corner arcs
    // 8 corner-tangent anchor nodes + mid-leg interchange ramps tying straight into the city!
    const southPts: [number, number][] = [[-C, -R], [-1800, -R], [-360, -R], [1080, -R], [C, -R]];
    const eastPts: [number, number][]  = [[R, -C], [R, -1080], [R, 0], [R, 1080], [R, C]];
    const northPts: [number, number][] = [[C, R], [1080, R], [0, R], [-1080, R], [-C, R]];
    const westPts: [number, number][]  = [[-R, C], [-R, 1080], [-R, 0], [-R, -1080], [-R, -C]];

    const mkChain = (pts: [number, number][]): number[] => {
      const ids: number[] = [];
      for (const [x, z] of pts) {
        if (isWaterAt(x, z, 20)) continue;
        ids.push(this.addNode(x, z, 0, 'interchange'));
      }
      for (let i = 0; i < ids.length - 1; i++) {
        const a = ids[i], b = ids[i + 1];
        const na = this.nodes[a], nb = this.nodes[b];
        const crossesW = isWaterAt((na.x + nb.x) * 0.5, (na.z + nb.z) * 0.5, 25);
        if (crossesW) {
          this.addBridgeSegment(a, b, 11.0, 28, 8);
        } else {
          this.addStraightSegment(a, b, 'expressway', 30, 8, 0, false, false);
        }
      }
      return ids;
    };

    const sIds = mkChain(southPts);
    const eIds = mkChain(eastPts);
    const nIds = mkChain(northPts);
    const wIds = mkChain(westPts);

    // Connect 4 sweeping curved expressway corners (smooth quadratic curves!)
    const corners: [number, number, number, number][] = [
      [sIds[sIds.length - 1], eIds[0], R, -R], // SE corner curve
      [eIds[eIds.length - 1], nIds[0], R, R],  // NE corner curve (Lockdown bypass!)
      [nIds[nIds.length - 1], wIds[0], -R, R], // NW corner curve (Waterfront coastal sweep!)
      [wIds[wIds.length - 1], sIds[0], -R, -R], // SW corner curve (Start area ramp!)
    ];
    for (const [a, b, cx, cz] of corners) {
      if (a === undefined || b === undefined) continue;
      if (isWaterAt(cx, cz, 12)) {
        // Coastal bridge curve over northern harbor bay edge
        this.addCurvedSegment(a, b, cx, cz, 'bridge', 26, 6, 8, 9.5);
      } else {
        this.addCurvedSegment(a, b, cx, cz, 'expressway', 30, 8, 8);
      }
    }

    // Connect outer ring expressway interchange nodes to adjacent inner primary arterials!
    const allRing = [...sIds, ...eIds, ...nIds, ...wIds];
    for (const rid of allRing) {
      const rn = this.nodes[rid];
      // Find closest primary grid node within 320m
      let bestId = -1, bestD = 320;
      for (let ix = 0; ix < xs.length; ix++) {
        for (let iz = 0; iz < zs.length; iz++) {
          const gid = gridNode.get(`${ix},${iz}`);
          if (gid === undefined) continue;
          const gn = this.nodes[gid];
          const d = Math.hypot(gn.x - rn.x, gn.z - rn.z);
          if (d > 40 && d < bestD && !isWaterAt((gn.x + rn.x) * 0.5, (gn.z + rn.z) * 0.5, 16)) {
            bestD = d;
            bestId = gid;
          }
        }
      }
      if (bestId !== -1 && !this.hasEdge(rid, bestId)) {
        this.addStraightSegment(rid, bestId, 'expressway', 24, 6, 0, false, false);
      }
    }
  }

  private buildDistrictSubStreets(
    gridNode: Map<string, number>,
    xs: number[],
    zs: number[]
  ): void {
    const nearLandmark = (x: number, z: number): boolean => {
      for (const lm of CITY_LANDMARKS) {
        if (Math.hypot(x - lm.x, z - lm.z) < 115) return true;
      }
      return false;
    };

    // Add mid-block connecting streets & narrow neon alleys in Neon Downtown (District B)
    // and service shortcut roads in Industrial (District C) and Financial (District A)
    for (let ix = 0; ix < xs.length - 1; ix++) {
      const x0 = xs[ix], x1 = xs[ix + 1];
      if (x1 - x0 !== 360) continue; // skip river jump
      for (let iz = 0; iz < zs.length - 1; iz++) {
        const z0 = zs[iz], z1 = zs[iz + 1];
        const mx = (x0 + x1) * 0.5;
        const mz = (z0 + z1) * 0.5;
        if (isWaterAt(mx, mz, 35) || nearLandmark(mx, mz)) continue;

        const d = districtIdAt(mx, mz);
        const h = hash01(ix * 131 + iz * 53 + 19);

        // Neon Downtown gets dense streets & neon alleys (~55% of blocks have cut-throughs)
        // Industrial gets service shortcuts (~35%)
        // Financial gets select mid-block plazas/streets (~22%)
        const chance = d === 'downtown' ? 0.56 : d === 'industrial' ? 0.34 : d === 'financial' ? 0.22 : 0.12;
        if (h > chance) continue;

        const bl = gridNode.get(`${ix},${iz}`);
        const br = gridNode.get(`${ix + 1},${iz}`);
        const tl = gridNode.get(`${ix},${iz + 1}`);
        const tr = gridNode.get(`${ix + 1},${iz + 1}`);
        if (bl === undefined || br === undefined || tl === undefined || tr === undefined) continue;

        const horizontal = hash01(ix * 17 + iz * 97) < 0.5;
        const isAlley = d === 'downtown' ? h < 0.24 : d === 'industrial' ? h < 0.18 : false;
        const cat: RoadCategory = isAlley ? 'alley' : 'street';
        const { width, lanes } = this.roadSpecs(cat);

        if (horizontal) {
          // T-junction midpoint nodes on left & right block edges — split existing parent edge cleanly (zero overlap!)
          const nL = this.addNode(x0, mz, 0, 't');
          const nR = this.addNode(x1, mz, 0, 't');
          this.addStraightSegment(nL, nR, cat, width, lanes, 0, false, false);
          this.splitEdgeWithMid(bl, tl, nL);
          this.splitEdgeWithMid(br, tr, nR);
        } else {
          // T-junction midpoint nodes on bottom & top block edges — split existing parent edge cleanly (zero overlap!)
          const nB = this.addNode(mx, z0, 0, 't');
          const nT = this.addNode(mx, z1, 0, 't');
          this.addStraightSegment(nB, nT, cat, width, lanes, 0, false, false);
          this.splitEdgeWithMid(bl, br, nB);
          this.splitEdgeWithMid(tl, tr, nT);
        }
      }
    }
  }

  private categoryForCorridor(d: DistrictId, alongX: boolean, x: number, z: number): RoadCategory {
    if (d === 'lockdown') return 'security';
    if (d === 'expressway') return 'expressway';
    if (d === 'waterfront') return 'coastal';
    if (d === 'financial') return (x === 0 || z === 0 || x === 360 || z === 360) ? 'boulevard' : 'avenue';
    if (d === 'industrial') return 'avenue';
    // Neon Downtown: wide central spine (-1800, -1440, z=-2160/-1440) + commercial streets
    if ((!alongX && (x === -1800 || x === -1440)) || (alongX && (z === -2160 || z === -1080))) return 'boulevard';
    return 'street';
  }

  private roadSpecs(cat: RoadCategory): { width: number; lanes: number } {
    switch (cat) {
      case 'expressway': return { width: 30, lanes: 8 };
      case 'boulevard':  return { width: 28, lanes: 6 };
      case 'security':   return { width: 26, lanes: 6 };
      case 'bridge':     return { width: 26, lanes: 6 };
      case 'coastal':    return { width: 24, lanes: 6 };
      case 'tunnel':     return { width: 24, lanes: 4 };
      case 'avenue':     return { width: 23, lanes: 4 };
      case 'street':     return { width: 19, lanes: 4 };
      case 'alley':      return { width: 14, lanes: 2 };
    }
  }

  private addNode(x: number, z: number, y: number, kind: RoadNodeKind): number {
    const key = `${Math.round(x * 0.5)},${Math.round(z * 0.5)}`;
    const existing = this.nodeLookup.get(key);
    if (existing !== undefined) return existing;
    const id = this.nodes.length;
    this.nodes.push({
      id, x, z, y, kind,
      district: districtIdAt(x, z),
      neighbors: [],
      segmentIds: [],
    });
    this.nodeLookup.set(key, id);
    const ck = this.cellKey(Math.floor(x / CELL_SIZE), Math.floor(z / CELL_SIZE));
    let bucket = this.nodeGrid.get(ck);
    if (!bucket) { bucket = []; this.nodeGrid.set(ck, bucket); }
    bucket.push(id);
    return id;
  }

  private hasEdge(a: number, b: number): boolean {
    const lo = Math.min(a, b), hi = Math.max(a, b);
    return this.edgeSet.has(`${lo}-${hi}`);
  }

  private addStraightSegment(
    a: number, b: number, category: RoadCategory, width: number, lanes: number,
    elevation = 0, isBridge = false, isTunnel = false
  ): number {
    const na = this.nodes[a], nb = this.nodes[b];
    return this.addPolylineSegment(
      a, b,
      [{ x: na.x, z: na.z, y: na.y }, { x: nb.x, z: nb.z, y: nb.y }],
      category, width, lanes, elevation, isBridge, isTunnel
    );
  }

  private addBridgeSegment(a: number, b: number, deckY: number, width: number, lanes: number): number {
    const na = this.nodes[a], nb = this.nodes[b];
    const pts: RoadPoint[] = [];
    const SUB = 12;
    for (let i = 0; i <= SUB; i++) {
      const t = i / SUB;
      const x = na.x + (nb.x - na.x) * t;
      const z = na.z + (nb.z - na.z) * t;
      // Smooth ramp-up (0..0.24), flat high deck over river (0.24..0.76), smooth ramp-down (0.76..1.0)
      let y = deckY;
      if (t < 0.24) {
        const u = t / 0.24;
        y = deckY * (u * u * (3 - 2 * u));
      } else if (t > 0.76) {
        const u = (1 - t) / 0.24;
        y = deckY * (u * u * (3 - 2 * u));
      }
      pts.push({ x, z, y });
    }
    return this.addPolylineSegment(a, b, pts, 'bridge', width, lanes, deckY, true, false);
  }

  private addCurvedSegment(
    a: number, b: number, cx: number, cz: number,
    category: RoadCategory, width: number, lanes: number, steps = 8, bridgePeakY = 0
  ): number {
    const na = this.nodes[a], nb = this.nodes[b];
    const pts: RoadPoint[] = [];
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const omt = 1 - t;
      const x = omt * omt * na.x + 2 * omt * t * cx + t * t * nb.x;
      const z = omt * omt * na.z + 2 * omt * t * cz + t * t * nb.z;
      let y = 0;
      if (bridgePeakY > 0) {
        // Smooth ramped ascent (0..0.22), full-clearance elevated flyover plateau (0.22..0.78), smooth descent
        if (t < 0.22) {
          const u = t / 0.22;
          y = bridgePeakY * (u * u * (3 - 2 * u));
        } else if (t > 0.78) {
          const u = (1 - t) / 0.22;
          y = bridgePeakY * (u * u * (3 - 2 * u));
        } else {
          y = bridgePeakY;
        }
      }
      pts.push({ x, z, y });
    }
    return this.addPolylineSegment(
      a, b, pts, category, width, lanes, bridgePeakY, bridgePeakY > 0, false
    );
  }

  private addPolylineSegment(
    a: number, b: number, points: RoadPoint[], category: RoadCategory,
    width: number, lanes: number, elevation: number, isBridge: boolean, isTunnel: boolean
  ): number {
    if (a === b || this.hasEdge(a, b)) return -1;
    const lo = Math.min(a, b), hi = Math.max(a, b);
    this.edgeSet.add(`${lo}-${hi}`);

    let length = 0;
    let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
    for (let i = 0; i < points.length; i++) {
      const p = points[i];
      if (p.x < minX) minX = p.x;
      if (p.x > maxX) maxX = p.x;
      if (p.z < minZ) minZ = p.z;
      if (p.z > maxZ) maxZ = p.z;
      if (i > 0) {
        const prev = points[i - 1];
        length += Math.hypot(p.x - prev.x, p.z - prev.z);
      }
    }
    const pad = width * 0.65;
    minX -= pad; maxX += pad; minZ -= pad; maxZ += pad;

    const mid = points[Math.floor(points.length / 2)];
    const id = this.segments.length;
    const seg: RoadSegment = {
      id,
      startNode: a,
      endNode: b,
      connectedSegments: [],
      points,
      length,
      lanes,
      width,
      category,
      oneWay: false,
      elevation,
      district: districtIdAt(mid.x, mid.z),
      isBridge,
      isTunnel,
      minX, maxX, minZ, maxZ,
    };
    this.segments.push(seg);
    this.totalRoadLengthMeters += length;

    const na = this.nodes[a], nb = this.nodes[b];
    na.neighbors.push(b);
    nb.neighbors.push(a);
    na.segmentIds.push(id);
    nb.segmentIds.push(id);

    // Register in spatial grid
    const cx0 = Math.floor(minX / CELL_SIZE);
    const cx1 = Math.floor(maxX / CELL_SIZE);
    const cz0 = Math.floor(minZ / CELL_SIZE);
    const cz1 = Math.floor(maxZ / CELL_SIZE);
    for (let cx = cx0; cx <= cx1; cx++) {
      for (let cz = cz0; cz <= cz1; cz++) {
        const key = this.cellKey(cx, cz);
        let list = this.segGrid.get(key);
        if (!list) { list = []; this.segGrid.set(key, list); }
        list.push(id);
      }
    }
    return id;
  }

  private splitEdgeWithMid(a: number, b: number, mid: number): void {
    const existing = this.findSegmentBetween(a, b);
    const cat: RoadCategory = existing ? existing.category : 'street';
    const width = existing ? existing.width : 20;
    const lanes = existing ? existing.lanes : 4;
    if (existing && !existing.isBridge && !existing.isTunnel) {
      this.removeSegment(existing.id);
    }
    if (!this.hasEdge(a, mid)) this.addStraightSegment(a, mid, cat, width, lanes, 0, false, false);
    if (!this.hasEdge(mid, b)) this.addStraightSegment(mid, b, cat, width, lanes, 0, false, false);
  }

  private removeSegment(segId: number): void {
    const seg = this.segments[segId];
    if (!seg || seg.length <= 0) return;
    const a = seg.startNode, b = seg.endNode;
    const lo = Math.min(a, b), hi = Math.max(a, b);
    this.edgeSet.delete(`${lo}-${hi}`);
    this.totalRoadLengthMeters -= seg.length;

    const na = this.nodes[a], nb = this.nodes[b];
    na.neighbors = na.neighbors.filter(n => n !== b);
    nb.neighbors = nb.neighbors.filter(n => n !== a);
    na.segmentIds = na.segmentIds.filter(s => s !== segId);
    nb.segmentIds = nb.segmentIds.filter(s => s !== segId);

    // Mark dead; compacted in finalizeGraphMetadata()
    seg.length = 0;
    seg.points = [];
  }

  private finalizeGraphMetadata(): void {
    // Compact out any split/removed segments and rebuild clean spatial grid
    const alive = this.segments.filter(s => s.length > 0 && s.points.length >= 2);
    this.segments = [];
    this.segGrid.clear();
    this.totalRoadLengthMeters = 0;
    for (const nd of this.nodes) { nd.segmentIds.length = 0; nd.neighbors.length = 0; }

    for (let i = 0; i < alive.length; i++) {
      const s = alive[i];
      s.id = i;
      this.segments.push(s);
      this.totalRoadLengthMeters += s.length;
      const na = this.nodes[s.startNode], nb = this.nodes[s.endNode];
      if (!na.neighbors.includes(s.endNode)) na.neighbors.push(s.endNode);
      if (!nb.neighbors.includes(s.startNode)) nb.neighbors.push(s.startNode);
      na.segmentIds.push(i);
      nb.segmentIds.push(i);

      const cx0 = Math.floor(s.minX / CELL_SIZE);
      const cx1 = Math.floor(s.maxX / CELL_SIZE);
      const cz0 = Math.floor(s.minZ / CELL_SIZE);
      const cz1 = Math.floor(s.maxZ / CELL_SIZE);
      for (let cx = cx0; cx <= cx1; cx++) {
        for (let cz = cz0; cz <= cz1; cz++) {
          const key = this.cellKey(cx, cz);
          let list = this.segGrid.get(key);
          if (!list) { list = []; this.segGrid.set(key, list); }
          list.push(i);
        }
      }
    }

    // Populate connectedSegments on each segment + refine intersection node kinds
    for (let i = 0; i < this.nodes.length; i++) {
      const nd = this.nodes[i];
      if (nd.kind === '4way') {
        if (nd.neighbors.length === 3) nd.kind = 't';
        else if (nd.neighbors.length <= 2) nd.kind = 'curve';
      }
    }
    for (let i = 0; i < this.segments.length; i++) {
      const seg = this.segments[i];
      const conn = new Set<number>();
      for (const sid of this.nodes[seg.startNode].segmentIds) if (sid !== seg.id) conn.add(sid);
      for (const sid of this.nodes[seg.endNode].segmentIds) if (sid !== seg.id) conn.add(sid);
      seg.connectedSegments = Array.from(conn);
    }
    this.segStamp = new Int32Array(this.segments.length);
    this.segStampGen = 0;
    this.elevatedSegments = this.segments.filter(s => s.isBridge || s.elevation > 0.1);
  }

  private cellKey(cx: number, cz: number): number {
    return ((cx + 512) << 12) ^ (cz + 512);
  }

  // ------------------------------------------------------------------
  // Spatial queries (fast O(1) lookups across the full 6x6 km road network)
  // ------------------------------------------------------------------
  querySegmentsInBounds(minX: number, maxX: number, minZ: number, maxZ: number, out: RoadSegment[] = []): RoadSegment[] {
    out.length = 0;
    if (this.segStamp.length < this.segments.length) {
      this.segStamp = new Int32Array(this.segments.length);
    }
    const gen = ++this.segStampGen;
    const cx0 = Math.floor(minX / CELL_SIZE);
    const cx1 = Math.floor(maxX / CELL_SIZE);
    const cz0 = Math.floor(minZ / CELL_SIZE);
    const cz1 = Math.floor(maxZ / CELL_SIZE);
    for (let cx = cx0; cx <= cx1; cx++) {
      for (let cz = cz0; cz <= cz1; cz++) {
        const list = this.segGrid.get(this.cellKey(cx, cz));
        if (!list) continue;
        for (let i = 0; i < list.length; i++) {
          const sid = list[i];
          if (this.segStamp[sid] === gen) continue;
          this.segStamp[sid] = gen;
          const s = this.segments[sid];
          if (s.maxX < minX || s.minX > maxX || s.maxZ < minZ || s.minZ > maxZ) continue;
          out.push(s);
        }
      }
    }
    return out;
  }

  nearestSegmentHit(x: number, z: number, searchRadius = 260): SegHit | null {
    const cx0 = Math.floor((x - searchRadius) / CELL_SIZE);
    const cx1 = Math.floor((x + searchRadius) / CELL_SIZE);
    const cz0 = Math.floor((z - searchRadius) / CELL_SIZE);
    const cz1 = Math.floor((z + searchRadius) / CELL_SIZE);

    let best: SegHit | null = null;
    let bestD2 = searchRadius * searchRadius;

    for (let cx = cx0; cx <= cx1; cx++) {
      for (let cz = cz0; cz <= cz1; cz++) {
        const list = this.segGrid.get(this.cellKey(cx, cz));
        if (!list) continue;
        for (let i = 0; i < list.length; i++) {
          const seg = this.segments[list[i]];
          if (x < seg.minX - searchRadius || x > seg.maxX + searchRadius || z < seg.minZ - searchRadius || z > seg.maxZ + searchRadius) continue;
          const pts = seg.points;
          for (let k = 0; k < pts.length - 1; k++) {
            const p0 = pts[k], p1 = pts[k + 1];
            const vx = p1.x - p0.x, vz = p1.z - p0.z;
            const len2 = vx * vx + vz * vz;
            if (len2 < 1e-4) continue;
            const u = Math.max(0, Math.min(1, ((x - p0.x) * vx + (z - p0.z) * vz) / len2));
            const px = p0.x + vx * u;
            const pz = p0.z + vz * u;
            const d2 = (x - px) * (x - px) + (z - pz) * (z - pz);
            if (d2 < bestD2) {
              bestD2 = d2;
              const py = p0.y + (p1.y - p0.y) * u;
              const heading = Math.atan2(vx, vz);
              best = { seg, x: px, z: pz, y: py, heading, distSq: d2, t: (k + u) / (pts.length - 1) };
            }
          }
        }
      }
    }
    return best;
  }

  // Distance from point (x, z) to nearest road edge (< 0 means inside asphalt, > 0 means outside road edge)
  clearanceFromRoads(x: number, z: number, searchRadius = 80): number {
    const cx0 = Math.floor((x - searchRadius) / CELL_SIZE);
    const cx1 = Math.floor((x + searchRadius) / CELL_SIZE);
    const cz0 = Math.floor((z - searchRadius) / CELL_SIZE);
    const cz1 = Math.floor((z + searchRadius) / CELL_SIZE);

    let minClear = searchRadius;
    for (let cx = cx0; cx <= cx1; cx++) {
      for (let cz = cz0; cz <= cz1; cz++) {
        const list = this.segGrid.get(this.cellKey(cx, cz));
        if (!list) continue;
        for (let i = 0; i < list.length; i++) {
          const seg = this.segments[list[i]];
          if (x < seg.minX - minClear || x > seg.maxX + minClear || z < seg.minZ - minClear || z > seg.maxZ + minClear) continue;
          const pts = seg.points;
          const hw = seg.width * 0.5;
          for (let k = 0; k < pts.length - 1; k++) {
            const p0 = pts[k], p1 = pts[k + 1];
            const vx = p1.x - p0.x, vz = p1.z - p0.z;
            const len2 = vx * vx + vz * vz;
            if (len2 < 1e-4) continue;
            const u = Math.max(0, Math.min(1, ((x - p0.x) * vx + (z - p0.z) * vz) / len2));
            const px = p0.x + vx * u;
            const pz = p0.z + vz * u;
            const clear = Math.hypot(x - px, z - pz) - hw;
            if (clear < minClear) minClear = clear;
          }
        }
      }
    }
    return minClear;
  }

  // Zero-GC O(14) elevation lookup across only elevated bridges & multi-level expressway flyovers!
  // Respects currentY so cars driving underneath an 8.8m flyover stay on the lower road (y=0),
  // while cars climbing the ramp stay smoothly locked to the upper deck!
  bridgeElevationAt(x: number, z: number, currentY?: number): number {
    let bestY = 0;
    const list = this.elevatedSegments;
    for (let i = 0; i < list.length; i++) {
      const seg = list[i];
      if (x < seg.minX - 4 || x > seg.maxX + 4 || z < seg.minZ - 4 || z > seg.maxZ + 4) continue;
      const hw = seg.width * 0.5 + 1.2;
      const hw2 = hw * hw;
      const pts = seg.points;
      for (let k = 0; k < pts.length - 1; k++) {
        const p0 = pts[k], p1 = pts[k + 1];
        const vx = p1.x - p0.x, vz = p1.z - p0.z;
        const len2 = vx * vx + vz * vz;
        if (len2 < 1e-4) continue;
        const u = Math.max(0, Math.min(1, ((x - p0.x) * vx + (z - p0.z) * vz) / len2));
        const px = p0.x + vx * u;
        const pz = p0.z + vz * u;
        const d2 = (x - px) * (x - px) + (z - pz) * (z - pz);
        if (d2 > hw2) continue;
        const y = p0.y + (p1.y - p0.y) * u;
        if (currentY !== undefined && y > currentY + 3.8) continue;
        if (y > bestY) bestY = y;
      }
    }
    return bestY;
  }

  // Check if a ground-level road (elevation == 0) occupies (x, z) — used to keep overpass piers off lower asphalt!
  isGroundRoadAt(x: number, z: number, margin = 2.5): boolean {
    const cx = Math.floor(x / CELL_SIZE);
    const cz = Math.floor(z / CELL_SIZE);
    for (let dx = -1; dx <= 1; dx++) {
      for (let dz = -1; dz <= 1; dz++) {
        const list = this.segGrid.get(this.cellKey(cx + dx, cz + dz));
        if (!list) continue;
        for (let i = 0; i < list.length; i++) {
          const seg = this.segments[list[i]];
          if (seg.isBridge || seg.elevation > 0.2) continue;
          if (x < seg.minX - margin || x > seg.maxX + margin || z < seg.minZ - margin || z > seg.maxZ + margin) continue;
          const hw = seg.width * 0.5 + margin;
          const hw2 = hw * hw;
          const pts = seg.points;
          for (let k = 0; k < pts.length - 1; k++) {
            const p0 = pts[k], p1 = pts[k + 1];
            const vx = p1.x - p0.x, vz = p1.z - p0.z;
            const len2 = vx * vx + vz * vz;
            if (len2 < 1e-4) continue;
            const u = Math.max(0, Math.min(1, ((x - p0.x) * vx + (z - p0.z) * vz) / len2));
            const d2 = (x - (p0.x + vx * u)) ** 2 + (z - (p0.z + vz * u)) ** 2;
            if (d2 <= hw2) return true;
          }
        }
      }
    }
    return false;
  }

  // ------------------------------------------------------------------
  // Route finding (BFS / Dijkstra with optional blocked edges for multi-route verification & dev map!)
  // ------------------------------------------------------------------
  findRoute(
    startId: number,
    goalId: number,
    penalizeSegments?: Set<number>,
    districtBias?: DistrictId
  ): number[] {
    const N = this.nodes.length;
    const distArr = new Float64Array(N);
    const prev = new Int32Array(N);
    const visited = new Uint8Array(N);
    distArr.fill(Infinity);
    prev.fill(-1);
    distArr[startId] = 0;

    // Simple binary-free min-scan Dijkstra (N ~ 350 nodes -> < 0.2ms!)
    for (let iter = 0; iter < N; iter++) {
      let u = -1, best = Infinity;
      for (let i = 0; i < N; i++) {
        if (!visited[i] && distArr[i] < best) { best = distArr[i]; u = i; }
      }
      if (u === -1 || u === goalId) break;
      visited[u] = 1;
      const nu = this.nodes[u];
      for (let j = 0; j < nu.segmentIds.length; j++) {
        const sid = nu.segmentIds[j];
        const seg = this.segments[sid];
        const v = seg.startNode === u ? seg.endNode : seg.startNode;
        if (visited[v]) continue;
        let cost = seg.length;
        if (penalizeSegments && penalizeSegments.has(sid)) cost *= 6.5;
        if (districtBias && seg.district === districtBias) cost *= 0.52;
        if (seg.category === 'expressway') cost *= 0.88;
        const alt = distArr[u] + cost;
        if (alt < distArr[v]) {
          distArr[v] = alt;
          prev[v] = u;
        }
      }
    }

    if (prev[goalId] === -1 && goalId !== startId) return [];
    const path: number[] = [];
    let cur = goalId;
    while (cur !== -1) {
      path.push(cur);
      if (cur === startId) break;
      cur = prev[cur];
    }
    path.reverse();
    return path;
  }

  // Verify graph connectivity from startNodeId
  reachableNodeCount(fromId = this.startNodeId): number {
    const seen = new Uint8Array(this.nodes.length);
    const q: number[] = [fromId];
    seen[fromId] = 1;
    let head = 0;
    while (head < q.length) {
      const u = q[head++];
      const nbs = this.nodes[u].neighbors;
      for (let i = 0; i < nbs.length; i++) {
        const v = nbs[i];
        if (!seen[v]) { seen[v] = 1; q.push(v); }
      }
    }
    return q.length;
  }

  // ------------------------------------------------------------------
  // 100% BACKWARD-COMPATIBLE API FOR PoliceAI.ts, Director.ts, PlayerCar.ts, Game.ts
  // ------------------------------------------------------------------
  nodeX(i: number): number {
    const nd = this.nodes[i];
    return nd ? nd.x : 0;
  }

  nodeZ(i: number): number {
    const nd = this.nodes[i];
    return nd ? nd.z : 0;
  }

  // Legacy compatibility helper for callers mapping (k, m) -> node index
  nodeIdx(k: number, m: number): number {
    return this.nearestNode(k * PITCH, m * PITCH);
  }

  nearestNode(x: number, z: number): number {
    const cx = Math.floor(x / CELL_SIZE);
    const cz = Math.floor(z / CELL_SIZE);
    let bestId = 0;
    let bestD2 = Infinity;

    for (let rad = 1; rad <= 4; rad++) {
      for (let dx = -rad; dx <= rad; dx++) {
        for (let dz = -rad; dz <= rad; dz++) {
          const list = this.nodeGrid.get(this.cellKey(cx + dx, cz + dz));
          if (!list) continue;
          for (let i = 0; i < list.length; i++) {
            const id = list[i];
            const nd = this.nodes[id];
            const d2 = (nd.x - x) * (nd.x - x) + (nd.z - z) * (nd.z - z);
            if (d2 < bestD2) { bestD2 = d2; bestId = id; }
          }
        }
      }
      if (bestD2 < Infinity) return bestId;
    }

    // Fallback linear scan if far outside normal bounds
    for (let i = 0; i < this.nodes.length; i++) {
      const nd = this.nodes[i];
      const d2 = (nd.x - x) * (nd.x - x) + (nd.z - z) * (nd.z - z);
      if (d2 < bestD2) { bestD2 = d2; bestId = i; }
    }
    return bestId;
  }

  // Real graph-adjacency greedy next hop toward target (follows curved roads, bridges, alleys!)
  nextHop(from: number, tx: number, tz: number): { x: number; z: number } | null {
    const nd = this.nodes[from];
    if (!nd || nd.neighbors.length === 0) return null;
    const targetId = this.nearestNode(tx, tz);
    if (from === targetId) return null;

    let best: { x: number; z: number } | null = null;
    let bestScore = Infinity;
    for (let i = 0; i < nd.neighbors.length; i++) {
      const nbId = nd.neighbors[i];
      const nb = this.nodes[nbId];
      const d = Math.hypot(nb.x - tx, nb.z - tz);
      const score = d + this.rand() * 14;
      if (score < bestScore) {
        bestScore = score;
        // If connected via a multi-point curved segment, aim at its first interior waypoint for smooth cornering!
        const seg = this.findSegmentBetween(from, nbId);
        if (seg && seg.points.length > 3) {
          const forward = seg.startNode === from;
          const midPt = seg.points[forward ? Math.floor(seg.points.length * 0.45) : Math.floor(seg.points.length * 0.55)];
          best = { x: midPt.x, z: midPt.z };
        } else {
          best = { x: nb.x, z: nb.z };
        }
      }
    }
    return best;
  }

  getSegmentBetween(a: number, b: number): RoadSegment | null {
    return this.findSegmentBetween(a, b);
  }

  private findSegmentBetween(a: number, b: number): RoadSegment | null {
    const sids = this.nodes[a]?.segmentIds;
    if (!sids) return null;
    for (let i = 0; i < sids.length; i++) {
      const s = this.segments[sids[i]];
      if ((s.startNode === a && s.endNode === b) || (s.startNode === b && s.endNode === a)) return s;
    }
    return null;
  }

  randomNode(): number {
    return Math.floor(this.rand() * this.nodes.length);
  }

  nodeNear(x: number, z: number, minD: number, maxD: number): number | null {
    for (let i = 0; i < 64; i++) {
      const ni = this.randomNode();
      const nd = this.nodes[ni];
      const d = Math.hypot(nd.x - x, nd.z - z);
      if (d >= minD && d <= maxD) return ni;
    }
    return null;
  }

  isOnRoad(x: number, z: number): boolean {
    const hit = this.nearestSegmentHit(x, z, 36);
    if (!hit) return false;
    const hw = hit.seg.width * 0.5 + 1.8;
    return hit.distSq <= hw * hw;
  }

  snap(x: number, z: number): { x: number; z: number } {
    const hit = this.nearestSegmentHit(x, z, 420);
    if (hit) return { x: hit.x, z: hit.z };
    const nd = this.nodes[this.nearestNode(x, z)];
    return { x: nd.x, z: nd.z };
  }

  roadHeadingAt(x: number, z: number): number {
    const hit = this.nearestSegmentHit(x, z, 420);
    if (hit) return hit.heading;
    return 0;
  }

  // Snap a directional point cleanly onto a valid drivable road (prevents police spawning inside buildings or water!)
  roadPointAround(px: number, pz: number, ang: number, minD: number, maxD: number, spread = 0.6): { x: number; z: number; heading: number } {
    for (let tries = 0; tries < 8; tries++) {
      const a = ang + (this.rand() * 2 - 1) * spread;
      const d = minD + this.rand() * (maxD - minD);
      const tx = Math.max(-EXTENT + 40, Math.min(EXTENT - 40, px + Math.sin(a) * d));
      const tz = Math.max(-EXTENT + 40, Math.min(EXTENT - 40, pz + Math.cos(a) * d));
      const hit = this.nearestSegmentHit(tx, tz, 320);
      if (hit && !hit.seg.isBridge) {
        const dPlayer = Math.hypot(hit.x - px, hit.z - pz);
        if (dPlayer >= minD * 0.65) return { x: hit.x, z: hit.z, heading: hit.heading };
      }
    }
    const ni = this.nodeNear(px, pz, minD * 0.7, maxD * 1.25) ?? this.nearestNode(px, pz);
    const nd = this.nodes[ni];
    return { x: nd.x, z: nd.z, heading: this.roadHeadingAt(nd.x, nd.z) };
  }

  getIntersectionCount(): number {
    let c = 0;
    for (let i = 0; i < this.nodes.length; i++) {
      if (this.nodes[i].neighbors.length >= 3) c++;
    }
    return c;
  }
}

void ROAD_HALF;
