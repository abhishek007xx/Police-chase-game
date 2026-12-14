// NO ESCAPE: HEAT INFINITY - global tuning constants

import type { PoliceType } from '../types';

// ---------- world ----------
export const PITCH = 120;            // 120m metropolitan arterial spacing (6x6 km persistent city)
export const LINES_HALF = 25;        // span [-3000m, +3000m] = 6.0 km x 6.0 km Shanghai metropolis
export const EXTENT = PITCH * LINES_HALF;      // 3000m half-extent (6.0 km span)
export const WALL = EXTENT + 18;               // perimeter boundary (6.036 km total)
export const ROAD_HALF = 12.5;       // default boulevard half-width (25m wide; per-segment widths 14m..30m)
export const WORLD_SIZE = WALL * 2;
export const CHUNK_SIZE = 300;       // 300m x 300m deterministic streaming chunks (20 x 20 = 400 chunks)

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
  // Tier 1 (Low-Level Beat Patrol) -> Tier 5 (Elite Cyber-Apex Hyper-Interceptor)
  SEDAN:       { r: 2.1, mass: 0.95, health: 48,  accel: 16.5, top: 60, turn: 2.05, w: 2.3, h: 1.35, l: 5.0 },
  BIKE:        { r: 1.15,mass: 0.42, health: 26,  accel: 27.0, top: 77, turn: 3.35, w: 0.92,h: 1.35, l: 2.45 },
  SUV:         { r: 2.4, mass: 2.15, health: 138, accel: 15.2, top: 58, turn: 1.95, w: 2.7, h: 1.9,  l: 5.6 },
  INTERCEPTOR: { r: 2.0, mass: 1.08, health: 64,  accel: 23.0, top: 76, turn: 2.55, w: 2.3, h: 1.15, l: 5.2 },
  TRUCK:       { r: 3.0, mass: 3.80, health: 260, accel: 13.5, top: 53, turn: 1.60, w: 3.2, h: 2.6,  l: 8.0 },
  SUPER:       { r: 2.0, mass: 1.12, health: 74,  accel: 27.5, top: 89, turn: 2.80, w: 2.4, h: 1.0,  l: 5.0 },
};
export const POLICE_POOL_CAP: Record<PoliceType, number> = {
  SEDAN: 115, INTERCEPTOR: 45, SUV: 46, SUPER: 20, TRUCK: 16, BIKE: 36,
};

// ---------- player ----------
export const PLAYER = {
  accel: 24.0,          // m/s^2 supercar engine force
  nitroAccel: 38.0,
  brake: 42.0,
  reverseAccel: 11.0,
  reverseTop: 18.0,
  drag: 0.0033,         // quadratic drag (~76 m/s = 274 km/h base)
  nitroDrag: 0.0029,    // (~98 m/s = 353 km/h on nitro)
  rolling: 1.2,
  grip: 11.5,           // lateral velocity decay per second (crisp planted grip)
  driftGrip: 2.3,       // grip while handbrake held
  driftHoldGrip: 3.3,   // grip while a drift is committed (after release)
  driftEnter: 3.4,      // lateral speed (m/s) that engages drift mode
  driftScrub: 0.12,     // forward speed scrub per sec while handbrake drifting
  kickGain: 0.14,       // handbrake yaw turn-in pulse scale
  powerSlideGrip: 0.5,  // grip multiplier when power-sliding
  powerSlideGain: 2.8,  // legacy tuning ref
  gripBreakRate: 12,    // how fast grip drops (per second, smoothed)
  gripRecoverRate: 4.8, // how fast grip recovers after a slide
  driftYawBoost: 0.55,  // extra steering authority while sliding
  driftNitroRate: 5.5,  // nitro per second earned while drifting
  offroadGrip: 4.0,
  offroadDrag: 3.2,
  wheelbase: 2.6,
  r: 2.15,
  mass: 1.0,
  health: 100,
  nitroMax: 100,
  nitroDrain: 21,
  nitroRegen: 9.5,
  nearMissNitro: 16,
  wreckNitro: 26,
  brakeGrip: 0.82,      // grip multiplier while braking hard (trail-braking)
};

