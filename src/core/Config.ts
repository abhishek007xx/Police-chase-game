// NO ESCAPE: HEAT INFINITY - global tuning constants

import type { PoliceType } from '../types';

// ---------- world ----------
export const PITCH = 84;            // road grid spacing (meters)
export const LINES_HALF = 12;       // road lines per axis: k in [-LINES_HALF, LINES_HALF]
export const EXTENT = PITCH * LINES_HALF;      // 1008
export const WALL = EXTENT + 6;                // perimeter wall
export const ROAD_HALF = 9;         // asphalt half-width
export const WORLD_SIZE = WALL * 2;

// ---------- heat escalation ----------
export interface HeatTier { t: number; name: string; min: number; max: number; }
export const HEAT_TIERS: HeatTier[] = [
  { t: 0,   name: 'PURSUIT',      min: 15,  max: 25 },
  { t: 15,  name: 'AGGRESSIVE',   min: 25,  max: 45 },
  { t: 30,  name: 'EXTREME',      min: 45,  max: 80 },
  { t: 60,  name: 'NIGHTMARE',    min: 80,  max: 120 },
  { t: 90,  name: 'CATASTROPHIC', min: 120, max: 150 },
  { t: 120, name: 'IMPOSSIBLE',   min: 150, max: 200 },
];
export const MAX_POLICE_HARD_CAP = 240;

// ---------- police ----------
export interface PoliceTypeDef {
  r: number; mass: number; health: number; accel: number; top: number; turn: number;
  w: number; h: number; l: number;
}
export const POLICE_TYPES: Record<PoliceType, PoliceTypeDef> = {
  SEDAN:       { r: 2.1, mass: 1.0, health: 55,  accel: 11.5, top: 41, turn: 2.05, w: 2.3, h: 1.35, l: 5.0 },
  INTERCEPTOR: { r: 2.0, mass: 1.0, health: 50,  accel: 14.0, top: 48, turn: 2.15, w: 2.3, h: 1.15, l: 5.2 },
  SUV:         { r: 2.4, mass: 1.8, health: 115, accel: 9.0,  top: 36, turn: 1.75, w: 2.7, h: 1.9,  l: 5.6 },
  SUPER:       { r: 2.0, mass: 1.0, health: 45,  accel: 16.0, top: 56, turn: 2.3,  w: 2.4, h: 1.0,  l: 5.0 },
  TRUCK:       { r: 3.0, mass: 3.2, health: 210, accel: 7.5,  top: 32, turn: 1.45, w: 3.2, h: 2.6,  l: 8.0 },
};
export const POLICE_POOL_CAP: Record<PoliceType, number> = {
  SEDAN: 130, INTERCEPTOR: 45, SUV: 42, SUPER: 20, TRUCK: 12,
};

// ---------- player ----------
export const PLAYER = {
  accel: 12.0,          // m/s^2 engine force
  nitroAccel: 20.0,
  brake: 26.0,
  reverseAccel: 8.0,
  reverseTop: 14.0,
  drag: 0.004,          // quadratic drag coefficient (top speed ~52)
  nitroDrag: 0.00372,   // top speed ~66 with nitro
  rolling: 1.2,
  grip: 7.5,            // lateral velocity decay per second (full grip)
  driftGrip: 1.35,      // grip while handbrake held
  driftHoldGrip: 2.4,   // grip while a drift is committed (after release)
  driftEnter: 4.0,      // lateral speed (m/s) that engages drift mode
  driftScrub: 0.30,     // forward speed scrub per sec while handbrake drifting
  kickGain: 0.25,       // handbrake kick lateral impulse (fraction of vF)
  powerSlideGrip: 0.5,  // grip multiplier when power-sliding
  powerSlideGain: 2.8,  // lateral feed from throttle oversteer in a drift
  gripBreakRate: 10,    // how fast grip drops (per second, smoothed)
  gripRecoverRate: 3.4, // how fast grip recovers after a slide
  driftYawBoost: 0.7,   // extra steering authority while sliding
  driftNitroRate: 3.2,  // nitro per second earned while drifting
  offroadGrip: 3.2,
  offroadDrag: 3.5,
  wheelbase: 2.6,
  r: 2.15,
  mass: 1.0,
  health: 100,
  nitroMax: 100,
  nitroDrain: 24,
  nitroRegen: 7.5,
  nearMissNitro: 12,
  wreckNitro: 22,
  brakeGrip: 0.82,      // grip multiplier while braking hard (trail-braking: the rear goes light)
};

