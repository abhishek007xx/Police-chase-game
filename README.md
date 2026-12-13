# NO ESCAPE: HEAT ∞

A brutal, neon-soaked **3D police pursuit survival game** for the browser.
One car. One city. An army of simulated police vehicles that will never,
ever stop chasing you. There are no races, no checkpoints, no escape —
**survive as long as humanly possible.**

> YOU CAN RUN. YOU CANNOT ESCAPE.

Built with **Three.js + TypeScript + Vite**. Simulation runs locally. Vite
serves the textures and starter coupe from the project. Music is optional.

## Phase 3 city lighting

StreetAtlas.ts draws the storefronts, residential windows and vertical signs
once at startup. BuildingGenerator.ts places the entrances on existing lots.
RoadGeometry.ts places district lanterns on streetlights and adds colored
highlights to the pavement. These highlights approximate reflected light.
Signs, windows and trim share each chunk's lighting material. The map,
driving logic and collision shapes are independent of this artwork.

## Starter coupe

The new body uses the existing car's steering, brake lights, paint, neon,
exhaust, collision dimensions and tuning. The procedural body is available
immediately and stays visible if the local GLB fails to load. The other
garage selections retain their existing bodies.

The checked-in model runs without Blender. To regenerate it on Windows,
run `scripts\blender.cmd --background --factory-startup --python-exit-code 1 --python scripts/build_coupe.py`
from the project root. This replaces `public/models/coupe.glb`. Pass
`-- local-glb/preview.glb` at the end to export a separate preview.

Run `node scripts/check-coupe.mjs`, `node scripts/check-roads.mjs` and
`node scripts/check-buildings.mjs` to verify the model, map, street panels
and collision geometry. Run `npm run build` followed by
`node scripts/offline-build.mjs` to embed the game, GLB and textures in
`local-phase3/NoEscape-Phase3.html` for local browser play. A browser file
uses its own saves, separate from the Windows app.

---

## v1.1 — Drift & Visual Overhaul

**Drift (the handling upgrade):**

- New **breakaway grip model**: grip is a smoothed state that snaps loose when
  you pull the handbrake and recovers gradually — slides carry after you
  release, instead of snapping straight.
- **Handbrake kick**: a fresh press at speed throws the rear out instantly.
  Hold + steer to keep feeding the slide; throttle mid-drift extends it
  (power oversteer).
- **Counter-steer authority**: extra yaw while sliding, so you can hold,
  deepen, and catch slides deliberately (up to ~40°+ angles).
- **Drift camera**: the chase swings toward your velocity vector while
  sliding, with a slight dutch tilt and FOV push — the car visibly crosses
  the frame.
- **Drift rewards**: sustained slides earn nitro ("SIDEWAYS. +NITRO"), with
  milestone toasts; a live **drift-angle meter** appears on the HUD, and
  DISTANCE DRIFTED is tracked on the game-over screen.
- Fatter skid marks (width scales with slide strength), white tire smoke off
  both rear wheels, loose wheel-spin visuals, stronger body roll.

**Visuals:**

- **NeonGrade post-processing**: vignette, speed/drift-reactive chromatic
  aberration, film grain, subtle scanlines, synthwave color grade.
- **New player supercar**: extruded fastback wedge body with aero kit
  (splitter, diffuser, skirts, GT wing), LED headlight strips, full-width
  tail light bar with brake glow, pulsing underglow that tints magenta while
  drifting, chrome-rimmed wheels, glowing exhausts.
- **Fixed police cars sinking into the road** — bodies/cabins now sit on the
  surface, with added **push bars and glowing side bands**.
- **Wet asphalt** (reflective metalness + richer synthetic neon environment),
  **GPU rain** (one draw call, camera-following volume), stronger bloom.
- Nitro afterburner trail, smoke from wrecked pursuers, brighter night
  lighting baseline, fixed the clipped "NEW PERSONAL RECORD" badge.

**Also:** small passive nitro regen, skid audio tied to slide angle, and all
quality presets now always get the post-processing pass (LOW gets a lighter
variant).

---

## v1.2 — Wheels, Street Life & Destruction Overhaul

**Police vehicles are now real cars:**

- Every unit renders with **four live wheels** — one shared GPU-instanced
  wheel fleet (a single draw call for every tire in the world): wheels spin
  at true ground speed, front wheels visibly steer toward the AI's heading,
  and ride on a widened track that pokes outside the body silhouette.
