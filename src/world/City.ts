// Procedural neon city: ground, roads, buildings, tunnels, ramps, barriers,
// elevated expressway visuals, sky, environment reflections, world collisions.

import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {
  PITCH, LINES_HALF, EXTENT, WALL, ROAD_HALF, WORLD_SIZE, BREAKER, REPAIR, SPEED_TRAP,
} from '../core/Config';
import { rand, randInt, hash01 } from '../utils/math';
import { SpatialHash } from '../utils/SpatialHash';
import { RoadGraph } from './RoadGraph';
import type { Aabb, RampDef, Barrier, RepairBay, SpeedTrap, BiomeId, BridgeDef, SkyRing } from '../types';

interface Contact { nx: number; nz: number; pen: number; }

export class City {
  group = new THREE.Group();
  graph: RoadGraph = new RoadGraph();

  ramps: RampDef[] = [];
  bridges: BridgeDef[] = [];
  barriers: Barrier[] = [];
  repairBays: RepairBay[] = [];
  speedTraps: SpeedTrap[] = [];
  skyRings: SkyRing[] = [];
  // roofed zones (tunnels, underpasses, elevated bridge undersides) that block the eye in the sky
  coveredZones: Aabb[] = [];
  readonly jungleRiverX = 10.5 * PITCH; // 1008m — shimmering river flowing through the Jungle biome
  readonly jungleRiverHalfW = 20;
  readonly harborWaterZ = -13 * PITCH;  // -1248m — northern coastal ocean waterfront
  private staticHash: SpatialHash<{ x: number; z: number; aabb: Aabb }>;
  private barrierHash: SpatialHash<Barrier>;
  private buildings: { x: number; z: number; w: number; d: number; h: number }[] = [];

  // animated bits
  private billboardMats: THREE.MeshBasicMaterial[] = [];
  private archMats: THREE.MeshBasicMaterial[] = [];
  private sunMat!: THREE.MeshBasicMaterial;
  private skyGroup = new THREE.Group();
  private starMat: THREE.ShaderMaterial | null = null;
  private tunnelLights: THREE.PointLight[] = [];
  private rainMat!: THREE.ShaderMaterial;
  private rainMesh!: THREE.LineSegments;
  private beaconMesh: THREE.InstancedMesh | null = null;
  private repairPadMesh: THREE.InstancedMesh | null = null;
  private repairBeamMesh: THREE.InstancedMesh | null = null;
  private trapStripMesh: THREE.InstancedMesh | null = null;
  private trapBarMesh: THREE.InstancedMesh | null = null;
  private landmarkRings: THREE.Mesh[] = [];
  private skyTrains: {
    group: THREE.Group;
    axis: 'x' | 'z';
    fixed: number;
    y: number;
    min: number;
    max: number;
    speed: number;
    phase: number;
  }[] = [];
  private lighthouseBeam: THREE.Group | null = null;
  private skyRingGroups: THREE.Group[] = [];
  private animM4 = new THREE.Matrix4();
  private animQ = new THREE.Quaternion();
  private animV = new THREE.Vector3();
  private animS = new THREE.Vector3(1, 1, 1);
  private animAxis = new THREE.Vector3();

  constructor() {
    this.staticHash = new SpatialHash(48);
    this.barrierHash = new SpatialHash(24);
  }

  // ------------------------------------------------------------------
  build(scene: THREE.Scene, renderer: THREE.WebGLRenderer): void {
    scene.add(this.group);

    this.buildEnvironment(scene, renderer);
    this.buildSky();
    this.buildDistantSkyline();
    this.buildMountains();
    this.buildGround();
    this.buildBiomeGrounds();
    this.buildRoadMarkings();
    this.buildRoadStuds();
    this.buildJungleBridges();
    const defs = this.buildBuildings();
    this.buildLandmarks();
    this.buildJungle();
    this.buildSuburbanHouses();
    this.buildWaterfront();
    this.buildIndustrial();
    this.buildSidewalks();
    this.buildStreetlights();
    this.buildTrafficLights();
    this.buildTrees();
    this.buildShopSigns(defs);
    this.buildRooftops(defs);
    this.buildPerimeter();
    this.buildTunnels();
    this.buildExpressway();
    this.buildSkyTrain();
    this.buildHighwayGantries();
    this.buildArches();
    this.buildRamps();
    this.buildSkyRings();
    this.buildBarriers();
    this.buildRepairBays();
    this.buildSpeedTraps();
    this.buildRain();
  }

  biomeAt(x: number, z: number): BiomeId {
    if (Math.abs(x) <= 520 && Math.abs(z) <= 520) return 'downtown';
    if (z <= -520) return 'waterfront';
    if (x > 520) return 'jungle';
    if (x < -520) return 'suburbs';
    return 'industrial';
  }

  districtAt(x: number, z: number): { id: string; name: string; color: string } {
    const b = this.biomeAt(x, z);
    if (b === 'downtown') return { id: 'downtown', name: 'DOWNTOWN METRO', color: '#00f0ff' };
    if (b === 'jungle') return { id: 'jungle', name: 'EMERALD JUNGLE', color: '#2ee88a' };
    if (b === 'suburbs') return { id: 'suburbs', name: 'PALM SUBURBS', color: '#ffb85c' };
    if (b === 'waterfront') return { id: 'waterfront', name: 'COASTAL HARBOR', color: '#4cb8ff' };
    return { id: 'industrial', name: 'STUNT CANYON', color: '#ff6b4a' };
  }

  private isOnAnyBridgeCorridor(x: number, z: number, padZ = 16): boolean {
    for (let i = 0; i < this.bridges.length; i++) {
      const b = this.bridges[i];
      if (x >= b.x0 - 16 && x <= b.x1 + 16 && Math.abs(z - b.z) <= b.halfW + padZ) return true;
    }
    return false;
  }

