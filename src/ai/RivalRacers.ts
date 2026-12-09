// Underground Blacklist AI Rival Street Racers (Phase 4).
// 4 named supercar rivals navigate the real 6x6 km Shanghai road graph from Puxi Start
// to Sector 09 Final Escape Gate along distinct district routes while police raid the pack!

import { RIVAL_DEFS } from '../core/Config';
import { CITY_START, CITY_DESTINATION } from '../world/Districts';
import { clamp, dist, wrapAngle } from '../utils/math';
import type { City } from '../world/City';
import type { PlayerCar } from '../entities/PlayerCar';
import type { PoliceEnt, RivalEnt } from '../types';

export interface RivalCollisionEvent {
  type: 'shunt' | 'wreck' | 'police_clash';
  x: number;
  y: number;
  z: number;
  impact: number;
  rivalName: string;
}

export class RivalRacers {
  rivals: RivalEnt[] = [];
  events: RivalCollisionEvent[] = [];
  raceMode = false;
  private cOut: { nx: number; nz: number; pen: number }[] = [];

  reset(): void {
    this.rivals.length = 0;
    this.events.length = 0;
    this.raceMode = false;
  }

  /** Spawn Blacklist Rival Supercars on the starting grid (4 in RIVALS mode, 2 roaming in ESCAPE mode). */
  spawnPack(city: City, isRivalMode: boolean): void {
    this.reset();
    this.raceMode = isRivalMode;
    const graph = city.graph;
    const count = isRivalMode ? RIVAL_DEFS.length : 2;

    // Grid launch offsets beside & just ahead of player start (-1800, -2160 heading +Z)
    const gridSlots: [number, number][] = [
      [-4.6, 14],
      [ 4.6, 20],
      [-4.6, 28],
      [ 4.6, 36],
    ];

    for (let i = 0; i < count; i++) {
      const def = RIVAL_DEFS[i];
      const routeNodes = graph.findRoute(graph.startNodeId, graph.destinationNodeId, undefined, def.routeBias);
      const pts: { x: number; z: number }[] = [];
      for (let k = 0; k < routeNodes.length - 1; k++) {
        const a = routeNodes[k], b = routeNodes[k + 1];
        const seg = graph.getSegmentBetween(a, b);
        if (seg && seg.points.length >= 2) {
          const forward = seg.startNode === a;
          const startIdx = k === 0 ? 0 : 1;
          for (let j = startIdx; j < seg.points.length; j++) {
            const p = seg.points[forward ? j : seg.points.length - 1 - j];
            pts.push({ x: p.x, z: p.z });
          }
        } else {
          const nd = graph.nodes[b];
          pts.push({ x: nd.x, z: nd.z });
        }
      }
      if (pts.length < 2) {
        pts.push({ x: CITY_START.x, z: CITY_START.z }, { x: CITY_DESTINATION.x, z: CITY_DESTINATION.z });
      }

      const [gx, gz] = gridSlots[i];
      const spawnX = isRivalMode ? CITY_START.x + gx : pts[Math.min(6 + i * 8, pts.length - 2)].x + def.laneOff;
      const spawnZ = isRivalMode ? CITY_START.z + gz : pts[Math.min(6 + i * 8, pts.length - 2)].z;
      const startWp = isRivalMode ? 1 : Math.min(7 + i * 8, pts.length - 1);

      this.rivals.push({
        id: i,
        name: def.name,
        tag: def.tag,
        colorHex: def.colorHex,
        neonHex: def.neonHex,
        active: true,
        finished: false,
        wrecked: false,
        x: spawnX,
        y: city.bridgeHeightAt(spawnX, spawnZ),
        z: spawnZ,
        vx: 0,
        vz: isRivalMode ? 6 : 42,
        heading: 0,
        speed: isRivalMode ? 6 : 42,
        topSpeed: def.topSpeed,
        accel: def.accel,
        health: 120,
        maxHealth: 120,
        r: 2.05,
        mass: 1.25,
        nitro: 80,
        nitroActive: false,
        hitCd: 0,
        spinT: 0,
        route: pts,
        wpIdx: startWp,
        remainingDist: this.computeRemaining(pts, startWp, spawnX, spawnZ),
        laneOff: def.laneOff,
        wheelSpin: 0,
        braking: false,
      });
    }
  }

  private computeRemaining(route: { x: number; z: number }[], wpIdx: number, x: number, z: number): number {
    if (wpIdx >= route.length) return 0;
    let total = Math.hypot(route[wpIdx].x - x, route[wpIdx].z - z);
    for (let i = wpIdx; i < route.length - 1; i++) {
      total += Math.hypot(route[i + 1].x - route[i].x, route[i + 1].z - route[i].z);
    }
    return total;
  }

