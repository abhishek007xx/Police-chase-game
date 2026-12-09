// UI: HUD updates, warnings, toasts, busted meter, menu, panels,
// settings wiring, pause & game-over screens.

import {
  CAM_MODES, CAR_DEFS, PAINT_PRESETS, NEON_PRESETS, FLAME_PRESETS, GAME_MODES, EXTENT,
  TUNING_PARTS, TUNING_COSTS, TUNING_MAX_LEVEL,
  type Settings, type GameModeId,
} from '../core/Config';
import { CITY_START, CITY_DESTINATION, DISTRICTS, riverCenterX, riverHalfWidth } from '../world/Districts';
import { fmtTime, clamp01 } from '../utils/math';
import type { Records, ActiveContract, RunRecord, TuningPartId } from '../types';

export interface GoStats {
  time: number; maxPursuers: number; kills: number; nearMiss: number;
  maxSpeed: number; distance: number; penalties: number; finalTime: number;
  bestTime: number; driftMeters: number;
  pitsSurvived: number; boxesEscaped: number; routesLearned: number;
  evades: number; breakers: number;
  score: number; bestCombo: number; counterPits: number; empCount: number;
  repEarned: number; totalRep: number; carName: string; modeName: string;
  healthPct?: number;
  routeTrail?: { x: number; z: number }[];
}

export class UI {
  private el: Record<string, HTMLElement> = {};
  private warnings: HTMLDivElement[] = [];
  private warnCooldown = 0;
  lastHeatStars = 0;

  // threat arrows: pooled screen-edge indicators for tactical units
  private threatEls: HTMLDivElement[] = [];
  private threatLabels: HTMLDivElement[] = [];
  private threatArrows: HTMLDivElement[] = [];

  onAction: ((action: string) => void) | null = null;
  onSettingChanged: ((key: string, value: number | boolean) => void) | null = null;
  onModeChange: ((mode: GameModeId) => void) | null = null;
  onSelectCar: ((id: string) => void) | null = null;
  onUnlockCar: ((id: string) => void) | null = null;
  onUpgradePart: ((part: TuningPartId) => void) | null = null;
  onCustomChange: ((kind: 'paint' | 'neon' | 'flame', idx: number) => void) | null = null;

  constructor() {
    const ids = [
      'loading', 'loading-fill', 'loading-text',
      'menu', 'menu-best', 'menu-rep', 'menu-nav', 'mode-selector', 'mode-desc',
      'panel-garage', 'garage-rep', 'garage-tuning', 'garage-cars', 'garage-paints', 'garage-neons', 'garage-flames',
      'panel-records', 'panel-controls', 'panel-settings', 'records-body', 'records-history',
      'hud', 'hud-time', 'hud-best', 'hud-score', 'hud-combo-mini', 'hud-dist', 'hud-gate-dist', 'hud-pos-row', 'hud-pos', 'hud-contracts', 'hud-mode-badge',
      'hud-count', 'hud-kills', 'hud-nearmiss',
      'hud-heat-stars', 'hud-heat-name', 'hud-speed', 'hud-gear', 'speedo', 'rpm-fill', 'hud-slipstream',
      'hud-drift', 'hud-drift-val', 'hud-drift-fill', 'drift-boost-lbl', 'drift-boost-fill',
      'bar-health', 'hud-hp-pct', 'bar-nitro', 'bar-overdrive', 'overdrive-tag', 'hud-revivals', 'hud-emp', 'hud-shred',
      'hud-combo', 'combo-mult', 'combo-pts', 'combo-action', 'combo-fill',
      'hud-district', 'district-name',
      'minimap', 'fps', 'busted', 'busted-arc',
      'evade-row', 'bar-evade',
      'warnings', 'toasts', 'hud-hint', 'dispatch', 'dispatch-text',
      'pause', 'pause-time',
      'gameover', 'go-reason', 'go-sub', 'go-rank', 'go-route-map', 'go-newbest', 'go-rep', 'go-time', 'go-grid', 'go-retry', 'go-menu',
      'fatal', 'fatal-msg',
      'fx-flash', 'fx-damage', 'fx-slowmo',
      'set-quality', 'set-adaptive', 'set-density', 'set-shake', 'set-flash',
      'set-music', 'set-sfx', 'set-engine', 'set-minimap', 'set-maprot', 'set-fps',
      'val-shake', 'val-music', 'val-sfx', 'val-engine',
    ];
    for (const id of ids) {
      this.el[id] = document.getElementById(id)!;
    }
    this.bindMenu();
    this.bindSettings();
    this.buildThreats();
  }

  // ================= threat arrows =================
  private buildThreats(): void {
    const box = document.getElementById('threats');
    if (!box) return;
    for (let i = 0; i < 6; i++) {
      const t = document.createElement('div');
      t.className = 'threat';
      t.style.display = 'none';
      const arrow = document.createElement('div');
      arrow.className = 't-arrow';
      const label = document.createElement('div');
      label.className = 't-label';
      t.appendChild(arrow);
      t.appendChild(label);
      box.appendChild(t);
      this.threatEls.push(t);
      this.threatArrows.push(arrow);
      this.threatLabels.push(label);
    }
  }

