// Shanghai-inspired 6-district geography, lighting palettes, Huangpu-style
// curved riverfront channel, harbor bay, and canonical start / escape gate anchors.

import type { DistrictId, DistrictInfo, CityLandmark } from '../types';

export const CITY_START = {
  x: -1800,
  z: -2160,
  heading: 0, // facing North (+Z) along Neon Downtown Grand Boulevard toward Huangpu River & Pudong skyline
  name: 'PUXI SOUTH GATEWAY',
} as const;

export const CITY_DESTINATION = {
  x: 2160,
  z: 2160,
  name: 'LOCKDOWN ESCAPE GATE',
} as const;

export const DISTRICTS: Record<DistrictId, DistrictInfo> = {
  financial: {
    id: 'financial',
    name: 'PUDONG FINANCIAL CORE',
    shortName: 'FINANCIAL',
    color: '#00e8ff',
    accentHex: 0x18d8ff,
    secondaryHex: 0x3b7bff,
    lampHex: 0x8cdbff,
    fogHex: 0x0a142a,
    mapFill: 'rgba(18, 92, 148, 0.24)',
  },
  downtown: {
    id: 'downtown',
    name: 'NEON DOWNTOWN',
    shortName: 'DOWNTOWN',
    color: '#ff3bd8',
    accentHex: 0xff2bd6,
    secondaryHex: 0x9b4dff,
    lampHex: 0xffa6e8,
    fogHex: 0x140d28,
    mapFill: 'rgba(140, 32, 130, 0.24)',
  },
  industrial: {
    id: 'industrial',
    name: 'EAST PORT INDUSTRIAL',
    shortName: 'INDUSTRIAL',
    color: '#ff9632',
    accentHex: 0xff8c24,
    secondaryHex: 0xff3b28,
    lampHex: 0xffb664,
    fogHex: 0x18131d,
    mapFill: 'rgba(138, 74, 24, 0.24)',
  },
  expressway: {
    id: 'expressway',
    name: 'SKYWAY EXPRESSWAY',
    shortName: 'EXPRESSWAY',
    color: '#3ce6ff',
    accentHex: 0x2ce0ff,
    secondaryHex: 0xffbe3d,
    lampHex: 0xd4ecff,
    fogHex: 0x0c152b,
    mapFill: 'rgba(30, 114, 132, 0.22)',
  },
  waterfront: {
    id: 'waterfront',
    name: 'HUANGPU WATERFRONT',
    shortName: 'WATERFRONT',
    color: '#34c4ff',
    accentHex: 0x26c6ff,
    secondaryHex: 0xffd166,
    lampHex: 0xffe0a8,
    fogHex: 0x0a1930,
    mapFill: 'rgba(16, 86, 132, 0.26)',
  },
  lockdown: {
    id: 'lockdown',
    name: 'FINAL LOCKDOWN ZONE',
    shortName: 'LOCKDOWN',
    color: '#ff2b44',
    accentHex: 0xff243d,
    secondaryHex: 0xff5a26,
    lampHex: 0xff5266,
    fogHex: 0x1a0b16,
    mapFill: 'rgba(150, 22, 38, 0.28)',
  },
};

export const DISTRICT_LIST: DistrictInfo[] = [
  DISTRICTS.financial,
  DISTRICTS.downtown,
  DISTRICTS.industrial,
  DISTRICTS.expressway,
  DISTRICTS.waterfront,
  DISTRICTS.lockdown,
];

