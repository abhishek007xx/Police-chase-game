// Realistic Shanghai Architectural Generator — 8 genuinely distinct building silhouettes:
//  1. Sloped/Wedge-Crown Modern Glass Skyscraper (Shanghai IFC / Wheelock Square style)
//  2. Jin Mao-Inspired Stepped Art-Deco Pagoda Skyscraper (4-5 tapered setbacks + finial)
//  3. Octagonal / Cylindrical Curved Glass Tower (breaks boxy grid completely!)
//  4. Podium + Offset Slender Tower (wide granite/glass commercial base + asymmetric tower)
//  5. L-Shaped Urban Courtyard Complex (perpendicular residential/office wings)
//  6. Twin-Slab Sky-Lobby Tower (two parallel slabs linked by glass skybridge)
//  7. Puxi Heritage Limestone / Granite Mid-Rise (Bund classical stone + cornice + hipped/gabled roof)
//  8. Industrial Sawtooth-Roof Factory & Cylindrical Storage Silos
// Plus: rooftop HVAC/penthouses/parapets, street-level stone plaza bases, restrained realistic
// nighttime illumination (selective neon, NOT neon cubes everywhere!), 8 iconic Shanghai landmarks,
// and exact-lot-matched Global Skyline LOD!

import * as THREE from 'three';
import { CHUNK_SIZE, EXTENT, ROAD_HALF } from '../core/Config';
import { hash01 } from '../utils/math';
import { finishLighting, panel, shopColor, shopFor } from './StreetAtlas';
import { mergeStaticGroupByMaterial } from '../utils/MergeByMaterial';
import {
  CITY_LANDMARKS, HERO_MEGATOWER_PADS, CITY_DESTINATION, DISTRICTS,
  districtIdAt, isWaterAt,
} from './Districts';
import type { RoadGraph } from './RoadGraph';
import type { EnvironmentMaterials, FacadeStyleId } from './Materials';
import type { Aabb, DistrictId } from '../types';

const SHARED_BILLBOARD_GEO = new THREE.PlaneGeometry(1, 1);

export interface BuildingLot {
  x: number;
  z: number;
  w: number;
  d: number;
  h: number;
  district: DistrictId;
  archetype: number; // 0..7 distinct architectural silhouette
  seed: number;
}

export interface BuiltBuildingChunk {
  group: THREE.Group;
  disposables: THREE.BufferGeometry[];
  colliders: Aabb[];
}

export interface LandmarkAnimRefs {
  rings: THREE.Mesh[];
  lighthouseBeam: THREE.Group | null;
  searchlights: THREE.Object3D[];
  beaconMesh: THREE.InstancedMesh | null;
}

// Fast direct architectural BufferGeometry batcher supporting rectangular, octagonal,
// sloped-wedge crown, pitched/sawtooth roof, and parapet silhouettes with world-scaled UVs!
class ArchBuilder {
  pos: number[] = [];
  norm: number[] = [];
  uv: number[] = [];
  col: number[] = [];
  useColor: boolean;

  constructor(useColor = false) { this.useColor = useColor; }

  private tri(
    x0: number, y0: number, z0: number,
    x1: number, y1: number, z1: number,
    x2: number, y2: number, z2: number,
    nx: number, ny: number, nz: number,
    u0 = 0, v0 = 0, u1 = 1, v1 = 0, u2 = 0.5, v2 = 1,
    r = 1, g = 1, b = 1
  ): void {
    this.pos.push(x0, y0, z0, x1, y1, z1, x2, y2, z2);
    for (let i = 0; i < 3; i++) this.norm.push(nx, ny, nz);
    this.uv.push(u0, v0, u1, v1, u2, v2);
    if (this.useColor) { for (let i = 0; i < 3; i++) this.col.push(r, g, b); }
  }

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
    if (this.useColor) { for (let i = 0; i < 6; i++) this.col.push(r, g, b); }
  }

  // Rectangular facade walls with realistic world-scaled window UVs
  walls(cx: number, yBase: number, cz: number, w: number, h: number, d: number, uvScale = 28): void {
    const hw = w * 0.5, hd = d * 0.5;
    const y0 = yBase, y1 = yBase + h;
    const uw = Math.max(0.5, w / uvScale);
    const ud = Math.max(0.5, d / uvScale);
    const vh = Math.max(0.5, h / (uvScale * 1.9));
    this.quad(cx - hw, y0, cz + hd, cx + hw, y0, cz + hd, cx + hw, y1, cz + hd, cx - hw, y1, cz + hd, 0, 0, 1, 0, 0, uw, vh);
    this.quad(cx + hw, y0, cz - hd, cx - hw, y0, cz - hd, cx - hw, y1, cz - hd, cx + hw, y1, cz - hd, 0, 0, -1, 0, 0, uw, vh);
    this.quad(cx + hw, y0, cz + hd, cx + hw, y0, cz - hd, cx + hw, y1, cz - hd, cx + hw, y1, cz + hd, 1, 0, 0, 0, 0, ud, vh);
    this.quad(cx - hw, y0, cz - hd, cx - hw, y0, cz + hd, cx - hw, y1, cz + hd, cx - hw, y1, cz - hd, -1, 0, 0, 0, 0, ud, vh);
  }

  // Multi-sided Cylindrical / Octagonal / Hexagonal Architectural Tower (true curved skyline variety!)
  prismTower(cx: number, yBase: number, cz: number, rx: number, rz: number, h: number, sides = 8, uvScale = 28, topScale = 1.0): void {
    const y0 = yBase, y1 = yBase + h;
    const vh = Math.max(0.5, h / (uvScale * 1.9));
    for (let i = 0; i < sides; i++) {
      const a0 = (i / sides) * Math.PI * 2 + Math.PI / sides;
      const a1 = ((i + 1) / sides) * Math.PI * 2 + Math.PI / sides;
      const c0 = Math.cos(a0), s0 = Math.sin(a0);
      const c1 = Math.cos(a1), s1 = Math.sin(a1);
      const x0b = cx + c0 * rx, z0b = cz + s0 * rz;
      const x1b = cx + c1 * rx, z1b = cz + s1 * rz;
      const x0t = cx + c0 * rx * topScale, z0t = cz + s0 * rz * topScale;
      const x1t = cx + c1 * rx * topScale, z1t = cz + s1 * rz * topScale;
      const nm = (a0 + a1) * 0.5;
      const faceW = Math.hypot(x1b - x0b, z1b - z0b);
      const u = Math.max(0.25, faceW / uvScale);
      this.quad(x1b, y0, z1b, x0b, y0, z0b, x0t, y1, z0t, x1t, y1, z1t, Math.cos(nm), 0, Math.sin(nm), 0, 0, u, vh);
    }
  }

  // Sloped / Angled Wedge Skyscraper Crown (classic modern Shanghai tapered glass roof!)
  slopedCrown(cx: number, yBase: number, cz: number, w: number, d: number, crownH: number, dir: 0 | 1 | 2 | 3, uvScale = 28): void {
    const hw = w * 0.5, hd = d * 0.5;
    // 4 corner heights: two high (yBase + crownH), two low (yBase)
    const hFL = (dir === 0 || dir === 3) ? crownH : 0; // -x, +z
    const hFR = (dir === 0 || dir === 1) ? crownH : 0; // +x, +z
    const hBR = (dir === 2 || dir === 1) ? crownH : 0; // +x, -z
    const hBL = (dir === 2 || dir === 3) ? crownH : 0; // -x, -z
    const vh = Math.max(0.3, crownH / (uvScale * 1.9));
    const uw = Math.max(0.4, w / uvScale), ud = Math.max(0.4, d / uvScale);

    // Sloped roof plane
    const snx = dir === 1 ? -0.45 : dir === 3 ? 0.45 : 0;
    const snz = dir === 0 ? -0.45 : dir === 2 ? 0.45 : 0;
    this.quad(
      cx - hw, yBase + hBL, cz - hd,
      cx - hw, yBase + hFL, cz + hd,
      cx + hw, yBase + hFR, cz + hd,
      cx + hw, yBase + hBR, cz - hd,
      snx, 0.88, snz, 0, 0, uw, ud
    );
    // Vertical gable/high-wall triangles & quads closing the wedge
    if (hFL > 0 || hFR > 0) this.quad(cx - hw, yBase, cz + hd, cx + hw, yBase, cz + hd, cx + hw, yBase + hFR, cz + hd, cx - hw, yBase + hFL, cz + hd, 0, 0, 1, 0, 0, uw, vh);
    if (hBL > 0 || hBR > 0) this.quad(cx + hw, yBase, cz - hd, cx - hw, yBase, cz - hd, cx - hw, yBase + hBL, cz - hd, cx + hw, yBase + hBR, cz - hd, 0, 0, -1, 0, 0, uw, vh);
    if (hFR > 0 || hBR > 0) this.quad(cx + hw, yBase, cz + hd, cx + hw, yBase, cz - hd, cx + hw, yBase + hBR, cz - hd, cx + hw, yBase + hFR, cz + hd, 1, 0, 0, 0, 0, ud, vh);
    if (hFL > 0 || hBL > 0) this.quad(cx - hw, yBase, cz - hd, cx - hw, yBase, cz + hd, cx - hw, yBase + hFL, cz + hd, cx - hw, yBase + hBL, cz - hd, -1, 0, 0, 0, 0, ud, vh);
  }

  // Pitched Gable / Sawtooth Factory Roof
  gableRoof(cx: number, yBase: number, cz: number, w: number, d: number, ridgeH: number): void {
    const hw = w * 0.5, hd = d * 0.5;
    const y0 = yBase, y1 = yBase + ridgeH;
    // Left & right slopes
    this.quad(cx - hw, y0, cz - hd, cx - hw, y0, cz + hd, cx, y1, cz + hd, cx, y1, cz - hd, -0.5, 0.86, 0, 0, 0, 1, 1);
    this.quad(cx, y1, cz - hd, cx, y1, cz + hd, cx + hw, y0, cz + hd, cx + hw, y0, cz - hd, 0.5, 0.86, 0, 0, 0, 1, 1);
    // Front & back gable triangles
    this.tri(cx - hw, y0, cz + hd, cx + hw, y0, cz + hd, cx, y1, cz + hd, 0, 0, 1);
    this.tri(cx + hw, y0, cz - hd, cx - hw, y0, cz - hd, cx, y1, cz - hd, 0, 0, -1);
  }

  // Solid box (top + 4 sides)
  box(cx: number, cy: number, cz: number, w: number, h: number, d: number, r = 1, g = 1, b = 1): void {
    const hw = w * 0.5, hh = h * 0.5, hd = d * 0.5;
    const y0 = cy - hh, y1 = cy + hh;
    this.quad(cx - hw, y1, cz - hd, cx - hw, y1, cz + hd, cx + hw, y1, cz + hd, cx + hw, y1, cz - hd, 0, 1, 0, 0, 0, 1, 1, r, g, b);
    this.quad(cx - hw, y0, cz + hd, cx + hw, y0, cz + hd, cx + hw, y1, cz + hd, cx - hw, y1, cz + hd, 0, 0, 1, 0, 0, 1, 1, r, g, b);
    this.quad(cx + hw, y0, cz - hd, cx - hw, y0, cz - hd, cx - hw, y1, cz - hd, cx + hw, y1, cz - hd, 0, 0, -1, 0, 0, 1, 1, r, g, b);
    this.quad(cx + hw, y0, cz + hd, cx + hw, y0, cz - hd, cx + hw, y1, cz - hd, cx + hw, y1, cz + hd, 1, 0, 0, 0, 0, 1, 1, r, g, b);
    this.quad(cx - hw, y0, cz - hd, cx - hw, y0, cz + hd, cx - hw, y1, cz + hd, cx - hw, y1, cz - hd, -1, 0, 0, 0, 0, 1, 1, r, g, b);
  }

  // Architectural roof parapet + HVAC / penthouse details
  rooftopDetail(cx: number, yTop: number, cz: number, w: number, d: number, seed: number): void {
    // Raised concrete parapet rim (gives real rooftop depth!)
    const rimH = 1.0, rimT = 0.7;
    this.box(cx, yTop + rimH * 0.5, cz + d * 0.5 - rimT * 0.5, w, rimH, rimT);
    this.box(cx, yTop + rimH * 0.5, cz - d * 0.5 + rimT * 0.5, w, rimH, rimT);
    this.box(cx + w * 0.5 - rimT * 0.5, yTop + rimH * 0.5, cz, rimT, rimH, d - rimT * 2);
    this.box(cx - w * 0.5 + rimT * 0.5, yTop + rimH * 0.5, cz, rimT, rimH, d - rimT * 2);
    // Rooftop elevator penthouse + twin HVAC chillers
    if (w > 14 && d > 14) {
      const pw = w * 0.34, pd = d * 0.34, ph = 3.2 + hash01(seed * 19.1) * 3.0;
      const ox = (hash01(seed * 7.3) - 0.5) * w * 0.28;
      const oz = (hash01(seed * 11.7) - 0.5) * d * 0.28;
      this.box(cx + ox, yTop + ph * 0.5, cz + oz, pw, ph, pd);
      this.box(cx - ox * 0.8, yTop + 1.1, cz - oz * 0.8, 3.2, 2.2, 2.2);
    }
  }

  toGeometry(): THREE.BufferGeometry | null {
    if (this.pos.length === 0) return null;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3));
    geo.setAttribute('normal', new THREE.Float32BufferAttribute(this.norm, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2));
    if (this.useColor) geo.setAttribute('color', new THREE.Float32BufferAttribute(this.col, 3));
    geo.computeBoundingSphere();
    return geo;
  }
}

