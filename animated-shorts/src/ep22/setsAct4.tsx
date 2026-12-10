// EP22 ACT IV — "Tỉnh giấc thật sự: Sống chậm lại với những gì còn ở đây" (Engine v2.5)
// Bespoke museum-grade 3D mini-dioramas: GoldenFenceApartmentSet (5.mp4 @3:39!),
// WarmPorchLanternTeaSet (with SpeechRibbon3D!), GoldenRiverAvenueSet, CraneCourtAvenueFinaleSet (5.mp4 @3:56-4:06!).
import React from "react";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look } from "../engine/Stage";
import {
  LING_CINEMA,
  melancholyAlleyLook,
  nostalgicDuskLook,
} from "../engine/ling/moods";
import {
  PainterlyTree,
  UrbanApartmentFacade,
  OverheadWires,
  ChainLinkFence,
  ParkBenchProp,
  StreetLampProp,
  DrinkMugProp,
} from "../engine/ling/decor3d";

export const goldenFenceLook: Look = {
  ...melancholyAlleyLook,
  ...LING_CINEMA,
  fog: "#C6A882",
  sun: { pos: [-6, 8, 5], color: "#FFE0A4", intensity: 1.85, shadow: 20 },
  hemi: { sky: "#DFCAA4", ground: "#584E44", intensity: 0.60 },
  ambient: 0.15,
  exposure: 0.96,
  vignette: 0.46,
  bloom: 0.46,
  aperture: 0.28,
};

export const warmPorchLook: Look = {
  ...nostalgicDuskLook,
  ...LING_CINEMA,
  fog: "#383440",
  sun: { pos: [3, 6, 4], color: "#FFD294", intensity: 1.55, shadow: 16 },
  hemi: { sky: "#A090A4", ground: "#46382E", intensity: 0.50 },
  ambient: 0.14,
  exposure: 0.94,
  vignette: 0.52,
  bloom: 0.50,
  aperture: 0.34,
};

export const goldenRiverLook: Look = {
  ...melancholyAlleyLook,
  exposure: 0.96,
  vignette: 0.48,
  bloom: 0.52,
  aperture: 0.30,
};

export const craneFinaleLook: Look = {
  ...melancholyAlleyLook,
  ...LING_CINEMA,
  fog: "#6E645C",
  fogNear: 12,
  fogFar: 42,
  sun: { pos: [-8, 12, 6], color: "#F6D298", intensity: 1.65, shadow: 34 },
  hemi: { sky: "#BAA896", ground: "#48423C", intensity: 0.56 },
  ambient: 0.15,
  exposure: 0.94,
  vignette: 0.48,
  bloom: 0.44,
  aperture: 0.16,
};

/** Shot 20 — Golden Afternoon Apartment Wall + Foreground ChainLinkFence + Bench (direct tribute to 5.mp4 @3:39!) */
export const GoldenFenceApartmentSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    <Box size={[18, 0.2, 12]} pos={[0, -0.1, 0]} color="#5A5854" />
    {/* Rich hand-sketched urban apartment wall right behind the fence: iron grilles, AC, colorful laundry, shutters! */}
    <UrbanApartmentFacade pos={[0, 3.6, -3.4]} width={13.5} height={7.4} seed={201} isNight={false} floors={3} cols={5} />
    {/* Translucent diamond chain-link fence in front of facade (signature depth from 5.mp4 @3:39!) */}
    <ChainLinkFence pos={[0, 1.8, -1.65]} width={14} height={3.6} opacity={0.36} />
    {/* Overhead sagging wires & warm golden painterly tree edges */}
    <OverheadWires y={4.8} spanX={13} zPositions={[-2.2, -0.6]} sag={0.38} />
    <PainterlyTree pos={[-4.5, 0, -2.4]} seed={202} mood="sunny" scale={1.08} time={time} />
    <PainterlyTree pos={[4.8, 0, -2.4]} seed={203} mood="dusk" scale={1.05} time={time} />
    {/* Long wooden bench in foreground */}
    <ParkBenchProp pos={[0.1, 0, -0.55]} seed={20} />
  </group>
);

