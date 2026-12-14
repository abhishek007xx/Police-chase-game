// Street-racing multi-track background music player & Car Radio HUD:
// Loads playlist from ./music/playlist.json (6 mastered street-racing tracks in
// Tokyo Drift, Boro Boro, Gasolina, Whoopty, Mask Off Aesthetic Remix, and Drift Phonk styles),
// supports user-added local MP3s via "+ MP3", auto-advances seamlessly across tracks,
// and keeps the procedural dark synthwave generator as a resilient offline fallback.

export interface MusicTrack {
  title: string;
  artist: string;
  file: string;
  objectUrl?: string;
}

export class Music {
  private ctx: AudioContext | null = null;
  private out: GainNode | null = null;
  private duckGain: GainNode | null = null;

  private audioEl: HTMLAudioElement | null = null;
  private mediaSrc: MediaElementAudioSourceNode | null = null;
  private tracks: MusicTrack[] = [];
  private trackIdx = 0;
  private playlistReady = false;
  private playingWanted = false;

  // Car Radio HUD pill elements
  private pillEl: HTMLDivElement | null = null;
  private titleEl: HTMLSpanElement | null = null;
  private artistEl: HTMLSpanElement | null = null;
  private fileInput: HTMLInputElement | null = null;

  tier = 0;
  private started = false;

  // procedural fallback state (only used if playlist fails to load)
  private procTimer: number | null = null;
  private procTargetTier = 0;
  private nextNoteTime = 0;
  private step = 0;
  private bpm = 132;
  private overdriveBoost = false;
  private hatBuf: AudioBuffer | null = null;
  private snareBuf: AudioBuffer | null = null;

  constructor() {
    if (typeof document !== 'undefined') {
      this.buildRadioPill();
    }
  }

  private buildRadioPill(): void {
    const pill = document.createElement('div');
    pill.id = 'car-radio-pill';
    pill.style.cssText = [
      'position:fixed',
      'left:218px',
      'bottom:24px',
      'display:none',
      'align-items:center',
      'gap:8px',
      'padding:6px 11px',
      'border-radius:8px',
      'background:rgba(8,12,24,0.78)',
      'border:1px solid rgba(0,232,255,0.34)',
      'box-shadow:0 6px 20px rgba(0,0,0,0.45)',
      'backdrop-filter:blur(6px)',
      'color:#e6f4ff',
      'font:600 11px/1.2 "Orbitron","Segoe UI",system-ui,sans-serif',
      'letter-spacing:0.05em',
      'z-index:22',
      'pointer-events:auto',
      'user-select:none',
    ].join(';');

    const icon = document.createElement('span');
    icon.textContent = '♫';
    icon.style.cssText = 'color:#00f0ff;font-size:13px;line-height:1;';

    const info = document.createElement('div');
    info.style.cssText = 'display:flex;flex-direction:column;min-width:118px;max-width:190px;overflow:hidden;';

    const title = document.createElement('span');
    title.textContent = 'SHIBUYA DRIFT';
    title.style.cssText = 'color:#ffffff;font-size:11px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;';

    const artist = document.createElement('span');
    artist.textContent = 'TOKYO DRIFT VIBE';
    artist.style.cssText = 'color:#7cc8ff;font-size:9px;font-family:"Segoe UI",system-ui,sans-serif;letter-spacing:0.06em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;';
    info.append(title, artist);

    const mkBtn = (label: string, titleAttr: string, onClick: () => void): HTMLButtonElement => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = label;
      b.title = titleAttr;
      b.style.cssText = [
        'background:rgba(255,255,255,0.08)',
        'border:1px solid rgba(255,255,255,0.18)',
        'color:#d8f0ff',
        'border-radius:5px',
        'padding:3px 7px',
        'font:700 10px/1.1 "Orbitron","Segoe UI",system-ui,sans-serif',
        'cursor:pointer',
        'transition:background 0.15s',
      ].join(';');
      b.addEventListener('click', (e) => {
        e.stopPropagation();
        (e.currentTarget as HTMLButtonElement).blur();
        onClick();
      });
      return b;
    };

