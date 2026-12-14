// Shared PBR material & procedural texture library for realistic Shanghai night metropolis.
// Realistic architectural contrast: smoked curtain-wall glass, Puxi granite/limestone,
// weathered steel, golden sandy beach, coastal pier timber, wet asphalt, and animated ocean surf.

import * as THREE from 'three';
import { hash01 } from '../utils/math';
import { streetAtlas } from './StreetAtlas';
import type { DistrictId } from '../types';
import type { MirrorReflectionUniforms } from '../gfx/Renderer';

export type FacadeStyleId =
  | 'diagrid_glass'
  | 'corporate_smoked'
  | 'artdeco_bronze'
  | 'white_futuristic'
  | 'shinjuku_neon'
  | 'cyber_brutalist'
  | 'glass_atrium'
  | 'modern_residential';

export class EnvironmentMaterials {
  // Ground, Beach, Piers & Roads
  readonly cityBaseMat: THREE.MeshStandardMaterial;
  readonly plazaPaverMat: THREE.MeshStandardMaterial;
  readonly wetAsphaltMat: THREE.MeshStandardMaterial;
  readonly bridgeDeckMat: THREE.MeshStandardMaterial;
  readonly sidewalkMat: THREE.MeshStandardMaterial;
  readonly curbMat: THREE.MeshStandardMaterial;
  readonly barrierConcreteMat: THREE.MeshStandardMaterial;
  readonly roadMarkingsMat: THREE.MeshLambertMaterial;
  readonly poleSteelMat: THREE.MeshStandardMaterial;
  readonly lampHeadMat: THREE.MeshBasicMaterial;
  readonly lampPoolMat: THREE.MeshBasicMaterial;
  readonly darkSteelMat: THREE.MeshStandardMaterial;
  readonly roofMat: THREE.MeshStandardMaterial;
  readonly tunnelWallMat: THREE.MeshStandardMaterial;
  readonly concreteMat: THREE.MeshStandardMaterial;
  readonly sandMat: THREE.MeshStandardMaterial;
  readonly woodMat: THREE.MeshStandardMaterial;
  readonly railSteelMat: THREE.MeshStandardMaterial;

  // Animated Shanghai River & Open Ocean Water Shaders
  readonly waterMat: THREE.ShaderMaterial;
  readonly oceanMat: THREE.ShaderMaterial;

  // Per-District Realistic Architectural Facades + 8 High-Res Specialized PBR Facade Families + Heritage Stone + Coastal Villas!
  readonly facadeMats: Record<DistrictId, THREE.MeshStandardMaterial>;
  readonly archFacadeMats: Record<FacadeStyleId, THREE.MeshStandardMaterial>;
  readonly heritageStoneMat: THREE.MeshStandardMaterial;
  readonly houseBrickMat: THREE.MeshStandardMaterial;
  readonly housePlasterMat: THREE.MeshStandardMaterial;
  readonly terracottaRoofMat: THREE.MeshStandardMaterial;
  readonly glassSkyMat: THREE.MeshStandardMaterial;
  readonly neonBillboardMats: THREE.MeshBasicMaterial[] = [];
  readonly cyberLedMat: THREE.MeshBasicMaterial;
  private wetRoadUniforms = { uTime: { value: 0 } };
  private mirrorUniforms: MirrorReflectionUniforms = {
    uMirrorMap: { value: null },
    uMirrorMatrix: { value: new THREE.Matrix4() },
    uMirrorEnabled: { value: 0 },
  };
  private roomAtlasTex: THREE.Texture | null = null;

  // Controlled Architectural Accent Materials
  readonly neonCyan: THREE.MeshBasicMaterial;
  readonly neonBlue: THREE.MeshBasicMaterial;
  readonly neonMagenta: THREE.MeshBasicMaterial;
  readonly neonPurple: THREE.MeshBasicMaterial;
  readonly neonAmber: THREE.MeshBasicMaterial;
  readonly neonCrimson: THREE.MeshBasicMaterial;
  readonly neonGold: THREE.MeshBasicMaterial;
  readonly neonWhite: THREE.MeshBasicMaterial;

  // District & Street-Life Props
  readonly containerMat: THREE.MeshStandardMaterial;
  readonly siloMat: THREE.MeshStandardMaterial;
  readonly foliageMat: THREE.MeshStandardMaterial;
  readonly trunkMat: THREE.MeshStandardMaterial;

  private disposables: (THREE.Material | THREE.Texture)[] = [];

