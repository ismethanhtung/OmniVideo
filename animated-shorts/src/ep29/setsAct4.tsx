// EP29 Act IV Sets (Shots 19, 20, 21, 22, 23, 24) — Unwatched Freedom & Serene Peace Inside the Rain
// 100% Episode-Isolated, 0 indoor LushPottedPlant, 0 fillText, museum-grade lighting & composition!
import React from "react";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look } from "../engine/Stage";
import {
  GOUACHE,
  lonelyNightRoomLook,
  melancholyAlleyLook,
  nostalgicDuskLook,
  rainyDuskStreetLook,
} from "../engine/ling/moods";
import { OrganicStickman3D } from "../engine/ling/OrganicStickman3D";
import { FACES } from "../engine/ling/faceRig";
import { POSES } from "../engine/ling/poseRig";
import {
  DrinkMugProp,
  OverheadWires,
  PainterlyTree,
  ProceduralNPC,
  StreetLampProp,
  StuffedBookshelf,
  UrbanApartmentFacade,
} from "../engine/ling/decor3d";

export const macroReliefLook: Look = {
  ...nostalgicDuskLook,
  fog: "#383444",
  exposure: 0.96,
  focus: 1.46,
  aperture: 0.46,
  bloom: 0.54,
};

export const courtyardDinnerLook: Look = {
  ...melancholyAlleyLook,
  fog: "#4B4452",
  exposure: 0.96,
  bloom: 0.54,
  aperture: 0.36,
};

export const rooftopSunsetTeaLook: Look = {
  ...melancholyAlleyLook,
  fog: "#C89E7C",
  fogNear: 8,
  fogFar: 34,
  exposure: 0.97,
  bloom: 0.56,
  aperture: 0.34,
};

export const rainyUmbrellaCalmLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#1E283B",
  fogNear: 7,
  fogFar: 30,
  exposure: 0.96,
  bloom: 0.56,
};

export const lanternRainCraneLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#253046",
  fogNear: 7,
  fogFar: 34,
  exposure: 0.96,
  bloom: 0.56,
};

export const atticDormerFinaleLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#1B2436",
  fogNear: 7,
  fogFar: 32,
  exposure: 0.95,
  bloom: 0.54,
};

/** Shot 19 — Intimate Macro Close-Up Framed By Soft Sunset Bokeh & Timber Window Arch */
export const MacroUnwatchedReliefSmileSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    <Box size={[12, 0.12, 10]} pos={[0, -0.06, -2]} color="#2E2928" />
    <Box size={[12, 6, 0.2]} pos={[0, 2.8, -5.2]} color="#353A48" />
    <StuffedBookshelf pos={[2.15, 0, -3.5]} w={1.45} h={2.25} />
    <PainterlyTree pos={[-2.35, 0, -4.0]} seed={29191} mood="dusk" scale={1.15} time={time} />

    {[
      [-1.18, 1.82, -2.9, 0.18, "#F5C67A"],
      [-0.48, 2.05, -3.4, 0.22, "#FFD898"],
      [0.62, 1.78, -2.8, 0.17, "#F2B86C"],
      [1.18, 1.55, -2.6, 0.14, "#9AB4D8"],
    ].map(([bx, by, bz, br, col], i) => (
      <mesh
        key={i}
        position={[
          Number(bx) + Math.sin(time * 0.75 + i) * 0.03,
          Number(by) + Math.cos(time * 0.65 + i) * 0.02,
          Number(bz),
        ]}
        layers={LAYER_FX}
      >
        <circleGeometry args={[Number(br), 18]} />
        <meshBasicMaterial color={String(col)} transparent opacity={0.38} />
      </mesh>
    ))}
    <pointLight position={[-1.35, 1.65, 0.85]} color="#FFD292" intensity={0.42} distance={3.5} />
  </group>
);