- **Headlights and taillights** on every unit (HDR emissive, they bloom),
  on top of the flashing red/blue roof lightbar and glow band.
- Bodies sit at a realistic ground clearance above the wheel line.

**The player car lights the road:**

- Two **real SpotLights** with fake volumetric beams illuminate the road
  ahead — the asphalt visibly reacts as you drive.
- Brighter chrome rims with cyan hubs; a more readable stance.

**Streets that read as streets:**

- **Streetlights** line the roads (instanced poles, warm/cool neon heads,
  additive light pools on the asphalt).
- **Sidewalks and curbs** frame every road with raised geometry.
- **Neon shop signs** on building faces, rooftop **AC units**, and blinking
  aviation **beacons** on the tallest towers.
- **Parked cars** along the kerbs — street life and obstacles to clip.
- Denser window strips (two faces per building), lighter building shells,
  and deeper purple fog so towers fade with distance instead of cutting to
  black.

**Destruction with weight:**

- Explosions now throw an expanding **shockwave ring** and a dynamic
  point-light flash — bigger booms for SUVs, trucks and the player's wreck.

**Drift refinement:**

- Smoothed steering input (fast attack, quicker release) so keyboard drifts
  enter and catch cleanly.
- **Spin-recovery assist**: past ~43 degrees of slide the car gently rotates
  back toward its travel vector — wild slides stay survivable and satisfying
  to save.
- Slightly looser drift entry, less speed scrub, stronger counter-steer
  authority.

**Fixes:** helicopter lightbar flashing no longer toggles the main rotor.

---

## v1.3 — "Stop The Suspect" Gameplay Overhaul

The police now exist to do one thing: **stop you.** Not chase — stop.
Every tactical system below is real (no teleporting, no rubber-banding
tricks): units physically drive into position and make contact.

**PIT maneuver (the signature move):**

- Dedicated **PIT teams** are ordered onto your rear quarter from heat 2 on
  (more teams at higher heat). The unit stages in a **side-standoff** beside
  your rear axle, matches your speed, then **turns hard into your quarter
  panel** at contact speed.
- A clean hit yaws your nose toward the contact side and steps the rear out —
  a real, counterable spin: **counter-steer into the slide and stay on the
  throttle** to drive out of it (counter-steering literally restores grip
  faster and shortens the spin).
- PIT contact triggers slow-motion, a klaxon and a "PIT MANEUVER — steer
  into the slide" warning. Live PIT attempts are announced on the dispatch
  radio.

**Heavy contact rammers:**

- SUVs, trucks and authorized interceptors take **RAM duty** — they charge
  in bursts, land a mass-scaled hit with a shove, then back off to re-set.
  Interceptors that cut ahead of you will **brake-check** to force contact.

**Box-in & BUSTED (their win condition):**

- Slow down, spin out, or get cornered, and the director converts nearby
  units into a **box**: 4–8 cars take quadrant slots on a tightening ring,
  nose-in on you, sealing every exit. Stand still while boxed and the
  **capture meter** fills — BUSTED.
- The arrest is physical: stopped suspects are swarmed by every unit within
  range driving right up to the doors (no standoff, no jam). Accelerate out
  of the box and it disbands back into pursuit.

**Spike strips:**

- From heat 3, roadblocks deploy **spike strips** on your approach side; at
  heat 4 the director drops standalone strip traps directly on your line.
  Drive over one and your **tires are shredded**: grip and top speed are
  degraded for 9 seconds (R resets to fresh tires for the usual time penalty).
  Amber steel-teeth strips, rendered and visible on the road.

**Dispatch radio:**

- The pursuit talks like a pursuit: a live **dispatch ticker** calls out PIT
  orders ("TAKE OUT HIS REAR QUARTER"), ram authorizations, box-ins, spike
  deployments, reinforcements, heat escalations and pursuit commentary.

**Driving skill overhaul (they drive better):**

- **Solved lead pursuit**: interceptors iterate to the actual intercept point
  instead of chasing your current position.
- **Pursuit lanes**: chasers fan out into left/center/right lanes behind you
  (and reshuffle periodically) instead of stacking in a line.
- **Mutual avoidance**: boids-style separation steering — units fan around
  sisters and slow for blockages instead of plowing into each other.
- **Corner-speed control**: brake into bends proportional to sharpness,
  power out on exit; committed high-speed corners swing the tail out (they
  drift through corners like real pursuit drivers).
- **Spin recovery**: staggered units steer back toward their travel vector and
  rejoin the fight (skill-scaled).
