// Phase 8 Cyber-Megacity VFX & Architectural Decoration Engine:
// - ZERO Sakura trees/petals/Bio-Domes (pure futuristic Asian cyberpunk metropolis!)
// - 116+ Diverse 3D Skyscraper Holograms across 8 distinct Blender 3D types (GPU-instanced!)
// - 160+ Framed City-Style Skyscraper Mega-Posters & Tall Vertical Banners (2 batched atlases!)
// - 24 Shibuya-Style 90° Wrap-Around Curved Corner LED Jumbotrons
// - 6 Hovering Blade-Runner Cyber-Blimps with sweeping downward searchlights
// - 48 Animated Exterior Glass Skyscraper Elevators
// - 120 Sidewalk Cyber-Kiosks & Illuminated Vending Banks
// - Preserved Neon Waterfall Canyons, Smokestack Refineries, District F Cyber Citadel,
//   14 Anchored Glass Sky-Bridges, 40 Flying Spinners & 10 Tokyo Loop Cyber-Buses.

import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { CHUNK_SIZE, EXTENT } from '../core/Config';
import { hash01 } from '../utils/math';
import { computeChunkLots } from './BuildingGenerator';
import { riverCenterX, riverHalfWidth } from './Districts';
import type { DistrictId } from '../types';
import type { RoadGraph } from './RoadGraph';

interface DragonOrbit {
  mesh: THREE.Mesh;
  cx: number;
  cy: number;
  cz: number;
  radius: number;
  speed: number;
  phase: number;
  bobAmp: number;
  dir: number;
}

interface KoiSwim {
  mesh: THREE.Mesh;
  cx: number;
  cy: number;
  cz: number;
  rx: number;
  rz: number;
  speed: number;
  phase: number;
}

interface SpinnerFlight {
  x: number;
  y: number;
  z: number;
  alongX: boolean;
  dir: number;
  speed: number;
  bank: number;
}

interface BusRoute {
  x: number;
  z: number;
  alongX: boolean;
  dir: number;
  speed: number;
  minCoord: number;
  maxCoord: number;
}

interface BlimpFlight {
  grp: THREE.Group;
  beam: THREE.Mesh;
  cx: number;
  cy: number;
  cz: number;
  rx: number;
  rz: number;
  speed: number;
  phase: number;
}

interface ElevTrack {
  x: number;
  z: number;
  ry: number;
  yMin: number;
  yMax: number;
  speed: number;
  phase: number;
}

interface FrontTower {
  x: number;
  z: number;
  w: number;
  d: number;
  h: number;
  district: DistrictId;
  seed: number;
  frontRowX: boolean;
  frontRowZ: boolean;
  nearRoadX: number;
  nearRoadZ: number;
  priority: number;
}

export class NeoTokyoVFX {
  group = new THREE.Group();

  private shaderMats: THREE.ShaderMaterial[] = [];
  private dragons: DragonOrbit[] = [];
  private kois: KoiSwim[] = [];
  private haloRings: { grp: THREE.Group; speed: number }[] = [];
  private citadelBeams: THREE.Mesh[] = [];
  private blimps: BlimpFlight[] = [];

  private elevInst: THREE.InstancedMesh | null = null;
  private elevTracks: ElevTrack[] = [];

  private spinnerBodyInst: THREE.InstancedMesh | null = null;
  private spinnerGlowInst: THREE.InstancedMesh | null = null;
  private spinnerTrailInst: THREE.InstancedMesh | null = null;
  private spinners: SpinnerFlight[] = [];

  private busBodyInst: THREE.InstancedMesh | null = null;
  private busGlassInst: THREE.InstancedMesh | null = null;
  private busGlowInst: THREE.InstancedMesh | null = null;
  private buses: BusRoute[] = [];

  private frontTowers: FrontTower[] = [];
  private widePosterTex: THREE.Texture | null = null;
  private tallPosterTex: THREE.Texture | null = null;

  // Pre-allocated scratch math objects (zero GC allocations inside update!)
  private m4 = new THREE.Matrix4();
  private q = new THREE.Quaternion();
  private qBank = new THREE.Quaternion();
  private v = new THREE.Vector3();
  private s = new THREE.Vector3(1, 1, 1);
  private up = new THREE.Vector3(0, 1, 0);
  private fwd = new THREE.Vector3(0, 0, 1);

  build(parent: THREE.Group, graph: RoadGraph): void {
    this.group.name = 'NeoTokyo2099VFX';
    parent.add(this.group);

    this.frontTowers = this.collectFrontRowTowers(graph);

    if (typeof window !== 'undefined') {
      const tl = new THREE.TextureLoader();
      this.widePosterTex = tl.load('./textures/posters/poster_atlas_wide.jpg');
      this.widePosterTex.colorSpace = THREE.SRGBColorSpace;
      this.widePosterTex.anisotropy = 4;

      this.tallPosterTex = tl.load('./textures/posters/poster_atlas_tall.jpg');
      this.tallPosterTex.colorSpace = THREE.SRGBColorSpace;
      this.tallPosterTex.anisotropy = 4;
    }

    // 1. 160+ Framed Skyscraper Mega-Posters & Towering Vertical Banners (2 batched draw calls!)
    this.buildSkyscraperMegaPosters();
    // 2. Crown Translucent Art Holograms on High-Rise Spires
    this.buildMonumentalHologramBillboards();
    // 3. Preserved Iconic Environment Sites & Atmospheric Details
    this.buildNeonWaterfallCanyons();
    this.buildVolumetricStreetHaze();
    this.buildRamenLanternRows();
    this.buildSidewalkNeonPools();
    // 4. Load Blender 3D Kits: 116+ 3D Holograms, Shibuya Corner LEDs, Cyber-Blimps, Elevators, Kiosks, Citadel & Sky-Bridges!
    this.loadBlenderNeoTokyoKit();
    this.loadBlenderMegacityPack();
    this.loadBlenderCitadelAndSkyBridges();
  }

  // ------------------------------------------------------------------
  // COLLECT REAL UNOBSTRUCTED FRONT-ROW SKYSCRAPERS ACROSS ALL 6 DISTRICTS
  // ------------------------------------------------------------------
  private collectFrontRowTowers(graph: RoadGraph): FrontTower[] {
    const roadXs = [-1800, -1440, -1080, -360, 0, 360, 720, 1080, 1440, 1800, 2160];
    const roadZs = [-2160, -1800, -1440, -1080, -720, -360, 0, 360, 720, 1080, 1440, 1800, 2160];
    const out: FrontTower[] = [];
    const halfChunks = Math.ceil(EXTENT / CHUNK_SIZE);

    for (let cx = -halfChunks; cx < halfChunks; cx++) {
      for (let cz = -halfChunks; cz < halfChunks; cz++) {
        const lots = computeChunkLots(cx, cz, graph);
        for (let i = 0; i < lots.length; i++) {
          const b = lots[i];
          if (b.archetype === 8 || b.h < 28) continue;

          let bestDX = 9999, nearX = 0;
          for (const rx of roadXs) {
            const d = Math.abs(b.x - rx);
            if (d < bestDX) { bestDX = d; nearX = rx; }
          }
          let bestDZ = 9999, nearZ = 0;
          for (const rz of roadZs) {
            const d = Math.abs(b.z - rz);
            if (d < bestDZ) { bestDZ = d; nearZ = rz; }
          }

          const frontRowX = bestDX >= 14 && (bestDX - b.w * 0.5) <= 32 && b.d >= 14;
          const frontRowZ = bestDZ >= 14 && (bestDZ - b.d * 0.5) <= 32 && b.w >= 14;
          if (!frontRowX && !frontRowZ) continue;

          const onStart = Math.abs(b.x - (-1800)) < 68 && b.z >= -2160 && b.z <= -720;
          const onFin   = Math.abs(b.x - 0) < 190 && b.z >= -480 && b.z <= 760;
          const onWater = Math.abs(b.x - (-1440)) < 85 && b.z >= 720 && b.z <= 1920;
          const onLock  = b.x >= 1620 && b.z >= 1440;
          const bonus = onStart ? 95 : onFin ? 85 : onWater ? 65 : onLock ? 60 : 0;

          out.push({
            x: b.x, z: b.z, w: b.w, d: b.d, h: b.h,
            district: b.district, seed: b.seed,
            frontRowX, frontRowZ, nearRoadX: nearX, nearRoadZ: nearZ,
            priority: b.h * 0.38 + bonus + (frontRowX && frontRowZ ? 24 : 0) + hash01(b.seed * 61.3) * 14,
          });
        }
      }
    }
    out.sort((a, b) => b.priority - a.priority);
    return out;
  }

