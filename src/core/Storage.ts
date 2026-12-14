// localStorage + Native Windows PC Disk Save persistence (%APPDATA%\NO ESCAPE HEAT INFINITY\noescape-save.json)

import { DEFAULT_SETTINGS, DEFAULT_TUNING, TUNING_MAX_LEVEL, type Settings } from './Config';
import type { Records } from '../types';

const SETTINGS_KEY = 'noescape.settings.v1';
const RECORDS_KEY = 'noescape.records.v1';

interface DesktopApi {
  isDesktop?: boolean;
  quit?: () => Promise<void>;
  toggleFullscreen?: () => Promise<boolean>;
  isFullscreen?: () => Promise<boolean>;
  readSaveSync?: () => { settings?: Partial<Settings>; records?: Partial<Records> } | null;
  writeSaveSync?: (data: { settings?: Partial<Settings>; records?: Partial<Records> }) => boolean;
}

function getDesktopApi(): DesktopApi | null {
  if (typeof window === 'undefined') return null;
  const api = (window as unknown as { desktopAPI?: DesktopApi }).desktopAPI;
  return api?.isDesktop ? api : null;
}

function syncDiskSave(patch: { settings?: Settings; records?: Records }): void {
  const api = getDesktopApi();
  if (!api?.writeSaveSync) return;
  try {
    const prev = api.readSaveSync?.() || {};
    api.writeSaveSync({ ...prev, ...patch });
  } catch { /* ignore */ }
}

export const EMPTY_RECORDS: Records = {
  bestTime: 0, bestMaxPursuers: 0, bestKills: 0, bestDistance: 0, bestNearMiss: 0,
  bestScore: 0, bestCombo: 0,
  rep: 0, totalRep: 0, unlockedCars: ['vex01', 'nightrunner'], selectedCar: 'vex01',
  paintIdx: 0, neonIdx: 0, flameIdx: 0,
  tuning: { ...DEFAULT_TUNING },
  heat6Unlocked: false, history: [],
  runs: 0, lastTime: 0,
};

// Limit older saves to settings the current game still supports.
function currentSettings(saved: Partial<Settings>): Settings {
  const values = { ...DEFAULT_SETTINGS };
  for (const key of Object.keys(values) as (keyof Settings)[]) {
    if (typeof saved[key] === typeof values[key]) {
      Object.assign(values, { [key]: saved[key] });
    }
  }
  return values;
}

export function loadSettings(): Settings {
  try {
    const disk = getDesktopApi()?.readSaveSync?.()?.settings;
    if (disk) return currentSettings(disk);
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return { ...DEFAULT_SETTINGS };
    return currentSettings(JSON.parse(raw));
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

export function saveSettings(settings: Settings): void {
  const s = currentSettings(settings);
  try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(s)); } catch { /* ignore */ }
  syncDiskSave({ settings: s });
}

export function loadRecords(): Records {
  try {
    const disk = getDesktopApi()?.readSaveSync?.()?.records;
    const raw = localStorage.getItem(RECORDS_KEY);
    const parsed = disk ?? (raw ? JSON.parse(raw) : null);
    if (!parsed) return { ...EMPTY_RECORDS, unlockedCars: ['vex01', 'nightrunner'], tuning: { ...DEFAULT_TUNING }, history: [] };
    const out: Records = { ...EMPTY_RECORDS, ...parsed };
    out.unlockedCars = Array.isArray(out.unlockedCars) && out.unlockedCars.length > 0
      ? Array.from(new Set(['vex01', 'nightrunner', ...out.unlockedCars]))
      : ['vex01'];
    if (!out.unlockedCars.includes(out.selectedCar)) out.selectedCar = 'vex01';
    const rawT = parsed.tuning || {};
    const clampLv = (v: unknown) => Math.max(0, Math.min(TUNING_MAX_LEVEL, Math.floor(Number(v) || 0)));
    out.tuning = {
      engine: clampLv(rawT.engine),
      turbo: clampLv(rawT.turbo),
      nitro: clampLv(rawT.nitro),
      armor: clampLv(rawT.armor),
      tires: clampLv(rawT.tires),
    };
    out.history = Array.isArray(out.history) ? out.history.slice(0, 10) : [];
    return out;
  } catch {
    return { ...EMPTY_RECORDS, unlockedCars: ['vex01'], tuning: { ...DEFAULT_TUNING }, history: [] };
  }
}

export function saveRecords(r: Records): void {
  try { localStorage.setItem(RECORDS_KEY, JSON.stringify(r)); } catch { /* ignore */ }
  syncDiskSave({ records: r });
}
