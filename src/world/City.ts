// Modular 6x6 km Shanghai-inspired persistent neon city orchestrator.
// Coordinates RoadGraph, Districts, EnvironmentMaterials, LightingManager,
// ChunkStreamer, BuildingGenerator landmarks/skyline LOD, water, highway gantries,
// jump ramps, sky-rings, repair bays, speed traps, and pursuit breakers.
// Preserves 100% compatibility with existing PlayerCar, Physics, PoliceAI, Director, and Game.

import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {
  WALL, EXTENT, WORLD_SIZE, ROAD_HALF, BREAKER, REPAIR, SPEED_TRAP, CHUNK_SIZE,
} from '../core/Config';
import { hash01, rand } from '../utils/math';
import { SpatialHash } from '../utils/SpatialHash';
import { mergeStaticGroupByMaterial } from '../utils/MergeByMaterial';
import { RoadGraph } from './RoadGraph';
import {
  CITY_START, CITY_DESTINATION, CITY_LANDMARKS, HERO_MEGATOWER_PADS, DISTRICTS,
  districtIdAt, districtInfoAt, riverCenterX, riverHalfWidth, isWaterAt,
} from './Districts';
import { EnvironmentMaterials } from './Materials';
import { LightingManager } from './LightingManager';
import { ChunkStreamer } from './ChunkStreamer';
import {
  buildHeroLandmarks, buildGlobalSkylineLOD, computeChunkLots, towerShaftFor, type LandmarkAnimRefs,
} from './BuildingGenerator';
import { buildCoastAndBeach } from './CoastAndBeach';
import { TrainNetwork } from './TrainNetwork';
import { NeoTokyoVFX } from './NeoTokyoVFX';
import type {
  Aabb, RampDef, Barrier, RepairBay, SpeedTrap, BiomeId, BridgeDef, SkyRing, CityStats, DistrictId,
} from '../types';

interface Contact { nx: number; nz: number; pen: number; }

export class City {
  group = new THREE.Group();
  graph: RoadGraph = new RoadGraph();
  materials!: EnvironmentMaterials;
  lighting!: LightingManager;
  streamer!: ChunkStreamer;
  trainNetwork!: TrainNetwork;
  neoTokyo!: NeoTokyoVFX;

  readonly startPoint = CITY_START;
  readonly destination = CITY_DESTINATION;
  readonly landmarks = CITY_LANDMARKS;

  ramps: RampDef[] = [];
  bridges: BridgeDef[] = [];
  barriers: Barrier[] = [];
  repairBays: RepairBay[] = [];
  speedTraps: SpeedTrap[] = [];
  skyRings: SkyRing[] = [];
  coveredZones: Aabb[] = [];

  private barrierHash: SpatialHash<Barrier>;
  private sceneRef: THREE.Scene | null = null;
  private landmarkAnim: LandmarkAnimRefs = { rings: [], lighthouseBeam: null, searchlights: [], beaconMesh: null };
  private skyRingGroups: THREE.Group[] = [];
  private repairPadMesh: THREE.InstancedMesh | null = null;
  private repairBeamMesh: THREE.InstancedMesh | null = null;
  private trapStripMesh: THREE.InstancedMesh | null = null;
  private trapBarMesh: THREE.InstancedMesh | null = null;
  private aerialMesh: THREE.InstancedMesh | null = null;
  private aerialPods: { x: number; y: number; z: number; alongX: boolean; dir: number; speed: number }[] = [];
  private skywayTrafficMesh: THREE.InstancedMesh | null = null;
  private skywayCars: { x: number; y: number; z: number; minX: number; maxX: number; dir: number; speed: number }[] = [];
  private steamMat: THREE.ShaderMaterial | null = null;
  private gantrySpecs: { x: number; z: number; alongX: boolean; title: string; sub: string; bg: string; accent: string }[] = [];

  private animM4 = new THREE.Matrix4();
  private animQ = new THREE.Quaternion();
  private animV = new THREE.Vector3();
  private animS = new THREE.Vector3(1, 1, 1);
  private animAxis = new THREE.Vector3();
  private bOut: Barrier[] = [];

  constructor() {
    this.barrierHash = new SpatialHash(48);
  }

  // ------------------------------------------------------------------
  build(scene: THREE.Scene, renderer: THREE.WebGLRenderer): void {
    this.sceneRef = scene;
    scene.add(this.group);

    this.materials = new EnvironmentMaterials();
    this.lighting = new LightingManager();
    this.lighting.build(scene, renderer);

    this.streamer = new ChunkStreamer(this.graph, this.materials);
    this.group.add(this.streamer.root);

    this.buildBaseTerrainAndWater();
    buildCoastAndBeach(this.group, this.materials);
    this.buildPerimeterWalls();

    // 4-Line Live Shanghai Rail, Maglev, Metro & Industrial Freight Train Network!
    this.trainNetwork = new TrainNetwork();
    this.trainNetwork.build(this.materials);
    this.group.add(this.trainNetwork.group);
    this.streamer.addGlobalColliders(this.trainNetwork.colliders);
    for (const cz of this.trainNetwork.coveredZones) this.coveredZones.push(cz);

    // Persistent iconic Shanghai landmarks + exact-lot-matched global skyline LOD
    const hero = buildHeroLandmarks(this.group, this.materials);
    this.streamer.addGlobalColliders(hero.colliders);
    this.landmarkAnim = hero.anim;
    this.landmarkAnim.beaconMesh = buildGlobalSkylineLOD(this.group, this.graph, this.materials);

    // Register tunnels & bridge undersides as helicopter LOS coveredZones + bridge descriptors
    this.registerTunnelsAndBridges();

    // Inter-district illuminated highway direction gantries
    this.buildHighwayGantries();

    // Preserved interactive pursuit set-pieces distributed cleanly across all 6 districts
    this.buildRamps();
    this.buildSkyRings();
    this.buildBarriers();
    this.buildRepairBays();
    this.buildSpeedTraps();

    // Pre-register all 8 architectural facade shaders so renderer.compileScene() compiles them once at boot (0 mid-drive hitches!)
    const warmGeo = new THREE.PlaneGeometry(0.01, 0.01);
    for (const mat of Object.values(this.materials.archFacadeMats)) {
      const m = new THREE.Mesh(warmGeo, mat);
      m.position.set(0, -80, 0);
      m.matrixAutoUpdate = false;
      m.updateMatrix();
      this.group.add(m);
    }

    // Synchronously warm up detailed chunks around the starting gateway so frame 1 is 100% rich!
    this.streamer.warmup(this.startPoint.x, this.startPoint.z);

    // Async Blender 5.3.1 instanced city props (palms, rooftop masts, hero crowns, street kit, sidewalk life, elevated highways & hero megatowers!)
    this.loadBlenderCityProps();
    this.loadBlenderHeroCrowns();
    this.loadBlenderStreetKit();
    this.loadBlenderSidewalkLife();
    this.loadBlenderElevatedHighways();
    this.loadBlenderHeroMegatowers();
    // Living high-altitude aerial traffic, elevated expressway traffic, highway studs & rising manhole steam vents!
    this.buildAerialTraffic();
    this.buildSkywayTraffic();
    this.buildHighwayStuds();
    this.buildSteamVents();

    // Neo-Tokyo 2099 Hologram Dragons, Swimming Koi, Cyber-Girl/Samurai/Dragon/KAZE Billboards,
    // Giant Glass Sakura Bio-Domes, Sakura Boulevard, Neon Waterfall Canyons, Smokestack Refineries & Flying Spinners!
    this.neoTokyo = new NeoTokyoVFX();
    this.neoTokyo.build(this.group, this.graph);
  }

