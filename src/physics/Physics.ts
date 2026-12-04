// Shared physics: broad-phase via spatial hash, vehicle-vehicle impulses,
// static collisions (buildings/walls/tunnels), destructible barriers,
// near-miss detection. Police + player are "vehicles" with x,z,vx,vz,r,mass.

import { SpatialHash } from '../utils/SpatialHash';
import { wrapAngle } from '../utils/math';
import { PIT, RAM, BREAKER } from '../core/Config';
import type { City } from '../world/City';
import type { GameEvent } from '../types';
import type { PlayerCar } from '../entities/PlayerCar';
import type { PoliceEnt } from '../types';
import { Effects } from '../gfx/Effects';

interface DynBody { x: number; z: number; vx: number; vz: number; r: number; mass: number; }

export class Physics {
  private hash: SpatialHash<DynBody & { id: number; ent?: PoliceEnt; isPlayer?: boolean }> = new SpatialHash(26);
  private qout: (DynBody & { id: number; ent?: PoliceEnt; isPlayer?: boolean })[] = [];
  private contacts: { nx: number; nz: number; pen: number }[] = [];
  events: GameEvent[] = [];

  // counts
  playerWallHits = 0;

  step(dt: number, player: PlayerCar, police: PoliceEnt[], city: City, fx: Effects, reducedSlowmo: boolean): void {
    const ev = this.events;

    // ---- rebuild broad phase ----
    this.hash.clear();
    this.hash.insert({ x: player.x, z: player.z, vx: player.vx, vz: player.vz, r: player.r, mass: 1, id: 0, isPlayer: true }, player.r);
    for (const p of police) {
      if (!p.active || p.state === 'GONE' || p.hidden) continue;
      this.hash.insert({ x: p.x, z: p.z, vx: p.vx, vz: p.vz, r: p.r, mass: p.mass, id: p.id, ent: p }, p.r);
    }

    // ---- player vs police (full impulse + damage + PIT detection) ----
    this.hash.query(player.x, player.z, player.r + 4, this.qout);
    for (const b of this.qout) {
      if (!b.ent) continue;
      const p = b.ent;
      const res = this.collide(player, p.r, 1, p, dt);
      if (res > 0) {
        const impact = res;
        const rammer = p.role === 'RAM' && p.ramT > 0;
        const massFac = 0.38 + p.mass * 0.38 * (rammer ? 1.6 : 1);

        // ---- PIT maneuver detection: contact inside the rear-quarter zone ----
        const pf = Math.sin(player.heading), pzc = Math.cos(player.heading);
        const prx = pzc, prz = -pf;
        const relX = p.x - player.x, relZ = p.z - player.z;
        const longitud = relX * pf + relZ * pzc;  // + = cop ahead of player center
        const lat = relX * prx + relZ * prz;      // + = cop to player's right
        const aligned = Math.abs(wrapAngle(p.heading - player.heading)) < 0.85;
        const inPitZone = longitud < -0.8 && longitud > -4.4 && Math.abs(lat) > 1.1 && Math.abs(lat) < 4.6;
        const deliberate = p.role === 'PIT' && p.pitPhase === 'EXECUTE';
        // NFS authenticity: a roadblock car's nose is the heavy end. Hit a
        // blocker/roller unit from behind (same heading) and you punch
        // through the weak rear — you take less, they take more.
        const wallUnit = p.role === 'BLOCK' || p.role === 'ROLLBLOCK';
        const rearHit = wallUnit && aligned && longitud > 0;
        const tough = wallUnit && !rearHit; // nose/head-on into the mass
        if ((deliberate || (inPitZone && aligned)) && impact > 2.2 && lat !== 0) {
          // THE move: nudge the rear quarter, nose snaps toward contact, rear steps out
          const side = Math.sign(lat);
          player.applyPitSpin(side, impact);
          player.applyDamage(2.5);
          // executing unit takes the recoil and staggers through
          p.state = 'STAGGER'; p.stateT = 0.45 + p.skill * 0.3;
          p.role = 'CHASE'; p.pitPhase = 'DONE'; p.pitT = -PIT.cooldown;
          p.laneOffset = 0;
          ev.push({ t: 'pit', x: (player.x + p.x) / 2, z: (player.z + p.z) / 2, side, impact });
          fx.spawnFlash((player.x + p.x) / 2, 0.9, (player.z + p.z) / 2, 4 + impact * 0.15);
        } else {
          // damage player (scaled by the police vehicle mass; ramming units hit harder)
          if (impact > 6 && p.hitCd <= 0) {
            player.applyDamage((impact - 6) * 0.85 * massFac * (rearHit ? 0.62 : tough ? 1.25 : 1));
            p.hitCd = rammer ? 0.9 : 0.6;
            if (rammer) {
              // the charge carries extra shove along the contact normal
              const ddx = p.x - player.x, ddz = p.z - player.z;
              const dd = Math.hypot(ddx, ddz) || 1;
              player.vx -= (ddx / dd) * impact * 0.22 * RAM.knockMul;
              player.vz -= (ddz / dd) * impact * 0.22 * RAM.knockMul;
            }
          }
        }
        // damage police (player ramming is rewarded; rear-hits break walls)
        const pDmg = (impact - 8) * 2.1 * (1 + Math.min(player.speed, 40) / 45)
          * (rearHit ? 1.5 : 1);
        if (impact > 8) {
          p.health -= pDmg;
        }
        // a landed charge resets the ram cycle
        if (p.role === 'RAM' && impact > 6) p.ramT = -RAM.restTime;
        ev.push({ t: 'crash', x: (player.x + p.x) / 2, z: (player.z + p.z) / 2, impact, player: true });
        // heading disturbance (spin-out feel on big hits)
        if (impact > 10) {
          const cross = (p.x - player.x) * player.vz - (p.z - player.z) * player.vx;
          player.heading += Math.max(-0.3, Math.min(0.3, cross * impact * 0.004));
        }
        // sparks
        fx.spawnSpark((player.x + p.x) / 2, 0.7, (player.z + p.z) / 2, Math.min(26, 4 + impact), 3, 2 + impact * 0.2);
        if (impact > 14) fx.spawnFlash((player.x + p.x) / 2, 0.9, (player.z + p.z) / 2, 3 + impact * 0.1);
      }
    }

    // ---- police vs police (soft separation, light damage on hard hits) ----
    for (const p of police) {
      if (!p.active || p.state === 'GONE' || p.hidden) continue;
      this.hash.query(p.x, p.z, p.r + 3.4, this.qout);
      for (const b of this.qout) {
        const o = b.ent;
        if (!o || o.id <= p.id) continue; // each pair once
        this.collideSoft(p, o);
      }
    }

    // ---- vehicles vs static world ----
    // player
    this.collideStatic(player as unknown as DynBody & { isPlayer: boolean }, city, fx, ev, true, dt);
    // police
    for (const p of police) {
      if (!p.active || p.state === 'GONE' || p.hidden) continue;
      this.collideStatic(p as unknown as DynBody & { isPlayer: boolean }, city, fx, ev, false, dt);
    }

    // ---- barriers ----
    this.hitBarriers(player, police, city, fx, ev);

    // ---- near-miss detection ----
    for (const p of police) {
      if (!p.active || p.state === 'GONE') continue;
      p.nearMissCd -= dt;
      if (p.nearMissCd > 0) continue;
      const d = Math.hypot(p.x - player.x, p.z - player.z);
      if (d < player.r + p.r + 2.2 && d > player.r + p.r + 0.2) {
        const rel = Math.hypot(p.vx - player.vx, p.vz - player.vz);
        if (rel > 20 && player.speed > 14) {
          p.nearMissCd = 1.6;
          ev.push({ t: 'nearmiss', impact: rel });
        }
      }
    }
  }

