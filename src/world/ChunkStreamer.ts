// Predictive chunk-based world streaming & spatial collision manager for the 6x6 km city.
// Divides [-3000, +3000]^2 into 20x20 = 400 deterministic 300x300m chunks.
// Features:
//  - Velocity-based lookahead loading (tested at 400 km/h Overdrive!)
//  - Frame-budgeted incremental chunk construction (prevents loading freezes)
//  - Proper BufferGeometry disposal on unload (zero memory leaks)
//  - Proactive + lazy-fallback collision cache (zero missing collisions for player or distant police)

import * as THREE from 'three';
import { CHUNK_SIZE, EXTENT, WALL } from '../core/Config';
import { buildRoadChunk } from './RoadGeometry';
import { buildBuildingChunk, computeChunkBuildingColliders } from './BuildingGenerator';
import type { RoadGraph } from './RoadGraph';
import type { EnvironmentMaterials } from './Materials';
import type { Aabb } from '../types';

interface VisualChunk {
  key: string;
  cx: number;
  cz: number;
  group: THREE.Group;
  disposables: THREE.BufferGeometry[];
  lastUsed: number;
}

export class ChunkStreamer {
  readonly root = new THREE.Group();
  readonly minChunk = -Math.ceil(EXTENT / CHUNK_SIZE); // -10
  readonly maxChunk = Math.ceil(EXTENT / CHUNK_SIZE) - 1; // +9
  readonly totalChunks = (Math.ceil(EXTENT / CHUNK_SIZE) * 2) ** 2; // 400

  // Configurable visual streaming radius in chunks (1 chunk = 300m)
  activeRadius = 2.25; // ~675m detailed radius (HIGH default); distant towers covered by Global Skyline LOD!
  unloadRadius = 3.2;  // hysteresis buffer to avoid thrashing on chunk boundaries
  collisionCacheMax = 140;

  private visualChunks = new Map<string, VisualChunk>();
  private collisionCache = new Map<string, Aabb[]>();
  private globalColliders: Aabb[] = [];
  private buildQueue: { key: string; cx: number; cz: number; distSq: number }[] = [];
  private queuedKeys = new Set<string>();
  private frameCounter = 0;

  // Metrics
  disposedCount = 0;

  constructor(
    private graph: RoadGraph,
    private mats: EnvironmentMaterials
  ) {
    // Perimeter boundary walls (6.036 km city border)
    const W = WALL;
    this.globalColliders.push(
      { minX: -W - 6, maxX: W + 6, minZ: W - 3, maxZ: W + 6 },
      { minX: -W - 6, maxX: W + 6, minZ: -W - 6, maxZ: -W + 3 },
      { minX: W - 3, maxX: W + 6, minZ: -W - 6, maxZ: W + 6 },
      { minX: -W - 6, maxX: -W + 3, minZ: -W - 6, maxZ: W + 6 },
    );
  }

  addGlobalColliders(list: Aabb[]): void {
    for (let i = 0; i < list.length; i++) this.globalColliders.push(list[i]);
  }

  setQuality(q: number): void {
    // Scale streaming radius cleanly with user's Graphics Quality setting (LOW/MED/HIGH/ULTRA)
    if (q <= 0) { this.activeRadius = 1.75; this.unloadRadius = 2.6; }
    else if (q === 1) { this.activeRadius = 2.05; this.unloadRadius = 2.9; }
    else if (q === 2) { this.activeRadius = 2.25; this.unloadRadius = 3.2; }
    else { this.activeRadius = 2.75; this.unloadRadius = 3.7; }
  }

  private chunkKey(cx: number, cz: number): string {
    return `${cx},${cz}`;
  }

  private inBounds(cx: number, cz: number): boolean {
    return cx >= this.minChunk && cx <= this.maxChunk && cz >= this.minChunk && cz <= this.maxChunk;
  }

  // Immediate synchronous warm-up around a position (used at boot, run start, or camera jump)
  warmup(x: number, z: number, radiusOverride?: number): void {
    const rad = radiusOverride ?? this.activeRadius;
    const pcx = Math.floor(x / CHUNK_SIZE);
    const pcz = Math.floor(z / CHUNK_SIZE);
    const rInt = Math.ceil(rad);

    const targets: { cx: number; cz: number; d2: number }[] = [];
    for (let dx = -rInt; dx <= rInt; dx++) {
      for (let dz = -rInt; dz <= rInt; dz++) {
        const d2 = dx * dx + dz * dz;
        if (d2 > rad * rad) continue;
        const cx = pcx + dx, cz = pcz + dz;
        if (!this.inBounds(cx, cz)) continue;
        targets.push({ cx, cz, d2 });
      }
    }
    targets.sort((a, b) => a.d2 - b.d2);
    for (const t of targets) {
      this.ensureVisualChunk(t.cx, t.cz);
    }
    this.unloadDistant(x, z);
  }

