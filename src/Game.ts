// NO ESCAPE: HEAT INFINITY - game orchestrator.
// Modes, camera, adrenaline system (slow-mo, flashes),
// busted/wrecked logic, escalation warnings, records, instant restart.

import * as THREE from 'three';
import { Renderer } from './gfx/Renderer';
import { City } from './world/City';
import { Effects } from './gfx/Effects';
import { VehicleMeshes } from './gfx/VehicleMeshes';
import { Minimap } from './gfx/Minimap';
import { DevCityMap } from './gfx/DevCityMap';
import { GpsNavigation } from './gfx/GpsNavigation';
import { EscapeGate } from './world/EscapeGate';
import { PlayerCar } from './entities/PlayerCar';
import { Director } from './ai/Director';
import { RivalRacers } from './ai/RivalRacers';
import { Physics } from './physics/Physics';
import { Traffic } from './world/Traffic';
import { AudioEngine } from './audio/AudioEngine';
import { PoliceRadio } from './audio/PoliceRadio';
import { districtInfoAt } from './world/Districts';
import { UI } from './ui/UI';
import { Input } from './core/Input';
import { loadSettings, saveSettings, loadRecords, saveRecords } from './core/Storage';
import {
  CAM_MODES, CAM_DEFS, HEAT_TIERS, PLAYER, PITCH, QUALITY_PRESETS,
  BUST_TIME, BUST_RADIUS, BUST_CARS, BUST_SPEED, RESET_PENALTY, PIT, REVIVAL,
  BREAKER, EVADE, OVERDRIVE, EMP, COMBO, REPAIR, STRIKE, SPEED_TRAP,
  CAR_DEFS, PAINT_PRESETS, NEON_PRESETS, FLAME_PRESETS, GAME_MODES, CONTRACT_POOL,
  TUNING_COSTS, TUNING_MAX_LEVEL,
  type Settings, type GameModeId, type CarDef,
} from './core/Config';
import { clamp, clamp01, damp, rand, fmtTime, dist, wrapAngle, makeRng } from './utils/math';
import type { Records, PoliceEnt, TakedownKind, ActiveContract, CheckpointState } from './types';

type Mode = 'boot' | 'menu' | 'playing' | 'paused' | 'photo' | 'gameover';

export class Game {
  renderer: Renderer;
  city: City;
  effects: Effects;
  meshes: VehicleMeshes;
  minimap: Minimap;
  devMap: DevCityMap;
  gps: GpsNavigation;
  escapeGate: EscapeGate;
  routeTrail: { x: number; z: number }[] = [];
  player = new PlayerCar();
  director: Director;
  rivals = new RivalRacers();
  physics = new Physics();
  traffic = new Traffic();
  audio = new AudioEngine();
  radio = new PoliceRadio();
  ui = new UI();
  input = new Input();

  settings: Settings;
  records: Records;

  mode: Mode = 'boot';
  time = 0;
  penalties = 0;
  kills = 0;
  nearMiss = 0;
  bustT = 0;
  revivals = REVIVAL.startCount;
  revivalKillsAcc = 0;
  pitsSurvived = 0;      // PITs taken and driven out of
  score = 0;
  comboPts = 0;
  comboMult = 0;
  comboT = 0;
  comboAction = '';
  bestCombo = 0;
  empCount = 0;
  empTotalHits = 0;
  counterPits = 0;
  gameMode: GameModeId = 'endless';
  contracts: ActiveContract[] = [];
  contractRep = 0;
  checkpoint: CheckpointState | null = null;
  heatTimeOffset = 0;
  rampageLimit = 120;
  private runRng: () => number = Math.random;
  private backfireT = 0;
  private fxPulse = 0;
  private overdriveBlend = 0;
  private driftComboAcc = 0;
  private lastDistrictId = 'core';
  private airStartX = 0;
  private airStartZ = 0;
  private airClearedCops = false;
  private airClearedSpike = false;
  private pitActive = false;
  private hintT = 0;
  private goTimer: number | null = null;
  private hitStopT = 0;  // impact freeze (micro slow-mo)
  private fovPulse = 0;  // near-miss zoom pulse
  private menuAngle = 0;
  private goAngle = 0;
  // countdown before Enter/Space can restart the run (anti accidental skip)
  private goConfirmT = 0;
  // Cinematic PC Photo Mode ([P]) free orbit camera state
  private photoYaw = 0;
  private photoPitch = 0.22;
  private photoDist = 9.5;
  private photoHeight = 1.1;
  private photoDrag = false;
  private photoLastX = 0;
  private photoLastY = 0;
  private photoKeys = new Set<string>();

  // camera
  camModeIdx = 0;
  private camPos = new THREE.Vector3(0, 6, -14);
  private camLook = new THREE.Vector3();
  private fov = 64;

  // slow motion
  private timeScale = 1;
  private slowmoT = 0;
  private slowmoCd = 0;

  // warning state
  private warned100 = false;
  private surroundedCd = 0;
  private critCd = 0;
  private noWayOutCd = 0;
  private lastHeatTier = 0;
  private prevAirborne = false;
  private prevNitro = false;
  private driftToastStage = 0;
  private wreckSmokeT = 0;
  private speedMilestone = 0;
  private slipstreamT = 0;
  private lastSandwichWarnT = -10;

  // fps
  private frameAcc = 0;
  private frameN = 0;
  private fpsTimer = 0;
  private avgMs = 16;
  private hudT = 0;
  private mapT = 0;

  constructor(canvas: HTMLCanvasElement) {
    this.settings = loadSettings();
    this.records = loadRecords();

    this.renderer = new Renderer(canvas);
    this.renderer.setQuality(this.settings.quality);
    this.renderer.setAdaptive(this.settings.adaptive);

    this.city = new City();
    this.city.build(this.renderer.scene, this.renderer.renderer);
    this.city.materials.bindMirrorReflections(this.renderer.mirrorUniforms);
    this.city.setQuality(this.settings.quality);
    this.effects = new Effects(this.renderer.scene);
    const qp = QUALITY_PRESETS[clamp(this.settings.quality, 0, 3)];
    this.effects.budget = qp.particles;
    this.effects.streaksEnabled = qp.streaks;
    this.meshes = new VehicleMeshes(this.renderer.scene);
    this.meshes.sirenLightsEnabled = this.settings.quality >= 1;
    this.director = new Director(this.meshes, this.effects);
    this.minimap = new Minimap(document.getElementById('minimap') as HTMLCanvasElement);
    this.devMap = new DevCityMap();
    this.gps = new GpsNavigation(this.renderer.scene);
    this.escapeGate = new EscapeGate(this.renderer.scene);
    // Pre-compile all city, vehicle & VFX WebGL2 shaders up front so gameplay never stutters
    this.renderer.compileScene();

    window.addEventListener('keydown', (e) => {
      if (e.code === 'KeyM' && !e.repeat && this.mode !== 'boot') {
        this.toggleDevMap();
      }
      if (e.code === 'KeyG' && !e.repeat && this.mode === 'playing') {
        this.gps.setEnabled(!this.gps.enabled);
        this.audio.uiSelect();
      }
      if (e.code === 'KeyN' && !e.repeat && (this.mode === 'playing' || this.mode === 'paused')) {
        this.audio.music.nextTrack();
        const tr = this.audio.music.getCurrentTrack();
        if (tr) this.ui.toast(`♫ ${tr.title}`);
      }
      if (e.code === 'KeyB' && !e.repeat && (this.mode === 'playing' || this.mode === 'paused')) {
        this.audio.music.prevTrack();
        const tr = this.audio.music.getCurrentTrack();
        if (tr) this.ui.toast(`♫ ${tr.title}`);
      }
      if (e.code === 'KeyP' && !e.repeat) {
        if (this.mode === 'playing') this.enterPhotoMode();
        else if (this.mode === 'photo') this.exitPhotoMode();
      }
      if (this.mode === 'photo') {
        this.photoKeys.add(e.code);
        if (e.code === 'Escape' && !e.repeat) this.exitPhotoMode();
        if (e.code === 'Space' && !e.repeat) {
          e.preventDefault();
          this.capturePhotoSnapshot();
        }
      }
    });
    window.addEventListener('keyup', (e) => {
      this.photoKeys.delete(e.code);
    });
    window.addEventListener('pointerdown', (e) => {
      if (this.mode !== 'photo') return;
      if ((e.target as HTMLElement)?.closest('#photo-bar')) return;
      this.photoDrag = true;
      this.photoLastX = e.clientX;
      this.photoLastY = e.clientY;
    });
    window.addEventListener('pointermove', (e) => {
      if (!this.photoDrag || this.mode !== 'photo') return;
      const dx = e.clientX - this.photoLastX;
      const dy = e.clientY - this.photoLastY;
      this.photoLastX = e.clientX;
      this.photoLastY = e.clientY;
      this.photoYaw -= dx * 0.006;
      this.photoPitch = clamp(this.photoPitch + dy * 0.0045, 0.04, 1.15);
    });
    window.addEventListener('pointerup', () => { this.photoDrag = false; });
    window.addEventListener('wheel', (e) => {
      if (this.mode !== 'photo') return;
      this.photoDist = clamp(this.photoDist + e.deltaY * 0.008, 4.8, 28.0);
    }, { passive: true });
    document.getElementById('photo-snap-btn')?.addEventListener('click', () => this.capturePhotoSnapshot());
    document.getElementById('photo-exit-btn')?.addEventListener('click', () => this.exitPhotoMode());

    this.traffic.onUndercover = (x, z, heading) => {
      this.director.flipUndercover(x, z, heading);
    };

    this.wireUI();
    // Show native PC "QUIT TO DESKTOP" menu button when running inside standalone Windows .exe!
    const dApi = (window as unknown as { desktopAPI?: { isDesktop?: boolean } }).desktopAPI;
    if (dApi?.isDesktop) {
      document.getElementById('btn-quit-desktop')?.classList.remove('hidden');
    }
    this.input.attach();
    this.input.onAnyInput = () => this.audio.init();

    // place the hero car at the canonical Shanghai start gateway + seed light civilian traffic
    this.player.reset(this.city.startPoint.x, this.city.startPoint.z, this.city.startPoint.heading);
    this.traffic.reset(this.player, this.city);
    this.meshes.syncTraffic(this.traffic.list, this.player.x, this.player.z, 0.016, this.city);

    this.audio.volumes = {
      music: this.settings.musicVol / 100,
      sfx: this.settings.sfxVol / 100,
      engine: this.settings.engineVol / 100,
    };
    this.ui.reflectSettings(this.settings);
    this.ui.showMinimap(this.settings.minimap);
    this.ui.setMode(this.gameMode);
    this.applySelectedCar();
    this.ui.setMenuBest(this.records);
    this.director.spawnPatrols(this.city, 12, this.player);

    this.mode = 'menu';
    this.ui.showMenu();
    this.resize();
  }

  // ------------------------------------------------------------------
  private wireUI(): void {
    this.ui.uiMove = () => this.audio.uiMove();
    this.ui.uiSelect = () => this.audio.uiSelect();

    this.ui.onAction = (a) => {
      this.audio.init();
      switch (a) {
        case 'start': this.audio.uiSelect(); this.startRun(); break;
        case 'garage': this.ui.renderGarage(this.records); this.ui.showPanel('garage'); break;
        case 'records': this.ui.showPanel('records'); this.renderRecords(); break;
        case 'controls': this.ui.showPanel('controls'); break;
        case 'settings': this.ui.showPanel('settings'); break;
        case 'close-panel':
          this.audio.uiBack();
          if (this.mode === 'paused') this.ui.showPause(this.time);
          break;
        case 'resume': this.resume(); break;
        case 'restart': this.audio.uiSelect(); this.startRun(); break;
        case 'pause-settings': this.ui.showPauseSettings(); break;
        case 'quit': this.audio.uiBack(); this.toMenu(); break;
        case 'toggle-fullscreen': {
          this.audio.uiSelect();
          const api = (window as unknown as { desktopAPI?: { toggleFullscreen?: () => Promise<boolean> } }).desktopAPI;
          if (api?.toggleFullscreen) {
            api.toggleFullscreen();
          } else if (document.fullscreenElement) {
            document.exitFullscreen?.();
          } else {
            document.documentElement.requestFullscreen?.();
          }
          break;
        }
        case 'quit-desktop': {
          const api = (window as unknown as { desktopAPI?: { quit?: () => Promise<void> } }).desktopAPI;
          api?.quit?.();
          break;
        }
      }
    };

    this.ui.onModeChange = (mode) => {
      this.gameMode = mode;
    };

    this.ui.onSelectCar = (id) => {
      if (!this.records.unlockedCars.includes(id)) return;
      this.records.selectedCar = id;
      if (id === 'nightrunner' && this.records.paintIdx === 0 && this.records.neonIdx === 0) {
        this.records.paintIdx = 1; // Obsidian Carbon
        this.records.neonIdx = 1;  // Hot Magenta
        this.records.flameIdx = 1; // Neon Pink
      } else if (id === 'vex01' && this.records.paintIdx === 1 && this.records.neonIdx === 1) {
        this.records.paintIdx = 0; // M3 Silver
        this.records.neonIdx = 0;  // Cyber Cyan
        this.records.flameIdx = 0; // Plasma Blue
      }
      saveRecords(this.records);
      this.applySelectedCar();
      this.ui.renderGarage(this.records);
      this.ui.setMenuBest(this.records);
    };

    this.ui.onUnlockCar = (id) => {
      const car = CAR_DEFS.find(c => c.id === id);
      if (!car || this.records.unlockedCars.includes(id) || this.records.rep < car.cost) return;
      this.records.rep -= car.cost;
      this.records.unlockedCars.push(id);
      this.records.selectedCar = id;
      saveRecords(this.records);
      this.applySelectedCar();
      this.ui.renderGarage(this.records);
      this.ui.setMenuBest(this.records);
      this.audio.checkpointChime();
    };

    this.ui.onUpgradePart = (part) => {
      const lv = this.records.tuning[part];
      if (lv >= TUNING_MAX_LEVEL) return;
      const cost = TUNING_COSTS[lv];
      if (this.records.rep < cost) return;
      this.records.rep -= cost;
      this.records.tuning[part] = lv + 1;
      saveRecords(this.records);
      this.applySelectedCar();
      this.ui.renderGarage(this.records);
      this.ui.setMenuBest(this.records);
      this.audio.checkpointChime();
    };

    this.ui.onCustomChange = (kind, idx) => {
      if (kind === 'paint') this.records.paintIdx = clamp(idx, 0, PAINT_PRESETS.length - 1);
      else if (kind === 'neon') this.records.neonIdx = clamp(idx, 0, NEON_PRESETS.length - 1);
      else this.records.flameIdx = clamp(idx, 0, FLAME_PRESETS.length - 1);
      saveRecords(this.records);
      this.applySelectedCar();
      this.ui.renderGarage(this.records);
    };

    this.ui.onSettingChanged = (key, value) => {
      const s = this.settings as unknown as Record<string, unknown>;
      s[key] = value;
      saveSettings(this.settings);
      this.applySettings(key);
    };
  }

