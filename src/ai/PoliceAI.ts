// Police vehicle brains — the pursuit skill layer.
//
// Every unit runs the same arcade vehicle model as the player but its brain
// is a role machine built around one core mission: STOP THE SUSPECT.
//   CHASE     trail in a pursuit lane (left / center / right) with speed-matching
//   INTERCEPT solved lead-pursuit cut-off + brake-check when ahead of the suspect
//   PIT       pull alongside, align with the rear axle, nudge the quarter panel
//   RAM       dedicated contact unit — charges the suspect to damage and shove
//   BOX       coordinated surround: seal every exit quadrant, enable busted
//   BLOCK     parked roadblock / ambush unit
//   PATROL    menu ambience
//
// Driving skill: corner-speed control (brake into bends, power out), lateral
// drift through fast corners, mutual avoidance so units fan into lanes
// instead of stacking, whisker probes against walls, fast spin recovery.

import { POLICE_TYPES, PIT, PINCER, RAM, BOX, ROLLBLOCK, HOLDOFF, RHINO } from '../core/Config';
import { clamp, clamp01, wrapAngle, dist, headingOf, rand } from '../utils/math';
import type { PoliceEnt } from '../types';
import type { PlayerCar } from '../entities/PlayerCar';
import type { City } from '../world/City';
import type { RoadGraph } from '../world/RoadGraph';

export interface Neighbor {
  x: number; z: number; r: number;
  heading: number;
}

export interface PoliceCtx {
  player: PlayerCar;
  city: City;
  graph: RoadGraph;
  dt: number;
  time: number;
  lead: number;        // global prediction lead (seconds)
  aggro: number;       // 0..1 adaptive aggression
  heat: number;        // 1..6
  blind: boolean;      // eye-in-the-sky lost the runner under cover
  lx: number;          // last exposed position (coordination fallback)
  lz: number;
  // mutual avoidance: query nearby police units (filled by the Director)
  neighbors: (x: number, z: number, radius: number, out: Neighbor[]) => number;
}

const RAM_DIST = 36;       // below this a CHASE unit may be handed attack duty
const DIRECT_DIST = 54;    // below this: steer straight at the target
const PIT_ENGAGE_DIST = 150;

// scratch buffers (module-level to avoid per-frame allocation)
const probeOut: { nx: number; nz: number; pen: number }[] = [];
const nbOut: Neighbor[] = [];