  // ------------------------------------------------------------------
  private buildEnvironment(scene: THREE.Scene, renderer: THREE.WebGLRenderer): void {
    // rich midnight-neon reflections (cyan, magenta, violet & moonlight gleaming off metallic clearcoat!)
    const env = new THREE.Scene();
    const dome = new THREE.Mesh(
      new THREE.SphereGeometry(160, 16, 12),
      new THREE.MeshBasicMaterial({ color: 0x162242, side: THREE.BackSide })
    );
    env.add(dome);
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(300, 300),
      new THREE.MeshBasicMaterial({ color: 0x101624 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -5;
    env.add(floor);
    const cardGeo = new THREE.PlaneGeometry(65, 16);
    const mk = (color: number, x: number, y: number, z: number, ry: number, s: number) => {
      const m = new THREE.Mesh(cardGeo, new THREE.MeshBasicMaterial({ color }));
      m.position.set(x, y, z); m.rotation.y = ry; m.scale.setScalar(s);
      env.add(m);
    };
    const moon = new THREE.Mesh(new THREE.CircleGeometry(22, 24), new THREE.MeshBasicMaterial({ color: 0xeaf4ff }));
    moon.position.set(42, 72, 105);
    moon.lookAt(0, 0, 0);
    env.add(moon);
    mk(0x28c8ff, 0, 36, 95, Math.PI, 2.2);      // neon cyan skyline bounce
    mk(0xd838c8, 65, 42, 40, -Math.PI / 3, 2.0); // hot magenta neon bounce
    mk(0x7c48ff, -75, 28, -20, Math.PI / 2.2, 2.2); // cosmic violet bounce
    mk(0xff9c48, 75, 18, -30, -Math.PI / 2.2, 1.8); // warm amber streetlamp bounce
    mk(0x3898e8, 0, 24, -95, 0, 2.2);
    const pmrem = new THREE.PMREMGenerator(renderer);
    const tex = pmrem.fromScene(env, 0.04).texture;
    scene.environment = tex;
    pmrem.dispose();
  }

  private makeMoonTexture(): THREE.CanvasTexture {
    const S = 512;
    const cv = document.createElement('canvas');
    cv.width = cv.height = S;
    const g = cv.getContext('2d')!;
    const cx = S * 0.5, cy = S * 0.5, R = S * 0.48;

    // Bright silvery-ivory sunlit lunar disc with soft 3D spherical limb shading
    const baseGrad = g.createRadialGradient(cx - R * 0.22, cy - R * 0.2, R * 0.06, cx, cy, R);
    baseGrad.addColorStop(0, '#fcfdff');
    baseGrad.addColorStop(0.55, '#e8effa');
    baseGrad.addColorStop(0.84, '#c7d5ec');
    baseGrad.addColorStop(1.0, '#8ba0c4');
    g.fillStyle = baseGrad;
    g.beginPath();
    g.arc(cx, cy, R, 0, Math.PI * 2);
    g.fill();

    // Clip all lunar features cleanly to the circular disc
    g.save();
    g.beginPath();
    g.arc(cx, cy, R, 0, Math.PI * 2);
    g.clip();

    // Dark basalt lunar maria (Sea of Tranquility, Mare Imbrium, Oceanus Procellarum)
    const maria: [number, number, number, number, number][] = [
      [0.36, 0.34, 0.20, 0.16, 0.34],
      [0.58, 0.32, 0.17, 0.14, 0.32],
      [0.64, 0.48, 0.18, 0.16, 0.36],
      [0.44, 0.54, 0.15, 0.13, 0.28],
      [0.29, 0.56, 0.14, 0.18, 0.30],
      [0.55, 0.68, 0.13, 0.11, 0.24],
    ];
    for (const [mx, my, rx, ry, a] of maria) {
      const grad = g.createRadialGradient(mx * S, my * S, rx * S * 0.12, mx * S, my * S, Math.max(rx, ry) * S);
      grad.addColorStop(0, `rgba(92,108,138,${a})`);
      grad.addColorStop(0.65, `rgba(116,132,162,${a * 0.65})`);
      grad.addColorStop(1, 'rgba(130,146,176,0)');
      g.fillStyle = grad;
      g.beginPath();
      g.ellipse(mx * S, my * S, rx * S, ry * S, 0.3, 0, Math.PI * 2);
      g.fill();
    }

    // Crisp impact craters with sunlit bright rim + shaded interior
    for (let i = 0; i < 65; i++) {
      const ang = hash01(i * 19.7 + 3) * Math.PI * 2;
      const distR = Math.sqrt(hash01(i * 41.3 + 7)) * R * 0.90;
      const x = cx + Math.cos(ang) * distR;
      const y = cy + Math.sin(ang) * distR;
      const cr = 3 + hash01(i * 11.1) * 20;
      g.fillStyle = `rgba(96,112,142,${0.14 + hash01(i * 5.9) * 0.16})`;
      g.beginPath(); g.arc(x, y, cr, 0, Math.PI * 2); g.fill();
      g.strokeStyle = 'rgba(255,255,255,0.28)';
      g.lineWidth = Math.max(1, cr * 0.12);
      g.beginPath(); g.arc(x - cr * 0.08, y - cr * 0.08, cr * 0.95, Math.PI * 0.85, Math.PI * 1.9); g.stroke();
    }

    // Iconic bright Tycho crater with fine radial ejecta rays in lower-right highland
    const tx = S * 0.56, ty = S * 0.74;
    for (let r = 0; r < 14; r++) {
      const a = (r / 14) * Math.PI * 2 + 0.2;
      const len = 45 + hash01(r * 7.3) * 95;
      const rg = g.createLinearGradient(tx, ty, tx + Math.cos(a) * len, ty + Math.sin(a) * len);
      rg.addColorStop(0, 'rgba(255,255,255,0.34)');
      rg.addColorStop(1, 'rgba(255,255,255,0)');
      g.strokeStyle = rg;
      g.lineWidth = 2.2;
      g.beginPath(); g.moveTo(tx, ty); g.lineTo(tx + Math.cos(a) * len, ty + Math.sin(a) * len); g.stroke();
    }
    g.fillStyle = 'rgba(255,255,255,0.72)';
    g.beginPath(); g.arc(tx, ty, 6.5, 0, Math.PI * 2); g.fill();
    g.restore();

    const tex = new THREE.CanvasTexture(cv);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  private buildSky(): void {
    this.group.add(this.skyGroup);

    // 1. COSMIC GALAXY + MILKY WAY NEBULA + BRIGHT BLUE-HOUR TWILIGHT SKY DOME
    const sky = new THREE.Mesh(
      new THREE.SphereGeometry(2900, 32, 20),
      new THREE.ShaderMaterial({
        side: THREE.BackSide,
        depthWrite: false,
        fog: false,
        vertexShader: `
          varying vec3 vDir;
          void main() {
            vDir = normalize(position);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }`,
        fragmentShader: `
          varying vec3 vDir;

          float hash3(vec3 p) {
            p = fract(p * 0.3183099 + 0.1);
            p *= 17.0;
            return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
          }
          float noise3(vec3 x) {
            vec3 i = floor(x);
            vec3 f = fract(x);
            f = f * f * (3.0 - 2.0 * f);
            return mix(
              mix(mix(hash3(i + vec3(0,0,0)), hash3(i + vec3(1,0,0)), f.x),
                  mix(hash3(i + vec3(0,1,0)), hash3(i + vec3(1,1,0)), f.x), f.y),
              mix(mix(hash3(i + vec3(0,0,1)), hash3(i + vec3(1,0,1)), f.x),
                  mix(hash3(i + vec3(0,1,1)), hash3(i + vec3(1,1,1)), f.x), f.y),
              f.z
            );
          }
          float fbm(vec3 p) {
            float v = 0.0;
            float a = 0.5;
            for (int i = 0; i < 4; i++) {
              v += a * noise3(p);
              p = p * 2.07 + vec3(1.7, 9.2, 4.3);
              a *= 0.5;
            }
            return v;
          }

          void main() {
            vec3 d = normalize(vDir);
            float h = d.y;

            // Rich cosmic midnight-neon sky gradient (deep enough for galaxy, stars & neon to POP!)
            vec3 zenith  = vec3(0.015, 0.025, 0.078);
            vec3 midSky  = vec3(0.042, 0.068, 0.168);
            vec3 horizon = vec3(0.105, 0.120, 0.235);
            vec3 col = mix(horizon, midSky, smoothstep(0.0, 0.19, h));
            col = mix(col, zenith, smoothstep(0.16, 0.65, h));

            // Subtle neon magenta & cyan city-horizon light-pollution glow
            float hBand = exp(-pow((h - 0.02) * 10.5, 2.0));
            float duskSide = 0.5 + 0.5 * smoothstep(-0.7, 0.7, d.z * 0.6 - d.x * 0.5);
            col += vec3(0.17, 0.065, 0.18) * hBand * duskSide;
            col += vec3(0.045, 0.115, 0.20) * hBand * (1.0 - duskSide);

            // Sweeping Milky Way Galaxy ribbon arcing diagonally right across the forward sky!
            vec3 galNormal = normalize(vec3(0.56, 0.54, -0.62));
            float galDist = abs(dot(d, galNormal));
            float galMask = smoothstep(0.42, 0.0, galDist) * smoothstep(0.03, 0.22, h);

            vec3 warp = vec3(fbm(d * 3.2), fbm(d * 3.2 + 5.2), fbm(d * 3.2 + 11.7));
            float neb1 = fbm(d * 5.2 + warp * 1.45);
            float neb2 = fbm(d * 9.5 - warp * 1.15);
            float dustLane = smoothstep(0.09, 0.0, galDist) * smoothstep(0.36, 0.74, neb2);

            // Vivid cosmic nebula palette: violet + magenta + glacial cyan + golden galactic core!
            vec3 violetCore = vec3(0.46, 0.24, 0.86);
            vec3 magentaCloud = vec3(0.84, 0.30, 0.72);
            vec3 cyanStardust = vec3(0.24, 0.74, 0.98);
            vec3 goldHeart = vec3(1.0, 0.82, 0.54);

            vec3 galCol = mix(violetCore, cyanStardust, smoothstep(0.32, 0.72, neb1));
            galCol = mix(galCol, magentaCloud, smoothstep(0.42, 0.78, neb2) * 0.75);
            float coreSpot = exp(-pow(distance(d, normalize(vec3(-0.35, 0.44, 0.82))) * 2.5, 2.0));
            galCol += goldHeart * coreSpot * 0.85;

            col += galCol * galMask * (0.42 + 0.65 * neb1);
            col *= (1.0 - dustLane * 0.42 * smoothstep(0.05, 0.25, h));

            // Extra soft nebula aurora clouds across upper sky so every camera angle looks magical
            float aurora = smoothstep(0.48, 0.84, fbm(d * 3.8 + vec3(2.1, -1.4, 3.7))) * smoothstep(0.08, 0.35, h);
            col += vec3(0.14, 0.28, 0.48) * aurora * 0.45;
            col += vec3(0.28, 0.14, 0.42) * aurora * smoothstep(0.45, 0.80, neb2) * 0.40;

            if (h < 0.0) col = vec3(0.08, 0.11, 0.19);
            gl_FragColor = vec4(col, 1.0);
          }`,
      })
    );
    sky.frustumCulled = false;
    this.skyGroup.add(sky);

    // 2. GIANT PHOTOREALISTIC TEXTURED SUPER-MOON (right in front-right of player view!)
    const moonTex = this.makeMoonTexture();
    this.sunMat = new THREE.MeshBasicMaterial({
      map: moonTex, color: 0xf4f8ff, fog: false, transparent: true, opacity: 0.98, depthWrite: false,
    });
    const moonGroup = new THREE.Group();
    const moonDisc = new THREE.Mesh(new THREE.CircleGeometry(235, 56), this.sunMat);
    const moonInnerHalo = new THREE.Mesh(
      new THREE.PlaneGeometry(780, 780),
      new THREE.MeshBasicMaterial({
        map: this.radialTexture('rgba(215,235,255,0.42)', 'rgba(110,165,255,0)'),
        fog: false, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      })
    );
    moonInnerHalo.position.z = -4;
    const moonOuterHalo = new THREE.Mesh(
      new THREE.PlaneGeometry(1320, 1320),
      new THREE.MeshBasicMaterial({
        map: this.radialTexture('rgba(155,140,255,0.20)', 'rgba(70,95,190,0)'),
        fog: false, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      })
    );
    moonOuterHalo.position.z = -8;
    moonGroup.add(moonOuterHalo, moonInnerHalo, moonDisc);
    moonGroup.position.set(460, 620, 2150);
    moonGroup.lookAt(0, 60, 0);
    this.skyGroup.add(moonGroup);

    // 3. 3,200+ MULTI-COLOR ANIMATED TWINKLING STARS (full sky + dense Milky Way star river!)
    const N_ALL = 2200;
    const N_GAL = 1000;
    const total = N_ALL + N_GAL;
    const pos = new Float32Array(total * 3);
    const col = new Float32Array(total * 3);
    const size = new Float32Array(total);
    const phase = new Float32Array(total);

    const starPalette: [number, number, number][] = [
      [0.76, 0.88, 1.00], // Rigel blue-white
      [1.00, 1.00, 1.00], // Vega diamond white
      [1.00, 0.92, 0.74], // Capella warm gold
      [0.86, 0.76, 1.00], // cosmic lavender
      [0.64, 0.94, 1.00], // glacial cyan
      [1.00, 0.80, 0.78], // Betelgeuse rose
    ];

    // Orthonormal basis for Milky Way band plane matching shader galNormal = normalize(0.56, 0.54, -0.62)
    const gN = new THREE.Vector3(0.56, 0.54, -0.62).normalize();
    const gU = new THREE.Vector3(0, 1, 0).cross(gN).normalize();
    const gV = gN.clone().cross(gU).normalize();
    const sv = new THREE.Vector3();

    for (let i = 0; i < total; i++) {
      if (i < N_ALL) {
        const a = rand(0, Math.PI * 2);
        const y = rand(0.05, 0.98);
        const rr = Math.sqrt(1 - y * y);
        sv.set(Math.cos(a) * rr, y, Math.sin(a) * rr).normalize();
      } else {
        // Dense sparkling star cluster sweeping through the Milky Way band
        const theta = rand(0, Math.PI * 2);
        const spread = (rand(-1, 1) + rand(-1, 1)) * 0.14;
        sv.copy(gU).multiplyScalar(Math.cos(theta))
          .addScaledVector(gV, Math.sin(theta))
          .addScaledVector(gN, spread)
          .normalize();
        if (sv.y < 0.04) sv.y = Math.abs(sv.y) + 0.06;
        sv.normalize();
      }
      const rad = 2600;
      pos[i * 3] = sv.x * rad;
      pos[i * 3 + 1] = sv.y * rad;
      pos[i * 3 + 2] = sv.z * rad;

      const p = starPalette[Math.floor(hash01(i * 13.7 + 5) * starPalette.length)];
      const bright = 0.72 + hash01(i * 29.1) * 0.35;
      col[i * 3] = p[0] * bright;
      col[i * 3 + 1] = p[1] * bright;
      col[i * 3 + 2] = p[2] * bright;

      const isHero = hash01(i * 53.3) > 0.94;
      size[i] = isHero ? rand(3.6, 5.4) : rand(1.4, 3.0);
      phase[i] = rand(0, Math.PI * 2);
    }

    const sg = new THREE.BufferGeometry();
    sg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    sg.setAttribute('color', new THREE.BufferAttribute(col, 3));
    sg.setAttribute('aSize', new THREE.BufferAttribute(size, 1));
    sg.setAttribute('aPhase', new THREE.BufferAttribute(phase, 1));

    this.starMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      fog: false,
      blending: THREE.AdditiveBlending,
      uniforms: { uTime: { value: 0 } },
      vertexShader: `
        attribute float aSize;
        attribute float aPhase;
        attribute vec3 color;
        uniform float uTime;
        varying vec3 vCol;
        varying float vTwinkle;
        void main() {
          vCol = color;
          vTwinkle = 0.62 + 0.38 * sin(uTime * (1.8 + fract(aPhase) * 2.4) + aPhase * 6.2831);
          gl_PointSize = aSize * (0.85 + 0.25 * vTwinkle);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }`,
      fragmentShader: `
        varying vec3 vCol;
        varying float vTwinkle;
        void main() {
          vec2 uv = gl_PointCoord - 0.5;
          float d = length(uv);
          if (d > 0.5) discard;
          float core = exp(-d * d * 24.0);
          float crossFlare = (exp(-abs(uv.x) * 18.0) * exp(-abs(uv.y) * 5.0)
                            + exp(-abs(uv.y) * 18.0) * exp(-abs(uv.x) * 5.0)) * 0.35;
          float alpha = clamp((core + crossFlare) * vTwinkle, 0.0, 1.0);
          gl_FragColor = vec4(vCol * 1.15, alpha);
        }`,
    });
    const stars = new THREE.Points(sg, this.starMat);
    stars.frustumCulled = false;
    this.skyGroup.add(stars);
  }

  private buildDistantSkyline(): void {
    // outer 360-degree distant city silhouette ring beyond the perimeter wall
    const N = 110;
    const mat = new THREE.MeshStandardMaterial({
      color: 0x162036, metalness: 0.3, roughness: 0.85, envMapIntensity: 0.3,
    });
    const inst = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), mat, N);
    const m4 = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const v = new THREE.Vector3();
    const s = new THREE.Vector3();
    for (let i = 0; i < N; i++) {
      const a = (i / N) * Math.PI * 2 + rand(-0.02, 0.02);
      const rad = rand(1840, 2200);
      const w = rand(46, 115);
      const d = rand(46, 115);
      const h = rand(95, 290);
      v.set(Math.sin(a) * rad, h / 2 - 4, Math.cos(a) * rad);
      q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), a);
      s.set(w, h, d);
      m4.compose(v, q, s);
      inst.setMatrixAt(i, m4);
    }
    inst.instanceMatrix.needsUpdate = true;
    inst.frustumCulled = false;
    this.group.add(inst);

    // distant horizon skyline window lights (adds vast metropolis scale)
    const WN = 480;
    const wpos = new Float32Array(WN * 3);
    for (let i = 0; i < WN; i++) {
      const a = rand(0, Math.PI * 2);
      const rad = rand(1810, 2140);
      wpos[i * 3] = Math.sin(a) * rad;
      wpos[i * 3 + 1] = rand(14, 195);
      wpos[i * 3 + 2] = Math.cos(a) * rad;
    }
    const wg = new THREE.BufferGeometry();
    wg.setAttribute('position', new THREE.BufferAttribute(wpos, 3));
    const wPts = new THREE.Points(wg, new THREE.PointsMaterial({
      color: 0xffd89e, size: 1.8, sizeAttenuation: false, transparent: true, opacity: 0.55,
    }));
    wPts.frustumCulled = false;
    this.group.add(wPts);
  }

  // ------------------------------------------------------------------
  // 360-DEGREE DISTANT ALPINE MOUNTAIN RANGE + EMERALD JUNGLE CANYON CLIFFS
  // Frames the horizon beneath the Galaxy & Giant Super-Moon!
  // ------------------------------------------------------------------
  private buildMountains(): void {
    const N = 76;
    const peakGeo = new THREE.ConeGeometry(1, 1, 6);
    peakGeo.translate(0, 0.5, 0);
    const peakMat = new THREE.MeshStandardMaterial({
      color: 0xffffff, metalness: 0.12, roughness: 0.92, envMapIntensity: 0.3,
    });
    const peaks = new THREE.InstancedMesh(peakGeo, peakMat, N);

    const capGeo = new THREE.ConeGeometry(0.36, 0.34, 6);
    capGeo.translate(0, 0.83, 0);
    const capMat = new THREE.MeshStandardMaterial({
      color: 0x3b4d74, emissive: 0x16223c, emissiveIntensity: 0.35, metalness: 0.1, roughness: 0.82,
    });
    const caps = new THREE.InstancedMesh(capGeo, capMat, N);

    const m4 = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const v = new THREE.Vector3();
    const sc = new THREE.Vector3();
    const col = new THREE.Color();
    const up = new THREE.Vector3(0, 1, 0);

    for (let i = 0; i < N; i++) {
      const a = (i / N) * Math.PI * 2 + (hash01(i * 17.3) - 0.5) * 0.045;
      const rad = 1940 + hash01(i * 29.7) * 320;
      const w = 165 + hash01(i * 11.9) * 195;
      const d = 140 + hash01(i * 37.1) * 165;
      const h = 175 + hash01(i * 53.3) * 195;
      q.setFromAxisAngle(up, a + hash01(i * 7.1) * 0.8);
      m4.compose(v.set(Math.sin(a) * rad, -8, Math.cos(a) * rad), q, sc.set(w, h, d));
      peaks.setMatrixAt(i, m4);
      const shade = 0.72 + hash01(i * 41.3) * 0.38;
      peaks.setColorAt(i, col.setRGB(0.08 * shade, 0.11 * shade, 0.21 * shade));

      if (h > 250) {
        caps.setMatrixAt(i, m4);
      } else {
        m4.makeScale(0.0001, 0.0001, 0.0001);
        caps.setMatrixAt(i, m4);
      }
    }
    peaks.instanceMatrix.needsUpdate = true;
    if (peaks.instanceColor) peaks.instanceColor.needsUpdate = true;
    caps.instanceMatrix.needsUpdate = true;
    peaks.frustumCulled = caps.frustumCulled = false;
    this.group.add(peaks, caps);

    // Emerald Jungle Canyon Rock Mesas framing the far eastern rainforest valley (x = 14.5 * PITCH)
    const cliffs: { x: number; z: number; sx: number; sy: number; sz: number; rot: number }[] = [];
    const cliffX = 14.5 * PITCH;
    for (let m = -4; m <= 13; m++) {
      const cz = (m + 0.5) * PITCH;
      if (this.isOnAnyBridgeCorridor(cliffX, cz, 18)) continue;
      const h = 34 + hash01(m * 19.3 + 7) * 26;
      const sx = 24 + hash01(m * 11.7) * 10;
      const sz = 24 + hash01(m * 23.1) * 10;
      cliffs.push({ x: cliffX, z: cz, sx, sy: h, sz, rot: hash01(m * 5.9) * Math.PI * 2 });
      this.staticHash.insert({
        x: cliffX, z: cz,
        aabb: { minX: cliffX - sx * 0.55, maxX: cliffX + sx * 0.55, minZ: cz - sz * 0.55, maxZ: cz + sz * 0.55 },
      }, Math.hypot(sx, sz) * 0.55);
    }

    if (cliffs.length > 0) {
      const rockGeo = new THREE.CylinderGeometry(0.58, 1.0, 1, 7);
      rockGeo.translate(0, 0.5, 0);
      const rockInst = new THREE.InstancedMesh(rockGeo, new THREE.MeshStandardMaterial({
        color: 0x202b2a, metalness: 0.08, roughness: 0.92,
      }), cliffs.length);
      const mossGeo = new THREE.CylinderGeometry(0.52, 0.64, 0.14, 7);
      mossGeo.translate(0, 1.0, 0);
      const mossInst = new THREE.InstancedMesh(mossGeo, new THREE.MeshStandardMaterial({
        color: 0x164a2c, metalness: 0.05, roughness: 0.88,
      }), cliffs.length);
      for (let i = 0; i < cliffs.length; i++) {
        const cf = cliffs[i];
        q.setFromAxisAngle(up, cf.rot);
        m4.compose(v.set(cf.x, 0, cf.z), q, sc.set(cf.sx * 0.65, cf.sy, cf.sz * 0.65));
        rockInst.setMatrixAt(i, m4);
        mossInst.setMatrixAt(i, m4);
      }
      rockInst.instanceMatrix.needsUpdate = true;
      mossInst.instanceMatrix.needsUpdate = true;
      rockInst.frustumCulled = mossInst.frustumCulled = false;
      this.group.add(rockInst, mossInst);
    }
  }

  // Reflective amber cat's-eye road studs along inner/midtown/biome avenues for intense 350+ km/h speed rush
  private buildRoadStuds(): void {
    const spots: { x: number; z: number }[] = [];
    for (let k = -10; k <= 10; k += 2) {
      for (let m = -12; m < 12; m++) {
        for (let d = 22; d <= PITCH - 22; d += 18) {
          spots.push({ x: m * PITCH + d, z: k * PITCH });
          spots.push({ x: k * PITCH, z: m * PITCH + d });
        }
      }
    }
    if (spots.length === 0) return;
    const geo = new THREE.BoxGeometry(0.18, 0.04, 0.24);
    const mat = new THREE.MeshBasicMaterial({ color: 0xf4b448 });
    const inst = new THREE.InstancedMesh(geo, mat, spots.length);
    const m4 = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const v = new THREE.Vector3();
    const sc = new THREE.Vector3(1, 1, 1);
    for (let i = 0; i < spots.length; i++) {
      m4.compose(v.set(spots[i].x, 0.035, spots[i].z), q, sc);
      inst.setMatrixAt(i, m4);
    }
    inst.instanceMatrix.needsUpdate = true;
    inst.frustumCulled = false;
    this.group.add(inst);
  }

  private makeAsphaltTextures(): { map: THREE.CanvasTexture; roughnessMap: THREE.CanvasTexture } {
    const S = 512;
    const alb = document.createElement('canvas');
    alb.width = alb.height = S;
    const ag = alb.getContext('2d')!;
    ag.fillStyle = '#202633';
    ag.fillRect(0, 0, S, S);

    const rough = document.createElement('canvas');
    rough.width = rough.height = S;
    const rg = rough.getContext('2d')!;
    rg.fillStyle = '#b4b4b4'; // damp midnight asphalt (~0.70 roughness so neon reflects subtly!)
    rg.fillRect(0, 0, S, S);

    // fine asphalt mineral aggregate grain (rich midnight charcoal tarmac)
    const aImg = ag.getImageData(0, 0, S, S);
    const rImg = rg.getImageData(0, 0, S, S);
    const ad = aImg.data;
    const rd = rImg.data;
    for (let i = 0; i < S * S; i++) {
      const n = (hash01(i * 1.137 + 17) - 0.5) * 18;
      const o = i * 4;
      ad[o] = Math.max(18, Math.min(64, 34 + n));
      ad[o + 1] = Math.max(21, Math.min(70, 40 + n));
      ad[o + 2] = Math.max(28, Math.min(86, 52 + n));
      const rv = Math.max(150, Math.min(216, 182 + n * 1.1));
      rd[o] = rd[o + 1] = rd[o + 2] = rv;
    }
    ag.putImageData(aImg, 0, 0);
    rg.putImageData(rImg, 0, 0);

    // subtle organic damp tire/puddle patches (smooth 0.30..0.52 roughness, never a mirror sheet)
    for (let i = 0; i < 22; i++) {
      const px = hash01(i * 19.3) * S;
      const py = hash01(i * 41.7) * S;
      const rad = 26 + hash01(i * 7.1) * 58;
      for (const ox of [-S, 0, S]) {
        for (const oy of [-S, 0, S]) {
          const gr = rg.createRadialGradient(px + ox, py + oy, 4, px + ox, py + oy, rad);
          gr.addColorStop(0, 'rgba(72,72,72,0.72)');
          gr.addColorStop(1, 'rgba(200,200,200,0)');
          rg.fillStyle = gr;
          rg.beginPath();
          rg.arc(px + ox, py + oy, rad, 0, Math.PI * 2);
          rg.fill();

          const ga = ag.createRadialGradient(px + ox, py + oy, 4, px + ox, py + oy, rad);
          ga.addColorStop(0, 'rgba(14,17,23,0.45)');
          ga.addColorStop(1, 'rgba(27,31,39,0)');
          ag.fillStyle = ga;
          ag.beginPath();
          ag.arc(px + ox, py + oy, rad, 0, Math.PI * 2);
          ag.fill();
        }
      }
    }

    const rep = WORLD_SIZE / 28;
    const map = new THREE.CanvasTexture(alb);
    map.colorSpace = THREE.SRGBColorSpace;
    map.wrapS = map.wrapT = THREE.RepeatWrapping;
    map.repeat.set(rep, rep);
    map.anisotropy = 8;

    const roughnessMap = new THREE.CanvasTexture(rough);
    roughnessMap.wrapS = roughnessMap.wrapT = THREE.RepeatWrapping;
    roughnessMap.repeat.set(rep, rep);
    roughnessMap.anisotropy = 8;
    return { map, roughnessMap };
  }

  private makeSidewalkTexture(): THREE.CanvasTexture {
    const S = 256;
    const cv = document.createElement('canvas');
    cv.width = cv.height = S;
    const g = cv.getContext('2d')!;
    g.fillStyle = '#384050';
    g.fillRect(0, 0, S, S);
    for (let i = 0; i < 1200; i++) {
      const shade = 48 + Math.floor(hash01(i * 3.1) * 20);
      g.fillStyle = `rgb(${shade},${shade + 6},${shade + 14})`;
      g.fillRect(hash01(i * 7.3) * S, hash01(i * 11.9) * S, 3, 3);
    }
    g.strokeStyle = '#252b36';
    g.lineWidth = 2;
    for (let k = 0; k < S; k += 64) {
      g.beginPath(); g.moveTo(k, 0); g.lineTo(k, S); g.stroke();
      g.beginPath(); g.moveTo(0, k); g.lineTo(S, k); g.stroke();
    }
    const tex = new THREE.CanvasTexture(cv);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.anisotropy = 4;
    return tex;
  }

  private makeFacadeTextures(style: 0 | 1 | 2): { map: THREE.CanvasTexture; emissiveMap: THREE.CanvasTexture } {
    const W = 512, H = 1024;
    const acv = document.createElement('canvas');
    acv.width = W; acv.height = H;
    const ag = acv.getContext('2d')!;

    const ecv = document.createElement('canvas');
    ecv.width = W; ecv.height = H;
    const eg = ecv.getContext('2d')!;

    // architectural wall base
    ag.fillStyle = style === 0 ? '#182436' : style === 1 ? '#222834' : '#252328';
    ag.fillRect(0, 0, W, H);
    eg.fillStyle = '#000000';
    eg.fillRect(0, 0, W, H);

    const cols = style === 0 ? 12 : style === 1 ? 10 : 8;
    const rows = style === 0 ? 32 : style === 1 ? 26 : 20;
    const cellW = W / cols;
    const cellH = H / rows;
    const padX = style === 0 ? 4 : 7;
    const padY = style === 0 ? 5 : 8;

    for (let r = 0; r < rows; r++) {
      // leave mechanical / cornice bands
      if (style === 0 && (r === 10 || r === 22)) {
        ag.fillStyle = '#111824';
        ag.fillRect(0, r * cellH, W, cellH);
        continue;
      }
      const isLobby = r >= rows - 2;
      const floorWarmBias = hash01(r * 17.3 + style * 91);
      for (let c = 0; c < cols; c++) {
        const x = c * cellW + padX;
        const y = r * cellH + padY;
        const ww = cellW - padX * 2;
        const wh = cellH - padY * 2;

        // glass pane frame
        ag.fillStyle = style === 0 ? '#24364e' : '#1b212d';
        ag.fillRect(x, y, ww, wh);

        const seed = hash01(r * 43.1 + c * 19.7 + style * 211);
        const litChance = isLobby ? 0.85 : style === 0 ? 0.42 : style === 1 ? 0.34 : 0.38;
        if (seed < litChance) {
          const tint = hash01(r * 7.7 + c * 31.3 + style * 53);
          let colStr: string;
          if (isLobby) {
            colStr = tint < 0.7 ? '#f7cf92' : '#d2e4ff';
          } else if (style === 2 || tint < 0.56 + floorWarmBias * 0.2) {
            colStr = tint < 0.3 ? '#f4be74' : '#e6cfa3';
          } else if (tint < 0.92) {
            colStr = '#bcd8f4';
          } else {
            colStr = '#8fd0df';
          }
          ag.fillStyle = colStr;
          ag.fillRect(x + 1, y + 1, ww - 2, wh - 2);
          eg.fillStyle = colStr;
          eg.fillRect(x + 1, y + 1, ww - 2, wh - 2);

          // partial window blinds / room depth bar
          if (!isLobby && hash01(r * 11 + c * 5) < 0.45) {
            const blindH = wh * (0.25 + hash01(r + c * 9) * 0.35);
            ag.fillStyle = 'rgba(18,24,34,0.65)';
            ag.fillRect(x + 1, y + 1, ww - 2, blindH);
            eg.fillStyle = 'rgba(0,0,0,0.72)';
            eg.fillRect(x + 1, y + 1, ww - 2, blindH);
          }
        } else {
          // dark architectural sky-reflecting glass
          ag.fillStyle = style === 0 ? '#1d2d44' : '#161d29';
          ag.fillRect(x + 1, y + 1, ww - 2, wh - 2);
        }
      }
      // horizontal spandrel shadow line
      ag.fillStyle = 'rgba(8,10,16,0.45)';
      ag.fillRect(0, r * cellH, W, 2);
    }

    const map = new THREE.CanvasTexture(acv);
    map.colorSpace = THREE.SRGBColorSpace;
    map.wrapS = map.wrapT = THREE.RepeatWrapping;
    map.anisotropy = 4;

    const emissiveMap = new THREE.CanvasTexture(ecv);
    emissiveMap.colorSpace = THREE.SRGBColorSpace;
    emissiveMap.wrapS = emissiveMap.wrapT = THREE.RepeatWrapping;
    emissiveMap.anisotropy = 4;
    return { map, emissiveMap };
  }

  private buildGround(): void {
    const { map, roughnessMap } = this.makeAsphaltTextures();
    const g = new THREE.Mesh(
      new THREE.PlaneGeometry(WALL * 2 + 40, WALL * 2 + 40),
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        map,
        roughnessMap,
        metalness: 0.14,
        roughness: 1.0,
        envMapIntensity: 0.65,
      })
    );
    g.rotation.x = -Math.PI / 2;
    g.receiveShadow = false;
    this.group.add(g);
  }

  // ------------------------------------------------------------------
  // Distinct per-biome terrain pads inside city blocks + Jungle River & Harbor Ocean
  // ------------------------------------------------------------------
  private buildBiomeGrounds(): void {
    const blockSpan = PITCH - ROAD_HALF * 2 - 0.2;
    const padGeo = new THREE.PlaneGeometry(blockSpan, blockSpan);
    padGeo.rotateX(-Math.PI / 2);

    const junglePads: [number, number][] = [];
    const suburbPads: [number, number][] = [];
    const oceanPads: [number, number][] = [];
    const dockPads: [number, number][] = [];
    const indPads: [number, number][] = [];

    for (let k = -LINES_HALF; k < LINES_HALF; k++) {
      for (let m = -LINES_HALF; m < LINES_HALF; m++) {
        const bx = (k + 0.5) * PITCH;
        const bz = (m + 0.5) * PITCH;
        const bio = this.biomeAt(bx, bz);
        if (bio === 'jungle') junglePads.push([bx, bz]);
        else if (bio === 'suburbs') suburbPads.push([bx, bz]);
        else if (bio === 'waterfront') {
          if (bz < this.harborWaterZ) oceanPads.push([bx, bz]);
          else dockPads.push([bx, bz]);
        } else if (bio === 'industrial') indPads.push([bx, bz]);
      }
    }

    const addPads = (list: [number, number][], mat: THREE.Material, y: number) => {
      if (list.length === 0) return;
      const inst = new THREE.InstancedMesh(padGeo, mat, list.length);
      const m4 = new THREE.Matrix4();
      const q = new THREE.Quaternion();
      const v = new THREE.Vector3();
      const s = new THREE.Vector3(1, 1, 1);
      for (let i = 0; i < list.length; i++) {
        m4.compose(v.set(list[i][0], y, list[i][1]), q, s);
        inst.setMatrixAt(i, m4);
      }
      inst.instanceMatrix.needsUpdate = true;
      inst.frustumCulled = false;
      this.group.add(inst);
    };

    addPads(junglePads, new THREE.MeshStandardMaterial({ color: 0x112d1d, metalness: 0.05, roughness: 0.90, envMapIntensity: 0.35 }), 0.02);
    addPads(suburbPads, new THREE.MeshStandardMaterial({ color: 0x173522, metalness: 0.05, roughness: 0.88, envMapIntensity: 0.35 }), 0.02);
    addPads(dockPads, new THREE.MeshStandardMaterial({ color: 0x202836, metalness: 0.16, roughness: 0.74, envMapIntensity: 0.45 }), 0.02);
    addPads(indPads, new THREE.MeshStandardMaterial({ color: 0x1c212e, metalness: 0.18, roughness: 0.78, envMapIntensity: 0.40 }), 0.02);

    const waterMat = new THREE.MeshStandardMaterial({
      color: 0x11466d,
      emissive: 0x082844,
      emissiveIntensity: 0.65,
      metalness: 0.82,
      roughness: 0.12,
      envMapIntensity: 1.55,
    });
    addPads(oceanPads, waterMat, 0.032);

    // Shimmering Jungle River flowing north-south cleanly between road lines k=10 & k=11
    const riverLen = EXTENT - (-520) + 12;
    const riverZ = (-520 + EXTENT) * 0.5;
    const river = new THREE.Mesh(
      new THREE.PlaneGeometry(this.jungleRiverHalfW * 2, riverLen),
      waterMat
    );
    river.rotation.x = -Math.PI / 2;
    river.position.set(this.jungleRiverX, 0.032, riverZ);
    river.frustumCulled = false;
    this.group.add(river);

    // Soft mossy riverbanks flanking the jungle river
    const bankMat = new THREE.MeshStandardMaterial({ color: 0x243326, metalness: 0.05, roughness: 0.95 });
    for (const side of [-1, 1]) {
      const bank = new THREE.Mesh(new THREE.PlaneGeometry(5.5, riverLen), bankMat);
      bank.rotation.x = -Math.PI / 2;
      bank.position.set(this.jungleRiverX + side * (this.jungleRiverHalfW + 2.5), 0.025, riverZ);
      bank.frustumCulled = false;
      this.group.add(bank);
    }
  }

  // ------------------------------------------------------------------
  // 2 Driveable Elevated Jungle Highway Bridges soaring 13.5m over the rainforest & river!
  // Bridge 1 (z = +288): features twin mid-bridge River Jump Kickers over a 32m glowing river gap.
  // Bridge 2 (z = -192): continuous twin-pylon suspension skyway over the emerald canopy.
  // ------------------------------------------------------------------
  private buildJungleBridges(): void {
    this.bridges = [
      {
        x0: 5 * PITCH,         // 480m
        x1: 15 * PITCH,        // 1440m
        z: 3 * PITCH,          // 288m (South Jungle River Jump Skyway)
        halfW: 12.2,
        deckY: 13.5,
        rampLen: 120,
        jumpGapX0: this.jungleRiverX - 16, // 992m
        jumpGapX1: this.jungleRiverX + 16, // 1024m
        kickerLen: 48,
        kickerBoostH: 4.0,     // rises from 13.5m -> 17.5m launch lip!
      },
      {
        x0: 5 * PITCH,         // 480m
        x1: 15 * PITCH,        // 1440m
        z: -2 * PITCH,         // -192m (North Jungle Suspension Skyway)
        halfW: 12.2,
        deckY: 13.5,
        rampLen: 120,
      },
    ];

    const deckMat = new THREE.MeshStandardMaterial({
      color: 0x232a36, metalness: 0.22, roughness: 0.64, envMapIntensity: 0.55,
    });
    const pierMat = new THREE.MeshStandardMaterial({
      color: 0x323b4c, metalness: 0.25, roughness: 0.78,
    });
    const railMat = new THREE.MeshStandardMaterial({
      color: 0x455066, metalness: 0.6, roughness: 0.38,
    });
    const amberGlow = new THREE.MeshBasicMaterial({ color: 0xebb048 });
    const cyanGlow = new THREE.MeshBasicMaterial({ color: 0x4ce0ff });
    const cableMat = new THREE.MeshBasicMaterial({ color: 0x8fb0d0 });

    const buildSlopeSegment = (
      xStart: number, yStart: number, xEnd: number, yEnd: number, z: number, hw: number, accent?: THREE.Material
    ) => {
      const dx = xEnd - xStart;
      const dy = yEnd - yStart;
      const len = Math.hypot(dx, dy);
      const slopeAng = Math.atan2(dy, dx);
      const thick = 1.2;
      const box = new THREE.Mesh(new THREE.BoxGeometry(len, thick, hw * 2), deckMat);
      box.position.set((xStart + xEnd) * 0.5, (yStart + yEnd) * 0.5 - thick * 0.5, z);
      box.rotation.z = slopeAng;
      this.group.add(box);

      // Centerline dashed-style amber stripe + side guardrails
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(len * 0.96, 0.08, 0.42), accent ?? amberGlow);
      stripe.position.set((xStart + xEnd) * 0.5, (yStart + yEnd) * 0.5 + 0.04, z);
      stripe.rotation.z = slopeAng;
      this.group.add(stripe);

      for (const s of [-1, 1]) {
        const rail = new THREE.Mesh(new THREE.BoxGeometry(len, 0.85, 0.42), railMat);
        rail.position.set((xStart + xEnd) * 0.5, (yStart + yEnd) * 0.5 + 0.42, z + s * (hw - 0.22));
        rail.rotation.z = slopeAng;
        this.group.add(rail);

        const strip = new THREE.Mesh(new THREE.BoxGeometry(len, 0.16, 0.12), amberGlow);
        strip.position.set((xStart + xEnd) * 0.5, (yStart + yEnd) * 0.5 + 0.86, z + s * (hw - 0.12));
        strip.rotation.z = slopeAng;
        this.group.add(strip);
      }
    };

    for (let bi = 0; bi < this.bridges.length; bi++) {
      const b = this.bridges[bi];
      const f0 = b.x0 + b.rampLen; // flat start (600)
      const f1 = b.x1 - b.rampLen; // flat end (1320)

      // Elevated underside counts as helicopter LOS cover when driving underneath!
      this.coveredZones.push({ minX: f0, maxX: f1, minZ: b.z - b.halfW, maxZ: b.z + b.halfW });

      // West approach slope & East exit slope
      buildSlopeSegment(b.x0, 0, f0, b.deckY, b.z, b.halfW);
      buildSlopeSegment(f1, b.deckY, b.x1, 0, b.z, b.halfW);

      if (b.jumpGapX0 !== undefined && b.jumpGapX1 !== undefined && b.kickerLen && b.kickerBoostH) {
        const k0 = b.jumpGapX0 - b.kickerLen; // 944
        const k1 = b.jumpGapX1 + b.kickerLen; // 1072
        buildSlopeSegment(f0, b.deckY, k0, b.deckY, b.z, b.halfW);
        buildSlopeSegment(k0, b.deckY, b.jumpGapX0, b.deckY + b.kickerBoostH, b.z, b.halfW, cyanGlow);
        buildSlopeSegment(b.jumpGapX1, b.deckY + b.kickerBoostH, k1, b.deckY, b.z, b.halfW, cyanGlow);
        buildSlopeSegment(k1, b.deckY, f1, b.deckY, b.z, b.halfW);

        // Glowing cyan launch lips at both ends of the mid-bridge river jump!
        for (const lx of [b.jumpGapX0, b.jumpGapX1]) {
          const lip = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.24, b.halfW * 2), cyanGlow);
          lip.position.set(lx, b.deckY + b.kickerBoostH + 0.12, b.z);
          this.group.add(lip);
        }
      } else {
        buildSlopeSegment(f0, b.deckY, f1, b.deckY, b.z, b.halfW);
      }

      // Twin concrete support piers cleanly spaced on block centers (NEVER blocking N-S roads!)
      for (let x = f0 + 48; x <= f1 - 48; x += PITCH) {
        if (Math.abs(x - this.jungleRiverX) < 28) continue;
        for (const s of [-1, 1]) {
          const pz = b.z + s * (b.halfW - 2.0);
          const pier = new THREE.Mesh(new THREE.BoxGeometry(2.6, b.deckY - 0.6, 2.6), pierMat);
          pier.position.set(x, (b.deckY - 0.6) * 0.5, pz);
          this.group.add(pier);
          // Collider only placed outside perpendicular roads
          const nearRoadX = Math.abs(x - Math.round(x / PITCH) * PITCH) < ROAD_HALF + 3;
          if (!nearRoadX) {
            this.staticHash.insert({
              x, z: pz,
              aabb: { minX: x - 1.4, maxX: x + 1.4, minZ: pz - 1.4, maxZ: pz + 1.4 },
            }, 2.4);
          }
        }
      }

      // Towering suspension cable-stay pylons framing the Jungle River crossing!
      const pylonXs = [this.jungleRiverX - 96, this.jungleRiverX + 96];
      for (const px of pylonXs) {
        const pyH = 42;
        for (const s of [-1, 1]) {
          const col = new THREE.Mesh(new THREE.BoxGeometry(2.8, pyH, 2.8), pierMat);
          col.position.set(px, pyH * 0.5, b.z + s * (b.halfW + 1.8));
          this.group.add(col);
          // Warm beacon cap on top of pylon
          const cap = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.7, 1.4), amberGlow);
          cap.position.set(px, pyH + 0.35, b.z + s * (b.halfW + 1.8));
          this.group.add(cap);
        }
        // Overhead crossbeam linking twin pylon towers
        const cross = new THREE.Mesh(new THREE.BoxGeometry(2.2, 2.4, (b.halfW + 2.5) * 2), pierMat);
        cross.position.set(px, pyH - 3.5, b.z);
        this.group.add(cross);
        const crossGlow = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.45, (b.halfW + 2.2) * 2), bi === 0 ? cyanGlow : amberGlow);
        crossGlow.position.set(px, pyH - 5.1, b.z);
        this.group.add(crossGlow);

        // Diagonal suspension cables fanning from pylon top down to deck edge
        for (const dir of [-1, 1]) {
          for (const span of [26, 52, 78]) {
            const targetX = px + dir * span;
            if (b.jumpGapX0 !== undefined && targetX > b.jumpGapX0 - 4 && targetX < b.jumpGapX1! + 4) continue;
            const cDx = span * dir;
            const cDy = b.deckY - (pyH - 3.5);
            const cLen = Math.hypot(cDx, cDy);
            const cAng = Math.atan2(cDy, cDx);
            for (const s of [-1, 1]) {
              const cable = new THREE.Mesh(new THREE.BoxGeometry(cLen, 0.16, 0.16), cableMat);
              cable.position.set(px + cDx * 0.5, pyH - 3.5 + cDy * 0.5, b.z + s * (b.halfW + 0.4));
              cable.rotation.z = cAng;
              this.group.add(cable);
            }
          }
        }
      }

      // Warm bridge deck overhead streetlamps every 64m along the skyway
      const lampPoleGeo = new THREE.BoxGeometry(0.24, 5.2, 0.24);
      const lampHeadGeo = new THREE.BoxGeometry(0.42, 0.18, 1.1);
      for (let x = f0 + 16; x <= f1 - 16; x += 64) {
        if (b.jumpGapX0 !== undefined && x >= b.jumpGapX0 - 12 && x <= b.jumpGapX1! + 12) continue;
        const deckH = this.bridgeHeightAt(b, x).h;
        for (const s of [-1, 1]) {
          const pole = new THREE.Mesh(lampPoleGeo, railMat);
          pole.position.set(x, deckH + 2.6, b.z + s * (b.halfW - 0.5));
          this.group.add(pole);
          const head = new THREE.Mesh(lampHeadGeo, amberGlow);
          head.position.set(x, deckH + 5.2, b.z + s * (b.halfW - 1.1));
          this.group.add(head);
        }
      }
    }
  }

  private bridgeHeightAt(b: BridgeDef, x: number): { h: number; isRamp: boolean } {
    if (x < b.x0 || x > b.x1) return { h: 0, isRamp: false };
    const f0 = b.x0 + b.rampLen;
    const f1 = b.x1 - b.rampLen;
    if (x < f0) return { h: ((x - b.x0) / b.rampLen) * b.deckY, isRamp: false };
    if (x > f1) return { h: ((b.x1 - x) / b.rampLen) * b.deckY, isRamp: false };
    if (b.jumpGapX0 !== undefined && b.jumpGapX1 !== undefined && b.kickerLen && b.kickerBoostH) {
      if (x > b.jumpGapX0 && x < b.jumpGapX1) return { h: 0, isRamp: false };
      if (x >= b.jumpGapX0 - b.kickerLen && x <= b.jumpGapX0) {
        const t = (x - (b.jumpGapX0 - b.kickerLen)) / b.kickerLen;
        return { h: b.deckY + t * b.kickerBoostH, isRamp: true };
      }
      if (x >= b.jumpGapX1 && x <= b.jumpGapX1 + b.kickerLen) {
        const t = ((b.jumpGapX1 + b.kickerLen) - x) / b.kickerLen;
        return { h: b.deckY + t * b.kickerBoostH, isRamp: true };
      }
    }
    return { h: b.deckY, isRamp: false };
  }

  // ------------------------------------------------------------------
  private buildRoadMarkings(): void {
    const pos: number[] = [];
    const col: number[] = [];
    // authentic urban asphalt markings (amber center dashes, crisp white shoulders & crosswalks)
    const AMBER = [0.80, 0.58, 0.18];
    const WHITE_DIM = [0.58, 0.62, 0.68];
    const WHITE = [0.70, 0.73, 0.78];

    const quad = (x: number, z: number, w: number, l: number, c: number[], alongX: boolean) => {
      const hw = alongX ? l / 2 : w / 2;
      const hl = alongX ? w / 2 : l / 2;
      const y = 0.042;
      pos.push(
        x - hw, y, z - hl, x + hw, y, z - hl, x + hw, y, z + hl,
        x - hw, y, z - hl, x + hw, y, z + hl, x - hw, y, z + hl,
      );
      for (let i = 0; i < 6; i++) col.push(c[0], c[1], c[2]);
    };

    const segLen = PITCH - ROAD_HALF * 2 - 2;
    for (let k = -LINES_HALF; k <= LINES_HALF; k++) {
      for (let m = -LINES_HALF; m < LINES_HALF; m++) {
        const seg = (m + 0.5) * PITCH;
        for (let d = -3; d <= 3; d++) {
          quad(seg + d * 9.5, k * PITCH, 0.34, 4.0, AMBER, true);
        }
        quad(seg, k * PITCH + ROAD_HALF - 0.65, 0.24, segLen, WHITE_DIM, true);
        quad(seg, k * PITCH - ROAD_HALF + 0.65, 0.24, segLen, WHITE_DIM, true);
        for (let d = -3; d <= 3; d++) {
          quad(k * PITCH, seg + d * 9.5, 0.34, 4.0, AMBER, false);
        }
        quad(k * PITCH + ROAD_HALF - 0.65, seg, 0.24, segLen, WHITE_DIM, false);
        quad(k * PITCH - ROAD_HALF + 0.65, seg, 0.24, segLen, WHITE_DIM, false);
      }
    }
    // realistic zebra crosswalk bars + stop lines at intersections
    for (let k = -LINES_HALF; k <= LINES_HALF; k++) {
      for (let m = -LINES_HALF; m <= LINES_HALF; m++) {
        const ix = k * PITCH, iz = m * PITCH;
        for (let t = -3; t <= 3; t++) {
          if (m < LINES_HALF) quad(ix + t * 2.0, iz + ROAD_HALF + 1.5, 0.65, 2.4, WHITE_DIM, false);
          if (m > -LINES_HALF) quad(ix + t * 2.0, iz - ROAD_HALF - 1.5, 0.65, 2.4, WHITE_DIM, false);
          if (k < LINES_HALF) quad(ix + ROAD_HALF + 1.5, iz + t * 2.0, 2.4, 0.65, WHITE_DIM, false);
          if (k > -LINES_HALF) quad(ix - ROAD_HALF - 1.5, iz + t * 2.0, 2.4, 0.65, WHITE_DIM, false);
        }
      }
    }
    // smooth dark intersection surface plates
    for (let k = -LINES_HALF; k <= LINES_HALF; k++) {
      for (let m = -LINES_HALF; m <= LINES_HALF; m++) {
        const x = k * PITCH, z = m * PITCH;
        quad(x, z, ROAD_HALF * 2 + 2.4, ROAD_HALF * 2 + 2.4, [0.065, 0.072, 0.088], true);
      }
    }
    // subtle white lane center ticks
    for (let i = 0; i < 110; i++) {
      const k = randInt(-LINES_HALF, LINES_HALF);
      const m = randInt(-LINES_HALF, LINES_HALF - 1);
      const alongX = Math.random() < 0.5;
      if (alongX) quad(k * PITCH, (m + 0.5) * PITCH + 4.4, 0.28, 3.2, WHITE, true);
      else quad((m + 0.5) * PITCH + 4.4, k * PITCH, 3.2, 0.28, WHITE, false);
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    const mesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide }));
    mesh.frustumCulled = false;
    this.group.add(mesh);
  }

  // ------------------------------------------------------------------
  private addBuildingBox(x: number, z: number, w: number, d: number, h: number, district: number): void {
    this.buildings.push({ x, z, w, d, h });
    const half = Math.hypot(w, d) / 2;
    this.staticHash.insert({ x, z, aabb: { minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2, maxZ: z + d / 2 } }, half);
    void district;
  }

  private buildBuildings(): { x: number; z: number; w: number; d: number; h: number; district: number }[] {
    const tmpMat4 = new THREE.Matrix4();
    const tmpQ = new THREE.Quaternion();
    const tmpP = new THREE.Vector3();
    const tmpS = new THREE.Vector3();
    const tmpC = new THREE.Color();

    type BDef = { x: number; z: number; w: number; d: number; h: number; district: number };
    const defs: BDef[] = [];

    for (let k = -LINES_HALF; k < LINES_HALF; k++) {
      for (let m = -LINES_HALF; m < LINES_HALF; m++) {
        const bx = (k + 0.5) * PITCH;
        const bz = (m + 0.5) * PITCH;
        // Skyscrapers ONLY in Downtown Metro — Jungle, Suburbs, Waterfront & Industrial have dedicated environments!
        if (this.biomeAt(bx, bz) !== 'downtown') continue;
        // Reserve 4 central hero blocks for iconic architectural Downtown landmarks (Twin Cyber-Spires, Helix & Prism)
        if (
          (k === -1 && m === 1) ||
          (k === 0 && m === 1) ||
          (k === 1 && m === -2) ||
          (k === -2 && m === -2)
        ) continue;
        const distC = Math.hypot(bx, bz);
        const district = distC < 260 ? 0 : distC < 420 ? 1 : 2;
        const open = hash01(k * 57 + m * 131 + 7) < 0.08;
        if (open) continue;

        const maxHalf = (PITCH - ROAD_HALF * 2) / 2 - 3.5;
        if (hash01(k * 31 + m * 17 + 3) < 0.58) {
          const w = rand(22, maxHalf * 2 - 6);
          const d = rand(22, maxHalf * 2 - 6);
          const h = district === 0 ? rand(50, 140) : district === 1 ? rand(28, 76) : rand(16, 44);
          defs.push({ x: bx, z: bz, w, d, h, district });
        } else {
          const quads: [number, number][] = [[-1, -1], [1, -1], [-1, 1], [1, 1]];
          const cnt = randInt(2, 4);
          for (let i = 0; i < cnt; i++) {
            const [qx, qz] = quads[i];
            const w = rand(12, 22), d = rand(12, 22);
            const h = district === 0 ? rand(26, 74) : district === 1 ? rand(18, 50) : rand(12, 32);
            const cx = bx + qx * (w / 2 + rand(4, 9));
            const cz = bz + qz * (d / 2 + rand(4, 9));
            defs.push({ x: cx, z: cz, w, d, h, district });
          }
        }
      }
    }

    while (defs.length > 1400) defs.splice(Math.floor(Math.random() * defs.length), 1);

    const groups: BDef[][] = [[], [], []];
    for (let i = 0; i < defs.length; i++) {
      const b = defs[i];
      this.addBuildingBox(b.x, b.z, b.w, b.d, b.h, b.district);
      const styleIdx = b.h >= 46 ? 0 : b.h >= 24 ? 1 : 2;
      groups[styleIdx].push(b);
    }

    const boxGeo = new THREE.BoxGeometry(1, 1, 1);
    const roofMat = new THREE.MeshStandardMaterial({
      color: 0x262d3d, metalness: 0.2, roughness: 0.88, envMapIntensity: 0.35,
    });

    const setbacks: { x: number; y: number; z: number; w: number; h: number; d: number }[] = [];
    const crowns: { x: number; y: number; z: number; w: number; d: number; col: number }[] = [];
    const spires: { x: number; y: number; z: number; h: number }[] = [];

    for (let s = 0; s < 3; s++) {
      const list = groups[s];
      if (list.length === 0) continue;
      const { map, emissiveMap } = this.makeFacadeTextures(s as 0 | 1 | 2);
      const sideMat = new THREE.MeshStandardMaterial({
        color: 0xd8e0ee,
        map,
        emissiveMap,
        emissive: 0xffffff,
        emissiveIntensity: s === 0 ? 0.85 : 0.78,
        metalness: s === 0 ? 0.55 : s === 1 ? 0.3 : 0.16,
        roughness: s === 0 ? 0.32 : s === 1 ? 0.52 : 0.68,
        envMapIntensity: s === 0 ? 0.85 : 0.45,
      });
      const mats = [sideMat, sideMat, roofMat, roofMat, sideMat, sideMat];
      const inst = new THREE.InstancedMesh(boxGeo, mats, list.length);
      inst.frustumCulled = false;

      for (let i = 0; i < list.length; i++) {
        const b = list[i];
        tmpP.set(b.x, b.h / 2, b.z);
        tmpS.set(b.w, b.h, b.d);
        tmpQ.identity();
        tmpMat4.compose(tmpP, tmpQ, tmpS);
        inst.setMatrixAt(i, tmpMat4);
        const tint = 0.86 + hash01(i * 3.7 + s * 17) * 0.22;
        tmpC.setRGB(tint, tint * 0.99, tint * (s === 0 ? 1.05 : 1.0));
        inst.setColorAt(i, tmpC);

        // architectural upper setback tier + crown accent ring + spires on tall towers
        if (b.h > 55 && hash01(i * 5.9 + s * 41) < 0.72) {
          const th = b.h * rand(0.14, 0.24);
          const sw = b.w * rand(0.58, 0.76);
          const sd = b.d * rand(0.58, 0.76);
          setbacks.push({ x: b.x, y: b.h + th / 2, z: b.z, w: sw, h: th, d: sd });
          if (b.h > 85 && hash01(i * 11.3) < 0.5) {
            spires.push({ x: b.x, y: b.h + th, z: b.z, h: rand(10, 22) });
          }
        }
        if (b.h > 62 && hash01(i * 17.1 + s) < 0.6) {
          crowns.push({ x: b.x, y: b.h - 0.65, z: b.z, w: b.w + 0.16, d: b.d + 0.16, col: i % 3 });
        }
      }
      inst.instanceMatrix.needsUpdate = true;
      if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
      this.group.add(inst);
    }

    // upper setback tiers (clean modern glass-steel crowns)
    if (setbacks.length > 0) {
      const capMat = new THREE.MeshStandardMaterial({
        color: 0x25324a, metalness: 0.55, roughness: 0.36, envMapIntensity: 0.7,
      });
      const setInst = new THREE.InstancedMesh(boxGeo, capMat, setbacks.length);
      setInst.frustumCulled = false;
      for (let i = 0; i < setbacks.length; i++) {
        const sb = setbacks[i];
        tmpP.set(sb.x, sb.y, sb.z);
        tmpS.set(sb.w, sb.h, sb.d);
        tmpQ.identity();
        tmpMat4.compose(tmpP, tmpQ, tmpS);
        setInst.setMatrixAt(i, tmpMat4);
      }
      setInst.instanceMatrix.needsUpdate = true;
      this.group.add(setInst);
    }

    // skyscraper rooftop spires
    if (spires.length > 0) {
      const spireGeo = new THREE.CylinderGeometry(0.12, 0.45, 1, 6);
      spireGeo.translate(0, 0.5, 0);
      const spireMat = new THREE.MeshStandardMaterial({ color: 0x62708a, metalness: 0.8, roughness: 0.3 });
      const spInst = new THREE.InstancedMesh(spireGeo, spireMat, spires.length);
      spInst.frustumCulled = false;
      for (let i = 0; i < spires.length; i++) {
        const sp = spires[i];
        tmpP.set(sp.x, sp.y, sp.z);
        tmpS.set(1, sp.h, 1);
        tmpQ.identity();
        tmpMat4.compose(tmpP, tmpQ, tmpS);
        spInst.setMatrixAt(i, tmpMat4);
      }
      spInst.instanceMatrix.needsUpdate = true;
      this.group.add(spInst);
    }

    // skyscraper architectural crown accent rings (sleek Miami/Tokyo night skyline glow)
    if (crowns.length > 0) {
      const crInst = new THREE.InstancedMesh(boxGeo, new THREE.MeshBasicMaterial({ color: 0xffffff }), crowns.length);
      crInst.frustumCulled = false;
      const crCols = [new THREE.Color(0.18, 0.96, 1.15), new THREE.Color(1.12, 0.24, 0.92), new THREE.Color(1.10, 0.72, 0.24)];
      for (let i = 0; i < crowns.length; i++) {
        const cr = crowns[i];
        tmpMat4.compose(tmpP.set(cr.x, cr.y, cr.z), tmpQ.identity(), tmpS.set(cr.w, 0.42, cr.d));
        crInst.setMatrixAt(i, tmpMat4);
        crInst.setColorAt(i, crCols[cr.col]);
      }
      crInst.instanceMatrix.needsUpdate = true;
      if (crInst.instanceColor) crInst.instanceColor.needsUpdate = true;
      this.group.add(crInst);
    }

    this.buildBillboards(defs);
    return defs;
  }

  private buildBillboards(defs: { x: number; z: number; w: number; d: number; h: number }[]): void {
    const texts = ['NO ESCAPE', 'HEAT INFINITY', 'HIGHWAY 7', 'NEW KOWLOON', 'EXPRESS', 'MIDNIGHT'];
    const colors = ['#8ad8f0', '#f5c16c', '#d8e4f5', '#ff9472'];
    const textures: THREE.CanvasTexture[] = [];
    for (let i = 0; i < texts.length; i++) {
      const c = document.createElement('canvas');
      c.width = 512; c.height = 128;
      const g = c.getContext('2d')!;
      g.fillStyle = '#0e131e';
      g.fillRect(0, 0, 512, 128);
      g.strokeStyle = colors[i % colors.length];
      g.lineWidth = 4;
      g.strokeRect(4, 4, 504, 120);
      g.font = '800 58px Orbitron, Arial Black, sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillStyle = colors[i % colors.length];
      g.shadowColor = colors[i % colors.length];
      g.shadowBlur = 10;
      g.fillText(texts[i], 256, 66);
      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      textures.push(tex);
    }

    // pick tall buildings near center, attach billboards
    const tall = defs.filter(d => d.h > 40).sort(() => Math.random() - 0.5).slice(0, 18);
    tall.forEach((b, i) => {
      const mat = new THREE.MeshBasicMaterial({ map: textures[i % textures.length], transparent: true, opacity: 0.92 });
      this.billboardMats.push(mat);
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(16, 4), mat);
      const face = randInt(0, 3);
      if (face === 0) { mesh.position.set(b.x, b.h * 0.72, b.z + b.d / 2 + 0.3); }
      else if (face === 1) { mesh.position.set(b.x, b.h * 0.72, b.z - b.d / 2 - 0.3); mesh.rotation.y = Math.PI; }
      else if (face === 2) { mesh.position.set(b.x + b.w / 2 + 0.3, b.h * 0.72, b.z); mesh.rotation.y = Math.PI / 2; }
      else { mesh.position.set(b.x - b.w / 2 - 0.3, b.h * 0.72, b.z); mesh.rotation.y = -Math.PI / 2; }
      this.group.add(mesh);
    });
  }

  // ------------------------------------------------------------------
  // ICONIC DOWNTOWN ARCHITECTURAL LANDMARKS + NEON AVENUE CURB RAILS
  // Twin Cyber-Spires with Overhead Glass Skybridge, Helix Twisted Spire,
  // Prism Observation Tower & Downtown Neon Boulevard Curb Trim!
  // ------------------------------------------------------------------
  private buildLandmarks(): void {
    const { map: glassMap, emissiveMap: glassEmissive } = this.makeFacadeTextures(0);
    const towerGlassMat = new THREE.MeshStandardMaterial({
      color: 0xd8e6ff,
      map: glassMap,
      emissiveMap: glassEmissive,
      emissive: 0xffffff,
      emissiveIntensity: 0.92,
      metalness: 0.68,
      roughness: 0.22,
      envMapIntensity: 1.25,
    });
    const darkSteelMat = new THREE.MeshStandardMaterial({
      color: 0x1a2438, metalness: 0.78, roughness: 0.28, envMapIntensity: 1.1,
    });
    const skyGlassMat = new THREE.MeshStandardMaterial({
      color: 0x24486e, emissive: 0x123e68, emissiveIntensity: 0.75,
      metalness: 0.82, roughness: 0.14, transparent: true, opacity: 0.78,
    });
    const cyanNeon = new THREE.MeshBasicMaterial({ color: 0x28f0ff });
    const magNeon = new THREE.MeshBasicMaterial({ color: 0xf436d8 });
    const goldNeon = new THREE.MeshBasicMaterial({ color: 0xffc048 });
    const holoCyan = new THREE.MeshBasicMaterial({
      color: 0x2ceeff, transparent: true, opacity: 0.78, blending: THREE.AdditiveBlending, depthWrite: false,
    });
    const holoMag = new THREE.MeshBasicMaterial({
      color: 0xf240d0, transparent: true, opacity: 0.74, blending: THREE.AdditiveBlending, depthWrite: false,
    });

    // 1. TWIN CYBER-SPIRES flanking the main +Z starting boulevard at (-48, 144) & (+48, 144)!
    const twinZ = 1.5 * PITCH; // 144m straight ahead of player spawn
    const twinXs = [-0.5 * PITCH, 0.5 * PITCH];
    for (let ti = 0; ti < twinXs.length; ti++) {
      const tx = twinXs[ti];
      const accent = ti === 0 ? cyanNeon : magNeon;
      const g = new THREE.Group();
      g.position.set(tx, 0, twinZ);

      // Stepped supertall tower silhouette (podium -> main shaft -> mid setback -> glass crown -> spire)
      const tiers: [number, number, number, number][] = [
        [38, 24, 38, 12],
        [30, 86, 30, 67],
        [23, 52, 23, 136],
        [15, 28, 15, 176],
      ];
      for (const [w, h, d, cy] of tiers) {
        const seg = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), towerGlassMat);
        seg.position.y = cy;
        g.add(seg);
        // Horizontal architectural neon cornice ring
        const cornice = new THREE.Mesh(new THREE.BoxGeometry(w + 0.5, 0.55, d + 0.5), accent);
        cornice.position.y = cy + h * 0.5 - 0.3;
        g.add(cornice);
      }

      // 4 vertical illuminated architectural edge fins climbing the main shaft
      for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
          const fin = new THREE.Mesh(new THREE.BoxGeometry(0.65, 162, 0.65), accent);
          fin.position.set(sx * 15.2, 81, sz * 15.2);
          g.add(fin);
        }
      }

      // Tall needle spire + glowing tip
      const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 1.35, 34, 8), darkSteelMat);
      spire.position.y = 207;
      g.add(spire);
      const tip = new THREE.Mesh(new THREE.SphereGeometry(0.95, 10, 8), goldNeon);
      tip.position.y = 224.5;
      g.add(tip);

      // Rotating holographic neon ring around the upper crown
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(15.5, 0.42, 8, 36),
        ti === 0 ? holoCyan : holoMag
      );
      ring.rotation.x = Math.PI / 2 + (ti === 0 ? 0.14 : -0.14);
      ring.position.y = 164;
      g.add(ring);
      this.landmarkRings.push(ring);

      this.group.add(g);
      this.addBuildingBox(tx, twinZ, 38, 38, 190, 0);
    }

    // Elevated Glass & Neon Skybridge spanning directly across the central x=0 boulevard at y=86m!
    const sbGroup = new THREE.Group();
    sbGroup.position.set(0, 86, twinZ);
    const sbFloor = new THREE.Mesh(new THREE.BoxGeometry(72, 1.4, 9.5), darkSteelMat);
    const sbRoof = new THREE.Mesh(new THREE.BoxGeometry(72, 1.1, 9.8), darkSteelMat);
    sbRoof.position.y = 6.2;
    const sbGlass = new THREE.Mesh(new THREE.BoxGeometry(70, 5.2, 8.2), skyGlassMat);
    sbGlass.position.y = 3.1;
    sbGroup.add(sbFloor, sbRoof, sbGlass);
    for (const sz of [-1, 1]) {
      const lowerRail = new THREE.Mesh(new THREE.BoxGeometry(72, 0.48, 0.35), cyanNeon);
      lowerRail.position.set(0, 0.4, sz * 4.85);
      const upperRail = new THREE.Mesh(new THREE.BoxGeometry(72, 0.42, 0.35), magNeon);
      upperRail.position.set(0, 6.2, sz * 4.95);
      sbGroup.add(lowerRail, upperRail);
      // Structural diagonal support struts anchoring skybridge underside to the twin towers
      for (const sx of [-1, 1]) {
        const strut = new THREE.Mesh(new THREE.BoxGeometry(24, 1.1, 1.1), darkSteelMat);
        strut.position.set(sx * 24, -7.2, sz * 3.6);
        strut.rotation.z = sx * 0.56;
        sbGroup.add(strut);
      }
    }
    this.group.add(sbGroup);

    // 2. HELIX TWISTED GLASS SPIRE at (+1.5 * PITCH, -1.5 * PITCH) = (+144, -144)
    const hx = 1.5 * PITCH, hz = -1.5 * PITCH;
    const helixGroup = new THREE.Group();
    helixGroup.position.set(hx, 0, hz);
    const TIERS = 15;
    for (let t = 0; t < TIERS; t++) {
      const frac = t / (TIERS - 1);
      const w = 34 * (1 - frac * 0.44);
      const h = 11.4;
      const tierY = h * 0.5 + t * h;
      const rot = t * 0.115;
      const tierMesh = new THREE.Mesh(new THREE.BoxGeometry(w, h - 0.35, w), towerGlassMat);
      tierMesh.position.y = tierY;
      tierMesh.rotation.y = rot;
      helixGroup.add(tierMesh);

      const trim = new THREE.Mesh(
        new THREE.BoxGeometry(w + 0.55, 0.42, w + 0.55),
        t % 2 === 0 ? cyanNeon : magNeon
      );
      trim.position.y = tierY + h * 0.5 - 0.25;
      trim.rotation.y = rot;
      helixGroup.add(trim);
    }
    const hSpire = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 1.2, 34, 8), darkSteelMat);
    hSpire.position.y = TIERS * 11.4 + 17;
    helixGroup.add(hSpire);
    const hRing = new THREE.Mesh(new THREE.TorusGeometry(17.5, 0.45, 8, 36), holoCyan);
    hRing.rotation.x = Math.PI / 2 - 0.16;
    hRing.position.y = 148;
    helixGroup.add(hRing);
    this.landmarkRings.push(hRing);
    this.group.add(helixGroup);
    this.addBuildingBox(hx, hz, 35, 35, 175, 0);

    // 3. PRISM CYBER OBSERVATION TOWER at (-1.5 * PITCH, -1.5 * PITCH) = (-144, -144)
    const px = -1.5 * PITCH, pz = -1.5 * PITCH;
    const prismGroup = new THREE.Group();
    prismGroup.position.set(px, 0, pz);
    const pBase = new THREE.Mesh(new THREE.CylinderGeometry(14, 19, 126, 6), towerGlassMat);
    pBase.position.y = 63;
    const pDeck = new THREE.Mesh(new THREE.CylinderGeometry(20, 16, 14, 12), darkSteelMat);
    pDeck.position.y = 132;
    const pDeckGlow = new THREE.Mesh(new THREE.TorusGeometry(19.6, 0.55, 8, 32), goldNeon);
    pDeckGlow.rotation.x = Math.PI / 2;
    pDeckGlow.position.y = 133;
    const pDeckGlass = new THREE.Mesh(new THREE.CylinderGeometry(18.6, 18.6, 7.5, 12), skyGlassMat);
    pDeckGlass.position.y = 132;
    const pCrown = new THREE.Mesh(new THREE.CylinderGeometry(3.5, 11, 36, 6), towerGlassMat);
    pCrown.position.y = 157;
    const pSpire = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.9, 32, 6), darkSteelMat);
    pSpire.position.y = 191;
    const pRing = new THREE.Mesh(new THREE.TorusGeometry(23, 0.42, 8, 36), holoMag);
    pRing.rotation.x = Math.PI / 2 + 0.18;
    pRing.position.y = 142;
    this.landmarkRings.push(pRing);
    prismGroup.add(pBase, pDeck, pDeckGlow, pDeckGlass, pCrown, pSpire, pRing);
    this.group.add(prismGroup);
    this.addBuildingBox(px, pz, 36, 36, 175, 0);

    // 4. DOWNTOWN NEON BOULEVARD CURB RAILS along main central avenues (1 instanced draw call!)
    const SEG_LEN = PITCH - ROAD_HALF * 2 - 4;
    const railSpots: { x: number; z: number; alongX: boolean; col: number }[] = [];
    for (const k of [-1, 0, 1]) {
      for (let m = -5; m < 5; m++) {
        const segMid = (m + 0.5) * PITCH;
        const c = k * PITCH;
        const colIdx = (Math.abs(k + m) % 2); // alternates electric cyan & hot magenta
        for (const s of [-1, 1]) {
          railSpots.push({ x: segMid, z: c + s * (ROAD_HALF + 0.22), alongX: true, col: colIdx });
          railSpots.push({ x: c + s * (ROAD_HALF + 0.22), z: segMid, alongX: false, col: 1 - colIdx });
        }
      }
    }
    if (railSpots.length > 0) {
      const rGeo = new THREE.BoxGeometry(0.14, 0.12, SEG_LEN);
      const rInst = new THREE.InstancedMesh(rGeo, new THREE.MeshBasicMaterial({ color: 0xffffff }), railSpots.length);
      const m4 = new THREE.Matrix4();
      const q = new THREE.Quaternion();
      const v = new THREE.Vector3();
      const sc = new THREE.Vector3(1, 1, 1);
      const up = new THREE.Vector3(0, 1, 0);
      const cCyan = new THREE.Color(0.18, 0.94, 1.12);
      const cMag = new THREE.Color(1.08, 0.24, 0.88);
      for (let i = 0; i < railSpots.length; i++) {
        const rs = railSpots[i];
        q.setFromAxisAngle(up, rs.alongX ? Math.PI / 2 : 0);
        m4.compose(v.set(rs.x, 0.31, rs.z), q, sc);
        rInst.setMatrixAt(i, m4);
        rInst.setColorAt(i, rs.col === 0 ? cCyan : cMag);
      }
      rInst.instanceMatrix.needsUpdate = true;
      if (rInst.instanceColor) rInst.instanceColor.needsUpdate = true;
      rInst.frustumCulled = false;
      this.group.add(rInst);
    }
  }

  // ------------------------------------------------------------------
  // BIOME 2: EMERALD JUNGLE (dense curved palms, tall canopy trees, ferns, boulders)
  // ------------------------------------------------------------------
  private buildJungle(): void {
    const palms: { x: number; z: number; s: number; rot: number }[] = [];
    const canopies: { x: number; z: number; s: number; rot: number }[] = [];
    const bushes: { x: number; z: number; s: number; rot: number }[] = [];
    const rocks: { x: number; z: number; sx: number; sy: number; sz: number; rot: number }[] = [];

    const halfInner = (PITCH - ROAD_HALF * 2) * 0.5 - 3.5; // ~32m inside each block

    for (let k = -LINES_HALF; k < LINES_HALF; k++) {
      for (let m = -LINES_HALF; m < LINES_HALF; m++) {
        const bx = (k + 0.5) * PITCH;
        const bz = (m + 0.5) * PITCH;
        if (this.biomeAt(bx, bz) !== 'jungle') continue;

        // Place rich clusters of rainforest canopy trees, palms, bushes & boulders inside each block
        const treeCount = 7 + (Math.floor(hash01(k * 41 + m * 83) * 5));
        for (let t = 0; t < treeCount; t++) {
          const rx = (hash01(k * 101 + m * 37 + t * 13) - 0.5) * 2 * halfInner;
          const rz = (hash01(k * 59 + m * 127 + t * 19) - 0.5) * 2 * halfInner;
          const tx = bx + rx;
          const tz = bz + rz;
          // Keep Jungle River channel and elevated bridge corridors crisp & clear
          if (Math.abs(tx - this.jungleRiverX) < this.jungleRiverHalfW + 4.5) continue;
          if (this.isOnAnyBridgeCorridor(tx, tz, 7.5)) continue;

          const rot = hash01(tx * 0.31 + tz * 0.17) * Math.PI * 2;
          const isPalm = hash01(k * 17 + m * 23 + t * 7) < 0.48;
          if (isPalm) {
            palms.push({ x: tx, z: tz, s: 0.85 + hash01(tx + t) * 0.55, rot });
          } else {
            canopies.push({ x: tx, z: tz, s: 0.8 + hash01(tz + t * 3) * 0.65, rot });
          }
          // Compact trunk collider well inside the block
          if (Math.abs(rx) < halfInner - 3 && Math.abs(rz) < halfInner - 3) {
            this.staticHash.insert({
              x: tx, z: tz,
              aabb: { minX: tx - 1.0, maxX: tx + 1.0, minZ: tz - 1.0, maxZ: tz + 1.0 },
            }, 1.5);
          }
        }

        // Dense undergrowth ferns & mossy rocks
        for (let u = 0; u < 5; u++) {
          const ux = bx + (hash01(k * 71 + m * 19 + u * 29) - 0.5) * 2 * halfInner;
          const uz = bz + (hash01(k * 23 + m * 97 + u * 43) - 0.5) * 2 * halfInner;
          if (Math.abs(ux - this.jungleRiverX) < this.jungleRiverHalfW + 3) continue;
          if (this.isOnAnyBridgeCorridor(ux, uz, 6)) continue;
          if (u < 4) {
            bushes.push({ x: ux, z: uz, s: 0.8 + hash01(ux * 0.7) * 0.9, rot: hash01(uz) * Math.PI * 2 });
          } else {
            rocks.push({
              x: ux, z: uz,
              sx: 1.5 + hash01(ux) * 2.2, sy: 0.9 + hash01(uz) * 1.4, sz: 1.5 + hash01(ux + uz) * 2.0,
              rot: hash01(ux * 3) * Math.PI * 2,
            });
          }
        }
      }
    }

    const m4 = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const v = new THREE.Vector3();
    const sc = new THREE.Vector3();
    const col = new THREE.Color();
    const up = new THREE.Vector3(0, 1, 0);

    // 1. Curved Palm Trees (trunk + radial crown fronds)
    if (palms.length > 0) {
      const seg1 = new THREE.CylinderGeometry(0.32, 0.48, 4.2, 6);
      seg1.translate(0, 2.1, 0);
      const seg2 = new THREE.CylinderGeometry(0.24, 0.32, 4.4, 6);
      seg2.rotateZ(-0.12); seg2.translate(0.26, 6.2, 0);
      const seg3 = new THREE.CylinderGeometry(0.18, 0.24, 4.0, 6);
      seg3.rotateZ(-0.22); seg3.translate(0.95, 10.1, 0);
      const palmTrunkGeo = mergeGeometries([seg1, seg2, seg3])!;
      const palmTrunkMat = new THREE.MeshStandardMaterial({ color: 0x4c3a2b, metalness: 0.05, roughness: 0.92 });
      const palmTrunks = new THREE.InstancedMesh(palmTrunkGeo, palmTrunkMat, palms.length);

      const frondParts: THREE.BufferGeometry[] = [];
      for (let f = 0; f < 6; f++) {
        const ang = (f / 6) * Math.PI * 2;
        const blade = new THREE.BoxGeometry(0.78, 0.12, 4.8);
        blade.rotateX(0.32);
        blade.translate(0, -0.45, 2.25);
        blade.rotateY(ang);
        blade.translate(1.38, 12.0, 0);
        frondParts.push(blade);
      }
      const palmCrownGeo = mergeGeometries(frondParts)!;
      const palmCrownMat = new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 0.05, roughness: 0.84 });
      const palmCrowns = new THREE.InstancedMesh(palmCrownGeo, palmCrownMat, palms.length);

      for (let i = 0; i < palms.length; i++) {
        const p = palms[i];
        q.setFromAxisAngle(up, p.rot);
        sc.set(p.s, p.s, p.s);
        m4.compose(v.set(p.x, 0, p.z), q, sc);
        palmTrunks.setMatrixAt(i, m4);
        palmCrowns.setMatrixAt(i, m4);
        const shade = 0.72 + hash01(i * 4.3) * 0.45;
        palmCrowns.setColorAt(i, col.setRGB(0.12 * shade, 0.36 * shade, 0.19 * shade));
      }
      palmTrunks.instanceMatrix.needsUpdate = true;
      palmCrowns.instanceMatrix.needsUpdate = true;
      if (palmCrowns.instanceColor) palmCrowns.instanceColor.needsUpdate = true;
      palmTrunks.frustumCulled = palmCrowns.frustumCulled = false;
      this.group.add(palmTrunks, palmCrowns);
    }

    // 2. Tall Rainforest Canopy Trees (thick trunks + multi-lobe emerald crowns)
    if (canopies.length > 0) {
      const trunkGeo = new THREE.CylinderGeometry(0.38, 0.76, 8.8, 6);
      trunkGeo.translate(0, 4.4, 0);
      const trunkMat = new THREE.MeshStandardMaterial({ color: 0x3b2d22, metalness: 0.04, roughness: 0.94 });
      const trunks = new THREE.InstancedMesh(trunkGeo, trunkMat, canopies.length);

      const d1 = new THREE.DodecahedronGeometry(3.8, 0); d1.translate(0, 10.0, 0);
      const d2 = new THREE.DodecahedronGeometry(2.8, 0); d2.translate(2.0, 9.2, 1.2);
      const d3 = new THREE.DodecahedronGeometry(2.7, 0); d3.translate(-1.8, 9.4, -1.4);
      const d4 = new THREE.DodecahedronGeometry(2.4, 0); d4.translate(0.2, 12.6, -0.3);
      const crownGeo = mergeGeometries([d1, d2, d3, d4])!;
      const crownMat = new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 0.05, roughness: 0.88, envMapIntensity: 0.3 });
      const crowns = new THREE.InstancedMesh(crownGeo, crownMat, canopies.length);

      for (let i = 0; i < canopies.length; i++) {
        const c = canopies[i];
        q.setFromAxisAngle(up, c.rot);
        sc.set(c.s, c.s * 1.08, c.s);
        m4.compose(v.set(c.x, 0, c.z), q, sc);
        trunks.setMatrixAt(i, m4);
        crowns.setMatrixAt(i, m4);
        const sh = 0.68 + hash01(i * 7.1) * 0.48;
        crowns.setColorAt(i, col.setRGB(0.09 * sh, 0.31 * sh, 0.16 * sh));
      }
      trunks.instanceMatrix.needsUpdate = true;
      crowns.instanceMatrix.needsUpdate = true;
      if (crowns.instanceColor) crowns.instanceColor.needsUpdate = true;
      trunks.frustumCulled = crowns.frustumCulled = false;
      this.group.add(trunks, crowns);
    }

    // 3. Jungle Undergrowth Bushes & Mossy Boulders
    if (bushes.length > 0) {
      const bushGeo = new THREE.DodecahedronGeometry(1.75, 0);
      bushGeo.scale(1.25, 0.68, 1.25);
      bushGeo.translate(0, 0.72, 0);
      const bushMesh = new THREE.InstancedMesh(bushGeo, new THREE.MeshStandardMaterial({
        color: 0x164226, metalness: 0.04, roughness: 0.92,
      }), bushes.length);
      for (let i = 0; i < bushes.length; i++) {
        const b = bushes[i];
        q.setFromAxisAngle(up, b.rot);
        m4.compose(v.set(b.x, 0, b.z), q, sc.set(b.s, b.s, b.s));
        bushMesh.setMatrixAt(i, m4);
      }
      bushMesh.instanceMatrix.needsUpdate = true;
      bushMesh.frustumCulled = false;
      this.group.add(bushMesh);
    }
    if (rocks.length > 0) {
      const rockGeo = new THREE.DodecahedronGeometry(1, 0);
      const rockMesh = new THREE.InstancedMesh(rockGeo, new THREE.MeshStandardMaterial({
        color: 0x303936, metalness: 0.1, roughness: 0.9,
      }), rocks.length);
      for (let i = 0; i < rocks.length; i++) {
        const r = rocks[i];
        q.setFromAxisAngle(up, r.rot);
        m4.compose(v.set(r.x, r.sy * 0.42, r.z), q, sc.set(r.sx, r.sy, r.sz));
        rockMesh.setMatrixAt(i, m4);
      }
      rockMesh.instanceMatrix.needsUpdate = true;
      rockMesh.frustumCulled = false;
      this.group.add(rockMesh);
    }
  }

  // ------------------------------------------------------------------
  // BIOME 3: SUBURBAN HOUSES & VILLAS (3D pitched gable roofs, cozy lit windows, yard trees)
  // ------------------------------------------------------------------
  private makeHouseWallTextures(): { map: THREE.CanvasTexture; emissiveMap: THREE.CanvasTexture } {
    const W = 256, H = 256;
    const acv = document.createElement('canvas'); acv.width = W; acv.height = H;
    const ag = acv.getContext('2d')!;
    const ecv = document.createElement('canvas'); ecv.width = W; ecv.height = H;
    const eg = ecv.getContext('2d')!;

    ag.fillStyle = '#c8beae';
    ag.fillRect(0, 0, W, H);
    eg.fillStyle = '#000000';
    eg.fillRect(0, 0, W, H);

    // horizontal siding planks
    ag.fillStyle = 'rgba(20,24,30,0.14)';
    for (let y = 0; y < H; y += 16) ag.fillRect(0, y, W, 2);

    // stone foundation strip at base
    ag.fillStyle = '#565c66';
    ag.fillRect(0, H - 30, W, 30);

    // 2 rows of cozy residential framed windows
    const cols = 3, rows = 2;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (r === 1 && c === 1) {
          // Warm front door + porch transom light
          const dx = 104, dy = 148;
          ag.fillStyle = '#4e3528';
          ag.fillRect(dx, dy, 48, 80);
          ag.fillStyle = '#ffdf9e';
          ag.fillRect(dx + 8, dy + 8, 32, 16);
          eg.fillStyle = '#f5c268';
          eg.fillRect(dx + 8, dy + 8, 32, 16);
          continue;
        }
        const wx = 24 + c * 82;
        const wy = 32 + r * 114;
        ag.fillStyle = '#323844';
        ag.fillRect(wx - 4, wy - 4, 52, 56);
        const lit = (r + c) % 2 === 0 || c === 2;
        const paneCol = lit ? '#f6cf84' : '#263447';
        ag.fillStyle = paneCol;
        ag.fillRect(wx, wy, 44, 48);
        if (lit) {
          eg.fillStyle = '#f2be64';
          eg.fillRect(wx, wy, 44, 48);
        }
        // window muntin crossbars
        ag.fillStyle = '#323844';
        ag.fillRect(wx + 20, wy, 4, 48);
        ag.fillRect(wx, wy + 22, 44, 4);
        eg.fillStyle = '#000000';
        eg.fillRect(wx + 20, wy, 4, 48);
        eg.fillRect(wx, wy + 22, 44, 4);
      }
    }

    const map = new THREE.CanvasTexture(acv);
    map.colorSpace = THREE.SRGBColorSpace;
    const emissiveMap = new THREE.CanvasTexture(ecv);
    emissiveMap.colorSpace = THREE.SRGBColorSpace;
    return { map, emissiveMap };
  }

  private buildSuburbanHouses(): void {
    interface HouseDef { x: number; z: number; w: number; h: number; d: number; rot: number; wallTint: number; roofTint: number; }
    const houses: HouseDef[] = [];
    const yardTrees: { x: number; z: number; s: number }[] = [];

    const WALL_PAINTS = [0x8c857b, 0x768594, 0x998672, 0x6f7c72, 0x8f796e, 0xa29b8e];
    const ROOF_PAINTS = [0x6e362c, 0x36404f, 0x4f3d32, 0x2c333f, 0x5c3e32];

    for (let k = -LINES_HALF; k < LINES_HALF; k++) {
      for (let m = -LINES_HALF; m < LINES_HALF; m++) {
        const bx = (k + 0.5) * PITCH;
        const bz = (m + 0.5) * PITCH;
        if (this.biomeAt(bx, bz) !== 'suburbs') continue;

        // 4 residential home lots per block (quadrants facing the wide streets!)
        const lots: [number, number][] = [[-1, -1], [1, -1], [-1, 1], [1, 1]];
        for (let i = 0; i < lots.length; i++) {
          const [qx, qz] = lots[i];
          const seed = hash01(k * 73 + m * 41 + i * 19);
          if (seed < 0.08) continue; // occasional grassy park corner
          const hx = bx + qx * 16.5 + (hash01(k + i * 7) - 0.5) * 3.5;
          const hz = bz + qz * 16.5 + (hash01(m + i * 11) - 0.5) * 3.5;
          const w = 11.5 + hash01(k * 13 + i) * 5.5;
          const d = 10.0 + hash01(m * 17 + i) * 4.5;
          const h = 5.4 + (hash01(k * 29 + m * 31 + i) < 0.45 ? 3.2 : 0.8); // 1-story & 2-story villas
          const rot = ((k + m + i) & 1) === 0 ? 0 : Math.PI / 2;
          houses.push({
            x: hx, z: hz, w, h, d, rot,
            wallTint: WALL_PAINTS[Math.floor(hash01(k * 5 + m * 9 + i) * WALL_PAINTS.length)],
            roofTint: ROOF_PAINTS[Math.floor(hash01(k * 11 + m * 3 + i * 2) * ROOF_PAINTS.length)],
          });
          const hw = rot === 0 ? w * 0.5 : d * 0.5;
          const hd = rot === 0 ? d * 0.5 : w * 0.5;
          this.staticHash.insert({
            x: hx, z: hz,
            aabb: { minX: hx - hw, maxX: hx + hw, minZ: hz - hd, maxZ: hz + hd },
          }, Math.hypot(hw, hd));

          // Front yard ornamental tree
          yardTrees.push({
            x: hx + qx * (hw + 3.2),
            z: hz + qz * (hd + 2.8),
            s: 0.75 + hash01(hx * 0.1 + hz * 0.1) * 0.45,
          });
        }
      }
    }

    if (houses.length === 0) return;

    const { map, emissiveMap } = this.makeHouseWallTextures();
    const wallMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map,
      emissiveMap,
      emissive: 0xffd28a,
      emissiveIntensity: 0.78,
      metalness: 0.08,
      roughness: 0.82,
    });
    const wallGeo = new THREE.BoxGeometry(1, 1, 1);
    const wallsInst = new THREE.InstancedMesh(wallGeo, wallMat, houses.length);

    // 3D Triangular Pitched Gable Roof with beveled overhanging eaves!
    const roofShape = new THREE.Shape();
    roofShape.moveTo(-0.57, 0);
    roofShape.lineTo(0.57, 0);
    roofShape.lineTo(0, 0.48);
    roofShape.closePath();
    const roofGeo = new THREE.ExtrudeGeometry(roofShape, {
      depth: 1.10, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 1,
    });
    roofGeo.translate(0, 0, -0.55);
    const roofMat = new THREE.MeshStandardMaterial({
      color: 0xffffff, metalness: 0.12, roughness: 0.84,
    });
    const roofsInst = new THREE.InstancedMesh(roofGeo, roofMat, houses.length);

    // Brick Chimneys
    const chimGeo = new THREE.BoxGeometry(0.95, 2.6, 0.95);
    const chimInst = new THREE.InstancedMesh(chimGeo, new THREE.MeshStandardMaterial({
      color: 0x5c362e, metalness: 0.06, roughness: 0.9,
    }), houses.length);

    const m4 = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const v = new THREE.Vector3();
    const sc = new THREE.Vector3();
    const c = new THREE.Color();
    const up = new THREE.Vector3(0, 1, 0);

    for (let i = 0; i < houses.length; i++) {
      const hs = houses[i];
      q.setFromAxisAngle(up, hs.rot);
      m4.compose(v.set(hs.x, hs.h * 0.5, hs.z), q, sc.set(hs.w, hs.h, hs.d));
      wallsInst.setMatrixAt(i, m4);
      wallsInst.setColorAt(i, c.setHex(hs.wallTint));

      const roofH = hs.w * 0.54;
      m4.compose(v.set(hs.x, hs.h - 0.12, hs.z), q, sc.set(hs.w, roofH, hs.d));
      roofsInst.setMatrixAt(i, m4);
      roofsInst.setColorAt(i, c.setHex(hs.roofTint));

      const cxOff = Math.cos(hs.rot) * (hs.w * 0.24);
      const czOff = -Math.sin(hs.rot) * (hs.w * 0.24);
      m4.compose(v.set(hs.x + cxOff, hs.h + roofH * 0.34, hs.z + czOff), q, sc.set(1, 1, 1));
      chimInst.setMatrixAt(i, m4);
    }

    for (const inst of [wallsInst, roofsInst, chimInst]) {
      inst.instanceMatrix.needsUpdate = true;
      inst.frustumCulled = false;
      this.group.add(inst);
    }
    if (wallsInst.instanceColor) wallsInst.instanceColor.needsUpdate = true;
    if (roofsInst.instanceColor) roofsInst.instanceColor.needsUpdate = true;

    // Suburban Front-Yard Trees
    if (yardTrees.length > 0) {
      const trGeo = new THREE.CylinderGeometry(0.18, 0.28, 2.8, 6);
      trGeo.translate(0, 1.4, 0);
      const trMesh = new THREE.InstancedMesh(trGeo, new THREE.MeshStandardMaterial({ color: 0x42342a, roughness: 0.9 }), yardTrees.length);
      const crGeo = new THREE.DodecahedronGeometry(1.85, 0);
      crGeo.translate(0, 3.6, 0);
      const crMesh = new THREE.InstancedMesh(crGeo, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.88 }), yardTrees.length);
      for (let i = 0; i < yardTrees.length; i++) {
        const yt = yardTrees[i];
        q.setFromAxisAngle(up, hash01(i * 6.3) * Math.PI * 2);
        m4.compose(v.set(yt.x, 0, yt.z), q, sc.set(yt.s, yt.s, yt.s));
        trMesh.setMatrixAt(i, m4);
        crMesh.setMatrixAt(i, m4);
        const sh = 0.78 + hash01(i * 11.7) * 0.38;
        crMesh.setColorAt(i, c.setRGB(0.14 * sh, 0.33 * sh, 0.19 * sh));
      }
      trMesh.instanceMatrix.needsUpdate = true;
      crMesh.instanceMatrix.needsUpdate = true;
      if (crMesh.instanceColor) crMesh.instanceColor.needsUpdate = true;
      trMesh.frustumCulled = crMesh.frustumCulled = false;
      this.group.add(trMesh, crMesh);
    }
  }

  // ------------------------------------------------------------------
  // BIOME 4: COASTAL HARBOR WATERFRONT (Shipping Containers, Gantry Cranes, Lighthouse)
  // ------------------------------------------------------------------
  private buildWaterfront(): void {
    const containers: { x: number; y: number; z: number; rot: number; col: number }[] = [];
    const cranes: { x: number; z: number; rot: number }[] = [];
    const CONTAINER_COLS = [0x8c2f2f, 0x264b78, 0x996d28, 0x226058, 0x424d5c, 0x733a28];

    for (let k = -LINES_HALF; k < LINES_HALF; k++) {
      for (let m = -LINES_HALF; m < LINES_HALF; m++) {
        const bx = (k + 0.5) * PITCH;
        const bz = (m + 0.5) * PITCH;
        if (this.biomeAt(bx, bz) !== 'waterfront') continue;
        if (bz < this.harborWaterZ) continue; // open ocean causeway blocks

        // Place towering Gantry Cranes along the waterline border blocks
        if (m === -13 && Math.abs(k) % 2 === 0) {
          cranes.push({ x: bx, z: bz, rot: 0 });
        }

        // Shipping container rows
        const alongX = ((k + m) & 1) === 0;
        const rot = alongX ? 0 : Math.PI / 2;
        for (let row = -1; row <= 1; row++) {
          for (let colIdx = -1; colIdx <= 1; colIdx++) {
            if (hash01(k * 31 + m * 67 + row * 7 + colIdx * 13) < 0.25) continue;
            const cx = bx + (alongX ? colIdx * 15 : row * 12);
            const cz = bz + (alongX ? row * 12 : colIdx * 15);
            const stackH = 1 + Math.floor(hash01(cx * 0.1 + cz * 0.2) * 3);
            for (let lv = 0; lv < stackH; lv++) {
              containers.push({
                x: cx, y: 1.65 + lv * 3.3, z: cz, rot,
                col: CONTAINER_COLS[Math.floor(hash01(cx + cz + lv * 17) * CONTAINER_COLS.length)],
              });
            }
            const hw = alongX ? 6.0 : 1.7;
            const hd = alongX ? 1.7 : 6.0;
            this.staticHash.insert({
              x: cx, z: cz,
              aabb: { minX: cx - hw, maxX: cx + hw, minZ: cz - hd, maxZ: cz + hd },
            }, Math.hypot(hw, hd));
          }
        }
      }
    }

    const m4 = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const v = new THREE.Vector3();
    const sc = new THREE.Vector3(1, 1, 1);
    const c = new THREE.Color();
    const up = new THREE.Vector3(0, 1, 0);

    if (containers.length > 0) {
      const cGeo = new THREE.BoxGeometry(11.6, 3.2, 3.1);
      const cMesh = new THREE.InstancedMesh(cGeo, new THREE.MeshStandardMaterial({
        color: 0xffffff, metalness: 0.45, roughness: 0.58,
      }), containers.length);
      for (let i = 0; i < containers.length; i++) {
        const ct = containers[i];
        q.setFromAxisAngle(up, ct.rot);
        m4.compose(v.set(ct.x, ct.y, ct.z), q, sc);
        cMesh.setMatrixAt(i, m4);
        cMesh.setColorAt(i, c.setHex(ct.col));
      }
      cMesh.instanceMatrix.needsUpdate = true;
      if (cMesh.instanceColor) cMesh.instanceColor.needsUpdate = true;
      cMesh.frustumCulled = false;
      this.group.add(cMesh);
    }

    // Harbor Gantry Cranes (tall red/ochre steel A-frames spanning dockyards)
    if (cranes.length > 0) {
      const leg1 = new THREE.BoxGeometry(1.6, 32, 1.6); leg1.translate(-12, 16, -6);
      const leg2 = new THREE.BoxGeometry(1.6, 32, 1.6); leg2.translate(12, 16, -6);
      const leg3 = new THREE.BoxGeometry(1.6, 32, 1.6); leg3.translate(-12, 16, 6);
      const leg4 = new THREE.BoxGeometry(1.6, 32, 1.6); leg4.translate(12, 16, 6);
      const boom = new THREE.BoxGeometry(36, 2.2, 4.2); boom.translate(0, 32, -8);
      const craneGeo = mergeGeometries([leg1, leg2, leg3, leg4, boom])!;
      const craneMesh = new THREE.InstancedMesh(craneGeo, new THREE.MeshStandardMaterial({
        color: 0x8f382e, metalness: 0.55, roughness: 0.48,
      }), cranes.length);
      for (let i = 0; i < cranes.length; i++) {
        q.setFromAxisAngle(up, cranes[i].rot);
        m4.compose(v.set(cranes[i].x, 0, cranes[i].z), q, sc);
        craneMesh.setMatrixAt(i, m4);
      }
      craneMesh.instanceMatrix.needsUpdate = true;
      craneMesh.frustumCulled = false;
      this.group.add(craneMesh);
    }

    // Iconic Coastal Lighthouse perched on the northern ocean pier!
    const lx = 0.5 * PITCH;
    const lz = -13.5 * PITCH;
    const lhBase = new THREE.Mesh(
      new THREE.CylinderGeometry(3.8, 5.4, 38, 14),
      new THREE.MeshStandardMaterial({ color: 0xd6dee8, metalness: 0.15, roughness: 0.65 })
    );
    lhBase.position.set(lx, 19, lz);
    const lhBand = new THREE.Mesh(
      new THREE.CylinderGeometry(4.25, 4.65, 10, 14),
      new THREE.MeshStandardMaterial({ color: 0xa82e34, metalness: 0.15, roughness: 0.6 })
    );
    lhBand.position.set(lx, 22, lz);
    const lhLantern = new THREE.Mesh(
      new THREE.CylinderGeometry(2.8, 2.8, 4.2, 12),
      new THREE.MeshBasicMaterial({ color: 0xffdf96 })
    );
    lhLantern.position.set(lx, 40, lz);
    const lhCap = new THREE.Mesh(
      new THREE.ConeGeometry(3.5, 4.5, 12),
      new THREE.MeshStandardMaterial({ color: 0x222a38, metalness: 0.6, roughness: 0.4 })
    );
    lhCap.position.set(lx, 44.2, lz);
    this.group.add(lhBase, lhBand, lhLantern, lhCap);
    this.staticHash.insert({
      x: lx, z: lz,
      aabb: { minX: lx - 5.5, maxX: lx + 5.5, minZ: lz - 5.5, maxZ: lz + 5.5 },
    }, 6.5);

    // Twin Rotating Volumetric Coastal Lighthouse Searchlight Beams sweeping over the harbor ocean!
    const beamGroup = new THREE.Group();
    beamGroup.position.set(lx, 40.2, lz);
    const beamMat = new THREE.MeshBasicMaterial({
      color: 0xffe49e, transparent: true, opacity: 0.13,
      blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
    });
    for (const dir of [-1, 1]) {
      const cone = new THREE.Mesh(new THREE.ConeGeometry(16, 175, 16, 1, true), beamMat);
      cone.rotation.x = dir > 0 ? -Math.PI / 2 : Math.PI / 2;
      cone.position.z = dir * 88;
      beamGroup.add(cone);
    }
    this.lighthouseBeam = beamGroup;
    this.group.add(beamGroup);

    // Illuminated Ocean Container Freighter Ship moored cleanly in ocean block (-3.5*PITCH, -14.5*PITCH)
    const shipGroup = new THREE.Group();
    const sx = -3.5 * PITCH, sz = -14.5 * PITCH;
    shipGroup.position.set(sx, 0, sz);
    const hullLower = new THREE.Mesh(
      new THREE.BoxGeometry(58, 3.8, 15.5),
      new THREE.MeshStandardMaterial({ color: 0x7c2624, metalness: 0.35, roughness: 0.6 })
    );
    hullLower.position.y = 1.9;
    const hullUpper = new THREE.Mesh(
      new THREE.BoxGeometry(60, 4.2, 16.0),
      new THREE.MeshStandardMaterial({ color: 0x1b2638, metalness: 0.45, roughness: 0.48 })
    );
    hullUpper.position.y = 5.8;
    const prow = new THREE.Mesh(
      new THREE.ConeGeometry(8.6, 12, 4),
      new THREE.MeshStandardMaterial({ color: 0x1b2638, metalness: 0.45, roughness: 0.48 })
    );
    prow.rotation.z = -Math.PI / 2;
    prow.rotation.x = Math.PI / 4;
    prow.position.set(34.5, 4.6, 0);
    const bridgeTower = new THREE.Mesh(
      new THREE.BoxGeometry(11, 16, 13.5),
      new THREE.MeshStandardMaterial({ color: 0xd8e2ee, metalness: 0.25, roughness: 0.55 })
    );
    bridgeTower.position.set(-21, 15.8, 0);
    const bridgeWin = new THREE.Mesh(
      new THREE.BoxGeometry(11.3, 2.2, 11.8),
      new THREE.MeshBasicMaterial({ color: 0x76e8ff })
    );
    bridgeWin.position.set(-21, 21.2, 0);
    const funnel = new THREE.Mesh(
      new THREE.BoxGeometry(4.2, 7.5, 4.8),
      new THREE.MeshStandardMaterial({ color: 0xc4482a, metalness: 0.3, roughness: 0.55 })
    );
    funnel.position.set(-23, 26.8, 0);
    const mastGlow = new THREE.Mesh(new THREE.SphereGeometry(0.7, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffd268 }));
    mastGlow.position.set(-21, 31.8, 0);
    shipGroup.add(hullLower, hullUpper, prow, bridgeTower, bridgeWin, funnel, mastGlow);

    // Deck cargo container stacks on the freighter
    const deckCols = [0x9c3232, 0x2a5c94, 0xc28a2e, 0x267468];
    for (let r = 0; r < 3; r++) {
      for (let colI = -1; colI <= 1; colI++) {
        for (let lv = 0; lv < 2; lv++) {
          const box = new THREE.Mesh(
            new THREE.BoxGeometry(10.5, 3.0, 3.4),
            new THREE.MeshStandardMaterial({ color: deckCols[(r + colI + lv + 4) % deckCols.length], metalness: 0.4, roughness: 0.55 })
          );
          box.position.set(-6 + r * 12, 9.4 + lv * 3.1, colI * 4.1);
          shipGroup.add(box);
        }
      }
    }
    this.group.add(shipGroup);

    // Sleek Illuminated Mega-Yacht moored cleanly in ocean block (+3.5*PITCH, -14.5*PITCH)
    const yacht = new THREE.Group();
    yacht.position.set(3.5 * PITCH, 0, -14.5 * PITCH);
    const yWhite = new THREE.MeshStandardMaterial({ color: 0xeaf0f8, metalness: 0.45, roughness: 0.25 });
    const yGlass = new THREE.MeshStandardMaterial({ color: 0x162436, metalness: 0.85, roughness: 0.14 });
    const yHull = new THREE.Mesh(new THREE.BoxGeometry(36, 3.8, 9.6), yWhite);
    yHull.position.y = 1.9;
    const yDeck1 = new THREE.Mesh(new THREE.BoxGeometry(26, 3.2, 8.2), yWhite);
    yDeck1.position.set(-2, 5.2, 0);
    const yDeck2 = new THREE.Mesh(new THREE.BoxGeometry(16, 2.8, 6.6), yWhite);
    yDeck2.position.set(-4, 8.0, 0);
    const ySalon = new THREE.Mesh(new THREE.BoxGeometry(24, 1.5, 8.4), yGlass);
    ySalon.position.set(-2, 5.3, 0);
    const yGlow = new THREE.Mesh(new THREE.BoxGeometry(34, 0.36, 9.9), new THREE.MeshBasicMaterial({ color: 0x26e8ff }));
    yGlow.position.y = 0.55;
    const yWarm = new THREE.Mesh(new THREE.BoxGeometry(14, 0.35, 6.8), new THREE.MeshBasicMaterial({ color: 0xffd27a }));
    yWarm.position.set(-4, 6.85, 0);
    yacht.add(yHull, yDeck1, yDeck2, ySalon, yGlow, yWarm);
    this.group.add(yacht);

    // Coastal Ocean Suspension Causeway Arch framing central north ocean road (x=0, z=-13.5*PITCH)
    const archZ = -13.5 * PITCH;
    const archOffX = ROAD_HALF + 2.6;
    const archMat = new THREE.MeshStandardMaterial({ color: 0xd4dfee, metalness: 0.55, roughness: 0.35 });
    const archCyan = new THREE.MeshBasicMaterial({ color: 0x32e8ff });
    const archCable = new THREE.MeshBasicMaterial({ color: 0x8cc8e8 });
    for (const side of [-1, 1]) {
      const px = side * archOffX;
      const pylon = new THREE.Mesh(new THREE.BoxGeometry(2.4, 38, 2.4), archMat);
      pylon.position.set(px, 19, archZ);
      this.group.add(pylon);
      const beacon = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.2, 1.4), archCyan);
      beacon.position.set(px, 38.6, archZ);
      this.group.add(beacon);
      this.staticHash.insert({
        x: px, z: archZ,
        aabb: { minX: px - 1.4, maxX: px + 1.4, minZ: archZ - 1.4, maxZ: archZ + 1.4 },
      }, 2.2);

      // Fanning suspension cables along the causeway edge
      for (const dir of [-1, 1]) {
        for (const span of [24, 48, 72]) {
          const cDz = span * dir;
          const cDy = -34;
          const cLen = Math.hypot(cDz, cDy);
          const cAng = Math.atan2(cDy, cDz);
          const cable = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, cLen), archCable);
          cable.position.set(px, 36 + cDy * 0.5, archZ + cDz * 0.5);
          cable.rotation.x = -cAng;
          this.group.add(cable);
        }
      }
    }
    const archSpan = new THREE.Mesh(new THREE.BoxGeometry(archOffX * 2 + 2.6, 2.2, 2.2), archMat);
    archSpan.position.set(0, 34, archZ);
    const archGlow = new THREE.Mesh(new THREE.BoxGeometry(archOffX * 2 + 1.8, 0.48, 2.5), archCyan);
    archGlow.position.set(0, 32.6, archZ);
    this.group.add(archSpan, archGlow);
  }

  // ------------------------------------------------------------------
  // BIOME 5: INDUSTRIAL CANYON & MEGA STUNT YARD (Warehouses, Silver Fuel Silos, Open Stunt Arenas)
  // ------------------------------------------------------------------
  private buildIndustrial(): void {
    const warehouses: { x: number; z: number; w: number; h: number; d: number }[] = [];
    const silos: { x: number; z: number; r: number; h: number }[] = [];

    for (let k = -LINES_HALF; k < LINES_HALF; k++) {
      for (let m = -LINES_HALF; m < LINES_HALF; m++) {
        const bx = (k + 0.5) * PITCH;
        const bz = (m + 0.5) * PITCH;
        if (this.biomeAt(bx, bz) !== 'industrial') continue;

        // Leave central stunt canyon blocks completely open for giant Mega Kickers!
        if (Math.abs(k) <= 2 && m >= 6 && m <= 10) continue;

        const kind = hash01(k * 43 + m * 89);
        if (kind < 0.42) {
          // Industrial twin/triple fuel silos & chemical tanks
          const cnt = 2 + Math.floor(hash01(k + m * 7) * 2);
          for (let s = 0; s < cnt; s++) {
            const sx = bx + (s - (cnt - 1) * 0.5) * 16;
            const sz = bz + (hash01(k * 7 + s * 13) - 0.5) * 14;
            const r = 5.4 + hash01(sx + sz) * 2.4;
            const h = 16 + hash01(sx * 2 + s) * 14;
            silos.push({ x: sx, z: sz, r, h });
            this.staticHash.insert({
              x: sx, z: sz,
              aabb: { minX: sx - r, maxX: sx + r, minZ: sz - r, maxZ: sz + r },
            }, r * 1.2);
          }
        } else {
          // Wide corrugated steel warehouse
          const w = 26 + hash01(k * 19 + m) * 22;
          const d = 18 + hash01(m * 23 + k) * 18;
          const h = 11 + hash01(k * 7 + m * 11) * 8;
          warehouses.push({ x: bx, z: bz, w, h, d });
          this.staticHash.insert({
            x: bx, z: bz,
            aabb: { minX: bx - w * 0.5, maxX: bx + w * 0.5, minZ: bz - d * 0.5, maxZ: bz + d * 0.5 },
          }, Math.hypot(w, d) * 0.5);
        }
      }
    }

    const m4 = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const v = new THREE.Vector3();
    const sc = new THREE.Vector3();

    if (warehouses.length > 0) {
      const wMat = new THREE.MeshStandardMaterial({
        color: 0x2b3240, metalness: 0.48, roughness: 0.58, envMapIntensity: 0.6,
      });
      const wInst = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), wMat, warehouses.length);
      const stripeInst = new THREE.InstancedMesh(
        new THREE.BoxGeometry(1, 0.55, 1),
        new THREE.MeshBasicMaterial({ color: 0xe6983e }),
        warehouses.length
      );
      for (let i = 0; i < warehouses.length; i++) {
        const wh = warehouses[i];
        m4.compose(v.set(wh.x, wh.h * 0.5, wh.z), q, sc.set(wh.w, wh.h, wh.d));
        wInst.setMatrixAt(i, m4);
        m4.compose(v.set(wh.x, wh.h - 0.8, wh.z), q, sc.set(wh.w + 0.16, 1, wh.d + 0.16));
        stripeInst.setMatrixAt(i, m4);
      }
      wInst.instanceMatrix.needsUpdate = true;
      stripeInst.instanceMatrix.needsUpdate = true;
      wInst.frustumCulled = stripeInst.frustumCulled = false;
      this.group.add(wInst, stripeInst);
    }

    if (silos.length > 0) {
      const sGeo = new THREE.CylinderGeometry(1, 1, 1, 14);
      const sMesh = new THREE.InstancedMesh(sGeo, new THREE.MeshStandardMaterial({
        color: 0x6f7c8e, metalness: 0.72, roughness: 0.34, envMapIntensity: 1.0,
      }), silos.length);
      const bandMesh = new THREE.InstancedMesh(
        new THREE.CylinderGeometry(1.03, 1.03, 0.9, 14),
        new THREE.MeshBasicMaterial({ color: 0xd95638 }),
        silos.length
      );
      for (let i = 0; i < silos.length; i++) {
        const sl = silos[i];
        m4.compose(v.set(sl.x, sl.h * 0.5, sl.z), q, sc.set(sl.r, sl.h, sl.r));
        sMesh.setMatrixAt(i, m4);
        m4.compose(v.set(sl.x, sl.h * 0.82, sl.z), q, sc.set(sl.r, 1, sl.r));
        bandMesh.setMatrixAt(i, m4);
      }
      sMesh.instanceMatrix.needsUpdate = true;
      bandMesh.instanceMatrix.needsUpdate = true;
      sMesh.frustumCulled = bandMesh.frustumCulled = false;
      this.group.add(sMesh, bandMesh);
    }
  }

  // ------------------------------------------------------------------
  // Sidewalks (textured concrete paver quads) + granite curbs (instanced).
  // ------------------------------------------------------------------
  private buildSidewalks(): void {
    const pos: number[] = [];
    const uvs: number[] = [];
    const quadStrip = (x0: number, z0: number, x1: number, z1: number, y: number) => {
      pos.push(
        x0, y, z0, x1, y, z0, x1, y, z1,
        x0, y, z0, x1, y, z1, x0, y, z1,
      );
      uvs.push(
        x0 / 6, z0 / 6, x1 / 6, z0 / 6, x1 / 6, z1 / 6,
        x0 / 6, z0 / 6, x1 / 6, z1 / 6, x0 / 6, z1 / 6,
      );
    };
    const SW = 3.4; // sidewalk width
    for (let k = -LINES_HALF; k <= LINES_HALF; k++) {
      const c = k * PITCH;
      if (c < this.harborWaterZ) continue;
      for (const s of [-1, 1]) {
        quadStrip(-EXTENT, c + s * (ROAD_HALF + 0.02), 520, c + s * (ROAD_HALF + SW), 0.024);
      }
      if (c <= 520) {
        for (const s of [-1, 1]) {
          quadStrip(c + s * (ROAD_HALF + 0.02), this.harborWaterZ, c + s * (ROAD_HALF + SW), EXTENT, 0.031);
        }
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.computeVertexNormals();
    const swTex = this.makeSidewalkTexture();
    const mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({
      color: 0xd8dfe8, map: swTex, metalness: 0.06, roughness: 0.86, envMapIntensity: 0.28,
    }));
    mesh.frustumCulled = false;
    this.group.add(mesh);

    // curbs: granite concrete curbstones (skip Jungle River, Harbor Ocean & elevated bridges)
    const CURB_LEN = PITCH - ROAD_HALF * 2 - 2;
    const curbGeo = new THREE.BoxGeometry(0.42, 0.28, CURB_LEN);
    const curbMat = new THREE.MeshStandardMaterial({ color: 0x485162, metalness: 0.1, roughness: 0.78 });
    const total = (LINES_HALF * 2 + 1) * (LINES_HALF * 2) * 2 * 2;
    const curbs = new THREE.InstancedMesh(curbGeo, curbMat, total);
    const m4 = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const v = new THREE.Vector3();
    const sc = new THREE.Vector3(1, 1, 1);
    let n = 0;
    for (let k = -LINES_HALF; k <= LINES_HALF; k++) {
      for (let m = -LINES_HALF; m < LINES_HALF; m++) {
        const t = (m + 0.5) * PITCH;
        const c = k * PITCH;
        for (const s of [-1, 1]) {
          const cz = c + s * (ROAD_HALF + 0.21);
          if (cz >= this.harborWaterZ && !this.isOnAnyBridgeCorridor(t, cz, 2) && Math.abs(t - this.jungleRiverX) > this.jungleRiverHalfW + 8) {
            v.set(t, 0.14, cz);
            q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.PI / 2);
            m4.compose(v, q, sc);
            curbs.setMatrixAt(n++, m4);
          }
          const cx = c + s * (ROAD_HALF + 0.21);
          if (t >= this.harborWaterZ && !this.isOnAnyBridgeCorridor(cx, t, 2) && Math.abs(cx - this.jungleRiverX) > this.jungleRiverHalfW + 4) {
            v.set(cx, 0.14, t);
            q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), 0);
            m4.compose(v, q, sc);
            curbs.setMatrixAt(n++, m4);
          }
        }
      }
    }
    curbs.count = n;
    curbs.instanceMatrix.needsUpdate = true;
    curbs.frustumCulled = false;
    this.group.add(curbs);
  }

  // ------------------------------------------------------------------
  // Streetlights: realistic warm sodium-gold & clean neutral-white lamps
  // across all biomes (skipping ocean blocks, river & elevated bridges).
  // ------------------------------------------------------------------
  private buildStreetlights(): void {
    const sets: { x: number; z: number; rot: number }[] = [];
    for (let k = -12; k <= 12; k += 2) {
      for (let m = -LINES_HALF; m < LINES_HALF; m++) {
        const t = (m + 0.5) * PITCH + rand(-4, 4);
        const side = (m % 2 === 0) ? 1 : -1;
        const z1 = k * PITCH + side * (ROAD_HALF + 1.5);
        if (Math.hypot(t, z1) < 1380 && z1 > this.harborWaterZ && !this.isOnAnyBridgeCorridor(t, z1, 4) && Math.abs(t - this.jungleRiverX) > this.jungleRiverHalfW + 6) {
          sets.push({ x: t, z: z1, rot: side > 0 ? 0 : Math.PI });
        }
        const x2 = k * PITCH + side * (ROAD_HALF + 1.5);
        if (Math.hypot(x2, t) < 1380 && t > this.harborWaterZ && !this.isOnAnyBridgeCorridor(x2, t, 4) && Math.abs(x2 - this.jungleRiverX) > this.jungleRiverHalfW + 6) {
          sets.push({ x: x2, z: t, rot: side > 0 ? Math.PI / 2 : -Math.PI / 2 });
        }
      }
    }
    if (sets.length === 0) return;

    const pole = new THREE.CylinderGeometry(0.11, 0.18, 5.4, 6);
    pole.translate(0, 2.7, 0);
    const arm = new THREE.BoxGeometry(0.14, 0.11, 1.9);
    arm.translate(0, 5.32, -0.95);
    const lampGeo = mergeGeometries([pole, arm])!;
    const lampMat = new THREE.MeshStandardMaterial({ color: 0x3b4456, metalness: 0.65, roughness: 0.4, envMapIntensity: 0.8 });
    const poles = new THREE.InstancedMesh(lampGeo, lampMat, sets.length);

    const headGeo = new THREE.BoxGeometry(0.50, 0.12, 0.28);
    const heads = new THREE.InstancedMesh(headGeo, new THREE.MeshBasicMaterial({ color: 0xffffff }), sets.length);
    const poolTex = this.radialTexture('rgba(255,220,175,0.45)', 'rgba(200,190,170,0)');
    const poolGeo = new THREE.PlaneGeometry(7.2, 7.2);
    poolGeo.rotateX(-Math.PI / 2);
    const pools = new THREE.InstancedMesh(poolGeo, new THREE.MeshBasicMaterial({
      map: poolTex, transparent: true, opacity: 0.24, blending: THREE.AdditiveBlending, depthWrite: false,
    }), sets.length);

    const m4 = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const v = new THREE.Vector3();
    const sc = new THREE.Vector3(1, 1, 1);
    const c = new THREE.Color();
    for (let i = 0; i < sets.length; i++) {
      const s = sets[i];
      q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), s.rot);
      v.set(s.x, 0, s.z);
      m4.compose(v, q, sc);
      poles.setMatrixAt(i, m4);
      const hx = s.x + Math.sin(s.rot + Math.PI) * 1.80;
      const hz = s.z + Math.cos(s.rot + Math.PI) * 1.80;
      m4.compose(v.set(hx, 5.28, hz), q.identity(), sc);
      heads.setMatrixAt(i, m4);
      pools.setMatrixAt(i, m4.compose(v.set(hx, 0.045, hz), q.identity(), sc));
      const warm = Math.random() < 0.65;
      heads.setColorAt(i, c.setRGB(warm ? 1.12 : 0.96, warm ? 0.88 : 1.0, warm ? 0.52 : 1.10));
      pools.setColorAt(i, c.setRGB(warm ? 0.95 : 0.72, warm ? 0.74 : 0.85, warm ? 0.45 : 1.0));
    }
    poles.instanceMatrix.needsUpdate = true;
    heads.instanceMatrix.needsUpdate = true;
    pools.instanceMatrix.needsUpdate = true;
    if (heads.instanceColor) heads.instanceColor.needsUpdate = true;
    if (pools.instanceColor) pools.instanceColor.needsUpdate = true;
    pools.renderOrder = 1;
    for (const m of [poles, heads, pools]) { m.frustumCulled = false; this.group.add(m); }
  }

  // ------------------------------------------------------------------
  // Intersection traffic lights (cantilevered dark steel + red/amber/green bulbs)
  // ------------------------------------------------------------------
  private buildTrafficLights(): void {
    const spots: { x: number; z: number; rot: number; red: boolean }[] = [];
    for (let k = -5; k <= 5; k += 2) {
      for (let m = -5; m <= 5; m += 2) {
        const ix = k * PITCH, iz = m * PITCH;
        const even = ((k + m) & 1) === 0;
        spots.push({ x: ix + ROAD_HALF + 1.2, z: iz + ROAD_HALF + 1.2, rot: Math.PI, red: even });
        spots.push({ x: ix - ROAD_HALF - 1.2, z: iz - ROAD_HALF - 1.2, rot: 0, red: !even });
      }
    }
    if (spots.length === 0) return;

    const post = new THREE.CylinderGeometry(0.12, 0.16, 6.0, 6);
    post.translate(0, 3.0, 0);
    const arm = new THREE.BoxGeometry(0.14, 0.14, 4.4);
    arm.translate(0, 5.85, 2.1);
    const box1 = new THREE.BoxGeometry(0.32, 0.82, 0.28);
    box1.translate(0, 5.42, 3.7);
    const rigGeo = mergeGeometries([post, arm, box1])!;
    const rigMat = new THREE.MeshStandardMaterial({ color: 0x222834, metalness: 0.7, roughness: 0.4 });
    const rigs = new THREE.InstancedMesh(rigGeo, rigMat, spots.length);

    const bulbGeo = new THREE.BoxGeometry(0.18, 0.18, 0.34);
    const bulbs = new THREE.InstancedMesh(bulbGeo, new THREE.MeshBasicMaterial({ color: 0xffffff }), spots.length);

    const m4 = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const v = new THREE.Vector3();
    const sc = new THREE.Vector3(1, 1, 1);
    const c = new THREE.Color();
    for (let i = 0; i < spots.length; i++) {
      const s = spots[i];
      q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), s.rot);
      v.set(s.x, 0, s.z);
      m4.compose(v, q, sc);
      rigs.setMatrixAt(i, m4);

      const bz = s.red ? 5.64 : 5.22;
      const bx = s.x + Math.sin(s.rot) * 3.7;
      const bzz = s.z + Math.cos(s.rot) * 3.7;
      m4.compose(v.set(bx, bz, bzz), q, sc);
      bulbs.setMatrixAt(i, m4);
      bulbs.setColorAt(i, s.red ? c.setRGB(1.12, 0.24, 0.22) : c.setRGB(0.24, 1.08, 0.48));
    }
    rigs.instanceMatrix.needsUpdate = true;
    bulbs.instanceMatrix.needsUpdate = true;
    if (bulbs.instanceColor) bulbs.instanceColor.needsUpdate = true;
    rigs.frustumCulled = bulbs.frustumCulled = false;
    this.group.add(rigs, bulbs);
  }

  // ------------------------------------------------------------------
  // Boulevard street trees in concrete planters along Downtown sidewalks
  // ------------------------------------------------------------------
  private buildTrees(): void {
    const spots: { x: number; z: number; s: number }[] = [];
    for (let k = -5; k <= 5; k++) {
      for (let m = -5; m < 5; m++) {
        if (hash01(k * 73 + m * 29) < 0.38) continue;
        const t = (m + 0.5) * PITCH + (hash01(k * 13 + m * 5) - 0.5) * 18;
        if (Math.abs(t - Math.round(t / PITCH) * PITCH) < ROAD_HALF + 5) continue;
        const side = ((k + m) & 1) === 0 ? 1 : -1;
        if ((k + m) % 2 === 0) {
          const sx = t, sz = k * PITCH + side * (ROAD_HALF + 2.5);
          if (this.biomeAt(sx, sz) === 'downtown') spots.push({ x: sx, z: sz, s: 0.85 + hash01(k * 19 + m) * 0.4 });
        } else {
          const sx = k * PITCH + side * (ROAD_HALF + 2.5), sz = t;
          if (this.biomeAt(sx, sz) === 'downtown') spots.push({ x: sx, z: sz, s: 0.85 + hash01(m * 19 + k) * 0.4 });
        }
      }
    }
    if (spots.length === 0) return;

    const planter = new THREE.BoxGeometry(1.5, 0.42, 1.5);
    planter.translate(0, 0.21, 0);
    const trunk = new THREE.CylinderGeometry(0.16, 0.24, 2.2, 6);
    trunk.translate(0, 1.3, 0);
    const trunkGeo = mergeGeometries([planter, trunk])!;
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x3b312a, metalness: 0.05, roughness: 0.9 });
    const trunks = new THREE.InstancedMesh(trunkGeo, trunkMat, spots.length);

    const c1 = new THREE.DodecahedronGeometry(1.45, 0);
    c1.translate(0, 3.1, 0);
    const c2 = new THREE.DodecahedronGeometry(1.05, 0);
    c2.translate(0.35, 4.15, -0.2);
    const canopyGeo = mergeGeometries([c1, c2])!;
    const canopyMat = new THREE.MeshStandardMaterial({
      color: 0xffffff, metalness: 0.05, roughness: 0.86, envMapIntensity: 0.35,
    });
    const canopies = new THREE.InstancedMesh(canopyGeo, canopyMat, spots.length);

    const m4 = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const v = new THREE.Vector3();
    const sc = new THREE.Vector3();
    const col = new THREE.Color();
    for (let i = 0; i < spots.length; i++) {
      const sp = spots[i];
      q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), hash01(i * 9.7) * Math.PI * 2);
      sc.set(sp.s, sp.s, sp.s);
      m4.compose(v.set(sp.x, 0, sp.z), q, sc);
      trunks.setMatrixAt(i, m4);
      canopies.setMatrixAt(i, m4);
      const shade = 0.75 + hash01(i * 5.3) * 0.45;
      canopies.setColorAt(i, col.setRGB(0.12 * shade, 0.26 * shade, 0.19 * shade));
    }
    trunks.instanceMatrix.needsUpdate = true;
    canopies.instanceMatrix.needsUpdate = true;
    if (canopies.instanceColor) canopies.instanceColor.needsUpdate = true;
    trunks.frustumCulled = canopies.frustumCulled = false;
    this.group.add(trunks, canopies);
  }

  // soft radial glow texture helper
  private radialTexture(inner: string, outer: string): THREE.CanvasTexture {
    const cv = document.createElement('canvas');
    cv.width = cv.height = 64;
    const g = cv.getContext('2d')!;
    const grad = g.createRadialGradient(32, 32, 2, 32, 32, 31);
    grad.addColorStop(0, inner);
    grad.addColorStop(1, outer);
    g.fillStyle = grad;
    g.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(cv);
  }

  // ------------------------------------------------------------------
  // Street-level warm commercial storefront signs near the road.
  // ------------------------------------------------------------------
  private buildShopSigns(defs: { x: number; z: number; w: number; d: number; h: number }[]): void {
    const picked = defs.filter(b => b.h > 13 && b.h < 90 && Math.hypot(b.x, b.z) < 680 && Math.random() < 0.16);
    if (picked.length === 0) return;
    const cv = document.createElement('canvas');
    cv.width = 128; cv.height = 64;
    const g = cv.getContext('2d')!;
    g.fillStyle = '#0f141e';
    g.fillRect(0, 0, 128, 64);
    g.strokeStyle = '#ffffff';
    g.lineWidth = 4;
    g.strokeRect(6, 6, 116, 52);
    g.fillStyle = '#ffffff';
    for (let i = 0; i < 3; i++) {
      const bx = 16 + Math.random() * 80;
      g.fillRect(bx, 16 + i * 14, 20 + Math.random() * 60, 5);
    }
    g.fillRect(14, 46, 100, 4);
    const tex = new THREE.CanvasTexture(cv);
    tex.colorSpace = THREE.SRGBColorSpace;

    const geo = new THREE.PlaneGeometry(3.4, 1.4);
    const inst = new THREE.InstancedMesh(geo, new THREE.MeshBasicMaterial({
      map: tex, transparent: true, opacity: 0.92, side: THREE.DoubleSide,
    }), picked.length);
    const m4 = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const v = new THREE.Vector3();
    const sc = new THREE.Vector3(1, 1, 1);
    const c = new THREE.Color();
    const PALETTE: [number, number, number][] = [
      [0.62, 0.92, 0.98], [0.98, 0.76, 0.42], [0.85, 0.88, 0.96], [0.95, 0.56, 0.48],
    ];
    for (let i = 0; i < picked.length; i++) {
      const b = picked[i];
      const face = randInt(0, 3);
      let x = b.x, z = b.z, ry = 0;
      const y = rand(4.5, 13);
      if (face === 0) { z += b.d / 2 + 0.16; ry = 0; }
      else if (face === 1) { z -= b.d / 2 + 0.16; ry = Math.PI; }
      else if (face === 2) { x += b.w / 2 + 0.16; ry = Math.PI / 2; }
      else { x -= b.w / 2 + 0.16; ry = -Math.PI / 2; }
      q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), ry);
      v.set(x, y, z);
      m4.compose(v, q, sc);
      inst.setMatrixAt(i, m4);
      const p = PALETTE[randInt(0, 3)];
      inst.setColorAt(i, c.setRGB(p[0], p[1], p[2]));
    }
    inst.instanceMatrix.needsUpdate = true;
    if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
    inst.frustumCulled = false;
    this.group.add(inst);
  }

  // ------------------------------------------------------------------
  // Rooftop life: soft aviation beacons + AC/HVAC units.
  // ------------------------------------------------------------------
  private buildRooftops(defs: { x: number; z: number; w: number; d: number; h: number }[]): void {
    const tall = defs.filter(b => b.h > 52);
    if (tall.length > 0) {
      const geo = new THREE.BoxGeometry(0.42, 0.5, 0.42);
      this.beaconMesh = new THREE.InstancedMesh(geo, new THREE.MeshBasicMaterial({
        color: new THREE.Color(1.15, 0.22, 0.25),
      }), tall.length);
      const m4 = new THREE.Matrix4();
      const v = new THREE.Vector3();
      const q = new THREE.Quaternion();
      const sc = new THREE.Vector3(1, 1, 1);
      for (let i = 0; i < tall.length; i++) {
        const b = tall[i];
        v.set(b.x + rand(-b.w / 4, b.w / 4), b.h + 0.3, b.z + rand(-b.d / 4, b.d / 4));
        m4.compose(v, q, sc);
        this.beaconMesh!.setMatrixAt(i, m4);
      }
      this.beaconMesh!.instanceMatrix.needsUpdate = true;
      this.beaconMesh!.frustumCulled = false;
      this.group.add(this.beaconMesh!);
    }
    const mid = defs.filter(b => b.h > 18);
    const cnt = Math.min(900, mid.length * 2);
    if (cnt > 0) {
      const geo = new THREE.BoxGeometry(1.8, 0.9, 1.2);
      const inst = new THREE.InstancedMesh(geo, new THREE.MeshStandardMaterial({
        color: 0x262d3c, metalness: 0.35, roughness: 0.72,
      }), cnt);
      const m4 = new THREE.Matrix4();
      const v = new THREE.Vector3();
      const q = new THREE.Quaternion();
      const sc = new THREE.Vector3(1, 1, 1);
      for (let i = 0; i < cnt; i++) {
        const b = mid[i % mid.length];
        v.set(b.x + rand(-b.w / 3, b.w / 3), b.h + 0.45, b.z + rand(-b.d / 3, b.d / 3));
        m4.compose(v, q, sc);
        inst.setMatrixAt(i, m4);
      }
      inst.instanceMatrix.needsUpdate = true;
      inst.frustumCulled = false;
      this.group.add(inst);
    }
  }

  // ------------------------------------------------------------------
  private buildPerimeter(): void {
    const H = 14;
    const mat = new THREE.MeshStandardMaterial({ color: 0x161b26, metalness: 0.35, roughness: 0.72 });
    const glowMat = new THREE.MeshBasicMaterial({ color: 0x994a4a });
    const mkWall = (x: number, z: number, w: number, d: number) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, H, d), mat);
      m.position.set(x, H / 2, z);
      this.group.add(m);
      const strip = new THREE.Mesh(new THREE.BoxGeometry(w === 6 ? 0.2 : w, 0.25, d === 6 ? 0.2 : d), glowMat);
      strip.position.set(x, H - 0.4, z);
      this.group.add(strip);
      this.staticHash.insert({
        x, z, aabb: { minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2, maxZ: z + d / 2 },
      }, Math.hypot(w, d) / 2);
    };
    mkWall(0, WALL, WALL * 2, 6);
    mkWall(0, -WALL, WALL * 2, 6);
    mkWall(WALL, 0, 6, WALL * 2);
    mkWall(-WALL, 0, 6, WALL * 2);
  }

  // ------------------------------------------------------------------
  private buildTunnels(): void {
    const defs = [
      { x: 2.5 * PITCH, z: -4 * PITCH },
      { x: -3.5 * PITCH, z: 4 * PITCH },
    ];
    for (const d of defs) {
      const L = PITCH, W = 28;
      this.coveredZones.push({
        minX: d.x - L / 2, maxX: d.x + L / 2,
        minZ: d.z - W / 2 - 1, maxZ: d.z + W / 2 + 1,
      });
    }
    const wallMat = new THREE.MeshStandardMaterial({ color: 0x1e2432, metalness: 0.3, roughness: 0.65 });
    const stripMat = new THREE.MeshBasicMaterial({ color: 0xe6b878 });
    for (const d of defs) {
      const L = PITCH, W = 28, H = 9;
      for (const s of [-1, 1]) {
        const wall = new THREE.Mesh(new THREE.BoxGeometry(L, H, 1.6), wallMat);
        wall.position.set(d.x, H / 2, d.z + s * (W / 2));
        this.group.add(wall);
        this.staticHash.insert({
          x: wall.position.x, z: wall.position.z,
          aabb: { minX: d.x - L / 2, maxX: d.x + L / 2, minZ: d.z + s * W / 2 - 0.8, maxZ: d.z + s * W / 2 + 0.8 },
        }, L / 2);
        const strip = new THREE.Mesh(new THREE.BoxGeometry(L * 0.92, 0.2, 0.12), stripMat);
        strip.position.set(d.x, 5.2, d.z + s * (W / 2 - 0.9));
        this.group.add(strip);
      }
      const roof = new THREE.Mesh(new THREE.BoxGeometry(L, 1.4, W + 2), wallMat);
      roof.position.set(d.x, H + 0.7, d.z);
      this.group.add(roof);
      for (const s of [-1, 1]) {
        const frame = new THREE.Mesh(new THREE.BoxGeometry(1.2, H + 2, W + 2), new THREE.MeshStandardMaterial({ color: 0x262d3d, metalness: 0.35, roughness: 0.65 }));
        frame.position.set(d.x + s * (L / 2), (H + 2) / 2, d.z);
        this.group.add(frame);
        const glow = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.24, W), new THREE.MeshBasicMaterial({ color: 0xe2b870 }));
        glow.position.set(d.x + s * (L / 2 + 0.1), H, d.z);
        this.group.add(glow);
      }
      for (const s of [-0.3, 0.3]) {
        const light = new THREE.PointLight(0xffcb88, 16, 46, 1.8);
        light.position.set(d.x + s * L, 6.2, d.z);
        this.group.add(light);
        this.tunnelLights.push(light);
      }
    }
  }

  // ------------------------------------------------------------------
  private buildExpressway(): void {
    const z = 8 * PITCH;
    this.coveredZones.push({ minX: -420, maxX: 420, minZ: z - 13, maxZ: z + 13 });
    const deckMat = new THREE.MeshStandardMaterial({ color: 0x252c3a, metalness: 0.3, roughness: 0.72 });
    const amber = new THREE.MeshBasicMaterial({ color: 0xd49c52 });
    const deck = new THREE.Mesh(new THREE.BoxGeometry(840, 1.6, 22), deckMat);
    deck.position.set(0, 10.6, z);
    this.group.add(deck);
    for (const s of [-1, 1]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(840, 0.22, 0.22), amber);
      rail.position.set(0, 11.5, z + s * 11);
      this.group.add(rail);
    }
    const pillarMat = new THREE.MeshStandardMaterial({ color: 0x2b3344, metalness: 0.2, roughness: 0.8 });
    for (let x = -384; x <= 384; x += PITCH) {
      const px = x + PITCH * 0.5;
      if (px > 410) continue;
      for (const s of [-1, 1]) {
        const p = new THREE.Mesh(new THREE.BoxGeometry(2.4, 10.6, 2.4), pillarMat);
        p.position.set(px, 5.3, z + s * 14.2);
        this.group.add(p);
        this.staticHash.insert({ x: px, z: z + s * 14.2, aabb: { minX: px - 1.4, maxX: px + 1.4, minZ: z + s * 14.2 - 1.4, maxZ: z + s * 14.2 + 1.4 } }, 3);
      }
    }
    const under = new THREE.MeshBasicMaterial({ color: 0x7cb8d8 });
    for (let x = -400; x <= 400; x += 112) {
      const s = new THREE.Mesh(new THREE.BoxGeometry(0.28, 2.6, 0.28), under);
      s.position.set(x, 9.0, z);
      this.group.add(s);
    }
  }

  // ------------------------------------------------------------------
  // LIVE ANIMATED ELEVATED SKY-TRAIN / MONORAIL SYSTEM
  // Track 1: Downtown Neon Monorail spanning z = 2*PITCH (y = 16.4m, visible from spawn!)
  // Track 2: Express Skyway Cyber-Train gliding along z = 8*PITCH (y = 11.45m)
  // ------------------------------------------------------------------
  private buildSkyTrain(): void {
    const zMono = 2 * PITCH; // 192m — just past the Twin Cyber-Spires right in player's forward sightline!
    const yMono = 16.4;
    const spanLen = 920; // x = -460..+460

    const beamMat = new THREE.MeshStandardMaterial({ color: 0x222b3c, metalness: 0.55, roughness: 0.45 });
    const pierMat = new THREE.MeshStandardMaterial({ color: 0x2c364a, metalness: 0.4, roughness: 0.68 });
    const railGlow = new THREE.MeshBasicMaterial({ color: 0x28e8ff });
    const magGlow = new THREE.MeshBasicMaterial({ color: 0xf038c8 });

    // Elevated streamlined monorail twin-track box guideway
    const guideway = new THREE.Mesh(new THREE.BoxGeometry(spanLen, 1.35, 6.2), beamMat);
    guideway.position.set(0, yMono - 0.68, zMono);
    this.group.add(guideway);
    for (const s of [-1, 1]) {
      const sideStrip = new THREE.Mesh(new THREE.BoxGeometry(spanLen, 0.22, 0.16), railGlow);
      sideStrip.position.set(0, yMono - 0.45, zMono + s * 3.15);
      this.group.add(sideStrip);
    }

    // Portal arch piers placed STRICTLY on block centers (x = (k+0.5)*PITCH) & outside the 25m road!
    const portalOffZ = ROAD_HALF + 2.3;
    for (let k = -5; k < 5; k++) {
      const px = (k + 0.5) * PITCH;
      if (Math.abs(px) > 450) continue;
      for (const s of [-1, 1]) {
        const pz = zMono + s * portalOffZ;
        const leg = new THREE.Mesh(new THREE.BoxGeometry(1.8, yMono - 1.1, 1.8), pierMat);
        leg.position.set(px, (yMono - 1.1) * 0.5, pz);
        this.group.add(leg);
        this.staticHash.insert({
          x: px, z: pz,
          aabb: { minX: px - 1.0, maxX: px + 1.0, minZ: pz - 1.0, maxZ: pz + 1.0 },
        }, 1.8);
      }
      const crossBeam = new THREE.Mesh(new THREE.BoxGeometry(1.9, 1.4, portalOffZ * 2 + 2.0), pierMat);
      crossBeam.position.set(px, yMono - 1.5, zMono);
      this.group.add(crossBeam);
    }

    // Factory for sleek 5-car articulated Cyber-Express Sky-Train
    const makeTrain = (accentMat: THREE.Material): THREE.Group => {
      const tg = new THREE.Group();
      const bodyMat = new THREE.MeshStandardMaterial({
        color: 0xc8d4e6, metalness: 0.72, roughness: 0.24, envMapIntensity: 1.15,
      });
      const darkTrim = new THREE.MeshStandardMaterial({ color: 0x141b28, metalness: 0.6, roughness: 0.4 });
      const winMat = new THREE.MeshBasicMaterial({ color: 0x62f2ff });
      const headMat = new THREE.MeshBasicMaterial({ color: 0xfff4d6 });
      const tailMat = new THREE.MeshBasicMaterial({ color: 0xff2848 });

      const CARS = 5;
      const CAR_L = 13.5;
      const GAP = 1.0;
      const totalL = CARS * CAR_L + (CARS - 1) * GAP;

      for (let i = 0; i < CARS; i++) {
        const cx = -totalL * 0.5 + CAR_L * 0.5 + i * (CAR_L + GAP);
        const car = new THREE.Mesh(new THREE.BoxGeometry(CAR_L, 2.75, 2.75), bodyMat);
        car.position.set(cx, 1.55, 0);
        tg.add(car);

        // Dark aerodynamic roof fairing + glowing neon speed stripe
        const roof = new THREE.Mesh(new THREE.BoxGeometry(CAR_L * 0.94, 0.35, 2.3), darkTrim);
        roof.position.set(cx, 3.02, 0);
        tg.add(roof);
        const roofStripe = new THREE.Mesh(new THREE.BoxGeometry(CAR_L * 0.96, 0.16, 0.38), accentMat);
        roofStripe.position.set(cx, 3.22, 0);
        tg.add(roofStripe);

        // Panoramic glowing passenger windows along both flanks
        for (const s of [-1, 1]) {
          const win = new THREE.Mesh(new THREE.BoxGeometry(CAR_L * 0.84, 0.82, 0.12), winMat);
          win.position.set(cx, 1.88, s * 1.38);
          tg.add(win);
          const belt = new THREE.Mesh(new THREE.BoxGeometry(CAR_L * 0.92, 0.18, 0.14), accentMat);
          belt.position.set(cx, 0.92, s * 1.39);
          tg.add(belt);
        }

        // Articulated bellows coupler between cars
        if (i < CARS - 1) {
          const joint = new THREE.Mesh(new THREE.BoxGeometry(GAP + 0.3, 2.3, 2.2), darkTrim);
          joint.position.set(cx + CAR_L * 0.5 + GAP * 0.5, 1.48, 0);
          tg.add(joint);
        }
      }

      // Tapered bullet-train nose cones + bright front headlights & rear tailbar
      for (const dir of [-1, 1]) {
        const noseX = dir * (totalL * 0.5 + 1.6);
        const nose = new THREE.Mesh(new THREE.BoxGeometry(3.4, 2.15, 2.55), bodyMat);
        nose.position.set(noseX, 1.25, 0);
        nose.rotation.z = -dir * 0.24;
        tg.add(nose);

        const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.42, 2.0), dir > 0 ? headMat : tailMat);
        lamp.position.set(dir * (totalL * 0.5 + 3.2), 1.12, 0);
        tg.add(lamp);
      }
      return tg;
    };

    const train1 = makeTrain(railGlow);
    this.group.add(train1);
    this.skyTrains.push({
      group: train1, axis: 'x', fixed: zMono, y: yMono,
      min: -420, max: 420, speed: 62, phase: 0.28,
    });

    const train2 = makeTrain(magGlow);
    this.group.add(train2);
    this.skyTrains.push({
      group: train2, axis: 'x', fixed: 8 * PITCH - 5.5, y: 11.45,
      min: -380, max: 380, speed: -54, phase: 0.72,
    });
  }

  // ------------------------------------------------------------------
  // 5 OVERHEAD ILLUMINATED HIGHWAY DIRECTION GANTRIES
  // Crisp CanvasTexture highway signs pointing to every open-world biome!
  // ------------------------------------------------------------------
  private makeHighwaySignTexture(
    title: string, subtitle: string, bgHex: string, accentHex: string
  ): THREE.CanvasTexture {
    const W = 1024, H = 256;
    const cv = document.createElement('canvas');
    cv.width = W; cv.height = H;
    const g = cv.getContext('2d')!;

    g.fillStyle = bgHex;
    g.fillRect(0, 0, W, H);

    // Subtle reflective metallic highway sheen
    const grad = g.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, 'rgba(255,255,255,0.14)');
    grad.addColorStop(0.5, 'rgba(255,255,255,0.0)');
    grad.addColorStop(1, 'rgba(0,0,0,0.22)');
    g.fillStyle = grad;
    g.fillRect(0, 0, W, H);

    // Crisp outer highway sign border
    g.strokeStyle = '#eef6ff';
    g.lineWidth = 10;
    g.strokeRect(12, 12, W - 24, H - 24);

    // Neon top accent bar
    g.fillStyle = accentHex;
    g.fillRect(22, 22, W - 44, 14);

    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillStyle = '#ffffff';
    g.font = '900 72px Orbitron, Arial Black, sans-serif';
    g.shadowColor = accentHex;
    g.shadowBlur = 12;
    g.fillText(title, W * 0.5, 114);

    g.shadowBlur = 0;
    g.fillStyle = '#d8ebff';
    g.font = '700 40px Orbitron, Arial, sans-serif';
    g.fillText(subtitle, W * 0.5, 192);

    const tex = new THREE.CanvasTexture(cv);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return tex;
  }

  private buildHighwayGantries(): void {
    const specs: {
      x: number; z: number; alongX: boolean;
      title: string; sub: string; bg: string; accent: string;
    }[] = [
      {
        x: 0, z: 3.5 * PITCH, alongX: false,
        title: 'STUNT CANYON  ↓', sub: 'MEGA KICKERS  ·  EXPRESS SKYWAY',
        bg: '#162840', accent: '#ff7043',
      },
      {
        x: 4.5 * PITCH, z: 0, alongX: true,
        title: 'EMERALD JUNGLE  →', sub: 'ELEVATED SKYWAY  ·  RIVER JUMP',
        bg: '#0d3b2a', accent: '#2ee88a',
      },
      {
        x: -4.5 * PITCH, z: 0, alongX: true,
        title: '←  PALM SUBURBS', sub: 'HILLSIDE VILLAS  ·  BOULEVARD RUN',
        bg: '#1c3329', accent: '#ffb85c',
      },
      {
        x: 0, z: -4.5 * PITCH, alongX: false,
        title: 'COASTAL HARBOR  ↑', sub: 'OCEAN BRIDGE  ·  LIGHTHOUSE PIER',
        bg: '#0e2d4f', accent: '#38d8ff',
      },
      {
        x: 4.65 * PITCH, z: 3 * PITCH, alongX: true,
        title: 'SKYWAY BRIDGE  →', sub: 'RIVER JUMP GAP  ·  FULL NITRO!',
        bg: '#162444', accent: '#00f0ff',
      },
    ];

    const steelMat = new THREE.MeshStandardMaterial({ color: 0x263042, metalness: 0.72, roughness: 0.36 });
    const postOff = ROAD_HALF + 2.4; // cleanly outside the 25m road!
    const trussW = postOff * 2 + 1.6;
    const beamY = 11.4;

    for (const sp of specs) {
      const g = new THREE.Group();
      g.position.set(sp.x, 0, sp.z);
      if (sp.alongX) g.rotation.y = Math.PI / 2;

      // Twin heavy steel support legs on sidewalks (collider strictly outside road!)
      for (const s of [-1, 1]) {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.95, beamY + 1.2, 0.95), steelMat);
        leg.position.set(s * postOff, (beamY + 1.2) * 0.5, 0);
        g.add(leg);

        const wx = sp.alongX ? sp.x : sp.x + s * postOff;
        const wz = sp.alongX ? sp.z - s * postOff : sp.z;
        this.staticHash.insert({
          x: wx, z: wz,
          aabb: { minX: wx - 0.7, maxX: wx + 0.7, minZ: wz - 0.7, maxZ: wz + 0.7 },
        }, 1.4);
      }

      // Upper & lower horizontal gantry box truss chords
      const topChord = new THREE.Mesh(new THREE.BoxGeometry(trussW, 0.55, 0.85), steelMat);
      topChord.position.y = beamY + 1.4;
      const botChord = new THREE.Mesh(new THREE.BoxGeometry(trussW, 0.55, 0.85), steelMat);
      botChord.position.y = beamY - 1.2;
      g.add(topChord, botChord);

      // Glowing neon under-truss LED strip
      const strip = new THREE.Mesh(
        new THREE.BoxGeometry(trussW - 2.0, 0.16, 0.24),
        new THREE.MeshBasicMaterial({ color: sp.accent })
      );
      strip.position.y = beamY - 1.56;
      g.add(strip);

      // Dual-sided crisp reflective highway sign board (readable from BOTH approach directions!)
      const tex = this.makeHighwaySignTexture(sp.title, sp.sub, sp.bg, sp.accent);
      const signMat = new THREE.MeshBasicMaterial({ map: tex });
      const signGeo = new THREE.PlaneGeometry(17.5, 4.4);
      const frontBoard = new THREE.Mesh(signGeo, signMat);
      frontBoard.position.set(0, beamY + 0.3, -0.58);
      frontBoard.rotation.y = Math.PI;
      const backBoard = new THREE.Mesh(signGeo, signMat);
      backBoard.position.set(0, beamY + 0.3, 0.58);
      const backing = new THREE.Mesh(new THREE.BoxGeometry(17.7, 4.6, 0.9), steelMat);
      backing.position.set(0, beamY + 0.3, 0);
      g.add(backing, frontBoard, backBoard);

      this.group.add(g);
    }
  }

  private buildArches(): void {
    const cyan = new THREE.MeshBasicMaterial({ color: 0x7bc2e0 });
    const amber = new THREE.MeshBasicMaterial({ color: 0xe2a858 });
    const postMat = new THREE.MeshStandardMaterial({ color: 0x2b3344, metalness: 0.55, roughness: 0.48 });
    const spots: [number, number][] = [];
    for (let i = 0; i < 9; i++) {
      const k = randInt(-LINES_HALF + 2, LINES_HALF - 2);
      const m = randInt(-LINES_HALF + 2, LINES_HALF - 2);
      spots.push([k * PITCH, m * PITCH]);
    }
    for (let i = 0; i < spots.length; i++) {
      const [x, z] = spots[i];
      const alongX = i % 2 === 0;
      const mat = i % 3 === 0 ? amber : cyan;
      this.archMats.push(mat);
      const off = ROAD_HALF + 2.4;
      const mkPost = (px: number, pz: number) => {
        const post = new THREE.Mesh(new THREE.BoxGeometry(1.0, 9, 1.0), postMat);
        post.position.set(px, 4.5, pz);
        this.group.add(post);
        this.staticHash.insert({ x: px, z: pz, aabb: { minX: px - 0.8, maxX: px + 0.8, minZ: pz - 0.8, maxZ: pz + 0.8 } }, 2);
        const tip = new THREE.Mesh(new THREE.BoxGeometry(0.38, 1.2, 0.38), mat);
        tip.position.set(px, 9.4, pz);
        this.group.add(tip);
      };
      const beamLen = off * 2 + 1;
      if (alongX) {
        mkPost(x, z - off); mkPost(x, z + off);
        const beam = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.45, beamLen), mat);
        beam.position.set(x, 9.2, z);
        this.group.add(beam);
      } else {
        mkPost(x - off, z); mkPost(x + off, z);
        const beam = new THREE.Mesh(new THREE.BoxGeometry(beamLen, 0.45, 0.45), mat);
        beam.position.set(x, 9.2, z);
        this.group.add(beam);
      }
    }
  }

  // ------------------------------------------------------------------
  // 64+ High-Air Launch Ramps & Mega Jump Kickers spanning ALL 5 biomes!
  // Batched into just 3 draw calls (merged wedge decks + amber launch lips + cyan chevrons).
  // ------------------------------------------------------------------
  private buildRamps(): void {
    const rampVerts: number[] = [];
    const lipGeos: THREE.BufferGeometry[] = [];
    const chevGeos: THREE.BufferGeometry[] = [];

    const addRamp = (cx: number, cz: number, dirX: number, dirZ: number, len: number, w: number, h: number) => {
      if (this.isOnAnyBridgeCorridor(cx, cz, 8)) return;
      const startX = cx - dirX * len * 0.5;
      const startZ = cz - dirZ * len * 0.5;
      const ex = startX + dirX * len;
      const ez = startZ + dirZ * len;
      const def: RampDef = {
        x: startX, z: startZ, dx: dirX, dz: dirZ, len, w, h,
        minX: Math.min(startX, ex) - (dirX ? 0 : w * 0.5),
        maxX: Math.max(startX, ex) + (dirX ? 0 : w * 0.5),
        minZ: Math.min(startZ, ez) - (dirZ ? 0 : w * 0.5),
        maxZ: Math.max(startZ, ez) + (dirZ ? 0 : w * 0.5),
      };
      this.ramps.push(def);

      const hw = w * 0.5;
      const push = (px: number, py: number, pz: number) => rampVerts.push(
        startX + dirX * px + dirZ * pz, py, startZ + dirZ * px + dirX * -pz
      );
      // top slope
      push(0, 0, -hw); push(0, 0, hw); push(len, h, hw);
      push(0, 0, -hw); push(len, h, hw); push(len, h, -hw);
      // vertical back wall
      push(len, 0, hw); push(len, 0, -hw); push(len, h, -hw);
      push(len, 0, hw); push(len, h, -hw); push(len, h, hw);
      // side walls (double-triangle quads -> clean triangles)
      push(0, 0, -hw); push(len, 0, -hw); push(len, h, -hw);
      push(0, 0, hw); push(len, h, hw); push(len, 0, hw);

      // Amber launch lip along top crest
      const lip = new THREE.BoxGeometry(dirX ? 0.36 : w, 0.22, dirX ? w : 0.36);
      lip.translate(ex, h + 0.09, ez);
      lipGeos.push(lip);

      // Luminous cyan directional chevrons climbing the deck
      for (const frac of [0.22, 0.52, 0.82]) {
        const chev = new THREE.BoxGeometry(dirX ? 0.48 : w * 0.76, 0.14, dirX ? w * 0.76 : 0.48);
        chev.translate(startX + dirX * len * frac, h * frac + 0.08, startZ + dirZ * len * frac);
        chevGeos.push(chev);
      }
    };

    // Helper: add bidirectional side-by-side launch pair on a wide 25m boulevard!
    const addBiPair = (cx: number, cz: number, alongX: boolean, len = 20, w = 9.0, h = 3.9) => {
      if (alongX) {
        addRamp(cx, cz + 5.6, 1, 0, len, w, h);
        addRamp(cx, cz - 5.6, -1, 0, len, w, h);
      } else {
        addRamp(cx + 5.6, cz, 0, 1, len, w, h);
        addRamp(cx - 5.6, cz, 0, -1, len, w, h);
      }
    };

    // 1. IMMEDIATE LAUNCHER right ahead of player start + Downtown Central Cross Boulevards (18 ramps)
    addRamp(0, 0.52 * PITCH, 0, 1, 20, 10.5, 4.0);        // 50m straight ahead of spawn!
    addBiPair(0, -1.5 * PITCH, false, 20, 9.2, 4.0);
    addBiPair(0, 2.5 * PITCH, false, 20, 9.2, 4.0);
    addBiPair(0, 4.5 * PITCH, false, 20, 9.2, 4.1);
    addBiPair(1.5 * PITCH, 0, true, 20, 9.2, 4.0);
    addBiPair(-1.5 * PITCH, 0, true, 20, 9.2, 4.0);
    addBiPair(3.5 * PITCH, 0, true, 20, 9.2, 4.1);
    addBiPair(-3.5 * PITCH, 0, true, 20, 9.2, 4.1);
    addRamp(2 * PITCH, 1.5 * PITCH, 0, 1, 20, 10.5, 3.9);
    addRamp(-2 * PITCH, -2.5 * PITCH, 0, -1, 20, 10.5, 3.9);
    addRamp(2.5 * PITCH, -2 * PITCH, 1, 0, 20, 10.5, 3.9);
    addRamp(-2.5 * PITCH, 2 * PITCH, -1, 0, 20, 10.5, 3.9);

    // 2. EMERALD JUNGLE & RIVER-BANK JUMP RAMPS (12 ramps)
    addBiPair(7.5 * PITCH, 0, true, 21, 9.2, 4.2);
    addBiPair(12.5 * PITCH, 0, true, 21, 9.2, 4.2);
    // Ground-level Jungle River jump launch ramps on both riverbanks!
    addRamp(this.jungleRiverX - 32, 0, 1, 0, 20, 10.5, 4.5);
    addRamp(this.jungleRiverX + 32, 0, -1, 0, 20, 10.5, 4.5);
    addRamp(this.jungleRiverX - 32, 6 * PITCH, 1, 0, 20, 10.5, 4.5);
    addRamp(this.jungleRiverX + 32, 6 * PITCH, -1, 0, 20, 10.5, 4.5);
    addRamp(8 * PITCH, 5.5 * PITCH, 0, 1, 20, 10.5, 4.1);
    addRamp(12 * PITCH, 5.5 * PITCH, 0, -1, 20, 10.5, 4.1);
    addRamp(8 * PITCH, -4.5 * PITCH, 0, -1, 20, 10.5, 4.1);
    addRamp(12 * PITCH, 9.5 * PITCH, 0, 1, 20, 10.5, 4.1);

    // 3. SUBURBAN HOUSE-JUMPER BOULEVARD RAMPS (10 ramps)
    addBiPair(-7.5 * PITCH, 0, true, 20, 9.2, 4.1);
    addBiPair(-11.5 * PITCH, 3 * PITCH, true, 20, 9.2, 4.1);
    addBiPair(-8 * PITCH, -2.5 * PITCH, false, 20, 9.2, 4.1);
    addRamp(-10 * PITCH, 5.5 * PITCH, 0, 1, 20, 10.5, 4.2);
    addRamp(-13 * PITCH, -1.5 * PITCH, 0, -1, 20, 10.5, 4.2);
    addRamp(-7.5 * PITCH, 6 * PITCH, -1, 0, 20, 10.5, 4.2);
    addRamp(-11.5 * PITCH, -3 * PITCH, 1, 0, 20, 10.5, 4.2);

    // 4. COASTAL HARBOR & OCEAN CAUSEWAY KICKERS (10 ramps)
    addBiPair(0, -8.5 * PITCH, false, 21, 9.2, 4.3);
    addBiPair(4.5 * PITCH, -9 * PITCH, true, 21, 9.2, 4.2);
    addBiPair(-4.5 * PITCH, -9 * PITCH, true, 21, 9.2, 4.2);
    addRamp(0, -11.5 * PITCH, 0, -1, 22, 11.0, 4.8);
    addRamp(6 * PITCH, -11.5 * PITCH, 0, -1, 22, 11.0, 4.6);
    addRamp(-6 * PITCH, -11.5 * PITCH, 0, -1, 22, 11.0, 4.6);
    addRamp(8.5 * PITCH, -12 * PITCH, 1, 0, 21, 10.5, 4.4);

    // 5. INDUSTRIAL CANYON MEGA STUNT YARD (14 giant 5.6m MEGA KICKERS!)
    addBiPair(0, 7.5 * PITCH, false, 24, 10.0, 5.6);
    addBiPair(0, 10.5 * PITCH, false, 24, 10.0, 5.6);
    addBiPair(-2.5 * PITCH, 9 * PITCH, true, 24, 10.0, 5.6);
    addBiPair(2.5 * PITCH, 9 * PITCH, true, 24, 10.0, 5.6);
    // Open-plaza freeform mega kickers inside the cleared stunt blocks!
    addRamp(-1.5 * PITCH, 7.5 * PITCH, 0, 1, 24, 12.0, 5.8);
    addRamp(1.5 * PITCH, 7.5 * PITCH, 0, -1, 24, 12.0, 5.8);
    addRamp(-1.5 * PITCH, 9.5 * PITCH, 1, 0, 24, 12.0, 5.8);
    addRamp(1.5 * PITCH, 9.5 * PITCH, -1, 0, 24, 12.0, 5.8);
    addRamp(-4.5 * PITCH, 12 * PITCH, 1, 0, 22, 11.0, 5.2);
    addRamp(4.5 * PITCH, 12 * PITCH, -1, 0, 22, 11.0, 5.2);

    const deckGeo = new THREE.BufferGeometry();
    deckGeo.setAttribute('position', new THREE.Float32BufferAttribute(rampVerts, 3));
    deckGeo.computeVertexNormals();
    const deckMat = new THREE.MeshStandardMaterial({
      color: 0x2a3345, metalness: 0.42, roughness: 0.56, envMapIntensity: 0.55, side: THREE.DoubleSide,
    });
    const deckMesh = new THREE.Mesh(deckGeo, deckMat);
    deckMesh.frustumCulled = false;
    this.group.add(deckMesh);

    if (lipGeos.length > 0) {
      const lipMesh = new THREE.Mesh(mergeGeometries(lipGeos)!, new THREE.MeshBasicMaterial({ color: 0xf5a623 }));
      lipMesh.frustumCulled = false;
      this.group.add(lipMesh);
    }
    if (chevGeos.length > 0) {
      const chevMesh = new THREE.Mesh(mergeGeometries(chevGeos)!, new THREE.MeshBasicMaterial({ color: 0x4ce0ff }));
      chevMesh.frustumCulled = false;
      this.group.add(chevMesh);
    }
  }

  // ------------------------------------------------------------------
  // 16 FLOATING NEON STUNT BOOST SKY-RINGS
  // Hovering mid-air past key Launch Ramps & the Jungle River Bridge Jump!
  // Fly through a ring -> +25 NITRO, +500 COMBO, shockwave & chime!
  // ------------------------------------------------------------------
  private buildSkyRings(): void {
    const spots: { x: number; y: number; z: number; heading: number; radius: number }[] = [
      // 1. RIGHT IN FRONT OF PLAYER SPAWN (immediately visible past the first Downtown ramp!)
      { x: 0, y: 7.4, z: 0.52 * PITCH + 28, heading: 0, radius: 5.4 },
      // 2-5. Downtown Cross-Boulevard Stunt Rings
      { x: 5.6, y: 7.4, z: 2.5 * PITCH + 28, heading: 0, radius: 5.4 },
      { x: -5.6, y: 7.4, z: -1.5 * PITCH - 28, heading: 0, radius: 5.4 },
      { x: 1.5 * PITCH + 28, y: 7.4, z: 5.6, heading: Math.PI / 2, radius: 5.4 },
      { x: -1.5 * PITCH - 28, y: 7.4, z: -5.6, heading: Math.PI / 2, radius: 5.4 },
      // 6. HERO JUNGLE ELEVATED BRIDGE RIVER JUMP SKY-RING!
      { x: this.jungleRiverX, y: 20.6, z: 3 * PITCH, heading: Math.PI / 2, radius: 6.4 },
      // 7-8. Ground-Level Jungle River Jump Sky-Rings
      { x: this.jungleRiverX, y: 8.2, z: 0, heading: Math.PI / 2, radius: 5.8 },
      { x: this.jungleRiverX, y: 8.2, z: 6 * PITCH, heading: Math.PI / 2, radius: 5.8 },
      // 9-10. Palm Suburbs Stunt Rings
      { x: -7.5 * PITCH - 28, y: 7.6, z: -5.6, heading: Math.PI / 2, radius: 5.4 },
      { x: -8 * PITCH + 5.6, y: 7.6, z: -2.5 * PITCH + 28, heading: 0, radius: 5.4 },
      // 11-12. Coastal Harbor Ocean Rings
      { x: 0, y: 8.6, z: -11.5 * PITCH - 30, heading: 0, radius: 5.8 },
      { x: 4.5 * PITCH + 28, y: 7.6, z: -9 * PITCH + 5.6, heading: Math.PI / 2, radius: 5.4 },
      // 13-16. Industrial Stunt Canyon Mega Kicker Rings
      { x: 5.6, y: 9.8, z: 7.5 * PITCH + 34, heading: 0, radius: 6.0 },
      { x: -5.6, y: 9.8, z: 10.5 * PITCH - 34, heading: 0, radius: 6.0 },
      { x: -1.5 * PITCH, y: 10.0, z: 7.5 * PITCH + 34, heading: 0, radius: 6.0 },
      { x: 1.5 * PITCH - 34, y: 10.0, z: 9.5 * PITCH, heading: Math.PI / 2, radius: 6.0 },
    ];

    const goldMat = new THREE.MeshBasicMaterial({ color: 0xffc438 });
    const cyanMat = new THREE.MeshBasicMaterial({ color: 0x26f0ff });
    const haloMat = new THREE.MeshBasicMaterial({
      color: 0x28e8ff, transparent: true, opacity: 0.22,
      blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
    });
    const studGeo = new THREE.OctahedronGeometry(0.45, 0);

    for (let i = 0; i < spots.length; i++) {
      const sp = spots[i];
      const g = new THREE.Group();
      g.position.set(sp.x, sp.y, sp.z);
      g.rotation.y = sp.heading;

      const outerRing = new THREE.Mesh(new THREE.TorusGeometry(sp.radius, 0.28, 10, 32), goldMat);
      const innerRing = new THREE.Mesh(new THREE.TorusGeometry(sp.radius * 0.84, 0.14, 8, 28), cyanMat);
      const halo = new THREE.Mesh(new THREE.RingGeometry(sp.radius * 0.62, sp.radius * 0.96, 28), haloMat);

      for (let s = 0; s < 4; s++) {
        const a = (s / 4) * Math.PI * 2;
        const stud = new THREE.Mesh(studGeo, cyanMat);
        stud.position.set(Math.cos(a) * (sp.radius + 0.55), Math.sin(a) * (sp.radius + 0.55), 0);
        outerRing.add(stud);
      }
      g.add(outerRing, innerRing, halo);
      this.group.add(g);
      this.skyRingGroups.push(g);
      this.skyRings.push({
        x: sp.x, y: sp.y, z: sp.z, heading: sp.heading, radius: sp.radius, cooldown: 0, idx: i,
      });
    }
  }

  sampleSkyRing(x: number, y: number, z: number): SkyRing | null {
    for (let i = 0; i < this.skyRings.length; i++) {
      const r = this.skyRings[i];
      if (r.cooldown > 0) continue;
      if (Math.hypot(x - r.x, (y + 1.0 - r.y) * 0.85, z - r.z) <= r.radius + 2.2) return r;
    }
    return null;
  }

  // ------------------------------------------------------------------
  private buildBarriers(): void {
    const geo = new THREE.BoxGeometry(6.4, 1.0, 0.5);
    const mat = new THREE.MeshStandardMaterial({ color: 0x141824, metalness: 0.4, roughness: 0.5, emissive: 0x2a1c00, emissiveIntensity: 0.7 });
    const stripeMat = new THREE.MeshBasicMaterial({ color: 0xffb02b });
    const COUNT = 88;
    const inst = new THREE.InstancedMesh(geo, mat, COUNT);
    const stripes = new THREE.InstancedMesh(new THREE.BoxGeometry(6.0, 0.16, 0.12), stripeMat, COUNT);
    const m4 = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const v = new THREE.Vector3();
    const s = new THREE.Vector3(1, 1, 1);

    let placed = 0;
    for (let i = 0; i < COUNT * 3 && placed < COUNT; i++) {
      const alongX = i % 2 === 0;
      const k = randInt(-LINES_HALF + 1, LINES_HALF - 1);
      const m = randInt(-LINES_HALF + 1, LINES_HALF - 2);
      const t = rand(0.35, 0.75);
      const side = Math.random() < 0.5 ? 1 : -1;
      let x: number, z: number, heading: number;
      if (alongX) { x = (m + t) * PITCH; z = k * PITCH + side * (ROAD_HALF - 1.2); heading = Math.PI / 2; }
      else { x = k * PITCH + side * (ROAD_HALF - 1.2); z = (m + t) * PITCH; heading = 0; }
      if (this.isOnAnyBridgeCorridor(x, z, 6)) continue;
      if (z < this.harborWaterZ) continue;
      q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), heading);
      v.set(x, 0.5, z);
      m4.compose(v, q, s);
      inst.setMatrixAt(placed, m4);
      v.set(x, 1.05, z);
      m4.compose(v, q, s);
      stripes.setMatrixAt(placed, m4);
      this.barriers.push({ active: true, x, z, heading, idx: placed });
      this.barrierHash.insert(this.barriers[this.barriers.length - 1], 4);
      placed++;
    }
    inst.count = stripes.count = placed;
    inst.instanceMatrix.needsUpdate = true;
    stripes.instanceMatrix.needsUpdate = true;
    inst.frustumCulled = false;
    stripes.frustumCulled = false;
    this.group.add(inst, stripes);
    (this as any).barrierMeshes = [inst, stripes];
    this.buildBreakers();
  }

  // ------------------------------------------------------------------
  // pursuit breakers: tall collapsible set-pieces at intersection
  // corners with sky beacon beams. Smash one at speed and the tower
  // topples across the intersection (NFS chain-takedown).
  // ------------------------------------------------------------------
  private buildBreakers(): void {
    const COUNT = BREAKER.count;
    const towerMat = new THREE.MeshStandardMaterial({
      color: 0x262e3e, metalness: 0.45, roughness: 0.5,
      emissive: 0x33200a, emissiveIntensity: 0.55,
    });
    const crownMat = new THREE.MeshBasicMaterial({ color: 0xe5a23a });
    const tower = new THREE.InstancedMesh(
      new THREE.BoxGeometry(2.6, 7.4, 2.6), towerMat, COUNT);
    const crown = new THREE.InstancedMesh(
      new THREE.BoxGeometry(3.5, 0.55, 3.5), crownMat, COUNT);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0xe8be6e });
    const ring = new THREE.InstancedMesh(
      new THREE.BoxGeometry(3.1, 0.3, 3.1), ringMat, COUNT);
    const beaconGeo = new THREE.CylinderGeometry(0.55, 1.35, 38, 8, 1, true);
    beaconGeo.translate(0, 19, 0);
    const beaconMat = new THREE.MeshBasicMaterial({
      color: 0xf0aa3c, transparent: true, opacity: 0.09,
      blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
    });
    const beacon = new THREE.InstancedMesh(beaconGeo, beaconMat, COUNT);

    const m4 = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const v = new THREE.Vector3();
    const s = new THREE.Vector3(1, 1, 1);

    // spread across a 4x4 sector grid so breakers exist in every biome
    const sectors = [-11, -4, 4, 11];
    for (let i = 0; i < COUNT; i++) {
      const gx = sectors[i % 4];
      const gz = sectors[Math.floor(i / 4)];
      let kx = gx + randInt(-1, 1);
      let kz = gz + randInt(-1, 1);
      if (kx === 0 && kz === 0) kx = 2;
      const sx = Math.random() < 0.5 ? 1 : -1;
      const sz = Math.random() < 0.5 ? 1 : -1;
      const x = kx * PITCH + sx * (ROAD_HALF + 2.4);
      const z = kz * PITCH + sz * (ROAD_HALF + 2.4);
      q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), 0);
      v.set(x, 3.7, z); m4.compose(v, q, s); tower.setMatrixAt(i, m4);
      v.set(x, 7.6, z); m4.compose(v, q, s); crown.setMatrixAt(i, m4);
      v.set(x, 4.6, z); m4.compose(v, q, s); ring.setMatrixAt(i, m4);
      v.set(x, 0, z);   m4.compose(v, q, s); beacon.setMatrixAt(i, m4);
      this.barriers.push({ active: true, x, z, heading: 0, idx: i, breaker: true, fallT: 0, fallDirX: 0, fallDirZ: 1 });
      this.barrierHash.insert(this.barriers[this.barriers.length - 1], 6);
    }
    for (const mesh of [tower, crown, ring, beacon]) {
      mesh.instanceMatrix.needsUpdate = true;
      mesh.frustumCulled = false;
      this.group.add(mesh);
    }
    (this as any).breakerMeshes = [tower, crown, ring, beacon];
  }

  // ------------------------------------------------------------------
  // drive-through repair & nitro bays: high-risk pit stops across the city
  // ------------------------------------------------------------------
  private buildRepairBays(): void {
    const spots: { x: number; z: number; alongX: boolean }[] = [
      { x: 3.5 * PITCH,   z: 2 * PITCH,   alongX: true },
      { x: -3.5 * PITCH,  z: -2 * PITCH,  alongX: true },
      { x: 8.5 * PITCH,   z: 1 * PITCH,   alongX: true },  // Jungle
      { x: -8.5 * PITCH,  z: 4 * PITCH,   alongX: true },  // Suburbs
      { x: 2 * PITCH,     z: 8.5 * PITCH, alongX: false }, // Industrial Stunt Canyon
      { x: -2 * PITCH,    z: -8.5 * PITCH, alongX: false },// Coastal Harbor
      { x: 7 * PITCH,     z: -7.5 * PITCH, alongX: false },// East Waterfront
      { x: -7 * PITCH,    z: 8.5 * PITCH, alongX: false }, // Southwest Suburbs
    ];
    const N = Math.min(REPAIR.count, spots.length);

    // gantry arch (2 posts + top emerald bar)
    const postGeo = new THREE.BoxGeometry(0.9, 6.6, 0.9);
    const barGeo = new THREE.BoxGeometry(15.2, 0.55, 1.1);
    const frameMat = new THREE.MeshStandardMaterial({ color: 0x0a1418, metalness: 0.7, roughness: 0.35 });
    const neonMat = new THREE.MeshBasicMaterial({ color: 0x00ffb2 });
    const padGeo = new THREE.PlaneGeometry(13.2, 12.5);
    padGeo.rotateX(-Math.PI / 2);
    const padMat = new THREE.MeshBasicMaterial({
      color: 0x00ffb2, transparent: true, opacity: 0.24,
      blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
    });
    const beamGeo = new THREE.CylinderGeometry(0.45, 1.15, 28, 8, 1, true);
    beamGeo.translate(0, 14, 0);
    const beamMat = new THREE.MeshBasicMaterial({
      color: 0x00ffb2, transparent: true, opacity: 0.14,
      blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
    });

    const posts = new THREE.InstancedMesh(postGeo, frameMat, N * 2);
    const bars = new THREE.InstancedMesh(barGeo, neonMat, N);
    this.repairPadMesh = new THREE.InstancedMesh(padGeo, padMat, N);
    this.repairBeamMesh = new THREE.InstancedMesh(beamGeo, beamMat, N);

    const m4 = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const v = new THREE.Vector3();
    const s = new THREE.Vector3(1, 1, 1);

    for (let i = 0; i < N; i++) {
      const sp = spots[i];
      const heading = sp.alongX ? Math.PI / 2 : 0;
      q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), heading);
      const lx = Math.cos(heading), lz = -Math.sin(heading);
      v.set(sp.x + lx * 7.2, 3.3, sp.z + lz * 7.2); m4.compose(v, q, s); posts.setMatrixAt(i * 2, m4);
      v.set(sp.x - lx * 7.2, 3.3, sp.z - lz * 7.2); m4.compose(v, q, s); posts.setMatrixAt(i * 2 + 1, m4);
      v.set(sp.x, 6.6, sp.z); m4.compose(v, q, s); bars.setMatrixAt(i, m4);
      v.set(sp.x, 0.06, sp.z); m4.compose(v, q, s); this.repairPadMesh.setMatrixAt(i, m4);
      v.set(sp.x, 0, sp.z); m4.compose(v, q, s); this.repairBeamMesh.setMatrixAt(i, m4);
      this.repairBays.push({ x: sp.x, z: sp.z, heading, cooldown: 0, idx: i });
    }
    for (const m of [posts, bars, this.repairPadMesh, this.repairBeamMesh]) {
      m.instanceMatrix.needsUpdate = true;
      m.frustumCulled = false;
      this.group.add(m);
    }
  }

  // ------------------------------------------------------------------
  // Speed Trap gantries across wide 25m straightaways across all 5 biomes
  // ------------------------------------------------------------------
  private buildSpeedTraps(): void {
    const spots: { x: number; z: number; alongX: boolean }[] = [
      { x: 2.5 * PITCH,   z: 0,            alongX: true },
      { x: -2.5 * PITCH,  z: 0,            alongX: true },
      { x: 4.5 * PITCH,   z: 3 * PITCH,    alongX: true },
      { x: -4.5 * PITCH,  z: -3 * PITCH,   alongX: true },
      { x: 2.5 * PITCH,   z: 5 * PITCH,    alongX: true },
      { x: -2.5 * PITCH,  z: -5 * PITCH,   alongX: true },
      { x: 0,             z: 1.5 * PITCH,  alongX: false },
      { x: 0,             z: -2.5 * PITCH, alongX: false },
      { x: 4 * PITCH,     z: -1.5 * PITCH, alongX: false },
      { x: -4 * PITCH,    z: 2.5 * PITCH,  alongX: false },
      { x: 8.5 * PITCH,   z: 0,            alongX: true },   // Jungle avenue
      { x: -8.5 * PITCH,  z: 2 * PITCH,    alongX: true },   // Suburbs boulevard
      { x: 0,             z: -9.5 * PITCH, alongX: false },  // Coastal Harbor straight
      { x: 0,             z: 9.5 * PITCH,  alongX: false },  // Industrial Stunt Canyon
      { x: 8 * PITCH,     z: 6.5 * PITCH,  alongX: false },  // Deep Jungle
      { x: -8 * PITCH,    z: -8.5 * PITCH, alongX: false },  // West Harbor
    ];
    const N = Math.min(SPEED_TRAP.count, spots.length);

    const postGeo = new THREE.BoxGeometry(0.45, 7.6, 0.45);
    const barGeo = new THREE.BoxGeometry(25.8, 0.42, 0.45);
    const stripGeo = new THREE.PlaneGeometry(24.0, 1.5);
    stripGeo.rotateX(-Math.PI / 2);

    const postMat = new THREE.MeshStandardMaterial({ color: 0x222938, metalness: 0.7, roughness: 0.35 });
    const barMat = new THREE.MeshBasicMaterial({ color: 0x38d8ff });
    const stripMat = new THREE.MeshBasicMaterial({
      color: 0x38d8ff, transparent: true, opacity: 0.26,
      blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
    });

    const posts = new THREE.InstancedMesh(postGeo, postMat, N * 2);
    this.trapBarMesh = new THREE.InstancedMesh(barGeo, barMat, N);
    this.trapStripMesh = new THREE.InstancedMesh(stripGeo, stripMat, N);

    const m4 = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const v = new THREE.Vector3();
    const s = new THREE.Vector3(1, 1, 1);

    for (let i = 0; i < N; i++) {
      const sp = spots[i];
      const heading = sp.alongX ? Math.PI / 2 : 0;
      q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), heading);
      const lx = Math.cos(heading), lz = -Math.sin(heading);
      v.set(sp.x + lx * 12.6, 3.8, sp.z + lz * 12.6); m4.compose(v, q, s); posts.setMatrixAt(i * 2, m4);
      v.set(sp.x - lx * 12.6, 3.8, sp.z - lz * 12.6); m4.compose(v, q, s); posts.setMatrixAt(i * 2 + 1, m4);
      v.set(sp.x, 7.5, sp.z); m4.compose(v, q, s); this.trapBarMesh.setMatrixAt(i, m4);
      v.set(sp.x, 0.055, sp.z); m4.compose(v, q, s); this.trapStripMesh.setMatrixAt(i, m4);
      this.speedTraps.push({ x: sp.x, z: sp.z, heading, cooldown: 0, bestKmh: 0, idx: i });
    }
    for (const m of [posts, this.trapBarMesh, this.trapStripMesh]) {
      m.instanceMatrix.needsUpdate = true;
      m.frustumCulled = false;
      this.group.add(m);
    }
  }

  sampleSpeedTrap(x: number, z: number): SpeedTrap | null {
    for (let i = 0; i < this.speedTraps.length; i++) {
      const tr = this.speedTraps[i];
      if (tr.cooldown > 0) continue;
      if (Math.hypot(x - tr.x, z - tr.z) <= SPEED_TRAP.radius) return tr;
    }
    return null;
  }

  sampleRepairBay(x: number, z: number): RepairBay | null {
    for (let i = 0; i < this.repairBays.length; i++) {
      const b = this.repairBays[i];
      if (b.cooldown > 0) continue;
      if (Math.hypot(x - b.x, z - b.z) <= REPAIR.radius) return b;
    }
    return null;
  }

  breakBarrier(b: Barrier, dirX = 0, dirZ = 1): void {
    b.active = false;
    const meshes: THREE.InstancedMesh[] | undefined = b.breaker
      ? (this as any).breakerMeshes
      : (this as any).barrierMeshes;
    if (b.breaker) {
      const len = Math.hypot(dirX, dirZ);
      b.fallDirX = len > 0.01 ? dirX / len : 0;
      b.fallDirZ = len > 0.01 ? dirZ / len : 1;
      b.fallT = 0.001;
      // immediately drop the sky beacon so radar/eyes know this breaker was spent
      if (meshes && meshes[3]) {
        const m4 = new THREE.Matrix4().makeScale(0.0001, 0.0001, 0.0001);
        m4.setPosition(b.x, -50, b.z);
        meshes[3].setMatrixAt(b.idx, m4);
        meshes[3].instanceMatrix.needsUpdate = true;
      }
      return;
    }
    if (meshes) {
      const m4 = new THREE.Matrix4();
      m4.makeScale(0.0001, 0.0001, 0.0001);
      m4.setPosition(b.x, -50, b.z);
      for (const mesh of meshes) {
        mesh.setMatrixAt(b.idx, m4);
        mesh.instanceMatrix.needsUpdate = true;
      }
    }
  }

  // restore all destructible barriers, pursuit breakers, and repair bays between runs
  reset(): void {
    const barrierMeshes: THREE.InstancedMesh[] | undefined = (this as any).barrierMeshes;
    const breakerMeshes: THREE.InstancedMesh[] | undefined = (this as any).breakerMeshes;
    const m4 = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const v = new THREE.Vector3();
    const s = new THREE.Vector3(1, 1, 1);
    const up = new THREE.Vector3(0, 1, 0);

    for (const b of this.barriers) {
      if (b.active && !b.fallT) continue;
      b.active = true;
      b.fallT = 0;
      if (b.breaker && breakerMeshes) {
        q.setFromAxisAngle(up, 0);
        v.set(b.x, 3.7, b.z); m4.compose(v, q, s); breakerMeshes[0].setMatrixAt(b.idx, m4);
        v.set(b.x, 7.6, b.z); m4.compose(v, q, s); breakerMeshes[1].setMatrixAt(b.idx, m4);
        v.set(b.x, 4.6, b.z); m4.compose(v, q, s); breakerMeshes[2].setMatrixAt(b.idx, m4);
        if (breakerMeshes[3]) {
          v.set(b.x, 0, b.z); m4.compose(v, q, s); breakerMeshes[3].setMatrixAt(b.idx, m4);
        }
      } else if (!b.breaker && barrierMeshes) {
        q.setFromAxisAngle(up, b.heading);
        v.set(b.x, 0.5, b.z); m4.compose(v, q, s); barrierMeshes[0].setMatrixAt(b.idx, m4);
        v.set(b.x, 1.05, b.z); m4.compose(v, q, s); barrierMeshes[1].setMatrixAt(b.idx, m4);
      }
    }
    if (barrierMeshes) for (const m of barrierMeshes) m.instanceMatrix.needsUpdate = true;
    if (breakerMeshes) for (const m of breakerMeshes) m.instanceMatrix.needsUpdate = true;

    for (const bay of this.repairBays) {
      bay.cooldown = 0;
      if (this.repairPadMesh && this.repairBeamMesh) {
        q.setFromAxisAngle(up, bay.heading);
        v.set(bay.x, 0.06, bay.z); m4.compose(v, q, s); this.repairPadMesh.setMatrixAt(bay.idx, m4);
        v.set(bay.x, 0, bay.z); m4.compose(v, q, s); this.repairBeamMesh.setMatrixAt(bay.idx, m4);
      }
    }
    if (this.repairPadMesh) this.repairPadMesh.instanceMatrix.needsUpdate = true;
    if (this.repairBeamMesh) this.repairBeamMesh.instanceMatrix.needsUpdate = true;

    for (const tr of this.speedTraps) {
      tr.cooldown = 0;
      tr.bestKmh = 0;
      if (this.trapStripMesh && this.trapBarMesh) {
        q.setFromAxisAngle(up, tr.heading);
        m4.compose(v.set(tr.x, 0.055, tr.z), q, s);
        this.trapStripMesh.setMatrixAt(tr.idx, m4);
        m4.compose(v.set(tr.x, 7.1, tr.z), q, s);
        this.trapBarMesh.setMatrixAt(tr.idx, m4);
      }
    }
    if (this.trapStripMesh) this.trapStripMesh.instanceMatrix.needsUpdate = true;
    if (this.trapBarMesh) this.trapBarMesh.instanceMatrix.needsUpdate = true;

    for (let i = 0; i < this.skyRings.length; i++) {
      this.skyRings[i].cooldown = 0;
      const g = this.skyRingGroups[i];
      if (g) { g.visible = true; g.scale.setScalar(1); }
    }
  }

  // ------------------------------------------------------------------
  // GPU rain: one LineSegments draw, all motion computed in the vertex
  // shader. The volume follows the camera so it always surrounds the player.
  // ------------------------------------------------------------------
  private buildRain(): void {
    const DROPS = 320;
    const R = 66, H = 52;
    const pos = new Float32Array(DROPS * 2 * 3);   // x, y(unused), z
    const aEnd = new Float32Array(DROPS * 2);       // 0 = streak top, 1 = bottom
    const aSeed = new Float32Array(DROPS * 2);      // per-drop fall phase
    for (let i = 0; i < DROPS; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = Math.sqrt(Math.random()) * R;
      const x = Math.cos(a) * r, z = Math.sin(a) * r;
      const seed = Math.random();
      for (let v = 0; v < 2; v++) {
        const o = (i * 2 + v) * 3;
        pos[o] = x; pos[o + 1] = 0; pos[o + 2] = z;
        aEnd[i * 2 + v] = v;
        aSeed[i * 2 + v] = seed;
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('aEnd', new THREE.BufferAttribute(aEnd, 1));
    geo.setAttribute('aSeed', new THREE.BufferAttribute(aSeed, 1));
    this.rainMat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, fog: false,
      uniforms: { uTime: { value: 0 } },
      vertexShader: /* glsl */ `
        attribute float aEnd;
        attribute float aSeed;
        uniform float uTime;
        varying float vFade;
        void main() {
          float h = ${H}.0;
          // fall loop: each drop cycles top -> ground at its own phase
          float yy = h * (1.0 - fract(aSeed + uTime * 0.36));
          float streak = 1.5;
          float slant = 2.6; // slight wind slant
          vec3 p = vec3(position.x - slant * aEnd, yy - aEnd * streak, position.z);
          vFade = clamp(yy / 9.0, 0.05, 1.0);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        }`,
      fragmentShader: /* glsl */ `
        varying float vFade;
        void main() {
          gl_FragColor = vec4(0.62, 0.76, 0.94, 0.13 * vFade);
        }`,
    });
    this.rainMesh = new THREE.LineSegments(geo, this.rainMat);
    this.rainMesh.frustumCulled = false;
    this.rainMesh.renderOrder = 3;
    this.group.add(this.rainMesh);
  }

  // ------------------------------------------------------------------
  // world queries
  // ------------------------------------------------------------------

  private qOut: { x: number; z: number; aabb: Aabb }[] = [];

  // resolve a circle against static AABBs; returns contact list (max 4)
  // is the point under cover (tunnel / overpass deck): breaks line of sight
  isCovered(x: number, z: number): boolean {
    for (const c of this.coveredZones) {
      if (x >= c.minX && x <= c.maxX && z >= c.minZ && z <= c.maxZ) return true;
    }
    return false;
  }

  // ------------------------------------------------------------------
  resolveCircle(x: number, z: number, r: number, out: Contact[]): Contact[] {
    out.length = 0;
    this.staticHash.query(x, z, r + 1, this.qOut);
    for (let i = 0; i < this.qOut.length && out.length < 4; i++) {
      const b = this.qOut[i].aabb;
      const cx = Math.max(b.minX, Math.min(x, b.maxX));
      const cz = Math.max(b.minZ, Math.min(z, b.maxZ));
      let dx = x - cx, dz = z - cz;
      let d = Math.hypot(dx, dz);
      if (d >= r) continue;
      if (d < 1e-6) {
        // center inside: push along the min-penetration axis
        const px = Math.min(x - b.minX, b.maxX - x);
        const pz = Math.min(z - b.minZ, b.maxZ - z);
        if (px < pz) { dx = (x - b.minX < b.maxX - x) ? -1 : 1; dz = 0; d = 0.001; }
        else { dx = 0; dz = (z - b.minZ < b.maxZ - z) ? -1 : 1; d = 0.001; }
      }
      const nx = dx / d, nz = dz / d;
      out.push({ nx, nz, pen: r - d });
    }
    return out;
  }

  private bOut: Barrier[] = [];
  sampleBarrier(x: number, z: number, r: number): Barrier | null {
    this.barrierHash.query(x, z, r + 3, this.bOut);
    for (let i = 0; i < this.bOut.length; i++) {
      const b = this.bOut[i];
      if (!b.active) continue;
      if (Math.hypot(b.x - x, b.z - z) < r + 2.5) return b;
    }
    return null;
  }

  groundInfoAt(x: number, z: number, currentY?: number): { h: number; isRamp: boolean } {
    let bestH = 0;
    let isRamp = false;

    // 1. Elevated Jungle Highway Bridges (elevation-aware so perpendicular roads flow smoothly underneath!)
    for (let i = 0; i < this.bridges.length; i++) {
      const b = this.bridges[i];
      if (x < b.x0 || x > b.x1 || Math.abs(z - b.z) > b.halfW + 0.4) continue;
      const res = this.bridgeHeightAt(b, x);
      if (res.h <= 0) continue;
      if (currentY !== undefined && res.h > currentY + 3.6) continue;
      if (res.h > bestH) {
        bestH = res.h;
        isRamp = res.isRamp;
      }
    }

    // 2. All 64+ High-Air Launch Ramps & Mega Jump Kickers
    for (let i = 0; i < this.ramps.length; i++) {
      const rp = this.ramps[i];
      if (x < rp.minX || x > rp.maxX || z < rp.minZ || z > rp.maxZ) continue;
      const dx = x - rp.x, dz = z - rp.z;
      const t = (dx * rp.dx + dz * rp.dz) / rp.len;
      const rh = Math.max(0, Math.min(1, t)) * rp.h;
      if (currentY !== undefined && rh > currentY + 3.2) continue;
      if (rh > bestH) {
        bestH = rh;
        isRamp = true;
      }
    }

    return { h: bestH, isRamp };
  }

  groundHeightAt(x: number, z: number, currentY?: number): number {
    return this.groundInfoAt(x, z, currentY).h;
  }

  // ------------------------------------------------------------------
  update(time: number, dt: number, reducedFlash: boolean, camX = 0, camZ = 0): void {
    // sky dome, giant super-moon, galaxy & stars follow camera so they stay monumental everywhere!
    this.skyGroup.position.set(camX, 0, camZ);
    if (this.starMat) this.starMat.uniforms.uTime.value = time;
    // rain follows the camera
    this.rainMesh.position.set(camX, 0, camZ);
    this.rainMat.uniforms.uTime.value = time;
    // rooftop beacons blink (aviation style)
    if (this.beaconMesh) this.beaconMesh.visible = (time % 1.5) < 0.14;
    // rotate iconic landmark holographic crown rings
    for (let i = 0; i < this.landmarkRings.length; i++) {
      this.landmarkRings[i].rotation.z = time * (i % 2 === 0 ? 0.42 : -0.36);
    }
    // sweep rotating Coastal Lighthouse volumetric beacon across the northern ocean!
    if (this.lighthouseBeam) this.lighthouseBeam.rotation.y = time * 0.62;
    // animate floating neon Stunt Boost Sky-Rings (spin + bob + cooldown respawn)
    for (let i = 0; i < this.skyRings.length; i++) {
      const r = this.skyRings[i];
      const g = this.skyRingGroups[i];
      if (!g) continue;
      if (r.cooldown > 0 && dt > 0) {
        r.cooldown = Math.max(0, r.cooldown - dt);
      }
      if (r.cooldown > 0) {
        g.visible = false;
      } else {
        g.visible = true;
        g.position.y = r.y + Math.sin(time * 2.6 + i * 0.9) * 0.42;
        if (g.children[0]) g.children[0].rotation.z = time * 0.95 + i;
        if (g.children[1]) g.children[1].rotation.z = -time * 1.45 - i;
      }
    }
    // glide live elevated Cyber-Express Sky-Trains smoothly across their skyways!
    for (let i = 0; i < this.skyTrains.length; i++) {
      const tr = this.skyTrains[i];
      const span = tr.max - tr.min;
      const u = (((tr.phase + (time * tr.speed) / span) % 1) + 1) % 1;
      const pos = tr.min + u * span;
      if (tr.axis === 'x') {
        tr.group.position.set(pos, tr.y, tr.fixed);
        tr.group.rotation.y = tr.speed >= 0 ? 0 : Math.PI;
      } else {
        tr.group.position.set(tr.fixed, tr.y, pos);
        tr.group.rotation.y = tr.speed >= 0 ? -Math.PI / 2 : Math.PI / 2;
      }
    }
    // subtle flicker on a few billboards
    for (let i = 0; i < this.billboardMats.length; i++) {
      if (hash01(i) < 0.3) {
        const f = 0.82 + 0.18 * Math.sin(time * (7 + i) + i * 3);
        this.billboardMats[i].opacity = f;
      }
    }
    // arch gentle pulse
    const pulse = reducedFlash ? 0.85 : 0.78 + 0.16 * Math.sin(time * 1.6);
    for (let i = 0; i < this.archMats.length; i++) {
      const base = i % 3 === 0 ? [0.89, 0.66, 0.34] : [0.48, 0.76, 0.88];
      this.archMats[i].color.setRGB(base[0] * pulse, base[1] * pulse, base[2] * pulse);
    }
    // subtle moonlight glow
    this.sunMat.opacity = 0.90 + 0.04 * Math.sin(time * 0.5);
    // steady warm tunnel lights (zero harsh strobing)
    for (let i = 0; i < this.tunnelLights.length; i++) {
      this.tunnelLights[i].intensity = 15 + 1.5 * Math.sin(time * 2.2 + i * 2.4);
    }

    // animate collapsing pursuit breakers
    const breakerMeshes: THREE.InstancedMesh[] | undefined = (this as any).breakerMeshes;
    if (breakerMeshes && dt > 0) {
      let dirty = false;
      for (let i = 0; i < this.barriers.length; i++) {
        const b = this.barriers[i];
        if (!b.breaker || !b.fallT || b.fallT <= 0) continue;
        dirty = true;
        b.fallT += dt / 0.85;
        if (b.fallT <= 1.05) {
          const prog = Math.min(1, b.fallT);
          const ang = prog * prog * (Math.PI * 0.48);
          this.animAxis.set(b.fallDirZ ?? 1, 0, -(b.fallDirX ?? 0)).normalize();
          this.animQ.setFromAxisAngle(this.animAxis, ang);
          const heights = [3.7, 7.6, 4.6];
          for (let part = 0; part < 3; part++) {
            this.animV.set(0, heights[part], 0).applyQuaternion(this.animQ);
            this.animV.x += b.x;
            this.animV.z += b.z;
            this.animM4.compose(this.animV, this.animQ, this.animS);
            breakerMeshes[part].setMatrixAt(b.idx, this.animM4);
          }
        } else if (b.fallT > 5.5) {
          // clean up fallen rubble after lingering
          b.fallT = 0;
          this.animM4.makeScale(0.0001, 0.0001, 0.0001);
          this.animM4.setPosition(b.x, -50, b.z);
          for (let part = 0; part < 3; part++) {
            breakerMeshes[part].setMatrixAt(b.idx, this.animM4);
          }
        }
      }
      if (dirty) {
        for (let part = 0; part < 3; part++) breakerMeshes[part].instanceMatrix.needsUpdate = true;
      }
    }

    // repair bay cooldowns & pulsing pads/beams
    if (this.repairPadMesh && this.repairBeamMesh && dt > 0) {
      let rDirty = false;
      for (let i = 0; i < this.repairBays.length; i++) {
        const bay = this.repairBays[i];
        const wasCooling = bay.cooldown > 0;
        if (wasCooling) {
          bay.cooldown = Math.max(0, bay.cooldown - dt);
          if (bay.cooldown === 0) {
            this.animQ.setFromAxisAngle(this.animAxis.set(0, 1, 0), bay.heading);
            this.animV.set(bay.x, 0.06, bay.z);
            this.animM4.compose(this.animV, this.animQ, this.animS);
            this.repairPadMesh.setMatrixAt(bay.idx, this.animM4);
            this.animV.set(bay.x, 0, bay.z);
            this.animM4.compose(this.animV, this.animQ, this.animS);
            this.repairBeamMesh.setMatrixAt(bay.idx, this.animM4);
            rDirty = true;
          } else {
            this.animM4.makeScale(0.0001, 0.0001, 0.0001);
            this.animM4.setPosition(bay.x, -50, bay.z);
            this.repairPadMesh.setMatrixAt(bay.idx, this.animM4);
            this.repairBeamMesh.setMatrixAt(bay.idx, this.animM4);
            rDirty = true;
          }
        }
      }
      if (rDirty) {
        this.repairPadMesh.instanceMatrix.needsUpdate = true;
        this.repairBeamMesh.instanceMatrix.needsUpdate = true;
      }
      (this.repairPadMesh.material as THREE.MeshBasicMaterial).opacity = 0.18 + 0.09 * Math.sin(time * 4.5);
    }

    // speed trap cooldowns & holographic ground strip pulse
    if (this.trapStripMesh && dt > 0) {
      let tDirty = false;
      for (let i = 0; i < this.speedTraps.length; i++) {
        const tr = this.speedTraps[i];
        if (tr.cooldown > 0) {
          tr.cooldown = Math.max(0, tr.cooldown - dt);
          this.animQ.setFromAxisAngle(this.animAxis.set(0, 1, 0), tr.heading);
          if (tr.cooldown === 0) {
            this.animV.set(tr.x, 0.055, tr.z);
            this.animM4.compose(this.animV, this.animQ, this.animS);
          } else {
            this.animM4.makeScale(0.0001, 0.0001, 0.0001);
            this.animM4.setPosition(tr.x, -50, tr.z);
          }
          this.trapStripMesh.setMatrixAt(tr.idx, this.animM4);
          tDirty = true;
        }
      }
      if (tDirty) this.trapStripMesh.instanceMatrix.needsUpdate = true;
      (this.trapStripMesh.material as THREE.MeshBasicMaterial).opacity = 0.22 + 0.08 * Math.sin(time * 5);
    }
  }
}