  private applySettings(key: string): void {
    const s = this.settings;
    switch (key) {
      case 'quality': {
        this.renderer.setQuality(s.quality);
        this.city.setQuality(s.quality);
        const qp = QUALITY_PRESETS[clamp(s.quality, 0, 3)];
        this.effects.budget = qp.particles;
        this.effects.streaksEnabled = qp.streaks;
        this.meshes.sirenLightsEnabled = s.quality >= 1;
        break;
      }
      case 'adaptive': this.renderer.setAdaptive(s.adaptive); break;
      case 'musicVol': case 'sfxVol': case 'engineVol':
        this.audio.setVolumes(s.musicVol / 100, s.sfxVol / 100, s.engineVol / 100);
        this.radio.setMuted(s.sfxVol <= 0);
        break;
      case 'minimap': this.ui.showMinimap(s.minimap); break;
      case 'showFps': if (!s.showFps) this.ui.setFps(null); break;
    }
  }

  applySelectedCar(): CarDef {
    const car = CAR_DEFS.find(c => c.id === this.records.selectedCar) ?? CAR_DEFS[0];
    const paint = PAINT_PRESETS[clamp(this.records.paintIdx, 0, PAINT_PRESETS.length - 1)].hex;
    const neon = NEON_PRESETS[clamp(this.records.neonIdx, 0, NEON_PRESETS.length - 1)].hex;
    const flame = FLAME_PRESETS[clamp(this.records.flameIdx, 0, FLAME_PRESETS.length - 1)].hex;
    this.player.applyCarSpec(car, this.records.tuning);
    this.meshes.applyPlayerStyle(car, paint, neon, flame);
    return car;
  }

  private renderRecords(): void {
    const r = this.records;
    const rows: [string, string, boolean][] = [
      ['BEST SURVIVAL', r.bestTime > 0 ? fmtTime(r.bestTime) + 's' : '---', true],
      ['BEST SCORE', r.bestScore > 0 ? Math.round(r.bestScore).toLocaleString() : '---', true],
      ['TOTAL REP EARNED', Math.round(r.totalRep).toLocaleString() + ' REP', false],
      ['PEAK COMBO', r.bestCombo > 0 ? 'x' + r.bestCombo : '---', false],
      ['LAST RUN', r.lastTime > 0 ? fmtTime(r.lastTime) + 's' : '---', false],
      ['TOTAL PURSUITS', String(r.runs), false],
      ['MAX PURSUERS', r.bestMaxPursuers > 0 ? String(r.bestMaxPursuers) : '---', false],
      ['UNITS DISABLED', r.bestKills > 0 ? String(r.bestKills) : '---', false],
      ['NEAR MISSES', r.bestNearMiss > 0 ? String(r.bestNearMiss) : '---', false],
      ['BEST DISTANCE', r.bestDistance > 0 ? (r.bestDistance >= 1000 ? (r.bestDistance / 1000).toFixed(2) + ' km' : Math.round(r.bestDistance) + ' m') : '---', false],
    ];
    const body = document.getElementById('records-body')!;
    body.innerHTML = '';
    for (const [k, v, gold] of rows) {
      const row = document.createElement('div');
      row.className = 'rec-row';
      const kEl = document.createElement('span');
      kEl.className = 'rk';
      kEl.textContent = k;
      const vEl = document.createElement('span');
      vEl.className = 'rv' + (gold ? ' gold' : '');
      vEl.textContent = v;
      row.appendChild(kEl);
      row.appendChild(vEl);
      body.appendChild(row);
    }
    this.ui.renderHistory(r.history);
  }

  // ------------------------------------------------------------------
  resize(): void {
    this.renderer.resize(window.innerWidth, window.innerHeight);
  }

  // ------------------------------------------------------------------
  startRun(): void {
    // Release focus from any menu/pause button so Space/Enter NEVER re-trigger UI!
    (document.activeElement as HTMLElement | null)?.blur?.();
    // full state reset (no page reload)
    if (this.goTimer !== null) { clearTimeout(this.goTimer); this.goTimer = null; }
    this.mode = 'playing';
    this.time = 0;
    this.penalties = 0;
    this.kills = 0;
    this.nearMiss = 0;
    this.bustT = 0;
    this.revivals = REVIVAL.startCount;
    this.revivalKillsAcc = 0;
    this.timeScale = 1;
    this.slowmoT = 0;
    this.slowmoCd = 0;
    this.warned100 = false;
    this.surroundedCd = 0;
    this.critCd = 0;
    this.noWayOutCd = 0;
    this.lastHeatTier = 0;
    this.driftToastStage = 0;
    this.speedMilestone = 0;
    this.slipstreamT = 0;
    this.pitsSurvived = 0;
    this.score = 0;
    this.comboPts = 0;
    this.comboMult = 0;
    this.comboT = 0;
    this.comboAction = '';
    this.bestCombo = 0;
    this.empCount = 0;
    this.empTotalHits = 0;
    this.counterPits = 0;
    this.contractRep = 0;
    this.backfireT = 0;
    this.fxPulse = 0;
    this.overdriveBlend = 0;
    this.driftComboAcc = 0;
    this.lastDistrictId = 'core';
    this.airStartX = 0;
    this.airStartZ = 0;
    this.airClearedCops = false;
    this.airClearedSpike = false;
    this.pitActive = false;
    this.hintT = 8;
    this.hitStopT = 0;
    this.fovPulse = 0;
    this.physics.events.length = 0;

    // deterministic daily RNG or standard RNG
    if (this.gameMode === 'daily') {
      const d = new Date();
      const seed = d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
      this.runRng = makeRng(seed);
    } else {
      this.runRng = Math.random;
    }
    this.heatTimeOffset = this.gameMode === 'rampage' ? 30 : this.gameMode === 'gauntlet' ? 60 : this.gameMode === 'rivals' ? 18 : 0;

    this.applySelectedCar();
    this.player.reset(this.city.startPoint.x, this.city.startPoint.z, this.city.startPoint.heading);
    this.city.reset();
    this.director.reset();
    this.gps.reset();
    this.escapeGate.reset();
    if (this.gameMode === 'rivals') {
      this.rivals.spawnPack(this.city, true);
    } else if (this.gameMode === 'endless') {
      this.rivals.spawnPack(this.city, false);
    } else {
      this.rivals.reset();
    }
    this.routeTrail = [{ x: this.player.x, z: this.player.z }];
    this.traffic.reset(this.player, this.city);
    this.meshes.syncTraffic(this.traffic.list, this.player.x, this.player.z, 0.016, this.city);
    this.lastSandwichWarnT = -10;
    this.effects.clear();
    this.ui.hideAll();
    this.ui.hideDispatch();
    this.ui.showHUD();
    this.ui.showMinimap(this.settings.minimap);
    this.ui.lastHeatStars = -1;

    // deal 3 live run contracts
    this.dealContracts();
    this.ui.updateContracts(this.contracts);

    if (this.gameMode === 'gauntlet') {
      this.checkpoint = this.makeCheckpoint(1);
      this.ui.setModeBadge('GAUNTLET CP 1/10');
      this.ui.warning('GAUNTLET PROTOCOL', 'REACH ALL 10 BEACONS UNDER HEAT 4+ LOCKDOWN', true, true);
    } else if (this.gameMode === 'rampage') {
      this.checkpoint = null;
      this.ui.setModeBadge('RAMPAGE 2:00.00');
      this.ui.warning('RAMPAGE BLITZ', '2 MINUTES — WRECK EVERYTHING IN SIGHT', false, true);
    } else if (this.gameMode === 'daily') {
      this.checkpoint = null;
      this.ui.setModeBadge('DAILY RUN');
      this.ui.warning('DAILY PURSUIT', 'TODAY\'S CONTRACTS ARE LIVE.', true, true);
    } else {
      this.checkpoint = null;
      this.ui.setModeBadge(null);
      this.ui.warning('THEY ARE COMING.', 'SURVIVE.', false, true);
    }
    this.audio.init();
    this.audio.music.setOverdrive(false);
    this.audio.musicTier(0);
    this.audio.music.setHudVisible(true);
    this.audio.music.ensurePlaying();
    this.audio.duckMusic();
    this.radio.setMuted(this.settings.sfxVol <= 0);
    this.radio.onStart(performance.now() / 1000);

    // snap the camera behind the car
    this.snapCamera();
  }

  snapCamera(): void {
    const f = CAM_DEFS.CHASE;
    const sx = Math.sin(this.player.heading);
    const cz = Math.cos(this.player.heading);
    this.camPos.set(
      this.player.x - sx * f.dist,
      this.player.y + f.height,
      this.player.z - cz * f.dist
    );
    this.camLook.set(
      this.player.x + sx * f.look,
      this.player.y + 1,
      this.player.z + cz * f.look
    );
    this.renderer.camera.position.copy(this.camPos);
    this.renderer.camera.lookAt(this.camLook);
  }

  toMenu(): void {
    if (this.goTimer !== null) { clearTimeout(this.goTimer); this.goTimer = null; }
    this.mode = 'menu';
    this.city.reset();
    this.director.reset();
    this.rivals.reset();
    this.gps.reset();
    this.escapeGate.reset();
    this.effects.clear();
    this.player.reset(this.city.startPoint.x, this.city.startPoint.z, this.city.startPoint.heading);
    this.traffic.reset(this.player, this.city);
    this.meshes.syncTraffic(this.traffic.list, this.player.x, this.player.z, 0.016, this.city);
    this.director.spawnPatrols(this.city, 12, this.player);
    this.ui.hideAll();
    this.ui.hideDispatch();
    this.ui.showMenu();
    this.ui.setMenuBest(this.records);
    this.ui.hidePanels();
    this.audio.music.setOverdrive(false);
    this.audio.musicTier(0);
    this.audio.music.setHudVisible(false);
    this.radio.reset();
  }

  resume(): void {
    if (this.mode !== 'paused') return;
    (document.activeElement as HTMLElement | null)?.blur?.();
    this.mode = 'playing';
    this.ui.hidePause();
    this.audio.init();
  }

  pause(): void {
    if (this.mode !== 'playing') return;
    this.mode = 'paused';
    this.ui.showPause(this.time);
    this.audio.uiBack();
  }

  // ------------------------------------------------------------------
  frame(dtMs: number): void {
    const dtRaw = Math.min(dtMs / 1000, 1 / 15);
    this.input.poll();

    // Fluid full-speed responsiveness (no impact hit-stop lockup)
    this.hitStopT = 0;
    const targetScale = this.slowmoT > 0 ? 0.55 : 1;
    this.timeScale = damp(this.timeScale, targetScale, 16, dtRaw);
    if (this.slowmoT > 0) this.slowmoT -= dtRaw;
    this.slowmoCd = Math.max(0, this.slowmoCd - dtRaw);
    const dt = dtRaw * this.timeScale;

    switch (this.mode) {
      case 'boot': this.renderer.render(); break;
      case 'menu': this.updateMenu(dtRaw); break;
      case 'playing': this.updatePlaying(dt, dtRaw); break;
      case 'paused': this.updatePaused(dtRaw); break;
      case 'photo': this.updatePhoto(dtRaw); break;
      case 'gameover': this.updateGameOver(dtRaw); break;
    }

    this.input.endFrame();
    this.ui.tickWarnCooldown(dtRaw);

    // fps / adaptive resolution
    this.frameAcc += dtMs;
    this.frameN++;
    this.fpsTimer += dtRaw;
    if (this.fpsTimer >= 1) {
      this.avgMs = this.frameAcc / Math.max(1, this.frameN);
      const fps = Math.round(1000 / Math.max(1, this.avgMs));
      if (this.settings.showFps) this.ui.setFps(`${fps} FPS`);
      if (this.mode === 'playing') {
        const adj = this.renderer.autoScale(this.avgMs);
        if (adj === 'down') this.ui.toast('RESOLUTION SCALED FOR PERFORMANCE', 'bad');
      }
      this.frameAcc = 0; this.frameN = 0; this.fpsTimer = 0;
    }
  }