  updateThreats(list: { x: number; y: number; angle: number; kind: string; label: string; d: number; marker?: boolean }[]): void {
    // Only show unlabeled Gauntlet checkpoint chevron — zero road text clutter!
    const filtered = list.filter(t => t.kind === 'CHECKPOINT');
    for (let i = 0; i < this.threatEls.length; i++) {
      const el = this.threatEls[i];
      if (i >= filtered.length) {
        if (el.style.display !== 'none') el.style.display = 'none';
        continue;
      }
      const t = filtered[i];
      el.style.display = 'block';
      el.dataset.kind = t.kind;
      el.classList.toggle('marker', t.marker === true);
      el.style.transform = `translate(${t.x.toFixed(1)}px, ${t.y.toFixed(1)}px)`;
      this.threatArrows[i].style.transform = `rotate(${t.angle.toFixed(3)}rad)`;
      this.threatLabels[i].textContent = '';
      el.style.opacity = '0.9';
    }
  }

  // ================= menu =================
  private bindMenu(): void {
    document.querySelectorAll('[data-action]').forEach(b => {
      b.addEventListener('click', () => {
        const a = (b as HTMLElement).dataset.action!;
        if (this.onAction) this.onAction(a);
      });
      b.addEventListener('mouseenter', () => this.uiMove());
    });
    document.querySelectorAll('[data-close]').forEach(b => {
      b.addEventListener('click', () => {
        this.hidePanels();
        if (this.onAction) this.onAction('close-panel');
      });
    });
    this.el['go-retry'].addEventListener('click', () => { this.uiSelect(); if (this.onAction) this.onAction('start'); });
    this.el['go-menu'].addEventListener('click', () => { this.uiSelect(); if (this.onAction) this.onAction('quit'); });

    this.el['mode-selector'].querySelectorAll('button').forEach(b => {
      b.addEventListener('click', () => {
        const m = (b as HTMLElement).dataset.mode as GameModeId;
        this.setMode(m);
        this.uiSelect();
        if (this.onModeChange) this.onModeChange(m);
      });
    });
  }

  setMode(m: GameModeId): void {
    this.el['mode-selector'].querySelectorAll('button').forEach(b => {
      b.classList.toggle('on', (b as HTMLElement).dataset.mode === m);
    });
    this.el['mode-desc'].textContent = GAME_MODES[m].sub;
  }

  uiMove: () => void = () => {};
  uiSelect: () => void = () => {};

  private bindSettings(): void {
    const seg = (id: string, key: string, parse: (v: string) => number | boolean) => {
      const el = this.el[id];
      el.querySelectorAll('button').forEach(b => {
        b.addEventListener('click', () => {
          const raw = (b as HTMLElement).dataset.v!;
          this.setSeg(id, raw);
          const v = parse(raw);
          if (this.onSettingChanged) this.onSettingChanged(key, v);
          this.uiSelect();
        });
      });
    };
    seg('set-quality', 'quality', Number);
    seg('set-adaptive', 'adaptive', v => v === '1');
    seg('set-density', 'density', Number);
    seg('set-flash', 'reducedFlash', v => v === '1');
    seg('set-minimap', 'minimap', v => v === '1');
    seg('set-maprot', 'minimapRotate', v => v === '1');
    seg('set-fps', 'showFps', v => v === '1');

    const slider = (id: string, key: string, valId: string) => {
      const el = this.el[id] as HTMLInputElement;
      el.addEventListener('input', () => {
        const v = Number(el.value);
        this.el[valId].textContent = v + '%';
        if (this.onSettingChanged) this.onSettingChanged(key, v);
      });
      el.addEventListener('change', () => this.uiSelect());
    };
    slider('set-shake', 'shake', 'val-shake');
    slider('set-music', 'musicVol', 'val-music');
    slider('set-sfx', 'sfxVol', 'val-sfx');
    slider('set-engine', 'engineVol', 'val-engine');
  }

  reflectSettings(s: Settings): void {
    this.setSeg('set-quality', String(s.quality));
    this.setSeg('set-adaptive', s.adaptive ? '1' : '0');
    this.setSeg('set-density', String(s.density));
    this.setSeg('set-flash', s.reducedFlash ? '1' : '0');
    this.setSeg('set-minimap', s.minimap ? '1' : '0');
    this.setSeg('set-maprot', s.minimapRotate ? '1' : '0');
    this.setSeg('set-fps', s.showFps ? '1' : '0');
    (this.el['set-shake'] as HTMLInputElement).value = String(s.shake);
    this.el['val-shake'].textContent = s.shake + '%';
    (this.el['set-music'] as HTMLInputElement).value = String(s.musicVol);
    this.el['val-music'].textContent = s.musicVol + '%';
    (this.el['set-sfx'] as HTMLInputElement).value = String(s.sfxVol);
    this.el['val-sfx'].textContent = s.sfxVol + '%';
    (this.el['set-engine'] as HTMLInputElement).value = String(s.engineVol);
    this.el['val-engine'].textContent = s.engineVol + '%';
  }