// ---------- pursuit breakers (NFS-style chain takedowns) ----------
export const BREAKER = {
  count: 8,             // set-pieces placed in the city
  radius: 26,           // area of effect around the collapsed structure (m)
  nitro: 30,            // nitro bonus for triggering one
  minSpeed: 12,         // m/s needed to smash the structure
};

// ---------- evade / cooldown (NFS cooldown mode) ----------
export const EVADE = {
  sightRadius: 55,       // cops farther than this do not have a visual
  baseNeed: 6,           // seconds unseen at heat 1 to fill the bar
  perHeat: 1.4,          // extra seconds required per heat level
  grace: 9,              // seconds the field stays "lost" after a full evade
  heal: 30,              // hull patched on a successful evade
};

// ---------- cameras ----------
export const CAM_MODES = ['CHASE', 'HOOD', 'CINEMATIC', 'TOP'] as const;
export type CamMode = typeof CAM_MODES[number];
export const CAM_DEFS: Record<CamMode, { dist: number; height: number; look: number; fov: number; shakeMul: number }> = {
  CHASE:     { dist: 9.0,  height: 3.6, look: 7,  fov: 64, shakeMul: 1.0 },
  HOOD:      { dist: -0.5, height: 1.5, look: 12, fov: 72, shakeMul: 1.25 },
  CINEMATIC: { dist: 13.0, height: 2.2, look: 9,  fov: 58, shakeMul: 1.1 },
  TOP:       { dist: 2.0,  height: 16.0, look: 2, fov: 55, shakeMul: 0.6 },
};

// ---------- colors ----------
export const COLORS = {
  cyan: 0x00f0ff,
  magenta: 0xff2bd6,
  red: 0xff2b4a,
  amber: 0xffb02b,
  violet: 0xb44cff,
  blue: 0x2b6bff,
  white: 0xeafcff,
};

// ---------- settings ----------
export interface Settings {
  quality: 0 | 1 | 2 | 3;      // LOW MED HIGH ULTRA
  adaptive: boolean;
  density: number;             // max active pursuers
  shake: number;               // 0..100
  reducedFlash: boolean;
  musicVol: number;            // 0..100
  sfxVol: number;
  engineVol: number;
  minimap: boolean;
  showFps: boolean;
}
export const DEFAULT_SETTINGS: Settings = {
  quality: 2,
  adaptive: true,
  density: 200,
  shake: 70,
  reducedFlash: false,
  musicVol: 80,
  sfxVol: 90,
  engineVol: 75,
  minimap: true,
  showFps: false,
};

// quality presets: renderScale, bloom, particleBudget, streaks, blob shadows
export const QUALITY_PRESETS = [
  { scale: 0.62, bloom: false, particles: 0.4, streaks: false, shadows: false },
  { scale: 0.8,  bloom: true,  particles: 0.6, streaks: true,  shadows: true },
  { scale: 1.0,  bloom: true,  particles: 1.0, streaks: true,  shadows: true },
  { scale: 1.0,  bloom: true,  particles: 1.3, streaks: true,  shadows: true },
];

// ---------- misc gameplay ----------
export const BUST_TIME = 2.0;            // seconds of being cornered while slow
export const BUST_RADIUS = 20;           // pursuers within this radius
export const BUST_CARS = 4;              // number of pursuers needed
export const BUST_SPEED = 6.5;           // player must be slower than this
export const RESET_PENALTY = 3.0;
export const SIREN_POOL = 9;

// ---------- PIT maneuver ----------
export const PIT = {
  sideOffset: 2.55,       // lateral standoff while lining up (m from player center)
  alignWindow: 1.35,      // allowed lateral error to commit (m)
  executeSpeedBoost: 2.5,// extra m/s while executing the nudge
  playerSpinTime: 1.15,   // seconds the player suffers grip loss after a PIT
  playerYawKick: 0.85,    // base yaw impulse (rad) applied to the player
  counterAssist: 0.65,    // counter-steer grip assist while spinning (0..1)
  cooldown: 7.5,          // seconds before this unit may PIT again
  warnDist: 55,           // HUD warning when a PIT unit is this close & aligned
};

