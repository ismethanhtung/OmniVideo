// EP22 ACT II — "Khoảnh khắc đánh mất & Tiếng vỡ của sự im lặng" (Engine v2.5)
// Bespoke museum-grade 3D mini-dioramas: TopDownEmptyTableSet, RainyLaundromatPorchSet,
// LowAngleLoomingAlleySet (exact 5.mp4 @1:54-1:57!), ChiaroscuroAlleyWallSet, LonelyRiversideLampSet.
import React from "react";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look } from "../engine/Stage";
import {
  LING_CINEMA,
  GOUACHE,
  lonelyNightRoomLook,
  rainyDuskStreetLook,
  chiaroscuroWallLook,
  melancholyAlleyLook,
} from "../engine/ling/moods";
import {
  PainterlyTree,
  UrbanApartmentFacade,
  OverheadWires,
  ParkBenchProp,
  StreetLampProp,
  DrinkMugProp,
} from "../engine/ling/decor3d";
import { OrganicStickman3D } from "../engine/ling/OrganicStickman3D";
import { POSES } from "../engine/ling/poseRig";

export const topDownTableLook: Look = {
  ...lonelyNightRoomLook,
  ...LING_CINEMA,
  fog: "#1D2230",
  sun: { pos: [-3.5, 5.2, -1.8], color: "#E6C694", intensity: 1.5, shadow: 10 },
  hemi: { sky: "#6E82A8", ground: "#2A2422", intensity: 0.42 },
  ambient: 0.13,
  exposure: 0.94,
  aperture: 0.18,
  vignette: 0.56,
  bloom: 0.36,
};

export const rainyLaundromatLook: Look = {
  ...rainyDuskStreetLook,
  ...LING_CINEMA,
  fog: "#1B2434",
  sun: { pos: [2.5, 4.0, 2.5], color: "#9CBCE0", intensity: 1.25, shadow: 12 },
  hemi: { sky: "#6E8BB4", ground: "#242C3A", intensity: 0.48 },
  ambient: 0.14,
  exposure: 0.92,
  aperture: 0.42,
  vignette: 0.58,
  bloom: 0.48,
};

export const lowAngleAlleyLook: Look = {
  ...melancholyAlleyLook,
  ...LING_CINEMA,
  fog: "#D8C29C",
  fogNear: 9,
  fogFar: 32,
  sun: { pos: [0.5, 9.5, -14.0], color: "#FFE0AC", intensity: 2.0, shadow: 24 },
  hemi: { sky: "#DFC8A0", ground: "#4E4A44", intensity: 0.62 },
  ambient: 0.15,
  exposure: 0.98,
  aperture: 0.22,
  vignette: 0.48,
  bloom: 0.50,
};

export const wallGapLook: Look = {
  ...chiaroscuroWallLook,
  sun: { pos: [3.2, 4.2, 3.8], color: "#FFE2B0", intensity: 2.05, shadow: 14 },
  hemi: { sky: "#C4B4A0", ground: "#464C5C", intensity: 0.56 },
  ambient: 0.15,
  exposure: 0.98,
  vignette: 0.52,
  bloom: 0.44,
  aperture: 0.32,
};

export const wideRiverLampLook: Look = {
  ...rainyDuskStreetLook,
  ...LING_CINEMA,
  exposure: 0.88,
  vignette: 0.64,
  bloom: 0.56,
  aperture: 0.24,
};

