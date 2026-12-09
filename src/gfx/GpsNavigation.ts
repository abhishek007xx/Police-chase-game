// Dynamic 3D Glowing GPS Navigation Ribbon + Live Dijkstra Re-routing + Escape Gate Sky Beacon.
// Guides the player along real curved/straight roads, bridges, and overpasses from anywhere in
// the 6x6 km Shanghai metropolis to the Final Lockdown Escape Gate, automatically re-routing
// whenever the player takes a different street, alley shortcut, or dodges a police roadblock!

import * as THREE from 'three';
import { CITY_DESTINATION } from '../world/Districts';
import type { City } from '../world/City';

export interface GpsPoint {
  x: number;
  y: number;
  z: number;
}

const MAX_RIBBON_SEGS = 220; // up to 220 quads = 440 tris in 1 single draw call!
const MAX_VERTS = (MAX_RIBBON_SEGS + 1) * 2;
const MAX_INDICES = MAX_RIBBON_SEGS * 6;
const SAMPLE_STEP = 14; // meters between ribbon samples for smooth bridge/curve conformance
const RIBBON_AHEAD_DIST = 980; // visible glowing road ribbon up to ~1 km ahead
const RIBBON_HALF_W = 1.85; // 3.7m wide glowing lane ribbon

export class GpsNavigation {
  readonly group = new THREE.Group();
  routePoints: GpsPoint[] = [];
  remainingDist = 0;
  enabled = true;

  private lastNodeId = -1;
  private rerouteTimer = 0;

  private ribbonGeo!: THREE.BufferGeometry;
  private ribbonPos!: Float32Array;
  private ribbonUv!: Float32Array;
  private ribbonMat!: THREE.ShaderMaterial;
  private ribbonMesh!: THREE.Mesh;

  private gateBeaconGroup = new THREE.Group();
  private gateRing!: THREE.Mesh;
  private gateBeamMat!: THREE.ShaderMaterial;

  // Scratch dense points array (zero per-frame GC during route rebuild)
  private densePts: GpsPoint[] = [];

  constructor(scene: THREE.Scene) {
    this.buildRibbon();
    this.buildGateBeacon();
    scene.add(this.group);
  }

