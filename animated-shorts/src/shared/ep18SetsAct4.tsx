// ep18 Act 4 Sets — Emotional Payoff: Night Riverside Boardwalk under Warm Streetlamp (Shots 21, 22, 23)
// Shot 20 reuses SunsetAlleySet from ep17/sets.tsx with fresh wide cinematography & SoundRings.
import React from "react";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, Look } from "../engine/Stage";
import { LING_POST } from "./ep18SetsAct1";

export const nightRiversideLook: Look = {
  ...LING_POST,
  fog: "#162034", fogNear: 7, fogFar: 32,
  sun: { pos: [-2.8, 4.6, 1.4], color: "#FFD596", intensity: 1.65, shadow: 14 },
  hemi: { sky: "#364F78", ground: "#1C2434", intensity: 0.62 },
  ambient: 0.12, exposure: 1.08, focus: 3.1, aperture: 0.24,
  warm: "#FFC678", cool: "#284068", vignette: 0.46,
};

export const nightRiversideMacroLook: Look = {
  ...nightRiversideLook,
  sun: { pos: [-3.2, 2.2, 2.2], color: "#FFD596", intensity: 2.0, shadow: 8 },
  hemi: { sky: "#425F8E", ground: "#1F283A", intensity: 0.72 },
  focus: 1.25, aperture: 0.30, vignette: 0.50,
};

export const NightRiversideSet: React.FC<{ time: number; showBenchCan?: boolean }> = ({ time, showBenchCan = true }) => (
  <group>
    {/* Stone riverside promenade */}
    <Box size={[24, 0.24, 5.2]} pos={[0, -0.12, 0.4]} color="#424B5C" shadow={false} />
    <Box size={[24, 0.22, 0.26]} pos={[0, 0.08, -2.1]} color="#545F72" />

    {/* Iron riverside railings */}
    <Box size={[24, 0.07, 0.07]} pos={[0, 1.05, -2.1]} color="#2A3240" />
    <Box size={[24, 0.04, 0.04]} pos={[0, 0.58, -2.1]} color="#2A3240" />
    {Array.from({ length: 19 }).map((_, i) => (
      <Cyl key={i} r={0.025} h={1.04} pos={[-9 + i, 0.52, -2.1]} color="#2A3240" />
    ))}

    {/* Dark river water + shimmering golden city reflections (LAYER_FX) */}
    <Box size={[36, 0.1, 18]} pos={[0, -1.6, -11.5]} color="#131D30" shadow={false} />
    {Array.from({ length: 14 }).map((_, i) => {
      const rx = -8.5 + i * 1.35 + Math.sin(time * 2.2 + i) * 0.14;
      const rz = -5.5 - (i % 4) * 1.7;
      const w = 0.75 + Math.sin(time * 3.1 + i * 1.7) * 0.22;
      return (
        <mesh key={i} position={[rx, -1.52, rz]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
          <planeGeometry args={[w, 0.16]} />
          <meshBasicMaterial color={i % 3 === 0 ? "#FFD282" : "#F0AE5A"} transparent opacity={0.34 + Math.sin(time * 2.5 + i) * 0.1} />
        </mesh>
      );
    })}

    {/* Distant city skyline across the river with warm lit dots (LAYER_FX) */}
    {[-11, -7.5, -4.2, -0.8, 2.8, 6.2, 9.8].map((x, i) => {
      const h = 4.2 + (i % 3) * 2.1;
      return (
        <group key={x} position={[x, h / 2 - 1.5, -19.5]}>
          <Box size={[2.5, h, 1.6]} pos={[0, 0, 0]} color="#192438" shadow={false} />
          <mesh position={[0, 0.4, 0.84]} layers={LAYER_FX}>
            <planeGeometry args={[0.36, 0.28]} /><meshBasicMaterial color="#F8CF82" />
          </mesh>
          <mesh position={[0.6, -0.4, 0.84]} layers={LAYER_FX}>
            <planeGeometry args={[0.32, 0.24]} /><meshBasicMaterial color="#EAB866" />
          </mesh>
        </group>
      );
    })}

    {/* Hero warm streetlamp + secondary promenade lamps fading into the distance */}
    {[-1.9, 4.2, 9.6, -7.8].map((x, idx) => (
      <group key={x} position={[x, 0, -1.85]}>
        <Cyl r={0.06} r2={0.045} h={4.4} pos={[0, 2.2, 0]} color="#252C38" />
        <Box size={[0.85, 0.08, 0.10]} pos={[0.38, 4.35, 0]} color="#252C38" />
        <mesh position={[0.76, 4.24, 0]} layers={LAYER_FX}>
          <sphereGeometry args={[0.18, 12, 10]} /><meshBasicMaterial color="#FFE9BA" />
        </mesh>
        {idx < 2 ? (
          <pointLight position={[0.76, 3.9, 0.35]} color="#FFC87A" intensity={idx === 0 ? 9.2 : 5.2} distance={10} decay={1.6} />
        ) : null}
        {/* Subtle volumetric light cone under the hero lamp (LAYER_FX) */}
        {idx === 0 ? (
          <mesh position={[0.76, 2.15, 0.12]} layers={LAYER_FX}>
            <coneGeometry args={[2.1, 4.1, 16, 1, true]} />
            <meshBasicMaterial color="#FFE2A8" transparent opacity={0.055} side={2} depthWrite={false} />
          </mesh>
        ) : null}
      </group>
    ))}

    {/* Wooden riverside bench under the hero lamp */}
    <group position={[0, 0, -0.78]}>
      <Box size={[2.4, 0.08, 0.56]} pos={[0, 0.48, 0]} color="#7D5C43" />
      <Box size={[2.4, 0.42, 0.07]} pos={[0, 0.78, -0.26]} rot={[-0.14, 0, 0]} color="#7D5C43" />
      <Box size={[0.10, 0.48, 0.48]} pos={[-0.98, 0.24, 0]} color="#262C36" />
      <Box size={[0.10, 0.48, 0.48]} pos={[0.98, 0.24, 0]} color="#262C36" />
      {/* Cold drink can placed right in the middle between A and B */}
      {showBenchCan ? (
        <group position={[0, 0.60, 0.06]}>
          <Cyl r={0.044} r2={0.044} h={0.15} pos={[0, 0, 0]} color="#7CB4D8" />
          <Cyl r={0.042} r2={0.042} h={0.015} pos={[0, 0.08, 0]} color="#E6ECF2" />
        </group>
      ) : null}
    </group>

    {/* Overhanging willow/park tree on far right + gently drifting leaves */}
    <group position={[5.6, 0, 1.4]}>
      <Cyl r={0.14} r2={0.10} h={2.8} pos={[0, 1.4, 0]} color="#3F342C" />
      <mesh position={[-0.4, 3.1, 0]}><sphereGeometry args={[1.2, 12, 10]} /><meshStandardMaterial color="#364C42" roughness={0.95} /></mesh>
    </group>
    {[0, 1, 2, 3].map((i) => {
      const x = 3.2 - ((time * 0.55 + i * 1.9) % 7.2);
      const y = 2.6 - ((time * 0.35 + i * 0.7) % 2.4);
      return (
        <Box key={i} size={[0.09, 0.02, 0.05]} pos={[x, y, 0.9 + (i % 2) * 0.5]} rot={[0.4, time * 1.6 + i, 0.5]} color="#C89C60" shadow={false} />
      );
    })}
  </group>
);