  private loadBlenderHeroCrowns(): void {
    if (typeof window === 'undefined') return;
    const loader = new GLTFLoader();
    const m4 = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const pos = new THREE.Vector3();
    const sc = new THREE.Vector3();
    const up = new THREE.Vector3(0, 1, 0);
    const col = new THREE.Color();

    const helipads: { x: number; y: number; z: number; rot: number; s: number }[] = [];
    const sails:    { x: number; y: number; z: number; rot: number; s: number; hex: number }[] = [];
    const domes:    { x: number; y: number; z: number; rot: number; s: number; hex: number }[] = [];
    const tanks:    { x: number; y: number; z: number; rot: number; s: number; hex: number }[] = [];

    const halfChunks = Math.ceil(EXTENT / CHUNK_SIZE);
    for (let cx = -halfChunks; cx < halfChunks; cx++) {
      for (let cz = -halfChunks; cz < halfChunks; cz++) {
        const lots = computeChunkLots(cx, cz, this.graph);
        for (let i = 0; i < lots.length; i++) {
          const b = lots[i];
          const shaft = towerShaftFor(b);
          if (!shaft || !shaft.flatRoof) continue;
          const extraCrown =
            (b.district === 'downtown' || b.district === 'financial') && b.h > 38
              ? 12 + hash01(b.seed * 83.9) * 18
              : 0;
          const roofY = shaft.yTop + extraCrown - 0.3;
          const minSpan = Math.min(shaft.w, shaft.d) * (extraCrown > 0 ? 0.72 : 1.0);
          const pick = hash01(b.seed * 193.7);
          const rot = Math.floor(hash01(b.seed * 41.9) * 4) * (Math.PI * 0.5);

          if (b.h > 75 && minSpan > 13 && pick < 0.24) {
            sails.push({
              x: shaft.x, y: roofY, z: shaft.z, rot, s: Math.min(1.3, minSpan / 15),
              hex: b.district === 'financial' ? 0x00f0ff : 0xff2bd6,
            });
          } else if (b.h > 58 && minSpan > 14 && pick >= 0.24 && pick < 0.44) {
            helipads.push({
              x: shaft.x, y: roofY, z: shaft.z, rot, s: Math.min(1.1, minSpan / 17),
            });
          } else if (b.h > 48 && minSpan > 14 && pick >= 0.44 && pick < 0.60) {
            domes.push({
              x: shaft.x, y: roofY, z: shaft.z, rot, s: Math.min(1.1, minSpan / 17),
              hex: b.district === 'waterfront' ? 0x38d8ff : 0xb45cff,
            });
          } else if (b.district === 'downtown' && b.h >= 20 && b.h <= 56 && minSpan > 11 && pick >= 0.60 && pick < 0.82) {
            tanks.push({
              x: shaft.x, y: roofY, z: shaft.z, rot, s: Math.min(1.05, minSpan / 14),
              hex: pick < 0.71 ? 0xff3bd8 : 0x00f0ff,
            });
          }
        }
      }
    }

    loader.load('./models/cyber_hero_crowns.glb', (gltf) => {
      const byName = new Map<string, THREE.BufferGeometry>();
      gltf.scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh && obj.geometry) byName.set(obj.name, obj.geometry);
      });
      const steelMat = new THREE.MeshStandardMaterial({
        color: 0x1a2334, metalness: 0.84, roughness: 0.28, envMapIntensity: 1.5,
      });
      const glassMat = new THREE.MeshPhysicalMaterial({
        color: 0x102a46, metalness: 0.90, roughness: 0.08, clearcoat: 1.0, envMapIntensity: 2.0,
      });
      const cyanGlow = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.20, 1.85, 2.20) });
      const instGlow = new THREE.MeshBasicMaterial({ color: 0xffffff });

      const addInst = (
        geoName: string,
        mat: THREE.Material,
        list: { x: number; y: number; z: number; rot: number; s: number; hex?: number }[],
        useCol = false
      ) => {
        const geo = byName.get(geoName);
        if (!geo || list.length === 0) return;
        const inst = new THREE.InstancedMesh(geo, mat, list.length);
        inst.layers.set(1);
        if (useCol) inst.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(list.length * 3), 3);
        for (let i = 0; i < list.length; i++) {
          const it = list[i];
          q.setFromAxisAngle(up, it.rot);
          m4.compose(pos.set(it.x, it.y, it.z), q, sc.set(it.s, it.s, it.s));
          inst.setMatrixAt(i, m4);
          if (useCol && it.hex !== undefined) {
            inst.setColorAt(i, col.setHex(it.hex).multiplyScalar(1.65));
          }
        }
        inst.instanceMatrix.needsUpdate = true;
        if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
        inst.frustumCulled = false;
        inst.matrixAutoUpdate = false;
        inst.updateMatrix();
        this.group.add(inst);
      };

      addInst('Helipad_Steel', steelMat, helipads);
      addInst('Helipad_Glow', cyanGlow, helipads);
      addInst('Sail_Steel', steelMat, sails);
      addInst('Sail_Glow', instGlow, sails, true);
      addInst('Dome_Steel', steelMat, domes);
      addInst('Dome_Glass', glassMat, domes);
      addInst('Dome_Glow', instGlow, domes, true);
      addInst('Tank_Steel', steelMat, tanks);
      addInst('Tank_Glow', instGlow, tanks, true);
    }, undefined, () => { /* optional hero crowns */ });
  }

  private loadBlenderStreetKit(): void {
    if (typeof window === 'undefined') return;
    const loader = new GLTFLoader();
    const m4 = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const pos = new THREE.Vector3();
    const sc = new THREE.Vector3(1, 1, 1);
    const up = new THREE.Vector3(0, 1, 0);
    const col = new THREE.Color();

    // 1. Major 4-way urban intersections -> Cantilevered Traffic Signals + Architectural Corner Bollard clusters!
    const signals: { x: number; z: number; rot: number }[] = [];
    const bollards: { x: number; z: number; hex: number }[] = [];
    for (let ni = 0; ni < this.graph.nodes.length; ni++) {
      const nd = this.graph.nodes[ni];
      if (nd.segmentIds.length < 3) continue;
      if (isWaterAt(nd.x, nd.z, 12)) continue;
      let maxW = 14, hasGround = false;
      for (let k = 0; k < nd.segmentIds.length; k++) {
        const s = this.graph.segments[nd.segmentIds[k]];
        if (!s.isBridge && !s.isTunnel) hasGround = true;
        if (s.width > maxW) maxW = s.width;
      }
      if (!hasGround) continue;
      const hw = maxW * 0.5 + 1.65;
      const distId = districtIdAt(nd.x, nd.z);
      const bolHex =
        distId === 'lockdown' ? 0xff2b4a :
        distId === 'industrial' ? 0xff9a2e :
        distId === 'downtown' ? (ni % 2 === 0 ? 0xff2bd6 : 0x00f0ff) :
        0x00f0ff;

      // Two diagonal cantilevered traffic signal masts framing every major 4-way intersection!
      if (nd.segmentIds.length >= 4 && maxW >= 18) {
        signals.push({ x: nd.x + hw, z: nd.z + hw, rot: 0 });
        signals.push({ x: nd.x - hw, z: nd.z - hw, rot: Math.PI });
      }
      // Crisp 3-bollard illuminated pedestrian corner guards on all 4 corners of urban intersections!
      if (distId === 'downtown' || distId === 'financial' || distId === 'waterfront') {
        const cornerOff = hw + 0.35;
        for (const [sx, sz] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) {
          const cx = nd.x + sx * cornerOff;
          const cz = nd.z + sz * cornerOff;
          if (isWaterAt(cx, cz, 2)) continue;
          bollards.push({ x: cx, z: cz, hex: bolHex });
          bollards.push({ x: cx + sx * 2.2, z: cz, hex: bolHex });
          bollards.push({ x: cx, z: cz + sz * 2.2, hex: bolHex });
        }
      }
    }

    // 2. Wide boulevard mid-block Cyber Transit Shelters + Downtown/Waterfront glowing Vending Kiosks!
    const shelters: { x: number; z: number; rot: number }[] = [];
    const kiosks: { x: number; z: number; rot: number; hex: number }[] = [];
    for (let si = 0; si < this.graph.segments.length; si++) {
      const seg = this.graph.segments[si];
      if (seg.isBridge || seg.isTunnel || seg.category === 'expressway' || seg.category === 'alley') continue;
      const hw = seg.width * 0.5;
      const pts = seg.points;
      for (let k = 0; k < pts.length - 1; k++) {
        const p0 = pts[k], p1 = pts[k + 1];
        const segLen = Math.hypot(p1.x - p0.x, p1.z - p0.z);
        if (segLen < 120) continue;
        const rux = (p1.z - p0.z) / segLen;
        const ruz = -(p1.x - p0.x) / segLen;
        const yaw = Math.atan2(p1.x - p0.x, p1.z - p0.z);
        if (segLen > 165 && seg.width >= 20) {
          const sx = (p0.x + p1.x) * 0.5 + rux * (hw + 2.55);
          const sz = (p0.z + p1.z) * 0.5 + ruz * (hw + 2.55);
          if (!isWaterAt(sx, sz, 2.5)) {
            shelters.push({ x: sx, z: sz, rot: yaw });
          }
        }
        if (seg.district === 'downtown' || seg.district === 'waterfront' || seg.district === 'financial') {
          for (const frac of [0.32, 0.68]) {
            const side = ((si + k + (frac > 0.5 ? 1 : 0)) & 1) === 0 ? 1 : -1;
            const kx = p0.x + (p1.x - p0.x) * frac + rux * (hw + 3.15) * side;
            const kz = p0.z + (p1.z - p0.z) * frac + ruz * (hw + 3.15) * side;
            if (isWaterAt(kx, kz, 2.5)) continue;
            const hSeed = hash01(kx * 0.17 + kz * 0.29);
            const hex =
              seg.district === 'financial' ? 0x00e8ff :
              hSeed < 0.38 ? 0xff2bd6 : hSeed < 0.74 ? 0x00f0ff : 0xffb834;
            kiosks.push({ x: kx, z: kz, rot: yaw + (side > 0 ? Math.PI : 0), hex });
          }
        }
      }
    }

    loader.load('./models/cyber_street_kit.glb', (gltf) => {
      const byName = new Map<string, THREE.BufferGeometry>();
      gltf.scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh && obj.geometry) byName.set(obj.name, obj.geometry);
      });

      const steelMat = new THREE.MeshStandardMaterial({
        color: 0x1a2232, metalness: 0.80, roughness: 0.30, envMapIntensity: 1.35,
      });
      const glassMat = new THREE.MeshPhysicalMaterial({
        color: 0x0d2238, metalness: 0.88, roughness: 0.08, clearcoat: 1.0, transparent: true, opacity: 0.72, envMapIntensity: 1.8,
      });
      const redGlowMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 0.24, 0.32) });
      const greenGlowMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.22, 2.1, 1.15) });
      const cyanGlowMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.25, 1.75, 2.15) });
      const instGlowMat = new THREE.MeshBasicMaterial({ color: 0xffffff });

      const addInst = (
        geoName: string,
        mat: THREE.Material,
        items: { x: number; z: number; rot?: number; hex?: number }[],
        useCol = false
      ) => {
        const geo = byName.get(geoName);
        if (!geo || items.length === 0) return;
        const inst = new THREE.InstancedMesh(geo, mat, items.length);
        inst.layers.set(1);
        if (useCol) inst.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(items.length * 3), 3);
        for (let i = 0; i < items.length; i++) {
          const it = items[i];
          q.setFromAxisAngle(up, it.rot ?? 0);
          m4.compose(pos.set(it.x, 0, it.z), q, sc);
          inst.setMatrixAt(i, m4);
          if (useCol && it.hex !== undefined) {
            inst.setColorAt(i, col.setHex(it.hex).multiplyScalar(1.65));
          }
        }
        inst.instanceMatrix.needsUpdate = true;
        if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
        inst.frustumCulled = false;
        inst.matrixAutoUpdate = false;
        inst.updateMatrix();
        this.group.add(inst);
      };

      addInst('Signal_Steel', steelMat, signals);
      addInst('Signal_GlowRed', redGlowMat, signals);
      addInst('Signal_GlowGreen', greenGlowMat, signals);
      addInst('Shelter_Steel', steelMat, shelters);
      addInst('Shelter_Glass', glassMat, shelters);
      addInst('Shelter_Glow', cyanGlowMat, shelters);
      addInst('Kiosk_Body', steelMat, kiosks);
      addInst('Kiosk_Glow', instGlowMat, kiosks, true);
      addInst('Bollard_Steel', steelMat, bollards);
      addInst('Bollard_Glow', instGlowMat, bollards, true);
    }, undefined, () => { /* optional street kit */ });
  }

  // ------------------------------------------------------------------
  // Blender 5.3.1 Living Sidewalk Street-Life Kit (100% off driving lanes!):
  // Midnight street-food stalls, sidewalk lay-by parked cars, illuminated planters & neon-umbrella crowds!
  // ------------------------------------------------------------------
  private loadBlenderSidewalkLife(): void {
    if (typeof window === 'undefined') return;
    const loader = new GLTFLoader();
    const m4 = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const pos = new THREE.Vector3();
    const sc = new THREE.Vector3(1, 1, 1);
    const up = new THREE.Vector3(0, 1, 0);
    const col = new THREE.Color();

    const parked: { x: number; z: number; rot: number; hex: number }[] = [];
    const stalls: { x: number; z: number; rot: number; hex: number }[] = [];
    const planters: { x: number; z: number; rot: number; hex: number }[] = [];
    const peds: { x: number; z: number; rot: number; hex: number }[] = [];

    const carPalette = [0x1c2536, 0x262a38, 0x1a2c3a, 0x321c2a, 0x2a303c];
    const umbPalette = [0x00e8ff, 0xff3bd8, 0xffb834, 0x70a8ff, 0xe8f4ff];

    for (let si = 0; si < this.graph.segments.length; si++) {
      const seg = this.graph.segments[si];
      if (seg.isBridge || seg.isTunnel || seg.category === 'expressway' || seg.category === 'alley') continue;
      if (seg.district !== 'downtown' && seg.district !== 'financial' && seg.district !== 'waterfront') continue;
      const hw = seg.width * 0.5;
      const pts = seg.points;
      for (let k = 0; k < pts.length - 1; k++) {
        const p0 = pts[k], p1 = pts[k + 1];
        const segLen = Math.hypot(p1.x - p0.x, p1.z - p0.z);
        if (segLen < 140) continue;
        const rux = (p1.z - p0.z) / segLen;
        const ruz = -(p1.x - p0.x) / segLen;
        const yaw = Math.atan2(p1.x - p0.x, p1.z - p0.z);

        // 1. Illuminated granite planters near block ends (strictly on sidewalk!)
        for (const frac of [0.15, 0.85]) {
          for (const side of [-1, 1]) {
            const px = p0.x + (p1.x - p0.x) * frac + rux * (hw + 2.35) * side;
            const pz = p0.z + (p1.z - p0.z) * frac + ruz * (hw + 2.35) * side;
            if (isWaterAt(px, pz, 2.5)) continue;
            planters.push({
              x: px, z: pz, rot: yaw + Math.PI * 0.5,
              hex: seg.district === 'financial' ? 0x00e8ff : seg.district === 'waterfront' ? 0xffcf58 : 0xff3bd8,
            });
          }
        }

        // 2. Midnight Shanghai/Tokyo Noodle & Street-Food Stalls (Downtown & Waterfront wide sidewalks!)
        if (seg.district === 'downtown' || seg.district === 'waterfront') {
          for (const frac of [0.23, 0.77]) {
            const side = ((si + k + (frac > 0.5 ? 1 : 0)) & 1) === 0 ? 1 : -1;
            const sx = p0.x + (p1.x - p0.x) * frac + rux * (hw + 3.85) * side;
            const sz = p0.z + (p1.z - p0.z) * frac + ruz * (hw + 3.85) * side;
            if (isWaterAt(sx, sz, 3)) continue;
            const sh = hash01(sx * 0.13 + sz * 0.27);
            stalls.push({
              x: sx, z: sz,
              rot: yaw + (side > 0 ? -Math.PI * 0.5 : Math.PI * 0.5),
              hex: sh < 0.58 ? 0xffaa38 : sh < 0.84 ? 0xff44c8 : 0x00e8ff,
            });
            // 2-3 neon-umbrella midnight pedestrians gathered right at the street-food stall!
            for (let pi = 0; pi < 2; pi++) {
              const jAlong = (pi - 0.5) * 2.1 + (hash01(sx + pi * 17) - 0.5) * 0.6;
              const jOut = (hw + 2.35) * side;
              const ux = (p1.x - p0.x) / segLen, uz = (p1.z - p0.z) / segLen;
              const pedX = p0.x + (p1.x - p0.x) * frac + ux * jAlong + rux * jOut;
              const pedZ = p0.z + (p1.z - p0.z) * frac + uz * jAlong + ruz * jOut;
              const uCol = umbPalette[Math.floor(hash01(pedX * 0.31 + pedZ * 0.19) * umbPalette.length)];
              peds.push({ x: pedX, z: pedZ, rot: hash01(pedX + pedZ) * Math.PI * 2, hex: uCol });
            }
          }
        }

        // 3. Sleek Cyberpunk Curb-Parked Cars neatly tucked on sidewalk lay-bys (ZERO asphalt lane overlap!)
        for (const frac of [0.41, 0.59]) {
          const side = ((si + (frac > 0.5 ? 1 : 0)) & 1) === 0 ? -1 : 1;
          if (hash01(si * 23.7 + frac * 91.3) > 0.62) continue;
          const cx = p0.x + (p1.x - p0.x) * frac + rux * (hw + 2.85) * side;
          const cz = p0.z + (p1.z - p0.z) * frac + ruz * (hw + 2.85) * side;
          if (isWaterAt(cx, cz, 2.5)) continue;
          const pCol = carPalette[Math.floor(hash01(cx * 0.19 + cz * 0.11) * carPalette.length)];
          parked.push({ x: cx, z: cz, rot: yaw + (side < 0 ? Math.PI : 0), hex: pCol });
        }

        // 4. Financial Core commuters walking along sidewalks with holographic umbrellas!
        if (seg.district === 'financial' && hash01(si * 41.3 + k) < 0.72) {
          for (const frac of [0.28, 0.72]) {
            const side = frac < 0.5 ? 1 : -1;
            const px = p0.x + (p1.x - p0.x) * frac + rux * (hw + 2.95) * side;
            const pz = p0.z + (p1.z - p0.z) * frac + ruz * (hw + 2.95) * side;
            if (isWaterAt(px, pz, 2.5)) continue;
            const uCol = umbPalette[Math.floor(hash01(px * 0.23 + pz * 0.37) * umbPalette.length)];
            peds.push({ x: px, z: pz, rot: yaw, hex: uCol });
          }
        }
      }
    }

    loader.load('./models/cyber_sidewalk_life.glb', (gltf) => {
      const geoByName = new Map<string, THREE.BufferGeometry>();
      gltf.scene.traverse((obj) => {
        const m = obj as THREE.Mesh;
        if (m.isMesh && m.geometry) {
          m.updateWorldMatrix(true, false);
          const g = m.geometry.clone();
          g.applyMatrix4(m.matrixWorld);
          geoByName.set(m.name, g);
        }
      });

      const bodyMat = new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 0.72, roughness: 0.28, envMapIntensity: 1.15 });
      const glassMat = new THREE.MeshStandardMaterial({ color: 0x0b1220, metalness: 0.90, roughness: 0.12, envMapIntensity: 1.4 });
      const lightsMat = new THREE.MeshBasicMaterial({ color: 0xff3b4a });
      const frameMat = new THREE.MeshStandardMaterial({ color: 0x262d3c, metalness: 0.65, roughness: 0.42, envMapIntensity: 0.85 });
      const concMat = new THREE.MeshStandardMaterial({ color: 0x3b4354, metalness: 0.14, roughness: 0.76, envMapIntensity: 0.45 });
      const folMat = this.materials.foliageMat;
      const coatMat = new THREE.MeshStandardMaterial({ color: 0x161b28, metalness: 0.18, roughness: 0.72 });
      const glowMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
      const umbMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.82 });

      const addInst = (
        name: string,
        mat: THREE.Material,
        items: { x: number; z: number; rot: number; hex: number }[],
        useCol = false,
        colBoost = 1.0,
        yOff = 0.22
      ) => {
        const geo = geoByName.get(name);
        if (!geo || items.length === 0) return;
        const inst = new THREE.InstancedMesh(geo, mat, items.length);
        inst.layers.set(1);
        if (useCol) inst.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(items.length * 3), 3);
        for (let i = 0; i < items.length; i++) {
          const it = items[i];
          q.setFromAxisAngle(up, it.rot);
          m4.compose(pos.set(it.x, yOff, it.z), q, sc);
          inst.setMatrixAt(i, m4);
          if (useCol) inst.setColorAt(i, col.setHex(it.hex).multiplyScalar(colBoost));
        }
        inst.instanceMatrix.needsUpdate = true;
        if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
        inst.frustumCulled = false;
        inst.matrixAutoUpdate = false;
        inst.updateMatrix();
        this.group.add(inst);
      };

      addInst('Parked_Car_Body', bodyMat, parked, true, 1.0, 0.22);
      addInst('Parked_Car_Glass', glassMat, parked, false, 1.0, 0.22);
      addInst('Parked_Car_Lights', lightsMat, parked, false, 1.0, 0.22);
      addInst('Food_Stall_Frame', frameMat, stalls, false, 1.0, 0.22);
      addInst('Food_Stall_Glow', glowMat, stalls, true, 1.55, 0.22);
      addInst('Planter_Conc', concMat, planters, false, 1.0, 0.22);
      addInst('Planter_Foliage', folMat, planters, false, 1.0, 0.22);
      addInst('Planter_Glow', glowMat, planters, true, 1.35, 0.22);
      addInst('Ped_Coat', coatMat, peds, false, 1.0, 0.22);
      addInst('Ped_Umbrella', umbMat, peds, true, 1.25, 0.22);
    }, undefined, () => { /* optional sidewalk street life */ });
  }

  // ------------------------------------------------------------------
  // GPU-Animated Cyberpunk Manhole Steam Vents rising along Midnight Boulevards (1 draw call, Layer 1!)
  // ------------------------------------------------------------------
  private buildSteamVents(): void {
    const origins: { x: number; z: number; tint: [number, number, number] }[] = [];
    for (let si = 0; si < this.graph.segments.length && origins.length < 140; si++) {
      const seg = this.graph.segments[si];
      if (seg.isBridge || seg.isTunnel || seg.width < 20 || seg.points.length !== 2) continue;
      if (seg.district !== 'downtown' && seg.district !== 'financial' && seg.district !== 'industrial') continue;
      if (hash01(si * 31.7 + 5) > 0.45) continue;
      const p0 = seg.points[0], p1 = seg.points[1];
      const len = Math.hypot(p1.x - p0.x, p1.z - p0.z);
      if (len < 120) continue;
      const rux = (p1.z - p0.z) / len, ruz = -(p1.x - p0.x) / len;
      const side = (si & 1) === 0 ? 1 : -1;
      const frac = 0.25 + hash01(si * 17.3) * 0.5;
      const vx = p0.x + (p1.x - p0.x) * frac + rux * (seg.width * 0.5 + 0.85) * side;
      const vz = p0.z + (p1.z - p0.z) * frac + ruz * (seg.width * 0.5 + 0.85) * side;
      if (isWaterAt(vx, vz, 3)) continue;
      const tint: [number, number, number] =
        seg.district === 'industrial' ? [1.0, 0.62, 0.28] :
        seg.district === 'downtown' && (si & 2) ? [0.95, 0.42, 0.88] :
        [0.45, 0.82, 1.0];
      origins.push({ x: vx, z: vz, tint });
    }
    if (origins.length === 0) return;

    const PUFFS_PER_VENT = 6;
    const total = origins.length * PUFFS_PER_VENT;
    const pos = new Float32Array(total * 3);
    const col = new Float32Array(total * 3);
    const phase = new Float32Array(total);
    let idx = 0;
    for (let i = 0; i < origins.length; i++) {
      const o = origins[i];
      for (let p = 0; p < PUFFS_PER_VENT; p++) {
        pos[idx * 3] = o.x;
        pos[idx * 3 + 1] = 0.15;
        pos[idx * 3 + 2] = o.z;
        col[idx * 3] = o.tint[0];
        col[idx * 3 + 1] = o.tint[1];
        col[idx * 3 + 2] = o.tint[2];
        phase[idx] = (p / PUFFS_PER_VENT) + hash01(i * 19.3 + p * 7.1) * 0.16;
        idx++;
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('aColor', new THREE.BufferAttribute(col, 3));
    geo.setAttribute('aPhase', new THREE.BufferAttribute(phase, 1));

    this.steamMat = new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 } },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: /* glsl */ `
        attribute vec3 aColor;
        attribute float aPhase;
        uniform float uTime;
        varying vec3 vCol;
        varying float vAlpha;
        void main() {
          float life = fract(aPhase + uTime * 0.19);
          vec3 p = position;
          p.y += life * 6.2;
          p.x += sin(uTime * 0.8 + aPhase * 12.0) * life * 1.4;
          p.z += cos(uTime * 0.7 + aPhase * 9.0) * life * 1.1;
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          float dist = max(6.0, -mv.z);
          gl_PointSize = clamp((195.0 + life * 320.0) / dist, 3.0, 96.0);
          vCol = aColor;
          vAlpha = sin(life * 3.14159) * smoothstep(260.0, 35.0, dist) * 0.15;
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: /* glsl */ `
        varying vec3 vCol;
        varying float vAlpha;
        void main() {
          vec2 d = gl_PointCoord - 0.5;
          float r2 = dot(d, d);
          if (r2 > 0.25) discard;
          float soft = exp(-r2 * 14.0);
          gl_FragColor = vec4(vCol, soft * vAlpha);
        }`,
    });
    const pts = new THREE.Points(geo, this.steamMat);
    pts.layers.set(1);
    pts.frustumCulled = false;
    pts.renderOrder = 3;
    this.group.add(pts);
  }

  // ------------------------------------------------------------------
  // Sculpted Blender 5.3.1 Elevated Double-Decker Expressways + Lattice Highway Portal Arches!
  // 3 sweeping elevated expressway viaducts (y = 14.2m) + 16 cantilevered steel gantry arches!
  // ------------------------------------------------------------------
  private loadBlenderElevatedHighways(): void {
    if (typeof window === 'undefined') return;
    const loader = new GLTFLoader();
    const m4 = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const pos = new THREE.Vector3();
    const sc = new THREE.Vector3(1, 1, 1);
    const up = new THREE.Vector3(0, 1, 0);
    const col = new THREE.Color();

    // 3 Monumental E-W Elevated Expressways strictly on odd multiples of 180m (ZERO road/train/landmark overlap!)
    const skyways: { z: number; minX: number; maxX: number; accent: number }[] = [
      { z: -1980, minX: -2340, maxX: 1620, accent: 0xff28c8 }, // Shuto Expwy 9 Hot-Pink Neon Crosstown Skyway (180m straight ahead of Start!)
      { z:  -180, minX: -2340, maxX:  360, accent: 0x00e8ff }, // Pudong Financial Electric-Cyan Central Skyway!
      { z:   900, minX: -2340, maxX: 1980, accent: 0xd838ff }, // North Bund–Waterfront Neon Violet Elevated Expressway!
    ];

    const spans: { x: number; y: number; z: number; rot: number; hex: number }[] = [];
    const pillars: { x: number; y: number; z: number; rot: number; hex: number }[] = [];
    const pillarColliders: Aabb[] = [];

    for (const sw of skyways) {
      for (let x = sw.minX + 30; x < sw.maxX; x += 60) {
        spans.push({ x, y: 14.2, z: sw.z, rot: 0, hex: sw.accent });
      }
      // Flared Y-pillars strictly at odd multiples of 180m (off every 360m road, skipping N-S metro at x=-1260 & river!)
      for (let px = sw.minX; px <= sw.maxX; px += 360) {
        if (Math.abs(px - (-1260)) < 40) continue;
        if (isWaterAt(px, sw.z, 22)) continue;
        pillars.push({ x: px, y: 0, z: sw.z, rot: 0, hex: sw.accent });
        pillarColliders.push({ minX: px - 2.3, maxX: px + 2.3, minZ: sw.z - 2.4, maxZ: sw.z + 2.4 });
      }
      this.coveredZones.push({ minX: sw.minX, maxX: sw.maxX, minZ: sw.z - 10, maxZ: sw.z + 10 });
    }
    this.streamer.addGlobalColliders(pillarColliders);

    loader.load('./models/cyber_highway_kit.glb', (gltf) => {
      const geoByName = new Map<string, THREE.BufferGeometry>();
      gltf.scene.traverse((obj) => {
        const m = obj as THREE.Mesh;
        if (m.isMesh && m.geometry) {
          m.updateWorldMatrix(true, false);
          const g = m.geometry.clone();
          g.applyMatrix4(m.matrixWorld);
          geoByName.set(m.name, g);
        }
      });

      const concMat = new THREE.MeshStandardMaterial({
        color: 0x343c4c, metalness: 0.16, roughness: 0.72, envMapIntensity: 0.55,
      });
      const steelMat = new THREE.MeshStandardMaterial({
        color: 0x202736, metalness: 0.76, roughness: 0.34, envMapIntensity: 1.05,
      });
      const glassMat = new THREE.MeshStandardMaterial({
        color: 0x244872, emissive: 0x0b1f38, emissiveIntensity: 0.38,
        metalness: 0.85, roughness: 0.14, envMapIntensity: 1.35, transparent: true, opacity: 0.74,
      });
      const glowMat = new THREE.MeshBasicMaterial({ color: 0xffffff });

      const addInst = (
        name: string,
        mat: THREE.Material,
        items: { x: number; y: number; z: number; rot: number; hex: number }[],
        useCol = false,
        layer1Only = false
      ) => {
        const geo = geoByName.get(name);
        if (!geo || items.length === 0) return;
        const inst = new THREE.InstancedMesh(geo, mat, items.length);
        if (layer1Only) inst.layers.set(1);
        if (useCol) inst.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(items.length * 3), 3);
        for (let i = 0; i < items.length; i++) {
          const it = items[i];
          q.setFromAxisAngle(up, it.rot);
          m4.compose(pos.set(it.x, it.y, it.z), q, sc);
          inst.setMatrixAt(i, m4);
          if (useCol) inst.setColorAt(i, col.setHex(it.hex).multiplyScalar(1.45));
        }
        inst.instanceMatrix.needsUpdate = true;
        if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
        inst.frustumCulled = false;
        inst.matrixAutoUpdate = false;
        inst.updateMatrix();
        this.group.add(inst);
      };

      addInst('Highway_Span_Deck', concMat, spans);
      addInst('Highway_Span_Glass', glassMat, spans, false, true);
      addInst('Highway_Span_Glow', glowMat, spans, true);
      addInst('Highway_YPillar_Conc', concMat, pillars);
      addInst('Highway_YPillar_Glow', glowMat, pillars, true, true);

      // Mount sculpted Blender truss portal arches on all 16 highway gantries!
      // Blender Highway_Gantry spans Y (= Z in glTF Y-up) with road along X,
      // so for N-S roads (alongX === false, road along Z) we rotate by +PI/2 so arch spans X!
      const gantryItems = this.gantrySpecs.map((sp) => ({
        x: sp.x, y: 0, z: sp.z,
        rot: sp.alongX ? 0 : Math.PI * 0.5,
        hex: parseInt(sp.accent.replace('#', ''), 16),
      }));
      addInst('Highway_Gantry_Steel', steelMat, gantryItems, false, true);
      addInst('Highway_Gantry_Glow', glowMat, gantryItems, true, true);
    }, undefined, () => { /* optional elevated highway kit */ });
  }

  // ------------------------------------------------------------------
  // 5 Monumental Close-Up Sculpted Blender 5.3.1 Hero Megatowers along Main Boulevards!
  // ------------------------------------------------------------------
  private loadBlenderHeroMegatowers(): void {
    if (typeof window === 'undefined') return;
    const loader = new GLTFLoader();

    // Register solid colliders immediately for all 5 Hero Megatower bases
    const cols: Aabb[] = HERO_MEGATOWER_PADS.map((p) => ({
      minX: p.x - 29, maxX: p.x + 29, minZ: p.z - 29, maxZ: p.z + 29,
    }));
    this.streamer.addGlobalColliders(cols);

    loader.load('./models/cyber_hero_megatowers.glb', (gltf) => {
      const geoByName = new Map<string, THREE.BufferGeometry>();
      gltf.scene.traverse((obj) => {
        const m = obj as THREE.Mesh;
        if (m.isMesh && m.geometry) {
          m.updateWorldMatrix(true, false);
          const g = m.geometry.clone();
          g.applyMatrix4(m.matrixWorld);
          geoByName.set(m.name, g);
        }
      });

      const prefixMap = { twister: 'Hero_Twister', portal: 'Hero_Portal', pagoda: 'Hero_Pagoda' } as const;
      for (const pad of HERO_MEGATOWER_PADS) {
        const pref = prefixMap[pad.kind];
        const gBody = geoByName.get(`${pref}_Body`);
        const gSteel = geoByName.get(`${pref}_Steel`);
        const gGlow = geoByName.get(`${pref}_Glow`);
        if (!gBody || !gSteel || !gGlow) continue;

        const grp = new THREE.Group();
        grp.position.set(pad.x, 0, pad.z);
        grp.rotation.y = pad.rot;
        const bodyMat = this.materials.archFacadeMats[pad.facade] ?? this.materials.facadeMats.financial;
        const glowMat = new THREE.MeshBasicMaterial({ color: pad.accentHex });
        grp.add(
          new THREE.Mesh(gBody, bodyMat),
          new THREE.Mesh(gSteel, this.materials.darkSteelMat),
          new THREE.Mesh(gGlow, glowMat)
        );
        grp.matrixAutoUpdate = false;
        grp.updateMatrix();
        grp.traverse((ch) => { ch.matrixAutoUpdate = false; ch.updateMatrix(); });
        this.group.add(grp);
      }
    }, undefined, () => { /* optional hero megatowers */ });
  }

  // ------------------------------------------------------------------
  // Living Overhead Elevated Expressway Traffic Streams (Headlights + Crimson Taillights, 1 draw call!)
  // ------------------------------------------------------------------
  private buildSkywayTraffic(): void {
    const lanes: { z: number; minX: number; maxX: number }[] = [
      { z: -1980, minX: -2320, maxX: 1600 },
      { z:  -180, minX: -2320, maxX:  340 },
      { z:   900, minX: -2320, maxX: 1960 },
    ];
    const COUNT = 180;
    const geo = new THREE.BoxGeometry(3.4, 0.42, 1.45);
    const mat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const inst = new THREE.InstancedMesh(geo, mat, COUNT);
    inst.layers.set(1);
    inst.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(COUNT * 3), 3);
    const c = new THREE.Color();

    for (let i = 0; i < COUNT; i++) {
      const ln = lanes[i % lanes.length];
      const dir = (i & 1) === 0 ? 1 : -1;
      const laneOff = dir > 0 ? -4.2 - (i % 2) * 2.4 : 4.2 + (i % 2) * 2.4;
      const startX = ln.minX + hash01(i * 47.3 + 19) * (ln.maxX - ln.minX);
      const speed = 34 + hash01(i * 29.1 + 7) * 24;
      this.skywayCars.push({
        x: startX, y: 16.55, z: ln.z + laneOff,
        minX: ln.minX, maxX: ln.maxX, dir, speed,
      });
      // Warm white headlights vs glowing crimson taillights streaming overhead!
      c.setHex(dir > 0 ? 0xe8f4ff : 0xff2842).multiplyScalar(1.65);
      inst.setColorAt(i, c);
    }
    inst.instanceColor.needsUpdate = true;
    inst.frustumCulled = false;
    this.skywayTrafficMesh = inst;
    this.group.add(inst);
  }

  // ------------------------------------------------------------------
  // Glowing Cat's-Eye Highway Studs along Major 6-8 Lane Arterials (1 draw call, Layer 1!)
  // ------------------------------------------------------------------
  private buildHighwayStuds(): void {
    const items: { x: number; y: number; z: number; rot: number; hex: number }[] = [];
    for (let i = 0; i < this.graph.segments.length; i++) {
      const seg = this.graph.segments[i];
      if (seg.isBridge || seg.isTunnel || seg.width < 22 || seg.points.length !== 2) continue;
      const p0 = seg.points[0], p1 = seg.points[1];
      const dx = p1.x - p0.x, dz = p1.z - p0.z;
      const len = Math.hypot(dx, dz);
      if (len < 120) continue;
      const ux = dx / len, uz = dz / len;
      const rx = -uz, rz = ux;
      const rot = Math.atan2(ux, uz);
      const halfEdge = seg.width * 0.5 - 1.15;
      const step = 26;
      for (let d = 26; d <= len - 26; d += step) {
        const bx = p0.x + ux * d, bz = p0.z + uz * d;
        // Crisp warm amber center-divider cat's-eye reflector
        items.push({ x: bx, y: 0.055, z: bz, rot, hex: 0xffb834 });
        // Cool cyan/white shoulder studs on every alternate step for crisp high-speed lane framing
        if (Math.round(d / step) % 2 === 0) {
          items.push({ x: bx + rx * halfEdge, y: 0.055, z: bz + rz * halfEdge, rot, hex: 0x3ce6ff });
          items.push({ x: bx - rx * halfEdge, y: 0.055, z: bz - rz * halfEdge, rot, hex: 0x3ce6ff });
        }
      }
    }
    if (items.length === 0) return;
    const geo = new THREE.BoxGeometry(0.28, 0.07, 0.52);
    const mat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const inst = new THREE.InstancedMesh(geo, mat, items.length);
    inst.layers.set(1);
    inst.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(items.length * 3), 3);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), pos = new THREE.Vector3(), sc = new THREE.Vector3(1, 1, 1);
    const up = new THREE.Vector3(0, 1, 0), col = new THREE.Color();
    for (let i = 0; i < items.length; i++) {
      const it = items[i];
      q.setFromAxisAngle(up, it.rot);
      m4.compose(pos.set(it.x, it.y, it.z), q, sc);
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

  private buildAerialTraffic(): void {
    const COUNT = 180;
    const geo = new THREE.BoxGeometry(0.95, 0.42, 4.6);
    const mat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const inst = new THREE.InstancedMesh(geo, mat, COUNT);
    inst.layers.set(1);
    inst.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(COUNT * 3), 3);
    const palette = [0x00f0ff, 0xff2bd6, 0xffb834, 0x4aa8ff, 0xff3b5c];
    const c = new THREE.Color();
    for (let i = 0; i < COUNT; i++) {
      const alongX = (i & 1) === 0;
      const dir = (i & 2) === 0 ? 1 : -1;
      const lane = -2400 + hash01(i * 37.3 + 11) * 4800;
      const start = -2600 + hash01(i * 71.9 + 5) * 5200;
      const y = 72 + hash01(i * 19.7 + 3) * 125;
      const speed = 44 + hash01(i * 53.1) * 48;
      this.aerialPods.push({
        x: alongX ? start : lane,
        y,
        z: alongX ? lane : start,
        alongX,
        dir,
        speed,
      });
      inst.setColorAt(i, c.setHex(palette[i % palette.length]).multiplyScalar(1.8));
    }
    if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
    inst.frustumCulled = false;
    inst.matrixAutoUpdate = false;
    inst.updateMatrix();
    this.aerialMesh = inst;
    this.group.add(inst);
  }

  private loadBlenderCityProps(): void {
    const loader = new GLTFLoader();
    const m4 = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const pos = new THREE.Vector3();
    const sc = new THREE.Vector3();
    const up = new THREE.Vector3(0, 1, 0);

    // 1. Collect deterministic palm placements along downtown/waterfront/financial planters + coastal beach promenade
    const palms: { x: number; y: number; z: number; rot: number; scale: number }[] = [];
    for (let si = 0; si < this.graph.segments.length; si++) {
      const seg = this.graph.segments[si];
      if (seg.category === 'alley' || seg.isTunnel || seg.isBridge || seg.category === 'expressway') continue;
      if (seg.district === 'industrial' || seg.district === 'lockdown') continue;
      const hw = seg.width * 0.5;
      const pts = seg.points;
      let accumDist = 0;
      for (let k = 0; k < pts.length - 1; k++) {
        const p0 = pts[k], p1 = pts[k + 1];
        const segLen = Math.hypot(p1.x - p0.x, p1.z - p0.z);
        if (segLen < 46) { accumDist += segLen; continue; }
        const rux = (p1.z - p0.z) / segLen;
        const ruz = -(p1.x - p0.x) / segLen;
        const yaw = Math.atan2(p1.x - p0.x, p1.z - p0.z);
        for (let d = 24; d + 24 < segLen - 20; d += 52) {
          const baseSide = ((Math.floor((accumDist + d) / 52) + si) & 1) === 0 ? 1 : -1;
          const sides = seg.category === 'boulevard' ? [-1, 1] : [baseSide];
          const tu = (d + 24) / segLen;
          for (const s of sides) {
            const tx = p0.x + (p1.x - p0.x) * tu + rux * (hw + 2.4) * s;
            const tz = p0.z + (p1.z - p0.z) * tu + ruz * (hw + 2.4) * s;
            if (isWaterAt(tx, tz, 1.5)) continue;
            const tSeed = hash01(tx * 0.13 + tz * 0.27 + 5.1);
            // Keep density sleek & readable: all downtown/waterfront boulevards, ~55% of secondary streets
            if (seg.category !== 'boulevard' && tSeed > 0.55) continue;
            palms.push({
              x: tx, y: 0.36, z: tz,
              rot: yaw + tSeed * Math.PI * 2,
              scale: 0.86 + tSeed * 0.42,
            });
          }
        }
        accumDist += segLen;
      }
    }
    // Coastal beachfront promenade palms (West beach boardwalk + Northern bay curve)
    for (let z = -2200; z <= 2200; z += 48) {
      const seed = hash01(z * 0.071 + 13.7);
      palms.push({
        x: -2572 + (seed - 0.5) * 14, y: 0.15, z,
        rot: seed * Math.PI * 2,
        scale: 1.05 + seed * 0.45,
      });
    }

    if (palms.length > 0) {
      loader.load('./models/cyber_palm.glb', (gltf) => {
        const meshes: THREE.Mesh[] = [];
        gltf.scene.traverse((obj) => {
          if (obj instanceof THREE.Mesh) meshes.push(obj);
        });
        for (const src of meshes) {
          const mat = (src.material as THREE.MeshStandardMaterial).clone();
          if (src.name === 'PalmFronds') {
            mat.color.setHex(0x132c24);
            mat.emissive.setHex(0x061b26);
            mat.emissiveIntensity = 0.45;
            mat.roughness = 0.55;
            mat.side = THREE.DoubleSide;
          } else {
            mat.color.setHex(0x2d241e);
            mat.roughness = 0.88;
          }
          const inst = new THREE.InstancedMesh(src.geometry, mat, palms.length);
          inst.layers.set(1);
          for (let i = 0; i < palms.length; i++) {
            const p = palms[i];
            q.setFromAxisAngle(up, p.rot);
            m4.compose(pos.set(p.x, p.y, p.z), q, sc.set(p.scale, p.scale, p.scale));
            inst.setMatrixAt(i, m4);
          }
          inst.instanceMatrix.needsUpdate = true;
          inst.frustumCulled = false;
          inst.matrixAutoUpdate = false;
          inst.updateMatrix();
          this.group.add(inst);
        }
      }, undefined, () => { /* optional Blender prop */ });
    }

    // 2. Collect deterministic rooftop comms masts seated dead-center on flat-roofed skyscraper shafts (ZERO floating!)
    const roofs: { x: number; y: number; z: number; rot: number; scale: number }[] = [];
    const halfChunks = Math.ceil(EXTENT / CHUNK_SIZE);
    for (let cx = -halfChunks; cx < halfChunks; cx++) {
      for (let cz = -halfChunks; cz < halfChunks; cz++) {
        const lots = computeChunkLots(cx, cz, this.graph);
        for (let i = 0; i < lots.length; i++) {
          const b = lots[i];
          if (b.h < 42) continue;
          const shaft = towerShaftFor(b);
          if (!shaft || !shaft.flatRoof) continue;
          if (hash01(b.seed * 97.3) > 0.45) continue;
          const extraCrown =
            (b.district === 'downtown' || b.district === 'financial') && b.h > 38
              ? 12 + hash01(b.seed * 83.9) * 18
              : 0;
          roofs.push({
            x: shaft.x,
            y: shaft.yTop + extraCrown - 0.6,
            z: shaft.z,
            rot: hash01(b.seed * 61.9) * Math.PI * 2,
            scale: 0.9 + hash01(b.seed * 13.3) * 0.55,
          });
        }
      }
    }

    if (roofs.length > 0) {
      loader.load('./models/cyber_rooftop.glb', (gltf) => {
        const meshes: THREE.Mesh[] = [];
        gltf.scene.traverse((obj) => {
          if (obj instanceof THREE.Mesh) meshes.push(obj);
        });
        for (const src of meshes) {
          const isBeacon = src.name === 'CyberBeacon';
          const mat = isBeacon
            ? new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 0.22, 0.36) })
            : new THREE.MeshStandardMaterial({
                color: 0x162030, metalness: 0.82, roughness: 0.36, envMapIntensity: 1.35,
              });
          const inst = new THREE.InstancedMesh(src.geometry, mat, roofs.length);
          inst.layers.set(1);
          for (let i = 0; i < roofs.length; i++) {
            const r = roofs[i];
            q.setFromAxisAngle(up, r.rot);
            m4.compose(pos.set(r.x, r.y, r.z), q, sc.set(r.scale, r.scale, r.scale));
            inst.setMatrixAt(i, m4);
          }
          inst.instanceMatrix.needsUpdate = true;
          inst.frustumCulled = false;
          inst.matrixAutoUpdate = false;
          inst.updateMatrix();
          this.group.add(inst);
        }
      }, undefined, () => { /* optional Blender prop */ });
    }
  }

  setQuality(q: number): void {
    if (this.streamer) this.streamer.setQuality(q);
  }

  biomeAt(x: number, z: number): BiomeId {
    return districtIdAt(x, z);
  }

  districtAt(x: number, z: number): { id: DistrictId; name: string; color: string } {
    const d = districtInfoAt(x, z);
    return { id: d.id, name: d.name, color: d.color };
  }

  // ------------------------------------------------------------------
  // Base metropolitan ground plane + Curved Huangpu River & Northern Harbor Bay water shader
  // ------------------------------------------------------------------
  private buildBaseTerrainAndWater(): void {
    // Low base land ground covering city interior East of West Beach (x >= -2600) so West & North Open Ocean stays pure!
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(6000, 6200),
      this.materials.cityBaseMat
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.set(420, -0.05, -200);
    ground.frustumCulled = false;
    this.group.add(ground);

    // Sweeping Curved Huangpu River mesh running South (-3100) to North (+3100)
    // High-resolution smooth S-curve + grounded dark-concrete quay embankments & warm riverfront lamps!
    const STEPS = 128;
    const z0 = -EXTENT - 200, z1 = EXTENT + 200;
    const pos: number[] = [];
    const uvs: number[] = [];
    const idx: number[] = [];
    for (let i = 0; i <= STEPS; i++) {
      const t = i / STEPS;
      const z = z0 + (z1 - z0) * t;
      const rx = riverCenterX(z);
      const hw = riverHalfWidth(z) + 10;
      pos.push(rx - hw, 0.02, z, rx + hw, 0.02, z);
      uvs.push(0, t * 40, 1, t * 40);
      if (i < STEPS) {
        const a = i * 2, b = a + 1, c = a + 2, d = a + 3;
        idx.push(a, c, b, b, c, d);
      }
    }
    const rGeo = new THREE.BufferGeometry();
    rGeo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    rGeo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    rGeo.setIndex(idx);
    rGeo.computeVertexNormals();
    const riverMesh = new THREE.Mesh(rGeo, this.materials.waterMat);
    riverMesh.frustumCulled = false;
    this.group.add(riverMesh);

    // Grounded Concrete Riverfront Seawalls + Quay Parapets + Warm Promenade Posts along BOTH banks
    // (100% skips bridge road crossings using RoadGraph clearance!)
    const quayVerts: number[] = [];
    const capVerts: number[] = [];
    const postPositions: [number, number][] = [];
    for (let i = 0; i < STEPS; i++) {
      const t0 = i / STEPS, t1 = (i + 1) / STEPS;
      const za = z0 + (z1 - z0) * t0;
      const zb = z0 + (z1 - z0) * t1;
      const zm = (za + zb) * 0.5;
      if (zm > 2460) continue; // open cleanly into North Harbor Bay
      const rxa = riverCenterX(za), hwa = riverHalfWidth(za) + 9.5;
      const rxb = riverCenterX(zb), hwb = riverHalfWidth(zb) + 9.5;
      for (const side of [-1, 1]) {
        const xa = rxa + side * hwa;
        const xb = rxb + side * hwb;
        const xm = (xa + xb) * 0.5;
        // Skip bridge crossings & ramps so quay parapet never obstructs any road!
        if (this.graph.clearanceFromRoads(xm, zm, 28) < 16) continue;
        const out = side * 3.6;
        const outTop = side * 4.4;
        // Sloped wet-dark seawall embankment rising from water edge (0.0 -> 1.55m)
        const pushQ = (a: number[], b: number[], c: number[]) => {
          quayVerts.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]);
        };
        const p0 = [xa, 0.0, za], p1 = [xb, 0.0, zb];
        const p2 = [xa + side * 0.9, 1.55, za], p3 = [xb + side * 0.9, 1.55, zb];
        const p4 = [xa + outTop, 1.55, za], p5 = [xb + outTop, 1.55, zb];
        const p6 = [xa + outTop, 0.0, za], p7 = [xb + outTop, 0.0, zb];
        if (side > 0) {
          pushQ(p0, p2, p1); pushQ(p1, p2, p3); // water-facing sloped seawall
          pushQ(p2, p4, p3); pushQ(p3, p4, p5); // top promenade deck
          pushQ(p4, p6, p5); pushQ(p5, p6, p7); // landward edge
        } else {
          pushQ(p0, p1, p2); pushQ(p1, p3, p2);
          pushQ(p2, p3, p4); pushQ(p3, p5, p4);
          pushQ(p4, p5, p6); pushQ(p5, p7, p6);
        }
        // Subtle concrete coping parapet lip along river edge
        const c0 = [xa + side * 0.8, 1.55, za], c1 = [xb + side * 0.8, 1.55, zb];
        const c2 = [xa + side * 1.4, 2.05, za], c3 = [xb + side * 1.4, 2.05, zb];
        const c4 = [xa + out * 0.52, 2.05, za], c5 = [xb + out * 0.52, 2.05, zb];
        const pushC = (a: number[], b: number[], c: number[]) => {
          capVerts.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]);
        };
        if (side > 0) {
          pushC(c0, c2, c1); pushC(c1, c2, c3);
          pushC(c2, c4, c3); pushC(c3, c4, c5);
        } else {
          pushC(c0, c1, c2); pushC(c1, c3, c2);
          pushC(c2, c3, c4); pushC(c3, c5, c4);
        }
        if (i % 2 === 0) {
          postPositions.push([xm + side * 1.6, zm]);
        }
      }
    }
    if (quayVerts.length > 0) {
      const qGeo = new THREE.BufferGeometry();
      qGeo.setAttribute('position', new THREE.Float32BufferAttribute(quayVerts, 3));
      qGeo.computeVertexNormals();
      // Procedural weathered concrete masonry + damp dark waterline seawall texture!
      const swCv = document.createElement('canvas');
      swCv.width = 256; swCv.height = 256;
      const sg = swCv.getContext('2d')!;
      const grad = sg.createLinearGradient(0, 0, 0, 256);
      grad.addColorStop(0.0, '#2a3342');
      grad.addColorStop(0.52, '#202936');
      grad.addColorStop(0.74, '#131d26'); // wet waterline darkening + algae moss tint
      grad.addColorStop(1.0, '#0c141c');
      sg.fillStyle = grad; sg.fillRect(0, 0, 256, 256);
      sg.strokeStyle = 'rgba(8, 12, 18, 0.55)'; sg.lineWidth = 2;
      for (let y = 0; y < 256; y += 32) {
        sg.beginPath(); sg.moveTo(0, y); sg.lineTo(256, y); sg.stroke();
        const off = ((y / 32) % 2) * 32;
        for (let x = off; x < 256; x += 64) {
          sg.beginPath(); sg.moveTo(x, y); sg.lineTo(x, y + 32); sg.stroke();
        }
      }
      const swTex = new THREE.CanvasTexture(swCv);
      swTex.colorSpace = THREE.SRGBColorSpace;
      swTex.wrapS = swTex.wrapT = THREE.RepeatWrapping;
      // Add world-space UVs so blocks & wet tide line align cleanly
      const qUvs = new Float32Array((quayVerts.length / 3) * 2);
      for (let vi = 0; vi < quayVerts.length / 3; vi++) {
        qUvs[vi * 2] = quayVerts[vi * 3 + 2] * 0.08;
        qUvs[vi * 2 + 1] = 1.0 - Math.min(1, Math.max(0, quayVerts[vi * 3 + 1] / 1.6));
      }
      qGeo.setAttribute('uv', new THREE.BufferAttribute(qUvs, 2));
      const qMat = new THREE.MeshStandardMaterial({
        map: swTex, color: 0xccd8e8, metalness: 0.16, roughness: 0.48, envMapIntensity: 0.85,
      });
      const qMesh = new THREE.Mesh(qGeo, qMat);
      qMesh.frustumCulled = false;
      qMesh.matrixAutoUpdate = false;
      qMesh.updateMatrix();
      this.group.add(qMesh);
    }
    if (capVerts.length > 0) {
      const cGeo = new THREE.BufferGeometry();
      cGeo.setAttribute('position', new THREE.Float32BufferAttribute(capVerts, 3));
      cGeo.computeVertexNormals();
      const cMesh = new THREE.Mesh(cGeo, this.materials.barrierConcreteMat);
      cMesh.frustumCulled = false;
      cMesh.matrixAutoUpdate = false;
      cMesh.updateMatrix();
      this.group.add(cMesh);
    }
    if (postPositions.length > 0) {
      // Warm Shanghai-Bund style glowing quay promenade bollard lanterns (1 draw call, Layer 1!)
      const lGeo = new THREE.BoxGeometry(0.45, 0.95, 0.45);
      const lMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.55, 1.18, 0.68) });
      const lInst = new THREE.InstancedMesh(lGeo, lMat, postPositions.length);
      lInst.layers.set(1);
      const m4 = new THREE.Matrix4();
      for (let i = 0; i < postPositions.length; i++) {
        m4.makeTranslation(postPositions[i][0], 2.52, postPositions[i][1]);
        lInst.setMatrixAt(i, m4);
      }
      lInst.instanceMatrix.needsUpdate = true;
      lInst.frustumCulled = false;
      lInst.matrixAutoUpdate = false;
      lInst.updateMatrix();
      this.group.add(lInst);
    }
  }

  private buildPerimeterWalls(): void {
    // Landward East & South perimeter barriers only — West & NW Oceanfront stay 100% open & panoramic over the sandy beaches!
    const H = 14;
    const mkWall = (x: number, z: number, w: number, d: number) => {
      const wall = new THREE.Mesh(new THREE.BoxGeometry(w, H, d), this.materials.darkSteelMat);
      wall.position.set(x, H * 0.5, z);
      const strip = new THREE.Mesh(
        new THREE.BoxGeometry(w === 8 ? 0.35 : w, 0.35, d === 8 ? 0.35 : d),
        this.materials.neonCrimson
      );
      strip.position.set(x, H - 0.4, z);
      this.group.add(wall, strip);
    };
    mkWall(0, -WALL, WALL * 2, 8);          // South wall
    mkWall(WALL, 0, 8, WALL * 2);           // East wall
    mkWall(1280, WALL, WALL * 1.15, 8);     // North-East Lockdown wall (NW Harbor Beach stays open to sea!)
  }

  private registerTunnelsAndBridges(): void {
    for (const seg of this.graph.segments) {
      if (seg.isTunnel) {
        this.coveredZones.push({ minX: seg.minX, maxX: seg.maxX, minZ: seg.minZ, maxZ: seg.maxZ });
      }
      if (seg.isBridge) {
        const p0 = seg.points[0], p1 = seg.points[seg.points.length - 1];
        this.bridges.push({
          x0: Math.min(p0.x, p1.x),
          x1: Math.max(p0.x, p1.x),
          z: (p0.z + p1.z) * 0.5,
          halfW: seg.width * 0.5,
          deckY: seg.elevation,
          rampLen: seg.length * 0.24,
        });
      }
    }
    // Maglev skyway overpasses also grant brief helicopter LOS cover
    this.coveredZones.push({ minX: -1050, maxX: 1050, minZ: -735, maxZ: -705 });
    this.coveredZones.push({ minX: -1050, maxX: 1050, minZ: 1425, maxZ: 1455 });
  }

  // ------------------------------------------------------------------
  // 16 Illuminated Bilingual Overhead Highway Direction Gantries across all 6 districts!
  // Paired with sculpted Blender cantilevered lattice steel portal arches (cyber_highway_kit.glb)!
  // ------------------------------------------------------------------
  private buildHighwayGantries(): void {
    const specs: { x: number; z: number; alongX: boolean; title: string; sub: string; bg: string; accent: string }[] = [
      {
        x: -1800, z: -1940, alongX: false,
        title: 'S20  PUXI GRAND BLVD  ↑', sub: 'SKYWAY EXPRESSWAY 320M  ·  PUDONG EAST →',
        bg: '#160b24', accent: '#ff3bd8',
      },
      {
        x: -1800, z: -1260, alongX: false,
        title: 'E1  NEON DOWNTOWN  ↑', sub: 'WATERFRONT NORTH  ·  HUANGPU BRIDGE →',
        bg: '#160b24', accent: '#ff3bd8',
      },
      {
        x: -1440, z: -1260, alongX: false,
        title: 'S20  SHINJUKU CORRIDOR  ↑', sub: 'BUND WATERFRONT 2.1 KM  ·  FINANCIAL →',
        bg: '#0c1c36', accent: '#00e8ff',
      },
      {
        x: -1260, z: -1440, alongX: true,
        title: 'G2  PUDONG FINANCIAL  →', sub: 'HUANGPU BRIDGE  ·  8-LANE BOULEVARD',
        bg: '#09223c', accent: '#00f0ff',
      },
      {
        x: 0, z: -340, alongX: false,
        title: 'G2  PUDONG FINANCIAL CORE  ↑', sub: 'ORIENTAL PEARL 500M  ·  SKYWAY EXPRESSWAY',
        bg: '#081e3a', accent: '#18d8ff',
      },
      {
        x: 0, z: 540, alongX: false,
        title: 'G2  NORTH SKYWAY HUB  ↑', sub: 'EXPRESSWAY BELT  ·  LOCKDOWN EAST →',
        bg: '#081e3a', accent: '#2ce0ff',
      },
      {
        x: 360, z: -180, alongX: false,
        title: 'E1  CENTURY AVENUE  ↑', sub: 'SHANGHAI HELIX  ·  FINANCIAL PLAZA',
        bg: '#081e3a', accent: '#18d8ff',
      },
      {
        x: -1800, z: 900, alongX: false,
        title: 'B1  HUANGPU WATERFRONT  ↑', sub: 'COASTAL HIGHWAY  ·  HARBOR PORT',
        bg: '#0a2740', accent: '#34c4ff',
      },
      {
        x: -1440, z: 1260, alongX: false,
        title: 'B1  THE BUND PROMENADE  ↑', sub: 'MARINA BAY 1.2 KM  ·  SKYWAY EAST →',
        bg: '#0a2740', accent: '#34c4ff',
      },
      {
        x: 1260, z: 0, alongX: true,
        title: 'P4  EAST PORT INDUSTRIAL  →', sub: 'FREIGHT CORRIDOR  ·  NORTH TO LOCKDOWN',
        bg: '#26140a', accent: '#ff9632',
      },
      {
        x: 1440, z: 40, alongX: false,
        title: 'P4  REFINERY FREIGHTWAY  ↑', sub: 'PORT TERMINAL  ·  LOCKDOWN GATE 2.4 KM',
        bg: '#26140a', accent: '#ff9632',
      },
      {
        x: 1260, z: 1440, alongX: true,
        title: 'X9  LOCKDOWN ZONE  ⚠  →', sub: 'FINAL ESCAPE GATE  ·  MAXIMUM HEAT',
        bg: '#28070e', accent: '#ff243d',
      },
      {
        x: 1800, z: 1620, alongX: false,
        title: 'X9  FINAL ESCAPE GATE  ⚠  ↑', sub: 'HEAVY INTERCEPTOR PERIMETER  ·  800M',
        bg: '#28070e', accent: '#ff243d',
      },
      {
        x: -180, z: 1440, alongX: true,
        title: 'S1  NORTH SKYWAY BELT  →', sub: 'HIGH-SPEED EXPRESSWAY  ·  LOCKDOWN 2.3 KM',
        bg: '#0a2038', accent: '#2ce0ff',
      },
      {
        x: -1260, z: 720, alongX: true,
        title: 'B1  WATERFRONT BRIDGE  →', sub: 'PUDONG FINANCIAL CORE  ·  EXPRESSWAY',
        bg: '#0a2740', accent: '#34c4ff',
      },
      {
        x: -1800, z: -540, alongX: false,
        title: 'S20  DOWNTOWN NORTH  ↑', sub: 'HUANGPU WATERFRONT 1.1 KM  ·  METRO LINE',
        bg: '#160b24', accent: '#ff3bd8',
      },
    ];
    this.gantrySpecs = specs;

    const postOff = ROAD_HALF + 3.6;
    const beamY = 12.2;
    const gantryCols: Aabb[] = [];
    const gantryRoot = new THREE.Group();

    for (const sp of specs) {
      const g = new THREE.Group();
      g.position.set(sp.x, 0, sp.z);
      if (sp.alongX) g.rotation.y = Math.PI / 2;

      for (const s of [-1, 1]) {
        const wx = sp.alongX ? sp.x : sp.x + s * postOff;
        const wz = sp.alongX ? sp.z - s * postOff : sp.z;
        gantryCols.push({ minX: wx - 0.9, maxX: wx + 0.9, minZ: wz - 0.9, maxZ: wz + 0.9 });
      }
      const tex = this.materials.makeHighwaySignTexture(sp.title, sp.sub, sp.bg, sp.accent);
      const sm = new THREE.MeshBasicMaterial({ map: tex });
      const geo = new THREE.PlaneGeometry(18.5, 4.6);
      const b1 = new THREE.Mesh(geo, sm); b1.position.set(0, beamY + 0.25, -0.68); b1.rotation.y = Math.PI;
      const b2 = new THREE.Mesh(geo, sm); b2.position.set(0, beamY + 0.25,  0.68);
      const back = new THREE.Mesh(new THREE.BoxGeometry(18.8, 4.9, 1.15), this.materials.darkSteelMat);
      back.position.set(0, beamY + 0.25, 0);
      g.add(back, b1, b2);
      gantryRoot.add(g);
    }
    mergeStaticGroupByMaterial(gantryRoot);
    this.group.add(gantryRoot);
    this.streamer.addGlobalColliders(gantryCols);
  }

  // ------------------------------------------------------------------
  // 42 Batched High-Air Launch Ramps across all 6 districts (3 draw calls total!)
  // ------------------------------------------------------------------
  private buildRamps(): void {
    const rampVerts: number[] = [];
    const lipGeos: THREE.BufferGeometry[] = [];
    const chevGeos: THREE.BufferGeometry[] = [];

    const addRamp = (cx: number, cz: number, dirX: number, dirZ: number, len = 21, w = 9.5, h = 4.2) => {
      if (isWaterAt(cx, cz, 8)) return;
      const startX = cx - dirX * len * 0.5;
      const startZ = cz - dirZ * len * 0.5;
      const ex = startX + dirX * len, ez = startZ + dirZ * len;
      this.ramps.push({
        x: startX, z: startZ, dx: dirX, dz: dirZ, len, w, h,
        minX: Math.min(startX, ex) - (dirX ? 0 : w * 0.5),
        maxX: Math.max(startX, ex) + (dirX ? 0 : w * 0.5),
        minZ: Math.min(startZ, ez) - (dirZ ? 0 : w * 0.5),
        maxZ: Math.max(startZ, ez) + (dirZ ? 0 : w * 0.5),
      });
      const hw = w * 0.5;
      const push = (px: number, py: number, pz: number) => rampVerts.push(
        startX + dirX * px + dirZ * pz, py, startZ + dirZ * px + dirX * -pz
      );
      push(0, 0, -hw); push(0, 0, hw); push(len, h, hw);
      push(0, 0, -hw); push(len, h, hw); push(len, h, -hw);
      push(len, 0, hw); push(len, 0, -hw); push(len, h, -hw);
      push(len, 0, hw); push(len, h, -hw); push(len, h, hw);
      push(0, 0, -hw); push(len, 0, -hw); push(len, h, -hw);
      push(0, 0, hw); push(len, h, hw); push(len, 0, hw);

      const lip = new THREE.BoxGeometry(dirX ? 0.36 : w, 0.22, dirX ? w : 0.36);
      lip.translate(ex, h + 0.09, ez);
      lipGeos.push(lip);
      for (const f of [0.25, 0.55, 0.85]) {
        const chev = new THREE.BoxGeometry(dirX ? 0.45 : w * 0.76, 0.14, dirX ? w * 0.76 : 0.45);
        chev.translate(startX + dirX * len * f, h * f + 0.08, startZ + dirZ * len * f);
        chevGeos.push(chev);
      }
    };

    // Immediate ramp straight ahead of player Start (-1800, -2160 heading +Z)!
    addRamp(-1800, -2030, 0, 1, 21, 10.2, 4.1);

    // Deterministically place high-speed launch ramps along straight wide arterials across all 6 districts
    let placed = 1;
    for (let i = 0; i < this.graph.segments.length && placed < 44; i++) {
      const s = this.graph.segments[i];
      if (s.isBridge || s.isTunnel || s.points.length !== 2 || s.width < 22 || s.length < 280) continue;
      if (hash01(s.id * 41.3 + 7) > 0.24) continue;
      const p0 = s.points[0], p1 = s.points[1];
      const dx = p1.x - p0.x, dz = p1.z - p0.z;
      const len = Math.hypot(dx, dz) || 1;
      const ux = dx / len, uz = dz / len;
      if (Math.abs(ux) < 0.98 && Math.abs(uz) < 0.98) continue; // keep ramps axis-aligned cleanly on straightaways
      const mx = (p0.x + p1.x) * 0.5, mz = (p0.z + p1.z) * 0.5;
      if (Math.hypot(mx - this.startPoint.x, mz - this.startPoint.z) < 180) continue;
      const sign = hash01(s.id * 17.9) < 0.5 ? 1 : -1;
      const lat = 5.4;
      const rx = -uz * lat * sign, rz = ux * lat * sign;
      addRamp(mx + rx, mz + rz, Math.round(ux) * sign, Math.round(uz) * sign, 21, 9.2, s.category === 'expressway' ? 4.8 : 4.2);
      placed++;
    }

    const deckGeo = new THREE.BufferGeometry();
    deckGeo.setAttribute('position', new THREE.Float32BufferAttribute(rampVerts, 3));
    deckGeo.computeVertexNormals();
    const deckMesh = new THREE.Mesh(deckGeo, this.materials.barrierConcreteMat);
    deckMesh.frustumCulled = false;
    this.group.add(deckMesh);

    if (lipGeos.length > 0) {
      const lipMesh = new THREE.Mesh(mergeGeometries(lipGeos)!, this.materials.neonAmber);
      lipMesh.frustumCulled = false;
      this.group.add(lipMesh);
    }
    if (chevGeos.length > 0) {
      const chevMesh = new THREE.Mesh(mergeGeometries(chevGeos)!, this.materials.neonCyan);
      chevMesh.frustumCulled = false;
      this.group.add(chevMesh);
    }
  }

  // ------------------------------------------------------------------
  // 16 Floating Neon Stunt Boost Sky-Rings positioned past key launch ramps
  // ------------------------------------------------------------------
  private buildSkyRings(): void {
    const haloMat = new THREE.MeshBasicMaterial({
      color: 0x24e8ff, transparent: true, opacity: 0.22,
      blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
    });
    const pick = this.ramps.slice(0, 16);
    for (let i = 0; i < pick.length; i++) {
      const rp = pick[i];
      const rx = rp.x + rp.dx * (rp.len + 26);
      const rz = rp.z + rp.dz * (rp.len + 26);
      const ry = rp.h + 3.6;
      const heading = Math.abs(rp.dx) > 0.5 ? Math.PI / 2 : 0;
      const radius = 5.5;

      const g = new THREE.Group();
      g.position.set(rx, ry, rz);
      g.rotation.y = heading;
      const outer = new THREE.Mesh(new THREE.TorusGeometry(radius, 0.28, 10, 28), this.materials.neonGold);
      const inner = new THREE.Mesh(new THREE.TorusGeometry(radius * 0.84, 0.14, 8, 24), this.materials.neonCyan);
      const halo = new THREE.Mesh(new THREE.RingGeometry(radius * 0.62, radius * 0.96, 24), haloMat);
      g.add(outer, inner, halo);
      this.group.add(g);
      this.skyRingGroups.push(g);
      this.skyRings.push({ x: rx, y: ry, z: rz, heading, radius, cooldown: 0, idx: i });
    }
  }

  // ------------------------------------------------------------------
  // Destructible barriers + 16 Collapsible Pursuit Breakers distributed across all 6 districts
  // ------------------------------------------------------------------
  private buildBarriers(): void {
    const geo = new THREE.BoxGeometry(6.4, 1.0, 0.5);
    const COUNT = 72;
    const inst = new THREE.InstancedMesh(geo, this.materials.barrierConcreteMat, COUNT);
    const stripes = new THREE.InstancedMesh(new THREE.BoxGeometry(6.0, 0.16, 0.12), this.materials.neonAmber, COUNT);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(), s = new THREE.Vector3(1, 1, 1);
    const up = new THREE.Vector3(0, 1, 0);

    let placed = 0;
    for (let i = 0; i < this.graph.segments.length && placed < COUNT; i++) {
      const seg = this.graph.segments[i];
      if (seg.isBridge || seg.isTunnel || seg.width < 19 || seg.length < 180) continue;
      if (hash01(seg.id * 71.7 + 13) > 0.25) continue;
      const mid = seg.points[Math.floor(seg.points.length * 0.5)];
      const next = seg.points[Math.min(seg.points.length - 1, Math.floor(seg.points.length * 0.5) + 1)];
      const dx = next.x - mid.x, dz = next.z - mid.z;
      const len = Math.hypot(dx, dz) || 1;
      const rx = dz / len, rz = -dx / len;
      const side = (i & 1) === 0 ? 1 : -1;
      const bx = mid.x + rx * (seg.width * 0.5 - 2.2) * side;
      const bz = mid.z + rz * (seg.width * 0.5 - 2.2) * side;
      if (Math.hypot(bx - this.startPoint.x, bz - this.startPoint.z) < 120) continue;
      const heading = Math.atan2(dx, dz);
      q.setFromAxisAngle(up, heading + Math.PI / 2);
      m4.compose(v.set(bx, 0.5, bz), q, s); inst.setMatrixAt(placed, m4);
      m4.compose(v.set(bx, 1.05, bz), q, s); stripes.setMatrixAt(placed, m4);
      const b: Barrier = { active: true, x: bx, z: bz, heading: heading + Math.PI / 2, idx: placed };
      this.barriers.push(b);
      this.barrierHash.insert(b, 4);
      placed++;
    }
    inst.count = stripes.count = placed;
    inst.instanceMatrix.needsUpdate = stripes.instanceMatrix.needsUpdate = true;
    inst.frustumCulled = stripes.frustumCulled = false;
    this.group.add(inst, stripes);
    (this as any).barrierMeshes = [inst, stripes];

    this.buildBreakers();
  }

  private buildBreakers(): void {
    const COUNT = BREAKER.count;
    const tower = new THREE.InstancedMesh(new THREE.BoxGeometry(2.6, 7.4, 2.6), this.materials.darkSteelMat, COUNT);
    const crown = new THREE.InstancedMesh(new THREE.BoxGeometry(3.5, 0.55, 3.5), this.materials.neonAmber, COUNT);
    const ring = new THREE.InstancedMesh(new THREE.BoxGeometry(3.1, 0.3, 3.1), this.materials.neonGold, COUNT);
    const beaconGeo = new THREE.CylinderGeometry(0.55, 1.35, 42, 8, 1, true);
    beaconGeo.translate(0, 21, 0);
    const beacon = new THREE.InstancedMesh(beaconGeo, new THREE.MeshBasicMaterial({
      color: 0xf0aa3c, transparent: true, opacity: 0.09,
      blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
    }), COUNT);

    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(), s = new THREE.Vector3(1, 1, 1);
    const cands = this.graph.nodes.filter(n => n.neighbors.length >= 3 && n.kind !== 'start' && n.kind !== 'gate' && n.kind !== 'bridge_head');
    const step = Math.max(1, Math.floor(cands.length / COUNT));
    let placed = 0;
    for (let i = 0; i < cands.length && placed < COUNT; i += step) {
      const nd = cands[i];
      const sx = (placed & 1) === 0 ? 1 : -1;
      const sz = (placed & 2) === 0 ? 1 : -1;
      const x = nd.x + sx * 15.5, z = nd.z + sz * 15.5;
      if (isWaterAt(x, z, 4)) continue;
      v.set(x, 3.7, z); m4.compose(v, q, s); tower.setMatrixAt(placed, m4);
      v.set(x, 7.6, z); m4.compose(v, q, s); crown.setMatrixAt(placed, m4);
      v.set(x, 4.6, z); m4.compose(v, q, s); ring.setMatrixAt(placed, m4);
      v.set(x, 0, z);   m4.compose(v, q, s); beacon.setMatrixAt(placed, m4);
      const b: Barrier = { active: true, x, z, heading: 0, idx: placed, breaker: true, fallT: 0, fallDirX: 0, fallDirZ: 1 };
      this.barriers.push(b);
      this.barrierHash.insert(b, 6);
      placed++;
    }
    for (const m of [tower, crown, ring, beacon]) {
      m.count = placed;
      m.instanceMatrix.needsUpdate = true;
      m.frustumCulled = false;
      this.group.add(m);
    }
    (this as any).breakerMeshes = [tower, crown, ring, beacon];
  }

  private buildRepairBays(): void {
    // 12 drive-through repair & nitro bays — 2 per district across the 6x6 km metropolis!
    const anchors: [number, number][] = [
      [-1800, -1440], [-1440, -720], // Neon Downtown
      [0, -360],      [720, 360],    // Financial Core
      [1440, -1080],  [2160, 0],     // East Port Industrial
      [-360, 1440],   [720, 1800],   // Skyway Expressway
      [-1800, 1440],  [-1080, 1800], // Huangpu Waterfront
      [1440, 1440],   [1800, 2160],  // Final Lockdown Zone
    ];
    const N = anchors.length;
    const posts = new THREE.InstancedMesh(new THREE.BoxGeometry(0.9, 6.8, 0.9), this.materials.darkSteelMat, N * 2);
    const bars = new THREE.InstancedMesh(new THREE.BoxGeometry(16.0, 0.55, 1.1), new THREE.MeshBasicMaterial({ color: 0x00ffb2 }), N);
    const padGeo = new THREE.PlaneGeometry(14.0, 13.0); padGeo.rotateX(-Math.PI / 2);
    this.repairPadMesh = new THREE.InstancedMesh(padGeo, new THREE.MeshBasicMaterial({
      color: 0x00ffb2, transparent: true, opacity: 0.24, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
    }), N);
    const beamGeo = new THREE.CylinderGeometry(0.45, 1.15, 32, 8, 1, true); beamGeo.translate(0, 16, 0);
    this.repairBeamMesh = new THREE.InstancedMesh(beamGeo, new THREE.MeshBasicMaterial({
      color: 0x00ffb2, transparent: true, opacity: 0.14, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
    }), N);

    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(), s = new THREE.Vector3(1, 1, 1);
    const up = new THREE.Vector3(0, 1, 0);

    for (let i = 0; i < N; i++) {
      const snapped = this.graph.snap(anchors[i][0], anchors[i][1]);
      const heading = this.graph.roadHeadingAt(snapped.x, snapped.z);
      q.setFromAxisAngle(up, heading);
      const lx = Math.cos(heading), lz = -Math.sin(heading);
      v.set(snapped.x + lx * 7.6, 3.4, snapped.z + lz * 7.6); m4.compose(v, q, s); posts.setMatrixAt(i * 2, m4);
      v.set(snapped.x - lx * 7.6, 3.4, snapped.z - lz * 7.6); m4.compose(v, q, s); posts.setMatrixAt(i * 2 + 1, m4);
      v.set(snapped.x, 6.8, snapped.z); m4.compose(v, q, s); bars.setMatrixAt(i, m4);
      v.set(snapped.x, 0.08, snapped.z); m4.compose(v, q, s); this.repairPadMesh.setMatrixAt(i, m4);
      v.set(snapped.x, 0, snapped.z); m4.compose(v, q, s); this.repairBeamMesh.setMatrixAt(i, m4);
      this.repairBays.push({ x: snapped.x, z: snapped.z, heading, cooldown: 0, idx: i });
    }
    for (const m of [posts, bars, this.repairPadMesh, this.repairBeamMesh]) {
      m.instanceMatrix.needsUpdate = true;
      m.frustumCulled = false;
      this.group.add(m);
    }
  }

  private buildSpeedTraps(): void {
    const cands = this.graph.segments.filter(s => !s.isBridge && !s.isTunnel && s.width >= 23 && s.length >= 260);
    const N = Math.min(SPEED_TRAP.count, cands.length);
    const step = Math.max(1, Math.floor(cands.length / N));
    const posts = new THREE.InstancedMesh(new THREE.BoxGeometry(0.45, 7.6, 0.45), this.materials.darkSteelMat, N * 2);
    this.trapBarMesh = new THREE.InstancedMesh(new THREE.BoxGeometry(27.0, 0.42, 0.45), this.materials.neonCyan, N);
    const stripGeo = new THREE.PlaneGeometry(25.0, 1.5); stripGeo.rotateX(-Math.PI / 2);
    this.trapStripMesh = new THREE.InstancedMesh(stripGeo, new THREE.MeshBasicMaterial({
      color: 0x38d8ff, transparent: true, opacity: 0.26, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
    }), N);

    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(), s = new THREE.Vector3(1, 1, 1);
    const up = new THREE.Vector3(0, 1, 0);

    for (let i = 0; i < N; i++) {
      const seg = cands[(i * step) % cands.length];
      const p0 = seg.points[0], p1 = seg.points[seg.points.length - 1];
      const x = (p0.x + p1.x) * 0.5, z = (p0.z + p1.z) * 0.5;
      const heading = Math.atan2(p1.x - p0.x, p1.z - p0.z);
      q.setFromAxisAngle(up, heading);
      const lx = Math.cos(heading), lz = -Math.sin(heading);
      const off = seg.width * 0.5 + 0.8;
      v.set(x + lx * off, 3.8, z + lz * off); m4.compose(v, q, s); posts.setMatrixAt(i * 2, m4);
      v.set(x - lx * off, 3.8, z - lz * off); m4.compose(v, q, s); posts.setMatrixAt(i * 2 + 1, m4);
      v.set(x, 7.5, z); m4.compose(v, q, s); this.trapBarMesh.setMatrixAt(i, m4);
      v.set(x, 0.08, z); m4.compose(v, q, s); this.trapStripMesh.setMatrixAt(i, m4);
      this.speedTraps.push({ x, z, heading, cooldown: 0, bestKmh: 0, idx: i });
    }
    for (const m of [posts, this.trapBarMesh, this.trapStripMesh]) {
      m.instanceMatrix.needsUpdate = true;
      m.frustumCulled = false;
      this.group.add(m);
    }
  }

  // ------------------------------------------------------------------
  // World Queries (100% compatible with existing Physics, PoliceAI, Director, PlayerCar, Game)
  // ------------------------------------------------------------------
  isCovered(x: number, z: number): boolean {
    for (let i = 0; i < this.coveredZones.length; i++) {
      const c = this.coveredZones[i];
      if (x >= c.minX && x <= c.maxX && z >= c.minZ && z <= c.maxZ) return true;
    }
    return false;
  }

  resolveCircle(x: number, z: number, r: number, out: Contact[]): Contact[] {
    this.streamer.resolveCircle(x, z, r, out);
    return out;
  }

  sampleBarrier(x: number, z: number, r: number): Barrier | null {
    this.barrierHash.query(x, z, r + 3, this.bOut);
    for (let i = 0; i < this.bOut.length; i++) {
      const b = this.bOut[i];
      if (!b.active) continue;
      if (Math.hypot(b.x - x, b.z - z) < r + 2.5) return b;
    }
    return null;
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

  sampleSkyRing(x: number, y: number, z: number): SkyRing | null {
    for (let i = 0; i < this.skyRings.length; i++) {
      const r = this.skyRings[i];
      if (r.cooldown > 0) continue;
      if (Math.hypot(x - r.x, (y + 1.0 - r.y) * 0.85, z - r.z) <= r.radius + 2.2) return r;
    }
    return null;
  }

  groundInfoAt(x: number, z: number, currentY?: number): { h: number; isRamp: boolean } {
    let bestH = this.graph.bridgeElevationAt(x, z, currentY);
    let isRamp = false;

    for (let i = 0; i < this.ramps.length; i++) {
      const rp = this.ramps[i];
      if (x < rp.minX || x > rp.maxX || z < rp.minZ || z > rp.maxZ) continue;
      const dx = x - rp.x, dz = z - rp.z;
      const t = (dx * rp.dx + dz * rp.dz) / rp.len;
      const rh = Math.max(0, Math.min(1, t)) * rp.h;
      if (currentY !== undefined && rh > currentY + 3.2) continue;
      if (rh > bestH) { bestH = rh; isRamp = true; }
    }
    return { h: bestH, isRamp };
  }

  bridgeHeightAt(x: number, z: number, currentY?: number): number {
    return this.graph.bridgeElevationAt(x, z, currentY);
  }

  groundHeightAt(x: number, z: number, currentY?: number): number {
    return this.groundInfoAt(x, z, currentY).h;
  }

  breakBarrier(b: Barrier, dirX = 0, dirZ = 1): void {
    b.active = false;
    const meshes: THREE.InstancedMesh[] | undefined = b.breaker
      ? (this as any).breakerMeshes : (this as any).barrierMeshes;
    if (b.breaker) {
      const len = Math.hypot(dirX, dirZ);
      b.fallDirX = len > 0.01 ? dirX / len : 0;
      b.fallDirZ = len > 0.01 ? dirZ / len : 1;
      b.fallT = 0.001;
      if (meshes && meshes[3]) {
        this.animM4.makeScale(0.0001, 0.0001, 0.0001);
        this.animM4.setPosition(b.x, -50, b.z);
        meshes[3].setMatrixAt(b.idx, this.animM4);
        meshes[3].instanceMatrix.needsUpdate = true;
      }
      return;
    }
    if (meshes) {
      this.animM4.makeScale(0.0001, 0.0001, 0.0001);
      this.animM4.setPosition(b.x, -50, b.z);
      for (const m of meshes) { m.setMatrixAt(b.idx, this.animM4); m.instanceMatrix.needsUpdate = true; }
    }
  }

  reset(): void {
    const barrierMeshes: THREE.InstancedMesh[] | undefined = (this as any).barrierMeshes;
    const breakerMeshes: THREE.InstancedMesh[] | undefined = (this as any).breakerMeshes;
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(), s = new THREE.Vector3(1, 1, 1);
    const up = new THREE.Vector3(0, 1, 0);

    for (const b of this.barriers) {
      if (b.active && !b.fallT) continue;
      b.active = true; b.fallT = 0;
      if (b.breaker && breakerMeshes) {
        q.setFromAxisAngle(up, 0);
        v.set(b.x, 3.7, b.z); m4.compose(v, q, s); breakerMeshes[0].setMatrixAt(b.idx, m4);
        v.set(b.x, 7.6, b.z); m4.compose(v, q, s); breakerMeshes[1].setMatrixAt(b.idx, m4);
        v.set(b.x, 4.6, b.z); m4.compose(v, q, s); breakerMeshes[2].setMatrixAt(b.idx, m4);
        if (breakerMeshes[3]) { v.set(b.x, 0, b.z); m4.compose(v, q, s); breakerMeshes[3].setMatrixAt(b.idx, m4); }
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
        v.set(bay.x, 0.08, bay.z); m4.compose(v, q, s); this.repairPadMesh.setMatrixAt(bay.idx, m4);
        v.set(bay.x, 0, bay.z); m4.compose(v, q, s); this.repairBeamMesh.setMatrixAt(bay.idx, m4);
      }
    }
    if (this.repairPadMesh) this.repairPadMesh.instanceMatrix.needsUpdate = true;
    if (this.repairBeamMesh) this.repairBeamMesh.instanceMatrix.needsUpdate = true;

    for (const tr of this.speedTraps) {
      tr.cooldown = 0; tr.bestKmh = 0;
      if (this.trapStripMesh && this.trapBarMesh) {
        q.setFromAxisAngle(up, tr.heading);
        m4.compose(v.set(tr.x, 0.08, tr.z), q, s); this.trapStripMesh.setMatrixAt(tr.idx, m4);
        m4.compose(v.set(tr.x, 7.5, tr.z), q, s); this.trapBarMesh.setMatrixAt(tr.idx, m4);
      }
    }
    if (this.trapStripMesh) this.trapStripMesh.instanceMatrix.needsUpdate = true;
    if (this.trapBarMesh) this.trapBarMesh.instanceMatrix.needsUpdate = true;

    for (let i = 0; i < this.skyRings.length; i++) {
      this.skyRings[i].cooldown = 0;
      const g = this.skyRingGroups[i];
      if (g) { g.visible = true; g.scale.setScalar(1); }
    }

    if (this.streamer) this.streamer.warmup(this.startPoint.x, this.startPoint.z);
  }

  // ------------------------------------------------------------------
  // Per-frame city update: predictive streaming + sky/fog + animated landmarks + water
  // ------------------------------------------------------------------
  update(
    time: number, dt: number, _reducedFlash: boolean,
    camX = 0, camZ = 0,
    focusX = camX, focusZ = camZ, vx = 0, vz = 0
  ): void {
    // Predictive chunk streaming around player + velocity lookahead
    if (this.streamer) {
      this.streamer.update(focusX, focusZ, vx, vz);
    }

    // Nighttime sky, galaxy, super-moon & smooth per-district atmospheric fog mood
    const curDist = districtIdAt(focusX, focusZ);
    if (this.sceneRef && this.lighting) {
      const fogCol = this.lighting.update(this.sceneRef, time, dt, camX, camZ, curDist);
      this.materials.update(time, fogCol);
    } else if (this.materials) {
      this.materials.update(time);
    }

    // Skyline beacons, landmark holographic rings, rotating lighthouse, sweeping rooftop searchlights & 6 live trains!
    if (this.landmarkAnim.beaconMesh) this.landmarkAnim.beaconMesh.visible = (time % 1.5) < 0.14;
    for (let i = 0; i < this.landmarkAnim.rings.length; i++) {
      this.landmarkAnim.rings[i].rotation.z = time * (i % 2 === 0 ? 0.42 : -0.36);
    }
    if (this.landmarkAnim.lighthouseBeam) {
      this.landmarkAnim.lighthouseBeam.rotation.y = time * 0.55;
    }
    for (let i = 0; i < this.landmarkAnim.searchlights.length; i++) {
      const sl = this.landmarkAnim.searchlights[i];
      sl.rotation.x = Math.sin(time * (0.45 + i * 0.12) + i * 2.1) * 0.34;
      sl.rotation.z = Math.cos(time * (0.38 + i * 0.10) + i * 1.4) * 0.34;
    }
    if (this.trainNetwork) this.trainNetwork.update(time);
    if (this.neoTokyo) this.neoTokyo.update(time, dt, focusX, focusZ);
    if (this.steamMat) this.steamMat.uniforms.uTime.value = time;

    // Floating Stunt Boost Sky-Rings
    for (let i = 0; i < this.skyRings.length; i++) {
      const r = this.skyRings[i];
      const g = this.skyRingGroups[i];
      if (!g) continue;
      if (r.cooldown > 0 && dt > 0) r.cooldown = Math.max(0, r.cooldown - dt);
      if (r.cooldown > 0) {
        g.visible = false;
      } else {
        g.visible = true;
        g.position.y = r.y + Math.sin(time * 2.6 + i * 0.9) * 0.42;
        if (g.children[0]) g.children[0].rotation.z = time * 0.95 + i;
        if (g.children[1]) g.children[1].rotation.z = -time * 1.45 - i;
      }
    }

    // Animate collapsing pursuit breakers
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
            this.animV.x += b.x; this.animV.z += b.z;
            this.animM4.compose(this.animV, this.animQ, this.animS);
            breakerMeshes[part].setMatrixAt(b.idx, this.animM4);
          }
        } else if (b.fallT > 5.5) {
          b.fallT = 0;
          this.animM4.makeScale(0.0001, 0.0001, 0.0001);
          this.animM4.setPosition(b.x, -50, b.z);
          for (let part = 0; part < 3; part++) breakerMeshes[part].setMatrixAt(b.idx, this.animM4);
        }
      }
      if (dirty) for (let part = 0; part < 3; part++) breakerMeshes[part].instanceMatrix.needsUpdate = true;
    }

    // Repair bay cooldowns
    if (this.repairPadMesh && this.repairBeamMesh && dt > 0) {
      let rDirty = false;
      for (let i = 0; i < this.repairBays.length; i++) {
        const bay = this.repairBays[i];
        if (bay.cooldown > 0) {
          bay.cooldown = Math.max(0, bay.cooldown - dt);
          if (bay.cooldown === 0) {
            this.animQ.setFromAxisAngle(this.animAxis.set(0, 1, 0), bay.heading);
            this.animM4.compose(this.animV.set(bay.x, 0.08, bay.z), this.animQ, this.animS);
            this.repairPadMesh.setMatrixAt(bay.idx, this.animM4);
            this.animM4.compose(this.animV.set(bay.x, 0, bay.z), this.animQ, this.animS);
            this.repairBeamMesh.setMatrixAt(bay.idx, this.animM4);
          } else {
            this.animM4.makeScale(0.0001, 0.0001, 0.0001);
            this.animM4.setPosition(bay.x, -50, bay.z);
            this.repairPadMesh.setMatrixAt(bay.idx, this.animM4);
            this.repairBeamMesh.setMatrixAt(bay.idx, this.animM4);
          }
          rDirty = true;
        }
      }
      if (rDirty) {
        this.repairPadMesh.instanceMatrix.needsUpdate = true;
        this.repairBeamMesh.instanceMatrix.needsUpdate = true;
      }
      (this.repairPadMesh.material as THREE.MeshBasicMaterial).opacity = 0.18 + 0.09 * Math.sin(time * 4.5);
    }

    // Speed trap cooldowns
    if (this.trapStripMesh && dt > 0) {
      let tDirty = false;
      for (let i = 0; i < this.speedTraps.length; i++) {
        const tr = this.speedTraps[i];
        if (tr.cooldown > 0) {
          tr.cooldown = Math.max(0, tr.cooldown - dt);
          this.animQ.setFromAxisAngle(this.animAxis.set(0, 1, 0), tr.heading);
          if (tr.cooldown === 0) {
            this.animM4.compose(this.animV.set(tr.x, 0.08, tr.z), this.animQ, this.animS);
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

    // Living high-altitude cyberpunk aerial traffic streams gliding between skyscrapers!
    if (this.aerialMesh && dt > 0) {
      const m4 = this.animM4, q = this.animQ, v = this.animV, sc = this.animS;
      const up = this.animAxis.set(0, 1, 0);
      for (let i = 0; i < this.aerialPods.length; i++) {
        const pod = this.aerialPods[i];
        if (pod.alongX) {
          pod.x += pod.dir * pod.speed * dt;
          if (pod.x > 2700) pod.x = -2700;
          else if (pod.x < -2700) pod.x = 2700;
          q.setFromAxisAngle(up, Math.PI * 0.5);
        } else {
          pod.z += pod.dir * pod.speed * dt;
          if (pod.z > 2700) pod.z = -2700;
          else if (pod.z < -2700) pod.z = 2700;
          q.setFromAxisAngle(up, 0);
        }
        m4.compose(v.set(pod.x, pod.y, pod.z), q, sc);
        this.aerialMesh.setMatrixAt(i, m4);
      }
      this.aerialMesh.instanceMatrix.needsUpdate = true;
    }

    // Living overhead elevated expressway traffic (headlights + crimson taillights cruising 16.5m above the avenues!)
    if (this.skywayTrafficMesh && dt > 0) {
      const m4 = this.animM4, q = this.animQ.identity(), v = this.animV, sc = this.animS;
      for (let i = 0; i < this.skywayCars.length; i++) {
        const car = this.skywayCars[i];
        car.x += car.dir * car.speed * dt;
        if (car.x > car.maxX) car.x = car.minX;
        else if (car.x < car.minX) car.x = car.maxX;
        m4.compose(v.set(car.x, car.y, car.z), q, sc);
        this.skywayTrafficMesh.setMatrixAt(i, m4);
      }
      this.skywayTrafficMesh.instanceMatrix.needsUpdate = true;
    }
  }

  getStats(): CityStats {
    return {
      cityWidthKm: +(EXTENT * 2 / 1000).toFixed(2),
      cityDepthKm: +(EXTENT * 2 / 1000).toFixed(2),
      totalRoadKm: +(this.graph.totalRoadLengthMeters / 1000).toFixed(2),
      segmentCount: this.graph.segments.length,
      nodeCount: this.graph.nodes.length,
      intersectionCount: this.graph.getIntersectionCount(),
      districtCount: Object.keys(DISTRICTS).length,
      totalChunks: this.streamer ? this.streamer.totalChunks : 0,
      activeVisualChunks: this.streamer ? this.streamer.getActiveVisualCount() : 0,
      activeCollisionChunks: this.streamer ? this.streamer.getActiveCollisionCount() : 0,
      cachedColliders: this.streamer ? this.streamer.getTotalCachedColliders() : 0,
      pendingChunkBuilds: this.streamer ? this.streamer.getPendingCount() : 0,
      disposedChunks: this.streamer ? this.streamer.disposedCount : 0,
    };
  }

  // Curated driving camera viewpoints across all 6 districts + full dev map for QA/screenshot verification
  getDistrictViewpoints(): { name: string; x: number; z: number; heading: number; nitro?: boolean; devMap?: boolean }[] {
    return [
      { name: '01_gps_wet_downtown',     x: -1800, z: -2110, heading: 0, nitro: false },
      { name: '02_cable_stayed_bridge',  x: -940,  z: 0,     heading: Math.PI / 2, nitro: false },
      { name: '03_expressway_flyover',   x: -140,  z: 1700,  heading: 0.65, nitro: true },
      { name: '04_ocean_sandy_beach',    x: -2520, z: -480,  heading: -0.45, nitro: false },
      { name: '05_lockdown_escape_gate', x: 2160,  z: 2065,  heading: 0, nitro: false },
      { name: '06_dev_full_city_gps',    x: -1800, z: -2110, heading: 0, devMap: true },
    ];
  }
}

void rand;
