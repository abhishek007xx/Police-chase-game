// Generates crisp 256x256 PNG + proper multi-frame Windows ICO icon (build/icon.png & build/icon.ico)
// for NO ESCAPE: HEAT INFINITY using pure Node zlib (zero extra dependencies!).

import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const outDir = path.resolve('build');
fs.mkdirSync(outDir, { recursive: true });

// Minimal CRC32 for valid PNG chunks
const crcTable = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
  crcTable[n] = c >>> 0;
}
function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = crcTable[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
function pngChunk(type, data) {
  const tBuf = Buffer.from(type, 'ascii');
  const lenBuf = Buffer.alloc(4);
  lenBuf.writeUInt32BE(data.length, 0);
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([tBuf, data])), 0);
  return Buffer.concat([lenBuf, tBuf, data, crcBuf]);
}

function encodePng(w, h, rgba) {
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0);
  ihdr.writeUInt32BE(h, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0; ihdr[11] = 0; ihdr[12] = 0;

  const stride = w * 4 + 1;
  const raw = Buffer.alloc(stride * h);
  for (let y = 0; y < h; y++) {
    raw[y * stride] = 0; // filter none
    rgba.copy(raw, y * stride + 1, y * w * 4, (y + 1) * w * 4);
  }
  const idat = zlib.deflateSync(raw, { level: 9 });
  return Buffer.concat([sig, pngChunk('IHDR', ihdr), pngChunk('IDAT', idat), pngChunk('IEND', Buffer.alloc(0))]);
}

// Render sleek neon-midnight Shanghai pursuit emblem at any square size
function renderIconRgba(S) {
  const buf = Buffer.alloc(S * S * 4);
  const clamp = (v, lo = 0, hi = 255) => Math.max(lo, Math.min(hi, Math.round(v)));

  for (let y = 0; y < S; y++) {
    for (let x = 0; x < S; x++) {
      const u = (x + 0.5) / S; // 0..1
      const v = (y + 0.5) / S; // 0..1
      const cx = u - 0.5;
      const cy = v - 0.5;
      const rad = Math.hypot(cx, cy);

      // Rounded-square dark badge mask
      const bx = Math.max(0, Math.abs(cx) - 0.36);
      const by = Math.max(0, Math.abs(cy) - 0.36);
      const sd = Math.hypot(bx, by) - 0.12;
      if (sd > 0.015) continue;
      const edgeA = sd > 0 ? Math.max(0, 1 - sd / 0.015) : 1;

      // Deep midnight radial backdrop with cyan/crimson police siren split glow!
      const sirenL = Math.exp(-((u - 0.24) ** 2 + (v - 0.28) ** 2) * 14);
      const sirenR = Math.exp(-((u - 0.76) ** 2 + (v - 0.28) ** 2) * 14);
      let r = 8 + sirenR * 175 + Math.max(0, 1 - rad * 1.8) * 10;
      let g = 14 + sirenL * 165 + sirenR * 25 + Math.max(0, 1 - rad * 1.8) * 18;
      let b = 28 + sirenL * 235 + sirenR * 55 + Math.max(0, 1 - rad * 1.8) * 36;

      // Neon perimeter border ring
      if (sd > -0.028) {
        const t = u;
        r = 18 * (1 - t) + 255 * t;
        g = 235 * (1 - t) + 45 * t;
        b = 255 * (1 - t) + 82 * t;
      }

      // Perspective neon highway lines converging into distance (lower half)
      if (v > 0.56 && sd < -0.025) {
        const py = (v - 0.56) / 0.44;
        const laneHalf = 0.06 + py * 0.36;
        const ax = Math.abs(cx);
        if (Math.abs(ax - laneHalf) < 0.014) {
          r += 35; g += 220; b += 245;
        }
        if (ax < 0.012 && ((Math.floor(py * 7) % 2) === 0)) {
          r += 245; g += 185; b += 55;
        }
      }

      // Crisp Infinity / Speed Emblem (∞) in glowing white-cyan/gold at center!
      const ix = (u - 0.5) * 2.55;
      const iy = (v - 0.43) * 2.55;
      // Lemniscate of Bernoulli: (x^2 + y^2)^2 = a^2 (x^2 - y^2)
      const a = 0.72;
      const r2 = ix * ix + iy * iy;
      const f = Math.abs(r2 * r2 - a * a * (ix * ix - iy * iy));
      const grad = Math.max(0.15, Math.hypot(4 * r2 * ix - 2 * a * a * ix, 4 * r2 * iy + 2 * a * a * iy));
      const distInf = f / grad;
      if (distInf < 0.13) {
        const core = Math.max(0, 1 - distInf / 0.065);
        const halo = Math.max(0, 1 - distInf / 0.13);
        const side = Math.max(0, Math.min(1, u));
        r += halo * (40 * (1 - side) + 255 * side) + core * 220;
        g += halo * (230 * (1 - side) + 80 * side) + core * 220;
        b += halo * (255 * (1 - side) + 120 * side) + core * 220;
      }

      const o = (y * S + x) * 4;
      buf[o]     = clamp(r);
      buf[o + 1] = clamp(g);
      buf[o + 2] = clamp(b);
      buf[o + 3] = clamp(edgeA * 255);
    }
  }
  return buf;
}

const sizes = [256, 64, 48, 32, 16];
const pngs = sizes.map((s) => encodePng(s, s, renderIconRgba(s)));
fs.writeFileSync(path.join(outDir, 'icon.png'), pngs[0]);

// Pack PNG-compressed Windows ICO (supported natively by Windows Vista..11 & electron-builder!)
const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0); // reserved
header.writeUInt16LE(1, 2); // type 1 = ICO
header.writeUInt16LE(sizes.length, 4);

const entries = [];
let offset = 6 + sizes.length * 16;
for (let i = 0; i < sizes.length; i++) {
  const s = sizes[i];
  const png = pngs[i];
  const ent = Buffer.alloc(16);
  ent[0] = s >= 256 ? 0 : s;
  ent[1] = s >= 256 ? 0 : s;
  ent[2] = 0;
  ent[3] = 0;
  ent.writeUInt16LE(1, 4); // planes
  ent.writeUInt16LE(32, 6); // bpp
  ent.writeUInt32LE(png.length, 8);
  ent.writeUInt32LE(offset, 12);
  entries.push(ent);
  offset += png.length;
}
fs.writeFileSync(path.join(outDir, 'icon.ico'), Buffer.concat([header, ...entries, ...pngs]));
console.log('Generated build/icon.png (256x256) and build/icon.ico (multi-size) successfully.');
