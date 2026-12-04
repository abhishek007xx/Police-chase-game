// small math helpers

export const TAU = Math.PI * 2;

export function clamp(v: number, a: number, b: number): number {
  return v < a ? a : v > b ? b : v;
}
export function clamp01(v: number): number { return clamp(v, 0, 1); }
export function lerp(a: number, b: number, t: number): number { return a + (b - a) * t; }
export function damp(a: number, b: number, lambda: number, dt: number): number {
  return lerp(a, b, 1 - Math.exp(-lambda * dt));
}
export function rand(a: number, b: number): number { return a + Math.random() * (b - a); }
export function randInt(a: number, b: number): number { return Math.floor(rand(a, b + 1)); }
export function choice<T>(arr: T[]): T { return arr[Math.floor(Math.random() * arr.length)]; }

export function wrapAngle(a: number): number {
  a = a % TAU;
  if (a > Math.PI) a -= TAU;
  if (a < -Math.PI) a += TAU;
  return a;
}
export function angleLerp(a: number, b: number, t: number): number {
  return a + wrapAngle(b - a) * t;
}
export function dist2(ax: number, az: number, bx: number, bz: number): number {
  const dx = ax - bx, dz = az - bz;
  return dx * dx + dz * dz;
}
export function dist(ax: number, az: number, bx: number, bz: number): number {
  return Math.sqrt(dist2(ax, az, bx, bz));
}
export function smoothstep(t: number): number {
  t = clamp01(t);
  return t * t * (3 - 2 * t);
}

// deterministic hash noise 0..1
export function hash01(n: number): number {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
}

// heading convention: heading angle a -> forward = (sin a, cos a); a = atan2(vx, vz)
export function headingOf(vx: number, vz: number): number {
  return Math.atan2(vx, vz);
}
export function fwdX(a: number): number { return Math.sin(a); }
export function fwdZ(a: number): number { return Math.cos(a); }

// fast pseudo-random with seed (mulberry32)
export function makeRng(seed: number): () => number {
  let s = seed >>> 0;
  return function () {
    s |= 0; s = (s + 0x6D2B79F5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function fmtTime(sec: number): string {
  if (sec < 0) sec = 0;
  const m = Math.floor(sec / 60);
  const s = sec - m * 60;
  if (m > 0) return `${m}:${s < 10 ? '0' : ''}${s.toFixed(2)}`;
  return s.toFixed(2);
}
