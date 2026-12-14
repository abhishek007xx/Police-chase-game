// Civilian traffic: lane-following city drivers with panic swerving,
// intersection turns, obstacle braking, player near-miss economy and
// knock-around collisions, police plowing chaos, and unmarked police
// seeds that flip lights on when the player is already beside them.
// Fully real: every car navigates the same road grid as the player.

import { TRAFFIC, UNDERCOVER, WALL, ROAD_HALF } from '../core/Config';
import { SpatialHash } from '../utils/SpatialHash';
import { isWaterAt } from './Districts';
import { clamp, rand, randInt, dist } from '../utils/math';
import type { TrafficEnt, GameEvent, PoliceEnt } from '../types';
import type { PlayerCar } from '../entities/PlayerCar';
import type { City } from './City';
import type { Effects } from '../gfx/Effects';

// Actual 360m Shanghai arterial corridors (matches RoadGraph primary grid; x=-720 river channel is omitted!)
const ARTERIAL_XS = [-2520, -2160, -1800, -1440, -1080, -360, 0, 360, 720, 1080, 1440, 1800, 2160, 2520];
const ARTERIAL_ZS = [-2520, -2160, -1800, -1440, -1080, -720, -360, 0, 360, 720, 1080, 1440, 1800, 2160, 2520];
const GRID = 360;

function nearestArterial(arr: number[], v: number): number {
  let best = arr[0];
  let bestD = Math.abs(v - best);
  for (let i = 1; i < arr.length; i++) {
    const d = Math.abs(v - arr[i]);
    if (d < bestD) { bestD = d; best = arr[i]; }
  }
  return best;
}

// objects inserted into the traffic interaction hash
interface HashObj {
  x: number; z: number;
  ent?: TrafficEnt;
  pol?: PoliceEnt;
  player?: boolean;
}

const POOL = 64; // instanced mesh capacity (>= TRAFFIC.count)

export class Traffic {
  list: TrafficEnt[] = [];
  onUndercover: ((x: number, z: number, heading: number) => void) | null = null;

  private hash = new SpatialHash<HashObj>(14);
  private qout: HashObj[] = [];
  private time = 0;
  private undercoverRespawnT = 0;
  private nextRespawn = 0;

  reset(player: { x: number; z: number; heading: number }, city?: City): void {
    this.list.length = 0;
    this.undercoverRespawnT = 0;
    this.time = 0;
    // seed light population around the player along real arterial roads
    let uc = 0;
    for (let i = 0; i < TRAFFIC.count; i++) {
      const e = this.makeEnt(i);
      const ucSeed = uc < UNDERCOVER.count && (i === 5 || i === 14);
      if (ucSeed) uc++;
      e.undercover = ucSeed;
      e.active = this.placeOnRing(e, player, city, rand(95, 420));
      if (!e.active) e.respawnT = rand(0.4, 1.5);
      this.list.push(e);
    }
  }

  private makeEnt(slot: number): TrafficEnt {
    return {
      active: true, x: 0, z: 0, heading: 0, speed: 0,
      axis: 0, dir: 1, lane: TRAFFIC.lane,
      cruise: rand(TRAFFIC.cruiseMin, TRAFFIC.cruiseMax),
      panic: 0, sway: rand(0, Math.PI * 2),
      turnCd: rand(0, 3), willTurn: 0, turnDir: 0,
      wrecked: false, wreckT: 0,
      undercover: false, colorIdx: randInt(0, 5),
      slot, brake: false, hitCd: 0, nearMissCd: 0,
      respawnT: 0,
    };
  }