  private setSeg(id: string, v: string): void {
    this.el[id].querySelectorAll('button').forEach(b => {
      const on = (b as HTMLElement).dataset.v === v;
      b.classList.toggle('on', on);
    });
  }

  loadingProgress(p: number, text: string): void {
    (this.el['loading-fill'] as HTMLElement).style.transform = `scaleX(${p})`;
    this.el['loading-text'].textContent = text;
  }

  hideLoading(): void {
    this.el['loading'].classList.add('hidden');
  }

  showMenu(): void {
    this.hideAll();
    this.el['menu'].classList.remove('hidden');
  }

  hidePanels(): void {
    this.el['panel-garage'].classList.add('hidden');
    this.el['panel-records'].classList.add('hidden');
    this.el['panel-controls'].classList.add('hidden');
    this.el['panel-settings'].classList.add('hidden');
  }

  showPanel(name: 'garage' | 'records' | 'controls' | 'settings'): void {
    this.hidePanels();
    const key = name === 'garage' ? 'panel-garage' : name === 'records' ? 'panel-records' : name === 'controls' ? 'panel-controls' : 'panel-settings';
    this.el[key].classList.remove('hidden');
  }

  /** true while a menu panel (garage/records/controls/settings) is on screen */
  isPanelOpen(): boolean {
    return !this.el['panel-garage'].classList.contains('hidden')
      || !this.el['panel-records'].classList.contains('hidden')
      || !this.el['panel-controls'].classList.contains('hidden')
      || !this.el['panel-settings'].classList.contains('hidden');
  }

  setMenuBest(r: Records): void {
    const car = CAR_DEFS.find(c => c.id === r.selectedCar) ?? CAR_DEFS[0];
    this.el['menu-rep'].textContent = `${car.name}  ·  ${Math.round(r.rep).toLocaleString()} REP`;
    this.el['menu-best'].textContent = r.bestTime > 0
      ? `BEST SURVIVAL: ${fmtTime(r.bestTime)}s  |  RUNS: ${r.runs}`
      : 'NO SURVIVAL DATA ON RECORD';
  }

