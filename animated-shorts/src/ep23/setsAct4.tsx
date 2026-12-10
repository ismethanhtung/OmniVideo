// EP23 ACT IV — "Nghệ thuật của chữ KHÔNG điềm tĩnh & Sự tôn trọng thật sự" (Engine v2.5)
// Bespoke emotional payoff sets: CalmRefusalBokehMacroSet, ConfidentSunlitAvenueSet,
// EqualLanternPorchSet (with SpeechRibbon3D!), GrandCraneRespectFinaleSet.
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

export const goldenWalkLook: Look = {
  ...melancholyAlleyLook,
  ...LING_CINEMA,
  fog: "#C8AA84",
  sun: { pos: [-6, 8, 5], color: "#FFE0A4", intensity: 1.85, shadow: 20 },
  hemi: { sky: "#DFCAA4", ground: "#584E44", intensity: 0.60 },
  ambient: 0.15,
  exposure: 0.96,
  vignette: 0.46,
  bloom: 0.48,
  aperture: 0.28,
};

export const equalPorchLook: Look = {
  ...nostalgicDuskLook,
  ...LING_CINEMA,
  fog: "#383440",
  sun: { pos: [3, 6, 4], color: "#FFD294", intensity: 1.55, shadow: 16 },
  hemi: { sky: "#A090A4", ground: "#46382E", intensity: 0.50 },
  ambient: 0.14,
  exposure: 0.95,
  vignette: 0.50,
  bloom: 0.50,
  aperture: 0.34,
};

export const craneRespectLook: Look = {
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

/** Shot 19 — Sunset Bokeh & Painterly Tree Backdrop for Calm First "No" Macro */
export const CalmRefusalBokehMacroSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    <Box size={[14, 0.2, 14]} pos={[0, -0.1, -2]} color="#5C4E42" />
    <UrbanApartmentFacade pos={[-3.4, 3.4, -5.8]} rotY={0.18} width={8.5} height={7.2} seed={1901} floors={3} cols={3} />
    <UrbanApartmentFacade pos={[3.5, 3.4, -6.2]} rotY={-0.18} width={8.5} height={7.2} seed={1902} floors={3} cols={3} />
    <PainterlyTree pos={[-2.1, 0, -3.5]} seed={1903} mood="dusk" scale={1.08} time={time} />
    <PainterlyTree pos={[2.2, 0, -3.7]} seed={1904} mood="autumn" scale={1.05} time={time} />
    {[
      [-1.4, 1.9, -3.1, 0.24],
      [1.3, 2.2, -3.4, 0.28],
      [0.2, 2.4, -3.9, 0.34],
      [-0.7, 1.3, -3.3, 0.18],
    ].map(([bx, by, bz, br], i) => (
      <mesh key={i} position={[bx, by + Math.sin(time * 0.9 + i) * 0.06, bz]} layers={LAYER_FX}>
        <circleGeometry args={[br, 18]} />
        <meshBasicMaterial color="#FFE0A4" transparent opacity={0.34} depthWrite={false} toneMapped={false} />
      </mesh>
    ))}
  </group>
);

/** Shot 21 — Golden Sunlit Urban Street + ChainLinkFence + PainterlyTrees (confident walk!) */
export const ConfidentSunlitAvenueSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    <Box size={[22, 0.2, 12]} pos={[0, -0.1, 0]} color="#5C5A55" />
    <UrbanApartmentFacade pos={[-3.2, 3.6, -3.6]} width={12.5} height={7.4} seed={2101} isNight={false} floors={3} cols={5} />
    <UrbanApartmentFacade pos={[9.0, 3.6, -3.6]} width={12.5} height={7.4} seed={2102} isNight={false} floors={3} cols={5} />
    <ChainLinkFence pos={[1.5, 1.75, -1.75]} width={20} height={3.5} opacity={0.34} />
    <OverheadWires y={4.8} spanX={18} zPositions={[-2.2, -0.5]} sag={0.40} />
    <PainterlyTree pos={[-4.4, 0, -2.2]} seed={2103} mood="sunny" scale={1.10} time={time} />
    <PainterlyTree pos={[1.2, 0, -2.3]} seed={2104} mood="dusk" scale={1.08} time={time} />
    <PainterlyTree pos={[6.2, 0, -2.2]} seed={2105} mood="autumn" scale={1.12} time={time} />
    <ParkBenchProp pos={[2.8, 0, -0.85]} seed={211} />
  </group>
);

