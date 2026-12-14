// Player car: momentum-based arcade physics with a dedicated drift model
// (breakaway grip + hysteresis, handbrake kick, counter-steer authority,
// throttle oversteer), nitro, air time, damage model and audio-relevant
// derived state (rpm, gear, slip, driftAngle).

import { PLAYER, SPIKE, PIT, OVERDRIVE, type CarDef } from '../core/Config';
import { clamp, clamp01, wrapAngle } from '../utils/math';
import type { TuningState } from '../types';

export class PlayerCar {
  x = 0; z = 0; y = 0;
  vx = 0; vz = 0;
  vy = 0;             // vertical velocity (airborne)
  airborne = false;
  heading = 0;        // yaw, forward = (sin h, cos h)
  speed = 0;          // |velocity|
  vF = 0;             // forward speed
  vL = 0;             // lateral speed
  slip = 0;           // 0..1 drift intensity (angle based)
  offroad = false;

  // ---- tactical states ----
  spinT = 0;          // >0: recovering from a PIT-induced spin (grip loss + counter assist)
  pitSide = 0;        // sign of the yaw kick that spun us (+1 = nose kicked right)
  tireShredT = 0;     // >0: tires shredded by a spike strip (grip/top speed cut)
  revivalArmorT = 0;  // >0: post-revival shockwave armor + ram-through invulnerability
  wasOnRamp = false;  // tracks ramp surface for reliable high-air launches
  jumpLaunchEvent = false; // one-frame flag when car launches skyward off a ramp/bridge gap
  tetherCount = 0;    // number of active police grappling cables latched onto rear
  tetherDragMul = 1;  // dynamic speed-cap multiplier from latched grappling cables
  roofSwat = 0;       // >0: SWAT trooper clinging to the roof (shake off via drift/jump/nitro/EMP!)
  roofSwatShake = 0;  // 0..1 progress toward throwing SWAT off the roof

  // ---- overdrive / EMP / gearbox ----
  adrenaline = 0;     // 0..100 gauge to unlock OVERDRIVE
  overdriveT = 0;     // >0: hyper-boost state active
  empCd = 0;          // EMP pulse cooldown (s)
  gearShiftEvent: -1 | 0 | 1 = 0;
  private prevGear = 1;

  // ---- drift state ----
  driftAngle = 0;     // signed slide angle (rad) between heading and travel
  drifting = false;   // committed drift (hysteresis engaged)
  driftT = 0;         // seconds in current drift
  driftMeters = 0;    // accumulated drift distance this run
  driftNitroPool = 0; // nitro earned by drifting (consumed by Game)
  driftCharge = 0;    // 0..1 NFS slingshot charge built while drifting
  driftBoostT = 0;    // >0: post-drift turbo slingshot active
  driftBoostEvent = false; // one-frame trigger when slingshot fires
  nitroKickT = 0;     // brief explosive kick on nitro ignition
  slipstreaming = false;   // drafting behind a fast vehicle ahead
  grip = PLAYER.grip; // live grip value (smoothed)
  steerSmooth = 0;    // smoothed steering input (attack/release rates)
  private prevHandbrake = 0;
  private prevNitroIn = 0;

  health = PLAYER.health;
  maxHealth = PLAYER.health;
  mass = PLAYER.mass;
  nitro = PLAYER.nitroMax;
  r = PLAYER.r;
  carId = 'vex01';
  topMul = 1;
  accelMul = 1;
  driftNitroMul = 1;
  driftGripMul = 1;
  empCdMul = 1;
  adrenalineMul = 1;
  nitroDrainMul = 1;
  nitroRegenMul = 1;
  nitroTopMul = 1;
  ramPowerMul = 1;
  enginePitch = 1;
  nitroActive = false;
  braking = false;
  reversing = false;

  gear = 1;
  rpm = 0;
  wheelSpin = 0;
  steerAngle = 0;
  roll = 0;           // visual body roll
  pitch = 0;          // visual body pitch
  distance = 0;
  maxSpeedSeen = 0;

  // input snapshot for this frame
  inThrottle = 0; inBrake = 0; inSteer = 0; inHandbrake = 0; inNitro = 0;

  landedHard = false;
  sinceHit = 0;         // seconds since the last hull contact (regen clock)