  renderGarage(r: Records): void {
    this.el['garage-rep'].textContent = `${Math.round(r.rep).toLocaleString()} REP`;

    // ---- Performance Tuning Shop (5 real parts, Lv 0..5) ----
    const tuneBox = this.el['garage-tuning'];
    if (tuneBox) {
      tuneBox.innerHTML = '';
      for (const part of TUNING_PARTS) {
        const lv = r.tuning[part.id];
        const maxed = lv >= TUNING_MAX_LEVEL;
        const cost = maxed ? 0 : TUNING_COSTS[lv];
        const canBuy = !maxed && r.rep >= cost;

        const card = document.createElement('div');
        card.className = 'tune-card';
        card.innerHTML = `<div class="tune-top"><span class="tune-name">${part.name}</span><span class="tune-lv">${maxed ? 'MAX STAGE' : `STAGE ${lv}/${TUNING_MAX_LEVEL}`}</span></div>`
          + `<div class="tune-desc">${part.desc}</div>`;

        const bot = document.createElement('div');
        bot.className = 'tune-bot';
        const pips = document.createElement('div');
        pips.className = 'tune-pips';
        for (let i = 0; i < TUNING_MAX_LEVEL; i++) {
          const pip = document.createElement('div');
          pip.className = 'tune-pip' + (i < lv ? ' on' : '');
          pips.appendChild(pip);
        }
        bot.appendChild(pips);

        const btn = document.createElement('button');
        if (maxed) {
          btn.className = 'gar-btn eq';
          btn.textContent = 'MAXED';
        } else {
          btn.className = canBuy ? 'gar-btn locked' : 'gar-btn cant';
          btn.textContent = `${cost.toLocaleString()} REP`;
          if (canBuy) {
            btn.addEventListener('click', () => {
              this.uiSelect();
              if (this.onUpgradePart) this.onUpgradePart(part.id);
            });
          }
        }
        bot.appendChild(btn);
        card.appendChild(bot);
        tuneBox.appendChild(card);
      }
    }

    const carsBox = this.el['garage-cars'];
    carsBox.innerHTML = '';
    const tBonus = [
      r.tuning.engine * 3 + r.tuning.turbo * 2,
      r.tuning.engine * 2 + r.tuning.turbo * 3 + r.tuning.nitro * 2,
      r.tuning.tires * 4,
      r.tuning.armor * 5,
    ];
    for (const c of CAR_DEFS) {
      const unlocked = r.unlockedCars.includes(c.id);
      const equipped = r.selectedCar === c.id;
      const canBuy = r.rep >= c.cost;
      const card = document.createElement('div');
      card.className = 'gar-card' + (equipped ? ' sel' : '');
      const top = document.createElement('div');
      top.className = 'gar-top';
      top.innerHTML = `<span class="gar-name">${c.name}</span><span class="gar-tag">${c.tag}</span>`;
      card.appendChild(top);

      const stats = document.createElement('div');
      stats.className = 'gar-stats';
      const labels = ['SPD', 'ACC', 'DRF', 'ARM'];
      for (let i = 0; i < 4; i++) {
        const val = Math.min(100, c.stats[i] + (unlocked ? tBonus[i] : 0));
        const st = document.createElement('div');
        st.className = 'gar-stat';
        st.innerHTML = `<span>${labels[i]}</span><div class="gbar"><i style="width:${val}%"></i></div>`;
        stats.appendChild(st);
      }
      card.appendChild(stats);

      const act = document.createElement('div');
      act.className = 'gar-act';
      const btn = document.createElement('button');
      if (equipped) {
        btn.className = 'gar-btn eq';
        btn.textContent = 'EQUIPPED';
      } else if (unlocked) {
        btn.className = 'gar-btn';
        btn.textContent = 'SELECT';
        btn.addEventListener('click', () => { this.uiSelect(); if (this.onSelectCar) this.onSelectCar(c.id); });
      } else {
        btn.className = canBuy ? 'gar-btn locked' : 'gar-btn cant';
        btn.textContent = `UNLOCK ${c.cost.toLocaleString()} REP`;
        if (canBuy) {
          btn.addEventListener('click', () => { this.uiSelect(); if (this.onUnlockCar) this.onUnlockCar(c.id); });
        }
      }
      act.appendChild(btn);
      if (!unlocked && c.heat6Free) {
        const note = document.createElement('span');
        note.className = 'gar-note';
        note.textContent = 'OR REACH HEAT 6';
        act.appendChild(note);
      }
      card.appendChild(act);
      carsBox.appendChild(card);
    }

    const mkSwatches = (id: string, list: { name: string; css: string }[], cur: number, kind: 'paint' | 'neon' | 'flame') => {
      const box = this.el[id];
      box.innerHTML = '';
      list.forEach((p, idx) => {
        const sw = document.createElement('button');
        sw.className = 'swatch' + (idx === cur ? ' on' : '');
        sw.style.background = p.css;
        sw.title = p.name;
        sw.addEventListener('click', () => { this.uiSelect(); if (this.onCustomChange) this.onCustomChange(kind, idx); });
        box.appendChild(sw);
      });
    };
    mkSwatches('garage-paints', PAINT_PRESETS, r.paintIdx, 'paint');
    mkSwatches('garage-neons', NEON_PRESETS, r.neonIdx, 'neon');
    mkSwatches('garage-flames', FLAME_PRESETS, r.flameIdx, 'flame');
  }

  renderHistory(history: RunRecord[]): void {
    const box = this.el['records-history'];
    box.innerHTML = '';
    if (history.length === 0) {
      box.innerHTML = '<div class="rec-row"><span class="rk">NO RUNS LOGGED YET</span></div>';
      return;
    }
    history.forEach((h, idx) => {
      const car = CAR_DEFS.find(c => c.id === h.carId)?.name ?? h.carId.toUpperCase();
      const row = document.createElement('div');
      row.className = 'hist-row';
      row.innerHTML = `<span class="hist-rank">#${idx + 1}</span>`
        + `<div><div class="hist-meta">${car} · ${h.mode} · ${h.reason}</div>`
        + `<div class="hist-sub">${fmtTime(h.time)}s · ${h.kills} WRECKS · x${h.bestCombo} · ${h.date}</div></div>`
        + `<span class="hist-score">${Math.round(h.score).toLocaleString()}</span>`;
      box.appendChild(row);
    });
  }

  updateContracts(list: ActiveContract[]): void {
    const box = this.el['hud-contracts'];
    box.innerHTML = '';
    for (const c of list) {
      const row = document.createElement('div');
      row.className = 'ct-row' + (c.done ? ' done' : '');
      const lbl = document.createElement('span');
      lbl.textContent = c.label;
      const prog = document.createElement('span');
      prog.className = 'ct-prog';
      prog.textContent = c.done ? '✓' : `${Math.min(c.target, Math.floor(c.progress))}/${c.target}`;
      row.appendChild(lbl);
      row.appendChild(prog);
      box.appendChild(row);
    }
  }

  setModeBadge(text: string | null, urgent = false): void {
    const el = this.el['hud-mode-badge'];
    if (!text) {
      el.classList.add('hidden');
      return;
    }
    el.classList.remove('hidden');
    el.classList.toggle('urgent', urgent);
    el.textContent = text;
  }

