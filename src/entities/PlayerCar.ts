// Player car: momentum-based arcade physics with drift, nitro, air time,
// damage model and audio-relevant derived state (rpm, gear, slip).

import { PLAYER } from '../core/Config';
import { clamp, wrapAngle } from '../utils/math';

export class PlayerCar {
  x = 0; z = 0; y = 0;
  vx = 0; vz = 0;
  vy = 0;             // vertical velocity (airborne)
  airborne = false;
  heading = 0;        // yaw, forward = (sin h, cos h)
  speed = 0;          // |velocity|
  vF = 0;             // forward speed
  vL = 0;             // lateral speed
  slip = 0;           // 0..1 drift intensity
  offroad = false;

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

  reset(x: number, z: number, heading: number): void {
    this.x = x; this.z = z; this.y = 0;
    this.vx = 0; this.vz = 0; this.vy = 0;
    this.airborne = false;
    this.heading = heading;
    this.speed = this.vF = this.vL = 0;
    this.slip = 0;
    this.health = PLAYER.health;
    this.nitro = PLAYER.nitroMax;
    this.nitroActive = false;
    this.gear = 1; this.rpm = 0;
    this.distance = 0; this.maxSpeedSeen = 0;
    this.roll = this.pitch = 0;
  }

  get wrecked(): boolean { return this.health <= 0; }

  applyDamage(amount: number): void {
    if (amount <= 0) return;
    this.health = Math.max(0, this.health - amount);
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
    const speedCapMul = critHealth ? 0.6 : 1;

    // ---- nitro ----
    this.nitroActive = this.inNitro > 0.5 && this.nitro > 0 && !this.reversing && this.health > 0;
    if (this.nitroActive) {
      this.nitro = Math.max(0, this.nitro - P.nitroDrain * dt);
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
      // drag & rolling resistance
      const drag = dragBase * this.vF * Math.abs(this.vF) + P.rolling * (this.offroad ? 3 : 1) * Math.sign(this.vF);
      this.vF -= drag * dt;
      if (Math.abs(this.vF) < 0.4 && this.inThrottle === 0) this.vF = 0;
    }

    const topSpeed = (this.nitroActive ? 66 : 52) * speedCapMul;
    this.vF = clamp(this.vF, -P.reverseTop, topSpeed);

    // ---- lateral grip / drift ----
    let grip = P.grip;
    if (this.inHandbrake > 0.5) grip = P.driftGrip;
    if (this.offroad) grip = Math.min(grip, P.offroadGrip);
    if (this.airborne) grip = 0.4;
    // power slide: heavy throttle + steering at speed loosens grip slightly
    if (this.inThrottle > 0.5 && Math.abs(this.inSteer) > 0.4 && this.vF > 24) {
      grip *= 0.72;
    }
    // handbrake converts some forward motion to lateral when turning
    if (this.inHandbrake > 0.5 && Math.abs(this.inSteer) > 0.3 && this.vF > 10) {
      this.vL += this.vF * 0.9 * this.inSteer * dt * 1.35;
      this.vF *= (1 - 0.55 * dt);
    }
    const decay = Math.exp(-grip * dt);
    this.vL *= decay;

    // ---- steering ----
    const absVF = Math.abs(this.vF);
    const steerRate = 2.5 / (1 + absVF * 0.055) * (this.inHandbrake > 0.5 && absVF > 12 ? 1.35 : 1);
    let yawRate = 0;
    if (!this.airborne) {
      yawRate = this.inSteer * steerRate * clamp(absVF / 8, 0, 1) * Math.sign(this.vF || 1);
    } else {
      yawRate = this.inSteer * 0.7;
    }
    this.heading = wrapAngle(this.heading + yawRate * dt);
    this.steerAngle = this.inSteer * clamp(0.5 - absVF * 0.007, 0.14, 0.5);

    // recompose velocity
    const nfx = Math.sin(this.heading), nfz = Math.cos(this.heading);
    const nlx = nfz, nlz = -nfx;
    this.vx = nfx * this.vF + nlx * this.vL;
    this.vz = nfz * this.vF + nlz * this.vL;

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
    this.slip = clamp(Math.abs(this.vL) / Math.max(6, this.speed * 0.55), 0, 1);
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
    this.wheelSpin += (this.vF / 0.46) * dt;

    // visual roll & pitch
    const targetRoll = clamp(-this.vL * 0.018 - this.inSteer * clamp(this.vF / 40, 0, 1) * 0.10, -0.22, 0.22);
    const targetPitch = clamp((this.inBrake > 0 && this.vF > 2 ? 0.05 : this.inThrottle > 0 ? -0.03 : 0) + (this.airborne ? clamp(this.vy * 0.012, -0.16, 0.22) : 0), -0.2, 0.2);
    this.roll += (targetRoll - this.roll) * Math.min(1, 8 * dt);
    this.pitch += (targetPitch - this.pitch) * Math.min(1, 6 * dt);

    // integrate position
    this.x += this.vx * dt;
    this.z += this.vz * dt;
  }

  landedHard = false;
}
