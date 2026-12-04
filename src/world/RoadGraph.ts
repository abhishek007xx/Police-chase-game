// Road network graph over the city grid.
// Nodes sit at every intersection; navigation is greedy with Manhattan heuristic,
// which is optimal on an open grid and cheap enough for hundreds of agents.

import { PITCH, LINES_HALF, ROAD_HALF } from '../core/Config';

export class RoadGraph {
  readonly n = LINES_HALF * 2 + 1; // 25 lines per axis
  readonly half = LINES_HALF;

  private rand = Math.random;

  nodeX(i: number): number { return ((i % this.n) - this.half) * PITCH; }
  nodeZ(i: number): number { return (Math.floor(i / this.n) - this.half) * PITCH; }
  nodeIdx(k: number, m: number): number {
    const ck = Math.max(-this.half, Math.min(this.half, k));
    const cm = Math.max(-this.half, Math.min(this.half, m));
    return (cm + this.half) * this.n + (ck + this.half);
  }

  nearestNode(x: number, z: number): number {
    return this.nodeIdx(Math.round(x / PITCH), Math.round(z / PITCH));
  }

  // greedy next waypoint toward a world target; returns null when target node reached
  nextHop(from: number, tx: number, tz: number): { x: number; z: number } | null {
    const k = (from % this.n) - this.half;
    const m = Math.floor(from / this.n) - this.half;
    const tk = Math.round(tx / PITCH);
    const tm = Math.round(tz / PITCH);
    if (k === tk && m === tm) return null;

    let best: { x: number; z: number } | null = null;
    let bestScore = Infinity;
    const cand: [number, number][] = [[k + 1, m], [k - 1, m], [k, m + 1], [k, m - 1]];
    for (let i = 0; i < 4; i++) {
      const ck = Math.max(-this.half, Math.min(this.half, cand[i][0]));
      const cm = Math.max(-this.half, Math.min(this.half, cand[i][1]));
      if (ck === k && cm === m) continue;
      const wx = ck * PITCH, wz = cm * PITCH;
      const man = (Math.abs(ck - tk) + Math.abs(cm - tm)) * PITCH;
      const eu = Math.hypot(wx - tx, wz - tz) * 0.15;
      const noise = this.rand() * 6;
      const score = man + eu + noise;
      if (score < bestScore) { bestScore = score; best = { x: wx, z: wz }; }
    }
    return best;
  }

  randomNode(): number {
    return Math.floor(this.rand() * this.n * this.n);
  }

  // random node at distance [minD, maxD] from a point
  nodeNear(x: number, z: number, minD: number, maxD: number): number | null {
    for (let i = 0; i < 40; i++) {
      const ni = this.randomNode();
      const d = Math.hypot(this.nodeX(ni) - x, this.nodeZ(ni) - z);
      if (d >= minD && d <= maxD) return ni;
    }
    return null;
  }

  // is a point on the drivable road surface (or slightly on shoulder)?
  isOnRoad(x: number, z: number): boolean {
    const kx = Math.round(x / PITCH);
    const kz = Math.round(z / PITCH);
    const dx = Math.abs(x - kx * PITCH);
    const dz = Math.abs(z - kz * PITCH);
    return dx <= ROAD_HALF + 1.5 || dz <= ROAD_HALF + 1.5;
  }

  // snap a point to the nearest road centerline
  snap(x: number, z: number): { x: number; z: number } {
    const kx = Math.round(x / PITCH);
    const kz = Math.round(z / PITCH);
    const dx = Math.abs(x - kx * PITCH);
    const dz = Math.abs(z - kz * PITCH);
    if (dx < dz) return { x: kx * PITCH, z };
    return { x, z: kz * PITCH };
  }

  // heading of the road nearest to a point (PI/2 = along x, 0 = along z)
  roadHeadingAt(x: number, z: number): number {
    const kx = Math.round(x / PITCH);
    const kz = Math.round(z / PITCH);
    const dx = Math.abs(x - kx * PITCH);
    const dz = Math.abs(z - kz * PITCH);
    if (dz < dx) return Math.PI / 2; // on an x-axis road -> travel along x
    return 0;
  }
}