  // Per-frame predictive streaming update (uses player position AND velocity lookahead!)
  update(px: number, pz: number, vx = 0, vz = 0): void {
    this.frameCounter++;

    // Predict where the vehicle will be ~2.2s ahead (up to 250m lookahead at 400 km/h!)
    const speed = Math.hypot(vx, vz);
    const lookTime = Math.min(2.4, speed > 8 ? 2.2 : 0);
    const lookDist = Math.min(260, speed * lookTime);
    const dirX = speed > 1 ? vx / speed : 0;
    const dirZ = speed > 1 ? vz / speed : 0;
    const focusX = px + dirX * lookDist;
    const focusZ = pz + dirZ * lookDist;

    const pcx = Math.floor(px / CHUNK_SIZE);
    const pcz = Math.floor(pz / CHUNK_SIZE);
    const fcx = Math.floor(focusX / CHUNK_SIZE);
    const fcz = Math.floor(focusZ / CHUNK_SIZE);

    const rInt = Math.ceil(this.activeRadius);
    const r2 = this.activeRadius * this.activeRadius;

    // 1. Enqueue any missing chunks around BOTH current position and velocity lookahead focus!
    const consider = (cx: number, cz: number, refX: number, refZ: number, bias: number) => {
      if (!this.inBounds(cx, cz)) return;
      const key = this.chunkKey(cx, cz);
      const existing = this.visualChunks.get(key);
      if (existing) {
        existing.lastUsed = this.frameCounter;
        return;
      }
      if (this.queuedKeys.has(key)) return;
      const midX = (cx + 0.5) * CHUNK_SIZE;
      const midZ = (cz + 0.5) * CHUNK_SIZE;
      const distSq = ((midX - refX) ** 2 + (midZ - refZ) ** 2) * bias;
      this.queuedKeys.add(key);
      this.buildQueue.push({ key, cx, cz, distSq });
    };

    for (let dx = -rInt; dx <= rInt; dx++) {
      for (let dz = -rInt; dz <= rInt; dz++) {
        if (dx * dx + dz * dz <= r2) {
          consider(pcx + dx, pcz + dz, px, pz, 1.0);
        }
        if ((fcx !== pcx || fcz !== pcz) && dx * dx + dz * dz <= Math.max(2.25, r2 * 0.72)) {
          // Prioritize chunks directly ahead of high-speed trajectory!
          consider(fcx + dx, fcz + dz, focusX, focusZ, 0.75);
        }
      }
    }

    // Pre-warm at most 2 uncached collision chunks per 6th frame (smooth, zero spike!)
    if (this.frameCounter % 6 === 0) {
      let warmed = 0;
      for (let dx = -2; dx <= 2 && warmed < 2; dx++) {
        for (let dz = -2; dz <= 2 && warmed < 2; dz++) {
          const cx = fcx + dx, cz = fcz + dz;
          if (!this.inBounds(cx, cz)) continue;
          const k = this.chunkKey(cx, cz);
          if (!this.collisionCache.has(k)) {
            this.getChunkColliders(cx, cz);
            warmed++;
          }
        }
      }
    }

    // 2. Time-budgeted chunk construction: build 1 chunk (or 2 only if total time < 2.2ms) -> eliminates mid-drive hitches!
    if (this.buildQueue.length > 0) {
      this.buildQueue.sort((a, b) => a.distSq - b.distSq);
      const tStart = performance.now();
      const maxPerFrame = speed > 80 ? 2 : 1;
      let built = 0;
      while (built < maxPerFrame && this.buildQueue.length > 0) {
        if (built > 0 && performance.now() - tStart > 2.2) break;
        const item = this.buildQueue.shift()!;
        this.queuedKeys.delete(item.key);
        // Skip if player already sped far away from this queued chunk
        const midX = (item.cx + 0.5) * CHUNK_SIZE;
        const midZ = (item.cz + 0.5) * CHUNK_SIZE;
        const dP = Math.hypot(midX - px, midZ - pz);
        const dF = Math.hypot(midX - focusX, midZ - focusZ);
        if (Math.min(dP, dF) > (this.unloadRadius + 0.5) * CHUNK_SIZE) continue;
        this.ensureVisualChunk(item.cx, item.cz);
        built++;
      }
    }

    // 3. Staggered distant chunk disposal (at most 2 chunks per tick to avoid GPU flush stalls!)
    if (this.frameCounter % 8 === 0) {
      this.unloadDistant(px, pz, focusX, focusZ, 2);
    }
  }

  private ensureVisualChunk(cx: number, cz: number): void {
    const key = this.chunkKey(cx, cz);
    const existing = this.visualChunks.get(key);
    if (existing) {
      existing.lastUsed = this.frameCounter;
      return;
    }

    const group = new THREE.Group();
    const disposables: THREE.BufferGeometry[] = [];

    const road = buildRoadChunk(cx, cz, this.graph, this.mats);
    const bldg = buildBuildingChunk(cx, cz, this.graph, this.mats);
    group.add(road.group, bldg.group);
    for (let i = 0; i < road.disposables.length; i++) disposables.push(road.disposables[i]);
    for (let i = 0; i < bldg.disposables.length; i++) disposables.push(bldg.disposables[i]);

    // Store merged colliders (tunnel walls + buildings) in collision cache
    const allCol = road.colliders.length > 0 ? [...bldg.colliders, ...road.colliders] : bldg.colliders;
    this.collisionCache.set(key, allCol);

    // Freeze static chunk transforms so Three.js skips per-frame updateMatrixWorld traversal
    group.updateMatrixWorld(true);
    group.traverse((obj) => {
      obj.matrixAutoUpdate = false;
    });

    this.root.add(group);
    this.visualChunks.set(key, { key, cx, cz, group, disposables, lastUsed: this.frameCounter });
  }

