// The AI Director — the police command center.
// Escalation, spawn scheduling, and the STOP-THE-SUSPECT playbook:
// PIT maneuver orders, heavy-ram assignments, coordinated box-ins,
// roadblocks with spike strips, ambushes, intercept cut-offs, helicopter
// and drone support, and dispatch radio chatter. All coordination flows
// through here; every unit still drives itself for real.

import {
  HEAT_TIERS, POLICE_TYPES, MAX_POLICE_HARD_CAP, WALL, PITCH,
  PIT, PINCER, COP_EMP, REVIVAL, RAM, BOX, SPIKE, ROLLBLOCK, LOS, ROUTE_MEM, HOLDOFF,
  EVADE, BREAKER, EMP, OVERDRIVE, RHINO, STRIKE,
} from '../core/Config';
import { SpatialHash } from '../utils/SpatialHash';
import { rand, randInt, clamp, dist, choice, headingOf } from '../utils/math';
import type { PoliceEnt, PoliceType, DroneState, HeliState, GameEvent, SpikeStrip, StrikeZone } from '../types';
import type { PlayerCar } from '../entities/PlayerCar';
import type { City } from '../world/City';
import type { VehicleMeshes } from '../gfx/VehicleMeshes';
import type { Effects } from '../gfx/Effects';
import { thinkPolice, integratePolice, type PoliceCtx, type Neighbor } from './PoliceAI';

export interface DirectorStats {
  activeCount: number;   // live pursuers
  wreckedCount: number;
  maxSimultaneous: number;
  totalWrecked: number;
  boxesEscaped: number;   // box-ins the player drove out of
  routesLearned: number;  // route-memory-weighted placements made
  blindTime: number;      // seconds spent under cover (eye lost)
  evades: number;         // full cooldown bars banked
  breakers: number;       // pursuit breakers triggered
}

const MAX_SPIKES = 8;

export class Director {
  police: PoliceEnt[] = [];
  helis: HeliState[] = [];
  drones: DroneState[] = [];
  spikes: SpikeStrip[] = [];
  strikes: StrikeZone[] = [];
  events: GameEvent[] = [];
  activeEmpBeams: { sx: number; sy: number; sz: number; tx: number; ty: number; tz: number; prog: number }[] = [];

  heat = 1;
  heatName = 'PURSUIT';
  targetCount = 15;
  aggro = 0;
  lead = 0.6;

  // timers
  private waveT = 10;
  private roadblockT = 20;
  private ambushT = 26;
  private droneT = 4;
  private trickleT = 1.0;
  private biasT = 0;
  private tacticsT = 0.8;
  private spikeT = 16;
  private chatterT = 12;
  private boxT = 0;          // how long the player has been slow enough to box
  private boxing = false;    // box-in currently deployed
  private rollingT = ROLLBLOCK.firstT; // rolling roadblock scheduler
  private rhinoT = RHINO.firstT;       // head-on Rhino charge scheduler
  private apexSpawned = false;         // Heat 5+ Apex hypercar squad
  private strikeT = 8;                 // Heat 6 orbital EMP strike scheduler
  private heliSwoopT = 18;             // Heat 3+ heli low-pass rotor dust + air-dropped spike timer
  private heliSwoopActiveT = 0;        // >0: heli currently swooping low ahead of player

  // route anticipation: 8 heading buckets
  private headingBuckets = new Array(8).fill(0.01);

  // per-intersection route memory: node -> turn histogram [E, W, N, S]
  private routeMem = new Map<number, [number, number, number, number]>();

  // line of sight: the player under cover breaks the coordination feed
  blind = false;
  blindT = 0;
  lastKnownX = 0;
  lastKnownZ = 0;

  // evade / cooldown (NFS cooldown mode): time with no visual on the player
  private noSightT = 0;
  private lostT = 0;      // grace after a full evade: the field is "lost"

  // anti pile-up: pinned player -> hold the ring
  private pinnedT = 0;
  private holdOffT = 0;

  private nextId = 1;
  private freeEnts: PoliceEnt[] = [];
  private meshes: VehicleMeshes;
  private fx: Effects;
  private thinkFrame = 0;

  // neighbor lookup for mutual avoidance (fighters near the player)
  private neighborHash = new SpatialHash<Neighbor>(22);
  private neighborScratch: Neighbor[] = [];

