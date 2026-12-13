# NO ESCAPE • HEAT INFINITY

## 01 / The first fix

**Restore the road surface before buying or making new textures.** Chrome loaded the asphalt color, normal and roughness images. The mesh faces down. From the driver's seat the road paint is visible over a largely featureless ground plane. Under a flyover the textured road and lane paint appear on the ceiling.

The smallest useful first change is a rendering-only correction to road, intersection and bridge face order. Keep the city coordinates, car, camera and lighting identical for the first comparison. Review that result before changing the art direction.

**Scope.** Inspection of version 2.0.0 on 13 December 2026, branch `main`, commit `554793d16120c395a8aa72598aef718e4f06b427`. The game runtime, assets, dependencies, settings defaults and builds remain as found. Additions are the Blender tooling, isolated test outputs and this review. No engine migration, asset replacement or gameplay edits were made.

## 02 / What the laptop ran

| Component | Evidence |
|---|---|
| Windows toolchain | Node.js 24.18.0 via NVM, npm 11.16.0, Git 2.55.0.windows.3, system Python 3.14.6. Node, npm and Git resolve from the shell. |
| Blender | 5.3.1 at `C:\Program Files\Blender Foundation\Blender 5.3\blender.exe`. The original shell lacked a global Blender command. Use `.\scripts\blender.cmd` from the project. Its batch environment is local. |
| Browser | Chrome 159.0.8154.58 launched successfully. Edge 159.0.4402.55 was found on disk. Firefox was absent from PATH and the standard Program Files location checked. |
| Renderer | Chrome WebGL2 reported ANGLE on Intel Graphics, Direct3D 11. This identifies the active browser adapter. Other adapters were not inventoried. |
| Project checks | Installed dependencies resolved with npm. TypeScript check and Vite production build passed. A separate output directory protected the original build. All 13 files matched the existing dist byte for byte. |
| Run method | Playwright launched installed Chrome headlessly against the original dist on loopback, using temporary browser profiles. No personal saves were loaded. Browser plugin unavailable. Local servers closed after testing. |

### Test coverage

- Clicked Begin Pursuit in Escape. Used W and Shift, reached the first ramp and captured flight through the ring at roughly 305 km/h. Exercised M, Escape, Tab, C and V for map, pause/resume, restart, camera cycling and rear view.
- Used the existing NE test hooks for additional mode starts, district positions and a Heat 6 clock skip. The location tests repositioned the camera at the player to let it settle. The actual game rendered all frames. The district tour and escalation were staged tests, separate from the driven run.
- Started Rivals, Rampage, Gauntlet and Daily. Saw a high-heat collision sequence end in game over. No claim of full playthroughs, gamepad tests, native Electron execution, a completed gate escape or exhaustive collision coverage.
- Seven texture requests succeeded. Four optional music MP3 requests returned 404. Music.ts selects its procedural fallback. An external resource failed DNS resolution. The HTML references Google Fonts, so verify the intended typography offline. Audio was muted during capture. No uncaught page exception was logged.

### Short performance samples

High preset, 1440 × 810, device pixel ratio 1 and fixed render scale 1.0. Each sample measured 120 animation-frame intervals. Draw calls and submitted triangles are per-frame medians across the composer passes, using Three.js counters reset once per frame. They include instancing and post-processing.

| Scene | Active police | Median frame | 95th percentile | Effective FPS | Draws | Triangles |
|---|---:|---:|---:|---:|---:|---:|
| Escape start, stationary | 0–13 | 27.8 ms | 36.0 ms | 34.1 | 373 | 120,739 |
| Forced Heat 6 through game over | 62–92 | 34.7 ms | 57.6 ms | 12.2 | 439 | 170,781 |

The second sample includes large stalls and the end-of-run transition. Its average includes those stalls. It is unsuitable as a steady driving benchmark. The measurements include browser scheduling and CPU work. They do not isolate GPU time. Repeat with cold and warm runs, fixed routes and a separate transition trace before assigning a bottleneck. Rendering the currently culled roads may itself increase GPU work.

## 03 / Technical architecture

### Build and execution

