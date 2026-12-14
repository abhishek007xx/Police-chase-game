// The AI Director — the police command center.
// Escalation, spawn scheduling, and the STOP-THE-SUSPECT playbook:
// PIT maneuver orders, heavy-ram assignments, coordinated box-ins,
// roadblocks with spike strips, ambushes, intercept cut-offs, helicopter
// and drone support, and dispatch radio chatter. All coordination flows
// through here; every unit still drives itself for real.

import {
  HEAT_TIERS, POLICE_TYPES, MAX_POLICE_HARD_CAP, WALL, PITCH,
  PIT, PINCER, COP_EMP, REVIVAL, RAM, BOX, SPIKE, ROLLBLOCK, LOS, ROUTE_MEM, HOLDOFF,
  EVADE, BREAKER, EMP, OVERDRIVE, RHINO, STRIKE, TETHER, HELI_SWAT,
} from '../core/Config';
import { SpatialHash } from '../utils/SpatialHash';
import { rand, randInt, clamp, dist, choice, headingOf, wrapAngle } from '../utils/math';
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
  activeTethers: { copId: number; sx: number; sy: number; sz: number; tx: number; ty: number; tz: number; tension: number }[] = [];
  private tetherGlobalCd = 6;
  private prevPlayerHeading = 0;
  private frameDeltaHeading = 0;
  private swatYawAcc = 0;
  private swatNitroAcc = 0;
  swatEjectAnim = { active: false, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, t: 0 };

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
    this.activeTethers.length = 0;
    this.tetherGlobalCd = 6;
    this.swatYawAcc = 0;
    this.swatNitroAcc = 0;
    this.swatEjectAnim.active = false;
    this.stats = { activeCount: 0, wreckedCount: 0, maxSimultaneous: 0, totalWrecked: 0, boxesEscaped: 0, routesLearned: 0, blindTime: 0, evades: 0, breakers: 0 };
    this.events.length = 0;
  }

  // ------------------------------------------------------------------
  // Anti pop-in guard: NEVER materialize police inside the player's
  // forward view cone closer than minFrontDist (deep beyond fog mist!).
  // ------------------------------------------------------------------
  private isSafeFromFrontPop(x: number, z: number, player: PlayerCar, minFrontDist = 355, minAnyDist = 135): boolean {
    const dx = x - player.x;
    const dz = z - player.z;
    const d = Math.hypot(dx, dz);
    if (d < minAnyDist) return false;
    const spd = Math.hypot(player.vx, player.vz);
    const fx = spd > 4 ? player.vx / spd : Math.sin(player.heading);
    const fz = spd > 4 ? player.vz / spd : Math.cos(player.heading);
    const fwdDot = (dx * fx + dz * fz) / d;
    // Inside forward ~155 deg field of view -> must be far beyond mist horizon!
    if (fwdDot > 0.16 && d < minFrontDist) return false;
    // Also check car nose heading directly in case player is mid-drift
    const hDot = (dx * Math.sin(player.heading) + dz * Math.cos(player.heading)) / d;
    if (hDot > 0.18 && d < minFrontDist) return false;
    return true;
  }

  // Break all active grappling cables & eject any roof SWAT trooper (EMP / Overdrive / Revival)
  clearPlayerHazards(player: PlayerCar, awardSnap = false): void {
    for (const p of this.police) {
      if (p.tethered) {
        p.tethered = false;
        p.tetherT = 0;
        p.tetherSnapProg = 0;
        p.tetherCd = TETHER.cooldown;
        p.state = 'STAGGER';
        p.stateT = Math.max(p.stateT, 1.5);
        this.fx.spawnSpark(p.x, p.y + 0.9, p.z, 22, 4, 10, false);
        if (awardSnap) this.events.push({ t: 'tether_snap', x: player.x, z: player.z });
      }
    }
    this.activeTethers.length = 0;
    player.tetherCount = 0;
    player.tetherDragMul = 1;
    if (player.roofSwat > 0) {
      this.ejectRoofSwat(player, true);
    }
    for (const h of this.helis) {
      if (h.rappelState === 'DESCEND') {
        h.rappelState = 'IDLE';
        h.rappelT = 0;
        h.rappelCd = HELI_SWAT.cooldown * 0.7;
      }
    }
  }

  ejectRoofSwat(player: PlayerCar, dramatic = true): void {
    if (player.roofSwat <= 0) return;
    player.roofSwat = 0;
    player.roofSwatShake = 0;
    this.swatYawAcc = 0;
    this.swatNitroAcc = 0;
    if (dramatic) {
      const side = Math.random() < 0.5 ? 1 : -1;
      const fx = Math.sin(player.heading), fz = Math.cos(player.heading);
      const lx = fz, lz = -fx;
      this.swatEjectAnim.active = true;
      this.swatEjectAnim.x = player.x;
      this.swatEjectAnim.y = player.y + 1.65;
      this.swatEjectAnim.z = player.z;
      this.swatEjectAnim.vx = player.vx * 0.35 + lx * side * 12 - fx * 6;
      this.swatEjectAnim.vy = 9.5;
      this.swatEjectAnim.vz = player.vz * 0.35 + lz * side * 12 - fz * 6;
      this.swatEjectAnim.t = 1.4;
      this.fx.spawnSpark(player.x, player.y + 1.5, player.z, 24, 5, 11, false);
      this.events.push({ t: 'swat_ejected', x: player.x, z: player.z });
      this.chatter('AIR ONE: TROOPER THROWN OFF SUSPECT ROOF! REGROUPING!');
    }
    for (const h of this.helis) {
      if (h.rappelState === 'LANDED') {
        h.rappelState = 'IDLE';
        h.rappelT = 0;
        h.rappelCd = HELI_SWAT.cooldown;
      }
    }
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
      // Deploy Air Support earlier (Heat 2 everywhere, or Heat 1 in Lockdown/Waterfront) so chopper action shines!
      const heliMinHeat = distId === 'waterfront' || distId === 'lockdown' ? 1 : 2;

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

      // ---- Police Grappling Tether Cables ("Rassi" Mechanic) ----
      this.updateTethers(dt, player, time);

      // ---- Roof SWAT Trooper Cling & Shake-Off Physics ----
      this.updateRoofSwat(dt, player);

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

    if (!this.boxing && this.boxT > 1.1 && player.speed < BOX.slowSpeed && this.heat >= 1) {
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

    // ---- Active Door-to-Door Side-Pin / Dual-Flank PINCER Squeeze (Heat 1+) ----
    if (!this.blind && this.heat >= PINCER.deployHeat && player.speed > 14) {
      const currentPincer = this.police.filter(p => p.active && p.role === 'PINCER');
      const wantPincer = this.heat >= 2 ? 2 : 1;
      if (currentPincer.length < wantPincer) {
        const hasRight = currentPincer.some(c => c.pincerSide > 0);
        const smartRank = (t: PoliceType) => t === 'SUPER' ? 0 : t === 'INTERCEPTOR' ? 1 : t === 'SUV' ? 2 : 3;
        const need = wantPincer - currentPincer.length;
        const cands = this.police
          .filter(p => p.active && p.state === 'DRIVE' && p.role === 'CHASE' && !p.tethered
            && dist(p.x, p.z, player.x, player.z) < 88
            && (p.type === 'INTERCEPTOR' || p.type === 'SUPER' || p.type === 'SUV' || p.type === 'SEDAN'))
          .sort((a, b) => (smartRank(a.type) - smartRank(b.type)) * 45 + (dist(a.x, a.z, player.x, player.z) - dist(b.x, b.z, player.x, player.z)))
          .slice(0, need);
        for (let k = 0; k < cands.length; k++) {
          cands[k].role = 'PINCER';
          cands[k].pincerSide = (k === 0 && !hasRight) ? 1 : -1;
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
    if (!this.isSafeFromFrontPop(pred.x, pred.z, player, 345)) return;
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
    if (near.length < 3) return;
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
    const pred = this.predictNode(player, city, RHINO.spawnDist - 25, RHINO.spawnDist + 45);
    if (!this.isSafeFromFrontPop(pred.x, pred.z, player, 350)) return 0;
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
    // Spawn Apex hyper-interceptors roaring up from BEHIND flanks — never popping in ahead!
    for (const side of [-0.42, 0.42]) {
      const node = this.nodeAround(player.x, player.z, pv + Math.PI + side, 175, 250, 0.28, city);
      if (!this.isSafeFromFrontPop(node.x, node.z, player, 355, 145)) continue;
      const head = headingOf(player.x - node.x, player.z - node.z);
      const p = this.acquire('SUPER', clampWorld(node.x), clampWorld(node.z), head, 'INTERCEPT');
      if (p) {
        p.state = 'DRIVE';
        p.top = POLICE_TYPES.SUPER.top * 1.08;
        p.skill = 0.96;
        p.speed = 56;
        p.vx = Math.sin(head) * 56;
        p.vz = Math.cos(head) * 56;
      }
    }
    this.events.push({ t: 'apex' });
    this.chatter('APEX HYPER-INTERCEPTORS AUTHORIZED. CLOSING FAST FROM REAR!');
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
    p.tethered = false;
    p.tetherT = 0;
    p.tetherCd = rand(2, 7);
    p.tetherSnapProg = 0;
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
      tethered: false, tetherT: 0, tetherCd: 4, tetherSnapProg: 0,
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
      // Zero front pop-in: 55% behind, 30% blind flank cross-streets, only 15% deep horizon ahead (>=380m)!
      if (roll < 0.55) {
        mode = 'behind';
        ang = pv + Math.PI;
        minD = 165; maxD = 300;
      } else if (roll < 0.85) {
        mode = 'side';
        ang = pv + (Math.random() < 0.5 ? 1 : -1) * (Math.PI * 0.62);
        minD = 195; maxD = 330;
      } else {
        mode = 'ahead';
        ang = (Math.random() < 0.55 ? pv : biasedDir);
        minD = 385; maxD = 485;
      }
      const node = this.nodeAround(player.x, player.z, ang, minD, maxD, mode === 'ahead' ? 0.38 : 0.65, city);
      const nx = node.x, nz = node.z;
      if (!this.isSafeFromFrontPop(nx, nz, player, 365, 145)) continue;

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
        const px = clampWorld(snapped.x), pz = clampWorld(snapped.z);
        if (!this.isSafeFromFrontPop(px, pz, player, 355, 135)) continue;
        const role: PoliceEnt['role'] = mode === 'ahead' ? 'INTERCEPT' : 'CHASE';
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
    const pred = this.predictNode(player, city, 365, 455);
    const nx = pred.x, nz = pred.z;
    if (!this.isSafeFromFrontPop(nx, nz, player, 350, 260)) return;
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
    const pred = this.predictNode(player, city, 370, 450);
    const nx = pred.x, nz = pred.z;
    if (!this.isSafeFromFrontPop(nx, nz, player, 355, 240)) return;
    {
      const roadH = pred.axis === 0 ? 0 : Math.PI / 2;
      const alongX = pred.axis === 0;
      const off = 11.5; // parked visibly in side-street shoulders — never hidden/popping in!
      for (let i = 0; i < 2; i++) {
        const bx = alongX ? nx : nx + (i === 0 ? -off : off);
        const bz = alongX ? nz + (i === 0 ? -off : off) : nz;
        const p = this.acquire('INTERCEPTOR', clampWorld(bx), clampWorld(bz), roadH === 0 ? Math.PI / 2 : 0, 'BLOCK', false);
        if (p) {
          p.blockX = bx; p.blockZ = bz; p.blockHeading = p.heading;
          p.y = city.groundHeightAt(bx, bz);
          p.state = 'DRIVE';
        }
      }
      this.events.push({ t: 'ambush' });
    }
  }

  // ------------------------------------------------------------------
  private spawnHeli(player: PlayerCar): void {
    // Enter dramatically from BEHIND & high above so the chopper flies forward into view!
    const behindH = player.heading + Math.PI;
    const sx = clampWorld(player.x + Math.sin(behindH) * 185 + rand(-40, 40));
    const sz = clampWorld(player.z + Math.cos(behindH) * 185 + rand(-40, 40));
    const makeHeli = (): HeliState => ({
      x: sx, z: sz, y: 36,
      vx: Math.sin(player.heading) * 30, vz: Math.cos(player.heading) * 30,
      tx: player.x, tz: player.z,
      heading: player.heading, pitch: 0.12, roll: 0,
      rotor: 0, active: true,
      rappelState: 'IDLE', rappelT: 0, rappelCd: 9,
      swatX: sx, swatY: 36, swatZ: sz,
    });
    if (this.helis.length < 2) {
      this.helis.push(makeHeli());
    } else {
      const h = this.helis.find(hh => !hh.active);
      if (h) Object.assign(h, makeHeli());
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

  private updateTethers(dt: number, player: PlayerCar, time: number): void {
    this.activeTethers.length = 0;
    const dHeading = Math.abs(wrapAngle(player.heading - this.prevPlayerHeading));
    this.frameDeltaHeading = dHeading;
    this.prevPlayerHeading = player.heading;

    if (player.wrecked || player.overdriveActive || player.revivalArmorT > 0) {
      this.clearPlayerHazards(player, false);
      return;
    }

    this.tetherGlobalCd = Math.max(0, this.tetherGlobalCd - dt);
    let activeCount = 0;

    // 1. Update already-latched grappling cables + check player spin/drift/nitro breakouts!
    const pf = Math.sin(player.heading), pz = Math.cos(player.heading);
    const hitchX = player.x - pf * 2.35;
    const hitchY = player.y + 0.62;
    const hitchZ = player.z - pz * 2.35;

    for (const p of this.police) {
      if (p.tetherCd > 0) p.tetherCd = Math.max(0, p.tetherCd - dt);
      if (!p.tethered) continue;

      const d = dist(p.x, p.z, player.x, player.z);
      const copBad = !p.active || p.state === 'WRECK' || p.state === 'GONE' || p.state === 'STAGGER' || p.hidden;
      const stretched = d > TETHER.breakDist || Math.abs(player.y - p.y) > 3.6;

      // Player snaps the cable by spinning/whipping ("gol ghoomna"), sharp drifting, or nitro surge!
      let snapDelta = 0;
      if (dHeading > 0.012) snapDelta += dHeading / TETHER.snapSpinRad;
      if (Math.abs(player.driftAngle) > 0.36 && player.speed > 12) snapDelta += dt * 1.85;
      if (player.nitroActive) snapDelta += dt * 1.45;
      if (player.driftBoostT > 0) snapDelta += dt * 2.2;
      if (snapDelta > 0) {
        p.tetherSnapProg = Math.min(1, p.tetherSnapProg + snapDelta);
      } else {
        p.tetherSnapProg = Math.max(0, p.tetherSnapProg - dt * 0.25);
      }
      p.tetherT += dt;

      if (copBad || stretched || p.tetherSnapProg >= 1 || p.tetherT > 14) {
        const snappedBySkill = !copBad && (p.tetherSnapProg >= 1 || stretched);
        p.tethered = false;
        p.tetherT = 0;
        p.tetherSnapProg = 0;
        p.tetherCd = TETHER.cooldown;
        if (snappedBySkill) {
          p.state = 'STAGGER';
          p.stateT = 1.6;
          p.heading = wrapAngle(p.heading + (Math.random() < 0.5 ? 1 : -1) * 0.85);
          p.health -= 24;
          p.lastPlayerHitT = 3.0;
          this.fx.spawnSpark(hitchX, hitchY, hitchZ, 30, 5, 12, false);
          this.fx.spawnSpark(p.x, p.y + 0.8, p.z, 22, 4, 10, true);
          this.events.push({ t: 'tether_snap', x: hitchX, z: hitchZ });
          this.chatter('UNIT HARPOON CABLE SNAPPED! SUSPECT WHIPPED FREE!');
        }
        continue;
      }

      // Active winch tug: pulls player gently toward anchor cruiser + sparks at rear clamp!
      activeCount++;
      const toCopX = (p.x - player.x) / Math.max(1, d);
      const toCopZ = (p.z - player.z) / Math.max(1, d);
      const tension = clamp((d - 10) / 28, 0.2, 1.0);
      player.vx += toCopX * TETHER.pullForce * tension * dt;
      player.vz += toCopZ * TETHER.pullForce * tension * dt;
      // Pull anchor cop slightly forward so it stays connected dynamically
      p.vx -= toCopX * 4.5 * tension * dt;
      p.vz -= toCopZ * 4.5 * tension * dt;

      if (Math.random() < 0.35) {
        this.fx.spawnSpark(hitchX, hitchY, hitchZ, 2, 1.5, 4, false);
      }

      const noseX = p.x + Math.sin(p.heading) * (p.r + 0.6);
      const noseZ = p.z + Math.cos(p.heading) * (p.r + 0.6);
      this.activeTethers.push({
        copId: p.id,
        sx: noseX, sy: p.y + 0.72, sz: noseZ,
        tx: hitchX, ty: hitchY, tz: hitchZ,
        tension: Math.max(tension, p.tetherSnapProg),
      });
    }

    // 2. Try firing a new grappling cable from a pursuing INTERCEPTOR / SUV / SUPER behind or flanking!
    const maxCables = this.heat >= 3 ? TETHER.maxCables : 1;
    if (time >= TETHER.warmupSec && this.heat >= TETHER.deployHeat && !this.blind && !player.airborne
        && activeCount < maxCables && this.tetherGlobalCd <= 0 && player.speed > 12) {
      let best: PoliceEnt | null = null;
      let bestD = Infinity;
      for (const p of this.police) {
        if (!p.active || p.state !== 'DRIVE' || p.hidden || p.tethered || p.tetherCd > 0) continue;
        if (p.type !== 'INTERCEPTOR' && p.type !== 'SUV' && p.type !== 'SUPER' && p.type !== 'SEDAN') continue;
        if (p.role === 'BLOCK' || p.role === 'RHINO' || p.role === 'ROLLBLOCK') continue;
        const d = dist(p.x, p.z, player.x, player.z);
        if (d < TETHER.attachMin || d > TETHER.attachMax || Math.abs(p.y - player.y) > 2.2) continue;
        // Must be behind or flanking (not directly ahead of nose)
        const along = (p.x - player.x) * pf + (p.z - player.z) * pz;
        if (along > 5) continue;
        if (d < bestD) { bestD = d; best = p; }
      }
      if (best) {
        best.tethered = true;
        best.tetherT = 0;
        best.tetherSnapProg = 0;
        best.role = 'CHASE';
        this.tetherGlobalCd = TETHER.globalCooldown;
        activeCount++;
        const noseX = best.x + Math.sin(best.heading) * (best.r + 0.6);
        const noseZ = best.z + Math.cos(best.heading) * (best.r + 0.6);
        this.activeTethers.push({
          copId: best.id,
          sx: noseX, sy: best.y + 0.72, sz: noseZ,
          tx: hitchX, ty: hitchY, tz: hitchZ,
          tension: 0.35,
        });
        this.fx.spawnSpark(hitchX, hitchY, hitchZ, 26, 4, 10, false);
        this.events.push({ t: 'tether_attach', x: hitchX, z: hitchZ });
        this.chatter('GRAPPLE HARPOON LATCHED! REELING SUSPECT VEHICLE IN!');
      }
    }

    player.tetherCount = activeCount;
    player.tetherDragMul = activeCount > 0 ? Math.max(0.72, 1 - activeCount * TETHER.dragPerCable) : 1;
  }

  private updateRoofSwat(dt: number, player: PlayerCar): void {
    // Advance tumbling ejected trooper animation if active
    if (this.swatEjectAnim.active) {
      const e = this.swatEjectAnim;
      e.t -= dt;
      e.vy -= 18 * dt;
      e.x += e.vx * dt;
      e.y = Math.max(0.4, e.y + e.vy * dt);
      e.z += e.vz * dt;
      if (e.t <= 0) e.active = false;
    }

    if (player.roofSwat <= 0) return;
    if (player.wrecked || player.overdriveActive || player.revivalArmorT > 0) {
      this.ejectRoofSwat(player, true);
      return;
    }

    // Mild disruption chip damage + sparks on roof while trooper hangs on
    player.applyDamage(HELI_SWAT.dps * dt);
    if (Math.random() < 0.28) {
      this.fx.spawnSpark(player.x, player.y + 1.55, player.z, 2, 1.8, 4, false);
    }

    // Player shakes SWAT off by sharp drifting, ramp jump, Nitro surge, or aggressive swerving!
    const dYaw = this.frameDeltaHeading;
    if (player.y > 2.0 && player.airborne) {
      this.ejectRoofSwat(player, true);
      return;
    }
    if (Math.abs(player.driftAngle) > 0.40 && player.speed > 14) {
      this.swatYawAcc += dt * 2.5;
    } else if (dYaw > 0.015 && player.speed > 14) {
      this.swatYawAcc += dYaw * 1.1;
    } else {
      this.swatYawAcc = Math.max(0, this.swatYawAcc - dt * 0.35);
    }
    if (player.nitroActive || player.driftBoostT > 0) {
      this.swatNitroAcc += dt * 1.65;
    } else {
      this.swatNitroAcc = Math.max(0, this.swatNitroAcc - dt * 0.4);
    }
    player.roofSwatShake = clamp(Math.max(this.swatYawAcc, this.swatNitroAcc), 0, 1);
    if (player.roofSwatShake >= 1) {
      this.ejectRoofSwat(player, true);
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
          this.heliSwoopT = rand(20, 28);
          this.heliSwoopActiveT = 3.2;
          const aheadX = clampWorld(player.x + player.vx * 2.4);
          const aheadZ = clampWorld(player.z + player.vz * 2.4);
          const snapped = city.graph.snap(aheadX, aheadZ);
          if (city.groundHeightAt(snapped.x, snapped.z) < 0.5 && dist(snapped.x, snapped.z, player.x, player.z) > 65) {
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
      if (h.rappelCd > 0) h.rappelCd = Math.max(0, h.rappelCd - dt);

      const rappelling = hi === 0 && h.rappelState === 'DESCEND';
      const swooping = hi === 0 && !rappelling && this.heliSwoopActiveT > 0 && !this.blind;
      const bx = this.blind ? this.lastKnownX : player.x;
      const bz = this.blind ? this.lastKnownZ : player.z;
      const bvx = this.blind ? 0 : player.vx;
      const bvz = this.blind ? 0 : player.vz;

      // While rappelling SWAT, hover tight over the player's roof; otherwise lead smoothly!
      const leadMul = rappelling ? 0.14 : (swooping ? 1.45 : 0.72);
      const orbitAmp = rappelling ? 0.8 : (swooping ? 3.0 : 7.5);
      const tx = bx + bvx * leadMul + Math.sin(time * 0.5 + hi) * orbitAmp;
      const tz = bz + bvz * leadMul + Math.cos(time * 0.4 + hi) * orbitAmp;
      h.tx = tx; h.tz = tz;

      const prevX = h.x, prevZ = h.z;
      const followRate = rappelling ? 3.8 : (swooping ? 2.8 : 1.9);
      h.x += (tx - h.x) * Math.min(1, followRate * dt);
      h.z += (tz - h.z) * Math.min(1, followRate * dt);
      const invDt = dt > 0.0001 ? 1 / dt : 60;
      h.vx = (h.x - prevX) * invDt;
      h.vz = (h.z - prevZ) * invDt;
      const horizSpd = Math.hypot(h.vx, h.vz);

      // True forward-facing pursuit heading: aim nose smoothly toward lead point when closing,
      // or lock nose forward with player's travel direction when hovering/rappelling overhead!
      const leadDX = bx + bvx * 1.35 - h.x;
      const leadDZ = bz + bvz * 1.35 - h.z;
      const leadDist = Math.hypot(leadDX, leadDZ);
      const travelH = Math.hypot(player.vx, player.vz) > 4 ? Math.atan2(player.vx, player.vz) : player.heading;
      const desiredH = (!rappelling && leadDist > 20) ? Math.atan2(leadDX, leadDZ) : travelH;
      const turnDiff = wrapAngle(desiredH - h.heading);
      h.heading = wrapAngle(h.heading + clamp(turnDiff, -2.6 * dt, 2.6 * dt));
      // Nose dips DOWN (+X rotation) during high-speed forward pursuit, levels off when dropping SWAT!
      const fwdThrust = Math.max(horizSpd, player.speed * 0.75);
      const targetPitch = rappelling ? 0.04 : clamp(fwdThrust * 0.0042, 0.04, 0.22);
      h.pitch += (targetPitch - h.pitch) * Math.min(1, 4.5 * dt);
      const targetRoll = clamp(-turnDiff * 0.55, -0.26, 0.26);
      h.roll += (targetRoll - h.roll) * Math.min(1, 5.0 * dt);

      const targetY = (rappelling ? 11.2 : (swooping ? 8.2 : 16.5)) + Math.max(0, player.y * 0.85) + Math.sin(time * 0.8 + hi) * 0.8;
      h.y += (targetY - h.y) * Math.min(1, 3.6 * dt);
      h.rotor += dt * 28;

      if ((swooping || rappelling) && Math.random() < 0.65) {
        this.fx.spawnRotorDust(h.x, h.z);
      }

      // ---- Heli #0 Active SWAT Fast-Rope Roof Drop ----
      if (hi === 0 && !this.blind && !player.wrecked) {
        const horizD = dist(h.x, h.z, player.x, player.z);
        if (h.rappelState === 'IDLE') {
          if (player.roofSwat === 0 && h.rappelCd <= 0 && horizD < HELI_SWAT.dropRadius
              && player.speed < 68 && player.y < 1.8 && !player.overdriveActive && player.revivalArmorT <= 0) {
            h.rappelState = 'DESCEND';
            h.rappelT = 0;
            h.swatX = h.x; h.swatY = h.y - 1.2; h.swatZ = h.z;
            this.events.push({ t: 'heli_rappel_start' });
            this.chatter('AIR ONE: GOING LOW! DEPLOYING SWAT FAST-ROPE ONTO SUSPECT ROOF!');
          }
        } else if (h.rappelState === 'DESCEND') {
          h.rappelT += dt / HELI_SWAT.rappelDuration;
          // Interpolate trooper descending smoothly from helicopter cabin floor down toward player roof!
          const frac = clamp(h.rappelT, 0, 1);
          h.swatX = h.x + (player.x - h.x) * (0.35 + frac * 0.65);
          h.swatZ = h.z + (player.z - h.z) * (0.35 + frac * 0.65);
          h.swatY = (h.y - 1.2) * (1 - frac) + (player.y + 1.55) * frac;

          // Player dodged by boosting out of drop cone, going airborne, or Overdrive!
          if (horizD > HELI_SWAT.dodgeRadius || player.y > 2.4 || player.overdriveActive) {
            h.rappelState = 'IDLE';
            h.rappelT = 0;
            h.rappelCd = HELI_SWAT.cooldown * 0.65;
            this.events.push({ t: 'heli_rappel_dodged' });
          } else if (h.rappelT >= 1) {
            h.rappelState = 'LANDED';
            h.rappelT = 1;
            player.roofSwat = 1;
            player.roofSwatShake = 0;
            this.swatYawAcc = 0;
            this.swatNitroAcc = 0;
            this.fx.spawnSpark(player.x, player.y + 1.55, player.z, 20, 4, 9, false);
            this.events.push({ t: 'swat_landed' });
            this.chatter('SWAT TOUCHDOWN ON SUSPECT ROOF! ATTEMPTING VEHICLE LOCKDOWN!');
          }
        }
      }
    }
  }

  private spawnDrone(player: PlayerCar, city: City): void {
    const ang = headingOf(player.vx, player.vz) + Math.PI + rand(-0.7, 0.7);
    const d = rand(180, 250);
    let x = player.x + Math.sin(ang) * d;
    let z = player.z + Math.cos(ang) * d;
    x = clamp(x, -WALL + 10, WALL - 10);
    z = clamp(z, -WALL + 10, WALL - 10);
    const drone: DroneState = { active: true, x, z, y: 42, vx: 0, vz: 0, life: 10, armed: true };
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
    p.tethered = false;
    p.tetherT = 0;
    p.tetherSnapProg = 0;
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
