// The AI Director: escalation, spawn scheduling, tactical roles,
// roadblocks, ambushes, pincer formations, helicopter and drone support.
// All police coordination flows through here.

import {
  HEAT_TIERS, POLICE_TYPES, MAX_POLICE_HARD_CAP, WALL, PITCH,
} from '../core/Config';
import { rand, randInt, clamp, dist, choice, headingOf } from '../utils/math';
import type { PoliceEnt, PoliceType, DroneState, HeliState, GameEvent } from '../types';
import type { PlayerCar } from '../entities/PlayerCar';
import type { City } from '../world/City';
import type { VehicleMeshes } from '../gfx/VehicleMeshes';
import type { Effects } from '../gfx/Effects';
import { thinkPolice, integratePolice, type PoliceCtx } from './PoliceAI';

export interface DirectorStats {
  activeCount: number;   // live pursuers
  wreckedCount: number;
  maxSimultaneous: number;
  totalWrecked: number;
}

export class Director {
  police: PoliceEnt[] = [];
  helis: HeliState[] = [];
  drones: DroneState[] = [];
  events: GameEvent[] = [];

  heat = 1;
  heatName = 'PURSUIT';
  targetCount = 15;
  aggro = 0;
  lead = 0.6;

  // timers
  private waveT = 10;
  private roadblockT = 20;
  private ambushT = 26;
  private pincerT = 6;
  private droneT = 4;
  private trickleT = 1.0;
  private biasT = 0;

  // route anticipation: 8 heading buckets
  private headingBuckets = new Array(8).fill(0.01);

  private nextId = 1;
  private freeEnts: PoliceEnt[] = [];
  private meshes: VehicleMeshes;
  private fx: Effects;
  private thinkFrame = 0;

  stats: DirectorStats = { activeCount: 0, wreckedCount: 0, maxSimultaneous: 0, totalWrecked: 0 };

  constructor(meshes: VehicleMeshes, fx: Effects) {
    this.meshes = meshes;
    this.fx = fx;
  }

  reset(): void {
    for (const p of this.police) {
      if (p.active) {
        p.state = 'GONE';
        p.active = false;
        this.meshes.freeSlot(p.type, p.slot);
      }
    }
    this.police.length = 0;
    this.freeEnts.length = 0;
    for (const h of this.helis) h.active = false;
    for (const d of this.drones) d.active = false;
    this.heat = 1;
    this.heatName = HEAT_TIERS[0].name;
    this.targetCount = HEAT_TIERS[0].min;
    this.aggro = 0;
    this.lead = 0.6;
    this.waveT = 10;
    this.roadblockT = 20;
    this.ambushT = 26;
    this.pincerT = 6;
    this.droneT = 4;
    this.trickleT = 1.0;
    this.headingBuckets.fill(0.01);
    this.stats = { activeCount: 0, wreckedCount: 0, maxSimultaneous: 0, totalWrecked: 0 };
    this.events.length = 0;
  }