  // ------------------------------------------------------------------
  private updateMenu(dt: number): void {
    // ENTER / SPACE / gamepad A starts the pursuit straight from the menu
    // (skipped while a panel is open, or when a menu button has focus — the
    //  browser fires its own click then and we would double-start)
    if (this.input.confirmPressed()
        && !this.ui.isPanelOpen()
        && !(document.activeElement instanceof HTMLButtonElement)) {
      this.audio.init();
      this.audio.uiSelect();
      this.startRun();
      return;
    }
    this.menuAngle += dt * 0.16;
    const r = 17;
    this.camPos.set(
      this.player.x + Math.sin(this.menuAngle) * r,
      4.6 + Math.sin(this.menuAngle * 0.6) * 1.2,
      this.player.z + Math.cos(this.menuAngle) * r
    );
    this.camLook.set(this.player.x, 1.0, this.player.z);
    this.renderer.camera.position.copy(this.camPos);
    this.renderer.camera.lookAt(this.camLook);
    this.renderer.camera.fov = damp(this.renderer.camera.fov, 52, 4, dt);
    this.renderer.camera.updateProjectionMatrix();
    this.renderer.setPostFX(performance.now() / 1000, 0.12, 0);

    // ambient patrols & light city traffic
    this.director.update(dt, this.player, 0, this.city, 0, false);
    this.traffic.update(dt, this.player, this.director.police, false, this.city, this.effects, this.physics.events);
    this.syncVisuals(dt, 0, false);
    this.effects.update(dt, performance.now() / 1000);
    this.city.update(performance.now() / 1000, dt, this.settings.reducedFlash,
      this.camPos.x, this.camPos.z);
    this.renderer.camera.getWorldDirection(this.tmpCamDir);
    this.audio.update(dt, this.player, this.director.police, this.director.helis,
      this.camPos.x, this.camPos.y, this.camPos.z, false, false,
      this.tmpCamDir.x, this.tmpCamDir.y, this.tmpCamDir.z);
    this.renderer.render();
  }

  private updatePaused(dtRaw: number): void {
    if (this.input.quickRestartPressed()) {
      this.audio.uiSelect();
      this.startRun();
      return;
    }
    if (this.input.pausePressed()) {
      if (this.ui.isPanelOpen()) {
        this.ui.hidePanels();
        this.ui.showPause(this.time);
      } else {
        this.resume();
      }
      return;
    }
    this.renderer.camera.getWorldDirection(this.tmpCamDir);
    this.audio.update(dtRaw, this.player, this.director.police, this.director.helis,
      this.renderer.camera.position.x, this.renderer.camera.position.y, this.renderer.camera.position.z,
      true, false, this.tmpCamDir.x, this.tmpCamDir.y, this.tmpCamDir.z);
    this.renderer.render();
  }

  // ------------------------------------------------------------------
  // CINEMATIC PC PHOTO MODE ([P]) — Free Orbit Camera + Crisp PNG Snapshot!
  // ------------------------------------------------------------------
  enterPhotoMode(): void {
    if (this.mode !== 'playing') return;
    this.mode = 'photo';
    this.photoKeys.clear();
    this.photoDrag = false;
    this.photoYaw = this.player.heading + Math.PI + 0.42;
    this.photoPitch = 0.19;
    this.photoDist = 8.4;
    this.photoHeight = 1.05;
    document.getElementById('hud')?.classList.add('hidden');
    document.getElementById('car-radio-pill')?.classList.add('hidden');
    document.getElementById('photo-bar')?.classList.remove('hidden');
    this.audio.uiSelect();
  }

  exitPhotoMode(): void {
    if (this.mode !== 'photo') return;
    this.mode = 'playing';
    this.photoKeys.clear();
    this.photoDrag = false;
    document.getElementById('photo-bar')?.classList.add('hidden');
    document.getElementById('hud')?.classList.remove('hidden');
    document.getElementById('car-radio-pill')?.classList.remove('hidden');
    this.audio.uiBack();
  }

  capturePhotoSnapshot(): void {
    if (this.mode !== 'photo') return;
    const bar = document.getElementById('photo-bar');
    if (bar) bar.classList.add('hidden');
    // Render fresh frame right before extracting PNG so WebGL buffer is guaranteed crisp!
    this.renderer.render();
    try {
      const dataUrl = this.renderer.renderer.domElement.toDataURL('image/png');
      const a = document.createElement('a');
      a.href = dataUrl;
      a.download = `neotokyo-2099-${Date.now()}.png`;
      a.click();
    } catch { /* ignore headless security */ }
    if (bar) bar.classList.remove('hidden');
    this.audio.uiSelect();
    this.ui.toast('PHOTO SAVED (PNG)', 'gold');
  }

  private updatePhoto(dtRaw: number): void {
    const k = this.photoKeys;
    const rotSpd = 1.35 * dtRaw;
    if (k.has('KeyA') || k.has('ArrowLeft'))  this.photoYaw -= rotSpd;
    if (k.has('KeyD') || k.has('ArrowRight')) this.photoYaw += rotSpd;
    if (k.has('KeyW') || k.has('ArrowUp'))    this.photoDist = clamp(this.photoDist - 9.0 * dtRaw, 4.8, 28.0);
    if (k.has('KeyS') || k.has('ArrowDown'))  this.photoDist = clamp(this.photoDist + 9.0 * dtRaw, 4.8, 28.0);
    if (k.has('KeyE')) this.photoPitch = clamp(this.photoPitch + 0.85 * dtRaw, 0.04, 1.15);
    if (k.has('KeyQ')) this.photoPitch = clamp(this.photoPitch - 0.85 * dtRaw, 0.04, 1.15);

    const cp = Math.cos(this.photoPitch);
    const sp = Math.sin(this.photoPitch);
    const px = this.player.x + Math.sin(this.photoYaw) * cp * this.photoDist;
    const py = Math.max(0.55, this.player.y + this.photoHeight + sp * this.photoDist);
    const pz = this.player.z + Math.cos(this.photoYaw) * cp * this.photoDist;
    this.camPos.set(px, py, pz);
    this.camLook.set(this.player.x, this.player.y + this.photoHeight, this.player.z);
    this.renderer.camera.position.copy(this.camPos);
    this.renderer.camera.lookAt(this.camLook);
    this.renderer.camera.fov = damp(this.renderer.camera.fov, 46, 6, dtRaw);
    this.renderer.camera.updateProjectionMatrix();
    this.renderer.setPostFX(performance.now() / 1000, 0.0, 0);
    this.renderer.render();
  }