  constructor() {
    // Helper: safely load CC0 Poly Haven photographic textures in browser/Electron (no-op fallback in Node tests!)
    const canLoadImages = typeof window !== 'undefined' && typeof Image !== 'undefined';
    const texLoader = canLoadImages ? new THREE.TextureLoader() : null;
    const loadPhotoTex = (path: string, repX = 1, repY = 1, srgb = true): THREE.Texture | null => {
      if (!texLoader) return null;
      const t = this.track(texLoader.load(path));
      if (srgb) t.colorSpace = THREE.SRGBColorSpace;
      t.wrapS = t.wrapT = THREE.RepeatWrapping;
      t.repeat.set(repX, repY);
      t.anisotropy = 8;
      return t;
    };

    // World-space midnight granite flagstone shader so every sidewalk, curb apron & urban plaza shows
    // true-scale ~0.85m granite paving slabs regardless of underlying road/ground plane UV stretch!
    const attachWorldPavingUV = (mat: THREE.MeshStandardMaterial, scale: number, cacheKey: string) => {
      mat.customProgramCacheKey = () => cacheKey;
      mat.onBeforeCompile = (shader) => {
        shader.vertexShader = shader.vertexShader
          .replace('#include <common>', '#include <common>\nvarying vec3 vSwWorldPos;')
          .replace('#include <project_vertex>', '#include <project_vertex>\nvSwWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;');
        shader.fragmentShader = shader.fragmentShader
          .replace('#include <common>', '#include <common>\nvarying vec3 vSwWorldPos;')
          .replace(
            '#include <map_fragment>',
            `#ifdef USE_MAP
              vec4 sampledDiffuseColor = texture2D( map, vSwWorldPos.xz * ${scale.toFixed(4)} );
              diffuseColor *= sampledDiffuseColor;
            #endif`
          );
      };
    };

    const photoPaving = loadPhotoTex('./textures/paving_diff.jpg', 1, 1, true);
    const swTex = photoPaving ?? this.makeSidewalkTexture();
    // 1. Textured wet midnight urban granite base ground (eliminates blank flat voids between buildings & sidewalks!)
    this.cityBaseMat = this.track(new THREE.MeshStandardMaterial({
      color: 0x566278, map: swTex, metalness: 0.12, roughness: 0.68, envMapIntensity: 0.28,
    }));
    attachWorldPavingUV(this.cityBaseMat, 0.11, 'world-citybase-v2');

    this.sidewalkMat = this.track(new THREE.MeshStandardMaterial({
      color: 0x76849c, map: swTex, metalness: 0.12, roughness: 0.62, envMapIntensity: 0.28,
    }));
    attachWorldPavingUV(this.sidewalkMat, 0.14, 'world-sidewalk-v2');
    this.plazaPaverMat = this.track(new THREE.MeshStandardMaterial({
      color: 0x627088, map: swTex, metalness: 0.14, roughness: 0.64, envMapIntensity: 0.28,
    }));
    attachWorldPavingUV(this.plazaPaverMat, 0.12, 'world-plaza-v2');

    // 2. Authentic Dark Charcoal Wet-Puddle Cyberpunk Asphalt (NFS Heat / Cyberpunk 2077 style!)
    const asphalt = this.makeWetAsphaltTextures();
    const photoAspDiff = loadPhotoTex('./textures/asphalt_diff.jpg', 3.2, 3.2, true);
    const photoAspRough = loadPhotoTex('./textures/asphalt_rough.jpg', 3.2, 3.2, false);
    const photoAspNorm = loadPhotoTex('./textures/asphalt_norm.jpg', 3.2, 3.2, false);

    const attachWetNeonReflections = (mat: THREE.MeshStandardMaterial, cacheKey: string) => {
      mat.customProgramCacheKey = () => cacheKey;
      mat.onBeforeCompile = (shader) => {
        shader.uniforms.uWetTime = this.wetRoadUniforms.uTime;
        shader.uniforms.uMirrorMap = this.mirrorUniforms.uMirrorMap;
        shader.uniforms.uMirrorMatrix = this.mirrorUniforms.uMirrorMatrix;
        shader.uniforms.uMirrorEnabled = this.mirrorUniforms.uMirrorEnabled;
        shader.vertexShader = shader.vertexShader
          .replace(
            '#include <common>',
            '#include <common>\nvarying vec3 vWetWorldPos;'
          )
          .replace(
            '#include <project_vertex>',
            '#include <project_vertex>\nvWetWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;'
          );
        shader.fragmentShader = shader.fragmentShader
          .replace(
            '#include <common>',
            `#include <common>
            uniform float uWetTime;
            uniform sampler2D uMirrorMap;
            uniform mat4 uMirrorMatrix;
            uniform float uMirrorEnabled;
            varying vec3 vWetWorldPos;`
          )
          .replace(
            '#include <roughnessmap_fragment>',
            `#include <roughnessmap_fragment>
            float wetRawRough = roughnessFactor;
            // Clamp direct DirectionalLight GGX roughness so unshadowed moon/fill lights NEVER turn puddles into glowing cyan sheets!
            roughnessFactor = max(roughnessFactor, 0.48);`
          )
          .replace(
            '#include <dithering_fragment>',
            `
            // True half-res mirrored wet-road reflections (Watch Dogs: Legion / NFS Heat) + Low/Med fallback!
            {
              vec3 viewW = normalize(cameraPosition - vWetWorldPos);
              float ndotv = clamp(viewW.y, 0.0, 1.0);
              float fres = pow(1.0 - ndotv, 3.0);
              // Realistic wet-tarmac puddle mask from raw roughnessMap: dark charcoal tarmac stays crisp & readable;
              // organic rain pools carry true mirrored reflections of ACTUAL skyscrapers, taillights & neon signs!
              float wetness = clamp((0.64 - wetRawRough) / 0.54, 0.0, 1.0);
              float puddleMask = smoothstep(0.14, 0.86, wetness);
              vec2 wp = vWetWorldPos.xz;
              float distFade = exp(-length(cameraPosition - vWetWorldPos) * 0.0022);

              if (uMirrorEnabled > 0.5) {
                vec4 mClip = uMirrorMatrix * vec4(vWetWorldPos, 1.0);
                if (mClip.w > 0.1) {
                  vec2 mUv = mClip.xy / mClip.w;
                  float ripA = sin(wp.x * 1.45 + wp.y * 0.62 + uWetTime * 0.55);
                  float ripB = cos(wp.y * 1.25 - wp.x * 0.52 - uWetTime * 0.42);
                  vec2 distOff = vec2(ripA, ripB) * mix(0.011, 0.0016, puddleMask);
                  float vSpread = mix(0.014, 0.0036, puddleMask);
                  vec2 uv0 = clamp(mUv + distOff, vec2(0.003), vec2(0.997));
                  vec2 uv1 = clamp(mUv + distOff + vec2(0.0, vSpread), vec2(0.003), vec2(0.997));
                  vec2 uv2 = clamp(mUv + distOff - vec2(0.0, vSpread), vec2(0.003), vec2(0.997));
                  vec3 mir = (texture2D(uMirrorMap, uv0).rgb * 0.54 +
                              texture2D(uMirrorMap, uv1).rgb * 0.23 +
                              texture2D(uMirrorMap, uv2).rgb * 0.23);
                  mir = clamp(mir, vec3(0.0), vec3(1.85));
                  float mirLum = dot(mir, vec3(0.299, 0.587, 0.114));
                  mir = mix(vec3(mirLum), mir, 1.18);
                  float edgeFade = smoothstep(0.0, 0.06, mUv.x) * smoothstep(1.0, 0.94, mUv.x) *
                                   smoothstep(0.0, 0.05, mUv.y) * smoothstep(1.0, 0.94, mUv.y);
                  float reflMix = clamp((0.08 + 0.62 * fres) * (0.10 + 0.90 * puddleMask) * edgeFade * distFade, 0.0, 0.78);
                  // Darken wet asphalt underneath puddle + blend true mirrored skyline & taillights cleanly!
                  gl_FragColor.rgb = mix(gl_FragColor.rgb * (1.0 - puddleMask * 0.30), mir * 0.92, reflMix * 0.72) + mir * reflMix * 0.26;
                }
              } else {
                float streakA = sin(wp.x * 0.24 + sin(wp.y * 0.032) * 1.3) * 0.5 + 0.5;
                float streakB = sin(wp.y * 0.20 - cos(wp.x * 0.035) * 1.3) * 0.5 + 0.5;
                float band = smoothstep(0.52, 0.98, streakA * 0.55 + streakB * 0.45);
                float colorSel = sin(wp.x * 0.045 - wp.y * 0.038) * 0.5 + 0.5;
                vec3 reflCol = mix(vec3(0.04, 0.54, 0.86), vec3(0.86, 0.14, 0.66), smoothstep(0.25, 0.75, colorSel));
                gl_FragColor.rgb += reflCol * (0.05 + 0.95 * fres) * (0.08 + 0.92 * puddleMask) * band * 0.16 * distFade;
              }
            }
            #include <dithering_fragment>
            `
          );
      };
    };

    this.wetAsphaltMat = this.track(new THREE.MeshStandardMaterial({
      color: 0x2e3542,
      map: photoAspDiff ?? asphalt.map,
      roughnessMap: photoAspRough ?? asphalt.roughnessMap,
      normalMap: photoAspNorm ?? undefined,
      normalScale: new THREE.Vector2(0.68, 0.68),
      metalness: 0.08,
      roughness: 0.96,
      envMapIntensity: 0.08,
    }));
    attachWetNeonReflections(this.wetAsphaltMat, 'wet-cyber-asphalt-v5');

    this.bridgeDeckMat = this.track(new THREE.MeshStandardMaterial({
      color: 0x343c4c,
      map: photoAspDiff ?? asphalt.map,
      roughnessMap: photoAspRough ?? asphalt.roughnessMap,
      normalMap: photoAspNorm ?? undefined,
      normalScale: new THREE.Vector2(0.62, 0.62),
      metalness: 0.10,
      roughness: 0.94,
      envMapIntensity: 0.10,
    }));
    attachWetNeonReflections(this.bridgeDeckMat, 'wet-cyber-bridge-v5');

    this.curbMat = this.track(new THREE.MeshStandardMaterial({
      color: 0x4b5566, metalness: 0.16, roughness: 0.74,
    }));
    this.concreteMat = this.track(new THREE.MeshStandardMaterial({
      color: 0x3b4352, metalness: 0.15, roughness: 0.82, envMapIntensity: 0.42,
    }));
    this.barrierConcreteMat = this.track(new THREE.MeshStandardMaterial({
      color: 0x555e6d, emissive: 0x101421, metalness: 0.04, roughness: 0.83, envMapIntensity: 0.44,
    }));
    // One-sided paint picks up headlights and sirens without glowing under bridges.
    this.roadMarkingsMat = this.track(new THREE.MeshLambertMaterial({
      vertexColors: true, color: 0xd5d6d3, emissive: 0x252832,
      polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1,
    }));
    this.poleSteelMat = this.track(new THREE.MeshStandardMaterial({
      color: 0x2e3748, metalness: 0.74, roughness: 0.35, envMapIntensity: 0.85,
    }));
    this.railSteelMat = this.track(new THREE.MeshStandardMaterial({
      color: 0x5c687a, metalness: 0.84, roughness: 0.28, envMapIntensity: 1.1,
    }));
    this.lampHeadMat = this.track(new THREE.MeshBasicMaterial({
      map: this.track(streetAtlas()), vertexColors: true,
    }));
    // Bake the lamp falloff once. Road chunks share this small texture, so
    // adding a fixture does not add a light to every lit material in the city.
    const pool = document.createElement('canvas');
    pool.width = 128;
    pool.height = 256;
    const ctx = pool.getContext('2d')!;
    // Soft pavement spill plus a broken longitudinal highlight. Keep the
    // grain fixed in world space instead of sparkling as the camera turns.
    const pixels = ctx.createImageData(pool.width, pool.height);
    for (let j = 0; j < pool.height; j++) {
      const v = (j + .5) / 128 - 1;
      const wobble = (hash01(j * 13.2) - .5) * .085;
      for (let i = 0; i < pool.width; i++) {
        const u = (i + .5) / 64 - 1;
        const scatter = hash01(j*51 + Math.floor(i/4)*83.6);
        const diffuse = Math.max(0, 1 - Math.hypot(u, v*1.5)) ** 2;
        const sheen = Math.exp(-((u + wobble) ** 2) * 46) * (1 - Math.abs(v)) ** 1.3;
        const offset = (j * pool.width + i) * 4;
        pixels.data[offset + 1] = 255 * (.52*diffuse + (.12 + scatter*.67)*sheen);
        pixels.data[offset + 3] = 255;
      }
    }
    ctx.putImageData(pixels, 0, 0);
    this.lampPoolMat = this.track(new THREE.MeshBasicMaterial({
      alphaMap: this.track(new THREE.CanvasTexture(pool)), vertexColors: true, depthWrite: false,
      transparent: true, blending: THREE.AdditiveBlending, opacity: 0.21,
      fog: false,
    }));
    this.darkSteelMat = this.track(new THREE.MeshStandardMaterial({
      color: 0x1d2534, metalness: 0.72, roughness: 0.32, envMapIntensity: 1.05,
    }));
    this.roofMat = this.track(new THREE.MeshStandardMaterial({
      color: 0x222938, metalness: 0.24, roughness: 0.86, envMapIntensity: 0.36,
    }));
    // Tokyo Xtreme Racer Shutokou textured reinforced concrete + lower ceramic wainscoting tunnel walls
    const tunnelDiff = loadPhotoTex('./textures/tunnel_concrete_diff.jpg', 1, 1, true);
    const tunnelNorm = loadPhotoTex('./textures/tunnel_concrete_norm.jpg', 1, 1, false);
    this.tunnelWallMat = this.track(new THREE.MeshStandardMaterial({
      color: 0x9aa8c0,
      map: tunnelDiff ?? undefined,
      normalMap: tunnelNorm ?? undefined,
      normalScale: new THREE.Vector2(1.05, 1.05),
      metalness: 0.16,
      roughness: 0.62,
      envMapIntensity: 0.82,
    }));

    // 4x4 1-point perspective 3D cyberpunk room atlas for Spider-Man-style Interior Mapping!
    if (texLoader) {
      const roomTex = this.track(texLoader.load('./textures/room_interiors.jpg'));
      roomTex.colorSpace = THREE.SRGBColorSpace;
      roomTex.wrapS = roomTex.wrapT = THREE.ClampToEdgeWrapping;
      roomTex.minFilter = THREE.LinearMipmapLinearFilter;
      roomTex.magFilter = THREE.LinearFilter;
      roomTex.anisotropy = 4;
      this.roomAtlasTex = roomTex;
    }
    this.glassSkyMat = this.track(new THREE.MeshStandardMaterial({
      color: 0x22466e, emissive: 0x0d2846, emissiveIntensity: 0.50,
      metalness: 0.86, roughness: 0.14, envMapIntensity: 1.35,
    }));

    // 3. Coastal Golden Sand Beach & Weathered Pier Timber
    this.sandMat = this.track(new THREE.MeshStandardMaterial({
      color: 0xc9b48a, map: this.makeSandTexture(), metalness: 0.04, roughness: 0.92, envMapIntensity: 0.32,
    }));
    this.woodMat = this.track(new THREE.MeshStandardMaterial({
      color: 0x6b4e38, metalness: 0.06, roughness: 0.88, envMapIntensity: 0.28,
    }));

    // 4. Shared Architectural Accent Materials
    this.neonCyan    = this.track(new THREE.MeshBasicMaterial({ color: 0x1cf0ff }));
    this.neonBlue    = this.track(new THREE.MeshBasicMaterial({ color: 0x3888ff }));
    this.neonMagenta = this.track(new THREE.MeshBasicMaterial({ color: 0xf432d8 }));
    this.neonPurple  = this.track(new THREE.MeshBasicMaterial({ color: 0xa44cff }));
    this.neonAmber   = this.track(new THREE.MeshBasicMaterial({ color: 0xffa634 }));
    this.neonCrimson = this.track(new THREE.MeshBasicMaterial({ color: 0xff2842 }));
    this.neonGold    = this.track(new THREE.MeshBasicMaterial({ color: 0xffcf58 }));
    this.neonWhite   = this.track(new THREE.MeshBasicMaterial({ color: 0xeaf6ff }));

    // 5. District & Street-Life Prop Materials
    this.containerMat = this.track(new THREE.MeshStandardMaterial({
      color: 0xffffff, metalness: 0.44, roughness: 0.58, envMapIntensity: 0.55,
    }));
    this.siloMat = this.track(new THREE.MeshStandardMaterial({
      color: 0x6a7688, metalness: 0.72, roughness: 0.34, envMapIntensity: 1.0,
    }));
    this.foliageMat = this.track(new THREE.MeshStandardMaterial({
      color: 0x347a52, emissive: 0x0d2616, emissiveIntensity: 0.42,
      metalness: 0.04, roughness: 0.84, envMapIntensity: 0.36,
    }));
    this.trunkMat = this.track(new THREE.MeshStandardMaterial({
      color: 0x5c4635, emissive: 0x120d08, emissiveIntensity: 0.25, metalness: 0.04, roughness: 0.90,
    }));

    // 6. Realistic Cyberpunk Architectural Facades + Photographed Masonry
    this.heritageStoneMat = this.makeHeritageStoneMat();
    const photoBrick = loadPhotoTex('./textures/brick_diff.jpg', 1.5, 1.5, true);
    const photoPlaster = loadPhotoTex('./textures/plaster_diff.jpg', 1.5, 1.5, true);
    const photoRoof = loadPhotoTex('./textures/roof_diff.jpg', 2.5, 2.5, true);
    this.houseBrickMat = this.track(new THREE.MeshStandardMaterial({
      color: 0x6c5c64, map: photoBrick ?? this.makeSidewalkTexture(),
      emissive: 0x100c14, emissiveIntensity: 0.30,
      metalness: 0.12, roughness: 0.76, envMapIntensity: 0.55,
    }));
    this.housePlasterMat = this.track(new THREE.MeshStandardMaterial({
      color: 0x626c84, map: photoPlaster ?? this.makeSidewalkTexture(),
      emissive: 0x0d1222, emissiveIntensity: 0.32,
      metalness: 0.14, roughness: 0.72, envMapIntensity: 0.62,
    }));
    this.terracottaRoofMat = this.track(new THREE.MeshStandardMaterial({
      color: 0x4e3c4a, map: photoRoof ?? undefined,
      emissive: 0x140b18, emissiveIntensity: 0.32,
      metalness: 0.18, roughness: 0.70, envMapIntensity: 0.58,
    }));
    this.facadeMats = {
      financial:  this.makeFacadeMat('financial'),
      downtown:   this.makeFacadeMat('downtown'),
      industrial: this.makeFacadeMat('industrial'),
      expressway: this.makeFacadeMat('expressway'),
      waterfront: this.makeFacadeMat('waterfront'),
      lockdown:   this.makeFacadeMat('lockdown'),
    };
    // 8 Dedicated 512x1024 PBR Architectural Facade Families (all wired with 3D Interior Mapping!)
    const makeArchMat = (
      id: FacadeStyleId,
      cols: number,
      rows: number,
      metalness: number,
      roughness: number,
      envMapIntensity: number,
      emissiveIntensity: number
    ): THREE.MeshStandardMaterial => {
      const diff = loadPhotoTex(`./textures/facades/${id}_diff.jpg`, 1, 1, true);
      const emi = loadPhotoTex(`./textures/facades/${id}_emi.jpg`, 1, 1, true);
      const mat = this.track(new THREE.MeshStandardMaterial({
        color: 0xa4b4d2,
        map: diff ?? this.facadeMats.downtown.map,
        emissiveMap: emi ?? this.facadeMats.downtown.emissiveMap,
        emissive: 0xffffff,
        emissiveIntensity,
        metalness,
        roughness,
        envMapIntensity,
      }));
      this.attachInteriorMapping(mat, cols, rows, `arch-interior-v3-${id}`);
      return mat;
    };
    this.archFacadeMats = {
      diagrid_glass:      makeArchMat('diagrid_glass',      8, 24, 0.78, 0.16, 1.75, 0.82),
      corporate_smoked:   makeArchMat('corporate_smoked',  10, 28, 0.84, 0.14, 1.85, 0.80),
      artdeco_bronze:     makeArchMat('artdeco_bronze',     6, 20, 0.52, 0.34, 1.15, 0.82),
      white_futuristic:   makeArchMat('white_futuristic',   4, 16, 0.46, 0.24, 1.35, 0.82),
      shinjuku_neon:      makeArchMat('shinjuku_neon',      6, 14, 0.36, 0.44, 0.92, 0.86),
      cyber_brutalist:    makeArchMat('cyber_brutalist',    6, 16, 0.28, 0.62, 0.68, 0.82),
      glass_atrium:       makeArchMat('glass_atrium',       4,  8, 0.76, 0.14, 1.65, 0.84),
      modern_residential: makeArchMat('modern_residential', 6, 18, 0.30, 0.52, 0.78, 0.78),
    };

    // 7. Giant Pixel-LED Matrix Skyscraper Billboard Atlas (Ref 1 & 3!) + Legacy Billboards
    const ledTex = loadPhotoTex('./textures/cyber_led_atlas.jpg', 1, 1, true);
    if (ledTex) {
      ledTex.wrapS = ledTex.wrapT = THREE.ClampToEdgeWrapping;
      ledTex.anisotropy = 8;
    }
    this.cyberLedMat = this.track(new THREE.MeshBasicMaterial({
      map: ledTex ?? undefined,
      color: new THREE.Color(1.38, 1.38, 1.48),
    }));
    this.buildBillboardMaterials();

    // 8. Photorealistic Huangpu River Water Shader
    // 5-octave analytic flowing wave normals + Schlick Fresnel + live rippling mirror skyline/moon reflections + bank foam!
    this.waterMat = this.track(new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uFogColor: { value: new THREE.Color(0x0a142a) },
        uFogDensity: { value: 0.00095 },
        uMirrorMap: this.mirrorUniforms.uMirrorMap,
        uMirrorMatrix: this.mirrorUniforms.uMirrorMatrix,
        uMirrorEnabled: this.mirrorUniforms.uMirrorEnabled,
      },
      vertexShader: /* glsl */ `
        varying vec3 vWorldPos;
        varying vec2 vUv;
        void main() {
          vUv = uv;
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }`,
      fragmentShader: /* glsl */ `
        uniform float uTime;
        uniform vec3 uFogColor;
        uniform float uFogDensity;
        uniform sampler2D uMirrorMap;
        uniform mat4 uMirrorMatrix;
        uniform float uMirrorEnabled;
        varying vec3 vWorldPos;
        varying vec2 vUv;

        float hash2(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
        }
        float vnoise(vec2 p) {
          vec2 i = floor(p); vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(hash2(i), hash2(i + vec2(1.0, 0.0)), f.x),
            mix(hash2(i + vec2(0.0, 1.0)), hash2(i + vec2(1.0, 1.0)), f.x),
            f.y
          );
        }
        // Flowing multi-directional river wave heightfield (current moves smoothly Southward along -Z!)
        float riverHeight(vec2 p, float t) {
          float h = 0.0;
          // Broad river current swells
          h += sin(p.x * 0.11 + p.y * 0.065 + t * 1.45) * 0.24;
          h += sin(p.x * -0.085 + p.y * 0.105 + t * 1.85) * 0.19;
          h += sin(p.x * 0.23 - p.y * 0.17 + t * 2.35) * 0.11;
          // Medium choppy wind ripples
          vec2 f1 = p * 0.14 + vec2(0.0, t * 0.95);
          vec2 f2 = p * 0.34 + vec2(t * 0.32, t * 1.65);
          h += (vnoise(f1) - 0.5) * 0.28;
          h += (vnoise(f2) - 0.5) * 0.14;
          // Fine surface capillary shimmer
          h += (vnoise(p * 0.88 + vec2(-t * 0.55, t * 2.4)) - 0.5) * 0.055;
          return h;
        }
        vec3 riverNormal(vec2 p, float t, float eps) {
          float hC = riverHeight(p, t);
          float hX = riverHeight(p + vec2(eps, 0.0), t);
          float hZ = riverHeight(p + vec2(0.0, eps), t);
          return normalize(vec3((hC - hX) / eps * 0.44, 1.0, (hC - hZ) / eps * 0.44));
        }
        // Organic multi-angle Gerstner capillary ripple normal (ZERO square noise grid artifacts at close range!)
        vec3 capillaryNormal(vec2 p, float t) {
          float w1 = cos(dot(p, vec2( 1.92,  0.74)) + t * 2.8);
          float w2 = cos(dot(p, vec2(-1.28,  2.35)) + t * 3.4);
          float w3 = cos(dot(p, vec2( 3.15, -2.18)) - t * 4.1);
          float w4 = cos(dot(p, vec2(-2.75, -3.42)) + t * 4.9);
          float w5 = cos(dot(p, vec2( 5.40,  3.85)) - t * 5.8);
          float dx = w1 * 0.14 - w2 * 0.10 + w3 * 0.09 - w4 * 0.07 + w5 * 0.05;
          float dz = w1 * 0.06 + w2 * 0.16 - w3 * 0.08 - w4 * 0.09 + w5 * 0.04;
          return normalize(vec3(-dx, 1.0, -dz));
        }

        void main() {
          vec2 p = vWorldPos.xz;
          vec3 toCam = cameraPosition - vWorldPos;
          float camDist = length(toCam);
          vec3 V = toCam / max(0.001, camDist);

          // Distance-adaptive normal epsilon prevents distant specular aliasing
          float eps = clamp(0.18 + camDist * 0.0018, 0.18, 1.4);
          vec3 N = riverNormal(p, uTime, eps);
          vec3 Nfine = normalize(mix(N, capillaryNormal(p, uTime), clamp(1.0 - camDist * 0.0022, 0.20, 0.72)));
          float hWave = riverHeight(p, uTime);

          // Physical Schlick Fresnel (F0 = 0.02 for real water)
          float ndotv = clamp(dot(N, V), 0.0, 1.0);
          float fres = 0.02 + 0.98 * pow(max(0.0001, 1.0 - ndotv), 4.2);

          // Deep obsidian-teal river water absorption transitioning gently near banks
          float bankEdge = min(vUv.x, 1.0 - vUv.x);
          float nearBank = 1.0 - smoothstep(0.0, 0.14, bankEdge);
          vec3 deepCol = vec3(0.004, 0.016, 0.036);
          vec3 shallowCol = vec3(0.012, 0.042, 0.062);
          vec3 waterBody = mix(deepCol, shallowCol, nearBank * 0.72);
          waterBody += vec3(0.010, 0.056, 0.082) * smoothstep(0.12, 0.48, hWave) * (1.0 - fres);

          // Reflected sky & real-time rippling Planar Mirror reflections of skyscrapers, bridges, waterfalls & supermoon!
          vec3 R = reflect(-V, N);
          float skyT = clamp(R.y * 1.4, 0.0, 1.0);
          vec3 envRefl = mix(vec3(0.026, 0.058, 0.128), vec3(0.006, 0.012, 0.038), skyT);

          if (uMirrorEnabled > 0.5) {
            vec4 mClip = uMirrorMatrix * vec4(vWorldPos, 1.0);
            if (mClip.w > 0.1) {
              vec2 mUv = mClip.xy / mClip.w;
              vec2 perturb = vec2(N.x * 0.058, N.z * 0.125) * clamp(1.15 - camDist * 0.00055, 0.35, 1.15);
              vec2 uv0 = clamp(mUv + perturb, vec2(0.003), vec2(0.997));
              vec2 uv1 = clamp(mUv + perturb + vec2(0.0, 0.013), vec2(0.003), vec2(0.997));
              vec2 uv2 = clamp(mUv + perturb - vec2(0.0, 0.013), vec2(0.003), vec2(0.997));
              vec3 mir = texture2D(uMirrorMap, uv0).rgb * 0.52
                       + texture2D(uMirrorMap, uv1).rgb * 0.24
                       + texture2D(uMirrorMap, uv2).rgb * 0.24;
              mir = clamp(mir, vec3(0.0), vec3(2.4));
              float edgeFade = smoothstep(0.0, 0.05, mUv.x) * smoothstep(1.0, 0.95, mUv.x) *
                               smoothstep(0.0, 0.04, mUv.y) * smoothstep(1.0, 0.95, mUv.y);
              envRefl = mix(envRefl, mir * 0.95, edgeFade * 0.90);
            }
          } else {
            float s1 = smoothstep(0.45, 0.96, sin(p.y * 0.024 + N.x * 6.5));
            float s2 = smoothstep(0.55, 0.98, sin(p.y * 0.031 - 1.4 + N.z * 7.5));
            envRefl += vec3(0.06, 0.32, 0.52) * s1 * 0.42 + vec3(0.42, 0.14, 0.38) * s2 * 0.32;
          }

          vec3 col = mix(waterBody, envRefl, clamp(fres * 0.94 + 0.06, 0.0, 0.96));

          // Razor-sharp twinkling silver-pink moonlight diamond sparkles on choppy capillary wave crests!
          vec3 Lmoon = normalize(vec3(0.20, 0.34, 0.92));
          vec3 H = normalize(Lmoon + V);
          float diamondGlint = pow(max(0.0001, dot(Nfine, H)), 420.0);
          float crispSparkle = pow(max(0.0001, dot(N, H)), 140.0) * smoothstep(0.35, 0.82, vnoise(p * 1.15 + vec2(0.0, uTime * 2.2)));
          col += vec3(1.00, 0.88, 0.99) * (diamondGlint * 1.65 + crispSparkle * 0.48);

          // Crisp, subtle whitewater foam lapping gently right along both concrete river seawalls (~1.4m edge)!
          float foamNoise = vnoise(p * 0.52 + vec2(0.0, uTime * 1.35)) * 0.55 + vnoise(p * 1.25 - vec2(uTime * 0.4, uTime * 2.2)) * 0.45;
          float lap = 0.5 + 0.5 * sin(uTime * 2.1 + p.y * 0.11 + foamNoise * 3.2);
          float bankFoam = smoothstep(0.013, 0.002, bankEdge - lap * 0.004) * smoothstep(0.38, 0.80, foamNoise);
          col = mix(col, vec3(0.54, 0.68, 0.78), clamp(bankFoam * 0.42, 0.0, 0.48));

          float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * camDist * camDist);
          col = mix(col, uFogColor, clamp(fogFactor, 0.0, 1.0));
          gl_FragColor = vec4(col, 1.0);
        }`,
    }));

    // 9. Photorealistic Open Ocean Shader with 5-Octave Wave Normals, Fresnel Mirror Reflections & Lacy Surf Foam!
    this.oceanMat = this.track(new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uFogColor: { value: new THREE.Color(0x0a142a) },
        uFogDensity: { value: 0.00085 },
        uMirrorMap: this.mirrorUniforms.uMirrorMap,
        uMirrorMatrix: this.mirrorUniforms.uMirrorMatrix,
        uMirrorEnabled: this.mirrorUniforms.uMirrorEnabled,
      },
      vertexShader: /* glsl */ `
        varying vec3 vWorldPos;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }`,
      fragmentShader: /* glsl */ `
        uniform float uTime;
        uniform vec3 uFogColor;
        uniform float uFogDensity;
        uniform sampler2D uMirrorMap;
        uniform mat4 uMirrorMatrix;
        uniform float uMirrorEnabled;
        varying vec3 vWorldPos;

        float hash2(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
        }
        float vnoise(vec2 p) {
          vec2 i = floor(p); vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(hash2(i), hash2(i + vec2(1.0, 0.0)), f.x),
            mix(hash2(i + vec2(0.0, 1.0)), hash2(i + vec2(1.0, 1.0)), f.x),
            f.y
          );
        }
        float oceanHeight(vec2 p, float t) {
          float h = 0.0;
          h += sin(p.x * 0.032 + p.y * 0.014 + t * 1.25) * 0.42;
          h += sin(p.y * 0.028 - p.x * 0.018 - t * 1.05) * 0.34;
          h += sin(p.x * 0.095 - p.y * 0.072 + t * 1.95) * 0.16;
          h += (vnoise(p * 0.09 + vec2(t * 0.45, -t * 0.35)) - 0.5) * 0.36;
          h += (vnoise(p * 0.28 + vec2(-t * 0.65, t * 0.52)) - 0.5) * 0.14;
          return h;
        }
        vec3 oceanNormal(vec2 p, float t, float eps) {
          float hC = oceanHeight(p, t);
          float hX = oceanHeight(p + vec2(eps, 0.0), t);
          float hZ = oceanHeight(p + vec2(0.0, eps), t);
          return normalize(vec3((hC - hX) / eps * 0.48, 1.0, (hC - hZ) / eps * 0.48));
        }

        void main() {
          vec2 p = vWorldPos.xz;
          vec3 toCam = cameraPosition - vWorldPos;
          float camDist = length(toCam);
          vec3 V = toCam / max(0.001, camDist);

          float eps = clamp(0.28 + camDist * 0.0022, 0.28, 2.2);
          vec3 N = oceanNormal(p, uTime, eps);
          float hWave = oceanHeight(p, uTime);
          float ndotv = clamp(dot(N, V), 0.0, 1.0);
          float fres = 0.02 + 0.98 * pow(max(0.0001, 1.0 - ndotv), 4.6);

          float distWestShore = max(0.0, (-2778.0 - p.x));
          float distNorthShore = max(0.0, (p.y - 2520.0));
          float shoreDist = (p.x < -2778.0 && p.y > 2520.0)
            ? min(distWestShore, distNorthShore)
            : (p.x < -2778.0 ? distWestShore : distNorthShore);
          float shallow = 1.0 - smoothstep(0.0, 230.0, shoreDist);

          vec3 deepCol = vec3(0.004, 0.016, 0.042);
          vec3 shallowCol = vec3(0.018, 0.092, 0.132);
          vec3 waterBody = mix(deepCol, shallowCol, shallow * 0.85);
          // Turquoise subsurface wave-crest translucency near rocky coast!
          waterBody += vec3(0.018, 0.12, 0.16) * smoothstep(0.10, 0.55, hWave) * (0.45 + shallow * 0.80) * (1.0 - fres);

          vec3 R = reflect(-V, N);
          vec3 envRefl = mix(vec3(0.026, 0.058, 0.132), vec3(0.005, 0.012, 0.036), clamp(R.y * 1.5, 0.0, 1.0));
          if (uMirrorEnabled > 0.5) {
            vec4 mClip = uMirrorMatrix * vec4(vWorldPos, 1.0);
            if (mClip.w > 0.1) {
              vec2 mUv = mClip.xy / mClip.w;
              vec2 perturb = vec2(N.x * 0.06, N.z * 0.12);
              vec2 uv0 = clamp(mUv + perturb, vec2(0.003), vec2(0.997));
              vec3 mir = clamp(texture2D(uMirrorMap, uv0).rgb, vec3(0.0), vec3(2.0));
              float edgeFade = smoothstep(0.0, 0.06, mUv.x) * smoothstep(1.0, 0.94, mUv.x) *
                               smoothstep(0.0, 0.05, mUv.y) * smoothstep(1.0, 0.94, mUv.y);
              envRefl = mix(envRefl, mir * 0.88, edgeFade * 0.80);
            }
          }

          vec3 col = mix(waterBody, envRefl, clamp(fres * 0.94 + 0.05, 0.0, 0.95));

          // Crisp diamond moonlight sparkles across dark ocean swells (zero flat white smear!)
          vec3 Lmoon = normalize(vec3(0.20, 0.34, 0.92));
          vec3 H = normalize(Lmoon + V);
          float sparkMask = smoothstep(0.32, 0.82, vnoise(p * 0.72 + vec2(uTime * 0.8, -uTime * 0.6)));
          col += vec3(1.0, 0.88, 0.99) * pow(max(0.0001, dot(N, H)), 320.0) * (0.85 + 0.95 * sparkMask);

          // Multi-wave organic lacy shoreline surf foam crashing dramatically onto coastal sea-rocks!
          float lace = vnoise(p * 0.18 + vec2(uTime * 0.45, -uTime * 0.22)) * 0.55
                     + vnoise(p * 0.62 - vec2(uTime * 0.35, uTime * 0.65)) * 0.45;
          float rollWave = sin(shoreDist * 0.16 - uTime * 2.25 + sin(p.y * 0.025 + p.x * 0.025) * 2.2 + lace * 2.4);
          float surfLine = smoothstep(0.56, 0.92, rollWave) * smoothstep(125.0, 3.0, shoreDist) * smoothstep(0.26, 0.72, lace);
          float shoreEdge = smoothstep(26.0, 0.0, shoreDist) * (0.50 + 0.50 * lace);
          float whitecap = smoothstep(0.54, 0.86, hWave) * smoothstep(0.45, 0.78, lace) * 0.32;
          col = mix(col, vec3(0.76, 0.86, 0.94), clamp(surfLine * 0.82 + shoreEdge * 0.88 + whitecap, 0.0, 0.94));

          float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * camDist * camDist);
          col = mix(col, uFogColor, clamp(fogFactor, 0.0, 1.0));
          gl_FragColor = vec4(col, 1.0);
        }`,
    }));
  }

  private track<T extends THREE.Material | THREE.Texture>(item: T): T {
    this.disposables.push(item);
    return item;
  }

  private makeSandTexture(): THREE.CanvasTexture {
    const S = 256;
    const cv = document.createElement('canvas'); cv.width = cv.height = S;
    const g = cv.getContext('2d')!;
    g.fillStyle = '#bca782';
    g.fillRect(0, 0, S, S);
    for (let i = 0; i < 2400; i++) {
      const sh = 158 + Math.floor(hash01(i * 5.7) * 44);
      g.fillStyle = `rgb(${sh},${Math.floor(sh * 0.88)},${Math.floor(sh * 0.68)})`;
      g.fillRect(hash01(i * 11.3) * S, hash01(i * 19.1) * S, 2, 2);
    }
    // Gentle wind-blown sand ripples
    g.strokeStyle = 'rgba(110,92,66,0.16)';
    g.lineWidth = 3;
    for (let y = 8; y < S; y += 22) {
      g.beginPath(); g.moveTo(0, y); g.lineTo(S, y + 6); g.stroke();
    }
    const tex = this.track(new THREE.CanvasTexture(cv));
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(14, 60);
    return tex;
  }

  private makeWetAsphaltTextures(): { map: THREE.CanvasTexture; roughnessMap: THREE.CanvasTexture } {
    const S = 512;
    const alb = document.createElement('canvas'); alb.width = alb.height = S;
    const ag = alb.getContext('2d')!;
    ag.fillStyle = '#1b202b'; ag.fillRect(0, 0, S, S);

    const rough = document.createElement('canvas'); rough.width = rough.height = S;
    const rg = rough.getContext('2d')!;
    rg.fillStyle = '#a8a8a8'; rg.fillRect(0, 0, S, S);

    const aImg = ag.getImageData(0, 0, S, S);
    const rImg = rg.getImageData(0, 0, S, S);
    const ad = aImg.data, rd = rImg.data;
    for (let i = 0; i < S * S; i++) {
      const x = i % S;
      const n = (hash01(i * 1.173 + 23) - 0.5) * 18;
      const tireTrack = Math.sin((x / S) * Math.PI * 6) * 0.5 + 0.5;
      const o = i * 4;
      ad[o]     = Math.max(16, Math.min(58, 28 + n - tireTrack * 4));
      ad[o + 1] = Math.max(19, Math.min(64, 34 + n - tireTrack * 3));
      ad[o + 2] = Math.max(26, Math.min(82, 46 + n - tireTrack * 2));
      const rv = Math.max(112, Math.min(214, 172 - tireTrack * 24 + n * 1.1));
      rd[o] = rd[o + 1] = rd[o + 2] = rv;
    }
    ag.putImageData(aImg, 0, 0);
    rg.putImageData(rImg, 0, 0);

    for (let i = 0; i < 24; i++) {
      const px = hash01(i * 19.3) * S, py = hash01(i * 41.7) * S;
      const rad = 30 + hash01(i * 7.1) * 64;
      for (const ox of [-S, 0, S]) {
        for (const oy of [-S, 0, S]) {
          // Deep low-roughness wet puddle core so skyline & streetlights mirror cleanly on asphalt!
          const gr = rg.createRadialGradient(px + ox, py + oy, 4, px + ox, py + oy, rad);
          gr.addColorStop(0, 'rgba(18,18,18,0.92)');
          gr.addColorStop(0.55, 'rgba(42,42,42,0.68)');
          gr.addColorStop(1, 'rgba(182,182,182,0)');
          rg.fillStyle = gr;
          rg.beginPath(); rg.arc(px + ox, py + oy, rad, 0, Math.PI * 2); rg.fill();

          // Subtle darker damp tint inside puddle footprint on albedo map
          const ga = ag.createRadialGradient(px + ox, py + oy, 4, px + ox, py + oy, rad);
          ga.addColorStop(0, 'rgba(12,20,34,0.34)');
          ga.addColorStop(1, 'rgba(12,20,34,0)');
          ag.fillStyle = ga;
          ag.beginPath(); ag.arc(px + ox, py + oy, rad, 0, Math.PI * 2); ag.fill();
        }
      }
    }

    const map = this.track(new THREE.CanvasTexture(alb));
    map.colorSpace = THREE.SRGBColorSpace;
    map.wrapS = map.wrapT = THREE.RepeatWrapping;
    map.anisotropy = 8;
    const roughnessMap = this.track(new THREE.CanvasTexture(rough));
    roughnessMap.wrapS = roughnessMap.wrapT = THREE.RepeatWrapping;
    roughnessMap.anisotropy = 8;
    return { map, roughnessMap };
  }

  private makeSidewalkTexture(): THREE.CanvasTexture {
    const S = 256;
    const cv = document.createElement('canvas'); cv.width = cv.height = S;
    const g = cv.getContext('2d')!;
    g.fillStyle = '#343c4c'; g.fillRect(0, 0, S, S);
    for (let i = 0; i < 900; i++) {
      const sh = 44 + Math.floor(hash01(i * 3.7) * 20);
      g.fillStyle = `rgb(${sh},${sh + 5},${sh + 12})`;
      g.fillRect(hash01(i * 7.1) * S, hash01(i * 11.3) * S, 3, 3);
    }
    g.strokeStyle = '#222834'; g.lineWidth = 2;
    for (let k = 0; k < S; k += 64) {
      g.beginPath(); g.moveTo(k, 0); g.lineTo(k, S); g.stroke();
      g.beginPath(); g.moveTo(0, k); g.lineTo(S, k); g.stroke();
    }
    const tex = this.track(new THREE.CanvasTexture(cv));
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.anisotropy = 4;
    return tex;
  }

  // Realistic Shanghai Bund / Puxi Heritage Limestone & Granite Masonry Facade (warm classical windows, zero neon!)
  private makeHeritageStoneMat(): THREE.MeshStandardMaterial {
    const W = 512, H = 512;
    const acv = document.createElement('canvas'); acv.width = W; acv.height = H;
    const ag = acv.getContext('2d')!;
    const ecv = document.createElement('canvas'); ecv.width = W; ecv.height = H;
    const eg = ecv.getContext('2d')!;

    ag.fillStyle = '#3a3632'; ag.fillRect(0, 0, W, H);
    eg.fillStyle = '#000000'; eg.fillRect(0, 0, W, H);

    // Subtle granite stone ashlar courses
    ag.fillStyle = 'rgba(20,18,16,0.22)';
    for (let y = 0; y < H; y += 32) ag.fillRect(0, y, W, 2);

    const cols = 10, rows = 12;
    const cw = W / cols, ch = H / rows;
    for (let r = 0; r < rows; r++) {
      const isGround = r === rows - 1;
      for (let c = 0; c < cols; c++) {
        const x = c * cw + 8, y = r * ch + 7, ww = cw - 16, wh = ch - 13;
        ag.fillStyle = '#262320'; ag.fillRect(x - 2, y - 2, ww + 4, wh + 4);
        const lit = isGround ? hash01(c * 17 + 3) < 0.68 : hash01(r * 31 + c * 19) < 0.28;
        if (lit) {
          const col = isGround ? '#ffd592' : hash01(r + c * 7) < 0.75 ? '#f2c886' : '#dce8f6';
          ag.fillStyle = col; ag.fillRect(x, y, ww, wh);
          eg.fillStyle = col; eg.fillRect(x, y, ww, wh);
          // Subtle window mullion crossbars so heritage windows look genuinely detailed!
          ag.fillStyle = '#24201c';
          ag.fillRect(x + ww * 0.48, y, 2, wh);
          ag.fillRect(x, y + wh * 0.45, ww, 2);
          eg.fillStyle = '#000000';
          eg.fillRect(x + ww * 0.48, y, 2, wh);
          eg.fillRect(x, y + wh * 0.45, ww, 2);
        } else {
          ag.fillStyle = '#1b2029'; ag.fillRect(x, y, ww, wh);
        }
      }
      // Classical stone cornice ledge every 4 floors
      if (r === 3 || r === 7 || r === 10) {
        ag.fillStyle = '#564f46'; ag.fillRect(0, r * ch, W, 5);
      }
    }

    const map = this.track(new THREE.CanvasTexture(acv));
    map.colorSpace = THREE.SRGBColorSpace;
    map.wrapS = map.wrapT = THREE.RepeatWrapping;
    const emissiveMap = this.track(new THREE.CanvasTexture(ecv));
    emissiveMap.colorSpace = THREE.SRGBColorSpace;
    emissiveMap.wrapS = emissiveMap.wrapT = THREE.RepeatWrapping;

    return this.track(new THREE.MeshStandardMaterial({
      color: 0xd8cfc4, map, emissiveMap, emissive: 0xffffff, emissiveIntensity: 0.72,
      metalness: 0.14, roughness: 0.78, envMapIntensity: 0.42,
    }));
  }

  // Realistic Architectural Curtain-Wall Glass & Nighttime Window Suite Clustering
  // (Real Shanghai skyscrapers have dark smoked glass + clustered warm/cool lit office floors, NOT random neon checkers!)
  private makeFacadeMat(district: DistrictId): THREE.MeshStandardMaterial {
    const W = 512, H = 1024;
    const acv = document.createElement('canvas'); acv.width = W; acv.height = H;
    const ag = acv.getContext('2d')!;
    const ecv = document.createElement('canvas'); ecv.width = W; ecv.height = H;
    const eg = ecv.getContext('2d')!;

    const baseColors: Record<DistrictId, string> = {
      financial:  '#152132',
      downtown:   '#24232c',
      industrial: '#22252b',
      expressway: '#1b2432',
      waterfront: '#1e2836',
      lockdown:   '#14151b',
    };
    ag.fillStyle = baseColors[district]; ag.fillRect(0, 0, W, H);
    eg.fillStyle = '#000000'; eg.fillRect(0, 0, W, H);

    const cols = district === 'financial' ? 8 : district === 'downtown' ? 7 : district === 'industrial' ? 5 : 7;
    const rows = district === 'financial' ? 24 : district === 'downtown' ? 20 : district === 'industrial' ? 10 : 18;
    const cw = W / cols, ch = H / rows;
    const padX = district === 'financial' ? 4 : district === 'industrial' ? 12 : 7;
    const padY = district === 'financial' ? 6 : 8;

    // Subtle vertical anodized aluminum curtain-wall mullions
    ag.fillStyle = 'rgba(130, 155, 190, 0.14)';
    for (let c = 0; c <= cols; c++) ag.fillRect(c * cw - 1, 0, 2, H);

    for (let r = 0; r < rows; r++) {
      // Dark architectural structural/mechanical spandrel floor bands
      if ((district === 'financial' || district === 'waterfront') && (r === 7 || r === 15)) {
        ag.fillStyle = '#0d1422';
        ag.fillRect(0, r * ch, W, ch);
        continue;
      }
      const isLobby = r >= rows - 2;
      // Suite clustering: whole office suites or apartment sections tend to be lit or dark together!
      const floorActivity = hash01(r * 23.7 + district.charCodeAt(0) * 11);
      for (let c = 0; c < cols; c++) {
        const x = c * cw + padX, y = r * ch + padY;
        const ww = cw - padX * 2, wh = ch - padY * 2;

        // Smoked reflective dark architectural glass pane
        ag.fillStyle = district === 'financial' ? '#1c314c' : district === 'waterfront' ? '#203248' : '#1b222e';
        ag.fillRect(x, y, ww, wh);

        const suiteSeed = hash01(r * 41.3 + Math.floor(c / 2) * 19.7 + district.length * 67);
        const paneSeed = hash01(r * 17.1 + c * 31.3 + district.charCodeAt(1));
        const combined = suiteSeed * 0.65 + paneSeed * 0.35;

        const litThreshold = isLobby
          ? (district === 'lockdown' ? 0.45 : 0.78)
          : district === 'financial' ? (0.18 + floorActivity * 0.18)
          : district === 'downtown'  ? (0.20 + floorActivity * 0.20)
          : district === 'waterfront'? (0.20 + floorActivity * 0.16)
          : district === 'industrial'? 0.18
          : district === 'lockdown'  ? 0.15
          : 0.22;

        if (combined < litThreshold) {
          const tint = hash01(r * 13.7 + c * 29.1 + district.charCodeAt(0));
          // Pure Midnight Cyberpunk architectural interior glow: electric cyan, cool blue, hot magenta & warm amber
          let colStr = '#b8e6ff';
          if (district === 'financial') {
            colStr = isLobby ? '#9ceeff' : tint < 0.46 ? '#7ad8ff' : tint < 0.76 ? '#b4c8ff' : tint < 0.90 ? '#e68cff' : '#ffd89a';
          } else if (district === 'downtown') {
            colStr = isLobby ? '#ff8ae0' : tint < 0.38 ? '#68ecff' : tint < 0.68 ? '#ff7ce2' : tint < 0.86 ? '#ffd28c' : '#a094ff';
          } else if (district === 'industrial') {
            colStr = tint < 0.72 ? '#ff9e42' : '#ff5a38';
          } else if (district === 'waterfront') {
            colStr = tint < 0.52 ? '#78e6ff' : tint < 0.82 ? '#ffd28e' : '#e08aff';
          } else if (district === 'lockdown') {
            colStr = tint < 0.68 ? '#ff2c48' : '#8cb8ff';
          } else {
            colStr = tint < 0.56 ? '#7cd8ff' : '#e68cff';
          }
          ag.fillStyle = colStr; ag.fillRect(x + 1, y + 1, ww - 2, wh - 2);
          eg.fillStyle = colStr; eg.fillRect(x + 1, y + 1, ww - 2, wh - 2);

          // Subtle window header trim (kept light so 3D interior mapping ceiling LEDs shine cleanly!)
          if (!isLobby) {
            const bh = wh * 0.14;
            ag.fillStyle = 'rgba(14,18,28,0.34)'; ag.fillRect(x + 1, y + 1, ww - 2, bh);
            eg.fillStyle = 'rgba(0,0,0,0.30)'; eg.fillRect(x + 1, y + 1, ww - 2, bh);
          }
        }
      }
      // Crisp horizontal concrete/metal floor slab spandrel
      ag.fillStyle = 'rgba(8,10,16,0.58)';
      ag.fillRect(0, r * ch, W, 3);
    }

    const map = this.track(new THREE.CanvasTexture(acv));
    map.colorSpace = THREE.SRGBColorSpace;
    map.wrapS = map.wrapT = THREE.RepeatWrapping;
    map.anisotropy = 4;

    const emissiveMap = this.track(new THREE.CanvasTexture(ecv));
    emissiveMap.colorSpace = THREE.SRGBColorSpace;
    emissiveMap.wrapS = emissiveMap.wrapT = THREE.RepeatWrapping;
    emissiveMap.anisotropy = 4;

    const isGlass = district === 'financial' || district === 'waterfront' || district === 'expressway' || district === 'downtown';
    const mat = this.track(new THREE.MeshStandardMaterial({
      color: 0xa4b4d2,
      map,
      emissiveMap,
      emissive: 0xffffff,
      emissiveIntensity: district === 'lockdown' ? 1.05 : 0.96,
      metalness: isGlass ? 0.74 : district === 'industrial' ? 0.48 : 0.36,
      roughness: isGlass ? 0.18 : district === 'industrial' ? 0.58 : 0.46,
      envMapIntensity: isGlass ? 1.55 : 0.72,
    }));

    // Marvel's Spider-Man style 3D Interior Mapping Parallax Shader (zero extra geometry!)
    this.attachInteriorMapping(mat, cols, rows, `facade-interior-v1-${district}`);
    return mat;
  }

  private attachInteriorMapping(
    mat: THREE.MeshStandardMaterial,
    cols: number,
    rows: number,
    cacheKey: string
  ): void {
    if (!this.roomAtlasTex) return;
    const atlas = this.roomAtlasTex;
    const gridVec = new THREE.Vector2(cols, rows);
    mat.customProgramCacheKey = () => cacheKey;
    mat.onBeforeCompile = (shader) => {
      shader.uniforms.uRoomAtlas = { value: atlas };
      shader.uniforms.uRoomGrid = { value: gridVec };
      shader.vertexShader = shader.vertexShader
        .replace(
          '#include <common>',
          `#include <common>
          varying vec3 vIntWorldPos;
          varying vec3 vIntWorldNormal;
          varying vec2 vIntUv;`
        )
        .replace(
          '#include <project_vertex>',
          `#include <project_vertex>
          vIntWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
          vIntWorldNormal = normalize(mat3(modelMatrix) * objectNormal);
          vIntUv = uv;`
        );
      shader.fragmentShader = shader.fragmentShader
        .replace(
          '#include <common>',
          `#include <common>
          uniform sampler2D uRoomAtlas;
          uniform vec2 uRoomGrid;
          varying vec3 vIntWorldPos;
          varying vec3 vIntWorldNormal;
          varying vec2 vIntUv;`
        )
        .replace(
          '#include <emissivemap_fragment>',
          `#include <emissivemap_fragment>
          // 3D Ray-Box Interior Mapping behind every lit skyscraper window pane
          {
            float emPeak = max(totalEmissiveRadiance.r, max(totalEmissiveRadiance.g, totalEmissiveRadiance.b));
            float winMask = smoothstep(0.08, 0.28, emPeak);
            float wallVert = 1.0 - smoothstep(0.25, 0.55, abs(vIntWorldNormal.y));
            if (winMask * wallVert > 0.01) {
              vec3 N = normalize(vIntWorldNormal);
              vec3 B = vec3(0.0, 1.0, 0.0);
              vec3 T = normalize(cross(B, N));
              vec3 Vw = normalize(vIntWorldPos - cameraPosition);
              vec3 vr = vec3(dot(Vw, T), dot(Vw, B), max(abs(dot(Vw, -N)), 0.08));
              vec2 gUv = vIntUv * uRoomGrid;
              vec2 cellId = floor(gUv);
              vec2 fUv = fract(gUv);
              vec3 pos = vec3(fUv * 2.0 - 1.0, 0.0);
              vec3 invR = 1.0 / (sign(vr) * max(abs(vr), vec3(0.0001)));
              vec3 tMax = (step(vec3(0.0), vr) * vec3(2.0, 2.0, 1.0) - vec3(1.0, 1.0, 0.0) - pos) * invR;
              float tHit = min(tMax.x, min(tMax.y, tMax.z));
              vec3 hit = pos + vr * tHit;
              float persp = 1.0 / (1.0 + clamp(hit.z, 0.0, 1.2));
              vec2 localRoomUv = clamp(hit.xy * persp * 0.5 + 0.5, vec2(0.018), vec2(0.982));
              float rnd = fract(sin(dot(cellId, vec2(127.1, 311.7))) * 43758.5453);
              float rIdx = floor(rnd * 16.0);
              vec2 atlasUv = (vec2(mod(rIdx, 4.0), floor(rIdx * 0.25)) + localRoomUv) * 0.25;
              vec3 roomRgb = texture2D(uRoomAtlas, atlasUv).rgb;
              vec3 styledRoom = roomRgb * (0.55 + totalEmissiveRadiance * 0.85) * 1.48;
              totalEmissiveRadiance = mix(totalEmissiveRadiance, styledRoom, winMask * wallVert * 0.86);
            }
          }`
        );
    };
  }

  private buildBillboardMaterials(): void {
    const entries: [string, string, string, string][] = [
      ['LUJIAZUI APEX', 'SHANGHAI FINANCIAL', '#071426', '#1ce8ff'],
      ['NANJING PLAZA', 'PUXI CENTRAL', '#1a0c24', '#ff52c8'],
      ['THE BUND PORT', 'COASTAL PROMENADE', '#081a2a', '#ffd166'],
      ['SHANGHAI METRO', 'MAGLEV EXPRESS', '#0c182c', '#38d8ff'],
      ['ORIENTAL TECH', 'CLOUD EXCHANGE', '#11162c', '#88a8ff'],
      ['EAST DOCKYARD', 'LOGISTICS SECTOR', '#20130a', '#ff9838'],
      ['SECTOR 09', 'LOCKDOWN PROTOCOL', '#24070c', '#ff2842'],
    ];
    for (const [title, sub, bg, accent] of entries) {
      const c = document.createElement('canvas'); c.width = 512; c.height = 160;
      const g = c.getContext('2d')!;
      g.fillStyle = bg; g.fillRect(0, 0, 512, 160);
      g.strokeStyle = accent; g.lineWidth = 5; g.strokeRect(5, 5, 502, 150);
      g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillStyle = '#ffffff'; g.font = '900 50px Orbitron, Arial Black, sans-serif';
      g.shadowColor = accent; g.shadowBlur = 10;
      g.fillText(title, 256, 72);
      g.shadowBlur = 0; g.fillStyle = accent; g.font = '700 22px Orbitron, Arial, sans-serif';
      g.fillText(sub, 256, 124);
      const tex = this.track(new THREE.CanvasTexture(c));
      tex.colorSpace = THREE.SRGBColorSpace;
      this.neonBillboardMats.push(this.track(new THREE.MeshBasicMaterial({ map: tex })));
    }
  }

  makeHighwaySignTexture(title: string, sub: string, bgHex: string, accentHex: string): THREE.CanvasTexture {
    const W = 1024, H = 256;
    const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    const g = cv.getContext('2d')!;
    g.fillStyle = bgHex; g.fillRect(0, 0, W, H);
    const grad = g.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, 'rgba(255,255,255,0.12)'); grad.addColorStop(1, 'rgba(0,0,0,0.24)');
    g.fillStyle = grad; g.fillRect(0, 0, W, H);
    g.strokeStyle = '#eef6ff'; g.lineWidth = 10; g.strokeRect(12, 12, W - 24, H - 24);
    g.fillStyle = accentHex; g.fillRect(22, 22, W - 44, 14);
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = '#ffffff'; g.font = '900 66px Orbitron, Arial Black, sans-serif';
    g.shadowColor = accentHex; g.shadowBlur = 10;
    g.fillText(title, W * 0.5, 114);
    g.shadowBlur = 0; g.fillStyle = '#d8ebff'; g.font = '700 36px Orbitron, Arial, sans-serif';
    g.fillText(sub, W * 0.5, 192);
    const tex = this.track(new THREE.CanvasTexture(cv));
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return tex;
  }

  bindMirrorReflections(uniforms: MirrorReflectionUniforms): void {
    this.mirrorUniforms.uMirrorMap = uniforms.uMirrorMap;
    this.mirrorUniforms.uMirrorMatrix = uniforms.uMirrorMatrix;
    this.mirrorUniforms.uMirrorEnabled = uniforms.uMirrorEnabled;
    if (this.waterMat) {
      this.waterMat.uniforms.uMirrorMap = uniforms.uMirrorMap;
      this.waterMat.uniforms.uMirrorMatrix = uniforms.uMirrorMatrix;
      this.waterMat.uniforms.uMirrorEnabled = uniforms.uMirrorEnabled;
    }
    if (this.oceanMat) {
      this.oceanMat.uniforms.uMirrorMap = uniforms.uMirrorMap;
      this.oceanMat.uniforms.uMirrorMatrix = uniforms.uMirrorMatrix;
      this.oceanMat.uniforms.uMirrorEnabled = uniforms.uMirrorEnabled;
    }
    this.wetAsphaltMat.needsUpdate = true;
    this.bridgeDeckMat.needsUpdate = true;
  }

  update(time: number, fogColor?: THREE.Color): void {
    this.wetRoadUniforms.uTime.value = time;
    this.waterMat.uniforms.uTime.value = time;
    this.oceanMat.uniforms.uTime.value = time;
    if (fogColor) {
      this.waterMat.uniforms.uFogColor.value.copy(fogColor);
      this.oceanMat.uniforms.uFogColor.value.copy(fogColor);
    }
  }

  dispose(): void {
    for (const d of this.disposables) d.dispose();
    this.disposables.length = 0;
  }
}