// ------------------------------------------------------------------
// per-frame integration (cheap, always runs)
// ------------------------------------------------------------------
export function integratePolice(p: PoliceEnt, dt: number, city: City): void {
  if (p.state === 'GONE') return;

  if (p.state === 'WRECK') {
    p.vx *= Math.exp(-2.4 * dt);
    p.vz *= Math.exp(-2.4 * dt);
    p.heading += p.wreckSpin * dt;
    p.wreckSpin *= Math.exp(-1.5 * dt);
    p.x += p.vx * dt;
    p.z += p.vz * dt;
    p.stateT -= dt;
    if (p.stateT <= 0) p.state = 'GONE';
    return;
  }

  const fx = Math.sin(p.heading), fz = Math.cos(p.heading);
  const lx = fz, lz = -fx;
  let vF = p.vx * fx + p.vz * fz;
  let vL = p.vx * lx + p.vz * lz;

  if (p.state === 'STAGGER') {
    p.stateT -= dt;
    // skilled recovery: steer toward the travel vector, gentle throttle
    const velYaw = (Math.hypot(p.vx, p.vz) > 3) ? headingOf(p.vx, p.vz) : p.heading;
    const rec = wrapAngle(velYaw - p.heading);
    p.heading = wrapAngle(p.heading + clamp(rec, -1, 1) * (0.9 + p.skill) * dt);
    vF *= Math.exp(-1.6 * dt);
    vL *= Math.exp(-1.1 * dt);
    if (p.stateT <= 0 || (Math.abs(rec) < 0.35 && Math.abs(vF) > 2)) {
      p.state = 'DRIVE';
    }
  } else if (p.state === 'SPAWN') {
    p.stateT -= dt;
    vF += p.accel * 1.4 * dt;
    if (p.stateT <= 0) p.state = 'DRIVE';
  } else {
    // DRIVE: pursue desired speed / heading
    const dAng = wrapAngle(p.targetHeading - p.heading);
    // cornering grip model: keep lateral grip low during post-contact recoil so bounce-off carries cleanly
    const cornering = Math.abs(dAng) > 0.45 && vF > 16;
    const grip = p.recoilT > 0 ? 1.5 : (cornering ? 2.6 - p.skill * 0.7 : 5.2);
    vL *= Math.exp(-grip * dt);
    if (p.blocked) {
      vF *= Math.exp(-6 * dt);
    } else {
      const diff = p.desiredSpeed - vF;
      if (diff > 0) vF += Math.min(p.accel * dt, diff);
      else vF -= Math.min(POLICE_TYPES[p.type].accel * 2.2 * dt, -diff);
      vF = clamp(vF, -7, p.top);
    }
    // steering with speed-sensitive authority (same feel as the player's car)
    const rate = p.turn * clamp(1.9 / (1 + Math.abs(vF) * 0.055), 0.55, 1.9);
    // PIT execution gets full-lock authority regardless of speed
    const boost = p.role === 'PIT' && p.pitPhase === 'EXECUTE' ? 1.35 : 1;
    p.heading = wrapAngle(p.heading + clamp(dAng, -rate * dt * boost, rate * dt * boost));
    // the committed corner slide bleeds a little speed (scrub)
    if (cornering) vF *= Math.exp(-0.22 * dt);
  }

  p.speed = vF;
  p.vx = fx * vF + lx * vL;
  p.vz = fz * vF + lz * vL;
  p.x += p.vx * dt;
  p.z += p.vz * dt;
  const gY = city.groundHeightAt(p.x, p.z, p.y);
  p.y = gY < p.y ? Math.max(gY, p.y - 24 * dt) : gY;
  p.hitCd -= dt;
  p.pitT -= dt;
  p.ramT -= dt;
  p.holdOffT = Math.max(0, p.holdOffT - dt);
  p.recoilT = Math.max(0, p.recoilT - dt);
  p.lastPlayerHitT = Math.max(0, p.lastPlayerHitT - dt);
  p.empLockCd = Math.max(0, p.empLockCd - dt);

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
  if (p.state === 'GONE' || p.state === 'WRECK' || p.state === 'STAGGER') return;
  const { player: pl, city, graph } = ctx;

  if (p.role === 'PATROL') {
    p.pathT -= ctx.dt;
    if (p.pathT <= 0 || p.wpReached) {
      const node = graph.randomNode();
      p.targetX = graph.nodeX(node);
      p.targetZ = graph.nodeZ(node);
      p.pathT = 4;
      p.wpReached = false;
    }
    steerToward(p, p.targetX, p.targetZ);
    followNav(p, ctx, false);
    return;
  }

  if (p.role === 'BLOCK') {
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
    const d = dist(p.x, p.z, pl.x, pl.z);
    const pf = Math.sin(pl.heading), pz = Math.cos(pl.heading);
    const relLong = (p.x - pl.x) * pf + (p.z - pl.z) * pz;
    const passed = relLong < -14 && d < 120;
    const rammed = p.health < p.maxHealth * 0.95;
    const stoppedNear = d < 16 && pl.speed < 8;
    if (!passed && !rammed && !stoppedNear) {
      p.targetHeading = p.blockHeading;
      p.desiredSpeed = 0;
      p.blocked = true;
      return;
    }
    p.blocked = false;
    p.role = 'CHASE';
    p.laneOffset = laneFor(p.id);
    return;
  }

  const dPlayer = dist(p.x, p.z, pl.x, pl.z);
  const pf = Math.sin(pl.heading), pz = Math.cos(pl.heading);
  const prx = pz, prz = -pf; // player right axis
  let skipCornerBrake = false;
  let skipNeighborAvoid = false;

  // post-contact backoff: peel away cleanly after touching the player so units never glue
  if (p.recoilT > 0) {
    const away = headingOf(p.x - pl.x, p.z - pl.z);
    p.targetHeading = wrapAngle(pl.heading + wrapAngle(away - pl.heading) * 0.55);
    p.desiredSpeed = clamp(pl.speed * 0.82, 6, p.top * 0.78);
    p.pathT = 0.2;
    applyNeighborAvoidance(p, ctx);
    applyWallProbes(p, city);
    void fxCallback;
    return;
  }

  // -----------------------------------------------------------------
  // ROLLBLOCK — the moving wall: hold a lateral slot on the runner's
  // travel line ahead of them, at wall speed, and compress on approach
  // -----------------------------------------------------------------
  if (p.role === 'ROLLBLOCK') {
    const myLong = (p.x - pl.x) * pf + (p.z - pl.z) * pz;
    if (myLong < -9 || dPlayer > 360) {
      // the runner is past: the wall is spent, become a chaser
      p.role = 'CHASE';
      p.laneOffset = laneFor(p.id);
    } else {
      const squeeze = dPlayer < ROLLBLOCK.squeezeDist;
      if (squeeze) p.wallT += ctx.dt; else p.wallT = Math.max(0, p.wallT - ctx.dt);
      // keep the slot ahead on the runner's travel vector
      const leadDist = Math.max(10, Math.min(p.wallLead, dPlayer + 34));
      const tx = pl.x + pf * leadDist + prx * p.wallLane;
      const tz = pl.z + pz * leadDist + prz * p.wallLane;
      steerToward(p, tx, tz);
      const wallSpeed = clamp(
        pl.speed * (squeeze ? ROLLBLOCK.squeezeMul : ROLLBLOCK.speedMul),
        6, p.top * 0.82);
      p.desiredSpeed = Math.max(wallSpeed, pl.speed * 0.3);
      p.pathT = 0.2;
      skipCornerBrake = true;
    }
  } else if (p.role === 'RHINO') {
    // -----------------------------------------------------------------
    // RHINO — armored head-on juggernaut charge
    // -----------------------------------------------------------------
    const myLong = (p.x - pl.x) * pf + (p.z - pl.z) * pz;
    if (myLong < -14 || dPlayer > 360) {
      p.role = 'RAM';
      p.ramT = RAM.burstTime;
    } else {
      const lead = clamp(dPlayer / 80, 0.05, 0.65);
      const tx = pl.x + pl.vx * lead;
      const tz = pl.z + pl.vz * lead;
      steerToward(p, tx, tz);
      p.desiredSpeed = Math.max(p.top, RHINO.chargeSpeed);
      p.pathT = 0.1;
      skipCornerBrake = true;
      skipNeighborAvoid = true;
    }
  } else if (p.role === 'PIT') {
    // -----------------------------------------------------------------
    // PIT maneuver — the signature "stop the suspect" move
    // -----------------------------------------------------------------
    thinkPIT(p, ctx, dPlayer);
    if (p.pitPhase === 'EXECUTE') {
      skipCornerBrake = true;
      skipNeighborAvoid = true;
    }
  } else if (p.role === 'PINCER') {
    // -----------------------------------------------------------------
    // PINCER — Aggressive Door-to-Door Side-Pin & Shove:
    // Pull alongside player's door(s) and lean inward to grind & shove sideways!
    // -----------------------------------------------------------------
    if (dPlayer > 98 || pl.speed < 8) {
      p.role = 'CHASE';
      p.laneOffset = laneFor(p.id);
    } else {
      const side = p.pincerSide >= 0 ? 1 : -1;
      const myLong = (p.x - pl.x) * pf + (p.z - pl.z) * pz;
      const abreast = Math.abs(myLong) < 7.5;
      const latTarget = abreast ? PINCER.squeezeOffset : PINCER.flankOffset;
      const tx = pl.x + pf * 1.4 + prx * side * latTarget + pl.vx * 0.22;
      const tz = pl.z + pz * 1.4 + prz * side * latTarget + pl.vz * 0.22;
      steerToward(p, tx, tz);
      if (abreast && dPlayer < 11) {
        // actively lean into the player's door to physically shove them sideways!
        p.targetHeading = wrapAngle(pl.heading - side * 0.22);
      }
      p.desiredSpeed = clamp(pl.speed + (myLong < 1.2 ? 9.5 : 2.8), 14, p.top);
      p.pathT = 0.08;
      skipCornerBrake = true;
      skipNeighborAvoid = true;
    }
  } else if (p.role === 'BOX') {
    // -----------------------------------------------------------------
    // BOX — 4-Quadrant NFS Surround & Pin: front brake-check, rear blocker,
    // left/right door clamps, plus tight diagonal corner sealers
    // -----------------------------------------------------------------
    if (pl.speed > BOX.escapeSpeed || dPlayer > 90) {
      p.role = 'CHASE';
      p.laneOffset = laneFor(p.id);
    } else {
      let tx: number, tz: number;
      if (p.boxSlot === 0) {
        // Front hood blocker (cuts across nose to stop forward burst)
        tx = pl.x + pf * 6.0 + pl.vx * 0.2;
        tz = pl.z + pz * 6.0 + pl.vz * 0.2;
      } else if (p.boxSlot === 1) {
        // Rear bumper plug (prevents reversing out)
        tx = pl.x - pf * 6.0;
        tz = pl.z - pz * 6.0;
      } else if (p.boxSlot === 2 || p.boxSlot === 3) {
        // Left & right side-door clamps
        const side = p.boxSlot === 2 ? 1 : -1;
        tx = pl.x + prx * side * 4.6 + pl.vx * 0.15;
        tz = pl.z + prz * side * 4.6 + pl.vz * 0.15;
      } else {
        // Tight outer diagonal ring sealers
        const use = clamp(dPlayer - 3.5, BOX.ringMin, BOX.ringStart);
        const ax = Math.sin(p.slotAngle), az = Math.cos(p.slotAngle);
        tx = pl.x + ax * use + pl.vx * 0.2;
        tz = pl.z + az * use + pl.vz * 0.2;
      }
      steerToward(p, tx, tz);
      const faceIn = headingOf(pl.x - p.x, pl.z - p.z);
      if (dPlayer < 13) {
        p.targetHeading = wrapAngle(p.targetHeading + wrapAngle(faceIn - p.targetHeading) * 0.55);
      }
      p.desiredSpeed = clamp(pl.speed + 3.2, 3.0, 18) * (1 + p.skill * 0.1);
      p.pathT = 0.1;
      skipCornerBrake = true;
      skipNeighborAvoid = true;
    }
  } else if (p.role === 'RAM') {
    // -----------------------------------------------------------------
    // RAM — charge the suspect
    // -----------------------------------------------------------------
    if (dPlayer > 260 || pl.speed > p.top + 12) {
      p.role = 'CHASE';
      p.laneOffset = laneFor(p.id);
    } else {
      // charge/rest cycle: peel back to a clean flanking lane while resting
      if (p.ramT <= -RAM.restTime) p.ramT = RAM.burstTime;
      const charging = p.ramT > 0;
      const side = (p.id % 2 === 0) ? 1 : -1;
      if (charging) {
        const lead = clamp(dPlayer / Math.max(12, p.top), 0.05, 1.1);
        const tx = pl.x + pl.vx * lead * 0.35 - pf * 1.2 + prx * side * 0.9;
        const tz = pl.z + pl.vz * lead * 0.35 - pz * 1.2 + prz * side * 0.9;
        steerToward(p, tx, tz);
        p.desiredSpeed = p.top;
      } else {
        const tx = pl.x - pf * 14 + prx * side * 5.2;
        const tz = pl.z - pz * 14 + prz * side * 5.2;
        steerToward(p, tx, tz);
        p.desiredSpeed = clamp(pl.speed * 0.9, 6, p.top * 0.85);
      }
      p.pathT = 0.1;
      if (charging && dPlayer < 16) skipNeighborAvoid = true;
    }
  } else if (p.role === 'INTERCEPT' && dPlayer < DIRECT_DIST * 3.2) {
    // -----------------------------------------------------------------
    // INTERCEPT — solved lead pursuit + brake-check (blind: last known)
    // -----------------------------------------------------------------
    let tx = pl.x, tz = pl.z;
    if (ctx.blind && dPlayer > 60) {
      // no light on him: converge on the last exposed position
      tx = ctx.lx; tz = ctx.lz;
      steerToward(p, tx, tz);
      p.desiredSpeed = p.top;
      p.pathT = 0.35;
    } else {
      const skillLead = 0.55 + p.skill * 0.65;
      for (let i = 0; i < 2; i++) {
        const d = dist(p.x, p.z, tx, tz);
        const closing = Math.max(6, p.top - pl.speed * 0.4);
        const t = clamp((d / closing) * skillLead, 0.1, 3.4);
        tx = pl.x + pl.vx * t;
        tz = pl.z + pl.vz * t;
      }
      steerToward(p, tx, tz);
      p.desiredSpeed = p.top * (1 + ctx.aggro * 0.06 + (p.skill > 0.85 ? 0.04 : 0));

      // brake-check: already ahead of the suspect and in their corridor
      const myLong = (p.x - pl.x) * pf + (p.z - pl.z) * pz;
      const myLat = (p.x - pl.x) * prx + (p.z - pl.z) * prz;
      if (ctx.heat >= 2 && myLong > 0.5 && myLong < 18 && Math.abs(myLat) < 3.8 && pl.speed > 14) {
        // hold the lane and slow down — force the suspect to swerve or hit us
        p.desiredSpeed = Math.max(6, pl.speed * 0.45);
        p.pathT = 0.1;
      } else {
        p.pathT = 0.35;
      }
      if (ctx.heat >= 2 && dPlayer < RAM_DIST && Math.abs(wrapAngle(p.heading - pl.heading)) < 0.8 && pl.speed > 8) {
        // close enough and authorized: convert to a contact role
        p.role = 'RAM';
        p.ramT = RAM.burstTime;
      }
    }
  } else {
    // -----------------------------------------------------------------
    // CHASE — pursuit lane trailing with speed matching
    // -----------------------------------------------------------------
    // perimeter hold: ordered back so the capture reads as a cordon
    if (p.holdOffT > 0 && dPlayer < HOLDOFF.ringRadius + 12) {
      // golden-angle spread around the ring (stable, no clumping)
      const ang = p.id * 2.399963;
      const rx = pl.x + Math.sin(ang) * HOLDOFF.ringRadius;
      const rz = pl.z + Math.cos(ang) * HOLDOFF.ringRadius;
      steerToward(p, rx, rz);
      p.desiredSpeed = clamp(dist(p.x, p.z, rx, rz) * 0.8, 2, Math.max(10, pl.speed + 2));
      p.pathT = 0.3;
    } else {
      // reshuffle lane periodically so the pack fans out and re-attacks
      p.laneT -= ctx.dt;
      if (p.laneT <= 0) { p.laneT = rand(4, 9); p.laneOffset = laneFor(p.id); }

      // suspect nearly stopped: close all the way in (arrest approach) —
      // no standoff gap, this is how they physically take a stopped car
      if (p.tethered) {
        // Grappling cable anchor unit: hold rear-flank tension behind player & pull back!
        const side = (p.id % 2 === 0 ? 1 : -1) * 3.8;
        const tx = pl.x - pf * 19 + prx * side + pl.vx * 0.12;
        const tz = pl.z - pz * 19 + prz * side + pl.vz * 0.12;
        steerToward(p, tx, tz);
        p.desiredSpeed = clamp(pl.speed * 0.94 + (dPlayer - 19) * 0.75, 10, p.top * 1.05);
        p.pathT = 0.15;
      } else if (pl.speed < 8) {
        steerToward(p, pl.x + prx * p.laneOffset * 0.5, pl.z + prz * p.laneOffset * 0.5);
        p.desiredSpeed = clamp(dPlayer * 0.6, 3, 14);
        p.pathT = 0.2;
      } else {
        // blind and far: run down the last exposed position instead
        const blindFar = ctx.blind && dPlayer > 60;
        const bx = blindFar ? ctx.lx : pl.x;
        const bz = blindFar ? ctx.lz : pl.z;
        const bvx = blindFar ? 0 : pl.vx;
        const bvz = blindFar ? 0 : pl.vz;
        const gap = clamp(dPlayer * 0.55, 9, 30);
        const lead = clamp(gap / Math.max(10, pl.speed + 8), 0.2, 1.4);
        const tx = bx + bvx * lead + prx * p.laneOffset;
        const tz = bz + bvz * lead + prz * p.laneOffset;
        p.targetX = tx; p.targetZ = tz;

        if (dPlayer < DIRECT_DIST) {
          steerToward(p, tx, tz);
          // speed match: hold a gap, surge when far, ease inside the bubble
          let f = 1;
          if (dPlayer > 200) f = 1.22;
          else if (dPlayer > 120) f = 1.1;
          else if (dPlayer < 18) f = 0.98;
          const target = pl.speed * f + (dPlayer - gap) * 0.25;
          p.desiredSpeed = clamp(target, 0, p.top) * (1 + ctx.aggro * 0.05);
          p.pathT = 0.4;
        } else {
          followNav(p, ctx, true, tx, tz);
        }

        // pull alongside to overtake when the suspect is slow or we're hot
        if (dPlayer < 55 && p.speed > pl.speed * 0.9 && pl.speed > 6 &&
            (p.type === 'INTERCEPTOR' || p.type === 'SUPER' || p.skill > 0.55)) {
          p.laneOffset = laneFor(p.id + Math.floor(ctx.time)); // fresh side
        }
      }
    }
  }

  // ---- shared driving-skill layers (all active tactical roles fall through) ----

  // stuck recovery
  if (p.state === 'DRIVE' && Math.abs(p.speed) < 1.6 && !p.blocked) {
    p.stuckT += p.thinkInterval;
    if (p.stuckT > 1.2) {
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

  // corner-speed control: brake into bends proportional to sharpness
  if (!skipCornerBrake) {
    const dAng = Math.abs(wrapAngle(p.targetHeading - p.heading));
    if (dAng > 0.5 && Math.abs(p.speed) > 14) {
      const dTarget = dist(p.x, p.z, p.targetX, p.targetZ);
      const near = clamp01(1 - dTarget / 40); // closer to the turn = brake harder
      p.desiredSpeed *= 1 - 0.55 * clamp01((dAng - 0.5) / 1.1) * (0.45 + 0.55 * near);
    }
  }

  // mutual avoidance — fan into lanes instead of stacking
  if (!skipNeighborAvoid) applyNeighborAvoidance(p, ctx);

  // personal-space bubble so chasing cops flank cleanly instead of magnet-gluing to doors
  if (p.role === 'CHASE' || p.role === 'INTERCEPT' || (p.role === 'RAM' && p.ramT <= 0)) {
    applyPlayerSpacing(p, pl, dPlayer);
  }

  // wall whiskers — don't spear into buildings
  applyWallProbes(p, city);

  void fxCallback;
}

// ------------------------------------------------------------------
// PIT maneuver state machine
// ------------------------------------------------------------------
function thinkPIT(p: PoliceEnt, ctx: PoliceCtx, dPlayer: number): void {
  const pl = ctx.player;
  const pf = Math.sin(pl.heading), pz = Math.cos(pl.heading);
  const prx = pz, prz = -pf;
  const side = p.pitSide;

  if (dPlayer > PIT_ENGAGE_DIST || p.pitT < -3) {
    // lost the window: fall back to pursuit and cool down
    p.role = 'CHASE';
    p.laneOffset = laneFor(p.id);
    p.pitT = Math.min(p.pitT, -PIT.cooldown + rand(0, 2));
    return;
  }

  // player frame coordinates of this unit
  const myLong = (p.x - pl.x) * pf + (p.z - pl.z) * pz;
  const myLat = (p.x - pl.x) * prx + (p.z - pl.z) * prz;
  const latErr = Math.abs(myLat - PIT.sideOffset * side);

  if (p.pitPhase === 'APPROACH') {
    // trail behind and outside the target quarter, then close in
    const tx = pl.x - pf * 5.0 + prx * side * (PIT.sideOffset + 2.2) + pl.vx * 0.25;
    const tz = pl.z - pz * 5.0 + prz * side * (PIT.sideOffset + 2.2) + pl.vz * 0.25;
    steerToward(p, tx, tz);
    p.desiredSpeed = clamp(pl.speed + Math.max(3, pl.speed * 0.22), 8, p.top);
    if (dPlayer < 22 && latErr < 3.4) p.pitPhase = 'ALIGN';
  } else if (p.pitPhase === 'ALIGN') {
    // mirror the suspect's line at the quarter panel, match speed
    const tx = pl.x + prx * side * PIT.sideOffset - pf * 0.9;
    const tz = pl.z + prz * side * PIT.sideOffset - pz * 0.9;
    steerToward(p, tx, tz);
    // pull heading toward parallel-with-suspect (classic pit staging)
    if (dist(p.x, p.z, tx, tz) < 6) {
      p.targetHeading = wrapAngle(pl.heading + wrapAngle(p.targetHeading - pl.heading) * 0.3);
    }
    p.desiredSpeed = clamp(pl.speed + 0.8, 6, p.top);
    const aligned = latErr < PIT.alignWindow && Math.abs(myLong + 1.4) < 3.2;
    const speedOk = Math.abs(p.speed - pl.speed) < 6;
    const facingOk = Math.abs(wrapAngle(p.heading - pl.heading)) < 0.85;
    if (aligned && speedOk && facingOk && pl.speed > 9) {
      p.pitPhase = 'EXECUTE';
      p.pitT = 0.75; // contact window
    } else if (dPlayer > 30) {
      p.pitPhase = 'APPROACH';
    }
  } else if (p.pitPhase === 'EXECUTE') {
    // turn INTO the rear quarter at matched speed — physics does the rest
    p.targetHeading = wrapAngle(pl.heading - side * 0.95);
    p.desiredSpeed = clamp(pl.speed + PIT.executeSpeedBoost, 8, p.top);
    if (p.pitT <= 0) {
      // missed: cool down and chase
      p.pitPhase = 'DONE';
      p.role = 'CHASE';
      p.laneOffset = laneFor(p.id);
      p.pitT = -PIT.cooldown;
    }
  }
}

// ------------------------------------------------------------------
// driving-skill helpers
// ------------------------------------------------------------------
function laneFor(id: number): number {
  // deterministic lane per unit: left / center / right
  const m = (id * 2654435761) % 1000 / 1000;
  const lane = Math.floor(m * 3) - 1; // -1, 0, 1
  return lane * 3.4;
}

function steerToward(p: PoliceEnt, tx: number, tz: number): void {
  p.targetHeading = headingOf(tx - p.x, tz - p.z);
  p.targetX = tx; p.targetZ = tz;
}

function applyNeighborAvoidance(p: PoliceEnt, ctx: PoliceCtx): void {
  if (Math.abs(p.speed) < 4.5) return; // crowding at low speed is fine (arrest packs)
  nbOut.length = 0;
  const n = ctx.neighbors(p.x, p.z, 16, nbOut);
  if (n === 0) return;
  const fx = Math.sin(p.heading), fz = Math.cos(p.heading);
  let steerBias = 0;
  let blockAhead = 0;
  for (let i = 0; i < n; i++) {
    const o = nbOut[i];
    const dx = o.x - p.x, dz = o.z - p.z;
    const d = Math.hypot(dx, dz) || 1;
    const along = (dx * fx + dz * fz) / d;   // 1 = directly ahead
    if (along < 0.2) continue;              // ignore units behind/abreast
    // cross-track sign: which side is the neighbor on?
    const cross = dx * fz - dz * fx;
    const sideSign = cross > 0 ? -1 : 1;     // steer to the opposite side
    const urgency = clamp01(along) * (1 - clamp01(d / 16)) * clamp01(1.6 - d / 10);
    steerBias += sideSign * urgency;
    if (along > 0.75 && d < (p.r + o.r + 2.5)) blockAhead++;
  }
  if (steerBias !== 0) {
    p.targetHeading = wrapAngle(p.targetHeading + clamp(steerBias, -0.6, 0.6) * 0.55);
  }
  if (blockAhead > 0) {
    p.desiredSpeed *= 1 - 0.18 * blockAhead;
    // when seriously boxed by sisters, take a side street
    if (blockAhead > 1) p.pathT = 0;
  }
}

function applyPlayerSpacing(p: PoliceEnt, pl: PlayerCar, dPlayer: number): void {
  const minSpace = p.r + pl.r + 3.4;
  if (pl.speed <= 5 || dPlayer >= minSpace) return;
  const away = headingOf(p.x - pl.x, p.z - pl.z);
  const diff = wrapAngle(away - p.targetHeading);
  const urgency = clamp01((minSpace - dPlayer) / 3.4);
  p.targetHeading = wrapAngle(p.targetHeading + clamp(diff, -1.1, 1.1) * 0.45 * urgency);
  p.desiredSpeed = Math.min(p.desiredSpeed, pl.speed * 0.92);
}

function applyWallProbes(p: PoliceEnt, city: City): void {
  const spd = Math.abs(p.speed);
  if (spd < 10) return;
  const probeD = clamp(6 + spd * 0.42, 6, 26);
  const h = p.heading;
  let worst = 0, steerAway = 0;
  for (const off of [-0.32, 0, 0.32]) {
    const a = h + off;
    const px = p.x + Math.sin(a) * probeD;
    const pz = p.z + Math.cos(a) * probeD;
    city.resolveCircle(px, pz, 1.8, probeOut);
    if (probeOut.length > 0) {
      const c = probeOut[0];
      // push away from the wall normal
      const away = headingOf(c.nx, c.nz);
      const weight = off === 0 ? 1.6 : 1;
      steerAway += wrapAngle(away - h) * weight;
      worst = Math.max(worst, weight);
    }
  }
  if (worst > 0) {
    p.targetHeading = wrapAngle(p.targetHeading + clamp(steerAway, -1.1, 1.1) * 0.4);
    if (worst > 1.2) p.desiredSpeed *= 0.72; // wall dead ahead: brake hard
  }
}

// graph navigation with corner awareness: slow into waypoint turns
function followNav(p: PoliceEnt, ctx: PoliceCtx, chase: boolean, tx?: number, tz?: number): void {
  const { graph, player } = ctx;
  p.pathT -= p.thinkInterval;
  const haveTarget = tx !== undefined && tz !== undefined;
  if (p.pathT <= 0) {
    p.pathT = 0.4 + Math.random() * 0.25;
    const node = graph.nearestNode(p.x, p.z);
    const gx = haveTarget ? tx! : player.x;
    const gz = haveTarget ? tz! : player.z;
    const next = graph.nextHop(node, gx, gz);
    if (next) {
      p.wpX = next.x;
      p.wpZ = next.z;
      p.wpReached = false;
    } else {
      p.wpX = gx; p.wpZ = gz;
      p.wpReached = true;
    }
  }
  if (!p.wpReached && dist(p.x, p.z, p.wpX, p.wpZ) < 15) {
    p.pathT = 0;
  }
  steerToward(p, p.wpX, p.wpZ);
  // how hard is the upcoming waypoint turn?
  const toWp = headingOf(p.wpX - p.x, p.wpZ - p.z);
  const dWp = dist(p.x, p.z, p.wpX, p.wpZ);
  let corner = 0;
  if (dWp < 42) {
    const beyond = headingOf((haveTarget ? tx! : player.x) - p.wpX, (haveTarget ? tz! : player.z) - p.wpZ);
    corner = Math.abs(wrapAngle(beyond - toWp));
  }
  const total = Math.max(corner, Math.abs(wrapAngle(p.targetHeading - p.heading)));
  p.desiredSpeed = p.top * (chase ? 1 : 0.6)
    * (total > 0.55 && dWp < 60 ? clamp01(1 - (total - 0.55) * 0.55) * 0.75 + 0.25 : 1);
}