  // ================= HUD =================
  showHUD(): void {
    this.hideAll();
    this.el['hud'].classList.remove('hidden');
  }

  hideAll(): void {
    for (const id of ['menu', 'hud', 'pause', 'gameover']) {
      this.el[id].classList.add('hidden');
    }
    this.el['hud-drift'].classList.add('hidden');
    this.el['hud-combo'].classList.add('hidden');
    this.el['hud-combo-mini'].classList.add('hidden');
    this.el['hud-shred'].classList.add('hidden');
    this.el['hud-slipstream'].classList.add('hidden');
    this.el['hud-district'].classList.remove('on');
    this.hidePanels();
    this.el['busted'].classList.add('hidden');
    this.clearWarnings();
    this.updateThreats([]);
  }

  private lastRevivals = -1;
  updateHUD(s: {
    time: number; best: number; score: number; dist: number; count: number; kills: number;
    nearMiss: number; heat: number; heatName: string;
    speed: number; gear: number; rpm: number; health: number; nitro: number;
    evade: number; adrenaline: number; overdriveActive: boolean; overdriveFrac: number;
    empCd: number; tireShredT: number; slipstreaming: boolean; driftBoostActive: boolean;
    revivals: number; comboMult: number; gateDist?: number; racePos?: number; raceTotal?: number;
  }): void {
    this.el['hud-time'].textContent = fmtTime(s.time);
    this.el['hud-best'].textContent = fmtTime(s.best);
    this.el['hud-score'].textContent = Math.round(s.score).toLocaleString();
    const cm = this.el['hud-combo-mini'];
    if (s.comboMult > 1) {
      cm.classList.remove('hidden');
      cm.textContent = 'x' + s.comboMult;
    } else {
      cm.classList.add('hidden');
    }
    this.el['hud-dist'].textContent = s.dist >= 1000 ? (s.dist / 1000).toFixed(2) + ' km' : Math.round(s.dist) + ' m';
    const gdEl = this.el['hud-gate-dist'];
    if (gdEl && s.gateDist !== undefined) {
      const gd = Math.max(0, s.gateDist);
      gdEl.textContent = gd >= 1000 ? (gd / 1000).toFixed(2) + ' km' : Math.round(gd) + ' m';
      gdEl.style.color = gd < 480 ? '#ffd24a' : '#62ffda';
    }
    const posRow = this.el['hud-pos-row'];
    const posEl = this.el['hud-pos'];
    if (posRow && posEl) {
      if (s.racePos !== undefined && s.raceTotal !== undefined && s.raceTotal > 1) {
        posRow.classList.remove('hidden');
        const suf = s.racePos === 1 ? 'ST' : s.racePos === 2 ? 'ND' : s.racePos === 3 ? 'RD' : 'TH';
        posEl.textContent = `${s.racePos}${suf} / ${s.raceTotal}`;
        posEl.style.color = s.racePos === 1 ? '#ffd24a' : s.racePos <= 2 ? '#5effd8' : '#ff6a78';
      } else {
        posRow.classList.add('hidden');
      }
    }
    this.el['hud-count'].textContent = String(s.count);
    this.el['hud-kills'].textContent = String(s.kills);
    this.el['hud-nearmiss'].textContent = String(s.nearMiss);
    const spdEl = this.el['hud-speed'];
    const kmh = Math.round(s.speed);
    spdEl.textContent = String(kmh);
    spdEl.classList.toggle('fast', kmh >= 250 && kmh < 320);
    spdEl.classList.toggle('hyper', kmh >= 320 && kmh < 380);
    spdEl.classList.toggle('mach', kmh >= 380);
    this.el['hud-gear'].textContent = s.gear === 0 ? 'R' : 'D' + s.gear;

    // SVG curved RPM arc tachometer
    const rpmFill = this.el['rpm-fill'] as unknown as SVGGeometryElement;
    rpmFill.style.strokeDashoffset = String(245 * (1 - clamp01(s.rpm)));
    const speedo = this.el['speedo'];
    speedo.classList.toggle('redline', s.rpm > 0.86);
    speedo.classList.toggle('boost', s.overdriveActive || s.driftBoostActive);
    this.el['hud-slipstream'].classList.toggle('hidden', !s.slipstreaming);

    const hf = this.el['bar-health'] as HTMLElement;
    const hpPct = Math.max(0, Math.round(s.health));
    hf.style.transform = `scaleX(${clamp01(s.health / 100)})`;
    hf.classList.toggle('low', hpPct < 35);
    const hpTxt = this.el['hud-hp-pct'];
    if (hpTxt) {
      hpTxt.textContent = `${hpPct}%`;
      hpTxt.style.color = hpPct < 30 ? '#ff3b52' : hpPct < 60 ? '#ffb84d' : '#58f29c';
    }
    (this.el['bar-nitro'] as HTMLElement).style.transform = `scaleX(${s.nitro / 100})`;

    // overdrive gauge + ready/active tag
    const odBar = this.el['bar-overdrive'] as HTMLElement;
    const odTag = this.el['overdrive-tag'] as HTMLElement;
    const odVal = s.overdriveActive ? s.overdriveFrac : s.adrenaline / 100;
    odBar.style.transform = `scaleX(${clamp01(odVal)})`;
    const odReady = !s.overdriveActive && s.adrenaline >= 100;
    odBar.classList.toggle('ready', odReady);
    odBar.classList.toggle('active', s.overdriveActive);
    if (s.overdriveActive) {
      odTag.classList.remove('hidden');
      odTag.textContent = 'OVERDRIVE';
    } else if (odReady) {
      odTag.classList.remove('hidden');
      odTag.textContent = '[E] READY';
    } else {
      odTag.classList.add('hidden');
    }

    // NFS Revival shield pips (bottom-right)
    if (s.revivals !== this.lastRevivals) {
      this.lastRevivals = s.revivals;
      const box = this.el['hud-revivals'];
      if (box) {
        const pips = box.querySelectorAll('.rp');
        pips.forEach((p, idx) => p.classList.toggle('on', idx < s.revivals));
      }
    }

    // EMP pulse status
    const empEl = this.el['hud-emp'];
    if (s.empCd <= 0) {
      empEl.classList.add('ready');
      empEl.textContent = 'EMP [Q] READY';
    } else {
      empEl.classList.remove('ready');
      empEl.textContent = `EMP ${Math.ceil(s.empCd)}S`;
    }

    // tire shred warning pill
    const shredEl = this.el['hud-shred'];
    if (s.tireShredT > 0) {
      shredEl.classList.remove('hidden');
      shredEl.textContent = `TIRES SHREDDED ${s.tireShredT.toFixed(1)}S`;
    } else {
      shredEl.classList.add('hidden');
    }

    // evade / cooldown bar (NFS blue): fills while no one has eyes on you
    const evRow = this.el['evade-row'];
    const evFill = this.el['bar-evade'] as HTMLElement;
    if (s.evade > 0.02) {
      evRow.classList.remove('hidden');
      evFill.style.transform = `scaleX(${Math.min(1, s.evade)})`;
    } else {
      evRow.classList.add('hidden');
    }

    // heat stars
    if (s.heat !== this.lastHeatStars) {
      this.lastHeatStars = s.heat;
      const stars = this.el['hud-heat-stars'];
      stars.innerHTML = '';
      for (let i = 0; i < 6; i++) {
        const div = document.createElement('div');
        div.className = 'hs' + (i < s.heat ? ' on' : '');
        stars.appendChild(div);
      }
      this.el['hud-heat-name'].textContent = s.heatName;
    }
  }

