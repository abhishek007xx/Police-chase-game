// Uniform-grid spatial hash for broad-phase neighbor queries.
// Used for: dynamic vehicle collisions (rebuilt each frame) and static world AABBs.

export class SpatialHash<T extends { x: number; z: number }> {
  cell: number;
  private cells: Map<number, T[]> = new Map();
  private pool: T[][] = [];
  private activeKeys: number[] = [];

  constructor(cell: number) {
    this.cell = cell;
  }

  private key(cx: number, cz: number): number {
    return (cx + 4096) * 8192 + (cz + 4096);
  }

  clear(): void {
    for (let i = 0; i < this.activeKeys.length; i++) {
      const arr = this.cells.get(this.activeKeys[i]);
      if (arr) {
        arr.length = 0;
        this.pool.push(arr);
      }
    }
    this.activeKeys.length = 0;
    this.cells.clear();
  }

  // insert object with a footprint radius (object has x,z fields)
  insert(obj: T, r: number): void {
    const c = this.cell;
    const x0 = Math.floor((obj.x - r) / c), x1 = Math.floor((obj.x + r) / c);
    const z0 = Math.floor((obj.z - r) / c), z1 = Math.floor((obj.z + r) / c);
    for (let cx = x0; cx <= x1; cx++) {
      for (let cz = z0; cz <= z1; cz++) {
        const k = this.key(cx, cz);
        let arr = this.cells.get(k);
        if (!arr) {
          arr = this.pool.length > 0 ? this.pool.pop()! : [];
          this.cells.set(k, arr);
          this.activeKeys.push(k);
        }
        arr.push(obj);
      }
    }
  }

  // collect objects whose cells overlap the query circle (caller does exact tests)
  query(x: number, z: number, r: number, out: T[]): T[] {
    out.length = 0;
    const c = this.cell;
    const x0 = Math.floor((x - r) / c), x1 = Math.floor((x + r) / c);
    const z0 = Math.floor((z - r) / c), z1 = Math.floor((z + r) / c);
    for (let cx = x0; cx <= x1; cx++) {
      for (let cz = z0; cz <= z1; cz++) {
        const arr = this.cells.get(this.key(cx, cz));
        if (arr) {
          for (let i = 0; i < arr.length; i++) {
            const o = arr[i];
            if (out.indexOf(o) === -1) out.push(o);
          }
        }
      }
    }
    return out;
  }
}