// ------------------------------------------------------------------
// Dense Real-City Deterministic Zoning for a 300x300m chunk:
// - Dense 6x6 (50m) wall-to-wall urban blocks in Downtown, Financial & Waterfront
// - ZERO random suburban houses in Downtown, Financial, Industrial or Inner Waterfront!
// - Residential Coastal Villas (archetype 8) strictly zoned to the West Coastal Beachfront (x < -2100)!
// - 15 genuinely distinct architectural archetypes (0..14)
// ------------------------------------------------------------------
export function computeChunkLots(cx: number, cz: number, graph: RoadGraph): BuildingLot[] {
  const lots: BuildingLot[] = [];
  const minX = cx * CHUNK_SIZE;
  const minZ = cz * CHUNK_SIZE;
  const centerDist = districtIdAt(minX + CHUNK_SIZE * 0.5, minZ + CHUNK_SIZE * 0.5);
  const denseUrban = centerDist === 'downtown' || centerDist === 'financial' || centerDist === 'waterfront';
  const SUB = denseUrban ? 6 : 5;
  const cell = CHUNK_SIZE / SUB; // 50m dense urban blocks, 60m outer districts

  for (let gx = 0; gx < SUB; gx++) {
    for (let gz = 0; gz < SUB; gz++) {
      const seed = hash01((cx * 73 + gx) * 131.7 + (cz * 97 + gz) * 53.3 + 17);
      const jit = denseUrban ? 6.5 : 10.0;
      const jx = (hash01(seed * 91.3 + gx) - 0.5) * jit;
      const jz = (hash01(seed * 47.9 + gz) - 0.5) * jit;
      const px = minX + (gx + 0.5) * cell + jx;
      const pz = minZ + (gz + 0.5) * cell + jz;

      // Stay clear of perimeter walls AND keep western sandy beach (x < -2560) & northern harbor beach (z > 2360, x < -420) open!
      if (px < -2550 || px > EXTENT - 42 || pz < -EXTENT + 42 || pz > EXTENT - 42) continue;
      if (pz > 2360 && px < -400) continue;
      if (isWaterAt(px, pz, 26)) continue;

      let nearLm = false;
      for (let li = 0; li < CITY_LANDMARKS.length; li++) {
        const lm = CITY_LANDMARKS[li];
        if (Math.hypot(px - lm.x, pz - lm.z) < 96) { nearLm = true; break; }
      }
      if (!nearLm) {
        for (let hi = 0; hi < HERO_MEGATOWER_PADS.length; hi++) {
          const hm = HERO_MEGATOWER_PADS[hi];
          if (Math.hypot(px - hm.x, pz - hm.z) < 58) { nearLm = true; break; }
        }
      }
      if (nearLm) continue;

      const district = districtIdAt(px, pz);
      const openChance =
        district === 'expressway' ? 0.28 :
        district === 'lockdown'   ? 0.18 :
        district === 'industrial' ? 0.16 :
        district === 'waterfront' ? 0.14 :
        district === 'financial'  ? 0.06 : 0.04; // Downtown & Financial packed tight like Shinjuku/Pudong!
      if (seed < openChance) continue;

      const clear = graph.clearanceFromRoads(px, pz, 56);
      if (clear < 13.8) continue;

      const maxSpan = Math.min(denseUrban ? 42 : 44, (clear - 3.6) * 1.56);
      if (maxSpan < 14) continue;

      const s1 = hash01(seed * 19.7 + 3);
      const s2 = hash01(seed * 37.1 + 11);
      const s3 = hash01(seed * 71.9 + 29);
      const sArch = hash01(seed * 113.3 + gx * 7 + gz * 13);

      const minLot = denseUrban ? 20 : 16;
      const w = Math.min(maxSpan, minLot + s1 * 24);
      const d = Math.min(maxSpan, minLot + s2 * 24);

      // Strict real-world urban zoning across 15 architectural archetypes (0..14)!
      // Archetype 8 (Detached Coastal Villa) ONLY exists on the dedicated West Coastal Beachfront (x < -2100)!
      let archetype = 0;
      let h = 50;
      if (district === 'financial') {
        // Sloped IFC (0), Jin Mao Art-Deco (1), Diagrid Octagon (2), Podium+Tower (3), Twin-Slab Arch (5), Glass Mall (10), X-Truss Exoskeleton (11), Brutalist Megatower (12)
        archetype =
          sArch < 0.14 ? 0 :
          sArch < 0.28 ? 1 :
          sArch < 0.44 ? 2 :
          sArch < 0.58 ? 3 :
          sArch < 0.70 ? 5 :
          sArch < 0.78 ? 10 :
          sArch < 0.90 ? 11 : 12;
        h = archetype === 10 ? (24 + s3 * 18) : (96 + s3 * 175);
      } else if (district === 'downtown') {
        // ZERO SUBURBAN HOUSES! Shinjuku Stacked Neon (13), Cyber Brutalist Megablock (12), X-Truss Tower (11), Terraced Sky-Garden/Deck (14), Modern Urban High-Rise (9), Bund/Puxi Heritage (6), Glass Atrium Mall (10), Podium+Tower (3), L-Courtyard (4), Sloped Modern (0)
        archetype =
          sArch < 0.20 ? 13 :
          sArch < 0.34 ? 12 :
          sArch < 0.46 ? 9 :
          sArch < 0.56 ? 10 :
          sArch < 0.66 ? 14 :
          sArch < 0.75 ? 3 :
          sArch < 0.83 ? 11 :
          sArch < 0.90 ? 6 :
          sArch < 0.95 ? 4 : 0;
        h = archetype === 13 ? (20 + s3 * 28)
          : archetype === 14 ? (18 + s3 * 22)
          : archetype === 10 ? (20 + s3 * 16)
          : archetype === 6  ? (22 + s3 * 22)
          : archetype === 9  ? (26 + s3 * 28)
          : archetype === 12 ? (52 + s3 * 74)
          : (44 + s3 * 84);
      } else if (district === 'industrial') {
        // ZERO SUBURBAN HOUSES! Sawtooth Factories (7), Cylindrical Refinery Silos (2), Brutalist Cargo Depot (12), Industrial Service Block (4)
        archetype = sArch < 0.48 ? 7 : sArch < 0.74 ? 2 : sArch < 0.88 ? 12 : 4;
        h = archetype === 7 ? (14 + s3 * 18) : archetype === 12 ? (22 + s3 * 22) : (18 + s3 * 26);
      } else if (district === 'waterfront') {
        // Dedicated Coastal Beachfront Villa Neighborhood ONLY at x < -2100! Inner Waterfront = Marina Towers, Bund Heritage, Diagrid Hotels & Glass Plazas!
        const isBeachNeighborhood = px < -2100 && pz > -1600 && pz < 2100;
        if (isBeachNeighborhood && sArch < 0.55) {
          archetype = 8;
          h = 7.4 + s3 * 3.8;
        } else {
          archetype =
            sArch < 0.22 ? 6 :
            sArch < 0.42 ? 9 :
            sArch < 0.60 ? 2 :
            sArch < 0.76 ? 3 :
            sArch < 0.88 ? 14 : 11;
          h = archetype === 6 ? (22 + s3 * 24)
            : archetype === 9 ? (24 + s3 * 26)
            : archetype === 14 ? (20 + s3 * 22)
            : (46 + s3 * 82);
        }
      } else if (district === 'lockdown') {
        // Brutalist Monoliths (12), Stepped Fortress Bunkers (1), Sloped Citadels (0), X-Truss Security Towers (11)
        archetype = sArch < 0.36 ? 12 : sArch < 0.64 ? 1 : sArch < 0.84 ? 0 : 11;
        h = 44 + s3 * 86;
      } else {
        // Expressway Corridor: Corporate Glass Parks, Modern High-Rises, Shopping Plazas & Terraced Offices (zero stray shacks!)
        archetype =
          sArch < 0.22 ? 9 :
          sArch < 0.40 ? 10 :
          sArch < 0.56 ? 0 :
          sArch < 0.72 ? 2 :
          sArch < 0.86 ? 3 : 14;
        h = archetype === 10 ? (20 + s3 * 16) : archetype === 9 ? (22 + s3 * 24) : (38 + s3 * 72);
      }

      lots.push({ x: px, z: pz, w, d, h, district, archetype, seed });
    }
  }
  return lots;
}

export interface TowerShaft {
  x: number;
  z: number;
  w: number;
  d: number;
  yBase: number;
  yTop: number;
  flatRoof: boolean;
}

// Exact rectangular shaft bounds matching each archetype's actual walls (guarantees ZERO floating neon/LEDs/masts!)
export function towerShaftFor(b: BuildingLot): TowerShaft | null {
  if (b.archetype === 0) {
    const podH = Math.min(12, b.h * 0.15);
    return { x: b.x, z: b.z, w: b.w * 0.88, d: b.d * 0.88, yBase: podH, yTop: b.h * 0.78, flatRoof: false };
  }
  if (b.archetype === 3) {
    const podH = 10 + hash01(b.seed * 17.7) * 6;
    const tw = b.w * 0.58, td = b.d * 0.62;
    const ox = (hash01(b.seed * 31.1) < 0.5 ? 1 : -1) * (b.w - tw) * 0.38;
    const oz = (hash01(b.seed * 43.3) < 0.5 ? 1 : -1) * (b.d - td) * 0.38;
    return { x: b.x + ox, z: b.z + oz, w: tw, d: td, yBase: podH, yTop: b.h, flatRoof: true };
  }
  if (b.archetype === 4) {
    // Wing A of L-shaped complex (exact solid wing, never floating over open courtyard!)
    const wA = b.w, dA = b.d * 0.46;
    const wingAZ = b.z - (b.d - dA) * 0.5;
    return { x: b.x, z: wingAZ, w: wA, d: dA, yBase: 0, yTop: b.h, flatRoof: true };
  }
  if (b.archetype === 6) {
    return { x: b.x, z: b.z, w: b.w, d: b.d, yBase: 0, yTop: b.h, flatRoof: false };
  }
  if (b.archetype === 9) {
    return { x: b.x, z: b.z, w: b.w * 0.92, d: b.d * 0.92, yBase: 0, yTop: b.h, flatRoof: b.district === 'downtown' || b.district === 'financial' };
  }
  if (b.archetype === 10) {
    return { x: b.x, z: b.z, w: b.w * 0.74, d: b.d * 0.74, yBase: b.h * 0.62, yTop: b.h, flatRoof: false };
  }
  if (b.archetype === 11) {
    return { x: b.x, z: b.z, w: b.w * 0.88, d: b.d * 0.88, yBase: 0, yTop: b.h, flatRoof: true };
  }
  if (b.archetype === 12) {
    return { x: b.x, z: b.z, w: b.w * 0.96, d: b.d * 0.96, yBase: b.h * 0.26, yTop: b.h, flatRoof: true };
  }
  if (b.archetype === 13) {
    return { x: b.x, z: b.z, w: b.w * 0.94, d: b.d * 0.94, yBase: 0, yTop: b.h, flatRoof: true };
  }
  if (b.archetype === 14) {
    return { x: b.x, z: b.z, w: b.w * 0.72, d: b.d * 0.72, yBase: b.h * 0.48, yTop: b.h, flatRoof: true };
  }
  return null;
}

