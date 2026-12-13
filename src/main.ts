// NO ESCAPE: HEAT INFINITY - entry point.
// Boots the game, runs the frame loop, wires debug/test hooks.

import './style.css';
import { Game } from './Game';
import { saveRecords } from './core/Storage';
import type { GameModeId } from './core/Config';

function boot(): void {
  const canvas = document.getElementById('gl') as HTMLCanvasElement;

  let game: Game;
  try {
    game = new Game(canvas);
  } catch (err) {
    console.error('Boot failure:', err);
    const ui = document.getElementById('fatal')!;
    ui.classList.remove('hidden');
    document.getElementById('fatal-msg')!.textContent =
      'WebGL could not be initialized: ' + (err instanceof Error ? err.message : String(err));
    return;
  }
  (window as any).game = game;

  // hide the loading screen after the first rendered frame
  let firstFrame = true;
  let loadP = 0;
  const fakeLoad = setInterval(() => {
    loadP = Math.min(1, loadP + rand(0.18, 0.4));
    game.ui.loadingProgress(loadP, loadP < 1 ? 'CALIBRATING PURSUIT SYSTEMS...' : 'CITY ONLINE');
    if (loadP >= 1) {
      clearInterval(fakeLoad);
      setTimeout(() => game.ui.hideLoading(), 350);
    }
  }, 130);

  window.addEventListener('resize', () => game.resize());
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && (game as any).mode === 'playing') game.pause();
  });

  // test / debug hooks (used by automated checks; harmless in normal play)
  (window as any).NE = {
    game,
    start: () => game.startRun(),
    restart: () => game.restart(),
    vitals: () => game.getVitals(),
    mode: () => (game as any).mode,
    damage: (n: number) => { (game as any).player.applyDamage(n); },
    spawnPolice: (n: number) => {
      const d = (game as any).director;
      for (let i = 0; i < n; i++) {
        const ang = Math.random() * Math.PI * 2;
        const r = 120 + Math.random() * 150;
        d.acquire('SEDAN',
          game.player.x + Math.sin(ang) * r,
          game.player.z + Math.cos(ang) * r,
          Math.random() * Math.PI * 2, 'CHASE');
      }
    },
    // synthetic driving for automated tests
    keys: {
      down: (code: string) => window.dispatchEvent(new KeyboardEvent('keydown', { code })),
      up: (code: string) => window.dispatchEvent(new KeyboardEvent('keyup', { code })),
    },
    // jump the pursuit clock for escalation testing (heat tiers advance)
    skipTo: (t: number) => { (game as any).time = t; },
    forcePit: () => {
      const d = (game as any).director;
      const c = d.police.filter((p: any) => p.active && p.state === 'DRIVE' && p.role === 'CHASE')
        .sort((a: any, b: any) => Math.hypot(a.x - game.player.x, a.z - game.player.z) - Math.hypot(b.x - game.player.x, b.z - game.player.z))[0];
      if (c) { c.role = 'PIT'; c.pitPhase = 'APPROACH'; c.pitSide = 1; c.pitT = 12; }
      return c ? c.id : -1;
    },
    forceBox: () => { (game as any).director.deployBoxIn(game.player); },
    forceBreaker: () => {
      // detonate the pursuit-breaker logic at the runner's position +40m ahead
      const d = (game as any).director;
      const p = game.player;
      return d.breakerBlast(p.x + Math.sin(p.heading) * 40, p.z + Math.cos(p.heading) * 40);
    },
    evadeInfo: () => {
      const d = (game as any).director;
      return { progress: d.evadeProgress, need: d.evadeNeed, evades: d.stats.evades };
    },
    spawnSpikes: () => {
      const d = (game as any).director;
      const p = game.player;
      d.placeSpike(p.x + Math.sin(p.heading) * 40, p.z + Math.cos(p.heading) * 40, true);
    },
    overdrive: () => {
      game.player.adrenaline = 100;
      game.activateOverdrive();
    },
    emp: () => {
      game.player.empCd = 0;
      game.activateEmp();
    },
    combo: () => ({
      score: Math.round(game.score),
      comboPts: game.comboPts,
      comboMult: game.comboMult,
      adrenaline: Math.round(game.player.adrenaline),
      overdriveT: +game.player.overdriveT.toFixed(2),
      empCd: +game.player.empCd.toFixed(2),
    }),
    forceRhino: () => (game as any).director.deployRhinoCharge(game.player, (game as any).city),
    forceStrike: () => (game as any).director.deployStrikeZone(game.player),
    repairInfo: () => (game as any).city.repairBays.map((b: any) => ({
      x: Math.round(b.x), z: Math.round(b.z), cd: +b.cooldown.toFixed(1),
    })),
    addRep: (n: number) => {
      game.records.rep += n;
      game.records.totalRep += n;
      saveRecords(game.records);
      game.ui.setMenuBest(game.records);
      return game.records.rep;
    },
    setMode: (m: GameModeId) => {
      game.gameMode = m;
      game.ui.setMode(m);
    },
    selectCar: (id: string) => {
      if (!game.records.unlockedCars.includes(id)) game.records.unlockedCars.push(id);
      game.records.selectedCar = id;
      saveRecords(game.records);
      game.applySelectedCar();
      game.ui.setMenuBest(game.records);
      return id;
    },
    policeDump: () => {
      const d = (game as any).director;
      return d.police.slice(0, 200).map((p: any) => ({
        id: p.id, role: p.role, state: p.state, type: p.type,
        d: Math.round(Math.hypot(p.x - game.player.x, p.z - game.player.z)),
        spd: Math.round(p.speed * 3.6), pit: p.pitPhase,
      }));
    },
    toggleDevMap: (force?: boolean) => game.toggleDevMap(force),
    cityStats: () => game.city.getStats(),
    teleport: (x: number, z: number, heading = 0) => {
      game.player.x = x;
      game.player.z = z;
      game.player.y = game.city.groundHeightAt(x, z, 0);
      game.player.heading = heading;
      game.city.streamer.warmup(x, z);
      game.snapCamera();
    },
  };

  // main loop
  let last = performance.now();
  function loop(now: number): void {
    requestAnimationFrame(loop);
    const dt = now - last;
    last = now;
    game.frame(dt);
    if (firstFrame) {
      firstFrame = false;
    }
  }
  requestAnimationFrame(loop);

  // guard: if the loading overlay is still up after 6s, force-hide it
  setTimeout(() => game.ui.hideLoading(), 6000);
}

function rand(a: number, b: number): number {
  return a + Math.random() * (b - a);
}

boot();