  // ------------------------------------------------------------------
  private updatePlaying(dt: number, dtRaw: number): void {
    const inp = this.input;

    if (inp.pausePressed()) { this.pause(); return; }
    if (inp.quickRestartPressed()) { this.audio.uiSelect(); this.startRun(); return; }
    if (inp.cameraPressed()) {
      this.camModeIdx = (this.camModeIdx + 1) % CAM_MODES.length;
      this.audio.uiSelect();
      this.ui.toast('CAMERA: ' + CAM_MODES[this.camModeIdx]);
    }
    if (inp.resetPressed()) this.resetVehicle();

    const p = this.player;
    // Manual NFS Revival breakout while pinned/surrounded by police!
    if (this.bustT > 0.35 && this.revivals > 0
        && (inp.handbrake > 0.5 || inp.nitro > 0.5 || inp.overdrivePressed())) {
      this.triggerRevival();
    }
    if (inp.overdrivePressed() && p.adrenaline >= 100 && !p.overdriveActive) {
      this.activateOverdrive();
    }
    if (inp.empPressed() && p.empCd <= 0) {
      this.activateEmp();
    }

    // player input
    p.inThrottle = inp.throttle;
    p.inBrake = inp.brake;
    p.inSteer = clamp(inp.steer, -1, 1);
    p.inHandbrake = inp.handbrake;
    p.inNitro = inp.nitro;

    this.time += dt;
    this.score += dt * 12 * this.director.heat;

    // combo fuse countdown & bank
    if (this.comboT > 0) {
      this.comboT -= dtRaw;
      if (this.comboT <= 0 && this.comboPts > 0) {
        const banked = Math.round(this.comboPts * this.comboMult);
        this.score += banked;
        if (this.comboMult >= 3) {
          this.ui.toast(`COMBO BANKED +${banked.toLocaleString()}`, 'gold');
        }
        this.comboPts = 0;
        this.comboMult = 0;
        this.comboAction = '';
      }
    }

    // slipstream drafting check behind fast pursuit units for free turbo + nitro
    p.slipstreaming = false;
    if (p.speed > 30 && p.inThrottle > 0.3 && !p.airborne && !p.reversing) {
      const pf = Math.sin(p.heading), pz = Math.cos(p.heading);
      for (let i = 0; i < this.director.police.length; i++) {
        const pol = this.director.police[i];
        if (!pol.active || pol.hidden || pol.state === 'WRECK' || pol.state === 'GONE') continue;
        const dx = pol.x - p.x, dz = pol.z - p.z;
        const ahead = dx * pf + dz * pz;
        if (ahead < 6 || ahead > 28) continue;
        const lat = Math.abs(dx * pz - dz * pf);
        if (lat < 3.0 && Math.abs(wrapAngle(pol.heading - p.heading)) < 0.45) {
          p.slipstreaming = true;
          break;
        }
      }
    }
    if (p.slipstreaming) {
      this.slipstreamT += dtRaw;
      if (this.slipstreamT >= 1.2) {
        this.slipstreamT = 0;
        this.addCombo(80, 'SLIPSTREAM', 5, 0);
      }
    } else {
      this.slipstreamT = 0;
    }

    p.update(dt, {
      groundHeightAt: (x, z, y) => this.city.groundHeightAt(x, z, y),
      groundInfoAt: (x, z, y) => this.city.groundInfoAt(x, z, y),
      isOnRoad: (x, z) => this.city.graph.isOnRoad(x, z),
    });

    // Drift-to-Boost slingshot trigger
    if (p.driftBoostEvent) {
      p.nitro = Math.min(PLAYER.nitroMax, p.nitro + 16);
      this.audio.driftBoostRoar();
      this.fovPulse = Math.max(this.fovPulse, 7.5);
      this.fxPulse = Math.max(this.fxPulse, 0.35);
      this.addCombo(320, 'DRIFT SLINGSHOT!', 16);
      this.ui.toast('DRIFT SLINGSHOT!  +SPEED +NITRO', 'gold');
    }

    // high-speed milestone hype toasts
    const kmhNow = p.speed * 3.6;
    const msTarget = kmhNow >= 400 ? 4 : kmhNow >= 350 ? 3 : kmhNow >= 300 ? 2 : kmhNow >= 250 ? 1 : 0;
    if (msTarget > this.speedMilestone) {
      this.speedMilestone = msTarget;
      if (msTarget === 1) { p.addAdrenaline(6); this.ui.toast('250 KM/H! OVERDRIVE CHARGING'); }
      else if (msTarget === 2) { p.addAdrenaline(10); this.ui.toast('300 KM/H! HYPER VELOCITY', 'gold'); }
      else if (msTarget === 3) { p.addAdrenaline(14); this.ui.toast('350 KM/H! INSANE SPEED', 'gold'); }
      else if (msTarget === 4) { p.addAdrenaline(20); this.ui.toast('400 KM/H! MACH STREET!', 'gold'); }
    }

    // director + physics + light civilian traffic
    this.director.update(dt, p, this.time + this.heatTimeOffset, this.city, this.settings.density, true);
    this.traffic.update(dt, p, this.director.police, true, this.city, this.effects, this.physics.events);
    if (Math.random() < 0.25) this.traffic.smokeNear(p.x, p.z, this.effects);
    this.physics.step(dt, p, this.director.police, this.city, this.effects, this.slowmoT > 0);

    this.processEvents();
    this.processDirectorEvents();

    // wreck any dead police
    for (const pol of this.director.police) {
      if (pol.active && pol.state !== 'WRECK' && pol.state !== 'GONE' && pol.health <= 0) {
        const byPlayer = dist(pol.x, pol.z, p.x, p.z) < 9 || pol.lastPlayerHitT > 0;
        this.director.wreck(pol, byPlayer, this.effects);
      }
    }

    // player health reached 0 from police crashes -> WRECKED! GAME OVER!
    // (Revival charges remain for breaking out of 4-angle BUSTED pins!)
    if (p.wrecked) {
      this.effects.explosion(p.x, p.y + 0.8, p.z, true);
      this.audio.wreckBoom();
      this.gameOver('WRECKED');
      return;
    }

    // busted logic
    this.updateBusted(dt);

    // jump / land feedback + airborne roadblock/spike clear bonuses
    if (p.airborne && !this.prevAirborne && p.vy > 3) {
      this.ui.toast('AIRBORNE');
      this.audio.nitroWhoosh();
      this.addCombo(200, 'AIRBORNE', OVERDRIVE.gainJump);
      this.airStartX = p.x;
      this.airStartZ = p.z;
      this.airClearedCops = false;
      this.airClearedSpike = false;
    }
    if (p.airborne && p.y > 1.2) {
      if (!this.airClearedCops) {
        for (const pol of this.director.police) {
          if (!pol.active || pol.state === 'GONE' || pol.state === 'WRECK' || pol.hidden) continue;
          if (dist(p.x, p.z, pol.x, pol.z) < 7.5) { this.airClearedCops = true; break; }
        }
      }
      if (!this.airClearedSpike) {
        for (const sp of this.director.spikes) {
          if (!sp.active) continue;
          if (dist(p.x, p.z, sp.x, sp.z) < 8.5) { this.airClearedSpike = true; break; }
        }
      }
    }
    if (!p.airborne && this.prevAirborne) {
      const jumpDist = dist(p.x, p.z, this.airStartX, this.airStartZ);
      if (this.airClearedSpike) {
        this.addCombo(450, 'JUMPED THE SPIKES!', 20);
        p.nitro = Math.min(PLAYER.nitroMax, p.nitro + 22);
        this.ui.toast('JUMPED THE SPIKES!  +NITRO', 'gold');
      } else if (this.airClearedCops) {
        this.addCombo(400, 'CLEARED THE BLOCK!', 18);
        p.nitro = Math.min(PLAYER.nitroMax, p.nitro + 20);
        this.ui.toast('AIRBORNE ESCAPE!  +NITRO', 'gold');
      }
      if (jumpDist > 22) {
        this.addCombo(Math.round(jumpDist * 12), `MEGA JUMP ${Math.round(jumpDist)}M`, 16);
        p.nitro = Math.min(PLAYER.nitroMax, p.nitro + 18);
        this.effects.spawnSpark(p.x, p.y + 0.25, p.z, 22, 4, 8, false);
      }
      if (p.landedHard) {
        // Zero landing hull penalty — big air is pure fun!
        this.audio.landHard();
        this.effects.spawnSmoke(p.x, p.y + 0.35, p.z, 5, false, 0.45);
      }
    }
    this.prevAirborne = p.airborne;

    // drive-through repair & nitro bay
    const bay = this.city.sampleRepairBay(p.x, p.z);
    if (bay) {
      bay.cooldown = REPAIR.cooldown;
      p.health = Math.min(p.maxHealth, p.health + REPAIR.heal);
      p.tireShredT = 0;
      p.spinT = 0;
      p.nitro = Math.min(PLAYER.nitroMax, p.nitro + REPAIR.nitro);
      this.effects.repairWave(bay.x, bay.z);
      this.audio.repairChime();
      this.fxPulse = Math.max(this.fxPulse, 0.5);
      this.addCombo(250, 'PIT STOP REPAIR', 14);
      this.ui.toast('REPAIR BAY — HULL +45 · FRESH TIRES', 'gold');
    }

    // NFS Speed Trap holographic camera gantries
    const trap = this.city.sampleSpeedTrap(p.x, p.z);
    if (trap) {
      const kmh = Math.round(p.speed * 3.6);
      const stars = kmh >= SPEED_TRAP.star3 ? 3 : kmh >= SPEED_TRAP.star2 ? 2 : kmh >= SPEED_TRAP.star1 ? 1 : 0;
      trap.cooldown = SPEED_TRAP.cooldown;
      trap.bestKmh = Math.max(trap.bestKmh, kmh);
      const starStr = stars > 0 ? ' ' + '★'.repeat(stars) : '';
      p.nitro = Math.min(PLAYER.nitroMax, p.nitro + 16 + stars * 8);
      this.audio.speedTrapFlash(Math.max(1, stars));
      this.effects.empWave(trap.x, trap.z, 12);
      this.fovPulse = Math.max(this.fovPulse, 6.5);
      this.fxPulse = Math.max(this.fxPulse, 0.35);
      this.addCombo(250 + stars * 250, `SPEED TRAP ${kmh} KM/H${starStr}`, 12 + stars * 6);
      this.ui.toast(`SPEED TRAP: ${kmh} KM/H${starStr}  +NITRO`, stars >= 2 ? 'gold' : '');
    }

    // Floating Neon Stunt Boost Sky-Rings (+NITRO, +COMBO, shockwave & chime!)
    const ring = this.city.sampleSkyRing(p.x, p.y, p.z);
    if (ring) {
      ring.cooldown = 18;
      p.nitro = Math.min(PLAYER.nitroMax, p.nitro + 25);
      p.addAdrenaline(18);
      this.audio.checkpointChime();
      this.audio.speedTrapFlash(3);
      this.effects.spawnSpark(ring.x, ring.y, ring.z, 26, 6, 12, false);
      this.effects.empWave(ring.x, ring.z, 10);
      this.fovPulse = Math.max(this.fovPulse, 8.5);
      this.fxPulse = Math.max(this.fxPulse, 0.48);
      this.addCombo(500, 'SKY RING BOOST!', 18);
    }

    // Heat-6 WRAITH ∞ unlock
    if (this.director.heat >= 6 && !this.records.heat6Unlocked) {
      this.records.heat6Unlocked = true;
      if (!this.records.unlockedCars.includes('wraith')) {
        this.records.unlockedCars.push('wraith');
        this.ui.toast('HEAT 6 REACHED — WRAITH ∞ UNLOCKED IN GARAGE!', 'gold');
      }
      saveRecords(this.records);
    }

    // mode objectives: RAMPAGE countdown & GAUNTLET checkpoints
    if (this.gameMode === 'rampage') {
      const rem = Math.max(0, this.rampageLimit - this.time);
      this.ui.setModeBadge(`RAMPAGE ${fmtTime(rem)}`, rem <= 15);
      if (rem <= 0) {
        this.score += 1500;
        this.audio.checkpointChime();
        this.gameOver('RAMPAGE COMPLETE');
        return;
      }
    } else if (this.gameMode === 'gauntlet' && this.checkpoint && this.checkpoint.active) {
      const cp = this.checkpoint;
      this.ui.setModeBadge(`GAUNTLET CP ${cp.index}/${cp.total}`);
      if (dist(p.x, p.z, cp.x, cp.z) <= cp.radius) {
        this.audio.checkpointChime();
        this.effects.repairWave(cp.x, cp.z);
        p.health = Math.min(p.maxHealth, p.health + 20);
        p.nitro = Math.min(PLAYER.nitroMax, p.nitro + 35);
        this.fxPulse = Math.max(this.fxPulse, 0.55);
        this.addCombo(500, `CHECKPOINT ${cp.index}/${cp.total}`, 20);
        if (cp.index >= cp.total) {
          this.score += 3000;
          this.checkpoint.active = false;
          this.gameOver('ESCAPED!');
          return;
        } else {
          this.checkpoint = this.makeCheckpoint(cp.index + 1);
          this.ui.toast(`CHECKPOINT ${cp.index}/${cp.total} CLEARED!`, 'gold');
        }
      }
    }

    // district transitions
    if (this.time > 2) {
      const distInfo = this.city.districtAt(p.x, p.z);
      if (distInfo.id !== this.lastDistrictId) {
        this.lastDistrictId = distInfo.id;
        this.ui.showDistrict(distInfo.name, distInfo.color);
      }
    }

    // gear-shift exhaust backfire pops
    this.backfireT = Math.max(0, this.backfireT - dtRaw);
    if (p.gearShiftEvent === 1) {
      this.backfireT = 0.14;
      this.audio.gearPop(true);
      const fx = Math.sin(p.heading), fz = Math.cos(p.heading);
      this.effects.spawnSpark(p.x - fx * 2.5, 0.32, p.z - fz * 2.5, 6, 1.5, 5, true);
    }

    // shredded-tire metallic rim sparks
    if (p.tireShredT > 0 && p.speed > 10 && !p.airborne) {
      const fx = Math.sin(p.heading), fz = Math.cos(p.heading);
      const lx = fz, lz = -fx;
      if (Math.random() < 0.5) this.effects.spawnSpark(p.x - fx * 1.66 + lx * 1.04, 0.2, p.z - fz * 1.66 + lz * 1.04, 2, 1.4, 4, true);
      if (Math.random() < 0.5) this.effects.spawnSpark(p.x - fx * 1.66 - lx * 1.04, 0.2, p.z - fz * 1.66 - lz * 1.04, 2, 1.4, 4, true);
    }

    // nitro start
    if (p.nitroActive && !this.prevNitro) {
      this.audio.nitroWhoosh();
    }
    this.prevNitro = p.nitroActive;

    // ---- drift: skids, smoke (both rear wheels), rewards, milestones ----
    if (p.slip > 0.22 && p.speed > 8 && !p.airborne) {
      const fx = Math.sin(p.heading), fz = Math.cos(p.heading);
      const lx = fz, lz = -fx;
      const rlX = p.x - fx * 1.66 + lx * 1.04, rlZ = p.z - fz * 1.66 + lz * 1.04;
      const rrX = p.x - fx * 1.66 - lx * 1.04, rrZ = p.z - fz * 1.66 - lz * 1.04;
      this.effects.addSkid(rlX, rlZ, rrX, rrZ, p.slip, performance.now() / 1000);
      // white tire smoke off both rear wheels, scaled by slide angle
      const smokeAmt = p.drifting ? 2 : 1;
      const white = 0.35 + clamp01(Math.abs(p.driftAngle) / 0.6) * 0.5;
      if (Math.random() < 0.65) this.effects.spawnSmoke(rlX, 0.28, rlZ, smokeAmt, false, white);
      if (Math.random() < 0.65) this.effects.spawnSmoke(rrX, 0.28, rrZ, smokeAmt, false, white);
    } else {
      this.effects.endSkid();
    }

    if (p.drifting && p.speed > 10) {
      this.driftComboAcc += dtRaw;
      if (this.driftComboAcc >= 1.2) {
        this.driftComboAcc = 0;
        this.addCombo(160, 'SIDEWAYS DRIFT', OVERDRIVE.gainDriftSec * 1.2);
      }
    } else {
      this.driftComboAcc = 0;
    }

    // drift nitro payouts (pool filled by PlayerCar while sliding)
    if (p.driftNitroPool >= 1) {
      const take = Math.floor(p.driftNitroPool);
      p.driftNitroPool -= take;
      p.nitro = Math.min(PLAYER.nitroMax, p.nitro + take);
    }
    if (p.driftT > 1.6 && this.driftToastStage === 0) {
      this.driftToastStage = 1;
      this.ui.toast('SIDEWAYS. +NITRO', 'gold');
    }
    if (p.driftMeters > 500 && this.driftToastStage === 1) {
      this.driftToastStage = 2;
      this.ui.toast('500M DRIFTED. STYLE POINTS', 'gold');
    }
    if (p.driftMeters > 2000 && this.driftToastStage === 2) {
      this.driftToastStage = 3;
      this.ui.toast('GHOST OF KOWLOON. 2KM SIDEWAYS', 'gold');
    }

    // ---- nitro / overdrive / drift-boost afterburner trail + 3D ribbons + wet road spray ----
    this.effects.updatePlayerTrails(
      dtRaw, p.x, p.y, p.z, p.heading, p.speed,
      p.braking, p.nitroActive, p.overdriveActive, p.driftBoostT > 0
    );
    if (p.speed > 48 && !p.airborne && this.effects.budget >= 0.4) {
      const fx = Math.sin(p.heading), fz = Math.cos(p.heading);
      const lx = fz, lz = -fx;
      if (Math.random() < 0.6) {
        this.effects.spawnSpray(p.x - fx * 1.7 + lx * 1.0, 0.22, p.z - fz * 1.7 + lz * 1.0, p.vx, p.vz);
        this.effects.spawnSpray(p.x - fx * 1.7 - lx * 1.0, 0.22, p.z - fz * 1.7 - lz * 1.0, p.vx, p.vz);
      }
    }
    if ((p.nitroActive || p.overdriveActive || p.driftBoostT > 0) && this.effects.streaksEnabled) {
      const fx = Math.sin(p.heading), fz = Math.cos(p.heading);
      const lx = fz, lz = -fx;
      for (const s of [-0.58, 0.58]) {
        this.effects.spawnStreak(
          p.x - fx * 2.7 + lx * s, 0.34, p.z - fz * 2.7 + lz * s,
          -p.vx * 0.42, 0, -p.vz * 0.42, p.overdriveActive ? 0.5 : 0.38
        );
      }
    }

    // ---- wrecked pursuers smoke ----
    this.wreckSmokeT -= dtRaw;
    if (this.wreckSmokeT <= 0) {
      this.wreckSmokeT = 0.09;
      for (const pol of this.director.police) {
        if (!pol.active || pol.state !== 'WRECK') continue;
        if (Math.abs(pol.x - p.x) > 110 || Math.abs(pol.z - p.z) > 110) continue;
        if (Math.random() < 0.5) this.effects.spawnSmoke(pol.x, pol.y + 1.0, pol.z, 1, false, 0.15);
      }
    }

    // escalating engine smoke & hood sparks as vehicle health drops
    const hpFrac = p.health / p.maxHealth;
    if (hpFrac < 0.65) {
      const fx = Math.sin(p.heading), fz = Math.cos(p.heading);
      const hoodX = p.x + fx * 1.85, hoodZ = p.z + fz * 1.85;
      const chance = hpFrac < 0.25 ? 0.68 : hpFrac < 0.45 ? 0.36 : 0.16;
      if (Math.random() < chance) {
        this.effects.spawnSmoke(hoodX, p.y + 0.9, hoodZ, 1, hpFrac < 0.35);
      }
      if (hpFrac < 0.25 && Math.random() < 0.28) {
        this.effects.spawnSpark(hoodX, p.y + 0.85, hoodZ, 4, 2, 5, true);
      }
    }

    // auto-hide bottom hint after 8 seconds of gameplay
    if (this.hintT > 0) {
      this.hintT -= dtRaw;
      if (this.hintT <= 0) this.ui.hideHint();
    }

    // track PIT recovery survival
    if (this.pitActive && p.spinT <= 0 && !p.wrecked) {
      this.pitActive = false;
      this.pitsSurvived++;
      this.addCombo(300, 'PIT SAVED', 16);
      this.ui.toast('PIT SURVIVED', 'gold');
    }

    this.fxPulse = damp(this.fxPulse, 0, 6, dtRaw);
    this.overdriveBlend = damp(this.overdriveBlend, p.overdriveActive ? 1 : 0, 6, dtRaw);
    this.audio.music.setOverdrive(p.overdriveActive);

    this.updateWarnings(dtRaw);
    this.updateCamera(dtRaw, p);
    this.updateAudioTier();

    // ---- Dynamic 3D GPS Navigation + Underground AI Rivals + Breadcrumb Trail + Final Escape Gate ----
    const nowSec = performance.now() / 1000;
    this.gps.update(dtRaw, nowSec, p.x, p.z, this.city, this.escapeGate.breached);
    this.rivals.update(dt, p, this.director.police, this.city, this.gps.remainingDist);
    for (const ev of this.rivals.events) {
      if (ev.type === 'wreck') {
        this.effects.explosion(ev.x, ev.y, ev.z, true);
        this.audio.takedownHit();
        this.kills++;
        p.nitro = Math.min(PLAYER.nitroMax, p.nitro + 35);
        this.addCombo(1200, 'RIVAL TAKEDOWN', 26);
      } else if (ev.type === 'shunt') {
        this.effects.spawnSpark(ev.x, ev.y, ev.z, 18, 4, 9, false);
        this.audio.crash(Math.min(1.1, ev.impact / 22));
        this.addCombo(500, 'RIVAL SHUNT', 12);
      } else {
        this.effects.spawnSpark(ev.x, ev.y, ev.z, 10, 3, 6, false);
      }
    }
    // Slipstream drafting behind Underground Rival Supercars too!
    if (!p.slipstreaming && p.speed > 30 && p.inThrottle > 0.3 && !p.airborne && !p.reversing) {
      const pf = Math.sin(p.heading), pz = Math.cos(p.heading);
      for (const rv of this.rivals.rivals) {
        if (!rv.active || rv.wrecked) continue;
        const dx = rv.x - p.x, dz = rv.z - p.z;
        const ahead = dx * pf + dz * pz;
        if (ahead < 6 || ahead > 30) continue;
        const lat = Math.abs(dx * pz - dz * pf);
        if (lat < 3.2 && Math.abs(wrapAngle(rv.heading - p.heading)) < 0.45) {
          p.slipstreaming = true;
          break;
        }
      }
    }
    const lastPt = this.routeTrail[this.routeTrail.length - 1];
    if (!lastPt || Math.hypot(p.x - lastPt.x, p.z - lastPt.z) >= 45) {
      this.routeTrail.push({ x: p.x, z: p.z });
      if (this.routeTrail.length > 450) this.routeTrail.shift();
    }

    // Spawn dedicated Sector 09 Lockdown Guard Squad when approaching the Final Escape Gate!
    if (!this.escapeGate.guardSquadSpawned && dist(p.x, p.z, this.escapeGate.x, this.escapeGate.z) < 720) {
      this.escapeGate.guardSquadSpawned = true;
      this.director.spawnLockdownGuardSquad(this.city, p);
    }

    // Check Final Escape Gate high-speed breach!
    const gateRes = this.escapeGate.update(dtRaw, nowSec, p);
    if (gateRes === 'bounce') {
      this.effects.spawnSpark(p.x, p.y + 1.1, p.z, 28, 6, 12, false);
      this.effects.empWave(this.escapeGate.x, this.escapeGate.z, 24);
      this.audio.crash(1.1);
    } else if (gateRes === 'breached') {
      this.routeTrail.push({ x: this.escapeGate.x, z: this.escapeGate.z });
      this.score += 5000;
      this.effects.explosion(this.escapeGate.x, 3.0, this.escapeGate.z, true);
      this.effects.revivalWave(this.escapeGate.x, 1.0, this.escapeGate.z, 48);
      this.audio.overdriveRoar();
      this.audio.empBlast();
      this.audio.checkpointChime();
      this.triggerSlowmo(1.35, 2.0);
      this.fxPulse = 1.0;
      this.fovPulse = 12;
      this.gameOver('ESCAPED!');
    }

    // visuals
    this.syncVisuals(dt, this.time, true);
    this.effects.update(dtRaw, nowSec);
    this.city.update(
      nowSec, dtRaw, this.settings.reducedFlash,
      this.renderer.camera.position.x, this.renderer.camera.position.z,
      p.x, p.z, p.vx, p.vz
    );
    if (this.devMap.visible) this.devMap.render(this.city, p.x, p.z, this.director.police, this.gps.routePoints, this.rivals.rivals);
    this.renderer.camera.getWorldDirection(this.tmpCamDir);
    this.audio.update(dtRaw, p, this.director.police, this.director.helis,
      this.renderer.camera.position.x, this.renderer.camera.position.y, this.renderer.camera.position.z,
      false, this.timeScale < 0.9,
      this.tmpCamDir.x, this.tmpCamDir.y, this.tmpCamDir.z);
    this.ui.slowmoTint(this.timeScale < 0.9);

    // HUD (20 Hz) + minimap (30 Hz)
    this.hudT -= dtRaw;
    if (this.hudT <= 0) {
      this.hudT = 0.05;
      this.ui.updateHUD({
        time: Math.max(0, this.time - this.penalties),
        best: this.records.bestTime,
        score: this.score,
        dist: p.distance,
        count: this.director.stats.activeCount,
        kills: this.kills,
        nearMiss: this.nearMiss,
        heat: this.director.heat,
        heatName: this.director.heatName,
        speed: p.speed * 3.6,
        gear: p.gear,
        rpm: p.rpm,
        health: (p.health / p.maxHealth) * 100,
        nitro: p.nitro,
        evade: this.director.evadeProgress,
        adrenaline: p.adrenaline,
        overdriveActive: p.overdriveActive,
        overdriveFrac: p.overdriveT / OVERDRIVE.duration,
        empCd: p.empCd,
        tireShredT: p.tireShredT,
        slipstreaming: p.slipstreaming,
        driftBoostActive: p.driftBoostT > 0,
        revivals: this.revivals,
        comboMult: this.comboMult,
        gateDist: this.gps.remainingDist,
        ...(this.rivals.raceMode ? (() => {
          const st = this.rivals.getPlayerPosition(this.gps.remainingDist);
          return { racePos: st.pos, raceTotal: st.total };
        })() : {}),
      });
      this.evaluateContracts();
      const dInfo = districtInfoAt(p.x, p.z);
      this.radio.onUpdate(nowSec, dInfo.id, dInfo.name, this.director.heat, p.speed * 3.6, this.gps.remainingDist);
      this.ui.updateCombo(
        this.comboMult,
        this.comboPts,
        this.comboT / COMBO.window,
        this.comboAction,
        this.comboT > 0 && this.comboPts > 0
      );
      // drift angle + slingshot charge meter
      this.ui.driftMeter(
        Math.round(Math.abs(p.driftAngle) * 57.2958),
        p.drifting && p.speed > 10,
        clamp01(Math.abs(p.driftAngle) / 0.7),
        p.driftCharge
      );
    }
    this.mapT -= dtRaw;
    if (this.mapT <= 0 && this.settings.minimap) {
      this.mapT = 0.033;
      this.minimap.draw(p.x, p.z, p.heading, this.director.police,
        this.director.helis, this.director.drones,
        [], performance.now() / 1000,
        this.city.barriers, this.city.coveredZones, this.director.spikes,
        this.city.repairBays, this.director.strikes, this.city.ramps,
        this.settings.minimapRotate, this.checkpoint, this.city.speedTraps,
        this.city.bridges, this.city.skyRings, this.city.graph, this.gps.routePoints, this.rivals.rivals);
    }

    // threat arrows + intercept vectors: read the trap forming
    this.updateThreats(p);

    this.ui.damageVignette(clamp01((0.45 - p.health / p.maxHealth) / 0.45) * 0.8);

    this.renderer.render();
  }

