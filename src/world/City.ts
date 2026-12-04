// Procedural neon city: ground, roads, buildings, tunnels, ramps, barriers,
// elevated expressway visuals, sky, environment reflections, world collisions.

import * as THREE from 'three';
import {
  PITCH, LINES_HALF, EXTENT, WALL, ROAD_HALF,
} from '../core/Config';
import { rand, randInt, hash01 } from '../utils/math';
import { SpatialHash } from '../utils/SpatialHash';
import { RoadGraph } from './RoadGraph';
import type { Aabb, RampDef, Barrier } from '../types';

interface Contact { nx: number; nz: number; pen: number; }

export class City {
  group = new THREE.Group();
  graph: RoadGraph = new RoadGraph();

  ramps: RampDef[] = [];
  barriers: Barrier[] = [];
  private staticHash: SpatialHash<{ x: number; z: number; aabb: Aabb }>;
  private barrierHash: SpatialHash<Barrier>;
  private buildings: { x: number; z: number; w: number; d: number; h: number }[] = [];

  // animated bits
  private billboardMats: THREE.MeshBasicMaterial[] = [];
  private archMats: THREE.MeshBasicMaterial[] = [];
  private sunMat!: THREE.MeshBasicMaterial;
  private tunnelLights: THREE.PointLight[] = [];
  private rainMat!: THREE.ShaderMaterial;
  private rainMesh!: THREE.LineSegments;

  constructor() {
    this.staticHash = new SpatialHash(48);
    this.barrierHash = new SpatialHash(24);
  }

  // ------------------------------------------------------------------
  build(scene: THREE.Scene, renderer: THREE.WebGLRenderer): void {
    scene.add(this.group);

    this.buildEnvironment(scene, renderer);
    this.buildSky();
    this.buildGround();
    this.buildRoadMarkings();
    this.buildBuildings();
    this.buildPerimeter();
    this.buildTunnels();
    this.buildExpressway();
    this.buildArches();
    this.buildRamps();
    this.buildBarriers();
    this.buildRain();
  }

