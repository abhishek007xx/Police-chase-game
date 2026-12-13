// Renderer: WebGL setup, fog, camera, MSAA composer, soft eye-comfort bloom,
// adaptive resolution, and clean cinematic night grading pass.

import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { SMAAPass } from 'three/examples/jsm/postprocessing/SMAAPass.js';
import { QUALITY_PRESETS } from '../core/Config';

// ------------------------------------------------------------------
// NeonGrade: runs after tone mapping (display space). Cheap, one quad.
// ------------------------------------------------------------------
const NeonGradeShader = {
  uniforms: {
    tDiffuse: { value: null as THREE.Texture | null },
    uTime: { value: 0 },
    uSpeed: { value: 0 },     // 0..1 speed factor (drives aberration)
    uDrift: { value: 0 },     // 0..1 drift factor (extra aberration + tilt)
    uAmount: { value: 1 },    // master intensity (quality scaled)
    uBoost: { value: 0 },     // 0..1 radial edge speed blur
    uOverdrive: { value: 0 }, // 0..1 overdrive edge aura & contrast punch
    uPulse: { value: 0 },     // 0..1 impact/EMP/overdrive shockwave pulse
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
    uniform float uBoost;
    uniform float uOverdrive;
    uniform float uPulse;
    varying vec2 vUv;

    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
    }

    void main() {
      vec2 uv = vUv;
      vec2 c = uv - 0.5;
      float r2 = dot(c, c);

      // impact / EMP / overdrive radial shockwave distortion
      float dist = sqrt(max(r2, 1e-5));
      uv += (c / dist) * sin(dist * 24.0 - uTime * 18.0) * uPulse * 0.008 * smoothstep(0.05, 0.5, dist);

      // chromatic aberration: zero during cruise, mild only during high boost or impact shockwave
      float ca = (0.0022 * uBoost + 0.0055 * uPulse) * uAmount;
      vec2 off = c * ca * (1.0 + r2 * 2.0);
      vec3 col;
      if (ca > 0.0001) {
        col.r = texture2D(tDiffuse, uv + off).r;
        col.g = texture2D(tDiffuse, uv).g;
        col.b = texture2D(tDiffuse, uv - off).b;
      } else {
        col = texture2D(tDiffuse, uv).rgb;
      }

      // subtle radial edge speed blur at high boost / overdrive
      if (uBoost > 0.05 && uAmount > 0.1) {
        vec2 dir = c * (r2 * uBoost * 0.022 * uAmount);
        vec3 bcol = texture2D(tDiffuse, uv - dir * 0.35).rgb
                  + texture2D(tDiffuse, uv - dir * 0.70).rgb
                  + texture2D(tDiffuse, uv - dir * 1.05).rgb;
        col = mix(col, bcol / 3.0, clamp(r2 * 1.3 * uBoost, 0.0, 0.4));
      }

      // balanced cinematic night vignette
      float vig = 1.0 - r2 * (0.36 - uOverdrive * 0.10);
      col *= clamp(vig, 0.0, 1.0);

      // overdrive subtle warm-cyan rim aura
      if (uOverdrive > 0.01) {
        float rim = smoothstep(0.12, 0.48, r2) * uOverdrive;
        col += vec3(0.06, 0.10, 0.14) * rim;
        float luma = dot(col, vec3(0.299, 0.587, 0.114));
        col = mix(vec3(luma), col, 1.0 + 0.18 * uOverdrive);
      }

      // ultra-subtle film grain (no scanlines)
      float n = hash(uv * vec2(1920.0, 1080.0) + fract(uTime) * 100.0);
      col += (n - 0.5) * 0.006 * uAmount;

      // clean cinematic night balance (crisp natural whites & cool shadows)
      float luma = dot(col, vec3(0.299, 0.587, 0.114));
      col = mix(col * vec3(0.96, 0.99, 1.04), col, smoothstep(0.12, 0.55, luma));

      gl_FragColor = vec4(col, 1.0);
    }`,
};

export interface MirrorReflectionUniforms {
  uMirrorMap: { value: THREE.Texture | null };
  uMirrorMatrix: { value: THREE.Matrix4 };
  uMirrorEnabled: { value: number };
}

export class Renderer {
  renderer: THREE.WebGLRenderer;
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  composer: EffectComposer;
  bloom: UnrealBloomPass;
  grade: ShaderPass;
  smaa: SMAAPass;
  readonly mirrorUniforms: MirrorReflectionUniforms;

  renderScale = 1;
  targetScale = 1;
  adaptiveOn = true;
  private bloomOn = true;
  private mirrorEnabled = true;
  private mirrorTarget: THREE.WebGLRenderTarget;
  private mirrorCamera: THREE.PerspectiveCamera;
  private mirrorDummyTex: THREE.DataTexture;
  private mPos = new THREE.Vector3();
  private mFwd = new THREE.Vector3();
  private mTgt = new THREE.Vector3();
  private mBias = new THREE.Matrix4().set(
    0.5, 0,   0,   0.5,
    0,   0.5, 0,   0.5,
    0,   0,   0.5, 0.5,
    0,   0,   0,   1
  );
  private w = 1; private h = 1;
  private slowStreak = 0;
  private fastStreak = 0;
  private scaleCooldown = 0;

  constructor(canvas: HTMLCanvasElement) {
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: false,
      powerPreference: 'high-performance',
      stencil: false,
    });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x040714);
    // Pure Midnight Cyberpunk volumetric haze: deep electric midnight-indigo atmosphere
    this.scene.fog = new THREE.FogExp2(0x0a1026, 0.00125);

    this.camera = new THREE.PerspectiveCamera(62, 1, 0.3, 4800);
    this.camera.position.set(0, 6, -12);

    // High-contrast midnight cyberpunk lighting: deep wet shadows + vivid cyan/magenta city bounce
    const hemi = new THREE.HemisphereLight(0x4a78e6, 0x0b0e1e, 0.72);
    this.scene.add(hemi);
    const ambient = new THREE.AmbientLight(0x162242, 0.34);
    this.scene.add(ambient);
    const moon = new THREE.DirectionalLight(0x8cc8ff, 1.32);
    moon.position.set(180, 290, 260);
    this.scene.add(moon);
    const fill = new THREE.DirectionalLight(0xdc3aff, 0.78);
    fill.position.set(-190, 110, -220);
    this.scene.add(fill);

    // Single-sample HalfFloat HDR target + display-space SMAAPass (saves ~3ms GPU @ 1200p vs 4x MSAA FBO)
    const hdrTarget = new THREE.WebGLRenderTarget(1, 1, {
      type: THREE.HalfFloatType,
      samples: 0,
    });
    this.composer = new EffectComposer(this.renderer, hdrTarget);
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    this.bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.45, 0.44, 0.85);
    this.composer.addPass(this.bloom);
    this.composer.addPass(new OutputPass());
    this.grade = new ShaderPass(NeonGradeShader);
    this.composer.addPass(this.grade);
    this.smaa = new SMAAPass(1, 1);
    this.composer.addPass(this.smaa);

    // Half-resolution real-time mirrored wet-road reflection pass (Watch Dogs: Legion / NFS Heat style!)
    this.mirrorDummyTex = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1, THREE.RGBAFormat);
    this.mirrorDummyTex.needsUpdate = true;
    this.mirrorTarget = new THREE.WebGLRenderTarget(320, 180, {
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      type: THREE.HalfFloatType,
      depthBuffer: true,
      stencilBuffer: false,
    });
    this.camera.layers.enable(1);
    this.mirrorCamera = new THREE.PerspectiveCamera(62, 1, 0.3, 850);
    this.mirrorCamera.layers.set(0);
    this.mirrorUniforms = {
      uMirrorMap: { value: this.mirrorDummyTex },
      uMirrorMatrix: { value: new THREE.Matrix4() },
      uMirrorEnabled: { value: 0 },
    };
  }

  compileScene(): void {
    this.renderer.compile(this.scene, this.camera);
    this.renderer.compile(this.scene, this.mirrorCamera);
  }

  setQuality(q: number): void {
    const p = QUALITY_PRESETS[Math.max(0, Math.min(3, q))];
    this.targetScale = p.scale;
    this.renderScale = p.scale;
    this.bloomOn = p.bloom;
    this.bloom.enabled = p.bloom;
    // Controlled cyberpunk neon bloom on LED walls, signs, taillights & wet street reflections
    this.bloom.strength = q === 0 ? 0 : q === 1 ? 0.34 : q === 2 ? 0.45 : 0.54;
    this.bloom.radius = 0.44;
    this.bloom.threshold = 0.85;
    this.smaa.enabled = q >= 1;
    this.mirrorEnabled = q >= 2;
    if (!this.mirrorEnabled) {
      this.mirrorUniforms.uMirrorEnabled.value = 0;
      this.mirrorUniforms.uMirrorMap.value = this.mirrorDummyTex;
    }
    const gradeAmt = q === 0 ? 0.6 : q === 3 ? 1.0 : 0.85;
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
    const mw = Math.max(256, Math.floor(rw * 0.40));
    const mh = Math.max(144, Math.floor(rh * 0.40));
    this.mirrorTarget.setSize(mw, mh);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  }

  // adaptive resolution monitor: called once per second with avg frame ms.
  // Uses streak hysteresis + 5s cooldown so render targets NEVER thrash/reallocate mid-chase!
  autoScale(avgMs: number): 'down' | 'up' | null {
    if (!this.adaptiveOn) return null;
    if (this.scaleCooldown > 0) {
      this.scaleCooldown--;
      return null;
    }
    if (avgMs > 24 && this.renderScale > 0.60) {
      this.slowStreak++;
      this.fastStreak = 0;
      if (this.slowStreak >= 3) {
        this.slowStreak = 0;
        const next = Math.max(0.60, +(this.renderScale - 0.08).toFixed(2));
        if (Math.abs(next - this.renderScale) >= 0.01) {
          this.renderScale = next;
          this.scaleCooldown = 5;
          this.resize(this.w, this.h);
          return 'down';
        }
      }
      return null;
    }
    if (avgMs < 12.5 && this.renderScale < this.targetScale) {
      this.fastStreak++;
      this.slowStreak = 0;
      if (this.fastStreak >= 4) {
        this.fastStreak = 0;
        const next = Math.min(this.targetScale, +(this.renderScale + 0.05).toFixed(2));
        if (Math.abs(next - this.renderScale) >= 0.01) {
          this.renderScale = next;
          this.scaleCooldown = 6;
          this.resize(this.w, this.h);
          return 'up';
        }
      }
      return null;
    }
    this.slowStreak = 0;
    this.fastStreak = 0;
    return null;
  }

  // per-frame post fx state (speed, drift, boost blur, overdrive & pulse)
  setPostFX(time: number, speedN: number, driftN: number, boostN = 0, overdriveN = 0, pulseN = 0): void {
    const u = this.grade.uniforms;
    u.uTime.value = time;
    u.uSpeed.value = speedN;
    u.uDrift.value = driftN;
    u.uBoost.value = boostN;
    u.uOverdrive.value = overdriveN;
    u.uPulse.value = pulseN;
  }

  render(): void {
    // Half-res planar mirrored road reflection pass on High/Ultra (backface culling hides road deck from below for free!)
    if (this.mirrorEnabled && this.camera.position.y > 0.35) {
      const planeY = 0.02;
      this.camera.updateMatrixWorld();
      this.camera.getWorldPosition(this.mPos);
      this.camera.getWorldDirection(this.mFwd);

      this.mirrorCamera.fov = this.camera.fov;
      this.mirrorCamera.aspect = this.camera.aspect;
      this.mirrorCamera.updateProjectionMatrix();
      this.mirrorCamera.position.set(this.mPos.x, planeY * 2 - this.mPos.y, this.mPos.z);
      this.mirrorCamera.up.set(0, 1, 0);
      this.mTgt.set(
        this.mPos.x + this.mFwd.x * 100,
        planeY * 2 - (this.mPos.y + this.mFwd.y * 100),
        this.mPos.z + this.mFwd.z * 100
      );
      this.mirrorCamera.lookAt(this.mTgt);
      this.mirrorCamera.updateMatrixWorld(true);

      this.mirrorUniforms.uMirrorMatrix.value
        .copy(this.mBias)
        .multiply(this.mirrorCamera.projectionMatrix)
        .multiply(this.mirrorCamera.matrixWorldInverse);

      const prevTarget = this.renderer.getRenderTarget();
      this.mirrorUniforms.uMirrorEnabled.value = 0;
      this.mirrorUniforms.uMirrorMap.value = this.mirrorDummyTex;
      this.renderer.setRenderTarget(this.mirrorTarget);
      this.renderer.clear();
      this.renderer.render(this.scene, this.mirrorCamera);
      this.renderer.setRenderTarget(prevTarget);
      this.mirrorUniforms.uMirrorMap.value = this.mirrorTarget.texture;
      this.mirrorUniforms.uMirrorEnabled.value = 1;
    } else {
      this.mirrorUniforms.uMirrorEnabled.value = 0;
      this.mirrorUniforms.uMirrorMap.value = this.mirrorDummyTex;
    }

    // composer path always (bloom toggled internally; grade always on)
    this.composer.render();
  }
}
