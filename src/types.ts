// NO ESCAPE: HEAT INFINITY - shared types

export type PoliceType = 'SEDAN' | 'INTERCEPTOR' | 'SUV' | 'SUPER' | 'TRUCK' | 'BIKE';
export type TakedownKind = 'SLAM' | 'COUNTER_PIT' | 'WALL_SHUNT' | 'ROADBLOCK' | 'OVERDRIVE' | 'DOMINO';
export type PoliceRole =
  | 'CHASE'      // trail the player in a pursuit lane, hold formation gap
  | 'INTERCEPT'  // lead-pursuit cut-off + brake-check when ahead
  | 'PIT'        // pull alongside and nudge the player's rear quarter into a spin
  | 'PINCER'     // dual-flank squeeze: two interceptors compress player's lane from both sides
  | 'RAM'        // dedicated contact unit: charge the player to damage/shove
  | 'BOX'        // coordinated surround: cut every exit quadrant, enable busted
  | 'BLOCK'      // parked roadblock / ambush unit
  | 'ROLLBLOCK'  // rolling roadblock: moving wall ahead of the player
  | 'RHINO'      // armored head-on juggernaut charge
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
  recoilT: number;      // >0: post-contact backoff window so units peel away cleanly
  lastPlayerHitT: number; // attribution clock for wall-shunt / domino takedowns
  lastHitKind: TakedownKind;
  // ---- NFS pincer, cruiser EMP & grappling tether cable ----
  pincerSide: number;     // +1 right flank, -1 left flank
  empLockT: number;       // >0: cruiser actively locking EMP laser onto player
  empLockCd: number;      // cooldown before cruiser can lock EMP again
  tethered: boolean;      // true while grappling cable is latched onto player
  tetherT: number;        // elapsed seconds cable has been latched
  tetherCd: number;       // cooldown before this cruiser can fire another cable
  tetherSnapProg: number; // 0..1 tension progress toward snapping via spin/drift/nitro
}

export type DistrictId =
  | 'financial'
  | 'downtown'
  | 'industrial'
  | 'expressway'
  | 'waterfront'
  | 'lockdown';

export type BiomeId = DistrictId;

export interface DistrictInfo {
  id: DistrictId;
  name: string;
  shortName: string;
  color: string;
  accentHex: number;
  secondaryHex: number;
  lampHex: number;
  fogHex: number;
  mapFill: string;
}

export type RoadCategory =
  | 'expressway'
  | 'boulevard'
  | 'coastal'
  | 'avenue'
  | 'street'
  | 'alley'
  | 'bridge'
  | 'tunnel'
  | 'security';

export type RoadNodeKind =
  | '4way'
  | 't'
  | 'curve'
  | 'interchange'
  | 'bridge_head'
  | 'tunnel_portal'
  | 'start'
  | 'gate';

export interface RoadPoint {
  x: number;
  z: number;
  y: number;
}

export interface RoadNode {
  id: number;
  x: number;
  z: number;
  y: number;
  kind: RoadNodeKind;
  district: DistrictId;
  neighbors: number[];
  segmentIds: number[];
}

export interface RoadSegment {
  id: number;
  startNode: number;
  endNode: number;
  connectedSegments: number[];
  points: RoadPoint[];
  length: number;
  lanes: number;
  width: number;
  category: RoadCategory;
  oneWay: boolean;
  elevation: number;
  district: DistrictId;
  isBridge: boolean;
  isTunnel: boolean;
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
}

export interface CityLandmark {
  id: string;
  name: string;
  district: DistrictId;
  x: number;
  z: number;
  height: number;
  color: string;
}

export interface CityStats {
  cityWidthKm: number;
  cityDepthKm: number;
  totalRoadKm: number;
  segmentCount: number;
  nodeCount: number;
  intersectionCount: number;
  districtCount: number;
  totalChunks: number;
  activeVisualChunks: number;
  activeCollisionChunks: number;
  cachedColliders: number;
  pendingChunkBuilds: number;
  disposedChunks: number;
}

export interface BridgeDef {
  x0: number; x1: number;     // world X start/end including approach/exit ramps
  z: number;                  // centerline Z of the elevated highway
  halfW: number;              // half-width of bridge deck (m)
  deckY: number;              // elevated skyway deck height (m)
  rampLen: number;            // smooth approach/exit slope length (m)
  jumpGapX0?: number;         // optional mid-bridge river jump gap start X
  jumpGapX1?: number;         // optional mid-bridge river jump gap end X
  kickerLen?: number;         // optional kicker ramp length leading into jumpGapX0
  kickerBoostH?: number;      // extra kicker lift above deckY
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
  vx: number; vz: number;
  tx: number; tz: number;
  heading: number;
  pitch: number;
  roll: number;
  rotor: number;
  active: boolean;
  // SWAT fast-rope roof drop state
  rappelState: 'IDLE' | 'DESCEND' | 'LANDED';
  rappelT: number;        // 0..1 descent progress down the rope
  rappelCd: number;       // seconds before next SWAT drop attempt
  swatX: number; swatY: number; swatZ: number;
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
  fallT?: number;       // 0 = upright, >0..1 = toppling, >1 = rubble linger
  fallDirX?: number;
  fallDirZ?: number;
}

