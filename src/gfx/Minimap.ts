// 2D canvas minimap: 5-biome terrain, elevated jungle bridges, wide roads,
// jump ramps, player, pursuers, helicopter, roadblocks, and intercept vectors.

import { PITCH, LINES_HALF, EXTENT } from '../core/Config';
import type { PoliceEnt, DroneState, HeliState, TrafficEnt, Barrier, Aabb, SpikeStrip, RepairBay, StrikeZone, RampDef, CheckpointState, SpeedTrap, BridgeDef, SkyRing } from '../types';

export class Minimap {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private bg: HTMLCanvasElement; // prerendered road pattern
  view = 290; // world units visible across half the map (scaled for 3.1 km open world)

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
    police: PoliceEnt[], helis: HeliState[], drones: DroneState[],
    _traffic: TrafficEnt[], time: number,
    barriers: Barrier[] = [], coveredZones: Aabb[] = [], spikes: SpikeStrip[] = [],
    repairBays: RepairBay[] = [], strikes: StrikeZone[] = [], ramps: RampDef[] = [],
    rotate = true, checkpoint: CheckpointState | null = null, speedTraps: SpeedTrap[] = [],
    bridges: BridgeDef[] = [], skyRings: SkyRing[] = []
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

    if (rotate) {
      ctx.save();
      ctx.translate(size / 2, size / 2);
      ctx.rotate(pheading);
      ctx.translate(-size / 2, -size / 2);
    }

    // transform: world -> map (player centered; UP = +Z, RIGHT = -X to match 3D camera)
    const tx = (wx: number) => size / 2 - (wx - px) * scale;
    const tz = (wz: number) => size / 2 - (wz - pz) * scale;
    const fillWorldRect = (minX: number, maxX: number, minZ: number, maxZ: number, fill: string) => {
      const x0 = tx(maxX), z0 = tz(maxZ);
      const w = (maxX - minX) * scale;
      const h = (maxZ - minZ) * scale;
      if (x0 + w < -4 || x0 > size + 4 || z0 + h < -4 || z0 > size + 4) return;
      ctx.fillStyle = fill;
      ctx.fillRect(x0, z0, w, h);
    };

    // subtle 5-biome terrain regions (Emerald Jungle, Jungle River, Suburbs, Coastal Harbor Ocean, Industrial)
    fillWorldRect(520, EXTENT, -520, EXTENT, 'rgba(18,74,42,0.42)');            // Emerald Jungle
    fillWorldRect(-EXTENT, -520, -520, EXTENT, 'rgba(54,84,58,0.28)');         // Suburban Houses
    fillWorldRect(-EXTENT, EXTENT, -EXTENT, -520, 'rgba(20,52,82,0.30)');      // Coastal Harbor Docks
    fillWorldRect(-EXTENT, EXTENT, -EXTENT, -13 * PITCH, 'rgba(18,86,142,0.52)'); // Northern Ocean Water
    fillWorldRect(-520, 520, 520, EXTENT, 'rgba(72,46,36,0.26)');              // Industrial Stunt Canyon
    fillWorldRect(10.5 * PITCH - 20, 10.5 * PITCH + 20, -520, EXTENT, 'rgba(22,124,184,0.62)'); // Jungle River

    // roads
    ctx.strokeStyle = 'rgba(0,240,255,0.34)';
    ctx.lineWidth = Math.max(2, 24 * scale);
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

    // elevated Jungle Highway Bridges (golden skyway spans + cyan river jump marker)
    for (const b of bridges) {
      ctx.strokeStyle = 'rgba(255,196,76,0.85)';
      ctx.lineWidth = Math.max(3, b.halfW * 2 * scale);
      ctx.beginPath();
      if (b.jumpGapX0 !== undefined && b.jumpGapX1 !== undefined) {
        ctx.moveTo(tx(b.x0), tz(b.z)); ctx.lineTo(tx(b.jumpGapX0), tz(b.z));
        ctx.moveTo(tx(b.jumpGapX1), tz(b.z)); ctx.lineTo(tx(b.x1), tz(b.z));
      } else {
        ctx.moveTo(tx(b.x0), tz(b.z)); ctx.lineTo(tx(b.x1), tz(b.z));
      }
      ctx.stroke();
    }

    // covered zones (tunnels & expressway underpass — LOS blockers)
    for (const c of coveredZones) {
      const x0 = tx(c.maxX), z0 = tz(c.maxZ);
      const w = (c.maxX - c.minX) * scale;
      const h = (c.maxZ - c.minZ) * scale;
      if (x0 + w < 0 || x0 > size || z0 + h < 0 || z0 > size) continue;
      ctx.fillStyle = 'rgba(0,240,255,0.14)';
      ctx.fillRect(x0, z0, w, h);
      ctx.strokeStyle = 'rgba(0,240,255,0.40)';
      ctx.lineWidth = 1;
      ctx.strokeRect(x0, z0, w, h);
    }

    // launch ramps & mega kickers (bright amber-gold directional bars)
    ctx.strokeStyle = '#ffbe42';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    for (const rp of ramps) {
      const x0 = tx(rp.x), z0 = tz(rp.z);
      const x1 = tx(rp.x + rp.dx * rp.len), z1 = tz(rp.z + rp.dz * rp.len);
      if (Math.max(x0, x1) < -10 || Math.min(x0, x1) > size + 10) continue;
      ctx.moveTo(x0, z0); ctx.lineTo(x1, z1);
    }
    ctx.stroke();

