// Player car: momentum-based arcade physics with a dedicated drift model
// (breakaway grip + hysteresis, handbrake kick, counter-steer authority,
// throttle oversteer), nitro, air time, damage model and audio-relevant
// derived state (rpm, gear, slip, driftAngle).

import { PLAYER, SPIKE, PIT } from '../core/Config';
import { clamp, clamp01, wrapAngle } from '../utils/math';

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

  // ---- drift state ----
  driftAngle = 0;     // signed slide angle (rad) between heading and travel
  drifting = false;   // committed drift (hysteresis engaged)
  driftT = 0;         // seconds in current drift
  driftMeters = 0;    // accumulated drift distance this run
  driftNitroPool = 0; // nitro earned by drifting (consumed by Game)
  grip = PLAYER.grip; // live grip value (smoothed)
  steerSmooth = 0;    // smoothed steering input (attack/release rates)
  private prevHandbrake = 0;

  health = PLAYER.health;
  nitro = PLAYER.nitroMax;
  r = PLAYER.r;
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
    this.grip = PLAYER.grip;
    this.steerSmooth = 0;
    this.prevHandbrake = 0;
    this.spinT = 0;
    this.pitSide = 0;
    this.tireShredT = 0;
    this.health = PLAYER.health;
    this.nitro = PLAYER.nitroMax;
    this.nitroActive = false;
    this.gear = 1; this.rpm = 0;
    this.distance = 0; this.maxSpeedSeen = 0;
    this.sinceHit = 0;
    this.roll = this.pitch = 0;
  }

  get wrecked(): boolean { return this.health <= 0; }

  applyDamage(amount: number): void {
    if (amount <= 0) return;
    if (amount >= 1) this.sinceHit = 0; // meaningful contact resets the regen clock
    this.health = Math.max(0, this.health - amount);
  }

  // ------------------------------------------------------------------
  // PIT-induced spin: called by physics when a unit nails the rear quarter
  applyPitSpin(side: number, impact: number): void {
    this.spinT = PIT.playerSpinTime;
    this.pitSide = side;
    // nose kicks toward the contact side, rear slides away
    this.heading = wrapAngle(this.heading + side * clamp(PIT.playerYawKick + impact * 0.012, 0.4, 1.35));
    this.vL -= side * clamp(2.5 + impact * 0.22, 3, 9);
    this.grip = Math.min(this.grip, PLAYER.grip * 0.22);
  }

  // ------------------------------------------------------------------
  update(dt: number, world: {
    groundHeightAt: (x: number, z: number) => number;
    isOnRoad: (x: number, z: number) => boolean;
  }): void {
    const P = PLAYER;
    const fwdX = Math.sin(this.heading), fwdZ = Math.cos(this.heading);
    const leftX = fwdZ, leftZ = -fwdX;

    // decompose velocity
    this.vF = this.vx * fwdX + this.vz * fwdZ;
    this.vL = this.vx * leftX + this.vz * leftZ;
    this.speed = Math.hypot(this.vx, this.vz);
    this.reversing = this.vF < -0.5;

    // off-road check
    this.offroad = !world.isOnRoad(this.x, this.z) && !this.airborne;

    const critHealth = this.health < 25;
    const speedCapMul = critHealth ? 0.6 : (this.tireShredT > 0 ? SPIKE.topMul : 1);

    // ---- tactical states decay ----
    this.spinT = Math.max(0, this.spinT - dt);
    this.tireShredT = Math.max(0, this.tireShredT - dt);

    // ---- clean-driving hull regen: 5s without contact slowly patches you
    // back up to 60% — surviving is about driving away from contact ----
    this.sinceHit += dt;
    if (this.sinceHit > 5 && this.health > 0 && this.health < 60) {
      this.health = Math.min(60, this.health + 2.2 * dt);
    }

    // ---- nitro ----
    this.nitroActive = this.inNitro > 0.5 && this.nitro > 0 && !this.reversing && this.health > 0;
    if (this.nitroActive) {
      this.nitro = Math.max(0, this.nitro - P.nitroDrain * dt);
    } else {
      this.nitro = Math.min(P.nitroMax, this.nitro + P.nitroRegen * dt);
    }

    // ---- longitudinal forces ----
    const accelBase = this.nitroActive ? P.nitroAccel : P.accel;
    const dragBase = this.nitroActive ? P.nitroDrag : P.drag;
    const offMul = this.offroad ? 0.62 : 1;

    if (this.airborne) {
      // no engine force in air
      this.vF *= (1 - 0.02 * dt);
    } else {
      if (this.inThrottle > 0 && !this.reversing) {
        this.vF += accelBase * this.inThrottle * offMul * dt;
        // throttle maintains momentum mid-drift (arcade drift carry)
        if (this.drifting) this.vF += P.accel * 0.3 * this.inThrottle * dt;
      }
      if (this.inBrake > 0) {
        if (this.vF > 0.5) {
          this.vF -= P.brake * this.inBrake * dt;
        } else {
          // reverse
          this.vF -= P.reverseAccel * this.inBrake * dt;
          this.vF = Math.max(this.vF, -P.reverseTop);
        }
      }
      // drag & rolling resistance (softer scrub while sliding sideways)
      const slideEase = this.drifting ? 0.62 : 1;
      const drag = dragBase * this.vF * Math.abs(this.vF) * slideEase
        + P.rolling * (this.offroad ? 3 : 1) * Math.sign(this.vF) * slideEase;
      this.vF -= drag * dt;
      if (Math.abs(this.vF) < 0.4 && this.inThrottle === 0) this.vF = 0;
    }

    const topSpeed = (this.nitroActive ? 66 : 52) * speedCapMul;
    this.vF = clamp(this.vF, -P.reverseTop, topSpeed);

    // ---- steering input smoothing (keyboard): ramps in fast enough to
    // initiate a drift, releases quicker so counter-steer bites instantly
    const steerTarget = clamp(this.inSteer, -1, 1);
    const sRate = Math.abs(steerTarget) > Math.abs(this.steerSmooth) ? 7.5 : 11;
    this.steerSmooth += clamp(steerTarget - this.steerSmooth, -sRate * dt, sRate * dt);
    const steer = this.steerSmooth;

    // ---- lateral grip / DRIFT (breakaway model with hysteresis) ----
    // ================================================================
    const slide = Math.abs(this.vL);
    // heavy throttle + steering at speed = power oversteer (loosens rear)
    const powerSlide = this.inThrottle > 0.5 && Math.abs(steer) > 0.42
      && this.vF > 20 && !this.airborne;

    // target grip from driver inputs
    let targetGrip = P.grip;
    if (this.inHandbrake > 0.5) targetGrip = P.driftGrip;
    else if (powerSlide) targetGrip = Math.min(targetGrip, P.grip * P.powerSlideGrip);
    // trail-braking: hard braking shifts load onto the nose, the rear goes
    // light and steps out — brake into the corner, release to bite
    // (Marco Monster's longitudinal weight transfer, arcade-scaled)
    if (this.inBrake > 0.5 && this.vF > 12 && !this.airborne) {
      targetGrip = Math.min(targetGrip, P.grip * P.brakeGrip);
    }
    // committed slide stays loose even after the handbrake is released
    if (this.drifting) targetGrip = Math.min(targetGrip, P.driftHoldGrip);
    if (this.offroad) targetGrip = Math.min(targetGrip, P.offroadGrip);
    if (this.airborne) targetGrip = Math.min(targetGrip, 0.4);
    // PIT-induced spin: the contact knocked the rear out — grip is gone
    // unless you are already counter-steering into the slide (then the car
    // starts to bite and the save is on you)
    if (this.spinT > 0) {
      const counter = this.steerSmooth * this.pitSide < -0.12;
      targetGrip = Math.min(targetGrip, P.grip * (counter ? 0.42 : 0.2));
      if (counter) this.spinT -= dt * PIT.counterAssist; // counter-steer shortens the spin
    }
    // shredded tires: capped grip until they recover
    if (this.tireShredT > 0) targetGrip = Math.min(targetGrip, P.grip * SPIKE.gripMul);

    // engage / release hysteresis for the "drifting" state
    if (!this.drifting && slide > P.driftEnter && this.speed > 9) {
      this.drifting = true;
    }
    if (this.drifting && (slide < 3.4 || this.speed < 7 || this.vF < 2)) {
      this.drifting = false;
    }

    // grip transitions: snaps loose fast, recovers smoothly (drift carries)
    const gripRate = targetGrip < this.grip ? P.gripBreakRate : P.gripRecoverRate;
    this.grip += (targetGrip - this.grip) * Math.min(1, gripRate * dt);

    // handbrake kick: a fresh press at speed throws the rear out instantly
    if (this.inHandbrake > 0.5 && this.prevHandbrake <= 0.5 && this.vF > 9) {
      const kickDir = steer !== 0 ? Math.sign(steer)
        : Math.sign(this.vL || 1);
      this.vL += kickDir * Math.min(7, this.vF * P.kickGain);
      this.grip = Math.min(this.grip, P.driftGrip * 0.7);
    }
    this.prevHandbrake = this.inHandbrake;

    // throttle-oversteer: power extends an established slide
    if (this.drifting && this.inThrottle > 0.4 && this.vF > 10) {
      const dir = Math.sign(this.vL || steer || 1);
      this.vL += dir * P.powerSlideGain * this.inThrottle * dt;
    }

    // handbrake hold + steering keeps feeding lateral velocity
    if (this.inHandbrake > 0.5 && Math.abs(steer) > 0.25 && this.vF > 7) {
      this.vL += this.vF * 1.05 * steer * dt * 1.45;
      this.vF *= (1 - P.driftScrub * dt);
    }

    // lateral grip decay (the actual slide loss)
    const decay = Math.exp(-this.grip * dt);
    this.vL *= decay;

    // ---- steering ----
    const absVF = Math.abs(this.vF);
    // counter-steer / slide authority: extra yaw while sliding (donut feel)
    const slideFactor = clamp01(slide / 12);
    const driftYawBoost = 1 + slideFactor * P.driftYawBoost;
    const steerRate = 2.6 / (1 + absVF * 0.05) * driftYawBoost;
    let yawRate = 0;
    if (!this.airborne) {
      yawRate = steer * steerRate * clamp(absVF / 8, 0, 1) * Math.sign(this.vF || 1);
    } else {
      yawRate = steer * 0.7;
    }
    this.heading = wrapAngle(this.heading + yawRate * dt);
    // visual steer angle (bigger lock while drifting, looks planted)
    const steerLock = this.drifting ? 0.42 : clamp(0.5 - absVF * 0.007, 0.14, 0.5);
    this.steerAngle = steer * steerLock;

    // recompose velocity
    const nfx = Math.sin(this.heading), nfz = Math.cos(this.heading);
    const nlx = nfz, nlz = -nfx;
    this.vx = nfx * this.vF + nlx * this.vL;
    this.vz = nfz * this.vF + nlz * this.vL;

    // ---- spin-recovery assist: past ~43 degrees of slide, gently yaw the
    // car back toward its travel vector so wild slides stay catchable and
    // satisfying to save (arcade forgiveness, never a hard snap)
    if (!this.airborne && this.speed > 6) {
      const slipMag = Math.abs(this.driftAngle);
      if (slipMag > 0.75) {
        const velYaw = Math.atan2(this.vx, this.vz);
        const corr = wrapAngle(velYaw - this.heading) * clamp01((slipMag - 0.75) / 0.6);
        this.heading = wrapAngle(this.heading + clamp(corr, -1.2, 1.2) * 1.1 * dt);
        this.vL *= Math.exp(-0.9 * dt);
      }
    }

    // ---- drift derived state / rewards ----
    this.driftAngle = this.speed > 4
      ? Math.atan2(this.vL, Math.abs(this.vF) + 2)
      : 0;
    if (this.drifting) {
      this.driftT += dt;
      const ang = Math.abs(this.driftAngle);
      this.driftMeters += this.speed * dt * (0.5 + clamp01(ang / 0.6));
      this.driftNitroPool += P.driftNitroRate * dt * (0.35 + clamp01(ang / 0.5));
    } else {
      this.driftT = 0;
    }

    // ---- vertical / ramps / air ----
    const ground = world.groundHeightAt(this.x, this.z);
    if (!this.airborne) {
      const prevGround = this.y;
      this.y = ground;
      // drove off an edge? (ground dropped away sharply)
      if (prevGround - ground > 1.2 && absVF > 10) {
        this.airborne = true;
        this.vy = ((prevGround - ground) / Math.max(0.05, Math.abs(this.vF) * dt)) * this.vF * 0.5;
        this.vy = clamp(this.vy, 2, 12);
      }
    }
    if (this.airborne) {
      this.vy -= 22 * dt;
      this.y += this.vy * dt;
      if (this.y <= ground) {
        this.y = ground;
        this.landedHard = this.vy < -9;
        this.airborne = false;
        this.vy = 0;
        this.vF *= 0.96;
      }
    }

    // ---- derived state ----
    this.speed = Math.hypot(this.vx, this.vz);
    this.slip = clamp01(Math.abs(this.driftAngle) / 0.85);
    this.distance += this.speed * dt;
    this.maxSpeedSeen = Math.max(this.maxSpeedSeen, this.speed);

    // fake gearbox for audio/HUD: 5 gears
    const spans = [0, 10, 21, 33, 45, 68];
    let g = 1;
    for (let i = 1; i < spans.length; i++) {
      if (this.vF >= spans[i - 1] && this.vF < spans[i]) { g = i; break; }
      g = 5;
    }
    this.gear = this.reversing ? 0 : g;
    const lo = spans[this.gear === 0 ? 0 : this.gear - 1];
    const hi = spans[this.gear === 0 ? 1 : this.gear];
    this.rpm = clamp((this.vF - lo) / Math.max(1, hi - lo), 0, 1);
    // wheel spin breaks loose while sliding (visual + audio flavor)
    this.wheelSpin += (this.vF / 0.46 + (this.drifting ? 9 : 0)) * dt;

    // visual roll & pitch (stronger lean while drifting)
    const driftRoll = clamp(-this.vL * 0.022, -0.26, 0.26);
    const targetRoll = clamp(driftRoll - steer * clamp(this.vF / 40, 0, 1) * 0.10, -0.30, 0.30);
    const targetPitch = clamp((this.inBrake > 0 && this.vF > 2 ? 0.05 : this.inThrottle > 0 ? -0.03 : 0) + (this.airborne ? clamp(this.vy * 0.012, -0.16, 0.22) : 0), -0.2, 0.2);
    this.roll += (targetRoll - this.roll) * Math.min(1, 8 * dt);
    this.pitch += (targetPitch - this.pitch) * Math.min(1, 6 * dt);

    // integrate position
    this.x += this.vx * dt;
    this.z += this.vz * dt;
  }
}