export function computeChunkBuildingColliders(cx: number, cz: number, graph: RoadGraph): Aabb[] {
  const lots = computeChunkLots(cx, cz, graph);
  const out: Aabb[] = [];
  for (let i = 0; i < lots.length; i++) {
    const b = lots[i];
    out.push({ minX: b.x - b.w * 0.5, maxX: b.x + b.w * 0.5, minZ: b.z - b.d * 0.5, maxZ: b.z + b.d * 0.5 });
  }
  return out;
}

// A shop bay, projecting canopy and optional two-sided blade. Local +X follows
// the facade, +Z points out into the plaza. Everything is visual-only.
function storefront(b: BuildingLot, nx: number, nz: number, signs: ArchBuilder,
  trim: ArchBuilder, lamps: ArchBuilder, spills: ArchBuilder): void {
  const house = b.archetype === 8, apartment = b.archetype === 9;
  if ((!nx && !nz) || (house && nz === 1)) return; // preserve the porch
  const width = house ? Math.min(b.w*.74, 16) : apartment ? b.w*.92 : b.w;
  const depth = house ? Math.min(b.d*.72, 15) : apartment ? b.d*.92 : b.d;
  const span = nx ? depth : width;
  const x = b.x + nx*width*.5, z = b.z + nz*depth*.5;
  const h = house ? 3.76 : apartment ? Math.min(4.05, b.h/(Math.min(6, Math.floor(b.h/4.6))+.6)-.32) : 4.17;
  const bays = house ? 1 : Math.max(1, Math.min(3, Math.floor(span/9)));
  const step = Math.min(12.5, (span-1.2)/bays);
  const seed = b.seed*379 + nx*12 + nz*19;
  const first = shopFor(b.district, seed);
  const light = new THREE.Color(shopColor(first));
  const run = step*bays;
  let previous = -1;
  for (let k = 0; k < bays; k++) {
    const u = (k-(bays-1)*.5)*step;
    let tile = shopFor(b.district, seed+k*29);
    for (let j = 1; tile === previous && j <= 4; j++) tile = shopFor(b.district, seed+k*29+j);
    previous = tile;
    panel(signs, x+nz*u+nx*.10, h*.5+.07, z-nx*u+nz*.10, nx, nz, step-.09, h,
      'shop', tile, 1.55);
  }
  const canopy = house ? .85 : 1.26;
  trim.box(x+nx*canopy/2, h+.16, z+nz*canopy/2, nx ? canopy : run+.35, .24, nx ? run+.35 : canopy);
  lamps.box(x+nx*canopy, h+.12, z+nz*canopy, nx ? .08 : run+.23, .093, nx ? run+.23 : .08,
    light.r*2.2, light.g*2.2, light.b*2.2);
  const spread = run*.74;
  const ox = x+nx*.4, oz = z+nz*.4;
  const ax = nz*spread, az = -nx*spread;
  spills.quad(ox-ax-nx*6, .063, oz-az-nz*6, ox+ax-nx*6, .063, oz+az-nz*6,
    ox+ax+nx*6, .063, oz+az+nz*6, ox-ax+nx*6, .063, oz-az+nz*6,
    0, 1, 0, 0, 0, 1, 1, light.r*2, light.g*2, light.b*2);

  if (b.district !== 'downtown' && hash01(b.seed*49.6) < .65) return;
  const bladeH = house ? Math.min(4.3,b.h-3.9) : Math.min(b.h*.45, 9.6);
  const u = -run*.5+.35;
  const projection = bladeH*.245;
  const sx = x+nz*u+nx*(projection*.5+.14), sz = z-nx*u+nz*(projection*.5+.14);
  const sy = h+.42+bladeH*.5;
  trim.box(sx, sy, sz, nx ? projection+.31 : .32, bladeH+.22, nx ? .32 : projection+.31);
  for (const side of [-1, 1]) {
    panel(signs, sx+nz*.18*side, sy, sz-nx*.18*side, nz*side, -nx*side,
      projection, bladeH, 'blade', first, 1.6);
  }
}

