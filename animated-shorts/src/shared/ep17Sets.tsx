// ep16 sets — rebuilt directly from reference frames (see STYLE_BIBLE.md).
import React from "react";
import * as THREE from "three";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, Look } from "../engine/Stage";

/** Shared Ling post look: line boil on twos, watercolor paper, grain, low saturation, warm highlights / cool shadows */
const LING_POST = { boil: 1.7, boilFps: 10, paper: 1, grain: 0.045, saturation: 0.84, ink: 0.95 } as const;

// ---------------------------------------------------------------------------
// 1. SUNSET ALLEY (ref 1.mp4 @0:03 — two friends laughing, back-lit hazy alley)
// ---------------------------------------------------------------------------
export const alleyLook: Look = {
  ...LING_POST,
  fog: "#E9C9A0", fogNear: 6, fogFar: 34,
  sun: { pos: [0, 9, -22], color: "#FFD9A6", intensity: 2.1, shadow: 16 },
  hemi: { sky: "#F3D8B5", ground: "#6A5A66", intensity: 0.95 },
  ambient: 0.16, exposure: 1.06, focus: 4.4, aperture: 0.2,
  warm: "#FFB574", cool: "#55617E", vignette: 0.42,
};

const Shutter: React.FC<{ pos: [number, number, number]; w: number; h: number; side: 1 | -1; color?: string }> = ({ pos, w, h, side, color = "#B89474" }) => (
  <group position={pos}>
    <Box size={[0.06, h, w]} pos={[0, h / 2, 0]} color={color} />
    {Array.from({ length: Math.floor(h / 0.22) }).map((_, i) => (
      <Box key={i} size={[0.03, 0.025, w * 0.98]} pos={[-side * 0.04, 0.12 + i * 0.22, 0]} color="#8C6E54" shadow={false} />
    ))}
  </group>
);

export const SunsetAlleySet: React.FC = () => {
  const blocks = [-2, -7, -12, -17, -22];
  return (
    <group>
      {/* Warm worn ground + glowing far end */}
      <Box size={[4.2, 0.2, 40]} pos={[0, -0.1, -12]} color="#C9A07A" shadow={false} />
      <mesh position={[0, 3, -31]} layers={LAYER_FX}><planeGeometry args={[6, 8]} /><meshBasicMaterial color="#FFF3DC" /></mesh>
      {/* Two building rows */}
      {([-1, 1] as const).map((side) => (
        <group key={side}>
          {blocks.map((z, i) => {
            const h = 7 + ((i * 37 + (side > 0 ? 11 : 0)) % 5);
            const col = side < 0 ? (i % 2 ? "#CDB596" : "#D8C2A3") : i % 2 ? "#D9A57E" : "#E2B48C";
            return (
              <group key={z}>
                <Box size={[2.4, h, 4.8]} pos={[side * 3.3, h / 2, z]} color={col} />
                {/* storefront shutter at street level */}
                <Shutter pos={[side * 2.08, 0, z + 0.4]} w={2.6} h={2.3} side={side} />
                {/* upper floor window + AC unit + small awning */}
                <mesh position={[side * 2.09, 3.6, z - 0.6]} rotation={[0, -side * Math.PI / 2, 0]} layers={LAYER_FX}>
                  <planeGeometry args={[1.0, 1.1]} /><meshBasicMaterial color={i % 2 ? "#F6D79E" : "#8E8F95"} />
                </mesh>
                <Box size={[0.42, 0.42, 0.72]} pos={[side * 1.95, 4.6, z + 1.0]} color="#E9E2D6" />
                <Box size={[0.5, 0.06, 1.4]} pos={[side * 1.86, 3.0, z - 0.6]} rot={[0, 0, side * 0.25]} color="#D5CEC2" />
              </group>
            );
          })}
        </group>
      ))}
      {/* Red tiled awning & vending machine on the left foreground */}
      <Box size={[1.3, 0.1, 2.6]} pos={[-1.55, 3.0, 0.8]} rot={[0, 0, 0.42]} color="#B2533F" />
      <group position={[-1.6, 0, 1.2]}>
        <Box size={[0.75, 1.9, 0.7]} pos={[0, 0.95, 0]} color="#A84536" />
        <mesh position={[0.38, 1.15, 0]} rotation={[0, Math.PI / 2, 0]} layers={LAYER_FX}><planeGeometry args={[0.55, 1.2]} /><meshBasicMaterial color="#F4F1EA" /></mesh>
      </group>
      <Box size={[0.55, 0.5, 0.5]} pos={[-1.5, 0.25, 2.2]} color="#9C9A97" />
      <Box size={[0.6, 0.5, 0.6]} pos={[1.55, 0.25, 0.4]} color="#B2865C" />
      {/* Glowing paper lanterns */}
      {[[1.75, 2.6, -1.5], [1.7, 2.7, -6.0], [-1.7, 2.8, -10.5]].map((p, i) => (
        <group key={i} position={p as [number, number, number]}>
          <mesh><sphereGeometry args={[0.22, 14, 10]} /><meshStandardMaterial color="#F08A3C" emissive="#FF8A30" emissiveIntensity={1.4} /></mesh>
          <pointLight color="#FF9A4A" intensity={3.2} distance={4.5} decay={2} />
        </group>
      ))}
      {/* Tangled overhead wires */}
      {Array.from({ length: 7 }).map((_, i) => (
        <Cyl key={i} r={0.012} h={4.6} pos={[0, 5.4 + (i % 3) * 0.35, -3 - i * 3.2]} rot={[0, 0, Math.PI / 2 + (i % 2 ? 0.08 : -0.06)]} color="#2A2420" />
      ))}
      {/* Bush (soft round dark mass) */}
      <mesh position={[-1.85, 0.7, 3.2]}><sphereGeometry args={[0.75, 16, 12]} /><meshStandardMaterial color="#3E5A44" roughness={1} /></mesh>
    </group>
  );
};

