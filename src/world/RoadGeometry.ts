// Chunk-local procedural road, curved highway, elevated bridge, urban tunnel,
// intersection apron, lane markings, neon barrier, sidewalk & streetlight geometry builder.
// Uses direct BufferGeometry vertex batching for sub-2ms streaming builds and minimal draw calls.

import * as THREE from 'three';
import { CHUNK_SIZE } from '../core/Config';
import { DISTRICTS, isWaterAt } from './Districts';
import type { RoadGraph } from './RoadGraph';
import type { EnvironmentMaterials } from './Materials';
import type { RoadSegment, Aabb } from '../types';

export interface BuiltRoadChunk {
  group: THREE.Group;
  disposables: THREE.BufferGeometry[];
  colliders: Aabb[];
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
    this.pos.push(
      x0, y0, z0, x1, y1, z1, x2, y2, z2,
      x0, y0, z0, x2, y2, z2, x3, y3, z3,
    );
    for (let i = 0; i < 6; i++) this.norm.push(nx, ny, nz);
    this.uv.push(u0, v0, u1, v0, u1, v1, u0, v0, u1, v1, u0, v1);
    if (this.useColor) {
      for (let i = 0; i < 6; i++) this.col.push(r, g, b);
    }
  }

  // Axis-aligned or yaw-rotated 3D box (6 faces, 12 tris)
  box(
    cx: number, cy: number, cz: number,
    w: number, h: number, d: number,
    rotY = 0, r = 1, g = 1, b = 1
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
    this.quad(x00, y1, z00, x01, y1, z01, x11, y1, z11, x10, y1, z10, 0, 1, 0, 0, 0, 1, 1, r, g, b);
    // Bottom (-Y) — critical for solid urban tunnel roofs & overhead crossbeams!
    this.quad(x00, y0, z00, x10, y0, z10, x11, y0, z11, x01, y0, z01, 0, -1, 0, 0, 0, 1, 1, r, g, b);
    // Front (+Z local)
    this.quad(x01, y0, z01, x11, y0, z11, x11, y1, z11, x01, y1, z01, s, 0, c, 0, 0, 1, 1, r, g, b);
    // Back (-Z local)
    this.quad(x10, y0, z10, x00, y0, z00, x00, y1, z00, x10, y1, z10, -s, 0, -c, 0, 0, 1, 1, r, g, b);
    // Right (+X local)
    this.quad(x11, y0, z11, x10, y0, z10, x10, y1, z10, x11, y1, z11, c, 0, -s, 0, 0, 1, 1, r, g, b);
    // Left (-X local)
    this.quad(x00, y0, z00, x01, y0, z01, x01, y1, z01, x00, y1, z00, -c, 0, s, 0, 0, 1, 1, r, g, b);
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

  const tmpCol = new THREE.Color();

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
    tmpCol.setHex(dInfo.accentHex);

    const targetRoad = roadB;
    const baseYOff = isBridge ? 0.04 : 0.028;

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

      // 1. Wet asphalt road deck quad
      targetRoad.quad(
        p0.x - r0.rx * hw, y0, p0.z - r0.rz * hw,
        p0.x + r0.rx * hw, y0, p0.z + r0.rz * hw,
        p1.x + r1.rx * hw, y1, p1.z + r1.rz * hw,
        p1.x - r1.rx * hw, y1, p1.z - r1.rz * hw,
        0, 1, 0,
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
          0, -1, 0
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
            r0.rx * s, 0.2, r0.rz * s, 0, 0, 1, 1,
            nr, ng, nb
          );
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
      if (!isBridge && !isAlley) {
        const swW = isExp ? 1.8 : 3.4;
        for (const s of [-1, 1]) {
          const in0x = p0.x + r0.rx * hw * s, in0z = p0.z + r0.rz * hw * s;
          const in1x = p1.x + r1.rx * hw * s, in1z = p1.z + r1.rz * hw * s;
          const out0x = p0.x + r0.rx * (hw + swW) * s, out0z = p0.z + r0.rz * (hw + swW) * s;
          const out1x = p1.x + r1.rx * (hw + swW) * s, out1z = p1.z + r1.rz * (hw + swW) * s;
          if (!isWaterAt((out0x + out1x) * 0.5, (out0z + out1z) * 0.5, 1)) {
            sidewalkB.quad(
              in0x, 0.04, in0z, out0x, 0.04, out0z, out1x, 0.04, out1z, in1x, 0.04, in1z,
              0, 1, 0, 0, v0 * 2, 0.5, v1 * 2
            );
            // Raised curb edge or futuristic expressway neon barrier!
            const bh = (isExp || isCoastal || isSecurity) ? 0.72 : 0.24;
            const bx0 = p0.x + r0.rx * (hw + 0.25) * s, bz0 = p0.z + r0.rz * (hw + 0.25) * s;
            const bx1 = p1.x + r1.rx * (hw + 0.25) * s, bz1 = p1.z + r1.rz * (hw + 0.25) * s;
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
                0, 1, 0, 0, 0, 1, 1, nr, ng, nb
              );
            }
          }
        }
      }

      // 3. Crisp high-speed road markings (double amber centerline, white shoulders, dashed lane lines!)
      const ym0 = y0 + 0.03;
      const ym1 = y1 + 0.03;
      const addRibbon = (latOff: number, wHalf: number, mr: number, mg: number, mb: number, tStart = 0, tEnd = 1) => {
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
          0, 1, 0, 0, 0, 1, 1, mr, mg, mb
        );
      };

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
        const sx = p0.x + (p1.x - p0.x) * u;
        const sz = p0.z + (p1.z - p0.z) * u;
        const sy = ym0 + (ym1 - ym0) * u + 0.02;
        neonB.box(sx, sy, sz, 0.22, 0.06, 0.26, 0, 1.05, 0.78, 0.28);
      }

      // 4. Street-level depth: cantilevered streetlights, boulevard trees in planters & glass bus shelters!
      if (!isAlley && !isTunnel) {
        const yaw = Math.atan2(p1.x - p0.x, p1.z - p0.z);
        const lampC = new THREE.Color(dInfo.lampHex);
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
            const armX = lx - rux * 1.35 * s;
            const armZ = lz - ruz * 1.35 * s;
            steelB.box(armX, ly + 6.72, armZ, 2.7, 0.16, 0.20, yaw);
            const headX = lx - rux * 2.35 * s;
            const headZ = lz - ruz * 2.35 * s;
            neonB.box(headX, ly + 6.62, headZ, 0.85, 0.14, 0.36, yaw, lampC.r * 1.08, lampC.g * 1.08, lampC.b * 1.08);

            // Sculpted boulevard street trees in granite planters (every other streetlight span along sidewalks!)
            if (canHaveTrees && d + 24 < segLen - 20) {
              const tu = (d + 24) / segLen;
              const tx = p0.x + (p1.x - p0.x) * tu + rux * (hw + 2.4) * s;
              const tz = p0.z + (p1.z - p0.z) * tu + ruz * (hw + 2.4) * s;
              if (!isWaterAt(tx, tz, 1.5)) {
                const tSeed = Math.abs(Math.sin(tx * 0.13 + tz * 0.27));
                const tScale = 0.88 + tSeed * 0.32;
                const tRot = yaw + tSeed * 4.2;
                curbB.box(tx, 0.22, tz, 1.65, 0.44, 1.65, yaw);
                // Tapered round tree trunk + subtle upper fork
                trunkB.taperedCylinder(tx, 0.35, tz, 0.24 * tScale, 0.13 * tScale, 3.0 * tScale, 6, tRot);
                // Multi-cluster organic sculpted foliage crown (zero blocky cubes!)
                foliageB.organicCrown(tx, 3.85 * tScale, tz, 2.05 * tScale, 1.85 * tScale, 1.95 * tScale, tRot);
                foliageB.organicCrown(
                  tx + Math.cos(tRot) * 0.72 * tScale,
                  4.55 * tScale,
                  tz + Math.sin(tRot) * 0.72 * tScale,
                  1.42 * tScale, 1.25 * tScale, 1.38 * tScale,
                  tRot + 1.1
                );
                foliageB.organicCrown(
                  tx - Math.cos(tRot + 0.9) * 0.65 * tScale,
                  3.55 * tScale,
                  tz - Math.sin(tRot + 0.9) * 0.65 * tScale,
                  1.30 * tScale, 1.10 * tScale, 1.25 * tScale,
                  tRot + 2.3
                );
              }
            }
          }
        }
        // Illuminated urban transit bus-stop shelter near mid-block on wide avenues!
        if (!isBridge && !isExp && segLen > 200 && seg.width >= 20) {
          const sx = (p0.x + p1.x) * 0.5 + r0.rx * (hw + 2.3);
          const sz = (p0.z + p1.z) * 0.5 + r0.rz * (hw + 2.3);
          if (!isWaterAt(sx, sz, 2)) {
            steelB.box(sx, 1.55, sz, 1.6, 3.1, 6.4, yaw);
            neonB.box(sx, 2.95, sz, 1.7, 0.22, 6.2, yaw, 0.96, 0.86, 0.62);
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

      // 6. Realistic Illuminated Urban Underpass Enclosure (overhead bridge deck, ceiling LED bays, portal lintels & side walls!)
      if (isTunnel) {
        const mx = (p0.x + p1.x) * 0.5;
        const mz = (p0.z + p1.z) * 0.5;
        const yaw = Math.atan2(p1.x - p0.x, p1.z - p0.z);
        const fx = (p1.x - p0.x) / segLen, fz = (p1.z - p0.z) / segLen;
        const tLen = Math.max(40, segLen - 52);
        const tunH = 9.2;
        // Solid reinforced concrete underpass roof slab + upper deck parapet
        tunnelB.box(mx, tunH + 1.1, mz, seg.width + 4.4, 2.2, tLen, yaw);
        // Overhead structural ribs & recessed luminous ceiling light panels every 22m!
        for (let d = -tLen * 0.45; d <= tLen * 0.45; d += 22) {
          const rx = mx + fx * d, rz = mz + fz * d;
          steelB.box(rx, tunH - 0.18, rz, seg.width + 1.0, 0.36, 0.9, yaw);
          neonB.box(rx, tunH - 0.38, rz, seg.width * 0.52, 0.14, 1.4, yaw, 1.0, 0.86, 0.62);
        }
        // Entrance & exit architectural portal headers with safety amber warning strips
        for (const endS of [-1, 1]) {
          const px = mx + fx * (tLen * 0.5) * endS;
          const pz = mz + fz * (tLen * 0.5) * endS;
          curbB.box(px, tunH + 2.4, pz, seg.width + 5.2, 1.8, 2.2, yaw);
          neonB.box(px, tunH + 0.15, pz, seg.width + 1.2, 0.32, 0.4, yaw, 1.08, 0.72, 0.22);
        }
        for (const s of [-1, 1]) {
          const wx = mx + r0.rx * (hw + 1.1) * s;
          const wz = mz + r0.rz * (hw + 1.1) * s;
          tunnelB.box(wx, tunH * 0.5, wz, 2.0, tunH, tLen, yaw);
          neonB.box(
            mx + r0.rx * (hw + 0.05) * s, 4.8, mz + r0.rz * (hw + 0.05) * s,
            0.18, 0.24, tLen * 0.94, yaw, 0.98, 0.82, 0.52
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

    // Widest connected road determines intersection apron radius
    let maxW = 18;
    let hasBridgeOnly = true;
    for (const sid of nd.segmentIds) {
      const s = graph.segments[sid];
      if (s.width > maxW) maxW = s.width;
      if (!s.isBridge) hasBridgeOnly = false;
    }
    if (hasBridgeOnly) continue;

    const r = maxW * 0.55;
    roadB.quad(
      nd.x - r, 0.036, nd.z - r,
      nd.x + r, 0.036, nd.z - r,
      nd.x + r, 0.036, nd.z + r,
      nd.x - r, 0.036, nd.z + r,
      0, 1, 0,
      0, 0, (r * 2) / 24, (r * 2) / 24
    );

    // Crisp zebra crosswalk stripes + realistic cantilevered traffic lights at 4-way & T intersections!
    if (nd.neighbors.length >= 3) {
      const cwOff = r + 1.8;
      for (let t = -3; t <= 3; t++) {
        const s = t * 2.1;
        markingB.quad(nd.x + s - 0.32, 0.062, nd.z + cwOff - 1.1, nd.x + s + 0.32, 0.062, nd.z + cwOff - 1.1, nd.x + s + 0.32, 0.062, nd.z + cwOff + 1.1, nd.x + s - 0.32, 0.062, nd.z + cwOff + 1.1, 0, 1, 0, 0, 0, 1, 1, 0.72, 0.78, 0.86);
        markingB.quad(nd.x + s - 0.32, 0.062, nd.z - cwOff - 1.1, nd.x + s + 0.32, 0.062, nd.z - cwOff - 1.1, nd.x + s + 0.32, 0.062, nd.z - cwOff + 1.1, nd.x + s - 0.32, 0.062, nd.z - cwOff + 1.1, 0, 1, 0, 0, 0, 1, 1, 0.72, 0.78, 0.86);
      }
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
  pushMesh(sidewalkB, mats.sidewalkMat);
  pushMesh(curbB, mats.barrierConcreteMat);
  pushMesh(markingB, mats.roadMarkingsMat);
  pushMesh(steelB, mats.poleSteelMat);
  pushMesh(neonB, mats.lampHeadMat);
  pushMesh(tunnelB, mats.tunnelWallMat);
  pushMesh(foliageB, mats.foliageMat);
  void bridgeB;

  return { group, disposables, colliders };
}