  private buildRibbon(): void {
    this.ribbonPos = new Float32Array(MAX_VERTS * 3);
    this.ribbonUv = new Float32Array(MAX_VERTS * 2);
    const indices = new Uint16Array(MAX_INDICES);
    for (let i = 0; i < MAX_RIBBON_SEGS; i++) {
      const v = i * 2;
      const o = i * 6;
      indices[o] = v;
      indices[o + 1] = v + 2;
      indices[o + 2] = v + 1;
      indices[o + 3] = v + 1;
      indices[o + 4] = v + 2;
      indices[o + 5] = v + 3;
    }

    this.ribbonGeo = new THREE.BufferGeometry();
    this.ribbonGeo.setAttribute('position', new THREE.BufferAttribute(this.ribbonPos, 3).setUsage(THREE.DynamicDrawUsage));
    this.ribbonGeo.setAttribute('uv', new THREE.BufferAttribute(this.ribbonUv, 2).setUsage(THREE.DynamicDrawUsage));
    this.ribbonGeo.setIndex(new THREE.BufferAttribute(indices, 1));
    this.ribbonGeo.setDrawRange(0, 0);

    this.ribbonMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      uniforms: {
        uTime: { value: 0 },
        uBreachMode: { value: 0 },
      },
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uTime;
        uniform float uBreachMode;
        varying vec2 vUv;
        void main() {
          // vUv.x = across ribbon [0..1], vUv.y = distance along route in meters
          float cx = abs(vUv.x - 0.5) * 2.0; // 0 at center, 1 at outer edges
          // Crisp forward-pointing chevron pattern scrolling rapidly along the road
          float wave = fract(vUv.y * 0.055 - uTime * 2.6 - cx * 0.42);
          float chevron = smoothstep(0.16, 0.30, wave) * (1.0 - smoothstep(0.46, 0.62, wave));
          // Outer lane-rail guide borders so turns are readable from 300m away
          float rail = smoothstep(0.74, 0.88, cx) * (1.0 - smoothstep(0.92, 1.0, cx));
          float core = (1.0 - smoothstep(0.0, 0.85, cx)) * 0.16;

          // Smooth fade-in just ahead of car & fade-out at far horizon
          float fadeNear = smoothstep(0.0, 14.0, vUv.y);
          float fadeFar = 1.0 - smoothstep(520.0, 960.0, vUv.y);
          float alpha = (chevron * 0.68 + rail * 0.52 + core) * fadeNear * fadeFar;
          if (alpha <= 0.008) discard;

          vec3 colNormal = mix(vec3(0.05, 0.88, 1.0), vec3(0.45, 1.0, 0.82), chevron);
          vec3 colBreach = mix(vec3(1.0, 0.72, 0.14), vec3(1.0, 0.24, 0.36), 0.5 + 0.5 * sin(uTime * 8.0));
          vec3 col = mix(colNormal, colBreach, uBreachMode);
          gl_FragColor = vec4(col, alpha * 0.78);
        }
      `,
    });

    this.ribbonMesh = new THREE.Mesh(this.ribbonGeo, this.ribbonMat);
    this.ribbonMesh.frustumCulled = false;
    this.ribbonMesh.renderOrder = 4;
    this.group.add(this.ribbonMesh);
  }

  private buildGateBeacon(): void {
    // Tall holographic sky-pillar over the Final Lockdown Escape Gate visible across Shanghai!
    this.gateBeamMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      fog: false,
      uniforms: { uTime: { value: 0 }, uBreached: { value: 0 } },
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uTime;
        uniform float uBreached;
        varying vec2 vUv;
        void main() {
          float pulse = 0.72 + 0.28 * sin(uTime * 4.0 - vUv.y * 16.0);
          float vFade = smoothstep(0.0, 0.05, vUv.y) * (1.0 - smoothstep(0.35, 1.0, vUv.y));
          vec3 col = mix(vec3(1.0, 0.24, 0.36), vec3(0.18, 1.0, 0.78), uBreached);
          gl_FragColor = vec4(col, vFade * pulse * 0.24);
        }
      `,
    });
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(8, 14, 520, 16, 1, true), this.gateBeamMat);
    beam.position.y = 260;
    this.gateBeaconGroup.add(beam);

    this.gateRing = new THREE.Mesh(
      new THREE.TorusGeometry(24, 0.9, 8, 36),
      new THREE.MeshBasicMaterial({ color: 0xffc83c, transparent: true, opacity: 0.75, blending: THREE.AdditiveBlending, depthWrite: false })
    );
    this.gateRing.rotation.x = Math.PI / 2;
    this.gateRing.position.y = 32;
    this.gateBeaconGroup.add(this.gateRing);

    this.gateBeaconGroup.position.set(CITY_DESTINATION.x, 0, CITY_DESTINATION.z);
    this.group.add(this.gateBeaconGroup);
  }

  reset(): void {
    this.lastNodeId = -1;
    this.rerouteTimer = 0;
    this.routePoints.length = 0;
    this.ribbonGeo.setDrawRange(0, 0);
  }

  setEnabled(on: boolean): void {
    this.enabled = on;
    this.ribbonMesh.visible = on;
  }

  update(dt: number, time: number, px: number, pz: number, city: City, breached = false): void {
    this.ribbonMat.uniforms.uTime.value = time;
    this.gateBeamMat.uniforms.uTime.value = time;
    this.gateBeamMat.uniforms.uBreached.value = breached ? 1.0 : 0.0;
    this.gateRing.rotation.z = time * 1.1;
    this.gateRing.position.y = 32 + Math.sin(time * 2.4) * 4.5;

    const directGateDist = Math.hypot(CITY_DESTINATION.x - px, CITY_DESTINATION.z - pz);
    this.ribbonMat.uniforms.uBreachMode.value = directGateDist < 480 ? 1.0 : 0.0;

    if (breached) {
      this.remainingDist = 0;
      this.ribbonMesh.visible = false;
      return;
    }

    const graph = city.graph;
    const curNode = graph.nearestNode(px, pz);
    this.rerouteTimer -= dt;

    // Live re-route whenever the player enters a new intersection/node or deviates off the current corridor
    let needsRebuild = curNode !== this.lastNodeId || this.routePoints.length < 2;
    if (!needsRebuild && this.rerouteTimer <= 0) {
      this.rerouteTimer = 0.55;
      // Check lateral deviation from the first 3 route points
      let minD2 = Infinity;
      const checkN = Math.min(4, this.routePoints.length);
      for (let i = 0; i < checkN; i++) {
        const dx = this.routePoints[i].x - px;
        const dz = this.routePoints[i].z - pz;
        const d2 = dx * dx + dz * dz;
        if (d2 < minD2) minD2 = d2;
      }
      if (minD2 > 42 * 42) needsRebuild = true;
    }

    if (needsRebuild) {
      this.lastNodeId = curNode;
      this.rerouteTimer = 0.55;
      this.rebuildRoute(curNode, px, pz, city);
    }

    // Update live remaining distance (exact polyline length from player to Escape Gate)
    if (this.routePoints.length >= 2) {
      const p0 = this.routePoints[0];
      const p1 = this.routePoints[1];
      let total = Math.hypot(p1.x - px, p1.z - pz);
      for (let i = 1; i < this.routePoints.length - 1; i++) {
        total += Math.hypot(this.routePoints[i + 1].x - this.routePoints[i].x, this.routePoints[i + 1].z - this.routePoints[i].z);
      }
      // Keep distance smooth near first node
      const dToStart = Math.hypot(p0.x - px, p0.z - pz);
      this.remainingDist = dToStart < 25 ? total : Math.min(total, directGateDist * 1.35);
    } else {
      this.remainingDist = directGateDist;
    }

    this.ribbonMesh.visible = this.enabled && this.densePts.length >= 2;
  }

  private rebuildRoute(startNodeId: number, px: number, pz: number, city: City): void {
    const graph = city.graph;
    const nodeIds = graph.findRoute(startNodeId, graph.destinationNodeId);
    this.routePoints.length = 0;

    if (nodeIds.length === 0) {
      this.routePoints.push({ x: px, y: city.bridgeHeightAt(px, pz), z: pz });
      this.routePoints.push({ x: CITY_DESTINATION.x, y: 0, z: CITY_DESTINATION.z });
    } else {
      // Stitch exact segment polylines (straight, curved expressways, river bridges, overpasses!)
      for (let i = 0; i < nodeIds.length - 1; i++) {
        const a = nodeIds[i];
        const b = nodeIds[i + 1];
        const seg = graph.getSegmentBetween(a, b);
        if (seg && seg.points.length >= 2) {
          const forward = seg.startNode === a;
          const pts = seg.points;
          const startK = i === 0 ? 0 : 1;
          for (let k = startK; k < pts.length; k++) {
            const pt = pts[forward ? k : pts.length - 1 - k];
            this.routePoints.push({ x: pt.x, y: Math.max(pt.y, city.bridgeHeightAt(pt.x, pt.z)), z: pt.z });
          }
        } else {
          const nd = graph.nodes[b];
          this.routePoints.push({ x: nd.x, y: Math.max(nd.y, city.bridgeHeightAt(nd.x, nd.z)), z: nd.z });
        }
      }
      // Ensure final destination plaza point is at the tip
      const last = this.routePoints[this.routePoints.length - 1];
      if (!last || Math.hypot(last.x - CITY_DESTINATION.x, last.z - CITY_DESTINATION.z) > 6) {
        this.routePoints.push({ x: CITY_DESTINATION.x, y: 0, z: CITY_DESTINATION.z });
      }
    }

    // Trim any point directly behind the player along the first segment so the ribbon always flows forward
    if (this.routePoints.length >= 2) {
      const p0 = this.routePoints[0];
      const p1 = this.routePoints[1];
      const sx = p1.x - p0.x, sz = p1.z - p0.z;
      const slen2 = sx * sx + sz * sz;
      if (slen2 > 1) {
        const t = Math.max(0, Math.min(0.95, ((px - p0.x) * sx + (pz - p0.z) * sz) / slen2));
        const projX = p0.x + sx * t;
        const projZ = p0.z + sz * t;
        this.routePoints[0] = { x: projX, y: city.bridgeHeightAt(projX, projZ), z: projZ };
      }
    }

    this.buildRibbonGeometry(city);
  }

  private buildRibbonGeometry(city: City): void {
    // Subdivide the first RIBBON_AHEAD_DIST meters into smooth ~14m samples so elevation & curves stay flush on asphalt
    const dense = this.densePts;
    dense.length = 0;
    if (this.routePoints.length < 2) {
      this.ribbonGeo.setDrawRange(0, 0);
      return;
    }

    let accDist = 0;
    dense.push(this.routePoints[0]);
    for (let i = 0; i < this.routePoints.length - 1 && accDist < RIBBON_AHEAD_DIST && dense.length <= MAX_RIBBON_SEGS; i++) {
      const a = this.routePoints[i];
      const b = this.routePoints[i + 1];
      const dx = b.x - a.x, dz = b.z - a.z;
      const segLen = Math.hypot(dx, dz);
      if (segLen < 0.5) continue;
      const steps = Math.max(1, Math.ceil(segLen / SAMPLE_STEP));
      for (let s = 1; s <= steps; s++) {
        const f = s / steps;
        const x = a.x + dx * f;
        const z = a.z + dz * f;
        const y = Math.max(a.y + (b.y - a.y) * f, city.bridgeHeightAt(x, z));
        accDist += segLen / steps;
        dense.push({ x, y, z });
        if (accDist >= RIBBON_AHEAD_DIST || dense.length > MAX_RIBBON_SEGS) break;
      }
    }

    const n = dense.length;
    if (n < 2) {
      this.ribbonGeo.setDrawRange(0, 0);
      return;
    }

    let distAlong = 0;
    for (let i = 0; i < n; i++) {
      const cur = dense[i];
      const prev = dense[Math.max(0, i - 1)];
      const next = dense[Math.min(n - 1, i + 1)];
      if (i > 0) distAlong += Math.hypot(cur.x - prev.x, cur.z - prev.z);

      let tx = next.x - prev.x;
      let tz = next.z - prev.z;
      const tlen = Math.hypot(tx, tz) || 1;
      tx /= tlen;
      tz /= tlen;
      // Right-hand perpendicular vector in XZ
      const rx = -tz * RIBBON_HALF_W;
      const rz = tx * RIBBON_HALF_W;
      const y = cur.y + 0.19;

      const v0 = i * 2;
      this.ribbonPos[v0 * 3]     = cur.x - rx;
      this.ribbonPos[v0 * 3 + 1] = y;
      this.ribbonPos[v0 * 3 + 2] = cur.z - rz;

      this.ribbonPos[(v0 + 1) * 3]     = cur.x + rx;
      this.ribbonPos[(v0 + 1) * 3 + 1] = y;
      this.ribbonPos[(v0 + 1) * 3 + 2] = cur.z + rz;

      this.ribbonUv[v0 * 2]         = 0;
      this.ribbonUv[v0 * 2 + 1]     = distAlong;
      this.ribbonUv[(v0 + 1) * 2]   = 1;
      this.ribbonUv[(v0 + 1) * 2 + 1] = distAlong;
    }

    (this.ribbonGeo.attributes.position as THREE.BufferAttribute).needsUpdate = true;
    (this.ribbonGeo.attributes.uv as THREE.BufferAttribute).needsUpdate = true;
    this.ribbonGeo.setDrawRange(0, (n - 1) * 6);
  }
}
