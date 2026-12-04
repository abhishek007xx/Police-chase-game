// Unified keyboard + gamepad input.
// Keyboard events are captured on window; gamepads are polled each frame.

export class Input {
  private keys: Set<string> = new Set();
  private pressedThisFrame: Set<string> = new Set(); // virtual action codes
  private edgeKeys: Set<string> = new Set();         // keyboard edges cleared per frame

  // analog state (0..1), merged from keyboard + gamepad
  throttle = 0;
  brake = 0;
  steer = 0;        // -1 left .. +1 right
  handbrake = 0;
  nitro = 0;
  lookBack = false;

  gamepadIndex = -1;
  private gpCache: Gamepad | null = null;
  private gpPrev: boolean[] = [];

  private lastShiftT = 0;
  private shiftDoubleTap = false;

  private enabled = true;
  onAnyInput: (() => void) | null = null;

  attach(): void {
    window.addEventListener('keydown', this.keydown, { passive: false });
    window.addEventListener('keyup', this.keyup, { passive: false });
    window.addEventListener('blur', () => { this.keys.clear(); this.gpCache = null; });
  }

  private keydown = (e: KeyboardEvent) => {
    if (e.repeat) {
      // prevent scroll etc, but don't register as new press
      if (BLOCK.includes(e.code)) e.preventDefault();
      return;
    }
    if (BLOCK.includes(e.code)) e.preventDefault();
    this.keys.add(e.code);
    this.edgeKeys.add(e.code);
    if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') {
      const now = performance.now() / 1000;
      if (now - this.lastShiftT <= 0.28) {
        this.shiftDoubleTap = true;
        this.lastShiftT = 0;
      } else {
        this.lastShiftT = now;
      }
    }
    if (this.onAnyInput) this.onAnyInput();
  };

  private keyup = (e: KeyboardEvent) => {
    this.keys.delete(e.code);
  };

  setEnabled(v: boolean): void { this.enabled = v; }

  private kdown(code: string): boolean { return this.keys.has(code); }
  private kedge(code: string): boolean { return this.edgeKeys.has(code); }

  // call once per frame BEFORE game logic reads values
  poll(): void {
    // keyboard analogs
    let thr = (this.kdown('KeyW') || this.kdown('ArrowUp')) ? 1 : 0;
    let brk = (this.kdown('KeyS') || this.kdown('ArrowDown')) ? 1 : 0;
    let steer = 0;
    if (this.kdown('KeyA') || this.kdown('ArrowLeft')) steer -= 1;
    if (this.kdown('KeyD') || this.kdown('ArrowRight')) steer += 1;
    let hb = this.kdown('Space') ? 1 : 0;
    let ni = (this.kdown('ShiftLeft') || this.kdown('ShiftRight')) ? 1 : 0;
    let lb = this.kdown('KeyV');

    // gamepad
    this.pollGamepad();
    const gp = this.gpCache;
    if (gp) {
      const ax = gp.axes[0] ?? 0;
      if (Math.abs(ax) > 0.12) steer = ax; // stick overrides when used
      const rt = gp.buttons[7]?.value ?? 0;
      const lt = gp.buttons[6]?.value ?? 0;
      if (rt > 0.05) thr = Math.max(thr, rt);
      if (lt > 0.05) brk = Math.max(brk, lt);
      if (gp.buttons[0]?.pressed) hb = 1;
      if (gp.buttons[2]?.pressed) ni = 1;
      if (gp.buttons[11]?.pressed) lb = true;
    }

    this.throttle = thr;
    this.brake = brk;
    this.steer = steer;
    this.handbrake = hb;
    this.nitro = ni;
    this.lookBack = lb;
  }

  private pollGamepad(): void {
    if (!navigator.getGamepads) return;
    const pads = navigator.getGamepads();
    let gp: Gamepad | null = null;
    for (const p of pads) {
      if (p && p.connected) { gp = p; break; }
    }
    this.gpCache = gp;
    if (gp) {
      this.gamepadIndex = gp.index;
      // edges for gamepad buttons -> translate to virtual edge codes
      for (let i = 0; i < gp.buttons.length; i++) {
        const pressed = gp.buttons[i].pressed;
        const was = this.gpPrev[i] ?? false;
        if (pressed && !was) this.edgeKeys.add('GP' + i);
        this.gpPrev[i] = pressed;
      }
    }
  }

  // ---- edge-triggered actions (cleared each frame via endFrame) ----
  cameraPressed(): boolean {
    return this.kedge('KeyC') || this.edgeKeys.has('GP3');
  }
  resetPressed(): boolean {
    return this.kedge('KeyR') || this.edgeKeys.has('GP1');
  }
  pausePressed(): boolean {
    return this.kedge('Escape') || this.edgeKeys.has('GP9');
  }
  overdrivePressed(): boolean {
    return this.kedge('KeyE') || this.edgeKeys.has('GP5') || this.shiftDoubleTap;
  }
  empPressed(): boolean {
    return this.kedge('KeyQ') || this.edgeKeys.has('GP4');
  }
  quickRestartPressed(): boolean {
    return this.kedge('Tab');
  }
  confirmPressed(): boolean {
    return this.kedge('Enter') || this.kedge('Space') || this.edgeKeys.has('GP0');
  }
  navUp(): boolean {
    return this.kedge('KeyW') || this.kedge('ArrowUp') || this.edgeKeys.has('GP12');
  }
  navDown(): boolean {
    return this.kedge('KeyS') || this.kedge('ArrowDown') || this.edgeKeys.has('GP13');
  }
  navLeft(): boolean {
    return this.kedge('KeyA') || this.kedge('ArrowLeft') || this.edgeKeys.has('GP14');
  }
  navRight(): boolean {
    return this.kedge('KeyD') || this.kedge('ArrowRight') || this.edgeKeys.has('GP15');
  }
  anyEdge(): boolean {
    return this.edgeKeys.size > 0;
  }

  endFrame(): void {
    this.edgeKeys.clear();
    this.pressedThisFrame.clear();
    this.shiftDoubleTap = false;
  }
}

// keys we swallow to prevent page scroll
const BLOCK = [
  'Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight',
  'Enter', 'Escape', 'Tab',
];
