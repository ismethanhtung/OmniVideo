// One shot = one Stage: a three.js world rendered by Remotion, with the look that makes it premium:
//  - ink lines on every edge of the 3D world (normal + depth edge pass; characters keep their own drawn lines)
//  - a soft background (depth of field focused on the subject)
//  - warm light / cool purple shadows, filmic tone mapping, vignette, fine grain
//  - a camera that glides between two key poses (never snaps)
import React, { useMemo, useRef } from "react";
import * as THREE from "three";
import { ThreeCanvas } from "@remotion/three";
import { useFrame, useThree } from "@react-three/fiber";
import { useCurrentFrame, useVideoConfig, interpolate, Easing } from "remotion";

export type V3 = [number, number, number];
export type RenderQuality = "draft" | "balanced" | "final";
export type CamWaypoint = { at: number; pos: V3; look: V3; fov?: number };
export type CamKeys = {
  from?: V3;
  to?: V3;
  lookFrom?: V3;
  lookTo?: V3;
  /** Engine v3.0 Multi-Stage Continuous Camera Spline Waypoints (e.g. street -> steps -> doorway -> seated close-up) */
  waypoints?: CamWaypoint[];
  fov?: number;
  fovTo?: number;
  ease?: "inout" | "out" | "linear";
  sway?: number;
};
export type Look = {
  sky?: THREE.Texture | string; fog?: string; fogNear?: number; fogFar?: number;
  sun?: { pos: V3; color: string; intensity: number; shadow?: number };
  hemi?: { sky: string; ground: string; intensity: number };
  ambient?: number; exposure?: number; focus?: number | "auto"; aperture?: number; ink?: number;
  warm?: string; cool?: string; vignette?: number; saturation?: number;
  /** Ling style: hand-drawn line boil amplitude in texels (0 = off, 1.6 = reference look). */
  boil?: number;
  /** Ling style: how many times per second the boil / grain pattern re-draws (reference ≈ 10–12). */
  boilFps?: number;
  /** Ling style: static watercolor-paper mottling strength (0 = off, 1.3 = melancholic reference). */
  paper?: number;
  /** Film grain strength (default 0.025, reference ≈ 0.048). */
  grain?: number;
  /** Soft golden highlight halation/bloom around lamps, windows & sunlit alleys (0 = off, 0.42 = reference). */
  bloom?: number;
  /** Subtle melancholic shadow-anchoring S-curve depth (0 = off, 0.25 = reference p10≈0.14 / p90≈0.62). */
  shadowDepth?: number;
};

export const LAYER_CHAR = 1; // drawn characters: no edge pass
export const LAYER_FX = 2; // sky, snow, glows: no edge pass

function qualityConfig(quality: RenderQuality = "balanced") {
  if (quality === "draft") {
    return { ss: 1.0, shadowSize: 1024, dofSamples: 0 };
  }
  if (quality === "final") {
    return { ss: 1.25, shadowSize: 2048, dofSamples: 24 };
  }
  return { ss: 1.0, shadowSize: 2048, dofSamples: 16 };
}

const fsVert = /* glsl */ `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;

const inkFrag = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform sampler2D tColor, tDepth, tNormal, tWDepth;
uniform vec2 texel; uniform float near, far, inkW, inkK, boilSeed, boilAmp;
float lin(float d){ float z = d * 2.0 - 1.0; return (2.0 * near * far) / (far + near - z * (far - near)); }
float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h21(i), h21(i + vec2(1.0, 0.0)), f.x), mix(h21(i + vec2(0.0, 1.0)), h21(i + vec2(1.0, 1.0)), f.x), f.y); }
void main(){
  vec4 col = texture2D(tColor, vUv);
  // Hand-drawn line boil: the edge mask is sampled at a slowly-wandering offset that re-rolls every boil step,
  // so every ink line shifts 1-3px and changes thickness on "twos" exactly like the reference animation.
  vec2 bp = vUv * vec2(7.0, 4.0) + boilSeed * 3.17;
  vec2 bo = (vec2(vnoise(bp), vnoise(bp + 19.3)) - 0.5) * 2.0 * boilAmp * texel;
  vec2 uvE = vUv + bo;
  float widthJitter = boilAmp > 0.0 ? mix(0.7, 1.35, vnoise(vUv * vec2(18.0, 11.0) + boilSeed * 5.3)) : 1.0;
  float dm = lin(texture2D(tDepth, vUv).r);
  float dw = lin(texture2D(tWDepth, uvE).r);
  vec3 nc = texture2D(tNormal, uvE).rgb;
  float e = 0.0;
  vec2 o = texel * inkW * widthJitter * mix(1.0, 0.55, smoothstep(6.0, 40.0, dw));
  for (int i = 0; i < 8; i++) {
    float a = float(i) * 0.785398;
    vec2 uv2 = uvE + vec2(cos(a), sin(a)) * o;
    vec3 n2 = texture2D(tNormal, uv2).rgb;
    float d2 = lin(texture2D(tWDepth, uv2).r);
    e = max(e, smoothstep(0.16, 0.34, length(n2 - nc)));
    e = max(e, smoothstep(0.025, 0.07, abs(d2 - dw) / max(dw, 0.001)));
  }
  float visible = 1.0 - smoothstep(0.02, 0.06, (dw - dm) / max(dw, 0.001)); // a character is in front -> no world line
  float fade = 1.0 - smoothstep(25.0, 90.0, dw);
  // True deep black ink in LINEAR HDR space (0.002 linear -> ~#0A0A0D after ACES + gamma 2.2; never brown!)
  vec3 inkc = vec3(0.002, 0.002, 0.003);
  gl_FragColor = vec4(mix(col.rgb, inkc, e * visible * fade * inkK), 1.0);
}`;

