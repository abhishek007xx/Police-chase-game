// NO ESCAPE: HEAT INFINITY - shared types

export type PoliceType = 'SEDAN' | 'INTERCEPTOR' | 'SUV' | 'SUPER' | 'TRUCK';
export type PoliceRole =
  | 'CHASE'      // trail the player in a pursuit lane, hold formation gap
  | 'INTERCEPT'  // lead-pursuit cut-off + brake-check when ahead
  | 'PIT'        // pull alongside and nudge the player's rear quarter into a spin
  | 'RAM'        // dedicated contact unit: charge the player to damage/shove
  | 'BOX'        // coordinated surround: cut every exit quadrant, enable busted
  | 'BLOCK'      // parked roadblock / ambush unit
  | 'ROLLBLOCK'  // rolling roadblock: moving wall ahead of the player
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
  // ---- rolling roadblock ----
  wallLane: number;      // lateral slot across the road (m from center, player-right axis)
  wallLead: number;      // how far ahead of the player this wall unit holds (m)
  wallT: number;        // wall engagement timer (squeeze phase)
  holdOffT: number;     // >0: hold a perimeter ring instead of pressing contact
}

export interface DroneState {
  active: boolean;
  x: number; z: number; y: number;
  vx: number; vz: number;
  life: number;
  armed: boolean;
}

// civilian traffic car (lane follower with panic AI; can seed undercover units)
export interface TrafficEnt {
  active: boolean;
  x: number; z: number;
  heading: number;      // travel heading (sin/cos convention)
  speed: number;       // forward speed (m/s)
  axis: number;        // 0 = travels along x, PI/2 = travels along z
  dir: number;         // +1 / -1 along the axis
  lane: number;        // current lateral offset from road centerline (m)
  cruise: number;      // preferred cruising speed
  panic: number;       // 0..1 panic level
  sway: number;        // visual sway phase
  turnCd: number;      // cooldown before another intersection turn
  willTurn: number;    // 0 = undecided, 1 = will turn, -1 = committed straight
  turnDir: number;     // direction after the planned turn (+1 / -1)
  respawnT: number;    // wait before re-entering the population
  wrecked: boolean;    // knocked out of the pattern (stopped, smoking)
  wreckT: number;      // wreck age
  undercover: boolean; // unmarked police
  colorIdx: number;    // paint slot
  slot: number;        // instanced mesh slot
  brake: boolean;      // braking (brighter tails)
  hitCd: number;       // player-contact cooldown
  nearMissCd: number;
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
  breaker?: boolean;    // pursuit breaker set-piece (area-of-effect takedown)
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
  | { t: 'dispatch'; text: string }                                   // radio chatter line
  | { t: 'rollingblock' }                                             // rolling roadblock deployed
  | { t: 'blind' }                                                     // heli lost the light (player under cover)
  | { t: 'reacquire' }                                                // heli has eyes again
  | { t: 'undercover' }                                                // unmarked unit flipped lights on
  | { t: 'holdoff' }                                                   // perimeter hold (anti pile-up)
  | { t: 'breaker'; x: number; z: number }                            // pursuit breaker smashed by the player
  | { t: 'evaded' };                                                   // cooldown bar filled: the field lost the suspect

export interface Records {
  bestTime: number;
  bestMaxPursuers: number;
  bestKills: number;
  bestDistance: number;
  bestNearMiss: number;
  runs: number;
  lastTime: number;
}
