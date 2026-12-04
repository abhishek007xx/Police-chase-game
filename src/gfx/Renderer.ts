// Renderer: WebGL setup, fog, camera, bloom post-processing, adaptive
// resolution, and the final "NeonGrade" pass (vignette, speed-reactive
// chromatic aberration, film grain, subtle scanlines, color grade).

import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { QUALITY_PRESETS } from '../core/Config';

// ------------------------------------------------------------------
// NeonGrade: runs after tone mapping (display space). Cheap, one quad.
// ------------------------------------------------------------------
const NeonGradeShader = {
  uniforms: {
    tDiffuse: { value: null as THREE.Texture | null },
    uTime: { value: 0 },
    uSpeed: { value: 0 },   // 0..1 speed factor (drives aberration)
    uDrift: { value: 0 },   // 0..1 drift factor (extra aberration + tilt)
    uAmount: { value: 1 },  // master intensity (quality scaled)
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }`,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform float uSpeed;
    uniform float uDrift;
    uniform float uAmount;
    varying vec2 vUv;

    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
    }

    void main() {
      vec2 uv = vUv;
      vec2 c = uv - 0.5;
      float r2 = dot(c, c);

      // chromatic aberration: grows toward edges + with speed/drift
      float ca = (0.0016 + 0.0045 * uSpeed + 0.0035 * uDrift) * uAmount;
      vec2 off = c * ca * (1.0 + r2 * 2.0);
      vec3 col;
      col.r = texture2D(tDiffuse, uv + off).r;
      col.g = texture2D(tDiffuse, uv).g;
      col.b = texture2D(tDiffuse, uv - off).b;

      // vignette (soft, never crushes the whole frame)
      float vig = 1.0 - r2 * 0.82;
      col *= clamp(vig, 0.0, 1.0);

      // film grain (animated)
      float n = hash(uv * vec2(1920.0, 1080.0) + fract(uTime) * 100.0);
      col += (n - 0.5) * (0.035 + 0.02 * uDrift) * uAmount;

      // subtle scanlines
      float sl = 0.955 + 0.045 * sin(uv.y * 900.0);
      col *= mix(1.0, sl, 0.5 * uAmount);

      // synthwave grade: cool shadows, gentle lift
      col = mix(col, col * vec3(0.97, 1.0, 1.06), 0.6);
      col += vec3(0.004, 0.001, 0.010) * uAmount;

      gl_FragColor = vec4(col, 1.0);
    }`,
};

export class Renderer {
  renderer: THREE.WebGLRenderer;
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  composer: EffectComposer;
  bloom: UnrealBloomPass;
  grade: ShaderPass;

  renderScale = 1;
  targetScale = 1;
  adaptiveOn = true;
  private bloomOn = true;
  private w = 1; private h = 1;

  constructor(canvas: HTMLCanvasElement) {
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: false,
      powerPreference: 'high-performance',
      stencil: false,
    });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.22;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x04050a);
    // purple-blue depth haze: buildings fade into it instead of cutting to black
    this.scene.fog = new THREE.FogExp2(0x0a0d1f, 0.0042);

    this.camera = new THREE.PerspectiveCamera(64, 1, 0.3, 2200);
    this.camera.position.set(0, 6, -12);

    // base lighting: dark but readable neon-noir
    const hemi = new THREE.HemisphereLight(0x1a2444, 0x060810, 1.75);
    this.scene.add(hemi);
    const ambient = new THREE.AmbientLight(0x1c2230, 1.05);
    this.scene.add(ambient);
    const moon = new THREE.DirectionalLight(0x3d54a0, 1.05);
    moon.position.set(80, 160, 60);
    this.scene.add(moon);
    const fill = new THREE.DirectionalLight(0x24365e, 0.5);
    fill.position.set(-70, 40, -90);
    this.scene.add(fill);

    this.composer = new EffectComposer(this.renderer);
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    this.bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.9, 0.55, 0.55);
    this.composer.addPass(this.bloom);
    this.composer.addPass(new OutputPass());
    this.grade = new ShaderPass(NeonGradeShader);
    this.grade.renderToScreen = true;
    this.composer.addPass(this.grade);
  }

  setQuality(q: number): void {
    const p = QUALITY_PRESETS[Math.max(0, Math.min(3, q))];
    this.targetScale = p.scale;
    this.renderScale = p.scale;
    this.bloomOn = p.bloom;
    this.bloom.enabled = p.bloom;
    // bloom strength scales with quality tier
    this.bloom.strength = q === 0 ? 0 : q === 1 ? 0.85 : q === 2 ? 1.05 : 1.2;
    this.bloom.radius = q === 3 ? 0.65 : 0.55;
    // grade intensity: LOW gets a lighter treatment, ULTRA full
    const gradeAmt = q === 0 ? 0.7 : q === 3 ? 1.0 : 0.85;
    this.grade.uniforms.uAmount.value = gradeAmt;
    this.resize(this.w, this.h);
  }

  setAdaptive(on: boolean): void {
    this.adaptiveOn = on;
    if (!on) {
      this.renderScale = this.targetScale;
      this.resize(this.w, this.h);
    }
  }

  resize(w: number, h: number): void {
    this.w = w; this.h = h;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rw = Math.max(320, Math.floor(w * dpr * this.renderScale));
    const rh = Math.max(240, Math.floor(h * dpr * this.renderScale));
    this.renderer.setSize(rw, rh, false);
    this.composer.setPixelRatio(1);
    this.composer.setSize(rw, rh);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  }

  // adaptive resolution monitor: called once per second with avg frame ms
  autoScale(avgMs: number): 'down' | 'up' | null {
    if (!this.adaptiveOn) return null;
    if (avgMs > 20 && this.renderScale > 0.55) {
      this.renderScale = Math.max(0.55, this.renderScale - 0.08);
      this.resize(this.w, this.h);
      return 'down';
    }
    if (avgMs < 13.5 && this.renderScale < this.targetScale) {
      this.renderScale = Math.min(this.targetScale, this.renderScale + 0.04);
      this.resize(this.w, this.h);
      return 'up';
    }
    return null;
  }

  // per-frame post fx state (speed & drift drive the aberration)
  setPostFX(time: number, speedN: number, driftN: number): void {
    const u = this.grade.uniforms;
    u.uTime.value = time;
    u.uSpeed.value = speedN;
    u.uDrift.value = driftN;
  }

  render(): void {
    // composer path always (bloom toggled internally; grade always on)
    this.composer.render();
  }
}
