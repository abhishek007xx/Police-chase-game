// 2D canvas minimap adapted to the persistent 6x6 km Shanghai neon city:
// renders actual nearby road graph polylines (straight & curved), intersections,
// 6 district regions & boundaries, curved Huangpu River & Harbor Bay,
// temporary Escape Destination marker (with rim bearing pointer), and all police/pursuit markers.

import { EXTENT } from '../core/Config';
import { CITY_DESTINATION, DISTRICTS, riverCenterX, riverHalfWidth } from '../world/Districts';
import type { RoadGraph } from '../world/RoadGraph';
import type {
  PoliceEnt, DroneState, HeliState, TrafficEnt, Barrier, Aabb, SpikeStrip,
  RepairBay, StrikeZone, RampDef, CheckpointState, SpeedTrap, BridgeDef, SkyRing, RoadSegment, RivalEnt,
} from '../types';

export class Minimap {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private segScratch: RoadSegment[] = [];
  view = 460; // world units visible across half the radar (scaled for 6x6 km city readability!)

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d')!;
  }

  draw(
    px: number, pz: number, pheading: number,
    police: PoliceEnt[], helis: HeliState[], drones: DroneState[],
    _traffic: TrafficEnt[], time: number,
    barriers: Barrier[] = [], coveredZones: Aabb[] = [], spikes: SpikeStrip[] = [],
    repairBays: RepairBay[] = [], strikes: StrikeZone[] = [], ramps: RampDef[] = [],
    rotate = true, checkpoint: CheckpointState | null = null, speedTraps: SpeedTrap[] = [],
    _bridges: BridgeDef[] = [], skyRings: SkyRing[] = [],
    graph?: RoadGraph,
    gpsRoute?: { x: number; z: number }[],
    rivals?: RivalEnt[]
  ): void {
    const ctx = this.ctx;
    const size = this.canvas.width;
    const half = size * 0.5;
    const scale = size / (this.view * 2);
    ctx.clearRect(0, 0, size, size);

    ctx.save();
    ctx.beginPath();
    ctx.arc(half, half, half - 2, 0, Math.PI * 2);
    ctx.clip();

    // Dark radar backing
    ctx.fillStyle = 'rgba(5, 8, 16, 0.88)';
    ctx.fillRect(0, 0, size, size);

    if (rotate) {
      ctx.save();
      ctx.translate(half, half);
      ctx.rotate(pheading);
      ctx.translate(-half, -half);
    }

    // World -> minimap transform (player centered; UP = +Z, RIGHT = -X to match 3D camera)
    const tx = (wx: number) => half - (wx - px) * scale;
    const tz = (wz: number) => half - (wz - pz) * scale;
    const fillWorldRect = (minX: number, maxX: number, minZ: number, maxZ: number, fill: string, stroke?: string) => {
      const x0 = tx(maxX), z0 = tz(maxZ);
      const w = (maxX - minX) * scale;
      const h = (maxZ - minZ) * scale;
      if (x0 + w < -6 || x0 > size + 6 || z0 + h < -6 || z0 > size + 6) return;
      ctx.fillStyle = fill;
      ctx.fillRect(x0, z0, w, h);
      if (stroke) {
        ctx.strokeStyle = stroke;
        ctx.lineWidth = 1;
        ctx.setLineDash([4, 4]);
        ctx.strokeRect(x0, z0, w, h);
        ctx.setLineDash([]);
      }
    };

    // 1. Six Shanghai District Regions + Subtle District Boundaries
    fillWorldRect(-EXTENT, -720, 600, EXTENT, DISTRICTS.waterfront.mapFill, 'rgba(52,196,255,0.35)');
    fillWorldRect(-720, 1080, 1080, EXTENT, DISTRICTS.expressway.mapFill, 'rgba(60,230,255,0.35)');
    fillWorldRect(1080, EXTENT, 1080, EXTENT, DISTRICTS.lockdown.mapFill, 'rgba(255,43,68,0.48)');
    fillWorldRect(-540, 1080, -960, 1080, DISTRICTS.financial.mapFill, 'rgba(0,232,255,0.35)');
    fillWorldRect(1080, EXTENT, -EXTENT, 1080, DISTRICTS.industrial.mapFill, 'rgba(255,150,50,0.35)');
    fillWorldRect(-EXTENT, -540, -EXTENT, 600, DISTRICTS.downtown.mapFill, 'rgba(255,59,216,0.32)');
    fillWorldRect(-540, 1080, -EXTENT, -960, DISTRICTS.downtown.mapFill);

    // 2. Open Ocean, Golden Sandy Beaches, Curved Huangpu River & Northern Harbor Bay
    fillWorldRect(-EXTENT - 900, -2700, -EXTENT - 600, EXTENT + 600, 'rgba(14, 74, 134, 0.72)'); // West Open Ocean
    fillWorldRect(-2700, -2540, -EXTENT, 2520, 'rgba(204, 182, 132, 0.46)');                     // West Sandy Beach
    fillWorldRect(-EXTENT, -420, 2520, EXTENT + 600, 'rgba(14, 74, 134, 0.72)');                 // North Harbor Ocean
    fillWorldRect(-2650, -420, 2360, 2520, 'rgba(204, 182, 132, 0.46)');                         // North Sandy Beach
    ctx.beginPath();
    const zMin = Math.max(-EXTENT, pz - this.view * 1.6);
    const zMax = Math.min(EXTENT, pz + this.view * 1.6);
    const STEPS = 18;
    for (let i = 0; i <= STEPS; i++) {
      const z = zMin + (zMax - zMin) * (i / STEPS);
      const rx = riverCenterX(z) - riverHalfWidth(z);
      if (i === 0) ctx.moveTo(tx(rx), tz(z)); else ctx.lineTo(tx(rx), tz(z));
    }
    for (let i = STEPS; i >= 0; i--) {
      const z = zMin + (zMax - zMin) * (i / STEPS);
      const rx = riverCenterX(z) + riverHalfWidth(z);
      ctx.lineTo(tx(rx), tz(z));
    }
    ctx.closePath();
    ctx.fillStyle = 'rgba(20, 104, 168, 0.62)';
    ctx.fill();

    // 3. Actual Interconnected Road Network Polylines (straight + curved + bridges + alleys!)
    if (graph) {
      const segs = graph.querySegmentsInBounds(
        px - this.view * 1.45, px + this.view * 1.45,
        pz - this.view * 1.45, pz + this.view * 1.45,
        this.segScratch
      );
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      for (let i = 0; i < segs.length; i++) {
        const s = segs[i];
        const pts = s.points;
        if (pts.length < 2) continue;
        ctx.beginPath();
        ctx.moveTo(tx(pts[0].x), tz(pts[0].z));
        for (let k = 1; k < pts.length; k++) ctx.lineTo(tx(pts[k].x), tz(pts[k].z));

        if (s.isBridge) {
          ctx.strokeStyle = 'rgba(255, 206, 84, 0.90)';
          ctx.lineWidth = Math.max(3.2, s.width * scale);
        } else if (s.category === 'expressway') {
          ctx.strokeStyle = 'rgba(56, 236, 255, 0.72)';
          ctx.lineWidth = Math.max(3.2, s.width * scale);
        } else if (s.category === 'security') {
          ctx.strokeStyle = 'rgba(255, 72, 92, 0.66)';
          ctx.lineWidth = Math.max(2.6, s.width * scale);
        } else if (s.category === 'alley') {
          ctx.strokeStyle = 'rgba(200, 140, 255, 0.42)';
          ctx.lineWidth = Math.max(1.4, s.width * scale);
        } else {
          ctx.strokeStyle = 'rgba(92, 224, 255, 0.44)';
          ctx.lineWidth = Math.max(2.0, s.width * scale);
        }
        ctx.stroke();
      }

      // Subtle road intersection nodes
      ctx.fillStyle = 'rgba(180, 240, 255, 0.32)';
      for (let i = 0; i < graph.nodes.length; i++) {
        const nd = graph.nodes[i];
        if (Math.abs(nd.x - px) > this.view * 1.3 || Math.abs(nd.z - pz) > this.view * 1.3) continue;
        if (nd.neighbors.length < 3) continue;
        ctx.fillRect(tx(nd.x) - 1.2, tz(nd.z) - 1.2, 2.4, 2.4);
      }
    }

    // 3b. Dynamic Live GPS Route Line (pulsing cyan-gold path to Escape Gate!)
    if (gpsRoute && gpsRoute.length >= 2) {
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.strokeStyle = 'rgba(0, 245, 255, 0.36)';
      ctx.lineWidth = 5.4;
      ctx.beginPath();
      ctx.moveTo(tx(gpsRoute[0].x), tz(gpsRoute[0].z));
      for (let i = 1; i < gpsRoute.length; i++) ctx.lineTo(tx(gpsRoute[i].x), tz(gpsRoute[i].z));
      ctx.stroke();

      ctx.strokeStyle = '#62ffda';
      ctx.lineWidth = 2.4;
      ctx.stroke();
      ctx.restore();
    }

    // 4. Covered zones (tunnels & maglev overpasses)
    for (const c of coveredZones) {
      const x0 = tx(c.maxX), z0 = tz(c.maxZ);
      const w = (c.maxX - c.minX) * scale, h = (c.maxZ - c.minZ) * scale;
      if (x0 + w < 0 || x0 > size || z0 + h < 0 || z0 > size) continue;
      ctx.fillStyle = 'rgba(0,240,255,0.16)';
      ctx.fillRect(x0, z0, w, h);
    }

    // 5. Launch ramps & floating sky-rings
    ctx.strokeStyle = '#ffbe42';
    ctx.lineWidth = 2.0;
    ctx.beginPath();
    for (const rp of ramps) {
      const x0 = tx(rp.x), z0 = tz(rp.z);
      const x1 = tx(rp.x + rp.dx * rp.len), z1 = tz(rp.z + rp.dz * rp.len);
      if (Math.max(x0, x1) < -10 || Math.min(x0, x1) > size + 10) continue;
      ctx.moveTo(x0, z0); ctx.lineTo(x1, z1);
    }
    ctx.stroke();

    for (const sr of skyRings) {
      if (sr.cooldown > 0) continue;
      const x = tx(sr.x), z = tz(sr.z);
      if (x < -10 || x > size + 10 || z < -10 || z > size + 10) continue;
      ctx.strokeStyle = '#ffc83c';
      ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.arc(x, z, 3.0, 0, Math.PI * 2); ctx.stroke();
    }

    // 6. Repair bays & speed traps & strikes & breakers & spikes
    for (const bay of repairBays) {
      const x = tx(bay.x), z = tz(bay.z);
      if (x < -10 || x > size + 10 || z < -10 || z > size + 10) continue;
      ctx.strokeStyle = bay.cooldown <= 0 ? '#00ffb2' : 'rgba(0,160,120,0.35)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x - 3.5, z); ctx.lineTo(x + 3.5, z);
      ctx.moveTo(x, z - 3.5); ctx.lineTo(x, z + 3.5);
      ctx.stroke();
    }

    for (const tr of speedTraps) {
      const x = tx(tr.x), z = tz(tr.z);
      if (x < -10 || x > size + 10 || z < -10 || z > size + 10) continue;
      ctx.strokeStyle = tr.cooldown <= 0 ? '#38d8ff' : 'rgba(90,140,165,0.35)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(x, z - 3.5); ctx.lineTo(x + 3, z); ctx.lineTo(x, z + 3.5); ctx.lineTo(x - 3, z);
      ctx.closePath(); ctx.stroke();
    }

    for (const st of strikes) {
      if (!st.active) continue;
      const x = tx(st.x), z = tz(st.z), rad = st.radius * scale;
      if (x < -rad || x > size + rad || z < -rad || z > size + rad) continue;
      ctx.fillStyle = 'rgba(255,43,74,0.28)';
      ctx.beginPath(); ctx.arc(x, z, rad, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#ff2b4a'; ctx.lineWidth = 1.4; ctx.stroke();
    }

    for (const b of barriers) {
      if (!b.active || !b.breaker) continue;
      const x = tx(b.x), z = tz(b.z);
      if (x < -10 || x > size + 10 || z < -10 || z > size + 10) continue;
      const pulse = 3.2 + Math.sin(time * 5) * 0.8;
      ctx.fillStyle = '#ffb02b';
      ctx.beginPath();
      ctx.moveTo(x, z - pulse); ctx.lineTo(x + pulse, z); ctx.lineTo(x, z + pulse); ctx.lineTo(x - pulse, z);
      ctx.closePath(); ctx.fill();
    }

    ctx.strokeStyle = '#ff6a2b';
    ctx.lineWidth = 2.0;
    ctx.beginPath();
    for (const s of spikes) {
      if (!s.active) continue;
      const x = tx(s.x), z = tz(s.z);
      if (x < -12 || x > size + 12 || z < -12 || z > size + 12) continue;
      const h = (s.len * 0.5) * scale;
      if (s.heading === 0) { ctx.moveTo(x, z - h); ctx.lineTo(x, z + h); }
      else { ctx.moveTo(x - h, z); ctx.lineTo(x + h, z); }
    }
    ctx.stroke();

    // 7. Police pursuers
    for (const p of police) {
      if (!p.active || p.hidden || p.state === 'GONE') continue;
      const x = tx(p.x), z = tz(p.z);
      if (x < -10 || x > size + 10 || z < -10 || z > size + 10) continue;
      if (p.state === 'WRECK') {
        ctx.fillStyle = 'rgba(90,90,100,0.45)';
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
        ctx.beginPath(); ctx.arc(x, z, 3.0, 0, Math.PI * 2); ctx.fill();
        continue;
      }
      const flash = Math.sin(time * 8 + p.flashPhase) > 0;
      ctx.fillStyle = flash ? '#ff2b4a' : '#2b6bff';
      ctx.beginPath(); ctx.arc(x, z, 2.5, 0, Math.PI * 2); ctx.fill();
    }

    // 7b. Underground Blacklist AI Rival Supercars (crisp neon diamonds!)
    if (rivals) {
      for (const rv of rivals) {
        if (!rv.active || rv.wrecked) continue;
        const rx = tx(rv.x), rz = tz(rv.z);
        if (rx < -10 || rx > size + 10 || rz < -10 || rz > size + 10) continue;
        ctx.fillStyle = '#' + rv.neonHex.toString(16).padStart(6, '0');
        ctx.beginPath();
        ctx.moveTo(rx, rz - 4.6); ctx.lineTo(rx + 4.0, rz); ctx.lineTo(rx, rz + 4.6); ctx.lineTo(rx - 4.0, rz);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.1;
        ctx.stroke();
      }
    }

    // 8. Helicopters & drones
    for (const h of helis) {
      if (!h.active) continue;
      const x = tx(h.x), z = tz(h.z);
      ctx.strokeStyle = '#ff2b4a'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(x, z, 5, 0, Math.PI * 2); ctx.stroke();
    }
    for (const d of drones) {
      if (!d.active) continue;
      const x = tx(d.x), z = tz(d.z);
      ctx.fillStyle = '#ff2bd6';
      ctx.beginPath(); ctx.arc(x, z, 2.2, 0, Math.PI * 2); ctx.fill();
    }

    // 9. Temporary Fixed Escape Destination Marker (Lockdown Escape Gate — in-world OR rim-clamped!)
    {
      const dx = tx(CITY_DESTINATION.x) - half;
      const dz = tz(CITY_DESTINATION.z) - half;
      const distPx = Math.hypot(dx, dz);
      const maxR = half - 11;
      const clamped = distPx > maxR;
      const mx = clamped ? half + (dx / distPx) * maxR : half + dx;
      const mz = clamped ? half + (dz / distPx) * maxR : half + dz;
      const pulse = 1 + 0.25 * Math.sin(time * 6);
      ctx.save();
      ctx.translate(mx, mz);
      if (clamped) {
        const ang = Math.atan2(dz, dx);
        ctx.rotate(ang);
        ctx.fillStyle = '#ff2b4a';
        ctx.beginPath();
        ctx.moveTo(6 * pulse, 0);
        ctx.lineTo(-4, -4.5);
        ctx.lineTo(-2, 0);
        ctx.lineTo(-4, 4.5);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#ffd166';
        ctx.lineWidth = 1.2;
        ctx.stroke();
      } else {
        ctx.strokeStyle = '#ff2b4a';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(0, 0, 6.5 * pulse, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = '#ffd166';
        ctx.beginPath();
        ctx.moveTo(0, -4.5); ctx.lineTo(4.5, 0); ctx.lineTo(0, 4.5); ctx.lineTo(-4.5, 0);
        ctx.closePath(); ctx.fill();
      }
      ctx.restore();
    }

    // Gauntlet checkpoint marker (if active)
    if (checkpoint && checkpoint.active) {
      const dx = tx(checkpoint.x) - half, dz = tz(checkpoint.z) - half;
      const dp = Math.hypot(dx, dz);
      const mr = half - 10;
      const cx = dp > mr ? half + (dx / dp) * mr : half + dx;
      const cz = dp > mr ? half + (dz / dp) * mr : half + dz;
      ctx.fillStyle = '#00f0ff';
      ctx.beginPath(); ctx.arc(cx, cz, 4, 0, Math.PI * 2); ctx.fill();
    }

    if (rotate) ctx.restore();

    // Player center chevron arrow (always crisp at center!)
    ctx.save();
    ctx.translate(half, half);
    if (!rotate) ctx.rotate(-pheading);
    ctx.fillStyle = '#00f0ff';
    ctx.beginPath();
    ctx.moveTo(0, -7);
    ctx.lineTo(5.2, 5.5);
    ctx.lineTo(0, 2.5);
    ctx.lineTo(-5.2, 5.5);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.1;
    ctx.stroke();
    ctx.restore();

    // Radar outer neon ring
    ctx.restore();
    ctx.strokeStyle = 'rgba(0, 240, 255, 0.55)';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(half, half, half - 2, 0, Math.PI * 2);
    ctx.stroke();
  }
}