  // ------------------------------------------------------------------
  // 1. NA-SAFE GPU HOLOGRAM & LED POSTER SHADERS
  // ------------------------------------------------------------------
  private makeCreatureHoloShader(
    primaryHex: number,
    secondaryHex: number,
    waveAmp: number,
    waveFreq: number,
    waveSpeed: number,
    isKoi = false
  ): THREE.ShaderMaterial {
    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      uniforms: {
        uTime: { value: 0 },
        uColA: { value: new THREE.Color(primaryHex) },
        uColB: { value: new THREE.Color(secondaryHex) },
        uWaveAmp: { value: waveAmp },
        uWaveFreq: { value: waveFreq },
        uWaveSpeed: { value: waveSpeed },
      },
      vertexShader: `
        uniform float uTime;
        uniform float uWaveAmp;
        uniform float uWaveFreq;
        uniform float uWaveSpeed;
        varying vec3 vWorldPos;
        varying vec3 vWorldNormal;
        varying float vSpine;

        void main() {
          vec3 p = position;
          float spine = p.z;
          vSpine = spine;
          float tailFactor = ${isKoi ? 'smoothstep(-7.0, 9.0, spine)' : '0.35 + 0.65 * smoothstep(-20.0, 22.0, spine)'};
          float phase = spine * uWaveFreq - uTime * uWaveSpeed;
          p.x += sin(phase) * uWaveAmp * tailFactor;
          p.y += cos(phase * 0.72 + 1.1) * (uWaveAmp * ${isKoi ? '0.22' : '0.52'}) * tailFactor;
          float gGate = step(0.965, sin(uTime * 1.7 + spine * 0.08));
          p.x += gGate * sin(p.y * 19.0 + uTime * 42.0) * 0.45;
          vec4 wp = modelMatrix * vec4(p, 1.0);
          vWorldPos = wp.xyz;
          vWorldNormal = normalize(mat3(modelMatrix) * (normal + vec3(1e-5)));
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform vec3 uColA;
        uniform vec3 uColB;
        varying vec3 vWorldPos;
        varying vec3 vWorldNormal;
        varying float vSpine;

        void main() {
          vec3 V = normalize(cameraPosition - vWorldPos + vec3(1e-5));
          vec3 N = normalize(vWorldNormal + vec3(1e-5));
          float fresnel = pow(max(0.0001, 1.0 - abs(dot(N, V))), 2.0);
          float scan = 0.68 + 0.32 * sin(vWorldPos.y * 2.4 - uTime * 7.5);
          float shimmer = 0.85 + 0.15 * sin(vSpine * 1.6 - uTime * 5.2);
          float gradT = clamp(sin(vSpine * 0.09 - uTime * 1.1) * 0.5 + 0.5, 0.0, 1.0);
          vec3 baseCol = mix(uColA, uColB, gradT);
          vec3 col = baseCol * (0.48 + fresnel * 1.65) * scan * shimmer;
          float alpha = clamp((0.26 + fresnel * 0.72) * scan, 0.0, 0.96);
          gl_FragColor = vec4(col, alpha);
        }
      `,
    });
    this.shaderMats.push(mat);
    return mat;
  }

  /**
   * 100% GPU-Animated Instanced 3D Skyscraper Hologram Shader:
   * Spins smoothly around local Y + gentle hover bob + per-instance neon color + Fresnel rim + scanlines!
   * Renders 15-20 giant 3D holograms across the city in ONE SINGLE DRAW CALL!
   */
  private makeInstanced3DHoloShader(rotSpeed: number, bobAmp: number): THREE.ShaderMaterial {
    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      uniforms: {
        uTime: { value: 0 },
        uRotSpeed: { value: rotSpeed },
        uBobAmp: { value: bobAmp },
      },
      vertexShader: `
        uniform float uTime;
        uniform float uRotSpeed;
        uniform float uBobAmp;
        varying vec3 vWorldPos;
        varying vec3 vWorldNormal;
        varying vec3 vTint;

        void main() {
          // Derive deterministic per-instance phase from instance world translation!
          vec3 iOrigin = vec3(instanceMatrix[3][0], instanceMatrix[3][1], instanceMatrix[3][2]);
          float phase = fract(sin(dot(iOrigin.xz, vec2(12.9898, 78.233))) * 43758.5453) * 6.2831;

          // Smooth GPU Y-axis rotation + gentle anti-gravity hover bob!
          float ang = uTime * uRotSpeed + phase;
          float c = cos(ang), s = sin(ang);
          vec3 lp = position;
          vec3 rp = vec3(c * lp.x - s * lp.z, lp.y + sin(uTime * 1.6 + phase) * uBobAmp, s * lp.x + c * lp.z);
          vec3 rn = vec3(c * normal.x - s * normal.z, normal.y, s * normal.x + c * normal.z);

          vec4 wp = modelMatrix * instanceMatrix * vec4(rp, 1.0);
          vWorldPos = wp.xyz;
          vWorldNormal = normalize(mat3(modelMatrix) * mat3(instanceMatrix) * (rn + vec3(1e-5)));
          #ifdef USE_INSTANCING_COLOR
            vTint = instanceColor;
          #else
            vTint = vec3(0.2, 0.9, 1.0);
          #endif
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform float uTime;
        varying vec3 vWorldPos;
        varying vec3 vWorldNormal;
        varying vec3 vTint;

        void main() {
          vec3 V = normalize(cameraPosition - vWorldPos + vec3(1e-5));
          vec3 N = normalize(vWorldNormal + vec3(1e-5));
          float fres = pow(max(0.0001, 1.0 - abs(dot(N, V))), 1.85);
          float scan = 0.72 + 0.28 * sin(vWorldPos.y * 2.2 - uTime * 6.5);
          float pulse = 0.88 + 0.12 * sin(uTime * 2.8 + vWorldPos.x * 0.03);
          vec3 col = vTint * (0.42 + fres * 1.45) * scan * pulse;
          float alpha = clamp((0.24 + fres * 0.68) * scan, 0.0, 0.94);
          gl_FragColor = vec4(col, alpha);
        }
      `,
    });
    this.shaderMats.push(mat);
    return mat;
  }

  /**
   * Solid Glowing Architectural LED Mega-Poster Shader:
   * Proper sRGB -> Linear HDR decode so posters render razor-sharp, deep & richly saturated under ACES tone mapping!
   */
  private makeLedPosterShader(tex: THREE.Texture, boost = 1.65): THREE.ShaderMaterial {
    const mat = new THREE.ShaderMaterial({
      side: THREE.DoubleSide,
      uniforms: {
        uTime: { value: 0 },
        uMap: { value: tex },
        uBoost: { value: boost },
      },
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vWorldPos;
        void main() {
          vUv = uv;
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform sampler2D uMap;
        uniform float uBoost;
        varying vec2 vUv;
        varying vec3 vWorldPos;

        void main() {
          vec3 srgb = texture2D(uMap, vUv).rgb;
          // Decode sRGB -> Linear so blacks stay deep obsidian & neon accents pop vividly!
          vec3 col = pow(max(vec3(0.0001), srgb), vec3(2.15));
          float scan = 0.92 + 0.08 * sin(vWorldPos.y * 9.5 - uTime * 3.2);
          float sheen = exp(-pow(max(0.0001, fract(vUv.x * 0.7 + vUv.y * 0.35 - uTime * 0.06) - 0.5) * 18.0, 2.0)) * 0.14;
          vec3 finalCol = (col * uBoost + vec3(sheen * 0.35, sheen * 0.65, sheen)) * scan;
          gl_FragColor = vec4(finalCol, 1.0);
        }
      `,
    });
    this.shaderMats.push(mat);
    return mat;
  }

  private makeHoloBillboardShader(tex: THREE.Texture, tintHex: number, boost = 1.55): THREE.ShaderMaterial {
    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      uniforms: {
        uTime: { value: 0 },
        uMap: { value: tex },
        uTint: { value: new THREE.Color(tintHex) },
        uBoost: { value: boost },
      },
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vWorldPos;
        void main() {
          vUv = uv;
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform sampler2D uMap;
        uniform vec3 uTint;
        uniform float uBoost;
        varying vec2 vUv;
        varying vec3 vWorldPos;

        void main() {
          float gPulse = step(0.975, sin(uTime * 1.4 + vWorldPos.x * 0.01));
          float band = step(0.82, fract(vUv.y * 9.0 + uTime * 2.8));
          vec2 uv = vUv;
          uv.x += gPulse * band * 0.018 * sin(uTime * 55.0);

          float r = texture2D(uMap, uv + vec2(0.0028, 0.0)).r;
          float g = texture2D(uMap, uv).g;
          float b = texture2D(uMap, uv - vec2(0.0028, 0.0)).b;
          vec3 texCol = vec3(r, g, b);

          float ex = smoothstep(0.0, 0.12, vUv.x) * smoothstep(1.0, 0.88, vUv.x);
          float ey = smoothstep(0.0, 0.10, vUv.y) * smoothstep(1.0, 0.90, vUv.y);
          float scan = 0.78 + 0.22 * sin(vUv.y * 220.0 - uTime * 10.5);
          float sweep = exp(-pow(max(0.0001, fract(vUv.y - uTime * 0.16) - 0.5) * 14.0, 2.0)) * 0.35;

          float luma = dot(texCol, vec3(0.299, 0.587, 0.114));
          float alpha = smoothstep(0.035, 0.24, luma) * ex * ey * 0.94;
          if (alpha < 0.01) discard;
          gl_FragColor = vec4(texCol * uTint * uBoost * (scan + sweep), alpha);
        }
      `,
    });
    this.shaderMats.push(mat);
    return mat;
  }

  // ------------------------------------------------------------------
  // 2. 160+ FRAMED SKYSCRAPER MEGA-POSTERS & TALL VERTICAL BANNERS (2 DRAW CALLS TOTAL!)
  // ------------------------------------------------------------------
  private buildSkyscraperMegaPosters(): void {
    if (!this.widePosterTex || !this.tallPosterTex) return;

    const widePos: number[] = [];
    const wideUv: number[] = [];
    const tallPos: number[] = [];
    const tallUv: number[] = [];
    const framePos: number[] = [];
    const frameNorm: number[] = [];

    const pushQuad = (
      posArr: number[], uvArr: number[],
      cx: number, cy: number, cz: number,
      w: number, h: number, nx: number, nz: number,
      u0: number, v0: number, u1: number, v1: number
    ) => {
      // Right vector tangent to outward normal (nx, 0, nz) so texture NEVER mirrors!
      // Facing +Z (nx=0, nz=1) -> right = (+1, 0, 0)
      // Facing -Z (nx=0, nz=-1) -> right = (-1, 0, 0)
      // Facing +X (nx=1, nz=0) -> right = (0, 0, -1)
      // Facing -X (nx=-1, nz=0) -> right = (0, 0, +1)
      const rx = nz;
      const rz = -nx;
      const hw = w * 0.5;
      const hh = h * 0.5;

      const x0 = cx - rx * hw, y0 = cy - hh, z0 = cz - rz * hw;
      const x1 = cx + rx * hw, y1 = cy - hh, z1 = cz + rz * hw;
      const x2 = cx + rx * hw, y2 = cy + hh, z2 = cz + rz * hw;
      const x3 = cx - rx * hw, y3 = cy + hh, z3 = cz - rz * hw;

      posArr.push(x0, y0, z0, x1, y1, z1, x2, y2, z2, x0, y0, z0, x2, y2, z2, x3, y3, z3);
      uvArr.push(u0, v0, u1, v0, u1, v1, u0, v0, u1, v1, u0, v1);

      // Sleek dark metallic backing bezel slightly behind the LED face!
      const bx = cx - nx * 0.35, bz = cz - nz * 0.35;
      const fhw = hw + 0.55, fhh = hh + 0.55;
      const fx0 = bx - rx * fhw, fy0 = cy - fhh, fz0 = bz - rz * fhw;
      const fx1 = bx + rx * fhw, fy1 = cy - fhh, fz1 = bz + rz * fhw;
      const fx2 = bx + rx * fhw, fy2 = cy + fhh, fz2 = bz + rz * fhw;
      const fx3 = bx - rx * fhw, fy3 = cy + fhh, fz3 = bz - rz * fhw;
      framePos.push(fx0, fy0, fz0, fx1, fy1, fz1, fx2, fy2, fz2, fx0, fy0, fz0, fx2, fy2, fz2, fx3, fy3, fz3);
      for (let k = 0; k < 6; k++) frameNorm.push(nx, 0, nz);
    };

    const placed: { x: number; z: number }[] = [];
    let wideCount = 0;
    let tallCount = 0;

    for (let i = 0; i < this.frontTowers.length && (wideCount + tallCount) < 520; i++) {
      const t = this.frontTowers[i];
      let tooClose = false;
      for (const p of placed) {
        if (Math.hypot(t.x - p.x, t.z - p.z) < 22) { tooClose = true; break; }
      }
      if (tooClose) continue;

      // Stand-off +1.65m cleanly clears ALL Phase 4.5 3D skyscraper vertical fins & corner piers!
      const mounts: { cx: number; cz: number; nx: number; nz: number; span: number }[] = [];
      if (t.frontRowZ) {
        const nz = t.z > t.nearRoadZ ? -1 : 1;
        mounts.push({ cx: t.x, cz: t.z + nz * (t.d * 0.5 + 1.65), nx: 0, nz, span: t.w });
      }
      if (t.frontRowX) {
        const nx = t.x > t.nearRoadX ? -1 : 1;
        mounts.push({ cx: t.x + nx * (t.w * 0.5 + 1.65), cz: t.z, nx, nz: 0, span: t.d });
      }

      let addedHere = false;
      for (let mIdx = 0; mIdx < mounts.length; mIdx++) {
        const m = mounts[mIdx];
        const rPick = hash01(t.seed * 83.1 + mIdx * 17.7);

        // Tall vertical multi-story skyscraper banner (~38% of tall skyscrapers h >= 44m!)
        if (t.h >= 44 && rPick < 0.38 && tallCount < 220) {
          const bw = Math.min(m.span * 0.48, 12.5);
          const bh = Math.min(t.h * 0.66, bw * 3.4, 44);
          if (bw < 6.0 || bh < 18) continue;
          const cy = Math.min(t.h - bh * 0.5 - 3.0, Math.max(bh * 0.5 + 8.5, 27));
          const latOff = (hash01(t.seed * 29.3) > 0.5 ? 1 : -1) * Math.min(4.2, (m.span - bw) * 0.28);
          const rx = m.nz, rz = -m.nx;
          const colIdx = Math.floor(hash01(t.seed * 141.7 + mIdx * 9) * 4) % 4;
          const u0 = colIdx * 0.25 + 0.004;
          const u1 = (colIdx + 1) * 0.25 - 0.004;
          pushQuad(tallPos, tallUv, m.cx + rx * latOff, cy, m.cz + rz * latOff, bw, bh, m.nx, m.nz, u0, 0.004, u1, 0.996);
          tallCount++;
          addedHere = true;
        } else if (wideCount < 300) {
          // Giant Framed Wide/16:9 Cyberpunk LED Mega-Poster mounted right at eye-catching height (y = 15..29m!)
          const pw = Math.min(m.span * 0.90, 28.0);
          const ph = Math.min(pw * 0.65, t.h * 0.46, 18.5);
          if (pw < 11 || ph < 7.0) continue;
          const cy = Math.min(t.h - ph * 0.5 - 3.5, Math.max(ph * 0.5 + 8.5, 19.5 + hash01(t.seed * 19.1) * 8.0));

          let slot = Math.floor(hash01(t.seed * 113.7 + mIdx * 11.3) * 5);
          if (t.district === 'lockdown') slot = hash01(t.seed * 37.1) < 0.72 ? 5 : 3;
          else if (t.district === 'financial') slot = [2, 3, 0, 1, 3][slot];
          else if (t.district === 'industrial') slot = hash01(t.seed * 53.3) < 0.45 ? 5 : 0;

          const col = slot % 2;
          const rowFromTop = Math.floor(slot / 2);
          const u0 = col * 0.5 + 0.004;
          const u1 = (col + 1) * 0.5 - 0.004;
          const v1 = 1.0 - rowFromTop / 3.0 - 0.004;
          const v0 = 1.0 - (rowFromTop + 1) / 3.0 + 0.004;

          pushQuad(widePos, wideUv, m.cx, cy, m.cz, pw, ph, m.nx, m.nz, u0, v0, u1, v1);
          wideCount++;
          addedHere = true;
        }
      }
      if (addedHere) placed.push({ x: t.x, z: t.z });
    }

    // 1 single batched draw call for all Wide LED Mega-Posters (crisp linear-decoded HDR glow!)
    if (widePos.length > 0) {
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(widePos, 3));
      geo.setAttribute('uv', new THREE.Float32BufferAttribute(wideUv, 2));
      const mesh = new THREE.Mesh(geo, this.makeLedPosterShader(this.widePosterTex, 1.72));
      mesh.matrixAutoUpdate = false;
      mesh.updateMatrix();
      this.group.add(mesh);
    }

    // 1 single batched draw call for all Tall Vertical Skyscraper Banners!
    if (tallPos.length > 0) {
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(tallPos, 3));
      geo.setAttribute('uv', new THREE.Float32BufferAttribute(tallUv, 2));
      const mesh = new THREE.Mesh(geo, this.makeLedPosterShader(this.tallPosterTex, 1.78));
      mesh.matrixAutoUpdate = false;
      mesh.updateMatrix();
      this.group.add(mesh);
    }

    // 1 single batched draw call for all dark steel billboard frames!
    if (framePos.length > 0) {
      const fGeo = new THREE.BufferGeometry();
      fGeo.setAttribute('position', new THREE.Float32BufferAttribute(framePos, 3));
      fGeo.setAttribute('normal', new THREE.Float32BufferAttribute(frameNorm, 3));
      const fMat = new THREE.MeshStandardMaterial({
        color: 0x0e1320, metalness: 0.84, roughness: 0.34,
      });
      const fMesh = new THREE.Mesh(fGeo, fMat);
      fMesh.layers.set(1);
      fMesh.matrixAutoUpdate = false;
      fMesh.updateMatrix();
      this.group.add(fMesh);
    }
  }

  // ------------------------------------------------------------------
  // 3. TRANSLUCENT CROWN ART HOLOGRAMS BOLTED TO SCULPTED HERO MEGATOWERS & HIGH SPIRES
  // ------------------------------------------------------------------
  private buildMonumentalHologramBillboards(): void {
    if (typeof window === 'undefined') return;
    const loader = new THREE.TextureLoader();
    const loadTex = (path: string): THREE.Texture => {
      const t = loader.load(path);
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 4;
      return t;
    };

    const catalog = [
      { mat: this.makeHoloBillboardShader(loadTex('./textures/holograms/holo_cyber_girl.jpg'),    0xffffff, 1.56), aspect: 1.00 },
      { mat: this.makeHoloBillboardShader(loadTex('./textures/holograms/holo_neon_samurai.jpg'), 0xd8f6ff, 1.60), aspect: 1.00 },
      { mat: this.makeHoloBillboardShader(loadTex('./textures/holograms/holo_dragon_mural.jpg'), 0xffdcff, 1.66), aspect: 0.58 },
      { mat: this.makeHoloBillboardShader(loadTex('./textures/holograms/holo_kaze_corp.jpg'),    0xe8faff, 1.52), aspect: 1.78 },
    ];

    // Bolt monumental translucent holograms onto our 5 real sculpted Hero Megatowers + upper crowns of tall landmark towers!
    const mounts: { x: number; y: number; z: number; w: number; h: number; ry: number; idx: number }[] = [
      // Start Twister Megatower (-1690, -1870)
      { x: -1706, y: 58, z: -1894, w: 50, h: 50, ry: Math.PI - 0.22, idx: 0 },
      // Downtown West Pagoda (-1910, -900)
      { x: -1910, y: 66, z: -926,  w: 38, h: 64, ry: Math.PI,        idx: 2 },
      // Financial Portal Arcology (-110, 100)
      { x: -110,  y: 70, z: 72,    w: 54, h: 54, ry: Math.PI,        idx: 1 },
      // Financial Pagoda Megatower (115, 500)
      { x: 115,   y: 76, z: 472,   w: 66, h: 37, ry: Math.PI,        idx: 3 },
      // Waterfront Twister Megatower (-1555, 1520)
      { x: -1555, y: 58, z: 1495,  w: 48, h: 48, ry: Math.PI,        idx: 0 },
    ];

    // Plus 14 upper-spire translucent art holograms bolted cleanly onto the tallest front-row skyscrapers!
    let extra = 0;
    for (let i = 0; i < this.frontTowers.length && extra < 14; i++) {
      const t = this.frontTowers[i];
      if (t.h < 78 || t.district === 'industrial') continue;
      if (!t.frontRowZ || t.z <= t.nearRoadZ) continue;
      const spec = catalog[extra % 4];
      const w = Math.min(t.w * 0.92, 42);
      const h = Math.min(w / spec.aspect, 52);
      mounts.push({
        x: t.x, y: t.h - h * 0.5 - 4, z: t.z - (t.d * 0.5 + 1.25),
        w, h, ry: Math.PI, idx: extra % 4,
      });
      extra++;
    }

    for (const m of mounts) {
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(m.w, m.h), catalog[m.idx].mat);
      mesh.position.set(m.x, m.y, m.z);
      mesh.rotation.y = m.ry;
      mesh.matrixAutoUpdate = false;
      mesh.updateMatrix();
      this.group.add(mesh);
    }
  }

  // ------------------------------------------------------------------
  // 4. REALISTIC ARCHITECTURAL HYDRO-SPILLWAY WATERFALLS ALONG HUANGPU RIVER
  // Solid grounded basalt-concrete dam walls + curved 3D parabolic plunging cascades
  // + churning plunge-pool whitewater collars + animated river ripples + backlit mist!
  // ------------------------------------------------------------------
  private buildNeonWaterfallCanyons(): void {
    // Helper: Curved 3D Parabolic Water Cascade Geometry (rolls smoothly over spillway crest & accelerates down!)
    const makeCascadeGeo = (width: number, height: number, forwardReach: number, outwardOffset = 0): THREE.BufferGeometry => {
      const segW = 18;
      const segH = 26;
      const pos: number[] = [];
      const uvs: number[] = [];
      const idx: number[] = [];
      for (let iy = 0; iy <= segH; iy++) {
        // v = 1 at top spillway lip, v = 0 at river impact surface
        const v = 1.0 - iy / segH;
        const drop = 1.0 - v; // 0 at crest -> 1 at plunge pool
        // Smooth rollover crest transitioning into gravitational parabolic trajectory
        const y = height * Math.pow(v, 0.92) - 0.35;
        const reach = (Math.pow(drop, 0.58) * forwardReach) + outwardOffset;
        // Slight realistic rocky ledge splash deflection around drop = 0.45
        const ledgeBump = Math.exp(-Math.pow((drop - 0.46) * 7.5, 2.0)) * 1.15;
        for (let ix = 0; ix <= segW; ix++) {
          const u = ix / segW;
          const x = (u - 0.5) * width;
          // Organic scalloped water curtain depth variation across width
          const flute = Math.sin(u * Math.PI * 5.0) * 0.42 * drop + Math.cos(u * Math.PI * 9.0) * 0.22 * drop;
          const z = reach + ledgeBump + flute;
          pos.push(x, y, z);
          uvs.push(u, v);
        }
      }
      const stride = segW + 1;
      for (let iy = 0; iy < segH; iy++) {
        for (let ix = 0; ix < segW; ix++) {
          const a = iy * stride + ix;
          const b = a + 1;
          const c = a + stride;
          const d = c + 1;
          idx.push(a, c, b, b, c, d);
        }
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
      geo.setIndex(idx);
      geo.computeVertexNormals();
      return geo;
    };

    // Layer 1: Physical Alpha-Blended Nighttime Waterfall Core Shader (dark teal liquid + frothy moonlit whitewater!)
    const waterfallCoreMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      uniforms: { uTime: { value: 0 } },
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vWorldPos;
        varying vec3 vNormalW;
        void main() {
          vUv = uv;
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          vNormalW = normalize(mat3(modelMatrix) * (normal + vec3(1e-5)));
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform float uTime;
        varying vec2 vUv;
        varying vec3 vWorldPos;
        varying vec3 vNormalW;

        float hash2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
        float vnoise(vec2 p) {
          vec2 i = floor(p); vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(hash2(i), hash2(i + vec2(1.0, 0.0)), f.x),
            mix(hash2(i + vec2(0.0, 1.0)), hash2(i + vec2(1.0, 1.0)), f.x),
            f.y
          );
        }
        float fbm(vec2 p) {
          float v = 0.0; float a = 0.5;
          for (int i = 0; i < 4; i++) {
            v += a * vnoise(p);
            p = p * 2.04 + vec2(3.1, 7.4);
            a *= 0.5;
          }
          return v;
        }

        void main() {
          // Gravity accelerates water downward: vUv.y = 1 (top spillway) -> 0 (river impact)
          float drop = 1.0 - vUv.y;
          float accelY = vUv.y * (1.8 + drop * 1.25);
          // Subtle lateral stream meander
          float warp = (vnoise(vec2(vUv.x * 12.0, vUv.y * 2.4 + uTime * 1.1)) - 0.5) * 0.065;

          // Anisotropic high-frequency vertical liquid streams & silk-like whitewater ribbons (NOT blobby clouds!)
          float streamA = fbm(vec2((vUv.x + warp) * 28.0,        accelY * 0.72 + uTime * 2.25));
          float streamB = fbm(vec2((vUv.x - warp * 0.7) * 62.0,  accelY * 1.35 + uTime * 3.85));
          float streamC = vnoise(vec2(vUv.x * 110.0,             accelY * 2.40 + uTime * 5.20));
          float streaks = smoothstep(0.28, 0.82, streamA * 0.48 + streamB * 0.34 + streamC * 0.18);

          // Fine vertical columnar breaks across the spillway width (like real multi-jet dam cascades)
          float jets = 0.72 + 0.28 * sin(vUv.x * 38.0 + streamA * 2.4);

          // Aerated whitewater at top crest rollover, mid-cascade turbulence, and plunging base!
          float crestFoam  = smoothstep(0.88, 0.995, vUv.y) * (0.58 + 0.42 * streamB);
          float plungeFoam = smoothstep(0.22, 0.0, vUv.y) * (0.68 + 0.32 * streamB);
          float foamMask   = clamp(streaks * jets * 0.88 + crestFoam * 0.85 + plungeFoam * 0.92, 0.0, 1.0);

          // Soft organic ragged side edges with fine falling droplets
          float edgeBreak = (streamA - 0.5) * 0.08;
          float sideFade = smoothstep(0.015, 0.12, vUv.x + edgeBreak) * smoothstep(0.985, 0.88, vUv.x - edgeBreak);

          // Realistic nighttime water shading: deep dark teal liquid core + crisp silver-white streams + subtle moonlight rim
          vec3 V = normalize(cameraPosition - vWorldPos + vec3(1e-5));
          vec3 N = normalize(vNormalW + vec3(1e-5));
          float fres = pow(max(0.0001, 1.0 - abs(dot(N, V))), 2.2);
          vec3 deepWater  = vec3(0.022, 0.068, 0.105);
          vec3 aerated    = vec3(0.46, 0.62, 0.74);
          vec3 brightFoam = vec3(0.82, 0.91, 0.98);
          vec3 col = mix(deepWater, aerated, smoothstep(0.22, 0.66, foamMask));
          col = mix(col, brightFoam, smoothstep(0.68, 0.96, foamMask));
          // Subtle cool moon/city rim reflection on curved water shoulder
          col += vec3(0.06, 0.22, 0.34) * (fres * 0.48 + crestFoam * 0.28 + plungeFoam * 0.22);

          float alpha = clamp((0.36 + foamMask * 0.56) * sideFade, 0.0, 0.92);
          if (alpha < 0.02) discard;
          gl_FragColor = vec4(col, alpha);
        }
      `,
    });
    this.shaderMats.push(waterfallCoreMat);

    // Layer 2: Horizontal Churning Plunge-Pool Whitewater Collar & Expanding River Ripples (y = 0.09m!)
    const plungePoolMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      uniforms: { uTime: { value: 0 } },
      vertexShader: `
        varying vec2 vUv;
        void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
      `,
      fragmentShader: `
        uniform float uTime;
        varying vec2 vUv;
        float hash2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
        float vnoise(vec2 p) {
          vec2 i = floor(p); vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(hash2(i), hash2(i + vec2(1.0, 0.0)), f.x),
            mix(hash2(i + vec2(0.0, 1.0)), hash2(i + vec2(1.0, 1.0)), f.x),
            f.y
          );
        }
        void main() {
          // PlaneGeometry rotated -PI/2 puts vUv.y=1 at local -Z (waterfall impact) -> invert so fy=0 at impact, 1 out into river!
          float fy = 1.0 - vUv.y;
          vec2 d = vec2((vUv.x - 0.5) * 1.9, fy * 1.25);
          float r = length(d);
          float n1 = vnoise(vec2(vUv.x * 14.0, fy * 8.0 - uTime * 2.2));
          float n2 = vnoise(vec2(vUv.x * 28.0 + uTime * 0.6, fy * 16.0 - uTime * 3.6));
          float foamTex = n1 * 0.6 + n2 * 0.4;

          // Boiling whitewater core right where cascade strikes the river
          float core = smoothstep(0.68, 0.08, r + (foamTex - 0.5) * 0.25);
          // Outward-expanding concentric foam ripple rings!
          float rings = smoothstep(0.55, 0.92, sin(r * 24.0 - uTime * 4.5 + foamTex * 3.0))
                      * smoothstep(1.05, 0.25, r) * smoothstep(0.08, 0.35, r);
          float sideFade = smoothstep(0.0, 0.14, vUv.x) * smoothstep(1.0, 0.86, vUv.x) * smoothstep(1.0, 0.72, fy);
          float foam = clamp((core * (0.65 + 0.35 * foamTex) + rings * 0.48 * foamTex) * sideFade, 0.0, 0.92);
          if (foam < 0.02) discard;

          vec3 col = mix(vec3(0.45, 0.62, 0.74), vec3(0.86, 0.93, 0.98), clamp(core * 1.1, 0.0, 1.0));
          gl_FragColor = vec4(col, foam * 0.85);
        }
      `,
    });
    this.shaderMats.push(plungePoolMat);

    // Layer 3: Soft Rising Volumetric Backlit Spray Mist (natural cool silver-blue mist, NOT glowing neon!)
    const mistMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      uniforms: { uTime: { value: 0 } },
      vertexShader: `
        varying vec2 vUv;
        void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
      `,
      fragmentShader: `
        uniform float uTime;
        varying vec2 vUv;
        float hash2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
        float vnoise(vec2 p) {
          vec2 i = floor(p); vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(hash2(i), hash2(i + vec2(1.0, 0.0)), f.x),
            mix(hash2(i + vec2(0.0, 1.0)), hash2(i + vec2(1.0, 1.0)), f.x),
            f.y
          );
        }
        void main() {
          vec2 c = (vUv - vec2(0.5, 0.36)) * vec2(1.85, 2.05);
          float radial = exp(-dot(c, c) * 2.6);
          float billow = vnoise(vec2(vUv.x * 5.5 + uTime * 0.22, vUv.y * 4.0 - uTime * 0.55)) * 0.65
                       + vnoise(vec2(vUv.x * 11.0 - uTime * 0.30, vUv.y * 8.5 - uTime * 0.85)) * 0.35;
          float a = radial * smoothstep(0.24, 0.78, billow) * 0.40;
          if (a < 0.01) discard;
          vec3 col = mix(vec3(0.42, 0.56, 0.68), vec3(0.72, 0.84, 0.94), billow);
          gl_FragColor = vec4(col, a);
        }
      `,
    });
    this.shaderMats.push(mistMat);

    // Procedural Wet Stratified Volcanic Basalt Rock PBR Texture (diffuse + bump + damp glistening sheen!)
    const makeWetBasaltTex = (): { map: THREE.CanvasTexture; bump: THREE.CanvasTexture } => {
      const S = 512;
      const cvD = document.createElement('canvas'); cvD.width = cvD.height = S;
      const cvB = document.createElement('canvas'); cvB.width = cvB.height = S;
      const gd = cvD.getContext('2d')!;
      const gb = cvB.getContext('2d')!;
      gd.fillStyle = '#18212d'; gd.fillRect(0, 0, S, S);
      gb.fillStyle = '#808080'; gb.fillRect(0, 0, S, S);
      // Stratified dark volcanic rock layers, mineral veins & vertical wet water streaks!
      for (let i = 0; i < 420; i++) {
        const x = hash01(i * 19.3 + 1) * S;
        const y = hash01(i * 41.7 + 3) * S;
        const w = 18 + hash01(i * 7.1) * 78;
        const h = 4 + hash01(i * 13.9) * 18;
        const lum = 18 + Math.floor(hash01(i * 29.1) * 28);
        gd.fillStyle = `rgb(${lum - 2}, ${lum + 3}, ${lum + 10})`;
        gd.fillRect(x - w * 0.5, y - h * 0.5, w, h);
        const bv = 70 + Math.floor(hash01(i * 53.3) * 120);
        gb.fillStyle = `rgb(${bv},${bv},${bv})`;
        gb.fillRect(x - w * 0.5, y - h * 0.5, w, h);
      }
      // Dark rock fracture seams + wet vertical seepage streaks
      for (let i = 0; i < 95; i++) {
        const x = hash01(i * 71.1) * S;
        gd.strokeStyle = 'rgba(6, 10, 16, 0.55)';
        gd.lineWidth = 1.5 + hash01(i * 3.7) * 2.5;
        gd.beginPath(); gd.moveTo(x, 0); gd.lineTo(x + (hash01(i * 11.3) - 0.5) * 32, S); gd.stroke();
        gb.strokeStyle = 'rgba(20, 20, 20, 0.72)';
        gb.lineWidth = 2.0;
        gb.beginPath(); gb.moveTo(x, 0); gb.lineTo(x + (hash01(i * 11.3) - 0.5) * 32, S); gb.stroke();
      }
      const map = new THREE.CanvasTexture(cvD);
      map.colorSpace = THREE.SRGBColorSpace;
      map.wrapS = map.wrapT = THREE.RepeatWrapping;
      map.repeat.set(2.5, 2.5);
      const bump = new THREE.CanvasTexture(cvB);
      bump.wrapS = bump.wrapT = THREE.RepeatWrapping;
      bump.repeat.set(2.5, 2.5);
      return { map, bump };
    };
    const basaltTex = makeWetBasaltTex();

    const basaltRockMat = new THREE.MeshStandardMaterial({
      map: basaltTex.map, bumpMap: basaltTex.bump, bumpScale: 0.65,
      color: 0x7a8a9c, metalness: 0.06, roughness: 0.66, envMapIntensity: 0.42,
    });
    const wetBoulderMat = new THREE.MeshStandardMaterial({
      map: basaltTex.map, bumpMap: basaltTex.bump, bumpScale: 0.72,
      color: 0x627286, metalness: 0.08, roughness: 0.52, envMapIntensity: 0.50,
    });
    const damConcMat = new THREE.MeshStandardMaterial({
      map: basaltTex.map, color: 0x8e9eb0, metalness: 0.08, roughness: 0.72, envMapIntensity: 0.45,
    });
    const damSteelMat = new THREE.MeshStandardMaterial({
      color: 0x202a3a, metalness: 0.82, roughness: 0.32, envMapIntensity: 1.35,
    });
    const mossMat = new THREE.MeshStandardMaterial({
      color: 0x163829, emissive: 0x05140e, emissiveIntensity: 0.35, metalness: 0.04, roughness: 0.78,
    });

    const zAnchors = [-1155, -990, -82, 82, 990, 1155];
    const siteList: { grp: THREE.Group; bankX: number; z: number; side: number; h: number; w: number; reach: number }[] = [];
    const sprayOriginPos: number[] = [];
    const sprayOriginDir: number[] = [];
    const sprayPhase: number[] = [];

    for (let i = 0; i < zAnchors.length; i++) {
      const z = zAnchors[i];
      const rx = riverCenterX(z);
      const hw = riverHalfWidth(z);
      for (const side of [-1, 1]) {
        const bankX = rx + side * (hw + 12.5);
        const h = 34 + (i % 3) * 5;
        const w = 31 + (i % 2) * 5;
        const reach = 8.4;

        const grp = new THREE.Group();
        grp.position.set(bankX, 0, z);
        grp.rotation.y = side > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;

        // 3 Organic Multi-Jet Curved Parabolic Cascades pouring from the 3 recessed hydro-spillway sluice bays!
        const sy = h / 38.0;
        const sx = w / 34.0;
        const bayH = 34.2 * sy;
        // Center main heavy plunging cascade
        const mainJet = new THREE.Mesh(makeCascadeGeo(11.6 * sx, bayH, reach, 0.0), waterfallCoreMat);
        mainJet.position.set(0, 0, 1.45);
        grp.add(mainJet);
        // Left & Right side spillway streams splitting organically past the sculpted canyon rock islands!
        const leftJet = new THREE.Mesh(makeCascadeGeo(9.4 * sx, bayH * 0.99, reach * 0.92, 0.0), waterfallCoreMat);
        leftJet.position.set(-10.2 * sx, 0, 1.55);
        grp.add(leftJet);
        const rightJet = new THREE.Mesh(makeCascadeGeo(9.4 * sx, bayH * 0.99, reach * 0.95, 0.0), waterfallCoreMat);
        rightJet.position.set(10.2 * sx, 0, 1.55);
        grp.add(rightJet);
        // Airy outer spray veil bridging the turbulent lower half of the canyon
        const outerVeil = new THREE.Mesh(makeCascadeGeo(w * 0.90, bayH * 0.94, reach + 1.5, 0.55), waterfallCoreMat);
        outerVeil.position.set(0, 0, 1.9);
        grp.add(outerVeil);

        // Churning Horizontal Whitewater Plunge Pool & Expanding Concentric Ripples around river boulders!
        const poolGeo = new THREE.PlaneGeometry(w * 1.60, 30);
        poolGeo.rotateX(-Math.PI * 0.5);
        const pool = new THREE.Mesh(poolGeo, plungePoolMat);
        pool.position.set(0, 0.09, reach + 7.2);
        pool.renderOrder = 2;
        grp.add(pool);

        // Layered Billowing Mist Clouds rising off the rocky plunge basin
        const mistFront = new THREE.Mesh(new THREE.PlaneGeometry(w * 1.65, 22), mistMat);
        mistFront.position.set(0, 8.2, reach + 5.6);
        mistFront.layers.set(1);
        const mistSide = new THREE.Mesh(new THREE.PlaneGeometry(w * 1.40, 18), mistMat);
        mistSide.position.set(0, 6.8, reach + 9.2);
        mistSide.rotation.y = 0.28;
        mistSide.layers.set(1);
        grp.add(mistFront, mistSide);

        grp.matrixAutoUpdate = false;
        grp.updateMatrix();
        this.group.add(grp);
        siteList.push({ grp, bankX, z, side, h, w, reach });

        // Seed 120 GPU-animated rising waterfall spray droplets & mist bursts per site (1 draw call total!)
        const inDirX = side > 0 ? -1 : 1;
        for (let p = 0; p < 120; p++) {
          const along = (hash01(i * 197 + p * 17.3 + side * 7) - 0.5) * w * 1.05;
          const outD = reach + 1.5 + hash01(i * 83 + p * 31.1) * 6.5;
          const wx = bankX + inDirX * outD;
          const wz = z + along;
          const wy = 0.35 + hash01(p * 11.7) * 2.2;
          sprayOriginPos.push(wx, wy, wz);
          sprayOriginDir.push(
            inDirX * (3.5 + hash01(p * 43.1) * 7.5),
            6.5 + hash01(p * 59.3) * 11.5,
            (hash01(p * 23.7) - 0.5) * 6.5
          );
          sprayPhase.push(hash01(i * 311 + p * 13.7));
        }
      }
    }

    // Load Sculpted Blender 5.3.1 Volcanic Basalt Canyon Cliff, Plunge-Pool Boulders, Aqueduct & Moss!
    if (typeof window !== 'undefined') {
      new GLTFLoader().load('./models/realistic_waterfalls.glb', (gltf) => {
        const byName = new Map<string, THREE.BufferGeometry>();
        gltf.scene.traverse((obj) => {
          if (obj instanceof THREE.Mesh && obj.geometry) byName.set(obj.name, obj.geometry);
        });
        const gCliff = byName.get('Waterfall_Cliff');
        const gBould = byName.get('Waterfall_Boulders');
        const gAque  = byName.get('Waterfall_Aqueduct');
        const gSteel = byName.get('Waterfall_Steel');
        const gMoss  = byName.get('Waterfall_Moss');

        const count = siteList.length;
        const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(), sc = new THREE.Vector3();
        const addBatched = (geo: THREE.BufferGeometry | undefined, mat: THREE.Material, layer1 = false) => {
          if (!geo) return;
          const inst = new THREE.InstancedMesh(geo, mat, count);
          if (layer1) inst.layers.set(1);
          for (let k = 0; k < count; k++) {
            const st = siteList[k];
            q.setFromAxisAngle(this.up, st.side > 0 ? -Math.PI * 0.5 : Math.PI * 0.5);
            sc.set(st.w / 34.0, st.h / 38.0, 1.0);
            m4.compose(v.set(st.bankX, 0, st.z), q, sc);
            inst.setMatrixAt(k, m4);
          }
          inst.instanceMatrix.needsUpdate = true;
          inst.frustumCulled = false;
          inst.matrixAutoUpdate = false;
          inst.updateMatrix();
          this.group.add(inst);
        };

        addBatched(gCliff, basaltRockMat, false);
        addBatched(gBould, wetBoulderMat, false);
        addBatched(gAque,  damConcMat,    false);
        addBatched(gSteel, damSteelMat,   true);
        addBatched(gMoss,  mossMat,       true);
      }, undefined, () => { /* graceful fallback */ });
    }

    // 1-Draw-Call GPU Animated Plunge-Pool Spray & Mist Droplets (1,440 swirling particles!)
    if (sprayOriginPos.length > 0) {
      const sGeo = new THREE.BufferGeometry();
      sGeo.setAttribute('position', new THREE.Float32BufferAttribute(sprayOriginPos, 3));
      sGeo.setAttribute('aDir',     new THREE.Float32BufferAttribute(sprayOriginDir, 3));
      sGeo.setAttribute('aPhase',   new THREE.Float32BufferAttribute(sprayPhase, 1));
      const sprayMat = new THREE.ShaderMaterial({
        transparent: true, depthWrite: false,
        uniforms: { uTime: { value: 0 } },
        vertexShader: `
          uniform float uTime;
          attribute vec3 aDir;
          attribute float aPhase;
          varying float vLife;
          void main() {
            float life = fract(aPhase + uTime * 0.34);
            vLife = life;
            vec3 p = position + aDir * life + vec3(0.0, -3.2 * life * life, sin(uTime * 1.2 + aPhase * 20.0) * 1.4 * life);
            vec4 mv = modelViewMatrix * vec4(p, 1.0);
            gl_PointSize = clamp((160.0 + life * 260.0) / max(8.0, -mv.z), 2.5, 42.0);
            gl_Position = projectionMatrix * mv;
          }
        `,
        fragmentShader: `
          varying float vLife;
          void main() {
            float d = length(gl_PointCoord - 0.5);
            if (d > 0.5) discard;
            float soft = exp(-d * d * 10.5);
            float fade = smoothstep(0.0, 0.14, vLife) * (1.0 - smoothstep(0.42, 1.0, vLife));
            vec3 col = mix(vec3(0.76, 0.86, 0.94), vec3(0.48, 0.64, 0.78), vLife);
            gl_FragColor = vec4(col, soft * fade * 0.34);
          }
        `,
      });
      this.shaderMats.push(sprayMat);
      const pts = new THREE.Points(sGeo, sprayMat);
      pts.layers.set(1);
      pts.frustumCulled = false;
      this.group.add(pts);
    }
  }

  // ------------------------------------------------------------------
  // 5. VOLUMETRIC GROUND-HUGGING NEON STREET HAZE
  // ------------------------------------------------------------------
  private buildVolumetricStreetHaze(): void {
    const hazeMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      uniforms: { uTime: { value: 0 } },
      vertexShader: `
        attribute vec3 aTint;
        varying vec2 vUv;
        varying vec3 vTint;
        void main() { vUv = uv; vTint = aTint; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
      `,
      fragmentShader: `
        uniform float uTime;
        varying vec2 vUv;
        varying vec3 vTint;
        void main() {
          float rx = smoothstep(0.0, 0.48, vUv.x) * smoothstep(1.0, 0.52, vUv.x);
          float ry = smoothstep(0.0, 0.25, vUv.y) * smoothstep(1.0, 0.20, vUv.y);
          float drift = 0.78 + 0.22 * sin(vUv.x * 5.0 + uTime * 0.55);
          gl_FragColor = vec4(vTint * 1.1, rx * ry * drift * 0.11);
        }
      `,
    });
    this.shaderMats.push(hazeMat);

    const strips: { x: number; y: number; z: number; w: number; h: number; ry: number; hex: number }[] = [
      { x: -1800, y: 22, z: -1880, w: 96, h: 42, ry: 0, hex: 0xff2bd6 },
      { x: -1800, y: 24, z: -1480, w: 96, h: 46, ry: 0, hex: 0x00d8ff },
      { x: -1800, y: 26, z: -980,  w: 110, h: 48, ry: 0, hex: 0xd838ff },
      { x: 180,   y: 34, z: 0,     w: 160, h: 64, ry: 0, hex: 0x00e0ff },
      { x: 180,   y: 36, z: 360,   w: 160, h: 64, ry: Math.PI * 0.5, hex: 0xff2ec8 },
      { x: -1080, y: 26, z: 1260,  w: 120, h: 46, ry: 0, hex: 0x26b8ff },
      { x: 1980,  y: 30, z: -900,  w: 140, h: 56, ry: Math.PI * 0.25, hex: 0xff6e24 },
      { x: 2160,  y: 28, z: 1900,  w: 120, h: 52, ry: 0, hex: 0xff2444 },
    ];
    const tmpCol = new THREE.Color();
    for (const st of strips) {
      const g = new THREE.PlaneGeometry(st.w, st.h);
      tmpCol.setHex(st.hex);
      const cArr = new Float32Array(g.attributes.position.count * 3);
      for (let k = 0; k < g.attributes.position.count; k++) {
        cArr[k * 3] = tmpCol.r; cArr[k * 3 + 1] = tmpCol.g; cArr[k * 3 + 2] = tmpCol.b;
      }
      g.setAttribute('aTint', new THREE.BufferAttribute(cArr, 3));
      const m = new THREE.Mesh(g, hazeMat);
      m.position.set(st.x, st.y, st.z);
      m.rotation.y = st.ry;
      m.layers.set(1);
      m.matrixAutoUpdate = false;
      m.updateMatrix();
      this.group.add(m);
    }
  }

  // ------------------------------------------------------------------
  // 6. WARM AMBER/RED RAMEN LANTERNS & SIDEWALK NEON CURB BOUNCE POOLS
  // ------------------------------------------------------------------
  private buildRamenLanternRows(): void {
    const spots: { x: number; y: number; z: number }[] = [];
    for (let z = -2120; z <= -760; z += 36) {
      if (Math.abs(((z % 360) + 360) % 360) < 28 || Math.abs(((z % 360) + 360) % 360 - 360) < 28) continue;
      for (const side of [-1, 1]) {
        if (hash01(z * 0.13 + side * 7.1) > 0.55) continue;
        spots.push({ x: -1800 + side * 16.4, y: 4.1, z });
        spots.push({ x: -1800 + side * 16.4, y: 4.1, z: z + 4.2 });
      }
    }
    for (let x = -2100; x <= -1140; x += 40) {
      if (Math.abs(((x % 360) + 360) % 360) < 28 || Math.abs(((x % 360) + 360) % 360 - 360) < 28) continue;
      for (const side of [-1, 1]) {
        if (hash01(x * 0.17 + side * 3.3) > 0.50) continue;
        spots.push({ x, y: 4.1, z: -1800 + side * 16.4 });
      }
    }
    if (spots.length === 0) return;

    const lanternGeo = new THREE.SphereGeometry(0.46, 10, 8);
    lanternGeo.scale(0.85, 1.38, 0.85);
    const lanternMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.25, 0.72, 0.22) });
    const inst = new THREE.InstancedMesh(lanternGeo, lanternMat, spots.length);
    inst.layers.set(1);
    const m4 = new THREE.Matrix4();
    for (let i = 0; i < spots.length; i++) {
      m4.makeTranslation(spots[i].x, spots[i].y, spots[i].z);
      inst.setMatrixAt(i, m4);
    }
    inst.instanceMatrix.needsUpdate = true;
    inst.frustumCulled = false;
    inst.matrixAutoUpdate = false;
    inst.updateMatrix();
    this.group.add(inst);
  }

  private buildSidewalkNeonPools(): void {
    const pools: { x: number; z: number; sx: number; sz: number; hex: number }[] = [];
    const addCorridor = (
      isZ: boolean, fixedCoord: number, cMin: number, cMax: number, step: number, pal: number[]
    ) => {
      for (let c = cMin; c <= cMax; c += step) {
        const mod = ((c % 360) + 360) % 360;
        if (mod < 30 || mod > 330) continue;
        for (const side of [-1, 1]) {
          const h = hash01(c * 0.21 + side * 13.7 + fixedCoord * 0.03);
          const hex = pal[Math.floor(h * pal.length)];
          const off = side * 14.8;
          pools.push({
            x: isZ ? fixedCoord + off : c,
            z: isZ ? c : fixedCoord + off,
            sx: isZ ? 7.5 : 14.5,
            sz: isZ ? 14.5 : 7.5,
            hex,
          });
        }
      }
    };

    addCorridor(true,  -1800, -2140, -760,  34, [0xff2bd6, 0xff8828, 0x00e8ff, 0x48a8ff]);
    addCorridor(false, -1800, -2100, -1120, 42, [0xff2bd6, 0xff8828, 0x00e8ff]);
    addCorridor(true,   0,    -340,  700,   38, [0x00e8ff, 0x9848ff, 0xff2bd6]);
    addCorridor(true,  -1440,  760,  1760,  42, [0x18d8ff, 0xff32c8, 0x4da8ff]);
    addCorridor(true,   2160,  1480, 2120,  36, [0xff1e38, 0xff4422]);
    addCorridor(false,  2160,  1480, 2120,  36, [0xff1e38, 0xff4422]);

    if (pools.length === 0) return;
    const cv = document.createElement('canvas');
    cv.width = cv.height = 64;
    const g = cv.getContext('2d')!;
    const gr = g.createRadialGradient(32, 32, 2, 32, 32, 31);
    gr.addColorStop(0, 'rgba(255,255,255,0.55)');
    gr.addColorStop(0.5, 'rgba(255,255,255,0.18)');
    gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr;
    g.fillRect(0, 0, 64, 64);
    const tex = new THREE.CanvasTexture(cv);

    const geo = new THREE.PlaneGeometry(1, 1);
    geo.rotateX(-Math.PI / 2);
    const mat = new THREE.MeshBasicMaterial({
      map: tex, color: 0xffffff, transparent: true, opacity: 0.42,
      blending: THREE.AdditiveBlending, depthWrite: false,
    });
    const inst = new THREE.InstancedMesh(geo, mat, pools.length);
    inst.layers.set(1);
    inst.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(pools.length * 3), 3);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(), sc = new THREE.Vector3(), col = new THREE.Color();
    for (let i = 0; i < pools.length; i++) {
      const p = pools[i];
      m4.compose(v.set(p.x, 0.25, p.z), q, sc.set(p.sx, 1, p.sz));
      inst.setMatrixAt(i, m4);
      inst.setColorAt(i, col.setHex(p.hex));
    }
    inst.instanceMatrix.needsUpdate = true;
    inst.instanceColor.needsUpdate = true;
    inst.frustumCulled = false;
    inst.matrixAutoUpdate = false;
    inst.updateMatrix();
    this.group.add(inst);
  }

  // ------------------------------------------------------------------
  // 7. BLENDER NEO-TOKYO BASE KIT (12 DRAGONS, 18 KOIS, HALO RINGS, REFINERIES, SPINNERS, BUSES — ZERO SAKURA!)
  // ------------------------------------------------------------------
  private loadBlenderNeoTokyoKit(): void {
    if (typeof window === 'undefined') return;
    new GLTFLoader().load('./models/neotokyo_2099.glb', (gltf) => {
      const byName = new Map<string, THREE.BufferGeometry>();
      gltf.scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh && obj.geometry) byName.set(obj.name, obj.geometry);
      });

      this.spawnOrbitingDragons(byName.get('Holo_Dragon'));
      this.spawnSwimmingKois(byName.get('Holo_Koi'));
      this.spawnFloatingHaloRings(byName.get('Halo_Ring_Frame'), byName.get('Halo_Ring_Glow'));
      this.spawnRefinerySkyline(byName.get('Refinery_Stack'), byName.get('Refinery_Glow'));
      this.spawnFlyingSpinners(byName.get('Spinner_Body'), byName.get('Spinner_Glow'));
      this.spawnTokyoLoopBuses(
        byName.get('CyberBus_Body'),
        byName.get('CyberBus_Glass'),
        byName.get('CyberBus_Glow')
      );
    });
  }

  // ------------------------------------------------------------------
  // 8. PHASE 8 MEGACITY PACK (6 NEW 3D HOLOGRAM TYPES = 88 TOWERS + CORNER LEDS + BLIMPS + ELEVATORS + KIOSKS!)
  // ------------------------------------------------------------------
  private loadBlenderMegacityPack(): void {
    if (typeof window === 'undefined') return;
    new GLTFLoader().load('./models/cyber_megacity_pack.glb', (gltf) => {
      const byName = new Map<string, THREE.BufferGeometry>();
      gltf.scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh && obj.geometry) byName.set(obj.name, obj.geometry);
      });

      // A. Deploy 88+ Diverse 3D Skyscraper Holograms across 6 brand-new types (1 draw call each!)
      this.spawnCitywide3DHolograms(byName);
      // B. Deploy 24 Shibuya-Style 90° Curved Corner LED Jumbotrons on intersection skyscrapers!
      this.spawnShibuyaCornerLEDs(byName.get('Corner_LED_Frame'), byName.get('Corner_LED_Screen'));
      // C. Deploy 6 Hovering Blade-Runner Cyber-Blimps with glowing ad screens & searchlights!
      this.spawnHoveringCyberBlimps(byName.get('Blimp_Body'), byName.get('Blimp_Glow'), byName.get('Blimp_Screen'));
      // D. Deploy 48 Animated Exterior Glass Skyscraper Elevators!
      this.spawnExteriorGlassElevators(byName.get('Elev_Car'));
      // E. Deploy 120 Sidewalk Cyber-Kiosks & Illuminated Vending Banks (replacing Sakura trees!)
      this.spawnSidewalkCyberKiosks(byName.get('Kiosk_Frame'), byName.get('Kiosk_Glow'));
    });
  }

  private spawnCitywide3DHolograms(byName: Map<string, THREE.BufferGeometry>): void {
    type HoloKind = 'globe' | 'hypercar' | 'dna' | 'phoenix' | 'gyro' | 'radar';
    const geoMap: Record<HoloKind, THREE.BufferGeometry | undefined> = {
      globe:    byName.get('Holo_Globe'),
      hypercar: byName.get('Holo_Hypercar'),
      dna:      byName.get('Holo_DNA'),
      phoenix:  byName.get('Holo_Phoenix'),
      gyro:     byName.get('Holo_Gyro'),
      radar:    byName.get('Holo_Radar'),
    };
    const buckets: Record<HoloKind, { x: number; y: number; z: number; scale: number; hex: number }[]> = {
      globe: [], hypercar: [], dna: [], phoenix: [], gyro: [], radar: [],
    };
    const placed: { x: number; z: number }[] = [];

    // Pick 136 well-spaced tall real front-row skyscrapers across ALL 6 districts!
    for (let i = 0; i < this.frontTowers.length && placed.length < 136; i++) {
      const t = this.frontTowers[i];
      if (t.h < 30) continue;
      let close = false;
      for (const p of placed) {
        if (Math.hypot(t.x - p.x, t.z - p.z) < 48) { close = true; break; }
      }
      if (close) continue;
      placed.push({ x: t.x, z: t.z });

      const r = hash01(t.seed * 197.3 + i * 7.1);
      let kind: HoloKind;
      let hex = 0x00f4ff;

      if (t.district === 'lockdown' || (t.district === 'industrial' && r < 0.65)) {
        kind = 'radar';
        hex = t.district === 'lockdown' ? 0xff2244 : 0xff8c24;
      } else if (t.district === 'financial') {
        const pool: HoloKind[] = ['globe', 'dna', 'gyro', 'phoenix', 'hypercar'];
        kind = pool[Math.floor(r * pool.length)];
        hex = [0x00f4ff, 0x3898ff, 0x00ffb8, 0xb84cff, 0xff2bd6][Math.floor(hash01(t.seed * 41.9) * 5)];
      } else if (t.district === 'downtown') {
        const pool: HoloKind[] = ['hypercar', 'phoenix', 'dna', 'gyro', 'globe'];
        kind = pool[Math.floor(r * pool.length)];
        hex = [0xff2bd6, 0x00f4ff, 0xb44cff, 0xffaa28, 0x26e8ff][Math.floor(hash01(t.seed * 31.3) * 5)];
      } else if (t.district === 'waterfront') {
        const pool: HoloKind[] = ['globe', 'phoenix', 'gyro', 'dna'];
        kind = pool[Math.floor(r * pool.length)];
        hex = [0x00f0ff, 0x38c8ff, 0xff44c8, 0x48ffb8][Math.floor(hash01(t.seed * 59.1) * 4)];
      } else {
        const pool: HoloKind[] = ['hypercar', 'gyro', 'phoenix', 'globe'];
        kind = pool[Math.floor(r * pool.length)];
        hex = [0x00f4ff, 0xff2bd6, 0xffb830][Math.floor(hash01(t.seed * 73.7) * 3)];
      }

      // Mount street-visible upper corner/roof crown (y = min(t.h + 10, 44..62m) on mid-rises OR cantilevered off the street-facing wall on supertalls!)
      let hx = t.x;
      let hz = t.z;
      let hy = t.h + 11.5;
      if (t.h > 58) {
        // Supertall tower: project the 3D hologram proudly off the unobstructed street-facing facade at camera-visible height (y = 32..48m)!
        hy = 34 + hash01(t.seed * 23.1) * 14;
        if (t.frontRowZ && t.z > t.nearRoadZ) {
          hz = t.z - (t.d * 0.5 + 11.0);
        } else if (t.frontRowX) {
          const sx = t.x > t.nearRoadX ? -1 : 1;
          hx = t.x + sx * (t.w * 0.5 + 11.0);
        }
      }
      const scale = kind === 'dna' ? 0.82 : kind === 'phoenix' ? 0.92 : 0.88 + hash01(t.seed * 11.7) * 0.34;
      buckets[kind].push({ x: hx, y: hy, z: hz, scale, hex });
    }

    const params: Record<HoloKind, { rot: number; bob: number }> = {
      globe:    { rot: 0.42, bob: 1.4 },
      hypercar: { rot: 0.65, bob: 1.1 },
      dna:      { rot: 0.78, bob: 1.6 },
      phoenix:  { rot: 0.35, bob: 2.2 },
      gyro:     { rot: 0.88, bob: 1.5 },
      radar:    { rot: 0.95, bob: 0.9 },
    };

    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(), sc = new THREE.Vector3(), col = new THREE.Color();
    for (const kind of Object.keys(buckets) as HoloKind[]) {
      const geo = geoMap[kind];
      const list = buckets[kind];
      if (!geo || list.length === 0) continue;

      const mat = this.makeInstanced3DHoloShader(params[kind].rot, params[kind].bob);
      const inst = new THREE.InstancedMesh(geo, mat, list.length);
      inst.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(list.length * 3), 3);
      for (let i = 0; i < list.length; i++) {
        const it = list[i];
        m4.compose(v.set(it.x, it.y, it.z), q, sc.setScalar(it.scale));
        inst.setMatrixAt(i, m4);
        inst.setColorAt(i, col.setHex(it.hex).multiplyScalar(1.35));
      }
      inst.instanceMatrix.needsUpdate = true;
      inst.instanceColor.needsUpdate = true;
      inst.frustumCulled = false;
      inst.matrixAutoUpdate = false;
      inst.updateMatrix();
      this.group.add(inst);
    }
  }

  private spawnShibuyaCornerLEDs(gFrame?: THREE.BufferGeometry, gScreen?: THREE.BufferGeometry): void {
    if (!gFrame || !gScreen || !this.widePosterTex) return;

    const frameMat = new THREE.MeshStandardMaterial({
      color: 0x0e1320, metalness: 0.86, roughness: 0.30,
    });

    // Pick 24 prominent 90-degree intersection corner skyscrapers (frontRowX AND frontRowZ!)
    const corners: { x: number; y: number; z: number; ry: number; slot: number }[] = [];
    for (let i = 0; i < this.frontTowers.length && corners.length < 24; i++) {
      const t = this.frontTowers[i];
      if (!t.frontRowX || !t.frontRowZ || t.h < 34) continue;
      let close = false;
      for (const c of corners) {
        if (Math.hypot(t.x - c.x, t.z - c.z) < 110) { close = true; break; }
      }
      if (close) continue;

      const sx = t.x > t.nearRoadX ? -1 : 1; // corner X direction toward street
      const sz = t.z > t.nearRoadZ ? -1 : 1; // corner Z direction toward street
      const cx = t.x + sx * (t.w * 0.5 + 1.65);
      const cz = t.z + sz * (t.d * 0.5 + 1.65);
      // Orient the 90-degree curved L-wrap cleanly around the exterior corner!
      let ry = 0;
      if (sx < 0 && sz < 0) ry = 0;
      else if (sx > 0 && sz < 0) ry = -Math.PI * 0.5;
      else if (sx > 0 && sz > 0) ry = Math.PI;
      else ry = Math.PI * 0.5;

      const slot = t.district === 'lockdown' ? 5 : corners.length % 5;
      corners.push({ x: cx, y: 19.5, z: cz, ry, slot });
    }

    // Create 6 shared UV-windowed LED shader materials (1 per wide poster slot!)
    const slotMats = [0, 1, 2, 3, 4, 5].map((slot) => {
      const col = slot % 2;
      const row = Math.floor(slot / 2);
      const uMin = col * 0.5 + 0.005, uSpan = 0.49;
      const vMin = 1.0 - (row + 1) / 3.0 + 0.005, vSpan = 1.0 / 3.0 - 0.01;
      const m = new THREE.ShaderMaterial({
        side: THREE.DoubleSide,
        uniforms: {
          uTime: { value: 0 },
          uMap: { value: this.widePosterTex },
          uRect: { value: new THREE.Vector4(uMin, vMin, uSpan, vSpan) },
        },
        vertexShader: `
          varying vec2 vUv;
          varying vec3 vWorldPos;
          void main() {
            vUv = uv;
            vec4 wp = modelMatrix * vec4(position, 1.0);
            vWorldPos = wp.xyz;
            gl_Position = projectionMatrix * viewMatrix * wp;
          }
        `,
        fragmentShader: `
          uniform float uTime;
          uniform sampler2D uMap;
          uniform vec4 uRect;
          varying vec2 vUv;
          varying vec3 vWorldPos;
          void main() {
            vec2 uv = vec2(uRect.x + vUv.x * uRect.z, uRect.y + (1.0 - vUv.y) * uRect.w);
            vec3 srgb = texture2D(uMap, uv).rgb;
            vec3 c = pow(max(vec3(0.0001), srgb), vec3(2.15));
            float scan = 0.90 + 0.10 * sin(vWorldPos.y * 10.0 - uTime * 3.8);
            gl_FragColor = vec4(c * 1.78 * scan, 1.0);
          }
        `,
      });
      this.shaderMats.push(m);
      return m;
    });

    for (const c of corners) {
      const grp = new THREE.Group();
      grp.position.set(c.x, c.y, c.z);
      grp.rotation.y = c.ry;
      grp.add(
        new THREE.Mesh(gFrame, frameMat),
        new THREE.Mesh(gScreen, slotMats[c.slot])
      );
      grp.matrixAutoUpdate = false;
      grp.updateMatrix();
      this.group.add(grp);
    }
  }

  private spawnHoveringCyberBlimps(
    gBody?: THREE.BufferGeometry,
    gGlow?: THREE.BufferGeometry,
    gScreen?: THREE.BufferGeometry
  ): void {
    if (!gBody || !gGlow || !gScreen) return;

    const bodyMat = new THREE.MeshStandardMaterial({
      color: 0x101520, metalness: 0.86, roughness: 0.28, envMapIntensity: 1.6,
    });
    const glowCyan = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.24, 1.95, 2.35) });
    const glowPink = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 0.32, 1.85) });
    const screenMat = this.widePosterTex
      ? this.makeLedPosterShader(this.widePosterTex, 1.35)
      : glowCyan;

    const beamGeo = new THREE.ConeGeometry(22, 125, 14, 1, true);
    beamGeo.translate(0, -62.5, 0);
    const beamMat = new THREE.MeshBasicMaterial({
      color: 0x38d8ff, transparent: true, opacity: 0.10,
      blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
    });

    const routes = [
      { cx: -1750, cy: 96,  cz: -1650, rx: 240, rz: 320, speed: 0.085, phase: 0.5, pink: true  }, // Downtown Start Vista Blimp!
      { cx: -1450, cy: 108, cz: -800,  rx: 280, rz: 240, speed: 0.075, phase: 2.2, pink: false },
      { cx: 140,   cy: 118, cz: 80,    rx: 340, rz: 300, speed: 0.070, phase: 1.1, pink: false }, // Financial Core Blimp!
      { cx: -1200, cy: 102, cz: 1280,  rx: 290, rz: 260, speed: 0.080, phase: 3.7, pink: true  }, // Waterfront Blimp!
      { cx: 420,   cy: 112, cz: 1420,  rx: 320, rz: 220, speed: 0.078, phase: 4.8, pink: false }, // Expressway Blimp!
      { cx: 1920,  cy: 106, cz: 1860,  rx: 260, rz: 260, speed: 0.090, phase: 0.2, pink: true  }, // Lockdown Patrol Blimp!
    ];

    for (const r of routes) {
      const grp = new THREE.Group();
      grp.scale.setScalar(1.25);
      const beam = new THREE.Mesh(beamGeo, beamMat);
      beam.position.set(0, -9, 0);
      beam.layers.set(1);
      grp.add(
        new THREE.Mesh(gBody, bodyMat),
        new THREE.Mesh(gGlow, r.pink ? glowPink : glowCyan),
        new THREE.Mesh(gScreen, screenMat),
        beam
      );
      this.group.add(grp);
      this.blimps.push({ grp, beam, cx: r.cx, cy: r.cy, cz: r.cz, rx: r.rx, rz: r.rz, speed: r.speed, phase: r.phase });
    }
  }

  private spawnExteriorGlassElevators(gCar?: THREE.BufferGeometry): void {
    if (!gCar) return;

    const trackRailGeo = new THREE.BoxGeometry(0.55, 1, 0.55);
    const trackMat = new THREE.MeshStandardMaterial({ color: 0x182234, metalness: 0.85, roughness: 0.28 });
    const railMatrices: THREE.Matrix4[] = [];

    for (let i = 0; i < this.frontTowers.length && this.elevTracks.length < 48; i++) {
      const t = this.frontTowers[i];
      if (t.h < 54 || t.district === 'industrial') continue;
      if (!t.frontRowX && !t.frontRowZ) continue;
      if (hash01(t.seed * 211.3) > 0.52) continue;

      let ex = t.x, ez = t.z, ry = 0;
      if (t.frontRowX) {
        const sx = t.x > t.nearRoadX ? -1 : 1;
        ex = t.x + sx * (t.w * 0.5 + 1.45);
        ry = sx > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
      } else {
        const sz = t.z > t.nearRoadZ ? -1 : 1;
        ez = t.z + sz * (t.d * 0.5 + 1.45);
        ry = sz > 0 ? 0 : Math.PI;
      }

      const yMin = 10;
      const yMax = Math.max(40, t.h - 10);
      this.elevTracks.push({
        x: ex, z: ez, ry, yMin, yMax,
        speed: 0.35 + hash01(t.seed * 17.9) * 0.45,
        phase: hash01(t.seed * 67.3) * Math.PI * 2,
      });

      const railH = yMax - yMin + 4;
      const rm = new THREE.Matrix4().compose(
        new THREE.Vector3(ex, yMin + railH * 0.5 - 2, ez),
        new THREE.Quaternion().setFromAxisAngle(this.up, ry),
        new THREE.Vector3(1, railH, 1)
      );
      railMatrices.push(rm);
    }

    if (this.elevTracks.length === 0) return;

    const railInst = new THREE.InstancedMesh(trackRailGeo, trackMat, railMatrices.length);
    railInst.layers.set(1);
    for (let i = 0; i < railMatrices.length; i++) railInst.setMatrixAt(i, railMatrices[i]);
    railInst.instanceMatrix.needsUpdate = true;
    railInst.frustumCulled = false;
    railInst.matrixAutoUpdate = false;
    railInst.updateMatrix();
    this.group.add(railInst);

    const carMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    this.elevInst = new THREE.InstancedMesh(gCar, carMat, this.elevTracks.length);
    this.elevInst.layers.set(1);
    this.elevInst.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(this.elevTracks.length * 3), 3);
    const col = new THREE.Color();
    const pal = [0x00f4ff, 0xff42d4, 0xffc040, 0x38a8ff];
    for (let i = 0; i < this.elevTracks.length; i++) {
      this.elevInst.setColorAt(i, col.setHex(pal[i % pal.length]).multiplyScalar(1.65));
    }
    this.elevInst.instanceColor.needsUpdate = true;
    this.elevInst.frustumCulled = false;
    this.group.add(this.elevInst);
  }

  private spawnSidewalkCyberKiosks(gFrame?: THREE.BufferGeometry, gGlow?: THREE.BufferGeometry): void {
    if (!gFrame || !gGlow) return;

    const spots: { x: number; z: number; rot: number; hex: number }[] = [];
    const pal = [0x00f0ff, 0xff2bd6, 0xffa832, 0x3898ff];
    const addRowZ = (roadX: number, zMin: number, zMax: number, step: number) => {
      for (let z = zMin; z <= zMax; z += step) {
        const mod = ((z % 360) + 360) % 360;
        if (mod < 36 || mod > 324) continue;
        for (const side of [-1, 1]) {
          spots.push({
            x: roadX + side * 16.8,
            z,
            rot: side > 0 ? -Math.PI * 0.5 : Math.PI * 0.5,
            hex: pal[Math.floor(hash01(z * 0.23 + side * 7) * pal.length)],
          });
        }
      }
    };
    const addRowX = (roadZ: number, xMin: number, xMax: number, step: number) => {
      for (let x = xMin; x <= xMax; x += step) {
        const mod = ((x % 360) + 360) % 360;
        if (mod < 36 || mod > 324) continue;
        for (const side of [-1, 1]) {
          spots.push({
            x,
            z: roadZ + side * 16.8,
            rot: side > 0 ? Math.PI : 0,
            hex: pal[Math.floor(hash01(x * 0.29 + side * 5) * pal.length)],
          });
        }
      }
    };

    // High-tech sidewalk cyber-kiosks & illuminated vending banks cleanly replacing Sakura trees!
    addRowZ(-1800, -2100, -760,  58);
    addRowZ(-1440, -2060, -1120, 72);
    addRowX(-1800, -2080, -1140, 68);
    addRowZ(0,     -320,   680,  64);
    addRowZ(-1440,  780,  1740,  72);

    const frameMat = new THREE.MeshStandardMaterial({
      color: 0x141b28, metalness: 0.82, roughness: 0.30, envMapIntensity: 1.4,
    });
    const glowMat = new THREE.MeshBasicMaterial({ color: 0xffffff });

    const frameInst = new THREE.InstancedMesh(gFrame, frameMat, spots.length);
    const glowInst = new THREE.InstancedMesh(gGlow, glowMat, spots.length);
    frameInst.layers.set(1);
    glowInst.layers.set(1);
    glowInst.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(spots.length * 3), 3);

    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(), sc = new THREE.Vector3(1, 1, 1), col = new THREE.Color();
    for (let i = 0; i < spots.length; i++) {
      const sp = spots[i];
      q.setFromAxisAngle(this.up, sp.rot);
      m4.compose(v.set(sp.x, 0.22, sp.z), q, sc);
      frameInst.setMatrixAt(i, m4);
      glowInst.setMatrixAt(i, m4);
      glowInst.setColorAt(i, col.setHex(sp.hex).multiplyScalar(1.55));
    }
    frameInst.instanceMatrix.needsUpdate = true;
    glowInst.instanceMatrix.needsUpdate = true;
    glowInst.instanceColor.needsUpdate = true;
    frameInst.frustumCulled = false;
    glowInst.frustumCulled = false;
    frameInst.matrixAutoUpdate = false;
    glowInst.matrixAutoUpdate = false;
    frameInst.updateMatrix();
    glowInst.updateMatrix();
    this.group.add(frameInst, glowInst);
  }

  // ------------------------------------------------------------------
  // 9. 12 ORBITING 3D HOLOGRAM DRAGONS + 18 SWIMMING KOI SCHOOLS (LOCKED TO REAL SKYSCRAPERS!)
  // ------------------------------------------------------------------
  private spawnOrbitingDragons(geo?: THREE.BufferGeometry): void {
    if (!geo) return;
    // 12 Iconic 3D Hologram Dragons coiling tightly around real megatowers & tall skyscrapers across ALL 6 districts!
    const specs = [
      // Start Boulevard & Downtown
      { cx: -1690, cy: 68,  cz: -1870, radius: 36, speed: 0.46, phase: 2.35, bobAmp: 10, dir: 1,  scale: 1.45, cA: 0x00f6ff, cB: 0xff2bd6 },
      { cx: -1910, cy: 76,  cz: -900,  radius: 38, speed: 0.42, phase: 0.60, bobAmp: 11, dir: -1, scale: 1.52, cA: 0xff24c8, cB: 0x26e8ff },
      { cx: -1620, cy: 102, cz: -900,  radius: 46, speed: 0.38, phase: 3.10, bobAmp: 13, dir: 1,  scale: 1.68, cA: 0x9b48ff, cB: 0x00f4ff },
      { cx: -1838, cy: 64,  cz: -1520, radius: 34, speed: 0.44, phase: 1.75, bobAmp: 8,  dir: -1, scale: 1.38, cA: 0x00f6ff, cB: 0xff42c8 },
      // Pudong Financial Core
      { cx: -110,  cy: 78,  cz: 100,   radius: 44, speed: 0.38, phase: 2.60, bobAmp: 12, dir: 1,  scale: 1.65, cA: 0x00f6ff, cB: 0xb048ff },
      { cx: 180,   cy: 128, cz: 180,   radius: 62, speed: 0.32, phase: 1.20, bobAmp: 16, dir: -1, scale: 2.10, cA: 0x3898ff, cB: 0xff28c8 },
      { cx: 540,   cy: 148, cz: -180,  radius: 58, speed: 0.34, phase: 4.10, bobAmp: 15, dir: 1,  scale: 1.95, cA: 0x00f6ff, cB: 0xffc842 },
      { cx: 115,   cy: 86,  cz: 500,   radius: 42, speed: 0.40, phase: 5.20, bobAmp: 11, dir: -1, scale: 1.58, cA: 0xff2bd6, cB: 0x00f0ff },
      // Waterfront & Expressway
      { cx: -1555, cy: 72,  cz: 1520,  radius: 38, speed: 0.42, phase: 2.90, bobAmp: 10, dir: 1,  scale: 1.50, cA: 0x1cf4ff, cB: 0xff52c8 },
      { cx: 180,   cy: 88,  cz: 1620,  radius: 48, speed: 0.36, phase: 0.40, bobAmp: 12, dir: -1, scale: 1.65, cA: 0x2ce0ff, cB: 0xb84cff },
      // Industrial & Final Lockdown Citadel
      { cx: 1980,  cy: 92,  cz: -900,  radius: 44, speed: 0.40, phase: 2.00, bobAmp: 10, dir: 1,  scale: 1.60, cA: 0xff8c24, cB: 0xff2844 },
      { cx: 2055,  cy: 78,  cz: 2055,  radius: 36, speed: 0.48, phase: 0.80, bobAmp: 11, dir: -1, scale: 1.68, cA: 0xff2444, cB: 0xff8820 },
    ];

    for (const sp of specs) {
      const mat = this.makeCreatureHoloShader(sp.cA, sp.cB, 2.6, 0.23, 3.8, false);
      const mesh = new THREE.Mesh(geo, mat);
      mesh.scale.setScalar(sp.scale);
      mesh.frustumCulled = false;
      this.group.add(mesh);
      this.dragons.push({
        mesh, cx: sp.cx, cy: sp.cy, cz: sp.cz, radius: sp.radius,
        speed: sp.speed, phase: sp.phase, bobAmp: sp.bobAmp, dir: sp.dir,
      });
    }
  }

  private spawnSwimmingKois(geo?: THREE.BufferGeometry): void {
    if (!geo) return;
    const matA = this.makeCreatureHoloShader(0xff42c8, 0x00f0ff, 1.55, 0.38, 4.6, true);
    const matB = this.makeCreatureHoloShader(0x00f4ff, 0x9b48ff, 1.55, 0.38, 4.4, true);
    const matC = this.makeCreatureHoloShader(0xffb830, 0xff2bd6, 1.55, 0.38, 4.2, true);
    const mats = [matA, matB, matC];

    // 18 Holographic Koi Fish swimming in graceful schools around real skyscrapers!
    const anchors: { cx: number; cy: number; cz: number; r: number; scale: number }[] = [
      { cx: -1690, cy: 48, cz: -1870, r: 30, scale: 1.15 },
      { cx: -1690, cy: 56, cz: -1870, r: 36, scale: 1.00 },
      { cx: -1835, cy: 52, cz: -1680, r: 28, scale: 1.20 },
      { cx: -1765, cy: 58, cz: -1360, r: 32, scale: 1.25 },
      { cx: -1910, cy: 56, cz: -900,  r: 34, scale: 1.28 },
      { cx: -1620, cy: 66, cz: -900,  r: 40, scale: 1.38 },
      { cx: -110,  cy: 60, cz: 100,   r: 36, scale: 1.45 },
      { cx: -110,  cy: 72, cz: 100,   r: 42, scale: 1.25 },
      { cx: 180,   cy: 86, cz: 180,   r: 50, scale: 1.62 },
      { cx: 180,   cy: 98, cz: 180,   r: 56, scale: 1.40 },
      { cx: 115,   cy: 76, cz: 500,   r: 38, scale: 1.50 },
      { cx: 540,   cy: 84, cz: -180,  r: 44, scale: 1.55 },
      { cx: -1555, cy: 56, cz: 1520,  r: 36, scale: 1.42 },
      { cx: -1555, cy: 66, cz: 1520,  r: 42, scale: 1.22 },
      { cx: -1120, cy: 58, cz: 1180,  r: 38, scale: 1.45 },
      { cx: 180,   cy: 68, cz: 1620,  r: 44, scale: 1.48 },
      { cx: -35,   cy: 54, cz: -240,  r: 30, scale: 1.28 },
      { cx: 45,    cy: 62, cz: -120,  r: 34, scale: 1.34 },
    ];

    for (let i = 0; i < anchors.length; i++) {
      const a = anchors[i];
      const mesh = new THREE.Mesh(geo, mats[i % mats.length]);
      mesh.scale.setScalar(a.scale);
      mesh.frustumCulled = false;
      this.group.add(mesh);
      this.kois.push({
        mesh, cx: a.cx, cy: a.cy, cz: a.cz,
        rx: a.r, rz: a.r * 0.92,
        speed: 0.25 + (i % 4) * 0.04,
        phase: i * 1.15,
      });
    }
  }

  private spawnFloatingHaloRings(gFrame?: THREE.BufferGeometry, gGlow?: THREE.BufferGeometry): void {
    if (!gFrame || !gGlow) return;
    const frameMat = new THREE.MeshStandardMaterial({
      color: 0x151c2c, metalness: 0.88, roughness: 0.24, envMapIntensity: 1.6,
    });
    const pinkGlow = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.1, 0.35, 1.85) });
    const cyanGlow = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.22, 1.95, 2.35) });

    const ringSpecs = [
      { x: -1690, y: 152, z: -1870, scale: 0.72, speed: 0.22, tilt: 0.08, cyan: false },
      { x: -1690, y: 186, z: -1870, scale: 0.46, speed: -0.34, tilt: -0.06, cyan: true },
      { x: 180,   y: 148, z: 180,   scale: 1.48, speed: 0.18, tilt: 0.05, cyan: false },
      { x: 180,   y: 224, z: 180,   scale: 1.08, speed: -0.26, tilt: -0.04, cyan: true },
      { x: 180,   y: 292, z: 180,   scale: 0.62, speed: 0.38, tilt: 0.03, cyan: false },
      { x: -1620, y: 162, z: -900,  scale: 0.92, speed: -0.24, tilt: 0.07, cyan: false },
    ];
    for (const sp of ringSpecs) {
      const grp = new THREE.Group();
      grp.position.set(sp.x, sp.y, sp.z);
      grp.scale.setScalar(sp.scale);
      grp.rotation.x = sp.tilt;
      grp.add(new THREE.Mesh(gFrame, frameMat), new THREE.Mesh(gGlow, sp.cyan ? cyanGlow : pinkGlow));
      this.group.add(grp);
      this.haloRings.push({ grp, speed: sp.speed });
    }
  }

  private spawnRefinerySkyline(gStack?: THREE.BufferGeometry, gGlow?: THREE.BufferGeometry): void {
    if (!gStack || !gGlow) return;
    const steelMat = new THREE.MeshStandardMaterial({ color: 0x16171f, metalness: 0.76, roughness: 0.44 });
    const furnaceGlow = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.35, 0.92, 0.24) });
    const plumeMat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, side: THREE.DoubleSide,
      uniforms: { uTime: { value: 0 } },
      vertexShader: `
        uniform float uTime;
        varying vec2 vUv;
        void main() {
          vUv = uv;
          vec3 p = position;
          p.x += pow(max(0.0001, uv.y), 1.35) * 48.0 + sin(uv.y * 5.0 - uTime * 0.9) * 5.5 * uv.y;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        varying vec2 vUv;
        void main() {
          float w = 0.22 + vUv.y * 0.34;
          float body = smoothstep(w, w * 0.15, abs(vUv.x - 0.5));
          float fade = (1.0 - smoothstep(0.45, 1.0, vUv.y)) * smoothstep(0.0, 0.12, vUv.y);
          float turb = 0.72 + 0.28 * sin(vUv.y * 14.0 - uTime * 1.6 + vUv.x * 8.0);
          vec3 col = mix(vec3(0.95, 0.44, 0.22), vec3(0.28, 0.22, 0.42), smoothstep(0.0, 0.55, vUv.y));
          float a = body * fade * turb * 0.42;
          if (a < 0.01) discard;
          gl_FragColor = vec4(col, a);
        }
      `,
    });
    this.shaderMats.push(plumeMat);

    const sites = [
      { x: 1960, z: -1560, rot: 0.2,  s: 1.15 },
      { x: 2280, z: -1180, rot: 1.1,  s: 1.35 },
      { x: 2040, z: -760,  rot: -0.4, s: 1.25 },
      { x: 2340, z: -320,  rot: 0.7,  s: 1.40 },
      { x: 2120, z: 180,   rot: 2.1,  s: 1.20 },
      { x: 2360, z: 620,   rot: -0.9, s: 1.30 },
    ];
    const plumeGeo = new THREE.PlaneGeometry(54, 125, 1, 14);
    plumeGeo.translate(0, 62.5, 0);

    for (const st of sites) {
      const grp = new THREE.Group();
      grp.position.set(st.x, 0, st.z);
      grp.rotation.y = st.rot;
      grp.scale.setScalar(st.s);
      grp.add(new THREE.Mesh(gStack, steelMat), new THREE.Mesh(gGlow, furnaceGlow));
      grp.matrixAutoUpdate = false;
      grp.updateMatrix();
      this.group.add(grp);

      const plume = new THREE.Mesh(plumeGeo, plumeMat);
      plume.position.set(st.x, 132 * st.s, st.z);
      plume.rotation.y = -Math.PI * 0.35;
      plume.layers.set(1);
      plume.matrixAutoUpdate = false;
      plume.updateMatrix();
      this.group.add(plume);
    }
  }

  private spawnFlyingSpinners(gBody?: THREE.BufferGeometry, gGlow?: THREE.BufferGeometry): void {
    if (!gBody || !gGlow) return;
    const count = 40;
    const roadCoords = [-1800, -1440, -1080, -360, 0, 360, 720, 1080, 1440];
    for (let i = 0; i < count; i++) {
      const alongX = i % 2 === 0;
      const lane = roadCoords[i % roadCoords.length] + (hash01(i * 19.1) - 0.5) * 34;
      const dir = hash01(i * 31.3) > 0.5 ? 1 : -1;
      const y = 28 + hash01(i * 47.7) * 72;
      const alongPos = (hash01(i * 73.1) - 0.5) * 4400;
      this.spinners.push({
        x: alongX ? alongPos : lane, y, z: alongX ? lane : alongPos,
        alongX, dir, speed: 48 + hash01(i * 13.7) * 58, bank: (hash01(i * 59.3) - 0.5) * 0.16,
      });
    }

    const bodyMat = new THREE.MeshStandardMaterial({ color: 0x101622, metalness: 0.90, roughness: 0.22, envMapIntensity: 1.8 });
    const glowMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const trailGeo = new THREE.BoxGeometry(0.45, 0.22, 16.0);
    trailGeo.translate(0, 0, 10.5);
    const trailMat = new THREE.MeshBasicMaterial({
      color: 0xffffff, transparent: true, opacity: 0.42, blending: THREE.AdditiveBlending, depthWrite: false,
    });

    this.spinnerBodyInst = new THREE.InstancedMesh(gBody, bodyMat, count);
    this.spinnerGlowInst = new THREE.InstancedMesh(gGlow, glowMat, count);
    this.spinnerTrailInst = new THREE.InstancedMesh(trailGeo, trailMat, count);
    this.spinnerGlowInst.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(count * 3), 3);
    this.spinnerTrailInst.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(count * 3), 3);
    const col = new THREE.Color();
    for (let i = 0; i < count; i++) {
      col.setHex(i % 2 === 0 ? 0xff2bd6 : 0x00f0ff).multiplyScalar(1.9);
      this.spinnerGlowInst.setColorAt(i, col);
      this.spinnerTrailInst.setColorAt(i, col);
    }
    this.spinnerGlowInst.instanceColor.needsUpdate = true;
    this.spinnerTrailInst.instanceColor.needsUpdate = true;

    for (const inst of [this.spinnerBodyInst, this.spinnerGlowInst, this.spinnerTrailInst]) {
      inst.layers.set(1);
      inst.frustumCulled = false;
      this.group.add(inst);
    }
  }

  private spawnTokyoLoopBuses(
    gBody?: THREE.BufferGeometry,
    gGlass?: THREE.BufferGeometry,
    gGlow?: THREE.BufferGeometry
  ): void {
    if (!gBody || !gGlass || !gGlow) return;
    const routes: BusRoute[] = [
      { x: -1800 - 8.2, z: -1860, alongX: false, dir: 1,  speed: 14.5, minCoord: -2200, maxCoord: -740 },
      { x: -1800 + 8.2, z: -1120, alongX: false, dir: -1, speed: 13.8, minCoord: -2200, maxCoord: -740 },
      { x: -1440 - 8.2, z: -1620, alongX: false, dir: 1,  speed: 14.0, minCoord: -2160, maxCoord: -740 },
      { x: -1620, z: -1800 + 8.2, alongX: true,  dir: 1,  speed: 15.0, minCoord: -2120, maxCoord: -1100 },
      { x: -1240, z: -1080 - 8.2, alongX: true,  dir: -1, speed: 14.2, minCoord: -2120, maxCoord: -1100 },
      { x: 0 - 8.2,     z: -240,  alongX: false, dir: 1,  speed: 15.5, minCoord: -700,  maxCoord: 980 },
      { x: 360 + 8.2,   z: 420,   alongX: false, dir: -1, speed: 15.0, minCoord: -700,  maxCoord: 980 },
      { x: 180,   z: 360 + 8.2,   alongX: true,  dir: 1,  speed: 14.8, minCoord: -320,  maxCoord: 1020 },
      { x: -1080 - 8.2, z: 1240,  alongX: false, dir: 1,  speed: 14.0, minCoord: 760,   maxCoord: 2100 },
      { x: 720 + 8.2,   z: 1420,  alongX: false, dir: -1, speed: 15.2, minCoord: 1080,  maxCoord: 2100 },
    ];
    this.buses = routes;

    const bodyMat = new THREE.MeshStandardMaterial({ color: 0x141b2c, metalness: 0.78, roughness: 0.28, envMapIntensity: 1.5 });
    const glassMat = new THREE.MeshPhysicalMaterial({ color: 0x091628, metalness: 0.88, roughness: 0.08, clearcoat: 1.0 });
    const glowMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.25, 1.85, 2.25) });

    this.busBodyInst = new THREE.InstancedMesh(gBody, bodyMat, routes.length);
    this.busGlassInst = new THREE.InstancedMesh(gGlass, glassMat, routes.length);
    this.busGlowInst = new THREE.InstancedMesh(gGlow, glowMat, routes.length);
    for (const inst of [this.busBodyInst, this.busGlassInst, this.busGlowInst]) {
      inst.layers.set(1);
      inst.frustumCulled = false;
      this.group.add(inst);
    }
  }

  // ------------------------------------------------------------------
  // 10. DISTRICT F RED-LASER CYBER CITADEL + 14 ANCHORED GLASS SKY-BRIDGES
  // ------------------------------------------------------------------
  private loadBlenderCitadelAndSkyBridges(): void {
    if (typeof window === 'undefined') return;
    new GLTFLoader().load('./models/cyber_citadel_kit.glb', (gltf) => {
      const byName = new Map<string, THREE.BufferGeometry>();
      gltf.scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh && obj.geometry) byName.set(obj.name, obj.geometry);
      });

      const armorMat = new THREE.MeshStandardMaterial({ color: 0x12151e, metalness: 0.84, roughness: 0.30, envMapIntensity: 1.5 });
      const redGlowMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 0.22, 0.32) });

      const gTowerB = byName.get('Citadel_Tower_Body');
      const gTowerG = byName.get('Citadel_Tower_Glow');
      if (gTowerB && gTowerG) {
        const towerCoords = [
          { x: 2055, z: 2055, s: 1.08 }, { x: 2265, z: 2055, s: 1.08 },
          { x: 2055, z: 2265, s: 1.02 }, { x: 2265, z: 2265, s: 1.02 },
          { x: 1895, z: 1895, s: 0.94 }, { x: 1895, z: 2265, s: 0.96 },
        ];
        const beamGeo = new THREE.ConeGeometry(28, 220, 14, 1, true);
        beamGeo.translate(0, -110, 0);
        const beamMat = new THREE.MeshBasicMaterial({
          color: 0xff1e38, transparent: true, opacity: 0.14,
          blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
        });
        for (const tc of towerCoords) {
          const grp = new THREE.Group();
          grp.position.set(tc.x, 0, tc.z);
          grp.scale.setScalar(tc.s);
          grp.add(new THREE.Mesh(gTowerB, armorMat), new THREE.Mesh(gTowerG, redGlowMat));
          grp.matrixAutoUpdate = false;
          grp.updateMatrix();
          this.group.add(grp);

          const beam = new THREE.Mesh(beamGeo, beamMat);
          beam.position.set(tc.x, 148 * tc.s, tc.z);
          beam.layers.set(1);
          this.group.add(beam);
          this.citadelBeams.push(beam);
        }
      }

      const gArchF = byName.get('Citadel_Arch_Frame');
      const gArchG = byName.get('Citadel_Arch_Glow');
      if (gArchF && gArchG) {
        const laserMat = new THREE.ShaderMaterial({
          transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
          uniforms: { uTime: { value: 0 } },
          vertexShader: `varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
          fragmentShader: `
            uniform float uTime;
            varying vec2 vUv;
            void main() {
              float scan = smoothstep(0.68, 0.96, sin(vUv.y * 28.0 - uTime * 8.0));
              float edge = smoothstep(0.0, 0.10, vUv.x) * smoothstep(1.0, 0.90, vUv.x);
              gl_FragColor = vec4(vec3(1.5, 0.15, 0.28), (0.06 + scan * 0.28) * edge * smoothstep(0.0, 0.35, vUv.y));
            }
          `,
        });
        this.shaderMats.push(laserMat);

        const archSpecs = [
          { x: 2160, z: 1980, ry: 0 }, { x: 2160, z: 1620, ry: 0 },
          { x: 1980, z: 2160, ry: Math.PI * 0.5 }, { x: 1620, z: 2160, ry: Math.PI * 0.5 },
        ];
        const laserGeo = new THREE.PlaneGeometry(25.0, 14.0);
        for (const as of archSpecs) {
          const grp = new THREE.Group();
          grp.position.set(as.x, 0, as.z);
          grp.rotation.y = as.ry;
          const laser = new THREE.Mesh(laserGeo, laserMat);
          laser.position.y = 7.2;
          laser.layers.set(1);
          grp.add(new THREE.Mesh(gArchF, armorMat), new THREE.Mesh(gArchG, redGlowMat), laser);
          grp.matrixAutoUpdate = false;
          grp.updateMatrix();
          this.group.add(grp);
        }
      }

      const gBridgeF = byName.get('SkyBridge_Frame');
      const gBridgeGl = byName.get('SkyBridge_Glass');
      const gBridgeNw = byName.get('SkyBridge_Glow');
      if (gBridgeF && gBridgeGl && gBridgeNw) {
        const glassMat = new THREE.MeshPhysicalMaterial({
          color: 0x16446c, emissive: 0x0b2644, emissiveIntensity: 0.65,
          metalness: 0.85, roughness: 0.12, transparent: true, opacity: 0.62,
        });
        const cyanGlow = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.22, 1.9, 2.3) });
        const pinkGlow = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 0.32, 1.85) });

        const bridgeSpecs = [
          { x: -1800, y: 21.5, z: -2060, ry: 0, pink: true },
          { x: -1800, y: 23.0, z: -1680, ry: 0, pink: false },
          { x: -1800, y: 22.0, z: -1310, ry: 0, pink: true },
          { x: -1800, y: 24.0, z: -940,  ry: 0, pink: false },
          { x: -1620, y: 22.5, z: -1800, ry: Math.PI * 0.5, pink: true },
          { x: -1260, y: 22.0, z: -1800, ry: Math.PI * 0.5, pink: false },
          { x: -1620, y: 23.0, z: -1080, ry: Math.PI * 0.5, pink: true },
          { x: 0,     y: 23.5, z: -235,  ry: 0, pink: false },
          { x: 0,     y: 25.0, z: 165,   ry: 0, pink: true },
          { x: 0,     y: 24.0, z: 540,   ry: 0, pink: false },
          { x: 360,   y: 24.5, z: -180,  ry: 0, pink: true },
          { x: 360,   y: 25.5, z: 240,   ry: 0, pink: false },
          { x: -1440, y: 22.0, z: 1185,  ry: 0, pink: false },
          { x: -1440, y: 23.5, z: 1545,  ry: 0, pink: true },
        ];
        for (const bs of bridgeSpecs) {
          const grp = new THREE.Group();
          grp.position.set(bs.x, bs.y, bs.z);
          grp.rotation.y = bs.ry;
          grp.scale.set(1.48, 1.0, 1.0);
          grp.add(
            new THREE.Mesh(gBridgeF, armorMat),
            new THREE.Mesh(gBridgeGl, glassMat),
            new THREE.Mesh(gBridgeNw, bs.pink ? pinkGlow : cyanGlow)
          );
          grp.matrixAutoUpdate = false;
          grp.updateMatrix();
          this.group.add(grp);
        }
      }
    });
  }

  // ------------------------------------------------------------------
  // 11. ZERO-ALLOC PER-FRAME ANIMATION UPDATE
  // ------------------------------------------------------------------
  update(time: number, dt: number, _playerX: number, _playerZ: number): void {
    for (let i = 0; i < this.shaderMats.length; i++) {
      this.shaderMats[i].uniforms.uTime.value = time;
    }

    // 12 Orbiting 3D Hologram Dragons around real skyscrapers
    for (let i = 0; i < this.dragons.length; i++) {
      const d = this.dragons[i];
      const ang = d.phase + time * d.speed * d.dir;
      d.mesh.position.set(
        d.cx + Math.cos(ang) * d.radius,
        d.cy + Math.sin(ang * 2.0 + d.phase) * d.bobAmp,
        d.cz + Math.sin(ang) * d.radius
      );
      const tx = -Math.sin(ang) * d.dir;
      const tz = Math.cos(ang) * d.dir;
      d.mesh.rotation.y = Math.atan2(-tx, -tz);
      d.mesh.rotation.z = d.dir * 0.22;
      d.mesh.rotation.x = Math.cos(ang * 2.0 + d.phase) * 0.16;
    }

    // 18 Swimming 3D Hologram Koi Fish around skyscrapers
    for (let i = 0; i < this.kois.length; i++) {
      const k = this.kois[i];
      const t = k.phase + time * k.speed;
      k.mesh.position.set(
        k.cx + Math.sin(t) * k.rx,
        k.cy + Math.cos(t * 1.5) * 4.5,
        k.cz + Math.sin(t * 2.0) * 0.5 * k.rz
      );
      k.mesh.rotation.y = Math.atan2(-Math.cos(t) * k.rx, -Math.cos(t * 2.0) * k.rz);
      k.mesh.rotation.x = -Math.sin(t * 1.5) * 0.14;
    }

    // Counter-rotating Sky-Halo Rings
    for (let i = 0; i < this.haloRings.length; i++) {
      this.haloRings[i].grp.rotation.y = time * this.haloRings[i].speed;
    }

    // Sweeping Crimson Citadel Searchlights
    for (let i = 0; i < this.citadelBeams.length; i++) {
      const b = this.citadelBeams[i];
      b.rotation.x = Math.sin(time * (0.52 + i * 0.08) + i * 1.9) * 0.42;
      b.rotation.z = Math.cos(time * (0.44 + i * 0.07) + i * 1.3) * 0.42;
    }

    // 6 Hovering Cyber-Blimps with downward sweeping spotlight cones
    for (let i = 0; i < this.blimps.length; i++) {
      const bl = this.blimps[i];
      const a = bl.phase + time * bl.speed;
      bl.grp.position.set(
        bl.cx + Math.cos(a) * bl.rx,
        bl.cy + Math.sin(a * 2.0) * 3.5,
        bl.cz + Math.sin(a) * bl.rz
      );
      const tx = -Math.sin(a) * bl.rx;
      const tz = Math.cos(a) * bl.rz;
      bl.grp.rotation.y = Math.atan2(-tx, -tz);
      bl.beam.rotation.x = Math.sin(time * 0.65 + i * 1.7) * 0.36;
      bl.beam.rotation.z = Math.cos(time * 0.52 + i * 2.1) * 0.36;
    }

    // 48 Animated Exterior Glass Skyscraper Elevators!
    if (this.elevInst) {
      for (let i = 0; i < this.elevTracks.length; i++) {
        const el = this.elevTracks[i];
        const u = 0.5 + 0.5 * Math.sin(time * el.speed + el.phase);
        const y = el.yMin + (el.yMax - el.yMin) * u;
        this.q.setFromAxisAngle(this.up, el.ry);
        this.m4.compose(this.v.set(el.x, y, el.z), this.q, this.s);
        this.elevInst.setMatrixAt(i, this.m4);
      }
      this.elevInst.instanceMatrix.needsUpdate = true;
    }

    // 40 Flying Spinners
    if (this.spinnerBodyInst && this.spinnerGlowInst && this.spinnerTrailInst && dt > 0) {
      for (let i = 0; i < this.spinners.length; i++) {
        const sp = this.spinners[i];
        if (sp.alongX) {
          sp.x += sp.dir * sp.speed * dt;
          if (sp.x > 2500) sp.x = -2500;
          else if (sp.x < -2500) sp.x = 2500;
          this.q.setFromAxisAngle(this.up, sp.dir > 0 ? -Math.PI * 0.5 : Math.PI * 0.5);
        } else {
          sp.z += sp.dir * sp.speed * dt;
          if (sp.z > 2500) sp.z = -2500;
          else if (sp.z < -2500) sp.z = 2500;
          this.q.setFromAxisAngle(this.up, sp.dir > 0 ? Math.PI : 0);
        }
        this.qBank.setFromAxisAngle(this.fwd, sp.bank + Math.sin(time * 1.6 + i) * 0.05);
        this.q.multiply(this.qBank);
        this.m4.compose(this.v.set(sp.x, sp.y + Math.sin(time * 2.1 + i) * 0.55, sp.z), this.q, this.s);
        this.spinnerBodyInst.setMatrixAt(i, this.m4);
        this.spinnerGlowInst.setMatrixAt(i, this.m4);
        this.spinnerTrailInst.setMatrixAt(i, this.m4);
      }
      this.spinnerBodyInst.instanceMatrix.needsUpdate = true;
      this.spinnerGlowInst.instanceMatrix.needsUpdate = true;
      this.spinnerTrailInst.instanceMatrix.needsUpdate = true;
    }

    // 10 Tokyo Loop Cyber-Buses
    if (this.busBodyInst && this.busGlassInst && this.busGlowInst && dt > 0) {
      for (let i = 0; i < this.buses.length; i++) {
        const b = this.buses[i];
        if (b.alongX) {
          b.x += b.dir * b.speed * dt;
          if (b.x > b.maxCoord) b.x = b.minCoord;
          else if (b.x < b.minCoord) b.x = b.maxCoord;
          this.q.setFromAxisAngle(this.up, b.dir > 0 ? -Math.PI * 0.5 : Math.PI * 0.5);
        } else {
          b.z += b.dir * b.speed * dt;
          if (b.z > b.maxCoord) b.z = b.minCoord;
          else if (b.z < b.minCoord) b.z = b.maxCoord;
          this.q.setFromAxisAngle(this.up, b.dir > 0 ? Math.PI : 0);
        }
        this.m4.compose(this.v.set(b.x, 0.02, b.z), this.q, this.s);
        this.busBodyInst.setMatrixAt(i, this.m4);
        this.busGlassInst.setMatrixAt(i, this.m4);
        this.busGlowInst.setMatrixAt(i, this.m4);
      }
      this.busBodyInst.instanceMatrix.needsUpdate = true;
      this.busGlassInst.instanceMatrix.needsUpdate = true;
      this.busGlowInst.instanceMatrix.needsUpdate = true;
    }
  }
}