  // full impulse collision between player (as body) and a circle
  private collide(
    player: PlayerCar, r2: number, m2: number,
    p: PoliceEnt, dt: number
  ): number {
    const m1 = 1;
    const dx = p.x - player.x, dz = p.z - player.z;
    const rr = player.r + r2;
    const d2 = dx * dx + dz * dz;
    if (d2 > rr * rr) return 0;
    let d = Math.sqrt(d2);
    let nx: number, nz: number;
    if (d < 1e-4) { nx = 1; nz = 0; d = 0.001; } else { nx = dx / d; nz = dz / d; }
    const pen = rr - d;

    // positional correction
    const totalM = m1 + m2;
    player.x -= nx * pen * (m2 / totalM) * 0.8;
    player.z -= nz * pen * (m2 / totalM) * 0.8;
    p.x += nx * pen * (m1 / totalM) * 0.8;
    p.z += nz * pen * (m1 / totalM) * 0.8;

    // impulse
    const rvx = p.vx - player.vx, rvz = p.vz - player.vz;
    const rn = rvx * nx + rvz * nz; // <0 => approaching
    if (rn < 0) {
      const e = 0.25;
      const j = -(1 + e) * rn / totalM;
      const i1x = nx * j * m2, i1z = nz * j * m2;
      const i2x = nx * j * m1, i2z = nz * j * m1;
      player.vx -= i1x; player.vz -= i1z;
      p.vx += i2x; p.vz += i2z;
      const impact = -rn;
      // stagger police
      if (impact > 6) {
        p.stateT = Math.max(p.stateT, 0);
        p.stuckT = 0;
        // push police into STAGGER briefly for big impacts
        if (impact > 12 && p.state === 'DRIVE') {
          p.state = 'STAGGER';
          p.stateT = 0.35 + impact * 0.012;
        }
      }
      return impact;
    }
    return 0.001; // touching but separating
  }