| Boundary | Current implementation |
|---|---|
| Source and build | HTML, CSS and 35 TypeScript files under src. ES modules, ES2020, bundler resolution, relaxed TypeScript checks. Installed TypeScript 5.9.3 and Vite 5.4.21. The only declared runtime dependency is Three.js 0.170.0. No separate physics engine or UI framework. |
| Browser entry | index.html supplies WebGL, HUD canvases and DOM panels. src/main.ts imports style.css, constructs Game, installs resize and visibility handlers, exposes window.game and window.NE, then drives requestAnimationFrame. Loading progress is timer-based. It does not verify asset readiness. |
| Delivery | package.json defines dev, preview, typecheck, build, fast build, icons and desktop tasks. Vite uses relative asset URLs, public assets and strict port 3000 by default. package-lock.json and bun.lock coexist. The audit used installed npm dependencies. Caddyfile and .zscripts are hosting helpers. mini-services contains a placeholder. No active game server, database, network simulation or worker was found in the client loop. |
| Windows | electron/main.cjs owns the single window, GPU switches, fullscreen, save IPC and app lifecycle. It loads VITE_DEV_URL when set or dist/index.html. Context isolation is on, renderer Node integration is off and the Electron sandbox setting is false. preload.cjs exposes desktopAPI. Electron 45.6.2 and electron-builder 26.18.0 target portable and unpacked Windows x64 in release. scripts/gen-icon.mjs supplies icons. Existing release and download archives may predate current source. |
| Persistence | core/Storage.ts merges defaults with noescape.settings.v1 and noescape.records.v1 in localStorage. Desktop prefers userData/noescape-save.json through synchronous IPC and mirrors writes. Records include REP, best scores, unlocks, customization, tuning and up to ten runs. The project backup excludes live user-profile saves. |

### Frame and ownership

**Game.ts is the coordinator.** The state machine covers boot, menu, playing, paused and game over. Each frame polls input and caps elapsed simulation time at 1/15 second. Slow motion and hit stop affect scaled time. The camera, some effects and interface timers use a separate clock. A long stall can change the feel of play even when tuning stays identical.

1. Input and UI commands change state, car selection, camera and action flags. core/Config.ts owns balance, quality, cars and presets. types.ts carries shared data shapes. utils/math.ts supplies easing, hashing and random helpers.
2. entities/PlayerCar.ts integrates acceleration, steering, traction, drift, nitro, airborne state, body attitude, health and ability timers. ai/Director.ts orchestrates the pursuit. ai/PoliceAI.ts drives individual units.
3. physics/Physics.ts and utils/SpatialHash.ts resolve vehicle contacts, nearby world shapes, destructibles and near misses. Game processes collision and director events, score, abilities, contracts, checkpoints, warning and defeat conditions.
4. gfx/GpsNavigation.ts follows RoadGraph paths, updates the route ribbon and remaining distance. ai/RivalRacers.ts handles an independent racing pack and contact events. world/EscapeGate.ts tests approach, shield, bounce, breach and shard animation.
5. Camera and visual synchronization copy simulation state into meshes and effects. City advances streaming, atmosphere and trains. Audio, HUD, map and minimap read live state. HUD updates are throttled to roughly 20 Hz. The renderer composites the frame, then the performance monitor can adjust scale.

### City and navigation

| System | Data and dependencies |
|---|---|
| Geography | world/Districts.ts defines Neon Downtown, Pudong Financial Core, East Port Industrial, Skyway Expressway, Huangpu Waterfront and Final Lockdown, eight landmark records, river and bay tests. Start is (−1800, −2160) facing +Z. Gate is (2160, 2160). Y is height and distances are in metres. |
| Road graph | world/RoadGraph.ts keeps topology resident. The 6 × 6 km city measured 194.22 km of roads, 592 segments, 343 nodes, 328 intersections and 343 reachable nodes. 13 segments carry a bridge flag and 7 a tunnel flag. These are segment counts. The opening GPS route was about 7.86 km. The generator uses 360 m primary bands, additional streets, polylines, elevations and spatial buckets. Dijkstra supports route penalties and district bias. |
| Streaming | world/ChunkStreamer.ts divides the city into 20 × 20 cells of 300 m. Visual radii by quality are 1.75, 2.05, 2.25 and 2.75 cells. The streamer warms nearby geometry, looks ahead up to 260 m, builds one or at speed up to two chunks per update and periodically disposes distant geometry. Collision data is cached separately. A cold lookup computes building boxes. A built chunk also contributes road colliders. Preserve both paths. |
| Construction | world/City.ts assembles ground, water, walls, landmarks, signage, cover and interactables. RoadGeometry.ts batches segments owned by midpoint and intersections by node. BuildingGenerator.ts derives lots, building colliders, district architecture, hero structures and persistent skyline proxies. CoastAndBeach.ts supplies coastal geometry. TrainNetwork.ts animates four rail corridors with registered colliders and cover. |
| Interactive inventory | Runtime arrays contained 44 ramps, 16 sky rings, 12 repair bays, 16 speed traps and 88 barrier entries. Preserve actual placements and triggers even where comments or default counts differ. Gate breach uses speed ≥29 m/s, nitro, overdrive or a downed shield. |
| Maps | gfx/Minimap.ts renders the local view. gfx/DevCityMap.ts displays topology, GPS and entities. GPS, AI, road snapping, bridge elevation, collision and the visible map share world data. Replacing the graph to improve a road texture would jeopardize all of them. |