  // ------------------------------------------------------------------
  private buildEnvironment(scene: THREE.Scene, renderer: THREE.WebGLRenderer): void {
    // synthetic neon environment for reflections (what "wet" asphalt mirrors)
    const env = new THREE.Scene();
    const geo = new THREE.PlaneGeometry(40, 8);
    const mk = (color: number, x: number, y: number, z: number, ry: number, s: number) => {
      const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color }));
      m.position.set(x, y, z); m.rotation.y = ry; m.scale.setScalar(s);
      env.add(m);
    };
    // magenta sun disc (low, behind)
    const sun = new THREE.Mesh(new THREE.CircleGeometry(26, 32), new THREE.MeshBasicMaterial({ color: 0xff3bd6 }));
    sun.position.set(0, 26, -120);
    env.add(sun);
    // neon strips at varied heights / angles (rich wet-street reflections)
    mk(0x00e0f0, 0, 34, -90, 0, 3.2);
    mk(0x00e0f0, -60, 18, -40, 0.6, 2.6);
    mk(0xff2bd6, 55, 22, -20, -0.8, 2.4);
    mk(0xb44cff, -45, 14, 60, Math.PI / 2, 2.2);
    mk(0x2bd6ff, 45, 10, 70, -Math.PI / 2, 2.0);
    mk(0x30003a, -45, 20, 0, Math.PI / 2, 2.5);
    mk(0x1a0a06, 45, 12, 0, -Math.PI / 2, 2);
    mk(0x00080c, 0, -20, 40, Math.PI, 4);
    mk(0x0a2830, 0, 4, 110, Math.PI, 5);
    const pmrem = new THREE.PMREMGenerator(renderer);
    const tex = pmrem.fromScene(env, 0.04).texture;
    scene.environment = tex;
    pmrem.dispose();
  }

  private buildSky(): void {
    const sky = new THREE.Mesh(
      new THREE.SphereGeometry(1700, 24, 16),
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
          void main() {
            float h = vDir.y;
            vec3 top = vec3(0.006, 0.008, 0.018);
            vec3 mid = vec3(0.030, 0.026, 0.060);
            vec3 col = mix(mid, top, smoothstep(0.02, 0.55, h));
            // horizon glow bands
            float band = exp(-pow((h - 0.015) * 14.0, 2.0));
            float side = smoothstep(-1.0, 1.0, vDir.x);
            col += vec3(0.16, 0.02, 0.13) * band * (1.0 - side * 0.7);
            col += vec3(0.01, 0.10, 0.13) * band * side;
            if (h < 0.0) col = vec3(0.008, 0.010, 0.016);
            gl_FragColor = vec4(col, 1.0);
          }`,
      })
    );
    sky.frustumCulled = false;
    this.group.add(sky);

    // retro sun ring, low on the horizon
    this.sunMat = new THREE.MeshBasicMaterial({ color: 0xff2bd6, fog: false, transparent: true, opacity: 0.85 });
    const sun = new THREE.Group();
    const ring = new THREE.Mesh(new THREE.RingGeometry(120, 132, 64), this.sunMat);
    const disc = new THREE.Mesh(
      new THREE.CircleGeometry(118, 48),
      new THREE.MeshBasicMaterial({ color: 0x550a48, fog: false, transparent: true, opacity: 0.55 })
    );
    sun.add(ring, disc);
    sun.position.set(-260, 110, -1400);
    sun.lookAt(0, 60, 0);
    this.group.add(sun);

    // stars
    const n = 700;
    const pos = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const a = rand(0, Math.PI * 2);
      const y = rand(0.25, 0.95);
      const rr = Math.sqrt(1 - y * y);
      pos[i * 3] = Math.cos(a) * rr * 1600;
      pos[i * 3 + 1] = y * 1600;
      pos[i * 3 + 2] = Math.sin(a) * rr * 1600;
    }
    const sg = new THREE.BufferGeometry();
    sg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const stars = new THREE.Points(sg, new THREE.PointsMaterial({
      color: 0x9fd8ff, size: 1.6, sizeAttenuation: false, fog: false, transparent: true, opacity: 0.8,
    }));
    stars.frustumCulled = false;
    this.group.add(stars);
  }

  private buildGround(): void {
    // wet reflective asphalt: mirror-ish metalness catches the neon env
    const g = new THREE.Mesh(
      new THREE.PlaneGeometry(WALL * 2 + 40, WALL * 2 + 40),
      new THREE.MeshStandardMaterial({
        color: 0x0d1119, metalness: 0.8, roughness: 0.16, envMapIntensity: 1.25,
      })
    );
    g.rotation.x = -Math.PI / 2;
    g.receiveShadow = false;
    this.group.add(g);
  }

  // ------------------------------------------------------------------
  private buildRoadMarkings(): void {
    const pos: number[] = [];
    const col: number[] = [];
    const CYAN = [0.0, 1.0, 1.0];
    const CYAN_DIM = [0.05, 0.38, 0.45];
    const MAG = [1.0, 0.17, 0.84];
    const MAG_DIM = [0.55, 0.10, 0.48];
    const WHITE = [0.6, 0.75, 0.8];

    const quad = (x: number, z: number, w: number, l: number, c: number[], alongX: boolean) => {
      const hw = alongX ? l / 2 : w / 2;
      const hl = alongX ? w / 2 : l / 2;
      const y = 0.045;
      // two triangles, CCW viewed from above
      pos.push(
        x - hw, y, z - hl, x + hw, y, z - hl, x + hw, y, z + hl,
        x - hw, y, z - hl, x + hw, y, z + hl, x - hw, y, z + hl,
      );
      for (let i = 0; i < 6; i++) col.push(c[0], c[1], c[2]);
    };

    const segLen = PITCH - ROAD_HALF * 2 - 2; // clear of intersections
    for (let k = -LINES_HALF; k <= LINES_HALF; k++) {
      for (let m = -LINES_HALF; m < LINES_HALF; m++) {
        const cz = (m + 0.5) * PITCH;
        // horizontal road (along x) at z = k*PITCH: dashed center line
        for (let d = -3; d <= 3; d++) {
          quad(k * PITCH + d * 9.5, cz, 0.55, 4.2, CYAN, true);
        }
        quad(k * PITCH, cz + ROAD_HALF - 0.7, 0.38, segLen, MAG_DIM, true);
        quad(k * PITCH, cz - ROAD_HALF + 0.7, 0.38, segLen, MAG_DIM, true);
        // vertical road (along z) at x = k*PITCH
        for (let d = -3; d <= 3; d++) {
          quad(k * PITCH, cz + d * 9.5, 0.55, 4.2, CYAN, false);
        }
        quad(k * PITCH + ROAD_HALF - 0.7, cz, 0.38, segLen, MAG_DIM, false);
        quad(k * PITCH - ROAD_HALF + 0.7, cz, 0.38, segLen, MAG_DIM, false);
        // crosswalk ticks at intersection approaches (dim)
        for (let t = -2; t <= 2; t++) {
          quad(k * PITCH + t * 2.4, cz + ROAD_HALF + 1.6, 0.7, 2.6, CYAN_DIM, true);
          quad(k * PITCH + t * 2.4, cz - ROAD_HALF - 1.6, 0.7, 2.6, CYAN_DIM, true);
          quad(k * PITCH + ROAD_HALF + 1.6, cz + t * 2.4, 2.6, 0.7, CYAN_DIM, false);
          quad(k * PITCH - ROAD_HALF - 1.6, cz + t * 2.4, 2.6, 0.7, CYAN_DIM, false);
        }
      }
    }
    // intersection corner plates
    for (let k = -LINES_HALF; k <= LINES_HALF; k++) {
      for (let m = -LINES_HALF; m <= LINES_HALF; m++) {
        const x = k * PITCH, z = m * PITCH;
        quad(x, z, ROAD_HALF * 2 + 3, ROAD_HALF * 2 + 3, [0.008, 0.02, 0.028], true);
      }
    }
    // white lane arrows on a few center dashes for flavor
    for (let i = 0; i < 140; i++) {
      const k = randInt(-LINES_HALF, LINES_HALF);
      const m = randInt(-LINES_HALF, LINES_HALF - 1);
      const alongX = Math.random() < 0.5;
      if (alongX) quad(k * PITCH, (m + 0.5) * PITCH, 0.55, 5, WHITE, true);
      else quad((m + 0.5) * PITCH, k * PITCH, 5, 0.55, WHITE, false);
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
  }

  private buildBuildings(): void {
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
        const distC = Math.hypot(bx, bz);
        // district: 0 downtown, 1 midtown, 2 outskirts
        const district = distC < 300 ? 0 : distC < 620 ? 1 : 2;
        // leave some blocks open (plazas / parking) and reserve ramp pockets
        const open = hash01(k * 57 + m * 131 + 7) < 0.07;
        if (open) continue;

        const maxHalf = (PITCH - ROAD_HALF * 2) / 2 - 3; // ~30
        if (hash01(k * 31 + m * 17 + 3) < 0.62) {
          // single tower
          const w = rand(20, maxHalf * 2 - 6);
          const d = rand(20, maxHalf * 2 - 6);
          const h = district === 0 ? rand(42, 128) : district === 1 ? rand(24, 62) : rand(12, 34);
          defs.push({ x: bx, z: bz, w, d, h, district });
        } else {
          // two to four mid-rises with alley gaps (dangerous shortcuts)
          const quads: [number, number][] = [[-1, -1], [1, -1], [-1, 1], [1, 1]];
          const cnt = randInt(2, 4);
          for (let i = 0; i < cnt; i++) {
            const [qx, qz] = quads[i];
            const w = rand(11, 22), d = rand(11, 22);
            const h = district === 0 ? rand(22, 66) : district === 1 ? rand(16, 44) : rand(10, 26);
            const cx = bx + qx * (w / 2 + rand(4, 10));
            const cz = bz + qz * (d / 2 + rand(4, 10));
            defs.push({ x: cx, z: cz, w, d, h, district });
          }
        }
      }
    }

    // limit for safety
    while (defs.length > 1400) defs.splice(Math.floor(Math.random() * defs.length), 1);

    // instanced boxes
    const boxGeo = new THREE.BoxGeometry(1, 1, 1);
    const boxMat = new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 0.55, roughness: 0.42, envMapIntensity: 0.35 });
    const inst = new THREE.InstancedMesh(boxGeo, boxMat, defs.length);
    inst.frustumCulled = false;

    // neon edges as one LineSegments
    const edgePos: number[] = [];
    const edgeCol: number[] = [];

    // window stripes instanced
    const winGeo = new THREE.PlaneGeometry(1, 1);
    const winMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const winDefs: { x: number; y: number; z: number; w: number; ry: number; c: THREE.Color }[] = [];

    for (let i = 0; i < defs.length; i++) {
      const b = defs[i];
      this.addBuildingBox(b.x, b.z, b.w, b.d, b.h, b.district);
      tmpP.set(b.x, b.h / 2, b.z);
      tmpS.set(b.w, b.h, b.d);
      tmpQ.identity();
      tmpMat4.compose(tmpP, tmpQ, tmpS);
      inst.setMatrixAt(i, tmpMat4);
      const shade = 0.5 + hash01(i * 3.7) * 0.5;
      if (b.district === 0) tmpC.setRGB(0.030 * shade, 0.040 * shade, 0.070 * shade);
      else if (b.district === 1) tmpC.setRGB(0.036 * shade, 0.030 * shade, 0.060 * shade);
      else tmpC.setRGB(0.040 * shade, 0.036 * shade, 0.052 * shade);
      inst.setColorAt(i, tmpC);

      // edges
      const hw = b.w / 2, hd = b.d / 2, hh = b.h / 2;
      const x0 = b.x - hw, x1 = b.x + hw, z0 = b.z - hd, z1 = b.z + hd, y0 = 0, y1 = b.h;
      const E: [number, number, number, number, number, number][] = [
        [x0, y0, z0, x1, y0, z0], [x1, y0, z0, x1, y0, z1], [x1, y0, z1, x0, y0, z1], [x0, y0, z1, x0, y0, z0],
        [x0, y1, z0, x1, y1, z0], [x1, y1, z0, x1, y1, z1], [x1, y1, z1, x0, y1, z1], [x0, y1, z1, x0, y1, z0],
        [x0, y0, z0, x0, y1, z0], [x1, y0, z0, x1, y1, z0], [x1, y0, z1, x1, y1, z1], [x0, y0, z1, x0, y1, z1],
      ];
      let r: number, g: number, bl: number;
      const inten = (0.35 + hash01(i * 9.1) * 0.65) * (b.district === 0 ? 0.9 : b.district === 1 ? 0.6 : 0.35);
      if (b.district === 0) { r = 0.0 * inten; g = 0.9 * inten; bl = 1.0 * inten; }
      else if (b.district === 1) { r = 0.62 * inten; g = 0.22 * inten; bl = 1.0 * inten; }
      else { r = 0.14 * inten; g = 0.34 * inten; bl = 1.0 * inten; }
      for (const e of E) {
        edgePos.push(e[0], e[1], e[2], e[3], e[4], e[5]);
        for (let v = 0; v < 2; v++) edgeCol.push(r, g, bl);
      }

      // window stripes on tall buildings
      if (b.h > 26 && hash01(i * 5.3) < 0.55) {
        const floors = Math.floor((b.h - 10) / 5);
        const faces: { ry: number; ox: number; oz: number }[] = [
          { ry: 0, ox: 0, oz: b.d / 2 + 0.14 },
          { ry: Math.PI, ox: 0, oz: -b.d / 2 - 0.14 },
          { ry: Math.PI / 2, ox: b.w / 2 + 0.14, oz: 0 },
          { ry: -Math.PI / 2, ox: -b.w / 2 - 0.14, oz: 0 },
        ];
        const f = faces[randInt(0, 3)];
        for (let fl = 0; fl < floors; fl++) {
          if (hash01(i * 13.7 + fl) < 0.42) continue;
          const y = 8 + fl * 5;
          const wLen = Math.min(b.w, b.d) * rand(0.4, 0.8);
          const lit = hash01(i * 7.9 + fl * 2.1);
          const c = lit < 0.55 ? new THREE.Color(0.05, 0.28, 0.34)
            : lit < 0.85 ? new THREE.Color(0.22, 0.07, 0.26)
            : new THREE.Color(0.30, 0.24, 0.06);
          winDefs.push({ x: b.x + f.ox, y, z: b.z + f.oz, w: wLen, ry: f.ry, c });
        }
      }
    }
    inst.instanceMatrix.needsUpdate = true;
    this.group.add(inst);

    const edgeGeo = new THREE.BufferGeometry();
    edgeGeo.setAttribute('position', new THREE.Float32BufferAttribute(edgePos, 3));
    edgeGeo.setAttribute('color', new THREE.Float32BufferAttribute(edgeCol, 3));
    const edges = new THREE.LineSegments(edgeGeo, new THREE.LineBasicMaterial({ vertexColors: true }));
    edges.frustumCulled = false;
    this.group.add(edges);

    const winInst = new THREE.InstancedMesh(winGeo, winMat, winDefs.length);
    for (let i = 0; i < winDefs.length; i++) {
      const w = winDefs[i];
      tmpP.set(w.x, w.y, w.z);
      tmpQ.setFromAxisAngle(new THREE.Vector3(0, 1, 0), w.ry);
      tmpS.set(w.w, 0.5, 1);
      tmpMat4.compose(tmpP, tmpQ, tmpS);
      winInst.setMatrixAt(i, tmpMat4);
      winInst.setColorAt(i, w.c);
    }
    winInst.instanceMatrix.needsUpdate = true;
    winInst.frustumCulled = false;
    this.group.add(winInst);

    // billboards with canvas text
    this.buildBillboards(defs);
  }

  private buildBillboards(defs: { x: number; z: number; w: number; d: number; h: number }[]): void {
    const texts = ['NO ESCAPE', 'HEAT INFINITY', 'RUN.', 'SECTOR 7', 'NO WAY OUT', 'DRIVE OR DIE'];
    const colors = ['#00f0ff', '#ff2bd6', '#ffb02b', '#b44cff'];
    const textures: THREE.CanvasTexture[] = [];
    for (let i = 0; i < texts.length; i++) {
      const c = document.createElement('canvas');
      c.width = 512; c.height = 128;
      const g = c.getContext('2d')!;
      g.fillStyle = '#030408';
      g.fillRect(0, 0, 512, 128);
      g.strokeStyle = colors[i % colors.length];
      g.lineWidth = 6;
      g.strokeRect(4, 4, 504, 120);
      g.font = '900 64px Orbitron, Arial Black, sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillStyle = colors[i % colors.length];
      g.shadowColor = colors[i % colors.length];
      g.shadowBlur = 24;
      g.fillText(texts[i], 256, 66);
      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      textures.push(tex);
    }

    // pick tall buildings near center, attach billboards
    const tall = defs.filter(d => d.h > 40).sort(() => Math.random() - 0.5).slice(0, 18);
    tall.forEach((b, i) => {
      const mat = new THREE.MeshBasicMaterial({ map: textures[i % textures.length], transparent: true, opacity: 0.95 });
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
  private buildPerimeter(): void {
    const H = 14;
    const mat = new THREE.MeshStandardMaterial({ color: 0x05070d, metalness: 0.6, roughness: 0.5 });
    const glowMat = new THREE.MeshBasicMaterial({ color: 0xff2b4a });
    const mkWall = (x: number, z: number, w: number, d: number) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, H, d), mat);
      m.position.set(x, H / 2, z);
      this.group.add(m);
      const strip = new THREE.Mesh(new THREE.BoxGeometry(w === 6 ? 0.2 : w, 0.28, d === 6 ? 0.2 : d), glowMat);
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
    // two tunnel segments on horizontal roads
    const defs = [
      { x: 2.5 * PITCH, z: -5 * PITCH },
      { x: -6.5 * PITCH, z: 7 * PITCH },
    ];
    const wallMat = new THREE.MeshStandardMaterial({ color: 0x04060b, metalness: 0.7, roughness: 0.4 });
    const stripMat = new THREE.MeshBasicMaterial({ color: 0x00c8ff });
    for (const d of defs) {
      const L = PITCH, W = 21, H = 8;
      // side walls
      for (const s of [-1, 1]) {
        const wall = new THREE.Mesh(new THREE.BoxGeometry(L, H, 1.6), wallMat);
        wall.position.set(d.x, H / 2, d.z + s * (W / 2));
        this.group.add(wall);
        this.staticHash.insert({
          x: wall.position.x, z: wall.position.z,
          aabb: { minX: d.x - L / 2, maxX: d.x + L / 2, minZ: d.z + s * W / 2 - 0.8, maxZ: d.z + s * W / 2 + 0.8 },
        }, L / 2);
        const strip = new THREE.Mesh(new THREE.BoxGeometry(L * 0.92, 0.22, 0.12), stripMat);
        strip.position.set(d.x, 4.6, d.z + s * (W / 2 - 0.9));
        this.group.add(strip);
      }
      // roof
      const roof = new THREE.Mesh(new THREE.BoxGeometry(L, 1.4, W + 2), wallMat);
      roof.position.set(d.x, H + 0.7, d.z);
      this.group.add(roof);
      // portal frames
      for (const s of [-1, 1]) {
        const frame = new THREE.Mesh(new THREE.BoxGeometry(1.2, H + 2, W + 2), new THREE.MeshStandardMaterial({ color: 0x070a12, metalness: 0.6, roughness: 0.5 }));
        frame.position.set(d.x + s * (L / 2), (H + 2) / 2, d.z);
        this.group.add(frame);
        const glow = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.3, W), new THREE.MeshBasicMaterial({ color: s < 0 ? 0xff2b4a : 0x00f0ff }));
        glow.position.set(d.x + s * (L / 2 + 0.1), H, d.z);
        this.group.add(glow);
      }
      // interior lights
      for (const s of [-0.3, 0.3]) {
        const light = new THREE.PointLight(0x00b8e0, 40, 46, 1.8);
        light.position.set(d.x + s * L, 5.6, d.z);
        this.group.add(light);
        this.tunnelLights.push(light);
      }
    }
  }

  // ------------------------------------------------------------------
  private buildExpressway(): void {
    const z = 7 * PITCH;
    const deckMat = new THREE.MeshStandardMaterial({ color: 0x05070d, metalness: 0.65, roughness: 0.45 });
    const magenta = new THREE.MeshBasicMaterial({ color: 0xff2bd6 });
    const deck = new THREE.Mesh(new THREE.BoxGeometry(840, 1.6, 18), deckMat);
    deck.position.set(0, 10.2, z);
    this.group.add(deck);
    for (const s of [-1, 1]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(840, 0.25, 0.22), magenta);
      rail.position.set(0, 11.1, z + s * 9);
      this.group.add(rail);
    }
    const pillarMat = new THREE.MeshStandardMaterial({ color: 0x04060b, metalness: 0.5, roughness: 0.6 });
    for (let x = -400; x <= 400; x += 56) {
      for (const s of [-1, 1]) {
        const p = new THREE.Mesh(new THREE.BoxGeometry(2.4, 10.2, 2.4), pillarMat);
        p.position.set(x, 5.1, z + s * 10.6);
        this.group.add(p);
        this.staticHash.insert({ x, z: z + s * 10.6, aabb: { minX: x - 1.4, maxX: x + 1.4, minZ: z + s * 10.6 - 1.4, maxZ: z + s * 10.6 + 1.4 } }, 3);
      }
    }
    // neon underglow strips on pillars
    const under = new THREE.MeshBasicMaterial({ color: 0x00f0ff });
    for (let x = -400; x <= 400; x += 112) {
      const s = new THREE.Mesh(new THREE.BoxGeometry(0.3, 3, 0.3), under);
      s.position.set(x, 8.6, z);
      this.group.add(s);
    }
  }

  private buildArches(): void {
    const cyan = new THREE.MeshBasicMaterial({ color: 0x00f0ff });
    const magenta = new THREE.MeshBasicMaterial({ color: 0xff2bd6 });
    const postMat = new THREE.MeshStandardMaterial({ color: 0x05070d, metalness: 0.6, roughness: 0.5 });
    const spots: [number, number][] = [];
    for (let i = 0; i < 9; i++) {
      const k = randInt(-LINES_HALF + 2, LINES_HALF - 2);
      const m = randInt(-LINES_HALF + 2, LINES_HALF - 2);
      spots.push([k * PITCH, m * PITCH]);
    }
    for (let i = 0; i < spots.length; i++) {
      const [x, z] = spots[i];
      const alongX = i % 2 === 0;
      const mat = i % 3 === 0 ? magenta : cyan;
      this.archMats.push(mat);
      const off = ROAD_HALF + 2.4;
      const mkPost = (px: number, pz: number) => {
        const post = new THREE.Mesh(new THREE.BoxGeometry(1.1, 9, 1.1), postMat);
        post.position.set(px, 4.5, pz);
        this.group.add(post);
        this.staticHash.insert({ x: px, z: pz, aabb: { minX: px - 0.8, maxX: px + 0.8, minZ: pz - 0.8, maxZ: pz + 0.8 } }, 2);
        const tip = new THREE.Mesh(new THREE.BoxGeometry(0.4, 1.4, 0.4), mat);
        tip.position.set(px, 9.4, pz);
        this.group.add(tip);
      };
      const beamLen = off * 2 + 1;
      if (alongX) {
        mkPost(x, z - off); mkPost(x, z + off);
        const beam = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.5, beamLen), mat);
        beam.position.set(x, 9.2, z);
        this.group.add(beam);
      } else {
        mkPost(x - off, z); mkPost(x + off, z);
        const beam = new THREE.Mesh(new THREE.BoxGeometry(beamLen, 0.5, 0.5), mat);
        beam.position.set(x, 9.2, z);
        this.group.add(beam);
      }
    }
  }

  // ------------------------------------------------------------------
  private buildRamps(): void {
    // ramps placed on straight road segments, aligned with the road
    const rampMat = new THREE.MeshStandardMaterial({ color: 0x0a0e18, metalness: 0.7, roughness: 0.35, envMapIntensity: 0.6 });
    const edgeMat = new THREE.MeshBasicMaterial({ color: 0xffb02b });
    const usedSegs = new Set<string>();
    for (let i = 0; i < 12; i++) {
      const alongX = i % 2 === 0;
      const k = randInt(-LINES_HALF, LINES_HALF);
      const m = randInt(-LINES_HALF, LINES_HALF - 1);
      const key = `${alongX ? 'x' : 'z'}${k}_${m}`;
      if (usedSegs.has(key)) continue;
      usedSegs.add(key);
      const t = rand(0.3, 0.7);
      const len = 17, w = 7.5, h = 3.0;
      let cx: number, cz: number, dirX: number, dirZ: number;
      if (alongX) {
        cx = (m + t) * PITCH; cz = k * PITCH; dirX = 1; dirZ = 0;
      } else {
        cx = k * PITCH; cz = (m + t) * PITCH; dirX = 0; dirZ = 1;
      }
      const startX = cx - dirX * len / 2, startZ = cz - dirZ * len / 2;
      const def: RampDef = {
        x: startX, z: startZ, dx: dirX, dz: dirZ, len, w, h,
        minX: Math.min(startX, startX + dirX * len) - w / 2 * Math.abs(dirZ) - (dirX ? 0 : w / 2) * 0,
        maxX: 0, minZ: 0, maxZ: 0,
      };
      // axis-aligned AABB of the ramp footprint
      const ex = startX + dirX * len, ez = startZ + dirZ * len;
      def.minX = Math.min(startX, ex) - (dirX ? 0 : w / 2);
      def.maxX = Math.max(startX, ex) + (dirX ? 0 : w / 2);
      def.minZ = Math.min(startZ, ez) - (dirZ ? 0 : w / 2);
      def.maxZ = Math.max(startZ, ez) + (dirZ ? 0 : w / 2);
      this.ramps.push(def);

      // mesh: wedge prism
      const geo = new THREE.BufferGeometry();
      const hw = w / 2;
      // local space: x along dir, z across, start at x=0
      const v: number[] = [];
      const push = (px: number, py: number, pz: number) => v.push(
        startX + dirX * px + dirZ * pz, py, startZ + dirZ * px + dirX * -pz
      );
      // top slope quad (from (0,0) to (len,h))
      push(0, 0, -hw); push(0, 0, hw); push(len, h, hw);
      push(0, 0, -hw); push(len, h, hw); push(len, h, -hw);
      // back quad (vertical at end)
      push(len, 0, hw); push(len, 0, -hw); push(len, h, -hw);
      push(len, 0, hw); push(len, h, -hw); push(len, h, hw);
      // sides
      push(0, 0, -hw); push(len, 0, -hw); push(len, h, -hw);
      push(0, 0, -hw); push(len, h, -hw); push(0, 0, -hw);
      push(0, 0, hw); push(len, h, hw); push(len, 0, hw);
      push(0, 0, hw); push(len, h, hw); push(0, 0, hw);
      geo.setAttribute('position', new THREE.Float32BufferAttribute(v, 3));
      geo.computeVertexNormals();
      const mesh = new THREE.Mesh(geo, rampMat);
      this.group.add(mesh);
      // glow edge along the top
      const edge = new THREE.Mesh(new THREE.BoxGeometry(dirX ? len : 0.24, 0.16, dirX ? 0.24 : len), edgeMat);
      edge.position.set(cx + dirX * len / 2, h + 0.06, cz + dirZ * len / 2);
      this.group.add(edge);
    }
  }

  // ------------------------------------------------------------------
  private buildBarriers(): void {
    const geo = new THREE.BoxGeometry(6.4, 1.0, 0.5);
    const mat = new THREE.MeshStandardMaterial({ color: 0x141824, metalness: 0.4, roughness: 0.5, emissive: 0x2a1c00, emissiveIntensity: 0.7 });
    const stripeMat = new THREE.MeshBasicMaterial({ color: 0xffb02b });
    const COUNT = 72;
    const inst = new THREE.InstancedMesh(geo, mat, COUNT);
    const stripes = new THREE.InstancedMesh(new THREE.BoxGeometry(6.0, 0.16, 0.12), stripeMat, COUNT);
    const m4 = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const v = new THREE.Vector3();
    const s = new THREE.Vector3(1, 1, 1);

    for (let i = 0; i < COUNT; i++) {
      const alongX = i % 2 === 0;
      const k = randInt(-LINES_HALF, LINES_HALF);
      const m = randInt(-LINES_HALF, LINES_HALF - 1);
      const t = rand(0.35, 0.75);
      const side = Math.random() < 0.5 ? 1 : -1;
      let x: number, z: number, heading: number;
      if (alongX) { x = (m + t) * PITCH; z = k * PITCH + side * (ROAD_HALF - 1.2); heading = Math.PI / 2; }
      else { x = k * PITCH + side * (ROAD_HALF - 1.2); z = (m + t) * PITCH; heading = 0; }
      q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), heading);
      v.set(x, 0.5, z);
      m4.compose(v, q, s);
      inst.setMatrixAt(i, m4);
      v.set(x, 1.05, z);
      m4.compose(v, q, s);
      stripes.setMatrixAt(i, m4);
      this.barriers.push({ active: true, x, z, heading, idx: i });
      this.barrierHash.insert(this.barriers[i], 4);
    }
    inst.instanceMatrix.needsUpdate = true;
    stripes.instanceMatrix.needsUpdate = true;
    inst.frustumCulled = false;
    stripes.frustumCulled = false;
    this.group.add(inst, stripes);
    (this as any).barrierMeshes = [inst, stripes];
  }

  breakBarrier(b: Barrier): void {
    b.active = false;
    const meshes: THREE.InstancedMesh[] | undefined = (this as any).barrierMeshes;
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

  // ------------------------------------------------------------------
  // GPU rain: one LineSegments draw, all motion computed in the vertex
  // shader. The volume follows the camera so it always surrounds the player.
  // ------------------------------------------------------------------
  private buildRain(): void {
    const DROPS = 620;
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
          gl_FragColor = vec4(0.42, 0.60, 0.82, 0.30 * vFade);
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

  groundHeightAt(x: number, z: number): number {
    for (let i = 0; i < this.ramps.length; i++) {
      const rp = this.ramps[i];
      if (x < rp.minX || x > rp.maxX || z < rp.minZ || z > rp.maxZ) continue;
      const dx = x - rp.x, dz = z - rp.z;
      const t = (dx * rp.dx + dz * rp.dz) / rp.len;
      return Math.max(0, Math.min(1, t)) * rp.h;
    }
    return 0;
  }

  // ------------------------------------------------------------------
  update(time: number, reducedFlash: boolean, camX = 0, camZ = 0): void {
    // rain follows the camera
    this.rainMesh.position.set(camX, 0, camZ);
    this.rainMat.uniforms.uTime.value = time;
    // subtle flicker on a few billboards
    for (let i = 0; i < this.billboardMats.length; i++) {
      if (hash01(i) < 0.3) {
        const f = 0.82 + 0.18 * Math.sin(time * (7 + i) + i * 3);
        this.billboardMats[i].opacity = f;
      }
    }
    // arch pulse
    const pulse = reducedFlash ? 0.85 : 0.7 + 0.3 * Math.sin(time * 2.1);
    for (const m of this.archMats) m.color.setScalar(0).offsetHSL(0, 0, 0);
    for (let i = 0; i < this.archMats.length; i++) {
      const base = i % 3 === 0 ? [1, 0.17, 0.84] : [0, 0.94, 1];
      this.archMats[i].color.setRGB(base[0] * pulse, base[1] * pulse, base[2] * pulse);
    }
    // sun shimmer
    this.sunMat.opacity = 0.78 + 0.1 * Math.sin(time * 0.7);
    // tunnel light flicker
    for (let i = 0; i < this.tunnelLights.length; i++) {
      this.tunnelLights[i].intensity = 36 + 8 * Math.sin(time * 11 + i * 2.4);
    }
  }
}
