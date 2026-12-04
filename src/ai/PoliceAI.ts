// Police vehicle brains: role-based pursuit behaviors with predictive
// interception, graph navigation, local avoidance, and staggered updates.

import { POLICE_TYPES } from '../core/Config';
import { clamp, wrapAngle, dist, headingOf } from '../utils/math';
import type { PoliceEnt } from '../types';
import type { PlayerCar } from '../entities/PlayerCar';
import type { City } from '../world/City';
import type { RoadGraph } from '../world/RoadGraph';

export interface PoliceCtx {
  player: PlayerCar;
  city: City;
  graph: RoadGraph;
  dt: number;
  time: number;
  lead: number;        // global prediction lead (seconds)
  aggro: number;       // 0..1 adaptive aggression
}

const RAM_DIST = 34;       // below this: direct ram steering
const DIRECT_DIST = 52;    // below this: steer straight at target

// ------------------------------------------------------------------
// per-frame integration (cheap, always runs)
// ------------------------------------------------------------------
export function integratePolice(p: PoliceEnt, dt: number, city: City): void {
  const T = POLICE_TYPES[p.type];

  if (p.state === 'GONE') return;

  if (p.state === 'WRECK') {
    // dead weight: heavy drag, slight yaw drift
    p.vx *= Math.exp(-2.4 * dt);
    p.vz *= Math.exp(-2.4 * dt);
    p.heading += p.wreckSpin * dt;
    p.wreckSpin *= Math.exp(-1.5 * dt);
    p.x += p.vx * dt;
    p.z += p.vz * dt;
    p.stateT -= dt;
    if (p.stateT <= 0) {
      p.state = 'GONE';
    }
    return;
  }

  const fx = Math.sin(p.heading), fz = Math.cos(p.heading);
  const lx = fz, lz = -fx;
  let vF = p.vx * fx + p.vz * fz;
  let vL = p.vx * lx + p.vz * lz;

  if (p.state === 'STAGGER') {
    p.stateT -= dt;
    vF *= Math.exp(-1.8 * dt);
    vL *= Math.exp(-1.2 * dt);
    if (p.stateT <= 0) p.state = 'DRIVE';
  } else if (p.state === 'SPAWN') {
    p.stateT -= dt;
    // accelerate hard in the spawn direction
    vF += p.accel * 1.4 * dt;
    if (p.stateT <= 0) p.state = 'DRIVE';
  } else {
    // DRIVE: pursue desired speed / heading
    const grip = 5.2;
    vL *= Math.exp(-grip * dt);
    if (p.blocked) {
      // parked (roadblock): hold position
      vF *= Math.exp(-6 * dt);
    } else {
      const diff = p.desiredSpeed - vF;
      if (diff > 0) vF += Math.min(p.accel * dt, diff);
      else vF -= Math.min(T.accel * 2.2 * dt, -diff);
      vF = clamp(vF, -6, p.top);
    }
    // steering
    const dAng = wrapAngle(p.targetHeading - p.heading);
    const rate = p.turn * clamp(1.6 / (1 + Math.abs(vF) * 0.05), 0.5, 1.6);
    p.heading = wrapAngle(p.heading + clamp(dAng, -rate * dt, rate * dt));
  }

  p.speed = vF;
  p.vx = fx * vF + lx * vL;
  p.vz = fz * vF + lz * vL;
  p.x += p.vx * dt;
  p.z += p.vz * dt;
  p.y = 0;
  p.hitCd -= dt;

  // smoke when badly damaged
  if (p.health < p.maxHealth * 0.35) {
    p.smokeT -= dt;
    if (p.smokeT <= 0) {
      p.smokeT = 0.12;
      p.smokeEmit = true;
    }
  }
}

