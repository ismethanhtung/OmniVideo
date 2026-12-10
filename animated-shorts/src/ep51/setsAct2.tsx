// EP51 Act II — Auteur Engine v3.1 (Sunlit Morning Bakery vs Ruined Kiosk, Clean-Hands Tea Table, 100-Finger Pendulum & Washbasin Gallery)
// Topic: "Sự trả thù ngọt ngào của ‘Tâm lý đám đông vô tội’" (Moral Disengagement · Albert Bandura)
// Shots 07, 08, 10, 11 (Shots 09 & 12 are <PsychologyConceptPlate motifs="diluted-guilt-shield" & "one-hand-stops-stone" />)
import React from "react";
import * as THREE from "three";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look, type V3 } from "../engine/Stage";
import {
  chiaroscuroWallLook,
  melancholyAlleyLook,
  mutedOfficeLook,
  nostalgicDuskLook,
} from "../engine/ling/moods";
import {
  AtmosphericParticles3D,
  DetailedCityWindow,
  DrinkMugProp,
  OverheadWires,
  PainterlyTree,
  ParkBenchProp,
  ProceduralNPC,
  RoomTrim,
  StreetLampProp,
  StuffedBookshelf,
  SurrealClockworkGears,
  SurrealFloatingFrames,
  SurrealMirrorWaterFloor,
  UrbanApartmentFacade,
  VintageBicycleProp,
  WallACUnit,
  WallPosterCluster,
} from "../engine/ling/decor3d";
import { POSES } from "../engine/ling/poseRig";

export const sunlitMorningBakeryCrosswalkLook: Look = {
  ...melancholyAlleyLook,
  fog: "#CBB89E",
  fogNear: 8.0,
  fogFar: 34,
  sun: { pos: [3.4, 7.6, 4.8], color: "#FFE2B4", intensity: 1.72, shadow: 16 },
  hemi: { sky: "#DCE6F2", ground: "#6E7684", intensity: 0.86 },
  ambient: 0.20,
  exposure: 0.99,
  bloom: 0.46,
  aperture: 0.36,
};

export const morningTeaTableCleanHandsLook: Look = {
  ...mutedOfficeLook,
  fog: "#A49E96",
  fogNear: 6.8,
  fogFar: 28,
  sun: { pos: [2.8, 5.6, 3.4], color: "#FFE4B8", intensity: 1.54, shadow: 13 },
  hemi: { sky: "#D4DCE6", ground: "#6A686E", intensity: 0.84 },
  ambient: 0.20,
  exposure: 0.99,
  bloom: 0.44,
  aperture: 0.40,
};

export const surrealPendulumAmphitheaterLook: Look = {
  ...chiaroscuroWallLook,
  fog: "#485264",
  fogNear: 7.4,
  fogFar: 32,
  sun: { pos: [-1.4, 6.2, 4.6], color: "#F2CFA0", intensity: 1.38, shadow: 15 },
  hemi: { sky: "#8E9CB4", ground: "#4A4E5C", intensity: 0.80 },
  ambient: 0.18,
  exposure: 0.99,
  bloom: 0.48,
  aperture: 0.35,
};

