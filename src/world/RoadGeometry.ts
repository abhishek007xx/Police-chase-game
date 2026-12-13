// Chunk-local procedural road, curved highway, elevated bridge, urban tunnel,
// intersection apron, lane markings, neon barrier, sidewalk & streetlight geometry builder.
// Uses direct BufferGeometry vertex batching for sub-2ms streaming builds and minimal draw calls.

import * as THREE from 'three';
import { CHUNK_SIZE } from '../core/Config';
import { DISTRICTS, isWaterAt } from './Districts';
import { finishLighting, lanterns, panel } from './StreetAtlas';
import type { RoadGraph } from './RoadGraph';
import type { EnvironmentMaterials } from './Materials';
import type { RoadSegment, Aabb } from '../types';

export interface BuiltRoadChunk {
  group: THREE.Group;
  disposables: THREE.BufferGeometry[];
  colliders: Aabb[];
}

function apronRadius(graph: RoadGraph, nodeId: number): number {
  const node = graph.nodes[nodeId];
  let width = 18;
  let ground = false;
  for (const id of node.segmentIds) {
    const segment = graph.segments[id];
    width = Math.max(width, segment.width);
    if (!segment.isBridge) ground = true;
  }
  return ground ? width * 0.55 : 0;
}

// Fast direct vertex-batching accumulator (avoids allocating hundreds of BoxGeometry instances per chunk)
class MeshBuilder {
  pos: number[] = [];
  norm: number[] = [];
  uv: number[] = [];
  col: number[] = [];
  useColor: boolean;

  constructor(useColor = false) {
    this.useColor = useColor;
  }

  // Oriented quad in 3D space (p00 -> p10 -> p11 -> p01)
  quad(
    x0: number, y0: number, z0: number,
    x1: number, y1: number, z1: number,
    x2: number, y2: number, z2: number,
    x3: number, y3: number, z3: number,
    nx: number, ny: number, nz: number,
    u0 = 0, v0 = 0, u1 = 1, v1 = 1,
    r = 1, g = 1, b = 1
  ): void {
    // Mirrored strips have opposite winding. Keep UVs attached to their
    // corners when reversing the two triangles, including on the underside.
    const ax = x1 - x0, ay = y1 - y0, az = z1 - z0;
    const bx = x2 - x0, by = y2 - y0, bz = z2 - z0;
    const facing = (ay * bz - az * by) * nx + (az * bx - ax * bz) * ny + (ax * by - ay * bx) * nz;
    if (facing < 0) {
      this.pos.push(x0,y0,z0, x2,y2,z2, x1,y1,z1, x0,y0,z0, x3,y3,z3, x2,y2,z2);
      this.uv.push(u0,v0, u1,v1, u1,v0, u0,v0, u0,v1, u1,v1);
    } else {
      this.pos.push(x0,y0,z0, x1,y1,z1, x2,y2,z2, x0,y0,z0, x2,y2,z2, x3,y3,z3);
      this.uv.push(u0,v0, u1,v0, u1,v1, u0,v0, u1,v1, u0,v1);
    }
    for (let i = 0; i < 6; i++) this.norm.push(nx, ny, nz);
    if (this.useColor) {
      for (let i = 0; i < 6; i++) this.col.push(r, g, b);
    }
  }

  // Axis-aligned or yaw-rotated 3D box (6 faces, 12 tris; optional uRep tiles along local Z length)
  box(
    cx: number, cy: number, cz: number,
    w: number, h: number, d: number,
    rotY = 0, r = 1, g = 1, b = 1, uRep = 1
  ): void {
    const hw = w * 0.5, hh = h * 0.5, hd = d * 0.5;
    const c = Math.cos(rotY), s = Math.sin(rotY);
    const tx = (lx: number, lz: number) => cx + lx * c + lz * s;
    const tz = (lx: number, lz: number) => cz - lx * s + lz * c;
    const y0 = cy - hh, y1 = cy + hh;

    const x00 = tx(-hw, -hd), z00 = tz(-hw, -hd);
    const x10 = tx( hw, -hd), z10 = tz( hw, -hd);
    const x11 = tx( hw,  hd), z11 = tz( hw,  hd);
    const x01 = tx(-hw,  hd), z01 = tz(-hw,  hd);

    // Top (+Y)
    this.quad(x00, y1, z00, x01, y1, z01, x11, y1, z11, x10, y1, z10, 0, 1, 0, 0, 0, uRep, 1, r, g, b);
    // Bottom (-Y) — critical for solid urban tunnel roofs & overhead crossbeams!
    this.quad(x00, y0, z00, x10, y0, z10, x11, y0, z11, x01, y0, z01, 0, -1, 0, 0, 0, 1, uRep, r, g, b);
    // Front (+Z local)
    this.quad(x01, y0, z01, x11, y0, z11, x11, y1, z11, x01, y1, z01, s, 0, c, 0, 0, 1, 1, r, g, b);
    // Back (-Z local)
    this.quad(x10, y0, z10, x00, y0, z00, x00, y1, z00, x10, y1, z10, -s, 0, -c, 0, 0, 1, 1, r, g, b);
    // Right (+X local)
    this.quad(x11, y0, z11, x10, y0, z10, x10, y1, z10, x11, y1, z11, c, 0, -s, 0, 0, uRep, 1, r, g, b);
    // Left (-X local)
    this.quad(x00, y0, z00, x01, y0, z01, x01, y1, z01, x00, y1, z00, -c, 0, s, 0, 0, uRep, 1, r, g, b);
  }