  // ------------------------------------------------------------------
  // threat arrows: screen-edge indicators for tactical units (interceptors,
  // PIT teams, rammers, walls) so the player can read the trap forming
  // ------------------------------------------------------------------
  private threatScratch: { x: number; y: number; angle: number; kind: string; label: string; d: number; marker: boolean }[] = [];
  private threatCands: (PoliceEnt | null)[] = [null, null, null, null, null, null];
  private threatDists: number[] = [Infinity, Infinity, Infinity, Infinity, Infinity, Infinity];
  private tmpV = new THREE.Vector3();
  private tmpV2 = new THREE.Vector3();
  private tmpCamDir = new THREE.Vector3();

  private updateThreats(p: PlayerCar): void {
    const cam = this.renderer.camera;
    const W = window.innerWidth, H = window.innerHeight;
    const list = this.threatScratch;
    list.length = 0;
    const cands = this.threatCands;
    const cdists = this.threatDists;
    for (let i = 0; i < 6; i++) { cands[i] = null; cdists[i] = Infinity; }
    // nearest 6 tactical units (insertion sort, zero GC)
    const pol = this.director.police;
    for (let i = 0; i < pol.length; i++) {
      const q = pol[i];
      if (!q.active || q.state !== 'DRIVE' || q.hidden) continue;
      if (q.role !== 'INTERCEPT' && q.role !== 'PIT' && q.role !== 'RAM'
          && q.role !== 'ROLLBLOCK' && q.role !== 'BOX' && q.role !== 'RHINO') continue;
      const d = dist(q.x, q.z, p.x, p.z);
      if (d >= 330 || d >= cdists[5]) continue;
      let pos = 5;
      while (pos > 0 && d < cdists[pos - 1]) {
        cdists[pos] = cdists[pos - 1];
        cands[pos] = cands[pos - 1];
        pos--;
      }
      cdists[pos] = d;
      cands[pos] = q;
    }
    for (let i = 0; i < 6; i++) {
      const q = cands[i];
      if (!q) break;
      const d = cdists[i];
      // camera-space depth (positive z = behind the camera)
      this.tmpV2.set(q.x, 1.1, q.z).applyMatrix4(cam.matrixWorldInverse);
      const cz = this.tmpV2.z;
      this.tmpV.set(q.x, 1.1, q.z).project(cam);
      let sx = this.tmpV.x, sy = this.tmpV.y;
      if (cz > 0) { sx = -sx; sy = -sy; } // behind: mirror to the edge
      let angle: number;
      let px: number, py: number;
      let marker = false;
      if (Math.abs(sx) < 0.86 && Math.abs(sy) < 0.78 && cz < 0) {
        // on-screen marker (small chip at the unit, no rotation)
        px = (sx * 0.5 + 0.5) * W;
        py = (1 - (sy * 0.5 + 0.5)) * H;
        angle = 0;
        marker = true;
      } else {
        // clamp to the screen edge, arrow pointing outward
        const kx = 0.92 / Math.max(0.0001, Math.abs(sx));
        const ky = 0.84 / Math.max(0.0001, Math.abs(sy));
        const k = Math.min(1, kx, ky);
        const ex = sx * k, ey = sy * k;
        px = (ex * 0.5 + 0.5) * W;
        py = (1 - (ey * 0.5 + 0.5)) * H;
        angle = Math.atan2(-ey, ex); // screen-space outward direction
      }
      const kind = q.role === 'RHINO' ? 'RHINO'
        : q.role === 'PIT' ? 'PIT'
        : q.role === 'RAM' ? 'RAM'
        : q.role === 'ROLLBLOCK' ? 'WALL'
        : q.role === 'BOX' ? 'BOX'
        : 'INTERCEPT';
      list.push({ x: px, y: py, angle, kind, label: kind, d, marker });
    }
    // Gauntlet checkpoint screen-edge / on-screen marker
    if (this.checkpoint && this.checkpoint.active) {
      const cp = this.checkpoint;
      const d = dist(cp.x, cp.z, p.x, p.z);
      this.tmpV2.set(cp.x, 3.0, cp.z).applyMatrix4(cam.matrixWorldInverse);
      const cz = this.tmpV2.z;
      this.tmpV.set(cp.x, 3.0, cp.z).project(cam);
      let sx = this.tmpV.x, sy = this.tmpV.y;
      if (cz > 0) { sx = -sx; sy = -sy; }
      let angle = 0, px: number, py: number, marker = false;
      if (Math.abs(sx) < 0.86 && Math.abs(sy) < 0.78 && cz < 0) {
        px = (sx * 0.5 + 0.5) * W;
        py = (1 - (sy * 0.5 + 0.5)) * H;
        marker = true;
      } else {
        const kx = 0.92 / Math.max(0.0001, Math.abs(sx));
        const ky = 0.84 / Math.max(0.0001, Math.abs(sy));
        const k = Math.min(1, kx, ky);
        const ex = sx * k, ey = sy * k;
        px = (ex * 0.5 + 0.5) * W;
        py = (1 - (ey * 0.5 + 0.5)) * H;
        angle = Math.atan2(-ey, ex);
      }
      list.push({ x: px, y: py, angle, kind: 'CHECKPOINT', label: `CP ${cp.index} (${Math.round(d)}M)`, d: 10, marker });
    }
    this.ui.updateThreats(list);
  }