  stats: DirectorStats = { activeCount: 0, wreckedCount: 0, maxSimultaneous: 0, totalWrecked: 0, boxesEscaped: 0, routesLearned: 0, blindTime: 0, evades: 0, breakers: 0 };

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
    for (const s of this.spikes) {
      s.active = false;
      this.meshes.freeSpikeSlot(s.mesh);
    }
    this.spikes.length = 0;
    this.strikes.length = 0;
    this.heat = 1;
    this.heatName = HEAT_TIERS[0].name;
    this.targetCount = HEAT_TIERS[0].min;
    this.aggro = 0;
    this.lead = 0.6;
    this.waveT = 10;
    this.roadblockT = 20;
    this.ambushT = 26;
    this.droneT = 4;
    this.trickleT = 1.0;
    this.tacticsT = 0.8;
    this.spikeT = 16;
    this.chatterT = 12;
    this.boxT = 0;
    this.boxing = false;
    this.headingBuckets.fill(0.01);
    this.routeMem.clear();
    this.blind = false;
    this.blindT = 0;
    this.lastKnownX = 0;
    this.lastKnownZ = 0;
    this.noSightT = 0;
    this.lostT = 0;
    this.pinnedT = 0;
    this.holdOffT = 0;
    this.rollingT = ROLLBLOCK.firstT;
    this.rhinoT = RHINO.firstT;
    this.apexSpawned = false;
    this.strikeT = 8;
    this.heliSwoopT = 18;
    this.heliSwoopActiveT = 0;
    this.activeEmpBeams.length = 0;
    this.stats = { activeCount: 0, wreckedCount: 0, maxSimultaneous: 0, totalWrecked: 0, boxesEscaped: 0, routesLearned: 0, blindTime: 0, evades: 0, breakers: 0 };
    this.events.length = 0;
  }

  // cooldown bar shown on the HUD: 0..1 (0 while seen, 1 = evaded)
  get evadeProgress(): number {
    return clamp(this.noSightT / this.evadeNeed, 0, 1);
  }
  get evadeNeed(): number {
    return EVADE.baseNeed + (this.heat - 1) * EVADE.perHeat;
  }

  // ------------------------------------------------------------------
  // pursuit breaker: the set-piece came down — everything in its area of
  // effect goes with it. Returns how many units were taken out.
  // ------------------------------------------------------------------
  breakerBlast(x: number, z: number): number {
    let n = 0;
    for (const p of this.police) {
      if (!p.active || p.state === 'GONE' || p.state === 'WRECK' || p.hidden) continue;
      if (dist(p.x, p.z, x, z) > BREAKER.radius) continue;
      this.wreck(p, false, this.fx, true);
      n++;
    }
    this.stats.breakers++;
    if (n > 0) {
      this.chatter(`STRUCTURE DOWN AT THE INTERSECTION. ${n} UNITS DISABLED.`);
    }
    return n;
  }

  // ------------------------------------------------------------------
  // tactical EMP pulse: stalls nearby cops and fries diving drones
  // ------------------------------------------------------------------
  triggerEmp(px: number, pz: number): { hits: number; drones: number } {
    let hits = 0;
    let drones = 0;
    for (const p of this.police) {
      if (!p.active || p.state === 'GONE' || p.state === 'WRECK' || p.hidden) continue;
      const d = dist(p.x, p.z, px, pz);
      if (d > EMP.radius) continue;
      p.state = 'STAGGER';
      p.stateT = EMP.staggerTime;
      p.blocked = false;
      p.role = 'CHASE';
      p.pitPhase = 'DONE';
      p.pitT = -PIT.cooldown;
      const nx = (p.x - px) / Math.max(0.5, d);
      const nz = (p.z - pz) / Math.max(0.5, d);
      p.vx += nx * 10;
      p.vz += nz * 10;
      this.fx.spawnSpark(p.x, 1.0, p.z, 12, 3, 7, false);
      hits++;
    }
    for (const dr of this.drones) {
      if (!dr.active) continue;
      if (dist(dr.x, dr.z, px, pz) > EMP.droneRadius) continue;
      dr.active = false;
      this.fx.spawnSpark(dr.x, dr.y, dr.z, 26, 4, 10, false);
      this.fx.spawnFlash(dr.x, dr.y, dr.z, 6);
      this.fx.spawnSmoke(dr.x, dr.y, dr.z, 4);
      drones++;
    }
    if (hits + drones > 0) {
      this.chatter('WARNING — ELECTROMAGNETIC PULSE DETECTED. MULTIPLE UNITS STALLED.');
    }
    return { hits, drones };
  }

  // ------------------------------------------------------------------
  // overdrive activation shockwave: clears a box-in on ignition
  // ------------------------------------------------------------------
  overdriveBlast(px: number, pz: number): number {
    let hits = 0;
    for (const p of this.police) {
      if (!p.active || p.state === 'GONE' || p.state === 'WRECK' || p.hidden) continue;
      const d = dist(p.x, p.z, px, pz);
      if (d > OVERDRIVE.shockRadius) continue;
      p.state = 'STAGGER';
      p.stateT = 1.6;
      p.blocked = false;
      p.role = 'CHASE';
      const nx = (p.x - px) / Math.max(0.5, d);
      const nz = (p.z - pz) / Math.max(0.5, d);
      p.vx += nx * 18;
      p.vz += nz * 18;
      p.lastPlayerHitT = 2.5;
      p.lastHitKind = 'OVERDRIVE';
      this.fx.spawnSpark(p.x, 0.9, p.z, 14, 4, 8, true);
      hits++;
    }
    if (hits > 0) {
      this.chatter('SUSPECT VEHICLE SURGING — ALL UNITS CLEAR THE CORRIDOR!');
    }
    return hits;
  }

  // ------------------------------------------------------------------
  // NFS REVIVAL SHOCKWAVE BREAKOUT: blows apart a 4-angle police pin/box-in,
  // wrecks closest pinning cars, fries diving drones, and clears EMP locks!
  // ------------------------------------------------------------------
  revivalBlast(px: number, pz: number): { pushed: number; wrecked: number } {
    let pushed = 0;
    let wrecked = 0;
    this.boxing = false;
    this.boxT = 0;
    this.pinnedT = 0;
    this.activeEmpBeams.length = 0;

    for (const p of this.police) {
      if (!p.active || p.state === 'GONE' || p.state === 'WRECK' || p.hidden) continue;
      p.empLockT = 0;
      const d = dist(p.x, p.z, px, pz);
      if (d > REVIVAL.shockRadius) continue;
      const nx = (p.x - px) / Math.max(0.5, d);
      const nz = (p.z - pz) / Math.max(0.5, d);
      p.blocked = false;
      p.role = 'CHASE';
      p.pitPhase = 'DONE';
      p.pitT = -PIT.cooldown;
      p.recoilT = 2.0;
      if (d < 14 && wrecked < 6) {
        p.vx = nx * 30;
        p.vz = nz * 30;
        p.lastHitKind = 'OVERDRIVE';
        this.wreck(p, true, this.fx, true);
        wrecked++;
      } else {
        p.state = 'STAGGER';
        p.stateT = 2.8;
        p.vx = nx * 34;
        p.vz = nz * 34;
        this.fx.spawnSpark(p.x, p.y + 0.9, p.z, 18, 5, 11, false);
      }
      pushed++;
    }
    for (const dr of this.drones) {
      if (!dr.active) continue;
      if (dist(dr.x, dr.z, px, pz) <= 55) {
        dr.active = false;
        this.fx.spawnSpark(dr.x, dr.y, dr.z, 24, 4, 10, false);
        this.fx.spawnFlash(dr.x, dr.y, dr.z, 7);
      }
    }
    return { pushed, wrecked };
  }

  // ------------------------------------------------------------------
  // Final Lockdown Escape Gate Defense Squad (spawned when player approaches Sector 09!)
  // ------------------------------------------------------------------
  spawnLockdownGuardSquad(city: City, player: PlayerCar): number {
    const gx = city.destination.x;
    const gz = city.destination.z;
    const guards: { type: PoliceType; dx: number; dz: number; role: PoliceEnt['role'] }[] = [
      { type: 'TRUCK', dx: -44, dz: -18, role: 'RHINO' },
      { type: 'TRUCK', dx: -18, dz: -44, role: 'RHINO' },
      { type: 'SUPER', dx: -68, dz: 0,   role: 'INTERCEPT' },
      { type: 'SUPER', dx: 0,   dz: -68, role: 'INTERCEPT' },
      { type: 'SUV',   dx: -38, dz: 34,  role: 'RAM' },
      { type: 'SUV',   dx: 34,  dz: -38, role: 'RAM' },
    ];
    let spawned = 0;
    for (const g of guards) {
      const snap = city.graph.snap(gx + g.dx, gz + g.dz);
      const hd = headingOf(player.x - snap.x, player.z - snap.z);
      const ent = this.acquire(g.type, snap.x, snap.z, hd, g.role, false);
      if (ent) {
        ent.state = 'DRIVE';
        ent.stateT = 0;
        spawned++;
      }
    }
    if (this.helis.filter(h => h.active).length < 1) {
      this.spawnHeli(player);
    }
    this.events.push({ t: 'warn' });
    this.chatter('SECTOR 09 LOCKDOWN ACTIVE — ARMORED RHINOS AND APEX UNITS GUARDING ESCAPE GATE!');
    return spawned;
  }

  // ------------------------------------------------------------------
  update(dt: number, player: PlayerCar, time: number, city: City, densityCap: number, running: boolean): void {
    this.thinkFrame++;
    const prevHeat = this.heat;
    this.updateHeat(time);
    if (running && this.heat > prevHeat) {
      this.chatter(`ESCALATING TO ${this.heatName}. ALL AVAILABLE UNITS RESPOND.`);
    }

    // ---- line of sight: tunnels and the overpass blind the eye in the sky ----
    const covered = city.isCovered(player.x, player.z);
    if (covered) {
      this.blindT += dt;
      this.stats.blindTime += dt;
    } else {
      this.blindT = 0;
      this.lastKnownX = player.x;
      this.lastKnownZ = player.z;
    }
    if (this.lostT > 0) this.lostT -= dt;
    const wasBlind = this.blind;
    // a full evade keeps the field blind for the grace window even in the open
    this.blind = this.blindT > LOS.blindDelay || this.lostT > 0;
    if (this.blind && !wasBlind && this.lostT <= 0) {
      this.events.push({ t: 'blind' });
      this.chatter('WE LOST THE LIGHT. HE IS UNDER COVER. CONVERGE ON THE LAST KNOWN.');
    }
    if (!this.blind && wasBlind) {
      this.events.push({ t: 'reacquire' });
      this.chatter('VISUAL REACQUIRED. HE IS BACK ON OPEN ROAD.');
    }

    // ---- evade / cooldown bar: no unit has eyes on the runner ----
    // (NFS cooldown: out of sight of every engaged unit fills the bar;
    //  any visual resets it. Ground units, a tail inside cover, or an
    //  airborne spotlight all count as a visual.)
    if (running && this.lostT <= 0) {
      let nearest = Infinity;
      for (const p of this.police) {
        if (!p.active || p.state === 'GONE' || p.state === 'WRECK') continue;
        const d = dist(p.x, p.z, player.x, player.z);
        if (d < nearest) nearest = d;
      }
      const heliEyes = this.helis.some(h => h.active);
      let unseen: boolean;
      if (this.blindT > LOS.blindDelay) {
        // deep under cover: only a pursuer that followed you in still sees you
        unseen = nearest > 20;
      } else {
        // open road: no ground visual and no spotlight
        unseen = nearest > EVADE.sightRadius && !heliEyes;
      }
      if (unseen) {
        this.noSightT += dt;
        if (this.noSightT >= this.evadeNeed) {
          this.noSightT = 0;
          this.lostT = EVADE.grace;
          this.stats.evades++;
          this.lastKnownX = player.x;
          this.lastKnownZ = player.z;
          this.blind = true;
          this.events.push({ t: 'evaded' });
          this.chatter('ALL UNITS: SUSPECT LOST. CONVERGE ON THE LAST KNOWN POSITION.');
        }
      } else {
        this.noSightT = 0;
      }
    } else if (!running) {
      this.noSightT = 0;
    }

    // ---- route anticipation ----
    this.biasT -= dt;
    if (this.biasT <= 0) {
      this.biasT = 1.2;
      for (let i = 0; i < 8; i++) this.headingBuckets[i] *= 0.92;
      const h = ((player.heading % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
      const b = Math.floor(h / (Math.PI / 4)) % 8;
      this.headingBuckets[b] += 1;
      this.headingBuckets[(b + 1) % 8] += 0.4;
      // per-intersection memory: which way does the runner turn here?
      this.recordRoute(player, city);
    }
    const biasedDir = this.pickBiasedDirection();

    // ---- neighbor hash for mutual avoidance (fighters within 240m) ----
    this.neighborHash.clear();
    for (const p of this.police) {
      if (!p.active || p.state === 'GONE' || p.hidden) continue;
      if (Math.abs(p.x - player.x) > 240 || Math.abs(p.z - player.z) > 240) continue;
      this.neighborHash.insert({ x: p.x, z: p.z, r: p.r, heading: p.heading }, p.r);
    }

    if (running) {
      // District-specific tactical cadence multipliers (preserves core pursuit AI while giving every district distinct danger!)
      const distId = city.biomeAt(player.x, player.z);
      const rbMul    = distId === 'lockdown' ? 1.65 : distId === 'industrial' ? 1.35 : 1.0;
      const ambMul   = distId === 'downtown' ? 1.48 : distId === 'lockdown' ? 1.35 : 1.0;
      const rollMul  = distId === 'expressway' ? 1.55 : distId === 'lockdown' ? 1.50 : 1.0;
      const rhinoMul = distId === 'lockdown' ? 1.75 : distId === 'industrial' ? 1.40 : 1.0;
      const heliMinHeat = distId === 'waterfront' || distId === 'lockdown' ? 2 : 3;

      // ---- spawn scheduling ----
      this.trickleT -= dt * (distId === 'financial' || distId === 'lockdown' ? 1.2 : 1.0);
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
          this.chatter(`REINFORCEMENTS EN ROUTE. ${Math.round(n)} UNITS JOINING THE PURSUIT.`);
        }
      }

      // ---- stop-the-suspect tactics: PIT orders, rammers, box-ins ----
      this.tacticsT -= dt;
      if (this.tacticsT <= 0) {
        this.tacticsT = 0.9;
        this.runTactics(player, time);
      }

      // ---- roadblocks (paused while the eye is blind) ----
      if (this.heat >= 2 && !this.blind) {
        this.roadblockT -= dt * rbMul;
        if (this.roadblockT <= 0) {
          this.roadblockT = rand(20, 32) - this.aggro * 8 - this.heat;
          this.spawnRoadblock(player, city);
        }
      }

      // ---- ambushes ----
      if (this.heat >= 3 && !this.blind) {
        this.ambushT -= dt * ambMul;
        if (this.ambushT <= 0) {
          this.ambushT = rand(16, 26);
          this.spawnAmbush(player, city);
        }
      }

      // ---- rolling roadblocks: a moving wall on the runner's habitual line ----
      if (this.heat >= ROLLBLOCK.deployHeat && !this.blind) {
        this.rollingT -= dt * rollMul;
        if (this.rollingT <= 0) {
          this.rollingT = rand(ROLLBLOCK.interval[0], ROLLBLOCK.interval[1]) - this.heat;
          this.deployRollingBlock(player, city);
        }
      }

      // ---- Heat 4+ Rhino head-on armored charge (or Lockdown Zone!) ----
      if ((this.heat >= RHINO.deployHeat || distId === 'lockdown') && !this.blind) {
        this.rhinoT -= dt * rhinoMul;
        if (this.rhinoT <= 0) {
          this.rhinoT = rand(RHINO.interval[0], RHINO.interval[1]);
          this.deployRhinoCharge(player, city);
        }
      }

      // ---- Heat 5+ Apex hyper-interceptors ----
      if (this.heat >= 5 && !this.apexSpawned) {
        this.apexSpawned = true;
        this.deployApexSquad(player, city);
      }

      // ---- Heat 6+ Heli/Orbital EMP Strike Zones ----
      if (this.heat >= STRIKE.deployHeat && !this.blind && this.helis.some(h => h.active)) {
        this.strikeT -= dt;
        if (this.strikeT <= 0 && this.strikes.filter(s => s.active).length < 2) {
          this.strikeT = rand(STRIKE.interval[0], STRIKE.interval[1]);
          this.deployStrikeZone(player);
        }
      }
      this.updateStrikes(dt, player);

      // ---- helicopter (Waterfront & Lockdown deploy air support earlier!) ----
      this.updateHelis(dt, player, time, city);
      if (this.heat >= heliMinHeat && this.helis.filter(h => h.active).length < (this.heat >= 5 || distId === 'lockdown' ? 2 : 1)) {
        this.spawnHeli(player);
        this.events.push({ t: 'heli' });
      }

      // ---- NFS Cruiser Tailgate EMP Lock-On (Heat 4+) ----
      this.updateCopEmp(dt, player);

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

      // ---- spike strips: deploy, track the player crossing them ----
      if (this.heat >= 4 && !this.blind) {
        this.spikeT -= dt;
        if (this.spikeT <= 0 && this.spikes.filter(s => s.active).length < 3) {
          this.spikeT = rand(14, 24) - this.heat;
          this.deploySpikeTrap(player, city);
        }
      }
      this.updateSpikes(dt, player, running);

      // ---- periodic chatter flavor ----
      this.chatterT -= dt;
      if (this.chatterT <= 0) {
        this.chatterT = rand(16, 26);
        this.chatterFlavor(player, city);
      }
    }

    // ---- per-entity think (staggered) + integrate ----
    let active = 0;
    let wrecked = 0;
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
      // despawn very distant units to keep the swarm tight across our 3.1 km map
      if (d > 940 && time - p.lastSeen > 14 && p.state !== 'WRECK') {
        p.state = 'GONE';
        continue;
      }
      if (d < 460) p.lastSeen = time;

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
        // staggered thinking by distance — tactical units think at full rate
        const tactical = p.role === 'PIT' || p.role === 'PINCER' || p.role === 'BOX' || p.role === 'RAM';
        let interval = d < 70 ? 0 : d < 150 ? 0.06 : d < 300 ? 0.14 : 0.24;
        if (tactical && d < 220) interval = Math.min(interval, 0.05);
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

    // keep spike visuals in sync
    this.meshes.syncSpikes(this.spikes);
  }

  private ctxCache: PoliceCtx | null = null;
  private getCtx(player: PlayerCar, city: City, dt: number, time: number): PoliceCtx {
    if (!this.ctxCache) {
      this.ctxCache = {
        player, city, graph: city.graph, dt, time,
        lead: this.lead, aggro: this.aggro, heat: this.heat,
        blind: false, lx: 0, lz: 0,
        neighbors: (x, z, radius, out) => {
          out.length = 0;
          const found = this.neighborHash.query(x, z, radius, this.neighborScratch);
          for (let i = 0; i < found.length; i++) {
            const f = found[i];
            if (f.x === x && f.z === z) continue; // skip self
            out.push(f);
          }
          return out.length;
        },
      };
    }
    this.ctxCache.dt = dt;
    this.ctxCache.time = time;
    this.ctxCache.lead = this.lead;
    this.ctxCache.aggro = this.aggro;
    this.ctxCache.heat = this.heat;
    this.ctxCache.blind = this.blind;
    this.ctxCache.lx = this.lastKnownX;
    this.ctxCache.lz = this.lastKnownZ;
    return this.ctxCache;
  }

  // ------------------------------------------------------------------
  // stop-the-suspect tactical pass
  // ------------------------------------------------------------------
  private runTactics(player: PlayerCar, time: number): void {
    // ---- trigger the box-in: player slow / spinning / cornered ----
    const slowEnough = player.speed < BOX.triggerSpeed;
    if (slowEnough || player.spinT > 0.25) {
      this.boxT += 0.9; // seconds of tactical passes
    } else {
      this.boxT = Math.max(0, this.boxT - 0.6);
    }

    if (!this.boxing && this.boxT > 1.2 && player.speed < BOX.slowSpeed && this.heat >= 2) {
      this.deployBoxIn(player);
    }
    if (this.boxing && player.speed > BOX.escapeSpeed) {
      this.boxing = false;
      this.stats.boxesEscaped++;
      this.chatter('SUSPECT IS MOBILE AGAIN. ALL UNITS, RESUME PURSUIT.');
    }

    // ---- anti pile-up: pinned player -> hold the ring instead of stacking ----
    this.runAntiPileUp(player, time);

    // ---- PIT orders (the eye must be on him) ----
    const pitSlots = this.blind ? 0 : (this.heat >= 5 ? 4 : this.heat >= 4 ? 3 : this.heat >= 3 ? 2 : this.heat >= 2 ? 1 : 0);
    const currentPit = this.police.filter(p => p.active && p.role === 'PIT').length;
    if (currentPit < pitSlots && player.speed > 12) {
      const pitRank = (t: PoliceType) => t === 'SUPER' ? 0 : t === 'INTERCEPTOR' ? 1 : 2;
      const candidates = this.police
        .filter(p => p.active && p.state === 'DRIVE' && p.role === 'CHASE'
          && p.pitT <= -1.5 && p.speed > 12
          && (p.type === 'INTERCEPTOR' || p.type === 'SUPER' || p.type === 'SEDAN'))
        .sort((a, b) => (pitRank(a.type) - pitRank(b.type)) * 65 + (dist(a.x, a.z, player.x, player.z) - dist(b.x, b.z, player.x, player.z)))
        .slice(0, pitSlots - currentPit);
      for (const c of candidates) {
        c.role = 'PIT';
        c.pitPhase = 'APPROACH';
        c.pitSide = Math.random() < 0.5 ? 1 : -1;
        c.pitT = 12; // engagement window
        c.laneOffset = 0;
      }
      if (candidates.length > 0) {
        this.chatter('ALL UNITS, MOVE TO PIT MANEUVER. TAKE OUT HIS REAR QUARTER.');
        this.events.push({ t: 'pitwarn', side: candidates[0].pitSide });
      }
    }

    // ---- NFS Dual-Flank PINCER Squeeze (Heat 2+) ----
    if (!this.blind && this.heat >= PINCER.deployHeat && player.speed > 18) {
      const currentPincer = this.police.filter(p => p.active && p.role === 'PINCER').length;
      if (currentPincer === 0) {
        const smartRank = (t: PoliceType) => t === 'SUPER' ? 0 : t === 'INTERCEPTOR' ? 1 : 2;
        const pair = this.police
          .filter(p => p.active && p.state === 'DRIVE' && p.role === 'CHASE'
            && dist(p.x, p.z, player.x, player.z) < 82
            && (p.type === 'INTERCEPTOR' || p.type === 'SUPER' || p.type === 'SEDAN'))
          .sort((a, b) => (smartRank(a.type) - smartRank(b.type)) * 50 + (dist(a.x, a.z, player.x, player.z) - dist(b.x, b.z, player.x, player.z)))
          .slice(0, 2);
        if (pair.length === 2) {
          pair[0].role = 'PINCER'; pair[0].pincerSide = 1;
          pair[1].role = 'PINCER'; pair[1].pincerSide = -1;
        }
      }
    }

    // ---- heavy rammers ----
    const ramSlots = this.heat >= 5 ? 6 : this.heat >= 4 ? 4 : this.heat >= 3 ? 2 : this.heat >= 2 ? 1 : 0;
    const currentRam = this.police.filter(p => p.active && p.role === 'RAM').length;
    if (currentRam < ramSlots && player.speed > 8) {
      const heavyRank = (t: PoliceType) => t === 'TRUCK' ? 0 : t === 'SUV' ? 1 : 2;
      const candidates = this.police
        .filter(p => p.active && p.state === 'DRIVE' && (p.role === 'CHASE' || p.role === 'INTERCEPT'))
        .sort((a, b) => (heavyRank(a.type) - heavyRank(b.type)) * 85 + (dist(a.x, a.z, player.x, player.z) - dist(b.x, b.z, player.x, player.z)))
        .slice(0, ramSlots - currentRam);
      let ids: number[] = [];
      for (const c of candidates) {
        // prefer heavy metal for ram duty
        if (c.type === 'TRUCK' || c.type === 'SUV' || this.heat >= 4 || dist(c.x, c.z, player.x, player.z) < 120) {
          c.role = 'RAM';
          c.ramT = RAM.burstTime;
          ids.push(c.id);
        }
      }
      if (ids.length > 0) {
        this.chatter(`UNITS ${ids.slice(0, 3).join(', ')}: HEAVY CONTACT AUTHORIZED. RAM THE SUSPECT.`);
      }
    }
    void time;
  }

  // ------------------------------------------------------------------
  // anti pile-up: when the runner is pinned and healthy, most units fall
  // back to a holding ring so the capture reads as a coordinated cordon,
  // not an instant demolition pile
  // ------------------------------------------------------------------
  private runAntiPileUp(player: PlayerCar, time: number): void {
    void time;
    let nearCars = 0;
    for (const p of this.police) {
      if (!p.active || p.state !== 'DRIVE' || p.hidden) continue;
      if (dist(p.x, p.z, player.x, player.z) < HOLDOFF.pinnedRadius) nearCars++;
    }
    const pinned = player.speed < HOLDOFF.pinnedSpeed && nearCars >= HOLDOFF.pinnedCars && player.health > 35;
    this.pinnedT = pinned ? this.pinnedT + 0.9 : Math.max(0, this.pinnedT - 0.9);
    if (this.pinnedT > HOLDOFF.pinnedTime) {
      this.pinnedT = 0;
      this.holdOffT = HOLDOFF.holdSeconds;
      this.events.push({ t: 'holdoff' });
      this.chatter('HOLD THE PERIMETER. BACK OFF AND SEAL THE BLOCK. DO NOT PILE ON HIM.');
      for (const p of this.police) {
        if (!p.active || p.state !== 'DRIVE') continue;
        if (p.role === 'RAM' || p.role === 'PIT' || p.role === 'BOX') continue;
        if (dist(p.x, p.z, player.x, player.z) < 45) p.holdOffT = HOLDOFF.holdSeconds;
      }
    }
    if (player.speed > 8) this.holdOffT = 0;
    if (this.holdOffT > 0) this.holdOffT -= 0.9;
  }

  // ------------------------------------------------------------------
  // per-intersection route memory: where the runner actually turns
  // ------------------------------------------------------------------
  private recordRoute(player: PlayerCar, city: City): void {
    const vx = player.vx, vz = player.vz;
    if (Math.hypot(vx, vz) < 4) return; // only meaningful travel
    const node = city.graph.nearestNode(player.x, player.z);
    const dirIdx = Math.abs(vx) > Math.abs(vz) ? (vx > 0 ? 0 : 1) : (vz > 0 ? 2 : 3);
    let mem = this.routeMem.get(node);
    if (!mem) {
      if (this.routeMem.size >= ROUTE_MEM.maxNodes) {
        // evict the stalest entry
        let oldest: number | null = null;
        let minW = Infinity;
        for (const [k, m] of this.routeMem) {
          const w = m[0] + m[1] + m[2] + m[3];
          if (w < minW) { minW = w; oldest = k; }
        }
        if (oldest !== null) this.routeMem.delete(oldest);
      }
      mem = [0, 0, 0, 0];
      this.routeMem.set(node, mem);
    }
    for (let i = 0; i < 4; i++) mem[i] *= ROUTE_MEM.decay;
    mem[dirIdx] = Math.min(24, mem[dirIdx] + 1);
  }

  // walk the player's probable path along the real persistent road graph,
  // biased by velocity direction and recorded habits at each intersection
  private predictNode(player: PlayerCar, city: City, minD: number, maxD: number): { x: number; z: number; axis: number } {
    const g = city.graph;
    let curId = g.nearestNode(player.x, player.z);
    let vx = player.vx, vz = player.vz;
    if (Math.hypot(vx, vz) < 3) { vx = Math.sin(player.heading); vz = Math.cos(player.heading); }
    const vLen = Math.hypot(vx, vz) || 1;
    let dirX = vx / vLen, dirZ = vz / vLen;
    let walked = 0;
    let learned = false;
    let lastDx = dirX, lastDz = dirZ;

    for (let step = 0; step < 8 && walked < minD; step++) {
      const nd = g.nodes[curId];
      if (!nd || nd.neighbors.length === 0) break;
      const mem = this.routeMem.get(curId);
      let bestId = -1;
      let bestScore = -Infinity;
      let bestLearned = false;
      let bestDx = dirX, bestDz = dirZ;

      for (let i = 0; i < nd.neighbors.length; i++) {
        const nbId = nd.neighbors[i];
        const nb = g.nodes[nbId];
        const dx = nb.x - nd.x, dz = nb.z - nd.z;
        const d = Math.hypot(dx, dz) || 1;
        const ux = dx / d, uz = dz / d;
        const align = ux * dirX + uz * dirZ;
        if (align < -0.35) continue; // don't turn backward
        let score = align * 1.4 + Math.random() * 0.22;
        let memW = 0;
        if (mem) {
          const dirIdx = Math.abs(ux) > Math.abs(uz) ? (ux > 0 ? 0 : 1) : (uz > 0 ? 2 : 3);
          memW = mem[dirIdx];
          score += ROUTE_MEM.weight * (memW / 4);
        }
        if (score > bestScore) {
          bestScore = score;
          bestId = nbId;
          bestLearned = memW >= 2 && align < 0.5;
          bestDx = ux; bestDz = uz;
        }
      }
      if (bestId === -1) break;
      const nextNd = g.nodes[bestId];
      walked += Math.hypot(nextNd.x - nd.x, nextNd.z - nd.z);
      curId = bestId;
      dirX = bestDx; dirZ = bestDz;
      lastDx = bestDx; lastDz = bestDz;
      if (bestLearned) learned = true;
    }

    if (learned) this.stats.routesLearned++;
    void maxD;
    const out = g.nodes[curId] ?? { x: player.x, z: player.z };
    const axis = Math.abs(lastDx) >= Math.abs(lastDz) ? 0 : 1;
    return { x: out.x, z: out.z, axis };
  }

  // ------------------------------------------------------------------
  // rolling roadblock: a moving wall on the predicted line
  // ------------------------------------------------------------------
  private deployRollingBlock(player: PlayerCar, city: City): void {
    if (player.speed < 14) return; // walls only matter against a moving runner
    const pred = this.predictNode(player, city, ROLLBLOCK.spawnMin, ROLLBLOCK.spawnMax);
    const alongX = pred.axis === 0;
    const travelSign = alongX ? (player.vx >= 0 ? 1 : -1) : (player.vz >= 0 ? 1 : -1);
    const wallHeading = alongX ? (travelSign > 0 ? Math.PI / 2 : -Math.PI / 2) : (travelSign > 0 ? 0 : Math.PI);
    for (let layer = 0; layer < ROLLBLOCK.layers; layer++) {
      for (let i = 0; i < ROLLBLOCK.units; i++) {
        const lateral = (i - (ROLLBLOCK.units - 1) / 2) * ROLLBLOCK.spread;
        const deep = layer * ROLLBLOCK.layerGap * travelSign; // further down the runner's line
        const bx = alongX ? pred.x + deep : pred.x + lateral;
        const bz = alongX ? pred.z + lateral : pred.z + deep;
        const type = (this.heat >= 5 && i === 1) ? 'SUV' : 'SEDAN';
        const p = this.acquire(type, clampWorld(bx), clampWorld(bz), wallHeading, 'ROLLBLOCK');
        if (p) {
          p.state = 'DRIVE';
          p.stateT = 0;
          p.wallLane = lateral;
          p.wallLead = dist(bx, bz, player.x, player.z);
          p.wallT = 0;
          p.speed = Math.max(10, player.speed * ROLLBLOCK.speedMul);
          p.vx = Math.sin(wallHeading) * p.speed;
          p.vz = Math.cos(wallHeading) * p.speed;
        }
      }
    }
    this.events.push({ t: 'rollingblock' });
    this.chatter('ROLLING ROADBLOCK FORMING ON HIS LINE. SLOW HIM DOWN NOW.');
  }

  // ------------------------------------------------------------------
  // undercover: an unmarked unit breaks cover beside the runner
  // ------------------------------------------------------------------
  flipUndercover(x: number, z: number, heading: number): void {
    const p = this.acquire('SEDAN', clampWorld(x), clampWorld(z), heading, 'CHASE');
    if (p) {
      p.state = 'DRIVE';
      p.speed = 14;
      p.vx = Math.sin(heading) * 14;
      p.vz = Math.cos(heading) * 14;
      p.top = POLICE_TYPES.SEDAN.top * 1.06; // tuned interceptors
    }
    this.events.push({ t: 'undercover' });
    this.chatter('UNDERCOVER UNIT IN CONTACT. LIGHTS ON. DO NOT LOSE HIM.');
  }

  private deployBoxIn(player: PlayerCar): void {
    const near = this.police
      .filter(p => p.active && p.state === 'DRIVE' && p.role !== 'BLOCK' && !p.hidden
        && dist(p.x, p.z, player.x, player.z) < 120)
      .sort((a, b) => dist(a.x, a.z, player.x, player.z) - dist(b.x, b.z, player.x, player.z))
      .slice(0, BOX.units);
    if (near.length < 4) return;
    this.boxing = true;
    const base = headingOf(player.vx, player.vz);
    for (let i = 0; i < near.length; i++) {
      const p = near[i];
      p.role = 'BOX';
      p.boxSlot = i;
      p.slotAngle = base + (i / near.length) * Math.PI * 2 + rand(-0.12, 0.12);
      p.pathT = 0;
      p.pitT = Math.max(p.pitT, 2);
    }
    this.events.push({ t: 'box' });
    this.chatter('HE IS STOPPING. BOX HIM IN — SEAL EVERY EXIT.');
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
    this.targetCount = Math.round(cur.min + (cur.max - cur.min) * t);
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
  // Rhino head-on armored charge (Heat 4+)
  // ------------------------------------------------------------------
  deployRhinoCharge(player: PlayerCar, city: City): number {
    const pred = this.predictNode(player, city, RHINO.spawnDist - 30, RHINO.spawnDist + 30);
    const alongX = pred.axis === 0;
    const travelSign = alongX ? (player.vx >= 0 ? 1 : -1) : (player.vz >= 0 ? 1 : -1);
    const headOnHeading = alongX
      ? (travelSign > 0 ? -Math.PI / 2 : Math.PI / 2)
      : (travelSign > 0 ? Math.PI : 0);
    const count = this.heat >= 5 ? 3 : RHINO.units;
    let spawned = 0;
    for (let i = 0; i < count; i++) {
      const lateral = (i - (count - 1) / 2) * 5.2;
      const bx = alongX ? pred.x : pred.x + lateral;
      const bz = alongX ? pred.z + lateral : pred.z;
      const p = this.acquire('TRUCK', clampWorld(bx), clampWorld(bz), headOnHeading, 'RHINO');
      if (p) {
        p.state = 'DRIVE';
        p.top = RHINO.chargeSpeed;
        p.speed = 34;
        p.vx = Math.sin(headOnHeading) * 34;
        p.vz = Math.cos(headOnHeading) * 34;
        spawned++;
      }
    }
    if (spawned > 0) {
      this.events.push({ t: 'rhino' });
      this.chatter('RHINO ARMORED SQUADRON CHARGING HEAD-ON! CLEAR THE LANE!');
    }
    return spawned;
  }

  // ------------------------------------------------------------------
  // Apex elite hyper-interceptor squad (Heat 5+)
  // ------------------------------------------------------------------
  private deployApexSquad(player: PlayerCar, city: City): void {
    const pv = Math.abs(player.speed) > 4 ? headingOf(player.vx, player.vz) : player.heading;
    for (const side of [-0.45, 0.45]) {
      const node = this.nodeAround(player.x, player.z, pv + side, 160, 240, 0.28, city);
      const head = headingOf(player.x - node.x, player.z - node.z);
      const p = this.acquire('SUPER', clampWorld(node.x), clampWorld(node.z), head, 'INTERCEPT');
      if (p) {
        p.state = 'DRIVE';
        p.top = POLICE_TYPES.SUPER.top * 1.06;
        p.skill = 0.96;
        p.speed = 46;
        p.vx = Math.sin(head) * 46;
        p.vz = Math.cos(head) * 46;
      }
    }
    this.events.push({ t: 'apex' });
    this.chatter('APEX HYPER-INTERCEPTORS AUTHORIZED. NO ONE OUTRUNS THEM.');
  }

  // ------------------------------------------------------------------
  // Heat 6 orbital / heli EMP strike zones
  // ------------------------------------------------------------------
  deployStrikeZone(player: PlayerCar): StrikeZone {
    const tx = clampWorld(player.x + player.vx * 1.25);
    const tz = clampWorld(player.z + player.vz * 1.25);
    const z: StrikeZone = {
      active: true, x: tx, z: tz,
      t: STRIKE.delay, maxT: STRIKE.delay,
      radius: STRIKE.radius,
    };
    this.strikes.push(z);
    if (this.strikes.length > 4) {
      const dead = this.strikes.findIndex(s => !s.active);
      if (dead !== -1) this.strikes.splice(dead, 1);
    }
    this.events.push({ t: 'strike_warn', x: tx, z: tz });
    this.chatter('AIR ONE LOCKED TARGET CORRIDOR — ORBITAL EMP STRIKE INBOUND!');
    return z;
  }

  updateStrikes(dt: number, player: PlayerCar): void {
    for (let i = this.strikes.length - 1; i >= 0; i--) {
      const s = this.strikes[i];
      if (!s.active) { this.strikes.splice(i, 1); continue; }
      s.t -= dt;
      if (s.t <= 0) {
        s.active = false;
        const dp = dist(player.x, player.z, s.x, s.z);
        const hitPlayer = dp < s.radius && player.y < 3.5;
        if (hitPlayer) {
          player.applyDamage(STRIKE.damage);
          player.tireShredT = Math.max(player.tireShredT, STRIKE.shredTime);
          const nx = (player.x - s.x) / Math.max(0.5, dp);
          const nz = (player.z - s.z) / Math.max(0.5, dp);
          player.vx += nx * 12;
          player.vz += nz * 12;
        }
        const dodged = !hitPlayer && dp < STRIKE.dodgeRadius;
        let copsWrecked = 0;
        for (const p of this.police) {
          if (!p.active || p.state === 'GONE' || p.state === 'WRECK' || p.hidden) continue;
          if (dist(p.x, p.z, s.x, s.z) <= s.radius) {
            this.wreck(p, false, this.fx, true);
            copsWrecked++;
          }
        }
        this.events.push({ t: 'strike_boom', x: s.x, z: s.z, hitPlayer, dodged, copsWrecked });
        this.strikes.splice(i, 1);
      }
    }
  }

  // ------------------------------------------------------------------
  // radio chatter: every tactic talks like a real pursuit
  // ------------------------------------------------------------------
  private chatter(text: string): void {
    this.events.push({ t: 'dispatch', text });
  }

  private chatterFlavor(player: PlayerCar, city: City): void {
    const sector = city.districtAt(player.x, player.z).name;
    const lines = [
      `SUSPECT ${player.speed > 40 ? 'STILL AT SPEED' : 'SLOWING DOWN'} — ${Math.round(player.speed * 3.6)} KM/H.`,
      `AIR ONE HAS THE EYE ON HIM. DO NOT LOSE THE LIGHT.`,
      `HE IS DRIVING LIKE A MAN WHO KNOWS THIS ENDS BADLY.`,
      `ALL UNITS MAINTAIN. WEAR HIM DOWN. HE CANNOT RUN FOREVER.`,
      `SUSPECT ENTERING ${sector}. CONVERGE ON HIS LINE.`,
      `DISPATCH: BACKUP UNITS STAGING THREE BLOCKS OUT OF ${sector}.`,
    ];
    this.chatter(choice(lines));
  }

  // ------------------------------------------------------------------
  private pickType(): PoliceType {
    const h = this.heat;
    // Clear escalating police hierarchy:
    // Heat 1: Low-level Beat Sedans + SWAT SUVs + Agile Scout Bikes
    // Heat 2: Smart Interceptors & more Heavy SUVs join the chase
    // Heat 3+: Heavy 6x6 Rhino Juggernauts & Elite Cyber-Apex Supercars enter the pursuit!
    const weights: [PoliceType, number][] = [
      ['SEDAN',       h >= 4 ? 0.55 : h >= 2 ? 0.78 : 1.05],
      ['SUV',         h >= 3 ? 0.80 : h >= 2 ? 0.68 : 0.44],
      ['BIKE',        h >= 3 ? 0.44 : 0.46],
      ['INTERCEPTOR', h >= 3 ? 0.82 : h >= 2 ? 0.65 : 0.22],
      ['TRUCK',       h >= 4 ? 0.36 : h >= 3 ? 0.28 : h >= 2 ? 0.14 : 0.05],
      ['SUPER',       h >= 5 ? 0.46 : h >= 4 ? 0.34 : h >= 3 ? 0.16 : 0],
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
    p.thinkT = rand(0, 0.1);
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
    p.laneOffset = laneFor(p.id);
    p.laneT = rand(3, 8);
    p.pitSide = Math.random() < 0.5 ? 1 : -1;
    p.pitPhase = 'DONE';
    p.pitT = -rand(1, 6);
    p.ramT = 0;
    p.boxSlot = 0;
    // Tier-differentiated AI intelligence: low-level beat cruisers vs smart interceptors vs genius Apex hypercars!
    const [sMin, sMax]: [number, number] =
      t === 'SUPER'       ? [0.92, 0.99] :
      t === 'INTERCEPTOR' ? [0.78, 0.91] :
      t === 'BIKE'        ? [0.66, 0.82] :
      t === 'TRUCK'       ? [0.54, 0.70] :
      t === 'SUV'         ? [0.50, 0.68] :
                            [0.22, 0.40];
    p.skill = clamp(sMin + Math.random() * (sMax - sMin) + (this.heat - 1) * 0.02, 0.20, 0.99);
    p.spinT = 0;
    p.wallLane = 0;
    p.wallLead = 0;
    p.wallT = 0;
    p.holdOffT = 0;
    p.recoilT = 0;
    p.lastPlayerHitT = 0;
    p.lastHitKind = 'SLAM';
    p.pincerSide = Math.random() < 0.5 ? 1 : -1;
    p.empLockT = 0;
    p.empLockCd = rand(2, 6);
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
      laneOffset: 0, laneT: 5,
      pitSide: 1, pitPhase: 'DONE', pitT: 0,
      ramT: 0, boxSlot: 0,
      skill: 0.5, spinT: 0,
      wallLane: 0, wallLead: 0, wallT: 0, holdOffT: 0, recoilT: 0,
      lastPlayerHitT: 0, lastHitKind: 'SLAM',
      pincerSide: 1, empLockT: 0, empLockCd: 3,
    };
  }

  // ------------------------------------------------------------------
  // Sample a valid drivable road point around a target using the real interconnected road graph
  // (guarantees police never spawn inside buildings or water across the 6x6 km city).
  private nodeAround(px: number, pz: number, ang: number, minD: number, maxD: number, spread = 0.6, city?: City): { x: number; z: number; heading?: number } {
    if (city) {
      return city.graph.roadPointAround(px, pz, ang, minD, maxD, spread);
    }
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
      if (roll < 0.45) {
        mode = 'ahead';
        ang = (Math.random() < 0.55 ? pv : biasedDir);
        minD = 200; maxD = 420;
      } else if (roll < 0.7) {
        mode = 'behind';
        ang = pv + Math.PI;
        minD = 170; maxD = 340;
      } else {
        mode = 'side';
        ang = pv + (Math.random() < 0.5 ? 1 : -1) * Math.PI / 2;
        minD = 160; maxD = 320;
      }
      const node = this.nodeAround(player.x, player.z, ang, minD, maxD, mode === 'ahead' ? 0.5 : 0.8, city);
      const nx = node.x, nz = node.z;
      if (dist(nx, nz, player.x, player.z) < 130) continue;

      const roadH = node.heading !== undefined ? node.heading : city.graph.roadHeadingAt(nx, nz);
      // Orient convoy toward the player along the road tangent
      const toPx = player.x - nx, toPz = player.z - nz;
      const dotF = Math.sin(roadH) * toPx + Math.cos(roadH) * toPz;
      const head = dotF >= 0 ? roadH : roadH + Math.PI;
      const convoy = Math.min(randInt(3, 5), n - spawned);
      for (let i = 0; i < convoy; i++) {
        const off = -i * 9;
        const rawX = nx + Math.sin(head) * off;
        const rawZ = nz + Math.cos(head) * off;
        const snapped = city.graph.snap(clampWorld(rawX), clampWorld(rawZ));
        const role: PoliceEnt['role'] = mode === 'ahead' ? 'INTERCEPT' : 'CHASE';
        const px = clampWorld(snapped.x), pz = clampWorld(snapped.z);
        const unit = this.acquire(this.pickType(), px, pz, head, role);
        if (unit) unit.y = city.groundHeightAt(px, pz);
        spawned++;
      }
    }
    void isReinforcement;
  }

  // place a spike strip on the player's predicted corridor (no wall of cars)
  private deploySpikeTrap(player: PlayerCar, city: City): void {
    const pred = this.predictNode(player, city, 150, 280);
    const nx = pred.x, nz = pred.z;
    if (dist(nx, nz, player.x, player.z) < 120) return;
    const alongX = pred.axis === 0; // road travels along x
    this.placeSpike(nx, nz, alongX);
    this.chatter('SPIKE STRIP DEPLOYED ON HIS LINE. WATCH YOUR TIRES.');
  }

  private placeSpike(x: number, z: number, roadAlongX: boolean): SpikeStrip | null {
    const mesh = this.meshes.allocSpikeSlot();
    if (mesh === -1) return null;
    const s: SpikeStrip = {
      active: true, x, z,
      heading: roadAlongX ? 0 : Math.PI / 2,
      len: 24,
      life: SPIKE.life,
      mesh,
    };
    this.spikes.push(s);
    if (this.spikes.length > MAX_SPIKES) {
      const dead = this.spikes.findIndex(dd => !dd.active);
      if (dead !== -1) {
        this.meshes.freeSpikeSlot(this.spikes[dead].mesh);
        this.spikes.splice(dead, 1);
      }
    }
    return s;
  }

  private updateSpikes(dt: number, player: PlayerCar, running: boolean): void {
    for (const s of this.spikes) {
      if (!s.active) continue;
      s.life -= dt;
      if (s.life <= 0) { s.active = false; continue; }
      if (!running) continue;
      // player crossing test (strip spans the road; approach axis is travel)
      const dx = player.x - s.x, dz = player.z - s.z;
      const alongTravel = s.heading === 0 ? dx : dz;  // along the road (travel axis)
      const across = s.heading === 0 ? dz : dx;        // across the road (strip axis)
      if (Math.abs(alongTravel) < 1.15 && Math.abs(across) < s.len / 2 && !player.airborne) {
        // HIT — tires shredded
        s.active = false;
        player.applyDamage(SPIKE.damage);
        player.tireShredT = SPIKE.shredTime;
        this.events.push({ t: 'spike', x: player.x, z: player.z });
        this.chatter('DIRECT HIT ON THE SPIKES. HIS TIRES ARE GONE.');
      }
    }
    // prune dead strips
    for (let i = this.spikes.length - 1; i >= 0; i--) {
      if (!this.spikes[i].active) {
        this.meshes.freeSpikeSlot(this.spikes[i].mesh);
        this.spikes.splice(i, 1);
      }
    }
  }

  // ------------------------------------------------------------------
  // SWAT Gap-Bait Roadblocks spanning our 25m wide avenues:
  // Heavy SUV/TRUCK anchors + ONE classic NFS weak/gap lane to thread at 300 km/h!
  // ------------------------------------------------------------------
  private spawnRoadblock(player: PlayerCar, city: City): void {
    const pred = this.predictNode(player, city, 220, 380);
    const nx = pred.x, nz = pred.z;
    if (dist(nx, nz, player.x, player.z) < 170) return;
    {
      const alongX = pred.axis === 0;
      const slots = 6;
      // Pick one classic NFS gap-bait slot (open spike-guarded lane or weak SEDAN tail)
      const gapIdx = randInt(1, slots - 2);
      const leaveOpenGap = this.heat < 5 || Math.random() < 0.55;
      for (let i = 0; i < slots; i++) {
        if (leaveOpenGap && i === gapIdx) continue;
        const off = -11.0 + i * (22.0 / (slots - 1));
        const bx = alongX ? nx : nx + off;
        const bz = alongX ? nz + off : nz;
        const bh = alongX ? 0 : Math.PI / 2;
        let type: PoliceType = 'SEDAN';
        if (i !== gapIdx) {
          if (this.heat >= 5 && (i === 0 || i === slots - 1)) type = 'TRUCK';
          else if (this.heat >= 3) type = 'SUV';
        }
        const p = this.acquire(type, clampWorld(bx), clampWorld(bz), bh, 'BLOCK');
        if (p) {
          p.blockX = bx; p.blockZ = bz; p.blockHeading = bh;
          p.y = city.groundHeightAt(bx, bz);
          p.vx = 0; p.vz = 0;
          p.state = 'DRIVE';
        }
      }
      // Spike strip guarding the roadblock approach (Heat 3+)
      if (this.heat >= 3) {
        const approachSign = alongX ? Math.sign(player.x - nx || 1) : Math.sign(player.z - nz || 1);
        const sx = alongX ? nx + approachSign * 14 : nx;
        const sz = alongX ? nz : nz + approachSign * 14;
        this.placeSpike(sx, sz, alongX);
        this.chatter('ROADBLOCK ESTABLISHED AHEAD. SPIKES OUT FRONT.');
      }
      this.events.push({ t: 'roadblock' });
    }
  }

  private spawnAmbush(player: PlayerCar, city: City): void {
    const pred = this.predictNode(player, city, 180, 340);
    const nx = pred.x, nz = pred.z;
    if (dist(nx, nz, player.x, player.z) < 140) return;
    {
      const roadH = pred.axis === 0 ? 0 : Math.PI / 2;
      const alongX = pred.axis === 0;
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

  // ------------------------------------------------------------------
  private spawnHeli(player: PlayerCar): void {
    if (this.helis.length < 2) {
      this.helis.push({ x: player.x + 60, z: player.z + 60, y: 18, tx: player.x, tz: player.z, rotor: 0, active: true });
    } else {
      const h = this.helis.find(hh => !hh.active);
      if (h) { h.active = true; h.x = player.x + 60; h.z = player.z + 60; h.y = 18; }
    }
  }

  // ------------------------------------------------------------------
  // NFS Cruiser Tailgate EMP Targeting Laser Lock-On (Heat 4+)
  // Break lock by jumping, sharp drifting, outrunning, or slamming the cop!
  // ------------------------------------------------------------------
  private updateCopEmp(dt: number, player: PlayerCar): void {
    this.activeEmpBeams.length = 0;
    if (this.heat < COP_EMP.deployHeat || this.blind || player.wrecked) {
      for (const p of this.police) p.empLockT = 0;
      return;
    }
    const maxLocks = this.heat >= 6 ? 2 : 1;
    let activeLocks = 0;
    const sharpEvade = player.airborne || Math.abs(player.driftAngle) > 0.42 || player.overdriveActive || player.revivalArmorT > 0;

    for (const p of this.police) {
      if (!p.active || p.state !== 'DRIVE' || p.hidden) { p.empLockT = 0; continue; }
      const canEmp = p.type === 'INTERCEPTOR' || p.type === 'SUPER';
      if (!canEmp || p.empLockCd > 0) { p.empLockT = 0; continue; }

      const d = dist(p.x, p.z, player.x, player.z);
      const inRange = d > 6 && d <= COP_EMP.range && Math.abs(p.y - player.y) < 4.5 && !sharpEvade;
      if (inRange && (p.empLockT > 0 || activeLocks < maxLocks)) {
        activeLocks++;
        p.empLockT += dt;
        const prog = clamp(p.empLockT / COP_EMP.lockTime, 0, 1);
        this.activeEmpBeams.push({
          sx: p.x + Math.sin(p.heading) * 2.2, sy: p.y, sz: p.z + Math.cos(p.heading) * 2.2,
          tx: player.x, ty: player.y, tz: player.z, prog,
        });
        if (p.empLockT >= COP_EMP.lockTime) {
          p.empLockT = 0;
          p.empLockCd = COP_EMP.cooldown;
          // EMP zap hits the suspect!
          player.vx *= COP_EMP.speedMul;
          player.vz *= COP_EMP.speedMul;
          player.applyDamage(6);
          this.fx.spawnSpark(player.x, player.y + 0.9, player.z, 34, 6, 15, false);
          this.fx.spawnFlash(player.x, player.y + 1.0, player.z, 9);
          this.events.push({ t: 'cop_emp_hit', x: player.x, z: player.z });
        }
      } else {
        p.empLockT = Math.max(0, p.empLockT - dt * 2.4);
      }
    }
  }

  private updateHelis(dt: number, player: PlayerCar, time: number, city: City): void {
    // Heat 3+ Helicopter Low-Pass Rotor-Wash Dust & Air-Dropped Spike Strip!
    if (this.heat >= 3 && !this.blind && player.speed > 18 && this.helis.some(h => h.active)) {
      if (this.heliSwoopActiveT > 0) {
        this.heliSwoopActiveT = Math.max(0, this.heliSwoopActiveT - dt);
      } else {
        this.heliSwoopT -= dt;
        if (this.heliSwoopT <= 0) {
          this.heliSwoopT = rand(18, 26);
          this.heliSwoopActiveT = 3.2;
          // Air-drop a live spike strip cleanly ahead of the player on their current avenue
          const aheadX = clampWorld(player.x + player.vx * 2.1);
          const aheadZ = clampWorld(player.z + player.vz * 2.1);
          const snapped = city.graph.snap(aheadX, aheadZ);
          if (city.groundHeightAt(snapped.x, snapped.z) < 0.5 && dist(snapped.x, snapped.z, player.x, player.z) > 48) {
            const alongX = city.graph.roadHeadingAt(snapped.x, snapped.z) !== 0;
            if (this.placeSpike(snapped.x, snapped.z, alongX)) {
              this.events.push({ t: 'heli_spike', x: snapped.x, z: snapped.z });
            }
          }
        }
      }
    }

    for (let hi = 0; hi < this.helis.length; hi++) {
      const h = this.helis[hi];
      if (!h.active) continue;
      const swooping = hi === 0 && this.heliSwoopActiveT > 0 && !this.blind;
      // blind: hover over the last exposed position instead of the runner
      const bx = this.blind ? this.lastKnownX : player.x;
      const bz = this.blind ? this.lastKnownZ : player.z;
      const bvx = this.blind ? 0 : player.vx;
      const bvz = this.blind ? 0 : player.vz;
      const leadMul = swooping ? 1.55 : 0.9;
      const tx = bx + bvx * leadMul + Math.sin(time * 0.5 + hi) * (swooping ? 3 : 8);
      const tz = bz + bvz * leadMul + Math.cos(time * 0.4 + hi) * (swooping ? 3 : 8);
      h.tx = tx; h.tz = tz;
      h.x += (tx - h.x) * Math.min(1, (swooping ? 2.8 : 1.6) * dt);
      h.z += (tz - h.z) * Math.min(1, (swooping ? 2.8 : 1.6) * dt);
      const targetY = (swooping ? 7.8 : 16.0) + Math.max(0, player.y * 0.85) + Math.sin(time * 0.8 + hi) * 1.1;
      h.y += (targetY - h.y) * Math.min(1, 3.2 * dt);
      h.rotor += dt * 26;
      if (swooping && Math.random() < 0.65) {
        this.fx.spawnRotorDust(h.x, h.z);
      }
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
  wreck(p: PoliceEnt, byPlayer: boolean, fx: Effects, silent = false): void {
    if (p.state === 'WRECK' || p.state === 'GONE') return;
    p.state = 'WRECK';
    p.stateT = 6;
    p.hidden = false;
    p.wreckSpin = rand(-3, 3);
    p.vx *= 0.5; p.vz *= 0.5;
    fx.explosion(p.x, 0.6, p.z, p.type === 'TRUCK' || p.type === 'SUV');
    this.stats.totalWrecked++;
    if (byPlayer && !silent) {
      this.events.push({ t: 'takedown', x: p.x, z: p.z, kind: p.lastHitKind });
    }
    if (!silent) {
      this.events.push({ t: 'wreck', x: p.x, z: p.z, byPlayer });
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

// deterministic pursuit lane per unit id (kept in sync with PoliceAI)
function laneFor(id: number): number {
  const m = (id * 2654435761) % 1000 / 1000;
  const lane = Math.floor(m * 3) - 1;
  return lane * 3.4;
}
