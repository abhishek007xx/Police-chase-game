// localStorage persistence for settings and personal records

import { DEFAULT_SETTINGS, type Settings } from './Config';
import type { Records } from '../types';

const SETTINGS_KEY = 'noescape.settings.v1';
const RECORDS_KEY = 'noescape.records.v1';

export const EMPTY_RECORDS: Records = {
  bestTime: 0, bestMaxPursuers: 0, bestKills: 0, bestDistance: 0, bestNearMiss: 0,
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
    if (!raw) return { ...EMPTY_RECORDS };
    return { ...EMPTY_RECORDS, ...JSON.parse(raw) };
  } catch {
    return { ...EMPTY_RECORDS };
  }
}

export function saveRecords(r: Records): void {
  try { localStorage.setItem(RECORDS_KEY, JSON.stringify(r)); } catch { /* ignore */ }
}
