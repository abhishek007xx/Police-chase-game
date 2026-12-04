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
  nitroDrain: 26,
  nitroRegen: 7,
  nearMissNitro: 12,
  wreckNitro: 22,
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