export function buildBuildingChunk(
  cx: number,
  cz: number,
  graph: RoadGraph,
  mats: EnvironmentMaterials
): BuiltBuildingChunk {
  const lots = computeChunkLots(cx, cz, graph);
  const group = new THREE.Group();
  const disposables: THREE.BufferGeometry[] = [];
  const colliders: Aabb[] = [];

  const facadeBuilders: Partial<Record<DistrictId, ArchBuilder>> = {};
  const archBuilders: Partial<Record<FacadeStyleId, ArchBuilder>> = {};
  const stoneB = new ArchBuilder(false);    // Bund / Puxi heritage limestone & granite podiums!
  const brickB = new ArchBuilder(false);    // Real Poly Haven brick walls for industrial & coastal villas!
  const plasterB = new ArchBuilder(false);  // Real Poly Haven villa stucco walls!
  const tileRoofB = new ArchBuilder(false); // Real pitched terracotta shingle roofs on coastal villas!
  const roofB = new ArchBuilder(false);     // Rooftops, parapets, HVAC, pitched factory roofs
  const metalB = new ArchBuilder(false);    // Steel frames, X-truss exoskeletons, spires, stacks
  const ledB = new ArchBuilder(false);      // Curated steel-framed cyberpunk pixel-LED media walls
  const neonB = new ArchBuilder(true);
  const panels = new ArchBuilder(true);
  const spills = new ArchBuilder(true);
  const plazaB = new ArchBuilder(false);    // Ground-level urban plaza pavers under buildings
  const tmpC = new THREE.Color();
  let ledPlaced = 0;

  const getFacade = (d: DistrictId): ArchBuilder => {
    let b = facadeBuilders[d];
    if (!b) { b = new ArchBuilder(false); facadeBuilders[d] = b; }
    return b;
  };
  const getArchFacade = (style: FacadeStyleId): ArchBuilder => {
    let b = archBuilders[style];
    if (!b) { b = new ArchBuilder(false); archBuilders[style] = b; }
    return b;
  };

  for (let i = 0; i < lots.length; i++) {
    const b = lots[i];
    colliders.push({
      minX: b.x - b.w * 0.5, maxX: b.x + b.w * 0.5,
      minZ: b.z - b.d * 0.5, maxZ: b.z + b.d * 0.5,
    });

    // Pick genuinely varied PBR architectural facade material per building (12 distinct families — ZERO clone towers!)
    const pickArchStyle = (): FacadeStyleId | null => {
      if (b.district === 'industrial' || b.district === 'lockdown') {
        return b.archetype === 12 ? 'cyber_brutalist' : null;
      }
      if (b.archetype === 1) return 'artdeco_bronze';
      if (b.archetype === 2) return 'diagrid_glass';
      if (b.archetype === 10) return 'glass_atrium';
      if (b.archetype === 12) return 'cyber_brutalist';
      if (b.archetype === 13) return 'shinjuku_neon';
      if (b.archetype === 9) return 'modern_residential';
      if (b.archetype === 11) return hash01(b.seed * 59.3) < 0.5 ? 'corporate_smoked' : 'diagrid_glass';
      if (b.archetype === 14) return hash01(b.seed * 67.1) < 0.5 ? 'white_futuristic' : 'glass_atrium';
      const r = hash01(b.seed * 173.9);
      if (b.district === 'financial') {
        return r < 0.28 ? 'corporate_smoked' : r < 0.54 ? 'diagrid_glass' : r < 0.78 ? 'white_futuristic' : 'artdeco_bronze';
      }
      if (b.district === 'downtown') {
        return r < 0.30 ? 'shinjuku_neon' : r < 0.55 ? 'corporate_smoked' : r < 0.78 ? 'white_futuristic' : 'modern_residential';
      }
      return r < 0.35 ? 'white_futuristic' : r < 0.70 ? 'corporate_smoked' : 'modern_residential';
    };
    const archStyle = pickArchStyle();
    const fb = archStyle ? getArchFacade(archStyle) : getFacade(b.district);
    const facadeStart = fb.uv.length;
    const dInfo = DISTRICTS[b.district];
    const uvScale = b.district === 'financial' ? 30 : b.district === 'industrial' ? 24 : 26;

    // Expanded grounded architectural stone plaza plinth around every lot (eliminates bare gaps between buildings!)
    const plW = b.w * 0.66, plD = b.d * 0.66;
    plazaB.quad(
      b.x - plW, 0.038, b.z - plD,
      b.x - plW, 0.038, b.z + plD,
      b.x + plW, 0.038, b.z + plD,
      b.x + plW, 0.038, b.z - plD,
      0, 1, 0, 0, 0, 3, 3
    );
    if (b.district === 'financial' || b.district === 'downtown' || b.district === 'waterfront') {
      // Crisp architectural granite plaza perimeter curb & corner entrance accents
      stoneB.box(b.x, 0.14, b.z + plD, plW * 2, 0.24, 0.42);
      stoneB.box(b.x, 0.14, b.z - plD, plW * 2, 0.24, 0.42);
      stoneB.box(b.x + plW, 0.14, b.z, 0.42, 0.24, plD * 2);
      stoneB.box(b.x - plW, 0.14, b.z, 0.42, 0.24, plD * 2);
    }

    // ----------------------------------------------------------------
    // BUILD 8 GENUINELY DISTINCT REALISTIC SHANGHAI ARCHITECTURAL SHAPES!
    // ----------------------------------------------------------------
    if (b.archetype === 0) {
      // 1. SLOPED-CROWN MODERN GLASS SKYSCRAPER (Shanghai IFC / Wheelock Square silhouette)
      const podH = Math.min(12, b.h * 0.15);
      stoneB.walls(b.x, 0, b.z, b.w, podH, b.d, 22);
      const shaftH = b.h * 0.78 - podH;
      const sw = b.w * 0.88, sd = b.d * 0.88;
      fb.walls(b.x, podH, b.z, sw, shaftH, sd, uvScale);
      const dir = Math.floor(hash01(b.seed * 19.3) * 4) as 0 | 1 | 2 | 3;
      const crownH = b.h * 0.22;
      fb.slopedCrown(b.x, podH + shaftH, b.z, sw, sd, crownH, dir, uvScale);
      // Clean subtle warm/cool architectural ridge light on select flagship towers only (~35%)
      if (b.h > 95 && hash01(b.seed * 41.7) < 0.35) {
        tmpC.setHex(b.district === 'lockdown' ? 0xff2842 : 0x70d8ff);
        neonB.box(b.x, podH + shaftH + crownH + 0.3, b.z, sw * 0.65, 0.45, 0.45, tmpC.r, tmpC.g, tmpC.b);
      }
    } else if (b.archetype === 1) {
      // 2. JIN MAO-INSPIRED STEPPED ART-DECO PAGODA SKYSCRAPER (4 tapered setbacks + spire!)
      const tiers = 4;
      let curY = 0;
      for (let t = 0; t < tiers; t++) {
        const frac = t / tiers;
        const tw = b.w * (1 - frac * 0.54);
        const td = b.d * (1 - frac * 0.54);
        const th = b.h * (t === 0 ? 0.38 : t === 1 ? 0.28 : t === 2 ? 0.20 : 0.14);
        (t === 0 && b.district !== 'financial' ? stoneB : fb).walls(b.x, curY, b.z, tw, th, td, uvScale);
        roofB.box(b.x, curY + th + 0.3, b.z, tw + 0.4, 0.6, td + 0.4);
        // Subtle steel corner fins on each setback
        for (const sx of [-1, 1]) {
          for (const sz of [-1, 1]) {
            metalB.box(b.x + sx * (tw * 0.5 + 0.2), curY + th * 0.5, b.z + sz * (td * 0.5 + 0.2), 0.6, th, 0.6);
          }
        }
        curY += th;
      }
      // Crown metallic needle spire + red aviation beacon
      const spH = 16 + hash01(b.seed * 29.7) * 24;
      metalB.box(b.x, curY + spH * 0.5, b.z, 0.85, spH, 0.85);
      neonB.box(b.x, curY + spH + 0.5, b.z, 0.9, 0.9, 0.9, 1.15, 0.2, 0.24);
      if (b.district === 'lockdown' || (b.h > 130 && hash01(b.seed * 67.3) < 0.42)) {
        tmpC.setHex(b.district === 'lockdown' ? 0xff243d : dInfo.accentHex);
        neonB.box(b.x, curY - 0.5, b.z, b.w * 0.48, 0.5, b.d * 0.48, tmpC.r, tmpC.g, tmpC.b);
      }
    } else if (b.archetype === 2) {
      // 3. OCTAGONAL / CYLINDRICAL CURVED GLASS TOWER (or Cylindrical Industrial Tank Farm!)
      if (b.district === 'industrial') {
        const rad = Math.min(b.w, b.d) * 0.34;
        metalB.prismTower(b.x - rad * 0.55, 0, b.z, rad, rad, b.h, 10, 20);
        metalB.prismTower(b.x + rad * 0.65, 0, b.z + rad * 0.3, rad * 0.85, rad * 0.85, b.h * 0.82, 10, 20);
        roofB.box(b.x - rad * 0.55, b.h + 0.4, b.z, rad * 1.6, 0.8, rad * 1.6);
        neonB.box(b.x - rad * 0.55, b.h * 0.82, b.z, rad * 2.04, 0.42, rad * 0.4, 1.05, 0.48, 0.16);
      } else {
        const rx = b.w * 0.48, rz = b.d * 0.48;
        fb.prismTower(b.x, 0, b.z, rx, rz, b.h * 0.85, 8, uvScale, 0.94);
        fb.prismTower(b.x, b.h * 0.85, b.z, rx * 0.84, rz * 0.84, b.h * 0.15, 8, uvScale, 0.72);
        // Horizontal architectural steel sun-shading rings
        metalB.prismTower(b.x, b.h * 0.42, b.z, rx * 1.02, rz * 1.02, 1.4, 8, 20);
        metalB.prismTower(b.x, b.h * 0.84, b.z, rx * 0.96, rz * 0.96, 1.4, 8, 20);
        roofB.box(b.x, b.h + 0.35, b.z, rx * 1.1, 0.7, rz * 1.1);
        if (b.h > 100 && hash01(b.seed * 53.1) < 0.35) {
          tmpC.setHex(dInfo.accentHex);
          neonB.box(b.x, b.h * 0.85, b.z, rx * 1.72, 0.45, rz * 0.24, tmpC.r, tmpC.g, tmpC.b);
        }
      }
    } else if (b.archetype === 3) {
      // 4. COMMERCIAL PODIUM + OFFSET ASYMMETRIC GLASS HIGH-RISE (classic real Shanghai block!)
      const podH = 10 + hash01(b.seed * 17.7) * 6;
      stoneB.walls(b.x, 0, b.z, b.w, podH, b.d, 20);
      roofB.box(b.x, podH + 0.3, b.z, b.w + 0.3, 0.6, b.d + 0.3);
      // Warm realistic retail podium awning glow (subtle ivory-gold, NOT loud neon)
      neonB.box(b.x, 4.4, b.z, b.w + 0.35, 0.24, b.d + 0.35, 0.95, 0.80, 0.56);
      const tw = b.w * 0.58, td = b.d * 0.62;
      const ox = (hash01(b.seed * 31.1) < 0.5 ? 1 : -1) * (b.w - tw) * 0.38;
      const oz = (hash01(b.seed * 43.3) < 0.5 ? 1 : -1) * (b.d - td) * 0.38;
      fb.walls(b.x + ox, podH, b.z + oz, tw, b.h - podH, td, uvScale);
      roofB.rooftopDetail(b.x + ox, b.h, b.z + oz, tw, td, b.seed);
    } else if (b.archetype === 4) {
      // 5. L-SHAPED URBAN COURTYARD BUILDING COMPLEX (two intersecting wings!)
      const wA = b.w, dA = b.d * 0.46;
      const wB = b.w * 0.46, dB = b.d;
      const hA = b.h, hB = b.h * (0.68 + hash01(b.seed * 23.1) * 0.24);
      const wingAZ = b.z - (b.d - dA) * 0.5;
      const wingBX = b.x - (b.w - wB) * 0.5;
      fb.walls(b.x, 0, wingAZ, wA, hA, dA, uvScale);
      roofB.rooftopDetail(b.x, hA, wingAZ, wA, dA, b.seed);
      fb.walls(wingBX, 0, b.z, wB, hB, dB, uvScale);
      roofB.rooftopDetail(wingBX, hB, b.z, wB, dB, b.seed + 0.3);
    } else if (b.archetype === 5) {
      // 6. TWIN-SLAB SKY-LOBBY TOWER (two sleek parallel blades joined by mid-air skybridge!)
      const slabW = b.w * 0.38, gap = b.w * 0.24;
      const ox = (slabW + gap) * 0.5;
      fb.walls(b.x - ox, 0, b.z, slabW, b.h, b.d * 0.9, uvScale);
      fb.walls(b.x + ox, 0, b.z, slabW, b.h * 0.92, b.d * 0.9, uvScale);
      roofB.rooftopDetail(b.x - ox, b.h, b.z, slabW, b.d * 0.9, b.seed);
      roofB.rooftopDetail(b.x + ox, b.h * 0.92, b.z, slabW, b.d * 0.9, b.seed + 0.2);
      // Connecting glass-steel sky-lobby bridge at 62% height
      metalB.box(b.x, b.h * 0.62, b.z, gap + 1.2, 7.5, b.d * 0.55);
      neonB.box(b.x, b.h * 0.62 - 3.9, b.z, gap + 1.4, 0.32, b.d * 0.58, 0.72, 0.88, 1.05);
    } else if (b.archetype === 6) {
      // 7. SHANGHAI BUND / PUXI HERITAGE LIMESTONE MID-RISE (classical granite, cornices, hipped roof, warm street glow!)
      stoneB.walls(b.x, 0, b.z, b.w, b.h, b.d, 20);
      // Heavy overhanging stone cornice & warm architectural uplight rim
      roofB.box(b.x, b.h + 0.5, b.z, b.w + 1.4, 1.0, b.d + 1.4);
      roofB.gableRoof(b.x, b.h + 1.0, b.z, b.w * 0.92, b.d * 0.92, 4.8);
      // Warm Bund-style golden facade cornice accent (classic Shanghai Bund heritage look!)
      neonB.box(b.x, b.h - 0.3, b.z, b.w + 0.3, 0.28, b.d + 0.3, 0.96, 0.78, 0.44);
    } else if (b.archetype === 7) {
      // 8. INDUSTRIAL SAWTOOTH-ROOF FACTORY HALL + STEEL EXHAUST STACKS
      brickB.walls(b.x, 0, b.z, b.w, b.h, b.d, 14);
      const bays = 3;
      const bayW = b.w / bays;
      for (let bi = 0; bi < bays; bi++) {
        const bx = b.x - b.w * 0.5 + (bi + 0.5) * bayW;
        roofB.gableRoof(bx, b.h, b.z, bayW * 0.98, b.d, 4.2);
      }
      metalB.box(b.x + b.w * 0.32, b.h + 7.5, b.z - b.d * 0.28, 2.2, 15, 2.2);
      neonB.box(b.x, 4.2, b.z + b.d * 0.5 + 0.2, b.w * 0.45, 0.35, 0.2, 1.0, 0.62, 0.22);
    } else if (b.archetype === 8) {
      // 9. REAL RESIDENTIAL HOUSE / SUBURBAN & COASTAL VILLA (2 stories, pitched terracotta roof, porch, chimney, yard wall!)
      const usePlaster = hash01(b.seed * 29.3) < 0.52;
      const wallB = usePlaster ? plasterB : brickB;
      const hw = Math.min(b.w * 0.74, 16);
      const hd = Math.min(b.d * 0.72, 15);
      const hh = Math.min(b.h, 9.2);
      wallB.walls(b.x, 0, b.z, hw, hh, hd, 8);
      // Overhanging pitched terracotta shingled house roof + brick chimney!
      tileRoofB.gableRoof(b.x, hh, b.z, hw + 1.8, hd + 1.6, 3.8);
      brickB.box(b.x + hw * 0.26, hh + 3.2, b.z - hd * 0.20, 1.4, 3.2, 1.4);
      // Front entrance porch canopy + columns + warm welcoming doorway glow!
      tileRoofB.box(b.x, 3.5, b.z + hd * 0.5 + 1.4, hw * 0.48, 0.35, 2.8);
      metalB.box(b.x - hw * 0.20, 1.75, b.z + hd * 0.5 + 2.5, 0.26, 3.5, 0.26);
      metalB.box(b.x + hw * 0.20, 1.75, b.z + hd * 0.5 + 2.5, 0.26, 3.5, 0.26);
      neonB.box(b.x, 1.9, b.z + hd * 0.5 + 0.08, 1.6, 2.6, 0.14, 0.96, 0.78, 0.48); // warm home front door/transom
      // Upper-floor lights and street entrances are attached to the actual
      // walls, which are inset from the larger residential collision lot.
      for (const side of [-1, 1]) {
        for (const x of [-hw*.28, 0, hw*.28]) {
          panel(panels, b.x+x, hh-1.9, b.z+side*(hd/2+.04), 0, side, 2.9, 2.2,
            'window', Math.floor(hash01(b.seed*91+x+side)*4), .95);
          if (x !== 0) panel(panels, b.x+x, 2, b.z+side*(hd/2+.04), 0, side, 2.5, 2, 'window', 3, .85);
        }
        for (const z of [-hd*.24, hd*.24]) {
          panel(panels, b.x+side*(hw/2+.04), hh-1.9, b.z+z, side, 0, 3, 2.1,
            'window', Math.floor(hash01(b.seed*49+z+side)*4), 1);
          panel(panels, b.x+side*(hw/2+.04), 2, b.z+z, side, 0, 2.6, 2, 'window', 1, .85);
        }
      }
      // Low perimeter brick garden yard wall framing the house lot!
      const yw = b.w * 0.52, yd = b.d * 0.52;
      const wallHeight = b.district === 'downtown' ? .38 : 1.4;
      brickB.box(b.x, wallHeight/2, b.z - yd, b.w * 1.04, wallHeight, 0.45);
      brickB.box(b.x - yw, wallHeight/2, b.z, 0.45, wallHeight, b.d * 1.04);
      brickB.box(b.x + yw, wallHeight/2, b.z, 0.45, wallHeight, b.d * 1.04);
    } else if (b.archetype === 9) {
      // 10. MODERN URBAN HIGH-RISE APARTMENT TOWER WITH 3D BALCONIES (flat modern penthouse in Downtown/Financial!)
      const isUrbanCore = b.district === 'downtown' || b.district === 'financial';
      const wallB = isUrbanCore ? fb : (hash01(b.seed * 41.9) < 0.5 ? fb : plasterB);
      wallB.walls(b.x, 0, b.z, b.w * 0.92, b.h, b.d * 0.92, 22);
      if (isUrbanCore) {
        roofB.rooftopDetail(b.x, b.h, b.z, b.w * 0.92, b.d * 0.92, b.seed);
      } else {
        tileRoofB.gableRoof(b.x, b.h, b.z, b.w * 0.98, b.d * 0.98, 3.6);
      }
      // Protruding 3D concrete floor balconies + dark glass balustrades
      const floors = Math.max(3, Math.min(6, Math.floor(b.h / 5.4)));
      for (let fl = 1; fl <= floors; fl++) {
        const fy = fl * (b.h / (floors + 0.6));
        for (const s of [-1, 1]) {
          roofB.box(b.x, fy, b.z + s * (b.d * 0.46 + 0.75), b.w * 0.72, 0.32, 1.5);
          metalB.box(b.x, fy + 0.60, b.z + s * (b.d * 0.46 + 1.48), b.w * 0.72, 0.85, 0.12);
        }
      }
    } else if (b.archetype === 10) {
      // 11. MODERN GLASS ATRIUM SHOPPING MALL & COMMERCIAL PLAZA
      const baseH = b.h * 0.62;
      getArchFacade('glass_atrium').walls(b.x, 0, b.z, b.w, baseH, b.d, 20);
      fb.walls(b.x, baseH, b.z, b.w * 0.74, b.h - baseH, b.d * 0.74, 22);
      metalB.box(b.x, 5.2, b.z + b.d * 0.5 + 2.4, b.w * 0.62, 0.55, 4.8);
      neonB.box(b.x, 4.85, b.z + b.d * 0.5 + 4.7, b.w * 0.60, 0.24, 0.20, 0.20, 0.92, 1.15);
      roofB.rooftopDetail(b.x, b.h, b.z, b.w * 0.74, b.d * 0.74, b.seed);
    } else if (b.archetype === 11) {
      // 12. EXTERNAL STEEL X-TRUSS EXOSKELETON SKYSCRAPER (Bank of China / HSBC Hong Kong iconic silhouette!)
      const sw = b.w * 0.88, sd = b.d * 0.88;
      fb.walls(b.x, 0, b.z, sw, b.h, sd, uvScale);
      roofB.rooftopDetail(b.x, b.h, b.z, sw, sd, b.seed);
      // Heavy exterior vertical corner mega-columns + periodic horizontal truss belt rings!
      for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
          metalB.box(b.x + sx * (sw * 0.5 + 0.35), b.h * 0.5, b.z + sz * (sd * 0.5 + 0.35), 1.1, b.h + 1.5, 1.1);
        }
      }
      const belts = Math.max(3, Math.min(7, Math.floor(b.h / 24)));
      for (let k = 1; k <= belts; k++) {
        const by = (k / (belts + 0.4)) * b.h;
        metalB.box(b.x, by, b.z + sd * 0.5 + 0.32, sw + 1.2, 1.1, 0.75);
        metalB.box(b.x, by, b.z - sd * 0.5 - 0.32, sw + 1.2, 1.1, 0.75);
        metalB.box(b.x + sw * 0.5 + 0.32, by, b.z, 0.75, 1.1, sd + 1.2);
        metalB.box(b.x - sw * 0.5 - 0.32, by, b.z, 0.75, 1.1, sd + 1.2);
      }
    } else if (b.archetype === 12) {
      // 13. CYBERPUNK 2077 CANTILEVERED BRUTALIST MEGABUILDING (sloped armored base + massive overhanging block + glowing core!)
      const baseH = b.h * 0.26;
      stoneB.walls(b.x, 0, b.z, b.w * 0.84, baseH, b.d * 0.84, 18);
      // Cantilevered upper megablock wider than its armored base!
      const mw = b.w * 0.96, md = b.d * 0.96;
      fb.walls(b.x, baseH, b.z, mw, b.h - baseH, md, 26);
      roofB.box(b.x, baseH + 0.4, b.z, mw + 0.8, 0.9, md + 0.8);
      roofB.rooftopDetail(b.x, b.h, b.z, mw, md, b.seed);
      // Bold vertical exposed exterior elevator core spine + acid-yellow/cyan megabuilding number band!
      metalB.box(b.x, b.h * 0.55, b.z + md * 0.5 + 0.55, mw * 0.22, b.h * 0.86, 1.1);
      tmpC.setHex(b.district === 'lockdown' ? 0xff2842 : hash01(b.seed * 73.1) < 0.5 ? 0xf5d028 : 0xff2bd6);
      neonB.box(b.x, baseH + 1.1, b.z + md * 0.5 + 0.32, mw * 0.88, 0.45, 0.24, tmpC.r * 1.5, tmpC.g * 1.5, tmpC.b * 1.5);
      neonB.box(b.x, baseH + 1.1, b.z - md * 0.5 - 0.32, mw * 0.88, 0.45, 0.24, tmpC.r * 1.5, tmpC.g * 1.5, tmpC.b * 1.5);
    } else if (b.archetype === 13) {
      // 14. SHINJUKU / PUXI STACKED MULTI-STORY NEON COMMERCIAL BLOCK (recessed arcade + cantilevered commercial floors + rooftop cage!)
      const sw = b.w * 0.94, sd = b.d * 0.94;
      fb.walls(b.x, 0, b.z, sw, b.h, sd, 20);
      roofB.rooftopDetail(b.x, b.h, b.z, sw, sd, b.seed);
      // Projecting 2nd-floor & 4th-floor commercial signage ledges wrapping the building cleanly
      const ledgeCount = b.h > 28 ? 2 : 1;
      for (let li = 1; li <= ledgeCount; li++) {
        const ly = li * 9.5;
        if (ly >= b.h - 4) break;
        metalB.box(b.x, ly, b.z, sw + 1.1, 0.48, sd + 1.1);
        tmpC.setHex(li === 1 ? 0xff3bd8 : 0x00f0ff);
        neonB.box(b.x, ly + 0.12, b.z + sd * 0.5 + 0.58, sw * 0.92, 0.22, 0.16, tmpC.r * 1.55, tmpC.g * 1.55, tmpC.b * 1.55);
        neonB.box(b.x, ly + 0.12, b.z - sd * 0.5 - 0.58, sw * 0.92, 0.22, 0.16, tmpC.r * 1.55, tmpC.g * 1.55, tmpC.b * 1.55);
        neonB.box(b.x + sw * 0.5 + 0.58, ly + 0.12, b.z, 0.16, 0.22, sd * 0.92, tmpC.r * 1.55, tmpC.g * 1.55, tmpC.b * 1.55);
        neonB.box(b.x - sw * 0.5 - 0.58, ly + 0.12, b.z, 0.16, 0.22, sd * 0.92, tmpC.r * 1.55, tmpC.g * 1.55, tmpC.b * 1.55);
      }
    } else {
      // 15. STEPPED CASCADING SKY-GARDEN & CYBER TERRACED MID-RISE (3 asymmetric setbacks with glowing horizontal terrace rails!)
      const h1 = b.h * 0.48, h2 = b.h * 0.28, h3 = b.h * 0.24;
      fb.walls(b.x, 0, b.z, b.w, h1, b.d, 22);
      roofB.box(b.x, h1 + 0.3, b.z, b.w + 0.5, 0.6, b.d + 0.5);
      fb.walls(b.x, h1, b.z, b.w * 0.84, h2, b.d * 0.84, 22);
      roofB.box(b.x, h1 + h2 + 0.3, b.z, b.w * 0.86, 0.6, b.d * 0.86);
      fb.walls(b.x, h1 + h2, b.z, b.w * 0.72, h3, b.d * 0.72, 22);
      roofB.rooftopDetail(b.x, b.h, b.z, b.w * 0.72, b.d * 0.72, b.seed);
      tmpC.setHex(0x00e8ff);
      neonB.box(b.x, h1 + 0.62, b.z + b.d * 0.5 + 0.12, b.w * 0.94, 0.20, 0.16, tmpC.r * 1.4, tmpC.g * 1.4, tmpC.b * 1.4);
      neonB.box(b.x, h1 + 0.62, b.z - b.d * 0.5 - 0.12, b.w * 0.94, 0.20, 0.16, tmpC.r * 1.4, tmpC.g * 1.4, tmpC.b * 1.4);
    }

    // Stagger occupancy between towers by whole floors and window bays.
    if (fb.uv.length > facadeStart) {
      const cols = b.district === 'financial' ? 8 : b.district === 'industrial' ? 5 : 7;
      const rows = b.district === 'financial' ? 24 : b.district === 'industrial' ? 10 : b.district === 'downtown' ? 20 : 18;
      const u = Math.floor(hash01(b.seed*713)*cols)/cols;
      const v = Math.floor(hash01(b.seed*451)*rows)/rows;
      for (let q = facadeStart; q < fb.uv.length; q += 2) {
        fb.uv[q] += u;
        fb.uv[q+1] += v;
      }
    }
    // Cyber-metropolis vertical neon corner outlines & rooftop crown rims flush-mounted to exact towerShaftFor(b)!
    const isCyberDistrict =
      b.district === 'downtown' || b.district === 'financial' ||
      b.district === 'waterfront' || b.district === 'lockdown';
    const shaft = towerShaftFor(b);
    if (isCyberDistrict && shaft && b.h > 26) {
      const palette =
        b.district === 'lockdown' ? [0xff2442, 0xff5a2a] :
        b.district === 'financial' ? [0x00f0ff, 0x3b82ff, 0x9b5cff] :
        b.district === 'waterfront' ? [0x00e8ff, 0xff3bd8, 0x3898ff] :
        [0x00f0ff, 0xff2bd6, 0x9b4dff, 0x3898ff];
      const pick = palette[Math.floor(hash01(b.seed * 17.3) * palette.length)];
      const pick2 = palette[Math.floor(hash01(b.seed * 41.7) * palette.length)];
      tmpC.setHex(pick);
      const hwC = shaft.w * 0.5 + 0.04;
      const hdC = shaft.d * 0.5 + 0.04;
      const base = Math.max(shaft.yBase + 0.6, Math.min(10, b.h * 0.14));
      const topH = shaft.yTop - 0.5;
      const rise = topH - base;
      const glow = b.h > 55 ? 1.55 : 1.32;
      // Physical 3D Architectural Relief: Corner Steel Curtain-Wall Piers, Mid-Bay Vertical Fins & Sky-Lobby Collar!
      if (rise > 14 && b.h > 42 && shaft.w > 11 && shaft.d > 11) {
        const finH = shaft.yTop - shaft.yBase;
        const finMid = shaft.yBase + finH * 0.5;
        // 4 structural corner steel piers projecting out from the glass curtain wall
        for (const [sx, sz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]] as [number, number][]) {
          metalB.box(shaft.x + sx * (shaft.w * 0.5 + 0.14), finMid, shaft.z + sz * (shaft.d * 0.5 + 0.14), 0.72, finH, 0.72);
        }
        // Mid-face vertical architectural mullions on wider skyscraper facades (breaks flat box silhouette!)
        if (shaft.w >= 18) {
          for (const sz of [-1, 1]) {
            metalB.box(shaft.x, finMid, shaft.z + sz * (shaft.d * 0.5 + 0.18), 0.65, finH, 0.68);
          }
        }
        if (shaft.d >= 18) {
          for (const sx of [-1, 1]) {
            metalB.box(shaft.x + sx * (shaft.w * 0.5 + 0.18), finMid, shaft.z, 0.68, finH, 0.65);
          }
        }
        // Mechanical Sky-Lobby projecting dark-steel cornice notch at ~58% tower height on tall skyscrapers
        if (b.h > 62) {
          const mechY = shaft.yBase + finH * 0.58;
          metalB.box(shaft.x, mechY, shaft.z, shaft.w + 1.1, 2.2, shaft.d + 1.1);
        }
      }

      // Full-height glowing vertical corner strips mounted directly on actual shaft corners!
      if (rise > 6) {
        const allFour = b.h > 44 && hash01(b.seed * 61.1) < 0.55;
        const corners: [number, number][] = allFour
          ? [[-1, -1], [1, -1], [1, 1], [-1, 1]]
          : [[-1, -1], [1, 1]];
        for (const [sx, sz] of corners) {
          neonB.box(
            shaft.x + sx * hwC, base + rise * 0.5, shaft.z + sz * hdC,
            0.30, rise, 0.30,
            tmpC.r * glow, tmpC.g * glow, tmpC.b * glow
          );
        }
      }
      // Crisp horizontal glowing neon crown band hugging the actual shaft perimeter!
      if (b.h > 30 && shaft.w > 8 && shaft.d > 8) {
        tmpC.setHex(pick2);
        const ry = topH;
        neonB.box(shaft.x, ry, shaft.z + hdC + 0.04, shaft.w + 0.16, 0.32, 0.22, tmpC.r * 1.48, tmpC.g * 1.48, tmpC.b * 1.48);
        neonB.box(shaft.x, ry, shaft.z - hdC - 0.04, shaft.w + 0.16, 0.32, 0.22, tmpC.r * 1.48, tmpC.g * 1.48, tmpC.b * 1.48);
        neonB.box(shaft.x + hwC + 0.04, ry, shaft.z, 0.22, 0.32, shaft.d + 0.16, tmpC.r * 1.48, tmpC.g * 1.48, tmpC.b * 1.48);
        neonB.box(shaft.x - hwC - 0.04, ry, shaft.z, 0.22, 0.32, shaft.d + 0.16, tmpC.r * 1.48, tmpC.g * 1.48, tmpC.b * 1.48);
      }
      // Visual-only upper cyber-tower penthouse crown mounted directly centered on flat-roofed shafts!
      if ((b.district === 'downtown' || b.district === 'financial') && b.h > 38 && shaft.flatRoof) {
        const crownH = 12 + hash01(b.seed * 83.9) * 18;
        const cw = shaft.w * 0.72, cd = shaft.d * 0.72;
        fb.walls(shaft.x, shaft.yTop, shaft.z, cw, crownH, cd, uvScale);
        roofB.rooftopDetail(shaft.x, shaft.yTop + crownH, shaft.z, cw, cd, b.seed + 0.5);
        neonB.box(shaft.x, shaft.yTop + crownH + 0.2, shaft.z + cd * 0.5, cw * 0.92, 0.28, 0.22, tmpC.r * 1.5, tmpC.g * 1.5, tmpC.b * 1.5);
        neonB.box(shaft.x, shaft.yTop + crownH + 0.2, shaft.z - cd * 0.5, cw * 0.92, 0.28, 0.22, tmpC.r * 1.5, tmpC.g * 1.5, tmpC.b * 1.5);
      }
    }

    // Omit non-rectangular bases and detached villas outside the mixed-use core.
    if (![2, 4, 5].includes(b.archetype) && (b.archetype !== 8 || b.district === 'downtown')) {
      const road = graph.nearestSegmentHit(b.x, b.z, 92);
      if (road) {
        const dx = road.x - b.x, dz = road.z - b.z;
        const nx = Math.abs(dx) > Math.abs(dz) ? Math.sign(dx) : 0;
        const nz = nx ? 0 : Math.sign(dz);
        if (nx || nz) {
          storefront(b, nx, nz, panels, metalB, neonB, spills);
          // 3D Ground-Floor Grand Entrance Canopy & Colonnade Piers anchoring tall skyscrapers onto the sidewalk!
          if (b.h > 36 && (b.district === 'financial' || b.district === 'downtown' || b.district === 'waterfront')) {
            const span = nx ? b.d : b.w;
            const depth = nx ? b.w : b.d;
            const canW = Math.min(span * 0.72, 18.0);
            const canD = 3.2;
            const canH = 5.4;
            const cx0 = b.x + nx * (depth * 0.5 + canD * 0.5 - 0.15);
            const cz0 = b.z + nz * (depth * 0.5 + canD * 0.5 - 0.15);
            // Cantilevered dark-steel entrance canopy roof slab
            metalB.box(cx0, canH, cz0, nx ? canD : canW, 0.55, nx ? canW : canD);
            // Recessed subtle warm-white / cyan under-canopy architectural light strip
            tmpC.setHex(b.district === 'financial' ? 0x8ce8ff : b.district === 'waterfront' ? 0xffe0a8 : 0xff7ce2);
            neonB.box(
              b.x + nx * (depth * 0.5 + canD - 0.35), canH - 0.32, b.z + nz * (depth * 0.5 + canD - 0.35),
              nx ? 0.18 : canW * 0.90, 0.14, nx ? canW * 0.90 : 0.18,
              tmpC.r * 1.15, tmpC.g * 1.15, tmpC.b * 1.15
            );
            // 4 Physical 3D colonnade piers grounding the skyscraper facade into the sidewalk!
            const colOut = depth * 0.5 + canD - 0.55;
            const colStep = canW * 0.30;
            for (const f of [-1.5, -0.5, 0.5, 1.5]) {
              const px = b.x + nx * colOut + nz * (f * colStep);
              const pz = b.z + nz * colOut - nx * (f * colStep);
              metalB.box(px, canH * 0.5, pz, 0.62, canH, 0.62);
            }
          }

          // Tokyo / Shanghai Perpendicular (90-degree) Vertical Neon Blade-Sign jutting out from building corner!
          if ((b.district === 'downtown' || b.district === 'waterfront') &&
              b.h > 28 && Math.hypot(dx, dz) < 46 && hash01(b.seed * 173.9) < 0.44) {
            const span = nx ? b.d : b.w;
            const depth = nx ? b.w : b.d;
            const cornerSide = hash01(b.seed * 89.3) < 0.5 ? 1 : -1;
            const bladeH = Math.min(13.5, Math.max(7.2, b.h * 0.24));
            const bladeW = 1.9;
            const yMid = 10.5 + hash01(b.seed * 53.7) * Math.min(12, b.h * 0.25);
            // Mount projecting 2.4m perpendicularly out from the avenue-facing corner on twin steel L-brackets
            const edgeT = (span * 0.5 - 1.2) * cornerSide;
            const outDist = depth * 0.5 + 1.55;
            const bx = b.x + nx * outDist + nz * edgeT;
            const bz = b.z + nz * outDist - nx * edgeT;
            // Twin steel mounting struts into building wall
            for (const by of [yMid - bladeH * 0.34, yMid + bladeH * 0.34]) {
              metalB.box(
                b.x + nx * (depth * 0.5 + 0.85) + nz * edgeT, by,
                b.z + nz * (depth * 0.5 + 0.85) - nx * edgeT,
                nx ? 1.7 : 0.24, 0.24, nx ? 0.24 : 1.7
              );
            }
            // Steel blade housing cabinet (perpendicular to wall so oncoming drivers read it straight-on!)
            metalB.box(bx, yMid, bz, nx ? bladeW + 0.28 : 0.34, bladeH + 0.32, nx ? 0.34 : bladeW + 0.28);
            const signTile = shopFor(b.district, b.seed * 613 + 17);
            // Double-sided vertical neon kanji blade faces (normals perpendicular to wall = facing oncoming traffic!)
            const bnx = nz, bnz = -nx;
            panel(panels, bx + bnx * 0.20, yMid, bz + bnz * 0.20, bnx, bnz, bladeW, bladeH, 'blade', signTile, 1.65);
            panel(panels, bx - bnx * 0.20, yMid, bz - bnz * 0.20, -bnx, -bnz, bladeW, bladeH, 'blade', signTile, 1.65);
          }
        }
        // Two additional faces at the corners of mixed-use downtown blocks.
        if (b.district === 'downtown' && (b.archetype === 8 || b.archetype === 9 || b.archetype === 10)) {
          for (const side of [-1, 1]) {
            storefront(b, nz*side, nx*side, panels, metalB, neonB, spills);
          }
        }

        // Curated, architecturally framed LED Media Wall ONLY on modern glass/podium/megablock towers facing wide avenues (ZERO random billboards!)
        const validMediaTower = b.archetype === 0 || b.archetype === 3 || b.archetype === 10 || b.archetype === 11 || b.archetype === 12;
        const onMajorAvenue = Math.hypot(dx, dz) < 44 && road.seg.width >= 18;
        if (shaft && validMediaTower && onMajorAvenue &&
            (b.district === 'downtown' || b.district === 'financial' || b.district === 'waterfront') &&
            b.h > 36 && ledPlaced < 3 && (nx || nz) && hash01(b.seed * 131.7) < 0.48) {
          const span = nx ? shaft.d : shaft.w;
          const depth = nx ? shaft.w : shaft.d;
          const shaftH = shaft.yTop - shaft.yBase;
          const ledW = Math.min(18, span * 0.66);
          const ledH = Math.min(36, shaftH * 0.58);
          if (ledW >= 8.0 && ledH >= 14) {
            ledPlaced++;
            const y0 = shaft.yBase + Math.max(3.5, (shaftH - ledH) * 0.48);
            const y1 = y0 + ledH;
            const midY = (y0 + y1) * 0.5;
            // Curated district-matched LED atlas tiles (Financial: cool cyan/blue 0,1,4,7; Downtown: vibrant 0..7; Waterfront: 1,3,6)
            const tilePool =
              b.district === 'financial' ? [0, 1, 4, 7] :
              b.district === 'waterfront' ? [1, 3, 6] :
              [0, 1, 2, 3, 4, 5, 6, 7];
            const tileIdx = tilePool[Math.floor(hash01(b.seed * 211.3) * tilePool.length)];
            const col = tileIdx % 4;
            const row = Math.floor(tileIdx / 4);
            const u0 = col * 0.25 + 0.005;
            const u1 = (col + 1) * 0.25 - 0.005;
            const v0 = 1 - (row + 1) * 0.5 + 0.005;
            const v1 = 1 - row * 0.5 - 0.005;
            const out = depth * 0.5 + 0.34;
            const fx = shaft.x + nx * out;
            const fz = shaft.z + nz * out;
            const tx = nz * (ledW * 0.5);
            const tz = -nx * (ledW * 0.5);
            // Architectural dark steel backing cabinet & mounting struts flush to facade (never looks glued-on!)
            const backX = shaft.x + nx * (depth * 0.5 + 0.16);
            const backZ = shaft.z + nz * (depth * 0.5 + 0.16);
            metalB.box(backX, midY, backZ, nx ? 0.32 : ledW + 0.9, ledH + 0.9, nx ? ledW + 0.9 : 0.32);
            ledB.quad(
              fx - tx, y0, fz - tz,
              fx + tx, y0, fz + tz,
              fx + tx, y1, fz + tz,
              fx - tx, y1, fz - tz,
              nx, 0, nz,
              u0, v0, u1, v1
            );
            // Sleek architectural hairline LED bezel trim (refined, zero chunky glowing bars!)
            tmpC.setHex(b.district === 'financial' ? 0x00e8ff : (tileIdx % 2 === 0 ? 0x00f0ff : 0xff2bd6));
            neonB.box(fx - tx, midY, fz - tz, 0.15, ledH + 0.16, 0.15, tmpC.r * 1.45, tmpC.g * 1.45, tmpC.b * 1.45);
            neonB.box(fx + tx, midY, fz + tz, 0.15, ledH + 0.16, 0.15, tmpC.r * 1.45, tmpC.g * 1.45, tmpC.b * 1.45);
            neonB.box(fx, y1 + 0.09, fz, nx ? 0.15 : ledW + 0.24, 0.16, nx ? ledW + 0.24 : 0.15, tmpC.r * 1.45, tmpC.g * 1.45, tmpC.b * 1.45);
            neonB.box(fx, y0 - 0.09, fz, nx ? 0.15 : ledW + 0.24, 0.16, nx ? ledW + 0.24 : 0.15, tmpC.r * 1.45, tmpC.g * 1.45, tmpC.b * 1.45);
          }
        }
      }
    }
  }

  // Multi-level illuminated cyberpunk skybridges connecting adjacent tall towers (high overhead clearance y = 26..42m!)
  let bridgesPlaced = 0;
  for (let i = 0; i < lots.length && bridgesPlaced < 2; i++) {
    const a = lots[i];
    if (a.h < 46 || (a.district !== 'downtown' && a.district !== 'financial')) continue;
    const sa = towerShaftFor(a);
    if (!sa) continue;
    for (let j = i + 1; j < lots.length && bridgesPlaced < 2; j++) {
      const b2 = lots[j];
      if (b2.h < 46 || b2.district !== a.district) continue;
      const sb = towerShaftFor(b2);
      if (!sb) continue;
      const dx = sb.x - sa.x, dz = sb.z - sa.z;
      const alignedX = Math.abs(dz) < 7 && Math.abs(dx) > 22 && Math.abs(dx) < 62;
      const alignedZ = Math.abs(dx) < 7 && Math.abs(dz) > 22 && Math.abs(dz) < 62;
      if (!alignedX && !alignedZ) continue;
      const skyY = Math.min(sa.yTop, sb.yTop) * 0.56;
      if (skyY < 24 || skyY > 52) continue;
      bridgesPlaced++;
      const mx = (sa.x + sb.x) * 0.5, mz = (sa.z + sb.z) * 0.5;
      const bw = alignedX ? Math.abs(dx) : 5.2;
      const bd = alignedZ ? Math.abs(dz) : 5.2;
      // Structural dark steel floor & roof truss + glowing glass corridor + slim cyan/magenta belly rail
      metalB.box(mx, skyY - 2.1, mz, bw, 0.65, bd);
      metalB.box(mx, skyY + 2.3, mz, bw, 0.55, bd);
      getFacade(a.district).walls(mx, skyY - 1.75, mz, bw * 0.96, 3.8, bd * 0.96, 18);
      tmpC.setHex(a.district === 'financial' ? 0x00f0ff : 0xff3bd8);
      neonB.box(mx, skyY - 2.48, mz, alignedX ? bw * 0.94 : 0.24, 0.22, alignedZ ? bd * 0.94 : 0.24, tmpC.r * 1.6, tmpC.g * 1.6, tmpC.b * 1.6);
    }
  }

  const addBatch = (builder: ArchBuilder, mat: THREE.Material) => {
    const geo = builder.toGeometry();
    if (!geo) return;
    disposables.push(geo);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.frustumCulled = true;
    group.add(mesh);
  };

  for (const key of Object.keys(facadeBuilders) as DistrictId[]) {
    addBatch(facadeBuilders[key]!, mats.facadeMats[key]);
  }
  for (const style of Object.keys(archBuilders) as FacadeStyleId[]) {
    addBatch(archBuilders[style]!, mats.archFacadeMats?.[style] ?? mats.facadeMats.downtown);
  }
  addBatch(stoneB, mats.heritageStoneMat);
  addBatch(brickB, mats.houseBrickMat);
  addBatch(plasterB, mats.housePlasterMat);
  addBatch(tileRoofB, mats.terracottaRoofMat);
  // Merge roof + metal trim + stone plaza pads into a single dark-architectural roof/podium batch (-2 draw calls/chunk!)
  for (let i = 0; i < metalB.pos.length; i++) roofB.pos.push(metalB.pos[i]);
  for (let i = 0; i < metalB.norm.length; i++) roofB.norm.push(metalB.norm[i]);
  for (let i = 0; i < metalB.uv.length; i++) roofB.uv.push(metalB.uv[i]);
  for (let i = 0; i < plazaB.pos.length; i++) roofB.pos.push(plazaB.pos[i]);
  for (let i = 0; i < plazaB.norm.length; i++) roofB.norm.push(plazaB.norm[i]);
  for (let i = 0; i < plazaB.uv.length; i++) roofB.uv.push(plazaB.uv[i]);
  addBatch(roofB, mats.roofMat);
  addBatch(ledB, mats.cyberLedMat);
  finishLighting(neonB, panels);
  addBatch(neonB, mats.lampHeadMat);
  addBatch(spills, mats.lampPoolMat);

  return { group, disposables, colliders };
}