// ------------------------------------------------------------------
// staggered AI decision (runs every N frames depending on distance)
// ------------------------------------------------------------------
export function thinkPolice(p: PoliceEnt, ctx: PoliceCtx, fxCallback: (p: PoliceEnt) => void): void {
  if (p.state === 'GONE' || p.state === 'WRECK') return;
  const { player, city, graph } = ctx;
  const pl = player;

  // player predicted position
  const pvx = pl.vx, pvz = pl.vz;
  const pspeed = pl.speed;

  // reactive roles
  if (p.role === 'BLOCK') {
    // parked roadblock or ambush
    if (p.hidden) {
      if (dist(p.x, p.z, pl.x, pl.z) < 85) {
        p.hidden = false;
        p.role = 'INTERCEPT';
        p.desiredSpeed = p.top;
      } else {
        p.desiredSpeed = 0;
        return;
      }
    }
    // activated roadblock: if player still far, hold; else chase
    const d = dist(p.x, p.z, pl.x, pl.z);
    if (d > 130) {
      // hold position angled across the road
      p.targetHeading = p.blockHeading;
      p.desiredSpeed = 0;
      p.blocked = true;
      return;
    }
    p.blocked = false;
    p.role = 'CHASE';
  }

  if (p.role === 'PATROL') {
    // menu ambience: wander the city
    p.pathT -= ctx.dt;
    if (p.pathT <= 0 || p.wpReached) {
      const node = graph.randomNode();
      p.targetX = graph.nodeX(node);
      p.targetZ = graph.nodeZ(node);
      p.pathT = 4;
      p.wpReached = false;
    }
    steerToward(p, p.targetX, p.targetZ, ctx, 0.55);
    followNav(p, ctx, false);
    return;
  }

  const dPlayer = dist(p.x, p.z, pl.x, pl.z);

  // choose attack point
  let tx: number, tz: number;
  if (p.role === 'PINCER') {
    // ring around the player
    const ring = 17;
    tx = pl.x + Math.sin(p.slotAngle) * ring + pvx * ctx.lead * 0.4;
    tz = pl.z + Math.cos(p.slotAngle) * ring + pvz * ctx.lead * 0.4;
    if (dPlayer < ring + 6) {
      // close the noose: aim slightly behind the player (ram)
      tx = pl.x - pvx * 0.12 + Math.sin(p.slotAngle) * 4;
      tz = pl.z - pvz * 0.12 + Math.cos(p.slotAngle) * 4;
    }
  } else if (dPlayer < RAM_DIST) {
    // ram: aim at the player's rear quarter (PIT-style)
    const side = (p.id % 2 === 0 ? 1 : -1);
    const fx2 = Math.sin(pl.heading), fz2 = Math.cos(pl.heading);
    const lx2 = fz2, lz2 = -fx2;
    const aggroJitter = (p.id % 5 - 2) * 0.8;
    tx = pl.x - fx2 * 1.6 + lx2 * side * (1.1 + aggroJitter * 0.3) - pvx * 0.1;
    tz = pl.z - fz2 * 1.6 + lz2 * side * (1.1 + aggroJitter * 0.3) - pvz * 0.1;
  } else if (p.role === 'INTERCEPT') {
    const lead = ctx.lead + (p.type === 'INTERCEPTOR' || p.type === 'SUPER' ? 0.25 : 0);
    tx = pl.x + pvx * lead;
    tz = pl.z + pvz * lead;
  } else {
    // CHASE: light prediction
    tx = pl.x + pvx * ctx.lead * 0.55;
    tz = pl.z + pvz * ctx.lead * 0.55;
  }

  // parking-brake assist: when player is slow and we are close, box them in
  const bustAssist = pspeed < 9 && dPlayer < 26;

  if (dPlayer < DIRECT_DIST) {
    // direct steering at target
    steerToward(p, tx, tz, ctx, 1);
    p.desiredSpeed = bustAssist ? 2 : p.top * speedFactor(p, dPlayer, ctx);
    p.pathT = 0.5; // refresh nav soon in case we need it again
  } else {
    followNav(p, ctx, true, tx, tz);
  }

  // stuck recovery
  if (p.state === 'DRIVE' && Math.abs(p.speed) < 1.6 && !p.blocked) {
    p.stuckT += p.thinkInterval;
    if (p.stuckT > 1.4) {
      p.revT = 0.8;
      p.stuckT = 0;
      p.pathT = 0;
    }
  } else if (p.state === 'DRIVE') {
    p.stuckT = 0;
  }
  if (p.revT > 0) {
    p.revT -= p.thinkInterval;
    p.desiredSpeed = -6;
    p.targetHeading = wrapAngle(p.targetHeading + 0.6);
    return;
  }

  // local obstacle probe (avoid ramming walls at speed)
  if (Math.abs(p.speed) > 14) {
    const probeX = p.x + Math.sin(p.heading) * (p.r + 5);
    const probeZ = p.z + Math.cos(p.heading) * (p.r + 5);
    city.resolveCircle(probeX, probeZ, 1.6, probeOut);
    if (probeOut.length > 0) {
      const c = probeOut[0];
      const away = wrapAngle(headingOf(c.nx, c.nz));
      p.targetHeading = wrapAngle(p.targetHeading + clamp(wrapAngle(away - p.targetHeading), -1, 1) * 0.5);
      p.desiredSpeed *= 0.85;
    }
  }

  void fxCallback; // reserved: per-think effects hook
}

const probeOut: { nx: number; nz: number; pen: number }[] = [];

function speedFactor(p: PoliceEnt, dPlayer: number, ctx: PoliceCtx): number {
  // rubber-band: catch up when far, ease off when very close for fairness
  let f = 1;
  if (dPlayer > 260) f = 1.22;
  else if (dPlayer > 120) f = 1.08;
  else if (dPlayer < 40) f = 0.94;
  return f * (1 + ctx.aggro * 0.08);
}

function steerToward(p: PoliceEnt, tx: number, tz: number, ctx: PoliceCtx, _urg: number): void {
  p.targetHeading = headingOf(tx - p.x, tz - p.z);
}

// graph navigation: pick waypoint via nextHop, steer to it
function followNav(p: PoliceEnt, ctx: PoliceCtx, chase: boolean, tx?: number, tz?: number): void {
  const { graph, player } = ctx;
  p.pathT -= p.thinkInterval;
  const haveTarget = tx !== undefined && tz !== undefined;
  if (p.pathT <= 0) {
    p.pathT = 0.45 + Math.random() * 0.3;
    const node = graph.nearestNode(p.x, p.z);
    const gx = haveTarget ? tx! : player.x;
    const gz = haveTarget ? tz! : player.z;
    const next = graph.nextHop(node, gx, gz);
    if (next) {
      p.wpX = next.x;
      p.wpZ = next.z;
      p.wpReached = false;
    } else {
      // target node reached: go direct
      p.wpX = gx; p.wpZ = gz;
      p.wpReached = true;
    }
  }
  // waypoint reached?
  if (!p.wpReached && dist(p.x, p.z, p.wpX, p.wpZ) < 14) {
    p.pathT = 0;
  }
  steerToward(p, p.wpX, p.wpZ, ctx, 1);
  p.desiredSpeed = p.top * (chase ? 1 : 0.6) * (Math.abs(wrapAngle(p.targetHeading - p.heading)) > 0.7 ? 0.6 : 1);
}