/** Shot 22 — Cozy Dusk Lantern Tea Porch (sitting as EQUALS with SpeechRibbon3D!) */
export const EqualLanternPorchSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    <Box size={[14, 0.2, 14]} pos={[0, -0.1, -1]} color="#4B4642" />
    <UrbanApartmentFacade pos={[0, 3.5, -5.8]} width={13} height={7.2} seed={2201} isNight floors={3} cols={4} />
    <PainterlyTree pos={[-4.0, 0, -3.2]} seed={2202} mood="dusk" scale={1.12} time={time} />
    <PainterlyTree pos={[4.1, 0, -3.4]} seed={2203} mood="autumn" scale={1.06} time={time} />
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
    <Box size={[1.55, 0.07, 0.92]} pos={[0, 0.68, -0.2]} color="#7D5E46" />
    {[[-0.68, -0.38], [0.68, -0.38], [-0.68, 0.38], [0.68, 0.38]].map(([lx, lz], i) => (
      <Box key={i} size={[0.06, 0.68, 0.06]} pos={[lx, 0.34, lz - 0.2]} color="#523C2C" />
    ))}
    <DrinkMugProp pos={[-0.36, 0.72, -0.18]} seed={221} steam time={time} />
    <DrinkMugProp pos={[0.38, 0.72, -0.15]} seed={222} steam time={time} />
    <Cyl r={0.18} r2={0.15} h={0.04} pos={[0.02, 0.74, -0.32]} color="#D6CEC0" />
    <Box size={[0.42, 0.42, 0.42]} pos={[-0.95, 0.21, -0.2]} color="#5A4232" />
    <Box size={[0.42, 0.42, 0.42]} pos={[0.95, 0.21, -0.2]} color="#5A4232" />
  </group>
);

/** Shot 23 — Grand Continuous Aerial Crane-Up Over Golden Avenue, Basketball Court & PainterlyTrees (5.mp4 @4:06!) */
export const GrandCraneRespectFinaleSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    <Box size={[10, 0.2, 22]} pos={[-3.5, -0.1, -3]} color="#4B5854" />
    <mesh position={[-3.5, 0.015, -3]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
      <ringGeometry args={[1.6, 1.7, 32]} />
      <meshBasicMaterial color="#D8DDD6" transparent opacity={0.55} />
    </mesh>
    <mesh position={[-3.5, 0.015, -3]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
      <planeGeometry args={[9.0, 0.08]} />
      <meshBasicMaterial color="#D8DDD6" transparent opacity={0.55} />
    </mesh>
    <group position={[-3.5, 0, -10.5]}>
      <Cyl r={0.08} r2={0.07} h={3.8} pos={[0, 1.9, 0]} color="#2A2F36" />
      <Box size={[1.45, 0.95, 0.08]} pos={[0, 3.45, 0.4]} color="#D2CEC4" />
      <mesh position={[0, 3.12, 0.68]} rotation={[Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <torusGeometry args={[0.26, 0.025, 8, 18]} />
        <meshBasicMaterial color="#C05C42" />
      </mesh>
    </group>
    <ChainLinkFence pos={[1.4, 1.65, -3]} rotY={Math.PI / 2} width={22} height={3.3} opacity={0.42} />
    <Box size={[6.2, 0.2, 22]} pos={[4.5, -0.1, -3]} color="#54565C" />
    {[-11, -7, -3, 1, 5].map((z, i) => (
      <mesh key={i} position={[4.5, 0.015, z]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <planeGeometry args={[0.16, 1.9]} />
        <meshBasicMaterial color="#C9AC5C" transparent opacity={0.68} />
      </mesh>
    ))}
    {[-9.5, -5.8, -2.0, 1.8, 5.4].map((tz, i) => (
      <PainterlyTree key={i} pos={[1.85, 0, tz]} seed={2310 + i} mood={i % 2 === 0 ? "dusk" : "autumn"} scale={1.10} time={time} />
    ))}
    <UrbanApartmentFacade pos={[7.8, 3.6, -8.5]} rotY={-Math.PI / 2} width={11} height={7.4} seed={2315} floors={3} cols={4} />
    <UrbanApartmentFacade pos={[7.8, 3.6, 2.5]} rotY={-Math.PI / 2} width={11} height={7.4} seed={2316} floors={3} cols={4} />
    <OverheadWires y={5.2} spanX={12} zPositions={[-9, -4, 1]} sag={0.42} />
    <StreetLampProp pos={[2.2, 0, -4.0]} rotY={0} height={4.4} lit />
    <StreetLampProp pos={[2.2, 0, 3.2]} rotY={0} height={4.4} lit />
    <ParkBenchProp pos={[0.2, 0, 0.2]} rotY={Math.PI * 0.5} seed={233} />
  </group>
);
