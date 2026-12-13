// Web Audio engine: engine synth, spatial sirens, skids, impacts, nitro,
// heartbeat, helicopter rotor, UI blips, warning klaxons + music manager.

import { SIREN_POOL } from '../core/Config';
import { Music } from './Music';
import { clamp, clamp01, dist } from '../utils/math';
import type { PoliceEnt, HeliState } from '../types';
import type { PlayerCar } from '../entities/PlayerCar';

interface SirenUnit {
  osc: OscillatorNode;
  lfo: OscillatorNode;
  lfoGain: GainNode;
  gain: GainNode;
  panner: PannerNode;
  filter: BiquadFilterNode;
  phase: number;
}

export class AudioEngine {
  ctx: AudioContext | null = null;
  private master!: GainNode;
  private musicBus!: GainNode;
  private sfxBus!: GainNode;
  private engineBus!: GainNode;

  music: Music = new Music();

  // engine synth (V10 + turbo + grain)
  private engOsc1: OscillatorNode | null = null;
  private engOsc2: OscillatorNode | null = null;
  private engOsc3: OscillatorNode | null = null;
  private turboOsc: OscillatorNode | null = null;
  private engNoise: AudioBufferSourceNode | null = null;
  private engNoiseFilter: BiquadFilterNode | null = null;
  private engGain1!: GainNode;
  private engGain2!: GainNode;
  private engGain3!: GainNode;
  private turboGain!: GainNode;
  private engGainN!: GainNode;
  private engOut!: AudioNode;

  // skid + shredded tire rim scrape
  private skidSrc: AudioBufferSourceNode | null = null;
  private skidGain!: GainNode;
  private skidFilter!: BiquadFilterNode;
  private rimSrc: AudioBufferSourceNode | null = null;
  private rimGain!: GainNode;

  // wind / speed noise
  private windSrc: AudioBufferSourceNode | null = null;
  private windGain!: GainNode;

  // sirens
  private sirens: SirenUnit[] = [];
  private nearEnts: (PoliceEnt | null)[] = new Array(SIREN_POOL).fill(null);
  private nearDists: number[] = new Array(SIREN_POOL).fill(Infinity);
  private noiseBuffer: AudioBuffer | null = null;

  // heartbeat
  private heartT = 0;

  // heli
  private heliSrc: AudioBufferSourceNode | null = null;
  private heliGain!: GainNode;
  private heliPanner: PannerNode | null = null;
  private heliLfo: OscillatorNode | null = null;
  private heliLfoGain!: GainNode;

  // slowmo filter on master
  private masterFilter: BiquadFilterNode | null = null;

  volumes = { music: 0.8, sfx: 0.9, engine: 0.75 };
  ready = false;

  init(): void {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume(); return; }
    const AC = (window.AudioContext || (window as any).webkitAudioContext);
    if (!AC) return;
    const ctx: AudioContext = new AC();
    this.ctx = ctx;

    this.master = ctx.createGain();
    this.masterFilter = ctx.createBiquadFilter();
    this.masterFilter.type = 'lowpass';
    this.masterFilter.frequency.value = 20000;
    this.master.connect(this.masterFilter).connect(ctx.destination);

    this.musicBus = ctx.createGain();
    this.sfxBus = ctx.createGain();
    this.engineBus = ctx.createGain();
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -14;
    comp.ratio.value = 6;
    const shaper = ctx.createWaveShaper();
    shaper.curve = this.distortionCurve(18) as Float32Array<ArrayBuffer>;
    shaper.oversample = '2x';
    this.engOut = shaper;
    shaper.connect(this.engineBus);
    this.musicBus.connect(comp); this.sfxBus.connect(comp); this.engineBus.connect(comp);
    comp.connect(this.master);

    this.applyVolumes();
    this.buildEngine();
    this.buildSkid();
    this.buildWind();
    this.buildSirens();
    this.buildHeli();
    this.ready = true;

