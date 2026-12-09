// Development-only Full-City Map Visualization overlay (toggle with 'M' key or NE.toggleDevMap()).
// Inspects the entire 6x6 km Shanghai city: 6 districts, 591 road segments by category,
// 328+ intersections, Huangpu River & Harbor Bay, 8 iconic landmarks, active streamed chunks,
// live player & police positions, Start & Escape Gate, and 4 verified alternative escape routes!

import { CHUNK_SIZE, EXTENT } from '../core/Config';
import {
  CITY_START, CITY_DESTINATION, CITY_LANDMARKS, DISTRICTS,
  riverCenterX, riverHalfWidth,
} from '../world/Districts';
import type { City } from '../world/City';
import type { PoliceEnt, RoadCategory, RivalEnt } from '../types';

const ROAD_COLORS: Record<RoadCategory, string> = {
  expressway: '#2ceeff',
  boulevard:  '#60b8ff',
  coastal:    '#38e8c8',
  bridge:     '#ffd166',
  tunnel:     '#b878ff',
  security:   '#ff3b54',
  avenue:     '#ffaa58',
  street:     '#c468f2',
  alley:      'rgba(215, 160, 255, 0.55)',
};

export class DevCityMap {
  visible = false;
  private overlay: HTMLDivElement;
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private routes: { label: string; color: string; nodes: number[] }[] = [];
  private routesComputed = false;

  constructor() {
    this.overlay = document.createElement('div');
    this.overlay.id = 'dev-city-map';
    Object.assign(this.overlay.style, {
      position: 'fixed',
      inset: '0',
      zIndex: '95',
      display: 'none',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'rgba(4, 7, 15, 0.90)',
      backdropFilter: 'blur(6px)',
      fontFamily: 'Share Tech Mono, monospace',
      color: '#eaf4ff',
    });

    const frame = document.createElement('div');
    Object.assign(frame.style, {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '10px',
      padding: '14px 18px',
      border: '1px solid rgba(0, 240, 255, 0.45)',
      background: 'rgba(8, 13, 24, 0.96)',
      boxShadow: '0 0 36px rgba(0, 240, 255, 0.16)',
    });

    const header = document.createElement('div');
    header.innerHTML = `<span style="color:#00f0ff;font-weight:700;letter-spacing:2px;">DEV FULL-CITY TOPOLOGY MAP</span> <span style="opacity:0.75;margin-left:14px;">6.0 × 6.0 KM SHANGHAI NEON METROPOLIS · PRESS [M] TO CLOSE</span>`;
    header.style.fontSize = '13px';

    this.canvas = document.createElement('canvas');
    this.canvas.width = 660;
    this.canvas.height = 660;
    Object.assign(this.canvas.style, {
      width: 'min(78vh, 660px)',
      height: 'min(78vh, 660px)',
      border: '1px solid rgba(120, 190, 255, 0.3)',
      background: '#060a14',
    });
    this.ctx = this.canvas.getContext('2d')!;

    const legend = document.createElement('div');
    legend.style.fontSize = '11px';
    legend.style.opacity = '0.88';
    legend.innerHTML =
      `<span style="color:#2ceeff">■ Expressway</span> &nbsp;` +
      `<span style="color:#60b8ff">■ Boulevard</span> &nbsp;` +
      `<span style="color:#38e8c8">■ Coastal</span> &nbsp;` +
      `<span style="color:#ffd166">■ Bridges</span> &nbsp;` +
      `<span style="color:#c468f2">■ Streets/Alleys</span> &nbsp;` +
      `<span style="color:#ff3b54">■ Lockdown</span> &nbsp;|&nbsp; ` +
      `<span style="color:#00ff9c">● Start</span> &nbsp;` +
      `<span style="color:#ff2b4a">◆ Escape Gate</span> &nbsp;` +
      `<span style="color:#fff">▲ Player</span>`;

    frame.append(header, this.canvas, legend);
    this.overlay.appendChild(frame);
    document.body.appendChild(this.overlay);
  }

  toggle(force?: boolean): boolean {
    this.visible = force !== undefined ? force : !this.visible;
    this.overlay.style.display = this.visible ? 'flex' : 'none';
    return this.visible;
  }