### Rendering, sound and interaction

- **gfx/Renderer.ts** uses WebGL2, a perspective camera, sRGB output, ACES filmic tone mapping at exposure 1.14 and a half-float target requesting 4× MSAA. EffectComposer runs RenderPass, optional UnrealBloomPass, OutputPass and a custom display-space grade with vignette, grain, boost blur, impact distortion and overdrive effects. Low through Ultra start at scales 0.62, 0.8, 1 and 1. Adaptive scaling can fall to 0.60. Quality also controls particles, streaks, siren lights and streaming.
- **world/LightingManager.ts and Materials.ts** add a sky dome, stars, moon, district fog and a prefiltered environment generated from a synthetic scene. Hemispheric, ambient and directional illumination mix with local vehicle lights. Materials combine physical and standard shaders, unlit geometry, canvas textures, seven JPEGs and custom water shaders.
- **gfx/VehicleMeshes.ts** builds the player procedurally. It syncs steering, wheel spin, roll, pitch, paint, brake lights, boost and flames. Police, rivals, wheels, drones, strips and contact shadows use instances. utils/MergeByMaterial.ts consolidates static parts. gfx/Effects.ts manages particles, trails, skids, damage, shockwaves and warning geometry. There is no active runtime GLB loader.
- **ui/UI.ts, index.html and style.css** own menus, garage, records, settings, countdowns, warnings, HUD and result panels. audio/AudioEngine.ts synthesizes the engine, spatial sirens, skids, impacts, alerts and UI cues. audio/Music.ts crossfades intensity layers with a synthesis fallback.

### Gameplay contracts to preserve

Escape allows an open pursuit with a gate objective. Rivals adds a four-car race. Rampage runs for two minutes from Heat 3. Gauntlet has ten checkpoints from Heat 4. Daily uses a date seed for contract selection. Other systems still call random functions, so identical daily input does not guarantee identical footage. Escape also spawns a non-race rival pack. world/Traffic.ts exists, but Game passes empty civilian lists and does not advance that simulation. Keep this behavior intact.

Six heat tiers drive the police director. The default density setting is 200 with a separate hard limit of 240. Preserve vehicle pools, assigned roles, route prediction, barriers, aerial units, evasion, pursuit breakers, counterplay, revival, repairs, scoring, combos, contracts, garage progression and the seven selectable cars with five profile families. Keep engine, turbo, nitro, armor and tire upgrades independent of art assets.

| Function | Keyboard | Standard controller binding in source |
|---|---|---|
| Drive, brake/reverse, steer | W/S/A/D or arrows | RT, LT, left stick |
| Handbrake, nitro, rear view | Space, Shift, V | A, X, right stick click |
| Overdrive, EMP | E or double Shift, Q | RB, LB |
| Camera, reset, pause | C, R, Escape | Y, B, Start |
| Restart, city map, GPS | Tab, M, G | Keyboard paths |
| Confirm and menu navigation | Enter or Space, WASD or arrows | A and D-pad mappings |
| Desktop fullscreen | F11 or Alt+Enter | Electron shortcut |

Preserve Chase, Hood, Cinematic and Top camera order, look-back behavior and shake controls. Retain the pinned-state handbrake, nitro or overdrive breakout and automatic revival rules. Keep reduced-flash settings and warning cues legible in every preset.

## 04 / Visual diagnosis

### Confirmed geometry problem

At the start, all 190 inspected asphalt triangles faced against their supplied normals, with material side 0 (front faces only). The normal map was loaded and the color image was 1024 pixels wide. WebGL determines front faces from vertex order, regardless of a supplied upward shading normal. In RoadGeometry.ts the deck at line 271 goes left-to-right then forward. For a +Z road that is +X crossed with +Z, yielding −Y. Intersection plates at line 616 follow the same pattern. Opposite sidewalk strips use the same vertex order despite their mirrored coordinates.