// ------------------------------------------------------------------
// PERSISTENT ICONIC SHANGHAI LANDMARKS + SWEEPING SKYLINE SEARCHLIGHTS
// ------------------------------------------------------------------
export function buildHeroLandmarks(
  parent: THREE.Group,
  mats: EnvironmentMaterials
): { colliders: Aabb[]; anim: LandmarkAnimRefs } {
  const heroRoot = new THREE.Group();
  const colliders: Aabb[] = [];
  const rings: THREE.Mesh[] = [];
  const searchlights: THREE.Object3D[] = [];
  let lighthouseBeam: THREE.Group | null = null;
  const origParent = parent;
  parent = heroRoot;

  const holoCyan = new THREE.MeshBasicMaterial({
    color: 0x26f0ff, transparent: true, opacity: 0.68, blending: THREE.AdditiveBlending, depthWrite: false,
  });
  const holoMag = new THREE.MeshBasicMaterial({
    color: 0xf436d8, transparent: true, opacity: 0.68, blending: THREE.AdditiveBlending, depthWrite: false,
  });
  const holoRed = new THREE.MeshBasicMaterial({
    color: 0xff2842, transparent: true, opacity: 0.72, blending: THREE.AdditiveBlending, depthWrite: false,
  });
  const skyBeamMat = new THREE.MeshBasicMaterial({
    color: 0xb8dcff, transparent: true, opacity: 0.08,
    blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
  });

  // Helper: sweeping Shanghai rooftop searchlight piercing the night mist!
  const addSearchlight = (x: number, y: number, z: number) => {
    const pivot = new THREE.Group();
    pivot.position.set(x, y, z);
    const cone = new THREE.Mesh(new THREE.ConeGeometry(18, 360, 12, 1, true), skyBeamMat);
    cone.position.y = 180;
    cone.rotation.z = Math.PI; // narrow at roof, fans wider skyward
    pivot.add(cone);
    parent.add(pivot);
    searchlights.push(pivot);
  };

  // 1. ORIENTAL NEON PEARL SPIRE — Financial District (180, 180), h = 365m
  {
    const g = new THREE.Group();
    g.position.set(180, 0, 180);
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2;
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 5.2, 115, 8), mats.darkSteelMat);
      leg.position.set(Math.cos(a) * 26, 48, Math.sin(a) * 26);
      leg.rotation.z = Math.cos(a) * 0.34; leg.rotation.x = -Math.sin(a) * 0.34;
      g.add(leg);
    }
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2 + Math.PI / 3;
      const col = new THREE.Mesh(new THREE.CylinderGeometry(3.6, 4.2, 235, 10), mats.glassSkyMat);
      col.position.set(Math.cos(a) * 11, 128, Math.sin(a) * 11);
      g.add(col);
    }
    const lowerOrb = new THREE.Mesh(new THREE.SphereGeometry(32, 22, 16), mats.glassSkyMat); lowerOrb.position.y = 108;
    const lowerBand = new THREE.Mesh(new THREE.TorusGeometry(32.5, 1.3, 8, 36), mats.neonMagenta);
    lowerBand.rotation.x = Math.PI / 2; lowerBand.position.y = 108;
    const upperOrb = new THREE.Mesh(new THREE.SphereGeometry(23, 20, 14), mats.glassSkyMat); upperOrb.position.y = 228;
    const upperBand = new THREE.Mesh(new THREE.TorusGeometry(23.5, 1.1, 8, 36), mats.neonCyan);
    upperBand.rotation.x = Math.PI / 2; upperBand.position.y = 228;
    const topOrb = new THREE.Mesh(new THREE.SphereGeometry(11, 16, 12), mats.neonMagenta); topOrb.position.y = 288;
    const antenna = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 2.4, 78, 8), mats.darkSteelMat); antenna.position.y = 330;
    const tip = new THREE.Mesh(new THREE.SphereGeometry(2.2, 10, 8), mats.neonCyan); tip.position.y = 369;
    const holo = new THREE.Mesh(new THREE.TorusGeometry(42, 0.75, 8, 42), holoMag);
    holo.rotation.x = Math.PI / 2 + 0.14; holo.position.y = 165;
    rings.push(holo);
    g.add(lowerOrb, lowerBand, upperOrb, upperBand, topOrb, antenna, tip, holo);
    parent.add(g);
    addSearchlight(180, 290, 180);
    colliders.push({ minX: 142, maxX: 218, minZ: 142, maxZ: 218 });
  }

  // 2. PUDONG HELIX SKY-TOWER (Shanghai Tower) — Financial District (540, -180), h = 410m
  {
    const g = new THREE.Group();
    g.position.set(540, 0, -180);
    const TIERS = 18, tierH = 20.5;
    const helixMat = mats.archFacadeMats?.diagrid_glass ?? mats.facadeMats.financial;
    for (let t = 0; t < TIERS; t++) {
      const f = t / (TIERS - 1);
      const w = 54 * (1 - f * 0.48), rot = t * 0.11;
      const seg = new THREE.Mesh(new THREE.BoxGeometry(w, tierH - 0.5, w), helixMat);
      seg.position.y = tierH * 0.5 + t * tierH; seg.rotation.y = rot;
      g.add(seg);
      if (t % 3 === 0) {
        const rib = new THREE.Mesh(new THREE.BoxGeometry(w + 0.9, 0.55, w + 0.9), mats.neonCyan);
        rib.position.y = (t + 1) * tierH - 0.3; rib.rotation.y = rot;
        g.add(rib);
      }
    }
    const crownRing = new THREE.Mesh(new THREE.TorusGeometry(28, 0.75, 8, 36), holoCyan);
    crownRing.rotation.x = Math.PI / 2 - 0.14; crownRing.position.y = 355;
    rings.push(crownRing);
    const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 2.2, 46, 8), mats.darkSteelMat);
    spire.position.y = TIERS * tierH + 23;
    g.add(crownRing, spire);
    parent.add(g);
    addSearchlight(540, 370, -180);
    colliders.push({ minX: 510, maxX: 570, minZ: -210, maxZ: -150 });
  }

  // 3. WORLD FINANCIAL SKY-ARCH ("Bottle Opener") — Financial District (540, 540), h = 375m
  {
    const g = new THREE.Group();
    g.position.set(540, 0, 540);
    const swfcMat = mats.archFacadeMats?.corporate_smoked ?? mats.facadeMats.financial;
    const base = new THREE.Mesh(new THREE.BoxGeometry(52, 265, 36), swfcMat); base.position.y = 132.5;
    const legL = new THREE.Mesh(new THREE.BoxGeometry(12, 86, 32), swfcMat); legL.position.set(-19, 308, 0);
    const legR = new THREE.Mesh(new THREE.BoxGeometry(12, 86, 32), swfcMat); legR.position.set( 19, 308, 0);
    const topBridge = new THREE.Mesh(new THREE.BoxGeometry(50, 22, 30), mats.darkSteelMat); topBridge.position.y = 362;
    const pBot = new THREE.Mesh(new THREE.BoxGeometry(28, 1.3, 33), mats.neonCyan); pBot.position.y = 266;
    const pTop = new THREE.Mesh(new THREE.BoxGeometry(28, 1.3, 33), mats.neonCyan); pTop.position.y = 351;
    g.add(base, legL, legR, topBridge, pBot, pTop);
    parent.add(g);
    colliders.push({ minX: 512, maxX: 568, minZ: 520, maxZ: 560 });
  }

  // 4. NEON NEXUS TWIN SPIRES — Neon Downtown (-1620, -900), h = 245m
  {
    const g = new THREE.Group();
    g.position.set(-1620, 0, -900);
    for (let ti = 0; ti < 2; ti++) {
      const ox = ti === 0 ? -24 : 24;
      const t1 = new THREE.Mesh(new THREE.BoxGeometry(28, 155, 28), mats.facadeMats.downtown); t1.position.set(ox, 77.5, 0);
      const t2 = new THREE.Mesh(new THREE.BoxGeometry(20, 62, 20), mats.facadeMats.downtown); t2.position.set(ox, 186, 0);
      const sp = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 1.5, 32, 8), mats.darkSteelMat); sp.position.set(ox, 232, 0);
      const band = new THREE.Mesh(new THREE.BoxGeometry(29, 0.8, 29), ti === 0 ? mats.neonGold : mats.neonCyan);
      band.position.set(ox, 154, 0);
      g.add(t1, t2, sp, band);
    }
    const bridge = new THREE.Mesh(new THREE.BoxGeometry(48, 8.5, 11), mats.glassSkyMat); bridge.position.y = 112;
    g.add(bridge);
    parent.add(g);
    addSearchlight(-1620, 218, -900);
    colliders.push({ minX: -1658, maxX: -1582, minZ: -916, maxZ: -884 });
  }

  // 5. HUANGPU HARBOR LIGHTHOUSE + MOORED OCEAN CONTAINER SHIP & LUXURY YACHTS
  {
    const lx = -1980, lz = 1980;
    const lh = new THREE.Group();
    lh.position.set(lx, 0, lz);
    const tower = new THREE.Mesh(new THREE.CylinderGeometry(5.2, 8.4, 88, 14), mats.heritageStoneMat); tower.position.y = 44;
    const lantern = new THREE.Mesh(new THREE.CylinderGeometry(4.6, 4.6, 7.5, 12), mats.neonGold); lantern.position.y = 91.5;
    const cap = new THREE.Mesh(new THREE.ConeGeometry(6.2, 9.5, 12), mats.darkSteelMat); cap.position.y = 100;
    lh.add(tower, lantern, cap);

    const beam = new THREE.Group();
    beam.position.set(0, 91.5, 0);
    const bMat = new THREE.MeshBasicMaterial({
      color: 0xffe49e, transparent: true, opacity: 0.13,
      blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
    });
    for (const dir of [-1, 1]) {
      const cone = new THREE.Mesh(new THREE.ConeGeometry(22, 260, 14, 1, true), bMat);
      cone.rotation.x = dir > 0 ? -Math.PI / 2 : Math.PI / 2;
      cone.position.z = dir * 130;
      beam.add(cone);
    }
    lighthouseBeam = beam;
    lh.add(beam);
    parent.add(lh);
    colliders.push({ minX: lx - 9, maxX: lx + 9, minZ: lz - 9, maxZ: lz + 9 });

    // Moored Ocean Freighter in Northern Harbor & Illuminated Yachts off West Ocean Beach
    const ship = new THREE.Group();
    ship.position.set(-1440, 0, 2740);
    const hull = new THREE.Mesh(new THREE.BoxGeometry(96, 9, 22), mats.darkSteelMat); hull.position.y = 4.5;
    const bridge = new THREE.Mesh(new THREE.BoxGeometry(16, 22, 18), mats.facadeMats.waterfront); bridge.position.set(-34, 19, 0);
    const win = new THREE.Mesh(new THREE.BoxGeometry(16.4, 3.0, 15), mats.neonGold); win.position.set(-34, 25, 0);
    const cargo = new THREE.Mesh(new THREE.BoxGeometry(56, 10, 17), mats.facadeMats.industrial); cargo.position.set(8, 13.5, 0);
    ship.add(hull, bridge, win, cargo);
    parent.add(ship);

    // 3 Luxury Illuminated Ocean Yachts anchored gently off the Western Sandy Beach!
    for (const [yx, yz, rot] of [[-2940, -1400, 0.2], [-3020, 200, -0.3], [-2920, 1650, 0.15]] as [number, number, number][]) {
      const y = new THREE.Group();
      y.position.set(yx, 0, yz); y.rotation.y = rot;
      const yHull = new THREE.Mesh(new THREE.BoxGeometry(11, 3.8, 38), mats.neonWhite); yHull.position.y = 1.8;
      const yCab = new THREE.Mesh(new THREE.BoxGeometry(8.5, 4.2, 22), mats.glassSkyMat); yCab.position.set(0, 5.2, -2);
      const yDeck = new THREE.Mesh(new THREE.BoxGeometry(9.2, 0.4, 24), mats.neonGold); yDeck.position.set(0, 7.4, -2);
      const yWaterGlow = new THREE.Mesh(new THREE.BoxGeometry(11.4, 0.35, 36), mats.neonCyan); yWaterGlow.position.y = 0.45;
      y.add(yHull, yCab, yDeck, yWaterGlow);
      parent.add(y);
    }
  }

  // 6. EAST PORT MEGA REFINERY — Industrial District (1980, -900)
  {
    const g = new THREE.Group();
    g.position.set(1980, 0, -900);
    const hall = new THREE.Mesh(new THREE.BoxGeometry(64, 34, 52), mats.facadeMats.industrial); hall.position.y = 17;
    const hallStrip = new THREE.Mesh(new THREE.BoxGeometry(64.6, 0.7, 52.6), mats.neonAmber); hallStrip.position.y = 33.5;
    g.add(hall, hallStrip);
    for (const ox of [-20, 0, 20]) {
      const stack = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 4.8, 128, 10), mats.siloMat); stack.position.set(ox, 64, -14);
      const flare = new THREE.Mesh(new THREE.TorusGeometry(3.6, 0.45, 8, 20), mats.neonCrimson);
      flare.rotation.x = Math.PI / 2; flare.position.set(ox, 126, -14);
      g.add(stack, flare);
    }
    parent.add(g);
    colliders.push({ minX: 1946, maxX: 2014, minZ: -928, maxZ: -872 });
  }

  // 7. NORTH SKYWAY INTERCHANGE SPIRE — Expressway District (180, 1620)
  {
    const g = new THREE.Group();
    g.position.set(180, 0, 1620);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(16, 24, 148, 8), mats.facadeMats.expressway); hub.position.y = 74;
    const halo = new THREE.Mesh(new THREE.TorusGeometry(28, 0.8, 8, 36), holoCyan);
    halo.rotation.x = Math.PI / 2; halo.position.y = 128;
    rings.push(halo);
    g.add(hub, halo);
    parent.add(g);
    colliders.push({ minX: 156, maxX: 204, minZ: 1596, maxZ: 1644 });
  }

  // 8. FINAL LOCKDOWN FORTRESS CITADEL & RESERVED ESCAPE GATE PLAZA — District F (2160, 2160)
  {
    const gx = CITY_DESTINATION.x, gz = CITY_DESTINATION.z;
    const g = new THREE.Group();
    g.position.set(gx, 0, gz);
    const gateHalf = ROAD_HALF + 8.5;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const px = sx * gateHalf, pz = sz * gateHalf;
        const bastion = new THREE.Mesh(new THREE.BoxGeometry(12, 118, 12), mats.facadeMats.lockdown); bastion.position.set(px, 59, pz);
        const strip = new THREE.Mesh(new THREE.BoxGeometry(12.5, 1.4, 12.5), mats.neonCrimson); strip.position.set(px, 114, pz);
        const vert = new THREE.Mesh(new THREE.BoxGeometry(0.9, 110, 0.9), mats.neonCrimson); vert.position.set(px - sx * 6.1, 55, pz - sz * 6.1);
        g.add(bastion, strip, vert);
        colliders.push({ minX: gx + px - 6.2, maxX: gx + px + 6.2, minZ: gz + pz - 6.2, maxZ: gz + pz + 6.2 });
      }
    }
    const spanX = new THREE.Mesh(new THREE.BoxGeometry(gateHalf * 2 + 14, 6.5, 10), mats.darkSteelMat); spanX.position.set(0, 24, 0);
    const spanGlow = new THREE.Mesh(new THREE.BoxGeometry(gateHalf * 2 + 10, 0.9, 10.6), mats.neonCrimson); spanGlow.position.set(0, 20.6, 0);
    const gateSignTex = mats.makeHighwaySignTexture('ESCAPE GATE // SECTOR 09', 'FINAL LOCKDOWN PERIMETER', '#22060c', '#ff2842');
    const gateSignMat = new THREE.MeshBasicMaterial({ map: gateSignTex, side: THREE.DoubleSide });
    const signBoard = new THREE.Mesh(new THREE.PlaneGeometry(24, 6.0), gateSignMat); signBoard.position.set(0, 24.5, -5.4); signBoard.rotation.y = Math.PI;
    const signBoard2 = new THREE.Mesh(new THREE.PlaneGeometry(24, 6.0), gateSignMat); signBoard2.position.set(0, 24.5, 5.4);
    const lockRing = new THREE.Mesh(new THREE.TorusGeometry(32, 1.0, 8, 36), holoRed); lockRing.rotation.x = Math.PI / 2; lockRing.position.y = 132;
    rings.push(lockRing);
    const skyBeacon = new THREE.Mesh(
      new THREE.CylinderGeometry(2.2, 6.5, 360, 12, 1, true),
      new THREE.MeshBasicMaterial({
        color: 0xff243d, transparent: true, opacity: 0.14,
        blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
      })
    );
    skyBeacon.position.y = 180;
    g.add(spanX, spanGlow, signBoard, signBoard2, lockRing, skyBeacon);
    parent.add(g);
  }

  const skipAnim = new Set<THREE.Object3D>([...rings, ...searchlights]);
  if (lighthouseBeam) skipAnim.add(lighthouseBeam);
  mergeStaticGroupByMaterial(heroRoot, skipAnim);
  origParent.add(heroRoot);

  return { colliders, anim: { rings, lighthouseBeam, searchlights, beaconMesh: null } };
}