  private updateGameOver(dtRaw: number): void {
    // quick restart: ENTER / SPACE / TAB / gamepad A once settled
    if (this.input.quickRestartPressed()) {
      this.audio.uiSelect();
      this.startRun();
      return;
    }
    if (this.goConfirmT > 0) {
      this.goConfirmT -= dtRaw;
    } else if (this.input.confirmPressed()
        && !(document.activeElement instanceof HTMLButtonElement)) {
      this.audio.uiSelect();
      this.startRun();
      return;
    }
    this.goAngle += dtRaw * 0.3;
    const r = 15;
    this.camPos.set(
      this.player.x + Math.sin(this.goAngle) * r,
      6.5,
      this.player.z + Math.cos(this.goAngle) * r
    );
    this.camLook.set(this.player.x, 1, this.player.z);
    this.renderer.camera.position.copy(this.camPos);
    this.renderer.camera.lookAt(this.camLook);

    // the swarm keeps circling the wreck
    this.director.update(dtRaw, this.player, this.time, this.city, this.settings.density, false);
    this.physics.events.length = 0;
    this.syncVisuals(dtRaw, this.time, false);
    this.effects.update(dtRaw, performance.now() / 1000);
    this.city.update(performance.now() / 1000, dtRaw, this.settings.reducedFlash,
      this.camPos.x, this.camPos.z);
    this.renderer.camera.getWorldDirection(this.tmpCamDir);
    this.audio.update(dtRaw, this.player, this.director.police, this.director.helis,
      this.camPos.x, this.camPos.y, this.camPos.z, false, false,
      this.tmpCamDir.x, this.tmpCamDir.y, this.tmpCamDir.z);
    this.renderer.render();
  }

  // ------------------------------------------------------------------
  private processEvents(): void {
    const evs = this.physics.events;
    for (const e of evs) {
      switch (e.t) {
        case 'crash':
          if (e.impact > 5) {
            this.audio.crash(e.impact);
            if (e.player && e.impact > 16) this.ui.redFlash(0.16);
            if (e.player && e.impact > 18) this.fxPulse = Math.max(this.fxPulse, 0.35);
          }
          break;
        case 'counterpit':
          this.counterPits++;
          this.fxPulse = Math.max(this.fxPulse, 0.45);
          this.audio.takedownHit();
          this.addCombo(350, 'COUNTER-PIT', OVERDRIVE.gainCounterPit);
          break;
        case 'pit': {
          // they got us — the spin is on, the save is on the driver (zero freeze!)
          this.audio.crash(Math.max(10, e.impact));
          this.audio.warnKlaxon();
          this.ui.redFlash(0.24);
          this.effects.spawnSpark(e.x, 0.7, e.z, 30, 4, 8);
          this.pitActive = true;
          break;
        }
        case 'takedown': {
          this.onPlayerTakedown(e.kind);
          break;
        }
        case 'wreck':
          this.audio.wreckBoom();
          break;
        case 'barrier':
          this.audio.barrierBreak();
          break;
        case 'breaker': {
          // pursuit breaker: area-of-effect takedown of the swarm behind it
          const n = this.director.breakerBlast(e.x, e.z);
          this.kills += n;
          this.checkRevivalRecharge(n);
          this.audio.wreckBoom();
          this.audio.barrierBreak();
          this.effects.spawnFlash(e.x, 3, e.z, 16);
          this.effects.spawnDebris(e.x, 2, e.z, 16, 10);
          this.effects.spawnSpark(e.x, 1.2, e.z, 40, 5, 12);
          this.fxPulse = Math.max(this.fxPulse, 0.85);
          this.addCombo(500 + n * 350, n > 1 ? `BREAKER x${n}` : 'PURSUIT BREAKER', OVERDRIVE.gainBreaker);
          this.player.nitro = Math.min(PLAYER.nitroMax,
            this.player.nitro + BREAKER.nitro + n * PLAYER.wreckNitro);
          break;
        }
        case 'nearmiss': {
          this.nearMiss++;
          this.player.nitro = Math.min(PLAYER.nitroMax, this.player.nitro + PLAYER.nearMissNitro);
          this.fovPulse = Math.max(this.fovPulse, 6.5);
          this.audio.nearMissWhoosh(e.impact);
          const lbl = this.player.speed * 3.6 >= 260 ? 'HYPER MISS!' : 'RAZOR MISS';
          this.addCombo(this.player.speed * 3.6 >= 260 ? 180 : 120, lbl, OVERDRIVE.gainNearMiss);
          break;
        }
        case 'airleap': {
          this.player.nitro = Math.min(PLAYER.nitroMax, this.player.nitro + 18);
          this.fovPulse = Math.max(this.fovPulse, 7.5);
          this.audio.nearMissWhoosh(45);
          this.addCombo(350, 'AIR LEAP!', 16);
          this.ui.toast('AIR LEAP OVER TRAFFIC!  +NITRO', 'gold');
          break;
        }
        case 'sideshove': {
          this.player.nitro = Math.min(PLAYER.nitroMax, this.player.nitro + 14);
          this.fxPulse = Math.max(this.fxPulse, 0.42);
          this.audio.takedownHit();
          this.addCombo(280, 'SIDE SHOVE!', 14);
          this.ui.toast('SIDE SHOVE! CRUSHED FLANKER', 'gold');
          break;
        }
        case 'sandwiched': {
          if (this.time - this.lastSandwichWarnT > 4.5) {
            this.lastSandwichWarnT = this.time;
            this.ui.warning('SANDWICHED ON BOTH SIDES!', 'SHOVE SIDEWAYS OR HIT NITRO TO BREAK FREE!', false, true);
            this.audio.warnKlaxon();
          }
          break;
        }
        case 'dronehit':
          this.audio.droneBoom();
          this.ui.redFlash(0.24);
          break;
        case 'warn':
          this.ui.warning('REINFORCEMENTS INBOUND', 'MULTIPLE CONTACTS CLOSING', false);
          this.audio.warnKlaxon();
          break;
        case 'roadblock':
          this.ui.warning('ROADBLOCK DETECTED', 'BREAK THROUGH OR AVOID', false);
          this.audio.warnKlaxon();
          break;
        case 'ambush':
          this.ui.warning('AMBUSH', 'INTERCEPTORS WAITING AHEAD', false);
          this.audio.warnKlaxon();
          break;
        case 'heli':
          this.ui.warning('AIR SUPPORT INBOUND', 'SPOTLIGHT ENGAGED', false);
          this.audio.warnKlaxon();
          break;
      }
    }
    evs.length = 0;
  }

  private processDirectorEvents(): void {
    const evs = this.director.events;
    for (const e of evs) {
      switch (e.t) {
        case 'takedown': {
          this.onPlayerTakedown(e.kind);
          break;
        }
        case 'wreck':
          this.audio.wreckBoom();
          break;
        case 'warn':
          this.ui.warning('REINFORCEMENTS INBOUND', 'MULTIPLE CONTACTS CLOSING', false);
          this.audio.warnKlaxon();
          break;
        case 'roadblock':
          this.ui.warning('ROADBLOCK DETECTED', 'BREAK THROUGH OR AVOID', false);
          this.audio.warnKlaxon();
          break;
        case 'ambush':
          this.ui.warning('AMBUSH', 'INTERCEPTORS WAITING AHEAD', false);
          this.audio.warnKlaxon();
          break;
        case 'heli':
          this.ui.warning('AIR SUPPORT INBOUND', 'SPOTLIGHT ENGAGED', false);
          this.audio.warnKlaxon();
          break;
        case 'pitwarn':
          this.ui.warning('PIT TEAM MOVING ON YOUR REAR QUARTER', 'SIDE-IMPACT INBOUND', false, true);
          this.audio.warnKlaxon();
          break;
        case 'spike':
          this.ui.redFlash(0.35);
          this.ui.warning('TIRES SHREDDED', 'GRIP AND SPEED DEGRADED — SURVIVE IT', false, true);
          this.audio.droneBoom();
          this.effects.spawnSpark(e.x, 0.3, e.z, 36, 3, 9);
          break;
        case 'box':
          this.ui.warning('YOU ARE BEING BOXED IN', 'DO NOT STOP. DO NOT SLOW DOWN.', false, true);
          this.audio.warnKlaxon();
          break;
        case 'dispatch':
          this.ui.dispatch(e.text);
          this.audio.radioBlip();
          break;
        case 'rollingblock':
          this.ui.warning('ROLLING ROADBLOCK', 'A WALL IS FORMING ON YOUR LINE — FIND A GAP', false, true);
          this.audio.warnKlaxon();
          break;
        case 'blind':
          this.ui.warning('THEY LOST THE LIGHT', 'YOU ARE UNDER COVER — PURSUIT DEGRADED', true, true);
          break;
        case 'evaded':
          // NFS cooldown banked: patch hull, refill nitro, recharge +1 Revival charge!
          this.player.health = Math.min(this.player.maxHealth, this.player.health + EVADE.heal);
          this.player.nitro = PLAYER.nitroMax;
          this.revivals = Math.min(REVIVAL.maxCount, this.revivals + 1);
          this.addCombo(600, 'GHOST EVADE', 30);
          this.audio.repairChime();
          break;
        case 'reacquire':
          this.ui.warning('VISUAL REACQUIRED', 'THEY HAVE EYES ON YOU AGAIN', false, true);
          this.audio.warnKlaxon();
          break;
        case 'undercover':
          this.ui.warning('UNDERCOVER UNIT', 'AN UNMARKED CAR JUST BROKE COVER', false, true);
          this.audio.warnKlaxon();
          this.ui.redFlash(0.15);
          break;
        case 'holdoff':
          this.audio.warnKlaxon();
          break;
        case 'dronehit':
          this.audio.droneBoom();
          this.ui.redFlash(0.24);
          break;
        case 'cop_emp_hit':
          this.audio.empBlast();
          this.ui.redFlash(0.22);
          this.fxPulse = Math.max(this.fxPulse, 0.6);
          break;
        case 'heli_spike':
          this.audio.warnKlaxon();
          break;
        case 'tether_attach':
          this.audio.warnKlaxon();
          this.audio.crash(12);
          this.ui.redFlash(0.18);
          this.ui.warning('GRAPPLE CABLE LOCKED!', 'SPIN / DRIFT HARD OR HIT NITRO TO SNAP IT!', false, true);
          break;
        case 'tether_snap':
          this.player.nitro = Math.min(PLAYER.nitroMax, this.player.nitro + 20);
          this.audio.takedownHit();
          this.fxPulse = Math.max(this.fxPulse, 0.5);
          this.addCombo(450, 'CABLE SNAPPED!', 18);
          this.ui.toast('CABLE SNAPPED!  +NITRO', 'gold');
          break;
        case 'heli_rappel_start':
          this.audio.warnKlaxon();
          this.ui.warning('CHOPPER DROPPING SWAT!', 'ACCELERATE OR SWERVE TO DODGE!', false, true);
          break;
        case 'heli_rappel_dodged':
          this.player.nitro = Math.min(PLAYER.nitroMax, this.player.nitro + 14);
          this.addCombo(300, 'SWAT DODGED!', 12);
          this.ui.toast('OUTRAN SWAT DROP!  +NITRO', 'gold');
          break;
        case 'swat_landed':
          this.audio.crash(14);
          this.audio.warnKlaxon();
          this.ui.redFlash(0.22);
          this.ui.warning('SWAT ON YOUR ROOF!', 'SHARP DRIFT / JUMP / NITRO / EMP TO THROW OFF!', false, true);
          break;
        case 'swat_ejected':
          this.player.nitro = Math.min(PLAYER.nitroMax, this.player.nitro + 24);
          this.audio.takedownHit();
          this.fxPulse = Math.max(this.fxPulse, 0.55);
          this.addCombo(600, 'SWAT THROWN OFF!', 22);
          this.ui.toast('SWAT THROWN OFF ROOF!  +NITRO', 'gold');
          break;
        case 'rhino':
          this.audio.rhinoHorn();
          this.ui.warning('RHINO SQUADRON INBOUND', 'HEAVY ARMOR CHARGING HEAD-ON — DODGE!', false, true);
          this.ui.redFlash(0.2);
          break;
        case 'apex':
          this.audio.warnKlaxon();
          this.ui.warning('APEX INTERCEPTORS', 'ELITE HYPERCARS ENTERING PURSUIT', false, true);
          break;
        case 'strike_warn':
          this.audio.lockTone();
          this.ui.warning('ORBITAL EMP LOCK', 'CLEAR THE RED TARGET ZONE!', false, true);
          break;
        case 'strike_boom':
          this.effects.strikeBlast(e.x, e.z, STRIKE.radius);
          this.audio.wreckBoom();
          this.fxPulse = Math.max(this.fxPulse, e.hitPlayer ? 0.95 : 0.45);
          if (e.hitPlayer) {
            this.ui.redFlash(0.32);
          } else if (e.dodged) {
            this.addCombo(450, 'STRIKE DODGED', 22);
          }
          if (e.copsWrecked > 0) {
            this.ui.toast(`FRIENDLY FIRE — ${e.copsWrecked} UNITS LOST IN BLAST`);
          }
          break;
      }
    }
    evs.length = 0;
  }

