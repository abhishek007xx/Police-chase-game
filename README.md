# NO ESCAPE: HEAT ∞

A brutal, neon-soaked **3D police pursuit survival game** for the browser.
One car. One city. An army of simulated police vehicles that will never,
ever stop chasing you. There are no races, no checkpoints, no escape —
**survive as long as humanly possible.**

> YOU CAN RUN. YOU CANNOT ESCAPE.

Built with **Three.js + TypeScript + Vite**. Everything is simulated locally:
no server, no assets to download besides the code itself (music is optional).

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
| `ESC` | Pause |

**Gamepad (Xbox layout):** `RT` accelerate · `LT` brake/reverse · left stick
steer · `A` handbrake · `X` nitro · `Y` camera · `B` reset · `Start` pause.

---

## How to survive (you won't)

- The **AI Director** escalates relentlessly. Heat tiers:
  PURSUIT → AGGRESSIVE → EXTREME → NIGHTMARE → CATASTROPHIC → IMPOSSIBLE.
  Active pursuer targets: 15–25 at 0–15s, up to **150–200 after 2 minutes**.
- Police units use **predictive interception** — they aim where you are going,
  spawn ahead of your route, cut through side streets, and coordinate through
  a shared director: pincer rings, roadblocks on your predicted path, hidden
  ambush squads, armored trucks, supercar interceptors, helicopters with
  spotlights, and kamikaze pursuit drones.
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
  Game.ts               orchestrator: modes, camera, adrenaline system,
                        busted/wrecked logic, escalation warnings, records
  core/
    Config.ts           all tuning constants (world, police, physics, heat)
    Input.ts            keyboard + gamepad (analog merge, edge detection)
    Storage.ts          localStorage: settings + personal records
  world/
    RoadGraph.ts        25x25 intersection graph, greedy navigation
    City.ts             procedural neon city: buildings, road markings,
                        tunnels, ramps, barriers, sky, env reflections,
                        static collision hash
  entities/
    PlayerCar.ts        arcade physics: momentum, grip/drift model, nitro,
                        ramps/airtime, damage, fake gearbox
  ai/
    Director.ts         escalation, spawn scheduling (direction+distance),
                        waves, roadblocks, ambushes, pincer rings, helis,
                        drones, adaptive aggression, route anticipation
    PoliceAI.ts         per-unit brains (roles: CHASE/INTERCEPT/BLOCK/PINCER/
                        PATROL), predictive steering, stuck recovery,
                        staggered updates by distance
  physics/
    Physics.ts          spatial-hash broad phase, impulse collisions,
                        player↔police damage, near-miss detection, barriers
  gfx/
    Renderer.ts         WebGL2, ACES tonemapping, UnrealBloom, adaptive res
    VehicleMeshes.ts    GPU-instanced police army (5 vehicle types), player
                        car, helicopter, drones, blob shadows
    Effects.ts          pooled particles (sparks/smoke/debris/flashes),
                        skid marks, speed streaks
    Minimap.ts          2D canvas radar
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
(LOW 70 / MEDIUM 120 / FULL 200 pursuers), camera shake amount, reduced
flashing mode, music/SFX/engine volumes, minimap and FPS overlay toggles.
All persisted in `localStorage`.

---

## Debug hooks

`window.NE` exposes a small automation API used by tests and handy for
tweaking: `NE.start()`, `NE.restart()`, `NE.vitals()`, `NE.damage(n)`,
`NE.spawnPolice(n)`. The source code is the tuning manual — every number
that matters lives in `src/core/Config.ts`.

## License

MIT. Built with Three.js (MIT). Music you provide is yours to license.
