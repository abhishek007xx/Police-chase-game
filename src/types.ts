// NO ESCAPE: HEAT INFINITY - shared types

export type PoliceType = 'SEDAN' | 'INTERCEPTOR' | 'SUV' | 'SUPER' | 'TRUCK';
export type PoliceRole =
  | 'CHASE'      // trail the player in a pursuit lane, hold formation gap
  | 'INTERCEPT'  // lead-pursuit cut-off + brake-check when ahead
  | 'PIT'        // pull alongside and nudge the player's rear quarter into a spin
  | 'RAM'        // dedicated contact unit: charge the player to damage/shove
  | 'BOX'        // coordinated surround: cut every exit quadrant, enable busted
  | 'BLOCK'      // parked roadblock / ambush unit
  | 'PATROL';    // menu ambience
export type PoliceState = 'SPAWN' | 'DRIVE' | 'STAGGER' | 'WRECK' | 'GONE';
export type PitPhase = 'APPROACH' | 'ALIGN' | 'EXECUTE' | 'DONE';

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
  slotAngle: number;      // box/pincer ring slot (radians, absolute world angle)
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
  // ---- new tactical state ----
  laneOffset: number;     // pursuit-lane lateral offset in meters (relative to player heading)
  laneT: number;          // lane reshuffle timer
  pitSide: number;        // +1 pit from player's right, -1 from left
  pitPhase: PitPhase;
  pitT: number;           // phase timer / cooldown
  ramT: number;           // ram burst timer (0 = not charging)
  boxSlot: number;        // assigned quadrant index (0..7)
  skill: number;          // 0..1 driver skill (corner speed, recovery speed)
  spinT: number;         // >0: recovering from a spin (recovery steering)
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

// deployable spike strip across a road
export interface SpikeStrip {
  active: boolean;
  x: number; z: number;    // center of the strip
  heading: number;         // 0 = spans the z axis (cars travel along x cross it)
  len: number;             // length across the road
  life: number;            // seconds until retract
  mesh: number;            // instanced mesh slot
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
  | { t: 'dronehit' }
  | { t: 'pit'; x: number; z: number; side: number; impact: number }   // PIT executed against the player
  | { t: 'pitwarn'; side: number }                                     // a PIT unit is lining the player up
  | { t: 'spike'; x: number; z: number }                               // player drove over a spike strip
  | { t: 'box' }                                                        // box-in started
  | { t: 'dispatch'; text: string };                                   // radio chatter line

export interface Records {
  bestTime: number;
  bestMaxPursuers: number;
  bestKills: number;
  bestDistance: number;
  bestNearMiss: number;
  runs: number;
  lastTime: number;
}