  // police vs police: positional separation + shared impulse, no damage
  private collideSoft(a: PoliceEnt, b: PoliceEnt): void {
    const dx = b.x - a.x, dz = b.z - a.z;
    const rr = a.r + b.r;
    const d2 = dx * dx + dz * dz;
    if (d2 > rr * rr || d2 < 1e-6) return;
    const d = Math.sqrt(d2);
    const nx = dx / d, nz = dz / d;
    const pen = (rr - d) * 0.5;
    a.x -= nx * pen; a.z -= nz * pen;
    b.x += nx * pen; b.z += nz * pen;
    const rvx = b.vx - a.vx, rvz = b.vz - a.vz;
    const rn = rvx * nx + rvz * nz;
    if (rn < 0) {
      const j = -rn * 0.5;
      a.vx -= nx * j; a.vz -= nz * j;
      b.vx += nx * j; b.vz += nz * j;
    }
  }

  // static world collision for any dynamic body (player or police)
  private collideStatic(
    body: DynBody & { isPlayer: boolean; heading?: number; health?: number; state?: string },
    city: City, fx: Effects, ev: GameEvent[], isPlayer: boolean, dt: number
  ): void {
    city.resolveCircle(body.x, body.z, body.r + 0.6, this.contacts);
    for (const c of this.contacts) {
      body.x += c.nx * c.pen;
      body.z += c.nz * c.pen;
      const vn = body.vx * c.nx + body.vz * c.nz;
      if (vn < 0) {
        const impact = -vn;
        body.vx -= c.nx * vn * 1.4; // restitution ~0.4
        body.vz -= c.nz * vn * 1.4;
        // tangential friction
        const tx = -c.nz, tz = c.nx;
        const vt = body.vx * tx + body.vz * tz;
        body.vx -= tx * vt * 0.18;
        body.vz -= tz * vt * 0.18;
        if (impact > 7) {
          fx.spawnSpark(body.x + c.nx * body.r, 0.6, body.z + c.nz * body.r, Math.min(20, 3 + impact), 2.4, 1.5 + impact * 0.15);
          if (impact > 12) fx.spawnFlash(body.x, 0.8, body.z, 2.5);
          if (isPlayer) {
            playerDamageFromWall(body as unknown as PlayerCar, impact);
          } else if (impact > 14 && body.health !== undefined && body.state === 'DRIVE') {
            body.health -= (impact - 12) * 2.0;
          }
          ev.push({ t: 'crash', x: body.x, z: body.z, impact, player: isPlayer });
        }
      }
    }
  }

  private hitBarriers(
    player: PlayerCar, police: PoliceEnt[], city: City, fx: Effects, ev: GameEvent[]
  ): void {
    // player
    {
      const b = city.sampleBarrier(player.x, player.z, player.r);
      if (b) {
        const sp = Math.hypot(player.vx, player.vz);
        const breaker = !!b.breaker;
        const breakSpeed = breaker ? BREAKER.minSpeed : 9;
        if (sp > breakSpeed) {
          city.breakBarrier(b);
          fx.spawnSpark(b.x, 0.8, b.z, 26, 4, 9);
          fx.spawnDebris(b.x, 0.5, b.z, 5, 6);
          if (breaker) {
            // pursuit breaker: the structure comes down on the swarm behind it
            ev.push({ t: 'breaker', x: b.x, z: b.z });
            fx.spawnFlash(b.x, 3.5, b.z, 12);
            fx.spawnDebris(b.x, 3, b.z, 14, 9);
          } else {
            ev.push({ t: 'barrier', x: b.x, z: b.z });
          }
          player.vx *= 0.92; player.vz *= 0.92;
          player.applyDamage(breaker ? 2.5 : 1.5);
        } else {
          // push out
          const dx = player.x - b.x, dz = player.z - b.z;
          const d = Math.hypot(dx, dz) || 1;
          const nx = dx / d, nz = dz / d;
          player.x += nx * 0.3; player.z += nz * 0.3;
          const vn = player.vx * nx + player.vz * nz;
          if (vn < 0) { player.vx -= nx * vn * 1.3; player.vz -= nz * vn * 1.3; }
        }
      }
    }
    // police (they plow through barriers too)
    for (const p of police) {
      if (!p.active || p.state === 'GONE' || p.hidden || p.state === 'WRECK') continue;
      const b = city.sampleBarrier(p.x, p.z, p.r);
      if (b) {
        const sp = Math.hypot(p.vx, p.vz);
        if (sp > 8) {
          city.breakBarrier(b);
          fx.spawnSpark(b.x, 0.8, b.z, 14, 3, 6);
          ev.push({ t: 'barrier', x: b.x, z: b.z });
        } else {
          const dx = p.x - b.x, dz = p.z - b.z;
          const d = Math.hypot(dx, dz) || 1;
          p.x += (dx / d) * 0.3; p.z += (dz / d) * 0.3;
        }
      }
    }
  }
}

function playerDamageFromWall(p: PlayerCar, impact: number): void {
  p.applyDamage(Math.max(0, (impact - 11) * 0.8));
}