// ---------------------------------------------------------------------------
// 2. GIANT SHADOW WALL (ref 1.mp4 @2:00 — tiny worried character, huge blurred shadow behind)
// ---------------------------------------------------------------------------
export const shadowWallLook: Look = {
  ...LING_POST,
  fog: "#2A2420", fogNear: 10, fogFar: 30,
  sun: { pos: [0.2, 1.1, 5.5], color: "#FFE2B8", intensity: 0.0, shadow: 8 },
  hemi: { sky: "#C9A982", ground: "#3A2E28", intensity: 0.55 },
  ambient: 0.1, exposure: 1.08, focus: 2.8, aperture: 0.28,
  warm: "#FFC890", cool: "#5A5266", vignette: 0.55,
};

export const ShadowWallSet: React.FC = () => (
  <group>
    <Box size={[14, 0.2, 10]} pos={[0, -0.1, 0]} color="#5E4A3C" shadow={false} />
    <Box size={[14, 7, 0.2]} pos={[0, 3.4, -2.2]} color="#D8BE9C" />
    {/* Low warm spot behind the camera → enormous soft shadow on the wall */}
    <spotLight position={[0.6, 0.9, 3.2]} target-position={[0, 1.2, -2.2]} angle={0.9} penumbra={0.6} intensity={42} distance={14} decay={1.6}
      color="#FFD9A8" castShadow shadow-mapSize={[1024, 1024]} shadow-radius={9} shadow-bias={-0.0006} />
    {/* thin sketchy door frame edge on the left (ref) */}
    <Box size={[0.08, 4.5, 0.08]} pos={[-3.2, 2.2, -2.05]} color="#3A2A22" />
  </group>
);