- Roadblocks are solid walls at heat 3+ with armored ends; gaps only in the
  early game.

**Player control upgrades:**

- Counter-steer now has real authority under a PIT spin (grip-assist when
  you steer against the kick).
- Tire-shred state with visible/audible feedback and speed bleed.
- **Clean-driving hull regen**: 5+ seconds without contact slowly patches you
  back to 60% hull — surviving is about driving away from contact, not
  tanking it.
- Softer collision damage curve, smarter damage cooldowns, faster reverse
  (escape the box), slightly stronger nitro economy.

---

## v1.5 — The Living City & The Perfect Trap

**The city now has civilians in it:**

- **56 real traffic cars** drive the same road network you do — lane
  following, turn signals of intent (they brake into turns), obstacle
  braking for each other, you, and the police. They are not decoration:
  near-misses against them refill your nitro, plowing through one hurts and
  spins you, and panicking drivers swerve into your escape lines.
- **Panic AI**: blast past a civilian (or let a 30 m/s cruiser charge their
  bumper) and they brake-swerve toward the curb with hazard panic.
- Police plow traffic aside — creating the kind of organic mid-pursuit chaos
  you can exploit.
- **Undercover units**: gray unmarked cars sit in the traffic flow. Get within
  15 m of one and it breaks cover — lights on, sirens up, instantly a
  pursuit-grade interceptor that was already beside you.

**Rolling roadblocks (the NFS wall):**

- From heat 3, dispatch forms a **moving wall** — two layers of three cars
  across your line ahead, traveling your direction at ~62% of your speed so
  the gap closes. As you get inside 70 m they **compress to 45%** and tighten
  their lateral spread. Thread a gap, ram the weak link, or take a side
  street. Telegraphed by radio and a screen warning as it forms.

**They learn your routes:**

- The director keeps a **per-intersection turn histogram** of how you
  actually drive. Roadblocks, spike traps, ambushes and rolling walls are
  placed on your **habitual line** — the game literally remembers your
  favorite shortcuts and ambushes them. "THEY LEARNED YOUR ROUTES" on the
  death screen counts how many placements your habits betrayed.

**Line of sight is now a weapon:**

- Tunnels and the expressway underpass **blind the helicopter** — after 1.6 s
  under cover, "WE LOST THE LIGHT": PIT orders are pulled, roadblocks/spikes/
  rolling walls pause, distant interceptors converge on your **last exposed
  position** instead of predicting you. Re-emerge and they reacquire. Break
  line of sight to buy real coordination damage.

**Read the trap before it closes:**

- **Threat arrows**: screen-edge indicators for nearby tactical units,
  color-coded by intent — flashing orange = interceptor racing to cut you
  off, white = PIT unit staging, red = ram charge, amber = rolling wall,
  violet = box. On-screen units get a small marker chip.
- **Intercept vectors on the minimap**: orange lines showing exactly where
  the cutters and wall units are racing to — beat them to it.
- Dispatch radio now crackles with a **radio squelch** on every transmission.

**Impact & fairness engineering:**

- **Hit-stop**: heavy impacts freeze the frame for ~45 ms — crashes land
  with weight instead of mushing past. Near-misses deliver a small FOV punch.
- **Anti pile-up**: get pinned against geometry while healthy and the
  director orders most units to **hold a perimeter ring** instead of ram-
  stacking ("HOLD THE PERIMETER — DO NOT PILE ON HIM") — the capture becomes
  a cordon you have to burst, not an instant demolition pile.
- Death screen now tracks **PIT maneuvers survived**, **box-ins escaped** and
  **routes learned**.

---

## v1.6 — Breakers & Evasion (community-mined mechanics)

Four techniques researched from open sources and folded into the game:

**Pursuit Breakers** *(from the NFS pursuit wiki — the signature chain-takedown)*:

- **8 tall collapsible set-pieces** stand at intersection corners — dark
  towers with amber crowns you can spot from blocks away.
- Smash one at speed (>43 km/h) and the structure comes down on the swarm:
  **every pursuer within its 26 m area of effect is wrecked** — chain
  explosions, slow-motion, big nitro bonus, and the dispatch calls it:
  "STRUCTURE DOWN AT THE INTERSECTION. N UNITS DISABLED."
- Death screen now counts **PURSUIT BREAKERS** triggered.

