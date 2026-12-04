// NO ESCAPE: HEAT INFINITY - shared types

export type PoliceType = 'SEDAN' | 'INTERCEPTOR' | 'SUV' | 'SUPER' | 'TRUCK';
export type PoliceRole = 'CHASE' | 'INTERCEPT' | 'BLOCK' | 'PINCER' | 'PATROL';
export type PoliceState = 'SPAWN' | 'DRIVE' | 'STAGGER' | 'WRECK' | 'GONE';

export interface PoliceEnt {
  active: boolean;
  id: number;
  type: PoliceType;
  role: PoliceRole;
  state: PoliceState;
  x: number; z: number; y: number;
  vx: number; vz: number;
  heading: number;
  speed: number;          // forward speed along heading
  health: number; maxHealth: number;
  r: number; mass: number; accel: number; top: number; turn: number;
  stateT: number;
  stuckT: number; revT: number;
  thinkT: number;         // staggered AI decision timer
  thinkInterval: number;  // seconds between decisions for this unit
  desiredSpeed: number;
  targetHeading: number;
  blocked: boolean;       // parked (roadblock hold)
  wpX: number; wpZ: number; wpReached: boolean;
  targetX: number; targetZ: number;
  pathT: number;          // waypoint recompute timer
  node: number;           // current graph node index
  slotAngle: number;      // pincer angle slot
  hidden: boolean;        // ambush / roadblock pre-hide
  flashPhase: number;
  hitCd: number;          // player-damage cooldown for this unit
  nearMissCd: number;
  blockX: number; blockZ: number; blockHeading: number; // parked roadblock placement
  lastSeen: number;
  smokeT: number;
  smokeEmit: boolean;
  wreckSpin: number;
  slot: number;           // instanced mesh slot
  wheelSpin: number;      // accumulated wheel rotation (radians)
  wheelVis: boolean;      // wheels currently rendered
}

export interface DroneState {
  active: boolean;
  x: number; z: number; y: number;
  vx: number; vz: number;
  life: number;
  armed: boolean;
}

export interface HeliState {
  x: number; z: number; y: number;
  tx: number; tz: number;
  rotor: number;
  active: boolean;
}

export interface RampDef {
  x: number; z: number;      // start edge center
  dx: number; dz: number;    // unit direction (up-slope)
  len: number; w: number; h: number;
  minX: number; maxX: number; minZ: number; maxZ: number;
}

export interface Barrier {
  active: boolean;
  x: number; z: number;
  heading: number;
  idx: number;
}

export interface Aabb { minX: number; maxX: number; minZ: number; maxZ: number; }

export type GameEvent =
  | { t: 'crash'; x: number; z: number; impact: number; player: boolean }
  | { t: 'wreck'; x: number; z: number; byPlayer: boolean }
  | { t: 'barrier'; x: number; z: number }
  | { t: 'nearmiss'; impact: number }
  | { t: 'land'; hard: boolean }
  | { t: 'jump' }
  | { t: 'nitro' }
  | { t: 'warn' }        // reinforcement wave spawned
  | { t: 'roadblock' }
  | { t: 'ambush' }
  | { t: 'heli' }
  | { t: 'dronehit' };

export interface Records {
  bestTime: number;
  bestMaxPursuers: number;
  bestKills: number;
  bestDistance: number;
  bestNearMiss: number;
  runs: number;
  lastTime: number;
}
