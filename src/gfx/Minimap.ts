// 2D canvas minimap: roads, player, pursuers, helicopter, roadblocks,
// civilian traffic, and intercept vectors so the trap is readable.

import { PITCH, LINES_HALF } from '../core/Config';
import type { PoliceEnt, DroneState, HeliState, TrafficEnt } from '../types';

export class Minimap {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private bg: HTMLCanvasElement; // prerendered road pattern
  view = 230; // world units visible across half the map

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d')!;
    this.bg = document.createElement('canvas');
    this.renderBg();
  }

  private renderBg(): void {
    const size = this.canvas.width;
    const c = this.bg.getContext('2d')!;
    c.clearRect(0, 0, size, size);
    c.fillStyle = 'rgba(3,5,10,0.85)';
    c.fillRect(0, 0, size, size);
  }

  draw(
    px: number, pz: number, pheading: number,
    police: PoliceEnt[], heli: HeliState | null, drones: DroneState[],
    traffic: TrafficEnt[], time: number
  ): void {
    const ctx = this.ctx;
    const size = this.canvas.width;
    const scale = size / (this.view * 2);
    ctx.clearRect(0, 0, size, size);

    ctx.save();
    // clip circle
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, size / 2 - 2, 0, Math.PI * 2);
    ctx.clip();

    // transform: world -> map (player centered, north-up)
    const tx = (wx: number) => (wx - px) * scale + size / 2;
    const tz = (wz: number) => (wz - pz) * scale + size / 2;

    // roads
    ctx.strokeStyle = 'rgba(0,240,255,0.35)';
    ctx.lineWidth = Math.max(2, 18 * scale);
    ctx.beginPath();
    const k0 = Math.max(-LINES_HALF, Math.floor((px - this.view) / PITCH));
    const k1 = Math.min(LINES_HALF, Math.ceil((px + this.view) / PITCH));
    const m0 = Math.max(-LINES_HALF, Math.floor((pz - this.view) / PITCH));
    const m1 = Math.min(LINES_HALF, Math.ceil((pz + this.view) / PITCH));
    for (let k = k0; k <= k1; k++) {
      ctx.moveTo(tx(k * PITCH), tz(m0 * PITCH));
      ctx.lineTo(tx(k * PITCH), tz(m1 * PITCH));
    }
    for (let m = m0; m <= m1; m++) {
      ctx.moveTo(tx(k0 * PITCH), tz(m * PITCH));
      ctx.lineTo(tx(k1 * PITCH), tz(m * PITCH));
    }
    ctx.stroke();

    // civilian traffic: dim dots (the city breathes)
    ctx.fillStyle = 'rgba(140,160,190,0.4)';
    for (const e of traffic) {
      if (!e.active) continue;
      const x = tx(e.x), z = tz(e.z);
      if (x < -6 || x > size + 6 || z < -6 || z > size + 6) continue;
      ctx.fillRect(x - 1.2, z - 1.2, 2.4, 2.4);
    }

    // intercept vectors: where the cutters are racing to
    ctx.strokeStyle = 'rgba(255,160,43,0.4)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    for (const p of police) {
      if (!p.active || p.state !== 'DRIVE' || p.hidden) continue;
      if (p.role !== 'INTERCEPT' && p.role !== 'ROLLBLOCK') continue;
      const x = tx(p.x), z = tz(p.z);
      const gx = tx(p.targetX), gz = tz(p.targetZ);
      if (x < -30 || x > size + 30 || z < -30 || z > size + 30) continue;
      ctx.moveTo(x, z);
      ctx.lineTo(gx, gz);
    }
    ctx.stroke();

    // roadblock / hidden block cars: red squares
    for (const p of police) {
      if (!p.active || p.hidden || p.state === 'GONE') continue;
      const x = tx(p.x), z = tz(p.z);
      if (x < -10 || x > size + 10 || z < -10 || z > size + 10) continue;
      if (p.state === 'WRECK') {
        ctx.fillStyle = 'rgba(90,90,100,0.5)';
        ctx.fillRect(x - 2, z - 2, 4, 4);
        continue;
      }
      const flash = Math.sin(time * 8 + p.flashPhase) > 0;
      ctx.fillStyle = flash ? '#ff2b4a' : '#2b6bff';
      ctx.beginPath();
      ctx.arc(x, z, 2.6, 0, Math.PI * 2);
      ctx.fill();
    }

    // drones
    ctx.fillStyle = '#ff5560';
    for (const d of drones) {
      if (!d.active) continue;
      const x = tx(d.x), z = tz(d.z);
      ctx.fillRect(x - 1.5, z - 1.5, 3, 3);
    }

    // helicopter
    if (heli && heli.active) {
      const x = tx(heli.x), z = tz(heli.z);
      ctx.fillStyle = '#ff2bd6';
      ctx.beginPath();
      ctx.moveTo(x, z - 5); ctx.lineTo(x + 4.5, z + 3.5); ctx.lineTo(x - 4.5, z + 3.5);
      ctx.closePath();
      ctx.fill();
    }

    // player arrow
    const cx = size / 2, cz = size / 2;
    ctx.save();
    ctx.translate(cx, cz);
    ctx.rotate(pheading);
    ctx.fillStyle = '#00f0ff';
    ctx.shadowColor = '#00f0ff';
    ctx.shadowBlur = 6;
    ctx.beginPath();
    ctx.moveTo(0, -7); ctx.lineTo(5, 6); ctx.lineTo(0, 3); ctx.lineTo(-5, 6);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    ctx.restore();

    // border
    ctx.strokeStyle = 'rgba(0,240,255,0.5)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, size / 2 - 1, 0, Math.PI * 2);
    ctx.stroke();
  }
}