  private ensureRoutes(city: City): void {
    if (this.routesComputed) return;
    this.routesComputed = true;
    const g = city.graph;
    const collectSegs = (nodes: number[], target: Set<number>) => {
      for (let i = 0; i < nodes.length - 1; i++) {
        const a = nodes[i], b = nodes[i + 1];
        const s = g.segments.find(sg => (sg.startNode === a && sg.endNode === b) || (sg.startNode === b && sg.endNode === a));
        if (s) target.add(s.id);
      }
    };
    const used = new Set<number>();
    const rCentral = g.findRoute(g.startNodeId, g.destinationNodeId, undefined, 'financial');
    collectSegs(rCentral, used);
    const rWater = g.findRoute(g.startNodeId, g.destinationNodeId, used, 'waterfront');
    collectSegs(rWater, used);
    const rInd = g.findRoute(g.startNodeId, g.destinationNodeId, used, 'industrial');
    collectSegs(rInd, used);
    const rExp = g.findRoute(g.startNodeId, g.destinationNodeId, used, 'expressway');
    this.routes = [
      { label: 'Central Financial', color: '#00f0ff', nodes: rCentral },
      { label: 'Waterfront Coastal', color: '#38ff9c', nodes: rWater },
      { label: 'Industrial Shortcut', color: '#ffae38', nodes: rInd },
      { label: 'Expressway Arc', color: '#ff52e8', nodes: rExp },
    ];
  }

