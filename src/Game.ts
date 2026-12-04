// NO ESCAPE: HEAT INFINITY - game orchestrator.
// Modes, camera, adrenaline system (slow-mo, trauma shake, flashes),
// busted/wrecked logic, escalation warnings, records, instant restart.

import * as THREE from 'three';
import { Renderer } from './gfx/Renderer';
import { City } from './world/City';
import { Effects } from './gfx/Effects';
import { VehicleMeshes } from './gfx/VehicleMeshes';
import { Minimap } from './gfx/Minimap';
import { PlayerCar } from './entities/PlayerCar';
import { Director } from './ai/Director';
import { Physics } from './physics/Physics';
import { Traffic } from './world/Traffic';
import { AudioEngine } from './audio/AudioEngine';
import { UI } from './ui/UI';
import { Input } from './core/Input';
import { loadSettings, saveSettings, loadRecords, saveRecords } from './core/Storage';
import {
  CAM_MODES, CAM_DEFS, HEAT_TIERS, PLAYER, PITCH,
  BUST_TIME, BUST_RADIUS, BUST_CARS, BUST_SPEED, RESET_PENALTY, HITSTOP, PIT,
  BREAKER, EVADE, type Settings,
} from './core/Config';
import { clamp, clamp01, damp, rand, fmtTime, dist, wrapAngle } from './utils/math';
import type { Records } from './types';

type Mode = 'boot' | 'menu' | 'playing' | 'paused' | 'gameover';

export class Game {
  renderer: Renderer;
  city: City;
  effects: Effects;
  meshes: VehicleMeshes;
  minimap: Minimap;
  player = new PlayerCar();
  director: Director;
  physics = new Physics();
  traffic = new Traffic();
  audio = new AudioEngine();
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
  pitsSurvived = 0;      // PITs taken and driven out of
  private hitStopT = 0;  // impact freeze (micro slow-mo)
  private fovPulse = 0;  // near-miss zoom pulse
  private menuAngle = 0;
  private goAngle = 0;
  // countdown before Enter/Space can restart the run (anti accidental skip)
  private goConfirmT = 0;

  // camera
  camModeIdx = 0;
  private camPos = new THREE.Vector3(0, 6, -14);
  private camLook = new THREE.Vector3();
  private trauma = 0;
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
    this.effects = new Effects(this.renderer.scene);
    this.meshes = new VehicleMeshes(this.renderer.scene);
    this.director = new Director(this.meshes, this.effects);
    this.minimap = new Minimap(document.getElementById('minimap') as HTMLCanvasElement);

    this.wireUI();
    this.input.attach();
    this.input.onAnyInput = () => this.audio.init();

    // place the hero car at the central intersection
    this.player.reset(0, 0, 0);
    this.traffic.reset(this.player);
    this.traffic.onUndercover = (x, z, h) => this.director.flipUndercover(x, z, h);