  reset(x: number, z: number, heading: number): void {
    this.x = x; this.z = z; this.y = 0;
    this.vx = 0; this.vz = 0; this.vy = 0;
    this.airborne = false;
    this.heading = heading;
    this.speed = this.vF = this.vL = 0;
    this.slip = 0;
    this.driftAngle = 0;
    this.drifting = false;
    this.driftT = 0;
    this.driftMeters = 0;
    this.driftNitroPool = 0;
    this.driftCharge = 0;
    this.driftBoostT = 0;
    this.driftBoostEvent = false;
    this.nitroKickT = 0;
    this.slipstreaming = false;
    this.grip = PLAYER.grip;
    this.steerSmooth = 0;
    this.prevHandbrake = 0;
    this.prevNitroIn = 0;
    this.spinT = 0;
    this.pitSide = 0;
    this.tireShredT = 0;
    this.revivalArmorT = 0;
    this.wasOnRamp = false;
    this.jumpLaunchEvent = false;
    this.tetherCount = 0;
    this.tetherDragMul = 1;
    this.roofSwat = 0;
    this.roofSwatShake = 0;
    this.health = this.maxHealth;
    this.nitro = PLAYER.nitroMax;
    this.nitroActive = false;
    this.gear = 1; this.rpm = 0;
    this.prevGear = 1; this.gearShiftEvent = 0;
    this.adrenaline = 0; this.overdriveT = 0; this.empCd = 0;
    this.distance = 0; this.maxSpeedSeen = 0;
    this.sinceHit = 0;
    this.landedHard = false;
    this.braking = false;
    this.reversing = false;
    this.roll = this.pitch = 0;
  }

  applyCarSpec(car: CarDef, tuning?: TuningState): void {
    const eng = tuning?.engine ?? 0;
    const trb = tuning?.turbo ?? 0;
    const nos = tuning?.nitro ?? 0;
    const arm = tuning?.armor ?? 0;
    const tir = tuning?.tires ?? 0;

    this.carId = car.id;
    this.maxHealth = Math.round(car.maxHealth * (1 + arm * 0.12));
    this.health = this.maxHealth;
    this.mass = car.mass * (1 + arm * 0.07);
    this.ramPowerMul = 1 + arm * 0.07;
    this.topMul = car.topMul * (1 + eng * 0.032);
    this.accelMul = car.accelMul * (1 + eng * 0.035);
    this.nitroTopMul = 1 + trb * 0.035;
    this.nitroRegenMul = 1 + trb * 0.055;
    this.nitroDrainMul = Math.max(0.55, 1 - nos * 0.065);
    this.driftNitroMul = car.driftNitroMul * (1 + tir * 0.05);
    this.driftGripMul = car.driftGripMul * (1 + tir * 0.035);
    this.empCdMul = car.empCdMul;
    this.adrenalineMul = car.adrenalineMul * (1 + nos * 0.08);
    this.enginePitch = car.enginePitch;
  }

  get wrecked(): boolean { return this.health <= 0; }
  get overdriveActive(): boolean { return this.overdriveT > 0 && this.health > 0; }

  addAdrenaline(amount: number): void {
    if (this.overdriveActive || amount <= 0) return;
    this.adrenaline = clamp(this.adrenaline + amount * this.adrenalineMul, 0, 100);
  }

  applyDamage(amount: number): void {
    if (amount <= 0 || this.revivalArmorT > 0) return;
    if (this.overdriveActive) amount *= OVERDRIVE.selfDmgMul;
    if (amount >= 1) this.sinceHit = 0; // meaningful contact resets the regen clock
    this.health = Math.max(0, this.health - amount);
  }

  // ------------------------------------------------------------------
  // PIT-induced spin: called by physics when a unit nails the rear quarter
  applyPitSpin(side: number, impact: number): void {
    if (this.revivalArmorT > 0 || this.overdriveActive) return;
    this.spinT = PIT.playerSpinTime;
    this.pitSide = side;
    // nose kicks toward the contact side, rear slides away
    this.heading = wrapAngle(this.heading + side * clamp(PIT.playerYawKick + impact * 0.012, 0.4, 1.35));
    this.vL -= side * clamp(2.5 + impact * 0.22, 3, 9);
    this.grip = Math.min(this.grip, PLAYER.grip * 0.22);
  }

