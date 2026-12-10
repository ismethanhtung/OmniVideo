// EP24 ACT IV — "Khi bạn thật sự cho phép mình thở một nhịp" (100% BRAND-NEW ORIGINAL 3D SETS — Engine v2.5)
// ZERO recycled sets: SunbeamDustMacroSet, CoffeePourDripStationSet, ParkFootbridgeWalkSet, HilltopOverlookCitySunsetSet.
import React from "react";
import * as THREE from "three";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look } from "../engine/Stage";
import {
  LING_CINEMA,
  GOUACHE,
  melancholyAlleyLook,
  nostalgicDuskLook,
} from "../engine/ling/moods";
import {
  PainterlyTree,
  DrinkMugProp,
  LushPottedPlant,
  ParkBenchProp,
} from "../engine/ling/decor3d";

export const sunbeamLook: Look = {
  ...melancholyAlleyLook,
  fog: "#B49B7C",
  sun: { pos: [-4, 7, 4], color: "#FFE2A6", intensity: 1.75, shadow: 16 },
  hemi: { sky: "#DFC8A2", ground: "#54483C", intensity: 0.56 },
  ambient: 0.15,
  exposure: 0.96,
  vignette: 0.48,
  bloom: 0.50,
  aperture: 0.42,
};

export const coffeeBarLook: Look = {
  ...nostalgicDuskLook,
  fog: "#6C5B4E",
  sun: { pos: [5, 6, 3], color: "#FFE0A4", intensity: 1.75, shadow: 16 },
  hemi: { sky: "#C8B69E", ground: "#4A3C32", intensity: 0.56 },
  ambient: 0.15,
  exposure: 0.96,
  vignette: 0.48,
  bloom: 0.46,
  aperture: 0.30,
};

export const footbridgeLook: Look = {
  ...melancholyAlleyLook,
  fog: "#C4A882",
  sun: { pos: [-6, 8, -4], color: "#FFE2A6", intensity: 1.80, shadow: 22 },
  hemi: { sky: "#DEC8A2", ground: "#4C5248", intensity: 0.58 },
  ambient: 0.15,
  exposure: 0.96,
  vignette: 0.46,
  bloom: 0.48,
  aperture: 0.28,
};

export const hilltopCraneLook: Look = {
  ...melancholyAlleyLook,
  ...LING_CINEMA,
  fog: "#7C6E66",
  fogNear: 12,
  fogFar: 46,
  sun: { pos: [-8, 9, -12], color: "#FFD698", intensity: 1.75, shadow: 34 },
  hemi: { sky: "#C8B098", ground: "#444C42", intensity: 0.56 },
  ambient: 0.15,
  exposure: 0.95,
  vignette: 0.48,
  bloom: 0.50,
  aperture: 0.18,
};

/** Shot 19 — Golden Window Sunbeams & Drifting Dust Sparkles for Deep Breath Macro */
export const SunbeamDustMacroSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    <Box size={[12, 0.2, 10]} pos={[0, -0.1, 0]} color="#685646" />
    <Box size={[12, 5.4, 0.2]} pos={[0, 2.6, -2.6]} color="#9E8A72" />
    {/* Diagonal golden afternoon sunbeams */}
    {[-1.1, 0.2, 1.4].map((rx, i) => (
      <mesh key={i} position={[rx, 2.2, -1.6]} rotation={[0, 0, -0.42]} layers={LAYER_FX}>
        <planeGeometry args={[0.85, 5.4]} />
        <meshBasicMaterial color="#FFE6AA" transparent opacity={0.14} depthWrite={false} toneMapped={false} />
      </mesh>
    ))}
    {/* Floating warm golden dust particles */}
    {Array.from({ length: 18 }).map((_, i) => (
      <mesh
        key={i}
        position={[
          -2.0 + (i % 9) * 0.5 + Math.sin(time * 0.9 + i) * 0.12,
          0.9 + Math.floor(i / 9) * 1.1 + Math.cos(time * 0.8 + i * 1.3) * 0.18,
          -1.8 + (i % 3) * 0.5,
        ]}
        layers={LAYER_FX}
      >
        <circleGeometry args={[0.028 + (i % 3) * 0.012, 8]} />
        <meshBasicMaterial color="#FFF0C2" transparent opacity={0.58} toneMapped={false} />
      </mesh>
    ))}
    <PainterlyTree pos={[2.2, 0, -2.1]} seed={1911} mood="sunny" scale={0.95} time={time} />
  </group>
);