// ---------- ramming ----------
export const RAM = {
  damageMul: 1 + 0.0,     // extra damage factor applied on RAM-role contact (mass-based)
  knockMul: 1.55,        // impulse multiplier on the player when rammed
  burstTime: 1.6,         // seconds of full-throttle charge
  restTime: 3.5,          // cooldown between charges
};

// ---------- spike strips ----------
export const SPIKE = {
  damage: 14,
  shredTime: 9,           // seconds of degraded grip/top speed after shredding tires
  gripMul: 0.52,          // grip multiplier while shredded
  topMul: 0.66,           // top-speed multiplier while shredded
  life: 26,               // strip stays active (s)
};

// ---------- box-in / bust assist ----------
export const BOX = {
  ringStart: 16,          // starting ring radius (m)
  ringMin: 7.5,           // tightening radius
  triggerSpeed: 10.5,     // player slower than this (m/s) invites the box
  escapeSpeed: 13,        // above this the box disbands
  units: 8,               // max units pulled into the box
  slowSpeed: 16.5,        // player speed above which BOX never triggers
};

// ---------- rolling roadblock ----------
export const ROLLBLOCK = {
  deployHeat: 3,          // heat level that unlocks the tactic
  firstT: 26,             // seconds before the first deployment
  interval: [26, 40] as [number, number],
  units: 3,               // cars in the moving wall
  layers: 2,              // walls deep
  layerGap: 55,           // meters between wall layers
  speedMul: 0.62,         // wall holds ~62% of the player's speed
  squeezeDist: 70,       // player closer than this: wall compresses
  squeezeMul: 0.45,       // wall speed while squeezing
  spread: 6.4,            // lateral spacing across the road
  spawnMin: 190,          // deployment distance ahead of the player (m)
  spawnMax: 280,
};

// ---------- helicopter line of sight ----------
export const LOS = {
  blindDelay: 1.6,        // seconds under cover before coordination degrades
  reacquire: 1.0,         // grace after exposure before full coordination
};

// ---------- route memory ----------
export const ROUTE_MEM = {
  decay: 0.97,            // per-sample decay of turn histograms
  maxNodes: 512,          // tracked intersections
  weight: 0.85,           // how strongly habits bias predicted paths
};

// ---------- hit-stop juice ----------
export const HITSTOP = {
  threshold: 17,          // impact magnitude that triggers the freeze
  duration: 0.045,       // seconds of near-frozen time
  scale: 0.10,            // timescale during the freeze
};

// ---------- perimeter hold (anti pile-up) ----------
export const HOLDOFF = {
  pinnedSpeed: 3,         // player slower than this counts as pinned
  pinnedCars: 6,          // pursuers this close while pinned
  pinnedRadius: 12,
  pinnedTime: 2.2,        // seconds pinned before the hold is ordered
  holdSeconds: 6,         // how long units hold the ring
  ringRadius: 15,        // ring distance the units hold
};

// ---------- civilian traffic ----------
export const TRAFFIC = {
  count: 56,              // active civilian cars maintained around the player
  cruiseMin: 10,          // m/s
  cruiseMax: 17,
  lane: 3.4,              // lateral lane offset from the centerline
  panicRadius: 13,        // fast vehicle closer than this panics the driver
  panicSpeed: 16,          // what counts as "fast"
  turnChance: 0.32,      // probability of turning at an intersection
  respawnDist: 560,       // despawn beyond this range
  spawnMin: 140,          // spawn ring around the player
  spawnMax: 480,
  nearMissSpeed: 18,      // relative speed that counts as a near miss
  hitDamage: 0.5,        // damage multiplier vs the player on contact
  wreckLife: 10,          // wrecked cars linger this long (s)
  maxNear: 999,
};

// ---------- undercover units ----------
export const UNDERCOVER = {
  count: 3,               // unmarked cars seeded into traffic
  flipDist: 15,           // player closer than this flips the lights on
  respawnT: 40,           // seconds before a flipped unit is replaced quietly
};

// ---------- radio chatter ----------
export const RADIO = {
  squelchVol: 0.5,
};