  // Faceted triangle helper with auto-computed outward normal
  tri(
    x0: number, y0: number, z0: number,
    x1: number, y1: number, z1: number,
    x2: number, y2: number, z2: number,
    r = 1, g = 1, b = 1
  ): void {
    const ax = x1 - x0, ay = y1 - y0, az = z1 - z0;
    const bx = x2 - x0, by = y2 - y0, bz = z2 - z0;
    let nx = ay * bz - az * by;
    let ny = az * bx - ax * bz;
    let nz = ax * by - ay * bx;
    const len = Math.hypot(nx, ny, nz) || 1;
    nx /= len; ny /= len; nz /= len;
    this.pos.push(x0, y0, z0, x1, y1, z1, x2, y2, z2);
    this.norm.push(nx, ny, nz, nx, ny, nz, nx, ny, nz);
    this.uv.push(0, 0, 1, 0, 0.5, 1);
    if (this.useColor) {
      this.col.push(r, g, b, r, g, b, r, g, b);
    }
  }

  // Sculpted tapered cylinder (for realistic street tree trunks & branches)
  taperedCylinder(
    cx: number, y0: number, cz: number,
    rBot: number, rTop: number, height: number,
    sides = 6, rotY = 0
  ): void {
    const y1 = y0 + height;
    const step = (Math.PI * 2) / sides;
    for (let i = 0; i < sides; i++) {
      const a0 = rotY + i * step;
      const a1 = rotY + (i + 1) * step;
      const c0 = Math.cos(a0), s0 = Math.sin(a0);
      const c1 = Math.cos(a1), s1 = Math.sin(a1);
      const bx0 = cx + c0 * rBot, bz0 = cz + s0 * rBot;
      const bx1 = cx + c1 * rBot, bz1 = cz + s1 * rBot;
      const tx0 = cx + c0 * rTop, tz0 = cz + s0 * rTop;
      const tx1 = cx + c1 * rTop, tz1 = cz + s1 * rTop;
      const midA = a0 + step * 0.5;
      this.quad(
        bx0, y0, bz0, bx1, y0, bz1, tx1, y1, tz1, tx0, y1, tz0,
        Math.cos(midA), 0.12, Math.sin(midA)
      );
    }
  }

  // Sculpted organic rounded tree crown (7-sided multi-ring foliage dome with outward normals)
  organicCrown(
    cx: number, cy: number, cz: number,
    rx: number, ry: number, rz: number,
    rotY = 0
  ): void {
    const sides = 7;
    const step = (Math.PI * 2) / sides;
    const yBot = cy - ry * 0.72;
    const yLow = cy - ry * 0.24;
    const yHi  = cy + ry * 0.42;
    const yTop = cy + ry;
    for (let i = 0; i < sides; i++) {
      const a0 = rotY + i * step;
      const a1 = rotY + (i + 1) * step;
      const a0h = a0 + step * 0.35;
      const a1h = a1 + step * 0.35;
      // Organic radius wobble per facet so foliage looks natural, never sterile
      const w0 = 0.88 + ((i * 37) % 10) * 0.025;
      const w1 = 0.88 + (((i + 1) % sides) * 37 % 10) * 0.025;

      const lx0 = cx + Math.cos(a0) * rx * w0, lz0 = cz + Math.sin(a0) * rz * w0;
      const lx1 = cx + Math.cos(a1) * rx * w1, lz1 = cz + Math.sin(a1) * rz * w1;
      const hx0 = cx + Math.cos(a0h) * rx * 0.68 * w0, hz0 = cz + Math.sin(a0h) * rz * 0.68 * w0;
      const hx1 = cx + Math.cos(a1h) * rx * 0.68 * w1, hz1 = cz + Math.sin(a1h) * rz * 0.68 * w1;

      // Bottom skirt closing canopy underside (outward downward normal)
      this.tri(cx, yBot, cz, lx0, yLow, lz0, lx1, yLow, lz1);
      // Mid foliage belt (twisted slightly for organic layered leaves)
      this.tri(lx0, yLow, lz0, lx1, yLow, lz1, hx1, yHi, hz1);
      this.tri(lx0, yLow, lz0, hx1, yHi, hz1, hx0, yHi, hz0);
      // Upper crown dome to apex
      this.tri(hx0, yHi, hz0, hx1, yHi, hz1, cx, yTop, cz);
    }
  }

  toGeometry(): THREE.BufferGeometry | null {
    if (this.pos.length === 0) return null;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3));
    geo.setAttribute('normal', new THREE.Float32BufferAttribute(this.norm, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2));
    if (this.useColor) {
      geo.setAttribute('color', new THREE.Float32BufferAttribute(this.col, 3));
    }
    geo.computeBoundingSphere();
    return geo;
  }
}