// ------------------------------------------------------------------
// EXACT-LOT MATCHED GLOBAL SKYLINE LOD (keeps distant Shanghai skyline visible across 6x6 km!)
// Note: leaves western open ocean horizon (x < -2700) & northern open sea completely unobstructed!
// ------------------------------------------------------------------
export function buildGlobalSkylineLOD(
  parent: THREE.Group,
  graph: RoadGraph,
  mats: EnvironmentMaterials
): THREE.InstancedMesh {
  const towers: { x: number; z: number; w: number; d: number; h: number; col: number; neonCol: number }[] = [];

  const halfChunks = Math.ceil(EXTENT / CHUNK_SIZE);
  for (let cx = -halfChunks; cx < halfChunks; cx++) {
    for (let cz = -halfChunks; cz < halfChunks; cz++) {
      const lots = computeChunkLots(cx, cz, graph);
      if (lots.length === 0) continue;
      lots.sort((a, b) => b.h - a.h);
      const keep = Math.min(3, lots.length);
      for (let i = 0; i < keep; i++) {
        const b = lots[i];
        if (b.h < 36) continue;
        const col =
          b.district === 'lockdown'   ? 0x1c0b16 :
          b.district === 'downtown'   ? 0x13132b :
          b.district === 'financial'  ? 0x0d1b34 :
          b.district === 'waterfront' ? 0x101d32 : 0x121828;
        const neonCol =
          b.district === 'lockdown'   ? 0xff2848 :
          b.district === 'downtown'   ? (i % 2 === 0 ? 0xff2bd6 : 0x00f0ff) :
          b.district === 'financial'  ? (i % 2 === 0 ? 0x00f0ff : 0x4c8dff) :
          b.district === 'waterfront' ? 0x24d8ff : 0x8b4dff;
        const shaft = towerShaftFor(b);
        const extraCrown =
          shaft && shaft.flatRoof && (b.district === 'downtown' || b.district === 'financial') && b.h > 38
            ? 12 + hash01(b.seed * 83.9) * 18
            : 0;
        towers.push({ x: b.x, z: b.z, w: b.w * 0.84, d: b.d * 0.84, h: b.h + extraCrown, col, neonCol });
      }
    }
  }

  // Distant metropolis silhouettes ONLY on East & South landward horizons (leave West & North open Ocean Horizon pure!)
  for (let i = 0; i < 84; i++) {
    const a = -0.18 + (i / 84) * (Math.PI * 1.18); // East & South landward arc only!
    const rad = 3180 + hash01(i * 41.7) * 480;
    const x = Math.sin(a) * rad, z = Math.cos(a) * rad;
    if (x < -1200 && z > 800) continue; // keep NW ocean vista open!
    towers.push({
      x, z,
      w: 58 + hash01(i * 11.3) * 84,
      d: 58 + hash01(i * 23.9) * 84,
      h: 135 + hash01(i * 53.1) * 280,
      col: i % 3 === 0 ? 0x13112a : 0x0d172c,
      neonCol: i % 3 === 0 ? 0xff2bd6 : i % 3 === 1 ? 0x00f0ff : 0x7c4dff,
    });
  }

  const inst = new THREE.InstancedMesh(
    new THREE.BoxGeometry(1, 1, 1),
    new THREE.MeshStandardMaterial({
      color: 0xffffff, metalness: 0.55, roughness: 0.58, envMapIntensity: 0.65,
      emissive: 0x0d1b36, emissiveIntensity: 0.45,
    }),
    towers.length
  );
  const crowns = new THREE.InstancedMesh(
    new THREE.BoxGeometry(1.03, 1.8, 1.03),
    new THREE.MeshBasicMaterial({ color: 0xffffff }),
    towers.length
  );
  const beacons = new THREE.InstancedMesh(new THREE.BoxGeometry(1.3, 1.3, 1.3), mats.neonCrimson, towers.length);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(), sc = new THREE.Vector3(), c = new THREE.Color();
  for (let i = 0; i < towers.length; i++) {
    const t = towers[i];
    m4.compose(v.set(t.x, t.h * 0.5 - 2, t.z), q, sc.set(t.w, t.h, t.d));
    inst.setMatrixAt(i, m4);
    inst.setColorAt(i, c.setHex(t.col));
    if (t.h > 62) {
      m4.compose(v.set(t.x, t.h - 3.0, t.z), q, sc.set(t.w, 1, t.d));
      crowns.setMatrixAt(i, m4);
      crowns.setColorAt(i, c.setHex(t.neonCol).multiplyScalar(1.35));
    } else {
      m4.makeScale(0.0001, 0.0001, 0.0001);
      crowns.setMatrixAt(i, m4);
      crowns.setColorAt(i, c.setHex(0x000000));
    }
    if (t.h > 105) {
      m4.compose(v.set(t.x, t.h - 0.5, t.z), q, sc.set(1, 1, 1));
    } else {
      m4.makeScale(0.0001, 0.0001, 0.0001);
    }
    beacons.setMatrixAt(i, m4);
  }
  inst.instanceMatrix.needsUpdate = true;
  if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
  crowns.instanceMatrix.needsUpdate = true;
  if (crowns.instanceColor) crowns.instanceColor.needsUpdate = true;
  beacons.instanceMatrix.needsUpdate = true;
  inst.frustumCulled = crowns.frustumCulled = beacons.frustumCulled = false;
  inst.matrixAutoUpdate = crowns.matrixAutoUpdate = beacons.matrixAutoUpdate = false;
  inst.updateMatrix();
  crowns.updateMatrix();
  beacons.updateMatrix();
  parent.add(inst, crowns, beacons);
  return beacons;
}