  showMinimap(on: boolean): void {
    (this.el['minimap'] as HTMLElement).style.display = on ? 'block' : 'none';
  }

  setFps(v: string | null): void {
    if (v === null) { this.el['fps'].classList.add('hidden'); return; }
    this.el['fps'].classList.remove('hidden');
    this.el['fps'].textContent = v;
  }

  // Center-screen text overlays disabled by design — pure unobstructed driving view
  driftMeter(_deg: number, _active: boolean, _norm: number, _boostCharge = 0): void {
    this.el['hud-drift'].classList.add('hidden');
  }

  updateCombo(_mult: number, _pts: number, _norm: number, _action: string, _active: boolean): void {
    this.el['hud-combo'].classList.add('hidden');
  }

  showDistrict(_name: string, _color: string): void {
    this.el['hud-district'].classList.remove('on');
  }

  hideHint(): void {
    this.el['hud-hint'].classList.add('hidden');
  }

  // busted meter (clean circular ring only)
  showBusted(): void {
    this.el['busted'].classList.remove('hidden');
  }
  hideBusted(): void {
    this.el['busted'].classList.add('hidden');
  }
  bustedProgress(p: number): void {
    const C = 326.7;
    (this.el['busted-arc'] as unknown as SVGGeometryElement).style.strokeDashoffset = String(C * (1 - p));
  }

  // ================= warnings & toasts (silenced during driving) =================
  warning(_text: string, _sub: string, _cyan = false, _priority = false): void {
    void _text; void _sub; void _cyan; void _priority;
  }

  clearWarnings(): void {
    for (const w of this.warnings) w.remove();
    this.warnings.length = 0;
    this.el['warnings'].innerHTML = '';
  }

  tickWarnCooldown(dt: number): void {
    this.warnCooldown = Math.max(0, this.warnCooldown - dt);
  }

  toast(_text: string, _kind: '' | 'bad' | 'gold' = ''): void {
    void _text; void _kind;
  }

  dispatch(_text: string): void {
    void _text;
  }

  hideDispatch(): void {
    (this.el['dispatch'] as HTMLElement).style.opacity = '0';
  }