    // music is async (file fetch)
    void this.music.init(ctx, this.musicBus);
  }

  private noise(): AudioBuffer {
    const ctx = this.ctx!;
    if (this.noiseBuffer) return this.noiseBuffer;
    const len = ctx.sampleRate * 1.2;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    this.noiseBuffer = buf;
    return buf;
  }

  private distortionCurve(amount: number): Float32Array {
    const n = 256;
    const curve = new Float32Array(n);
    const k = amount;
    for (let i = 0; i < n; i++) {
      const x = (i * 2) / n - 1;
      curve[i] = ((3 + k) * x * 20 * (Math.PI / 180)) / (Math.PI + k * Math.abs(x));
    }
    return curve;
  }

  private applyVolumes(): void {
    if (!this.ctx) return;
    this.musicBus.gain.value = this.volumes.music;
    this.sfxBus.gain.value = this.volumes.sfx;
    this.engineBus.gain.value = this.volumes.engine;
  }

  setVolumes(music: number, sfx: number, engine: number): void {
    this.volumes = { music, sfx, engine };
    this.applyVolumes();
  }

  // ------------------------------------------------------------------
  private buildEngine(): void {
    const ctx = this.ctx!;
    this.engOsc1 = ctx.createOscillator();
    this.engOsc1.type = 'sawtooth';
    this.engOsc2 = ctx.createOscillator();
    this.engOsc2.type = 'square';
    this.engOsc3 = ctx.createOscillator();
    this.engOsc3.type = 'sawtooth';
    this.turboOsc = ctx.createOscillator();
    this.turboOsc.type = 'sine';
    this.engGain1 = ctx.createGain(); this.engGain1.gain.value = 0;
    this.engGain2 = ctx.createGain(); this.engGain2.gain.value = 0;
    this.engGain3 = ctx.createGain(); this.engGain3.gain.value = 0;
    this.turboGain = ctx.createGain(); this.turboGain.gain.value = 0;
    const f1 = ctx.createBiquadFilter(); f1.type = 'lowpass'; f1.frequency.value = 1100;
    this.engOsc1.connect(this.engGain1).connect(f1).connect(this.engOut);
    this.engOsc2.connect(this.engGain2).connect(this.engOut);
    this.engOsc3.connect(this.engGain3).connect(f1);
    this.turboOsc.connect(this.turboGain).connect(this.engineBus);
    this.engOsc1.start(); this.engOsc2.start(); this.engOsc3.start(); this.turboOsc.start();

    // engine grain noise
    this.engNoise = ctx.createBufferSource();
    this.engNoise.buffer = this.noise();
    this.engNoise.loop = true;
    this.engNoiseFilter = ctx.createBiquadFilter();
    this.engNoiseFilter.type = 'bandpass';
    this.engNoiseFilter.frequency.value = 500;
    this.engNoiseFilter.Q.value = 0.6;
    this.engGainN = ctx.createGain(); this.engGainN.gain.value = 0;
    this.engNoise.connect(this.engNoiseFilter).connect(this.engGainN).connect(this.engOut);
    this.engNoise.start();
  }

  private buildSkid(): void {
    const ctx = this.ctx!;
    this.skidSrc = ctx.createBufferSource();
    this.skidSrc.buffer = this.noise();
    this.skidSrc.loop = true;
    this.skidFilter = ctx.createBiquadFilter();
    this.skidFilter.type = 'bandpass';
    this.skidFilter.frequency.value = 950;
    this.skidFilter.Q.value = 2.2;
    this.skidGain = ctx.createGain(); this.skidGain.gain.value = 0;
    this.skidSrc.connect(this.skidFilter).connect(this.skidGain).connect(this.sfxBus);
    this.skidSrc.start();

    // metallic rim scrape for shredded tires
    this.rimSrc = ctx.createBufferSource();
    this.rimSrc.buffer = this.noise();
    this.rimSrc.loop = true;
    const rf = ctx.createBiquadFilter();
    rf.type = 'bandpass';
    rf.frequency.value = 2600;
    rf.Q.value = 4.0;
    this.rimGain = ctx.createGain(); this.rimGain.gain.value = 0;
    this.rimSrc.connect(rf).connect(this.rimGain).connect(this.sfxBus);
    this.rimSrc.start();
  }

  private buildWind(): void {
    const ctx = this.ctx!;
    this.windSrc = ctx.createBufferSource();
    this.windSrc.buffer = this.noise();
    this.windSrc.loop = true;
    const f = ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.value = 420;
    this.windGain = ctx.createGain(); this.windGain.gain.value = 0;
    this.windSrc.connect(f).connect(this.windGain).connect(this.sfxBus);
    this.windSrc.start();
  }

  private buildSirens(): void {
    const ctx = this.ctx!;
    for (let i = 0; i < SIREN_POOL; i++) {
      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.value = 720;
      const lfo = ctx.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.value = 0.62 + i * 0.07;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 165;
      lfo.connect(lfoGain).connect(osc.frequency);
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 2400;
      const gain = ctx.createGain();
      gain.gain.value = 0;
      const panner = ctx.createPanner();
      panner.panningModel = 'equalpower';
      panner.distanceModel = 'exponential';
      panner.refDistance = 14;
      panner.maxDistance = 320;
      panner.rolloffFactor = 1.6;
      osc.connect(filter).connect(gain).connect(panner).connect(this.sfxBus);
      osc.start(); lfo.start();
      this.sirens.push({ osc, lfo, lfoGain, gain, panner, filter, phase: Math.random() * 6 });
    }
  }

  private buildHeli(): void {
    const ctx = this.ctx!;
    this.heliSrc = ctx.createBufferSource();
    this.heliSrc.buffer = this.noise();
    this.heliSrc.loop = true;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 220;
    bp.Q.value = 0.8;
    this.heliLfo = ctx.createOscillator();
    this.heliLfo.type = 'square';
    this.heliLfo.frequency.value = 13;
    this.heliLfoGain = ctx.createGain();
    this.heliLfoGain.gain.value = 0.5;
    const amGain = ctx.createGain();
    amGain.gain.value = 0.5;
    this.heliLfo.connect(this.heliLfoGain).connect(amGain.gain);
    this.heliPanner = ctx.createPanner();
    this.heliPanner.panningModel = 'equalpower';
    this.heliPanner.distanceModel = 'exponential';
    this.heliPanner.refDistance = 20;
    this.heliPanner.maxDistance = 260;
    this.heliGain = ctx.createGain(); this.heliGain.gain.value = 0;
    this.heliSrc.connect(bp).connect(amGain).connect(this.heliGain).connect(this.heliPanner).connect(this.sfxBus);
    this.heliSrc.start();
    this.heliLfo.start();
  }

  // ------------------------------------------------------------------
  update(
    dt: number, player: PlayerCar, police: PoliceEnt[],
    helis: HeliState[], camX: number, camY: number, camZ: number,
    paused: boolean, slowmo: boolean,
    camFwdX = 0, camFwdY = -0.4, camFwdZ = 1
  ): void {
    if (!this.ready || !this.ctx) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;

    // listener
    const l = ctx.listener;
    if (l.positionX) {
      l.positionX.value = camX; l.positionY.value = camY; l.positionZ.value = camZ;
      l.forwardX.value = camFwdX; l.forwardY.value = camFwdY; l.forwardZ.value = camFwdZ;
      l.upX.value = 0; l.upY.value = 1; l.upZ.value = 0;
    } else {
      (l as any).setPosition(camX, camY, camZ);
      if ((l as any).setOrientation) (l as any).setOrientation(camFwdX, camFwdY, camFwdZ, 0, 1, 0);
    }

    // ---- engine (V10 + turbo spool) ----
    const alive = !paused && player.health > 0;
    const rpmN = player.rpm;
    const gearF = 44 + rpmN * 92;
    const speedAdd = clamp(player.speed / 112, 0, 1) * 44;
    const boosting = player.nitroActive || player.overdriveActive || player.driftBoostT > 0;
    if (this.engOsc1) {
      const f = (gearF + speedAdd + (player.overdriveActive ? 38 : boosting ? 26 : 0)) * player.enginePitch;
      this.engOsc1.frequency.setTargetAtTime(f, now, 0.03);
      this.engOsc2!.frequency.setTargetAtTime(f * 0.5, now, 0.03);
      this.engOsc3!.frequency.setTargetAtTime(f * 1.498, now, 0.03);
      const load = alive ? (0.14 + player.inThrottle * 0.19 + (boosting ? 0.16 : 0)) : 0;
      this.engGain1.gain.setTargetAtTime(load, now, 0.08);
      this.engGain2.gain.setTargetAtTime(load * 0.40, now, 0.08);
      this.engGain3.gain.setTargetAtTime(load * 0.30, now, 0.08);
      const turboF = 900 + rpmN * 2800 + (boosting ? 950 : 0);
      this.turboOsc!.frequency.setTargetAtTime(turboF, now, 0.06);
      const turboAmp = alive ? (0.014 + player.inThrottle * rpmN * 0.032 + (boosting ? 0.042 : 0)) : 0;
      this.turboGain.gain.setTargetAtTime(turboAmp, now, 0.08);
      this.engNoiseFilter!.frequency.setTargetAtTime(340 + player.speed * 10, now, 0.1);
      this.engGainN.gain.setTargetAtTime(alive ? 0.022 + player.inThrottle * 0.055 : 0, now, 0.1);
    }

    // ---- skid + shredded tire rim scrape ----
    const slipAmt = alive ? clamp01(player.slip * (player.speed > 6 ? 1 : 0)) : 0;
    this.skidGain.gain.setTargetAtTime(slipAmt * 0.3, now, 0.05);
    this.skidFilter.frequency.setTargetAtTime(650 + slipAmt * 1000, now, 0.1);
    const rimAmt = alive && player.tireShredT > 0 && player.speed > 10 && !player.airborne
      ? clamp01(player.speed / 35) * 0.18 : 0;
    this.rimGain.gain.setTargetAtTime(rimAmt, now, 0.05);

    // ---- wind ----
    this.windGain.gain.setTargetAtTime(alive ? clamp01((player.speed - 18) / 60) * 0.16 : 0, now, 0.15);

    // ---- sirens: assign to nearest N (no per-frame allocation) ----
    const kMax = this.sirens.length;
    for (let i = 0; i < kMax; i++) {
      this.nearEnts[i] = null;
      this.nearDists[i] = Infinity;
    }
    if (!paused) {
      for (let j = 0; j < police.length; j++) {
        const p = police[j];
        if (!p.active || (p.state !== 'DRIVE' && p.state !== 'SPAWN' && p.state !== 'STAGGER')) continue;
        const d = dist(p.x, p.z, player.x, player.z);
        if (d >= this.nearDists[kMax - 1]) continue;
        let pos = kMax - 1;
        while (pos > 0 && d < this.nearDists[pos - 1]) {
          this.nearDists[pos] = this.nearDists[pos - 1];
          this.nearEnts[pos] = this.nearEnts[pos - 1];
          pos--;
        }
        this.nearDists[pos] = d;
        this.nearEnts[pos] = p;
      }
    }
    for (let i = 0; i < kMax; i++) {
      const s = this.sirens[i];
      const p = this.nearEnts[i];
      if (p && !paused) {
        s.panner.positionX ? s.panner.positionX.value = p.x : (s.panner as any).setPosition(p.x, 1, p.z);
        if (s.panner.positionZ) s.panner.positionZ.value = p.z;
        if (s.panner.positionY) s.panner.positionY.value = 1;
        const d = Math.max(1, this.nearDists[i]);
        const closing = ((p.vx - player.vx) * (p.x - player.x) + (p.vz - player.vz) * (p.z - player.z)) / d;
        const doppler = clamp(1 - closing / 200, 0.80, 1.25);
        s.osc.frequency.setTargetAtTime(720 * doppler, now, 0.06);
        const near = 1 - clamp01(d / 300);
        s.gain.gain.setTargetAtTime(0.045 + near * 0.16, now, 0.2);
      } else {
        s.gain.gain.setTargetAtTime(0, now, 0.3);
      }
    }

    // ---- helicopter ----
    const heli = helis.find(h => h.active);
    if (heli && this.heliPanner && !paused) {
      this.heliPanner.positionX ? this.heliPanner.positionX.value = heli.x : (this.heliPanner as any).setPosition(heli.x, heli.y, heli.z);
      if (this.heliPanner.positionZ) this.heliPanner.positionZ.value = heli.z;
      if (this.heliPanner.positionY) this.heliPanner.positionY.value = heli.y;
      this.heliGain.gain.setTargetAtTime(0.34, now, 0.4);
      this.heliLfo!.frequency.setTargetAtTime(12.5, now, 0.5);
    } else if (this.heliGain) {
      this.heliGain.gain.setTargetAtTime(0, now, 0.5);
    }

    // ---- heartbeat at low health ----
    if (alive && player.health < 30 && !paused) {
      this.heartT -= dt;
      if (this.heartT <= 0) {
        const rate = 0.38 + clamp01(player.health / 30) * 0.52;
        this.heartT = rate;
        this.heartbeat();
      }
    }

    // ---- slowmo master filter ----
    if (this.masterFilter) {
      this.masterFilter.frequency.setTargetAtTime(slowmo ? 900 : 20000, now, 0.1);
    }
  }

  // ------------------------------------------------------------------
  private burst(dur: number, filterFreq: number, vol: number, type: BiquadFilterType = 'lowpass'): void {
    if (!this.ready) return;
    const ctx = this.ctx!;
    const now = ctx.currentTime;
    const buf = this.noise();
    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    const f = ctx.createBiquadFilter();
    f.type = type;
    f.frequency.value = filterFreq;
    const g = ctx.createGain();
    g.gain.setValueAtTime(Math.max(0.0001, vol), now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + Math.max(0.03, dur));
    src.connect(f).connect(g).connect(this.sfxBus);
    const offset = Math.random() * Math.max(0.1, buf.duration - 0.1);
    src.start(now, offset, dur + 0.02);
  }

  private thump(freqA: number, freqB: number, dur: number, vol: number): void {
    if (!this.ready) return;
    const ctx = this.ctx!;
    const o = ctx.createOscillator();
    o.type = 'sine';
    o.frequency.setValueAtTime(freqA, ctx.currentTime);
    o.frequency.exponentialRampToValueAtTime(freqB, ctx.currentTime + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(vol, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
    o.connect(g).connect(this.sfxBus);
    o.start(); o.stop(ctx.currentTime + dur + 0.05);
  }

  crash(impact: number): void {
    const v = clamp01(impact / 26);
    this.burst(0.22 + v * 0.25, 900 + v * 2200, 0.24 + v * 0.5);
    this.thump(90, 32, 0.22 + v * 0.2, 0.5 + v * 0.4);
  }

  barrierBreak(): void {
    this.burst(0.3, 2600, 0.4, 'bandpass');
    this.burst(0.12, 700, 0.3);
  }

  wreckBoom(): void {
    this.burst(0.5, 500, 0.5);
    this.thump(70, 26, 0.4, 0.7);
    // small fireball crackle
    this.burst(0.7, 1400, 0.2, 'bandpass');
  }

  droneBoom(): void {
    this.burst(0.35, 1800, 0.45, 'bandpass');
    this.thump(120, 40, 0.3, 0.55);
  }

  landHard(): void {
    this.thump(70, 30, 0.25, 0.6);
    this.burst(0.15, 500, 0.3);
  }

  nitroWhoosh(): void {
    if (!this.ready) return;
    const ctx = this.ctx!;
    const len = ctx.sampleRate * 0.7;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 0.6);
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.setValueAtTime(300, ctx.currentTime);
    f.frequency.exponentialRampToValueAtTime(3600, ctx.currentTime + 0.5);
    f.Q.value = 1.4;
    const g = ctx.createGain();
    g.gain.value = 0.5;
    src.connect(f).connect(g).connect(this.sfxBus);
    src.start();
  }

  heartbeat(): void {
    this.thump(62, 40, 0.14, 0.5);
    setTimeout(() => this.thump(56, 36, 0.12, 0.38), 170);
  }

  warnKlaxon(): void {
    if (!this.ready) return;
    const ctx = this.ctx!;
    for (let i = 0; i < 3; i++) {
      const o = ctx.createOscillator();
      o.type = 'square';
      o.frequency.value = i % 2 === 0 ? 440 : 330;
      const g = ctx.createGain();
      const t0 = ctx.currentTime + i * 0.13;
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.linearRampToValueAtTime(0.12, t0 + 0.01);
      g.gain.linearRampToValueAtTime(0.0001, t0 + 0.11);
      o.connect(g).connect(this.sfxBus);
      o.start(t0); o.stop(t0 + 0.13);
    }
  }

  uiMove(): void {
    if (!this.ready) return;
    this.thump(880, 660, 0.05, 0.08);
  }

  // radio squelch: dispatch chatter crackles like a real scanner
  radioBlip(): void {
    if (!this.ready) return;
    const ctx = this.ctx!;
    // white-noise static pop + a click
    this.burst(0.06, 2400, 0.18, 'bandpass');
    this.thump(1100, 700, 0.04, 0.05);
    const o = ctx.createOscillator();
    o.type = 'square';
    o.frequency.setValueAtTime(1800, ctx.currentTime);
    o.frequency.exponentialRampToValueAtTime(300, ctx.currentTime + 0.05);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, ctx.currentTime);
    g.gain.linearRampToValueAtTime(0.06, ctx.currentTime + 0.008);
    g.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + 0.05);
    o.connect(g).connect(this.sfxBus);
    o.start(); o.stop(ctx.currentTime + 0.07);
  }
  uiSelect(): void {
    if (!this.ready) return;
    this.thump(660, 990, 0.09, 0.14);
  }
  uiBack(): void {
    if (!this.ready) return;
    this.thump(440, 220, 0.12, 0.12);
  }

  // exhaust backfire pop + turbo blow-off valve on gear changes
  gearPop(up = true): void {
    if (!this.ready) return;
    this.burst(0.09, 1400, 0.35, 'bandpass');
    this.thump(up ? 140 : 110, 48, 0.08, 0.35);
    this.burst(0.16, 4200, 0.14, 'highpass');
  }

  // rising neon chime scaled with live combo multiplier
  comboChime(mult: number): void {
    if (!this.ready) return;
    const ctx = this.ctx!;
    const freq = 440 * Math.pow(2, Math.min(mult, 12) / 12);
    const o = ctx.createOscillator();
    o.type = 'triangle';
    o.frequency.setValueAtTime(freq, ctx.currentTime);
    o.frequency.exponentialRampToValueAtTime(freq * 1.25, ctx.currentTime + 0.1);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.001, ctx.currentTime);
    g.gain.linearRampToValueAtTime(0.11, ctx.currentTime + 0.012);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);
    o.connect(g).connect(this.sfxBus);
    o.start(); o.stop(ctx.currentTime + 0.14);
  }

  // heavy takedown sting
  takedownHit(): void {
    if (!this.ready) return;
    this.thump(110, 30, 0.28, 0.72);
    this.burst(0.24, 1800, 0.38, 'bandpass');
    const ctx = this.ctx!;
    for (const [f, delay] of [[523.25, 0], [783.99, 0.045]] as [number, number][]) {
      const o = ctx.createOscillator();
      o.type = 'triangle';
      o.frequency.value = f;
      const t0 = ctx.currentTime + delay;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.001, t0);
      g.gain.linearRampToValueAtTime(0.14, t0 + 0.015);
      g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.2);
      o.connect(g).connect(this.sfxBus);
      o.start(t0); o.stop(t0 + 0.22);
    }
  }

  // overdrive ignition roar
  overdriveRoar(): void {
    if (!this.ready) return;
    const ctx = this.ctx!;
    this.thump(85, 24, 0.65, 0.85);
    const len = Math.floor(ctx.sampleRate * 0.9);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 0.45);
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.setValueAtTime(220, ctx.currentTime);
    f.frequency.exponentialRampToValueAtTime(4400, ctx.currentTime + 0.7);
    f.Q.value = 1.6;
    const g = ctx.createGain();
    g.gain.value = 0.6;
    src.connect(f).connect(g).connect(this.sfxBus);
    src.start();
    for (const freq of [220, 329.6, 440]) {
      const o = ctx.createOscillator();
      o.type = 'sawtooth';
      o.frequency.value = freq;
      const og = ctx.createGain();
      og.gain.setValueAtTime(0.001, ctx.currentTime);
      og.gain.linearRampToValueAtTime(0.08, ctx.currentTime + 0.06);
      og.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.75);
      o.connect(og).connect(this.sfxBus);
      o.start(); o.stop(ctx.currentTime + 0.8);
    }
  }

  // EMP shockwave discharge
  empBlast(): void {
    if (!this.ready) return;
    const ctx = this.ctx!;
    this.thump(140, 28, 0.4, 0.75);
    this.burst(0.32, 3200, 0.42, 'highpass');
    const o = ctx.createOscillator();
    o.type = 'sawtooth';
    o.frequency.setValueAtTime(2200, ctx.currentTime);
    o.frequency.exponentialRampToValueAtTime(42, ctx.currentTime + 0.55);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.24, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.56);
    o.connect(g).connect(this.sfxBus);
    o.start(); o.stop(ctx.currentTime + 0.6);
  }

  // deep twin-tone truck airhorn for Rhino head-on charge
  rhinoHorn(): void {
    if (!this.ready) return;
    const ctx = this.ctx!;
    const t0 = ctx.currentTime;
    for (const freq of [118, 148]) {
      const o = ctx.createOscillator();
      o.type = 'sawtooth';
      o.frequency.value = freq;
      const f = ctx.createBiquadFilter();
      f.type = 'lowpass';
      f.frequency.value = 650;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.001, t0);
      g.gain.linearRampToValueAtTime(0.22, t0 + 0.05);
      g.gain.setValueAtTime(0.22, t0 + 0.6);
      g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.86);
      o.connect(f).connect(g).connect(this.sfxBus);
      o.start(t0); o.stop(t0 + 0.88);
    }
  }

  // target lock-on triple chirp for Heat-6 EMP strike zones
  lockTone(): void {
    if (!this.ready) return;
    const ctx = this.ctx!;
    const t0 = ctx.currentTime;
    for (let i = 0; i < 3; i++) {
      const o = ctx.createOscillator();
      o.type = 'sine';
      const st = t0 + i * 0.11;
      o.frequency.setValueAtTime(1320 + i * 220, st);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.001, st);
      g.gain.linearRampToValueAtTime(0.14, st + 0.012);
      g.gain.exponentialRampToValueAtTime(0.001, st + 0.09);
      o.connect(g).connect(this.sfxBus);
      o.start(st); o.stop(st + 0.1);
    }
  }

  // uplifting cyber triad chime on drive-through repair bay
  repairChime(): void {
    if (!this.ready) return;
    const ctx = this.ctx!;
    const t0 = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    for (let i = 0; i < notes.length; i++) {
      const o = ctx.createOscillator();
      o.type = 'triangle';
      const st = t0 + i * 0.055;
      o.frequency.value = notes[i];
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.001, st);
      g.gain.linearRampToValueAtTime(0.14, st + 0.015);
      g.gain.exponentialRampToValueAtTime(0.001, st + 0.24);
      o.connect(g).connect(this.sfxBus);
      o.start(st); o.stop(st + 0.26);
    }
  }

  // Gauntlet checkpoint & contract completion chord
  checkpointChime(): void {
    if (!this.ready) return;
    const ctx = this.ctx!;
    const t0 = ctx.currentTime;
    const notes = [440, 554.37, 659.25, 880];
    for (let i = 0; i < notes.length; i++) {
      const o = ctx.createOscillator();
      o.type = 'sine';
      const st = t0 + i * 0.045;
      o.frequency.value = notes[i];
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.001, st);
      g.gain.linearRampToValueAtTime(0.15, st + 0.012);
      g.gain.exponentialRampToValueAtTime(0.001, st + 0.28);
      o.connect(g).connect(this.sfxBus);
      o.start(st); o.stop(st + 0.3);
    }
  }

  // Crisp high-speed near-miss Doppler whoosh
  nearMissWhoosh(relSpeed: number): void {
    if (!this.ready) return;
    const ctx = this.ctx!;
    const intensity = clamp01((relSpeed - 20) / 55);
    const dur = 0.22;
    const len = Math.floor(ctx.sampleRate * dur);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      const env = Math.sin((i / len) * Math.PI);
      d[i] = (Math.random() * 2 - 1) * env;
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass';
    const t0 = ctx.currentTime;
    f.frequency.setValueAtTime(1400 + intensity * 1200, t0);
    f.frequency.exponentialRampToValueAtTime(280, t0 + dur);
    f.Q.value = 1.8;
    const g = ctx.createGain();
    g.gain.value = 0.22 + intensity * 0.28;
    src.connect(f).connect(g).connect(this.sfxBus);
    src.start(t0);
  }

  // Turbo blow-off flutter + surge punch when exiting a drift slingshot
  driftBoostRoar(): void {
    if (!this.ready) return;
    const ctx = this.ctx!;
    this.thump(92, 28, 0.34, 0.65);
    this.burst(0.28, 2200, 0.35, 'bandpass');
    const o = ctx.createOscillator();
    o.type = 'sawtooth';
    const t0 = ctx.currentTime;
    o.frequency.setValueAtTime(260, t0);
    o.frequency.exponentialRampToValueAtTime(520, t0 + 0.32);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.001, t0);
    g.gain.linearRampToValueAtTime(0.10, t0 + 0.04);
    g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.36);
    o.connect(g).connect(this.sfxBus);
    o.start(t0); o.stop(t0 + 0.38);
  }

  // Speed trap camera shutter + ascending star chime
  speedTrapFlash(stars: number): void {
    if (!this.ready) return;
    const ctx = this.ctx!;
    this.burst(0.055, 3600, 0.25, 'highpass');
    const t0 = ctx.currentTime;
    const notes = [587.33, 739.99, 987.77];
    const count = Math.max(1, Math.min(3, stars));
    for (let i = 0; i < count; i++) {
      const o = ctx.createOscillator();
      o.type = 'triangle';
      const st = t0 + i * 0.065;
      o.frequency.value = notes[i];
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.001, st);
      g.gain.linearRampToValueAtTime(0.14, st + 0.012);
      g.gain.exponentialRampToValueAtTime(0.001, st + 0.22);
      o.connect(g).connect(this.sfxBus);
      o.start(st); o.stop(st + 0.24);
    }
  }

  musicTier(tier: number): void {
    this.music.setTier(tier);
  }
  duckMusic(): void {
    this.music.duck(0.55);
  }
}
