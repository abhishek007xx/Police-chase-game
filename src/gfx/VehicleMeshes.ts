// Instanced rendering for the police army (body + cabin + flashing lightbar
// + push bar + side glow band), drones, blob shadows, and the bespoke
// extruded-wedge player supercar with drift-reactive lighting.

import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { mergeStaticGroupByMaterial } from '../utils/MergeByMaterial';
import { POLICE_TYPES, POLICE_POOL_CAP, type CarDef, type CarProfile } from '../core/Config';
import type { PoliceType } from '../types';
import type { PoliceEnt, DroneState, HeliState, SpikeStrip, TrafficEnt, CheckpointState, RivalEnt } from '../types';

const WRECK_COLOR = new THREE.Color(0x282f3c);
const LIVE_LIVERY_TINT = new THREE.Color(0xffffff);
// High-visibility iconic police fleet liveries (fallback tint before police_livery.jpg loads)
const BODY_COLORS: Record<PoliceType, THREE.Color> = {
  SEDAN:       new THREE.Color(0xf2f7ff), // crisp highway-patrol Arctic White cruiser
  INTERCEPTOR: new THREE.Color(0xdce8ff), // liquid pearl-silver sports interceptor
  SUV:         new THREE.Color(0x5c84bc), // bold tactical cobalt-steel SWAT SUV (clearly readable at night!)
  SUPER:       new THREE.Color(0xfff0cc), // pearl champagne-gold Apex hyper-interceptor
  TRUCK:       new THREE.Color(0x7086a4), // armored titanium-slate 6x6 SWAT Rhino truck
  BIKE:        new THREE.Color(0xf6faff), // glossy white/blue high-speed patrol superbike
};
const BAND_COLORS: Record<PoliceType, THREE.Color> = {
  SEDAN:       new THREE.Color(0.20, 0.56, 1.35), // bold highway patrol royal-blue side stripe
  INTERCEPTOR: new THREE.Color(1.35, 0.28, 0.34), // vivid crimson pursuit stripe
  SUV:         new THREE.Color(0.32, 0.98, 1.35), // electric SWAT tactical cyan-blue stripe
  SUPER:       new THREE.Color(1.38, 1.05, 0.30), // championship gold Apex stripe
  TRUCK:       new THREE.Color(1.38, 0.84, 0.22), // high-vis hazard amber Rhino stripe
  BIKE:        new THREE.Color(0.24, 0.72, 1.38), // patrol blue fairing stripe
};
// crisp, high-visibility emergency LED colors (bright & readable from 180m+ without harsh glare)
const RED = new THREE.Color(1.92, 0.24, 0.30);
const BLUE = new THREE.Color(0.28, 0.88, 1.98);
const GOLD_BAR = new THREE.Color(1.88, 1.30, 0.36);
const MAG_BAR = new THREE.Color(1.78, 0.36, 1.48);
const RHINO_BAR = new THREE.Color(1.92, 0.98, 0.26);
const OFF = new THREE.Color(0.24, 0.28, 0.36);
const SCRATCH_BAR_L = new THREE.Color();
const SCRATCH_BAR_R = new THREE.Color();
const SCRATCH_SIREN_RED = new THREE.Color(0xff2845);
const SCRATCH_SIREN_BLUE = new THREE.Color(0x2884ff);
const HL_COL_POLICE = new THREE.Color(0.76, 0.90, 1.00);
const HL_COL_CIV = new THREE.Color(1.00, 0.94, 0.80);

// Soft forward-expanding twin headlight road beam mask (alphaMap green channel)
function headlightConeMask(): THREE.DataTexture {
  const size = 64;
  const data = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++) {
    // v = 0 at rear (car bumper), v = 1 at far forward tip
    const v = y / (size - 1);
    const lenFade = Math.sin(Math.min(1, v * 1.15) * Math.PI * 0.5) * Math.pow(1 - v, 1.15);
    const halfSpread = 0.26 + v * 0.68;
    for (let x = 0; x < size; x++) {
      const u = (2 * x + 1) / size - 1; // -1..+1 lateral
      const edge = 1 - THREE.MathUtils.smoothstep(Math.abs(u), halfSpread * 0.35, halfSpread);
      // Slight dual-beam lobe intensity near the car nose
      const lobe = 0.72 + 0.28 * Math.cos(Math.min(Math.PI, (Math.abs(u) - 0.16) * 4.5));
      const a = Math.max(0, Math.min(1, lenFade * edge * lobe));
      data[4 * (y * size + x) + 1] = Math.round(255 * a);
    }
  }
  const mask = new THREE.DataTexture(data, size, size);
  mask.minFilter = mask.magFilter = THREE.LinearFilter;
  mask.needsUpdate = true;
  return mask;
}

// Shared soft footprint. Three.js samples the green channel of alpha maps.
function footprintMask(): THREE.DataTexture {
  const size = 64;
  const data = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = (2 * x + 1) / size - 1, v = (2 * y + 1) / size - 1;
      const radius = Math.pow(u ** 4 + v ** 4, 0.25);
      data[4 * (y * size + x) + 1] = Math.round(255 * (1 - THREE.MathUtils.smoothstep(radius, 0.36, 1)));
    }
  }
  const mask = new THREE.DataTexture(data, size, size);
  mask.minFilter = mask.magFilter = THREE.LinearFilter;
  mask.needsUpdate = true;
  return mask;
}

// crisp high-visibility midnight automotive civilian paint palette
const CIV_PAINTS = [
  new THREE.Color(0xdce6f4), // pearl arctic white
  new THREE.Color(0xa8bdd6), // liquid chrome silver
  new THREE.Color(0x5894e6), // electric cobalt blue
  new THREE.Color(0xc84254), // sunset metallic crimson
  new THREE.Color(0x3cb2c2), // cyber midnight teal
  new THREE.Color(0xc8ab72), // warm champagne gold
];
const CIV_UC = new THREE.Color(0xc6d0df);   // unmarked: sleek satin silver
const CIV_WRECK = new THREE.Color(0x222630);
const CIV_TAIL_DIM = new THREE.Color(1.25, 0.16, 0.20);
const CIV_TAIL_BRIGHT = new THREE.Color(2.35, 0.28, 0.30);
const CIV_TAIL_OFF = new THREE.Color(0.10, 0.08, 0.08);
const BAND_OFF = new THREE.Color(0.14, 0.16, 0.20);

// per-type wheel dims: [radius, halfWidth]. Axle x-offset is computed from
// the body width (+ poke) so tires visibly protrude and read as wheels.
const WHEEL_DIM: Record<PoliceType, [number, number]> = {
  SEDAN: [0.42, 0.19],
  INTERCEPTOR: [0.42, 0.19],
  SUV: [0.56, 0.24],
  SUPER: [0.42, 0.18],
  TRUCK: [0.66, 0.28],
  BIKE: [0.36, 0.11],
};

// colored box helper (vertex colors) for merged light geometries
function cbox(w: number, h: number, d: number, x: number, y: number, z: number, r: number, g: number, b: number): THREE.BoxGeometry {
  const geo = new THREE.BoxGeometry(w, h, d);
  const n = geo.attributes.position.count;
  const col = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { col[i * 3] = r; col[i * 3 + 1] = g; col[i * 3 + 2] = b; }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  geo.translate(x, y, z);
  return geo;
}

// reusable sculpted vehicle extrude helper: (z, y) side-profile points -> beveled 3D body facing +Z
function extrudeProfile(pts: [number, number][], width: number, bevel = true): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) shape.lineTo(pts[i][0], pts[i][1]);
  shape.closePath();
  const depth = Math.max(0.2, width - (bevel ? 0.14 : 0));
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: bevel,
    bevelThickness: bevel ? 0.07 : 0,
    bevelSize: bevel ? 0.05 : 0,
    bevelSegments: bevel ? 2 : 1,
  });
  geo.rotateY(-Math.PI / 2);
  geo.translate(depth / 2, 0, 0);
  return geo;
}

export class VehicleMeshes {
  private bodies = new Map<PoliceType, THREE.InstancedMesh>();
  private cabins = new Map<PoliceType, THREE.InstancedMesh>();
  private barsL = new Map<PoliceType, THREE.InstancedMesh>();
  private barsR = new Map<PoliceType, THREE.InstancedMesh>();
  private pushes = new Map<PoliceType, THREE.InstancedMesh>();
  private bands = new Map<PoliceType, THREE.InstancedMesh>();
  private lights = new Map<PoliceType, THREE.InstancedMesh>();
  private wheelsMesh!: THREE.InstancedMesh;
  private freeSlots = new Map<PoliceType, number[]>();
  private tmpE = new THREE.Euler(0, 0, 0, 'YXZ');

  // dynamic red/blue police siren lights (pooled for closest units) + wet-road siren pools (1 instanced draw call!)
  private sirenLights: THREE.PointLight[] = [];
  private nearSirenCops: (PoliceEnt | null)[] = [null, null, null, null];
  private nearSirenDists: number[] = [Infinity, Infinity, Infinity, Infinity];
  private sirenPools!: THREE.InstancedMesh;
  private sirenPoolCol = new THREE.Color();
  private headlightPools!: THREE.InstancedMesh;
  private headlightPoolCount = 0;
  private headlightPoolCol = new THREE.Color();
  private policeShadows!: THREE.InstancedMesh;
  private policeFleetLoaded = false;
  sirenLightsEnabled = true;

  private drones!: THREE.InstancedMesh;
  private shadows!: THREE.InstancedMesh;
  private readonly footprint = footprintMask();
  private readonly hlConeMask = headlightConeMask();
  private tmpM4 = new THREE.Matrix4();
  private tmpQ = new THREE.Quaternion();
  private tmpP = new THREE.Vector3();
  private tmpS = new THREE.Vector3(1, 1, 1);
  private tmpQ2 = new THREE.Quaternion();
  private up = new THREE.Vector3(0, 1, 0);
  private flat = new THREE.Vector3(0, 0, 1);
  private axisX = new THREE.Vector3(1, 0, 0);
  private axisZ = new THREE.Vector3(0, 0, 1);

  // player car visuals
  playerGroup: THREE.Group;
  private curCarProfile: CarProfile = 'wedge';
  private coupe?: THREE.Group;
  private cyberHypercar?: THREE.Group;
  private cyberPlateTex?: THREE.CanvasTexture;
  private proceduralBody!: THREE.Group;
  private plate!: THREE.Mesh;
  private badges!: [THREE.Mesh, THREE.Mesh];
  private customPaintHex = 0xd8e2ee;
  private customNeonHex = 0x00f0ff;
  private customFlameHex = 0x66e6ff;
  private pWheels: THREE.Group[] = [];
  private pWheelSpinners: THREE.Group[] = [];
  private pHeadSpots: THREE.SpotLight[] = [];
  private pShellMat!: THREE.MeshPhysicalMaterial;
  private pBrakeMat!: THREE.MeshStandardMaterial;
  private pHeadMat!: THREE.MeshStandardMaterial;
  private pStripMat!: THREE.MeshBasicMaterial;
  private pNitroMat!: THREE.MeshBasicMaterial;
  private pUnderMat!: THREE.MeshBasicMaterial;
  private pDiscMat!: THREE.MeshBasicMaterial;
  private pBrakeGlow!: THREE.Sprite;
  private pContactShadow!: THREE.Mesh;
  private pFlames: THREE.Mesh[] = [];
  private pHeadCones: THREE.Mesh[] = [];
  private tailRibbonMesh!: THREE.Mesh;
  private tailRibbonPos!: Float32Array;
  private tailRibbonCol!: Float32Array;
  private tailHistL: { x: number; y: number; z: number }[] = [];
  private tailHistR: { x: number; y: number; z: number }[] = [];
  private tailLastX = 0;
  private tailLastZ = 0;
  private tailInit = false;
  // Ground-hugging Neon Plasma Drift Tire Ribbons (zero-alloc DynamicDrawUsage!)
  private driftRibbonMesh!: THREE.Mesh;
  private driftRibbonPos!: Float32Array;
  private driftRibbonCol!: Float32Array;
  private driftHistL: { x: number; y: number; z: number; nx: number; nz: number; a: number }[] = [];
  private driftHistR: { x: number; y: number; z: number; nx: number; nz: number; a: number }[] = [];
  private driftNeonCol = new THREE.Color(0x00f0ff);
  private bmwBadgeTex: THREE.CanvasTexture | null = null;
  private bmwPlateTex: THREE.CanvasTexture | null = null;

  // Gauntlet checkpoint beacon
  private cpGroup!: THREE.Group;
  private cpInner!: THREE.Mesh;
  private cpBeam!: THREE.Mesh;

  // helicopters (pool of 2 for Heat 5+ air support) + SWAT fast-rope & trooper!
  private heliUnits: {
    group: THREE.Group;
    hullGroup: THREE.Group;
    rotor: THREE.Mesh;
    tailRotor: THREE.Mesh;
    strip: THREE.Mesh;
    spot: THREE.SpotLight;
    cone: THREE.Mesh;
    groundPool: THREE.Mesh;
  }[] = [];
  heliLightOn = false;
  private swatRope!: THREE.Mesh;
  private swatTrooper!: THREE.Group;
  private swatVisorMat!: THREE.MeshBasicMaterial;
  private swatVecA = new THREE.Vector3();
  private swatVecB = new THREE.Vector3();
  private swatDir = new THREE.Vector3();

  // spike strips (deployable tire-shredder lines)
  private spikeMesh!: THREE.InstancedMesh;
  private freeSpikeSlots: number[] = [];
  private spikeQ = new THREE.Quaternion();

  // civilian traffic (body + cabin + tail glow + headlights, instanced paint)
  private civBody!: THREE.InstancedMesh;
  private civCabin!: THREE.InstancedMesh;
  private civTail!: THREE.InstancedMesh;
  private civHead!: THREE.InstancedMesh;
  private civWheelSpin = 0;

  // underground blacklist AI rival supercars (4 instanced draw calls total!)
  private rivalBody!: THREE.InstancedMesh;
  private rivalTrim!: THREE.InstancedMesh;
  private rivalNeon!: THREE.InstancedMesh;
  private rivalFlame!: THREE.InstancedMesh;
  private rivalCol = new THREE.Color();

  constructor(scene: THREE.Scene) {
    this.buildPolice(scene);
    this.buildDrones(scene);
    this.buildShadows(scene);
    this.buildSpikes(scene);
    this.buildTraffic(scene);
    this.buildRivals(scene);
    this.playerGroup = this.buildPlayer(scene);
    this.buildTailRibbons(scene);
    this.heliUnits.push(this.buildHeli(scene), this.buildHeli(scene));
    this.buildSwatGear(scene);
    this.buildCheckpoint(scene);
    // Async Blender 5.3.1 police fleet, tactical chopper & sculpted alloy wheel swap (zero extra draw calls!)
    this.loadPoliceFleetGLB();
  }

  private loadPoliceFleetGLB(): void {
    if (typeof window === 'undefined') return;
    const liveryTex = new THREE.TextureLoader().load('./textures/police_livery.jpg');
    liveryTex.colorSpace = THREE.SRGBColorSpace;
    liveryTex.flipY = false;
    liveryTex.anisotropy = 8;

    new GLTFLoader().load('./models/police_fleet.glb', (gltf) => {
      const types: PoliceType[] = ['SEDAN', 'INTERCEPTOR', 'SUV', 'SUPER', 'TRUCK', 'BIKE'];
      const byName = new Map<string, THREE.BufferGeometry>();
      gltf.scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh && obj.geometry) {
          byName.set(obj.name, obj.geometry);
        }
      });
      const darkTrimMat = new THREE.MeshStandardMaterial({
        color: 0x202736, metalness: 0.78, roughness: 0.30, envMapIntensity: 1.35,
      });
      for (const t of types) {
        const bGeo = byName.get(`${t}_Body`);
        const cGeo = byName.get(`${t}_Cabin`);
        const tGeo = byName.get(`${t}_Trim`);
        const body = this.bodies.get(t);
        const cabin = this.cabins.get(t);
        const push = this.pushes.get(t);
        const band = this.bands.get(t);
        if (bGeo && body) {
          const old = body.geometry;
          body.geometry = bGeo;
          const bMat = body.material as THREE.MeshPhysicalMaterial;
          bMat.map = liveryTex;
          bMat.emissiveMap = liveryTex;
          bMat.emissive.setHex(0xffffff);
          bMat.emissiveIntensity = 0.28;
          bMat.clearcoat = 1.0;
          bMat.clearcoatRoughness = 0.08;
          bMat.roughness = 0.18;
          bMat.metalness = t === 'SUPER' || t === 'TRUCK' ? 0.50 : 0.36;
          bMat.envMapIntensity = 2.20;
          bMat.needsUpdate = true;
          old.dispose();
        }
        if (cGeo && cabin) {
          const old = cabin.geometry;
          cabin.geometry = cGeo;
          old.dispose();
        }
        if (tGeo && push) {
          const old = push.geometry;
          push.geometry = tGeo;
          push.material = darkTrimMat;
          old.dispose();
        }
        // Hide legacy flat box band once UV-mapped livery doors & sculpted wheel arches are live!
        if (band) band.visible = false;
      }
      this.policeFleetLoaded = true;

      const wGeo = byName.get('POLICE_Wheel');
      if (wGeo && this.wheelsMesh) {
        const old = this.wheelsMesh.geometry;
        this.wheelsMesh.geometry = wGeo;
        old.dispose();
      }