export function buildRoadChunk(
  cx: number,
  cz: number,
  graph: RoadGraph,
  mats: EnvironmentMaterials
): BuiltRoadChunk {
  const minX = cx * CHUNK_SIZE;
  const maxX = minX + CHUNK_SIZE;
  const minZ = cz * CHUNK_SIZE;
  const maxZ = minZ + CHUNK_SIZE;

  const group = new THREE.Group();
  const disposables: THREE.BufferGeometry[] = [];
  const colliders: Aabb[] = [];

  const roadB = new MeshBuilder(false);
  const bridgeB = new MeshBuilder(false);
  const sidewalkB = new MeshBuilder(false);
  const curbB = new MeshBuilder(false);
  const markingB = new MeshBuilder(true);
  const steelB = new MeshBuilder(false);
  const neonB = new MeshBuilder(true);
  const panels = new MeshBuilder(true);
  const pools = new MeshBuilder(true);
  const tunnelB = new MeshBuilder(false);
  const foliageB = new MeshBuilder(false);
  const trunkB = new MeshBuilder(false);

  // Query all road segments intersecting this chunk, but ONLY assign ownership of each
  // segment to the chunk containing its midpoint (prevents duplicate overlapping geometry across chunks!)
  const cand = graph.querySegmentsInBounds(minX - 24, maxX + 24, minZ - 24, maxZ + 24);
  const ownedSegs: RoadSegment[] = [];
  for (let i = 0; i < cand.length; i++) {
    const s = cand[i];
    const mid = s.points[Math.floor(s.points.length * 0.5)];
    const ocx = Math.floor(mid.x / CHUNK_SIZE);
    const ocz = Math.floor(mid.z / CHUNK_SIZE);
    if (ocx === cx && ocz === cz) ownedSegs.push(s);
  }

  for (let si = 0; si < ownedSegs.length; si++) {
    const seg = ownedSegs[si];
    const pts = seg.points;
    if (pts.length < 2) continue;

    const hw = seg.width * 0.5;
    const isExp = seg.category === 'expressway';
    const isBridge = seg.isBridge;
    const isTunnel = seg.isTunnel;
    const isCoastal = seg.category === 'coastal';
    const isSecurity = seg.category === 'security';
    const isAlley = seg.category === 'alley';
    const dInfo = DISTRICTS[seg.district];
    const targetRoad = isBridge ? bridgeB : roadB;
    const baseYOff = isBridge ? 0.04 : 0.028;
    const startApron = graph.nodes[seg.startNode].neighbors.length >= 3 ? apronRadius(graph, seg.startNode) : 0;
    const endApron = graph.nodes[seg.endNode].neighbors.length >= 3 ? apronRadius(graph, seg.endNode) : 0;

    // Precompute smooth mitered right-vectors along polyline so curved roads have ZERO cracks!
    const rights: { rx: number; rz: number }[] = [];
    for (let k = 0; k < pts.length; k++) {
      let dx = 0, dz = 0;
      if (k === 0) {
        dx = pts[1].x - pts[0].x; dz = pts[1].z - pts[0].z;
      } else if (k === pts.length - 1) {
        dx = pts[k].x - pts[k - 1].x; dz = pts[k].z - pts[k - 1].z;
      } else {
        const ax = pts[k].x - pts[k - 1].x, az = pts[k].z - pts[k - 1].z;
        const al = Math.hypot(ax, az) || 1;
        const bx = pts[k + 1].x - pts[k].x, bz = pts[k + 1].z - pts[k].z;
        const bl = Math.hypot(bx, bz) || 1;
        dx = ax / al + bx / bl;
        dz = az / al + bz / bl;
      }
      const len = Math.hypot(dx, dz) || 1;
      rights.push({ rx: dz / len, rz: -dx / len });
    }

    let accumDist = 0;
    for (let k = 0; k < pts.length - 1; k++) {
      const p0 = pts[k], p1 = pts[k + 1];
      const r0 = rights[k], r1 = rights[k + 1];
      const segLen = Math.hypot(p1.x - p0.x, p1.z - p0.z);
      if (segLen < 0.2) continue;

      const y0 = p0.y + baseYOff;
      const y1 = p1.y + baseYOff;
      const v0 = accumDist / 24;
      const v1 = (accumDist + segLen) / 24;
      const uSpan = seg.width / 24;
      // Up-facing unit normal perpendicular to the grade, including ramps.
      const slope = (y1 - y0) / segLen;
      const ny = 1 / Math.sqrt(1 + slope * slope);
      const nx = -ny * slope * (p1.x - p0.x) / segLen;
      const nz = -ny * slope * (p1.z - p0.z) / segLen;

      // 1. Wet asphalt road deck quad
      targetRoad.quad(
        p0.x - r0.rx * hw, y0, p0.z - r0.rz * hw,
        p0.x + r0.rx * hw, y0, p0.z + r0.rz * hw,
        p1.x + r1.rx * hw, y1, p1.z + r1.rz * hw,
        p1.x - r1.rx * hw, y1, p1.z - r1.rz * hw,
        nx, ny, nz,
        0, v0, uSpan, v1
      );

      // Bridge & Multi-Level Expressway Flyover structural underside soffit, side skirts & clean support piers
      if (isBridge && (p0.y > 0.3 || p1.y > 0.3)) {
        const thick = 1.25;
        // Solid underside concrete soffit (-Y face) so driving underneath flyovers looks 100% solid!
        curbB.quad(
          p0.x + r0.rx * hw, y0 - thick, p0.z + r0.rz * hw,
          p0.x - r0.rx * hw, y0 - thick, p0.z - r0.rz * hw,
          p1.x - r1.rx * hw, y1 - thick, p1.z - r1.rz * hw,
          p1.x + r1.rx * hw, y1 - thick, p1.z + r1.rz * hw,
          -nx, -ny, -nz
        );
        for (const s of [-1, 1]) {
          const sx0 = p0.x + r0.rx * hw * s, sz0 = p0.z + r0.rz * hw * s;
          const sx1 = p1.x + r1.rx * hw * s, sz1 = p1.z + r1.rz * hw * s;
          curbB.quad(
            sx0, y0 - thick, sz0, sx1, y1 - thick, sz1,
            sx1, y1 + 0.85, sz1, sx0, y0 + 0.85, sz0,
            r0.rx * s, 0, r0.rz * s
          );
          // Glowing cyan/crimson illuminated bridge/flyover handrail ribbon
          const nr = isSecurity ? 1.08 : 0.16;
          const ng = isSecurity ? 0.22 : 0.88;
          const nb = isSecurity ? 0.28 : 1.08;
          neonB.quad(
            sx0, y0 + 0.85, sz0, sx1, y1 + 0.85, sz1,
            sx1, y1 + 1.04, sz1, sx0, y0 + 1.04, sz0,
            -r0.rx * s, 0, -r0.rz * s, 0, 0, 1, 1,
            nr, ng, nb
          );
          // Inside face of the parapet as seen from the upper roadway.
          curbB.quad(
            sx0, y0, sz0, sx1, y1, sz1,
            sx1, y1 + 0.85, sz1, sx0, y0 + 0.85, sz0,
            -r0.rx * s, 0, -r0.rz * s
          );
        }
        // Shallow cross-girders and recessed service lights on high spans.
        // Leave the low approach sections and drivable clearance alone.
        if (Math.min(y0, y1) > 7 && Math.abs(slope) < 0.04) {
          const yaw = Math.atan2(p1.x - p0.x, p1.z - p0.z);
          for (let d = 6; d < segLen; d += 12) {
            const t = d / segLen;
            const x = p0.x + (p1.x - p0.x) * t, z = p0.z + (p1.z - p0.z) * t;
            const y = y0 + (y1 - y0) * t - thick;
            steelB.box(x, y - 0.13, z, seg.width - 0.6, 0.34, 0.55, yaw);
            for (const side of [-1, 1]) {
              const offset = side * hw * 0.58;
              neonB.box(x + Math.cos(yaw) * offset, y - 0.34, z - Math.sin(yaw) * offset,
                1.9, 0.08, 0.23, yaw, 1.22, 0.95, 0.62);
            }
          }
        }
        // Support piers placed strictly off lower ground roads (or into river water)
        if (k % 2 === 1 && p0.y > 4.2) {
          for (const s of [-1, 1]) {
            const px = p0.x + r0.rx * (hw - 1.6) * s;
            const pz = p0.z + r0.rz * (hw - 1.6) * s;
            if (isWaterAt(px, pz, 2) || !graph.isGroundRoadAt(px, pz, 2.2)) {
              curbB.box(px, p0.y * 0.5 - 0.65, pz, 2.2, p0.y, 2.2);
            }
          }
        }
      }

      // 2. Sidewalks & curbs (on non-bridge ground segments)
      const from = Math.max(0, (startApron - accumDist) / segLen);
      const to = Math.min(1, (seg.length - endApron - accumDist) / segLen);
      if (!isBridge && !isAlley && to > from) {
        const swW = isExp ? 1.8 : 3.4;
        // Trim sidewalk and curb faces at junctions without changing graph points.
        const x0 = p0.x + (p1.x - p0.x) * from, z0 = p0.z + (p1.z - p0.z) * from;
        const x1 = p0.x + (p1.x - p0.x) * to, z1 = p0.z + (p1.z - p0.z) * to;
        for (const s of [-1, 1]) {
          const in0x = x0 + r0.rx * hw * s, in0z = z0 + r0.rz * hw * s;
          const in1x = x1 + r1.rx * hw * s, in1z = z1 + r1.rz * hw * s;
          const out0x = x0 + r0.rx * (hw + swW) * s, out0z = z0 + r0.rz * (hw + swW) * s;
          const out1x = x1 + r1.rx * (hw + swW) * s, out1z = z1 + r1.rz * (hw + swW) * s;
          if (!isWaterAt((out0x + out1x) * 0.5, (out0z + out1z) * 0.5, 1)) {
            sidewalkB.quad(
              in0x, 0.04, in0z, out0x, 0.04, out0z, out1x, 0.04, out1z, in1x, 0.04, in1z,
              0, 1, 0, 0, (accumDist + from * segLen) / 12, 0.5, (accumDist + to * segLen) / 12
            );
            // Raised curb edge or futuristic expressway neon barrier!
            const bh = (isExp || isCoastal || isSecurity) ? 0.72 : 0.24;
            const bx0 = in0x + r0.rx * 0.25 * s, bz0 = in0z + r0.rz * 0.25 * s;
            const bx1 = in1x + r1.rx * 0.25 * s, bz1 = in1z + r1.rz * 0.25 * s;
            curbB.quad(
              bx0, 0.02, bz0, bx1, 0.02, bz1, bx1, bh, bz1, bx0, bh, bz0,
              -r0.rx * s, 0.1, -r0.rz * s
            );
            if (isExp || isSecurity) {
              const nr = isSecurity ? 1.10 : 0.22;
              const ng = isSecurity ? 0.16 : 0.86;
              const nb = isSecurity ? 0.22 : 1.05;
              neonB.quad(
                bx0, bh, bz0, bx1, bh, bz1, bx1, bh + 0.15, bz1, bx0, bh + 0.15, bz0,
                -r0.rx * s, 0, -r0.rz * s, 0, 0, 1, 1, nr, ng, nb
              );
            }
          }
        }
      }

      // 3. Crisp high-speed road markings (double amber centerline, white shoulders, dashed lane lines!)
      const ym0 = y0 + 0.03;
      const ym1 = y1 + 0.03;
      const paintFrom = startApron ? (startApron + 4 - accumDist) / segLen : 0;
      const paintTo = endApron ? (seg.length - endApron - 4 - accumDist) / segLen : 1;
      const stripe = (latOff: number, wHalf: number, mr: number, mg: number, mb: number, tStart: number, tEnd: number) => {
        if (tEnd <= tStart) return;
        const ax = p0.x + (p1.x - p0.x) * tStart;
        const az = p0.z + (p1.z - p0.z) * tStart;
        const ay = ym0 + (ym1 - ym0) * tStart;
        const bx = p0.x + (p1.x - p0.x) * tEnd;
        const bz = p0.z + (p1.z - p0.z) * tEnd;
        const by = ym0 + (ym1 - ym0) * tEnd;
        const arx = r0.rx + (r1.rx - r0.rx) * tStart;
        const arz = r0.rz + (r1.rz - r0.rz) * tStart;
        const brx = r0.rx + (r1.rx - r0.rx) * tEnd;
        const brz = r0.rz + (r1.rz - r0.rz) * tEnd;
        markingB.quad(
          ax + arx * (latOff - wHalf), ay, az + arz * (latOff - wHalf),
          ax + arx * (latOff + wHalf), ay, az + arz * (latOff + wHalf),
          bx + brx * (latOff + wHalf), by, bz + brz * (latOff + wHalf),
          bx + brx * (latOff - wHalf), by, bz + brz * (latOff - wHalf),
          nx, ny, nz, 0, 0, 1, 1, mr, mg, mb
        );
      };
      const addRibbon = (offset: number, half: number, r: number, g: number, b: number, a = 0, end = 1) =>
        stripe(offset, half, r, g, b, Math.max(a, paintFrom), Math.min(end, paintTo));

      // Each connected approach owns one crossing, aligned to its real heading.
      const crossing = (distance: number) => {
        const a = Math.max(0, (distance - 1.25 - accumDist) / segLen);
        const b = Math.min(1, (distance + 1.25 - accumDist) / segLen);
        if (b <= a) return;
        const count = Math.floor((hw - 0.85) / 1.12);
        for (let i = -count; i <= count; i++) stripe(i * 1.12, 0.29, 0.68, 0.70, 0.72, a, b);
      };
      if (!isExp && !isAlley && !isBridge && seg.length > startApron + endApron + 8) {
        if (startApron) crossing(startApron + 1.8);
        if (endApron) crossing(seg.length - endApron - 1.8);
      }

      // Solid white shoulder lines (critical for high-speed edge readability!)
      const shOff = hw - 0.72;
      addRibbon(-shOff, 0.14, 0.76, 0.82, 0.90);
      addRibbon( shOff, 0.14, 0.76, 0.82, 0.90);

      // Centerline (double amber on wide roads; single dashed amber on alleys)
      if (!isAlley) {
        const cR = isSecurity ? 1.05 : 0.94;
        const cG = isSecurity ? 0.25 : 0.70;
        const cB = isSecurity ? 0.30 : 0.22;
        addRibbon(-0.26, 0.11, cR, cG, cB);
        addRibbon( 0.26, 0.11, cR, cG, cB);
      }

      // Dashed white lane dividers matching actual lane count (4, 6, or 8 lanes)
      const laneW = seg.width / Math.max(2, seg.lanes);
      const halfLanes = Math.floor(seg.lanes / 2);
      const dashStep = 14;
      const dashes = Math.max(1, Math.floor(segLen / dashStep));
      for (let ln = 1; ln < halfLanes; ln++) {
        const loff = ln * laneW;
        for (let di = 0; di < dashes; di++) {
          const ts = (di * dashStep + 2) / segLen;
          const te = Math.min(0.98, (di * dashStep + 7.2) / segLen);
          if (ts >= te) continue;
          addRibbon(-loff, 0.11, 0.78, 0.84, 0.92, ts, te);
          addRibbon( loff, 0.11, 0.78, 0.84, 0.92, ts, te);
        }
      }

      // Reflective road cat's-eye studs along center divider
      for (let d = 14; d < segLen - 10; d += 22) {
        const u = d / segLen;
        if (u < paintFrom || u > paintTo) continue;
        const sx = p0.x + (p1.x - p0.x) * u;
        const sz = p0.z + (p1.z - p0.z) * u;
        const sy = ym0 + (ym1 - ym0) * u + 0.02;
        neonB.box(sx, sy, sz, 0.22, 0.06, 0.26, 0, 1.05, 0.78, 0.28);
      }

      // 4. Street-level depth: cantilevered streetlights, boulevard trees in planters & glass bus shelters!
      if (!isAlley && !isTunnel) {
        const yaw = Math.atan2(p1.x - p0.x, p1.z - p0.z);
        const lampC = new THREE.Color();
        const canHaveTrees = !isBridge && !isExp && seg.district !== 'industrial' && seg.district !== 'lockdown';
        for (let d = 24; d < segLen - 18; d += 52) {
          const u = d / segLen;
          const baseSide = ((Math.floor((accumDist + d) / 52) + si) & 1) === 0 ? 1 : -1;
          const sides = (isExp || seg.category === 'boulevard' || isBridge) ? [-1, 1] : [baseSide];
          for (const s of sides) {
            const rux = r0.rx * (1 - u) + r1.rx * u;
            const ruz = r0.rz * (1 - u) + r1.rz * u;
            const lx = p0.x + (p1.x - p0.x) * u + rux * (hw + 1.1) * s;
            const lz = p0.z + (p1.z - p0.z) * u + ruz * (hw + 1.1) * s;
            const ly = p0.y + (p1.y - p0.y) * u;
            if (!isBridge && isWaterAt(lx, lz, 0.5)) continue;
            steelB.box(lx, ly + 3.4, lz, 0.24, 6.8, 0.24, yaw);
            const downtown = seg.district === 'downtown', waterfront = seg.district === 'waterfront';
            const commercial = !isBridge && !isExp && (downtown || waterfront || seg.district === 'financial');
            const beat = Math.floor((accumDist + d) / 52) + (s > 0 ? 1 : 0);
            // Curated lantern spacing (every 2nd span, alternating sides — clean sightlines, never cluttered!)
            const lantern = commercial && (beat % 2 === 0) && (seg.category === 'boulevard' || seg.id % 2 === 0);
            const tile = downtown ? (beat >> 1) % 3 : waterfront ? 3 + ((beat >> 1) % 2) : 5;
            lampC.set(lantern ? lanterns[tile][1] : dInfo.lampHex);
            if (lantern) {
              // Cantilever over the outside of the sidewalk, clear of the driving lanes.
              const dx = Math.cos(yaw), dz = -Math.sin(yaw);
              const x = lx + dx * s * .81, z = lz + dz * s * .81;
              steelB.box(x, ly + 4.4, z, 1.45, 4.36, .21, yaw);
              for (const sign of [-1, 1]) {
                const nx = -dz * sign, nz = dx * sign;
                panel(panels, x + nx*.12, ly + 4.4, z + nz*.12, nx, nz, 1.33, 4.23, 'lantern', tile, 1.78);
              }
              neonB.box(lx, ly + 3.8, lz, .265, 4.94, .265, yaw, lampC.r*.76, lampC.g*.76, lampC.b*.76);
            }
            const armX = lx - rux * 1.35 * s;
            const armZ = lz - ruz * 1.35 * s;
            steelB.box(armX, ly + 6.72, armZ, 2.7, 0.16, 0.20, yaw);
            const headX = lx - rux * 2.35 * s;
            const headZ = lz - ruz * 2.35 * s;
            neonB.box(headX, ly + 6.62, headZ, 1.14, 0.16, 0.39, yaw, .72 + lampC.r*2, .72 + lampC.g*2, .72 + lampC.b*2);
            // Keep the light attached to the street, away from sloping bridge approaches.
            if (!isBridge && y0 === y1) {
              const cx = headX - rux * 1.8 * s, cz = headZ - ruz * 1.8 * s;
              const rx = rux * 8, rz = ruz * 8, fx = -ruz * 21, fz = rux * 21;
              const intensity = lantern ? 1.65 : .69;
              const h = y0 + 0.017;
              pools.quad(
                cx-rx-fx, h, cz-rz-fz, cx+rx-fx, h, cz+rz-fz,
                cx+rx+fx, h, cz+rz+fz, cx-rx+fx, h, cz-rz+fz,
                0, 1, 0, 0, 0, 1, 1, .09 + lampC.r*intensity, .09 + lampC.g*intensity, .09 + lampC.b*intensity
              );
            }

            // Granite boulevard planter curbs (real Blender cyber_palm.glb instances mount here from City.ts!)
            if (canHaveTrees && d + 24 < segLen - 20) {
              const tu = (d + 24) / segLen;
              const tx = p0.x + (p1.x - p0.x) * tu + rux * (hw + 2.4) * s;
              const tz = p0.z + (p1.z - p0.z) * tu + ruz * (hw + 2.4) * s;
              if (!isWaterAt(tx, tz, 1.5)) {
                curbB.box(tx, 0.22, tz, 1.65, 0.44, 1.65, yaw);
              }
            }
          }
          // High-clearance draped overhead fiber/power cable arc across Downtown & Industrial streets (Ref 1 street framing!)
          if (!isBridge && !isExp && (seg.district === 'downtown' || seg.district === 'industrial') &&
              (Math.floor((accumDist + d) / 52) % 2 === 0)) {
            const rux = r0.rx * (1 - u) + r1.rx * u;
            const ruz = r0.rz * (1 - u) + r1.rz * u;
            const cx = p0.x + (p1.x - p0.x) * u;
            const cz = p0.z + (p1.z - p0.z) * u;
            const cy = p0.y + (p1.y - p0.y) * u;
            if (!isWaterAt(cx, cz, 2)) {
              const span = (hw + 1.1) * 2;
              // Two subtle sagged high-clearance overhead cables (y = 6.65..6.80m — completely clear of all trucks!)
              steelB.box(cx, cy + 6.72, cz, span, 0.055, 0.055, yaw);
              steelB.box(cx + rux * 0.1, cy + 6.48, cz + ruz * 0.1, span * 0.96, 0.045, 0.045, yaw);
            }
          }
        }
        // Overhead neon cyberpunk boulevard light gantries (curated spacing every 150m for clean architectural rhythm!)
        if (!isBridge && !isExp && segLen > 140 && seg.width >= 20 &&
            (seg.district === 'downtown' || seg.district === 'financial' || seg.district === 'waterfront')) {
          const gantrySpan = seg.width + 3.2;
          const gantryY = 11.4;
          const neonHex = seg.district === 'downtown' ? ((si & 1) === 0 ? 0xff2bd6 : 0x00f0ff) : 0x00f0ff;
          lampC.setHex(neonHex);
          for (let gd = 74; gd < segLen - 58; gd += 150) {
            const gu = gd / segLen;
            const gx = p0.x + (p1.x - p0.x) * gu;
            const gz = p0.z + (p1.z - p0.z) * gu;
            const grux = r0.rx * (1 - gu) + r1.rx * gu;
            const gruz = r0.rz * (1 - gu) + r1.rz * gu;
            if (isWaterAt(gx, gz, 2)) continue;
            for (const s of [-1, 1]) {
              const px = gx + grux * (hw + 1.55) * s;
              const pz = gz + gruz * (hw + 1.55) * s;
              steelB.box(px, gantryY * 0.5, pz, 0.42, gantryY, 0.42, yaw);
              neonB.box(px - grux * 0.24 * s, gantryY * 0.55, pz - gruz * 0.24 * s, 0.12, gantryY * 0.72, 0.12, yaw, lampC.r * 1.45, lampC.g * 1.45, lampC.b * 1.45);
            }
            steelB.box(gx, gantryY + 0.15, gz, gantrySpan, 0.48, 0.44, yaw);
            neonB.box(gx, gantryY - 0.18, gz, gantrySpan * 0.92, 0.18, 0.24, yaw, lampC.r * 1.85, lampC.g * 1.85, lampC.b * 1.85);
          }
        }
      }

      // 5. Modern Cable-Stayed Arch Pylons on River Bridges (signature Shanghai bridge skyline!)
      if (isBridge && k === Math.floor(pts.length * 0.5)) {
        const bx = (p0.x + p1.x) * 0.5;
        const bz = (p0.z + p1.z) * 0.5;
        const by = (p0.y + p1.y) * 0.5;
        const yaw = Math.atan2(p1.x - p0.x, p1.z - p0.z);
        for (const s of [-1, 1]) {
          const px = bx + r0.rx * (hw + 1.6) * s;
          const pz = bz + r0.rz * (hw + 1.6) * s;
          steelB.box(px, by + 22, pz, 2.6, 54, 2.6, yaw);
          neonB.box(px, by + 49.5, pz, 1.4, 1.4, 1.4, yaw, 0.22, 0.94, 1.18);
        }
        // Overhead glowing cable-stay bridge crossbar
        steelB.box(bx, by + 44, bz, (hw + 2.2) * 2, 2.4, 2.4, yaw);
        neonB.box(bx, by + 42.6, bz, (hw + 2.0) * 2, 0.5, 0.5, yaw, 0.18, 0.94, 1.18);
      }

      // 6. Tokyo Xtreme Racer Shutokou Urban Underpass (tiled concrete walls, structural ribs, rhythmic sodium/cyan light bays & floor pools!)
      if (isTunnel) {
        const mx = (p0.x + p1.x) * 0.5;
        const mz = (p0.z + p1.z) * 0.5;
        const yaw = Math.atan2(p1.x - p0.x, p1.z - p0.z);
        const fx = (p1.x - p0.x) / segLen, fz = (p1.z - p0.z) / segLen;
        const tLen = Math.max(40, segLen - 52);
        const tunH = 9.2;
        const tileRep = Math.max(2, Math.round(tLen / 12));
        // Solid reinforced concrete underpass roof slab + upper deck parapet (tiled panels!)
        tunnelB.box(mx, tunH + 1.1, mz, seg.width + 4.4, 2.2, tLen, yaw, 1, 1, 1, tileRep);
        // Tight rhythmic Shutokou ceiling steel ribs, side concrete pilasters & warm-sodium / cyan light bays every 14m!
        let bayIdx = 0;
        for (let d = -tLen * 0.46; d <= tLen * 0.46; d += 14) {
          const rx = mx + fx * d, rz = mz + fz * d;
          const isCyanBay = (bayIdx & 3) === 2;
          const lr = isCyanBay ? 0.30 : 1.45;
          const lg = isCyanBay ? 1.25 : 0.96;
          const lb = isCyanBay ? 1.55 : 0.46;
          // Overhead box-girder rib + twin recessed linear fluorescent bays
          steelB.box(rx, tunH - 0.22, rz, seg.width + 0.8, 0.44, 0.72, yaw);
          neonB.box(rx - r0.rx * (hw * 0.42), tunH - 0.42, rz - r0.rz * (hw * 0.42), seg.width * 0.34, 0.14, 2.8, yaw, lr, lg, lb);
          neonB.box(rx + r0.rx * (hw * 0.42), tunH - 0.42, rz + r0.rz * (hw * 0.42), seg.width * 0.34, 0.14, 2.8, yaw, lr, lg, lb);
          // Side wall structural pilasters + amber cat's-eye wall markers
          for (const s of [-1, 1]) {
            const px = rx + r0.rx * (hw + 0.02) * s;
            const pz = rz + r0.rz * (hw + 0.02) * s;
            steelB.box(px, tunH * 0.5, pz, 0.42, tunH - 0.3, 0.64, yaw);
            neonB.box(px - r0.rx * 0.22 * s, 1.35, pz - r0.rz * 0.22 * s, 0.12, 0.42, 0.36, yaw, 1.45, 0.72, 0.16);
          }
          // Luminous pool cast straight onto wet tunnel asphalt under each ceiling light bay!
          if (y0 === y1) {
            const prx = r0.rx * (hw * 0.86), prz = r0.rz * (hw * 0.86);
            const pfx = fx * 8.5, pfz = fz * 8.5;
            const py = y0 + 0.018;
            pools.quad(
              rx - prx - pfx, py, rz - prz - pfz,
              rx + prx - pfx, py, rz + prz - pfz,
              rx + prx + pfx, py, rz + prz + pfz,
              rx - prx + pfx, py, rz - prz + pfz,
              0, 1, 0, 0, 0, 1, 1,
              lr * 0.52, lg * 0.52, lb * 0.52
            );
          }
          bayIdx++;
        }
        // Entrance & exit architectural portal headers with dual cyber/amber warning strips
        for (const endS of [-1, 1]) {
          const px = mx + fx * (tLen * 0.5) * endS;
          const pz = mz + fz * (tLen * 0.5) * endS;
          curbB.box(px, tunH + 2.4, pz, seg.width + 5.2, 1.8, 2.2, yaw);
          neonB.box(px, tunH + 0.15, pz, seg.width + 1.2, 0.34, 0.42, yaw, 1.35, 0.82, 0.24);
          neonB.box(px, tunH - 0.35, pz, seg.width + 0.4, 0.16, 0.32, yaw, 0.22, 1.15, 1.45);
        }
        for (const s of [-1, 1]) {
          const wx = mx + r0.rx * (hw + 1.1) * s;
          const wz = mz + r0.rz * (hw + 1.1) * s;
          // Tiled Shutokou concrete & lower wainscoting wall (12m panel repeat!)
          tunnelB.box(wx, tunH * 0.5, wz, 2.0, tunH, tLen, yaw, 1, 1, 1, tileRep);
          // Raised sidewalk service curb + horizontal cable conduit along upper wall
          steelB.box(mx + r0.rx * (hw - 0.12) * s, 0.38, mz + r0.rz * (hw - 0.12) * s, 0.55, 0.76, tLen * 0.98, yaw);
          steelB.box(mx + r0.rx * (hw + 0.04) * s, 7.1, mz + r0.rz * (hw + 0.04) * s, 0.26, 0.32, tLen * 0.96, yaw);
          // Crisp warm-amber guide strip + subtle lower cyan accent line
          neonB.box(
            mx + r0.rx * (hw + 0.04) * s, 3.65, mz + r0.rz * (hw + 0.04) * s,
            0.14, 0.18, tLen * 0.94, yaw, 1.25, 0.88, 0.44
          );
          const alongX = Math.abs(p1.x - p0.x) > Math.abs(p1.z - p0.z);
          if (alongX) {
            colliders.push({ minX: wx - tLen * 0.5, maxX: wx + tLen * 0.5, minZ: wz - 1.0, maxZ: wz + 1.0 });
          } else {
            colliders.push({ minX: wx - 1.0, maxX: wx + 1.0, minZ: wz - tLen * 0.5, maxZ: wz + tLen * 0.5 });
          }
        }
      }

      accumDist += segLen;
    }

    // Shanghai Nanpu/Yangpu-Style Cable-Stayed Bridge Pylons & Fanned Steel Stay Cables on River Bridges!
    if (isBridge && seg.category === 'bridge' && pts.length >= 6) {
      const midIdx = Math.floor(pts.length * 0.5);
      const midPt = pts[midIdx];
      if (midPt.y > 6 && isWaterAt(midPt.x, midPt.z, 2)) {
        const pylonIndices = [Math.floor(pts.length * 0.34), Math.floor(pts.length * 0.66)];
        for (const pIdx of pylonIndices) {
          const pt = pts[pIdx];
          if (pt.x < minX || pt.x >= maxX || pt.z < minZ || pt.z >= maxZ) continue;
          const rt = rights[pIdx];
          const fPrev = pts[Math.max(0, pIdx - 1)];
          const fNext = pts[Math.min(pts.length - 1, pIdx + 1)];
          const fdx = fNext.x - fPrev.x, fdz = fNext.z - fPrev.z;
          const flen = Math.hypot(fdx, fdz) || 1;
          const fx = fdx / flen, fz = fdz / flen;
          const rotY = Math.atan2(fx, fz);
          const towerH = 44;
          const topY = pt.y + towerH;

          // Twin structural bridge pylon legs + upper cross-portal + warm architectural crown strip
          for (const s of [-1, 1]) {
            const px = pt.x + rt.rx * (hw + 1.4) * s;
            const pz = pt.z + rt.rz * (hw + 1.4) * s;
            curbB.box(px, pt.y + towerH * 0.5 - 5, pz, 2.6, towerH + 10, 2.8, rotY);
            // Fanned steel suspension stay cables sweeping fore & aft from pylon head down to bridge deck!
            for (const dir of [-1, 1]) {
              for (let c = 1; c <= 5; c++) {
                const reach = c * 15.5;
                const ax = px;
                const ay = topY - c * 2.4;
                const az = pz;
                const bx = px + fx * dir * reach;
                const by = pt.y + 1.0;
                const bz = pz + fz * dir * reach;
                const cw = 0.16;
                steelB.quad(
                  ax - rt.rx * cw, ay, az - rt.rz * cw,
                  ax + rt.rx * cw, ay, az + rt.rz * cw,
                  bx + rt.rx * cw, by, bz + rt.rz * cw,
                  bx - rt.rx * cw, by, bz - rt.rz * cw,
                  0, 1, 0
                );
              }
            }
          }
          // Overhead bridge portal cross-beam connecting twin pylon legs + restrained gold/cyan LED bar
          curbB.box(pt.x, topY - 4.5, pt.z, (hw + 2.4) * 2, 2.4, 2.2, rotY);
          curbB.box(pt.x, pt.y + 12.5, pt.z, (hw + 2.2) * 2, 1.8, 2.0, rotY);
          neonB.box(pt.x, topY - 3.0, pt.z, (hw + 1.8) * 2, 0.55, 0.7, rotY, 0.95, 0.82, 0.42);
        }
      }
    }
  }

  // 7. Smooth Intersection Asphalt Plates & Zebra Crosswalks for all nodes owned by this chunk
  for (let i = 0; i < graph.nodes.length; i++) {
    const nd = graph.nodes[i];
    if (nd.x < minX || nd.x >= maxX || nd.z < minZ || nd.z >= maxZ) continue;
    if (nd.segmentIds.length === 0) continue;

    const r = apronRadius(graph, nd.id);
    if (!r) continue;
    roadB.quad(
      nd.x - r, 0.036, nd.z - r,
      nd.x + r, 0.036, nd.z - r,
      nd.x + r, 0.036, nd.z + r,
      nd.x - r, 0.036, nd.z + r,
      0, 1, 0,
      0, 0, (r * 2) / 24, (r * 2) / 24
    );

    // Cantilevered traffic lights at 4-way and T intersections.
    if (nd.neighbors.length >= 3) {
      // Corner cantilevered traffic signal masts with red/green lenses
      const corner = r + 1.4;
      for (const cs of [-1, 1]) {
        const px = nd.x + cs * corner, pz = nd.z + cs * corner;
        if (isWaterAt(px, pz, 1)) continue;
        steelB.box(px, 3.2, pz, 0.24, 6.4, 0.24);
        steelB.box(px - cs * 2.2, 6.2, pz, 4.4, 0.20, 0.20);
        steelB.box(px - cs * 3.8, 5.75, pz, 0.36, 0.92, 0.32);
        const green = ((nd.id + (cs > 0 ? 1 : 0)) & 1) === 0;
        neonB.box(px - cs * 3.8, green ? 5.52 : 5.98, pz, 0.22, 0.22, 0.38, green ? 0.22 : 1.12, green ? 1.05 : 0.20, green ? 0.48 : 0.22);
      }
    }
  }

  const pushMesh = (b: MeshBuilder, mat: THREE.Material) => {
    const geo = b.toGeometry();
    if (!geo) return;
    disposables.push(geo);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.frustumCulled = true;
    group.add(mesh);
  };

  // Merge tree trunks into steelB so boulevard trees stay 100% solid while cutting 1 draw call per chunk!
  for (let i = 0; i < trunkB.pos.length; i++) steelB.pos.push(trunkB.pos[i]);
  for (let i = 0; i < trunkB.norm.length; i++) steelB.norm.push(trunkB.norm[i]);
  for (let i = 0; i < trunkB.uv.length; i++) steelB.uv.push(trunkB.uv[i]);

  pushMesh(roadB, mats.wetAsphaltMat);
  pushMesh(bridgeB, mats.bridgeDeckMat);
  pushMesh(sidewalkB, mats.sidewalkMat);
  pushMesh(curbB, mats.barrierConcreteMat);
  pushMesh(markingB, mats.roadMarkingsMat);
  pushMesh(steelB, mats.poleSteelMat);
  finishLighting(neonB, panels);
  pushMesh(neonB, mats.lampHeadMat);
  pushMesh(pools, mats.lampPoolMat);
  pushMesh(tunnelB, mats.tunnelWallMat);
  pushMesh(foliageB, mats.foliageMat);

  return { group, disposables, colliders };
}