  addCombo(basePts: number, label: string, adrenalineGain: number, multStep = 1): void {
    this.comboMult = clamp(this.comboMult + multStep, 1, COMBO.maxMult);
    this.comboPts += basePts;
    this.comboT = COMBO.window;
    this.comboAction = label;
    if (this.comboMult > this.bestCombo) this.bestCombo = this.comboMult;
    this.player.addAdrenaline(adrenalineGain);
    this.audio.comboChime(this.comboMult);
  }

  private takedownLabel(kind: TakedownKind): string {
    switch (kind) {
      case 'COUNTER_PIT': return 'COUNTER-PIT WRECK';
      case 'WALL_SHUNT': return 'WALL SHUNT';
      case 'ROADBLOCK': return 'ROADBLOCK BREACH';
      case 'OVERDRIVE': return 'OVERDRIVE CRUSH';
      case 'DOMINO': return 'DOMINO TAKEDOWN';
      default: return 'SLAM TAKEDOWN';
    }
  }

  activateOverdrive(): void {
    const p = this.player;
    if (p.overdriveActive || p.health <= 0) return;
    p.adrenaline = 0;
    p.overdriveT = OVERDRIVE.duration;
    p.tireShredT = 0;
    p.spinT = 0;
    this.bustT = 0;
    this.director.overdriveBlast(p.x, p.z);
    this.director.clearPlayerHazards(p, true);
    this.effects.overdriveWave(p.x, p.z);
    this.audio.overdriveRoar();
    this.audio.music.setOverdrive(true);
    this.fxPulse = 1.0;
    this.fovPulse = 10;
    this.ui.warning('OVERDRIVE ENGAGED', 'ARMORED HYPER-BOOST — SMASH THROUGH THE SWARM', true, true);
    this.ui.toast('OVERDRIVE! 300+ KM/H', 'gold');
  }

  activateEmp(): void {
    const p = this.player;
    if (p.empCd > 0 || p.health <= 0) return;
    p.empCd = EMP.cooldown * p.empCdMul;
    this.empCount++;
    this.bustT *= 0.45;
    const res = this.director.triggerEmp(p.x, p.z);
    this.director.clearPlayerHazards(p, true);
    if (this.escapeGate.onEmpPulse(p.x, p.z)) {
      this.effects.spawnSpark(this.escapeGate.x, 4.0, this.escapeGate.z, 36, 6, 14, false);
    }
    this.effects.empWave(p.x, p.z, EMP.radius);
    this.audio.empBlast();
    this.fxPulse = Math.max(this.fxPulse, 0.85);
    if (res.hits + res.drones > 0) {
      this.empTotalHits += res.hits + res.drones;
      this.addCombo(250 + res.hits * 80 + res.drones * 180, 'EMP SHOCKWAVE', 10);
      this.ui.toast(
        `EMP HIT — ${res.hits} STALLED${res.drones ? ` · ${res.drones} DRONES FRIED` : ''}`,
        'gold'
      );
    } else {
      this.ui.toast('EMP DISCHARGED');
    }
  }

  private dealContracts(): void {
    const pool = [...CONTRACT_POOL];
    this.contracts = [];
    for (let i = 0; i < 3 && pool.length > 0; i++) {
      const idx = Math.floor(this.runRng() * pool.length);
      const t = pool.splice(idx, 1)[0];
      this.contracts.push({
        id: t.id, kind: t.kind, label: t.label,
        target: t.target, progress: 0, repReward: t.repReward, done: false,
      });
    }
  }

  private evaluateContracts(): void {
    let changed = false;
    for (const c of this.contracts) {
      if (c.done) continue;
      let val = 0;
      switch (c.kind) {
        case 'kills':      val = this.kills; break;
        case 'combo':      val = this.bestCombo; break;
        case 'breakers':   val = this.director.stats.breakers; break;
        case 'nearmiss':   val = this.nearMiss; break;
        case 'drift':      val = this.player.driftMeters; break;
        case 'pits':       val = this.pitsSurvived; break;
        case 'counterpit': val = this.counterPits; break;
        case 'speed':      val = this.player.maxSpeedSeen * 3.6; break;
        case 'evade':      val = this.director.stats.evades; break;
        case 'emp':        val = this.empTotalHits; break;
      }
      if (val !== c.progress) {
        c.progress = val;
        changed = true;
      }
      if (val >= c.target) {
        c.done = true;
        c.progress = c.target;
        this.contractRep += c.repReward;
        this.score += 500;
        this.player.nitro = Math.min(PLAYER.nitroMax, this.player.nitro + 25);
        this.player.addAdrenaline(20);
        this.audio.checkpointChime();
        this.ui.toast(`CONTRACT COMPLETE: ${c.label}  +${c.repReward} REP`, 'gold');
        changed = true;
      }
    }
    if (changed) this.ui.updateContracts(this.contracts);
  }

  toggleDevMap(force?: boolean): boolean {
    const on = this.devMap.toggle(force);
    if (on) this.devMap.render(this.city, this.player.x, this.player.z, this.director.police, this.gps.routePoints, this.rivals.rivals);
    return on;
  }

  private makeCheckpoint(index: number): CheckpointState {
    const g = this.city.graph;
    const ni = g.nodeNear(this.player.x, this.player.z, 320, 760);
    if (ni !== null) {
      return { active: true, x: g.nodeX(ni), z: g.nodeZ(ni), index, total: 10, radius: 14 };
    }
    const dest = this.city.destination;
    return { active: true, x: dest.x, z: dest.z, index, total: 10, radius: 14 };
  }

  private triggerSlowmo(duration: number, cooldown: number): void {
    if (this.slowmoCd > 0) return;
    this.slowmoT = duration;
    this.slowmoCd = duration + cooldown;
  }

  private onPlayerTakedown(kind: TakedownKind): void {
    this.kills++;
    this.radio.onTakedown(performance.now() / 1000, this.kills);
    this.checkRevivalRecharge(1);
    this.player.nitro = Math.min(PLAYER.nitroMax, this.player.nitro + PLAYER.wreckNitro);
    this.player.empCd = Math.max(0, this.player.empCd - EMP.killRefund);
    this.audio.takedownHit();
    this.fxPulse = Math.max(this.fxPulse, 0.65);
    const lbl = this.takedownLabel(kind);
    const pts = kind === 'COUNTER_PIT' || kind === 'OVERDRIVE' || kind === 'DOMINO' ? 550 : 400;
    this.addCombo(pts, lbl, OVERDRIVE.gainTakedown);
  }

  private checkRevivalRecharge(killsAdded: number): void {
    if (killsAdded <= 0) return;
    this.revivalKillsAcc += killsAdded;
    while (this.revivalKillsAcc >= REVIVAL.killsToRecharge) {
      this.revivalKillsAcc -= REVIVAL.killsToRecharge;
      if (this.revivals < REVIVAL.maxCount) {
        this.revivals++;
        this.audio.repairChime();
      }
    }
  }

  // ------------------------------------------------------------------
  // NFS REVIVAL / SHOCKWAVE BREAKOUT:
  // When surrounded from all angles (BUSTED) or wrecked, blasts every
  // surrounding police car outward, wrecks the closest pinning units,
  // restores hull & full nitro, and launches forward with 3s armor!
  // ------------------------------------------------------------------
  triggerRevival(): void {
    if (this.revivals <= 0) return;
    const p = this.player;
    this.revivals--;
    this.bustT = 0;
    this.ui.hideBusted();
    p.health = Math.max(p.health, p.maxHealth * REVIVAL.healFrac);
    p.nitro = PLAYER.nitroMax;
    p.spinT = 0;
    p.tireShredT = 0;
    p.revivalArmorT = REVIVAL.armorTime;

    const res = this.director.revivalBlast(p.x, p.z);
    this.director.clearPlayerHazards(p, true);
    if (res.wrecked > 0) {
      this.kills += res.wrecked;
      this.addCombo(450 + res.wrecked * 200, 'BREAKOUT!', 24);
    }

    // If pinned/stopped facing a wall, align cleanly with nearest road avenue for a clear getaway!
    if (p.speed < 8) {
      const snap = this.city.graph.snap(p.x, p.z);
      const roadH = this.city.graph.roadHeadingAt(snap.x, snap.z);
      const d0 = Math.abs(wrapAngle(roadH - p.heading));
      const d1 = Math.abs(wrapAngle((roadH + Math.PI) - p.heading));
      p.heading = d0 <= d1 ? roadH : wrapAngle(roadH + Math.PI);
    }
    const launchSpd = Math.max(p.speed, 38);
    p.vx = Math.sin(p.heading) * launchSpd;
    p.vz = Math.cos(p.heading) * launchSpd;
    p.vF = launchSpd;
    p.vL = 0;

    this.effects.revivalWave(p.x, p.y, p.z, REVIVAL.shockRadius);
    this.audio.overdriveRoar();
    this.audio.empBlast();
    this.fovPulse = Math.max(this.fovPulse, 11);
    this.fxPulse = 0.92;
  }

  // ------------------------------------------------------------------
  private updateBusted(dt: number): void {
    const p = this.player;
    let near = 0;
    for (const pol of this.director.police) {
      if (!pol.active || pol.state === 'WRECK' || pol.state === 'GONE' || pol.hidden) continue;
      if (dist(pol.x, pol.z, p.x, p.z) < BUST_RADIUS) near++;
    }
    const busting = p.speed < BUST_SPEED && near >= BUST_CARS && !p.airborne && p.revivalArmorT <= 0;
    if (busting) this.bustT += dt;
    else this.bustT = Math.max(0, this.bustT - dt * 1.8);

    if (this.bustT > 0.1) {
      this.ui.showBusted();
      this.ui.bustedProgress(this.bustT / BUST_TIME);
      if (this.bustT >= BUST_TIME) {
        if (this.revivals > 0) {
          this.triggerRevival();
        } else {
          this.gameOver('BUSTED');
        }
      }
    } else {
      this.ui.hideBusted();
    }
  }

  private updateWarnings(dtRaw: number): void {
    const p = this.player;
    const tier = this.director.heat;
    if (tier > this.lastHeatTier) {
      this.lastHeatTier = tier;
      const name = HEAT_TIERS[Math.min(tier - 1, HEAT_TIERS.length - 1)].name;
      this.ui.warning(`HEAT LEVEL: ${name}`, 'ESCALATION IN PROGRESS', false, true);
      this.audio.warnKlaxon();
      this.ui.redFlash(0.12);
    }

    if (!this.warned100 && this.director.stats.activeCount >= 100) {
      this.warned100 = true;
      this.ui.warning('100+ HOSTILES DETECTED', 'ESCAPE PROBABILITY: NEGLIGIBLE', false, true);
      this.audio.warnKlaxon();
    }

    this.critCd -= dtRaw;
    if (p.health < 25 && this.critCd <= 0) {
      this.critCd = 16;
      this.ui.warning('HULL CRITICAL', 'ENGINE SPUTTERING', false);
      this.audio.warnKlaxon();
    }

    this.noWayOutCd -= dtRaw;
    if (this.time > 120 && this.noWayOutCd <= 0) {
      this.noWayOutCd = 28;
      this.ui.warning('NO WAY OUT.', 'THEY WILL NOT STOP.', false, true);
      this.audio.warnKlaxon();
    } else if (this.time > 75 && this.director.heat >= 5 && this.noWayOutCd <= 0) {
      this.noWayOutCd = 22;
      this.ui.warning('ESCAPE PROBABILITY: NEGLIGIBLE', 'SURRENDER IS STATISTICALLY OPTIMAL', false, true);
    }
  }

  private updateAudioTier(): void {
    const h = this.director.heat;
    const tier = h < 3 ? 0 : h < 4 ? 1 : h < 5 ? 2 : 3;
    this.audio.musicTier(tier);
  }