A second test called the existing buildRoadChunk function over every coordinate from −10 through 9 in both axes, using the real RoadGraph and material placeholders. For each triangle it compared (B−A) × (C−A) with the stored normal. There were 257 chunks with asphalt. The table concerns road batches only.

| Batch | Aligned | Opposed | Interpretation |
|---|---:|---:|---|
| Asphalt | 0 | 2,422 | Entire front-only road batch faces down. |
| Sidewalk | 1,394 | 1,394 | One mirrored side is lost from above. |
| Road paint | 0 | 104,188 | Double-sided unlit paint survives the error and shows from below. |
| Concrete | 22,534 | 1,986 | Check curb orientation, bridge underside and skirts independently. |
| Pole steel | 139,220 | 19,856 | Includes merged tree trunks. Inspect by geometry type. |
| Lamp and neon | 169,208 | 296 | A further 524 had near-zero dot products. Check perpendicular normals and degenerate faces separately. |
| Foliage and tunnel wall batches | 139,104 | 0 | This check alone cannot determine whether a closed shape points outward. |

An opposed result flags a mismatch. For arbitrary walls it does not establish which direction is intended. RoadGeometry always selects roadB, and bridgeB is unused. Materials.ts defines a bridge deck material, but this path never renders it. The underside view at (−940, 0) and the expressway view at (−140, 1700) corroborate the winding error. These are ground-level review positions, not proof that a normal drive falls through a bridge.

### Other limits on realism

| Priority and evidence | What breaks the illusion | Implication |
|---|---|---|
| High · Chase and Top | Wide bright dashes and opposing centerlines cut through junctions. Bloom makes road paint look luminous. | The unlit double-sided marking batch has no wear or light response. Clip only its visible ends against junction aprons and preserve lane data. |
| High · Rear and chase views | A hard turquoise rectangle and dark polygon sit under the car. Transparent headlight volumes intersect in mid-air. | VehicleMeshes.ts uses a 12-sided contact disc, a flat underglow plane and open ten-sided beam cylinders alongside real spotlights. Their edges survive tone mapping. |
| High · Downtown and beach | Tires, tree bases, walls and curbs lack convincing contact. Lamp poles give little sense of local light. | Runtime shadow maps were disabled on High. The preset shadow field alone does not produce shadows. Broad ambient and fill lighting, unlit fixtures and absent local occlusion flatten depth. |
| High · Hood and rear views | Abrupt panel planes, dark window openings, simplified front and rear assemblies, wheels and reflections read as assembled geometric parts. | Procedural profiles already have clearcoat. They need curvature, seams, seals, realistic glass, lamp depth, tire materials and coherent reflections. More gloss alone would emphasize the flat panels. |
| High · Rivals and pile-up | At arm's length the patrol and rival models show hard silhouettes, blank glass, uniform lights and little surface breakup. Vehicles visually overlap under load. | Keep collision volumes and AI unchanged. Test mesh extents, pivots and instance transforms first. Instancing remains important for dense pursuits. |
| High · Ring jump and Industrial | Large bare slabs surround boxes with repeating strips of light. Blank side walls, oversized brick courses, simple rooflines and isolated props give weak scale cues. | The lot generator, flat facade atlases and color-only masonry maps need human-scale details, consistent UV density, varied occupancy and grounded entrances. |
| Medium · Financial and Waterfront | The skyline repeats window patterns. An upright object obscures the car at the staged financial origin. | Check camera sightlines there during a normal drive before classifying this as a placement defect. Test skyline overlap, distance switches and chunk seams in motion. |
| Medium · Coast and street trees | Angular faceted crowns, sparse palms, broad flat sand and little transition to the water. | Tree trunks share steel shading. Water shaders synthesize colored bands and waves independently of the actual skyline. Verify the river and shoreline up close before tuning them. |
| Medium · All exterior frames | A very large spotted moon, vivid purple sky and bright stars flatten the apparent scale of a lit city. | LightingManager draws a radius-245 disc roughly 2.5 km from the sky origin, about 11° across. The sky and static PMREM light cards cannot follow local buildings or cover. |
| Medium · Lockdown and Heat 6 | Searchlight cones, exhaust spikes, flash, overlapping circles and high-contrast lines compete with nearby cars. HUD counters cross bright windows. | Transparent volumes, additive effects and screen-wide bloom need smoother depth and intensity falloff. Preserve the warning, ring, route, speed and flash-reduction information. |
| Cross-cutting · Source review | Timer-based loading, duplicate procedural asphalt work, limited asset error handling and many separate submissions leave little headroom. | TextureLoader returns an object before decoding, so nullish fallback does not catch a later HTTP error. Introduce explicit readiness and failure paths for future GLBs. Profile before increasing texture sizes or adding passes. |