    const prevBtn = mkBtn('‹', 'Previous Track [B]', () => this.prevTrack());
    const nextBtn = mkBtn('›', 'Next Track [N]', () => this.nextTrack());
    const addBtn = mkBtn('+ MP3', 'Load your own MP3 files from PC', () => this.fileInput?.click());
    addBtn.style.borderColor = 'rgba(255,60,210,0.45)';
    addBtn.style.color = '#ffd6f5';

    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'audio/*,.mp3,.wav,.ogg,.m4a';
    input.multiple = true;
    input.style.display = 'none';
    input.addEventListener('change', () => {
      if (input.files && input.files.length > 0) {
        this.addCustomFiles(input.files);
      }
      input.value = '';
    });

    pill.append(icon, info, prevBtn, nextBtn, addBtn, input);
    document.body.appendChild(pill);

    this.pillEl = pill;
    this.titleEl = title;
    this.artistEl = artist;
    this.fileInput = input;
  }

  setHudVisible(visible: boolean): void {
    if (this.pillEl) {
      this.pillEl.style.display = visible ? 'flex' : 'none';
    }
  }

  private updatePillText(): void {
    const cur = this.getCurrentTrack();
    if (!cur) return;
    if (this.titleEl) this.titleEl.textContent = cur.title;
    if (this.artistEl) this.artistEl.textContent = cur.artist;
  }

  async init(ctx: AudioContext, out: GainNode): Promise<void> {
    this.ctx = ctx;
    this.out = out;
    this.duckGain = ctx.createGain();
    this.duckGain.gain.value = 1;
    this.duckGain.connect(out);
    this.buildDrumBuffers();

    // Load curated playlist manifest
    try {
      const res = await fetch('./music/playlist.json');
      if (res.ok) {
        const data = await res.json() as { tracks?: MusicTrack[] };
        if (Array.isArray(data?.tracks) && data.tracks.length > 0) {
          this.tracks = data.tracks;
          this.playlistReady = true;
        }
      }
    } catch {
      this.playlistReady = false;
    }

    if (this.playlistReady && typeof Audio !== 'undefined') {
      const el = new Audio();
      el.crossOrigin = 'anonymous';
      el.preload = 'auto';
      el.loop = false;
      el.addEventListener('ended', () => this.nextTrack());
      el.addEventListener('error', () => {
        // Skip broken custom/missing file gracefully
        if (this.tracks.length > 1) {
          this.trackIdx = (this.trackIdx + 1) % this.tracks.length;
          this.loadAndPlayCurrent();
        }
      });
      this.audioEl = el;
      try {
        this.mediaSrc = ctx.createMediaElementSource(el);
        this.mediaSrc.connect(this.duckGain);
      } catch {
        // Fallback: play natively via element output if Web Audio capture isn't permitted
        el.volume = 0.72;
      }
      this.started = true;
      this.updatePillText();
      if (this.playingWanted) {
        this.loadAndPlayCurrent();
      }
    } else {
      this.started = true;
      if (this.playingWanted) this.startProcedural();
    }
  }

  private loadAndPlayCurrent(): void {
    if (!this.audioEl || this.tracks.length === 0) return;
    const t = this.tracks[this.trackIdx % this.tracks.length];
    this.updatePillText();
    if (this.audioEl.src !== t.file && !this.audioEl.src.endsWith(t.file.replace(/^\.\//, '/'))) {
      this.audioEl.src = t.objectUrl ?? t.file;
    }
    if (this.playingWanted) {
      if (this.ctx && this.ctx.state === 'suspended') {
        void this.ctx.resume().catch(() => {});
      }
      void this.audioEl.play().catch(() => {});
    }
  }

  ensurePlaying(): void {
    this.playingWanted = true;
    if (this.ctx && this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => {});
    }
    if (this.playlistReady && this.audioEl) {
      if (!this.audioEl.src) {
        this.loadAndPlayCurrent();
      } else if (this.audioEl.paused) {
        void this.audioEl.play().catch(() => {});
      }
    } else if (this.started && this.procTimer === null && !this.playlistReady) {
      this.startProcedural();
    }
  }

  nextTrack(): void {
    if (this.tracks.length === 0) return;
    this.playingWanted = true;
    this.trackIdx = (this.trackIdx + 1) % this.tracks.length;
    if (this.audioEl) {
      const t = this.tracks[this.trackIdx];
      this.audioEl.src = t.objectUrl ?? t.file;
      this.updatePillText();
      void this.audioEl.play().catch(() => {});
    }
  }

  prevTrack(): void {
    if (this.tracks.length === 0) return;
    this.playingWanted = true;
    this.trackIdx = (this.trackIdx - 1 + this.tracks.length) % this.tracks.length;
    if (this.audioEl) {
      const t = this.tracks[this.trackIdx];
      this.audioEl.src = t.objectUrl ?? t.file;
      this.updatePillText();
      void this.audioEl.play().catch(() => {});
    }
  }

  addCustomFiles(files: FileList | File[]): void {
    const added: MusicTrack[] = [];
    for (let i = 0; i < files.length; i++) {
      const f = files[i];
      const objUrl = URL.createObjectURL(f);
      const cleanName = f.name.replace(/\.[^/.]+$/, '').toUpperCase();
      added.push({
        title: cleanName.slice(0, 28) || 'CUSTOM TRACK',
        artist: 'YOUR MP3',
        file: objUrl,
        objectUrl: objUrl,
      });
    }
    if (added.length === 0) return;
    this.tracks = [...added, ...this.tracks];
    this.trackIdx = 0;
    this.playlistReady = true;
    this.playingWanted = true;
    if (this.procTimer !== null) {
      clearInterval(this.procTimer);
      this.procTimer = null;
    }
    if (this.audioEl) {
      this.audioEl.src = this.tracks[0].objectUrl!;
      this.updatePillText();
      void this.audioEl.play().catch(() => {});
    }
  }

  getCurrentTrack(): { title: string; artist: string } | null {
    if (this.tracks.length === 0) return null;
    const t = this.tracks[this.trackIdx % this.tracks.length];
    return { title: t.title, artist: t.artist };
  }

  // intensity tier 0..3
  setTier(tier: number): void {
    tier = Math.max(0, Math.min(3, tier));
    if (!this.ctx || tier === this.tier) return;
    this.tier = tier;
    this.procTargetTier = tier;
  }

  setOverdrive(on: boolean): void {
    this.overdriveBoost = on;
  }

  duck(amount = 0.5): void {
    if (!this.ctx || !this.duckGain) return;
    const now = this.ctx.currentTime;
    this.duckGain.gain.cancelScheduledValues(now);
    this.duckGain.gain.setValueAtTime(this.duckGain.gain.value, now);
    this.duckGain.gain.linearRampToValueAtTime(amount, now + 0.12);
    this.duckGain.gain.linearRampToValueAtTime(1, now + 1.4);
  }

  stop(): void {
    this.playingWanted = false;
    if (this.procTimer !== null) {
      clearInterval(this.procTimer);
      this.procTimer = null;
    }
    if (this.audioEl) {
      try { this.audioEl.pause(); } catch { /* noop */ }
    }
    this.started = false;
  }

  // ==================================================================
  // procedural fallback soundtrack (only used when playlist.json fails)
  // ==================================================================
  private startProcedural(): void {
    if (!this.ctx || !this.out) return;
    this.nextNoteTime = this.ctx.currentTime + 0.1;
    this.step = 0;
    this.procTimer = window.setInterval(() => this.scheduler(), 40);
  }

  private buildDrumBuffers(): void {
    const ctx = this.ctx!;
    const hLen = Math.floor(ctx.sampleRate * 0.045);
    this.hatBuf = ctx.createBuffer(1, hLen, ctx.sampleRate);
    const hd = this.hatBuf.getChannelData(0);
    for (let i = 0; i < hLen; i++) hd[i] = (Math.random() * 2 - 1) * Math.exp(-i / (hLen * 0.3));

    const sLen = Math.floor(ctx.sampleRate * 0.14);
    this.snareBuf = ctx.createBuffer(1, sLen, ctx.sampleRate);
    const sd = this.snareBuf.getChannelData(0);
    for (let i = 0; i < sLen; i++) sd[i] = (Math.random() * 2 - 1) * Math.exp(-i / (sLen * 0.4));
  }

  private scheduler(): void {
    if (!this.ctx) return;
    this.bpm = 132 + this.procTargetTier * 8 + (this.overdriveBoost ? 10 : 0);
    const spb = 60 / this.bpm / 4;
    while (this.nextNoteTime < this.ctx.currentTime + 0.18) {
      this.playStep(this.step, this.nextNoteTime, spb);
      this.nextNoteTime += spb;
      this.step = (this.step + 1) % 64;
    }
  }

  private playStep(step: number, t: number, spb: number): void {
    const tier = this.procTargetTier;
    const bar = Math.floor(step / 16);
    const s16 = step % 16;
    const notes = [55, 58.27, 61.74, 65.41, 73.42, 77.78, 82.41];
    const root = notes[0];
    const barMul = bar % 2 === 1 ? 1.122 : 1;

    if (s16 % 2 === 0) {
      const oct = (tier >= 1 && s16 % 4 === 2) ? 2 : 1;
      this.bass(t, root * barMul * oct, spb * 1.9, 0.24 + tier * 0.04);
    }
    if (s16 === 0 || s16 === 8 || (tier >= 1 && s16 === 4) || (tier >= 2 && (s16 === 10 || s16 === 14)) || (tier >= 3 && s16 === 11)) {
      this.kick(t, 0.42 + tier * 0.04);
    }
    if (s16 % 4 === 2) this.hat(t, 0.08 + tier * 0.015);
    else if (tier >= 1 && s16 % 2 === 1) this.hat(t, 0.055);
    if ((tier === 0 && s16 === 12) || (tier >= 1 && (s16 === 4 || s16 === 12))) {
      this.snare(t, tier === 0 ? 0.18 : 0.32);
    }
    if (s16 % 2 === 0 && (tier >= 1 || s16 % 4 === 0)) {
      const seq = [0, 2, 4, 3, 5, 4, 2, 6];
      const n = notes[seq[(step / 2) % 8 | 0] % notes.length];
      this.pluck(t, n * 8, spb * 1.6, 0.065 + tier * 0.025);
    }
    if (step === 0) this.pad(t, spb * 16 * 4, root * 4);
    if ((tier >= 2 || this.overdriveBoost) && (s16 === 6 || s16 === 14) && (bar % 2 === 1 || this.overdriveBoost)) {
      this.pluck(t, notes[6] * (this.overdriveBoost ? 16 : 8), spb * 2.8, this.overdriveBoost ? 0.12 : 0.09);
    }
  }

  private bass(t: number, freq: number, dur: number, vol: number): void {
    const ctx = this.ctx!;
    const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = freq;
    const f = ctx.createBiquadFilter(); f.type = 'lowpass';
    f.frequency.setValueAtTime(420, t); f.frequency.exponentialRampToValueAtTime(140, t + dur);
    const g = ctx.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(f).connect(g).connect(this.duckGain ?? this.out!);
    o.start(t); o.stop(t + dur + 0.05);
  }

  private kick(t: number, vol: number): void {
    const ctx = this.ctx!;
    const o = ctx.createOscillator(); o.type = 'sine';
    o.frequency.setValueAtTime(120, t); o.frequency.exponentialRampToValueAtTime(38, t + 0.12);
    const g = ctx.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.24);
    o.connect(g).connect(this.duckGain ?? this.out!);
    o.start(t); o.stop(t + 0.3);
  }

  private hat(t: number, vol: number): void {
    if (!this.hatBuf) return;
    const ctx = this.ctx!;
    const src = ctx.createBufferSource(); src.buffer = this.hatBuf;
    const f = ctx.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = 7000;
    const g = ctx.createGain(); g.gain.value = vol;
    src.connect(f).connect(g).connect(this.duckGain ?? this.out!);
    src.start(t);
  }

  private snare(t: number, vol: number): void {
    if (!this.snareBuf) return;
    const ctx = this.ctx!;
    const src = ctx.createBufferSource(); src.buffer = this.snareBuf;
    const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1800;
    const g = ctx.createGain(); g.gain.value = vol;
    src.connect(f).connect(g).connect(this.duckGain ?? this.out!);
    src.start(t);
  }

  private pluck(t: number, freq: number, dur: number, vol: number): void {
    const ctx = this.ctx!;
    const o = ctx.createOscillator(); o.type = 'square'; o.frequency.value = freq;
    const f = ctx.createBiquadFilter(); f.type = 'lowpass';
    f.frequency.setValueAtTime(3000, t); f.frequency.exponentialRampToValueAtTime(500, t + dur);
    const g = ctx.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(f).connect(g).connect(this.duckGain ?? this.out!);
    o.start(t); o.stop(t + dur + 0.05);
  }

  private pad(t: number, dur: number, freq: number): void {
    const ctx = this.ctx!;
    for (const [mul, vol] of [[1, 0.045], [1.5, 0.03], [2, 0.02]] as [number, number][]) {
      const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = freq * mul;
      o.detune.value = (Math.random() * 2 - 1) * 8;
      const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 300;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(vol, t + dur * 0.3);
      g.gain.linearRampToValueAtTime(0.001, t + dur);
      o.connect(f).connect(g).connect(this.duckGain ?? this.out!);
      o.start(t); o.stop(t + dur);
    }
  }
}