/** Shot 20 — Cozy Twilight Brick Courtyard Dinner For One Under Warm Overhead Bulb String */
export const CourtyardSingleTableWarmDinnerSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    <Box size={[14, 0.12, 12]} pos={[0, -0.06, -2.5]} color="#48423E" />
    <Box size={[14, 2.65, 0.22]} pos={[0, 1.28, -5.8]} color="#544D48" />
    <PainterlyTree pos={[-2.95, 0, -4.45]} seed={29201} mood="dusk" scale={1.18} time={time} />
    <PainterlyTree pos={[3.15, 0, -4.65]} seed={29202} mood="dusk" scale={1.12} time={time} />

    {/* Catenary string of 7 warm glowing courtyard bulbs overhead (`LAYER_FX`) */}
    {Array.from({ length: 7 }).map((_, i) => {
      const u = i / 6;
      const bx = -2.7 + u * 5.4;
      const by = 2.75 - Math.sin(u * Math.PI) * 0.32;
      return (
        <mesh key={i} position={[bx, by, -1.45]} layers={LAYER_FX}>
          <circleGeometry args={[0.085, 14]} />
          <meshBasicMaterial color="#FFE09C" />
        </mesh>
      );
    })}
    <pointLight position={[0, 2.35, -1.15]} color="#F6C87E" intensity={0.78} distance={5.2} />

    {/* Simple Wooden Courtyard Table (d=0.68 at z=-1.12 -> minZ=-1.46; hero at z=-1.62, 16cm clear!) */}
    <group position={[0, 0, -1.12]}>
      <Box size={[1.35, 0.07, 0.68]} pos={[0, 0.74, 0]} color="#6C523E" />
      <Box size={[0.08, 0.72, 0.62]} pos={[-0.58, 0.36, 0]} color="#4E3B2C" />
      <Box size={[0.08, 0.72, 0.62]} pos={[0.58, 0.36, 0]} color="#4E3B2C" />
      <Box size={[0.46, 0.06, 0.44]} pos={[0, 0.44, -0.52]} color="#564131" />
      <Box size={[0.05, 0.42, 0.05]} pos={[-0.19, 0.21, -0.69]} color="#3E2F23" />
      <Box size={[0.05, 0.42, 0.05]} pos={[0.19, 0.21, -0.69]} color="#3E2F23" />
      <Box size={[0.05, 0.42, 0.05]} pos={[-0.19, 0.21, -0.35]} color="#3E2F23" />
      <Box size={[0.05, 0.42, 0.05]} pos={[0.19, 0.21, -0.35]} color="#3E2F23" />
      {/* Ceramic soup bowl, rice bowl, wooden chopsticks & steaming warmth */}
      <Cyl r={0.13} h={0.09} pos={[-0.14, 0.82, 0.04]} color="#EAE1CE" />
      <Cyl r={0.09} h={0.08} pos={[0.18, 0.81, 0.06]} color="#DFD5C0" />
      <DrinkMugProp pos={[0.42, 0.78, -0.08]} seed={2920} steam time={time} />
      {[0, 1, 2].map((s) => {
        const p = (time * 0.55 + s * 0.33) % 1;
        return (
          <mesh key={s} position={[-0.14, 0.92 + p * 0.38, 0.05]} layers={LAYER_FX}>
            <circleGeometry args={[0.045 + p * 0.04, 12]} />
            <meshBasicMaterial color="#F5EFE4" transparent opacity={(1 - p) * 0.42} />
          </mesh>
        );
      })}
    </group>
  </group>
);

