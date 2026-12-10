// ep20 Act 4 Sets (Rich Adult Production Design — v2.3)
// Shot 22: PhoneFaceDownSet | Shot 23: MorningSunBalconySet
import React from "react";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, Look } from "../engine/Stage";
import {
  RoomTrim, DetailedCityWindow, StuffedBookshelf, DeskClutterPack, LushPottedPlant, WallPosterCluster,
} from "../engine/ling/decor3d";
import { LING_BRIGHT } from "../shared/ep19Sets";

// ---------------------------------------------------------------------------
// SHOT 22: 23:05 COZY ROOM — PLACING PHONE FACE-DOWN & TURNING LAMP OFF
// ---------------------------------------------------------------------------
export const phoneFaceDownLook = (lamp: number): Look => ({
  ...LING_BRIGHT,
  fog: lamp > 0.4 ? "#4E566E" : "#344668", fogNear: 7, fogFar: 24,
  sun: { pos: [-3.0, 4.2, 3.0], color: lamp > 0.4 ? "#FFE2B2" : "#B8D2FA", intensity: 1.2 + lamp * 0.6, shadow: 10 },
  hemi: { sky: "#86A6DC", ground: lamp > 0.4 ? "#846C58" : "#4A5874", intensity: 0.92 },
  ambient: 0.24, exposure: 1.12, focus: 2.6, aperture: 0.18,
  warm: "#FFD498", cool: "#5678BC", vignette: 0.28,
});

export const PhoneFaceDownSet: React.FC<{ lamp: number; placed: boolean; time?: number }> = ({ lamp, placed, time = 0 }) => (
  <group>
    <Box size={[12, 0.2, 10]} pos={[0, -0.1, 0]} color="#9E8268" shadow={false} />
    <Box size={[12, 5.2, 0.24]} pos={[0, 2.5, -2.0]} color="#C8B29C" />
    <RoomTrim w={12} d={10} h={5.2} backZ={-2.0} color="#6E5A4C" />
    {/* Detailed Cobalt-Blue Night Window with pleated curtains & city lights */}
    <DetailedCityWindow pos={[0.35, 2.28, -1.84]} w={2.55} h={2.05} skyColor="#5C80C0" curtainColor="#66708C" isNight />
    <WallPosterCluster pos={[-1.95, 1.98, -1.84]} />
    <StuffedBookshelf pos={[2.35, 0, -1.62]} w={1.10} h={2.05} />
    <LushPottedPlant pos={[-2.15, 0, -1.35]} scale={0.92} time={time} />

    {/* Detailed wooden study/bedside desk with drawers, notebooks, pen cup, mug, warm table lamp */}
    <Box size={[2.35, 0.08, 1.02]} pos={[0.25, 0.82, -0.72]} color="#8C6D52" />
    <Box size={[0.52, 0.78, 0.88]} pos={[-0.64, 0.39, -0.72]} color="#6E543E" />
    <Box size={[0.08, 0.82, 0.86]} pos={[1.34, 0.41, -0.72]} color="#644E3A" />
    <DeskClutterPack pos={[0.05, 0.86, -0.76]} time={time} />

    {/* Warm table lamp */}
    <Cyl r={0.07} r2={0.09} h={0.26} pos={[0.96, 0.98, -0.82]} color="#423C38" />
    <Cyl r={0.22} r2={0.14} h={0.24} pos={[0.96, 1.22, -0.82]} color="#F5E8CE" emissive="#FFCC7C" emissiveIntensity={lamp * 1.45} />
    <pointLight position={[0.96, 1.18, -0.45]} color="#FFD28E" intensity={0.4 + lamp * 5.2} distance={6.5} decay={1.8} />

    {/* Phone placed calmly face-down on desk once placed === true */}
    {placed ? (
      <Box size={[0.16, 0.025, 0.28]} pos={[0.24, 0.875, -0.56]} rot={[0, 0.18, 0]} color="#252932" />
    ) : null}
  </group>
);

// ---------------------------------------------------------------------------
// SHOT 23: GLORIOUS 07:15 SUNNY MORNING BALCONY (Terrace Bistro Table, Multi-Plants, Detailed City & Birds!)
// ---------------------------------------------------------------------------
export const morningBalconyLook: Look = {
  ...LING_BRIGHT,
  fog: "#D8E8F6", fogNear: 12, fogFar: 42,
  sun: { pos: [5.5, 5.2, -6.0], color: "#FFF2CE", intensity: 2.25, shadow: 16 },
  hemi: { sky: "#A8D2F8", ground: "#C4A88A", intensity: 1.08 },
  ambient: 0.30, exposure: 1.15, focus: 4.3, aperture: 0.16,
  warm: "#FFE09E", cool: "#7AAAE0", vignette: 0.18,
};