/** Shot 7 — 90° Top-Down Dining Table: second bowl & chair vanish mid-shot leaving a cold light shaft */
export const TopDownEmptyTableSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const gone = u >= 0.48;
  return (
    <group>
      {/* Wooden floor planks + woven rug */}
      <Box size={[8, 0.2, 8]} pos={[0, -0.1, 0]} color="#42372E" />
      <mesh position={[0, 0.015, 0]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <planeGeometry args={[3.8, 2.7]} />
        <meshBasicMaterial color="#6A5042" transparent opacity={0.55} />
      </mesh>
      {/* Dining table */}
      <Box size={[2.25, 0.08, 1.32]} pos={[0, 0.78, 0]} color="#684D3A" />
      {/* Diagonal rectangular window light patch across empty half of table (LAYER_FX) */}
      <mesh position={[-0.42, 0.835, -0.04]} rotation={[-Math.PI / 2, 0, 0.24]} layers={LAYER_FX}>
        <planeGeometry args={[1.05, 1.25]} />
        <meshBasicMaterial color={gone ? "#9AB4D4" : "#F0CFA0"} transparent opacity={gone ? 0.24 : 0.20} depthWrite={false} />
      </mesh>
      {/* Center plate + teapot */}
      <Cyl r={0.22} r2={0.18} h={0.04} pos={[0, 0.84, -0.02]} color="#D4CDC0" />
      <Cyl r={0.15} r2={0.13} h={0.05} pos={[0, 0.87, -0.02]} color="#5C7056" />
      <DrinkMugProp pos={[0.25, 0.82, -0.40]} seed={22} steam={!gone} time={time} />

      {/* Right side: Hero's bowl, chopsticks & chair */}
      <Cyl r={0.14} r2={0.09} h={0.09} pos={[0.66, 0.87, 0.08]} color="#DDD7CB" />
      <Box size={[0.30, 0.018, 0.018]} pos={[0.66, 0.92, 0.30]} rot={[0, 0.1, 0]} color="#3A2B20" />
      <Box size={[0.30, 0.018, 0.018]} pos={[0.66, 0.92, 0.34]} rot={[0, 0.04, 0]} color="#3A2B20" />
      <Box size={[0.56, 0.06, 0.56]} pos={[1.28, 0.46, 0.06]} color="#543D30" />

      {/* Left side: Loved one's bowl, chopsticks & chair — VANISH at u=0.48! */}
      {!gone ? (
        <group>
          <Cyl r={0.14} r2={0.09} h={0.09} pos={[-0.66, 0.87, 0.08]} color="#DDD7CB" />
          <Box size={[0.30, 0.018, 0.018]} pos={[-0.66, 0.92, 0.30]} rot={[0, -0.08, 0]} color="#3A2B20" />
          <Box size={[0.30, 0.018, 0.018]} pos={[-0.66, 0.92, 0.34]} rot={[0, -0.14, 0]} color="#3A2B20" />
          <Box size={[0.56, 0.06, 0.56]} pos={[-1.28, 0.46, 0.06]} color="#543D30" />
        </group>
      ) : (
        /* Faint outline memory ring where the bowl once stood */
        <mesh position={[-0.66, 0.838, 0.08]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
          <ringGeometry args={[0.12, 0.145, 24]} />
          <meshBasicMaterial color="#C8D6E8" transparent opacity={0.32} depthWrite={false} />
        </mesh>
      )}
    </group>
  );
};

/** Shot 8 — 24h Rainy Night Laundromat with glowing spinning drums & empty left bench seat */
export const RainyLaundromatPorchSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    {/* Tiled floor & back wall */}
    <Box size={[10, 0.2, 8]} pos={[0, -0.1, 0]} color="#424C58" />
    <Box size={[10, 4.8, 0.2]} pos={[0, 2.3, -2.4]} color="#4A5666" />
    <Box size={[0.2, 4.8, 8]} pos={[-3.6, 2.3, 0]} color="#3B4554" />
    <Box size={[0.2, 4.8, 8]} pos={[3.8, 2.3, 0]} color="#3B4554" />

    {/* Row of 3 glowing 24h washing machines with rotating clothes inside */}
    {[-1.55, -0.15, 1.25].map((x, i) => (
      <group key={i} position={[x, 0.68, -1.78]}>
        <Box size={[1.18, 1.36, 0.92]} pos={[0, 0, 0]} color="#B6BEC4" />
        <Box size={[1.12, 0.22, 0.05]} pos={[0, 0.54, 0.45]} color="#4C5662" />
        {/* Status LEDs */}
        <mesh position={[0.38, 0.54, 0.49]} layers={LAYER_FX}>
          <circleGeometry args={[0.032, 10]} />
          <meshBasicMaterial color={i === 1 ? "#E07A5F" : "#78B89C"} toneMapped={false} />
        </mesh>
        {/* Porthole glass + spinning laundry silhouette */}
        <mesh position={[0, -0.06, 0.47]} layers={LAYER_FX}>
          <circleGeometry args={[0.38, 22]} />
          <meshBasicMaterial color="#2A384C" />
        </mesh>
        <mesh position={[0, -0.06, 0.48]} layers={LAYER_FX}>
          <circleGeometry args={[0.32, 20]} />
          <meshBasicMaterial color="#8FB4D8" transparent opacity={0.78} toneMapped={false} />
        </mesh>
        <group position={[0, -0.06, 0.49]} rotation={[0, 0, time * (2.6 + i * 0.7)]}>
          <mesh position={[0.10, 0.06, 0]} layers={LAYER_FX}>
            <circleGeometry args={[0.11, 10]} />
            <meshBasicMaterial color="#DCE8F4" transparent opacity={0.75} />
          </mesh>
          <mesh position={[-0.09, -0.08, 0]} layers={LAYER_FX}>
            <circleGeometry args={[0.08, 10]} />
            <meshBasicMaterial color="#58708C" transparent opacity={0.65} />
          </mesh>
        </group>
      </group>
    ))}

    {/* Folding counter & detergent bottles on right */}
    <Box size={[1.2, 0.88, 0.72]} pos={[2.75, 0.44, -1.65]} color="#685A4E" />
    <Cyl r={0.09} r2={0.07} h={0.28} pos={[2.55, 1.02, -1.65]} color={GOUACHE.slateBlue} />
    <Cyl r={0.08} r2={0.06} h={0.24} pos={[2.88, 1.0, -1.6]} color={GOUACHE.mutedOchre} />

    {/* Glowing overhead fluorescent tube + laundry sign */}
    <mesh position={[0, 3.15, -1.2]} rotation={[Math.PI / 2, 0, 0]} layers={LAYER_FX}>
      <planeGeometry args={[4.4, 0.16]} />
      <meshBasicMaterial color="#DCEBFF" toneMapped={false} />
    </mesh>
    <pointLight position={[0, 2.75, -0.4]} color="#B6D2EE" intensity={2.6} distance={7.5} decay={1.7} />

    {/* Wooden waiting bench (empty left seat next to hero!) */}
    <ParkBenchProp pos={[0.05, 0.0, 0.25]} seed={88} />
  </group>
);