  /** Live race standings for the player (1 = 1st place!). */
  getPlayerPosition(playerGateDist: number): { pos: number; total: number } {
    if (!this.raceMode || this.rivals.length === 0) return { pos: 1, total: 1 };
    let ahead = 0;
    for (const r of this.rivals) {
      if (!r.active || r.wrecked) continue;
      if (r.finished || r.remainingDist < playerGateDist) ahead++;
    }
    return { pos: ahead + 1, total: this.rivals.length + 1 };
  }

  update(dt: number, player: PlayerCar, police: PoliceEnt[], city: City, playerGateDist: number): void {
    this.events.length = 0;
    if (this.rivals.length === 0) return;

    for (let i = 0; i < this.rivals.length; i++) {
      const r = this.rivals[i];
      if (!r.active) continue;
      if (r.hitCd > 0) r.hitCd = Math.max(0, r.hitCd - dt);

      if (r.wrecked) {
        // Coast to a smoking stop
        r.vx *= Math.max(0, 1 - 2.2 * dt);
        r.vz *= Math.max(0, 1 - 2.2 * dt);
        r.x += r.vx * dt;
        r.z += r.vz * dt;
        r.speed = Math.hypot(r.vx, r.vz);
        r.nitroActive = false;
        r.braking = true;
        continue;
      }

      if (r.finished) {
        r.vx *= Math.max(0, 1 - 1.5 * dt);
        r.vz *= Math.max(0, 1 - 1.5 * dt);
        r.x += r.vx * dt;
        r.z += r.vz * dt;
        r.speed = Math.hypot(r.vx, r.vz);
        r.nitroActive = false;
        r.remainingDist = 0;
        continue;
      }

      // Advance waypoints cleanly along curved/straight route segments
      while (r.wpIdx < r.route.length - 1) {
        const wp = r.route[r.wpIdx];
        if (Math.hypot(wp.x - r.x, wp.z - r.z) < 28) {
          r.wpIdx++;
        } else {
          break;
        }
      }

      const tgt = r.route[Math.min(r.wpIdx, r.route.length - 1)];
      const prev = r.route[Math.max(0, r.wpIdx - 1)];
      const segDx = tgt.x - prev.x, segDz = tgt.z - prev.z;
      const segLen = Math.hypot(segDx, segDz) || 1;
      const latX = (segDz / segLen) * r.laneOff;
      const latZ = (-segDx / segLen) * r.laneOff;

      const tx = tgt.x + latX;
      const tz = tgt.z + latZ;
      const dx = tx - r.x;
      const dz = tz - r.z;
      const desiredH = Math.atan2(dx, dz);
      const errH = wrapAngle(desiredH - r.heading);

      // Steering (smooth arcade high-speed tracking; wobbles briefly if spinT > 0)
      if (r.spinT > 0) {
        r.spinT = Math.max(0, r.spinT - dt);
        r.heading = wrapAngle(r.heading + errH * 2.2 * dt);
      } else {
        const maxTurn = 3.6 * dt;
        r.heading = wrapAngle(r.heading + clamp(errH * 3.8 * dt, -maxTurn, maxTurn));
      }

      // Corner slowdown + straightaway Nitro bursts
      const cornerFactor = clamp(1 - Math.abs(errH) * 0.52, 0.48, 1.0);
      // Fair competitive rubber-band in RIVALS mode so the street pack stays intense!
      let paceMul = 1.0;
      if (this.raceMode) {
        const gap = r.remainingDist - playerGateDist; // >0 means rival is behind player
        if (gap > 220) paceMul = 1.15;
        else if (gap < -280) paceMul = 0.87;
      }

      const straight = Math.abs(errH) < 0.14 && r.spinT <= 0;
      if (straight && r.nitro > 25 && (paceMul > 1.02 || Math.sin(r.id * 2.1 + r.wpIdx) > 0.35)) {
        r.nitroActive = true;
        r.nitro = Math.max(0, r.nitro - 20 * dt);
      } else {
        r.nitroActive = false;
        r.nitro = Math.min(100, r.nitro + 9 * dt);
      }

      const targetSpd = r.topSpeed * cornerFactor * paceMul * (r.nitroActive ? 1.18 : 1.0);
      r.braking = r.speed > targetSpd + 6;
      if (r.speed < targetSpd) {
        r.speed = Math.min(targetSpd, r.speed + r.accel * (r.nitroActive ? 1.35 : 1.0) * dt);
      } else {
        r.speed = Math.max(targetSpd, r.speed - 28 * dt);
      }

      const fx = Math.sin(r.heading), fz = Math.cos(r.heading);
      // Blend velocity toward heading for smooth drift-like high-speed arcs
      const grip = r.spinT > 0 ? 2.5 : 7.5;
      const blend = Math.min(1, grip * dt);
      r.vx += (fx * r.speed - r.vx) * blend;
      r.vz += (fz * r.speed - r.vz) * blend;

      r.x += r.vx * dt;
      r.z += r.vz * dt;
      r.y = city.bridgeHeightAt(r.x, r.z, r.y);
      r.wheelSpin += r.speed * dt * 2.2;
      r.remainingDist = this.computeRemaining(r.route, r.wpIdx, r.x, r.z);

      // Keep rivals off buildings smoothly (zero-GC reused scratch array!)
      this.cOut.length = 0;
      city.resolveCircle(r.x, r.z, r.r, this.cOut);
      for (let ci = 0; ci < this.cOut.length; ci++) {
        const c = this.cOut[ci];
        r.x += c.nx * c.pen;
        r.z += c.nz * c.pen;
      }

      // Check Sector 09 Escape Gate arrival
      if (dist(r.x, r.z, CITY_DESTINATION.x, CITY_DESTINATION.z) < 26) {
        if (this.raceMode) {
          r.finished = true;
          r.remainingDist = 0;
        } else {
          // Roaming street rival loops back to start for endless Shanghai traffic life!
          r.wpIdx = 1;
          r.x = CITY_START.x + r.laneOff;
          r.z = CITY_START.z + 20;
        }
      }

      // ---- Player vs Rival High-Speed Collision / Shunt ----
      const pd = dist(player.x, player.z, r.x, r.z);
      const minD = player.r + r.r;
      if (pd < minD && pd > 0.01 && Math.abs(player.y - r.y) < 3.0) {
        const nx = (r.x - player.x) / pd;
        const nz = (r.z - player.z) / pd;
        const pen = minD - pd;
        r.x += nx * pen * 0.65;
        r.z += nz * pen * 0.65;
        player.x -= nx * pen * 0.35;
        player.z -= nz * pen * 0.35;

        const rvx = player.vx - r.vx;
        const rvz = player.vz - r.vz;
        const rel = rvx * nx + rvz * nz;
        if (rel > 0) {
          const imp = rel * 1.15;
          r.vx += nx * imp * 0.85;
          r.vz += nz * imp * 0.85;
          player.vx -= nx * imp * 0.32;
          player.vz -= nz * imp * 0.32;
          if (r.hitCd <= 0 && rel > 6) {
            r.hitCd = 0.55;
            r.spinT = 0.7;
            const dmg = rel * 1.45 * player.ramPowerMul * (player.overdriveActive ? 2.4 : 1.0);
            r.health = Math.max(0, r.health - dmg);
            // Light glancing damage to player if slamming head-on
            if (!player.overdriveActive && rel > 14) {
              player.applyDamage(Math.min(10, (rel - 14) * 0.35));
            }
            if (r.health <= 0) {
              r.wrecked = true;
              this.events.push({ type: 'wreck', x: r.x, y: r.y + 1, z: r.z, impact: rel, rivalName: r.name });
            } else {
              this.events.push({ type: 'shunt', x: (r.x + player.x) * 0.5, y: r.y + 0.9, z: (r.z + player.z) * 0.5, impact: rel, rivalName: r.name });
            }
          }
        }
      }

      // ---- Police Raid vs Rival Pack Collisions (cops jostle & raid the street racers too!) ----
      for (let pi = 0; pi < police.length; pi++) {
        const pol = police[pi];
        if (!pol.active || pol.hidden || pol.state === 'GONE' || pol.state === 'WRECK') continue;
        if (Math.abs(pol.x - r.x) > 8 || Math.abs(pol.z - r.z) > 8) continue;
        const cd = dist(pol.x, pol.z, r.x, r.z);
        const cMin = pol.r + r.r;
        if (cd < cMin && cd > 0.01) {
          const nx = (r.x - pol.x) / cd;
          const nz = (r.z - pol.z) / cd;
          const pen = cMin - cd;
          r.x += nx * pen * 0.5;
          r.z += nz * pen * 0.5;
          pol.x -= nx * pen * 0.5;
          pol.z -= nz * pen * 0.5;
          r.vx += nx * 8;
          r.vz += nz * 8;
          pol.vx -= nx * 10;
          pol.vz -= nz * 10;
          if (r.hitCd <= 0) {
            r.hitCd = 0.8;
            r.health = Math.max(12, r.health - 10);
            this.events.push({ type: 'police_clash', x: r.x, y: r.y + 0.8, z: r.z, impact: 12, rivalName: r.name });
          }
        }
      }
    }
  }
}