  // ------------------------------------------------------------------
  update(dt: number, player: PlayerCar, time: number, city: City, densityCap: number, running: boolean): void {
    this.thinkFrame++;
    this.updateHeat(time);

    // ---- route anticipation ----
    this.biasT -= dt;
    if (this.biasT <= 0) {
      this.biasT = 1.2;
      for (let i = 0; i < 8; i++) this.headingBuckets[i] *= 0.92;
      const h = ((player.heading % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
      const b = Math.floor(h / (Math.PI / 4)) % 8;
      this.headingBuckets[b] += 1;
      this.headingBuckets[(b + 1) % 8] += 0.4;
    }
    const biasedDir = this.pickBiasedDirection();

    if (running) {
      // ---- spawn scheduling ----
      this.trickleT -= dt;
      if (this.trickleT <= 0 && this.stats.activeCount < Math.min(this.targetCount, densityCap)) {
        this.trickleT = Math.max(0.25, 1.4 - this.aggro * 0.5 - this.heat * 0.08);
        const deficit = Math.min(this.targetCount, densityCap) - this.stats.activeCount;
        const n = Math.min(Math.ceil(deficit / 3), 8);
        this.spawnWave(n, player, city, biasedDir, false);
      }

      // ---- reinforcement waves ----
      this.waveT -= dt;
      if (this.waveT <= 0) {
        this.waveT = rand(13, 19) - this.aggro * 4 - this.heat * 0.6;
        if (this.stats.activeCount < densityCap) {
          const n = 6 + this.heat * 2;
          this.spawnWave(n, player, city, biasedDir, true);
          this.events.push({ t: 'warn' });
        }
      }

      // ---- roadblocks ----
      if (this.heat >= 2) {
        this.roadblockT -= dt;
        if (this.roadblockT <= 0) {
          this.roadblockT = rand(22, 34) - this.aggro * 8 - this.heat;
          this.spawnRoadblock(player, city);
        }
      }

      // ---- ambushes ----
      if (this.heat >= 3) {
        this.ambushT -= dt;
        if (this.ambushT <= 0) {
          this.ambushT = rand(16, 26);
          this.spawnAmbush(player, city);
        }
      }

      // ---- pincer formations ----
      this.pincerT -= dt;
      if (this.pincerT <= 0) {
        this.pincerT = rand(7, 11);
        if (this.stats.activeCount >= 22 && player.speed < 34) {
          this.assignPincer(player);
        }
      }

      // ---- helicopter ----
      this.updateHelis(dt, player, time);
      if (this.heat >= 3 && this.helis.filter(h => h.active).length < (this.heat >= 5 ? 2 : 1)) {
        this.spawnHeli(player);
        this.events.push({ t: 'heli' });
      }

      // ---- drones ----
      if (this.heat >= 4) {
        this.updateDrones(dt, player, city);
        const maxDrones = this.heat >= 5 ? 10 : 6;
        this.droneT -= dt;
        if (this.droneT <= 0 && this.drones.filter(d => d.active).length < maxDrones) {
          this.droneT = rand(4, 7);
          this.spawnDrone(player, city);
        }
      }
    }

    // ---- per-entity think (staggered) + integrate ----
    let active = 0;
    let wrecked = 0;
    const maxThinkDist = 520;
    for (let i = this.police.length - 1; i >= 0; i--) {
      const p = this.police[i];
      if (!p.active) continue;
      if (p.state === 'GONE') {
        // recycle
        this.meshes.freeSlot(p.type, p.slot);
        p.active = false;
        this.freeEnts.push(p);
        this.police.splice(i, 1);
        continue;
      }

      const d = dist(p.x, p.z, player.x, player.z);
      // despawn very distant units to keep the swarm tight
      if (d > 760 && time - p.lastSeen > 14 && p.state !== 'WRECK') {
        p.state = 'GONE';
        continue;
      }
      if (d < 400) p.lastSeen = time;

      // smoke from damaged units
      if (p.smokeEmit) {
        p.smokeEmit = false;
        this.fx.spawnSmoke(p.x, 1.2, p.z, 1, true);
      }

      if (p.state === 'WRECK') {
        wrecked++;
        p.smokeT -= dt;
        if (p.smokeT <= 0) {
          p.smokeT = 0.15;
          this.fx.spawnSmoke(p.x, 1.0, p.z, 1, true);
          if (Math.random() < 0.2) this.fx.spawnSpark(p.x, 0.8, p.z, 2, 1.5, 3);
        }
      } else {
        active++;
        // staggered thinking by distance
        const interval = d < 70 ? 0 : d < 150 ? 0.06 : d < 300 ? 0.14 : 0.24;
        p.thinkInterval = Math.max(interval, 0.033);
        p.thinkT -= dt;
        if (p.thinkT <= 0) {
          p.thinkT = p.thinkInterval;
          const ctx = this.getCtx(player, city, dt, time);
          thinkPolice(p, ctx, () => {});
        }
      }

      integratePolice(p, dt, city);
    }
    this.stats.activeCount = active;
    this.stats.wreckedCount = wrecked;
    if (active > this.stats.maxSimultaneous) this.stats.maxSimultaneous = active;
  }

  private ctxCache: PoliceCtx | null = null;
  private getCtx(player: PlayerCar, city: City, dt: number, time: number): PoliceCtx {
    if (!this.ctxCache) {
      this.ctxCache = {
        player, city, graph: city.graph, dt, time,
        lead: this.lead, aggro: this.aggro,
      };
    }
    this.ctxCache.dt = dt;
    this.ctxCache.time = time;
    this.ctxCache.lead = this.lead;
    this.ctxCache.aggro = this.aggro;
    return this.ctxCache;
  }

  // ------------------------------------------------------------------
  private updateHeat(time: number): void {
    this.aggro = clamp((time - 45) / 120, 0, 1);
    this.lead = 0.55 + clamp(time / 60, 0, 1) * 0.75 + this.aggro * 0.5;
    let tier = 0;
    for (let i = HEAT_TIERS.length - 1; i >= 0; i--) {
      if (time >= HEAT_TIERS[i].t) { tier = i; break; }
    }
    const cur = HEAT_TIERS[tier];
    const next = HEAT_TIERS[Math.min(tier + 1, HEAT_TIERS.length - 1)];
    const span = Math.max(1, next.t - cur.t);
    const t = tier === HEAT_TIERS.length - 1 ? clamp((time - cur.t) / 60, 0, 1) : clamp((time - cur.t) / span, 0, 1);
    this.heat = tier + 1;
    this.heatName = cur.name;
    this.targetCount = Math.round(rand(0, 0) + cur.min + (cur.max - cur.min) * t);
    this.targetCount = Math.min(this.targetCount, MAX_POLICE_HARD_CAP);
  }

  private pickBiasedDirection(): number {
    let best = 0, bw = -1;
    for (let i = 0; i < 8; i++) {
      if (this.headingBuckets[i] > bw) { bw = this.headingBuckets[i]; best = i; }
    }
    return best * (Math.PI / 4) + Math.PI / 8;
  }

  // ------------------------------------------------------------------
  private pickType(): PoliceType {
    const h = this.heat;
    const weights: [PoliceType, number][] = [
      ['SEDAN', 1.0],
      ['INTERCEPTOR', h >= 2 ? 0.6 : 0],
      ['SUV', h >= 2 ? 0.35 : 0],
      ['SUPER', h >= 4 ? 0.32 : 0],
      ['TRUCK', h >= 5 ? 0.15 : 0],
    ];
    let total = 0;
    for (const [, w] of weights) total += w;
    let r = Math.random() * total;
    for (const [t, w] of weights) {
      r -= w;
      if (r <= 0) return t;
    }
    return 'SEDAN';
  }

  private acquire(type: PoliceType, x: number, z: number, heading: number, role: PoliceEnt['role'], hidden = false): PoliceEnt | null {
    let p = this.freeEnts.pop();
    let t = type;
    let slot = -1;
    if (p) {
      slot = this.meshes.allocSlot(t);
      if (slot === -1) {
        t = 'SEDAN';
        slot = this.meshes.allocSlot(t);
        if (slot === -1) { this.freeEnts.push(p); return null; }
      }
    } else {
      if (this.police.length >= MAX_POLICE_HARD_CAP) return null;
      t = type;
      slot = this.meshes.allocSlot(t);
      if (slot === -1) {
        t = 'SEDAN';
        slot = this.meshes.allocSlot(t);
        if (slot === -1) return null;
      }
      p = this.makeEnt(t, slot);
    }
    const T = POLICE_TYPES[t];
    p.type = t;
    p.slot = slot;
    p.active = true;
    p.x = x; p.z = z; p.y = 0;
    p.vx = Math.sin(heading) * 6; p.vz = Math.cos(heading) * 6;
    p.heading = heading;
    p.role = role;
    p.state = 'SPAWN';
    p.stateT = 0.55;
    p.health = T.health; p.maxHealth = T.health;
    p.r = T.r; p.mass = T.mass; p.accel = T.accel; p.turn = T.turn;
    p.top = T.top * (1 + (this.heat - 1) * 0.03);
    p.stuckT = 0; p.revT = 0;
    p.thinkT = rand(0, p.thinkInterval || 0.1);
    p.thinkInterval = 0.1;
    p.desiredSpeed = p.top;
    p.targetHeading = heading;
    p.blocked = false;
    p.wpX = x; p.wpZ = z; p.wpReached = true;
    p.pathT = 0;
    p.slotAngle = 0;
    p.hidden = hidden;
    p.flashPhase = rand(0, Math.PI * 2);
    p.hitCd = 0.5;
    p.nearMissCd = 1.0;
    p.lastSeen = 0;
    p.smokeT = 0; p.smokeEmit = false;
    p.wreckSpin = 0;
    p.wheelSpin = 0;
    p.wheelVis = false;
    p.speed = 6;
    p.id = this.nextId++;
    this.police.push(p);
    return p;
  }

  private makeEnt(type: PoliceType, slot: number): PoliceEnt {
    const T = POLICE_TYPES[type];
    return {
      active: true, id: this.nextId++, type, role: 'CHASE', state: 'SPAWN',
      x: 0, z: 0, y: 0, vx: 0, vz: 0, heading: 0, speed: 0,
      health: T.health, maxHealth: T.health,
      r: T.r, mass: T.mass, accel: T.accel, top: T.top, turn: T.turn,
      stateT: 0.5, stuckT: 0, revT: 0,
      thinkT: 0, thinkInterval: 0.1,
      desiredSpeed: 0, targetHeading: 0, blocked: false,
      wpX: 0, wpZ: 0, wpReached: true,
      targetX: 0, targetZ: 0, pathT: 0, node: 0,
      slotAngle: 0, hidden: false, flashPhase: rand(0, 6.28),
      hitCd: 0, nearMissCd: 1, blockX: 0, blockZ: 0, blockHeading: 0,
      lastSeen: 0, smokeT: 0, smokeEmit: false, wreckSpin: 0, slot,
      wheelSpin: 0, wheelVis: false,
    };
  }

  // ------------------------------------------------------------------
  // Sample a road node around a point by direction + distance (deterministic,
  // unlike uniform random node picks which rarely land in the target annulus).
  private nodeAround(px: number, pz: number, ang: number, minD: number, maxD: number, spread = 0.6): { x: number; z: number } {
    const a = ang + rand(-spread, spread);
    const d = rand(minD, maxD);
    let x = px + Math.sin(a) * d;
    let z = pz + Math.cos(a) * d;
    x = clamp(x, -WALL + 8, WALL - 8);
    z = clamp(z, -WALL + 8, WALL - 8);
    return { x: Math.round(x / PITCH) * PITCH, z: Math.round(z / PITCH) * PITCH };
  }

  private spawnWave(n: number, player: PlayerCar, city: City, biasedDir: number, isReinforcement: boolean): void {
    const groups = randInt(1, 3);
    let spawned = 0;
    const pv = Math.abs(player.speed) > 4 ? headingOf(player.vx, player.vz) : player.heading;
    for (let g = 0; g < groups && spawned < n; g++) {
      const roll = Math.random();
      let mode: 'behind' | 'ahead' | 'side' = 'behind';
      let ang: number;
      let minD: number, maxD: number;
      if (roll < 0.42) {
        // intercept: ahead of the player's predicted route, biased toward
        // the direction the player has been favouring
        mode = 'ahead';
        ang = (Math.random() < 0.55 ? pv : biasedDir);
        minD = 210; maxD = 430;
      } else if (roll < 0.7) {
        mode = 'behind';
        ang = pv + Math.PI;
        minD = 170; maxD = 340;
      } else {
        mode = 'side';
        ang = pv + (Math.random() < 0.5 ? 1 : -1) * Math.PI / 2;
        minD = 160; maxD = 320;
      }
      const node = this.nodeAround(player.x, player.z, ang, minD, maxD, mode === 'ahead' ? 0.5 : 0.8);
      const nx = node.x, nz = node.z;
      if (dist(nx, nz, player.x, player.z) < 130) continue; // too close: skip (no teleport feel)

      const roadH = city.graph.roadHeadingAt(nx, nz);
      const head = roadH === 0 ? (Math.random() < 0.5 ? 0 : Math.PI) : (Math.random() < 0.5 ? Math.PI / 2 : -Math.PI / 2);
      const convoy = Math.min(randInt(3, 5), n - spawned);
      for (let i = 0; i < convoy; i++) {
        const off = -i * 9;
        const ox = nx - Math.sin(head) * off + (roadH === 0 ? 0 : rand(-3.5, 3.5));
        const oz = nz - Math.cos(head) * off + (roadH === 0 ? rand(-3.5, 3.5) : 0);
        const role: PoliceEnt['role'] = mode === 'ahead' ? 'INTERCEPT' : 'CHASE';
        this.acquire(this.pickType(), clampWorld(ox), clampWorld(oz), head, role);
        spawned++;
      }
    }
    void isReinforcement;
  }

  private spawnRoadblock(player: PlayerCar, city: City): void {
    // place across a road node ahead of the player's predicted path
    const pv = Math.abs(player.speed) > 4 ? headingOf(player.vx, player.vz) : player.heading;
    const node = this.nodeAround(player.x, player.z, pv, 220, 380, 0.55);
    const nx = node.x, nz = node.z;
    if (dist(nx, nz, player.x, player.z) < 170) return;
    {
      // build the wall
      const alongX = city.graph.roadHeadingAt(nx, nz) === 0;
      const cars = 4 + randInt(0, 2);
      for (let i = 0; i < cars; i++) {
        const off = -7.5 + i * (15 / (cars - 1));
        const bx = alongX ? nx : nx + off;
        const bz = alongX ? nz + off : nz;
        const bh = alongX ? 0 : Math.PI / 2;
        const p = this.acquire(this.heat >= 4 && i === 0 ? 'SUV' : 'SEDAN', clampWorld(bx), clampWorld(bz), bh, 'BLOCK');
        if (p) {
          p.blockX = bx; p.blockZ = bz; p.blockHeading = bh;
          p.vx = 0; p.vz = 0;
          p.state = 'DRIVE';
        }
      }
      this.events.push({ t: 'roadblock' });
    }
  }

  private spawnAmbush(player: PlayerCar, city: City): void {
    const pv = Math.abs(player.speed) > 4 ? headingOf(player.vx, player.vz) : player.heading;
    const node = this.nodeAround(player.x, player.z, pv, 180, 340, 0.9);
    const nx = node.x, nz = node.z;
    if (dist(nx, nz, player.x, player.z) < 140) return;
    {
      const roadH = city.graph.roadHeadingAt(nx, nz);
      const alongX = roadH === 0;
      const off = 6.5;
      for (let i = 0; i < 2; i++) {
        const bx = alongX ? nx : nx + (i === 0 ? -off : off);
        const bz = alongX ? nz + (i === 0 ? -off : off) : nz;
        const p = this.acquire('INTERCEPTOR', clampWorld(bx), clampWorld(bz), roadH === 0 ? Math.PI / 2 : 0, 'BLOCK', true);
        if (p) { p.blockX = bx; p.blockZ = bz; p.blockHeading = p.heading; p.state = 'DRIVE'; }
      }
      this.events.push({ t: 'ambush' });
    }
  }

  private assignPincer(player: PlayerCar): void {
    // pick nearest active units and send them around the player
    const byDist = this.police
      .filter(p => p.active && p.state === 'DRIVE' && !p.hidden)
      .sort((a, b) => dist(a.x, a.z, player.x, player.z) - dist(b.x, b.z, player.x, player.z))
      .slice(0, 14);
    const n = byDist.length;
    if (n < 5) return;
    const baseAng = headingOf(player.vx, player.vz);
    for (let i = 0; i < n; i++) {
      const p = byDist[i];
      p.role = 'PINCER';
      p.slotAngle = baseAng + (i / n) * Math.PI * 2 + rand(-0.15, 0.15);
      p.pathT = 0;
    }
  }

  // ------------------------------------------------------------------
  private spawnHeli(player: PlayerCar): void {
    if (this.helis.length < 2) {
      this.helis.push({ x: player.x + 60, z: player.z + 60, y: 18, tx: player.x, tz: player.z, rotor: 0, active: true });
    } else {
      const h = this.helis.find(hh => !hh.active);
      if (h) { h.active = true; h.x = player.x + 60; h.z = player.z + 60; h.y = 18; }
    }
  }

  private updateHelis(dt: number, player: PlayerCar, time: number): void {
    for (const h of this.helis) {
      if (!h.active) continue;
      const tx = player.x + player.vx * 0.9 + Math.sin(time * 0.5) * 8;
      const tz = player.z + player.vz * 0.9 + Math.cos(time * 0.4) * 8;
      h.tx = tx; h.tz = tz;
      h.x += (tx - h.x) * Math.min(1, 1.6 * dt);
      h.z += (tz - h.z) * Math.min(1, 1.6 * dt);
      h.y = 15 + Math.sin(time * 0.8) * 1.2;
      h.rotor += dt * 26;
    }
  }

  private spawnDrone(player: PlayerCar, city: City): void {
    const ang = headingOf(player.vx, player.vz) + rand(-0.6, 0.6);
    const d = rand(120, 170);
    let x = player.x + Math.sin(ang) * d;
    let z = player.z + Math.cos(ang) * d;
    x = clamp(x, -WALL + 10, WALL - 10);
    z = clamp(z, -WALL + 10, WALL - 10);
    const drone: DroneState = { active: true, x, z, y: 16, vx: 0, vz: 0, life: 9, armed: true };
    this.drones.push(drone);
    if (this.drones.length > 14) {
      const dead = this.drones.findIndex(dd => !dd.active);
      if (dead !== -1) this.drones.splice(dead, 1);
    }
    void city;
  }

  private updateDrones(dt: number, player: PlayerCar, city: City): void {
    for (const d of this.drones) {
      if (!d.active) continue;
      d.life -= dt;
      const tx = player.x + player.vx * 0.7;
      const tz = player.z + player.vz * 0.7;
      const dx = tx - d.x, dz = tz - d.z;
      const dd = Math.hypot(dx, dz) || 1;
      const sp = 58;
      d.vx = (dx / dd) * sp;
      d.vz = (dz / dd) * sp;
      d.x += d.vx * dt;
      d.z += d.vz * dt;
      // dive to strike height
      const targetY = dd < 14 ? 1.1 : Math.min(16, 1.1 + dd * 0.12);
      d.y += (targetY - d.y) * Math.min(1, 3 * dt);

      if (dd < 2.6 && Math.abs(d.y - player.y) < 2.5) {
        // impact
        d.active = false;
        this.fx.spawnSpark(d.x, 1, d.z, 40, 5, 12);
        this.fx.spawnFlash(d.x, 1, d.z, 6);
        this.fx.spawnSmoke(d.x, 1, d.z, 6);
        player.applyDamage(9);
        // knockback
        const kb = 10;
        player.vx += (dx / dd) * -kb;
        player.vz += (dz / dd) * -kb;
        this.events.push({ t: 'dronehit' });
        continue;
      }
      if (d.life <= 0) d.active = false;
      void city;
    }
  }

  // ------------------------------------------------------------------
  wreck(p: PoliceEnt, byPlayer: boolean, fx: Effects): void {
    if (p.state === 'WRECK' || p.state === 'GONE') return;
    p.state = 'WRECK';
    p.stateT = 6;
    p.hidden = false;
    p.wreckSpin = rand(-3, 3);
    p.vx *= 0.5; p.vz *= 0.5;
    fx.explosion(p.x, 0.6, p.z, p.type === 'TRUCK' || p.type === 'SUV');
    this.stats.totalWrecked++;
    if (byPlayer) {
      this.events.push({ t: 'wreck', x: p.x, z: p.z, byPlayer: true });
    } else {
      this.events.push({ t: 'wreck', x: p.x, z: p.z, byPlayer: false });
    }
  }

  // menu ambience: idle patrol cars
  spawnPatrols(city: City, n: number, player: PlayerCar): void {
    for (let i = 0; i < n; i++) {
      const ni = city.graph.randomNode();
      const nx = city.graph.nodeX(ni), nz = city.graph.nodeZ(ni);
      if (dist(nx, nz, player.x, player.z) < 60) continue;
      const head = city.graph.roadHeadingAt(nx, nz) === 0 ? choice([0, Math.PI]) : choice([Math.PI / 2, -Math.PI / 2]);
      const p = this.acquire('SEDAN', nx, nz, head, 'PATROL');
      if (p) {
        p.state = 'DRIVE';
        p.desiredSpeed = 14;
      }
    }
  }
}

function clampWorld(v: number): number {
  return clamp(v, -WALL + 4, WALL - 4);
}