/** Shot 21 — Breezy Sunset Rooftop Terrace Setting Hot Tea On Iron Railing With Zero Cameras Around */
export const BreezyRooftopSunsetTeaRailSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    {/* Concrete rooftop terrace + brick parapet curb + iron railing */}
    <Box size={[18, 0.24, 9.5]} pos={[0, -0.12, -1.2]} color="#5C5652" />
    <Box size={[18, 0.36, 0.32]} pos={[0, 0.18, -3.25]} color={GOUACHE.fadedBrick} />
    <Box size={[18, 0.06, 0.12]} pos={[0, 0.98, -3.25]} color="#2B303A" />
    {Array.from({ length: 17 }).map((_, i) => (
      <Box key={i} size={[0.045, 0.64, 0.045]} pos={[-6.4 + i * 0.8, 0.66, -3.25]} color="#2B303A" />
    ))}

    {/* Distant golden-amber sunset skyline & neighboring rooftop water tank + painterly tree crowns */}
    {[-6.5, -4.2, -1.8, 1.5, 4.2, 6.8].map((tx, i) => (
      <Box
        key={i}
        size={[1.4 + (i % 2) * 0.4, 2.6 + (i % 3) * 1.1, 1.4]}
        pos={[tx, 0.25, -11.5 - (i % 2) * 2.2]}
        color="#565468"
      />
    ))}
    <PainterlyTree pos={[-3.65, -0.8, -5.45]} seed={29211} mood="autumn" scale={1.22} time={time} />
    <PainterlyTree pos={[3.95, -0.8, -5.85]} seed={29212} mood="dusk" scale={1.18} time={time} />

    {/* Steaming ceramic teacup resting peacefully on a wide stone pier of the railing */}
    <Box size={[0.48, 0.68, 0.42]} pos={[0.85, 0.68, -3.22]} color="#7D736A" />
    <DrinkMugProp pos={[0.85, 1.03, -3.18]} seed={2921} steam time={time} />

    {/* Wooden rooftop deck chair & folded blanket on left */}
    <Box size={[0.72, 0.42, 0.64]} pos={[-1.95, 0.21, -1.65]} rot={[0, 0.35, 0]} color="#684F3C" />
  </group>
);

/** Shot 22 — Rainy Night Street: Hero Strolling Calmly Under a Warm Amber Umbrella Amidst Hurrying Crowd */
export const RainyStreetWarmUmbrellaWalkSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    <Box size={[28, 0.14, 18]} pos={[0, -0.07, -3.5]} color="#262E3D" />
    {/* Wet asphalt warm streetlamp puddle reflections on LAYER_FX */}
    {[-3.2, 0.4, 3.8].map((px, i) => (
      <mesh key={i} position={[px, 0.012, -1.8 - (i % 2) * 1.4]} rotation={[-Math.PI / 2, 0, 0]} scale={[1, 0.38, 1]} layers={LAYER_FX}>
        <circleGeometry args={[0.95, 24]} />
        <meshBasicMaterial color="#E6B870" transparent opacity={0.22} />
      </mesh>
    ))}

    <UrbanApartmentFacade pos={[-5.4, 3.8, -10.5]} width={10.5} height={7.8} seed={29221} isNight floors={4} cols={4} />
    <UrbanApartmentFacade pos={[5.4, 3.8, -10.8]} width={10.5} height={7.8} seed={29222} isNight floors={4} cols={4} />
    <StreetLampProp pos={[-3.2, 0, -4.6]} height={3.55} lit />
    <StreetLampProp pos={[3.6, 0, -4.6]} height={3.55} lit />
    <PainterlyTree pos={[0.2, 0, -5.8]} seed={29223} mood="rainy" scale={1.18} time={time} />

    {/* Hurried grey commuters rushing in background lanes */}
    {[0, 1, 2, 3, 4].map((i) => (
      <ProceduralNPC
        key={i}
        seed={29230 + i * 19}
        isBlank
        speed={1.45 + (i % 2) * 0.25}
        lane={[
          [14.5, 0, -2.85 - (i % 3) * 0.65],
          [-14.5, 0, -2.85 - (i % 3) * 0.65],
        ]}
        time={time}
      />
    ))}
  </group>
);

