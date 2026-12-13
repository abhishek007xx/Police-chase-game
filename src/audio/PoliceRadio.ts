// Live Police Scanner Radio Dispatch system (NFS Most Wanted / Heat style!)
// Combines a subtle Web Audio static squelch burst, non-intrusive translucent HUD scanner pill,
// and optional Web Speech API radio callouts (strictly cooldown-gated & mute-safe).

export class PoliceRadio {
  private el: HTMLDivElement | null = null;
  private textEl: HTMLSpanElement | null = null;
  private hideTimer: number | null = null;
  private lastCallAt = -99;
  private lastDistrict = '';
  private lastHeat = 1;
  private gateCalled = false;
  private muted = false;
  private audioCtx: AudioContext | null = null;

  constructor() {
    if (typeof document === 'undefined') return;
    const box = document.createElement('div');
    box.id = 'police-radio-comms';
    box.style.cssText = [
      'position:fixed',
      'top:68px',
      'left:50%',
      'transform:translateX(-50%) translateY(-8px)',
      'display:flex',
      'align-items:center',
      'gap:10px',
      'padding:7px 14px',
      'border-radius:8px',
      'background:rgba(8,12,24,0.78)',
      'border:1px solid rgba(0,232,255,0.42)',
      'box-shadow:0 6px 24px rgba(0,0,0,0.45), 0 0 14px rgba(0,232,255,0.16)',
      'backdrop-filter:blur(6px)',
      'color:#e8f4ff',
      'font:600 12px/1.35 "Orbitron","Segoe UI",system-ui,sans-serif',
      'letter-spacing:0.05em',
      'pointer-events:none',
      'z-index:22',
      'opacity:0',
      'transition:opacity 0.25s ease, transform 0.25s ease',
      'max-width:min(760px, 86vw)',
      'white-space:nowrap',
      'overflow:hidden',
      'text-overflow:ellipsis',
    ].join(';');

    const badge = document.createElement('span');
    badge.textContent = 'CH-09 DISPATCH';
    badge.style.cssText = [
      'padding:2px 7px',
      'border-radius:4px',
      'background:linear-gradient(90deg,#ff2448,#1a8cff)',
      'color:#ffffff',
      'font-size:10px',
      'font-weight:800',
      'letter-spacing:0.10em',
      'flex-shrink:0',
    ].join(';');

    const msg = document.createElement('span');
    msg.style.cssText = 'color:#d8ecff;font-family:"Segoe UI",system-ui,sans-serif;font-weight:600;font-size:12.5px;';

    box.appendChild(badge);
    box.appendChild(msg);
    document.body.appendChild(box);
    this.el = box;
    this.textEl = msg;
  }

  setMuted(muted: boolean): void {
    this.muted = muted;
    if (muted && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch { /* ignore */ }
    }
  }

  reset(): void {
    this.lastCallAt = -99;
    this.lastDistrict = '';
    this.lastHeat = 1;
    this.gateCalled = false;
    this.hideNow();
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch { /* ignore */ }
    }
  }

  private hideNow(): void {
    if (this.hideTimer !== null) {
      clearTimeout(this.hideTimer);
      this.hideTimer = null;
    }
    if (this.el) {
      this.el.style.opacity = '0';
      this.el.style.transform = 'translateX(-50%) translateY(-8px)';
    }
  }

  private playSquelch(): void {
    if (this.muted || typeof window === 'undefined') return;
    try {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      if (!this.audioCtx) this.audioCtx = new AC();
      if (this.audioCtx.state === 'suspended') return;
      const ctx = this.audioCtx;
      const len = Math.floor(ctx.sampleRate * 0.065);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const ch = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        const env = Math.sin((i / len) * Math.PI);
        ch[i] = (Math.random() * 2 - 1) * env * 0.12;
      }
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 1850;
      bp.Q.value = 2.6;
      const gain = ctx.createGain();
      gain.gain.value = 0.22;
      src.connect(bp);
      bp.connect(gain);
      gain.connect(ctx.destination);
      src.start();
    } catch { /* ignore audio errors */ }
  }

  call(text: string, nowSec: number, minGapSec = 9.5, speak = true): void {
    if (nowSec - this.lastCallAt < minGapSec) return;
    this.lastCallAt = nowSec;
    if (this.el && this.textEl) {
      this.textEl.textContent = text;
      this.el.style.opacity = '1';
      this.el.style.transform = 'translateX(-50%) translateY(0px)';
      if (this.hideTimer !== null) clearTimeout(this.hideTimer);
      this.hideTimer = window.setTimeout(() => this.hideNow(), 4600);
    }
    this.playSquelch();
    if (speak && !this.muted && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        if (!window.speechSynthesis.speaking) {
          const u = new SpeechSynthesisUtterance(text);
          u.rate = 1.16;
          u.pitch = 0.92;
          u.volume = 0.55;
          window.speechSynthesis.speak(u);
        }
      } catch { /* speech optional */ }
    }
  }

  onStart(nowSec: number): void {
    this.lastDistrict = 'downtown';
    this.lastHeat = 1;
    this.gateCalled = false;
    this.call('All units, silver M3 GTR fleeing Puxi South Gateway — engage pursuit!', nowSec, 0, true);
  }

  onUpdate(nowSec: number, districtId: string, districtName: string, heatTier: number, speedKmh: number, gateDistM: number): void {
    if (!this.gateCalled && gateDistM > 0 && gateDistM < 680) {
      this.gateCalled = true;
      this.call('ALERT! Suspect approaching Final Lockdown Gate — ALL UNITS CONVERGE!', nowSec, 3.0, true);
      return;
    }
    if (heatTier > this.lastHeat) {
      this.lastHeat = heatTier;
      const msg =
        heatTier === 2 ? 'Heat 2 authorized! Vector high-speed Interceptor units to intercept.' :
        heatTier === 3 ? 'Heat 3! Deploy S.W.A.T. SUVs and tactical roadblocks ahead!' :
        heatTier === 4 ? 'Heat 4! Heavy Rhino 6x6 and spike strips cleared for deployment!' :
        heatTier === 5 ? 'Heat 5! Air Support chopper airborne — spotlight lock authorized!' :
        'MAXIMUM HEAT! Apex Zero hyper-interceptors cleared — stop that vehicle!';
      this.call(msg, nowSec, 4.5, true);
      return;
    }
    if (districtId && districtId !== this.lastDistrict) {
      this.lastDistrict = districtId;
      const spd = Math.max(120, Math.round(speedKmh));
      this.call(`Suspect entering ${districtName} at ${spd} km/h — seal intersections!`, nowSec, 10.5, true);
    }
  }

  onTakedown(nowSec: number, count: number): void {
    const lines = [
      'Officer down! Suspect rammed a pursuit unit off the boulevard!',
      'Unit disabled! He is driving like a maniac — box him in!',
      'Pursuit unit wrecked — requesting immediate backup on the expressway!',
    ];
    this.call(lines[count % lines.length], nowSec, 11.0, false);
  }
}