  // ------------------------------------------------------------------
  private updateCamera(dtRaw: number, p: PlayerCar): void {
    const cam = this.renderer.camera;
    const def = CAM_DEFS[CAM_MODES[this.camModeIdx]];

    // ---- drift camera: subtle lag toward velocity vector forward-only (never flips on reverse) ----
    const driftW = clamp01(Math.abs(p.driftAngle) / 0.5);
    let camYaw = p.heading;
    if (p.vF > 6) {
      const velYaw = Math.atan2(p.vx, p.vz);
      camYaw = p.heading + wrapAngle(velYaw - p.heading) * driftW * 0.42;
    }
    const lookBack = this.input.lookBack && CAM_MODES[this.camModeIdx] !== 'TOP';
    const fxRaw = Math.sin(camYaw), fzRaw = Math.cos(camYaw);
    const fx = lookBack ? -fxRaw : fxRaw;
    const fz = lookBack ? -fzRaw : fzRaw;
    const lx = fz, lz = -fx;

    // target position (low aggressive crouch at hyper-speed + silky lateral drift camera swing like NFS Heat!)
    const driftOffset = clamp(p.vL * 0.055, -1.25, 1.25);
    const speedPull = clamp(p.speed / 95, 0, 1) * 1.8;
    const speedDrop = clamp01((p.speed - 45) / 55) * 0.42;
    const tx = p.x - fx * (def.dist + speedPull) + lx * driftOffset;
    const tz = p.z - fz * (def.dist + speedPull) + lz * driftOffset;
    const driftSink = driftW * 0.25;
    const ty = (p.y * 0.85) + def.height - driftSink - (this.camModeIdx === 0 ? speedDrop : 0)
      + (this.camModeIdx === 3 ? 0 : clamp(p.speed * 0.008, 0, 0.85));

    const lam = CAM_MODES[this.camModeIdx] === 'HOOD' ? 22 : 9.5;
    this.camPos.x = damp(this.camPos.x, tx, lam, dtRaw);
    this.camPos.y = damp(this.camPos.y, ty, lam, dtRaw);
    this.camPos.z = damp(this.camPos.z, tz, lam, dtRaw);

    const t = performance.now() / 1000;

    cam.position.copy(this.camPos);
    const lookAhead = def.look;
    this.camLook.set(
      p.x + fx * lookAhead + p.vx * 0.1,
      p.y + 1.15 - driftSink * 0.4,
      p.z + fz * lookAhead + p.vz * 0.1
    );
    cam.lookAt(this.camLook);
    // subtle dutch tilt while sliding
    cam.rotation.z -= Math.sign(p.driftAngle) * driftW * 0.02;

    // FOV: progressive NFS warp at 250-400+ km/h
    this.fovPulse = damp(this.fovPulse, 0, 7, dtRaw);
    const targetFov = def.fov + clamp(p.speed / 105, 0, 1) * 20 + (p.nitroActive ? 6.5 : 0) + (p.driftBoostT > 0 ? 5.5 : 0) + this.overdriveBlend * 10 + driftW * 2.5 + this.fovPulse;
    this.fov = damp(this.fov, targetFov, 5, dtRaw);
    if (Math.abs(cam.fov - this.fov) > 0.05) {
      cam.fov = this.fov;
      cam.updateProjectionMatrix();
    }

    // post fx: boost speed blur + overdrive glow + shockwave pulse
    const boostN = clamp01((p.speed - 55) / 48) * (p.nitroActive || p.driftBoostT > 0 ? 0.90 : 0.48) + this.overdriveBlend * 0.9;
    this.renderer.setPostFX(t, clamp(p.speed / 105, 0, 1), driftW, clamp01(boostN), this.overdriveBlend, this.fxPulse);

    // high-speed peripheral warp streaks
    if ((p.speed > 42 || p.nitroActive || p.driftBoostT > 0 || p.overdriveActive) && this.effects.streaksEnabled) {
      const n = Math.floor(Math.max(0, p.speed - 38) / 14) + 1;
      for (let i = 0; i < n; i++) {
        const ang = rand(0, Math.PI * 2);
        const rr = rand(5, 14);
        this.effects.spawnStreak(
          p.x + Math.sin(p.heading) * rand(2, 10) + Math.sin(ang) * rr,
          rand(0.5, 4.5),
          p.z + Math.cos(p.heading) * rand(2, 10) + Math.cos(ang) * rr,
          p.vx * 1.4, 0, p.vz * 1.4
        );
      }
    }
  }

  // ------------------------------------------------------------------
  private resetVehicle(): void {
    const p = this.player;
    const snap = this.city.graph.snap(p.x, p.z);
    p.x = snap.x;
    p.z = snap.z;
    p.heading = this.city.graph.roadHeadingAt(p.x, p.z) === 0 ? 0 : Math.PI / 2;
    p.vx = 0; p.vz = 0;
    p.vy = 0; p.airborne = false;
    p.spinT = 0;
    p.tireShredT = 0; // fresh tires on reset — that's what the penalty buys
    p.applyDamage(0);
    this.penalties += RESET_PENALTY;
    this.ui.toast(`-${RESET_PENALTY.toFixed(1)}s TIME PENALTY`, 'bad');
    this.audio.uiBack();
    this.ui.redFlash(0.15);
  }

  // ------------------------------------------------------------------
  private syncVisuals(dt: number, time: number, playing: boolean): void {
    void playing;
    const p = this.player;
    const surfaceY = this.city.groundHeightAt(p.x, p.z, p.y);
    const clearance = Math.max(0, p.y - surfaceY);
    const driftN = clamp01(Math.abs(p.driftAngle) / 0.6);
    this.meshes.syncPlayer(
      p.x, p.y, p.z, p.heading, p.roll, p.pitch,
      p.wheelSpin, p.steerAngle,
      p.inBrake > 0 && p.vF > 1, p.nitroActive, time, driftN,
      p.overdriveActive, this.backfireT, p.driftBoostT > 0, clearance,
      p.speed, CAM_MODES[this.camModeIdx] === 'HOOD'
    );
    this.meshes.syncPolice(this.director.police, time, Math.max(0.004, Math.min(0.05, dt)), this.settings.reducedFlash, p.x, p.z);
    this.meshes.syncTraffic(this.traffic.list, p.x, p.z, Math.max(0.004, Math.min(0.05, dt)), this.city);
    this.meshes.syncRivals(this.rivals.rivals, time);
    this.meshes.syncHelis(this.director.helis, time, this.settings.reducedFlash, p, this.director.swatEjectAnim);
    this.meshes.syncDrones(this.director.drones);
    this.meshes.syncCheckpoint(this.checkpoint, performance.now() / 1000);
    this.effects.syncStrikes(this.director.strikes, performance.now() / 1000);
    this.effects.syncEmpBeams(this.director.activeEmpBeams, performance.now() / 1000);
    this.effects.syncTethers(this.director.activeTethers, performance.now() / 1000);

    // Contact shadows follow heading and stay on the deck during jumps.
    const list = this.shadowScratch;
    list.length = 0;
    if (this.settings.quality >= 1) {
      list.push({ x: p.x, z: p.z, s: 2.6 / (1 + clearance * 0.18), y: surfaceY, heading: p.heading });
      for (const pol of this.director.police) {
        if (!pol.active || pol.state === 'GONE' || pol.hidden) continue;
        if (Math.abs(pol.x - p.x) > 220 || Math.abs(pol.z - p.z) > 220) continue;
        list.push({ x: pol.x, z: pol.z, s: pol.r * 1.35, y: pol.y, heading: pol.heading });
      }
      for (const tv of this.traffic.list) {
        if (!tv.active) continue;
        if (Math.abs(tv.x - p.x) > 180 || Math.abs(tv.z - p.z) > 180) continue;
        list.push({ x: tv.x, z: tv.z, s: 2.3, y: this.city.groundHeightAt(tv.x, tv.z, 0), heading: tv.heading });
      }
      for (const rv of this.rivals.rivals) {
        if (!rv.active) continue;
        if (Math.abs(rv.x - p.x) > 260 || Math.abs(rv.z - p.z) > 260) continue;
        list.push({ x: rv.x, z: rv.z, s: rv.r * 1.35, y: rv.y, heading: rv.heading });
      }
      for (const h of this.director.helis) {
        if (h.active) list.push({ x: h.x, z: h.z, s: 5.5, y: this.city.groundHeightAt(h.x, h.z) });
      }
    }
    this.meshes.syncShadows(list);
  }
  private shadowScratch: { x: number; z: number; s: number; y: number; heading?: number }[] = [];

  // ------------------------------------------------------------------
  private gameOver(reason: 'WRECKED' | 'BUSTED' | 'ESCAPED!' | 'RAMPAGE COMPLETE'): void {
    if (this.mode === 'gameover') return;
    this.mode = 'gameover';
    this.goConfirmT = 1.2; // settle time before quick-restart is armed
    this.goAngle = Math.atan2(this.renderer.camera.position.x - this.player.x, this.renderer.camera.position.z - this.player.z);
    this.ui.hideBusted();
    this.ui.slowmoTint(false);
    this.ui.damageVignette(0);
    this.audio.music.setOverdrive(false);

    if (this.comboPts > 0 && this.comboMult > 0) {
      this.score += Math.round(this.comboPts * this.comboMult);
      this.comboPts = 0;
      this.comboMult = 0;
    }

    const finalTime = Math.max(0, this.time - this.penalties);
    const car = CAR_DEFS.find(c => c.id === this.player.carId) ?? CAR_DEFS[0];
    const modeName = GAME_MODES[this.gameMode].name;
    const rivalRank = this.rivals.raceMode ? this.rivals.getPlayerPosition(this.gps.remainingDist).pos : 0;
    const modeBonus = reason === 'ESCAPED!'
      ? (this.rivals.raceMode ? (rivalRank === 1 ? 8000 : 5200) : 4500)
      : reason === 'RAMPAGE COMPLETE' ? 1200 : 0;
    const repEarned = Math.round(
      this.score * 0.45 + this.kills * 40 + this.director.stats.breakers * 120
      + this.director.stats.evades * 150 + this.contractRep + modeBonus
    );

    const r = this.records;
    r.rep += repEarned;
    r.totalRep += repEarned;
    r.runs++;
    r.lastTime = finalTime;
    if (finalTime > r.bestTime) r.bestTime = finalTime;
    r.bestMaxPursuers = Math.max(r.bestMaxPursuers, this.director.stats.maxSimultaneous);
    r.bestKills = Math.max(r.bestKills, this.kills);
    r.bestNearMiss = Math.max(r.bestNearMiss, this.nearMiss);
    r.bestDistance = Math.max(r.bestDistance, this.player.distance);
    r.bestScore = Math.max(r.bestScore, this.score);
    r.bestCombo = Math.max(r.bestCombo, this.bestCombo);

    const d = new Date();
    const date = `${d.getMonth() + 1}/${d.getDate()}`;
    r.history.push({
      date, mode: modeName, carId: car.id,
      score: Math.round(this.score), time: finalTime,
      kills: this.kills, bestCombo: this.bestCombo, reason,
    });
    r.history.sort((a, b) => b.score - a.score);
    if (r.history.length > 10) r.history.length = 10;
    saveRecords(r);
    this.ui.setMenuBest(r);

    const stats = {
      time: this.time,
      maxPursuers: this.director.stats.maxSimultaneous,
      kills: this.kills,
      nearMiss: this.nearMiss,
      maxSpeed: this.player.maxSpeedSeen,
      distance: this.player.distance,
      driftMeters: this.player.driftMeters,
      penalties: this.penalties,
      finalTime,
      bestTime: r.bestTime,
      pitsSurvived: this.pitsSurvived,
      boxesEscaped: this.director.stats.boxesEscaped,
      routesLearned: this.director.stats.routesLearned,
      evades: this.director.stats.evades,
      breakers: this.director.stats.breakers,
      score: this.score,
      bestCombo: this.bestCombo,
      counterPits: this.counterPits,
      empCount: this.empCount,
      repEarned,
      totalRep: r.rep,
      carName: car.name,
      modeName,
      healthPct: Math.round((this.player.health / this.player.maxHealth) * 100),
      routeTrail: this.routeTrail.slice(),
    };

    if (this.goTimer !== null) clearTimeout(this.goTimer);
    this.goTimer = window.setTimeout(() => {
      this.goTimer = null;
      this.ui.showGameOver(reason, stats);
    }, 900);
  }

  restart(): void {
    this.startRun();
  }

  getVitals(): string {
    const p = this.player;
    let pit = 0, ram = 0, box = 0, chase = 0, inter = 0;
    for (const pol of this.director.police) {
      if (!pol.active || pol.state === 'GONE' || pol.state === 'WRECK') continue;
      if (pol.role === 'PIT') pit++;
      else if (pol.role === 'RAM') ram++;
      else if (pol.role === 'BOX') box++;
      else if (pol.role === 'INTERCEPT') inter++;
      else chase++;
    }
    return JSON.stringify({
      mode: this.mode,
      time: +this.time.toFixed(2),
      speed: +(p.speed * 3.6).toFixed(0),
      health: +p.health.toFixed(1),
      police: this.director.stats.activeCount,
      heat: this.director.heat,
      roles: { chase, inter, pit, ram, box },
      spin: +(p.spinT).toFixed(2),
      shredded: +(p.tireShredT).toFixed(1),
      fps: Math.round(1000 / Math.max(1, this.avgMs)),
    });
  }
}