// ---------------------------------------------------------------------------
// 3. POV PHONE (ref 2.mp4 @0:21 — two brush arms holding a phone, chat bubbles, dark room)
// ---------------------------------------------------------------------------
export const povPhoneLook: Look = {
  ...LING_POST,
  fog: "#10141C", fogNear: 4, fogFar: 14,
  sun: { pos: [0, 4, 2], color: "#7F96C2", intensity: 0.35, shadow: 6 },
  hemi: { sky: "#2C3A55", ground: "#12151C", intensity: 0.45 },
  ambient: 0.1, exposure: 1.05, focus: 1.35, aperture: 0.32,
  warm: "#C8D8FF", cool: "#24345C", vignette: 0.6,
};

export const PovPhoneSet: React.FC<{ time: number; bubbles: number }> = ({ time, bubbles }) => (
  <group>
    {/* dark floor planks seen from above */}
    <Box size={[8, 0.1, 8]} pos={[0, -0.6, 0]} color="#2A2E36" shadow={false} />
    {Array.from({ length: 8 }).map((_, i) => (
      <Box key={i} size={[0.02, 0.02, 8]} pos={[-3.5 + i, -0.54, 0]} color="#1A1C22" shadow={false} />
    ))}
    {/* phone */}
    <group position={[0, 0.0, 0]} rotation={[-Math.PI / 2 + 0.12, 0, 0.03 + Math.sin(time * 1.2) * 0.01]}>
      <Box size={[0.62, 1.22, 0.04]} pos={[0, 0, 0]} color="#1C1D22" />
      <mesh position={[0, 0, 0.022]} layers={LAYER_FX}><planeGeometry args={[0.56, 1.14]} /><meshBasicMaterial color="#BBD3EC" /></mesh>
      <mesh position={[0, 0.5, 0.024]} layers={LAYER_FX}><planeGeometry args={[0.56, 0.09]} /><meshBasicMaterial color="#9FB4CC" /></mesh>
      {[
        { x: -0.11, y: 0.33, w: 0.24, c: "#FFFFFF" },
        { x: -0.08, y: 0.19, w: 0.3, c: "#FFFFFF" },
        { x: 0.12, y: 0.02, w: 0.22, c: "#A6D8A2" },
        { x: -0.1, y: -0.15, w: 0.26, c: "#FFFFFF" },
        { x: 0.13, y: -0.31, w: 0.2, c: "#A6D8A2" },
      ].slice(0, bubbles).map((b, i) => (
        <group key={i} position={[b.x, b.y, 0.026]}>
          <mesh layers={LAYER_FX}><planeGeometry args={[b.w + 0.012, 0.102]} /><meshBasicMaterial color="#2A2A2A" /></mesh>
          <mesh position={[0, 0, 0.001]} layers={LAYER_FX}><planeGeometry args={[b.w, 0.09]} /><meshBasicMaterial color={b.c} /></mesh>
        </group>
      ))}
      <pointLight position={[0, 0, 0.5]} color="#BCD4F4" intensity={2.6} distance={3} decay={2} />
    </group>
  </group>
);

/** Thick tapered brush arm coming from the bottom of frame with a ✕ hand (POV) */
export const PovArm: React.FC<{ from: [number, number, number]; to: [number, number, number] }> = ({ from, to }) => {
  const a = new THREE.Vector3(...from), b = new THREE.Vector3(...to);
  const dir = b.clone().sub(a); const len = dir.length();
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  const m = a.clone().add(b).multiplyScalar(0.5);
  return (
    <group>
      <mesh position={m} quaternion={q} layers={LAYER_FX}><cylinderGeometry args={[0.018, 0.034, len, 8]} /><meshBasicMaterial color="#161312" /></mesh>
      <group position={to}>
        <mesh rotation={[Math.PI / 2, 0, Math.PI / 4]} layers={LAYER_FX}><cylinderGeometry args={[0.014, 0.018, 0.11, 6]} /><meshBasicMaterial color="#161312" /></mesh>
        <mesh rotation={[Math.PI / 2, 0, -Math.PI / 4]} layers={LAYER_FX}><cylinderGeometry args={[0.014, 0.018, 0.11, 6]} /><meshBasicMaterial color="#161312" /></mesh>
      </group>
    </group>
  );
};