// Canonical Shanghai-inspired skyline landmarks (rendered in persistent skyline + detailed geometry)
export const CITY_LANDMARKS: CityLandmark[] = [
  {
    id: 'oriental_pearl',
    name: 'ORIENTAL NEON PEARL',
    district: 'financial',
    x: 180,
    z: 180,
    height: 365,
    color: '#ff38c8',
  },
  {
    id: 'shanghai_helix',
    name: 'PUDONG HELIX TOWER',
    district: 'financial',
    x: 540,
    z: -180,
    height: 410,
    color: '#00f0ff',
  },
  {
    id: 'sky_arch',
    name: 'WORLD FINANCIAL ARCH',
    district: 'financial',
    x: 540,
    z: 540,
    height: 375,
    color: '#4da8ff',
  },
  {
    id: 'downtown_twin',
    name: 'NEON NEXUS TWIN SPIRES',
    district: 'downtown',
    x: -1620,
    z: -900,
    height: 245,
    color: '#ff2bd6',
  },
  {
    id: 'waterfront_beacon',
    name: 'HUANGPU HARBOR LIGHTHOUSE',
    district: 'waterfront',
    x: -1980,
    z: 1980,
    height: 115,
    color: '#ffd166',
  },
  {
    id: 'industrial_foundry',
    name: 'EAST PORT MEGA REFINERY',
    district: 'industrial',
    x: 1980,
    z: -900,
    height: 140,
    color: '#ff8c24',
  },
  {
    id: 'expressway_hub',
    name: 'NORTH SKYWAY INTERCHANGE',
    district: 'expressway',
    x: 180,
    z: 1620,
    height: 165,
    color: '#2ce0ff',
  },
  {
    id: 'lockdown_gate',
    name: 'FINAL ESCAPE GATE',
    district: 'lockdown',
    x: CITY_DESTINATION.x,
    z: CITY_DESTINATION.z,
    height: 175,
    color: '#ff243d',
  },
];

// Close-up sculpted Blender 5.3.1 Hero Megatower plazas (strictly off-road, off-train, off-skyway!)
export const HERO_MEGATOWER_PADS: {
  kind: 'twister' | 'portal' | 'pagoda';
  x: number;
  z: number;
  rot: number;
  accentHex: number;
  facade: 'diagrid_glass' | 'corporate_smoked' | 'artdeco_bronze';
}[] = [
  { kind: 'twister', x: -1690, z: -1870, rot: 0.35, accentHex: 0x00f0ff, facade: 'diagrid_glass' },
  { kind: 'portal',  x:  -110, z:   100, rot: 0.00, accentHex: 0x26d8ff, facade: 'corporate_smoked' },
  { kind: 'pagoda',  x:   115, z:   500, rot: 0.00, accentHex: 0xffc852, facade: 'artdeco_bronze' },
  { kind: 'twister', x: -1555, z:  1520, rot: 1.15, accentHex: 0x38d8ff, facade: 'diagrid_glass' },
  { kind: 'pagoda',  x: -1910, z:  -900, rot: 0.78, accentHex: 0xff3bd8, facade: 'artdeco_bronze' },
];

// ------------------------------------------------------------------
// Huangpu-inspired curved river channel separating West Puxi (Downtown/Waterfront)
// from East Pudong (Financial/Expressway), opening into Northern Waterfront Harbor Bay.
// ------------------------------------------------------------------
export function riverCenterX(z: number): number {
  // Smooth sweeping S-curve from South (-3000) through Central Waterfront to North Harbor (+3000)
  return -660 + Math.sin(z * 0.00085) * 180 - Math.cos(z * 0.00042) * 70;
}

export function riverHalfWidth(z: number): number {
  // Widens gracefully toward the northern harbor waterfront
  const north = Math.max(0, (z - 900) / 2100);
  return 68 + north * 52;
}

export function isHarborBay(x: number, z: number): boolean {
  // Northern-West coastal bay opening smoothly behind the Waterfront promenade
  return z > 2480 && x < -420;
}

export function isWaterAt(x: number, z: number, pad = 0): boolean {
  if (z > 2480 - pad && x < -420 + pad) return true;
  const rx = riverCenterX(z);
  const hw = riverHalfWidth(z) + pad;
  return Math.abs(x - rx) <= hw;
}

export function districtIdAt(x: number, z: number): DistrictId {
  // District F: Final Lockdown Zone (Far North-East)
  if (x >= 1080 && z >= 1080) return 'lockdown';

  // District E: Waterfront District (North-West coast & riverfront)
  if (x <= -720 && z >= 600) return 'waterfront';

  // District D: Expressway District (North-Central sweeping interchanges & elevated highway belt)
  if (z >= 1080 && x > -720 && x < 1080) return 'expressway';

  // District C: Industrial District (East & South-East freight/container zone)
  if (x >= 1080 && z < 1080) return 'industrial';

  // District A: Financial District (Central-East Pudong skyscraper core)
  if (x >= -540 && x < 1080 && z >= -960 && z < 1080) return 'financial';

  // District B: Neon Downtown (South-West & South-Central dense neon streets — Start Area!)
  return 'downtown';
}

export function districtInfoAt(x: number, z: number): DistrictInfo {
  return DISTRICTS[districtIdAt(x, z)];
}