  // spawn on a verified 360m arterial road point around the player (never in water or buildings!)
  private placeOnRing(e: TrafficEnt, player: { x: number; z: number; heading: number }, city: City | undefined, minD: number, maxD = 480): boolean {
    for (let attempt = 0; attempt < 8; attempt++) {
      const behind = player.heading + Math.PI + rand(-1.15, 1.15);
      const a = Math.random() < 0.50 ? behind : player.heading + rand(-1.4, 1.4);
      const d = rand(minD, maxD);
      let x = clamp(player.x + Math.sin(a) * d, -WALL + 24, WALL - 24);
      let z = clamp(player.z + Math.cos(a) * d, -WALL + 24, WALL - 24);

      const ax = nearestArterial(ARTERIAL_XS, x);
      const az = nearestArterial(ARTERIAL_ZS, z);
      const onXRoad = Math.abs(z - az) < Math.abs(x - ax);
      const axis = onXRoad ? 0 : Math.PI / 2;
      const dir = Math.random() < 0.5 ? 1 : -1;
      const lane = this.laneFor(axis, dir);
      if (onXRoad) { z = az + lane; } else { x = ax + lane; }
      if (Math.abs(x) > WALL - 16 || Math.abs(z) > WALL - 16) continue;
      if (isWaterAt(x, z, 22)) continue;
      if (city && city.graph.clearanceFromRoads(x, z, 18) > 9.5) continue;
      const dToPlayer = dist(x, z, player.x, player.z);
      if (dToPlayer < 45) continue;
      // Prevent sudden civilian pop-ins right in front of the player camera!
      const pfx = Math.sin(player.heading), pfz = Math.cos(player.heading);
      const fwdDot = ((x - player.x) * pfx + (z - player.z) * pfz) / Math.max(1, dToPlayer);
      if (fwdDot > 0.20 && dToPlayer < 310) continue;
      let crowded = false;
      for (const o of this.list) {
        if (o.active && o !== e && dist(x, z, o.x, o.z) < 22) { crowded = true; break; }
      }
      if (crowded) continue;

      e.axis = axis;
      e.dir = dir;
      e.lane = lane;
      e.x = x; e.z = z;
      e.heading = this.baseHeading(axis, dir);
      e.speed = e.cruise * 0.72;
      e.wrecked = false; e.wreckT = 0;
      e.panic = 0; e.turnCd = rand(0.5, 3); e.willTurn = 0;
      e.hitCd = 0.3; e.nearMissCd = 0;
      e.brake = false;
      return true;
    }
    return false;
  }

  private laneFor(axis: number, dir: number): number {
    // consistent right-hand-ish lanes so opposing flows don't overlap
    return axis === 0 ? dir * TRAFFIC.lane : -dir * TRAFFIC.lane;
  }

  private baseHeading(axis: number, dir: number): number {
    return axis === 0 ? (dir > 0 ? Math.PI / 2 : -Math.PI / 2) : (dir > 0 ? 0 : Math.PI);
  }