// ---------------------------------------------------------------------------
// 4. BRIGHT SHOP / KINDERGARTEN SHELF (ref 1.mp4 @1:39–1:42 — shouting with speed lines)
// ---------------------------------------------------------------------------
export const shelfLook: Look = {
  ...LING_POST,
  fog: "#E6DED2", fogNear: 5, fogFar: 22,
  sun: { pos: [2, 6, 4], color: "#FFF4E2", intensity: 1.8, shadow: 10 },
  hemi: { sky: "#F2ECE2", ground: "#9C8C78", intensity: 0.9 },
  ambient: 0.2, exposure: 1.1, focus: 1.6, aperture: 0.42,
  warm: "#FFE2B6", cool: "#7A8494", vignette: 0.4,
};

export const ShelfSet: React.FC = () => (
  <group>
    <Box size={[12, 0.2, 10]} pos={[0, -0.1, 0]} color="#C7AE8A" shadow={false} />
    <Box size={[12, 5, 0.2]} pos={[0, 2.4, -2.4]} color="#ECE6DC" />
    <Box size={[9, 0.1, 0.6]} pos={[0, 1.05, -2.0]} color="#B58C5E" />
    <Box size={[9, 0.1, 0.6]} pos={[0, 1.85, -2.0]} color="#B58C5E" />
    {Array.from({ length: 16 }).map((_, i) => {
      const cols = ["#D8584A", "#E8B84A", "#6E9E78", "#C27AA8", "#5E8CB8", "#E8E2D2"];
      const tall = 0.25 + ((i * 7) % 4) * 0.08;
      return <Box key={i} size={[0.32, tall, 0.32]} pos={[-4 + i * 0.52, (i % 2 ? 1.85 : 1.05) + tall / 2 + 0.05, -2.0]} color={cols[i % cols.length]} />;
    })}
    {/* fluorescent ceiling bars */}
    {[-2.5, 0, 2.5].map((x) => <Box key={x} size={[1.6, 0.06, 0.2]} pos={[x, 4.2, -0.5]} color="#FFFFFF" emissive="#FFFFFF" emissiveIntensity={1.4} shadow={false} />)}
  </group>
);

// ---------------------------------------------------------------------------
// 5. DIM NIGHT WALL (ref 3.mp4 @1:03 — close-up gleeful face lit by a soft band of light)
// ---------------------------------------------------------------------------
export const dimNightLook: Look = {
  ...LING_POST,
  fog: "#232C3C", fogNear: 6, fogFar: 20,
  sun: { pos: [-3, 1.4, 3], color: "#FFF0D8", intensity: 2.0, shadow: 6 },
  hemi: { sky: "#5B6B88", ground: "#232633", intensity: 0.75 },
  ambient: 0.12, exposure: 1.04, focus: 1.55, aperture: 0.3,
  warm: "#FFDDB0", cool: "#3B4A70", vignette: 0.5,
};

export const DimNightWallSet: React.FC = () => (
  <group>
    <Box size={[10, 0.2, 8]} pos={[0, -0.1, 0]} color="#3A4252" shadow={false} />
    <Box size={[10, 5, 0.2]} pos={[0, 2.4, -1.6]} color="#5C677C" />
    <Box size={[3.2, 0.06, 0.06]} pos={[-1.8, 1.1, -1.48]} color="#2A3140" />
    <Box size={[0.06, 1.6, 0.06]} pos={[-3.38, 1.9, -1.48]} color="#2A3140" />
    {/* window-frame blocker that slices a shadow band across the face (ref) */}
    <Box size={[3, 0.25, 0.25]} pos={[-1.6, 1.95, 1.6]} color="#2A3140" />
  </group>
);