  // ================= screen fx =================
  redFlash(intensity: number): void {
    const f = this.el['fx-flash'] as HTMLElement;
    f.style.opacity = String(Math.min(0.14, intensity * 0.4));
    setTimeout(() => { f.style.opacity = '0'; }, 90);
  }
  damageVignette(p: number): void {
    (this.el['fx-damage'] as HTMLElement).style.opacity = String(p);
  }
  slowmoTint(on: boolean): void {
    (this.el['fx-slowmo'] as HTMLElement).style.opacity = on ? '1' : '0';
  }

  // ================= pause =================
  showPause(time: number): void {
    this.el['pause'].classList.remove('hidden');
    this.el['pause-time'].textContent = `SURVIVED ${fmtTime(time)}s`;
  }
  hidePause(): void {
    this.el['pause'].classList.add('hidden');
  }
  showPauseSettings(): void {
    this.el['pause'].classList.add('hidden');
    this.el['hud'].classList.remove('hidden');
    this.showPanel('settings');
  }

  // ================= game over =================
  showGameOver(reason: 'WRECKED' | 'BUSTED' | 'ESCAPED!' | 'RAMPAGE COMPLETE', stats: GoStats): void {
    this.hideAll();
    const go = this.el['gameover'];
    const victory = reason === 'ESCAPED!' || reason === 'RAMPAGE COMPLETE';
    go.classList.toggle('victory', victory);
    go.classList.remove('hidden');
    this.el['go-reason'].textContent = reason;
    this.el['go-sub'].textContent = reason === 'ESCAPED!'
      ? `${stats.carName} BREACHED SECTOR 09 LOCKDOWN GATE!`
      : reason === 'RAMPAGE COMPLETE'
      ? `BLITZ COMPLETE IN ${stats.carName} — ${stats.kills} UNITS WRECKED.`
      : reason === 'WRECKED'
      ? 'YOUR CAR WAS DESTROYED BY POLICE PURSUIT.'
      : 'THEY TOOK YOU ALIVE. THERE WAS NO WAY OUT.';

    // Escape Rank Badge (S / A / B / C) on victory!
    const rankEl = this.el['go-rank'];
    if (rankEl) {
      if (reason === 'ESCAPED!') {
        const hp = stats.healthPct ?? 50;
        const pts = (stats.time < 180 ? 45 : stats.time < 300 ? 30 : 18)
          + Math.min(35, hp * 0.4) + Math.min(25, stats.kills * 2.5);
        const rank = pts >= 82 ? 'S' : pts >= 62 ? 'A' : pts >= 44 ? 'B' : 'C';
        rankEl.textContent = rank;
        rankEl.style.borderColor = rank === 'S' ? '#ffd24a' : rank === 'A' ? '#00f0ff' : '#80ffb8';
        rankEl.style.color = rank === 'S' ? '#ffe680' : rank === 'A' ? '#8ef8ff' : '#96ffc6';
        rankEl.classList.remove('hidden');
      } else {
        rankEl.classList.add('hidden');
      }
    }

    // Draw actual driven route replay trace across the 6x6 km Shanghai city!
    this.drawRouteReplay(stats.routeTrail ?? [], reason === 'ESCAPED!');

    this.el['go-rep'].textContent = `+${Math.round(stats.repEarned).toLocaleString()} REP EARNED  ·  TOTAL: ${Math.round(stats.totalRep).toLocaleString()} REP`;
    this.el['go-time'].textContent = fmtTime(stats.finalTime) + 's';
    const isNew = stats.finalTime > stats.bestTime && stats.finalTime > 0;
    this.el['go-newbest'].classList.toggle('hidden', !isNew);

    const cells: [string, string][] = [
      [Math.round(stats.score).toLocaleString(), 'FINAL SCORE'],
      [`x${stats.bestCombo}`, 'PEAK COMBO'],
      [fmtTime(stats.time) + 's', 'SURVIVAL TIME'],
      [stats.penalties > 0 ? `-${stats.penalties.toFixed(1)}s` : '0.0s', 'TIME PENALTIES'],
      [String(stats.maxPursuers), 'MAX PURSUERS'],
      [String(stats.kills), 'UNITS DISABLED'],
      [String(stats.nearMiss), 'NEAR MISSES'],
      [Math.round(stats.maxSpeed * 3.6) + ' km/h', 'TOP SPEED'],
      [stats.driftMeters >= 1000 ? (stats.driftMeters / 1000).toFixed(2) + ' km' : Math.round(stats.driftMeters) + ' m', 'DISTANCE DRIFTED'],
      [stats.distance >= 1000 ? (stats.distance / 1000).toFixed(2) + ' km' : Math.round(stats.distance) + ' m', 'DISTANCE'],
      [String(stats.pitsSurvived), 'PIT MANEUVERS SURVIVED'],
      [String(stats.counterPits), 'COUNTER-PITS'],
      [String(stats.empCount), 'EMP PULSES'],
      [String(stats.boxesEscaped), 'BOX-INS ESCAPED'],
      [String(stats.evades), 'TIMES EVADED'],
      [String(stats.breakers), 'PURSUIT BREAKERS'],
      [String(stats.routesLearned), 'THEY LEARNED YOUR ROUTES'],
      [fmtTime(Math.max(stats.bestTime, stats.finalTime)) + 's', 'PERSONAL BEST'],
    ];
    const grid = this.el['go-grid'];
    grid.innerHTML = '';
    for (const [v, k] of cells) {
      const cell = document.createElement('div');
      cell.className = 'go-cell';
      const vEl = document.createElement('div');
      vEl.className = 'gv';
      vEl.textContent = v;
      const kEl = document.createElement('div');
      kEl.className = 'gk';
      kEl.textContent = k;
      cell.appendChild(vEl);
      cell.appendChild(kEl);
      grid.appendChild(cell);
    }
  }

