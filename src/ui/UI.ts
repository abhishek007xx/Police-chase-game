// UI: HUD updates, warnings, toasts, busted meter, menu, panels,
// settings wiring, pause & game-over screens.

import { CAM_MODES, type Settings } from '../core/Config';
import { fmtTime, clamp01 } from '../utils/math';
import type { Records } from '../types';

export interface GoStats {
  time: number; maxPursuers: number; kills: number; nearMiss: number;
  maxSpeed: number; distance: number; penalties: number; finalTime: number;
  bestTime: number; driftMeters: number;
  pitsSurvived: number; boxesEscaped: number; routesLearned: number;
  evades: number; breakers: number;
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

  constructor() {
    const ids = [
      'loading', 'loading-fill', 'loading-text',
      'menu', 'menu-best', 'menu-nav',
      'panel-records', 'panel-controls', 'panel-settings', 'records-body',
      'hud', 'hud-time', 'hud-best', 'hud-dist', 'hud-count', 'hud-kills', 'hud-nearmiss',
      'hud-heat-stars', 'hud-heat-name', 'hud-speed', 'hud-gear',
      'hud-drift', 'hud-drift-val', 'hud-drift-fill',
      'bar-health', 'bar-nitro', 'minimap', 'fps', 'busted', 'busted-arc',
      'evade-row', 'bar-evade',
      'warnings', 'toasts', 'hud-hint', 'dispatch', 'dispatch-text',
      'pause', 'pause-time',
      'gameover', 'go-reason', 'go-sub', 'go-newbest', 'go-time', 'go-grid', 'go-retry', 'go-menu',
      'fatal', 'fatal-msg',
      'fx-flash', 'fx-damage', 'fx-slowmo',
      'set-quality', 'set-adaptive', 'set-density', 'set-shake', 'set-flash',
      'set-music', 'set-sfx', 'set-engine', 'set-minimap', 'set-fps',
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
    for (let i = 0; i < this.threatEls.length; i++) {
      const el = this.threatEls[i];
      if (i >= list.length) {
        if (el.style.display !== 'none') el.style.display = 'none';
        continue;
      }
      const t = list[i];
      el.style.display = 'block';
      el.dataset.kind = t.kind;
      el.classList.toggle('marker', t.marker === true);
      el.style.transform = `translate(${t.x.toFixed(1)}px, ${t.y.toFixed(1)}px)`;
      this.threatArrows[i].style.transform = `rotate(${t.angle.toFixed(3)}rad)`;
      this.threatLabels[i].textContent = t.label;
      const fade = clamp01(1 - t.d / 330);
      el.style.opacity = String((0.4 + fade * 0.6).toFixed(2));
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
  }

  uiMove: () => void = () => {};
  uiSelect: () => void = () => {};

  private bindSettings(): void {
    const seg = (id: string, key: string, parse: (v: string) => number | boolean) => {
      const el = this.el[id];
      el.querySelectorAll('button').forEach(b => {
        b.addEventListener('click', () => {
          const v = parse((b as HTMLElement).dataset.v!);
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
    this.el['panel-records'].classList.add('hidden');
    this.el['panel-controls'].classList.add('hidden');
    this.el['panel-settings'].classList.add('hidden');
  }

  showPanel(name: 'records' | 'controls' | 'settings'): void {
    this.hidePanels();
    const key = name === 'records' ? 'panel-records' : name === 'controls' ? 'panel-controls' : 'panel-settings';
    this.el[key].classList.remove('hidden');
  }

  /** true while a menu panel (records/controls/settings) is on screen */
  isPanelOpen(): boolean {
    return !this.el['panel-records'].classList.contains('hidden')
      || !this.el['panel-controls'].classList.contains('hidden')
      || !this.el['panel-settings'].classList.contains('hidden');
  }

  setMenuBest(r: Records): void {
    this.el['menu-best'].textContent = r.bestTime > 0
      ? `BEST SURVIVAL: ${fmtTime(r.bestTime)}s  |  RUNS: ${r.runs}`
      : 'NO SURVIVAL DATA ON RECORD';
  }

  // ================= HUD =================
  showHUD(): void {
    this.hideAll();
    this.el['hud'].classList.remove('hidden');
    this.el['hud-hint'].classList.remove('hidden');
  }

  hideAll(): void {
    for (const id of ['menu', 'hud', 'pause', 'gameover']) {
      this.el[id].classList.add('hidden');
    }
    this.el['hud-drift'].classList.add('hidden');
    this.hidePanels();
    this.el['busted'].classList.add('hidden');
    this.clearWarnings();
    this.updateThreats([]);
  }

  updateHUD(s: {
    time: number; best: number; dist: number; count: number; kills: number;
    nearMiss: number; heat: number; heatName: string;
    speed: number; gear: number; health: number; nitro: number;
    evade: number;
  }): void {
    this.el['hud-time'].textContent = fmtTime(s.time);
    this.el['hud-best'].textContent = fmtTime(s.best);
    this.el['hud-dist'].textContent = s.dist >= 1000 ? (s.dist / 1000).toFixed(2) + ' km' : Math.round(s.dist) + ' m';
    this.el['hud-count'].textContent = String(s.count);
    this.el['hud-kills'].textContent = String(s.kills);
    this.el['hud-nearmiss'].textContent = String(s.nearMiss);
    this.el['hud-speed'].textContent = String(Math.round(s.speed));
    this.el['hud-gear'].textContent = s.gear === 0 ? 'R' : 'D' + s.gear;

    const hf = this.el['bar-health'] as HTMLElement;
    hf.style.transform = `scaleX(${s.health / 100})`;
    hf.classList.toggle('low', s.health < 35);
    (this.el['bar-nitro'] as HTMLElement).style.transform = `scaleX(${s.nitro / 100})`;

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

  // drift angle meter (visible while committed to a slide)
  driftMeter(deg: number, active: boolean, norm: number): void {
    const el = this.el['hud-drift'];
    if (!active) {
      el.classList.add('hidden');
      return;
    }
    el.classList.remove('hidden');
    el.classList.toggle('hot', norm > 0.72);
    this.el['hud-drift-val'].innerHTML = deg + '&deg;';
    (this.el['hud-drift-fill'] as HTMLElement).style.transform = `scaleX(${Math.min(1, norm)})`;
  }

  hideHint(): void {
    this.el['hud-hint'].classList.add('hidden');
  }

  // busted meter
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

  // ================= warnings & toasts =================
  warning(text: string, sub: string, cyan = false, priority = false): void {
    if (!priority && this.warnCooldown > 0) return;
    this.warnCooldown = 1.2;
    const wrap = document.createElement('div');
    wrap.className = 'warning' + (cyan ? ' cyan' : '');
    const main = document.createElement('div');
    main.className = 'w-main';
    main.textContent = text;
    const subEl = document.createElement('div');
    subEl.className = 'w-sub';
    subEl.textContent = sub;
    wrap.appendChild(main);
    wrap.appendChild(subEl);
    this.el['warnings'].appendChild(wrap);
    this.warnings.push(wrap);
    while (this.warnings.length > 2) {
      const old = this.warnings.shift()!;
      old.remove();
    }
    setTimeout(() => {
      wrap.classList.add('out');
      setTimeout(() => {
        wrap.remove();
        const i = this.warnings.indexOf(wrap);
        if (i !== -1) this.warnings.splice(i, 1);
      }, 420);
    }, 2600);
  }

  clearWarnings(): void {
    for (const w of this.warnings) w.remove();
    this.warnings.length = 0;
    this.el['warnings'].innerHTML = '';
  }

  tickWarnCooldown(dt: number): void {
    this.warnCooldown = Math.max(0, this.warnCooldown - dt);
  }

  toast(text: string, kind: '' | 'bad' | 'gold' = ''): void {
    const t = document.createElement('div');
    t.className = 'toast ' + kind;
    t.textContent = text;
    this.el['toasts'].appendChild(t);
    setTimeout(() => t.remove(), 2100);
    while (this.el['toasts'].children.length > 4) {
      (this.el['toasts'].firstChild as HTMLElement).remove();
    }
  }

  // dispatch radio: shows a chatter line for a few seconds
  private dispatchTimer: number | undefined;
  dispatch(text: string): void {
    const box = this.el['dispatch'] as HTMLElement;
    const el = this.el['dispatch-text'] as HTMLElement;
    el.textContent = text.toUpperCase();
    box.style.opacity = '1';
    if (this.dispatchTimer) window.clearTimeout(this.dispatchTimer);
    this.dispatchTimer = window.setTimeout(() => {
      box.style.opacity = '0';
    }, 4200);
  }

  hideDispatch(): void {
    (this.el['dispatch'] as HTMLElement).style.opacity = '0';
    if (this.dispatchTimer) window.clearTimeout(this.dispatchTimer);
  }

  // ================= screen fx =================
  redFlash(intensity: number): void {
    const f = this.el['fx-flash'] as HTMLElement;
    f.style.opacity = String(Math.min(0.5, intensity));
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
  showGameOver(reason: 'WRECKED' | 'BUSTED', stats: GoStats): void {
    this.hideAll();
    this.el['gameover'].classList.remove('hidden');
    this.el['go-reason'].textContent = reason;
    this.el['go-sub'].textContent = reason === 'WRECKED'
      ? 'THE CITY CLAIMED ANOTHER CAR.'
      : 'THEY TOOK YOU ALIVE. THERE WAS NO WAY OUT.';
    this.el['go-time'].textContent = fmtTime(stats.finalTime) + 's';
    const isNew = stats.finalTime > stats.bestTime && stats.finalTime > 0;
    this.el['go-newbest'].classList.toggle('hidden', !isNew);

    const cells: [string, string][] = [
      [fmtTime(stats.time) + 's', 'SURVIVAL TIME'],
      [stats.penalties > 0 ? `-${stats.penalties.toFixed(1)}s` : '0.0s', 'TIME PENALTIES'],
      [String(stats.maxPursuers), 'MAX PURSUERS'],
      [String(stats.kills), 'UNITS DISABLED'],
      [String(stats.nearMiss), 'NEAR MISSES'],
      [Math.round(stats.maxSpeed * 3.6) + ' km/h', 'TOP SPEED'],
      [stats.driftMeters >= 1000 ? (stats.driftMeters / 1000).toFixed(2) + ' km' : Math.round(stats.driftMeters) + ' m', 'DISTANCE DRIFTED'],
      [stats.distance >= 1000 ? (stats.distance / 1000).toFixed(2) + ' km' : Math.round(stats.distance) + ' m', 'DISTANCE'],
      [String(stats.pitsSurvived), 'PIT MANEUVERS SURVIVED'],
      [String(stats.boxesEscaped), 'BOX-INS ESCAPED'],
      [String(stats.evades), 'TIMES EVADED'],
      [String(stats.breakers), 'PURSUIT BREAKERS'],
      [String(stats.routesLearned), 'THEY LEARNED YOUR ROUTES'],
      [fmtTime(stats.bestTime) + 's', 'PERSONAL BEST'],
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

  fatal(msg: string): void {
    this.el['fatal'].classList.remove('hidden');
    this.el['fatal-msg'].textContent = msg;
  }

  updateCamLabel(_m: string): void { void _m; }

  static readonly CAM_MODES = CAM_MODES;
}