      const heliBodyGeo = byName.get('HELI_Body');
      const heliGlassGeo = byName.get('HELI_Glass');
      const heliTrimGeo = byName.get('HELI_Trim');
      const heliMainRotorGeo = byName.get('HELI_MainRotor');
      const heliTailRotorGeo = byName.get('HELI_TailRotor');
      if (heliBodyGeo && heliGlassGeo) {
        const hBodyMat = new THREE.MeshPhysicalMaterial({
          color: 0x223654, emissive: 0x16263e, emissiveIntensity: 0.48,
          metalness: 0.68, roughness: 0.24, clearcoat: 0.92, envMapIntensity: 2.0,
        });
        const hGlassMat = new THREE.MeshPhysicalMaterial({
          color: 0x123254, emissive: 0x0a2238, emissiveIntensity: 0.38,
          metalness: 0.90, roughness: 0.06, clearcoat: 1.0, envMapIntensity: 2.2,
        });
        const hRotorMat = new THREE.MeshStandardMaterial({
          color: 0x1f2838, metalness: 0.80, roughness: 0.32,
        });
        for (const u of this.heliUnits) {
          u.hullGroup.clear();
          u.hullGroup.add(new THREE.Mesh(heliBodyGeo, hBodyMat));
          u.hullGroup.add(new THREE.Mesh(heliGlassGeo, hGlassMat));
          if (heliTrimGeo) u.hullGroup.add(new THREE.Mesh(heliTrimGeo, darkTrimMat));
          if (heliMainRotorGeo) {
            const oldR = u.rotor.geometry;
            u.rotor.geometry = heliMainRotorGeo;
            u.rotor.material = hRotorMat;
            u.rotor.position.y = 1.56;
            oldR.dispose();
          }
          if (heliTailRotorGeo) {
            const oldT = u.tailRotor.geometry;
            u.tailRotor.geometry = heliTailRotorGeo;
            u.tailRotor.material = hRotorMat;
            u.tailRotor.position.set(0.24, 0.72, -6.45);
            oldT.dispose();
          }
        }
      }
    }, undefined, () => { /* graceful procedural fallback */ });
  }

  private buildTailRibbons(scene: THREE.Scene): void {
    const N = 26;
    const triCount = (N - 1) * 2 * 2; // 2 ribbons, 2 tris per quad
    this.tailRibbonPos = new Float32Array(triCount * 3 * 3);
    this.tailRibbonCol = new Float32Array(triCount * 3 * 3);
    const geo = new THREE.BufferGeometry();
    const posAttr = new THREE.BufferAttribute(this.tailRibbonPos, 3);
    posAttr.setUsage(THREE.DynamicDrawUsage);
    const colAttr = new THREE.BufferAttribute(this.tailRibbonCol, 3);
    colAttr.setUsage(THREE.DynamicDrawUsage);
    geo.setAttribute('position', posAttr);
    geo.setAttribute('color', colAttr);
    const mat = new THREE.MeshBasicMaterial({
      vertexColors: true, transparent: true, opacity: 0.92,
      blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
    });
    this.tailRibbonMesh = new THREE.Mesh(geo, mat);
    this.tailRibbonMesh.frustumCulled = false;
    this.tailRibbonMesh.renderOrder = 4;
    scene.add(this.tailRibbonMesh);
    for (let i = 0; i < N; i++) {
      this.tailHistL.push({ x: 0, y: -10, z: 0 });
      this.tailHistR.push({ x: 0, y: -10, z: 0 });
    }

    // Dual Ground-Hugging Neon Plasma Drift Tire Ribbons (42 segments x 2 rear tires!)
    const DN = 42;
    const dTris = (DN - 1) * 2 * 2;
    this.driftRibbonPos = new Float32Array(dTris * 3 * 3);
    this.driftRibbonCol = new Float32Array(dTris * 3 * 3);
    const dGeo = new THREE.BufferGeometry();
    const dPosAttr = new THREE.BufferAttribute(this.driftRibbonPos, 3);
    dPosAttr.setUsage(THREE.DynamicDrawUsage);
    const dColAttr = new THREE.BufferAttribute(this.driftRibbonCol, 3);
    dColAttr.setUsage(THREE.DynamicDrawUsage);
    dGeo.setAttribute('position', dPosAttr);
    dGeo.setAttribute('color', dColAttr);
    const dMat = new THREE.MeshBasicMaterial({
      vertexColors: true, transparent: true, opacity: 0.90,
      blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
    });
    this.driftRibbonMesh = new THREE.Mesh(dGeo, dMat);
    this.driftRibbonMesh.frustumCulled = false;
    this.driftRibbonMesh.renderOrder = 3;
    scene.add(this.driftRibbonMesh);
    for (let i = 0; i < DN; i++) {
      this.driftHistL.push({ x: 0, y: -10, z: 0, nx: 1, nz: 0, a: 0 });
      this.driftHistR.push({ x: 0, y: -10, z: 0, nx: 1, nz: 0, a: 0 });
    }
  }

  // ------------------------------------------------------------------
  private buildPolice(scene: THREE.Scene): void {
    const types: PoliceType[] = ['SEDAN', 'INTERCEPTOR', 'SUV', 'SUPER', 'TRUCK', 'BIKE'];
    const bodyMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff, emissive: 0x1c2b44, emissiveIntensity: 0.44,
      metalness: 0.38, roughness: 0.22, clearcoat: 0.95, clearcoatRoughness: 0.10, envMapIntensity: 2.0,
    });
    const cabinMat = new THREE.MeshStandardMaterial({
      color: 0x111a28, metalness: 0.86, roughness: 0.16, envMapIntensity: 1.5,
    });
    const barMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const lightMat = new THREE.MeshBasicMaterial({ color: 0xffffff, vertexColors: true });
    const pushMat = new THREE.MeshStandardMaterial({
      color: 0x627084, metalness: 0.74, roughness: 0.30, envMapIntensity: 1.25,
    });
    // Reflective 3M police livery side stripe (pops clearly under streetlamps!)
    const bandMat = new THREE.MeshStandardMaterial({
      color: 0xffffff, emissive: 0x24344c, emissiveIntensity: 0.72, metalness: 0.22, roughness: 0.30,
    });

    // Helper to normalize indexed vs non-indexed geometries cleanly before merging
    const normNI = (list: THREE.BufferGeometry[]) => list.map(g => {
      const ni = g.index ? g.toNonIndexed() : g;
      if (!ni.attributes.normal) ni.computeVertexNormals();
      for (const k of Object.keys(ni.attributes)) {
        if (k !== 'position' && k !== 'normal') ni.deleteAttribute(k);
      }
      if (ni !== g) g.dispose();
      return ni;
    });

    // sculpted side silhouettes per police class: [bodyPts, cabinPts, roofY, barZ, pushY, hlY]
    const specs: Record<PoliceType, {
      body: [number, number][];
      cab: [number, number][];
      roofY: number; barZ: number; pushY: number; hlY: number;
    }> = {
      SEDAN: {
        body: [[-2.45, 0.34], [2.42, 0.34], [2.48, 0.66], [1.28, 0.92], [0.68, 1.52], [-0.88, 1.52], [-1.72, 1.02], [-2.45, 0.92]],
        cab:  [[-1.62, 1.02], [1.15, 0.94], [0.62, 1.48], [-0.82, 1.48]],
        roofY: 1.52, barZ: -0.10, pushY: 0.62, hlY: 0.74,
      },
      INTERCEPTOR: {
        body: [[-2.52, 0.30], [2.52, 0.30], [2.58, 0.56], [1.22, 0.84], [0.55, 1.38], [-0.95, 1.38], [-2.12, 0.98], [-2.54, 0.90]],
        cab:  [[-1.78, 0.98], [1.08, 0.86], [0.50, 1.34], [-0.88, 1.34]],
        roofY: 1.38, barZ: -0.18, pushY: 0.55, hlY: 0.66,
      },
      SUV: {
        body: [[-2.75, 0.48], [2.72, 0.48], [2.78, 1.02], [1.55, 1.24], [0.95, 2.08], [-2.42, 2.08], [-2.75, 1.54]],
        cab:  [[-2.32, 1.28], [1.38, 1.24], [0.88, 2.02], [-2.28, 2.02]],
        roofY: 2.08, barZ: -0.05, pushY: 0.88, hlY: 1.06,
      },
      SUPER: {
        body: [[-2.45, 0.24], [2.45, 0.24], [2.52, 0.42], [1.25, 0.68], [0.45, 1.18], [-0.72, 1.20], [-2.05, 0.88], [-2.45, 0.82]],
        cab:  [[-1.65, 0.86], [1.08, 0.70], [0.40, 1.14], [-0.68, 1.16]],
        roofY: 1.20, barZ: -0.15, pushY: 0.45, hlY: 0.56,
      },
      TRUCK: {
        body: [[-3.95, 0.56], [3.85, 0.56], [3.98, 1.50], [2.45, 1.76], [1.75, 2.82], [-3.90, 2.82]],
        cab:  [[0.40, 1.80], [2.25, 1.80], [1.68, 2.72], [0.40, 2.72]],
        roofY: 2.82, barZ: 1.10, pushY: 1.10, hlY: 1.36,
      },
      BIKE: {
        // Sleek sporty Kawasaki/BMW police superbike fairing + fuel tank + rear tail cowl
        body: [[-1.08, 0.42], [0.98, 0.40], [1.14, 0.86], [0.68, 1.08], [0.20, 0.98], [-0.36, 0.76], [-1.06, 0.96]],
        cab:  [[-0.30, 0.84], [0.55, 0.92], [0.76, 1.22], [0.45, 1.22]],
        roofY: 1.24, barZ: -0.92, pushY: 0.56, hlY: 0.84,
      },
    };

    for (const t of types) {
      const def = POLICE_TYPES[t];
      const cap = POLICE_POOL_CAP[t];
      const sp = specs[t];

      const bodyGeo = extrudeProfile(sp.body, t === 'BIKE' ? 0.56 : def.w, true);
      const body = new THREE.InstancedMesh(bodyGeo, bodyMat.clone(), cap);

      // Cabin / Dark Trim (for BIKE: crouched visored police officer rider + windshield + handlebars!)
      let cabinGeo: THREE.BufferGeometry;
      if (t === 'BIKE') {
        const riderParts: THREE.BufferGeometry[] = [
          extrudeProfile(sp.cab, 0.44, false), // smoked windscreen
          // Officer torso (leaning forward sportbike tuck!)
          new THREE.BoxGeometry(0.46, 0.52, 0.34).rotateX(0.42).translate(0, 1.24, -0.14),
          // Officer helmet + visor
          new THREE.SphereGeometry(0.18, 10, 8).translate(0, 1.56, 0.04),
          // Handlebars + front twin fork tubes
          new THREE.BoxGeometry(0.76, 0.06, 0.06).translate(0, 1.06, 0.52),
          new THREE.BoxGeometry(0.08, 0.65, 0.08).rotateX(-0.34).translate(-0.14, 0.66, 0.72),
          new THREE.BoxGeometry(0.08, 0.65, 0.08).rotateX(-0.34).translate( 0.14, 0.66, 0.72),
        ];
        const ni = normNI(riderParts);
        cabinGeo = mergeGeometries(ni, false)!;
        for (const g of ni) g.dispose();
      } else {
        cabinGeo = extrudeProfile(sp.cab, def.w * 0.84, true);
      }
      const cabin = new THREE.InstancedMesh(cabinGeo, cabinMat, cap);

      // Split Red/Blue Police Lightbar (or tall rear strobe beacon for BIKE!)
      const podW = t === 'BIKE' ? 0.22 : def.w * 0.36;
      const podOff = t === 'BIKE' ? 0.13 : def.w * 0.19;
      const barY = t === 'BIKE' ? sp.roofY + 0.16 : sp.roofY + 0.10;
      const barLGeo = new THREE.BoxGeometry(podW, t === 'BIKE' ? 0.16 : 0.14, t === 'BIKE' ? 0.16 : 0.34);
      barLGeo.translate(-podOff, barY, sp.barZ);
      const barL = new THREE.InstancedMesh(barLGeo, barMat, cap);

      const barRGeo = new THREE.BoxGeometry(podW, t === 'BIKE' ? 0.16 : 0.14, t === 'BIKE' ? 0.16 : 0.34);
      barRGeo.translate(podOff, barY, sp.barZ);
      const barR = new THREE.InstancedMesh(barRGeo, barMat, cap);

      // Compute true exterior nose/tail Z from extruded profile so bullbars, V-plows & headlights sit FLUSH outside chassis!
      const frontZ = Math.max(...sp.body.map(pt => pt[0]));
      const rearZ  = Math.min(...sp.body.map(pt => pt[0]));

      // Class-specific heavy tactical hardware (Bullbars, SWAT Roof Racks, Rhino V-Plow + Turret, GT Wings, Bike Strobe Pole!)
      const pushParts: THREE.BufferGeometry[] = [];
      if (t === 'TRUCK') {
        // Massive armored V-plow ram bumper + angled steel grille guard + roof turret hatch + side armor skirts + rear step
        pushParts.push(
          new THREE.BoxGeometry(def.w * 1.02, 0.88, 0.54).translate(0, sp.pushY, frontZ + 0.16),
          new THREE.BoxGeometry(def.w * 0.78, 0.44, 0.20).translate(0, sp.pushY + 0.54, frontZ + 0.08),
          new THREE.BoxGeometry(def.w * 0.46, 0.46, 0.62).translate(0, sp.roofY + 0.23, -0.75),
          new THREE.CylinderGeometry(0.10, 0.12, 0.85, 8).rotateX(Math.PI * 0.5).translate(0, sp.roofY + 0.32, -0.15),
          new THREE.BoxGeometry(0.18, 0.42, def.l * 0.86).translate(-def.w * 0.52, 0.88, 0),
          new THREE.BoxGeometry(0.18, 0.42, def.l * 0.86).translate( def.w * 0.52, 0.88, 0),
          new THREE.BoxGeometry(def.w * 0.90, 0.28, 0.34).translate(0, 0.66, rearZ - 0.12)
        );
      } else if (t === 'SUV') {
        // Tactical SWAT SUV: wraparound bullbar + rooftop equipment rack rails + rear spare tire + side running boards!
        pushParts.push(
          new THREE.BoxGeometry(def.w * 0.86, 0.46, 0.28).translate(0, sp.pushY, frontZ + 0.12),
          new THREE.BoxGeometry(0.12, 0.76, 0.24).translate(-def.w * 0.30, sp.pushY + 0.12, frontZ + 0.14),
          new THREE.BoxGeometry(0.12, 0.76, 0.24).translate( def.w * 0.30, sp.pushY + 0.12, frontZ + 0.14),
          new THREE.BoxGeometry(0.12, 0.14, 2.55).translate(-def.w * 0.36, sp.roofY + 0.12, -0.75),
          new THREE.BoxGeometry(0.12, 0.14, 2.55).translate( def.w * 0.36, sp.roofY + 0.12, -0.75),
          new THREE.BoxGeometry(def.w * 0.74, 0.08, 0.16).translate(0, sp.roofY + 0.12, -1.75),
          new THREE.BoxGeometry(def.w * 0.74, 0.08, 0.16).translate(0, sp.roofY + 0.12, -0.75),
          new THREE.CylinderGeometry(0.46, 0.46, 0.28, 12).rotateX(Math.PI / 2).translate(0, 1.18, rearZ - 0.12),
          new THREE.BoxGeometry(0.18, 0.12, 2.8).translate(-def.w * 0.52, 0.52, 0),
          new THREE.BoxGeometry(0.18, 0.12, 2.8).translate( def.w * 0.52, 0.52, 0)
        );
      } else if (t === 'INTERCEPTOR' || t === 'SUPER') {
        // Sports Interceptor / Apex Hypercar: aggressive front splitter + twin-strut rear GT aero wing!
        pushParts.push(
          new THREE.BoxGeometry(def.w * 0.92, 0.14, 0.32).translate(0, sp.pushY - 0.14, frontZ + 0.08),
          new THREE.BoxGeometry(def.w * 0.96, 0.08, 0.38).translate(0, sp.roofY + 0.06, rearZ + 0.24),
          new THREE.BoxGeometry(0.08, 0.36, 0.18).translate(-def.w * 0.30, sp.roofY - 0.12, rearZ + 0.24),
          new THREE.BoxGeometry(0.08, 0.36, 0.18).translate( def.w * 0.30, sp.roofY - 0.12, rearZ + 0.24),
          new THREE.BoxGeometry(def.w * 0.10, 0.13, 0.36).translate(0, sp.roofY + 0.095, sp.barZ)
        );
      } else if (t === 'BIKE') {
        // Police Bike: chrome dual exhaust pipes + rear strobe mounting pole + saddlebag panniers!
        pushParts.push(
          new THREE.BoxGeometry(0.08, 0.44, 0.08).translate(0, sp.roofY - 0.08, sp.barZ),
          new THREE.BoxGeometry(0.16, 0.32, 0.56).translate(-0.36, 0.68, -0.58),
          new THREE.BoxGeometry(0.16, 0.32, 0.56).translate( 0.36, 0.68, -0.58),
          new THREE.CylinderGeometry(0.05, 0.06, 0.85, 8).rotateX(Math.PI / 2).translate(0.26, 0.42, -0.62)
        );
      } else {
        // Highway Patrol Sedan Cruiser: twin-upright push bar + trunk lip spoiler + lightbar center
        pushParts.push(
          new THREE.BoxGeometry(def.w * 0.68, 0.36, 0.24).translate(0, sp.pushY, frontZ + 0.10),
          new THREE.BoxGeometry(0.10, 0.56, 0.22).translate(-def.w * 0.24, sp.pushY + 0.08, frontZ + 0.12),
          new THREE.BoxGeometry(0.10, 0.56, 0.22).translate( def.w * 0.24, sp.pushY + 0.08, frontZ + 0.12),
          new THREE.BoxGeometry(def.w * 0.84, 0.08, 0.24).translate(0, 1.04, rearZ + 0.20),
          new THREE.BoxGeometry(def.w * 0.08, 0.13, 0.36).translate(0, sp.roofY + 0.095, sp.barZ)
        );
      }
      const pNorm = normNI(pushParts);
      const pushGeo = mergeGeometries(pNorm, false)!;
      for (const g of pNorm) g.dispose();
      const push = new THREE.InstancedMesh(pushGeo, pushMat, cap);

      const bandGeo = new THREE.BoxGeometry(
        (t === 'BIKE' ? 0.60 : def.w) + 0.06,
        t === 'TRUCK' ? 0.38 : 0.22,
        (frontZ - rearZ) * 0.76
      ).translate(0, sp.pushY + 0.16, (frontZ + rearZ) * 0.5);
      const band = new THREE.InstancedMesh(bandGeo, bandMat, cap);

      body.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(cap * 3), 3);
      barL.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(cap * 3), 3);
      barR.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(cap * 3), 3);
      band.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(cap * 3), 3);

      // Crisp high-visibility headlights, taillights & side marker LEDs sitting FLUSH outside frontZ/rearZ!
      const hlR = t === 'TRUCK' ? 2.35 : 2.15;
      const hlG = t === 'TRUCK' ? 1.85 : 2.12;
      const hlB = t === 'TRUCK' ? 1.08 : 2.05;
      const hlH = t === 'TRUCK' ? 0.34 : t === 'SUV' ? 0.26 : 0.22;
      const hlW = t === 'TRUCK' ? 0.76 : t === 'SUV' ? 0.66 : 0.58;
      const sideX = (t === 'BIKE' ? 0.32 : def.w * 0.51);
      const lightGeo = t === 'BIKE'
        ? mergeGeometries([
            cbox(0.40, 0.24, 0.14, 0, sp.hlY, frontZ + 0.04, 2.30, 2.30, 2.15),
            cbox(0.32, 0.16, 0.12, 0, sp.hlY + 0.08, rearZ - 0.03, 2.25, 0.24, 0.28),
          ])!
        : mergeGeometries([
            cbox(hlW, hlH, 0.12, -def.w * 0.31, sp.hlY, frontZ + 0.05, hlR, hlG, hlB),
            cbox(hlW, hlH, 0.12,  def.w * 0.31, sp.hlY, frontZ + 0.05, hlR, hlG, hlB),
            cbox(hlW * 1.08, hlH * 0.92, 0.10, -def.w * 0.30, sp.hlY + 0.05, rearZ - 0.04, 2.20, 0.22, 0.26),
            cbox(hlW * 1.08, hlH * 0.92, 0.10,  def.w * 0.30, sp.hlY + 0.05, rearZ - 0.04, 2.20, 0.22, 0.26),
            // Glowing side-marker clearance LEDs so crossing police cars shine sideways too!
            cbox(0.08, 0.12, 0.52, -sideX, sp.hlY - 0.04, frontZ * 0.45, 0.35, 1.35, 2.15),
            cbox(0.08, 0.12, 0.52,  sideX, sp.hlY - 0.04, frontZ * 0.45, 0.35, 1.35, 2.15),
            cbox(0.08, 0.12, 0.42, -sideX, sp.hlY - 0.04, rearZ * 0.48, 2.05, 0.24, 0.30),
            cbox(0.08, 0.12, 0.42,  sideX, sp.hlY - 0.04, rearZ * 0.48, 2.05, 0.24, 0.30),
          ])!;
      const lights = new THREE.InstancedMesh(lightGeo, lightMat, cap);
      lights.frustumCulled = false;
      lights.matrixAutoUpdate = false;
      scene.add(lights);
      this.lights.set(t, lights);

      for (const m of [body, cabin, barL, barR, push, band]) {
        m.frustumCulled = false;
        m.matrixAutoUpdate = false;
        scene.add(m);
      }
      this.bodies.set(t, body);
      this.cabins.set(t, cabin);
      this.barsL.set(t, barL);
      this.barsR.set(t, barR);
      this.pushes.set(t, push);
      this.bands.set(t, band);
      const slots: number[] = [];
      for (let i = 0; i < cap; i++) slots.push(i);
      this.freeSlots.set(t, slots);
    }

    // ---- shared wheel fleet: one InstancedMesh for every police & traffic wheel ----
    const wGeo = new THREE.CylinderGeometry(1, 1, 1, 10);
    wGeo.rotateZ(Math.PI / 2);
    const wMat = new THREE.MeshStandardMaterial({
      color: 0x707d94, metalness: 0.65, roughness: 0.38, envMapIntensity: 1.25,
    });
    this.wheelsMesh = new THREE.InstancedMesh(wGeo, wMat, 1100);
    this.wheelsMesh.frustumCulled = false;
    this.wheelsMesh.count = 0;
    this.wheelsMesh.matrixAutoUpdate = false;
    scene.add(this.wheelsMesh);

    // pooled dynamic siren point lights (soft red/blue ambience, non-blinding)
    for (let i = 0; i < 4; i++) {
      const l = new THREE.PointLight(0xff2845, 0, 26, 2);
      l.position.set(0, -20, 0);
      scene.add(l);
      this.sirenLights.push(l);
    }

    // NFS Unbound/Heat dynamic red & blue police siren wet-road reflection pools (1 instanced draw call for up to 48 nearby cops!)
    const spGeo = new THREE.PlaneGeometry(1, 1);
    spGeo.rotateX(-Math.PI / 2);
    const spMat = new THREE.MeshBasicMaterial({
      alphaMap: this.footprint, color: 0xffffff, transparent: true, opacity: 0.58,
      blending: THREE.AdditiveBlending, depthWrite: false,
    });
    this.sirenPools = new THREE.InstancedMesh(spGeo, spMat, 48);
    this.sirenPools.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(48 * 3), 3);
    this.sirenPools.frustumCulled = false;
    this.sirenPools.matrixAutoUpdate = false;
    this.sirenPools.renderOrder = 2;
    this.sirenPools.count = 0;
    scene.add(this.sirenPools);

    // Batched forward headlight road-glow pools for BOTH police & civilian traffic (1 draw call for up to 112 cars!)
    const hlGeo = new THREE.PlaneGeometry(1, 1);
    hlGeo.rotateX(-Math.PI / 2);
    // Offset plane so Z=0 is car front bumper and Z=+1 is far forward tip
    hlGeo.translate(0, 0, 0.5);
    const hlMat = new THREE.MeshBasicMaterial({
      alphaMap: this.hlConeMask, color: 0xffffff, transparent: true, opacity: 0.42,
      blending: THREE.AdditiveBlending, depthWrite: false,
    });
    this.headlightPools = new THREE.InstancedMesh(hlGeo, hlMat, 112);
    this.headlightPools.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(112 * 3), 3);
    this.headlightPools.frustumCulled = false;
    this.headlightPools.matrixAutoUpdate = false;
    this.headlightPools.renderOrder = 2;
    this.headlightPools.count = 0;
    scene.add(this.headlightPools);

    // Grounded dark AO contact shadow skirt under every nearby police vehicle (1 draw call, Layer 1!)
    const pShadMat = new THREE.MeshBasicMaterial({
      alphaMap: this.footprint, color: 0x02040a, transparent: true, opacity: 0.78, depthWrite: false,
    });
    this.policeShadows = new THREE.InstancedMesh(spGeo, pShadMat, 160);
    this.policeShadows.layers.set(1);
    this.policeShadows.frustumCulled = false;
    this.policeShadows.matrixAutoUpdate = false;
    this.policeShadows.renderOrder = 1;
    this.policeShadows.count = 0;
    scene.add(this.policeShadows);
  }

  allocSlot(type: PoliceType): number {
    const slots = this.freeSlots.get(type)!;
    if (slots.length === 0) return -1;
    return slots.pop()!;
  }
  freeSlot(type: PoliceType, slot: number): void {
    this.freeSlots.get(type)!.push(slot);
  }

  // ------------------------------------------------------------------
  // spike strips: flat amber strip with a row of bright steel teeth
  // ------------------------------------------------------------------
  private buildSpikes(scene: THREE.Scene): void {
    // unit geometry: 1m wide (across travel) x 24m long (spanning the 25m wide roads)
    const LEN = 24;
    const parts: THREE.BufferGeometry[] = [];
    parts.push(cbox(1, 0.035, LEN, 0, 0.02, 0, 0.16, 0.14, 0.2)); // dark base plate
    for (let i = 0; i < 20; i++) {
      const off = -LEN / 2 + 0.6 + i * ((LEN - 1.2) / 19);
      const row = (i % 2 === 0) ? -0.3 : 0.3;
      // bright amber steel teeth
      parts.push(cbox(0.1, 0.17, 0.1, row, 0.1, off, 1.5, 1.0, 0.22));
      parts.push(cbox(0.07, 0.1, 0.07, -row, 0.06, off + 0.45, 1.15, 0.8, 0.18));
    }
    const geo = mergeGeometries(parts)!;
    const mat = new THREE.MeshBasicMaterial({ vertexColors: true });
    this.spikeMesh = new THREE.InstancedMesh(geo, mat, 8);
    this.spikeMesh.frustumCulled = false;
    this.spikeMesh.matrixAutoUpdate = false;
    this.spikeMesh.count = 0;
    scene.add(this.spikeMesh);
    for (let i = 0; i < 8; i++) this.freeSpikeSlots.push(i);
  }

  allocSpikeSlot(): number {
    if (this.freeSpikeSlots.length === 0) return -1;
    return this.freeSpikeSlots.pop()!;
  }
  freeSpikeSlot(slot: number): void {
    if (slot >= 0 && slot < 8 && !this.freeSpikeSlots.includes(slot)) this.freeSpikeSlots.push(slot);
  }

  syncSpikes(list: SpikeStrip[]): void {
    let i = 0;
    for (const s of list) {
      if (!s.active || i >= 8) continue;
      // strip spans across the road: heading 0 = spans z (road runs along x)
      this.spikeQ.setFromAxisAngle(this.up, s.heading === 0 ? 0 : Math.PI / 2);
      this.tmpP.set(s.x, 0, s.z);
      this.tmpS.set(1, 1, 1);
      this.tmpM4.compose(this.tmpP, this.spikeQ, this.tmpS);
      this.spikeMesh.setMatrixAt(i++, this.tmpM4);
    }
    this.spikeMesh.count = i;
    this.spikeMesh.instanceMatrix.needsUpdate = true;
  }

  // ------------------------------------------------------------------
  syncPolice(list: PoliceEnt[], time: number, dt: number, reducedFlash: boolean, px = 0, pz = 0): void {
    const counts = new Map<PoliceType, number>();
    for (const t of this.bodies.keys()) counts.set(t, 0);
    let wheelCount = 0;
    let sirenPoolCount = 0;
    let shadowCount = 0;
    this.headlightPoolCount = 0;
    const sMax = this.sirenLights.length;
    for (let s = 0; s < sMax; s++) {
      this.nearSirenCops[s] = null;
      this.nearSirenDists[s] = 65; // max range (m)
    }

    for (const p of list) {
      if (!p.active || p.state === 'GONE') continue;
      const body = this.bodies.get(p.type)!;
      const cabin = this.cabins.get(p.type)!;
      const barL = this.barsL.get(p.type)!;
      const barR = this.barsR.get(p.type)!;
      const push = this.pushes.get(p.type)!;
      const band = this.bands.get(p.type)!;
      const lights = this.lights.get(p.type)!;
      const i = counts.get(p.type)!;
      if (i >= body.instanceMatrix.count) continue;
      counts.set(p.type, i + 1);

      if (p.hidden) {
        const zero = this.tmpM4.makeScale(0.0001, 0.0001, 0.0001);
        body.setMatrixAt(i, zero); cabin.setMatrixAt(i, zero); barL.setMatrixAt(i, zero); barR.setMatrixAt(i, zero);
        push.setMatrixAt(i, zero); band.setMatrixAt(i, zero); lights.setMatrixAt(i, zero);
        continue;
      }

      const wrecked = p.state === 'WRECK';
      let lean = 0;
      if (p.type === 'BIKE' && !wrecked) {
        let dH = p.targetHeading - p.heading;
        while (dH > Math.PI) dH -= Math.PI * 2;
        while (dH < -Math.PI) dH += Math.PI * 2;
        lean = Math.max(-0.42, Math.min(0.42, -dH * 0.85));
      }
      const tilt = wrecked ? (p.type === 'BIKE' ? 1.15 : 0.16) : lean;
      this.tmpQ.setFromAxisAngle(this.up, p.heading);
      this.tmpQ2.setFromAxisAngle(this.flat, tilt);
      this.tmpQ.multiply(this.tmpQ2);
      this.tmpP.set(p.x, p.y, p.z);
      this.tmpS.set(1, 1, 1);
      this.tmpM4.compose(this.tmpP, this.tmpQ, this.tmpS);
      body.setMatrixAt(i, this.tmpM4);
      cabin.setMatrixAt(i, this.tmpM4);
      barL.setMatrixAt(i, this.tmpM4);
      barR.setMatrixAt(i, this.tmpM4);
      push.setMatrixAt(i, this.tmpM4);
      band.setMatrixAt(i, this.tmpM4);
      lights.setMatrixAt(i, wrecked ? this.tmpM4.makeScale(0.0001, 0.0001, 0.0001) : this.tmpM4);

      // ---- wheels (2 centerline wheels for BIKE, 6 heavy wheels for 6x6 SWAT TRUCK, 4 for cars/SUVs!) ----
      const dPlayer = Math.hypot(p.x - px, p.z - pz);
      // Soft dark AO contact shadow directly beneath every active police chassis within 220m
      if (dPlayer < 220 && shadowCount < 160) {
        const spec = POLICE_TYPES[p.type];
        this.tmpQ.setFromAxisAngle(this.up, p.heading);
        this.tmpP.set(p.x, Math.max(0.042, p.y + 0.042), p.z);
        this.tmpS.set(spec.w * 1.48, 1, spec.l * 1.24);
        this.tmpM4.compose(this.tmpP, this.tmpQ, this.tmpS);
        this.policeShadows.setMatrixAt(shadowCount++, this.tmpM4);
      }
      if (!wrecked && dPlayer < 175 && wheelCount < 1090) {
        const [rad, halfW] = WHEEL_DIM[p.type];
        const axleX = POLICE_TYPES[p.type].w / 2 + 0.02;
        const zOff = POLICE_TYPES[p.type].l * 0.34;
        p.wheelSpin += (p.speed / rad) * dt;
        const sinH = Math.sin(p.heading), cosH = Math.cos(p.heading);
        let steer = 0;
        if (dPlayer < 75) {
          let d = p.targetHeading - p.heading;
          while (d > Math.PI) d -= Math.PI * 2;
          while (d < -Math.PI) d += Math.PI * 2;
          steer = Math.max(-0.55, Math.min(0.55, d));
        }
        const placeWheel = (lx: number, lz: number, front: boolean) => {
          const wx = p.x + sinH * lz + cosH * lx;
          const wz = p.z + cosH * lz - sinH * lx;
          this.tmpE.set(p.wheelSpin, p.heading + (front ? steer : 0), lean);
          this.tmpQ.setFromEuler(this.tmpE);
          this.tmpP.set(wx, p.y + rad, wz);
          this.tmpS.set(halfW * 2, rad, rad);
          this.tmpM4.compose(this.tmpP, this.tmpQ, this.tmpS);
          this.wheelsMesh.setMatrixAt(wheelCount++, this.tmpM4);
        };
        if (p.type === 'BIKE') {
          placeWheel(0,  0.88, true);
          placeWheel(0, -0.84, false);
        } else if (p.type === 'TRUCK') {
          // 6x6 Heavy SWAT Rhino (front axle + dual rear armored axles!)
          placeWheel(-axleX,  2.75, true);
          placeWheel( axleX,  2.75, true);
          placeWheel(-axleX, -1.25, false);
          placeWheel( axleX, -1.25, false);
          placeWheel(-axleX, -2.85, false);
          placeWheel( axleX, -2.85, false);
        } else {
          placeWheel(-axleX,  zOff, true);
          placeWheel( axleX,  zOff, true);
          placeWheel(-axleX, -zOff, false);
          placeWheel( axleX, -zOff, false);
        }
      }

      // instance colors
      if (wrecked) {
        body.setColorAt(i, WRECK_COLOR);
        barL.setColorAt(i, OFF);
        barR.setColorAt(i, OFF);
        band.setColorAt(i, BAND_OFF);
      } else {
        body.setColorAt(i, this.policeFleetLoaded ? LIVE_LIVERY_TINT : BODY_COLORS[p.type]);
        // iconic split dual-color police lightbar with smooth alternating LED crossfade
        const rate = reducedFlash ? 1.8 : 4.2;
        const mix = 0.5 + 0.5 * Math.sin(time * rate + p.flashPhase);
        if (p.role === 'RHINO') {
          SCRATCH_BAR_L.lerpColors(OFF, RHINO_BAR, mix);
          SCRATCH_BAR_R.lerpColors(OFF, RED, 1 - mix);
        } else if (p.type === 'SUPER') {
          SCRATCH_BAR_L.lerpColors(OFF, GOLD_BAR, mix);
          SCRATCH_BAR_R.lerpColors(OFF, MAG_BAR, 1 - mix);
        } else {
          SCRATCH_BAR_L.lerpColors(OFF, RED, mix);
          SCRATCH_BAR_R.lerpColors(OFF, BLUE, 1 - mix);
        }
        barL.setColorAt(i, SCRATCH_BAR_L);
        barR.setColorAt(i, SCRATCH_BAR_R);
        band.setColorAt(i, BAND_COLORS[p.type]);

        // Wet-road siren light-bleed pool painting red & blue reflections around pursuing cruisers (up to 48 closest!)
        if (dPlayer < 190 && sirenPoolCount < 48) {
          const fade = Math.max(0.22, 1 - dPlayer / 190);
          const scaleW = p.type === 'TRUCK' ? 12.8 : p.type === 'BIKE' ? 6.8 : 10.6;
          const scaleL = p.type === 'TRUCK' ? 17.0 : p.type === 'BIKE' ? 9.5 : 14.5;
          this.tmpQ.setFromAxisAngle(this.up, p.heading);
          this.tmpP.set(p.x, p.y + 0.062, p.z);
          this.tmpS.set(scaleW, 1, scaleL);
          this.tmpM4.compose(this.tmpP, this.tmpQ, this.tmpS);
          this.sirenPools.setMatrixAt(sirenPoolCount, this.tmpM4);
          if (p.role === 'RHINO') {
            this.sirenPoolCol.lerpColors(RHINO_BAR, RED, 1 - mix);
          } else if (p.type === 'SUPER') {
            this.sirenPoolCol.lerpColors(GOLD_BAR, MAG_BAR, 1 - mix);
          } else {
            this.sirenPoolCol.lerpColors(SCRATCH_SIREN_BLUE, SCRATCH_SIREN_RED, mix);
          }
          this.sirenPoolCol.multiplyScalar(fade * (reducedFlash ? 0.62 : 1.0));
          this.sirenPools.setColorAt(sirenPoolCount, this.sirenPoolCol);
          sirenPoolCount++;
        }

        // Forward headlight road-glow cone so oncoming & pursuing police cars stand out clearly from 210m away!
        if (dPlayer < 210 && this.headlightPoolCount < 76) {
          const spec = POLICE_TYPES[p.type];
          const sinH = Math.sin(p.heading), cosH = Math.cos(p.heading);
          const frontOff = spec.l * 0.48;
          const hlFade = Math.max(0.25, 1 - dPlayer / 210);
          this.tmpQ.setFromAxisAngle(this.up, p.heading);
          this.tmpP.set(p.x + sinH * frontOff, p.y + 0.056, p.z + cosH * frontOff);
          this.tmpS.set(p.type === 'BIKE' ? 3.8 : 6.6, 1, p.type === 'TRUCK' ? 21 : 17.5);
          this.tmpM4.compose(this.tmpP, this.tmpQ, this.tmpS);
          this.headlightPools.setMatrixAt(this.headlightPoolCount, this.tmpM4);
          this.headlightPoolCol.copy(HL_COL_POLICE).multiplyScalar(hlFade);
          this.headlightPools.setColorAt(this.headlightPoolCount, this.headlightPoolCol);
          this.headlightPoolCount++;
        }

        // track closest units for live siren point lights
        if (this.sirenLightsEnabled && dPlayer < this.nearSirenDists[sMax - 1]) {
          let pos = sMax - 1;
          while (pos > 0 && dPlayer < this.nearSirenDists[pos - 1]) {
            this.nearSirenDists[pos] = this.nearSirenDists[pos - 1];
            this.nearSirenCops[pos] = this.nearSirenCops[pos - 1];
            pos--;
          }
          this.nearSirenDists[pos] = dPlayer;
          this.nearSirenCops[pos] = p;
        }
      }
    }

    // update dynamic siren PointLights (soft crossfade, capped intensity)
    for (let s = 0; s < sMax; s++) {
      const l = this.sirenLights[s];
      const cp = this.nearSirenCops[s];
      if (!this.sirenLightsEnabled || !cp) {
        l.intensity = 0;
        continue;
      }
      const rate = reducedFlash ? 1.8 : 3.6;
      const mix = 0.5 + 0.5 * Math.sin(time * rate + cp.flashPhase);
      l.position.set(cp.x, cp.y + 2.4, cp.z);
      l.color.lerpColors(SCRATCH_SIREN_BLUE, SCRATCH_SIREN_RED, mix);
      const fade = 1 - this.nearSirenDists[s] / 65;
      l.intensity = fade * (reducedFlash ? 9 : 16);
    }

    this.wheelsMesh.count = wheelCount;
    this.wheelsMesh.instanceMatrix.needsUpdate = true;
    this.sirenPools.count = sirenPoolCount;
    this.sirenPools.instanceMatrix.needsUpdate = true;
    if (this.sirenPools.instanceColor) this.sirenPools.instanceColor.needsUpdate = true;
    this.policeShadows.count = shadowCount;
    this.policeShadows.instanceMatrix.needsUpdate = true;

    for (const [t, body] of this.bodies) {
      const cabin = this.cabins.get(t)!;
      const barL = this.barsL.get(t)!;
      const barR = this.barsR.get(t)!;
      const push = this.pushes.get(t)!;
      const band = this.bands.get(t)!;
      const lights = this.lights.get(t)!;
      const n = counts.get(t)!;
      body.count = n; cabin.count = n; barL.count = n; barR.count = n; push.count = n; band.count = n; lights.count = n;
      body.instanceMatrix.needsUpdate = true;
      cabin.instanceMatrix.needsUpdate = true;
      barL.instanceMatrix.needsUpdate = true;
      barR.instanceMatrix.needsUpdate = true;
      push.instanceMatrix.needsUpdate = true;
      band.instanceMatrix.needsUpdate = true;
      lights.instanceMatrix.needsUpdate = true;
      if (body.instanceColor) body.instanceColor.needsUpdate = true;
      if (barL.instanceColor) barL.instanceColor.needsUpdate = true;
      if (barR.instanceColor) barR.instanceColor.needsUpdate = true;
      if (band.instanceColor) band.instanceColor.needsUpdate = true;
    }
  }

  // ------------------------------------------------------------------
  // civilian traffic: sculpted modern sedans with realistic automotive paints
  // ------------------------------------------------------------------
  private buildTraffic(scene: THREE.Scene): void {
    const CAP = 64;
    const bodyMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff, emissive: 0x1d2c42, emissiveIntensity: 0.44,
      metalness: 0.52, roughness: 0.24, clearcoat: 0.85, clearcoatRoughness: 0.14, envMapIntensity: 1.75,
    });
    const cabinMat = new THREE.MeshStandardMaterial({
      color: 0x121d2e, metalness: 0.88, roughness: 0.12, envMapIntensity: 1.55,
    });
    const bodyGeo = extrudeProfile(
      [[-2.20, 0.28], [2.20, 0.28], [2.26, 0.58], [1.20, 0.78], [0.60, 1.32], [-0.82, 1.34], [-1.64, 0.92], [-2.22, 0.82]],
      1.96, true
    );
    this.civBody = new THREE.InstancedMesh(bodyGeo, bodyMat, CAP);
    const cabinGeo = extrudeProfile(
      [[-1.48, 0.92], [1.08, 0.82], [0.54, 1.28], [-0.78, 1.30]],
      1.66, true
    );
    this.civCabin = new THREE.InstancedMesh(cabinGeo, cabinMat, CAP);
    // High-visibility sleek full-width taillight bar (per-instance color)
    const tailGeo = mergeGeometries([
      new THREE.BoxGeometry(0.62, 0.15, 0.08).translate(-0.62, 0.72, -2.25),
      new THREE.BoxGeometry(0.62, 0.15, 0.08).translate( 0.62, 0.72, -2.25),
      new THREE.BoxGeometry(0.76, 0.08, 0.07).translate( 0.00, 0.73, -2.24),
    ])!;
    this.civTail = new THREE.InstancedMesh(tailGeo, new THREE.MeshBasicMaterial({ color: 0xffffff }), CAP);
    const headGeo = mergeGeometries([
      cbox(0.52, 0.16, 0.10, -0.64, 0.64, 2.26, 2.20, 2.10, 1.85),
      cbox(0.52, 0.16, 0.10,  0.64, 0.64, 2.26, 2.20, 2.10, 1.85),
      // Amber side-corner markers so perpendicular traffic reads clearly!
      cbox(0.08, 0.11, 0.36, -0.99, 0.60, 1.55, 1.85, 1.10, 0.24),
      cbox(0.08, 0.11, 0.36,  0.99, 0.60, 1.55, 1.85, 1.10, 0.24),
    ])!;
    this.civHead = new THREE.InstancedMesh(headGeo, new THREE.MeshBasicMaterial({ color: 0xffffff, vertexColors: true }), CAP);

    this.civBody.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(CAP * 3), 3);
    this.civTail.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(CAP * 3), 3);
    for (const m of [this.civBody, this.civCabin, this.civTail, this.civHead]) {
      m.frustumCulled = false;
      m.matrixAutoUpdate = false;
      m.count = 0;
      scene.add(m);
    }
  }

  syncTraffic(list: TrafficEnt[], px = 0, pz = 0, dt = 0.05, city?: { groundHeightAt(x: number, z: number, curY?: number): number }): void {
    const paints = CIV_PAINTS;
    this.civWheelSpin += (18 / 0.36) * dt;
    let i = 0;
    let wheelCount = this.wheelsMesh.count; // append to the shared wheel fleet
    for (const e of list) {
      if (!e.active || i >= 64) continue;
      const gy = city ? city.groundHeightAt(e.x, e.z, 0) : 0;
      this.tmpQ.setFromAxisAngle(this.up, e.heading);
      this.tmpP.set(e.x, gy, e.z);
      this.tmpS.set(1, 1, 1);
      this.tmpM4.compose(this.tmpP, this.tmpQ, this.tmpS);
      this.civBody.setMatrixAt(i, this.tmpM4);
      this.civCabin.setMatrixAt(i, this.tmpM4);
      if (e.wrecked) {
        const zero = this.tmpM4.makeScale(0.0001, 0.0001, 0.0001);
        this.civTail.setMatrixAt(i, zero);
        this.civHead.setMatrixAt(i, zero);
      } else {
        this.civTail.setMatrixAt(i, this.tmpM4);
        this.civHead.setMatrixAt(i, this.tmpM4);
      }

      this.civBody.setColorAt(i, e.wrecked ? CIV_WRECK : (e.undercover ? CIV_UC : paints[e.colorIdx]));
      this.civTail.setColorAt(i, e.wrecked ? CIV_TAIL_OFF : (e.brake || e.panic > 0.5 ? CIV_TAIL_BRIGHT : CIV_TAIL_DIM));

      // wheels + forward warm-white headlight road-glow cone for near civilian cars!
      const dPlayer = Math.hypot(e.x - px, e.z - pz);
      if (!e.wrecked && dPlayer < 210 && this.headlightPoolCount < 112) {
        const sinH = Math.sin(e.heading), cosH = Math.cos(e.heading);
        const hlFade = Math.max(0.28, 1 - dPlayer / 210);
        this.tmpQ.setFromAxisAngle(this.up, e.heading);
        this.tmpP.set(e.x + sinH * 2.15, gy + 0.056, e.z + cosH * 2.15);
        this.tmpS.set(5.8, 1, 15.5);
        this.tmpM4.compose(this.tmpP, this.tmpQ, this.tmpS);
        this.headlightPools.setMatrixAt(this.headlightPoolCount, this.tmpM4);
        this.headlightPoolCol.copy(HL_COL_CIV).multiplyScalar(hlFade);
        this.headlightPools.setColorAt(this.headlightPoolCount, this.headlightPoolCol);
        this.headlightPoolCount++;
      }
      if (!e.wrecked && dPlayer < 140 && wheelCount < 1090) {
        const sinH = Math.sin(e.heading), cosH = Math.cos(e.heading);
        const axleX = 1.02;
        for (let wI = 0; wI < 4; wI++) {
          const front = wI < 2;
          const lx = (wI % 2 === 0 ? -axleX : axleX);
          const lz = front ? 1.45 : -1.45;
          const wx = e.x + sinH * lz + cosH * lx;
          const wz = e.z + cosH * lz - sinH * lx;
          this.tmpE.set(this.civWheelSpin, e.heading, 0);
          this.tmpQ.setFromEuler(this.tmpE);
          this.tmpP.set(wx, gy + 0.36, wz);
          this.tmpS.set(0.34, 0.36, 0.36);
          this.tmpM4.compose(this.tmpP, this.tmpQ, this.tmpS);
          this.wheelsMesh.setMatrixAt(wheelCount++, this.tmpM4);
        }
      }
      i++;
    }
    this.civBody.count = i;
    this.civCabin.count = i;
    this.civTail.count = i;
    this.civHead.count = i;
    this.civBody.instanceMatrix.needsUpdate = true;
    this.civCabin.instanceMatrix.needsUpdate = true;
    this.civTail.instanceMatrix.needsUpdate = true;
    this.civHead.instanceMatrix.needsUpdate = true;
    if (this.civBody.instanceColor) this.civBody.instanceColor.needsUpdate = true;
    if (this.civTail.instanceColor) this.civTail.instanceColor.needsUpdate = true;
    this.wheelsMesh.count = wheelCount;
    this.wheelsMesh.instanceMatrix.needsUpdate = true;
    this.headlightPools.count = this.headlightPoolCount;
    if (this.headlightPoolCount > 0) {
      this.headlightPools.instanceMatrix.needsUpdate = true;
      if (this.headlightPools.instanceColor) this.headlightPools.instanceColor.needsUpdate = true;
    }
  }

  // ------------------------------------------------------------------
  private buildDrones(scene: THREE.Scene): void {
    const geo = new THREE.OctahedronGeometry(0.85, 0);
    const mat = new THREE.MeshStandardMaterial({
      color: 0x1a0a10, emissive: 0xff2b4a, emissiveIntensity: 2.2, metalness: 0.8, roughness: 0.3,
    });
    this.drones = new THREE.InstancedMesh(geo, mat, 14);
    this.drones.frustumCulled = false;
    this.drones.count = 0;
    this.drones.matrixAutoUpdate = false;
    scene.add(this.drones);
  }

  syncDrones(list: DroneState[]): void {
    let n = 0;
    for (const d of list) {
      if (!d.active) continue;
      this.tmpQ.setFromAxisAngle(this.up, Math.atan2(d.vx, d.vz));
      this.tmpQ2.setFromAxisAngle(this.axisX, 0.6);
      this.tmpQ.multiply(this.tmpQ2);
      this.tmpP.set(d.x, d.y, d.z);
      this.tmpS.set(1, 1, 1);
      this.tmpM4.compose(this.tmpP, this.tmpQ, this.tmpS);
      this.drones.setMatrixAt(n, this.tmpM4);
      n++;
    }
    this.drones.count = n;
    this.drones.instanceMatrix.needsUpdate = true;
  }

  // ------------------------------------------------------------------
  private buildShadows(scene: THREE.Scene): void {
    const geo = new THREE.PlaneGeometry(2, 2);
    geo.rotateX(-Math.PI / 2);
    const mat = new THREE.MeshBasicMaterial({
      color: 0x020309, alphaMap: this.footprint, transparent: true, opacity: 0.82, depthWrite: false,
    });
    this.shadows = new THREE.InstancedMesh(geo, mat, 300);
    this.shadows.frustumCulled = false;
    this.shadows.renderOrder = 1;
    this.shadows.matrixAutoUpdate = false;
    scene.add(this.shadows);
  }

  syncShadows(list: { x: number; z: number; s: number; y: number; heading?: number }[]): void {
    let n = 0;
    for (const it of list) {
      const vehicle = it.heading !== undefined;
      this.tmpQ.setFromAxisAngle(this.up, it.heading ?? 0);
      this.tmpS.set(it.s * (vehicle ? 0.67 : 1), 1, it.s * (vehicle ? 1.24 : 1));
      this.tmpP.set(it.x, it.y + 0.08, it.z);
      this.tmpM4.compose(this.tmpP, this.tmpQ, this.tmpS);
      this.shadows.setMatrixAt(n, this.tmpM4);
      n++;
      if (n >= 300) break;
    }
    this.shadows.count = n;
    this.shadows.instanceMatrix.needsUpdate = true;
  }

  // ------------------------------------------------------------------
  // PLAYER CARS: 5 distinct procedural silhouettes + live customization
  // ------------------------------------------------------------------
  private buildPlayer(scene: THREE.Scene): THREE.Group {
    const g = new THREE.Group();
    this.populatePlayerGroup(g, this.curCarProfile);
    scene.add(g);
    // Never block the menu, initial drive, or a garage change on model I/O.
    new GLTFLoader().loadAsync('./models/coupe.glb').then(({ scene: body }) => {
      for (const name of ['Paint', 'Brake', 'Headlight', 'Neon', 'Tint', 'Carbon', 'Grille', 'Alloy', 'Indigo']) {
        const mesh = body.getObjectByName(name);
        if (!(mesh instanceof THREE.Mesh) || !mesh.geometry.getAttribute('normal')) {
          throw new Error('Missing coupe surface ' + name);
        }
      }
      body.name = 'CoupeGLB';
      this.coupe = body;
      this.showCoupe();
    }).catch(error => console.warn('Using built-in coupe.', error));
    new GLTFLoader().loadAsync('./models/cyber_hypercar.glb').then(({ scene: body }) => {
      body.name = 'CyberHypercarGLB';
      this.cyberHypercar = body;
      this.showCoupe();
    }).catch(error => console.warn('Cyber hypercar GLB optional:', error));
    return g;
  }

  private getCyberPlateTexture(): THREE.CanvasTexture {
    if (this.cyberPlateTex) return this.cyberPlateTex;
    const W = 256, H = 64;
    const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    const g = cv.getContext('2d')!;
    g.fillStyle = '#090710'; g.fillRect(0, 0, W, H);
    g.strokeStyle = '#ff2bd6'; g.lineWidth = 4; g.strokeRect(3, 3, W - 6, H - 6);
    g.fillStyle = '#ff72ec';
    g.font = '900 28px Orbitron, sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText('夜走 2099', 128, 34);
    this.cyberPlateTex = new THREE.CanvasTexture(cv);
    this.cyberPlateTex.colorSpace = THREE.SRGBColorSpace;
    return this.cyberPlateTex;
  }

  private showCoupe(): void {
    if (this.curCarProfile === 'wedge' && this.coupe) {
      // Only one local player exists. Rebind the cached shell after garage changes.
      const materials: Record<string, THREE.Material> = {
        Paint: this.pShellMat, Brake: this.pBrakeMat, Headlight: this.pHeadMat, Neon: this.pStripMat,
      };
      for (const [name, material] of Object.entries(materials)) {
        (this.coupe.getObjectByName(name) as THREE.Mesh).material = material;
      }
      this.pShellMat.roughness = 0.255;
      this.pShellMat.clearcoatRoughness = 0.18;
      this.pShellMat.envMapIntensity = 1.45;
      (this.plate.material as THREE.MeshBasicMaterial).map = this.getBmwPlateTexture();
      (this.plate.material as THREE.MeshBasicMaterial).needsUpdate = true;
      this.plate.position.set(0, 0.56, -2.571);
      this.badges[0].visible = true;
      this.badges[1].visible = true;
      this.badges[0].position.set(0, 0.851, 2.385);
      this.badges[0].rotation.x = -Math.PI / 2 + 0.44;
      this.badges[0].scale.setScalar(0.56);
      this.badges[1].position.set(0, 0.782, -2.575);
      this.badges[1].scale.setScalar(0.78);
      this.playerGroup.add(this.coupe);
      this.proceduralBody.visible = false;
      return;
    }
    if (this.curCarProfile === 'cyber' && this.cyberHypercar) {
      const materials: Record<string, THREE.Material> = {
        Paint: this.pShellMat, Brake: this.pBrakeMat, Headlight: this.pHeadMat, Neon: this.pStripMat,
      };
      for (const [name, material] of Object.entries(materials)) {
        const m = this.cyberHypercar.getObjectByName(name);
        if (m instanceof THREE.Mesh) m.material = material;
      }
      // Glossy Obsidian-Carbon clearcoat hypercar finish matching Neo-Tokyo 2099 references!
      this.pShellMat.metalness = 0.86;
      this.pShellMat.roughness = 0.14;
      this.pShellMat.clearcoat = 1.0;
      this.pShellMat.clearcoatRoughness = 0.05;
      this.pShellMat.envMapIntensity = 2.35;
      (this.plate.material as THREE.MeshBasicMaterial).map = this.getCyberPlateTexture();
      (this.plate.material as THREE.MeshBasicMaterial).needsUpdate = true;
      this.plate.position.set(0, 0.50, -2.605);
      this.badges[0].visible = false;
      this.badges[1].visible = false;
      this.playerGroup.add(this.cyberHypercar);
      this.proceduralBody.visible = false;
    }
  }

  applyPlayerStyle(car: CarDef, paintHex: number, neonHex: number, flameHex: number): void {
    this.customPaintHex = paintHex;
    this.customNeonHex = neonHex;
    this.customFlameHex = flameHex;
    if (car.profile !== this.curCarProfile) {
      this.curCarProfile = car.profile;
      this.populatePlayerGroup(this.playerGroup, car.profile);
      this.showCoupe();
    }
    this.pShellMat.color.setHex(paintHex);
    this.pStripMat.color.setHex(neonHex);
    this.pUnderMat.color.setHex(neonHex);
    this.pNitroMat.color.setHex(flameHex);
  }

  private getBmwBadgeTexture(): THREE.CanvasTexture {
    if (this.bmwBadgeTex) return this.bmwBadgeTex;
    const S = 128;
    const cv = document.createElement('canvas'); cv.width = cv.height = S;
    const g = cv.getContext('2d')!;
    const c = S * 0.5;
    // Outer chrome ring + glossy black border
    g.fillStyle = '#dce4f0'; g.beginPath(); g.arc(c, c, 60, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#0c1018'; g.beginPath(); g.arc(c, c, 54, 0, Math.PI * 2); g.fill();
    // Classic blue & white Bavarian quadrants
    const r = 36;
    g.fillStyle = '#1b82e6';
    g.beginPath(); g.moveTo(c, c); g.arc(c, c, r, Math.PI, Math.PI * 1.5); g.closePath(); g.fill();
    g.beginPath(); g.moveTo(c, c); g.arc(c, c, r, 0, Math.PI * 0.5); g.closePath(); g.fill();
    g.fillStyle = '#f5f9ff';
    g.beginPath(); g.moveTo(c, c); g.arc(c, c, r, Math.PI * 1.5, Math.PI * 2); g.closePath(); g.fill();
    g.beginPath(); g.moveTo(c, c); g.arc(c, c, r, Math.PI * 0.5, Math.PI); g.closePath(); g.fill();
    g.strokeStyle = '#dce4f0'; g.lineWidth = 3;
    g.beginPath(); g.arc(c, c, r, 0, Math.PI * 2); g.stroke();
    this.bmwBadgeTex = new THREE.CanvasTexture(cv);
    this.bmwBadgeTex.colorSpace = THREE.SRGBColorSpace;
    return this.bmwBadgeTex;
  }

  private getBmwPlateTexture(): THREE.CanvasTexture {
    if (this.bmwPlateTex) return this.bmwPlateTex;
    const W = 256, H = 64;
    const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    const g = cv.getContext('2d')!;
    g.fillStyle = '#eef2f7'; g.fillRect(0, 0, W, H);
    g.strokeStyle = '#18202c'; g.lineWidth = 5; g.strokeRect(3, 3, W - 6, H - 6);
    // EU blue left strip
    g.fillStyle = '#1548a8'; g.fillRect(5, 5, 28, H - 10);
    g.fillStyle = '#ffd24a'; g.beginPath(); g.arc(19, 22, 7, 0, Math.PI * 2); g.stroke();
    g.fillStyle = '#ffffff'; g.font = 'bold 14px sans-serif'; g.textAlign = 'center'; g.fillText('D', 19, 50);
    // Bold plate text
    g.fillStyle = '#121822';
    g.font = '900 34px Orbitron, Arial Black, sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText('M3  GTR', 146, 35);
    this.bmwPlateTex = new THREE.CanvasTexture(cv);
    this.bmwPlateTex.colorSpace = THREE.SRGBColorSpace;
    return this.bmwPlateTex;
  }

  private makeFenderArchGeo(innerR: number, outerR: number, depth: number): THREE.ExtrudeGeometry {
    const sh = new THREE.Shape();
    const segs = 14;
    for (let i = 0; i <= segs; i++) {
      const a = (i / segs) * Math.PI;
      const x = Math.cos(a) * outerR;
      const y = Math.sin(a) * outerR;
      if (i === 0) sh.moveTo(x, y); else sh.lineTo(x, y);
    }
    for (let i = segs; i >= 0; i--) {
      const a = (i / segs) * Math.PI;
      sh.lineTo(Math.cos(a) * innerR, Math.sin(a) * innerR);
    }
    sh.closePath();
    const geo = new THREE.ExtrudeGeometry(sh, {
      depth, bevelEnabled: true, bevelThickness: 0.035, bevelSize: 0.025, bevelSegments: 2,
    });
    geo.rotateY(Math.PI / 2);
    geo.translate(-depth * 0.5, 0, 0);
    return geo;
  }

  private populatePlayerGroup(g: THREE.Group, profile: CarProfile): void {
    // Keep shared GLB buffers and cached badge/plate textures across swaps.
    this.coupe?.removeFromParent();
    this.cyberHypercar?.removeFromParent();
    const geometry = new Set<THREE.BufferGeometry>();
    const materials = new Set<THREE.Material>();
    g.traverse(obj => {
      if (obj instanceof THREE.Mesh) {
        geometry.add(obj.geometry);
        for (const mat of [obj.material].flat()) materials.add(mat);
      }
    });
    geometry.forEach(item => item.dispose());
    materials.forEach(item => item.dispose());
    this.pBrakeGlow?.material.map?.dispose();
    this.pBrakeGlow?.material.dispose();
    g.clear();
    this.pWheels.length = 0;
    this.pWheelSpinners.length = 0;
    this.pHeadSpots.length = 0;
    this.pHeadCones.length = 0;
    this.pFlames.length = 0;

    this.pStripMat = new THREE.MeshBasicMaterial({ color: this.customNeonHex });
    this.pShellMat = new THREE.MeshPhysicalMaterial({
      color: this.customPaintHex, metalness: 0.70, roughness: 0.14,
      clearcoat: 1.0, clearcoatRoughness: 0.035, envMapIntensity: 2.25,
    });
    const shellMat = this.pShellMat;
    const carbonMat = new THREE.MeshStandardMaterial({
      color: 0x151b26, metalness: 0.60, roughness: 0.34, envMapIntensity: 1.25,
    });
    const chromeMat = new THREE.MeshStandardMaterial({
      color: 0xe6eef8, metalness: 0.96, roughness: 0.12, envMapIntensity: 1.9,
    });
    const titaniumBlueMat = new THREE.MeshStandardMaterial({
      color: 0x5c96e8, emissive: 0x162e66, emissiveIntensity: 0.35, metalness: 0.96, roughness: 0.14,
    });
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0x0a1628, metalness: 0.85, roughness: 0.05, clearcoat: 1.0, clearcoatRoughness: 0.04,
      envMapIntensity: 2.0, transparent: true, opacity: 0.64,
    });
    const opaqueGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0x0b1424, metalness: 0.9, roughness: 0.06, clearcoat: 1.0, envMapIntensity: 1.8,
    });
    const mBlueMat = new THREE.MeshPhysicalMaterial({
      color: 0x1a58d4, metalness: 0.58, roughness: 0.20, clearcoat: 0.98, envMapIntensity: 1.65,
    });
    const mDarkBlueMat = new THREE.MeshPhysicalMaterial({
      color: 0x12266e, metalness: 0.55, roughness: 0.24, clearcoat: 0.92, envMapIntensity: 1.4,
    });
    const mRedMat = new THREE.MeshPhysicalMaterial({
      color: 0xd82034, metalness: 0.45, roughness: 0.26, clearcoat: 0.9,
    });
    const wheelWellMat = new THREE.MeshStandardMaterial({
      color: 0x0a0d14, metalness: 0.2, roughness: 0.92,
    });

    const isWide = profile === 'widebody';
    const isMuscle = profile === 'muscle';
    const isHyper = profile === 'hyper' || profile === 'cyber';
    const isCyber = profile === 'cyber';
    const isStealth = profile === 'stealth';
    const isBmwCoupe = !isMuscle && !isHyper && !isStealth;
    const halfW = isWide || isCyber ? 1.22 : isMuscle ? 1.18 : 1.14;
    const noseZ = isHyper ? 2.75 : isStealth ? 2.68 : 2.58;

    // ---- Sculpted 3-box BMW M3 GTR / M4 GT3 body silhouette (lower body narrower at top!) ----
    let pts: [number, number][];
    let cabPts: [number, number][];
    if (isMuscle) {
      pts = [[-2.55, 0.22], [2.45, 0.22], [2.55, 0.68], [1.0, 0.78], [0.45, 1.22], [-0.95, 1.22], [-1.85, 0.94], [-2.55, 0.90]];
      cabPts = [[-1.65, 0.96], [0.95, 0.82], [0.42, 1.20], [-0.90, 1.20]];
    } else if (isHyper) {
      pts = [[-2.55, 0.16], [2.45, 0.16], [2.75, 0.28], [1.3, 0.52], [0.45, 0.96], [-0.7, 1.00], [-2.0, 0.82], [-2.55, 0.78]];
      cabPts = [[-1.55, 0.84], [1.18, 0.55], [0.42, 0.94], [-0.66, 0.98]];
    } else if (isStealth) {
      pts = [[-2.55, 0.18], [2.42, 0.18], [2.68, 0.34], [1.2, 0.58], [0.45, 1.02], [-0.65, 1.08], [-2.15, 0.88], [-2.55, 0.78]];
      cabPts = [[-1.60, 0.90], [1.10, 0.60], [0.42, 1.00], [-0.60, 1.06]];
    } else {
      // Lower sleek BMW M3 GTR chassis tub (beltline only — tapered cabin sits separately on top!)
      pts = [
        [-2.52, 0.20], [2.48, 0.20], [2.58, 0.42], [2.46, 0.72],
        [1.10, 0.84], [-1.70, 0.94], [-2.48, 0.94], [-2.54, 0.72],
      ];
      cabPts = [[-1.72, 0.92], [1.06, 0.82], [0.36, 1.32], [-0.88, 1.32]];
    }
    const bodyGeo = extrudeProfile(pts, halfW * 1.94, true);
    g.add(new THREE.Mesh(bodyGeo, shellMat));

    // Tapered sculptural coupe greenhouse (narrower than hips = real supercar proportions!)
    const cabW = isBmwCoupe ? halfW * 1.54 : halfW * 1.66;
    const glassGeo = extrudeProfile(cabPts, cabW, true);
    g.add(new THREE.Mesh(glassGeo, isBmwCoupe ? glassMat : opaqueGlassMat));

    // ---- VISIBLE GT3 COCKPIT INTERIOR + ROLL CAGE + GLOWING DASH (visible through tinted glass!) ----
    if (isBmwCoupe) {
      const seatMat = new THREE.MeshStandardMaterial({ color: 0x161922, roughness: 0.75 });
      const cageMat = new THREE.MeshStandardMaterial({ color: 0xc8d4e6, metalness: 0.9, roughness: 0.22 });
      const dashGlow = new THREE.MeshBasicMaterial({ color: 0x38e4ff });
      // Twin racing bucket seats + red shoulder bolsters
      for (const sx of [-0.36, 0.36]) {
        const seatBack = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.52, 0.14), seatMat);
        seatBack.position.set(sx, 0.98, -0.52);
        seatBack.rotation.x = -0.18;
        g.add(seatBack);
        const headrest = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.18, 0.12), mRedMat);
        headrest.position.set(sx, 1.20, -0.58);
        g.add(headrest);
      }
      // Silver GT3 Tubular Roll Cage (clearly visible through the rear glass in Chase Cam!)
      for (const sx of [-0.58, 0.58]) {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.56, 6), cageMat);
        post.position.set(sx, 1.02, -0.78);
        g.add(post);
        const rearStay = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.82, 6), cageMat);
        rearStay.position.set(sx * 0.92, 1.04, -1.16);
        rearStay.rotation.x = 0.88;
        g.add(rearStay);
      }
      const crossBar = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 1.18, 6), cageMat);
      crossBar.rotation.z = Math.PI / 2;
      crossBar.position.set(0, 1.24, -0.78);
      g.add(crossBar);
      const diagBar = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 1.24, 6), cageMat);
      diagBar.rotation.z = 1.15;
      diagBar.position.set(0, 1.04, -0.78);
      g.add(diagBar);
      // Glowing BMW Live Cockpit gauge cluster + steering wheel
      const dashScreen = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.11, 0.04), dashGlow);
      dashScreen.position.set(-0.22, 0.94, 0.42);
      g.add(dashScreen);
      const wheelRing = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.022, 6, 14), carbonMat);
      wheelRing.position.set(-0.34, 0.94, 0.24);
      g.add(wheelRing);

      // Glossy Carbon Roof Cap + Sculpted A/C-Pillar Framing + BMW Shark-Fin Antenna
      const roofCarbon = new THREE.Mesh(new THREE.BoxGeometry(cabW * 0.96, 0.055, 1.26), carbonMat);
      roofCarbon.position.set(0, 1.325, -0.26);
      g.add(roofCarbon);
      // Painted sleek roof rails flanking carbon roof
      for (const s of [-1, 1]) {
        const rail = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.06, 1.34), shellMat);
        rail.position.set(s * (cabW * 0.48), 1.32, -0.26);
        g.add(rail);
        // Sculpted C-pillar body haunches (signature BMW Hofmeister Kink!)
        const cPillar = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.42, 0.42), shellMat);
        cPillar.position.set(s * (cabW * 0.47), 1.08, -1.16);
        cPillar.rotation.x = 0.56;
        g.add(cPillar);
      }
      const sharkFin = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.11, 0.28), carbonMat);
      sharkFin.position.set(0, 1.39, -0.78);
      sharkFin.rotation.x = 0.24;
      g.add(sharkFin);

      // Sculpted Hood Power-Dome + Twin Slatted M3 GTR Louver Vents + Iconic M-Motorsport Swoop Stripes
      const dome = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.085, 1.32), shellMat);
      dome.position.set(0, 0.815, 1.66);
      dome.rotation.x = 0.08;
      g.add(dome);
      for (const s of [-1, 1]) {
        const ventRecess = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.03, 0.50), carbonMat);
        ventRecess.position.set(s * 0.58, 0.79, 1.56);
        ventRecess.rotation.x = 0.08;
        g.add(ventRecess);
        for (let lv = 0; lv < 4; lv++) {
          const louver = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.018, 0.06), shellMat);
          louver.position.set(s * 0.58, 0.805 - lv * 0.01, 1.38 + lv * 0.11);
          louver.rotation.x = 0.35;
          g.add(louver);
        }
        // Iconic NFS Most Wanted M3 GTR layered Royal-Blue + Navy + M-Red motorsport stripes!
        const mStripeMain = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.18, 3.92), mBlueMat);
        mStripeMain.position.set(s * (halfW * 0.98 + 0.01), 0.56, -0.06);
        g.add(mStripeMain);
        const mStripeTrim = new THREE.Mesh(new THREE.BoxGeometry(0.058, 0.05, 3.85), mDarkBlueMat);
        mStripeTrim.position.set(s * (halfW * 0.98 + 0.012), 0.67, -0.06);
        g.add(mStripeTrim);
        const mStripeRed = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.028, 1.65), mRedMat);
        mStripeRed.position.set(s * (halfW * 0.98 + 0.014), 0.71, -1.10);
        g.add(mStripeRed);
        // Matching hood shoulder swoosh
        const hoodStripe = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.022, 1.34), mBlueMat);
        hoodStripe.position.set(s * 0.52, 0.815, 1.72);
        hoodStripe.rotation.x = 0.08;
        g.add(hoodStripe);
      }
    }

    // ---- Carbon Aero Splitter, Bumper Canards, Curved Widebody Fender Arches, Side M-Gills & Diffuser ----
    const splitter = new THREE.Mesh(new THREE.BoxGeometry(halfW * 2.08, 0.065, 0.56), carbonMat);
    splitter.position.set(0, 0.165, noseZ - 0.14);
    g.add(splitter);

    const diffuser = new THREE.Mesh(new THREE.BoxGeometry(halfW * 1.94, 0.24, 0.48), carbonMat);
    diffuser.position.set(0, 0.24, -2.38);
    g.add(diffuser);
    for (const fx of [-0.78, -0.34, 0, 0.34, 0.78]) {
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.22, 0.46), carbonMat);
      fin.position.set(fx, 0.23, -2.44);
      g.add(fin);
    }

    // Curved Widebody Wheel-Arch Overfenders + Dark Recessed Wheel-Well Liners!
    const archGeo = this.makeFenderArchGeo(0.49, 0.64, isWide ? 0.24 : 0.18);
    const wellGeo = new THREE.CylinderGeometry(0.51, 0.51, 0.46, 16);
    wellGeo.rotateZ(Math.PI / 2);

    for (const s of [-1, 1]) {
      // Carbon side skirts + sleek slim neon under-skirt accent hairline (NFS Heat glow!)
      const skirt = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.11, 2.75), carbonMat);
      skirt.position.set(s * (halfW + 0.04), 0.19, 0.02);
      g.add(skirt);
      const skirtNeon = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.032, 2.55), this.pStripMat);
      skirtNeon.position.set(s * (halfW + 0.10), 0.16, 0.02);
      g.add(skirtNeon);

      // Front bumper carbon aero dive-plane canards
      const canard = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.03, 0.34), carbonMat);
      canard.position.set(s * (halfW + 0.03), 0.34, noseZ - 0.22);
      canard.rotation.z = s * 0.22;
      g.add(canard);

      // Front & Rear Curved Sculpted Widebody Wheel Arches + Recessed Wheel-Well Liners
      for (const wz of [1.66, -1.62]) {
        const well = new THREE.Mesh(wellGeo, wheelWellMat);
        well.position.set(s * (halfW - 0.18), 0.46, wz);
        g.add(well);
        const arch = new THREE.Mesh(archGeo, shellMat);
        arch.position.set(s * (halfW + 0.03), 0.44, wz);
        g.add(arch);
      }

      // Muscular widebody rear quarter hip blister blending rear arch into tail
      const rearHip = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.28, 1.05), shellMat);
      rearHip.position.set(s * (halfW + 0.01), 0.72, -1.94);
      g.add(rearHip);

      // Signature BMW M Side Fender Gills behind front wheel
      const gill = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.14, 0.46), carbonMat);
      gill.position.set(s * (halfW + 0.02), 0.68, 0.84);
      g.add(gill);
      const gillChrome = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.026, 0.40), chromeMat);
      gillChrome.position.set(s * (halfW + 0.026), 0.69, 0.84);
      g.add(gillChrome);

      // Twin-stalk BMW M aerodynamic wing mirrors
      const stalk = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.045, 0.08), carbonMat);
      stalk.position.set(s * (halfW * 0.88 + 0.06), isBmwCoupe ? 0.96 : 0.86, 0.56);
      g.add(stalk);
      const mirrorCap = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.10, 0.16), shellMat);
      mirrorCap.position.set(s * (halfW * 0.88 + 0.16), isBmwCoupe ? 1.00 : 0.89, 0.54);
      g.add(mirrorCap);
    }

    // ---- Rear Spoiler / Curved Airfoil Swan-Neck Carbon GT Wing ----
    if (isMuscle) {
      const blower = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.24, 0.92), carbonMat);
      blower.position.set(0, 0.88, 1.28);
      g.add(blower);
      const bullbar = new THREE.Mesh(new THREE.BoxGeometry(halfW * 1.9, 0.44, 0.28), carbonMat);
      bullbar.position.set(0, 0.46, 2.64);
      g.add(bullbar);
      const ducktail = new THREE.Mesh(new THREE.BoxGeometry(halfW * 1.92, 0.16, 0.34), shellMat);
      ducktail.position.set(0, 0.98, -2.42);
      ducktail.rotation.x = 0.25;
      g.add(ducktail);
    } else if (isStealth) {
      for (const s of [-1, 1]) {
        const tailFin = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.54, 0.85), carbonMat);
        tailFin.position.set(s * 0.78, 1.02, -2.1);
        tailFin.rotation.z = s * -0.28;
        g.add(tailFin);
        const edge = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.48, 0.06), this.pStripMat);
        edge.position.set(s * 0.78, 1.02, -2.52);
        edge.rotation.z = s * -0.28;
        g.add(edge);
      }
    } else {
      const wingY = isWide ? 1.40 : 1.34;
      const strutH = isWide ? 0.44 : 0.38;
      // Integrated trunk carbon ducktail lip
      const trunkLip = new THREE.Mesh(new THREE.BoxGeometry(halfW * 1.76, 0.075, 0.20), carbonMat);
      trunkLip.position.set(0, 0.97, -2.44);
      trunkLip.rotation.x = 0.26;
      g.add(trunkLip);
      // Curved Airfoil Carbon GT Wing (true extruded airfoil cross-section!)
      const afShape = new THREE.Shape();
      afShape.moveTo(-0.24, 0.03);
      afShape.quadraticCurveTo(0, 0.075, 0.24, -0.02);
      afShape.quadraticCurveTo(0, 0.005, -0.24, 0.03);
      const wingGeo = new THREE.ExtrudeGeometry(afShape, {
        depth: halfW * 1.98, bevelEnabled: true, bevelThickness: 0.015, bevelSize: 0.01, bevelSegments: 1,
      });
      wingGeo.rotateY(-Math.PI / 2);
      wingGeo.translate(halfW * 0.99, 0, 0);
      const wingMesh = new THREE.Mesh(wingGeo, carbonMat);
      wingMesh.position.set(0, wingY, -2.30);
      g.add(wingMesh);
      for (const s of [-1, 1]) {
        const strut = new THREE.Mesh(new THREE.BoxGeometry(0.065, strutH, 0.22), carbonMat);
        strut.position.set(s * 0.58, wingY - strutH * 0.5, -2.26);
        strut.rotation.x = -0.18;
        g.add(strut);
        const plate = new THREE.Mesh(new THREE.BoxGeometry(0.038, 0.26, 0.56), carbonMat);
        plate.position.set(s * (halfW * 1.0), wingY - 0.01, -2.30);
        g.add(plate);
        const plateTrim = new THREE.Mesh(new THREE.BoxGeometry(0.044, 0.04, 0.52), mBlueMat);
        plateTrim.position.set(s * (halfW * 1.0), wingY + 0.06, -2.30);
        g.add(plateTrim);
      }
    }

    // ---- ICONIC BMW FRONT FASCIA: Illuminated "Iconic Glow" Kidney Grilles, M Bars & Quad Angel Eyes ----
    this.pHeadMat = new THREE.MeshStandardMaterial({
      color: 0xeef6ff, emissive: 0xe6f4ff, emissiveIntensity: 1.45,
    });
    const iconicGlowMat = new THREE.MeshBasicMaterial({ color: 0xd8f0ff });
    const laserBlueMat = new THREE.MeshBasicMaterial({ color: 0x32b8ff });
    // Lower M-Sport front intercooler mesh + left/right brake air ducts
    const lowerIntake = new THREE.Mesh(new THREE.BoxGeometry(halfW * 1.06, 0.16, 0.08), carbonMat);
    lowerIntake.position.set(0, 0.30, noseZ - 0.01);
    g.add(lowerIntake);
    for (const s of [-1, 1]) {
      const duct = new THREE.Mesh(new THREE.BoxGeometry(0.40, 0.14, 0.08), carbonMat);
      duct.position.set(s * (halfW * 0.74), 0.30, noseZ - 0.03);
      g.add(duct);
    }

    // Twin Sculpted BMW Kidney Grilles + Illuminated Iconic Glow Perimeter + Slats + M Tri-Color!
    for (const s of [-1, 1]) {
      const kx = s * 0.26;
      const ky = 0.54;
      const kz = noseZ - 0.01;
      const kGlow = new THREE.Mesh(new THREE.BoxGeometry(0.47, 0.26, 0.052), iconicGlowMat);
      kGlow.position.set(kx, ky, kz - 0.004);
      g.add(kGlow);
      const kBezel = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.235, 0.064), chromeMat);
      kBezel.position.set(kx, ky, kz);
      g.add(kBezel);
      const kMesh = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.185, 0.076), carbonMat);
      kMesh.position.set(kx, ky, kz + 0.008);
      g.add(kMesh);
      for (const sx of [-0.12, -0.04, 0.04, 0.12]) {
        const slat = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.175, 0.084), chromeMat);
        slat.position.set(kx + sx, ky, kz + 0.01);
        g.add(slat);
      }
    }
    const mCols = [0x38a8ff, 0x1642b0, 0xe82438];
    for (let mi = 0; mi < 3; mi++) {
      const mBar = new THREE.Mesh(
        new THREE.BoxGeometry(0.026, 0.18, 0.092),
        new THREE.MeshBasicMaterial({ color: mCols[mi] })
      );
      mBar.position.set(0.31 + mi * 0.032, 0.54, noseZ + 0.004);
      g.add(mBar);
    }

    // Quad BMW Hexagonal "Angel Eyes" Laserlight Headlights
    const ringGeo = new THREE.RingGeometry(0.054, 0.082, 6);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0xf0f8ff, side: THREE.DoubleSide });
    for (const s of [-1, 1]) {
      const hHousing = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.17, 0.07), opaqueGlassMat);
      hHousing.position.set(s * (halfW * 0.72), 0.58, noseZ - 0.02);
      g.add(hHousing);
      for (const roff of [-0.115, 0.115]) {
        const eye = new THREE.Mesh(ringGeo, ringMat);
        eye.position.set(s * (halfW * 0.72) + roff, 0.58, noseZ + 0.022);
        g.add(eye);
        const proj = new THREE.Mesh(new THREE.CircleGeometry(0.036, 12), this.pHeadMat);
        proj.position.set(s * (halfW * 0.72) + roff, 0.58, noseZ + 0.019);
        g.add(proj);
      }
      // BMW Laserlight signature blue inner bar + crisp white DRL eyebrow
      const laserDot = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.022, 0.08), laserBlueMat);
      laserDot.position.set(s * (halfW * 0.72), 0.58, noseZ - 0.008);
      g.add(laserDot);
      const brow = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.026, 0.075), ringMat);
      brow.position.set(s * (halfW * 0.72), 0.655, noseZ - 0.01);
      g.add(brow);
    }

    // BMW Roundel Emblems (front hood nose + rear trunk center)
    const badgeMat = new THREE.MeshBasicMaterial({ map: this.getBmwBadgeTexture(), transparent: true });
    const frontBadge = new THREE.Mesh(new THREE.CircleGeometry(0.115, 20), badgeMat);
    frontBadge.rotation.x = -Math.PI / 2 + 0.16;
    frontBadge.position.set(0, 0.76, noseZ - 0.22);
    g.add(frontBadge);
    const rearBadge = new THREE.Mesh(new THREE.CircleGeometry(0.10, 20), badgeMat);
    rearBadge.rotation.y = Math.PI;
    rearBadge.position.set(0, 0.86, -2.55);
    g.add(rearBadge);

    // ---- 3D LAYERED SMOKED CSL LASER OLED TAILLIGHTS + 3RD BRAKE LIGHT + M3 GTR PLATE ----
    this.pBrakeMat = new THREE.MeshStandardMaterial({
      color: 0x4a0810, emissive: 0xff2238, emissiveIntensity: 1.35,
    });
    const revLightMat = new THREE.MeshBasicMaterial({ color: 0xeef6ff });
    for (const s of [-1, 1]) {
      const tx = s * (halfW * 0.65);
      const tHouse = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.22, 0.08), opaqueGlassMat);
      tHouse.position.set(tx, 0.78, -2.52);
      g.add(tHouse);
      // 3D Layered CSL Laser-Wire OLED blades (3 floating glowing tiers!)
      const lBot = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.048, 0.092), this.pBrakeMat);
      lBot.position.set(tx, 0.71, -2.535);
      g.add(lBot);
      const lMid = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.026, 0.094), this.pBrakeMat);
      lMid.position.set(tx + s * 0.08, 0.765, -2.54);
      g.add(lMid);
      const lOut = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.18, 0.094), this.pBrakeMat);
      lOut.position.set(tx + s * 0.27, 0.79, -2.535);
      g.add(lOut);
      const lTop = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.032, 0.090), this.pBrakeMat);
      lTop.position.set(tx + s * 0.04, 0.855, -2.532);
      g.add(lTop);
      const revBar = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.032, 0.092), revLightMat);
      revBar.position.set(tx - s * 0.18, 0.79, -2.536);
      g.add(revBar);
      const wrapSide = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.13, 0.42), this.pBrakeMat);
      wrapSide.position.set(s * (halfW * 0.99), 0.77, -2.32);
      g.add(wrapSide);
    }
    // High-mounted 3rd LED Brake Light Strip across top of rear windshield
    const brake3rd = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.032, 0.05), this.pBrakeMat);
    brake3rd.position.set(0, 1.27, -0.96);
    g.add(brake3rd);

    // Only the static skin is replaceable. Preserve all vehicle attachment points.
    g.remove(frontBadge, rearBadge);
    this.badges = [frontBadge, rearBadge];
    this.proceduralBody = new THREE.Group();
    this.proceduralBody.name = 'BuiltInBody';
    this.proceduralBody.add(...g.children);
    mergeStaticGroupByMaterial(this.proceduralBody);
    g.add(this.proceduralBody, frontBadge, rearBadge);
    const plate = new THREE.Mesh(
      new THREE.PlaneGeometry(0.58, 0.155),
      new THREE.MeshBasicMaterial({ map: this.getBmwPlateTexture() })
    );
    plate.rotation.y = Math.PI;
    plate.position.set(0, 0.56, -2.552);
    this.plate = plate;
    g.add(plate);

    // Soft brake glow sprite behind rear OLED lights
    {
      const c = document.createElement('canvas');
      c.width = c.height = 64;
      const ctx = c.getContext('2d')!;
      const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
      grad.addColorStop(0, 'rgba(255,60,86,0.9)');
      grad.addColorStop(1, 'rgba(255,20,50,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 64, 64);
      const tex = new THREE.CanvasTexture(c);
      this.pBrakeGlow = new THREE.Sprite(new THREE.SpriteMaterial({
        map: tex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0,
      }));
      this.pBrakeGlow.position.set(0, 0.76, -2.74);
      this.pBrakeGlow.scale.set(3.6, 1.35, 1);
      g.add(this.pBrakeGlow);
    }

    // Sleek NFS Heat neon underglow puddle under the BMW chassis (tight wet-road reflection!)
    this.pUnderMat = new THREE.MeshBasicMaterial({
      alphaMap: this.footprint,
      color: this.customNeonHex, transparent: true, opacity: 0.21, depthWrite: false, blending: THREE.AdditiveBlending,
    });
    const under = new THREE.Mesh(new THREE.PlaneGeometry(halfW * 2.95, 5.9), this.pUnderMat);
    under.rotation.x = -Math.PI / 2;
    under.position.y = 0.088;
    under.renderOrder = 2;
    g.add(under);

    // ---- 3D 10-SPOKE CONCAVE FORGED BMW M-COMPETITION WHEELS + STATIONARY RED M-CALIPERS ----
    const wRad = isMuscle ? 0.50 : 0.46;
    const wWidth = isWide || isMuscle ? 0.42 : 0.38;
    // An open barrel leaves the brake disc visible behind the spokes.
    const coupeWheel = profile === 'wedge';
    const tireGeo = coupeWheel ? new THREE.LatheGeometry([
      [-.42,.72],[-.45,.90],[-.34,.995],[-.18,1],[-.16,.978],[-.14,1],
      [-.02,1],[0,.978],[.02,1],[.14,1],[.16,.978],[.18,1],[.34,.995],[.45,.90],[.42,.72],
    ].map(([x, r]) => new THREE.Vector2(wRad*r, wWidth*x)), 36)
      : new THREE.CylinderGeometry(wRad, wRad, wWidth * 0.84, 20);
    tireGeo.rotateZ(Math.PI / 2);
    const sidewallGeo = new THREE.TorusGeometry(wRad * 0.86, wRad * 0.145, 8, 20);
    sidewallGeo.rotateY(Math.PI / 2);
    const tireMat = new THREE.MeshStandardMaterial({ color: 0x181c24, metalness: 0.22, roughness: 0.78, envMapIntensity: 0.9 });
    const barrelGeo = new THREE.CylinderGeometry(wRad * 0.72, wRad * 0.72, wWidth * 0.82, 18, 1, coupeWheel);
    barrelGeo.rotateZ(Math.PI / 2);
    const barrelMat = new THREE.MeshStandardMaterial({
      color: 0x1e2430, metalness: 0.65, roughness: 0.36, side: coupeWheel ? THREE.DoubleSide : THREE.FrontSide,
    });
    const alloyMat = new THREE.MeshStandardMaterial({
      color: 0xe0e8f4, metalness: 0.95, roughness: 0.14, envMapIntensity: 1.85,
    });
    const lipGeo = new THREE.TorusGeometry(wRad * 0.70, 0.032, 8, 22);
    lipGeo.rotateY(Math.PI / 2);
    const spokeGeo = new THREE.BoxGeometry(0.036, wRad * 0.68, 0.038);
    const caliperMat = new THREE.MeshStandardMaterial({ color: 0xe61e32, metalness: 0.42, roughness: 0.28, emissive: 0x3a060c, emissiveIntensity: 0.35 });
    this.pDiscMat = new THREE.MeshBasicMaterial({ color: 0x402a20 });
    const hubMat = new THREE.MeshBasicMaterial({ map: this.getBmwBadgeTexture() });

    const wxOff = halfW - 0.03;
    const wp: [number, number][] = [[-wxOff, 1.66], [wxOff, 1.66], [-wxOff, -1.62], [wxOff, -1.62]];
    for (const [wx, wz] of wp) {
      const side = Math.sign(wx);
      // Outer steering knuckle (steers left/right, holds NON-SPINNING red M-Sport brake caliper!)
      const knuckle = new THREE.Group();
      knuckle.position.set(wx, wRad, wz);
      const cal = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.24, 0.15), caliperMat);
      cal.position.set(side * (wWidth * 0.28), 0.06, wz > 0 ? -0.18 : 0.18);
      knuckle.add(cal);

      // Inner spinning wheel hub (rotates cleanly around X axle!)
      const spinner = new THREE.Group();
      spinner.add(new THREE.Mesh(tireGeo, tireMat));
      // Rounded tire sidewalls on both edges (meaty Michelin Pilot Sport profile!)
      for (const es of [-1, 1]) {
        const sw = new THREE.Mesh(sidewallGeo, tireMat);
        sw.position.x = es * (wWidth * 0.36);
        spinner.add(sw);
      }
      spinner.add(new THREE.Mesh(barrelGeo, barrelMat));
      if (coupeWheel) {
        const backing = new THREE.Mesh(new THREE.CircleGeometry(wRad * 0.72, 24), barrelMat);
        backing.rotation.y = side * Math.PI / 2;
        backing.position.x = -side * wWidth * 0.38;
        spinner.add(backing);
      }

      const lip = new THREE.Mesh(lipGeo, isCyber ? this.pStripMat : alloyMat);
      lip.position.x = side * (wWidth * 0.44);
      spinner.add(lip);

      // 10-Spoke Y-Split Forged Concave BMW M-Competition Rim (5 paired V-spokes!)
      for (let sp = 0; sp < 5; sp++) {
        const baseAng = (sp / 5) * Math.PI * 2;
        for (const vOff of [-0.17, 0.17]) {
          const ang = baseAng + vOff;
          const spoke = new THREE.Mesh(spokeGeo, alloyMat);
          const midR = wRad * 0.36;
          spoke.position.set(
            side * (wWidth * 0.42),
            Math.cos(ang) * midR,
            Math.sin(ang) * midR
          );
          spoke.rotation.x = ang;
          spinner.add(spoke);
        }
      }

      // Drilled metallic brake rotor disc (glows cherry-orange hot when braking!)
      const disc = new THREE.Mesh(new THREE.CylinderGeometry(wRad * 0.54, wRad * 0.54, 0.05, 16), this.pDiscMat);
      disc.rotation.z = Math.PI / 2;
      disc.position.x = side * (wWidth * 0.24);
      spinner.add(disc);

      // BMW Center Roundel Cap
      const cap = new THREE.Mesh(new THREE.CircleGeometry(0.09, 14), hubMat);
      cap.rotation.y = side > 0 ? Math.PI / 2 : -Math.PI / 2;
      cap.position.x = side * (wWidth * 0.47);
      spinner.add(cap);

      // Batch all 10 spokes + lip + tire sidewalls inside each spinning wheel (-48 draw calls!)
      mergeStaticGroupByMaterial(spinner);

      knuckle.add(spinner);
      g.add(knuckle);
      this.pWheels.push(knuckle);
      this.pWheelSpinners.push(spinner);
    }

    // ---- QUAD HEAT-BLUED TITANIUM BMW M-EXHAUST TAILPIPES + 4 NITRO FLAMES ----
    const exInnerMat = new THREE.MeshBasicMaterial({ color: 0x26120c });
    const exPositions = isHyper ? [-0.30, -0.12, 0.12, 0.30] : [-0.72, -0.50, 0.50, 0.72];
    const exY = isHyper ? 0.40 : 0.27;
    for (const exX of exPositions) {
      const ex = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.076, 0.26, 12), chromeMat);
      ex.rotation.x = Math.PI / 2;
      ex.position.set(exX, exY, -2.53);
      g.add(ex);
      // Burnt titanium blue outer rim ring
      const tipRim = new THREE.Mesh(new THREE.TorusGeometry(0.068, 0.012, 6, 14), titaniumBlueMat);
      tipRim.position.set(exX, exY, -2.66);
      g.add(tipRim);
      const exHole = new THREE.Mesh(new THREE.CircleGeometry(0.056, 10), exInnerMat);
      exHole.rotation.y = Math.PI;
      exHole.position.set(exX, exY, -2.662);
      g.add(exHole);
    }

    // ---- Calibrated Cool-White BMW Laser Headlight Spotlights + Soft Volumetric Mist Cones ----
    const coneGeo = new THREE.ConeGeometry(2.05, 16.5, 16, 1, true);
    coneGeo.translate(0, -8.25, 0);
    coneGeo.rotateX(-Math.PI / 2); // apex at headlight, flares forward along +Z
    const coneMat = new THREE.MeshBasicMaterial({
      color: 0x9ce2ff, alphaMap: this.footprint, transparent: true, opacity: 0.046,
      blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
    });
    for (const s of [-1, 1]) {
      const spot = new THREE.SpotLight(0xeef6ff, 54, 108, 0.42, 0.88, 1.35);
      spot.position.set(s * 0.65, 0.58, noseZ - 0.10);
      const tgt = new THREE.Object3D();
      tgt.position.set(s * 1.35, 0.05, 18);
      g.add(tgt);
      spot.target = tgt;
      g.add(spot);
      this.pHeadSpots.push(spot);

      const cone = new THREE.Mesh(coneGeo, coneMat);
      cone.position.set(s * 0.68, 0.56, noseZ + 0.05);
      cone.rotation.x = 0.032; // slight downward road angle
      cone.renderOrder = 3;
      g.add(cone);
      this.pHeadCones.push(cone);
    }

    this.pNitroMat = new THREE.MeshBasicMaterial({
      color: this.customFlameHex, transparent: true, opacity: 0.94, blending: THREE.AdditiveBlending, depthWrite: false,
    });
    const flameGeo = new THREE.ConeGeometry(0.135, 1.65, 8);
    flameGeo.rotateX(Math.PI / 2);
    flameGeo.translate(0, 0, 0.88);
    for (const exX of exPositions) {
      const flame = new THREE.Mesh(flameGeo, this.pNitroMat);
      flame.position.set(exX, exY, -2.64);
      flame.rotation.y = Math.PI;
      flame.visible = false;
      g.add(flame);
      this.pFlames.push(flame);
    }

    // Grounded soft dark AO contact shadow directly underneath the BMW M3 GTR chassis & tires!
    const aoGeo = new THREE.PlaneGeometry(2.75, 5.55);
    aoGeo.rotateX(-Math.PI / 2);
    const aoMat = new THREE.MeshBasicMaterial({
      alphaMap: this.footprint, color: 0x020308, transparent: true, opacity: 0.84, depthWrite: false,
    });
    this.pContactShadow = new THREE.Mesh(aoGeo, aoMat);
    this.pContactShadow.position.set(0, 0.045, 0.02);
    this.pContactShadow.renderOrder = 1;
    g.add(this.pContactShadow);

    // Batch all static BMW body sub-parts by shared material (-90+ draw calls, preserves live paint/brake/neon/wheel anims!)
    const skipDynamic = new Set<THREE.Object3D>([
      this.proceduralBody,
      ...this.badges,
      ...this.pWheels,
      ...this.pFlames,
      ...this.pHeadSpots,
      ...this.pHeadCones,
      this.pBrakeGlow,
      this.pContactShadow,
    ]);
    mergeStaticGroupByMaterial(g, skipDynamic);
  }

  syncPlayer(
    x: number, y: number, z: number, heading: number,
    roll: number, pitch: number,
    wheelSpin: number, steerAngle: number,
    braking: boolean, nitro: boolean, time: number, drift: number,
    overdrive = false, backfire = 0, driftBoost = false, clearance = 0,
    speed = 0, hoodCam = false
  ): void {
    this.playerGroup.position.set(x, y, z);
    this.tmpQ.setFromAxisAngle(this.up, heading);
    this.tmpQ2.setFromAxisAngle(this.axisZ, roll);
    this.tmpQ.multiply(this.tmpQ2);
    this.tmpQ2.setFromAxisAngle(this.axisX, pitch);
    this.tmpQ.multiply(this.tmpQ2);
    this.playerGroup.quaternion.copy(this.tmpQ);
    for (const c of this.pHeadCones) c.visible = !hoodCam;

    // wheels: front steering knuckles turn left/right while inner 10-spoke spinners spin (M-caliper stays fixed!)
    for (let i = 0; i < this.pWheels.length; i++) {
      this.pWheels[i].rotation.y = i < 2 ? steerAngle : 0;
      if (this.pWheelSpinners[i]) this.pWheelSpinners[i].rotation.x = wheelSpin;
    }
    // hot brake rotor disc glow + rich CSL OLED taillights
    this.pDiscMat.color.setRGB(braking ? 1.35 : 0.20, braking ? 0.42 : 0.14, braking ? 0.12 : 0.10);
    this.pBrakeMat.emissiveIntensity = braking ? 2.25 : 1.15;
    const glowMat = this.pBrakeGlow.material as THREE.SpriteMaterial;
    const glowT = braking ? 0.20 : 0;
    glowMat.opacity += (glowT - glowMat.opacity) * 0.35;
    this.pBrakeGlow.visible = glowMat.opacity > 0.02;
    this.pHeadMat.emissiveIntensity = 1.15;
    // underglow + body strips: subtle ambient ground tint
    if (overdrive) {
      const flash = 0.5 + 0.5 * Math.sin(time * 12);
      this.pStripMat.color.setRGB(0.95, 0.78 * flash + 0.35 * (1 - flash), 0.20 * flash + 0.90 * (1 - flash));
      this.pUnderMat.opacity = 0.26;
      this.pUnderMat.color.setRGB(0.95, 0.62, 0.20 + 0.6 * (1 - flash));
    } else if (driftBoost) {
      this.pStripMat.color.setRGB(1.0, 0.75, 0.28);
      this.pUnderMat.opacity = 0.22;
      this.pUnderMat.color.setRGB(1.0, 0.72, 0.25);
    } else {
      this.pStripMat.color.setHex(this.customNeonHex);
      const pulse = 0.18 + 0.04 * Math.sin(time * 4) + drift * 0.07;
      this.pUnderMat.opacity = Math.min(0.28, pulse);
      this.pUnderMat.color.setHex(this.customNeonHex).lerp(RED, drift * 0.35);
    }
    this.pUnderMat.opacity *= 0.82 * (1 - THREE.MathUtils.smoothstep(clearance, 0.05, 0.8));
    // Grounded contact shadow fades and shrinks smoothly as the BMW launches airborne over ramps!
    if (this.pContactShadow) {
      const groundFactor = 1 - THREE.MathUtils.smoothstep(clearance, 0.08, 2.4);
      (this.pContactShadow.material as THREE.MeshBasicMaterial).opacity = 0.84 * groundFactor;
      const shScale = 0.72 + 0.28 * groundFactor;
      this.pContactShadow.scale.set(shScale, 1, shScale);
      this.pContactShadow.visible = !hoodCam && groundFactor > 0.02;
    }
    // nitro / overdrive / drift-slingshot / gear-shift backfire flames
    const flameOn = nitro || overdrive || driftBoost || backfire > 0;
    if (overdrive || driftBoost) this.pNitroMat.color.setHex(0xffd266);
    else if (backfire > 0 && !nitro) this.pNitroMat.color.setHex(0xff9a3c);
    else this.pNitroMat.color.setHex(this.customFlameHex);
    for (const f of this.pFlames) {
      f.visible = flameOn;
      if (flameOn) {
        const base = overdrive ? 1.65 : driftBoost ? 1.35 : backfire > 0 && !nitro ? 1.25 : 0.9;
        const s = base + Math.random() * 0.5;
        f.scale.set(s, s, s * (1.1 + 0.4 * Math.sin(time * 40)));
      }
    }

    // ---- NFS Unbound stretched OLED taillight speed ribbons (zero per-frame allocations!) ----
    if (this.tailRibbonMesh) {
      const N = this.tailHistL.length;
      const sinH = Math.sin(heading), cosH = Math.cos(heading);
      const lxOff = -0.82, rxOff = 0.82, tailZ = -2.50, tailY = y + 0.78;
      const lx = x + cosH * lxOff + sinH * tailZ;
      const lz = z - sinH * lxOff + cosH * tailZ;
      const rx = x + cosH * rxOff + sinH * tailZ;
      const rz = z - sinH * rxOff + cosH * tailZ;
      const jumped = !this.tailInit || Math.hypot(x - this.tailLastX, z - this.tailLastZ) > 18;
      this.tailLastX = x;
      this.tailLastZ = z;
      this.tailInit = true;
      if (jumped) {
        for (let i = 0; i < N; i++) {
          this.tailHistL[i].x = lx; this.tailHistL[i].y = tailY; this.tailHistL[i].z = lz;
          this.tailHistR[i].x = rx; this.tailHistR[i].y = tailY; this.tailHistR[i].z = rz;
        }
      } else {
        for (let i = N - 1; i > 0; i--) {
          this.tailHistL[i].x = this.tailHistL[i - 1].x;
          this.tailHistL[i].y = this.tailHistL[i - 1].y;
          this.tailHistL[i].z = this.tailHistL[i - 1].z;
          this.tailHistR[i].x = this.tailHistR[i - 1].x;
          this.tailHistR[i].y = this.tailHistR[i - 1].y;
          this.tailHistR[i].z = this.tailHistR[i - 1].z;
        }
        this.tailHistL[0].x = lx; this.tailHistL[0].y = tailY; this.tailHistL[0].z = lz;
        this.tailHistR[0].x = rx; this.tailHistR[0].y = tailY; this.tailHistR[0].z = rz;
      }

      const speedFactor = THREE.MathUtils.clamp((speed - 28) / 38, 0, 1);
      const boostFactor = overdrive ? 1.0 : (nitro || driftBoost) ? 0.85 : drift * 0.75 + (braking ? 0.55 : 0);
      const intensity = Math.min(1.0, Math.max(speedFactor * 0.72, boostFactor * (speed > 14 ? 0.92 : 0)));
      this.tailRibbonMesh.visible = intensity > 0.03;
      if (this.tailRibbonMesh.visible) {
        const cr = overdrive ? 1.55 : 1.45;
        const cg = overdrive ? 0.92 : braking ? 0.16 : nitro ? 0.22 : 0.12;
        const cb = overdrive ? 0.26 : nitro ? 0.52 : 0.20;
        const halfH = 0.075 + intensity * 0.055;
        let ptr = 0;
        const writeRibbon = (hist: { x: number; y: number; z: number }[]) => {
          for (let i = 0; i < N - 1; i++) {
            const p0 = hist[i], p1 = hist[i + 1];
            const f0 = Math.pow(1 - i / (N - 1), 1.65) * intensity;
            const f1 = Math.pow(1 - (i + 1) / (N - 1), 1.65) * intensity;
            const h0 = halfH * (1 - (i / N) * 0.6);
            const h1 = halfH * (1 - ((i + 1) / N) * 0.6);
            const pos = this.tailRibbonPos;
            const col = this.tailRibbonCol;
            // Tri 1
            pos[ptr] = p0.x; pos[ptr + 1] = p0.y - h0; pos[ptr + 2] = p0.z;
            col[ptr] = cr * f0; col[ptr + 1] = cg * f0; col[ptr + 2] = cb * f0; ptr += 3;
            pos[ptr] = p0.x; pos[ptr + 1] = p0.y + h0; pos[ptr + 2] = p0.z;
            col[ptr] = cr * f0; col[ptr + 1] = cg * f0; col[ptr + 2] = cb * f0; ptr += 3;
            pos[ptr] = p1.x; pos[ptr + 1] = p1.y + h1; pos[ptr + 2] = p1.z;
            col[ptr] = cr * f1; col[ptr + 1] = cg * f1; col[ptr + 2] = cb * f1; ptr += 3;
            // Tri 2
            pos[ptr] = p0.x; pos[ptr + 1] = p0.y - h0; pos[ptr + 2] = p0.z;
            col[ptr] = cr * f0; col[ptr + 1] = cg * f0; col[ptr + 2] = cb * f0; ptr += 3;
            pos[ptr] = p1.x; pos[ptr + 1] = p1.y + h1; pos[ptr + 2] = p1.z;
            col[ptr] = cr * f1; col[ptr + 1] = cg * f1; col[ptr + 2] = cb * f1; ptr += 3;
            pos[ptr] = p1.x; pos[ptr + 1] = p1.y - h1; pos[ptr + 2] = p1.z;
            col[ptr] = cr * f1; col[ptr + 1] = cg * f1; col[ptr + 2] = cb * f1; ptr += 3;
          }
        };
        writeRibbon(this.tailHistL);
        writeRibbon(this.tailHistR);
        (this.tailRibbonMesh.geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;
        (this.tailRibbonMesh.geometry.attributes.color as THREE.BufferAttribute).needsUpdate = true;
      }
    }

    // ---- Ground-Hugging Neon Plasma Drift Tire Ribbons (behind rear tires on wet asphalt!) ----
    if (this.driftRibbonMesh) {
      const DN = this.driftHistL.length;
      const sinH = Math.sin(heading), cosH = Math.cos(heading);
      const trackX = this.curCarProfile === 'cyber' || this.curCarProfile === 'widebody' ? 1.14 : 1.06;
      const rearZ = -1.62;
      const groundY = y + 0.085;
      const onGround = clearance < 0.25 && speed > 9;
      const emitAlpha = onGround
        ? Math.min(1.0, Math.max(drift > 0.12 ? drift * 1.15 : 0, (nitro || overdrive || driftBoost) ? 0.65 : 0))
        : 0;

      const lx = x + cosH * (-trackX) + sinH * rearZ;
      const lz = z - sinH * (-trackX) + cosH * rearZ;
      const rx = x + cosH * trackX + sinH * rearZ;
      const rz = z - sinH * trackX + cosH * rearZ;
      const jumped = Math.hypot(lx - this.driftHistL[0].x, lz - this.driftHistL[0].z) > 22;

      if (jumped) {
        for (let i = 0; i < DN; i++) {
          this.driftHistL[i].x = lx; this.driftHistL[i].y = groundY; this.driftHistL[i].z = lz;
          this.driftHistL[i].nx = cosH; this.driftHistL[i].nz = -sinH; this.driftHistL[i].a = 0;
          this.driftHistR[i].x = rx; this.driftHistR[i].y = groundY; this.driftHistR[i].z = rz;
          this.driftHistR[i].nx = cosH; this.driftHistR[i].nz = -sinH; this.driftHistR[i].a = 0;
        }
      } else {
        for (let i = DN - 1; i > 0; i--) {
          const pl = this.driftHistL[i - 1], cl = this.driftHistL[i];
          cl.x = pl.x; cl.y = pl.y; cl.z = pl.z; cl.nx = pl.nx; cl.nz = pl.nz; cl.a = pl.a * 0.945;
          const pr = this.driftHistR[i - 1], cr2 = this.driftHistR[i];
          cr2.x = pr.x; cr2.y = pr.y; cr2.z = pr.z; cr2.nx = pr.nx; cr2.nz = pr.nz; cr2.a = pr.a * 0.945;
        }
        this.driftHistL[0].x = lx; this.driftHistL[0].y = groundY; this.driftHistL[0].z = lz;
        this.driftHistL[0].nx = cosH; this.driftHistL[0].nz = -sinH; this.driftHistL[0].a = emitAlpha;
        this.driftHistR[0].x = rx; this.driftHistR[0].y = groundY; this.driftHistR[0].z = rz;
        this.driftHistR[0].nx = cosH; this.driftHistR[0].nz = -sinH; this.driftHistR[0].a = emitAlpha;
      }

      let maxA = 0;
      for (let i = 0; i < DN; i++) {
        if (this.driftHistL[i].a > maxA) maxA = this.driftHistL[i].a;
      }
      this.driftRibbonMesh.visible = maxA > 0.02;
      if (this.driftRibbonMesh.visible) {
        if (overdrive) this.driftNeonCol.setRGB(1.45, 0.95, 0.25);
        else if (driftBoost) this.driftNeonCol.setRGB(1.4, 0.72, 0.25);
        else this.driftNeonCol.setHex(this.customNeonHex).multiplyScalar(1.35);

        const rC = this.driftNeonCol.r, gC = this.driftNeonCol.g, bC = this.driftNeonCol.b;
        const hw = 0.20;
        let ptr = 0;
        const pos = this.driftRibbonPos;
        const col = this.driftRibbonCol;
        const writeSkid = (hist: typeof this.driftHistL) => {
          for (let i = 0; i < DN - 1; i++) {
            const p0 = hist[i], p1 = hist[i + 1];
            const tailFade0 = (1 - i / (DN - 1));
            const tailFade1 = (1 - (i + 1) / (DN - 1));
            const f0 = p0.a * tailFade0 * tailFade0;
            const f1 = p1.a * tailFade1 * tailFade1;
            const ox0 = p0.nx * hw, oz0 = p0.nz * hw;
            const ox1 = p1.nx * hw, oz1 = p1.nz * hw;
            // Tri 1
            pos[ptr] = p0.x - ox0; pos[ptr + 1] = p0.y; pos[ptr + 2] = p0.z - oz0;
            col[ptr] = rC * f0; col[ptr + 1] = gC * f0; col[ptr + 2] = bC * f0; ptr += 3;
            pos[ptr] = p0.x + ox0; pos[ptr + 1] = p0.y; pos[ptr + 2] = p0.z + oz0;
            col[ptr] = rC * f0; col[ptr + 1] = gC * f0; col[ptr + 2] = bC * f0; ptr += 3;
            pos[ptr] = p1.x + ox1; pos[ptr + 1] = p1.y; pos[ptr + 2] = p1.z + oz1;
            col[ptr] = rC * f1; col[ptr + 1] = gC * f1; col[ptr + 2] = bC * f1; ptr += 3;
            // Tri 2
            pos[ptr] = p0.x - ox0; pos[ptr + 1] = p0.y; pos[ptr + 2] = p0.z - oz0;
            col[ptr] = rC * f0; col[ptr + 1] = gC * f0; col[ptr + 2] = bC * f0; ptr += 3;
            pos[ptr] = p1.x + ox1; pos[ptr + 1] = p1.y; pos[ptr + 2] = p1.z + oz1;
            col[ptr] = rC * f1; col[ptr + 1] = gC * f1; col[ptr + 2] = bC * f1; ptr += 3;
            pos[ptr] = p1.x - ox1; pos[ptr + 1] = p1.y; pos[ptr + 2] = p1.z - oz1;
            col[ptr] = rC * f1; col[ptr + 1] = gC * f1; col[ptr + 2] = bC * f1; ptr += 3;
          }
        };
        writeSkid(this.driftHistL);
        writeSkid(this.driftHistR);
        (this.driftRibbonMesh.geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;
        (this.driftRibbonMesh.geometry.attributes.color as THREE.BufferAttribute).needsUpdate = true;
      }
    }
  }

  // ------------------------------------------------------------------
  private buildHeli(scene: THREE.Scene) {
    const g = new THREE.Group();
    g.rotation.order = 'YXZ'; // yaw first, then forward flight pitch, then bank roll!
    const hullGroup = new THREE.Group();
    const bodyMat = new THREE.MeshStandardMaterial({ color: 0x1a2840, metalness: 0.7, roughness: 0.32, emissive: 0x182840, emissiveIntensity: 0.55 });
    const body = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.8, 5.4), bodyMat);
    hullGroup.add(body);
    const nose = new THREE.Mesh(new THREE.BoxGeometry(2.0, 1.2, 1.6), bodyMat);
    nose.position.set(0, -0.1, 3.2);
    hullGroup.add(nose);
    const tail = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.5, 4.4), bodyMat);
    tail.position.set(0, 0.2, -4.4);
    hullGroup.add(tail);
    g.add(hullGroup);
    // Aviation red/green wingtip navigation strobes + glowing white chin spotlight lens + tail beacon!
    const navL = new THREE.Mesh(new THREE.SphereGeometry(0.18, 8, 6), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 0.25, 0.25) }));
    navL.position.set( 2.45, -0.05, 0.25);
    const navR = new THREE.Mesh(new THREE.SphereGeometry(0.18, 8, 6), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.25, 2.2, 0.45) }));
    navR.position.set(-2.45, -0.05, 0.25);
    const chinLamp = new THREE.Mesh(new THREE.SphereGeometry(0.28, 8, 6), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 2.4, 2.5) }));
    chinLamp.position.set(0, -0.78, 3.25);
    const tailLamp = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 6), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 0.25, 0.30) }));
    tailLamp.position.set(0, 1.78, -6.55);
    g.add(navL, navR, chinLamp, tailLamp);
    // lightbar strip (soft smooth emergency beacon)
    const strip = new THREE.Mesh(
      new THREE.BoxGeometry(2.7, 0.18, 0.5),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(1.2, 0.2, 0.28) })
    );
    strip.position.set(0, 1.0, 0);
    g.add(strip);
    // rotors
    const rotor = new THREE.Mesh(
      new THREE.BoxGeometry(11, 0.06, 1.1),
      new THREE.MeshBasicMaterial({ color: 0x2a3550 })
    );
    rotor.position.y = 1.15;
    g.add(rotor);
    const tailRotor = new THREE.Mesh(
      new THREE.BoxGeometry(0.06, 2.2, 0.3),
      new THREE.MeshBasicMaterial({ color: 0x2a3550 })
    );
    tailRotor.position.set(0.35, 0.2, -6.5);
    g.add(tailRotor);

    // spotlight down: attach directly to scene (always visible, intensity=0 when inactive)
    // so toggling helicopter group visibility never alters NUM_SPOT_LIGHTS / triggers FXC shader stalls!
    const spot = new THREE.SpotLight(0xd8e8ff, 0, 60, 0.42, 0.65, 1.5);
    spot.position.set(0, -100, 0);
    const target = new THREE.Object3D();
    target.position.set(0, -120, 0);
    scene.add(target);
    spot.target = target;
    scene.add(spot);
    // Dramatic volumetric pursuit searchlight cone slicing down to the wet asphalt + ground spotlight pool!
    const coneGeo = new THREE.ConeGeometry(9.2, 36, 18, 1, true);
    coneGeo.translate(0, -18, 0);
    const cone = new THREE.Mesh(coneGeo, new THREE.MeshBasicMaterial({
      color: 0xb4dcff, alphaMap: this.footprint, transparent: true, opacity: 0.14,
      blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
    }));
    cone.position.y = -0.6;
    g.add(cone);
    const poolGeo = new THREE.PlaneGeometry(18.5, 18.5);
    poolGeo.rotateX(-Math.PI / 2);
    const groundPool = new THREE.Mesh(poolGeo, new THREE.MeshBasicMaterial({
      color: 0xd4ecff, alphaMap: this.footprint, transparent: true, opacity: 0.36,
      blending: THREE.AdditiveBlending, depthWrite: false,
    }));
    groundPool.visible = false;
    groundPool.renderOrder = 2;
    scene.add(groundPool);
    g.visible = false;
    scene.add(g);
    return { group: g, hullGroup, rotor, tailRotor, strip, spot, cone, groundPool };
  }

  // ------------------------------------------------------------------
  // Helicopter Fast-Rope + Armored Tactical SWAT Enforcer (rappels onto car roof!)
  // ------------------------------------------------------------------
  private buildSwatGear(scene: THREE.Scene): void {
    const ropeGeo = new THREE.CylinderGeometry(0.055, 0.055, 1.0, 6, 1, false);
    const ropeMat = new THREE.MeshBasicMaterial({ color: 0xd8c89c });
    this.swatRope = new THREE.Mesh(ropeGeo, ropeMat);
    this.swatRope.visible = false;
    this.swatRope.frustumCulled = false;
    scene.add(this.swatRope);

    const g = new THREE.Group();
    const armorMat = new THREE.MeshStandardMaterial({
      color: 0x18263b, emissive: 0x0e1a2e, emissiveIntensity: 0.55, metalness: 0.55, roughness: 0.35,
    });
    const vestMat = new THREE.MeshStandardMaterial({
      color: 0x2c4268, emissive: 0x142646, emissiveIntensity: 0.5, metalness: 0.4, roughness: 0.4,
    });
    this.swatVisorMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.25, 1.85, 2.35) });
    const warnMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 0.24, 0.30) });

    // Crouched armored torso + tactical vest
    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.66, 0.36), armorMat);
    torso.position.set(0, 0.62, 0);
    torso.rotation.x = 0.32;
    g.add(torso);
    const vest = new THREE.Mesh(new THREE.BoxGeometry(0.60, 0.44, 0.40), vestMat);
    vest.position.set(0, 0.64, 0.02);
    vest.rotation.x = 0.32;
    g.add(vest);
    // Tactical helmet + glowing cyber-SWAT visor + shoulder beacon LED!
    const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), armorMat);
    helmet.position.set(0, 1.05, 0.14);
    g.add(helmet);
    const visor = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.11, 0.18), this.swatVisorMat);
    visor.position.set(0, 1.04, 0.27);
    g.add(visor);
    const beacon = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.08, 0.10), warnMat);
    beacon.position.set(0.24, 0.94, -0.08);
    g.add(beacon);
    // Arms reaching down/forward to cling tightly to the roof/hood + crouched magnetic boots!
    for (const sx of [-1, 1]) {
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.54, 0.16), armorMat);
      arm.position.set(sx * 0.34, 0.48, 0.26);
      arm.rotation.x = -0.68;
      g.add(arm);
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.56, 0.22), armorMat);
      leg.position.set(sx * 0.20, 0.26, -0.18);
      leg.rotation.x = 0.42;
      g.add(leg);
    }
    g.visible = false;
    g.frustumCulled = false;
    scene.add(g);
    this.swatTrooper = g;
  }

  syncHelis(
    helis: HeliState[], time: number, reducedFlash: boolean,
    player?: { x: number; y: number; z: number; heading: number; roofSwat: number; roofSwatShake: number },
    eject?: { active: boolean; x: number; y: number; z: number; t: number }
  ): void {
    let idx = 0;
    let anyActive = false;
    let showRope = false;
    let showSwat = false;
    for (const h of helis) {
      if (!h.active || idx >= this.heliUnits.length) continue;
      const u = this.heliUnits[idx++];
      anyActive = true;
      u.group.visible = true;
      u.group.position.set(h.x, h.y, h.z);
      // FIXED ORIENTATION: +Z nose points smoothly forward in h.heading, dips nose down (+X) in pursuit!
      u.group.rotation.y = h.heading;
      u.group.rotation.x = h.pitch;
      u.group.rotation.z = h.roll + Math.sin(time * 0.9 + idx) * 0.03;
      u.spot.position.set(h.x, h.y - 0.5, h.z);
      u.spot.target.position.set(h.x, 0, h.z);
      u.spot.intensity = 155;
      u.rotor.rotation.y = time * 28 + idx;
      u.tailRotor.rotation.x = time * 32;
      const flash = reducedFlash ? 0.6 + 0.4 * Math.sin(time * 2) : (0.5 + 0.5 * Math.sin(time * 3.6 + idx * 1.7));
      u.strip.visible = flash > 0.3;
      (u.cone.material as THREE.MeshBasicMaterial).opacity = 0.13 + 0.03 * Math.sin(time * 1.8);
      u.groundPool.visible = true;
      u.groundPool.position.set(h.x, 0.065, h.z);
      (u.groundPool.material as THREE.MeshBasicMaterial).opacity = 0.32 + 0.08 * Math.sin(time * 2.4);

      // Render Heli #0 SWAT Fast-Rope & Descending Trooper
      if (idx === 1 && h.rappelState === 'DESCEND') {
        showRope = true;
        showSwat = true;
        this.swatVecA.set(h.x, h.y - 1.0, h.z);
        this.swatVecB.set(h.swatX, h.swatY + 0.9, h.swatZ);
        this.swatDir.subVectors(this.swatVecB, this.swatVecA);
        const rLen = Math.max(0.5, this.swatDir.length());
        this.swatRope.position.copy(this.swatVecA).addScaledVector(this.swatDir, 0.5);
        this.swatDir.divideScalar(rLen);
        this.swatRope.quaternion.setFromUnitVectors(this.up, this.swatDir);
        this.swatRope.scale.set(1, rLen, 1);

        this.swatTrooper.position.set(h.swatX, h.swatY, h.swatZ);
        this.swatTrooper.rotation.set(0.15, h.heading, Math.sin(time * 8) * 0.12);
        this.swatVisorMat.color.setRGB(0.25, 1.95, 2.40);
      }
    }
    for (let i = idx; i < this.heliUnits.length; i++) {
      this.heliUnits[i].group.visible = false;
      this.heliUnits[i].spot.intensity = 0;
      this.heliUnits[i].groundPool.visible = false;
    }

    // SWAT clinging onto player car roof OR tumbling off after being thrown!
    if (!showSwat && player && player.roofSwat > 0) {
      showSwat = true;
      const pf = Math.sin(player.heading), pz = Math.cos(player.heading);
      const lx = pz, lz = -pf;
      const sway = Math.sin(time * (11 + player.roofSwatShake * 18)) * (0.10 + player.roofSwatShake * 0.28);
      this.swatTrooper.position.set(
        player.x + pf * 0.12 + lx * sway,
        player.y + 1.12,
        player.z + pz * 0.12 + lz * sway
      );
      this.swatTrooper.rotation.set(0.22, player.heading, sway * 1.4);
      // Visor flashes crimson as player shakes him loose!
      const p = player.roofSwatShake;
      this.swatVisorMat.color.setRGB(0.25 + p * 2.1, 1.85 * (1 - p * 0.7), 2.35 * (1 - p * 0.85));
    } else if (!showSwat && eject && eject.active) {
      showSwat = true;
      this.swatTrooper.position.set(eject.x, eject.y, eject.z);
      this.swatTrooper.rotation.set(time * 9, time * 7, time * 11);
      this.swatVisorMat.color.setRGB(2.4, 0.35, 0.25);
    }

    this.swatRope.visible = showRope;
    this.swatTrooper.visible = showSwat;
    this.heliLightOn = anyActive;
  }

  // ------------------------------------------------------------------
  // Gauntlet checkpoint beacon (ground ring + rotating halo + sky beam)
  // ------------------------------------------------------------------
  private buildCheckpoint(scene: THREE.Scene): void {
    const g = new THREE.Group();
    const outerGeo = new THREE.RingGeometry(0.92, 1.0, 48);
    outerGeo.rotateX(-Math.PI / 2);
    const outer = new THREE.Mesh(outerGeo, new THREE.MeshBasicMaterial({
      color: 0x00f0ff, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
    }));
    outer.position.y = 0.14;
    g.add(outer);

    this.cpInner = new THREE.Mesh(
      new THREE.TorusGeometry(0.55, 0.035, 8, 32),
      new THREE.MeshBasicMaterial({ color: 0xffd22b, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending })
    );
    this.cpInner.position.y = 2.6;
    g.add(this.cpInner);

    const beamGeo = new THREE.CylinderGeometry(0.14, 0.32, 120, 12, 1, true);
    beamGeo.translate(0, 60, 0);
    this.cpBeam = new THREE.Mesh(beamGeo, new THREE.MeshBasicMaterial({
      color: 0x00f0ff, transparent: true, opacity: 0.22, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
    }));
    g.add(this.cpBeam);

    g.visible = false;
    scene.add(g);
    this.cpGroup = g;
  }

  syncCheckpoint(cp: CheckpointState | null, time: number): void {
    if (!cp || !cp.active) {
      this.cpGroup.visible = false;
      return;
    }
    this.cpGroup.visible = true;
    this.cpGroup.position.set(cp.x, 0, cp.z);
    const pulse = 1 + 0.06 * Math.sin(time * 5);
    this.cpGroup.scale.set(cp.radius * pulse, 1, cp.radius * pulse);
    this.cpInner.rotation.y = time * 2.2;
    this.cpInner.rotation.x = Math.sin(time * 1.4) * 0.3;
    this.cpBeam.scale.set(1 / Math.max(1, cp.radius), 1, 1 / Math.max(1, cp.radius));
  }

  // ------------------------------------------------------------------
  // Underground Blacklist AI Rival Supercars (4 sculpted instanced draw calls!)
  // ------------------------------------------------------------------
  private buildRivals(scene: THREE.Scene): void {
    const CAP = 8;
    // Sculpted low-slung hypercar wedge body
    const bodyGeo = extrudeProfile([
      [-2.35, 0.30], [2.42, 0.28], [2.48, 0.56], [1.45, 0.78],
      [0.45, 1.16], [-0.95, 1.18], [-2.22, 0.86], [-2.42, 0.52],
    ], 2.08, true);
    const bodyMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff, metalness: 0.65, roughness: 0.18, clearcoat: 1.0, clearcoatRoughness: 0.08, envMapIntensity: 1.8,
    });

    // Helper to normalize indexed vs non-indexed geometries before merging
    const normNonIndexed = (list: THREE.BufferGeometry[]) => list.map(g => {
      const ni = g.index ? g.toNonIndexed() : g;
      if (!ni.attributes.normal) ni.computeVertexNormals();
      for (const k of Object.keys(ni.attributes)) {
        if (k !== 'position' && k !== 'normal') ni.deleteAttribute(k);
      }
      if (ni !== g) g.dispose();
      return ni;
    });

    // Dark smoked glass greenhouse + GT rear wing + 4 low-profile wheels merged into 1 trim mesh!
    const trimParts: THREE.BufferGeometry[] = [];
    const cab = extrudeProfile([
      [-1.08, 0.78], [1.10, 0.76], [0.42, 1.18], [-0.82, 1.19],
    ], 1.56, false);
    trimParts.push(cab);
    const wing = new THREE.BoxGeometry(2.14, 0.07, 0.36); wing.translate(0, 1.24, -2.14); trimParts.push(wing);
    for (const sx of [-0.68, 0.68]) {
      const strut = new THREE.BoxGeometry(0.06, 0.42, 0.20); strut.translate(sx, 1.02, -2.12); trimParts.push(strut);
    }
    for (const [wx, wz] of [[-1.02, 1.48], [1.02, 1.48], [-1.02, -1.46], [1.02, -1.46]]) {
      const w = new THREE.CylinderGeometry(0.41, 0.41, 0.34, 14);
      w.rotateZ(Math.PI / 2);
      w.translate(wx, 0.41, wz);
      trimParts.push(w);
    }
    const trimNorm = normNonIndexed(trimParts);
    const trimGeo = mergeGeometries(trimNorm, false)!;
    for (const g of trimNorm) g.dispose();
    const trimMat = new THREE.MeshStandardMaterial({ color: 0x101622, metalness: 0.82, roughness: 0.22, envMapIntensity: 1.4 });

    // Glowing Rival Neon Underglow + Side Splitter + Tail/Headlight signature
    const neonParts: THREE.BufferGeometry[] = [];
    const under = new THREE.PlaneGeometry(2.45, 5.1); under.rotateX(-Math.PI / 2); under.translate(0, 0.08, 0); neonParts.push(under);
    for (const s of [-1, 1]) {
      const sk = new THREE.BoxGeometry(0.06, 0.08, 3.1); sk.translate(s * 1.06, 0.30, 0); neonParts.push(sk);
    }
    const tail = new THREE.BoxGeometry(1.78, 0.11, 0.08); tail.translate(0, 0.72, -2.42); neonParts.push(tail);
    const head = new THREE.BoxGeometry(1.62, 0.10, 0.08); head.translate(0, 0.56, 2.46); neonParts.push(head);
    const neonNorm = normNonIndexed(neonParts);
    const neonGeo = mergeGeometries(neonNorm, false)!;
    for (const g of neonNorm) g.dispose();
    const neonMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.88, side: THREE.DoubleSide });

    // Twin Nitro Exhaust Flames
    const fL = new THREE.ConeGeometry(0.14, 1.85, 8); fL.rotateX(-Math.PI / 2); fL.translate(-0.46, 0.34, -3.28);
    const fR = new THREE.ConeGeometry(0.14, 1.85, 8); fR.rotateX(-Math.PI / 2); fR.translate( 0.46, 0.34, -3.28);
    const flameGeo = mergeGeometries([fL, fR], false)!;
    fL.dispose(); fR.dispose();
    const flameMat = new THREE.MeshBasicMaterial({
      color: 0x62f2ff, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false,
    });

    const mk = (geo: THREE.BufferGeometry, mat: THREE.Material) => {
      const m = new THREE.InstancedMesh(geo, mat, CAP);
      m.count = 0;
      m.frustumCulled = false;
      scene.add(m);
      return m;
    };
    this.rivalBody = mk(bodyGeo, bodyMat);
    this.rivalTrim = mk(trimGeo, trimMat);
    this.rivalNeon = mk(neonGeo, neonMat);
    this.rivalFlame = mk(flameGeo, flameMat);
  }

  syncRivals(rivals: RivalEnt[], time: number): void {
    let idx = 0;
    let fIdx = 0;
    for (let i = 0; i < rivals.length && idx < 8; i++) {
      const r = rivals[i];
      if (!r.active) continue;
      this.tmpP.set(r.x, r.y, r.z);
      this.tmpQ.setFromAxisAngle(this.up, r.heading);
      this.tmpS.set(1, 1, 1);
      this.tmpM4.compose(this.tmpP, this.tmpQ, this.tmpS);

      this.rivalBody.setMatrixAt(idx, this.tmpM4);
      this.rivalTrim.setMatrixAt(idx, this.tmpM4);
      this.rivalNeon.setMatrixAt(idx, this.tmpM4);

      this.rivalCol.setHex(r.wrecked ? 0x262a34 : r.colorHex);
      this.rivalBody.setColorAt(idx, this.rivalCol);
      this.rivalCol.setHex(r.wrecked ? 0x201818 : r.neonHex);
      this.rivalNeon.setColorAt(idx, this.rivalCol);

      if (r.nitroActive && !r.wrecked) {
        const pulse = 0.85 + 0.3 * Math.sin(time * 42 + i);
        this.tmpS.set(1, 1, pulse);
        this.tmpM4.compose(this.tmpP, this.tmpQ, this.tmpS);
        this.rivalFlame.setMatrixAt(fIdx++, this.tmpM4);
      }
      idx++;
    }
    this.rivalBody.count = idx;
    this.rivalTrim.count = idx;
    this.rivalNeon.count = idx;
    this.rivalFlame.count = fIdx;
    if (idx > 0) {
      this.rivalBody.instanceMatrix.needsUpdate = true;
      this.rivalTrim.instanceMatrix.needsUpdate = true;
      this.rivalNeon.instanceMatrix.needsUpdate = true;
      if (this.rivalBody.instanceColor) this.rivalBody.instanceColor.needsUpdate = true;
      if (this.rivalNeon.instanceColor) this.rivalNeon.instanceColor.needsUpdate = true;
    }
    if (fIdx > 0) this.rivalFlame.instanceMatrix.needsUpdate = true;
  }
}
