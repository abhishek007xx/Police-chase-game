// Civilian traffic: lane-following city drivers with panic swerving,
// intersection turns, obstacle braking, player near-miss economy and
// knock-around collisions, police plowing chaos, and unmarked police
// seeds that flip lights on when the player is already beside them.
// Fully real: every car navigates the same road grid as the player.

import { TRAFFIC, UNDERCOVER, PITCH, WALL, ROAD_HALF } from '../core/Config';
import { SpatialHash } from '../utils/SpatialHash';
import { clamp, clamp01, rand, randInt, dist } from '../utils/math';
import type { TrafficEnt, GameEvent, PoliceEnt } from '../types';
import type { PlayerCar } from '../entities/PlayerCar';
import type { City } from './City';
import type { Effects } from '../gfx/Effects';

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

  reset(player: { x: number; z: number; heading: number }): void {
    this.list.length = 0;
    this.undercoverRespawnT = 0;
    this.time = 0;
    // seed the population around the player; a few slots are unmarked units
    let uc = 0;
    for (let i = 0; i < TRAFFIC.count; i++) {
      const e = this.makeEnt(i);
      const ucSeed = uc < UNDERCOVER.count && (i === 7 || i === 19 || i === 33);
      if (ucSeed) uc++;
      e.undercover = ucSeed;
      this.placeOnRing(e, player, rand(120, 420));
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

  // spawn on a road point at a distance ring around the player
  private placeOnRing(e: TrafficEnt, player: { x: number; z: number; heading: number }, minD: number, maxD = 480): boolean {
    const behind = player.heading + Math.PI + rand(-1.15, 1.15);
    const a = Math.random() < 0.55 ? behind : player.heading + rand(-1.5, 1.5);
    const d = rand(minD, maxD);
    let x = player.x + Math.sin(a) * d;
    let z = player.z + Math.cos(a) * d;
    x = clamp(x, -WALL + 12, WALL - 12);
    z = clamp(z, -WALL + 12, WALL - 12);
    // snap to the nearest road line
    const kx = Math.round(x / PITCH), kz = Math.round(z / PITCH);
    const onX = Math.abs(z - kz * PITCH) < Math.abs(x - kx * PITCH);
    e.axis = onX ? Math.PI / 2 : 0; // on an x-line road -> travel along x
    e.dir = Math.random() < 0.5 ? 1 : -1;
    if (onX) { x = kx * PITCH; } else { z = kz * PITCH; }
    if (Math.abs(x) > WALL - 10 || Math.abs(z) > WALL - 10) return false;
    e.x = x; e.z = z;
    e.lane = this.laneFor(e.axis, e.dir);
    e.heading = this.baseHeading(e.axis, e.dir);
    e.speed = e.cruise * 0.7;
    e.wrecked = false; e.wreckT = 0;
    e.panic = 0; e.turnCd = rand(0.5, 3); e.willTurn = 0;
    e.hitCd = 0.3; e.nearMissCd = 0;
    e.brake = false;
    return true;
  }

  private laneFor(axis: number, dir: number): number {
    // consistent right-hand-ish lanes so opposing flows don't overlap
    return axis === 0 ? dir * TRAFFIC.lane : -dir * TRAFFIC.lane;
  }

  private baseHeading(axis: number, dir: number): number {
    return axis === 0 ? (dir > 0 ? 0 : Math.PI) : (dir > 0 ? Math.PI / 2 : -Math.PI / 2);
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
          if (this.placeOnRing(e, player, TRAFFIC.spawnMin, TRAFFIC.spawnMax)) {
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

      // far away: recycle silently
      const dPlayer = dist(e.x, e.z, px, pz);
      if (dPlayer > TRAFFIC.respawnDist) {
        e.active = false;
        e.respawnT = rand(0.1, 0.5);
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

      // ---- intersection turning (pre-planned on approach) ----
      const along = e.axis === 0 ? e.x : e.z;
      const nodeAhead = (e.dir > 0 ? Math.ceil(along / PITCH) : Math.floor(along / PITCH)) * PITCH;
      const dNode = (nodeAhead - along) * e.dir;
      if (e.willTurn === 0 && dNode < 24 && dNode > 2 && e.turnCd <= 0 && e.panic < 0.35) {
        if (Math.random() < TRAFFIC.turnChance) {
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
            e.x += nx * pen * 1.2;
            e.z += nz * pen * 1.2;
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

      const roadLine = e.axis === 0 ? Math.round(e.z / PITCH) * PITCH : Math.round(e.x / PITCH) * PITCH;
      const curLat = e.axis === 0 ? e.z - roadLine : e.x - roadLine;
      const panicSide = e.axis === 0 ? e.dir : -e.dir;
      const latTarget = e.lane + e.panic * panicSide * 3.1;
      const latErr = latTarget - curLat;
      const latVel = clamp(latErr * 1.6, -3.4, 3.4);

      // perpendicular axis: the SAME axis the lateral error is measured on
      // (axis 0 -> lat axis is +z; axis PI/2 -> lat axis is +x)
      const perpX = e.axis === 0 ? 0 : 1;
      const perpZ = e.axis === 0 ? 1 : 0;
      e.x += (e.axis === 0 ? e.dir * e.speed : 0) * dt + perpX * latVel * dt;
      e.z += (e.axis === Math.PI / 2 ? e.dir * e.speed : 0) * dt + perpZ * latVel * dt;

      const sway = Math.sin(this.time * 9 + e.sway) * 0.28 * e.panic;
      const latHead = clamp(latVel * 0.09, -0.4, 0.4);
      e.heading = this.baseHeading(e.axis, e.dir) + latHead + sway;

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
        if (d < 4.1 && e.hitCd <= 0 && !player.airborne) {
          const dx = e.x - px, dz = e.z - pz;
          const dd = Math.hypot(dx, dz) || 1;
          const nx = dx / dd, nz = dz / dd;
          // push the civilian out of the player's body
          e.x += nx * (4.1 - dd) * 0.9;
          e.z += nz * (4.1 - dd) * 0.9;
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
            // the player feels it: light car, light damage
            player.applyDamage((impact - 7) * TRAFFIC.hitDamage);
            player.vx -= nx * impact * 0.22;
            player.vz -= nz * impact * 0.22;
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