    // floating stunt boost sky-rings (crisp glowing gold-cyan rings)
    for (const sr of skyRings) {
      if (sr.cooldown > 0) continue;
      const x = tx(sr.x), z = tz(sr.z);
      if (x < -10 || x > size + 10 || z < -10 || z > size + 10) continue;
      ctx.strokeStyle = '#ffc83c';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(x, z, 3.6, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#36f0ff';
      ctx.beginPath();
      ctx.arc(x, z, 1.3, 0, Math.PI * 2);
      ctx.fill();
    }

    // drive-through repair bays (emerald + crosses)
    for (const bay of repairBays) {
      const x = tx(bay.x), z = tz(bay.z);
      if (x < -10 || x > size + 10 || z < -10 || z > size + 10) continue;
      ctx.strokeStyle = bay.cooldown <= 0 ? '#00ffb2' : 'rgba(0,160,120,0.35)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x - 4, z); ctx.lineTo(x + 4, z);
      ctx.moveTo(x, z - 4); ctx.lineTo(x, z + 4);
      ctx.stroke();
    }

    // speed traps (cyan-gold camera diamonds)
    for (const tr of speedTraps) {
      const x = tx(tr.x), z = tz(tr.z);
      if (x < -10 || x > size + 10 || z < -10 || z > size + 10) continue;
      ctx.strokeStyle = tr.cooldown <= 0 ? '#38d8ff' : 'rgba(90,140,165,0.35)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(x, z - 4); ctx.lineTo(x + 3.5, z); ctx.lineTo(x, z + 4); ctx.lineTo(x - 3.5, z);
      ctx.closePath();
      ctx.stroke();
    }

    // active Heat-6 EMP strike zones (pulsing crimson target circles)
    for (const st of strikes) {
      if (!st.active) continue;
      const x = tx(st.x), z = tz(st.z);
      const rad = st.radius * scale;
      if (x < -rad || x > size + rad || z < -rad || z > size + rad) continue;
      ctx.fillStyle = 'rgba(255,43,74,0.28)';
      ctx.beginPath();
      ctx.arc(x, z, rad, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ff2b4a';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      const prog = Math.max(0.05, st.t / Math.max(0.01, st.maxT));
      ctx.beginPath();
      ctx.arc(x, z, rad * prog, 0, Math.PI * 2);
      ctx.stroke();
    }

    // active pursuit breakers (pulsing amber diamonds)
    for (const b of barriers) {
      if (!b.active || !b.breaker) continue;
      const x = tx(b.x), z = tz(b.z);
      if (x < -10 || x > size + 10 || z < -10 || z > size + 10) continue;
      const pulse = 3.6 + Math.sin(time * 5) * 0.9;
      ctx.fillStyle = '#ffb02b';
      ctx.beginPath();
      ctx.moveTo(x, z - pulse);
      ctx.lineTo(x + pulse, z);
      ctx.lineTo(x, z + pulse);
      ctx.lineTo(x - pulse, z);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#fff5d6';
      ctx.fillRect(x - 1, z - 1, 2, 2);
    }

    // active spike strips (warning amber-red bars)
    ctx.strokeStyle = '#ff6a2b';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    for (const s of spikes) {
      if (!s.active) continue;
      const x = tx(s.x), z = tz(s.z);
      if (x < -12 || x > size + 12 || z < -12 || z > size + 12) continue;
      const half = (s.len * 0.5) * scale;
      if (s.heading === 0) {
        ctx.moveTo(x, z - half); ctx.lineTo(x, z + half);
      } else {
        ctx.moveTo(x - half, z); ctx.lineTo(x + half, z);
      }
    }
    ctx.stroke();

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

    // roadblock / hidden block cars: red/blue dots
    for (const p of police) {
      if (!p.active || p.hidden || p.state === 'GONE') continue;
      const x = tx(p.x), z = tz(p.z);
      if (x < -10 || x > size + 10 || z < -10 || z > size + 10) continue;
      if (p.state === 'WRECK') {
        ctx.fillStyle = 'rgba(90,90,100,0.5)';
        ctx.fillRect(x - 2, z - 2, 4, 4);
        continue;
      }
      if (p.role === 'RHINO') {
        ctx.fillStyle = '#ff6a1f';
        ctx.fillRect(x - 3, z - 3, 6, 6);
        continue;
      }
      if (p.type === 'SUPER') {
        ctx.fillStyle = '#ffd22b';
        ctx.beginPath();
        ctx.arc(x, z, 3.1, 0, Math.PI * 2);
        ctx.fill();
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

    // helicopters (all active)
    for (const heli of helis) {
      if (!heli.active) continue;
      const x = tx(heli.x), z = tz(heli.z);
      ctx.fillStyle = '#ff2bd6';
      ctx.beginPath();
      ctx.moveTo(x, z - 5); ctx.lineTo(x + 4.5, z + 3.5); ctx.lineTo(x - 4.5, z + 3.5);
      ctx.closePath();
      ctx.fill();
    }

    // Gauntlet checkpoint (in-map or clamped directional rim pip)
    if (checkpoint && checkpoint.active) {
      let cxp = tx(checkpoint.x), czp = tz(checkpoint.z);
      const dx = cxp - size / 2, dz = czp - size / 2;
      const d = Math.hypot(dx, dz);
      const maxR = size / 2 - 9;
      if (d > maxR) {
        cxp = size / 2 + (dx / d) * maxR;
        czp = size / 2 + (dz / d) * maxR;
      }
      const pulse = 5.5 + Math.sin(time * 6) * 1.4;
      ctx.strokeStyle = '#ffd22b';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cxp, czp, pulse, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#00f0ff';
      ctx.beginPath();
      ctx.arc(cxp, czp, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }

    if (rotate) ctx.restore();

    // player arrow (always UP when Heading-Up, rotated when North-Up)
    const cx = size / 2, cz = size / 2;
    ctx.save();
    ctx.translate(cx, cz);
    ctx.rotate(rotate ? 0 : -pheading);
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
