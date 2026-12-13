import * as THREE from 'three';
import { hash01 } from '../utils/math';
import type { DistrictId } from '../types';

// Sixteen shop bays, matching blade signs and four residential window treatments.
// All surfaces share the existing lamp batch in each road or building chunk.
const W = 2048, H = 2048;
const shops = [
  ['夜市食堂', 'NIGHT MARKET', '#ff3289'],
  ['蓝调唱片', 'BLUE NOTE RECORDS', '#34ecff'],
  ['星光影城', 'STARLIGHT CINEMA', '#c658ff'],
  ['豫园茶室', 'YUYUAN TEA', '#ffc767'],
  ['霓虹游戏', 'NEON ARCADE', '#ff47cb'],
  ['浦西面馆', 'PUXI NOODLES', '#ff5939'],
  ['夜航咖啡', 'NIGHT SHIFT', '#19f4da'],
  ['外滩旅店', 'BUND HOTEL', '#ffb864'],
  ['浦东金融', 'PUDONG FINANCE', '#2edcff'],
  ['云端科技', 'CLOUD SYSTEMS', '#778fff'],
  ['滨江书店', 'RIVER BOOKS', '#64e4ff'],
  ['海港餐厅', 'HARBOUR DINING', '#ff9766'],
  ['东港货运', 'EAST PORT FREIGHT', '#ff9b25'],
  ['极速车库', 'APEX GARAGE', '#24edff'],
  ['九区中心', 'SECTOR 09', '#ff243e'],
  ['天际广场', 'SKYLINE PLAZA', '#56aaff'],
] as const;

const selection: Record<DistrictId, number[]> = {
  downtown: [0, 1, 2, 3, 4, 5, 6, 7],
  waterfront: [7, 10, 11, 3], financial: [8, 9, 15, 6],
  industrial: [12, 13], expressway: [13, 15, 6], lockdown: [14],
};

export function shopFor(district: DistrictId, seed: number): number {
  const options = selection[district];
  return options[Math.floor(hash01(seed) * options.length)];
}

export const shopColor = (id: number) => shops[id][2];

// District lanterns use a separate strip of the atlas below the windows.
export const lanterns = [
  ['浦西夜市', '#ff168b'], ['霓虹之城', '#04e9ff'], ['上海之夜', '#bb39ff'],
  ['滨江大道', '#2defff'], ['外滩夜景', '#ffae43'], ['浦东新区', '#1ea9ff'],
] as const;