/** Shot 23 — Sweeping Crane-Up From Warm Rain-Sheltered Roof Veranda Lantern Into Vast Evening Sky */
export const CraneUpLanternRoofGardenRainSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    <Box size={[28, 0.14, 26]} pos={[0, -0.07, -6]} color="#283142" />
    <UrbanApartmentFacade pos={[-5.4, 3.9, -9.8]} width={10.5} height={8.0} seed={29231} isNight floors={4} cols={4} />
    <UrbanApartmentFacade pos={[5.4, 4.1, -10.4]} width={10.5} height={8.4} seed={29232} isNight floors={4} cols={4} />
    <OverheadWires y={4.8} spanX={15} zPositions={[-3.2, -6.5, -9.2]} sag={0.44} />
    <PainterlyTree pos={[-3.85, 0, -5.45]} seed={29233} mood="rainy" scale={1.2} time={time} />

    {/* Sheltered Timber Roof-Garden Pavilion Glowing Warmly Amidst Gentle Rain */}
    <group position={[0.25, 0, -2.35]}>
      <Box size={[3.4, 0.22, 2.35]} pos={[0, 0.11, 0]} color="#5C4534" />
      <Box size={[0.14, 2.72, 0.14]} pos={[-1.52, 1.46, 1.02]} color="#463326" />
      <Box size={[0.14, 2.72, 0.14]} pos={[1.52, 1.46, 1.02]} color="#463326" />
      <Box size={[3.78, 0.20, 2.72]} pos={[0, 2.80, 0.05]} rot={[0.11, 0, 0]} color="#342E2C" />
      <Box size={[3.4, 2.62, 0.14]} pos={[0, 1.50, -1.10]} color="#4B392B" />
      <mesh position={[-0.25, 1.58, -1.01]} layers={LAYER_FX}>
        <planeGeometry args={[1.45, 1.12]} />
        <meshBasicMaterial color="#F3BF72" transparent opacity={0.82} />
      </mesh>
      {/* Offset low tea table & 4-legged wooden stool (deck top = 0.22 -> seat y = 0.66, clear of shins!) */}
      <Box size={[0.74, 0.06, 0.46]} pos={[0.50, 0.59, 0.24]} color="#6C513D" />
      <Box size={[0.05, 0.35, 0.42]} pos={[0.18, 0.39, 0.24]} color="#553F2F" />
      <Box size={[0.05, 0.35, 0.42]} pos={[0.82, 0.39, 0.24]} color="#553F2F" />
      <DrinkMugProp pos={[0.38, 0.63, 0.24]} seed={2923} steam time={time} />
      <Box size={[0.46, 0.05, 0.42]} pos={[-0.38, 0.65, 0.23]} color="#553F2F" />
      <Box size={[0.05, 0.41, 0.05]} pos={[-0.56, 0.42, 0.06]} color="#423124" />
      <Box size={[0.05, 0.41, 0.05]} pos={[-0.20, 0.42, 0.06]} color="#423124" />
      <Box size={[0.05, 0.41, 0.05]} pos={[-0.56, 0.42, 0.40]} color="#423124" />
      <Box size={[0.05, 0.41, 0.05]} pos={[-0.20, 0.42, 0.40]} color="#423124" />
      <Cyl r={0.16} h={0.32} pos={[1.12, 2.26, 0.82]} color="#F5C476" />
      <pointLight position={[0.55, 2.02, 0.65]} color="#F6C67A" intensity={0.86} distance={5.6} />
    </group>
  </group>
);