export const surrealWashbasinGalleryLook: Look = {
  ...nostalgicDuskLook,
  fog: "#526076",
  fogNear: 7.0,
  fogFar: 30,
  sun: { pos: [1.6, 5.8, 4.2], color: "#DCE8F8", intensity: 1.36, shadow: 14 },
  hemi: { sky: "#9AAEC8", ground: "#4E586A", intensity: 0.82 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.46,
  aperture: 0.36,
};

/** Neighborhood Morning Baguette Bakery Storefront (warm golden loaves in glass display, striped awning, zero text labels) */
const MorningBaguetteBakeryStorefront: React.FC<{ pos: V3; time: number }> = ({ pos, time }) => {
  return (
    <group position={pos}>
      {/* Cream-plaster & warm cedar shopfront wall */}
      <Box size={[3.46, 3.85, 0.36]} pos={[0, 1.92, -0.32]} color="#C8BAA6" />
      <Box size={[3.56, 0.24, 0.46]} pos={[0, 3.76, -0.28]} color="#7D624C" />
      <Box size={[3.52, 0.72, 0.40]} pos={[0, 0.36, -0.26]} color="#856852" />

      {/* Warm recessed bakery interior visible behind display window */}
      <Box size={[2.12, 2.24, 0.92]} pos={[0.48, 1.62, -0.78]} color="#B69E82" />
      <pointLight position={[0.48, 2.24, -0.52]} color="#FFD48E" intensity={3.2} distance={5.4} decay={1.8} />

      {/* 3 wooden bakery display racks filled with golden baguettes & round brioche loaves */}
      {[0.96, 1.34, 1.72].map((ry, rIdx) => (
        <group key={`rack-${rIdx}`} position={[0.48, ry, -0.52]}>
          <Box size={[1.76, 0.035, 0.38]} pos={[0, 0, 0]} rot={[0.12, 0, 0]} color="#745842" />
          {Array.from({ length: 5 }).map((_, bIdx) => (
            <Cyl
              key={`loaf-${bIdx}`}
              r={0.048}
              r2={0.042}
              h={0.28}
              pos={[-0.64 + bIdx * 0.32, 0.055, 0.02]}
              rot={[0.25, 0.3, Math.PI / 2 - 0.15]}
              color={bIdx % 2 === 0 ? "#D89E56" : "#C88A46"}
            />
          ))}
        </group>
      ))}

      {/* Glazed display window mullions + brass-handled bakery entrance door on left (x = -1.04) */}
      <Box size={[1.92, 0.08, 0.14]} pos={[0.48, 2.48, -0.12]} color="#6A503C" />
      <Box size={[1.92, 0.08, 0.18]} pos={[0.48, 0.74, -0.10]} color="#6A503C" />
      <Box size={[0.08, 1.76, 0.14]} pos={[-0.44, 1.61, -0.12]} color="#6A503C" />
      <Box size={[0.08, 1.76, 0.14]} pos={[1.40, 1.61, -0.12]} color="#6A503C" />
      <mesh position={[0.48, 1.61, -0.08]} layers={LAYER_FX}>
        <planeGeometry args={[1.78, 1.66]} />
        <meshBasicMaterial color="#FFF0CC" transparent opacity={0.18} />
      </mesh>

      {/* Open-angled wooden bakery door with brass push bar */}
      <group position={[-1.46, 0, -0.12]}>
        <Box size={[0.88, 2.46, 0.12]} pos={[0.42, 1.23, 0]} color="#6E5440" />
        <mesh position={[0.42, 1.56, 0.07]} layers={LAYER_FX}>
          <planeGeometry args={[0.62, 1.12]} />
          <meshBasicMaterial color="#FFE8B8" transparent opacity={0.28} />
        </mesh>
        <Cyl r={0.014} h={0.58} pos={[0.42, 1.08, 0.09]} rot={[0, 0, Math.PI / 2]} color="#DFBE78" />
      </group>

      {/* Striped terracotta-and-cream morning bakery canopy awning at y = 2.74 */}
      <group position={[0, 2.74, 0.34]} rotation={[0.22, 0, 0]}>
        {Array.from({ length: 9 }).map((_, sIdx) => (
          <Box
            key={`bak-awn-${sIdx}`}
            size={[0.38, 0.045, 1.12]}
            pos={[-1.52 + sIdx * 0.38, 0, 0]}
            color={sIdx % 2 === 0 ? "#B46452" : "#EAE0CE"}
          />
        ))}
      </group>

      {/* Sidewalk A-frame wooden sign with painted croissant circle icon (ZERO text!) + wicker bread basket */}
      <group position={[-1.52, 0, 0.48]} rotation={[0, 0.24, 0]}>
        <Box size={[0.46, 0.72, 0.04]} pos={[0, 0.36, 0.10]} rot={[-0.14, 0, 0]} color="#68503E" />
        <Box size={[0.46, 0.72, 0.04]} pos={[0, 0.36, -0.10]} rot={[0.14, 0, 0]} color="#68503E" />
        <mesh position={[0, 0.38, 0.125]} rotation={[-0.14, 0, 0]} layers={LAYER_FX}>
          <planeGeometry args={[0.36, 0.54]} />
          <meshBasicMaterial color="#464E58" />
        </mesh>
        <mesh position={[0, 0.40, 0.130]} rotation={[-0.14, 0, 0]} layers={LAYER_FX}>
          <circleGeometry args={[0.11, 16]} />
          <meshBasicMaterial color="#DFAC64" />
        </mesh>
      </group>
      {/* Rising warm bakery oven vent steam */}
      {[0, 1].map((stIdx) => {
        const p = (time * 0.36 + stIdx * 0.5) % 1;
        return (
          <mesh
            key={`oven-st-${stIdx}`}
            position={[1.18 + Math.sin(p * 4) * 0.06, 2.95 + p * 0.46, -0.18]}
            layers={LAYER_FX}
          >
            <sphereGeometry args={[0.045 + p * 0.055, 8, 8]} />
            <meshBasicMaterial color="#FFFDF6" transparent opacity={(1 - p) * 0.24} depthWrite={false} />
          </mesh>
        );
      })}
    </group>
  );
};

/** Boarded-Up Ruined Wooden Kiosk Next Morning (diagonal planks across shutter, torn awning, crushed dried flowers) */
const RuinedShutteredMorningKioskUnit: React.FC<{ pos: V3 }> = ({ pos }) => (
  <group position={pos}>
    <Box size={[2.28, 0.06, 1.56]} pos={[0, 0.03, -0.18]} color="#6A5240" />
    <Box size={[0.09, 2.26, 0.09]} pos={[-1.04, 1.15, 0.42]} color="#544032" />
    <Box size={[0.09, 2.18, 0.09]} pos={[1.04, 1.11, 0.42]} color="#544032" />
    <Box size={[2.16, 2.18, 0.10]} pos={[0, 1.14, -0.82]} color="#6E5644" />
    {/* Closed rough wooden shutter boards + diagonal emergency planks nailed across */}
    <Box size={[1.96, 1.54, 0.06]} pos={[0, 1.18, 0.36]} color="#78604C" />
    <Box size={[1.88, 0.14, 0.04]} pos={[0, 1.24, 0.41]} rot={[0, 0, 0.26]} color="#9E8468" />
    <Box size={[1.82, 0.13, 0.04]} pos={[0, 1.12, 0.43]} rot={[0, 0, -0.22]} color="#92785E" />
    {/* Collapsed broken awning hanging lopsided */}
    <group position={[0.08, 1.98, 0.04]} rotation={[0.42, 0.05, -0.24]}>
      {Array.from({ length: 7 }).map((_, idx) => (
        <Box
          key={`ruin-slat-${idx}`}
          size={[0.28, 0.04, 1.42]}
          pos={[-0.84 + idx * 0.28, idx === 3 ? -0.22 : 0, 0]}
          color={idx % 2 === 0 ? "#7E4E42" : "#B2A28C"}
        />
      ))}
    </group>
    {/* Extinguished crooked brass lantern + swept pile of broken flower pots & crushed blossoms */}
    <Cyl r={0.065} h={0.15} pos={[0.82, 1.62, 0.44]} rot={[0, 0, 0.28]} color="#6E5A42" />
    <Box size={[0.58, 0.04, 0.12]} pos={[-0.48, 0.03, 0.62]} rot={[0, 0.36, 0]} color="#7E4E42" />
    <Cyl r={0.11} r2={0.08} h={0.22} pos={[0.56, 0.10, 0.66]} rot={[0.2, 0.5, Math.PI * 0.47]} color="#8C624C" />
    <mesh position={[0.38, 0.04, 0.72]}>
      <sphereGeometry args={[0.055, 8, 8]} />
      <meshStandardMaterial color="#C89E5E" roughness={0.95} />
    </mesh>
    <mesh position={[-0.18, 0.04, 0.68]}>
      <sphereGeometry args={[0.05, 8, 8]} />
      <meshStandardMaterial color="#B26B56" roughness={0.95} />
    </mesh>
  </group>
);

/** Shot 07 — Sunlit Morning Bakery & 28m Crosswalk Crowd Strolling Past the Ruined Kiosk With Innocent Sympathy */
export const SunlitMorningBakeryCrosswalkCrowdSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      {/* Crisp morning sky backdrop (68x24) */}
      <mesh position={[0, 8.2, -18.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#BCCEE2" />
      </mesh>
      {/* Sidewalk flagstones, granite curb & asphalt crosswalk street */}
      <Box size={[32.0, 0.24, 5.2]} pos={[0, -0.12, -2.1]} color="#AEA496" />
      <Box size={[32.0, 0.16, 0.22]} pos={[0, -0.04, 0.48]} color="#8C867E" />
      <Box size={[32.0, 0.24, 7.6]} pos={[0, -0.18, 4.2]} color="#6E7684" />
      {/* Pedestrian zebra crosswalk stripes across foreground street */}
      {Array.from({ length: 6 }).map((_, zIdx) => (
        <Box
          key={`zebra-${zIdx}`}
          size={[0.54, 0.012, 2.2]}
          pos={[-3.2 + zIdx * 1.28, -0.055, 1.85]}
          color="#E2DDD2"
          shadow={false}
        />
      ))}

      {/* Background sunny apartment block (the very windows that were cobalt-lit last night, now sunny & peaceful!) */}
      <UrbanApartmentFacade pos={[-0.4, 4.6, -6.2]} width={13.4} height={8.8} seed={5107} isNight={false} floors={3} cols={6} />
      <OverheadWires y={5.6} spanX={13.0} zPositions={[-3.4, -4.8]} sag={0.36} />

      {/* Left: Warm bustling Morning Baguette Bakery; Right: Boarded-up Ruined Kiosk */}
      <MorningBaguetteBakeryStorefront pos={[-2.15, 0, -2.25]} time={time} />
      <RuinedShutteredMorningKioskUnit pos={[2.05, 0, -2.18]} />

      {/* Sunny street trees, parked commuter bicycle, park bench, milk crates & lamppost */}
      <PainterlyTree pos={[-4.75, 0, -2.45]} seed={517} mood="sunny" scale={1.08} time={time} />
      <PainterlyTree pos={[4.85, 0, -2.65]} seed={518} mood="sunny" scale={0.98} time={time} />
      <VintageBicycleProp pos={[-4.05, 0, -1.28]} rotY={0.32} frameColor="#58748A" hasFrontBasket={true} />
      <StreetLampProp pos={[3.95, 0, -0.85]} rotY={-1.57} height={4.3} lit={false} />
      <ParkBenchProp pos={[-4.55, 0, -0.15]} rotY={0.18} seed={51} />
      {/* Stacked wooden morning delivery crates & milk bottles beside bakery wall */}
      <group position={[-0.36, 0, -1.96]}>
        <Box size={[0.44, 0.30, 0.36]} pos={[0, 0.15, 0]} rot={[0, 0.12, 0]} color="#8C6E52" />
        <Box size={[0.42, 0.28, 0.34]} pos={[0.02, 0.44, -0.02]} rot={[0, -0.08, 0]} color="#9E7E60" />
        {[-0.10, 0.0, 0.10].map((mx, mIdx) => (
          <Cyl key={`milk-${mIdx}`} r={0.034} r2={0.022} h={0.16} pos={[mx, 0.66, -0.02]} color="#EAE6DC" />
        ))}
      </group>
      {/* Cast-iron street bollard posts along granite curb */}
      {[-3.2, -1.6, 1.6, 3.2].map((bx, bIdx) => (
        <group key={`bollard-${bIdx}`} position={[bx, 0, 0.36]}>
          <Cyl r={0.048} r2={0.040} h={0.58} pos={[0, 0.29, 0]} color="#48505E" />
          <mesh position={[0, 0.60, 0]} castShadow>
            <sphereGeometry args={[0.052, 10, 8]} />
            <meshStandardMaterial color="#525A68" roughness={0.75} />
          </mesh>
        </group>
      ))}

      {/* 28m Continuous Off-Screen-Wrapping Pedestrian Lanes (rear alley walkway z=-3.65 & sidewalk curb z=0.18, clear of hero at z=-1.15!) */}
      {[0, 1, 2].map((idx) => (
        <ProceduralNPC
          key={`lane-back-${idx}`}
          lane={[
            [-14.2, 0, -3.55],
            [14.2, 0, -3.55],
          ]}
          speed={0.78}
          seed={571 + idx * 13}
          isBlank={false}
          time={time}
        />
      ))}
      {[0, 1].map((idx) => (
        <ProceduralNPC
          key={`lane-curb-${idx}`}
          lane={[
            [14.2, -0.06, 0.92],
            [-14.2, -0.06, 0.92],
          ]}
          speed={0.86}
          seed={591 + idx * 19}
          isBlank={false}
          time={time}
        />
      ))}
      <AtmosphericParticles3D
        variant="dust-motes"
        count={24}
        span={[8.4, 3.2, 5.0]}
        center={[0, 1.8, -1.5]}
        time={time}
        seed={5170}
      />
    </group>
  );
};

/** Shot 08 — Sun-Dappled Morning Breakfast Table: Face-Down Phones Beside Clean White Teacups (ZERO Table Clipping!) */
export const MorningTeaTableCleanHandsRationalizationSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      {/* Warm oak parquet floor + sunlit cream-taupe plaster walls */}
      <Box size={[10.8, 0.20, 7.8]} pos={[0, -0.10, -0.5]} color="#8E745E" />
      {Array.from({ length: 15 }).map((_, idx) => (
        <Box
          key={`tea-pl-${idx}`}
          size={[0.016, 0.005, 7.4]}
          pos={[-4.4 + idx * 0.64, 0.003, -0.5]}
          color="#685240"
          shadow={false}
        />
      ))}
      <Box size={[10.8, 3.7, 0.22]} pos={[0, 1.85, -2.42]} color="#BEB2A2" />
      <Box size={[0.22, 3.7, 7.8]} pos={[-4.45, 1.85, -0.5]} color="#B0A494" />
      <Box size={[0.22, 3.7, 7.8]} pos={[4.45, 1.85, -0.5]} color="#B2A696" />
      <RoomTrim w={8.9} d={7.4} h={3.55} backZ={-2.42} leftX={-4.45} color="#745E4C" />

      {/* Large sunlit morning city window on back wall */}
      <DetailedCityWindow
        pos={[0.24, 1.88, -2.28]}
        w={2.76}
        h={2.06}
        skyColor="#B8CEE6"
        curtainColor="#8A96A6"
        frameColor="#DFD8CC"
        isNight={false}
        sunMoonX={0.72}
        sunMoonY={0.58}
      />

      {/* STRICT ANTI-CLIPPING OPEN 4-LEGGED BREAKFAST TABLE at [0.0, 0, -0.86], w = 1.56, d = 0.68 (x in [-0.78, +0.78], z in [-1.20, -0.52]) */}
      <group position={[0.0, 0, -0.86]}>
        <Box size={[2.46, 0.016, 1.52]} pos={[0.08, 0.008, 0]} color="#A29484" shadow={false} />
        <Box size={[1.56, 0.055, 0.68]} pos={[0, 0.73, 0]} color="#7D624C" />
        <Box size={[1.44, 0.018, 0.24]} pos={[0, 0.762, 0]} color="#DFD6C6" />
        {([-0.71, 0.71] as const).map((lx) =>
          ([-0.28, 0.28] as const).map((lz, zIdx) => (
            <Box key={`bt-leg-${lx}-${zIdx}`} size={[0.055, 0.71, 0.055]} pos={[lx, 0.355, lz]} color="#5C4636" />
          ))
        )}

        {/* Back chair at [-0.32, 0, -0.50] -> world z = -1.36 (Lâm sits at world [-0.32, 0.10, -1.34], 14cm behind table back edge -1.20!) */}
        <group position={[-0.32, 0, -0.50]}>
          <Box size={[0.42, 0.045, 0.40]} pos={[0, 0.44, 0]} color="#6A523E" />
          <Box size={[0.045, 0.44, 0.045]} pos={[-0.17, 0.22, -0.16]} color="#544030" />
          <Box size={[0.045, 0.44, 0.045]} pos={[0.17, 0.22, -0.16]} color="#544030" />
          <Box size={[0.045, 0.44, 0.045]} pos={[-0.17, 0.22, 0.16]} color="#544030" />
          <Box size={[0.045, 0.44, 0.045]} pos={[0.17, 0.22, 0.16]} color="#544030" />
          <Box size={[0.38, 0.07, 0.04]} pos={[0, 0.86, -0.18]} color="#6A523E" />
          <Box size={[0.04, 0.44, 0.04]} pos={[-0.16, 0.66, -0.18]} color="#544030" />
          <Box size={[0.04, 0.44, 0.04]} pos={[0.16, 0.66, -0.18]} color="#544030" />
        </group>

        {/* Right-end chair at [0.94, 0, 0] -> world x = +0.94 (Mai sits at world [0.92, 0.10, -0.86], 14cm outside table right edge +0.78!) */}
        <group position={[0.94, 0, 0]}>
          <Box size={[0.40, 0.045, 0.42]} pos={[0, 0.44, 0]} color="#6A523E" />
          <Box size={[0.045, 0.44, 0.045]} pos={[-0.16, 0.22, -0.17]} color="#544030" />
          <Box size={[0.045, 0.44, 0.045]} pos={[0.16, 0.22, -0.17]} color="#544030" />
          <Box size={[0.045, 0.44, 0.045]} pos={[-0.16, 0.22, 0.17]} color="#544030" />
          <Box size={[0.045, 0.44, 0.045]} pos={[0.16, 0.22, 0.17]} color="#544030" />
          <Box size={[0.04, 0.07, 0.38]} pos={[0.18, 0.86, 0]} color="#6A523E" />
          <Box size={[0.04, 0.44, 0.04]} pos={[0.18, 0.66, -0.16]} color="#544030" />
          <Box size={[0.04, 0.44, 0.04]} pos={[0.18, 0.66, 0.16]} color="#544030" />
        </group>

        {/* White porcelain teapot, twin clean white teacups, plate of morning baguettes & TWO FACE-DOWN SMARTPHONES */}
        <Cyl r={0.088} r2={0.072} h={0.13} pos={[0.06, 0.83, -0.04]} color="#F2ECE0" />
        <Cyl r={0.052} h={0.024} pos={[0.06, 0.90, -0.04]} color="#DFD6C6" />
        <DrinkMugProp pos={[-0.32, 0.76, -0.10]} seed={5181} steam={true} time={time} />
        <DrinkMugProp pos={[0.52, 0.76, 0.02]} seed={5182} steam={true} time={time} />
        {/* Wooden bread board with sliced morning baguette */}
        <Box size={[0.28, 0.02, 0.18]} pos={[-0.04, 0.77, 0.14]} color="#9E7E5C" />
        <Cyl r={0.038} h={0.18} pos={[-0.04, 0.80, 0.14]} rot={[0, 0.2, Math.PI / 2]} color="#D69C54" />
        {/* Two smartphones lying face-down innocently beside clean linen napkins */}
        <Box size={[0.10, 0.016, 0.17]} pos={[-0.54, 0.768, -0.08]} rot={[0, 0.14, 0]} color="#3E4654" />
        <Box size={[0.10, 0.016, 0.17]} pos={[0.54, 0.768, -0.18]} rot={[0, -0.22, 0]} color="#465060" />
      </group>

      {/* Surrounding lived-in apartment details: bookshelf, sideboard with kettle & fruit bowl, corkboard, AC & wall clock */}
      <StuffedBookshelf pos={[-2.58, 0, -2.06]} w={1.22} h={2.08} />
      <group position={[2.56, 0, -1.96]}>
        <Box size={[1.44, 0.86, 0.54]} pos={[0, 0.43, 0]} color="#78604C" />
        <Box size={[1.50, 0.045, 0.58]} pos={[0, 0.88, 0.02]} color="#C8BEB0" />
        <Cyl r={0.14} r2={0.09} h={0.08} pos={[-0.28, 0.94, 0]} color="#EAE2D4" />
        <mesh position={[-0.30, 0.99, 0.02]}>
          <sphereGeometry args={[0.048, 10, 8]} />
          <meshStandardMaterial color="#D8884E" roughness={0.9} />
        </mesh>
        <mesh position={[-0.23, 0.99, -0.03]}>
          <sphereGeometry args={[0.045, 10, 8]} />
          <meshStandardMaterial color="#C85E4E" roughness={0.9} />
        </mesh>
        <Box size={[0.30, 0.22, 0.20]} pos={[0.34, 1.01, 0]} color="#B6C0C8" />
      </group>
      <WallPosterCluster pos={[-2.54, 2.38, -2.28]} />
      <WallACUnit pos={[2.58, 2.92, -2.26]} />
      {/* Round wooden wall clock + warm linen pendant shade + neatly aligned entryway slippers */}
      <group position={[-1.42, 2.36, -2.30]}>
        <Cyl r={0.21} h={0.045} pos={[0, 0, 0]} rot={[Math.PI / 2, 0, 0]} color="#6E5642" />
        <mesh position={[0, 0, 0.026]} layers={LAYER_FX}>
          <circleGeometry args={[0.175, 22]} />
          <meshBasicMaterial color="#F2ECE0" />
        </mesh>
        <Box size={[0.016, 0.11, 0.01]} pos={[0, 0.04, 0.03]} rot={[0, 0, -0.4]} color="#32363E" shadow={false} />
        <Box size={[0.014, 0.14, 0.01]} pos={[0.04, 0.01, 0.03]} rot={[0, 0, -1.3]} color="#32363E" shadow={false} />
      </group>
      <group position={[0.0, 2.52, -0.86]}>
        <Cyl r={0.05} h={0.03} pos={[0, 0.92, 0]} color="#5A4A3C" />
        <Cyl r={0.008} h={0.92} pos={[0, 0.46, 0]} color="#3E3834" />
        <mesh position={[0, 0, 0]} castShadow>
          <sphereGeometry args={[0.25, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.52]} />
          <meshStandardMaterial color="#D8CBB8" roughness={0.88} side={THREE.DoubleSide} />
        </mesh>
        <pointLight position={[0, -0.12, 0]} color="#FFE0A6" intensity={1.8} distance={5.2} decay={1.8} />
      </group>
      <group position={[-1.78, 0.025, -1.84]} rotation={[0, 0.12, 0]}>
        <Box size={[0.11, 0.04, 0.24]} pos={[-0.075, 0, 0]} color="#5E748C" />
        <Box size={[0.11, 0.04, 0.24]} pos={[0.075, 0, 0]} color="#5E748C" />
      </group>
      <group position={[-3.68, 0, -1.56]}>
        <Cyl r={0.16} h={0.04} pos={[0, 0.02, 0]} color="#5E4838" />
        <Cyl r={0.022} h={1.72} pos={[0, 0.88, 0]} color="#6E5440" />
        <Box size={[0.26, 0.62, 0.14]} pos={[0.10, 1.26, 0.04]} rot={[0, 0, -0.06]} color="#687C92" />
        <Box size={[0.22, 0.54, 0.12]} pos={[-0.11, 1.22, -0.03]} rot={[0, 0, 0.08]} color="#B68468" />
      </group>

      <AtmosphericParticles3D
        variant="dust-motes"
        count={28}
        span={[5.6, 2.8, 3.8]}
        center={[0.2, 1.5, -1.1]}
        time={time}
        seed={5108}
      />
    </group>
  );
};