export function streetAtlas(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const c = canvas.getContext('2d')!;
  const rect = (x: number, y: number, w: number, h: number, fill: string | CanvasGradient) => {
    c.fillStyle = fill;
    c.fillRect(x, y, w, h);
  };
  const label = (text: string, x: number, y: number, size: number, color: string, width: number) => {
    c.font = 'bold ' + size + 'px "Microsoft YaHei", "PingFang SC", Arial, sans-serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillStyle = color;
    c.fillText(text, x, y, width);
  };
  rect(0, 0, W, H, '#080d18');
  shops.forEach(([han, en, color], i) => {
    c.save();
    c.translate((i % 4) * 512, Math.floor(i / 4) * 256);
    c.beginPath(); c.rect(0, 0, 512, 256); c.clip();
    const service = i === 12 || i === 13 || i === 14;
    // Interior perspective, backlit shelves, pendant lamps and door hardware.
    const room = c.createLinearGradient(0, 74, 0, 240);
    room.addColorStop(0, '#11132a');
    room.addColorStop(.24, color + 'af');
    room.addColorStop(.68, service ? '#242c3a' : '#947762');
    room.addColorStop(1, '#131629');
    rect(14, 66, 484, 172, room);
    for (let j = 0; j < 6; j++) {
      const x = 20 + j * 79;
      if (j === 2 || j === 3) continue;
      if (service) {
        for (let k = 0; k < 14; k++) rect(x, 92 + 10 * k, 76, 7, '#252c38');
        rect(x, 167, 76, 6, color);
      } else {
        rect(x + 36, 76, 2, 26, '#111628');
        c.shadowColor = '#ffcc83'; c.shadowBlur = 13;
        rect(x + 22, 102, 30, 5, '#ffecbd'); c.shadowBlur = 0;
        for (let k = 0; k < 3; k++) {
          const y = 146 + k * 20;
          for (let n = 0; n < 8; n++) {
            const h = 4 + 13 * hash01(17*i+31*j+12*k+n);
            rect(x + 3 + n * 9, y-h, 6, h, n % 3 === 0 ? color + 'bb' : '#282038ac');
          }
          rect(x, y, 76, 3, '#18182b');
        }
        rect(x, 192, 76, 36, '#181a28');
        rect(x, 192, 76, 3, '#f7bc8f');
      }
    }
    for (let j = 0; j <= 6; j++) rect(16 + j * 79, 74, 6, 166, '#080e1b');
    rect(16, 118, 480, 4, '#101423');
    rect(180, 122, 151, 109, '#102340a8');
    for (const x of [246, 264]) rect(x, 161, 3, 27, '#e2d6c0');
    rect(16, 234, 480, 5, '#43516b');
    c.save(); c.transform(1, 0, -.36, 1, 0, 0);
    for (const x of [116, 130, 349, 434]) rect(x, 82, 9, 144, '#c4e4ff22');
    c.restore();
    rect(12, 11, 488, 60, '#0b0b1b');
    c.shadowColor = color; c.shadowBlur = 13;
    rect(12, 10, 488, 4, color);
    rect(12, 68, 488, 4, color);
    label(han, 123, 42, 42, color, 198);
    label(en, 360, 43, 24, '#fff5eb', 248);
    rect(14, 76, 485, 2, '#fff0ce');
    c.restore();

    c.save();
    c.translate(i*128, 1024);
    c.beginPath(); c.rect(0, 0, 128, 512); c.clip();
    rect(8, 8, 112, 496, color + '1c');
    c.shadowColor = color; c.shadowBlur = 8;
    c.strokeStyle = color; c.lineWidth = 5; c.strokeRect(11, 12, 106, 488);
    for (let j = 0; j < han.length; j++) {
      label(han[j], 64, 80 + j*110, 84, color, 94);
    }
    rect(31, 468, 66, 5, color);
    c.restore();
  });

  for (let i = 0; i < 4; i++) {
    c.save(); c.translate(384*i, 1536);
    const glass = c.createLinearGradient(0, 0, 0, 256);
    glass.addColorStop(0, '#131527');
    glass.addColorStop(.33, ['#ffc885','#92bed9','#4b506d','#ffad83'][i]);
    glass.addColorStop(1, ['#75472f','#233852','#181e34','#593139'][i]);
    rect(12, 13, 360, 230, glass);
    for (let x = 16; x < 370; x += 11) rect(x, 14, 6, 214, '#28243d48');
    for (const x of [119, 259]) rect(x, 12, 8, 232, '#161625');
    rect(10, 70, 365, 7, '#171425');
    rect(10, 227, 364, 9, '#27223a');
    if (i === 3) for (let y = 20; y < 172; y += 13) rect(12, y, 360, 8, '#1c1831bb');
    c.restore();
  }
  lanterns.forEach(([name, color], i) => {
    c.save(); c.translate(i*80, 1792);
    c.beginPath(); c.rect(0, 0, 80, 256); c.clip();
    rect(9, 9, 62, 238, color + '24');
    c.strokeStyle = color; c.lineWidth = 3; c.strokeRect(9, 9, 62, 238);
    c.shadowBlur = 6; c.shadowColor = color;
    for (let j = 0; j < 4; j++) label(name[j], 40, 48+j*53, 45, color, 52);
    rect(25, 229, 30, 3, color);
    c.restore();
  });
  // Non-textured lamps and trim sample this swatch at a constant UV.
  rect(1536, 1536, 512, 512, '#fff');
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  return map;
}

interface Batch {
  pos: number[]; norm: number[]; uv: number[]; col: number[];
  quad(...args: number[]): void;
}

// Face toward the street. Compute the tangent from the outward normal so
// lettering remains readable on the reverse side of a projecting sign.
export function panel(batch: Batch, x: number, y: number, z: number, nx: number, nz: number,
  width: number, height: number, kind: 'shop' | 'blade' | 'window' | 'lantern', index: number, power: number): void {
  const [u, v, w, h] = kind === 'shop' ? [512*(index%4), Math.floor(index/4)*256, 512, 256]
    : kind === 'lantern' ? [80*index, 1792, 80, 256]
    : kind === 'blade' ? [128*index, 1024, 128, 512] : [384*index, 1536, 384, 256];
  const dx = nz*width/2, dz = -nx*width/2, low = y-height/2, high = y+height/2;
  batch.quad(x-dx, low, z-dz, x+dx, low, z+dz, x+dx, high, z+dz, x-dx, high, z-dz,
    nx, 0, nz, (u+5)/W, 1-(v+h-5)/H, (u+w-5)/W, 1-(v+5)/H, power, power, power);
}

export function finishLighting(lights: Batch, panels: Batch): void {
  for (let i = 0; i < lights.uv.length; i += 2) {
    lights.uv[i] = .875;
    lights.uv[i+1] = .125;
  }
  for (const key of ['pos', 'norm', 'uv', 'col'] as const) {
    const src = panels[key], dst = lights[key];
    for (let i = 0; i < src.length; i++) dst.push(src[i]);
  }
}