export interface RepairBay {
  x: number; z: number;
  heading: number;
  cooldown: number;
  idx: number;
}

export interface SpeedTrap {
  x: number; z: number;
  heading: number;
  cooldown: number;
  bestKmh: number;
  idx: number;
}

export interface SkyRing {
  x: number; y: number; z: number;
  heading: number;
  radius: number;
  cooldown: number;
  idx: number;
}

export interface StrikeZone {
  active: boolean;
  x: number; z: number;
  t: number;
  maxT: number;
  radius: number;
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
  | { t: 'evaded' }                                                    // cooldown bar filled: the field lost the suspect
  | { t: 'counterpit'; x: number; z: number }                          // player counter-PITted a pursuer
  | { t: 'takedown'; x: number; z: number; kind: TakedownKind }       // player-attributed wreck
  | { t: 'rhino' }                                                     // head-on Rhino squadron deployed
  | { t: 'apex' }                                                      // elite Apex hypercars entered pursuit
  | { t: 'strike_warn'; x: number; z: number }                         // Heat-6 EMP strike telegraph
  | { t: 'strike_boom'; x: number; z: number; hitPlayer: boolean; dodged: boolean; copsWrecked: number }
  | { t: 'cop_emp_hit'; x: number; z: number }                         // cruiser tailgate EMP zapped player
  | { t: 'heli_spike'; x: number; z: number }                          // heli low-pass air-dropped a spike strip
  | { t: 'airleap'; x: number; z: number }                             // player soared cleanly over a vehicle mid-air
  | { t: 'sideshove'; x: number; z: number }                           // player counter-shoved a flanking police car
  | { t: 'sandwiched' }                                                // pinned by cops on both flanks
  | { t: 'tether_attach'; x: number; z: number }                       // police grappling cable latched onto player
  | { t: 'tether_snap'; x: number; z: number }                         // player snapped grappling cable via spin/drift/nitro
  | { t: 'heli_rappel_start' }                                         // chopper lowering SWAT trooper on fast-rope
  | { t: 'heli_rappel_dodged' }                                        // player outran / jumped away from SWAT drop
  | { t: 'swat_landed' }                                               // SWAT trooper landed on player's roof
  | { t: 'swat_ejected'; x: number; z: number };                       // player threw SWAT off roof via drift/jump/nitro/EMP

export interface RunRecord {
  date: string;
  mode: string;
  carId: string;
  score: number;
  time: number;
  kills: number;
  bestCombo: number;
  reason: string;
}

export interface ActiveContract {
  id: string;
  kind: string;
  label: string;
  target: number;
  progress: number;
  repReward: number;
  done: boolean;
}

export interface CheckpointState {
  active: boolean;
  x: number; z: number;
  index: number; total: number;
  radius: number;
}

export type TuningPartId = 'engine' | 'turbo' | 'nitro' | 'armor' | 'tires';
export interface TuningState {
  engine: number;
  turbo: number;
  nitro: number;
  armor: number;
  tires: number;
}

export interface RivalEnt {
  id: number;
  name: string;
  tag: string;
  colorHex: number;
  neonHex: number;
  active: boolean;
  finished: boolean;
  wrecked: boolean;
  x: number;
  y: number;
  z: number;
  vx: number;
  vz: number;
  heading: number;
  speed: number;
  topSpeed: number;
  accel: number;
  health: number;
  maxHealth: number;
  r: number;
  mass: number;
  nitro: number;
  nitroActive: boolean;
  hitCd: number;
  spinT: number;
  route: { x: number; z: number }[];
  wpIdx: number;
  remainingDist: number;
  laneOff: number;
  wheelSpin: number;
  braking: boolean;
}

export interface Records {
  bestTime: number;
  bestMaxPursuers: number;
  bestKills: number;
  bestDistance: number;
  bestNearMiss: number;
  bestScore: number;
  bestCombo: number;
  rep: number;
  totalRep: number;
  unlockedCars: string[];
  selectedCar: string;
  paintIdx: number;
  neonIdx: number;
  flameIdx: number;
  tuning: TuningState;
  heat6Unlocked: boolean;
  history: RunRecord[];
  runs: number;
  lastTime: number;
}