  // ------------------------------------------------------------------
  update(dt: number, world: {
    groundHeightAt: (x: number, z: number, currentY?: number) => number;
    groundInfoAt?: (x: number, z: number, currentY?: number) => { h: number; isRamp: boolean };
    isOnRoad: (x: number, z: number) => boolean;
  }): void {
    const P = PLAYER;
    this.landedHard = false;
    this.driftBoostEvent = false;
    this.jumpLaunchEvent = false;
    const fwdX = Math.sin(this.heading), fwdZ = Math.cos(this.heading);
    const leftX = fwdZ, leftZ = -fwdX;

    // decompose velocity
    this.vF = this.vx * fwdX + this.vz * fwdZ;
    this.vL = this.vx * leftX + this.vz * leftZ;
    this.speed = Math.hypot(this.vx, this.vz);
    // Only consider reversing when throttle is NOT pressed — pressing W after a wall
    // rebound ALWAYS drives forward immediately with zero dead-key freeze!
    this.reversing = this.vF < -0.5 && this.inThrottle <= 0;
    this.braking = this.inBrake > 0 && this.vF > 1 && !this.airborne;

    // off-road check
    this.offroad = !world.isOnRoad(this.x, this.z) && !this.airborne;

    const critHealth = this.health < this.maxHealth * 0.25;
    const od = this.overdriveActive;
    const baseCapMul = (od || this.revivalArmorT > 0) ? 1 : (critHealth ? 0.65 : (this.tireShredT > 0 ? SPIKE.topMul : 1));
    const hazardCapMul = (od || this.revivalArmorT > 0) ? 1 : (this.tetherDragMul * (this.roofSwat > 0 ? 0.86 : 1));
    const speedCapMul = baseCapMul * hazardCapMul;

    // ---- tactical states decay ----
    this.spinT = Math.max(0, this.spinT - dt);
    this.tireShredT = Math.max(0, this.tireShredT - dt);
    this.revivalArmorT = Math.max(0, this.revivalArmorT - dt);
    this.overdriveT = Math.max(0, this.overdriveT - dt);
    this.empCd = Math.max(0, this.empCd - dt);
    this.driftBoostT = Math.max(0, this.driftBoostT - dt);
    this.nitroKickT = Math.max(0, this.nitroKickT - dt);

    // ---- lasting hull damage: no free auto-heal; use green Repair Bays to patch your car! ----
    this.sinceHit += dt;

    // ---- nitro + explosive ignition kick ----
    this.nitroActive = !od && this.inNitro > 0.5 && this.nitro > 0 && (!this.reversing || this.inThrottle > 0) && this.health > 0;
    if (this.nitroActive) {
      if (this.prevNitroIn <= 0.5 && this.nitro > 10 && !this.airborne) {
        this.nitroKickT = 0.25;
        this.vx += fwdX * 6.0;
        this.vz += fwdZ * 6.0;
        this.vF = this.vx * fwdX + this.vz * fwdZ;
      }
      this.nitro = Math.max(0, this.nitro - P.nitroDrain * this.nitroDrainMul * dt);
    } else {
      this.nitro = Math.min(P.nitroMax, this.nitro + P.nitroRegen * this.nitroRegenMul * dt);
    }
    this.prevNitroIn = this.nitroActive ? 1 : 0;

    // ---- longitudinal forces ----
    const topSpeed = Math.max(
      od ? OVERDRIVE.topSpeed : (this.nitroActive ? 98 * this.nitroTopMul : 76),
      this.driftBoostT > 0 ? 92 : 0
    ) * this.topMul * speedCapMul;
    const accelBase = (od ? OVERDRIVE.accel : (this.nitroActive ? P.nitroAccel : P.accel)) * this.accelMul;
    const dragBase = od ? OVERDRIVE.drag : (this.nitroActive ? P.nitroDrag : P.drag);
    const offMul = this.offroad ? 0.72 : 1;

    if (this.airborne) {
      // minimal air drag so high-air ramp flights carry far
      this.vF *= (1 - 0.015 * dt);
    } else {
      if (this.inThrottle > 0 || od || this.nitroActive) {
        const thrIn = (od || this.nitroActive) ? Math.max(0.9, this.inThrottle) : this.inThrottle;
        if (this.vF < 0) {
          // Instant recovery from backward bounce or reverse when pressing W / Shift!
          this.vF += (P.brake + accelBase * 1.45) * thrIn * dt;
        } else {
          const launchBoost = this.vF < 28 ? 1 + (1 - clamp01(this.vF / 28)) * 0.45 : 1;
          this.vF += accelBase * launchBoost * thrIn * offMul * dt;
          // throttle maintains momentum mid-drift (arcade drift carry)
          if (this.drifting) this.vF += P.accel * this.accelMul * 0.3 * thrIn * dt;
          if (this.slipstreaming) {
            this.vF += 9 * dt;
            this.nitro = Math.min(P.nitroMax, this.nitro + 12 * dt);
          }
        }
      }
      if (this.driftBoostT > 0) {
        this.vF += 18 * dt;
      }
      if (this.inBrake > 0 && this.inThrottle <= 0) {
        if (this.vF > 0.5) {
          this.vF -= P.brake * this.inBrake * dt;
        } else {
          // reverse
          this.vF -= P.reverseAccel * this.inBrake * dt;
          this.vF = Math.max(this.vF, -P.reverseTop);
        }
      } else if (this.inBrake > 0 && this.vF > 0.5) {
        this.vF -= P.brake * 0.75 * this.inBrake * dt;
      }
      // drag & rolling resistance (softer scrub while sliding sideways)
      const slideEase = this.drifting ? 0.62 : 1;
      const drag = dragBase * this.vF * Math.abs(this.vF) * slideEase
        + P.rolling * (this.offroad ? P.offroadDrag : 1) * Math.sign(this.vF) * slideEase;
      this.vF -= drag * dt;
      if (Math.abs(this.vF) < 0.4 && this.inThrottle === 0 && !od && !this.nitroActive) this.vF = 0;
    }

    this.vF = clamp(this.vF, -P.reverseTop, topSpeed);

    // ---- steering input smoothing (keyboard): snappy attack and release ----
    const steerTarget = clamp(this.inSteer, -1, 1);
    const sRate = Math.abs(steerTarget) > Math.abs(this.steerSmooth) ? 10.5 : 15.0;
    this.steerSmooth += clamp(steerTarget - this.steerSmooth, -sRate * dt, sRate * dt);
    const steer = this.steerSmooth;

    // ---- true inertia-based drift: rotate heading first, then project existing
    // world velocity into the new heading frame so the nose bites into the turn
    // while momentum carries cleanly across the curve (zero backwards lateral push) ----
    const slidePre = Math.abs(this.vL);
    const absVF = Math.abs(this.vF);
    const slideFactor = clamp01(slidePre / 12);
    const hbBoost = this.inHandbrake > 0.5 ? 0.5 : 0;
    const driftYawBoost = 1 + hbBoost + slideFactor * P.driftYawBoost;
    const steerRate = 3.25 / (1 + absVF * 0.022);
    // Keep full pivot authority against walls or cops when pressing throttle/brake/nitro!
    const steerEngaged = this.inThrottle > 0 || this.inBrake > 0 || this.nitroActive || od;
    const lowSpeedFac = steerEngaged
      ? Math.max(0.88, clamp(absVF / 3.0, 0, 1))
      : clamp(absVF / 3.0, 0, 1);
    const dirSign = (this.vF < -0.35 && this.inThrottle <= 0 && !this.nitroActive) ? -1 : 1;
    let yawRate = 0;
    if (!this.airborne) {
      yawRate = -steer * steerRate * driftYawBoost * lowSpeedFac * dirSign;
    } else {
      yawRate = -steer * 0.85;
    }

    // handbrake snap turn-in pulse: fresh press pitches the nose into the corner
    if (this.inHandbrake > 0.5 && this.prevHandbrake <= 0.5 && this.vF > 9 && Math.abs(steer) > 0.15 && !this.airborne) {
      const kickPulse = clamp(0.08 + this.vF * 0.0018, 0.08, 0.15) * (P.kickGain / 0.14);
      this.heading = wrapAngle(this.heading - Math.sign(steer) * kickPulse);
      this.grip = Math.min(this.grip, P.driftGrip * 0.85);
    }
    this.prevHandbrake = this.inHandbrake;

    this.heading = wrapAngle(this.heading + yawRate * dt);
    // visual steer angle (front wheels visibly turn into or counter-steer the slide)
    const steerLock = this.drifting ? 0.42 : clamp(0.5 - absVF * 0.007, 0.14, 0.5);
    this.steerAngle = -steer * steerLock;

    // project current world velocity into the NEW heading frame (authentic inertia slip!)
    const nfx = Math.sin(this.heading), nfz = Math.cos(this.heading);
    const nlx = nfz, nlz = -nfx;
    const oldVF = this.vF;
    let curVx = fwdX * oldVF + leftX * this.vL;
    let curVz = fwdZ * oldVF + leftZ * this.vL;
    this.vF = curVx * nfx + curVz * nfz;
    this.vL = curVx * nlx + curVz * nlz;

    if (this.inHandbrake > 0.5 && this.vF > 7 && !this.airborne) {
      this.vF *= (1 - P.driftScrub * dt);
    }
    this.vF = clamp(this.vF, -P.reverseTop, topSpeed);

    // ---- lateral grip / DRIFT (breakaway model with hysteresis) ----
    const slide = Math.abs(this.vL);
    const powerSlide = this.inThrottle > 0.5 && Math.abs(steer) > 0.42
      && this.vF > 20 && !this.airborne;

    let targetGrip = P.grip;
    if (this.inHandbrake > 0.5) targetGrip = P.driftGrip * this.driftGripMul;
    else if (powerSlide) targetGrip = Math.min(targetGrip, P.grip * P.powerSlideGrip * this.driftGripMul);
    if (this.inBrake > 0.5 && this.vF > 12 && !this.airborne) {
      targetGrip = Math.min(targetGrip, P.grip * P.brakeGrip);
    }
    if (this.drifting) targetGrip = Math.min(targetGrip, P.driftHoldGrip * this.driftGripMul);
    if (this.offroad) targetGrip = Math.min(targetGrip, P.offroadGrip);
    if (this.airborne) targetGrip = Math.min(targetGrip, 0.4);
    if (this.spinT > 0) {
      const counter = this.steerSmooth * this.pitSide > 0.12;
      targetGrip = Math.min(targetGrip, P.grip * (counter ? 0.42 : 0.2));
      if (counter) this.spinT -= dt * PIT.counterAssist;
    }
    if (this.tireShredT > 0) targetGrip = Math.min(targetGrip, P.grip * SPIKE.gripMul);

    if (!this.drifting && slide > P.driftEnter && this.speed > 9 && this.vF > 4) {
      this.drifting = true;
    }
    const wasDrifting = this.drifting;
    if (this.drifting && (slide < 2.8 || this.speed < 7 || this.vF < 2)) {
      this.drifting = false;
    }

    const gripRate = targetGrip < this.grip ? P.gripBreakRate : P.gripRecoverRate;
    this.grip += (targetGrip - this.grip) * Math.min(1, gripRate * dt);

    // lateral grip decay + soft slip-angle clamp so slides stay smooth (~36 deg max)
    const decay = Math.exp(-this.grip * dt);
    this.vL *= decay;
    const maxLat = Math.max(4.5, Math.abs(this.vF) * 0.72);
    this.vL = clamp(this.vL, -maxLat, maxLat);

    // recompose velocity
    this.vx = nfx * this.vF + nlx * this.vL;
    this.vz = nfz * this.vF + nlz * this.vL;

    // compute current-frame drift angle before spin-recovery assist uses it
    this.speed = Math.hypot(this.vx, this.vz);
    this.driftAngle = this.speed > 4 && this.vF > 1
      ? Math.atan2(this.vL, Math.abs(this.vF) + 2)
      : 0;

    // ---- spin-recovery assist (forward driving only so reversing stays natural) ----
    if (!this.airborne && this.vF > 5 && this.speed > 7) {
      const slipMag = Math.abs(this.driftAngle);
      if (slipMag > 0.65) {
        const velYaw = Math.atan2(this.vx, this.vz);
        const corr = wrapAngle(velYaw - this.heading) * clamp01((slipMag - 0.65) / 0.55);
        this.heading = wrapAngle(this.heading + clamp(corr, -1.2, 1.2) * 1.15 * dt);
        this.vL *= Math.exp(-1.1 * dt);
        const afx = Math.sin(this.heading), afz = Math.cos(this.heading);
        const alx = afz, alz = -afx;
        this.vx = afx * this.vF + alx * this.vL;
        this.vz = afz * this.vF + alz * this.vL;
      }
    }

    // ---- drift derived state / rewards / NFS Drift Slingshot ----
    if (this.drifting && this.speed > 14 && !this.airborne) {
      this.driftT += dt;
      const ang = Math.abs(this.driftAngle);
      this.driftMeters += this.speed * dt * (0.5 + clamp01(ang / 0.6));
      this.driftNitroPool += P.driftNitroRate * this.driftNitroMul * dt * (0.35 + clamp01(ang / 0.5));
      this.driftCharge = clamp01(this.driftCharge + dt * 0.82 * (0.65 + clamp01(ang / 0.55) * 0.65));
    } else {
      this.driftT = 0;
      if (wasDrifting && !this.drifting && this.driftCharge >= 0.45 && this.vF > 14 && !this.airborne) {
        this.driftBoostT = 0.75 + this.driftCharge * 0.65;
        const boostTop = Math.max(topSpeed, 92 * this.topMul * speedCapMul);
        this.vF = Math.min(boostTop, this.vF + 10 + this.driftCharge * 6);
        this.vx = nfx * this.vF + nlx * this.vL;
        this.vz = nfz * this.vF + nlz * this.vL;
        this.driftBoostEvent = true;
        this.driftCharge = 0;
      } else if (!this.drifting && this.driftCharge > 0) {
        this.driftCharge = Math.max(0, this.driftCharge - dt * 1.4);
      }
    }

    // ---- vertical / ramps / elevated bridges / high-air jumps ----
    const gInfo = world.groundInfoAt
      ? world.groundInfoAt(this.x, this.z, this.y)
      : { h: world.groundHeightAt(this.x, this.z, this.y), isRamp: false };
    const ground = gInfo.h;
    if (!this.airborne) {
      const prevGround = this.y;
      this.y = ground;
      // Launch sky-high off ramp lips or elevated bridge jump gaps (smooth bridge approaches stay planted)
      const dropped = prevGround > 0.85 && ground < prevGround - 0.45;
      if (dropped && (this.wasOnRamp || prevGround > 4.0) && this.vF > 10) {
        this.airborne = true;
        this.y = prevGround;
        this.vy = clamp(this.vF * 0.28, 9.0, 25.0);
        this.jumpLaunchEvent = true;
      }
      this.wasOnRamp = gInfo.isRamp;
    }
    if (this.airborne) {
      const grav = this.vy > 0 ? 17.5 : 22.0;
      this.vy -= grav * dt;
      this.y += this.vy * dt;
      if (this.y <= ground) {
        this.y = ground;
        this.landedHard = this.vy < -10;
        this.airborne = false;
        this.wasOnRamp = gInfo.isRamp;
        this.vy = 0;
        this.vF *= 0.98;
      }
    }

    // ---- derived state ----
    this.speed = Math.hypot(this.vx, this.vz);
    this.slip = clamp01(Math.abs(this.driftAngle) / 0.85);
    this.distance += this.speed * dt;
    this.maxSpeedSeen = Math.max(this.maxSpeedSeen, this.speed);

    // 7-gear supercar gearbox for audio & curved arc tachometer
    const spans = [0, 14, 28, 43, 59, 75, 92, 118];
    let g = 1;
    for (let i = 1; i < spans.length; i++) {
      if (this.vF >= spans[i - 1] && this.vF < spans[i]) { g = i; break; }
      g = 7;
    }
    this.gear = this.reversing ? 0 : g;
    this.gearShiftEvent = (this.gear > this.prevGear && this.gear > 1) ? 1
      : (this.gear < this.prevGear && this.prevGear > 2 && this.vF > 12) ? -1 : 0;
    this.prevGear = this.gear;
    const lo = spans[this.gear === 0 ? 0 : this.gear - 1];
    const hi = spans[this.gear === 0 ? 1 : this.gear];
    this.rpm = clamp((this.vF - lo) / Math.max(1, hi - lo), 0, 1);
    // wheel spin breaks loose while sliding (visual + audio flavor)
    this.wheelSpin += (this.vF / 0.46 + (this.drifting ? 9 : 0)) * dt;

    // visual roll & pitch (subtle realistic lean + acceleration squat / brake dive)
    const driftRoll = clamp(-this.vL * 0.015, -0.18, 0.18);
    const targetRoll = clamp(driftRoll - steer * clamp(this.vF / 40, 0, 1) * 0.08, -0.22, 0.22);
    const accelSquat = (this.inBrake > 0 && this.vF > 4) ? 0.065
      : (this.inThrottle > 0 && (this.nitroActive || this.driftBoostT > 0 || this.vF < 30)) ? -0.048
      : this.inThrottle > 0 ? -0.028 : 0;
    const targetPitch = clamp(accelSquat + (this.airborne ? clamp(this.vy * 0.012, -0.16, 0.22) : 0), -0.2, 0.2);
    this.roll += (targetRoll - this.roll) * Math.min(1, 8 * dt);
    this.pitch += (targetPitch - this.pitch) * Math.min(1, 6 * dt);

    // integrate position
    this.x += this.vx * dt;
    this.z += this.vz * dt;
  }
}