  private drawRouteReplay(trail: { x: number; z: number }[], escaped: boolean): void {
    const canvas = this.el['go-route-map'] as HTMLCanvasElement | undefined;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const S = canvas.width;
    const span = EXTENT * 2;
    const scale = S / span;
    const mx = (wx: number) => (wx + EXTENT) * scale;
    const mz = (wz: number) => (EXTENT - wz) * scale;

    ctx.clearRect(0, 0, S, S);
    ctx.fillStyle = '#050812';
    ctx.fillRect(0, 0, S, S);

    // Subtle district quadrants
    const drawRect = (x0: number, x1: number, z0: number, z1: number, fill: string) => {
      ctx.fillStyle = fill;
      ctx.fillRect(mx(x0), mz(z1), (x1 - x0) * scale, (z1 - z0) * scale);
    };
    drawRect(-EXTENT, -720, 600, EXTENT, DISTRICTS.waterfront.mapFill);
    drawRect(-720, 1080, 1080, EXTENT, DISTRICTS.expressway.mapFill);
    drawRect(1080, EXTENT, 1080, EXTENT, DISTRICTS.lockdown.mapFill);
    drawRect(-540, 1080, -960, 1080, DISTRICTS.financial.mapFill);
    drawRect(1080, EXTENT, -EXTENT, 1080, DISTRICTS.industrial.mapFill);
    drawRect(-EXTENT, -540, -EXTENT, 600, DISTRICTS.downtown.mapFill);

    // Ocean + Huangpu river
    drawRect(-EXTENT, -2640, -EXTENT, EXTENT, 'rgba(18, 92, 160, 0.55)');
    ctx.fillStyle = 'rgba(20, 110, 175, 0.55)';
    ctx.beginPath();
    for (let i = 0; i <= 24; i++) {
      const z = -EXTENT + span * (i / 24);
      const x = riverCenterX(z) - riverHalfWidth(z);
      if (i === 0) ctx.moveTo(mx(x), mz(z)); else ctx.lineTo(mx(x), mz(z));
    }
    for (let i = 24; i >= 0; i--) {
      const z = -EXTENT + span * (i / 24);
      const x = riverCenterX(z) + riverHalfWidth(z);
      ctx.lineTo(mx(x), mz(z));
    }
    ctx.closePath();
    ctx.fill();

    // Actual driven route trace!
    if (trail.length >= 2) {
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.strokeStyle = escaped ? 'rgba(0, 255, 195, 0.35)' : 'rgba(255, 80, 100, 0.32)';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(mx(trail[0].x), mz(trail[0].z));
      for (let i = 1; i < trail.length; i++) ctx.lineTo(mx(trail[i].x), mz(trail[i].z));
      ctx.stroke();

      ctx.strokeStyle = escaped ? '#5effd8' : '#ff5874';
      ctx.lineWidth = 2.0;
      ctx.stroke();
    }

    // Start & Escape Gate markers
    ctx.fillStyle = '#00ff9c';
    ctx.beginPath(); ctx.arc(mx(CITY_START.x), mz(CITY_START.z), 4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = escaped ? '#ffd24a' : '#ff2b4a';
    ctx.beginPath(); ctx.arc(mx(CITY_DESTINATION.x), mz(CITY_DESTINATION.z), 4.5, 0, Math.PI * 2); ctx.fill();

    // Header tag
    ctx.fillStyle = 'rgba(4, 8, 18, 0.78)';
    ctx.fillRect(0, 0, S, 18);
    ctx.fillStyle = '#9be8ff';
    ctx.font = '10px Share Tech Mono, monospace';
    ctx.fillText(escaped ? 'ESCAPE ROUTE REPLAY' : 'PURSUIT ROUTE TRACE', 8, 12);
  }

  fatal(msg: string): void {
    this.el['fatal'].classList.remove('hidden');
    this.el['fatal-msg'].textContent = msg;
  }

  updateCamLabel(_m: string): void { void _m; }

  static readonly CAM_MODES = CAM_MODES;
}