**Evade / Cooldown bar** *(NFS cooldown mode — "evade the sight of all
engaged units"; heat-scaled 20s→120s in NFS, tuned 6→15s for our pace)*:

- A blue **EVADE** bar fills while **no one has eyes on you** — ground
  units beyond 55 m, or a tunnel/underpass with no tail inside. Any visual
  (a unit getting close, or an active helicopter in the open) resets it.
- Fill it and you bank the cooldown: **hull patched (+30), nitro filled**,
  and the field goes dark for 9 s — every unit converges on your last known
  position while PIT/roadblock/spike/rolling-wall deployments pause.
- Then they reacquire — "THEY HAVE EYES ON YOU AGAIN" — and keep coming.
  The premise stands: you can never *permanently* escape; you can only bank
  a breather and make them pay for it.
- Death screen tracks **TIMES EVADED**.

**Trail-braking weight transfer** *(from Marco Monster, "Car Physics for
Games" — the classic reference)*:

- Hard braking now shifts grip balance forward: the rear steps out and the
  car rotates into the corner — brake in, release to bite. Real
  trail-braking works: it makes tight intersections easier to dive and
  opens drift entries without the handbrake.

**Roadblock rear-hits** *(NFS authenticity: "the front is heavier" —
ram the rear of a blocker to punch through)*:

- Blocker/rolling-wall units now have weak ends: hitting one from behind
  (same heading, into its rear) deals you 38% less damage and it takes 50%
  more. Head-on into the nose of a wall unit hurts — pick your gap.

---

## v1.6 — Breakers & Evasion (community-mined mechanics)

Four techniques researched from open sources and folded into the game:

**Pursuit Breakers** *(from the NFS pursuit wiki — the signature chain-takedown)*:

- **8 tall collapsible set-pieces** stand at intersection corners — dark
  towers with amber crowns you can spot from blocks away.
- Smash one at speed (>43 km/h) and the structure comes down on the swarm:
  **every pursuer within its 26 m area of effect is wrecked** — chain
  explosions, slow-motion, big nitro bonus, and the dispatch calls it:
  "STRUCTURE DOWN AT THE INTERSECTION. N UNITS DISABLED."
- Death screen now counts **PURSUIT BREAKERS** triggered.

**Evade / Cooldown bar** *(NFS cooldown mode — "evade the sight of all
engaged units"; heat-scaled 20s→120s in NFS, tuned 6→15s for our pace)*:

- A blue **EVADE** bar fills while **no one has eyes on you** — ground
  units beyond 55 m, or a tunnel/underpass with no tail inside. Any visual
  (a unit getting close, or an active helicopter in the open) resets it.
- Fill it and you bank the cooldown: **hull patched (+30), nitro filled**,
  and the field goes dark for 9 s — every unit converges on your last known
  position while PIT/roadblock/spike/rolling-wall deployments pause.
- Then they reacquire — "THEY HAVE EYES ON YOU AGAIN" — and keep coming.
  The premise stands: you can never *permanently* escape; you can only bank
  a breather and make them pay for it.
- Death screen tracks **TIMES EVADED**.

**Trail-braking weight transfer** *(from Marco Monster, "Car Physics for
Games" — the classic reference)*:

- Hard braking now shifts grip balance forward: the rear steps out and the
  car rotates into the corner — brake in, release to bite. Real
  trail-braking works: it makes tight intersections easier to dive and
  opens drift entries without the handbrake.

**Roadblock rear-hits** *(NFS authenticity: "the front is heavier" —
ram the rear of a blocker to punch through)*:

- Blocker/rolling-wall units now have weak ends: hitting one from behind
  (same heading, into its rear) deals you 38% less damage and it takes 50%
  more. Head-on into the nose of a wall unit hurts — pick your gap.

---

## Quick start

```bash
npm install       # or: bun install
npm run dev       # dev server on http://localhost:3000
```

Production build & deploy (fully static output):

```bash
npm run build     # typecheck + bundle into dist/
npm run preview   # serve dist/ locally to verify
```

Deploy: upload the contents of `dist/` to any static host (GitHub Pages,
Netlify, Cloudflare Pages, nginx, S3...). No server-side code is required.

Requires a WebGL2-capable browser (Chrome / Edge / Firefox / Safari).
A discrete GPU is recommended; integrated graphics should use the MED/LOW
quality preset and/or MEDIUM pursuit density in Settings.

---

## Controls

| Keyboard | Action |
|---|---|
| `W` / `↑` | Accelerate |
| `S` / `↓` | Brake / Reverse |
| `A` / `D` / `←` / `→` | Steer |
| `SPACE` | Handbrake / drift |
| `SHIFT` | Nitro boost |
| `C` | Cycle camera (Chase / Hood / Cinematic / Top) |
| `R` | Reset vehicle to the road (adds a 3.0s time penalty) |
| `ENTER` / `SPACE` | Start pursuit from the menu / instant restart on the death screen |
| `ESC` | Pause |

**Gamepad (Xbox layout):** `RT` accelerate · `LT` brake/reverse · left stick
steer · `A` handbrake · `X` nitro · `Y` camera · `B` reset · `Start` pause.

---

## How to survive (you won't)

- The **AI Director** escalates relentlessly. Heat tiers:
  PURSUIT → AGGRESSIVE → EXTREME → NIGHTMARE → CATASTROPHIC → IMPOSSIBLE.
  Active pursuer targets: 15–25 at 0–15s, up to **150–200 after 2 minutes**.
- **Their mission is to stop you** — expect PIT maneuvers from alongside,
  brake-checks from ahead, SUV/truck rams from behind, roadblocks with spike
  strips on your line, a **rolling wall** forming ahead of you, and a
  coordinated box the moment you slow down. Every tactic is announced on
  the dispatch radio — use it as a radar.
- **Watch the threat arrows and intercept vectors**: flashing orange means
  an interceptor is racing to your future position — change your line or
  beat them to the corner.
- **They learn your routes**: frequently-used shortcuts become ambush
  magnets. Vary your lines late in a run.
- **Pursuit breakers**: amber-crowned towers at intersections — smash one
  at speed with the swarm behind you and the area of effect takes them all
  down. Watch your minimap for one when the pack is tight.
- **Evade bar**: no eyes on you (distant swarm, or tunnels with no tail) →
  the blue bar fills → hull patch + full nitro + 9 s of a lost field. An
  active helicopter keeps you lit in the open — break cover to bank it.
- **Use the tunnels and the expressway underpass**: they blind the
  helicopter and degrade the swarm's coordination for as long as you stay
  covered.
- **Traffic is cover and hazard**: near-miss civilians for nitro; beware
  panicking drivers swerving into your line — and gray cars that suddenly
  light up blue and red.
- **Drift to earn nitro**: hold SPACE + steer into a corner, feather the
  throttle, counter-steer to hold the angle. Longer, deeper slides refill
  the nitro bar faster — drifting is now a survival tool, not just style.
  **Fighting a PIT?** Steer into the slide and stay on the throttle.
- **Ram pursuers at high speed** to disable them (rewards nitro). Glancing
  hits only slow you down and let the swarm catch up.
- **Near misses** (passing within meters at speed) refill nitro and trigger
  slow-motion on the closest calls.
- If you stop moving while surrounded, the **capture meter** fills — when it
  completes you are BUSTED. Hull at zero = WRECKED. Either way: TRY AGAIN.
- Watch the tunnels and intersections: walls hurt, and the police know how
  to use them against you.

The run ends only when your car dies or you get captured. Records (best time,
max pursuers, units disabled, near misses, distance) are stored in
`localStorage` on your machine.

---

## Custom soundtrack (optional)

The game ships with a **procedural adaptive soundtrack** (Web Audio synth
layers that intensify with the pursuit). To use your own music, drop MP3
files into `public/audio/`:

```
public/audio/pursuit.mp3      (tier 0)
public/audio/tension.mp3      (tier 1)
public/audio/nightmare.mp3    (tier 2)
public/audio/final-stand.mp3  (tier 3)
```

See `public/audio/README.txt`. The game transitions between layers as heat
rises and falls back to the procedural score if files are missing.

---

## Architecture

```
src/
  main.ts               entry point, frame loop, debug hooks (window.NE)
  Game.ts               orchestrator: modes, camera, adrenaline system
                        (slow-mo, hit-stop, FOV pulses),
                        busted/wrecked logic, threat-arrow projection,
                        escalation warnings, records, traffic wiring
  core/
    Config.ts           all tuning constants (world, police, physics, heat)
    Input.ts            keyboard + gamepad (analog merge, edge detection)
    Storage.ts          localStorage: settings + personal records
  world/
    RoadGraph.ts        25x25 intersection graph, greedy navigation
    City.ts             procedural neon city: buildings, road markings,
                        streetlights, sidewalks + curbs, shop signs, rooftop
                        beacons/AC, parked cars, tunnels + covered zones,
                        ramps, barriers, expressway underpass, sky, wet-asphalt
                        reflections, GPU rain, static collision hash
    Traffic.ts          civilian traffic: lane driving, turn planning, panic
                        swerving, player near-miss economy, police plow
                        chaos, undercover unit seeding
  entities/
    PlayerCar.ts        arcade physics: breakaway-grip drift model, nitro,
                        ramps/airtime, damage, fake gearbox, drift scoring
  ai/
    Director.ts         escalation, spawn scheduling (direction+distance),
                        waves, roadblocks + spike strips, ambushes, PIT/RAM/
                        BOX/ROLLBLOCK orders, box-in orchestration, rolling
                        roadblocks, per-intersection route memory + predicted
                        path placement, LOS blinding + last-known fallback,
                        anti pile-up perimeter hold, undercover conversion,
                        dispatch radio, helis, drones, adaptive aggression,
                        pursuit-breaker blasts, evade/cooldown state machine
    PoliceAI.ts         per-unit brains (roles: CHASE/INTERCEPT/PIT/RAM/BOX/
                        BLOCK/ROLLBLOCK/PATROL): solved lead pursuit, pursuit
                        lanes, mutual avoidance, corner-speed control, drift,
                        spin recovery, wall whiskers, hold-off ring, blind
                        fallback, staggered updates
  physics/
    Physics.ts          spatial-hash broad phase, impulse collisions,
                        PIT-zone contact detection, ram damage + shove,
                        player↔police damage, near-miss detection, barriers
  gfx/
    Renderer.ts         WebGL2, ACES tonemapping, UnrealBloom, NeonGrade
                        post pass, adaptive resolution
    VehicleMeshes.ts    GPU-instanced police army (5 vehicle types, wheels
                        + head/tail lights + push bars + side bands),
                        GPU-instanced civilian traffic with per-instance
                        paint, extruded-wedge player supercar (spotlight
                        headlights, volumetric beams), helicopter, drones,
                        blob shadows
    Effects.ts          pooled particles (sparks/smoke/debris/flashes),
                        skid marks, speed streaks, nitro trail
    Minimap.ts          2D canvas radar: traffic, pursuers, intercept vectors
  audio/
    AudioEngine.ts      engine/siren/skid/impact synthesis, spatial sirens,
                        helicopter, heartbeat, slow-mo filter
    Music.ts            layered soundtrack loader + procedural fallback
  ui/
    UI.ts               HUD, warnings, toasts, menus, settings, game over
```

### Performance engineering

- **GPU instancing**: every police vehicle of a type is one draw call
  (body + roof + flashing lightbar with per-instance color).
- **Spatial hashing**: uniform grid rebuilt per frame for all 200+ moving
  bodies; static world AABBs hashed once at build time.
- **AI update scheduling**: distant units think at 1/4 or 1/8 frequency;
  integration runs every frame for everyone.
- **Object pooling**: police entities, particles, debris, flashes, skid quads
  are all pooled and recycled; no per-frame allocations in hot paths.
- **Adaptive resolution**: dynamic render-scale (0.55–1.0) monitors frame
  time; configurable quality presets control bloom, particle budget,
  streaks and shadows.
- Measured simulation cost (AI + physics + visual sync) at **213 active
  vehicles: ~0.7 ms/frame** on a mid-range laptop CPU — leaving the full
  frame budget to rendering.

### Settings

Graphics quality (LOW/MED/HIGH/ULTRA), adaptive resolution, pursuit density
(LOW 70 / MEDIUM 120 / FULL 200 pursuers), reduced
flashing mode, music/SFX/engine volumes, minimap and FPS overlay toggles.
All persisted in `localStorage`.

---

## Debug hooks

`window.NE` exposes a small automation API used by tests and handy for
tweaking: `NE.start()`, `NE.restart()`, `NE.vitals()` (role counts, spin,
tire state, fps), `NE.damage(n)`, `NE.spawnPolice(n)`, synthetic `NE.keys`,
`NE.skipTo(t)` (heat-jump), `NE.forcePit()`, `NE.forceBox()`,
`NE.forceBreaker()` (detonate a breaker blast 40 m ahead),
`NE.evadeInfo()` (cooldown-bar state), `NE.spawnSpikes()`,
`NE.policeDump()`. The source code is the tuning manual
— every number that matters lives in `src/core/Config.ts`.

## License

MIT. Built with Three.js (MIT). Music you provide is yours to license.