export const MorningSunBalconySet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    {/* Bright pastel blue morning sky + glowing sun + multi-puff clouds + soaring distant birds (LAYER_FX) */}
    <mesh position={[0, 4.5, -21]} layers={LAYER_FX}><planeGeometry args={[52, 24]} /><meshBasicMaterial color="#94C4EE" /></mesh>
    <mesh position={[5.6, 5.6, -20.2]} layers={LAYER_FX}><circleGeometry args={[1.55, 24]} /><meshBasicMaterial color="#FFF7D8" /></mesh>
    {[[-7.2, 6.2], [-5.8, 6.5], [-1.2, 7.0], [0.2, 6.8], [3.2, 6.4], [8.5, 5.8]].map(([cx, cy], i) => (
      <mesh key={i} position={[cx + time * 0.16, cy, -19.8]} layers={LAYER_FX}>
        <circleGeometry args={[1.1 + (i % 2) * 0.35, 16]} /><meshBasicMaterial color="#FFFDF6" transparent opacity={0.86} />
      </mesh>
    ))}

    {/* Layered sunlit pastel skyline with rooftop water tanks, antennas & windows */}
    {[-10.5, -6.8, -3.2, 0.5, 4.2, 7.8, 11.4].map((x, i) => {
      const h = 4.4 + (i % 3) * 1.9;
      return (
        <group key={x} position={[x, h / 2 - 2.6, -14.5 - (i % 2) * 1.8]}>
          <Box size={[2.7, h, 2.0]} pos={[0, 0, 0]} color={i % 2 === 0 ? "#B8C8DC" : "#CAD2DE"} shadow={false} />
          {/* Rooftop water tank + parapet ledge */}
          <Cyl r={0.28} r2={0.28} h={0.52} pos={[0.4, h / 2 + 0.26, 0]} color="#9EAAB8" />
          <Box size={[0.6, 0.35, 0.5]} pos={[-0.5, h / 2 + 0.18, 0]} color="#A8B4C4" />
        </group>
      );
    })}

    {/* Warm tiled balcony deck + concrete curb + slender iron balcony railing + hanging flower box */}
    <Box size={[9.2, 0.24, 3.8]} pos={[0, -0.12, 0]} color="#DECBB4" shadow={false} />
    <Box size={[9.2, 0.18, 0.22]} pos={[0, 0.08, -1.68]} color="#C8B69E" />
    <Box size={[9.2, 0.08, 0.08]} pos={[0, 1.06, -1.68]} color="#3A424E" />
    <Box size={[9.2, 0.05, 0.05]} pos={[0, 0.56, -1.68]} color="#3A424E" />
    {Array.from({ length: 14 }).map((_, i) => (
      <Cyl key={i} r={0.022} h={1.06} pos={[-4.2 + i * 0.65, 0.53, -1.68]} color="#3A424E" />
    ))}

    {/* Hanging railing planter box with cheerful warm flowers */}
    <Box size={[1.15, 0.22, 0.26]} pos={[-1.45, 0.96, -1.55]} color="#B86B4B" />
    {[-1.85, -1.55, -1.25, -1.0].map((fx, i) => (
      <mesh key={i} position={[fx, 1.14, -1.55]}>
        <sphereGeometry args={[0.11, 8, 8]} />
        <meshStandardMaterial color={i % 2 === 0 ? "#F4C25E" : "#E87A6A"} roughness={0.9} />
      </mesh>
    ))}

    {/* Cozy balcony bistro table with steaming morning coffee cup & open book on right */}
    <group position={[1.95, 0, -0.75]}>
      <Cyl r={0.44} r2={0.44} h={0.05} pos={[0, 0.74, 0]} color="#F2ECE0" />
      <Cyl r={0.035} h={0.74} pos={[0, 0.37, 0]} color="#424A56" />
      <Cyl r={0.055} r2={0.06} h={0.12} pos={[-0.14, 0.82, 0.06]} color="#E6DDD0" />
      <Box size={[0.28, 0.03, 0.22]} pos={[0.14, 0.78, -0.06]} rot={[0, 0.28, 0]} color="#5C86A8" />
      {[0, 1].map((k) => {
        const p = (time * 0.45 + k * 0.5) % 1;
        return (
          <mesh key={k} position={[-0.14 + Math.sin(p * 4) * 0.03, 0.92 + p * 0.35, 0.06]} layers={LAYER_FX}>
            <sphereGeometry args={[0.028 + p * 0.03, 8, 8]} />
            <meshBasicMaterial color="#FFFDF8" transparent opacity={(1 - p) * 0.35} />
          </mesh>
        );
      })}
    </group>

    {/* Lush multi-species balcony potted plants on both sides */}
    <LushPottedPlant pos={[-2.55, 0, -1.15]} scale={1.15} time={time} />
    <LushPottedPlant pos={[2.85, 0, -1.25]} scale={1.05} time={time + 0.8} />
  </group>
);