    this.audio.volumes = {
      music: this.settings.musicVol / 100,
      sfx: this.settings.sfxVol / 100,
      engine: this.settings.engineVol / 100,
    };
    this.ui.reflectSettings(this.settings);
    this.ui.showMinimap(this.settings.minimap);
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
        case 'records': this.ui.showPanel('records'); this.renderRecords(); break;
        case 'controls': this.ui.showPanel('controls'); break;
        case 'settings': this.ui.showPanel('settings'); break;
        case 'close-panel': this.audio.uiBack(); break;
        case 'resume': this.resume(); break;
        case 'restart': this.audio.uiSelect(); this.startRun(); break;
        case 'pause-settings': this.ui.showPauseSettings(); break;
        case 'quit': this.audio.uiBack(); this.toMenu(); break;
      }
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
      case 'quality': this.renderer.setQuality(s.quality); break;
      case 'adaptive': this.renderer.setAdaptive(s.adaptive); break;
      case 'musicVol': case 'sfxVol': case 'engineVol':
        this.audio.setVolumes(s.musicVol / 100, s.sfxVol / 100, s.engineVol / 100);
        break;
      case 'minimap': this.ui.showMinimap(s.minimap); break;
      case 'showFps': if (!s.showFps) this.ui.setFps(null); break;
    }
  }

  private renderRecords(): void {
    const r = this.records;
    const rows: [string, string, boolean][] = [
      ['BEST SURVIVAL', r.bestTime > 0 ? fmtTime(r.bestTime) + 's' : '---', true],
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
  }

  // ------------------------------------------------------------------
  resize(): void {
    this.renderer.resize(window.innerWidth, window.innerHeight);
  }

  // ------------------------------------------------------------------
  startRun(): void {
    // full state reset (no page reload)
    this.mode = 'playing';
    this.time = 0;
    this.penalties = 0;
    this.kills = 0;
    this.nearMiss = 0;
    this.bustT = 0;
    this.trauma = 0;
    this.timeScale = 1;
    this.slowmoT = 0;
    this.slowmoCd = 0;
    this.warned100 = false;
    this.surroundedCd = 0;
    this.critCd = 0;
    this.noWayOutCd = 0;
    this.lastHeatTier = 0;
    this.driftToastStage = 0;
    this.pitsSurvived = 0;
    this.hitStopT = 0;
    this.fovPulse = 0;
    this.physics.events.length = 0;

    this.player.reset(0, 0, 0);
    this.director.reset();
    this.traffic.reset(this.player);
    this.effects.clear();
    this.ui.hideAll();
    this.ui.hideDispatch();
    this.ui.showHUD();
    this.ui.showMinimap(this.settings.minimap);
    this.ui.hideHint();
    this.ui.lastHeatStars = -1;
    this.ui.warning('THEY ARE COMING.', 'SURVIVE.', false, true);
    this.audio.init();
    this.audio.musicTier(0);
    this.audio.duckMusic();

    // snap the camera behind the car
    const f = CAM_DEFS.CHASE;
    this.camPos.set(this.player.x, f.height, this.player.z - f.dist);
    this.camLook.set(this.player.x, 1, this.player.z + f.look);
  }

  toMenu(): void {
    this.mode = 'menu';
    this.director.reset();
    this.effects.clear();
    this.player.reset(0, 0, 0);
    this.traffic.reset(this.player);
    this.director.spawnPatrols(this.city, 12, this.player);
    this.ui.hideAll();
    this.ui.hideDispatch();
    this.ui.showMenu();
    this.ui.setMenuBest(this.records);
    this.ui.hidePanels();
    this.audio.musicTier(0);
  }

  resume(): void {
    if (this.mode !== 'paused') return;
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

    // hit-stop: a brief near-freeze on heavy impacts (readable, weighty)
    const hitScale = this.hitStopT > 0 ? HITSTOP.scale : 1;
    if (this.hitStopT > 0) this.hitStopT -= dtRaw;

    // slow motion scaling
    const targetScale = this.slowmoT > 0 ? 0.42 : 1;
    this.timeScale = damp(this.timeScale, targetScale * hitScale, 14, dtRaw);
    if (this.slowmoT > 0) this.slowmoT -= dtRaw;
    this.slowmoCd = Math.max(0, this.slowmoCd - dtRaw);
    const dt = dtRaw * this.timeScale;

    switch (this.mode) {
      case 'boot': this.renderer.render(); break;
      case 'menu': this.updateMenu(dtRaw); break;
      case 'playing': this.updatePlaying(dt, dtRaw); break;
      case 'paused': break;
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

    // ambient patrols + traffic
    this.director.update(dt, this.player, 0, this.city, 0, false);
    this.traffic.update(dt, this.player, this.director.police, false, this.city, this.effects, this.physics.events);
    this.syncVisuals(dt, 0, false);
    this.effects.update(dt, performance.now() / 1000);
    this.city.update(performance.now() / 1000, this.settings.reducedFlash,
      this.camPos.x, this.camPos.z);
    this.audio.update(dt, this.player, this.director.police, this.director.helis,
      this.camPos.x, this.camPos.y, this.camPos.z, false, false);
    this.renderer.render();
  }

  // ------------------------------------------------------------------
  private updatePlaying(dt: number, dtRaw: number): void {
    const inp = this.input;

    if (inp.pausePressed()) { this.pause(); return; }
    if (inp.cameraPressed()) {
      this.camModeIdx = (this.camModeIdx + 1) % CAM_MODES.length;
      this.audio.uiSelect();
      this.ui.toast('CAMERA: ' + CAM_MODES[this.camModeIdx]);
    }
    if (inp.resetPressed()) this.resetVehicle();

    // player input
    const p = this.player;
    p.inThrottle = inp.throttle;
    p.inBrake = inp.brake;
    p.inSteer = clamp(inp.steer, -1, 1);
    p.inHandbrake = inp.handbrake;
    p.inNitro = inp.nitro;

    this.time += dt;

    p.update(dt, {
      groundHeightAt: (x, z) => this.city.groundHeightAt(x, z),
      isOnRoad: (x, z) => this.city.graph.isOnRoad(x, z),
    });

    // director + physics + traffic
    this.director.update(dt, p, this.time, this.city, this.settings.density, true);
    this.physics.step(dt, p, this.director.police, this.city, this.effects, this.slowmoT > 0);
    this.traffic.update(dt, p, this.director.police, true, this.city, this.effects, this.physics.events);

    this.processEvents();
    this.processDirectorEvents();

    // wreck any dead police
    for (const pol of this.director.police) {
      if (pol.active && pol.state !== 'WRECK' && pol.state !== 'GONE' && pol.health <= 0) {
        const byPlayer = dist(pol.x, pol.z, p.x, p.z) < 9;
        this.director.wreck(pol, byPlayer, this.effects);
      }
    }

    // player wrecked?
    if (p.wrecked) {
      this.effects.explosion(p.x, 0.8, p.z, true);
      this.audio.wreckBoom();
      this.gameOver('WRECKED');
      return;
    }

    // busted logic
    this.updateBusted(dt);

    // jump / land feedback
    if (p.airborne && !this.prevAirborne && p.vy > 3) {
      this.trauma = Math.min(1, this.trauma + 0.18);
      this.ui.toast('AIRBORNE');
      this.audio.nitroWhoosh();
    }
    if (!p.airborne && this.prevAirborne && p.landedHard) {
      p.applyDamage(4);
      this.trauma = Math.min(1, this.trauma + 0.3);
      this.audio.landHard();
      this.effects.spawnSmoke(p.x, 0.4, p.z, 4);
    }
    this.prevAirborne = p.airborne;

    // nitro start
    if (p.nitroActive && !this.prevNitro) {
      this.audio.nitroWhoosh();
      this.trauma = Math.min(1, this.trauma + 0.12);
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

    // ---- nitro afterburner trail ----
    if (p.nitroActive && this.effects.streaksEnabled) {
      const fx = Math.sin(p.heading), fz = Math.cos(p.heading);
      const lx = fz, lz = -fx;
      for (const s of [-0.58, 0.58]) {
        this.effects.spawnStreak(
          p.x - fx * 2.7 + lx * s, 0.34, p.z - fz * 2.7 + lz * s,
          -p.vx * 0.42, 0, -p.vz * 0.42, 0.38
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
        if (Math.random() < 0.5) this.effects.spawnSmoke(pol.x, 1.0, pol.z, 1, false, 0.15);
      }
      this.traffic.smokeNear(p.x, p.z, this.effects);
    }

    // engine smoke when damaged
    if (p.health < 45) {
      const fx = Math.sin(p.heading), fz = Math.cos(p.heading);
      if (Math.random() < (p.health < 25 ? 0.5 : 0.22)) {
        this.effects.spawnSmoke(p.x + fx * 1.8, 0.9, p.z + fz * 1.8, 1, p.health < 25);
      }
    }

    this.updateWarnings();
    this.updateSlowmoTriggers();
    this.updateCamera(dtRaw, p);
    this.updateAudioTier();

    // visuals
    this.syncVisuals(dt, this.time, true);
    this.effects.update(dtRaw, performance.now() / 1000);
    this.city.update(performance.now() / 1000, this.settings.reducedFlash,
      this.renderer.camera.position.x, this.renderer.camera.position.z);
    this.audio.update(dtRaw, p, this.director.police, this.director.helis,
      this.renderer.camera.position.x, this.renderer.camera.position.y, this.renderer.camera.position.z,
      false, this.timeScale < 0.9);
    this.ui.slowmoTint(this.timeScale < 0.9);

    // HUD (20 Hz) + minimap (30 Hz)
    this.hudT -= dtRaw;
    if (this.hudT <= 0) {
      this.hudT = 0.05;
      this.ui.updateHUD({
        time: Math.max(0, this.time - this.penalties),
        best: this.records.bestTime,
        dist: p.distance,
        count: this.director.stats.activeCount,
        kills: this.kills,
        nearMiss: this.nearMiss,
        heat: this.director.heat,
        heatName: this.director.heatName,
        speed: p.speed * 3.6,
        gear: p.gear,
        health: p.health,
        nitro: p.nitro,
        evade: this.director.evadeProgress,
      });
      // drift angle meter
      this.ui.driftMeter(
        Math.round(Math.abs(p.driftAngle) * 57.2958),
        p.drifting && p.speed > 10,
        clamp01(Math.abs(p.driftAngle) / 0.7)
      );
    }
    this.mapT -= dtRaw;
    if (this.mapT <= 0 && this.settings.minimap) {
      this.mapT = 0.033;
      this.minimap.draw(p.x, p.z, p.heading, this.director.police,
        this.director.helis.find(h => h.active) ?? null, this.director.drones,
        this.traffic.list, performance.now() / 1000);
    }

    // threat arrows + intercept vectors: read the trap forming
    this.updateThreats(p);

    this.ui.damageVignette(clamp01((45 - p.health) / 45) * 0.8);

    this.renderer.render();
  }

  // ------------------------------------------------------------------
  // threat arrows: screen-edge indicators for tactical units (interceptors,
  // PIT teams, rammers, walls) so the player can read the trap forming
  // ------------------------------------------------------------------
  private threatScratch: { x: number; y: number; angle: number; kind: string; label: string; d: number; marker: boolean }[] = [];
  private tmpV = new THREE.Vector3();

  private updateThreats(p: PlayerCar): void {
    const cam = this.renderer.camera;
    const W = window.innerWidth, H = window.innerHeight;
    const list = this.threatScratch;
    list.length = 0;
    // nearest 6 tactical units
    const cands = this.director.police
      .filter(q => q.active && q.state === 'DRIVE' && !q.hidden
        && (q.role === 'INTERCEPT' || q.role === 'PIT' || q.role === 'RAM'
          || q.role === 'ROLLBLOCK' || q.role === 'BOX')
        && dist(q.x, q.z, p.x, p.z) < 330)
      .sort((a, b) => dist(a.x, a.z, p.x, p.z) - dist(b.x, b.z, p.x, p.z))
      .slice(0, 6);
    for (const q of cands) {
      const d = dist(q.x, q.z, p.x, p.z);
      // camera-space depth (positive z = behind the camera)
      this.tmpV.set(q.x, 1.1, q.z);
      const cz = this.tmpV.clone().applyMatrix4(cam.matrixWorldInverse).z;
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
      const kind = q.role === 'PIT' ? 'PIT'
        : q.role === 'RAM' ? 'RAM'
        : q.role === 'ROLLBLOCK' ? 'WALL'
        : q.role === 'BOX' ? 'BOX'
        : 'INTERCEPT';
      list.push({ x: px, y: py, angle, kind, label: kind, d, marker });
    }
    this.ui.updateThreats(list);
  }

  private updateGameOver(dtRaw: number): void {
    // quick restart: ENTER / SPACE / gamepad A once the screen has settled
    // (spec: restart within 2 seconds, no page refresh)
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

    // the swarm keeps circling the wreck + the city keeps moving
    this.director.update(dtRaw, this.player, this.time, this.city, this.settings.density, false);
    this.traffic.update(dtRaw, this.player, this.director.police, false, this.city, this.effects, this.physics.events);
    this.physics.events.length = 0;
    this.syncVisuals(dtRaw, this.time, false);
    this.effects.update(dtRaw, performance.now() / 1000);
    this.city.update(performance.now() / 1000, this.settings.reducedFlash,
      this.camPos.x, this.camPos.z);
    this.audio.update(dtRaw, this.player, this.director.police, this.director.helis,
      this.camPos.x, this.camPos.y, this.camPos.z, false, false);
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
            this.trauma = Math.min(1, this.trauma + e.impact * 0.012);
            if (e.player && e.impact > 14) this.ui.redFlash(0.18);
            // hit-stop: the frame lands heavier than the sum of its particles
            if (e.player && e.impact > HITSTOP.threshold) this.hitStopT = HITSTOP.duration;
          }
          break;
        case 'pit': {
          // they got us — the spin is on, the save is on the driver
          this.trauma = Math.min(1, this.trauma + 0.55);
          this.triggerSlowmo(0.55, 3.2);
          this.audio.crash(Math.max(10, e.impact));
          this.audio.warnKlaxon();
          this.ui.redFlash(0.3);
          this.ui.warning('PIT MANEUVER', 'STEER INTO THE SLIDE. DO NOT LIFT.', false, true);
          this.ui.toast('PIT DETECTED — COUNTER-STEER', 'bad');
          this.effects.spawnSpark(e.x, 0.7, e.z, 30, 4, 8);
          this.hitStopT = HITSTOP.duration;
          this.pitsSurvived++;
          break;
        }
        case 'wreck':
          if (e.byPlayer) {
            this.kills++;
            this.player.nitro = Math.min(PLAYER.nitroMax, this.player.nitro + PLAYER.wreckNitro);
            this.ui.toast('PURSUER DISABLED  +NITRO', 'gold');
          }
          this.audio.wreckBoom();
          break;
        case 'barrier':
          this.audio.barrierBreak();
          this.trauma = Math.min(1, this.trauma + 0.06);
          break;
        case 'breaker': {
          // pursuit breaker: area-of-effect takedown of the swarm behind it
          const n = this.director.breakerBlast(e.x, e.z);
          this.kills += n;
          this.trauma = Math.min(1, this.trauma + 0.4);
          this.triggerSlowmo(0.5, 2.6);
          this.audio.wreckBoom();
          this.audio.barrierBreak();
          this.effects.spawnFlash(e.x, 3, e.z, 16);
          this.effects.spawnDebris(e.x, 2, e.z, 16, 10);
          this.effects.spawnSpark(e.x, 1.2, e.z, 40, 5, 12);
          this.hitStopT = HITSTOP.duration;
          this.player.nitro = Math.min(PLAYER.nitroMax,
            this.player.nitro + BREAKER.nitro + n * PLAYER.wreckNitro);
          if (n > 1) this.ui.toast(`PURSUIT BREAKER — ${n} UNITS DOWN  +NITRO`, 'gold');
          else if (n === 1) this.ui.toast('PURSUIT BREAKER — 1 UNIT DOWN  +NITRO', 'gold');
          else this.ui.toast('PURSUIT BREAKER — NOTHING CAUGHT UNDER IT', 'bad');
          break;
        }
        case 'nearmiss': {
          this.nearMiss++;
          this.player.nitro = Math.min(PLAYER.nitroMax, this.player.nitro + PLAYER.nearMissNitro);
          this.trauma = Math.min(1, this.trauma + 0.05);
          this.fovPulse = 5.5; // in-your-face zoom pulse
          if (e.impact > 42) this.triggerSlowmo(0.4, 0.35);
          if (this.nearMiss % 5 === 0) this.ui.toast(`${this.nearMiss} NEAR MISSES  +NITRO`);
          break;
        }
        case 'dronehit':
          this.audio.droneBoom();
          this.ui.redFlash(0.3);
          this.trauma = Math.min(1, this.trauma + 0.3);
          this.hitStopT = HITSTOP.duration;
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
        case 'wreck':
          if (e.byPlayer) {
            this.kills++;
            this.player.nitro = Math.min(PLAYER.nitroMax, this.player.nitro + PLAYER.wreckNitro);
            this.ui.toast('PURSUER DISABLED  +NITRO', 'gold');
          }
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
          this.trauma = Math.min(1, this.trauma + 0.45);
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
          // NFS cooldown banked: the field lost the runner — reward + grace
          this.player.health = Math.min(100, this.player.health + EVADE.heal);
          this.player.nitro = PLAYER.nitroMax;
          this.ui.warning('EVADED — COOLDOWN BANKED',
            'HULL PATCHED. NITRO FULL. THEY ARE COMING BACK ANGRIER.', true, true);
          this.ui.toast('EVADED — PATCHED AND REFUELED', 'gold');
          this.audio.warnKlaxon();
          this.triggerSlowmo(0.6, 1.6);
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
          this.ui.warning('THEY ARE HOLDING THE PERIMETER', 'BREAK THE CORDON BEFORE THEY CLOSE IT', false, true);
          this.audio.warnKlaxon();
          break;
        case 'dronehit':
          this.audio.droneBoom();
          this.ui.redFlash(0.3);
          this.trauma = Math.min(1, this.trauma + 0.3);
          this.hitStopT = HITSTOP.duration;
          break;
      }
    }
    evs.length = 0;
  }

  private triggerSlowmo(duration: number, cooldown: number): void {
    if (this.slowmoCd > 0) return;
    this.slowmoT = duration;
    this.slowmoCd = duration + cooldown;
  }

  private updateSlowmoTriggers(): void {
    // heavy wall impacts also trigger slow-mo
    for (const e of this.physics.events) {
      if (e.t === 'crash' && e.player && e.impact > 24) {
        this.triggerSlowmo(0.45, 5);
        this.ui.warning('CRITICAL IMPACT', 'HULL INTEGRITY FAILING', false);
      }
    }
  }

  // ------------------------------------------------------------------
  private updateBusted(dt: number): void {
    const p = this.player;
    let near = 0;
    for (const pol of this.director.police) {
      if (!pol.active || pol.state === 'WRECK' || pol.state === 'GONE' || pol.hidden) continue;
      if (dist(pol.x, pol.z, p.x, p.z) < BUST_RADIUS) near++;
    }
    const busting = p.speed < BUST_SPEED && near >= BUST_CARS && !p.airborne;
    if (busting) this.bustT += dt;
    else this.bustT = Math.max(0, this.bustT - dt * 1.8);

    if (this.bustT > 0.1) {
      this.ui.showBusted();
      this.ui.bustedProgress(this.bustT / BUST_TIME);
      if (this.bustT >= BUST_TIME) {
        this.gameOver('BUSTED');
      }
    } else {
      this.ui.hideBusted();
    }

    // surrounded warning
    this.surroundedCd -= dt;
    if (near >= 8 && p.speed < 16 && this.surroundedCd <= 0) {
      this.surroundedCd = 14;
      this.ui.warning('YOU ARE SURROUNDED', 'NO CLEAN EXIT VECTOR', false, true);
      this.audio.warnKlaxon();
    }
  }

  private updateWarnings(): void {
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

    this.critCd -= 0.05;
    if (p.health < 25 && this.critCd <= 0) {
      this.critCd = 16;
      this.ui.warning('HULL CRITICAL', 'ENGINE SPUTTERING', false);
      this.audio.warnKlaxon();
    }

    this.noWayOutCd -= 0.05;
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

    // ---- drift camera: blend the chase axis from car heading toward the
    // velocity vector while sliding, so the car visibly crosses the frame
    const driftW = clamp01(Math.abs(p.driftAngle) / 0.5);
    let camYaw = p.heading;
    if (p.speed > 10) {
      const velYaw = Math.atan2(p.vx, p.vz);
      camYaw = p.heading + wrapAngle(velYaw - p.heading) * driftW * 0.8;
    }
    const fx = Math.sin(camYaw), fz = Math.cos(camYaw);
    const lx = fz, lz = -fx;

    // target position
    const driftOffset = clamp(p.vL * 0.08, -1.4, 1.4);
    const speedPull = clamp(p.speed / 60, 0, 1) * 1.8;
    const tx = p.x - fx * (def.dist + speedPull) + lx * driftOffset;
    const tz = p.z - fz * (def.dist + speedPull) + lz * driftOffset;
    // sink slightly into the drift for drama
    const driftSink = driftW * 0.55;
    const ty = (p.y * 0.6) + def.height - driftSink
      + (this.camModeIdx === 3 ? 0 : clamp(p.speed * 0.012, 0, 1.4));

    const lam = CAM_MODES[this.camModeIdx] === 'HOOD' ? 22 : 7.5;
    this.camPos.x = damp(this.camPos.x, tx, lam, dtRaw);
    this.camPos.y = damp(this.camPos.y, ty, lam, dtRaw);
    this.camPos.z = damp(this.camPos.z, tz, lam, dtRaw);

    // shake (trauma system) — drifts add their own rumble
    this.trauma = Math.max(0, this.trauma - dtRaw * 1.35);
    const rumble = clamp(p.speed / 66, 0, 1) * 0.06 + driftW * 0.05;
    const shakeAmp = (this.trauma * this.trauma + rumble) * (this.settings.shake / 100) * def.shakeMul;
    const t = performance.now() / 1000;
    const sx = Math.sin(t * 61) * shakeAmp * 0.9;
    const sy = Math.sin(t * 53 + 1.7) * shakeAmp * 0.7;
    const sr = Math.sin(t * 47 + 0.5) * shakeAmp * 0.5;

    cam.position.set(this.camPos.x + sx, this.camPos.y + sy, this.camPos.z);
    const lookAhead = def.look;
    this.camLook.set(
      p.x + fx * lookAhead + p.vx * 0.12,
      p.y + 1.1 - driftSink * 0.5,
      p.z + fz * lookAhead + p.vz * 0.12
    );
    cam.lookAt(this.camLook);
    // dutch tilt while sliding (classic drift shot)
    cam.rotation.z += sr - driftW * 0.045;

    // FOV: speed + nitro + drift + near-miss pulse
    this.fovPulse = damp(this.fovPulse, 0, 7, dtRaw);
    const targetFov = def.fov + clamp(p.speed / 66, 0, 1) * 20 + (p.nitroActive ? 9 : 0) + driftW * 5 + this.fovPulse;
    this.fov = damp(this.fov, targetFov, 5, dtRaw);
    if (Math.abs(cam.fov - this.fov) > 0.05) {
      cam.fov = this.fov;
      cam.updateProjectionMatrix();
    }

    // post fx: aberration driven by speed & drift
    this.renderer.setPostFX(t, clamp(p.speed / 66, 0, 1), driftW);

    // speed streaks
    if (p.speed > 30 && this.effects.streaksEnabled) {
      const n = Math.floor((p.speed - 30) / 12) + 1;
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
    const driftN = clamp01(Math.abs(p.driftAngle) / 0.6);
    this.meshes.syncPlayer(
      p.x, p.y, p.z, p.heading, p.roll, p.pitch,
      p.wheelSpin, p.steerAngle,
      p.inBrake > 0 && p.vF > 1, p.nitroActive, time, driftN
    );
    this.meshes.syncPolice(this.director.police, time, this.settings.reducedFlash, p.x, p.z);
    this.meshes.syncTraffic(this.traffic.list, p.x, p.z, Math.max(0.008, Math.min(0.05, dt)));
    this.meshes.syncHeli(this.director.helis.find(h => h.active) ?? null, time, this.settings.reducedFlash);
    this.meshes.syncDrones(this.director.drones);

    // blob shadows
    const list = this.shadowScratch;
    list.length = 0;
    if (this.settings.quality >= 1) {
      list.push({ x: p.x, z: p.z, s: 2.6 });
      for (const pol of this.director.police) {
        if (!pol.active || pol.state === 'GONE' || pol.hidden) continue;
        if (Math.abs(pol.x - p.x) > 220 || Math.abs(pol.z - p.z) > 220) continue;
        list.push({ x: pol.x, z: pol.z, s: pol.r * 1.35 });
      }
      for (const h of this.director.helis) {
        if (h.active) list.push({ x: h.x, z: h.z, s: 5.5 });
      }
    }
    this.meshes.syncShadows(list);
  }
  private shadowScratch: { x: number; z: number; s: number }[] = [];

  // ------------------------------------------------------------------
  private gameOver(reason: 'WRECKED' | 'BUSTED'): void {
    if (this.mode === 'gameover') return;
    this.mode = 'gameover';
    this.goConfirmT = 1.2; // settle time before quick-restart is armed
    this.goAngle = Math.atan2(this.renderer.camera.position.x - this.player.x, this.renderer.camera.position.z - this.player.z);
    this.ui.hideBusted();
    this.ui.slowmoTint(false);
    this.ui.damageVignette(0);

    const finalTime = Math.max(0, this.time - this.penalties);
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
      bestTime: this.records.bestTime,
      pitsSurvived: this.pitsSurvived,
      boxesEscaped: this.director.stats.boxesEscaped,
      routesLearned: this.director.stats.routesLearned,
      evades: this.director.stats.evades,
      breakers: this.director.stats.breakers,
    };

    // records
    const r = this.records;
    r.runs++;
    r.lastTime = finalTime;
    if (finalTime > r.bestTime) r.bestTime = finalTime;
    r.bestMaxPursuers = Math.max(r.bestMaxPursuers, stats.maxPursuers);
    r.bestKills = Math.max(r.bestKills, stats.kills);
    r.bestNearMiss = Math.max(r.bestNearMiss, stats.nearMiss);
    r.bestDistance = Math.max(r.bestDistance, stats.distance);
    saveRecords(r);
    this.ui.setMenuBest(r);

    setTimeout(() => {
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
