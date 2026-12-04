# NO ESCAPE: HEAT ∞ — deliverables

- `no-escape-heat-infinity-source.zip` — full source (v1.3: "Stop The Suspect" gameplay overhaul). Unzip, then `npm install && npm run dev` → http://localhost:3000
- `no-escape-heat-infinity-web.zip` — ready-to-deploy production build (`dist/`). Unzip and open `index.html`, or upload the folder to any static host.

## v1.3 highlights — NFS-style police that hunt you down

The police mission is now to **stop you**, not just follow you:

- **PIT maneuver**: dedicated PIT teams stage alongside your rear quarter, match speed, and turn into your quarter panel — a real, counterable spin (counter-steer into it and stay on throttle to drive out).
- **Ram + brake-check**: SUVs/trucks charge in bursts; interceptors that get ahead of you brake-check to force contact.
- **Box-in & BUSTED**: slow down and 4–8 units seal every exit quadrant nose-in; stand still and the capture meter completes — their win condition.
- **Spike strips**: roadblocks deploy strips on your approach side; heat 4+ drops strip traps on your line. Tires shredded = 9s of degraded grip/top speed.
- **Dispatch radio**: live chatter calls every tactic ("ALL UNITS, MOVE TO PIT MANEUVER").
- **They drive better**: solved lead pursuit, pursuit lanes, mutual avoidance, corner-speed control with drift through bends, fast spin recovery.
- **Better player feel**: PIT counter-steer authority, tire-shred feedback, clean-driving hull regen, smoother damage curve.

Earlier versions (v1.1 drift overhaul, v1.2 wheels/street-life) are documented in the main README inside the source zip.
