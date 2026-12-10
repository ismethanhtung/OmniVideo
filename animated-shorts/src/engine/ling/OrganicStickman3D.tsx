import React, { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { LAYER_CHAR, LAYER_FX, V3 } from "../Stage";
import { FACES, applyNaturalEyeLife, drawOrganicFaceCanvas, type FaceParams, type HairStyle } from "./faceRig";
import { POSES, type RigPose } from "./poseRig";

export interface OrganicStickmanProps {
  pos: V3;
  rotY?: number;
  face?: FaceParams;
  pose?: RigPose;
  /** Seconds. Pass a STEPPED time (OnTwos / steppedTime) so the character moves on twos like the reference. */
  time?: number;
  hasGlasses?: boolean;
  isBack?: boolean;
  /** Faceless matte crowd character (ref 4.mp4 @85s & 5.mp4 @1:57 grey crowd) — skips face canvas entirely */
  isBlank?: boolean;
  scale?: number;
  /** Base head paint (lit side takes the light colour, shadow side takes the ambient colour) */
  headColor?: string;
  hair?: HairStyle;
  /** Hand-drawn boil re-draws per second (reference ≈ 10). 0 disables boil. */
  boilFps?: number;
  /** Outline thickness multiplier (1 = reference mid-shot) */
  ink?: number;
  /** Render a soft ground contact shadow disc beneath the feet (ref 4.mp4 @1s, @85s, @197s) */
  contactShadow?: boolean;
  /** Natural periodic 2-drawing eye blinks measured from 5.mp4 (default true) */
  autoBlink?: boolean;
  /** Natural step-held pupil micro-saccades so eyes feel alive (default true) */
  autoSaccade?: boolean;
  /** Seed for independent blink/saccade rhythm across characters */
  blinkSeed?: number;
  /** Expressive character headwear from 5.mp4 */
  hat?: "none" | "cap" | "fedora";
  /** Minimalist dark ponytail silhouette (ref 5.mp4 @3:18) */
  ponytail?: boolean;
  /** Small ink bowtie (ref 5.mp4 @2:39) */
  bowtie?: boolean;
  /** Glowing translucent hollow chest gap metaphor (ref 5.mp4 @3:39 "缺口") */
  chestGap?: boolean;
}

const INK = "#1A1716";

// 2-tone HARD terminator calibrated from 1.mp4-4.mp4: cool dusty slate-blue shadow half vs warm cream lit half!
let GRADIENT: THREE.DataTexture | null = null;
function getTwoToneGradient(): THREE.DataTexture {
  if (GRADIENT) return GRADIENT;
  const data = new Uint8Array([140, 154, 176, 255, 140, 154, 176, 255, 255, 255, 255, 255, 255, 255, 255, 255]);
  const tex = new THREE.DataTexture(data, 4, 1, THREE.RGBAFormat);
  tex.minFilter = THREE.NearestFilter; tex.magFilter = THREE.NearestFilter; tex.generateMipmaps = false; tex.needsUpdate = true;
  GRADIENT = tex;
  return tex;
}

const h01 = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const bj = (drawing: number, ch: number) => h01(drawing * 13.37 + ch * 7.91) * 2 - 1;

/** Smooth 3D value noise on a direction (cheap, deterministic) */
function dirNoise(x: number, y: number, z: number, seed: number) {
  return (
    Math.sin(x * 3.1 + seed * 1.7) * 0.5 +
    Math.sin(y * 4.3 - seed * 2.3 + x * 1.3) * 0.3 +
    Math.sin(z * 5.7 + seed * 0.9 + y * 2.1) * 0.2
  );
}

function deformHead(v: THREE.Vector3, r: number) {
  const nx = v.x / r, ny = v.y / r;
  const ang = Math.atan2(ny, nx);
  const wob = 1 + Math.sin(ang * 2 + 0.55) * 0.012 + Math.cos(ang * 3 - 0.8) * 0.008;
  v.x *= 1.02 * wob; v.y *= 0.99 * wob;
}

function buildHead(headR: number) {
  const head = new THREE.SphereGeometry(headR, 40, 30);
  const p = head.attributes.position, t = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) { t.fromBufferAttribute(p, i); deformHead(t, headR); p.setXYZ(i, t.x, t.y, t.z); }
  head.computeVertexNormals();

  const faceR = headR + 0.005;
  const face = new THREE.SphereGeometry(faceR, 26, 20, Math.PI * 0.16, Math.PI * 0.68, Math.PI * 0.16, Math.PI * 0.68);
  const fp = face.attributes.position;
  for (let i = 0; i < fp.count; i++) { t.fromBufferAttribute(fp, i); deformHead(t, faceR); fp.setXYZ(i, t.x, t.y, t.z); }
  face.computeVertexNormals();

  // Concentric skull-hugging baseball cap (calibrated pixel-for-pixel from 5.mp4 @0:47 & @1:27)
  const capR = headR * 1.036;
  const capTheta = Math.PI * 0.322;
  const capDome = new THREE.SphereGeometry(capR, 36, 18, 0, Math.PI * 2, 0, capTheta);
  const cp = capDome.attributes.position;
  for (let i = 0; i < cp.count; i++) { t.fromBufferAttribute(cp, i); deformHead(t, capR); cp.setXYZ(i, t.x, t.y, t.z); }
  capDome.computeVertexNormals();

  const capOutR = capR * 1.038;
  const capDomeOut = new THREE.SphereGeometry(capOutR, 36, 18, 0, Math.PI * 2, 0, capTheta + 0.024);
  const cop = capDomeOut.attributes.position;
  for (let i = 0; i < cop.count; i++) { t.fromBufferAttribute(cop, i); deformHead(t, capOutR); cop.setXYZ(i, t.x, t.y, t.z); }
  capDomeOut.computeVertexNormals();

  const rimY = capR * Math.cos(capTheta);
  const rimR = capR * Math.sin(capTheta);

  // Curved crescent baseball visor anchored AT z=0 (= front rim) so pivoting never drops below rimY!
  const vShape = new THREE.Shape();
  const aSpan = 0.64;
  const zRoot = rimR * Math.cos(aSpan);
  const xHalf = rimR * Math.sin(aSpan) * 0.98;
  const billLen = headR * 0.54;
  // Local shape coords: origin (0, 0) is right at (x=0, z=zRoot) inside the dome rim!
  vShape.moveTo(-xHalf, 0);
  vShape.quadraticCurveTo(-xHalf * 0.92, (rimR - zRoot) + billLen * 0.86, 0, (rimR - zRoot) + billLen);
  vShape.quadraticCurveTo(xHalf * 0.92, (rimR - zRoot) + billLen * 0.86, xHalf, 0);
  vShape.lineTo(-xHalf, 0);
  const capVisor = new THREE.ExtrudeGeometry(vShape, {
    depth: 0.015,
    bevelEnabled: true,
    bevelThickness: 0.004,
    bevelSize: 0.004,
    bevelSegments: 2,
  });
  // ExtrudeGeometry extrudes along +Z; rotate +PI/2 around X so shape +Y becomes +Z (forward) and depth goes downward (-Y) from rimY!
  capVisor.rotateX(Math.PI / 2);
  capVisor.computeVertexNormals();

  // Fedora V-pinched crown profile (calibrated from 5.mp4 @2:49 mirror shot)
  const cw = headR * 0.88;
  const ch = headR * 0.56;
  const fShape = new THREE.Shape();
  fShape.moveTo(-cw, 0);
  fShape.lineTo(-cw * 0.92, ch * 0.92);
  fShape.lineTo(-cw * 0.36, ch * 1.04);
  fShape.lineTo(0, ch * 0.82);
  fShape.lineTo(cw * 0.38, ch * 1.06);
  fShape.lineTo(cw * 0.92, ch * 0.92);
  fShape.lineTo(cw, 0);
  fShape.closePath();
  const fedoraCrown = new THREE.ExtrudeGeometry(fShape, {
    depth: cw * 1.56,
    bevelEnabled: true,
    bevelThickness: 0.025,
    bevelSize: 0.022,
    bevelSegments: 3,
  });
  fedoraCrown.translate(0, 0, -cw * 0.78);
  fedoraCrown.computeVertexNormals();

  return { head, face, capDome, capDomeOut, capVisor, fedoraCrown, capR, capTheta, rimY, rimR };
}