/** Shot 20 — Cozy Sunlit Pour-Over Coffee Bar with Gooseneck Kettle, Carafe & Slatted Blinds */
export const CoffeePourDripStationSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    <Box size={[10, 0.2, 8]} pos={[0, -0.1, 0]} color="#5C4838" />
    <Box size={[10, 5.0, 0.2]} pos={[0, 2.4, -2.2]} color="#A8957E" />
    {/* Slatted sunlit wooden window blinds on right-back */}
    <mesh position={[1.45, 2.25, -2.06]} layers={LAYER_FX}>
      <planeGeometry args={[2.5, 2.1]} />
      <meshBasicMaterial color="#F2D49C" toneMapped={false} />
    </mesh>
    {Array.from({ length: 9 }).map((_, i) => (
      <Box key={i} size={[2.56, 0.055, 0.08]} pos={[1.45, 1.35 + i * 0.22, -2.02]} color="#68503C" />
    ))}
    {/* Upper wood cafe shelf with coffee tins & ceramic jars */}
    <Box size={[3.2, 0.08, 0.36]} pos={[-1.6, 2.45, -1.96]} color="#5A4232" />
    {[-2.6, -2.05, -1.45, -0.85].map((cx, i) => (
      <Cyl key={i} r={0.11} r2={0.11} h={0.26 + (i % 2) * 0.06} pos={[cx, 2.62, -1.94]} color={[GOUACHE.fadedBrick, GOUACHE.dustySage, GOUACHE.agedCream, GOUACHE.mutedOchre][i]} />
    ))}
    {/* Warm walnut pour-over coffee counter */}
    <Box size={[3.8, 0.92, 1.05]} pos={[0, 0.46, -0.55]} color="#4E3A2C" />
    <Box size={[3.9, 0.09, 1.15]} pos={[0, 0.95, -0.55]} color="#7D5E44" />
    {/* Glass pour-over carafe + ceramic V60 dripper + delicate amber coffee stream */}
    <Cyl r={0.12} r2={0.17} h={0.26} pos={[0.25, 1.12, -0.45]} color="#C8D6DE" />
    <Cyl r={0.14} r2={0.05} h={0.14} pos={[0.25, 1.30, -0.45]} color="#E6DFD2" />
    <mesh position={[0.25, 1.54, -0.45]} layers={LAYER_FX}>
      <cylinderGeometry args={[0.012, 0.012, 0.32, 6]} />
      <meshBasicMaterial color="#C88848" />
    </mesh>
    {/* Copper gooseneck kettle tilted above dripper */}
    <group position={[0.62, 1.72, -0.45]} rotation={[0, 0, 0.42 + Math.sin(time * 1.4) * 0.04]}>
      <Cyl r={0.12} r2={0.15} h={0.22} pos={[0, 0, 0]} color="#B66B44" />
      <Cyl r={0.018} r2={0.025} h={0.24} pos={[-0.18, 0.02, 0]} rot={[0, 0, 0.85]} color="#B66B44" />
    </group>
    <DrinkMugProp pos={[-0.45, 1.0, -0.35]} seed={2001} steam time={time} />
    <LushPottedPlant pos={[-1.48, 1.0, -0.62]} scale={0.62} time={time} />
  </group>
);