  // ------------------------------------------------------------------
  update(
    dt: number,
    player: PlayerCar,
    police: PoliceEnt[],
    running: boolean,
    _city: City,
    fx: Effects,
    events: GameEvent[]
  ): void {
    this.time += dt;
    const px = player.x, pz = player.z;

    // ---- rebuild the interaction hash: traffic + player + near police ----
    this.hash.clear();
    this.hash.insert({ x: px, z: pz, player: true }, 2.6);
    for (const e of this.list) {
      if (!e.active) continue;
      this.hash.insert({ x: e.x, z: e.z, ent: e }, 2.2);
    }
    for (const p of police) {
      if (!p.active || p.state === 'GONE' || p.state === 'WRECK' || p.hidden) continue;
      if (Math.abs(p.x - px) > 150 || Math.abs(p.z - pz) > 150) continue;
      this.hash.insert({ x: p.x, z: p.z, pol: p }, p.r);
    }

    // ---- undercover reseed clock ----
    if (this.undercoverRespawnT > 0) {
      this.undercoverRespawnT -= dt;
    }

    // ---- per-car update ----
    let activeCount = 0;
    for (const e of this.list) {
      if (!e.active) {
        // respawn scheduling keeps the population topped up
        e.respawnT -= dt;
        if (e.respawnT <= 0) {
          if (this.placeOnRing(e, player, _city, TRAFFIC.spawnMin, TRAFFIC.spawnMax)) {
            e.active = true;
            if (this.undercoverRespawnT <= 0 && !this.list.some(o => o.active && o.undercover && o !== e)) {
              // quietly seed the next unmarked unit after a flip
              e.undercover = true;
            } else if (e.undercover && this.list.some(o => o.active && o.undercover && o !== e)) {
              e.undercover = false;
            }
          } else {
            e.respawnT = 0.4;
          }
        }
        continue;
      }
      activeCount++;

      // far away or entered river water: recycle silently
      const dPlayer = dist(e.x, e.z, px, pz);
      if (dPlayer > TRAFFIC.respawnDist || isWaterAt(e.x, e.z, 12)) {
        e.active = false;
        e.respawnT = rand(0.15, 0.55);
        continue;
      }

      e.hitCd = Math.max(0, e.hitCd - dt);
      e.nearMissCd = Math.max(0, e.nearMissCd - dt);
      e.turnCd = Math.max(0, e.turnCd - dt);

      // ---- wrecked: knocked out of the pattern ----
      if (e.wrecked) {
        e.wreckT -= dt;
        e.speed *= Math.exp(-3 * dt);
        e.panic = Math.min(1, e.panic + dt * 0.5);
        if (e.wreckT <= 0) {
          e.active = false;
          e.respawnT = rand(0.3, 0.8);
        }
        continue;
      }

      // ---- panic sources: the player, hard-charging police ----
      let targetSpeed = e.cruise;
      if (running) {
        if (dPlayer < TRAFFIC.panicRadius && player.speed > TRAFFIC.panicSpeed) {
          e.panic = Math.min(1, e.panic + dt * 4.5);
        }
      }

      // ---- intersection turning on 360m arterial intersections ----
      const along = e.axis === 0 ? e.x : e.z;
      const crossArr = e.axis === 0 ? ARTERIAL_XS : ARTERIAL_ZS;
      const rawNode = (e.dir > 0 ? Math.ceil(along / GRID) : Math.floor(along / GRID)) * GRID;
      const nodeAhead = nearestArterial(crossArr, rawNode);
      const validNode = Math.abs(nodeAhead - rawNode) < 2;
      const dNode = (nodeAhead - along) * e.dir;
      if (e.willTurn === 0 && validNode && dNode < 26 && dNode > 2 && e.turnCd <= 0 && e.panic < 0.35) {
        if (Math.random() < TRAFFIC.turnChance && !isWaterAt(e.axis === 0 ? nodeAhead : e.x, e.axis === 0 ? e.z : nodeAhead, 16)) {
          e.willTurn = 1;
          e.turnDir = Math.random() < 0.5 ? 1 : -1;
        } else {
          e.willTurn = -1; // decided: go straight
        }
      }
      if (e.willTurn === 1 && dNode < 14) {
        targetSpeed = Math.min(targetSpeed, 7); // brake into the turn
      }

      // ---- obstacle / threat scan (hash) ----
      const fx0 = e.axis === 0 ? e.dir : 0;
      const fz0 = e.axis === Math.PI / 2 ? e.dir : 0;
      const found = this.hash.query(e.x, e.z, 10, this.qout);
      for (const o of found) {
        if (o.ent === e) continue;
        const dx = o.x - e.x, dz = o.z - e.z;
        const d = Math.hypot(dx, dz) || 1;
        const ahead = (dx * fx0 + dz * fz0) / d;
        if (ahead < 0.55) continue;
        if (o.ent && !o.ent.wrecked && d < 9.5) {
          // car ahead: match-and-trail
          if (o.ent.speed < e.speed) targetSpeed = Math.min(targetSpeed, Math.max(0, o.ent.speed - 1.5));
        } else if (o.pol && d < 12) {
          // a pursuer: keep calm, get out of the lane
          if (o.pol.speed > 22) e.panic = Math.min(1, e.panic + dt * 3.2);
          targetSpeed = Math.min(targetSpeed, 6);
          // police contact: shoved out of the way (they plow through traffic)
          if (d < o.pol.r + 2.2) {
            const nx = dx / d, nz = dz / d;
            const pen = o.pol.r + 2.2 - d;
            e.x -= nx * pen * 1.2;
            e.z -= nz * pen * 1.2;
            e.panic = 1;
            e.speed *= 0.55;
            if (o.pol.speed > 26 && e.speed > 3) {
              e.wrecked = true;
              e.wreckT = TRAFFIC.wreckLife;
              e.heading += rand(-0.8, 0.8);
              fx.spawnSpark(e.x, 0.6, e.z, 8, 2.5, 3);
              fx.spawnDebris(e.x, 0.4, e.z, 3, 4);
              events.push({ t: 'crash', x: e.x, z: e.z, impact: 8, player: false });
            }
          }
        } else if (o.player && d < 9) {
          targetSpeed = Math.min(targetSpeed, 5);
          if (player.speed > 14) e.panic = Math.min(1, e.panic + dt * 5);
        }
      }

      // ---- panic response: brake + swerve toward the roadside ----
      if (e.panic > 0.55) {
        targetSpeed = Math.min(targetSpeed, 3.5);
        e.brake = true;
      } else {
        e.brake = targetSpeed < e.cruise - 3;
      }

      // ---- execute a planned turn at the node ----
      if (e.willTurn === 1 && dNode <= 1.4) {
        // snap onto the crossing road
        if (e.axis === 0) { e.x = nodeAhead; } else { e.z = nodeAhead; }
        e.axis = e.axis === 0 ? Math.PI / 2 : 0;
        e.dir = e.turnDir;
        e.lane = this.laneFor(e.axis, e.dir);
        e.willTurn = -1;
        e.turnCd = rand(3, 7);
        targetSpeed = 6;
      } else if (dNode < -2) {
        e.willTurn = 0; // passed the node: reset planning
      }

      // ---- speed & lane-keeping integration ----
      e.speed += clamp(targetSpeed - e.speed, -14 * dt, 8 * dt);
      e.speed = clamp(e.speed, 0, e.cruise + 3);

      const roadLine = e.axis === 0 ? nearestArterial(ARTERIAL_ZS, e.z) : nearestArterial(ARTERIAL_XS, e.x);
      const curLat = e.axis === 0 ? e.z - roadLine : e.x - roadLine;
      const panicSide = e.axis === 0 ? e.dir : -e.dir;
      const latTarget = e.lane + e.panic * panicSide * 3.1;
      const latErr = latTarget - curLat;
      const latVel = clamp(latErr * 1.6, -3.4, 3.4);

      // perpendicular axis: the SAME axis the lateral error is measured on
      // (axis 0 -> lat axis is +z; axis PI/2 -> lat axis is +x)
      const vx = e.axis === 0 ? e.dir * e.speed : latVel;
      const vz = e.axis === Math.PI / 2 ? e.dir * e.speed : latVel;
      e.x += vx * dt;
      e.z += vz * dt;

      const sway = Math.sin(this.time * 9 + e.sway) * 0.28 * e.panic;
      e.heading = (e.speed > 0.5 ? Math.atan2(vx, vz) : this.baseHeading(e.axis, e.dir)) + sway;

      // walls of the world
      e.x = clamp(e.x, -WALL + 6, WALL - 6);
      e.z = clamp(e.z, -WALL + 6, WALL - 6);
      // stuck out of road bounds (should not happen): fade out
      if (Math.abs(curLat) > ROAD_HALF + 4) {
        e.active = false;
        e.respawnT = rand(0.2, 0.6);
      }

      // ---- player interactions: contact + near miss + undercover flip ----
      if (running) {
        const d = dist(e.x, e.z, px, pz);
        // unmarked unit breaks cover when the player is already alongside
        if (e.undercover && d < UNDERCOVER.flipDist) {
          e.active = false;
          e.respawnT = rand(1, 3);
          this.undercoverRespawnT = UNDERCOVER.respawnT;
          if (this.onUndercover) this.onUndercover(e.x, e.z, e.heading);
          continue;
        }
        const civY = _city.groundHeightAt(e.x, e.z, 0);
        const clearedOverhead = player.y >= civY + 1.55;
        if (clearedOverhead) {
          if (d < 4.5 && e.nearMissCd <= 0) {
            e.nearMissCd = 2.0;
            events.push({ t: 'airleap', x: player.x, z: player.z });
          }
          continue;
        }
        if (d < 4.1 && e.hitCd <= 0 && !player.airborne) {
          const dx = e.x - px, dz = e.z - pz;
          const dd = Math.hypot(dx, dz) || 1;
          const nx = dx / dd, nz = dz / dd;
          // push the civilian out of the player's body
          e.x += nx * (4.1 - dd) * 1.18;
          e.z += nz * (4.1 - dd) * 1.18;
          const evx = Math.sin(e.heading) * e.speed;
          const evz = Math.cos(e.heading) * e.speed;
          const closing = (player.vx - evx) * nx + (player.vz - evz) * nz;
          const impact = Math.max(0, closing);
          if (impact > 7) {
            // real knock-around: the civilian spins out
            e.wrecked = true;
            e.wreckT = TRAFFIC.wreckLife;
            e.heading += rand(-1.2, 1.2);
            e.panic = 1;
            fx.spawnSpark(e.x, 0.6, e.z, Math.min(18, 5 + impact), 3, 2 + impact * 0.1);
            if (impact > 10) fx.spawnDebris(e.x, 0.4, e.z, 4, 5);
            // Very minimal player hull damage when clipping civilian traffic!
            player.applyDamage(Math.min(3.0, Math.max(0, (impact - 10) * TRAFFIC.hitDamage)));
            player.vx -= nx * impact * 0.12;
            player.vz -= nz * impact * 0.12;
            events.push({ t: 'crash', x: e.x, z: e.z, impact: Math.min(22, impact * 0.8), player: true });
          } else {
            e.panic = 1;
            e.hitCd = 0.4;
          }
        } else if (d < 7.2 && e.nearMissCd <= 0) {
          const evx = Math.sin(e.heading) * e.speed;
          const evz = Math.cos(e.heading) * e.speed;
          const rel = Math.hypot(player.vx - evx, player.vz - evz);
          if (rel > TRAFFIC.nearMissSpeed && player.speed > 14) {
            e.nearMissCd = 1.6;
            e.panic = Math.min(1, e.panic + 0.6);
            events.push({ t: 'nearmiss', impact: rel });
          }
        }
      }
    }
    void activeCount;
  }

  // smoke for wrecked civilians near the player (called by Game at low rate)
  smokeNear(px: number, pz: number, fx: Effects): void {
    for (const e of this.list) {
      if (!e.active || !e.wrecked) continue;
      if (Math.abs(e.x - px) > 90 || Math.abs(e.z - pz) > 90) continue;
      if (Math.random() < 0.3) fx.spawnSmoke(e.x, 0.8, e.z, 1, false, 0.2);
    }
  }
}