/** Variable-thickness, boiling inverted-hull outline: heavier at the bottom/sides, re-rolled each drawing. */
function buildOutline(head: THREE.BufferGeometry, headR: number, drawing: number, ink: number) {
  const g = head.clone();
  const p = g.attributes.position, n = g.attributes.normal;
  const v = new THREE.Vector3(), nn = new THREE.Vector3();
  const base = headR * 0.040 * ink;
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i); nn.fromBufferAttribute(n, i);
    const pressure = 0.72 + 0.5 * (0.5 + 0.5 * dirNoise(nn.x, nn.y, nn.z, drawing * 0.73));
    const heavyBottom = 1 + Math.max(0, -nn.y) * 0.52 + Math.abs(nn.x) * 0.14;
    v.addScaledVector(nn, base * pressure * heavyBottom);
    p.setXYZ(i, v.x, v.y, v.z);
  }
  return g;
}

/** Slender tapered calligraphic ink limb segment (ref 4.mp4 thin delicate strokes) */
const Limb: React.FC<{ a: V3; b: V3; rTop?: number; rBot?: number }> = ({ a, b, rTop = 0.0115, rBot = 0.0125 }) => {
  const { pos, quat, len } = useMemo(() => {
    const va = new THREE.Vector3(...a), vb = new THREE.Vector3(...b);
    const dir = vb.clone().sub(va);
    const length = Math.max(0.001, dir.length());
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
    const m = va.add(vb).multiplyScalar(0.5);
    return { pos: [m.x, m.y, m.z] as V3, quat: q, len: length };
  }, [a[0], a[1], a[2], b[0], b[1], b[2]]);
  return (
    <mesh position={pos} quaternion={quat} layers={LAYER_CHAR} castShadow>
      <cylinderGeometry args={[rTop, rBot, len, 6]} />
      <meshBasicMaterial color={INK} />
    </mesh>
  );
};

