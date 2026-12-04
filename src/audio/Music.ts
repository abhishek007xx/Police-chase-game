// Adaptive music: loads layered soundtrack files (pursuit / tension / nightmare /
// final-stand). If files are missing, falls back to a fully procedural dark
// synthwave engine built on the Web Audio API. Intensity tiers crossfade.

export class Music {
  private ctx: AudioContext | null = null;
  private out: GainNode | null = null;
  private layers: { src: AudioBufferSourceNode | null; gain: GainNode; buffer: AudioBuffer | null }[] = [];
  private fileNames = ['pursuit', 'tension', 'nightmare', 'final-stand'];
  tier = 0;
  private filesOk = false;
  private started = false;

  // procedural state
  private procTimer: number | null = null;
  private nextNoteTime = 0;
  private step = 0;
  private bpm = 128;

  async init(ctx: AudioContext, out: GainNode): Promise<void> {
    this.ctx = ctx;
    this.out = out;
    // try to load the four layers
    const results = await Promise.all(this.fileNames.map(n => this.loadFile(`audio/${n}.mp3`)));
    this.filesOk = results.every(r => r !== null);
    for (let i = 0; i < 4; i++) {
      const gain = this.ctx.createGain();
      gain.gain.value = 0;
      gain.connect(out);
      this.layers.push({ src: null, gain, buffer: results[i] });
    }
    this.started = true;
    if (!this.filesOk) {
      this.startProcedural();
    } else {
      this.playLayer(0);
    }
  }

  private async loadFile(url: string): Promise<AudioBuffer | null> {
    if (!this.ctx) return null;
    try {
      const res = await fetch(url);
      if (!res.ok) return null;
      const buf = await res.arrayBuffer();
      return await this.ctx.decodeAudioData(buf);
    } catch {
      return null;
    }
  }

  private playLayer(idx: number): void {
    if (!this.ctx) return;
    const L = this.layers[idx];
    if (!L || !L.buffer) return;
    if (L.src) { try { L.src.stop(); } catch { /* noop */ } L.src = null; }
    const src = this.ctx.createBufferSource();
    src.buffer = L.buffer;
    src.loop = true;
    src.connect(L.gain);
    src.start();
    L.src = src;
  }

  // intensity tier 0..3
  setTier(tier: number): void {
    tier = Math.max(0, Math.min(3, tier));
    if (!this.ctx || tier === this.tier) return;
    this.tier = tier;
    const now = this.ctx.currentTime;
    for (let i = 0; i < this.layers.length; i++) {
      const g = this.layers[i].gain;
      const target = i === tier ? 1 : 0;
      if (target > 0 && !this.layers[i].src) this.playLayer(i);
      g.gain.cancelScheduledValues(now);
      g.gain.setTargetAtTime(target, now, 1.2);
    }
    if (!this.filesOk) this.procTargetTier = tier;
  }

  private procTargetTier = 0;

  duck(amount = 0.5): void {
    if (!this.ctx || !this.out) return;
    const now = this.ctx.currentTime;
    this.out.gain.cancelScheduledValues(now);
    this.out.gain.setValueAtTime(this.out.gain.value, now);
    this.out.gain.linearRampToValueAtTime(amount, now + 0.12);
    this.out.gain.linearRampToValueAtTime(1, now + 1.4);
  }

  stop(): void {
    if (this.procTimer !== null) {
      clearInterval(this.procTimer);
      this.procTimer = null;
    }
    for (const L of this.layers) {
      if (L.src) { try { L.src.stop(); } catch { /* noop */ } L.src = null; }
      if (L.gain) L.gain.gain.value = 0;
    }
    this.started = false;
  }

  // ==================================================================
  // procedural fallback soundtrack (dark synthwave, 4 intensity tiers)
  // ==================================================================
  private startProcedural(): void {
    if (!this.ctx || !this.out) return;
    this.nextNoteTime = this.ctx.currentTime + 0.1;
    this.step = 0;
    this.procTimer = window.setInterval(() => this.scheduler(), 40);
  }

  private scheduler(): void {
    if (!this.ctx) return;
    const spb = 60 / this.bpm / 4; // 16th notes
    while (this.nextNoteTime < this.ctx.currentTime + 0.18) {
      this.playStep(this.step, this.nextNoteTime, spb);
      this.nextNoteTime += spb;
      this.step = (this.step + 1) % 64;
    }
  }