## 05 / Upgrade sequence

**Proposed visual direction.** Keep the neon Shanghai night, readable police colors and arcade guidance. Give physical objects plausible scale, contact, reflection and wear. Treat the route and warnings as intentional player information. Use the current renderer and world generator for the first passes. Each phase should be independently reversible.

### A. Lock comparison conditions

Record three repeat runs per preset with the same car, camera, route, viewport, render scale and input timing. Include cold start, warm play, the first jump, a tunnel, both bridge elevations, coast, the gate and a dense pursuit. Log frame intervals, draw calls, triangles, active chunks, resource counts and long tasks separately from screenshots. Keep a second run with normal adaptive scaling. Record actual pursuer counts and event times. Lock randomness only in the test harness.

**Pass when** a baseline separates driving from loading, restart and game-over stalls, and repeated captures line up at named landmarks. Keep baseline screenshots and data outside the production bundle.

### B. Repair face orientation and road materials first

1. In RoadGeometry.ts, reverse only the affected triangles while preserving their position, UV and vertex-color associations. Compute slope-aware deck normals. Test both mirrored sidewalk and curb directions. Give the lower bridge slab its own downward faces.
2. Split bridge decks into the existing bridge batch only if the distinct material contributes enough to justify extra draws. Verify the normal-map convention under glancing light. Confirm the current effective asphalt repeat of about 8 m before introducing larger variation.
3. Separate one-sided, lit road markings from emissive gameplay markers. Trim paint at intersections, vary paint roughness, keep lane contrast and offset depth to avoid flicker. Blend subtle tire wear, aggregate, drain edges, repairs and localized water using stable world coordinates.

**Pass when** the full scan has zero downward top-deck or apron triangles, both sidewalks render, ceilings show structural surfaces, and lane paint is absent below bridges. Recheck from above, below and at grazing angles. Compare graph, segment heights, road widths, cached colliders, spawn and GPS results byte-for-byte where deterministic.

### C. Ground vehicles and lights

Replace the rectangular underglow with a soft mask and the shadow disc with tire contact plus chassis occlusion. Project onto the correct bridge elevation and fade with jump height. Use a shaped headlamp footprint, depth-softened mist and a subtle falloff at the edge of the helicopter beam. Keep current light colors and event timing. Use baked contact variation for static assets and a small, camera-local shadow test on higher presets. Preserve cheaper fallback paths.

Calibrate asphalt, glass and metal under neutral lighting, then retune night exposure, ambient fill and bloom in that order. Compare wet and dry areas. Add a few district reflection probes with prefiltered maps, shared across visible chunks, before considering any live reflection pass. Leave low and medium presets viable without real-time reflections.

**Pass when** wheels sit visibly on the ground, flying cars separate cleanly, streetlights illuminate plausible areas, rear lamps retain detail and the route remains legible without glowing lane paint. Test reduced flashes in a pile-up.

### D. Introduce one GLB behind a fallback

Use a small prop outside the driveable area first. In a later isolated branch, add a cached Three.js GLTFLoader path with relative URLs for Vite and Electron. Request assets once, handle cancellation on chunk disposal, share immutable geometry and textures, and show the existing procedural model on slow or failed loads. No network dependency, parsing or material creation inside the frame loop.

Next make one original player shell to fit the current visual envelope. Establish metres, Y-up after export, nose along game +Z, road-level origin, applied transforms and separate wheel centers. Keep body, paint, glass, tire, brake, headlamp, neon and exhaust anchors addressable. Test wheel spin, steering, pitch, roll, jump, braking, drift and garage paint against the existing syncPlayer contract. Keep PlayerCar and Config dimensions authoritative.

**Pass when** a missing, malformed or delayed GLB leaves driving available, the hood camera clears the new mesh, all seven garage selections still work, and restarts do not grow resource counts indefinitely. Then extend the process to remaining cars, nearby police and rivals. Keep distant vehicles instanced with simpler meshes and use distance hysteresis to avoid flicker.

### E. Add street detail without rebuilding the city

Preserve lot seeds and footprints. Introduce district-specific modular entrances, jambs, roof edges, window recesses, storefronts, service doors and utility equipment. Use trim sheets, atlas variation and baked ambient occlusion. Break up lit windows by floor and occupancy. Add instanced tree variants, bark, leaf cutouts, planter contact and non-blocking street furniture outside sightlines. Use the waterfront for shore transitions and the industrial area for roof, loading dock and service detail.