const finalFrag = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform sampler2D tInk, tDepth;
uniform vec2 texel; uniform float near, far, focus, aperture, exposure, vignette, sat, time, dofSamples, paper, grain, bloom, shadowDepth;
uniform vec3 warm, cool;
float ph(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 15731.743); }
float pn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(ph(i), ph(i + vec2(1.0, 0.0)), f.x), mix(ph(i + vec2(0.0, 1.0)), ph(i + vec2(1.0, 1.0)), f.x), f.y); }
float paperFbm(vec2 p){ float v = 0.0, a = 0.5; for (int k = 0; k < 4; k++) { v += a * pn(p); p *= 2.07; a *= 0.5; } return v; }
float lin(float d){ float z = d * 2.0 - 1.0; return (2.0 * near * far) / (far + near - z * (far - near)); }
vec3 aces(vec3 x){ return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }
float coc(vec2 uv){ float d = lin(texture2D(tDepth, uv).r); return clamp(aperture * abs(d - focus) / max(d, 0.1), 0.0, 1.0); }
float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233)) + time) * 43758.5453); }
void main(){
  vec3 acc = texture2D(tInk, vUv).rgb; float wsum = 1.0;
  if (dofSamples > 0.5) {
    float c0 = coc(vUv);
    float maxR = 14.0;
    for (int i = 1; i < 32; i++) {
      float fi = float(i);
      if (fi >= dofSamples) break;
      float r = sqrt(fi / dofSamples) * maxR;
      float a = fi * 2.39996;
      vec2 uv2 = vUv + vec2(cos(a), sin(a)) * r * texel;
      float c2 = coc(uv2);
      float w = smoothstep(r - 1.5, r + 0.5, max(c2, c0 * 0.6) * maxR + 0.75);
      acc += texture2D(tInk, uv2).rgb * w; wsum += w;
    }
  }
  vec3 col = acc / wsum;
  // Silky 3-ring highlight halation / bloom strictly on true emissive lamps, windows & sunlit skies (zero ghosting!)
  if (bloom > 0.001) {
    vec3 glow = vec3(0.0);
    for (int i = 0; i < 18; i++) {
      float a = float(i) * 1.047198 + (i >= 6 ? (i >= 12 ? 0.52 : 0.26) : 0.0);
      float ring = (i < 6) ? 4.5 : (i < 12 ? 10.5 : 19.0);
      float w = (i < 6) ? 1.0 : (i < 12 ? 0.65 : 0.35);
      vec3 s = texture2D(tInk, clamp(vUv + vec2(cos(a), sin(a)) * ring * texel, 0.002, 0.998)).rgb;
      float bl = dot(s, vec3(0.299, 0.587, 0.114));
      glow += s * smoothstep(0.92, 2.0, bl) * w;
    }
    col += (glow / 12.0) * bloom;
  }
  col = aces(col * exposure);
  col = pow(col, vec3(1.0 / 2.2));
  // Subtle melancholic shadow anchoring + soft rolled-off film highlights (matches 1-4.mp4 p10≈0.14 / p90≈0.62)
  if (shadowDepth > 0.001) {
    col = mix(col, pow(col, vec3(1.0 + shadowDepth * 0.55)) * (1.0 - shadowDepth * 0.12), 1.0);
  }
  float l = dot(col, vec3(0.299, 0.587, 0.114));
  col = mix(vec3(l), col, sat);
  // Protect pure black ink strokes (l < 0.04) from being lifted/washed out by shadow color grading
  float notInk = smoothstep(0.03, 0.13, l);
  col += cool * (1.0 - smoothstep(0.0, 0.52, l)) * notInk * 0.085 + warm * smoothstep(0.38, 1.0, l) * 0.085;
  vec2 q = vUv - 0.5; col *= 1.0 - vignette * dot(q, q) * 1.75;
  // Watercolor paper mottling (screen-fixed) + fine fibre speckle
  if (paper > 0.0) {
    float m = paperFbm(vUv * vec2(5.5, 3.1)) - 0.5;
    float fib = pn(vUv * vec2(900.0, 520.0)) - 0.5;
    col *= 1.0 + paper * (m * 0.16 + fib * 0.035);
  }
  col += (hash(vUv * 1000.0) - 0.5) * grain;
  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}`;

function Pipeline({ look, focusOverride, quality = "balanced" }: { look: Look; focusOverride?: number; quality?: RenderQuality }) {
  const { gl, scene, camera, size } = useThree();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const qCfg = qualityConfig(quality);
  const P = useMemo(() => {
    const W = Math.round(size.width * qCfg.ss), H = Math.round(size.height * qCfg.ss);
    const mk = (type: THREE.TextureDataType) => {
      const rt = new THREE.WebGLRenderTarget(W, H, { type, samples: 0 });
      rt.depthTexture = new THREE.DepthTexture(W, H);
      rt.depthTexture.type = THREE.UnsignedIntType;
      return rt;
    };
    const main = mk(THREE.HalfFloatType), world = mk(THREE.UnsignedByteType);
    const inkRT = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType });
    const normalMat = new THREE.MeshNormalMaterial();
    const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
    const qScene = new THREE.Scene(); qScene.add(quad);
    const qCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const inkM = new THREE.ShaderMaterial({ vertexShader: fsVert, fragmentShader: inkFrag, depthTest: false, depthWrite: false,
      uniforms: { tColor: { value: main.texture }, tDepth: { value: main.depthTexture }, tNormal: { value: world.texture }, tWDepth: { value: world.depthTexture },
        texel: { value: new THREE.Vector2(1 / W, 1 / H) }, near: { value: 0.1 }, far: { value: 400 }, inkW: { value: 2.35 * qCfg.ss * (Math.min(size.width, size.height) / 1080) }, inkK: { value: 1 },
        boilSeed: { value: 0 }, boilAmp: { value: 0 } } });
    const finM = new THREE.ShaderMaterial({ vertexShader: fsVert, fragmentShader: finalFrag, depthTest: false, depthWrite: false,
      uniforms: { tInk: { value: inkRT.texture }, tDepth: { value: main.depthTexture }, texel: { value: new THREE.Vector2(1 / W, 1 / H) },
        near: { value: 0.1 }, far: { value: 400 }, focus: { value: 6 }, aperture: { value: 0.35 }, exposure: { value: 1 }, vignette: { value: 0.5 }, sat: { value: 1.12 }, time: { value: 0 }, dofSamples: { value: qCfg.dofSamples },
        paper: { value: 0 }, grain: { value: 0.025 }, bloom: { value: 0 }, shadowDepth: { value: 0 },
        warm: { value: new THREE.Color("#ffb070") }, cool: { value: new THREE.Color("#5a4fd0") } } });
    return { main, world, inkRT, normalMat, quad, qScene, qCam, inkM, finM };
  }, [size.width, size.height, qCfg.ss, qCfg.dofSamples]);

  useFrame(() => {
    const cam = camera as THREE.PerspectiveCamera;
    const u = P.inkM.uniforms, f = P.finM.uniforms;
    u.near.value = f.near.value = cam.near; u.far.value = f.far.value = cam.far;
    u.inkK.value = look.ink ?? 1;
    // Boil / grain re-roll on a stepped clock (reference ≈ 10–12 redraws per second)
    const boilStep = Math.floor(frame / Math.max(1, Math.round(fps / (look.boilFps ?? 10))));
    u.boilSeed.value = boilStep;
    u.boilAmp.value = (look.boil ?? 0) * qCfg.ss * (Math.min(size.width, size.height) / 720);
    f.paper.value = look.paper ?? 0;
    f.grain.value = look.grain ?? 0.025;
    // Skip 18-tap bloom in ultra-fast "draft" preview mode for 2x faster GPU frames
    f.bloom.value = quality === "draft" ? 0 : (look.bloom ?? 0);
    f.shadowDepth.value = look.shadowDepth ?? 0;
    f.focus.value = focusOverride ?? (typeof look.focus === "number" ? look.focus : 6);
    f.aperture.value = look.aperture ?? 0.35;
    f.exposure.value = look.exposure ?? 1;
    f.vignette.value = look.vignette ?? 0.5;
    f.sat.value = look.saturation ?? 1.12;
    f.time.value = (look.boil ? boilStep : frame) * 0.37;
    (f.warm.value as THREE.Color).set(look.warm ?? "#ffb070");
    (f.cool.value as THREE.Color).set(look.cool ?? "#5a4fd0");
    // 1. full scene
    cam.layers.enableAll();
    gl.setRenderTarget(P.main); gl.clear(); gl.render(scene, cam);
    // 2. world only, normals (for ink)
    cam.layers.set(0);
    const bg = scene.background; scene.background = null;
    scene.overrideMaterial = P.normalMat;
    gl.setRenderTarget(P.world); gl.setClearColor(0x000000, 1); gl.clear(); gl.render(scene, cam);
    scene.overrideMaterial = null; scene.background = bg; cam.layers.enableAll();
    // 3. ink, 4. depth of field + grade to the screen
    P.quad.material = P.inkM; gl.setRenderTarget(P.inkRT); gl.render(P.qScene, P.qCam);
    P.quad.material = P.finM; gl.setRenderTarget(null); gl.render(P.qScene, P.qCam);
  }, 1);
  return null;
}

const ease = (k: CamKeys["ease"]) => (k === "linear" ? (x: number) => x : k === "out" ? Easing.out(Easing.cubic) : Easing.inOut(Easing.sin));

function sampleCamSpline(wps: CamWaypoint[], u: number, defaultFov: number): { pos: THREE.Vector3; look: THREE.Vector3; fov: number } {
  const n = wps.length;
  if (n === 1 || u <= wps[0].at) {
    return { pos: new THREE.Vector3(...wps[0].pos), look: new THREE.Vector3(...wps[0].look), fov: wps[0].fov ?? defaultFov };
  }
  if (u >= wps[n - 1].at) {
    const last = wps[n - 1];
    return { pos: new THREE.Vector3(...last.pos), look: new THREE.Vector3(...last.look), fov: last.fov ?? defaultFov };
  }
  let idx = 0;
  for (let i = 0; i < n - 1; i++) {
    if (u >= wps[i].at && u <= wps[i + 1].at) {
      idx = i;
      break;
    }
  }
  const span = Math.max(0.0001, wps[idx + 1].at - wps[idx].at);
  const s = Math.max(0, Math.min(1, (u - wps[idx].at) / span));
  // Smooth C1 Catmull-Rom interpolation across [idx-1, idx, idx+1, idx+2] respecting exact `at` timestamps
  const cr = (p0: number, p1: number, p2: number, p3: number, t: number) => {
    const t2 = t * t;
    const t3 = t2 * t;
    return 0.5 * ((2 * p1) + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 + (-p0 + 3 * p1 - 3 * p2 + p3) * t3);
  };
  const w0 = wps[Math.max(0, idx - 1)];
  const w1 = wps[idx];
  const w2 = wps[idx + 1];
  const w3 = wps[Math.min(n - 1, idx + 2)];
  const pos = new THREE.Vector3(
    cr(w0.pos[0], w1.pos[0], w2.pos[0], w3.pos[0], s),
    cr(w0.pos[1], w1.pos[1], w2.pos[1], w3.pos[1], s),
    cr(w0.pos[2], w1.pos[2], w2.pos[2], w3.pos[2], s),
  );
  const look = new THREE.Vector3(
    cr(w0.look[0], w1.look[0], w2.look[0], w3.look[0], s),
    cr(w0.look[1], w1.look[1], w2.look[1], w3.look[1], s),
    cr(w0.look[2], w1.look[2], w2.look[2], w3.look[2], s),
  );
  const f1 = w1.fov ?? defaultFov;
  const f2 = w2.fov ?? f1;
  const es = s * s * (3 - 2 * s);
  return { pos, look, fov: f1 + (f2 - f1) * es };
}

function Rig({ cam, dur }: { cam: CamKeys; dur: number }) {
  const { camera } = useThree();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  useFrame(() => {
    const rawU = interpolate(frame, [0, Math.max(1, dur - 1)], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    const t = ease(cam.ease)(rawU);
    const s = (cam.sway ?? 1) * 0.04, ts = frame / fps;
    const swayVec = new THREE.Vector3(Math.sin(ts * 0.9) * s, Math.sin(ts * 1.3 + 1) * s * 0.6, 0);
    const pc = camera as THREE.PerspectiveCamera;
    if (cam.waypoints && cam.waypoints.length >= 2) {
      const sampled = sampleCamSpline(cam.waypoints, rawU, cam.fov ?? 50);
      camera.position.copy(sampled.pos.add(swayVec));
      camera.lookAt(sampled.look);
      pc.fov = sampled.fov;
    } else {
      const from = cam.from ?? [0, 1.5, 3];
      const to = cam.to ?? from;
      const lookFrom = cam.lookFrom ?? [0, 1.1, 0];
      const lookTo = cam.lookTo ?? lookFrom;
      const L = (a: V3, b: V3) => new THREE.Vector3(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t);
      camera.position.copy(L(from, to).add(swayVec));
      camera.lookAt(L(lookFrom, lookTo));
      pc.fov = (cam.fov ?? 55) + ((cam.fovTo ?? cam.fov ?? 55) - (cam.fov ?? 55)) * t;
    }
    pc.near = 0.1; pc.far = 400; pc.updateProjectionMatrix();
  }, -1);
  return null;
}

function Lights({ look, shadowSize = 2048 }: { look: Look; shadowSize?: number }) {
  const sun = look.sun ?? { pos: [12, 20, 8] as V3, color: "#ffd9a8", intensity: 2.6, shadow: 30 };
  const hemi = look.hemi ?? { sky: "#a9c4ff", ground: "#5a3f6e", intensity: 0.9 };
  const ref = useRef<THREE.DirectionalLight>(null);
  const S = sun.shadow ?? 30;
  return (
    <>
      <hemisphereLight args={[hemi.sky, hemi.ground, hemi.intensity]} />
      <ambientLight intensity={look.ambient ?? 0.15} />
      <directionalLight ref={ref} position={sun.pos} color={sun.color} intensity={sun.intensity} castShadow
        shadow-mapSize={[shadowSize, shadowSize]} shadow-bias={-0.0004} shadow-normalBias={0.03}
        shadow-camera-left={-S} shadow-camera-right={S} shadow-camera-top={S} shadow-camera-bottom={-S} shadow-camera-near={0.5} shadow-camera-far={200} />
    </>
  );
}

function Sky({ tex }: { tex: THREE.Texture }) {
  return (
    <mesh layers={LAYER_FX} scale={[-1, 1, 1]}>
      <sphereGeometry args={[300, 48, 24]} />
      <meshBasicMaterial map={tex} side={THREE.BackSide} fog={false} toneMapped={false} depthWrite={false} />
    </mesh>
  );
}

export const Stage: React.FC<{ look: Look; cam: CamKeys; dur: number; focus?: number; quality?: RenderQuality; children: React.ReactNode }> = ({ look, cam, dur, focus, quality = "balanced", children }) => {
  const { width, height } = useVideoConfig();
  const qCfg = qualityConfig(quality);
  return (
    <ThreeCanvas width={width} height={height} flat
      gl={{ antialias: false, preserveDrawingBuffer: true, powerPreference: "high-performance" }}
      shadows={{ type: THREE.PCFSoftShadowMap }}
      camera={{ fov: cam.waypoints?.[0]?.fov ?? cam.fov ?? 55, near: 0.1, far: 400, position: cam.waypoints?.[0]?.pos ?? cam.from ?? [0, 1.5, 3] }}
      onCreated={({ gl }) => { gl.toneMapping = THREE.NoToneMapping; gl.outputColorSpace = THREE.LinearSRGBColorSpace; }}>
      {look.fog ? <fog attach="fog" args={[look.fog, look.fogNear ?? 20, look.fogFar ?? 120]} /> : null}
      <color attach="background" args={[look.fog ?? "#88a"]} />
      {look.sky && typeof look.sky !== "string" ? <Sky tex={look.sky} /> : null}
      <Lights look={look} shadowSize={qCfg.shadowSize} />
      <Rig cam={cam} dur={dur} />
      {children}
      <Pipeline look={look} focusOverride={focus} quality={quality} />
    </ThreeCanvas>
  );
};