/** Shot 24 — Pure-Visual Closing Shot: One Warm Timber Attic Dormer Window Glowing Calmly Through Gentle Rain */
export const LoneWarmAtticWindowGentleRainFinaleSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    {/* Sloped dark slate roof tiles flanking LEFT and RIGHT of the open center dormer sanctuary! */}
    <Box size={[15, 2.2, 0.35]} pos={[0, 0.80, -3.5]} color="#1B2230" />
    <Box size={[5.8, 2.5, 1.8]} pos={[-4.55, 2.85, -4.15]} rot={[0.42, 0, 0]} color="#232B3B" />
    <Box size={[5.8, 2.5, 1.8]} pos={[4.55, 2.85, -4.15]} rot={[0.42, 0, 0]} color="#232B3B" />
    <Box size={[5.5, 1.65, 0.35]} pos={[-4.45, 2.65, -3.5]} color="#1E2534" />
    <Box size={[5.5, 1.65, 0.35]} pos={[4.45, 2.65, -3.5]} color="#1E2534" />

    {/* Surrounding quiet dark/rainy dormer & lower windows */}
    {[-4.4, 4.4].map((wx, idx) => (
      <group key={idx} position={[wx, 1.02, -3.31]}>
        <mesh layers={LAYER_FX}>
          <planeGeometry args={[1.15, 0.92]} />
          <meshBasicMaterial color="#141A26" />
        </mesh>
        <Box size={[1.25, 0.08, 0.14]} pos={[0, -0.48, 0.04]} color="#2C3444" />
      </group>
    ))}

    {/* THE ONE WARM RECESSED TIMBER ATTIC DORMER SANCTUARY AT CENTER (y floor = 1.88) */}
    <group position={[0, 1.88, -3.5]}>
      {/* Peaked dormer gable roof */}
      <Box size={[2.15, 0.14, 1.85]} pos={[-0.85, 1.82, -0.62]} rot={[0, 0, 0.38]} color="#2E3544" />
      <Box size={[2.15, 0.14, 1.85]} pos={[0.85, 1.82, -0.62]} rot={[0, 0, -0.38]} color="#2E3544" />
      <Box size={[3.20, 0.10, 1.65]} pos={[0, -0.04, -0.65]} color="#5C4636" />
      <Box size={[3.20, 1.58, 0.12]} pos={[0, 0.78, -1.42]} color="#7D624C" />
      <Box size={[0.12, 1.58, 1.65]} pos={[-1.56, 0.78, -0.65]} color="#68503D" />
      <Box size={[0.12, 1.58, 1.65]} pos={[1.56, 0.78, -0.65]} color="#68503D" />
      <Box size={[3.36, 0.10, 0.28]} pos={[0, -0.02, 0.12]} color="#8C7B6B" />

      {/* Soft linen curtains partially drawn at left & right edges of dormer window */}
      <Box size={[0.48, 1.48, 0.08]} pos={[-1.22, 0.74, -0.04]} color="#DFD4BE" />
      <Box size={[0.48, 1.48, 0.08]} pos={[1.22, 0.74, -0.04]} color="#DFD4BE" />

      {/* Warm bookshelf, low tea desk & safely offset amber table lamp */}
      <Box size={[0.72, 1.22, 0.28]} pos={[-0.98, 0.61, -1.16]} color="#4F3B2C" />
      <Box size={[0.94, 0.56, 0.44]} pos={[0.68, 0.28, -0.82]} color="#6A503C" />
      <DrinkMugProp pos={[0.46, 0.57, -0.76]} seed={2924} steam time={time} />
      <Cyl r={0.10} h={0.18} pos={[0.84, 0.68, -0.78]} color="#FFE09E" />
      <pointLight position={[0.78, 1.05, -0.45]} color="#F6C67A" intensity={0.50} distance={3.8} />

      {/* Hero standing peacefully inside his warm attic sanctuary smiling softly */}
      <OrganicStickman3D
        pos={[-0.24, 0.02, -0.56]}
        rotY={0.18}
        scale={0.86}
        face={{ ...FACES.warmSmile, shine: 0.62 }}
        pose={POSES.idle}
        time={time}
        headColor="#F4EFE6"
        blinkSeed={2924}
      />
    </group>

    <OverheadWires y={1.32} spanX={13} zPositions={[-1.8, -2.6]} sag={0.32} />
  </group>
);