/** Shot 21 — Warm Dusk Sidewalk Tea Porch with Glowing Orange Lanterns & Steaming Mugs (ref 5.mp4 @0:09 & @0:51) */
export const WarmPorchLanternTeaSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    <Box size={[14, 0.2, 14]} pos={[0, -0.1, -1]} color="#4B4642" />
    {/* Neighborhood backdrop facade & warm painterly trees */}
    <UrbanApartmentFacade pos={[0, 3.5, -5.8]} width={13} height={7.2} seed={211} isNight floors={3} cols={4} />
    <PainterlyTree pos={[-4.0, 0, -3.2]} seed={212} mood="dusk" scale={1.12} time={time} />
    <PainterlyTree pos={[4.1, 0, -3.4]} seed={213} mood="dusk" scale={1.04} time={time} />

    {/* Wooden porch awning with 4 glowing red-orange paper lanterns */}
    <Box size={[5.2, 0.1, 2.6]} pos={[0, 2.75, -0.4]} rot={[0.14, 0, 0]} color="#3F322A" />
    <Cyl r={0.04} r2={0.04} h={2.7} pos={[-2.4, 1.35, 0.7]} color="#2D2520" />
    <Cyl r={0.04} r2={0.04} h={2.7} pos={[2.4, 1.35, 0.7]} color="#2D2520" />
    {[-1.7, -0.6, 0.6, 1.7].map((lx, i) => (
      <group key={i} position={[lx, 2.38 + Math.sin(time * 1.4 + i) * 0.02, 0.68]}>
        <Cyl r={0.01} r2={0.01} h={0.28} pos={[0, 0.2, 0]} color="#1E1A18" />
        <mesh layers={LAYER_FX}>
          <sphereGeometry args={[0.17, 12, 10]} />
          <meshBasicMaterial color="#F47842" toneMapped={false} />
        </mesh>
      </group>
    ))}
    <pointLight position={[0, 2.2, 0.5]} color="#FFC074" intensity={4.0} distance={8} decay={1.6} />

    {/* Cozy low wooden table with 2 steaming tea mugs & snacks */}
    <Box size={[1.55, 0.07, 0.92]} pos={[0, 0.68, -0.2]} color="#7D5E46" />
    {[[-0.68, -0.38], [0.68, -0.38], [-0.68, 0.38], [0.68, 0.38]].map(([lx, lz], i) => (
      <Box key={i} size={[0.06, 0.68, 0.06]} pos={[lx, 0.34, lz - 0.2]} color="#523C2C" />
    ))}
    <DrinkMugProp pos={[-0.36, 0.72, -0.18]} seed={214} steam time={time} />
    <DrinkMugProp pos={[0.38, 0.72, -0.15]} seed={215} steam time={time} />
    <Cyl r={0.18} r2={0.15} h={0.04} pos={[0.02, 0.74, -0.32]} color="#D6CEC0" />
    {/* Low wooden stools */}
    <Box size={[0.42, 0.42, 0.42]} pos={[-0.95, 0.21, -0.2]} color="#5A4232" />
    <Box size={[0.42, 0.42, 0.42]} pos={[0.95, 0.21, -0.2]} color="#5A4232" />
  </group>
);

