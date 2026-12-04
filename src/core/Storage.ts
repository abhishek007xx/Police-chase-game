// localStorage persistence for settings and personal records

import { DEFAULT_SETTINGS, type Settings } from './Config';
import type { Records } from '../types';

const SETTINGS_KEY = 'noescape.settings.v1';
const RECORDS_KEY = 'noescape.records.v1';

export const EMPTY_RECORDS: Records = {
  bestTime: 0, bestMaxPursuers: 0, bestKills: 0, bestDistance: 0, bestNearMiss: 0,
  bestScore: 0, bestCombo: 0,
  rep: 0, totalRep: 0, unlockedCars: ['vex01'], selectedCar: 'vex01',
  paintIdx: 0, neonIdx: 0, flameIdx: 0, heat6Unlocked: false, history: [],
  runs: 0, lastTime: 0,
};

export function loadSettings(): Settings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return { ...DEFAULT_SETTINGS };
    const s = JSON.parse(raw);
    return { ...DEFAULT_SETTINGS, ...s };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

export function saveSettings(s: Settings): void {
  try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(s)); } catch { /* ignore */ }
}

export function loadRecords(): Records {
  try {
    const raw = localStorage.getItem(RECORDS_KEY);
    if (!raw) return { ...EMPTY_RECORDS, unlockedCars: ['vex01'], history: [] };
    const parsed = JSON.parse(raw);
    const out: Records = { ...EMPTY_RECORDS, ...parsed };
    out.unlockedCars = Array.isArray(out.unlockedCars) && out.unlockedCars.length > 0
      ? Array.from(new Set(['vex01', ...out.unlockedCars]))
      : ['vex01'];
    if (!out.unlockedCars.includes(out.selectedCar)) out.selectedCar = 'vex01';
    out.history = Array.isArray(out.history) ? out.history.slice(0, 10) : [];
    return out;
  } catch {
    return { ...EMPTY_RECORDS, unlockedCars: ['vex01'], history: [] };
  }
}

export function saveRecords(r: Records): void {
  try { localStorage.setItem(RECORDS_KEY, JSON.stringify(r)); } catch { /* ignore */ }
}