/**
 * Shot 10 — EXTREME LOW-ANGLE ALLEY with 3 GIANT LOOMING GREY FIGURES (exact 5.mp4 @1:54-1:57!)
 * Wide lens (fov: 64) near ground looking UP past 3 towering faceless grey silhouettes with warm backlit rims!
 */
export const LowAngleLoomingAlleySet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    {/* Sun-baked alley floor */}
    <Box size={[14, 0.2, 34]} pos={[0, -0.1, -9]} color="#6F675C" />
    {/* Tall converging UrbanApartmentFacade buildings on left & right */}
    <UrbanApartmentFacade pos={[-4.5, 4.1, -4.5]} rotY={Math.PI / 2} width={11} height={8.4} seed={101} floors={4} cols={4} />
    <UrbanApartmentFacade pos={[-4.5, 4.1, -15.5]} rotY={Math.PI / 2} width={11} height={8.4} seed={102} floors={4} cols={4} />
    <UrbanApartmentFacade pos={[4.5, 4.1, -4.5]} rotY={-Math.PI / 2} width={11} height={8.4} seed={103} floors={4} cols={4} />
    <UrbanApartmentFacade pos={[4.5, 4.1, -15.5]} rotY={-Math.PI / 2} width={11} height={8.4} seed={104} floors={4} cols={4} />

    {/* Bright backlit pale golden sky plane at far end */}
    <mesh position={[0, 5.5, -24]} layers={LAYER_FX}>
      <planeGeometry args={[18, 14]} />
      <meshBasicMaterial color="#F8E2B8" toneMapped={false} />
    </mesh>
    {/* Crisscrossing overhead wires & distant painterly alley trees */}
    <OverheadWires y={5.6} spanX={9.0} zPositions={[-3.0, -7.2, -11.4, -16.0]} sag={0.44} />
    <PainterlyTree pos={[-2.9, 0, -9.5]} seed={105} mood="dusk" scale={1.1} time={time} />
    <PainterlyTree pos={[2.9, 0, -13.0]} seed={106} mood="autumn" scale={0.95} time={time} />

    {/* 3 GIANT LOOMING DARK-GREY SILHOUETTE FIGURES towering over hero (exact 5.mp4 @1:57!) */}
    <OrganicStickman3D pos={[-1.65, 0, 1.35]} rotY={0.22} isBlank scale={2.35} headColor="#5C626C" pose={POSES.idle} time={time} />
    <OrganicStickman3D pos={[0.05, 0, -1.25]} rotY={0} isBlank scale={2.45} headColor="#555B66" pose={POSES.standElbowsOut} time={time} />
    <OrganicStickman3D pos={[1.68, 0, 1.28]} rotY={-0.25} isBlank scale={2.38} headColor="#5C626C" pose={POSES.idle} time={time} />
  </group>
);