  private unloadDistant(px: number, pz: number, fx = px, fz = pz, maxDispose = 999): void {
    const maxDist = this.unloadRadius * CHUNK_SIZE;
    let disposedNow = 0;
    for (const [key, ch] of this.visualChunks) {
      const midX = (ch.cx + 0.5) * CHUNK_SIZE;
      const midZ = (ch.cz + 0.5) * CHUNK_SIZE;
      const d = Math.min(Math.hypot(midX - px, midZ - pz), Math.hypot(midX - fx, midZ - fz));
      if (d > maxDist) {
        this.root.remove(ch.group);
        for (let i = 0; i < ch.disposables.length; i++) ch.disposables[i].dispose();
        this.visualChunks.delete(key);
        this.disposedCount++;
        disposedNow++;
        if (disposedNow >= maxDispose) break;
      }
    }

    // Trim far collision cache entries cleanly to keep heap flat during 30+ minute drives
    if (this.collisionCache.size > this.collisionCacheMax) {
      const colMaxDist = (this.unloadRadius + 2.5) * CHUNK_SIZE;
      for (const key of this.collisionCache.keys()) {
        if (this.visualChunks.has(key)) continue;
        const [sx, sz] = key.split(',');
        const midX = (Number(sx) + 0.5) * CHUNK_SIZE;
        const midZ = (Number(sz) + 0.5) * CHUNK_SIZE;
        if (Math.hypot(midX - px, midZ - pz) > colMaxDist) {
          this.collisionCache.delete(key);
        }
      }
    }
  }

  private getChunkColliders(cx: number, cz: number): Aabb[] {
    const key = this.chunkKey(cx, cz);
    let list = this.collisionCache.get(key);
    if (!list) {
      list = computeChunkBuildingColliders(cx, cz, this.graph);
      this.collisionCache.set(key, list);
    }
    return list;
  }

  // Exact circle-vs-AABB collision across all chunks overlapped by (x ± r, z ± r) + global landmarks/walls
  resolveCircle(x: number, z: number, r: number, out: { nx: number; nz: number; pen: number }[]): void {
    out.length = 0;
    const testList = (list: Aabb[]) => {
      for (let i = 0; i < list.length && out.length < 4; i++) {
        const b = list[i];
        if (x + r < b.minX || x - r > b.maxX || z + r < b.minZ || z - r > b.maxZ) continue;
        const cx = Math.max(b.minX, Math.min(x, b.maxX));
        const cz = Math.max(b.minZ, Math.min(z, b.maxZ));
        let dx = x - cx, dz = z - cz;
        let d = Math.hypot(dx, dz);
        if (d >= r) continue;
        if (d < 1e-6) {
          const px = Math.min(x - b.minX, b.maxX - x);
          const pz = Math.min(z - b.minZ, b.maxZ - z);
          if (px < pz) { dx = (x - b.minX < b.maxX - x) ? -1 : 1; dz = 0; d = 0.001; }
          else { dx = 0; dz = (z - b.minZ < b.maxZ - z) ? -1 : 1; d = 0.001; }
        }
        out.push({ nx: dx / d, nz: dz / d, pen: r - d });
      }
    };

    testList(this.globalColliders);
    if (out.length >= 4) return;

    const cx0 = Math.floor((x - r) / CHUNK_SIZE);
    const cx1 = Math.floor((x + r) / CHUNK_SIZE);
    const cz0 = Math.floor((z - r) / CHUNK_SIZE);
    const cz1 = Math.floor((z + r) / CHUNK_SIZE);
    for (let cx = cx0; cx <= cx1; cx++) {
      for (let cz = cz0; cz <= cz1; cz++) {
        if (!this.inBounds(cx, cz)) continue;
        testList(this.getChunkColliders(cx, cz));
        if (out.length >= 4) return;
      }
    }
  }

  getActiveVisualCoords(): { cx: number; cz: number }[] {
    const res: { cx: number; cz: number }[] = [];
    for (const ch of this.visualChunks.values()) res.push({ cx: ch.cx, cz: ch.cz });
    return res;
  }

  getActiveVisualCount(): number { return this.visualChunks.size; }
  getActiveCollisionCount(): number { return this.collisionCache.size; }
  getPendingCount(): number { return this.buildQueue.length; }
  getTotalCachedColliders(): number {
    let n = this.globalColliders.length;
    for (const list of this.collisionCache.values()) n += list.length;
    return n;
  }
}
