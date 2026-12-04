// Adaptive music: loads layered soundtrack files (pursuit / tension / nightmare /
// final-stand). If files are missing, falls back to a fully procedural dark
// synthwave engine built on the Web Audio API. Intensity tiers crossfade.

export class Music {
  private ctx: AudioContext | null = null;
  private out: GainNode | null = null;
  private duckGain: GainNode | null = null;
  private layers: { src: AudioBufferSourceNode | null; gain: GainNode; buffer: AudioBuffer | null }[] = [];
  private fileNames = ['pursuit', 'tension', 'nightmare', 'final-stand'];
  tier = 0;
  private filesOk = false;
  private started = false;

  // procedural state
  private procTimer: number | null = null;
  private nextNoteTime = 0;
  private step = 0;
  private bpm = 132;
  private overdriveBoost = false;
  private hatBuf: AudioBuffer | null = null;
  private snareBuf: AudioBuffer | null = null;

  async init(ctx: AudioContext, out: GainNode): Promise<void> {
    this.ctx = ctx;
    this.out = out;
    this.duckGain = ctx.createGain();
    this.duckGain.gain.value = 1;
    this.duckGain.connect(out);
    this.buildDrumBuffers();
    // try to load the four layers
    const results = await Promise.all(this.fileNames.map(n => this.loadFile(`audio/${n}.mp3`)));
    this.filesOk = results.every(r => r !== null);
    for (let i = 0; i < 4; i++) {
      const gain = this.ctx.createGain();
      gain.gain.value = 0;
      gain.connect(this.duckGain);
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
    const spb = 60 / this.bpm / 4; // 16th notes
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

    // A minor-ish dark scale
    const notes = [55, 58.27, 61.74, 65.41, 73.42, 77.78, 82.41]; // A1, Bb1, B1, C2, D2, Eb2, E2
    const root = notes[0];
    const barMul = bar % 2 === 1 ? 1.122 : 1;

    // --- bass pulse (punchy 8th notes from Tier 0, driving 16ths Tier 1+) ---
    if (s16 % 2 === 0) {
      const oct = (tier >= 1 && s16 % 4 === 2) ? 2 : 1;
      this.bass(t, root * barMul * oct, spb * 1.9, 0.24 + tier * 0.04);
    }
    // --- kick (instant drop at Tier 0, harder syncopation at higher tiers) ---
    if (s16 === 0 || s16 === 8 || (tier >= 1 && s16 === 4) || (tier >= 2 && (s16 === 10 || s16 === 14)) || (tier >= 3 && s16 === 11)) {
      this.kick(t, 0.42 + tier * 0.04);
    }
    // --- hats (instant groove at Tier 0, 16ths Tier 1+) ---
    if (s16 % 4 === 2) this.hat(t, 0.08 + tier * 0.015);
    else if (tier >= 1 && s16 % 2 === 1) this.hat(t, 0.055);
    // --- snare ---
    if ((tier === 0 && s16 === 12) || (tier >= 1 && (s16 === 4 || s16 === 12))) {
      this.snare(t, tier === 0 ? 0.18 : 0.32);
    }
    // --- arp (always present lightly, sharper at Tier 1+) ---
    if (s16 % 2 === 0 && (tier >= 1 || s16 % 4 === 0)) {
      const seq = [0, 2, 4, 3, 5, 4, 2, 6];
      const n = notes[seq[(step / 2) % 8 | 0] % notes.length];
      this.pluck(t, n * 8, spb * 1.6, 0.065 + tier * 0.025);
    }
    // --- pad (always, slow) ---
    if (step === 0) {
      this.pad(t, spb * 16 * 4, root * 4);
    }
    // --- lead stabs (tier>=2 & extra octave during overdrive) ---
    if ((tier >= 2 || this.overdriveBoost) && (s16 === 6 || s16 === 14) && (bar % 2 === 1 || this.overdriveBoost)) {
      this.pluck(t, notes[6] * (this.overdriveBoost ? 16 : 8), spb * 2.8, this.overdriveBoost ? 0.12 : 0.09);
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
    o.connect(f).connect(g).connect(this.duckGain ?? this.out!);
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
    o.connect(g).connect(this.duckGain ?? this.out!);
    o.start(t); o.stop(t + 0.3);
  }

  private hat(t: number, vol: number): void {
    if (!this.hatBuf) return;
    const ctx = this.ctx!;
    const src = ctx.createBufferSource();
    src.buffer = this.hatBuf;
    const f = ctx.createBiquadFilter();
    f.type = 'highpass';
    f.frequency.value = 7000;
    const g = ctx.createGain();
    g.gain.value = vol;
    src.connect(f).connect(g).connect(this.duckGain ?? this.out!);
    src.start(t);
  }

  private snare(t: number, vol: number): void {
    if (!this.snareBuf) return;
    const ctx = this.ctx!;
    const src = ctx.createBufferSource();
    src.buffer = this.snareBuf;
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.value = 1800;
    const g = ctx.createGain();
    g.gain.value = vol;
    src.connect(f).connect(g).connect(this.duckGain ?? this.out!);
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
    o.connect(f).connect(g).connect(this.duckGain ?? this.out!);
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
      o.connect(f).connect(g).connect(this.duckGain ?? this.out!);
      o.start(t); o.stop(t + dur);
    }
  }
}