Give the skyline and detailed lots matching outlines. Check chunk handoff at speed. Reduce apparent moon size and star brightness, tie fog and sky to a shared exposure, then test a reflection approximation for the river that corresponds to nearby lights. Refine trains, viaducts, coastal supports, gates and ramps with visual shells around existing triggers.

**Pass when** all six districts remain identifiable without the map, the same roads and gaps remain driveable, landmarks match the map, and props never hide the gate, GPS or hazards. Do not add civilian traffic, pedestrians or new collision shapes as decoration.

### F. Tune presentation and release

Keep camera positions, shake options and FOV behavior. Soften geometric boost and dust silhouettes, maintain event timing, and test HUD contrast against the brightest windows. Treat temporal antialiasing, screen-space reflections, volumetrics and full-scene shadows as optional experiments. Measure them individually and discard changes that blur the GPS or create ghost trails on sirens.

**Proposed acceptance gates** apply to future builds. These are targets, not measured guarantees.

- Require no more than a 5% regression in matched median and 95th-percentile frame times unless an opt-in preset explicitly budgets for it. Aim first for a stable 33.3 ms frame on this adapter. A 16.7 ms frame is a later goal. Profile before reducing quality and never lower AI density to hide a rendering cost.
- Run three city loops and repeated garage changes. Watch geometry, textures, JS heap, dropped frames, chunk queue and shader compilation. Resource counts should settle after warm-up. Keep prefetch bounded and dispose shared assets only when the last owner releases them.
- Compare all 343 reachable nodes, 592 segments, 400 chunk coordinates, elevations, tunnel cover, building and barrier boxes, trigger positions, GPS, rail crossings, the first ring and gate breach/bounce. Compare event order and gameplay state at matched simulation steps.
- Test five modes, four cameras plus rear view, keyboard and gamepad, pause, reset, restart, GPS and map, assist settings, drift, nitro, overdrive, EMP, revivals, jumps, damage, pursuit escalation, cooldown, checkpoints, contracts, scoring, upgrades and save reload in disposable profiles.
- Require typecheck, an isolated production build, browser QA, a packaged Electron offline launch and save round-trip. Keep the previous art path available until each replacement passes. Roll back a failed phase independently.

## 06 / Blender and recovery

### Reproduce the export

Run in PowerShell from the game root. Choose a fresh filename each time. The script refuses to overwrite an existing GLB and refuses an interactive or already-open Blender file.

```powershell
.\scripts\blender.cmd --version
.\scripts\blender.cmd --background --factory-startup --python-exit-code 1 --python scripts/glb_smoke.py -- local-glb/check-03.glb
```

The launcher accepts an optional BLENDER_EXE override. It scopes Blender user resources to local-blender for batch jobs unless already configured. The first run reported a profile cache warning. The isolated rerun completed cleanly. No permanent PATH or desktop preference changes were needed.

Blender 5.3.1 with bundled Python 3.13.13 generated a bevelled bollard, exported binary glTF and reimported it. Both test exports were 98,136 bytes. The installed Three.js GLTFLoader independently parsed both files. Base, Post and Band were present, with Steel and Amber materials, normals, 0.30 × 1.00 × 0.30 m bounds and base at Y = 0. This validates static geometry and basic materials. Textured assets, compressed files, animation and runtime integration remain future tests.

### Restore safely

The original backup is in `C:\workspace\NoEscape-backup-554793d-20261213`, outside the repository on the same drive. Keep it private. It contains the working environment file and history. It is a rollback copy, not protection against disk loss.

| File | Purpose |
|---|---|
| game.zip | 10,234 files, including ignored dependencies, original dist, build icons and release output. Every archived file was SHA-256 compared with the working file. Git metadata is separate. |
| history.bundle | Git verified complete history with six refs. Original main commit 554793d. |
| source-and-web.zip | Smaller recovery option containing all 183 tracked files and 15 icon and dist files, each byte-checked. |
| contents.sha256 and backup.sha256 | Per-file manifest and archive digests. |

Recover to a new directory. Verify archive digests with Get-FileHash first. Clone history.bundle into a new checkout if Git history is needed. Expand game.zip into a separate empty folder for the exact working files. Verify the extracted files against contents.sha256, then test the copy before any replacement. Reconnect the original remote separately if using the bundle clone. Leave live browser and Electron saves alone.