/** Shot 10 — Surreal Mindscape #2: Circular Amphitheater Where 100 Blank Figures Rest One Finger on a Giant Suspended Iron Pendulum */
export const SurrealHundredFingerPendulumAmphitheaterSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const pendSwing = -0.18 + u * 0.42 + Math.sin(time * 1.4) * 0.05;
  return (
    <group>
      <mesh position={[0, 7.6, -19.0]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#465672" />
      </mesh>
      <SurrealMirrorWaterFloor
        time={time}
        color="#38485E"
        rippleCenters={[
          [0, -0.95],
          [-2.2, -1.8],
          [2.2, -1.8],
        ]}
      />
      <SurrealClockworkGears pos={[0, 3.9, -6.2]} scale={1.18} time={time} tint="#A88A5A" />

      {/* Stepped circular stone amphitheater tiers around z = -0.95 (split open in front so camera never clips!) */}
      {Array.from({ length: 18 }).map((_, segIdx) => {
        const ang = -Math.PI * 0.80 + (segIdx / 17) * Math.PI * 1.60;
        const x1 = Math.sin(ang) * 3.15;
        const z1 = -0.95 - Math.cos(ang) * 3.15;
        const x2 = Math.sin(ang) * 4.25;
        const z2 = -0.95 - Math.cos(ang) * 4.25;
        return (
          <group key={`amp-seg-${segIdx}`}>
            <Box size={[1.18, 0.24, 0.82]} pos={[x1, 0.12, z1]} rot={[0, -ang, 0]} color="#687282" />
            <Box size={[1.48, 0.46, 0.92]} pos={[x2, 0.23, z2]} rot={[0, -ang, 0]} color="#5C6676" />
          </group>
        );
      })}

      {/* Great circular wrought-iron push-ring (R = 2.34 at y = 0.98) where every bystander rests just one finger */}
      <mesh position={[0, 0.98, -0.95]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <torusGeometry args={[2.34, 0.036, 10, 48]} />
        <meshStandardMaterial color="#5A6474" roughness={0.68} />
      </mesh>
      {Array.from({ length: 10 }).map((_, stIdx) => {
        const ang = -Math.PI * 0.78 + (stIdx / 9) * Math.PI * 1.56;
        return (
          <Cyl
            key={`ring-post-${stIdx}`}
            r={0.022}
            h={0.96}
            pos={[Math.sin(ang) * 2.34, 0.48, -0.95 - Math.cos(ang) * 2.34]}
            color="#4E5666"
          />
        );
      })}

      {/* 18 Matte-Grey Blank Crowd Figures standing in a ring, each extending ONE gentle fingertip onto the iron ring */}
      {Array.from({ length: 18 }).map((_, nIdx) => {
        const ang = -Math.PI * 0.76 + (nIdx / 17) * Math.PI * 1.52;
        const nx = Math.sin(ang) * 2.74;
        const nz = -0.95 - Math.cos(ang) * 2.74;
        const faceCenterRot = Math.atan2(-Math.sin(ang), Math.cos(ang));
        return (
          <ProceduralNPC
            key={`ring-npc-${nIdx}`}
            pos={[nx, 0.14, nz]}
            rotY={faceCenterRot}
            seed={610 + nIdx * 7}
            poseOverride={POSES.hesitateHand}
            isBlank={true}
            time={time}
          />
        );
      })}

      {/* Wide monumental iron gantry arch spanning x = ±3.85 (ZERO center column!) suspending the giant iron pendulum */}
      <Box size={[0.28, 5.6, 0.28]} pos={[-3.85, 2.8, -0.95]} color="#4E5868" />
      <Box size={[0.28, 5.6, 0.28]} pos={[3.85, 2.8, -0.95]} color="#4E5868" />
      <Box size={[8.2, 0.30, 0.34]} pos={[0, 5.55, -0.95]} color="#566072" />

      {/* Colossal suspended cast-iron pendulum bob swinging toward the fragile central lantern */}
      <group position={[0, 5.45, -0.95]} rotation={[0, 0, pendSwing]}>
        <Cyl r={0.032} h={3.72} pos={[0, -1.86, 0]} color="#5E6878" />
        <mesh position={[0, -3.92, 0]} castShadow>
          <sphereGeometry args={[0.58, 22, 18]} />
          <meshStandardMaterial color="#4A5466" roughness={0.62} />
        </mesh>
        <mesh position={[0, -3.92, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.61, 0.04, 8, 28]} />
          <meshStandardMaterial color="#768294" roughness={0.58} />
        </mesh>
      </group>

      {/* Fragile glowing miniature wooden kiosk-lantern resting on a low stone plinth at [0.42, 0, -0.95] */}
      <group position={[0.42, 0, -0.95]}>
        <Cyl r={0.34} r2={0.40} h={0.56} pos={[0, 0.28, 0]} color="#6E7888" />
        <Box size={[0.32, 0.36, 0.28]} pos={[0, 0.74, 0]} color="#856850" />
        <Box size={[0.40, 0.05, 0.34]} pos={[0, 0.94, 0]} rot={[0, 0, -0.06]} color="#9C6252" />
        <mesh position={[0, 0.74, 0]} layers={LAYER_FX}>
          <sphereGeometry args={[0.09, 12, 10]} />
          <meshBasicMaterial color="#FFF1C2" />
        </mesh>
        <mesh position={[0, 0.74, 0]} layers={LAYER_FX}>
          <sphereGeometry args={[0.30, 14, 10]} />
          <meshBasicMaterial color="#FFD68A" transparent opacity={0.26} depthWrite={false} />
        </mesh>
        <pointLight position={[0, 0.85, 0.2]} color="#F8C87A" intensity={2.6} distance={4.8} decay={1.8} />
      </group>

      <AtmosphericParticles3D
        variant="dust-motes"
        count={26}
        span={[7.6, 4.0, 6.0]}
        center={[0, 2.2, -1.0]}
        time={time}
        seed={5110}
      />
    </group>
  );
};

/** Single Sculpted Porcelain Pedestal Washbasin with Brass Faucet, Trickling Water Thread & Dark Drain Ink Vein */
const PorcelainWashbasinUnit: React.FC<{ pos: V3; side: -1 | 1; time: number; seed: number }> = ({
  pos,
  side,
  time,
  seed,
}) => {
  const ripple = 0.82 + 0.18 * Math.sin(time * 4.2 + seed);
  return (
    <group position={pos} rotation={[0, side === -1 ? Math.PI / 2 : -Math.PI / 2, 0]}>
      {/* Fluted white ceramic pedestal & basin bowl */}
      <Cyl r={0.14} r2={0.19} h={0.74} pos={[0, 0.37, 0]} color="#DDD8CE" />
      <Box size={[0.56, 0.14, 0.44]} pos={[0, 0.78, 0.02]} color="#EAE5DC" />
      {/* Clear-looking water surface inside basin */}
      <mesh position={[0, 0.855, 0.03]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <planeGeometry args={[0.44, 0.32]} />
        <meshBasicMaterial color="#B8D6EE" transparent opacity={0.68} />
      </mesh>
      {/* Brass gooseneck faucet + trickling silver water thread */}
      <Cyl r={0.016} h={0.18} pos={[0, 0.94, -0.14]} color="#B8965E" />
      <Box size={[0.03, 0.03, 0.13]} pos={[0, 1.02, -0.08]} color="#B8965E" />
      <Cyl r={0.008 * ripple} h={0.16} pos={[0, 0.93, -0.02]} color="#DCEEFF" />
      {/* Small wooden towel bar with clean white folded linen towel */}
      <Cyl r={0.010} h={0.34} pos={[0.32, 0.74, 0.04]} rot={[Math.PI / 2, 0, 0]} color="#7A604A" />
      <Box size={[0.04, 0.24, 0.18]} pos={[0.33, 0.62, 0.04]} color="#EFECE4" />
      {/* Dark ink vein leaking from pedestal base toward central mirror floor aisle! */}
      <Box size={[0.09, 0.012, 1.18]} pos={[0, 0.01, 0.64]} color="#323C4C" shadow={false} />
    </group>
  );
};

/** Shot 11 — Surreal Mindscape #3: Gallery of 100 Hands Scrubbing Invisible Ink at Porcelain Washbasins Beneath Floating Frames */
export const SurrealWashbasinGalleryInvisibleInkSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const zRows = [-0.55, -1.85, -3.15, -4.45, -5.75];
  return (
    <group>
      <mesh position={[0, 7.2, -18.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#4B5D7A" />
      </mesh>
      <SurrealMirrorWaterFloor
        time={time}
        color="#3A4B63"
        rippleCenters={[
          [0, -1.2],
          [0, -3.4],
          [0, -5.2],
        ]}
        paperBoats={[{ pos: [0.42, 0, -2.6], rotY: -0.4, glow: "#FFD894" }]}
      />
      <SurrealFloatingFrames time={time} seed={5111} count={8} warmColor="#E8C68E" />

      {/* Central stone walkway runner + dark pooled ink river running down the center of the mirror floor */}
      <Box size={[1.18, 0.03, 8.4]} pos={[0, 0.015, -3.1]} color="#768294" />
      <mesh position={[0, 0.034, -3.1]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <planeGeometry args={[0.34, 8.0]} />
        <meshBasicMaterial color="#2D3646" transparent opacity={0.76} />
      </mesh>

      {/* Left & Right symmetrical rows of porcelain washbasins & scrubbing crowd NPCs (aisle x in [-1.1, +1.1] wide open!) */}
      {zRows.map((rz, idx) => (
        <group key={`basin-pair-${idx}`}>
          <PorcelainWashbasinUnit pos={[-2.05, 0, rz]} side={-1} time={time} seed={idx * 11 + 1} />
          <PorcelainWashbasinUnit pos={[2.05, 0, rz]} side={1} time={time} seed={idx * 11 + 2} />
          {idx < 4 ? (
            <>
              <ProceduralNPC
                pos={[-1.48, 0, rz]}
                rotY={-Math.PI / 2}
                seed={650 + idx * 5}
                poseOverride={POSES.leanRailing}
                isBlank={true}
                time={time}
              />
              <ProceduralNPC
                pos={[1.48, 0, rz]}
                rotY={Math.PI / 2}
                seed={680 + idx * 5}
                poseOverride={POSES.leanRailing}
                isBlank={true}
                time={time}
              />
            </>
          ) : null}
        </group>
      ))}

      {/* Tall slender stone colonnade arches flanking outer edges at x = ±3.15 */}
      {[-1.2, -3.8, -6.4].map((az, aIdx) => (
        <group key={`arch-${aIdx}`} position={[0, 0, az]}>
          <Box size={[0.24, 4.4, 0.24]} pos={[-3.15, 2.2, 0]} color="#667284" />
          <Box size={[0.24, 4.4, 0.24]} pos={[3.15, 2.2, 0]} color="#667284" />
          <Box size={[6.6, 0.22, 0.26]} pos={[0, 4.35, 0]} color="#6E7A8C" />
        </group>
      ))}

      <AtmosphericParticles3D
        variant="snow"
        count={26}
        span={[7.6, 4.2, 7.2]}
        center={[0, 2.4, -3.0]}
        time={time}
        seed={5112}
      />
    </group>
  );
};
