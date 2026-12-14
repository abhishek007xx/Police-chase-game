// Shared physics: broad-phase via spatial hash, vehicle-vehicle impulses,
// static collisions (buildings/walls/tunnels), destructible barriers,
// near-miss detection. Police + player are "vehicles" with x,z,vx,vz,r,mass.

import { SpatialHash } from '../utils/SpatialHash';
import { wrapAngle } from '../utils/math';
import { PIT, RAM, BREAKER, OVERDRIVE } from '../core/Config';
import type { City } from '../world/City';
import type { GameEvent, PoliceType } from '../types';
import type { PlayerCar } from '../entities/PlayerCar';
import type { PoliceEnt } from '../types';
import { Effects } from '../gfx/Effects';

function policeVehicleHeight(type: PoliceType): number {
  switch (type) {
    case 'TRUCK': return 2.95;
    case 'SUV': return 2.15;
    case 'SUPER': return 1.35;
    case 'BIKE': return 1.55;
    default: return 1.62;
  }
}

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
    this.hash.insert({ x: player.x, z: player.z, vx: player.vx, vz: player.vz, r: player.r, mass: player.mass, id: 0, isPlayer: true }, player.r);
    for (const p of police) {
      if (!p.active || p.state === 'GONE' || p.hidden) continue;
      this.hash.insert({ x: p.x, z: p.z, vx: p.vx, vz: p.vz, r: p.r, mass: p.mass, id: p.id, ent: p }, p.r);
    }

    // ---- player vs police (full impulse + damage + PIT + Counter-PIT + Side-Shove + 3D Air Clearance) ----
    let pincerLeft = false;
    let pincerRight = false;
    this.hash.query(player.x, player.z, player.r + 4.5, this.qout);
    for (const b of this.qout) {
      if (!b.ent) continue;
      const p = b.ent;
      const copTopY = p.y + policeVehicleHeight(p.type);
      // 3D Vertical Air Clearance: soaring off a ramp directly over a police car passes cleanly overhead!
      if (player.y >= copTopY - 0.12 || p.y >= player.y + 1.65) {
        const horizD = Math.hypot(p.x - player.x, p.z - player.z);
        if (player.y >= copTopY - 0.12 && horizD < player.r + p.r + 1.6 && p.nearMissCd <= 0) {
          p.nearMissCd = 2.0;
          ev.push({ t: 'airleap', x: player.x, z: player.z });
        }
        continue;
      }
      const preVx = player.vx, preVz = player.vz;
      const res = this.collide(player, p.r, p.mass, p, dt);
      if (res > 0) {
        const impact = res;
        if (impact > 3) p.lastPlayerHitT = 2.8;
        const rammer = p.role === 'RAM' && p.ramT > 0;
        const massFac = 0.38 + p.mass * 0.38 * (rammer ? 1.6 : 1);

        // ---- PIT & Side-Pin / Counter-Shove geometry in player's local frame ----
        const pf = Math.sin(player.heading), pzc = Math.cos(player.heading);
        const prx = pzc, prz = -pf; // + = player's LEFT side (+X when heading=0)
        const relX = p.x - player.x, relZ = p.z - player.z;
        const longitud = relX * pf + relZ * pzc;  // + = cop ahead of player center
        const lat = relX * prx + relZ * prz;      // + = cop on player's LEFT, - = RIGHT
        const aligned = Math.abs(wrapAngle(p.heading - player.heading)) < 0.85;
        const inPitZone = longitud < -0.8 && longitud > -4.4 && Math.abs(lat) > 1.1 && Math.abs(lat) < 4.6;
        const deliberate = p.role === 'PIT' && p.pitPhase === 'EXECUTE';
        const sidePinning = p.role === 'PINCER' && Math.abs(longitud) < 3.6 && Math.abs(lat) > 0.9;
        if (sidePinning) {
          if (lat > 0) pincerLeft = true; else pincerRight = true;
        }
        // NFS authenticity: a roadblock car's nose is the heavy end. Hit a
        // blocker/roller unit from behind (same heading) and you punch
        // through the weak rear — you take less, they take more.
        const wallUnit = p.role === 'BLOCK' || p.role === 'ROLLBLOCK';
        const rearHit = wallUnit && aligned && longitud > 0;
        const tough = wallUnit && !rearHit; // nose/head-on into the mass

        // Player actively shoves sideways INTO a flanking/pinning cop (A/Left steers into +lat, D/Right into -lat) or Nitro bursts!
        const steeringIntoCop = Math.abs(player.inSteer) > 0.35 && (lat * player.inSteer < 0);
        const sideShoveSuccess = sidePinning && (steeringIntoCop || player.nitroActive) && player.speed > 14;

        if (player.overdriveActive || player.revivalArmorT > 0) {
          // OVERDRIVE / REVIVAL battering ram: keep momentum and launch the unit aside
          player.vx = preVx * 0.88 + player.vx * 0.12;
          player.vz = preVz * 0.88 + player.vz * 0.12;
          const ddx = p.x - player.x, ddz = p.z - player.z;
          const dd = Math.hypot(ddx, ddz) || 1;
          p.vx += (ddx / dd) * 26;
          p.vz += (ddz / dd) * 26;
          p.state = 'STAGGER';
          p.stateT = 1.6;
          const pDmg = Math.max(55, (impact - 4) * 2.4 * OVERDRIVE.ramDmgMul);
          p.health -= pDmg;
          p.lastHitKind = 'OVERDRIVE';
          p.lastPlayerHitT = 3.0;
        } else if (sideShoveSuccess) {
          // PLAYER COUNTER-SHOVE: slam the flanking cruiser violently sideways to break the pin!
          const sideSign = Math.sign(lat) || 1;
          player.vx = preVx * 0.94 + player.vx * 0.06;
          player.vz = preVz * 0.94 + player.vz * 0.06;
          p.vx += prx * sideSign * 22;
          p.vz += prz * sideSign * 22;
          p.heading = wrapAngle(p.heading - sideSign * 0.52);
          p.state = 'STAGGER';
          p.stateT = 1.45;
          p.role = 'CHASE';
          p.recoilT = 1.8;
          p.health -= 30 + player.speed * 0.55;
          p.lastHitKind = 'SLAM';
          p.lastPlayerHitT = 3.2;
          ev.push({ t: 'sideshove', x: (player.x + p.x) / 2, z: (player.z + p.z) / 2 });
          fx.spawnSpark((player.x + p.x) / 2, 0.75, (player.z + p.z) / 2, 30, 5, 11);
        } else if (sidePinning && p.hitCd <= 0) {
          // Active door-to-door police side shove: leans & pushes player laterally with grinding sparks
          const sideSign = Math.sign(lat) || 1;
          player.vx -= prx * sideSign * 5.8;
          player.vz -= prz * sideSign * 5.8;
          player.applyDamage(1.8);
          p.hitCd = 0.65;
          fx.spawnSpark((player.x + p.x) / 2, 0.68, (player.z + p.z) / 2, 18, 3, 7);
        } else if ((deliberate || (inPitZone && aligned)) && impact > 2.2 && lat !== 0) {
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
          // player Counter-PIT: clip the cop's rear quarter at speed to spin them out
          const cf = Math.sin(p.heading), cz = Math.cos(p.heading);
          const clx = cz, clz = -cf;
          const crx = player.x - p.x, crz = player.z - p.z;
          const copLong = crx * cf + crz * cz;
          const copLat = crx * clx + crz * clz;
          const alignedHeading = Math.abs(wrapAngle(player.heading - p.heading)) < 1.05;
          if (impact > 4 && player.speed > 18 && alignedHeading && copLong < -0.5 && copLong > -4.6 && Math.abs(copLat) > 0.85) {
            const cSide = Math.sign(copLat) || 1;
            p.state = 'STAGGER';
            p.stateT = 1.65;
            p.heading = wrapAngle(p.heading + cSide * 1.15);
            p.vx -= cSide * clx * 11;
            p.vz -= cSide * clz * 11;
            p.health -= 28 + impact * 1.4;
            p.lastHitKind = 'COUNTER_PIT';
            p.lastPlayerHitT = 3.2;
            ev.push({ t: 'counterpit', x: (player.x + p.x) / 2, z: (player.z + p.z) / 2 });
            fx.spawnSpark((player.x + p.x) / 2, 0.7, (player.z + p.z) / 2, 28, 4, 9);
          }

          // damage player from police collisions (heavy rams & repeated police slams can wreck the car!)
          if (impact > 3.5 && p.hitCd <= 0) {
            const rawDmg = (impact - 3.5) * 1.38 * massFac * (rearHit ? 0.65 : tough ? 1.35 : 1);
            player.applyDamage(Math.min(28, rawDmg));
            p.hitCd = rammer ? 0.55 : 0.45;
            if (rammer) {
              // the charge carries extra shove along the contact normal
              const ddx = p.x - player.x, ddz = p.z - player.z;
              const dd = Math.hypot(ddx, ddz) || 1;
              player.vx -= (ddx / dd) * impact * 0.22 * RAM.knockMul;
              player.vz -= (ddz / dd) * impact * 0.22 * RAM.knockMul;
            }
          }
          // damage police (player ramming is rewarded; rear-hits break walls)
          const pDmg = (impact - 8) * 2.1 * (1 + Math.min(player.speed, 40) / 45)
            * (rearHit ? 1.5 : 1);
          if (impact > 8) {
            p.health -= pDmg;
            if (p.lastHitKind !== 'COUNTER_PIT') {
              p.lastHitKind = (rearHit || wallUnit) ? 'ROADBLOCK' : 'SLAM';
            }
          }
        }
        // a landed charge resets the ram cycle
        if (p.role === 'RAM' && impact > 6) p.ramT = -RAM.restTime;
        ev.push({ t: 'crash', x: (player.x + p.x) / 2, z: (player.z + p.z) / 2, impact, player: true });
        // heading disturbance (spin-out feel on big hits)
        if (impact > 10 && !player.overdriveActive && player.revivalArmorT <= 0) {
          const cross = (p.x - player.x) * player.vz - (p.z - player.z) * player.vx;
          player.heading += Math.max(-0.3, Math.min(0.3, cross * impact * 0.004));
        }
        // sparks
        fx.spawnSpark((player.x + p.x) / 2, 0.7, (player.z + p.z) / 2, Math.min(26, 4 + impact), 3, 2 + impact * 0.2);
        if (impact > 14) fx.spawnFlash((player.x + p.x) / 2, 0.9, (player.z + p.z) / 2, 3 + impact * 0.1);
      }
    }
    if (pincerLeft && pincerRight) {
      ev.push({ t: 'sandwiched' });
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
      if (Math.abs(player.y - p.y) > 2.2) continue;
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
    const m1 = player.mass;
    const dx = p.x - player.x, dz = p.z - player.z;
    const rr = player.r + r2;
    const d2 = dx * dx + dz * dz;
    if (d2 > rr * rr) return 0;
    let d = Math.sqrt(d2);
    let nx: number, nz: number;
    if (d < 1e-4) { nx = 1; nz = 0; d = 0.001; } else { nx = dx / d; nz = dz / d; }
    const pen = rr - d;

    // full positional separation with clearance pad so cars never stay wedged
    const push = pen + 0.10;
    const totalM = m1 + m2;
    const pShare = Math.min(0.42, (m2 / totalM) * 0.65);
    const cShare = 1 - pShare;
    player.x -= nx * push * pShare;
    player.z -= nz * push * pShare;
    p.x += nx * push * cShare;
    p.z += nz * push * cShare;

    // crisp arcade bounce + guaranteed separation impulse (prevents fender gluing)
    const rvx = p.vx - player.vx, rvz = p.vz - player.vz;
    const rn = rvx * nx + rvz * nz; // <0 => approaching
    let impact = 0.5;
    if (rn < 0) {
      const e = 0.50;
      const j = -(1 + e) * rn / totalM;
      const i1x = nx * j * m2, i1z = nz * j * m2;
      const i2x = nx * j * m1, i2z = nz * j * m1;
      const pKnockScale = m2 >= 1.8 ? 1.0 : 0.65;
      player.vx -= i1x * pKnockScale; player.vz -= i1z * pKnockScale;
      p.vx += i2x * 1.15; p.vz += i2z * 1.15;
      impact = -rn;
    }

    // guarantee post-contact separation velocity even during side-by-side rub
    const postRn = (p.vx - player.vx) * nx + (p.vz - player.vz) * nz;
    const minSep = 7.0;
    if (postRn < minSep) {
      const extra = minSep - postRn;
      p.vx += nx * extra * 0.85;
      p.vz += nz * extra * 0.85;
      if (!player.overdriveActive && player.revivalArmorT <= 0) {
        player.vx -= nx * extra * 0.15;
        player.vz -= nz * extra * 0.15;
      }
    }

    p.recoilT = Math.max(p.recoilT, impact > 7 ? 1.15 : 0.65);
    if (impact > 6) {
      p.stateT = Math.max(p.stateT, 0);
      p.stuckT = 0;
      if (impact > 7.5 && p.state === 'DRIVE') {
        p.state = 'STAGGER';
        p.stateT = 0.38 + impact * 0.015;
      }
    }
    return impact;
  }

  // police vs police: positional separation + shared impulse + domino takedowns
  private collideSoft(a: PoliceEnt, b: PoliceEnt): void {
    const dx = b.x - a.x, dz = b.z - a.z;
    const rr = a.r + b.r;
    const d2 = dx * dx + dz * dz;
    if (d2 > rr * rr || d2 < 1e-6) return;
    const d = Math.sqrt(d2);
    const nx = dx / d, nz = dz / d;
    const pen = (rr - d) * 0.55;
    a.x -= nx * pen; a.z -= nz * pen;
    b.x += nx * pen; b.z += nz * pen;
    const rvx = b.vx - a.vx, rvz = b.vz - a.vz;
    const rn = rvx * nx + rvz * nz;
    if (rn < 0) {
      const j = -rn * 0.5;
      a.vx -= nx * j; a.vz -= nz * j;
      b.vx += nx * j; b.vz += nz * j;
      if (rn < -9 && (a.lastPlayerHitT > 0 || b.lastPlayerHitT > 0)) {
        const dDmg = (-rn - 8) * 2.6;
        a.health -= dDmg;
        b.health -= dDmg;
        if (a.lastPlayerHitT > 0 && b.lastPlayerHitT <= 0) {
          b.lastHitKind = 'DOMINO';
        } else if (b.lastPlayerHitT > 0 && a.lastPlayerHitT <= 0) {
          a.lastHitKind = 'DOMINO';
        }
        const sharedT = Math.max(a.lastPlayerHitT, b.lastPlayerHitT, 2.2);
        a.lastPlayerHitT = sharedT;
        b.lastPlayerHitT = sharedT;
      }
    }
  }

  // static world collision for any dynamic body (player or police)
  private collideStatic(
    body: DynBody & { isPlayer: boolean; heading?: number; health?: number; state?: string; lastPlayerHitT?: number; lastHitKind?: PoliceEnt['lastHitKind'] },
    city: City, fx: Effects, ev: GameEvent[], isPlayer: boolean, dt: number
  ): void {
    city.resolveCircle(body.x, body.z, body.r + 0.6, this.contacts);
    for (const c of this.contacts) {
      body.x += c.nx * c.pen;
      body.z += c.nz * c.pen;
      const vn = body.vx * c.nx + body.vz * c.nz;
      if (vn < 0) {
        const impact = -vn;
        if (isPlayer) {
          // Clamped wall rebound: prevents head-on impacts from flinging the car
          // backwards into reverse-lock; glances cleanly along the wall instead!
          const rebound = Math.min(impact * 0.22, 4.2);
          body.vx -= c.nx * (vn - rebound);
          body.vz -= c.nz * (vn - rebound);
        } else {
          body.vx -= c.nx * vn * 1.4; // restitution ~0.4
          body.vz -= c.nz * vn * 1.4;
        }
        // tangential wall-scrape friction: scaled by dt so leaning/scraping along a
        // building wall NEVER acts like a 60Hz magnetic brake!
        const tx = -c.nz, tz = c.nx;
        const vt = body.vx * tx + body.vz * tz;
        const tDrag = isPlayer
          ? Math.min(0.06, dt * 0.7 + (impact > 20 ? 0.03 : 0))
          : Math.min(0.18, dt * 3.0 + (impact > 14 ? 0.08 : 0));
        body.vx -= tx * vt * tDrag;
        body.vz -= tz * vt * tDrag;
        // Steer-aware glancing alignment: never fights the player's A/D input!
        // Respects player steer direction so holding W+D / W+A peels cleanly off any wall!
        if (isPlayer && body.heading !== undefined) {
          const pl = body as unknown as PlayerCar;
          const hPos = Math.atan2(tx, tz);
          const hNeg = Math.atan2(-tx, -tz);
          const dPos = wrapAngle(hPos - body.heading);
          const dNeg = wrapAngle(hNeg - body.heading);
          let diff: number;
          if (pl.inSteer > 0.1) {
            // steering right = negative yaw delta
            diff = dPos <= 0 ? dPos : dNeg;
          } else if (pl.inSteer < -0.1) {
            // steering left = positive yaw delta
            diff = dPos >= 0 ? dPos : dNeg;
          } else {
            diff = Math.abs(dPos) <= Math.abs(dNeg) ? dPos : dNeg;
          }
          if (impact > 8) {
            body.heading = wrapAngle(body.heading + diff * 0.32);
          } else if (Math.abs(pl.inSteer) > 0.1 && (pl.inThrottle > 0 || pl.nitroActive)) {
            // Smooth wall-peel assist when scraping nose against a building while steering out
            body.heading = wrapAngle(body.heading + Math.sign(diff) * Math.min(Math.abs(diff), 3.2 * dt));
          }
        }
        if (impact > 7) {
          fx.spawnSpark(body.x + c.nx * body.r, 0.6, body.z + c.nz * body.r, Math.min(20, 3 + impact), 2.4, 1.5 + impact * 0.15);
          if (impact > 12) fx.spawnFlash(body.x, 0.8, body.z, 2.5);
          if (isPlayer) {
            playerDamageFromWall(body as unknown as PlayerCar, impact);
          } else if (impact > 14 && body.health !== undefined && body.state === 'DRIVE') {
            if ((body.lastPlayerHitT ?? 0) > 0) {
              body.health -= (impact - 11) * 2.6;
              if (body.lastHitKind !== 'COUNTER_PIT' && body.lastHitKind !== 'OVERDRIVE') {
                body.lastHitKind = 'WALL_SHUNT';
              }
            } else {
              body.health -= (impact - 12) * 2.0;
            }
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
      if (b && player.y < (b.breaker ? 4.2 : 1.75)) {
        const sp = Math.hypot(player.vx, player.vz);
        const breaker = !!b.breaker;
        const breakSpeed = breaker ? BREAKER.minSpeed : 9;
        if (sp > breakSpeed) {
          city.breakBarrier(b, player.vx, player.vz);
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
        if (!b.breaker && sp > 8) {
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
  // Very light scrape damage on building impacts so high-speed city driving stays fun!
  p.applyDamage(Math.min(3.5, Math.max(0, (impact - 18) * 0.12)));
}