/** Delicate tiny ✕ hand measured directly from 4.mp4 @1s, @85s, @197s */
const CrossHand: React.FC<{ pos: V3; size?: number; spin?: number }> = ({ pos, size = 0.072, spin = 0 }) => (
  <group position={pos} rotation={[0, 0, spin]}>
    <mesh rotation={[0, 0, Math.PI * 0.25]} layers={LAYER_CHAR} castShadow>
      <cylinderGeometry args={[0.0085, 0.010, size, 5]} /><meshBasicMaterial color={INK} />
    </mesh>
    <mesh rotation={[0, 0, -Math.PI * 0.25]} layers={LAYER_CHAR} castShadow>
      <cylinderGeometry args={[0.0085, 0.010, size, 5]} /><meshBasicMaterial color={INK} />
    </mesh>
  </group>
);

export const OrganicStickman3D: React.FC<OrganicStickmanProps> = ({
  pos, rotY = 0, face = FACES.calm, pose = POSES.idle, time = 0,
  hasGlasses = false, isBack = false, isBlank = false, scale = 1, headColor = "#F5F3EE",
  hair = "none", boilFps = 10, ink = 1, contactShadow = true,
  autoBlink = true, autoSaccade = true, blinkSeed,
  hat = "none", ponytail = false, bowtie = false, chestGap = false,
}) => {
  // Slender 4.mp4 proportions: slightly trimmer head + distinct visible neck gap below head
  const headR = 0.345;
  const drawing = boilFps > 0 ? Math.floor(time * boilFps) : 0;
  const geo = useMemo(() => buildHead(headR), []);
  const outline = useMemo(() => buildOutline(geo.head, headR, drawing, ink), [geo, drawing, ink]);
  useEffect(() => () => outline.dispose(), [outline]);
  useEffect(() => () => {
    geo.head.dispose();
    geo.face.dispose();
    geo.capDome.dispose();
    geo.capDomeOut.dispose();
    geo.capVisor.dispose();
    geo.fedoraCrown.dispose();
  }, [geo]);
  const grad = useMemo(() => getTwoToneGradient(), []);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const tex = useMemo(() => {
    if (isBlank) return null;
    const c = document.createElement("canvas"); c.width = 512; c.height = 512; canvasRef.current = c;
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    return t;
  }, [isBlank]);
  useEffect(() => () => tex?.dispose(), [tex]);

  // Inject natural seeded eye blinking + step-held micro-saccades (ref 5.mp4 living eyes!)
  const effSeed = blinkSeed ?? (Math.abs(pos[0] * 13.7 + pos[2] * 7.3) + 1.5);
  const liveFace = useMemo(
    () => (isBlank ? face : applyNaturalEyeLife(face, time, effSeed, autoBlink, autoSaccade)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [isBlank, JSON.stringify(face), time, effSeed, autoBlink, autoSaccade],
  );

  // Draw the face synchronously during render (NOT in useFrame) so Remotion <Freeze> never lags 1 frame
  const faceKey = isBlank ? "" : JSON.stringify(liveFace);
  useMemo(() => {
    if (isBlank || !canvasRef.current || !tex) return;
    drawOrganicFaceCanvas(canvasRef.current, liveFace, time, hasGlasses, isBack, { drawing, boil: boilFps > 0 ? 2.1 : 0, hair });
    tex.needsUpdate = true;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isBlank, faceKey, drawing, time, hasGlasses, isBack, hair, boilFps, tex]);

  // Living secondary motion sampled on stepped clock
  const breath = Math.sin(time * 2.4) * 0.010;
  const sway = Math.sin(time * 1.3) * 0.014;
  const j = (ch: number) => (boilFps > 0 ? bj(drawing, ch) * 0.004 : 0);
  const J = (p: V3, ch: number): V3 => [p[0] + j(ch), p[1] + j(ch + 1), p[2]];

  const hip: V3 = [0, 0.56 + breath * 0.35, 0];
  // Shoulder junction sits slightly BELOW chin so a crisp neck line is visible (exact 4.mp4 anatomy!)
  const neckTop: V3 = [pose.shoulder[0] + sway * 0.35, pose.shoulder[1] + 0.095 + breath, pose.shoulder[2]];
  const sh: V3 = [pose.shoulder[0] + sway * 0.3, pose.shoulder[1] + breath, pose.shoulder[2]];
  const headPos: V3 = [neckTop[0], neckTop[1] + headR - 0.01, neckTop[2]];

  const lE = J(pose.lElbow, 1), lW = J(pose.lWrist, 3), rE = J(pose.rElbow, 5), rW = J(pose.rWrist, 7);
  const lK = J(pose.lKnee, 9), lA = J(pose.lAnkle, 11), rK = J(pose.rKnee, 13), rA = J(pose.rAnkle, 15);

  // Authentic Ling L-shaped outward-forward feet (starts AT ankle, extends outward + forward: ┘ └ from front, └ └ from side!)
  // NEVER a clumsy centered ┴ T-bar!
  const lFootDir: V3 = pose.lFootTip ?? [-0.115, 0, 0.095];
  const rFootDir: V3 = pose.rFootTip ?? [0.115, 0, 0.095];
  const lToe: V3 = [lA[0] + lFootDir[0] + j(17), Math.max(0.01, lA[1] + lFootDir[1]), lA[2] + lFootDir[2]];
  const rToe: V3 = [rA[0] + rFootDir[0] + j(18), Math.max(0.01, rA[1] + rFootDir[1]), rA[2] + rFootDir[2]];

  const showGroundShadow = contactShadow && Math.abs(pose.bodyRot[2]) < 0.5 && pose.rootY > -0.25;

  return (
    <group position={[pos[0], pos[1] + pose.rootY, pos[2]]} rotation={[pose.bodyRot[0], rotY + pose.bodyRot[1], pose.bodyRot[2]]} scale={[scale, scale, scale]}>
      {/* Soft ground contact shadow oval beneath feet (ref 4.mp4 @1s, @85s, @197s) */}
      {showGroundShadow ? (
        <mesh position={[0, Math.max(0.008, -pose.rootY + 0.008), 0.04]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
          <circleGeometry args={[0.24, 18]} />
          <meshBasicMaterial color="#161414" transparent opacity={Math.max(0.06, 0.24 - Math.max(0, pose.rootY) * 0.4)} depthWrite={false} />
        </mesh>
      ) : null}

      <group position={headPos} rotation={[pose.headTilt[0], pose.headTilt[1], pose.headTilt[2] + sway]} scale={pose.headScale}>
        <mesh geometry={geo.head} layers={LAYER_CHAR} castShadow receiveShadow>
          <meshToonMaterial color={headColor} gradientMap={grad} />
        </mesh>
        <mesh geometry={outline} layers={LAYER_CHAR}>
          <meshBasicMaterial color={INK} side={THREE.BackSide} />
        </mesh>
        {!isBlank && tex ? (
          <mesh geometry={geo.face} layers={LAYER_CHAR}>
            <meshBasicMaterial map={tex} transparent depthWrite={false} toneMapped={false} />
          </mesh>
        ) : null}
        {/* Expressive headwear & hair silhouettes calibrated pixel-for-pixel from 5.mp4 (@0:47, @1:27, @2:49) */}
        {hat === "cap" ? (
          <group position={[0, 0, 0]} rotation={[-0.03, -0.68, 0.04]}>
            {/* Concentric dome + crisp inverted-hull ink outline */}
            <mesh geometry={geo.capDome} layers={LAYER_CHAR} receiveShadow>
              <meshToonMaterial color="#465D75" gradientMap={grad} />
            </mesh>
            <mesh geometry={geo.capDomeOut} layers={LAYER_CHAR}>
              <meshBasicMaterial color={INK} side={THREE.BackSide} />
            </mesh>
            {/* Hand-inked bottom rim contour hugging the cranium */}
            <mesh position={[0, geo.rimY, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[1.02, 1.0, 1.0]} layers={LAYER_CHAR}>
              <torusGeometry args={[geo.rimR * 1.005, 0.0085, 8, 36]} />
              <meshBasicMaterial color={INK} />
            </mesh>
            {/* Meridian panel seam lines over the crown */}
            {[-0.48, 0.48].map((ay, sIdx) => (
              <mesh
                key={`cap-seam-${sIdx}`}
                rotation={[0, Math.PI / 2 + ay, Math.PI / 2 - geo.capTheta]}
                layers={LAYER_CHAR}
              >
                <torusGeometry args={[geo.capR * 1.006, 0.0046, 6, 28, geo.capTheta * 2]} />
                <meshBasicMaterial color={INK} />
              </mesh>
            ))}
            {/* Top apex button + ink outline */}
            <mesh position={[0, geo.capR * 1.004, 0]} scale={[1, 0.45, 1]} layers={LAYER_CHAR}>
              <sphereGeometry args={[0.027, 12, 8]} />
              <meshToonMaterial color="#465D75" gradientMap={grad} />
            </mesh>
            <mesh position={[0, geo.capR * 1.004, 0]} scale={[1.28, 0.68, 1.28]} layers={LAYER_CHAR}>
              <sphereGeometry args={[0.027, 12, 8]} />
              <meshBasicMaterial color={INK} side={THREE.BackSide} />
            </mesh>
            {/* Seamlessly attached curved crescent visor pivoted right AT the front rim (zero gap, zero eye-blotch shadow!) */}
            <group position={[0, geo.rimY + 0.012, geo.rimR * Math.cos(0.64)]} rotation={[0.05, 0, 0]}>
              <mesh geometry={geo.capVisor} layers={LAYER_CHAR}>
                <meshToonMaterial color="#3B4F66" gradientMap={grad} />
              </mesh>
              <mesh geometry={geo.capVisor} position={[0, 0.002, 0]} scale={[1.045, 1.52, 1.042]} layers={LAYER_CHAR}>
                <meshBasicMaterial color={INK} side={THREE.BackSide} />
              </mesh>
            </group>
          </group>
        ) : null}
        {hat === "fedora" ? (
          <group position={[0, headR * 0.42, 0]} rotation={[-0.05, 0, -0.03]}>
            {/* Wide brim + ink outline */}
            <mesh layers={LAYER_CHAR} castShadow receiveShadow>
              <cylinderGeometry args={[headR * 1.44, headR * 1.48, 0.026, 28]} />
              <meshToonMaterial color="#434752" gradientMap={grad} />
            </mesh>
            <mesh scale={[1.032, 1.55, 1.032]} layers={LAYER_CHAR}>
              <cylinderGeometry args={[headR * 1.44, headR * 1.48, 0.026, 28]} />
              <meshBasicMaterial color={INK} side={THREE.BackSide} />
            </mesh>
            {/* V-pinched fedora crown + ink outline (ref 5.mp4 @2:49) */}
            <mesh geometry={geo.fedoraCrown} position={[0, 0.01, 0]} layers={LAYER_CHAR} castShadow>
              <meshToonMaterial color="#4B505C" gradientMap={grad} />
            </mesh>
            <mesh geometry={geo.fedoraCrown} position={[0, 0.008, 0]} scale={[1.045, 1.045, 1.045]} layers={LAYER_CHAR}>
              <meshBasicMaterial color={INK} side={THREE.BackSide} />
            </mesh>
            {/* Warm rust/terracotta ribbon band */}
            <mesh position={[0, 0.038, 0]} scale={[1.02, 1, 0.86]} layers={LAYER_CHAR}>
              <cylinderGeometry args={[headR * 0.93, headR * 0.95, 0.052, 24]} />
              <meshBasicMaterial color="#8A3E33" />
            </mesh>
          </group>
        ) : null}
        {ponytail ? (
          <group position={[headR * 0.88, headR * 0.18, -0.06]} rotation={[0, 0, -0.52]}>
            <mesh position={[0.12, -0.08, 0]} layers={LAYER_CHAR}>
              <coneGeometry args={[0.07, 0.34, 8]} />
              <meshBasicMaterial color="#201E22" />
            </mesh>
          </group>
        ) : null}
      </group>

      {/* Bowtie accessory (ref 5.mp4 @2:39) */}
      {bowtie ? (
        <group position={[sh[0], sh[1] + 0.055, sh[2] + 0.03]}>
          <mesh position={[-0.045, 0, 0]} rotation={[0, 0, -Math.PI / 2]} layers={LAYER_CHAR}>
            <coneGeometry args={[0.038, 0.09, 4]} /><meshBasicMaterial color={INK} />
          </mesh>
          <mesh position={[0.045, 0, 0]} rotation={[0, 0, Math.PI / 2]} layers={LAYER_CHAR}>
            <coneGeometry args={[0.038, 0.09, 4]} /><meshBasicMaterial color={INK} />
          </mesh>
        </group>
      ) : null}

      {/* Glowing translucent hollow chest wound ("缺口", ref 5.mp4 @3:39-3:54) */}
      {chestGap ? (
        <group position={[sh[0], sh[1] - 0.15, sh[2] + 0.04]}>
          <mesh layers={LAYER_FX}>
            <circleGeometry args={[0.155, 7]} />
            <meshBasicMaterial color="#FFF6DE" transparent opacity={0.55} depthWrite={false} toneMapped={false} />
          </mesh>
          <mesh position={[0, 0, 0.005]} layers={LAYER_FX}>
            <circleGeometry args={[0.125, 7]} />
            <meshBasicMaterial color="#3A3634" transparent opacity={0.62} depthWrite={false} />
          </mesh>
        </group>
      ) : null}

      {/* Spine + crisp visible neck segment */}
      <Limb a={hip} b={neckTop} rTop={0.0115} rBot={0.0135} />
      {/* Slender arms + delicate tiny ✕ hands */}
      <Limb a={sh} b={lE} rTop={0.011} rBot={0.010} /><Limb a={lE} b={lW} rTop={0.010} rBot={0.009} /><CrossHand pos={lW} spin={j(20) * 18} />
      <Limb a={sh} b={rE} rTop={0.011} rBot={0.010} /><Limb a={rE} b={rW} rTop={0.010} rBot={0.009} /><CrossHand pos={rW} spin={j(22) * 18} />
      {/* Slender legs + authentic L-shaped outward/forward feet */}
      <Limb a={hip} b={lK} rTop={0.0125} rBot={0.011} /><Limb a={lK} b={lA} rTop={0.011} rBot={0.010} />
      <Limb a={lA} b={lToe} rTop={0.0085} rBot={0.011} />
      <Limb a={hip} b={rK} rTop={0.0125} rBot={0.011} /><Limb a={rK} b={rA} rTop={0.011} rBot={0.010} />
      <Limb a={rA} b={rToe} rTop={0.0085} rBot={0.011} />
    </group>
  );
};
