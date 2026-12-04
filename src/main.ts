// NO ESCAPE: HEAT INFINITY - entry point.
// Boots the game, runs the frame loop, wires debug/test hooks.

import './style.css';
import { Game } from './Game';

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