/** Shot 22 — Golden-Hour Riverside Promenade with Row of Glowing Painterly Trees (ref 5.mp4 @3:51-3:54) */
export const GoldenRiverAvenueSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    <Box size={[20, 0.2, 8]} pos={[0, -0.1, 0.5]} color="#6E6356" />
    {/* Warm golden sunset river shimmer */}
    <mesh position={[0, -0.18, -9.0]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
      <planeGeometry args={[36, 18]} />
      <meshBasicMaterial color="#4B505E" />
    </mesh>
    {[-3.2, -1.0, 1.4, 3.8].map((rx, i) => (
      <mesh key={i} position={[rx, -0.14, -5.5 - (i % 2) * 1.4]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <planeGeometry args={[0.38, 2.2]} />
        <meshBasicMaterial color="#F6CC88" transparent opacity={0.36} depthWrite={false} toneMapped={false} />
      </mesh>
    ))}
    {/* Iron balustrade */}
    <Box size={[20, 0.06, 0.08]} pos={[0, 0.96, -2.2]} color="#2A2B30" />
    {[-8, -6.4, -4.8, -3.2, -1.6, 0, 1.6, 3.2, 4.8, 6.4, 8].map((px, i) => (
      <Box key={i} size={[0.05, 0.96, 0.05]} pos={[px, 0.48, -2.2]} color="#2A2B30" />
    ))}
    {/* Sunlit row of painterly trees catching golden hour bloom */}
    <PainterlyTree pos={[-3.4, 0, -1.6]} seed={221} mood="autumn" scale={1.15} time={time} />
    <PainterlyTree pos={[3.5, 0, -1.6]} seed={222} mood="dusk" scale={1.18} time={time} />
    <PainterlyTree pos={[-6.8, 0, -1.8]} seed={223} mood="dusk" scale={1.08} time={time} />
    <PainterlyTree pos={[7.0, 0, -1.8]} seed={224} mood="autumn" scale={1.10} time={time} />
    <ParkBenchProp pos={[0, 0, -0.75]} seed={22} />
    <StreetLampProp pos={[-2.1, 0, -1.75]} rotY={0} height={4.3} lit />
  </group>
);

/** Shot 23 — Full Neighborhood Block Built for Grand Continuous Crane-Up Finale (exact 5.mp4 @3:56-4:06!) */
export const CraneCourtAvenueFinaleSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    {/* Left side: Muted sage basketball court + painted markings (LAYER_FX) */}
    <Box size={[10, 0.2, 22]} pos={[-3.5, -0.1, -3]} color="#4B5854" />
    <mesh position={[-3.5, 0.015, -3]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
      <ringGeometry args={[1.6, 1.7, 32]} />
      <meshBasicMaterial color="#D8DDD6" transparent opacity={0.55} />
    </mesh>
    <mesh position={[-3.5, 0.015, -3]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
      <planeGeometry args={[9.0, 0.08]} />
      <meshBasicMaterial color="#D8DDD6" transparent opacity={0.55} />
    </mesh>
    {/* Basketball hoop at far court end */}
    <group position={[-3.5, 0, -10.5]}>
      <Cyl r={0.08} r2={0.07} h={3.8} pos={[0, 1.9, 0]} color="#2A2F36" />
      <Box size={[1.45, 0.95, 0.08]} pos={[0, 3.45, 0.4]} color="#D2CEC4" />
      <mesh position={[0, 3.12, 0.68]} rotation={[Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <torusGeometry args={[0.26, 0.025, 8, 18]} />
        <meshBasicMaterial color="#C05C42" />
      </mesh>
    </group>

    {/* Chain-link fence dividing court from tree-lined avenue */}
    <ChainLinkFence pos={[1.4, 1.65, -3]} rotY={Math.PI / 2} width={22} height={3.3} opacity={0.42} />

    {/* Center-right: Asphalt neighborhood street + sidewalk */}
    <Box size={[6.2, 0.2, 22]} pos={[4.5, -0.1, -3]} color="#54565C" />
    {[-11, -7, -3, 1, 5].map((z, i) => (
      <mesh key={i} position={[4.5, 0.015, z]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <planeGeometry args={[0.16, 1.9]} />
        <meshBasicMaterial color="#C9AC5C" transparent opacity={0.68} />
      </mesh>
    ))}

    {/* Row of 5 glowing PainterlyTrees marching down the avenue! */}
    {[-9.5, -5.8, -2.0, 1.8, 5.4].map((tz, i) => (
      <PainterlyTree
        key={i}
        pos={[1.85, 0, tz]}
        seed={230 + i}
        mood={i % 2 === 0 ? "dusk" : "autumn"}
        scale={1.08 + (i % 3) * 0.08}
        time={time}
      />
    ))}

    {/* Right side: Multi-block detailed UrbanApartmentFacade warming up in dusk sun */}
    <UrbanApartmentFacade pos={[7.8, 3.6, -8.5]} rotY={-Math.PI / 2} width={11} height={7.4} seed={235} floors={3} cols={4} />
    <UrbanApartmentFacade pos={[7.8, 3.6, 2.5]} rotY={-Math.PI / 2} width={11} height={7.4} seed={236} floors={3} cols={4} />
    <OverheadWires y={5.2} spanX={12} zPositions={[-9, -4, 1]} sag={0.42} />
    <StreetLampProp pos={[2.2, 0, -4.0]} rotY={0} height={4.4} lit />
    <StreetLampProp pos={[2.2, 0, 3.2]} rotY={0} height={4.4} lit />
    <ParkBenchProp pos={[0.2, 0, 0.2]} rotY={Math.PI * 0.5} seed={23} />
  </group>
);