  render(city: City, px: number, pz: number, police: PoliceEnt[], gpsRoute?: { x: number; z: number }[], rivals?: RivalEnt[]): void {
    if (!this.visible) return;
    this.ensureRoutes(city);

    const ctx = this.ctx;
    const S = this.canvas.width;
    const pad = 26;
    const span = EXTENT * 2;
    const scale = (S - pad * 2) / span;
    // Standard north-up map orientation: West (-X) left, East (+X) right, North (+Z) top, South (-Z) bottom!
    const mx = (x: number) => pad + (x + EXTENT) * scale;
    const mz = (z: number) => pad + (EXTENT - z) * scale;

    ctx.clearRect(0, 0, S, S);
    ctx.fillStyle = '#060a14';
    ctx.fillRect(0, 0, S, S);

    // 1. Six District Zones
    const rect = (x0: number, x1: number, z0: number, z1: number, fill: string, label: string, col: string) => {
      const rx = mx(x0), ry = mz(z1), rw = (x1 - x0) * scale, rh = (z1 - z0) * scale;
      ctx.fillStyle = fill;
      ctx.fillRect(rx, ry, rw, rh);
      ctx.strokeStyle = col;
      ctx.globalAlpha = 0.35;
      ctx.lineWidth = 1;
      ctx.strokeRect(rx, ry, rw, rh);
      ctx.globalAlpha = 1;
      ctx.fillStyle = col;
      ctx.font = 'bold 11px Share Tech Mono, monospace';
      ctx.fillText(label, rx + 8, ry + 16);
    };
    rect(-EXTENT, -720, 600, EXTENT, DISTRICTS.waterfront.mapFill, 'E · WATERFRONT', DISTRICTS.waterfront.color);
    rect(-720, 1080, 1080, EXTENT, DISTRICTS.expressway.mapFill, 'D · EXPRESSWAY', DISTRICTS.expressway.color);
    rect(1080, EXTENT, 1080, EXTENT, DISTRICTS.lockdown.mapFill, 'F · LOCKDOWN ZONE', DISTRICTS.lockdown.color);
    rect(-540, 1080, -960, 1080, DISTRICTS.financial.mapFill, 'A · FINANCIAL CORE', DISTRICTS.financial.color);
    rect(1080, EXTENT, -EXTENT, 1080, DISTRICTS.industrial.mapFill, 'C · INDUSTRIAL', DISTRICTS.industrial.color);
    rect(-EXTENT, -540, -EXTENT, 600, DISTRICTS.downtown.mapFill, 'B · NEON DOWNTOWN', DISTRICTS.downtown.color);
    ctx.fillStyle = DISTRICTS.downtown.mapFill;
    ctx.fillRect(mx(-540), mz(-960), (1080 - -540) * scale, (-960 - -EXTENT) * scale);

    // 2. Open Ocean, Golden Sandy Beaches & Curved Huangpu River
    ctx.fillStyle = 'rgba(14, 84, 148, 0.72)';
    ctx.fillRect(mx(-EXTENT), mz(EXTENT), (-2700 - -EXTENT) * scale, span * scale);
    ctx.fillRect(mx(-EXTENT), mz(EXTENT), (-420 - -EXTENT) * scale, (EXTENT - 2520) * scale);
    ctx.fillStyle = 'rgba(210, 186, 134, 0.52)';
    ctx.fillRect(mx(-2700), mz(2520), 160 * scale, (2520 - -2850) * scale);
    ctx.fillRect(mx(-2650), mz(2520), (-420 - -2650) * scale, 160 * scale);
    ctx.fillStyle = 'rgba(20, 110, 175, 0.62)';
    ctx.beginPath();
    const STEPS = 50;
    for (let i = 0; i <= STEPS; i++) {
      const z = -EXTENT + span * (i / STEPS);
      const x = riverCenterX(z) - riverHalfWidth(z);
      if (i === 0) ctx.moveTo(mx(x), mz(z)); else ctx.lineTo(mx(x), mz(z));
    }
    for (let i = STEPS; i >= 0; i--) {
      const z = -EXTENT + span * (i / STEPS);
      const x = riverCenterX(z) + riverHalfWidth(z);
      ctx.lineTo(mx(x), mz(z));
    }
    ctx.closePath();
    ctx.fill();

    // 3. Active Streamed Chunks overlay (shows live 300x300m streaming window!)
    if (city.streamer) {
      ctx.strokeStyle = 'rgba(0, 255, 190, 0.28)';
      ctx.lineWidth = 1;
      for (const ch of city.streamer.getActiveVisualCoords()) {
        const x0 = ch.cx * CHUNK_SIZE, z1 = (ch.cz + 1) * CHUNK_SIZE;
        ctx.strokeRect(mx(x0), mz(z1), CHUNK_SIZE * scale, CHUNK_SIZE * scale);
      }
    }

    // 4. All Interconnected Road Segments
    const g = city.graph;
    for (let i = 0; i < g.segments.length; i++) {
      const s = g.segments[i];
      if (s.points.length < 2) continue;
      ctx.strokeStyle = ROAD_COLORS[s.category];
      ctx.lineWidth = s.category === 'expressway' ? 2.4 : s.category === 'boulevard' || s.isBridge ? 1.9 : s.category === 'alley' ? 0.8 : 1.3;
      ctx.beginPath();
      ctx.moveTo(mx(s.points[0].x), mz(s.points[0].z));
      for (let k = 1; k < s.points.length; k++) ctx.lineTo(mx(s.points[k].x), mz(s.points[k].z));
      ctx.stroke();
    }

    // 4b. 4 Live Shanghai Rail / Maglev / Metro / Freight Train Routes!
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
    ctx.lineWidth = 1.6;
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(mx(-2420), mz(-540)); ctx.lineTo(mx(2420), mz(-540));   // Line 1: Pudong Maglev
    ctx.moveTo(mx(-1260), mz(-2420)); ctx.lineTo(mx(-1260), mz(2180)); // Line 2: Puxi-Waterfront Metro
    ctx.moveTo(mx(-2300), mz(1260)); ctx.lineTo(mx(2300), mz(1260));   // Line 3: Northern Sky-Rail
    ctx.moveTo(mx(2340), mz(-2380)); ctx.lineTo(mx(2340), mz(1940));   // Line 4: East Port Freight Rail
    ctx.stroke();
    ctx.setLineDash([]);
    if (city.trainNetwork) {
      ctx.fillStyle = '#ffffff';
      for (const tr of city.trainNetwork.trains) {
        ctx.fillRect(mx(tr.group.position.x) - 3, mz(tr.group.position.z) - 3, 6, 6);
      }
    }

    // 5. Four Verified Alternative Escape Routes (dashed luminous paths from Start -> Escape Gate)
    ctx.setLineDash([5, 4]);
    ctx.lineWidth = 2.1;
    for (const rt of this.routes) {
      if (rt.nodes.length < 2) continue;
      ctx.strokeStyle = rt.color;
      ctx.beginPath();
      for (let i = 0; i < rt.nodes.length; i++) {
        const nd = g.nodes[rt.nodes[i]];
        if (i === 0) ctx.moveTo(mx(nd.x), mz(nd.z)); else ctx.lineTo(mx(nd.x), mz(nd.z));
      }
      ctx.stroke();
    }
    ctx.setLineDash([]);

    // 5b. Active Live GPS Route (bright glowing line from Player -> Escape Gate!)
    if (gpsRoute && gpsRoute.length >= 2) {
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.strokeStyle = 'rgba(0, 255, 210, 0.38)';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(mx(gpsRoute[0].x), mz(gpsRoute[0].z));
      for (let i = 1; i < gpsRoute.length; i++) ctx.lineTo(mx(gpsRoute[i].x), mz(gpsRoute[i].z));
      ctx.stroke();
      ctx.strokeStyle = '#70ffe6';
      ctx.lineWidth = 2.6;
      ctx.stroke();
      ctx.restore();
    }

    // 6. Iconic Landmarks
    ctx.font = '10px Share Tech Mono, monospace';
    for (const lm of CITY_LANDMARKS) {
      const lx = mx(lm.x), lz = mz(lm.z);
      ctx.fillStyle = lm.color;
      ctx.beginPath(); ctx.arc(lx, lz, 4, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.fillText(lm.name, lx + 6, lz + 3);
    }

    // 7. Start & Escape Gate markers
    ctx.fillStyle = '#00ff9c';
    ctx.beginPath(); ctx.arc(mx(CITY_START.x), mz(CITY_START.z), 6, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#00ff9c';
    ctx.fillText('START', mx(CITY_START.x) + 8, mz(CITY_START.z) - 4);

    ctx.fillStyle = '#ff2b4a';
    const gx = mx(CITY_DESTINATION.x), gz = mz(CITY_DESTINATION.z);
    ctx.beginPath();
    ctx.moveTo(gx, gz - 8); ctx.lineTo(gx + 8, gz); ctx.lineTo(gx, gz + 8); ctx.lineTo(gx - 8, gz);
    ctx.closePath(); ctx.fill();

    // 8. Live Police, Underground Rivals & Player positions
    ctx.fillStyle = '#ff4060';
    for (const p of police) {
      if (!p.active || p.state === 'GONE') continue;
      ctx.fillRect(mx(p.x) - 1.5, mz(p.z) - 1.5, 3, 3);
    }
    if (rivals) {
      for (const rv of rivals) {
        if (!rv.active || rv.wrecked) continue;
        const rx = mx(rv.x), rz = mz(rv.z);
        ctx.fillStyle = '#' + rv.neonHex.toString(16).padStart(6, '0');
        ctx.beginPath();
        ctx.moveTo(rx, rz - 5); ctx.lineTo(rx + 5, rz); ctx.lineTo(rx, rz + 5); ctx.lineTo(rx - 5, rz);
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.2; ctx.stroke();
      }
    }
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(mx(px), mz(pz), 5, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#00f0ff'; ctx.lineWidth = 2; ctx.stroke();

    // 9. City Stats Footer Bar
    const st = city.getStats();
    ctx.fillStyle = 'rgba(4, 8, 18, 0.86)';
    ctx.fillRect(0, S - 22, S, 22);
    ctx.fillStyle = '#9be8ff';
    ctx.font = '11px Share Tech Mono, monospace';
    ctx.fillText(
      `AREA ${st.cityWidthKm}×${st.cityDepthKm}km | ROADS ${st.totalRoadKm}km (${st.segmentCount} segs) | INTERSECTIONS ${st.intersectionCount} | CHUNKS ${st.activeVisualChunks}/${st.totalChunks} | ROUTES ${this.routes.length}`,
      12, S - 7
    );
  }
}