// ---------- pursuit breakers (NFS-style chain takedowns) ----------
export const BREAKER = {
  count: 16,            // set-pieces placed across city sectors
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
export const CAM_DEFS: Record<CamMode, { dist: number; height: number; look: number; fov: number }> = {
  CHASE:     { dist: 9.4,  height: 3.9, look: 8.5, fov: 62 },
  HOOD:      { dist: -0.5, height: 1.5, look: 12, fov: 72 },
  CINEMATIC: { dist: 13.0, height: 2.2, look: 9,  fov: 58 },
  TOP:       { dist: 2.0,  height: 16.0, look: 2, fov: 55 },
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
  reducedFlash: boolean;
  musicVol: number;            // 0..100
  sfxVol: number;
  engineVol: number;
  minimap: boolean;
  minimapRotate: boolean;
  showFps: boolean;
}
export const DEFAULT_SETTINGS: Settings = {
  quality: 2,
  adaptive: true,
  density: 200,
  reducedFlash: false,
  musicVol: 80,
  sfxVol: 90,
  engineVol: 75,
  minimap: true,
  minimapRotate: true,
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
export const BUST_TIME = 2.4;            // seconds of being cornered while slow
export const BUST_RADIUS = 22;           // pursuers within this radius
export const BUST_CARS = 4;              // number of pursuers needed
export const BUST_SPEED = 7.5;           // player must be slower than this
export const RESET_PENALTY = 3.0;
export const SIREN_POOL = 9;

// ---------- NFS revival / shockwave breakout ----------
export const REVIVAL = {
  startCount: 3,         // 3 second-chance breakouts per run
  maxCount: 3,
  killsToRecharge: 10,   // earn +1 revival charge every 10 takedowns (or on full evade)
  shockRadius: 36,       // shockwave blasts every surrounding cop away (m)
  armorTime: 3.0,        // seconds of breakout invulnerability + ram-through
  healFrac: 0.72,        // hull restored on revival
};

// ---------- NFS dual-flank pincer squeeze & door-to-door shove ----------
export const PINCER = {
  deployHeat: 1,
  flankOffset: 4.4,      // starting lateral standoff alongside player doors (m)
  squeezeOffset: 2.02,   // aggressive door-to-door lateral shove corridor (m)
};

// ---------- police grappling tether cable ("rassi" winch) ----------
export const TETHER = {
  deployHeat: 1,         // active once pursuit intensifies (after warm-up seconds)
  warmupSec: 18,         // grace window at start of run before first grapple
  maxCables: 2,          // up to 2 simultaneous cables
  attachMin: 11,         // min range to launch grapple harpoon (m)
  attachMax: 34,         // max range to launch grapple harpoon (m)
  breakDist: 54,         // pulling beyond this snaps the cable (m)
  dragPerCable: 0.13,    // top-speed reduction per latched cable
  pullForce: 8.5,        // gentle backward/lateral tug acceleration (m/s^2)
  cooldown: 16,          // per-unit cooldown after snap (s)
  globalCooldown: 9.5,   // minimum gap between fresh grapple launches (s)
  snapSpinRad: 1.20,     // accumulated heading whip (~68 deg) snaps cable!
};

// ---------- helicopter SWAT fast-rope roof drop ----------
export const HELI_SWAT = {
  rappelDuration: 2.15,  // readable fast-rope descent window (dodgeable!)
  dropRadius: 27,        // horizontal lock cone beneath chopper (m)
  dodgeRadius: 28,       // escape outside this distance to dodge drop (m)
  cooldown: 22,          // seconds before next SWAT drop attempt
  speedMul: 0.86,        // slight drag while SWAT clings to roof
  dps: 1.3,              // mild roof disruption chip damage per second
};

// ---------- NFS cruiser tailgate EMP lock-on ----------
export const COP_EMP = {
  deployHeat: 4,
  range: 30,             // max beam lock range (m)
  lockTime: 2.4,         // seconds to finish lock before speed zap
  cooldown: 14,          // seconds before same cruiser can lock again
  speedMul: 0.68,        // speed multiplier on EMP hit
};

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
  ringMin: 8.8,           // tightening radius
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
  spread: 7.8,            // lateral spacing across the 25m wide road
  spawnMin: 355,          // spawn far ahead beyond fog mist so walls never pop in!
  spawnMax: 440,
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
  count: 22,              // light, realistic city traffic presence around the player
  cruiseMin: 15,          // m/s
  cruiseMax: 24,
  lane: 4.8,              // right-hand lane offset on wide 24m boulevards
  panicRadius: 14,        // fast vehicle closer than this panics the driver
  panicSpeed: 16,         // what counts as "fast"
  turnChance: 0.30,       // probability of turning at an intersection
  respawnDist: 560,       // despawn beyond this range
  spawnMin: 130,          // spawn ring around the player
  spawnMax: 480,
  nearMissSpeed: 24,      // relative speed that counts as a near miss
  hitDamage: 0.05,        // very light damage vs player when clipping civilian traffic
  wreckLife: 10,          // wrecked cars linger this long (s)
  maxNear: 999,
};

// ---------- undercover units ----------
export const UNDERCOVER = {
  count: 2,               // unmarked cars seeded into light traffic
  flipDist: 15,           // player closer than this flips the lights on
  respawnT: 40,           // seconds before a flipped unit is replaced quietly
};

// ---------- radio chatter ----------
export const RADIO = {
  squelchVol: 0.5,
};

// ---------- overdrive (hyper-boost state) ----------
export const OVERDRIVE = {
  duration: 6.2,       // seconds of god-mode hyper-speed
  topSpeed: 112,       // m/s (~403 km/h base, 450+ on hypercars)
  accel: 48,           // m/s^2
  drag: 0.0025,
  ramDmgMul: 3.5,      // outgoing collision damage multiplier
  selfDmgMul: 0.2,     // incoming hull damage multiplier
  shockRadius: 15,     // activation shockwave radius (m)
  gainNearMiss: 14,
  gainTakedown: 22,
  gainBreaker: 35,
  gainDriftSec: 7.5,
  gainJump: 12,
  gainCounterPit: 26,
};

// ---------- speed traps (NFS star cameras across straightaways) ----------
export const SPEED_TRAP = {
  count: 16,
  radius: 14.0,        // detection width across 25m wide road (m)
  cooldown: 25,        // seconds before trap re-arms
  star1: 180,          // km/h thresholds
  star2: 250,
  star3: 310,
};

// ---------- EMP pulse (tactical counter-tech) ----------
export const EMP = {
  cooldown: 18,        // seconds between pulses
  killRefund: 1.5,     // seconds shaved per player takedown
  radius: 24,          // ground stagger radius (m)
  droneRadius: 42,     // drone fry radius (m)
  staggerTime: 2.8,    // seconds police are disabled
};

// ---------- combo multiplier ----------
export const COMBO = {
  window: 4.5,         // seconds before combo banks
  maxMult: 10,
};

// ---------- drive-through repair & nitro bays ----------
export const REPAIR = {
  count: 8,
  radius: 5.8,         // trigger radius (m)
  heal: 45,            // hull restored
  nitro: 35,           // nitro added
  cooldown: 40,        // seconds before bay reactivates
};

// ---------- rhino head-on armored charge (Heat 4+) ----------
export const RHINO = {
  deployHeat: 4,
  firstT: 14,          // seconds after reaching Heat 4
  interval: [28, 40] as [number, number],
  units: 2,            // 3 at Heat 5+
  chargeSpeed: 64,     // m/s head-on boost
  spawnDist: 385,      // m ahead beyond mist horizon so Rhinos roar in naturally!
};

// ---------- orbital / heli EMP strike zones (Heat 6) ----------
export const STRIKE = {
  deployHeat: 6,
  interval: [10, 15] as [number, number],
  delay: 1.65,         // seconds warning telegraph before blast
  radius: 14,          // blast radius (m)
  dodgeRadius: 23,     // outer threshold to award "STRIKE DODGED"
  damage: 18,
  shredTime: 4.5,
};

// ---------- game modes ----------
export type GameModeId = 'endless' | 'rivals' | 'rampage' | 'gauntlet' | 'daily';
export const GAME_MODES: Record<GameModeId, { id: GameModeId; name: string; sub: string }> = {
  endless:  { id: 'endless',  name: 'ESCAPE',    sub: 'Outrun Shanghai Police & breach Sector 09 Escape Gate — or survive forever.' },
  rivals:   { id: 'rivals',   name: 'RIVALS',    sub: 'Race 4 Blacklist Supercars to Sector 09 Escape Gate while police raid the pack!' },
  rampage:  { id: 'rampage',  name: 'RAMPAGE',   sub: '2:00 Takedown Blitz starting at Heat 3. Wreck everything.' },
  gauntlet: { id: 'gauntlet', name: 'GAUNTLET',  sub: 'Hit 10 city checkpoints under Heat 4+ lockdown to escape.' },
  daily:    { id: 'daily',    name: 'DAILY RUN', sub: 'Deterministic daily contracts & city run for today.' },
};

// ---------- garage performance tuning shop (Lv 0 = Stock -> Lv 5 = Pro-Stage) ----------
export const TUNING_MAX_LEVEL = 5;
export const TUNING_COSTS = [1200, 2800, 5200, 8800, 14000] as const;
export const DEFAULT_TUNING = { engine: 0, turbo: 0, nitro: 0, armor: 0, tires: 0 };
export const TUNING_PARTS = [
  { id: 'engine', name: 'V10 ENGINE BLOCK',  desc: '+3.2% Top Speed · +3.5% Accel / lv', statIdx: 0 },
  { id: 'turbo',  name: 'TWIN-TURBO KIT',    desc: '+3.5% Nitro Speed · +5.5% Regen / lv', statIdx: 1 },
  { id: 'nitro',  name: 'NITROUS TANK',      desc: '-6.5% Drain · +8% Overdrive Gain / lv', statIdx: 1 },
  { id: 'armor',  name: 'ARMORED CHASSIS',   desc: '+12% Max HP · +7% Ram Power / lv', statIdx: 3 },
  { id: 'tires',  name: 'PRO SLICK TIRES',   desc: '+3.5% Grip · +5% Drift Boost / lv', statIdx: 2 },
] as const;

// ---------- underground blacklist AI rival racers ----------
export const RIVAL_DEFS = [
  { name: 'KAI // KITSUNE',    tag: 'FINANCIAL EXPRESS', colorHex: 0xff2b6a, neonHex: 0xff2bd6, routeBias: 'financial' as const,  topSpeed: 79, accel: 31, laneOff: -4.2 },
  { name: 'VEX // PHANTOM',    tag: 'WATERFRONT GHOST',  colorHex: 0x00d8ff, neonHex: 0x00f0ff, routeBias: 'waterfront' as const, topSpeed: 77, accel: 30, laneOff:  4.2 },
  { name: 'SORA // DRIFT KING', tag: 'SKYWAY RUNNER',    colorHex: 0xffb824, neonHex: 0xffd24a, routeBias: 'expressway' as const, topSpeed: 81, accel: 32, laneOff: -2.0 },
  { name: 'RYU // APEX ZERO',  tag: 'PORT INTERCEPTOR',  colorHex: 0x26ff8e, neonHex: 0x00ffb2, routeBias: 'industrial' as const, topSpeed: 76, accel: 31, laneOff:  2.0 },
] as const;

// ---------- unlockable player cars ----------
export type CarProfile = 'wedge' | 'cyber' | 'widebody' | 'muscle' | 'hyper' | 'stealth';
export interface CarDef {
  id: string;
  name: string;
  tag: string;
  cost: number;
  heat6Free?: boolean;
  profile: CarProfile;
  topMul: number;
  accelMul: number;
  driftNitroMul: number;
  driftGripMul: number;
  mass: number;
  maxHealth: number;
  empCdMul: number;
  adrenalineMul: number;
  enginePitch: number;
  stats: [number, number, number, number]; // SPD, ACC, DRF, ARM (0..100)
}
export const CAR_DEFS: CarDef[] = [
  {
    id: 'vex01', name: 'M3 GTR-X', tag: 'BMW M-SPORT COUPE', cost: 0,
    profile: 'wedge', topMul: 1.0, accelMul: 1.0, driftNitroMul: 1.0, driftGripMul: 1.0,
    mass: 1.0, maxHealth: 100, empCdMul: 1.0, adrenalineMul: 1.0, enginePitch: 1.0,
    stats: [78, 76, 76, 68],
  },
  {
    id: 'nightrunner', name: 'KAZE-2099', tag: 'NEO-TOKYO CYBER HYPERCAR', cost: 0,
    profile: 'cyber', topMul: 1.06, accelMul: 1.08, driftNitroMul: 1.30, driftGripMul: 1.04,
    mass: 0.96, maxHealth: 105, empCdMul: 0.92, adrenalineMul: 1.15, enginePitch: 1.18,
    stats: [92, 90, 88, 74],
  },
  {
    id: 'shogun', name: 'SHOGUN DRIFT', tag: 'WIDEBODY DRIFTER', cost: 4500,
    profile: 'widebody', topMul: 0.98, accelMul: 1.06, driftNitroMul: 1.85, driftGripMul: 0.82,
    mass: 0.92, maxHealth: 90, empCdMul: 0.95, adrenalineMul: 1.15, enginePitch: 1.16,
    stats: [74, 82, 98, 60],
  },
  {
    id: 'titan', name: 'TITAN V8', tag: 'ARMORED JUGGERNAUT', cost: 9000,
    profile: 'muscle', topMul: 0.95, accelMul: 1.04, driftNitroMul: 1.0, driftGripMul: 1.08,
    mass: 1.95, maxHealth: 150, empCdMul: 1.05, adrenalineMul: 1.0, enginePitch: 0.78,
    stats: [70, 80, 68, 100],
  },
  {
    id: 'spectre', name: 'SPECTRE GT', tag: 'HYPER INTERCEPTOR', cost: 16000,
    profile: 'hyper', topMul: 1.16, accelMul: 1.22, driftNitroMul: 1.1, driftGripMul: 1.12,
    mass: 0.85, maxHealth: 80, empCdMul: 0.9, adrenalineMul: 1.1, enginePitch: 1.26,
    stats: [100, 98, 72, 52],
  },
  {
    id: 'apex_gt', name: 'SHANGHAI APEX GT', tag: 'PUDONG TRACK HYPERCAR', cost: 19500,
    profile: 'hyper', topMul: 1.14, accelMul: 1.18, driftNitroMul: 1.55, driftGripMul: 1.06,
    mass: 1.02, maxHealth: 105, empCdMul: 0.85, adrenalineMul: 1.25, enginePitch: 1.22,
    stats: [98, 96, 92, 74],
  },
  {
    id: 'wraith', name: 'WRAITH ∞', tag: 'PROTOTYPE STEALTH', cost: 28000, heat6Free: true,
    profile: 'stealth', topMul: 1.12, accelMul: 1.16, driftNitroMul: 1.45, driftGripMul: 0.92,
    mass: 1.25, maxHealth: 120, empCdMul: 0.72, adrenalineMul: 1.35, enginePitch: 1.08,
    stats: [95, 94, 90, 86],
  },
  {
    id: 'phantom_v12', name: 'PHANTOM V12 EX', tag: 'ARMORED NIGHT HYPER-COUPE', cost: 34000,
    profile: 'stealth', topMul: 1.18, accelMul: 1.24, driftNitroMul: 1.35, driftGripMul: 1.10,
    mass: 1.55, maxHealth: 145, empCdMul: 0.78, adrenalineMul: 1.30, enginePitch: 0.94,
    stats: [100, 100, 88, 96],
  },
];

export const PAINT_PRESETS = [
  { name: 'M3 Silver',       hex: 0xd8e2ee, css: '#d8e2ee' },
  { name: 'Obsidian Carbon', hex: 0x0d1018, css: '#0d1018' },
  { name: 'Alpine White',    hex: 0xf0f4fa, css: '#f0f4fa' },
  { name: 'Sapphire Blue',   hex: 0x2664b8, css: '#2664b8' },
  { name: 'Toronto Red',     hex: 0xc22536, css: '#c22536' },
  { name: 'Isle Green',      hex: 0x1e7d5a, css: '#1e7d5a' },
  { name: 'Solar Gold',      hex: 0xd4a030, css: '#d4a030' },
];
export const NEON_PRESETS = [
  { name: 'Cyber Cyan',    hex: 0x00f0ff, css: '#00f0ff' },
  { name: 'Hot Magenta',   hex: 0xff2bd6, css: '#ff2bd6' },
  { name: 'Blood Red',     hex: 0xff2b4a, css: '#ff2b4a' },
  { name: 'Amber Gold',    hex: 0xffb02b, css: '#ffb02b' },
  { name: 'Toxic Emerald', hex: 0x00ffb2, css: '#00ffb2' },
  { name: 'Ultra Violet',  hex: 0xb44cff, css: '#b44cff' },
];
export const FLAME_PRESETS = [
  { name: 'Plasma Blue', hex: 0x66e6ff, css: '#66e6ff' },
  { name: 'Neon Pink',   hex: 0xff44d8, css: '#ff44d8' },
  { name: 'Solar Fire',  hex: 0xff9a3c, css: '#ff9a3c' },
  { name: 'Emerald Ion', hex: 0x38ffaa, css: '#38ffaa' },
];

export const CONTRACT_POOL = [
  { id: 'c_kills',      kind: 'kills',      label: 'DISABLE 6 PURSUERS',      target: 6,   repReward: 400 },
  { id: 'c_combo',      kind: 'combo',      label: 'REACH x5 COMBO',          target: 5,   repReward: 350 },
  { id: 'c_breakers',   kind: 'breakers',   label: 'SMASH 2 BREAKERS',        target: 2,   repReward: 500 },
  { id: 'c_nearmiss',   kind: 'nearmiss',   label: '10 NEAR MISSES',          target: 10,  repReward: 350 },
  { id: 'c_drift',      kind: 'drift',      label: 'DRIFT 400 METERS',        target: 400, repReward: 350 },
  { id: 'c_pits',       kind: 'pits',       label: 'SURVIVE A PIT MANEUVER',  target: 1,   repReward: 450 },
  { id: 'c_counterpit', kind: 'counterpit', label: 'LAND A COUNTER-PIT',      target: 1,   repReward: 500 },
  { id: 'c_speed',      kind: 'speed',      label: 'HIT 260 KM/H',            target: 260, repReward: 400 },
  { id: 'c_evade',      kind: 'evade',      label: 'EVADE THE SWARM ONCE',    target: 1,   repReward: 550 },
  { id: 'c_emp',        kind: 'emp',        label: 'STALL 4 UNITS WITH EMP',  target: 4,   repReward: 450 },
];