  private playStep(step: number, t: number, spb: number): void {
    const ctx = this.ctx!;
    const out = this.out!;
    const tier = this.procTargetTier;
    const bar = Math.floor(step / 16);
    const s16 = step % 16;

    // A minor-ish dark scale
    const notes = [55, 58.27, 61.74, 65.41, 73.42, 77.78, 82.41]; // A1, Bb1, B1, C2, D2, Eb2, E2
    const root = notes[0];

    // --- bass pulse (always) ---
    if (s16 % 8 === 0) {
      this.bass(t, root * (bar % 2 === 1 ? 1.122 : 1), spb * 7, 0.30 + tier * 0.05);
    }
    // tier>=2: driving 8th bass
    if (tier >= 2 && s16 % 4 === 2) {
      this.bass(t, root * (bar % 2 === 1 ? 1.122 : 1) * 2, spb * 2.5, 0.14);
    }
    // --- kick (tier>=1) ---
    if (tier >= 1 && (s16 === 0 || s16 === 8 || (tier >= 3 && s16 === 11))) {
      this.kick(t, tier >= 2 ? 0.5 : 0.36);
    }
    // --- hats ---
    if (tier >= 1 && s16 % 4 === 2) this.hat(t, 0.08);
    if (tier >= 2 && s16 % 2 === 1) this.hat(t, 0.05);
    // --- snare (tier>=2) ---
    if (tier >= 2 && (s16 === 4 || s16 === 12)) this.snare(t, 0.3);
    // --- arp (tier>=1) ---
    if (tier >= 1 && s16 % 2 === 0) {
      const seq = [0, 2, 4, 3, 5, 4, 2, 6];
      const n = notes[seq[(step / 2) % 8 | 0] % notes.length];
      this.pluck(t, n * 8, spb * 1.6, 0.075 + tier * 0.02);
    }
    // --- pad (always, slow) ---
    if (step === 0) {
      this.pad(t, spb * 16 * 4, root * 4);
    }
    // --- lead stabs (tier>=3) ---
    if (tier >= 3 && (s16 === 6 || s16 === 14) && bar % 2 === 1) {
      this.pluck(t, notes[6] * 8, spb * 3, 0.10);
    }
  }

  private bass(t: number, freq: number, dur: number, vol: number): void {
    const ctx = this.ctx!;
    const o = ctx.createOscillator();
    o.type = 'sawtooth';
    o.frequency.value = freq;
    const f = ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.setValueAtTime(420, t);
    f.frequency.exponentialRampToValueAtTime(140, t + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(f).connect(g).connect(this.out!);
    o.start(t); o.stop(t + dur + 0.05);
  }

  private kick(t: number, vol: number): void {
    const ctx = this.ctx!;
    const o = ctx.createOscillator();
    o.type = 'sine';
    o.frequency.setValueAtTime(120, t);
    o.frequency.exponentialRampToValueAtTime(38, t + 0.12);
    const g = ctx.createGain();
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.24);
    o.connect(g).connect(this.out!);
    o.start(t); o.stop(t + 0.3);
  }

  private hat(t: number, vol: number): void {
    const ctx = this.ctx!;
    const len = 0.045;
    const buf = ctx.createBuffer(1, ctx.sampleRate * len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (d.length * 0.3));
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const f = ctx.createBiquadFilter();
    f.type = 'highpass';
    f.frequency.value = 7000;
    const g = ctx.createGain();
    g.gain.value = vol;
    src.connect(f).connect(g).connect(this.out!);
    src.start(t);
  }

  private snare(t: number, vol: number): void {
    const ctx = this.ctx!;
    const len = 0.14;
    const buf = ctx.createBuffer(1, ctx.sampleRate * len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (d.length * 0.4));
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.value = 1800;
    const g = ctx.createGain();
    g.gain.value = vol;
    src.connect(f).connect(g).connect(this.out!);
    src.start(t);
  }

  private pluck(t: number, freq: number, dur: number, vol: number): void {
    const ctx = this.ctx!;
    const o = ctx.createOscillator();
    o.type = 'square';
    o.frequency.value = freq;
    const f = ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.setValueAtTime(3000, t);
    f.frequency.exponentialRampToValueAtTime(500, t + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(f).connect(g).connect(this.out!);
    o.start(t); o.stop(t + dur + 0.05);
  }

  private pad(t: number, dur: number, freq: number): void {
    const ctx = this.ctx!;
    for (const [mul, vol] of [[1, 0.045], [1.5, 0.03], [2, 0.02]] as [number, number][]) {
      const o = ctx.createOscillator();
      o.type = 'sawtooth';
      o.frequency.value = freq * mul;
      o.detune.value = (Math.random() * 2 - 1) * 8;
      const f = ctx.createBiquadFilter();
      f.type = 'lowpass';
      f.frequency.value = 300;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(vol, t + dur * 0.3);
      g.gain.linearRampToValueAtTime(0.001, t + dur);
      o.connect(f).connect(g).connect(this.out!);
      o.start(t); o.stop(t + dur);
    }
  }
}