/** Shot 11 — Textured Ochre Alley Wall with Diagonal Sunset Shadow Slice (for chestGap macro!) */
export const ChiaroscuroAlleyWallSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    <Box size={[10, 0.2, 8]} pos={[0, -0.1, 0]} color="#544B42" />
    <Box size={[10, 5.4, 0.24]} pos={[0, 2.6, -1.2]} color="#A88E72" />
    {/* Diagonal chiaroscuro shadow band slicing across the wall (LAYER_FX) */}
    <mesh position={[-1.8, 2.2, -1.04]} rotation={[0, 0, -0.52]} layers={LAYER_FX}>
      <planeGeometry args={[5.2, 8.0]} />
      <meshBasicMaterial color="#222838" transparent opacity={0.58} depthWrite={false} />
    </mesh>
    {/* Architectural micro-details: vertical metal rain drainpipe, wall meter box, curb, painterly weed */}
    <Cyl r={0.055} r2={0.055} h={5.2} pos={[-1.95, 2.6, -1.02]} color="#424852" />
    <Box size={[0.38, 0.52, 0.16]} pos={[1.85, 1.68, -1.02]} color="#5B616A" />
    <Box size={[10, 0.14, 0.35]} pos={[0, 0.07, -0.95]} color="#686056" />
    <PainterlyTree pos={[2.75, 0, -0.55]} seed={112} mood="dusk" scale={0.72} time={time} />
  </group>
);

/** Shot 13 — Extreme Wide Lonely Riverside Streetlamp at Midnight (ref 2.mp4 @118s!) */
export const LonelyRiversideLampSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    {/* Stone riverside promenade */}
    <Box size={[18, 0.2, 6]} pos={[0, -0.1, 1.2]} color="#323A46" />
    {/* Wide midnight river water surface */}
    <mesh position={[0, -0.18, -8.5]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
      <planeGeometry args={[36, 18]} />
      <meshBasicMaterial color="#131D2E" />
    </mesh>
    {/* Shimmering amber & blue water reflections on river */}
    {[-4.2, -2.0, -0.2, 1.8, 4.4].map((rx, i) => (
      <mesh
        key={i}
        position={[rx + Math.sin(time * 2.0 + i) * 0.12, -0.14, -4.6 - (i % 3) * 1.4]}
        rotation={[-Math.PI / 2, 0, 0]}
        layers={LAYER_FX}
      >
        <planeGeometry args={[0.24, 1.9 + (i % 2) * 0.8]} />
        <meshBasicMaterial color={i === 2 ? "#F2C478" : "#6A82A6"} transparent opacity={i === 2 ? 0.42 : 0.22} depthWrite={false} />
      </mesh>
    ))}
    {/* Iron riverside balustrade railing */}
    <Box size={[18, 0.06, 0.08]} pos={[0, 0.96, -1.6]} color="#252C36" />
    {[-7, -5.6, -4.2, -2.8, -1.4, 0, 1.4, 2.8, 4.2, 5.6, 7].map((px, i) => (
      <Box key={i} size={[0.05, 0.96, 0.05]} pos={[px, 0.48, -1.6]} color="#252C36" />
    ))}
    {/* Distant dark city skyline silhouettes with scattered warm lit windows */}
    {[
      { x: -7.5, w: 2.2, h: 6.2 },
      { x: -4.8, w: 2.6, h: 8.4 },
      { x: -1.8, w: 2.4, h: 7.1 },
      { x: 1.4, w: 2.8, h: 9.2 },
      { x: 4.8, w: 2.5, h: 6.8 },
      { x: 7.8, w: 2.2, h: 5.5 },
    ].map((b, i) => (
      <group key={i} position={[b.x, b.h / 2 - 0.5, -16.5]}>
        <Box size={[b.w, b.h, 1.2]} pos={[0, 0, 0]} color="#1A2232" shadow={false} />
        {[0, 1, 2].map((w) => (
          <mesh key={w} position={[(w - 1) * 0.55, (w % 2) * 0.9 - 0.4, 0.65]} layers={LAYER_FX}>
            <planeGeometry args={[0.24, 0.34]} />
            <meshBasicMaterial color="#E6BA70" transparent opacity={0.62} toneMapped={false} />
          </mesh>
        ))}
      </group>
    ))}
    {/* Solitary wooden bench + single dramatic glowing streetlamp */}
    <ParkBenchProp pos={[-0.1, 0, -0.78]} seed={13} />
    <StreetLampProp pos={[-0.95, 0, -1.15]} rotY={0} height={4.4} lit />
    {/* Flanking misty night painterly trees */}
    <PainterlyTree pos={[-4.6, 0, -0.9]} seed={131} mood="night" scale={1.15} time={time} />
    <PainterlyTree pos={[4.8, 0, -0.9]} seed={132} mood="night" scale={1.08} time={time} />
  </group>
);