/** Shot 21 — Arched Wooden Park Footbridge Over Sparkling Sunset Creek & Painterly Willows */
export const ParkFootbridgeWalkSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    {/* Grassy park banks on left & right + sparkling creek beneath bridge */}
    <Box size={[6.5, 0.3, 12]} pos={[-5.2, -0.1, -1]} color="#4B6248" />
    <Box size={[6.5, 0.3, 12]} pos={[5.2, -0.1, -1]} color="#4B6248" />
    <mesh position={[0, -0.22, -1]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
      <planeGeometry args={[8.5, 18]} />
      <meshBasicMaterial color="#46606E" />
    </mesh>
    {/* Shimmering sunset ripples on creek */}
    {[-1.2, 0.3, 1.4].map((rx, i) => (
      <mesh key={i} position={[rx, -0.18, -2.5 + i * 1.4]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <planeGeometry args={[0.9, 0.14]} />
        <meshBasicMaterial color="#F6D496" transparent opacity={0.44} toneMapped={false} />
      </mesh>
    ))}
    {/* Wooden park footbridge deck + post & rail balustrade */}
    <Box size={[6.8, 0.18, 2.25]} pos={[0, 0.25, 0]} color="#7D5C42" />
    <Box size={[6.8, 0.07, 0.08]} pos={[0, 1.18, -1.04]} color="#5C4230" />
    <Box size={[6.8, 0.05, 0.06]} pos={[0, 0.72, -1.04]} color="#5C4230" />
    {[-3.0, -1.5, 0, 1.5, 3.0].map((px, i) => (
      <Box key={i} size={[0.09, 1.02, 0.09]} pos={[px, 0.76, -1.04]} color="#4E3828" />
    ))}
    {/* Glowing warm park lantern posts flanking both bridge ends */}
    {[-3.1, 3.1].map((lx, i) => (
      <group key={i} position={[lx, 0.3, -1.05]}>
        <Cyl r={0.045} r2={0.045} h={1.8} pos={[0, 0.9, 0]} color="#2C3036" />
        <mesh position={[0, 1.88, 0]} layers={LAYER_FX}>
          <sphereGeometry args={[0.16, 12, 10]} />
          <meshBasicMaterial color="#FFE4A4" toneMapped={false} />
        </mesh>
      </group>
    ))}
    {/* Lush painterly park trees framing the stream */}
    <PainterlyTree pos={[-4.2, 0.0, -2.4]} seed={2111} mood="sunny" scale={1.18} time={time} />
    <PainterlyTree pos={[4.4, 0.0, -2.6]} seed={2112} mood="autumn" scale={1.22} time={time} />
    <PainterlyTree pos={[0.6, 0.0, -5.2]} seed={2113} mood="dusk" scale={1.32} time={time} />
  </group>
);

/** Shot 23 — Sweeping Grassy Hilltop Park Overlook Above Golden-Dusk City Valley (100% NEW Crane Finale!) */
export const HilltopOverlookCitySunsetSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    {/* Broad grassy hilltop plateau + gravel overlook footpath */}
    <Box size={[24, 0.4, 14]} pos={[0, -0.2, 1.5]} color="#4E604A" />
    <mesh position={[0, 0.02, 0.6]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
      <planeGeometry args={[22, 2.8]} />
      <meshBasicMaterial color="#8E8272" transparent opacity={0.82} />
    </mesh>
    {/* Weathered wooden hilltop lookout fence along the cliff edge */}
    <Box size={[22, 0.08, 0.08]} pos={[0, 0.98, -3.6]} color="#5C4432" />
    <Box size={[22, 0.06, 0.06]} pos={[0, 0.56, -3.6]} color="#5C4432" />
    {[-9, -6, -3, 0, 3, 6, 9].map((fx, i) => (
      <Box key={i} size={[0.10, 1.06, 0.10]} pos={[fx, 0.52, -3.6]} color="#4B3728" />
    ))}
    {/* Overlook wooden park bench & glowing lantern */}
    <ParkBenchProp pos={[1.8, 0, -2.1]} seed={2301} />
    {/* Clusters of golden autumn & dusk PainterlyTrees framing the hilltop */}
    <PainterlyTree pos={[-3.2, 0, -2.6]} seed={2302} mood="autumn" scale={1.25} time={time} />
    <PainterlyTree pos={[5.2, 0, -2.4]} seed={2303} mood="dusk" scale={1.20} time={time} />
    <PainterlyTree pos={[8.2, 0, 0.8]} seed={2304} mood="autumn" scale={1.15} time={time} />
    <PainterlyTree pos={[-6.8, 0, 1.2]} seed={2305} mood="dusk" scale={1.18} time={time} />

    {/* Glowing distant city skyline nestled in the valley far below the hilltop */}
    {[
      { x: -10, w: 3.2, h: 6.5 },
      { x: -6.2, w: 3.6, h: 8.8 },
      { x: -2.0, w: 3.4, h: 7.2 },
      { x: 2.2, w: 3.8, h: 9.6 },
      { x: 6.4, w: 3.5, h: 7.8 },
      { x: 10.6, w: 3.2, h: 6.2 },
    ].map((b, i) => (
      <group key={i} position={[b.x, b.h / 2 - 4.8, -19.5]}>
        <Box size={[b.w, b.h, 1.8]} pos={[0, 0, 0]} color="#3A404E" shadow={false} />
        {[0, 1, 2, 3].map((w) => (
          <mesh key={w} position={[(w - 1.5) * 0.65, (w % 2) * 1.1 + 0.5, 0.95]} layers={LAYER_FX}>
            <planeGeometry args={[0.28, 0.38]} />
            <meshBasicMaterial color="#F6C878" transparent opacity={0.68} toneMapped={false} />
          </mesh>
        ))}
      </group>
    ))}
    {/* Golden dusk sky glow horizon */}
    <mesh position={[0, 3.2, -28]} layers={LAYER_FX}>
      <planeGeometry args={[60, 18]} />
      <meshBasicMaterial color="#DFAF7E" toneMapped={false} />
    </mesh>
  </group>
);
