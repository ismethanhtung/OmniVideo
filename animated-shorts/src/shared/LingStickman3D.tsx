import React, { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { LAYER_CHAR, V3 } from "../engine/Stage";

export type LingMood =
  | "calm"
  | "happy"
  | "laugh"
  | "anxious"
  | "sad"
  | "wow"
  | "smirk"
  | "back";

export type LingPose =
  | "stand"
  | "wave"
  | "sit-eat"
  | "sit-phone"
  | "walk-away"
  | "run"
  | "reach";

export interface LingStickmanProps {
  pos: V3;
  rotY?: number;
  mood?: LingMood;
  pose?: LingPose;
  time?: number;
  blink?: boolean;
  hasGlasses?: boolean;
  /** Subtle extra head tilt in radians [pitch, yaw, roll] */
  headTilt?: V3;
  /** Uniform scale multiplier (default 1.0 = ~1.72m tall) */
  scale?: number;
  /** Custom face tint (default warm paper white #f0ece3) */
  headColor?: string;
}

// Shared 3-band cel-shading gradient map matching Blender EEVEE Shader-to-RGB ColorRamp
let SHARED_TOON_GRADIENT: THREE.DataTexture | null = null;
function getToonGradient(): THREE.DataTexture {
  if (SHARED_TOON_GRADIENT) return SHARED_TOON_GRADIENT;
  // 4-step sharp cel-shading: deep cool shadow -> mid shadow -> warm lit -> bright highlight
  const data = new Uint8Array([
    102, 108, 124, 255,
    176, 178, 186, 255,
    244, 240, 232, 255,
    255, 253, 248, 255,
  ]);
  const tex = new THREE.DataTexture(data, 4, 1, THREE.RGBAFormat);
  tex.minFilter = THREE.NearestFilter;
  tex.magFilter = THREE.NearestFilter;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  SHARED_TOON_GRADIENT = tex;
  return tex;
}

/**
 * Draws crisp, expressive hand-drawn facial features on a transparent 512x512 canvas
 * so the 3D cel-shaded sphere lighting underneath shines right through the face!
 */
function drawLingFaceCanvas(
  canvas: HTMLCanvasElement,
  mood: LingMood,
  blink: boolean,
  hasGlasses: boolean,
  time: number,
) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const W = canvas.width;
  const H = canvas.height;
  ctx.clearRect(0, 0, W, H);
  if (mood === "back") return;

  const INK = "#151413";
  ctx.strokeStyle = INK;
  ctx.fillStyle = INK;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  const cx = W * 0.5;
  const eyeY = H * 0.45;
  const eyeDx = W * 0.145;
  const eyeRx = W * 0.105;
  const eyeRy = H * 0.095;

  // Optional soft blush cheeks
  if (mood === "happy" || mood === "laugh" || mood === "sad") {
    ctx.save();
    ctx.fillStyle = "rgba(232, 118, 108, 0.28)";
    ctx.beginPath();
    ctx.ellipse(cx - eyeDx * 1.45, eyeY + H * 0.13, W * 0.07, H * 0.036, 0, 0, Math.PI * 2);
    ctx.ellipse(cx + eyeDx * 1.45, eyeY + H * 0.13, W * 0.07, H * 0.036, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // ---- EYES ----
  if (blink || mood === "laugh") {
    // Happy curved closed arcs (^ ^)
    ctx.lineWidth = 12;
    for (const side of [-1, 1]) {
      const ex = cx + side * eyeDx;
      ctx.beginPath();
      if (mood === "laugh") {
        ctx.moveTo(ex - eyeRx * 0.85, eyeY + 12);
        ctx.quadraticCurveTo(ex, eyeY - 38, ex + eyeRx * 0.85, eyeY + 12);
      } else {
        ctx.moveTo(ex - eyeRx * 0.82, eyeY + 4);
        ctx.quadraticCurveTo(ex, eyeY + 18, ex + eyeRx * 0.82, eyeY + 4);
      }
      ctx.stroke();
    }
  } else if (mood === "anxious" || mood === "wow") {
    // Wide circular startled eyes with pinpoint pupils (exact 2.mp4 00:17 look!)
    const r = mood === "wow" ? eyeRx * 1.15 : eyeRx * 1.05;
    const jitterX = mood === "anxious" ? Math.sin(time * 28) * 2.5 : 0;
    const jitterY = mood === "anxious" ? Math.cos(time * 24) * 2.0 : 0;
    for (const side of [-1, 1]) {
      const ex = cx + side * (eyeDx + 4);
      ctx.lineWidth = 10;
      ctx.fillStyle = "rgba(255,255,255,0.45)";
      ctx.beginPath();
      ctx.arc(ex, eyeY, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = INK;
      ctx.beginPath();
      ctx.arc(ex + jitterX, eyeY + jitterY, 8.5, 0, Math.PI * 2);
      ctx.fill();
    }
    // Raised worried eyebrows
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.moveTo(cx - eyeDx - 36, eyeY - r - 18);
    ctx.quadraticCurveTo(cx - eyeDx, eyeY - r - 34, cx - eyeDx + 32, eyeY - r - 14);
    ctx.moveTo(cx + eyeDx - 32, eyeY - r - 14);
    ctx.quadraticCurveTo(cx + eyeDx, eyeY - r - 34, cx + eyeDx + 36, eyeY - r - 18);
    ctx.stroke();
  } else if (mood === "sad") {
    // Heavy-lidded drooping eyes (exact 2.mp4 01:30 / 02:25 look!)
    for (const side of [-1, 1]) {
      const ex = cx + side * eyeDx;
      ctx.lineWidth = 10;
      ctx.fillStyle = "rgba(255,255,255,0.35)";
      ctx.beginPath();
      ctx.ellipse(ex, eyeY + 8, eyeRx * 0.95, eyeRy * 0.85, 0, 0, Math.PI);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Pupil
      ctx.fillStyle = INK;
      ctx.beginPath();
      ctx.arc(ex, eyeY + 22, 8, 0, Math.PI * 2);
      ctx.fill();

      // Worried slanted brow
      ctx.lineWidth = 9;
      ctx.beginPath();
      ctx.moveTo(ex - side * 42, eyeY - 26);
      ctx.lineTo(ex + side * 38, eyeY - 46);
      ctx.stroke();
    }
    // Shimmering teardrops at outer corners
    for (const side of [-1, 1]) {
      const tx = cx + side * (eyeDx + eyeRx * 0.88);
      const ty = eyeY + 18 + Math.sin(time * 4 + side) * 4;
      ctx.fillStyle = "#E8F4FA";
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(tx, ty - 14);
      ctx.quadraticCurveTo(tx + side * 16, ty + 14, tx, ty + 22);
      ctx.quadraticCurveTo(tx - side * 14, ty + 14, tx, ty - 14);
      ctx.fill();
      ctx.stroke();
    }
  } else {
    // calm, happy, smirk: iconic Ling half-lidded or round expressive eyes!
    const halfLid = mood === "calm" || mood === "smirk";
    for (const side of [-1, 1]) {
      const ex = cx + side * eyeDx;
      ctx.lineWidth = 10;
      ctx.fillStyle = "rgba(255,255,255,0.36)";
      ctx.beginPath();
      if (halfLid) {
        ctx.arc(ex, eyeY + 2, eyeRx * 0.95, 0.02 * Math.PI, 0.98 * Math.PI);
        ctx.closePath();
      } else {
        ctx.ellipse(ex, eyeY, eyeRx * 0.96, eyeRy * 0.96, 0, 0, Math.PI * 2);
      }
      ctx.fill();
      ctx.stroke();

      // Pupil
      ctx.fillStyle = INK;
      const pOffX = mood === "smirk" ? 12 : 0;
      const pOffY = halfLid ? 16 : 4;
      ctx.beginPath();
      ctx.arc(ex + pOffX, eyeY + pOffY, 8.5, 0, Math.PI * 2);
      ctx.fill();

      // Subtle brow
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.moveTo(ex - 30, eyeY - 42);
      ctx.quadraticCurveTo(ex, eyeY - 52, ex + 30, eyeY - 40);
      ctx.stroke();
    }
  }

  // Optional round glasses
  if (hasGlasses) {
    ctx.lineWidth = 7;
    ctx.strokeStyle = INK;
    ctx.beginPath();
    ctx.arc(cx - eyeDx, eyeY + 4, eyeRx * 1.15, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx + eyeDx, eyeY + 4, eyeRx * 1.15, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx - eyeDx + eyeRx * 1.15, eyeY + 4);
    ctx.lineTo(cx + eyeDx - eyeRx * 1.15, eyeY + 4);
    ctx.stroke();
  }

  // Sweat drop for anxious mood
  if (mood === "anxious") {
    const sx = cx + W * 0.29;
    const sy = H * 0.30 + Math.sin(time * 5) * 4;
    ctx.fillStyle = "#F0FAFF";
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(sx, sy - 26);
    ctx.quadraticCurveTo(sx + 24, sy + 14, sx, sy + 28);
    ctx.quadraticCurveTo(sx - 24, sy + 14, sx, sy - 26);
    ctx.fill();
    ctx.stroke();
  }

  // ---- MOUTH ----
  const my = H * 0.67;
  ctx.lineWidth = 10.5;
  ctx.strokeStyle = INK;

  if (mood === "laugh") {
    // Wide joyful open D-smile with crimson interior & pink tongue (exact 2.mp4 00:07 look!)
    ctx.fillStyle = "#6B2428";
    ctx.beginPath();
    ctx.moveTo(cx - 72, my - 14);
    ctx.quadraticCurveTo(cx, my - 2, cx + 72, my - 14);
    ctx.quadraticCurveTo(cx + 58, my + 66, cx, my + 66);
    ctx.quadraticCurveTo(cx - 58, my + 66, cx - 72, my - 14);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Tongue highlight
    ctx.fillStyle = "#D46A6A";
    ctx.beginPath();
    ctx.ellipse(cx, my + 44, 34, 16, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (mood === "happy" || mood === "calm") {
    ctx.beginPath();
    ctx.moveTo(cx - 48, my - 4);
    ctx.quadraticCurveTo(cx, my + (mood === "happy" ? 32 : 22), cx + 48, my - 4);
    ctx.stroke();
  } else if (mood === "smirk") {
    ctx.beginPath();
    ctx.moveTo(cx - 38, my + 4);
    ctx.quadraticCurveTo(cx + 8, my + 24, cx + 48, my - 14);
    ctx.stroke();
  } else if (mood === "anxious") {
    // Signature wavy anxious mouth (exact 2.mp4 00:17!)
    ctx.beginPath();
    ctx.moveTo(cx - 54, my + 8);
    ctx.quadraticCurveTo(cx - 36, my - 14, cx - 18, my + 8);
    ctx.quadraticCurveTo(cx, my + 26, cx + 18, my + 8);
    ctx.quadraticCurveTo(cx + 36, my - 14, cx + 54, my + 8);
    ctx.stroke();
  } else if (mood === "sad") {
    ctx.beginPath();
    ctx.moveTo(cx - 44, my + 22);
    ctx.quadraticCurveTo(cx, my - 14, cx + 44, my + 22);
    ctx.stroke();
  } else if (mood === "wow") {
    ctx.fillStyle = "#5B2323";
    ctx.beginPath();
    ctx.ellipse(cx, my + 10, 26, 36, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
}

/**
 * Helper to draw a 3D cylindrical limb segment connecting point A -> B.
 */
const LimbSegment: React.FC<{ a: V3; b: V3; r?: number; color?: string }> = ({
  a,
  b,
  r = 0.022,
  color = "#141312",
}) => {
  const { pos, quat, len } = useMemo(() => {
    const va = new THREE.Vector3(...a);
    const vb = new THREE.Vector3(...b);
    const mid = va.clone().add(vb).multiplyScalar(0.5);
    const dir = vb.clone().sub(va);
    const length = Math.max(0.001, dir.length());
    const q = new THREE.Quaternion().setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      dir.clone().normalize(),
    );
    return { pos: [mid.x, mid.y, mid.z] as V3, quat: q, len: length };
  }, [a[0], a[1], a[2], b[0], b[1], b[2]]);

  return (
    <mesh position={pos} quaternion={quat} layers={LAYER_CHAR} castShadow>
      <cylinderGeometry args={[r, r, len, 8]} />
      <meshBasicMaterial color={color} />
    </mesh>
  );
};

/**
 * Signature 3D `✕` cross stickman hand matching `public/video/2.mp4`!
 */
const CrossHand3D: React.FC<{ pos: V3; size?: number }> = ({ pos, size = 0.09 }) => (
  <group position={pos}>
    <mesh rotation={[0, 0, Math.PI * 0.25]} layers={LAYER_CHAR}>
      <cylinderGeometry args={[0.015, 0.015, size, 6]} />
      <meshBasicMaterial color="#141312" />
    </mesh>
    <mesh rotation={[0, 0, -Math.PI * 0.25]} layers={LAYER_CHAR}>
      <cylinderGeometry args={[0.015, 0.015, size, 6]} />
      <meshBasicMaterial color="#141312" />
    </mesh>
  </group>
);

export const LingStickman3D: React.FC<LingStickmanProps> = ({
  pos,
  rotY = 0,
  mood = "calm",
  pose = "stand",
  time = 0,
  blink = false,
  hasGlasses = false,
  headTilt = [0, 0, 0],
  scale = 1,
  headColor = "#F0ECE3",
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const faceTex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 512;
    canvasRef.current = c;
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.minFilter = THREE.LinearFilter;
    t.magFilter = THREE.LinearFilter;
    return t;
  }, []);

  useEffect(() => {
    return () => {
      faceTex.dispose();
    };
  }, [faceTex]);

  // Redraw facial texture whenever mood / blink / time changes
  useFrame(() => {
    if (!canvasRef.current) return;
    drawLingFaceCanvas(canvasRef.current, mood, blink, hasGlasses, time);
    faceTex.needsUpdate = true;
  });

  const toonGradient = useMemo(() => getToonGradient(), []);

  // Subtle organic breathing & pose choreography
  const breath = Math.sin(time * 2.4) * 0.014;
  const isSeated = pose === "sit-eat" || pose === "sit-phone";
  const headR = 0.36;
  const hipY = isSeated ? 0.50 : 0.58 + breath * 0.5;
  const shY = isSeated ? 0.90 + breath : 1.00 + breath;
  const headY = shY + headR + 0.02;

  // Arms (shoulder -> elbow -> wrist)
  let lElbow: V3 = [-0.20, shY - 0.14, 0.04];
  let lWrist: V3 = [-0.26, shY - 0.34, 0.08];
  let rElbow: V3 = [0.20, shY - 0.14, 0.04];
  let rWrist: V3 = [0.26, shY - 0.34, 0.08];

  if (pose === "wave") {
    const waveAng = Math.sin(time * 7.5) * 0.14;
    rElbow = [0.24, shY + 0.04, 0.08];
    rWrist = [0.34 + waveAng, shY + 0.28, 0.12];
    lElbow = [-0.18, shY - 0.18, 0.03];
    lWrist = [-0.14, shY - 0.38, 0.04];
  } else if (pose === "sit-eat") {
    // Holding chopsticks & lifting ramen noodles!
    const lift = Math.sin(time * 3.2) * 0.05;
    lElbow = [-0.22, shY - 0.14, 0.14];
    lWrist = [-0.14, shY - 0.22, 0.28];
    rElbow = [0.24, shY - 0.10, 0.16];
    rWrist = [0.14, shY - 0.06 + lift, 0.30];
  } else if (pose === "sit-phone") {
    // Both hands holding glowing smartphone in lap/chest
    const tremble = mood === "anxious" ? Math.sin(time * 22) * 0.008 : 0;
    lElbow = [-0.26, shY - 0.12, 0.10];
    lWrist = [-0.08 + tremble, shY - 0.24, 0.26];
    rElbow = [0.26, shY - 0.12, 0.10];
    rWrist = [0.08 + tremble, shY - 0.24, 0.26];
  }

  // Legs (hip -> knee -> ankle -> flat horizontal foot)
  const stride = pose === "walk-away" ? Math.sin(time * 6.0) * 0.16 : 0;
  const lKnee: V3 = isSeated ? [-0.14, hipY - 0.06, 0.24] : [-0.11, hipY * 0.52, stride * 0.6];
  const lAnkle: V3 = isSeated ? [-0.14, 0.06, 0.28] : [-0.12, 0.02, stride];
  const rKnee: V3 = isSeated ? [0.14, hipY - 0.06, 0.24] : [0.11, hipY * 0.52, -stride * 0.6];
  const rAnkle: V3 = isSeated ? [0.14, 0.06, 0.28] : [0.12, 0.02, -stride];

  return (
    <group position={pos} rotation={[0, rotY, 0]} scale={[scale, scale, scale]}>
      {/* 3D CEL-SHADED SPHERICAL HEAD (receives real 3D lights + curved half-face shadow!) */}
      <group position={[0, headY, 0]} rotation={headTilt}>
        <mesh layers={LAYER_CHAR} castShadow receiveShadow>
          <sphereGeometry args={[headR, 32, 24]} />
          <meshToonMaterial color={headColor} gradientMap={toonGradient} />
        </mesh>

        {/* Crisp Bold Inverted-Hull Ink Outline */}
        <mesh layers={LAYER_CHAR}>
          <sphereGeometry args={[headR * 1.045, 32, 24]} />
          <meshBasicMaterial color="#141312" side={THREE.BackSide} />
        </mesh>

        {/* Curved Transparent Face Decal hugging the front (+Z) of the 3D sphere */}
        {mood !== "back" && (
          <mesh rotation={[0, 0, 0]} layers={LAYER_CHAR}>
            <sphereGeometry
              args={[
                headR + 0.005,
                24,
                18,
                Math.PI * 0.16,
                Math.PI * 0.68,
                Math.PI * 0.16,
                Math.PI * 0.68,
              ]}
            />
            <meshBasicMaterial
              map={faceTex}
              transparent
              depthWrite={false}
              toneMapped={false}
            />
          </mesh>
        )}
      </group>

      {/* SLENDER SPINE */}
      <LimbSegment a={[0, hipY, 0]} b={[0, shY + 0.03, 0]} r={0.022} />

      {/* 2-SEGMENT ARMS + SIGNATURE `✕` CROSS HANDS */}
      <LimbSegment a={[0, shY, 0]} b={lElbow} r={0.019} />
      <LimbSegment a={lElbow} b={lWrist} r={0.018} />
      <CrossHand3D pos={lWrist} />

      <LimbSegment a={[0, shY, 0]} b={rElbow} r={0.019} />
      <LimbSegment a={rElbow} b={rWrist} r={0.018} />
      <CrossHand3D pos={rWrist} />

      {/* 2-SEGMENT LEGS + HORIZONTAL FLAT FEET */}
      <LimbSegment a={[0, hipY, 0]} b={lKnee} r={0.020} />
      <LimbSegment a={lKnee} b={lAnkle} r={0.019} />
      <LimbSegment a={[lAnkle[0] - 0.08, lAnkle[1], lAnkle[2] + 0.04]} b={[lAnkle[0] + 0.08, lAnkle[1], lAnkle[2] + 0.04]} r={0.019} />

      <LimbSegment a={[0, hipY, 0]} b={rKnee} r={0.020} />
      <LimbSegment a={rKnee} b={rAnkle} r={0.019} />
      <LimbSegment a={[rAnkle[0] - 0.08, rAnkle[1], rAnkle[2] + 0.04]} b={[rAnkle[0] + 0.08, rAnkle[1], rAnkle[2] + 0.04]} r={0.019} />
    </group>
  );
};
