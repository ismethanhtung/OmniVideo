// EP49 Act II — Auteur Engine v3.1 (Exhaustion as Status Jewelry: Aristocratic Leisure vs Modern Cubicle, Museum Pedestals, Metro & Boardroom)
// Shots 07, 08, 10, 11 (Shot 09 is <PsychologyConceptPlate index="02" motif="exhaustion-status-badge" />;
// Shot 12 is <PsychologyConceptPlate index="03" motif="unplugged-clock-exit" />)
import React from "react";
import * as THREE from "three";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look, type V3 } from "../engine/Stage";
import {
  chiaroscuroWallLook,
  melancholyAlleyLook,
  mutedOfficeLook,
  rainyDuskStreetLook,
} from "../engine/ling/moods";
import { OrganicStickman3D } from "../engine/ling/OrganicStickman3D";
import { FACES } from "../engine/ling/faceRig";
import { POSES, addTalkGesture } from "../engine/ling/poseRig";
import {
  AtmosphericParticles3D,
  CommuterTrainCar3D,
  DrinkMugProp,
  PainterlyTree,
  ProceduralNPC,
  RoomTrim,
  StuffedBookshelf,
  SuitcaseProp,
  SurrealFloatingFrames,
  SurrealMirrorWaterFloor,
  TransitHandStrap,
  WallACUnit,
  WallPosterCluster,
} from "../engine/ling/decor3d";

export const historicalVsModernBusySplitLook: Look = {
  ...melancholyAlleyLook,
  fog: "#8E8A84",
  fogNear: 7.2,
  fogFar: 30,
  sun: { pos: [-3.2, 5.8, 3.2], color: "#FFE0AC", intensity: 1.52, shadow: 14 },
  hemi: { sky: "#D0C6BA", ground: "#5C6270", intensity: 0.84 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.46,
  aperture: 0.36,
};

export const exhaustionJewelryMuseumLook: Look = {
  ...chiaroscuroWallLook,
  fog: "#423D48",
  fogNear: 7.0,
  fogFar: 29,
  sun: { pos: [0.6, 4.6, 4.0], color: "#FFD69C", intensity: 1.32, shadow: 14 },
  hemi: { sky: "#B8A28E", ground: "#464250", intensity: 0.78 },
  ambient: 0.18,
  exposure: 0.98,
  bloom: 0.50,
  aperture: 0.36,
};

export const midnightSubwayPlatformLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#485870",
  fogNear: 7.0,
  fogFar: 30,
  sun: { pos: [-1.8, 5.2, 3.0], color: "#DCE6F6", intensity: 1.34, shadow: 14 },
  hemi: { sky: "#7C92B0", ground: "#4A5264", intensity: 0.81 },
  ambient: 0.18,
  exposure: 0.99,
  bloom: 0.48,
  aperture: 0.38,
};

export const morningBoardroomSlideTheaterLook: Look = {
  ...mutedOfficeLook,
  fog: "#8B94A2",
  fogNear: 7.0,
  fogFar: 29,
  sun: { pos: [2.4, 5.4, 3.6], color: "#F2ECE0", intensity: 1.44, shadow: 14 },
  hemi: { sky: "#BCC6D4", ground: "#5E6878", intensity: 0.84 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.40,
  aperture: 0.38,
};

/** Classical fluted stone column used in Historical Leisure Colonnade & Museum Hall */
const ClassicalFlutedColumn: React.FC<{ pos: V3; height?: number; color?: string }> = ({
  pos,
  height = 3.2,
  color = "#CFC4B2",
}) => (
  <group position={pos}>
    <Box size={[0.52, 0.16, 0.52]} pos={[0, 0.08, 0]} color="#B8AC98" />
    <Cyl r={0.21} r2={0.23} h={0.12} pos={[0, 0.22, 0]} color="#C6BAA6" />
    <Cyl r={0.17} r2={0.19} h={height - 0.52} pos={[0, height / 2, 0]} color={color} />
    <Cyl r={0.23} r2={0.18} h={0.14} pos={[0, height - 0.19, 0]} color="#C6BAA6" />
    <Box size={[0.54, 0.12, 0.54]} pos={[0, height - 0.06, 0]} color="#B8AC98" />
  </group>
);

/** Museum Glass-Vitrine Pedestal with crimson velvet cushion & overhead gallery spotlight pool */
const MuseumVitrinePedestal: React.FC<{
  pos: V3;
  height?: number;
  vitrineH?: number;
  children: React.ReactNode;
}> = ({ pos, height = 0.96, vitrineH = 0.68, children }) => (
  <group position={pos}>
    {/* Stepped marble & dark walnut museum plinth */}
    <Box size={[0.88, 0.10, 0.88]} pos={[0, 0.05, 0]} color="#5C5652" />
    <Box size={[0.74, height - 0.18, 0.74]} pos={[0, height / 2, 0]} color="#BEB4A4" />
    <Box size={[0.82, 0.08, 0.82]} pos={[0, height - 0.04, 0]} color="#6E5846" />
    {/* Brass museum plaque plate on front (pure metallic rectangle, zero text!) */}
    <Box size={[0.28, 0.09, 0.02]} pos={[0, height * 0.62, 0.38]} color="#CFA866" />
    {/* Crimson velvet display cushion */}
    <Box size={[0.56, 0.06, 0.52]} pos={[0, height + 0.03, 0]} color="#8A3B3B" />
    <Box size={[0.50, 0.03, 0.46]} pos={[0, height + 0.065, 0]} color="#A24848" />

    {/* Exhibited Status Artifact */}
    <group position={[0, height + 0.08, 0]}>{children}</group>

    {/* Framed Glass Bell Case (`vitrineH`) */}
    <Box size={[0.68, 0.03, 0.68]} pos={[0, height + vitrineH + 0.02, 0]} color="#4E463E" />
    {([-0.33, 0.33] as const).map((cx) =>
      ([-0.33, 0.33] as const).map((cz, zIdx) => (
        <Box
          key={`vbar-${cx}-${zIdx}`}
          size={[0.024, vitrineH, 0.024]}
          pos={[cx, height + vitrineH / 2 + 0.01, cz]}
          color="#5C5248"
        />
      ))
    )}
    <mesh position={[0, height + vitrineH / 2 + 0.01, 0.33]} layers={LAYER_FX}>
      <planeGeometry args={[0.64, vitrineH - 0.02]} />
      <meshBasicMaterial color="#E6F2FC" transparent opacity={0.16} />
    </mesh>
    <mesh position={[0, height + vitrineH / 2 + 0.01, -0.33]} layers={LAYER_FX}>
      <planeGeometry args={[0.64, vitrineH - 0.02]} />
      <meshBasicMaterial color="#E6F2FC" transparent opacity={0.12} />
    </mesh>
    <pointLight position={[0, height + vitrineH + 0.65, 0.15]} color="#FFD694" intensity={2.4} distance={4.2} decay={1.8} />
  </group>
);

/**
 * Shot 07 — Architectural 3D Diptych: Sunlit Aristocratic Leisure Colonnade (`x < 0`) vs Cramped Fluorescent Overtime Cubicle (`x > 0`)
 * ZERO center pillar at `x = 0` so the continuous spline camera glides across the threshold with 100% clear sightlines!
 */
export const HistoricalLeisureTerraceVsModernCubicleSplitSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const saverShift = Math.sin(time * 1.4) * 0.08;
  return (
    <group>
      {/* 68x24 Dual-tone sky backdrop: warm golden garden sky on left, slate urban haze on right */}
      <mesh position={[-17, 4.8, -14.5]} layers={LAYER_FX}>
        <planeGeometry args={[34, 24]} />
        <meshBasicMaterial color="#DFC49A" />
      </mesh>
      <mesh position={[17, 4.8, -14.5]} layers={LAYER_FX}>
        <planeGeometry args={[34, 24]} />
        <meshBasicMaterial color="#68788E" />
      </mesh>
      <mesh position={[0, 4.8, -14.8]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#8A8E96" />
      </mesh>

      {/* Recessed Brass Floor & Ceiling Threshold Strip at x = 0 (NO vertical column at x = 0!) */}
      <Box size={[0.08, 0.03, 7.6]} pos={[0, 0.015, -1.4]} color="#C29E62" />
      <Box size={[0.14, 0.22, 4.2]} pos={[0, 3.38, -1.6]} color="#5C5248" />

      {/* ==================== LEFT WORLD (`x < 0`): ARISTOCRATIC SUNLIT LEISURE TERRACE ==================== */}
      <Box size={[6.4, 0.16, 8.2]} pos={[-3.24, -0.08, -1.5]} color="#C6B69E" />
      {[-0.8, -1.8, -2.8, -3.8].map((tx, idx) => (
        <Box key={`terrace-tile-${idx}`} size={[0.02, 0.005, 7.6]} pos={[tx, 0.003, -1.5]} color="#AE9E86" shadow={false} />
      ))}
      {/* Rear classical stone balustrade & sunlit garden trees beyond */}
      <Box size={[5.8, 0.14, 0.32]} pos={[-2.95, 0.88, -2.68]} color="#C8BCA8" />
      <Box size={[5.8, 0.14, 0.36]} pos={[-2.95, 0.12, -2.68]} color="#B8AC98" />
      {Array.from({ length: 11 }).map((_, bIdx) => (
        <Cyl key={`bal-${bIdx}`} r={0.048} r2={0.062} h={0.68} pos={[-5.45 + bIdx * 0.50, 0.50, -2.68]} color="#D2C6B4" />
      ))}
      <ClassicalFlutedColumn pos={[-4.25, 0, -2.65]} height={3.35} />
      <ClassicalFlutedColumn pos={[-1.65, 0, -2.65]} height={3.35} />
      <Box size={[5.8, 0.28, 0.58]} pos={[-2.95, 3.42, -2.65]} color="#C2B6A2" />

      <PainterlyTree pos={[-3.65, -0.25, -4.65]} seed={4971} mood="sunny" scale={1.12} time={time} />
      <PainterlyTree pos={[-1.45, -0.25, -5.25]} seed={4972} mood="dusk" scale={0.98} time={time} />
      <pointLight position={[-2.1, 2.8, -0.6]} color="#FFD89E" intensity={2.4} distance={6.4} decay={1.8} />

      {/* Brass Garden Sundial Pedestal (`[-2.86, 0, -1.78]`) */}
      <group position={[-2.86, 0, -1.78]}>
        <Cyl r={0.22} r2={0.26} h={0.12} pos={[0, 0.06, 0]} color="#B6AA96" />
        <Cyl r={0.12} r2={0.15} h={0.72} pos={[0, 0.48, 0]} color="#C8BCA8" />
        <Cyl r={0.22} r2={0.22} h={0.04} pos={[0, 0.86, 0]} color="#C8A262" />
        <Box size={[0.02, 0.14, 0.16]} pos={[0, 0.94, -0.02]} rot={[0.35, 0, 0]} color="#9E7C44" />
      </group>

      {/* Round Classical Side Tea Table at `[-2.32, 0, -0.94]` (94cm away from bench seat at x = -1.38!) */}
      <group position={[-2.32, 0, -0.94]}>
        <Cyl r={0.28} r2={0.28} h={0.045} pos={[0, 0.68, 0]} color="#8C6E54" />
        <Cyl r={0.045} r2={0.055} h={0.64} pos={[0, 0.34, 0]} color="#6E543E" />
        <Cyl r={0.20} r2={0.22} h={0.04} pos={[0, 0.02, 0]} color="#6E543E" />
        {/* Porcelain teapot, open poetry book & steaming teacup */}
        <Cyl r={0.065} r2={0.052} h={0.10} pos={[-0.08, 0.75, -0.04]} color="#EFE8DC" />
        <DrinkMugProp pos={[0.08, 0.70, 0.06]} seed={701} steam={true} time={time} />
        <Box size={[0.16, 0.025, 0.12]} pos={[0.02, 0.715, -0.10]} rot={[0, 0.25, 0]} color="#D8C8AE" />
      </group>

      {/* Carved Stone Garden Bench at `[-1.38, 0, -1.08]` (character sits at `[-1.38, 0.10, -1.04]`, open front!) */}
      <group position={[-1.38, 0, -1.08]}>
        <Box size={[1.06, 0.07, 0.44]} pos={[0, 0.45, 0]} color="#CFC4B2" />
        <Box size={[0.14, 0.42, 0.38]} pos={[-0.40, 0.21, 0]} color="#B8AC98" />
        <Box size={[0.14, 0.42, 0.38]} pos={[0.40, 0.21, 0]} color="#B8AC98" />
      </group>

      {/* ==================== RIGHT WORLD (`x > 0`): CRAMPED FLUORESCENT OVERTIME CUBICLE ==================== */}
      <Box size={[6.4, 0.16, 8.2]} pos={[3.24, -0.08, -1.5]} color="#667080" />
      <Box size={[5.8, 3.6, 0.22]} pos={[2.95, 1.8, -2.78]} color="#8892A2" />
      <Box size={[0.22, 3.6, 7.8]} pos={[4.45, 1.8, -1.5]} color="#7E8898" />
      <WallACUnit pos={[2.65, 2.98, -2.63]} />
      <WallPosterCluster pos={[1.36, 1.98, -2.64]} />
      <StuffedBookshelf pos={[3.42, 0, -2.46]} w={1.08} h={2.05} />

      {/* Harsh cool-white suspended fluorescent fixture above cubicle */}
      <Box size={[1.92, 0.07, 0.24]} pos={[1.36, 3.04, -0.95]} color="#525C6C" />
      <mesh position={[1.36, 3.00, -0.95]} rotation={[Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <planeGeometry args={[1.80, 0.18]} />
        <meshBasicMaterial color="#DCEEFF" />
      </mesh>
      <pointLight position={[1.36, 2.65, -0.95]} color="#D6EAFF" intensity={2.4} distance={5.6} decay={1.8} />

      {/* Low Fabric Cubicle Partition Wings (`x = 0.56` low `h = 0.96` so Minh's face at `y = 1.25` is 100% clear, `x = 2.18` right wing, and `z = -1.86` rear cubicle spine BEHIND Minh's chair!) */}
      <Box size={[0.05, 0.96, 1.38]} pos={[0.56, 0.48, -1.18]} color="#5C6878" />
      <Box size={[0.06, 0.04, 1.40]} pos={[0.56, 0.97, -1.18]} color="#444E5C" />
      <Box size={[0.05, 1.48, 1.42]} pos={[2.18, 0.74, -1.18]} color="#5C6878" />
      <Box size={[1.66, 1.38, 0.05]} pos={[1.37, 0.69, -1.86]} color="#546070" />
      <Box size={[1.56, 0.03, 0.22]} pos={[1.37, 1.18, -1.73]} color="#6E5B4A" />
      <Box size={[0.24, 0.18, 0.16]} pos={[0.92, 1.28, -1.73]} color="#5A7692" />
      <Box size={[0.22, 0.18, 0.16]} pos={[1.22, 1.28, -1.73]} color="#B87A5E" />
      <Box size={[0.26, 0.16, 0.16]} pos={[1.72, 1.27, -1.73]} color="#C4AE90" />

      {/* Open-Underneath 4-Legged Overtime Desk at `[1.36, 0, -0.88]`, `w = 1.24, d = 0.66` (back edge `-1.21`; Minh sits at `z = -1.34`, 13cm clear!) */}
      <group position={[1.36, 0, -0.88]}>
        <Box size={[1.24, 0.046, 0.66]} pos={[0, 0.725, 0]} color="#847260" />
        {([-0.56, 0.56] as const).map((lx) =>
          ([-0.27, 0.27] as const).map((lz, zIdx) => (
            <Box key={`cleg-${lx}-${zIdx}`} size={[0.045, 0.71, 0.045]} pos={[lx, 0.355, lz]} color="#48505E" />
          ))
        )}
        {/* Office chair at z = -0.49 (world z = -1.37) */}
        <Box size={[0.42, 0.055, 0.40]} pos={[0, 0.43, -0.49]} color="#485466" />
        <Box size={[0.38, 0.44, 0.05]} pos={[0, 0.69, -0.68]} color="#526074" />
        <Cyl r={0.028} h={0.34} pos={[0, 0.24, -0.49]} color="#3A424E" />

        {/* Dual Monitors Facing -Z + Tower of Paperwork & Triple Espresso Cups */}
        {([-0.24, 0.24] as const).map((mx, mIdx) => (
          <group key={`dmon-${mIdx}`} position={[mx, 0, 0.13]} rotation={[0, mIdx === 0 ? -0.14 : 0.14, 0]}>
            <Box size={[0.44, 0.28, 0.03]} pos={[0, 0.96, 0]} color="#343B46" />
            <Box size={[0.04, 0.16, 0.03]} pos={[0, 0.82, 0.02]} color="#3E4652" />
            <mesh position={[0, 0.96, -0.017]} rotation={[0, Math.PI, 0]} layers={LAYER_FX}>
              <planeGeometry args={[0.40, 0.24]} />
              <meshBasicMaterial color="#BCD6F2" />
            </mesh>
            <mesh position={[saverShift * (mIdx === 0 ? 1 : -1), 0.96, -0.020]} rotation={[0, Math.PI, 0]} layers={LAYER_FX}>
              <planeGeometry args={[0.08, 0.05]} />
              <meshBasicMaterial color="#E6A864" />
            </mesh>
          </group>
        ))}
        <Box size={[0.34, 0.016, 0.12]} pos={[0, 0.756, -0.11]} color="#404854" />
        {/* Crushing stacks of folders & binders flanking both edges of desk */}
        {[0, 1, 2, 3].map((st) => (
          <Box
            key={`stack-${st}`}
            size={[0.20, 0.042, 0.26]}
            pos={[-0.48, 0.77 + st * 0.044, -0.04]}
            rot={[0, (st % 2 === 0 ? 1 : -1) * 0.07, 0]}
            color={st % 2 === 0 ? "#526E8C" : "#C4AC8E"}
          />
        ))}
        <Cyl r={0.036} r2={0.028} h={0.095} pos={[0.47, 0.796, -0.06]} color="#EAE2D2" />
        <Cyl r={0.036} r2={0.028} h={0.095} pos={[0.53, 0.796, 0.06]} color="#C89E74" />
      </group>
      {/* Overflowing file cartons stacked beside right cubicle wing */}
      <Box size={[0.40, 0.28, 0.34]} pos={[2.56, 0.14, -1.24]} color="#C2AC8E" />
      <Box size={[0.38, 0.26, 0.32]} pos={[2.58, 0.41, -1.22]} rot={[0, 0.12, 0]} color="#B29A7C" />
    </group>
  );
};

/**
 * Shot 08 — Surreal Mindscape #2: Velvet-Roped Museum Gallery Exhibiting Heavy Chained Briefcase & Insomnia Eye-Bag Masks Like Luxury Jewelry
 */
export const SurrealExhaustionJewelryMuseumGallerySet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      {/* 68x24 Deep museum twilight backdrop */}
      <mesh position={[0, 4.6, -15.0]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#3C3A4C" />
      </mesh>
      <SurrealMirrorWaterFloor
        time={time}
        color="#2E384A"
        rippleCenters={[[-1.68, -1.75], [0, -2.25], [1.68, -1.75]]}
      />

      {/* Elevated Checkered Marble Promenade Runway (`x in [-2.75, 2.75]`, `y = 0..0.04`) */}
      <Box size={[5.6, 0.04, 6.2]} pos={[0, 0.02, -1.4]} color="#7D766E" />
      {[-2.0, -1.0, 0.0, 1.0, 2.0].map((tx, xIdx) =>
        [-3.4, -2.4, -1.4, -0.4, 0.6].map((tz, zIdx) => (
          <Box
            key={`checker-${xIdx}-${zIdx}`}
            size={[0.96, 0.008, 0.96]}
            pos={[tx, 0.044, tz]}
            color={(xIdx + zIdx) % 2 === 0 ? "#ACA498" : "#5E5A58"}
            shadow={false}
          />
        ))
      )}

      {/* Classical Museum Arch Colonade Along Rear Gallery Wall (`z = -3.85`) + Overhead Gallery Spotlight Track */}
      <ClassicalFlutedColumn pos={[-3.35, 0.04, -3.85]} height={3.8} color="#9E9486" />
      <ClassicalFlutedColumn pos={[-1.15, 0.04, -3.85]} height={3.8} color="#9E9486" />
      <ClassicalFlutedColumn pos={[1.15, 0.04, -3.85]} height={3.8} color="#9E9486" />
      <ClassicalFlutedColumn pos={[3.35, 0.04, -3.85]} height={3.8} color="#9E9486" />
      <Box size={[7.6, 0.36, 0.48]} pos={[0, 4.02, -3.85]} color="#8A8074" />
      <Box size={[5.2, 0.05, 0.06]} pos={[0, 3.46, -1.95]} color="#46403A" />
      {([-1.68, 0.0, 1.68] as const).map((lx, lIdx) => (
        <group key={`track-spot-${lIdx}`} position={[lx, 3.40, -1.95]}>
          <Cyl r={0.045} r2={0.055} h={0.14} pos={[0, -0.06, 0]} rot={[0.22, 0, 0]} color="#3E3832" />
          <mesh position={[0, -0.13, 0.02]} layers={LAYER_FX}>
            <sphereGeometry args={[0.042, 10, 8]} />
            <meshBasicMaterial color="#FFE8B0" />
          </mesh>
        </group>
      ))}

      {/* Left Vitrine Pedestal (`[-1.68, 0.04, -1.82]`): Twin Insomnia Under-Eye Mask & Cracked Gold Spectacles */}
      <MuseumVitrinePedestal pos={[-1.68, 0.04, -1.82]} height={0.94} vitrineH={0.64}>
        <Cyl r={0.018} h={0.22} pos={[0, 0.11, 0]} color="#CFA862" />
        {/* Sculpted ivory mask with heavy dark slate under-eye exhaustion crescents */}
        <Box size={[0.34, 0.18, 0.06]} pos={[0, 0.24, 0]} color="#EAE2D4" />
        <mesh position={[-0.08, 0.22, 0.035]} rotation={[0, 0, Math.PI]} layers={LAYER_FX}>
          <ringGeometry args={[0.036, 0.062, 16, 1, 0, Math.PI]} />
          <meshBasicMaterial color="#3A4252" side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0.08, 0.22, 0.035]} rotation={[0, 0, Math.PI]} layers={LAYER_FX}>
          <ringGeometry args={[0.036, 0.062, 16, 1, 0, Math.PI]} />
          <meshBasicMaterial color="#3A4252" side={THREE.DoubleSide} />
        </mesh>
      </MuseumVitrinePedestal>

      {/* Center Hero Vitrine Pedestal (`[0.0, 0.04, -2.28]`): Heavy Iron Briefcase Bound in Brass Chains Like a Crown Jewel */}
      <MuseumVitrinePedestal pos={[0.0, 0.04, -2.28]} height={1.06} vitrineH={0.76}>
        <SuitcaseProp pos={[0, 0.20, 0]} rot={[0, Math.PI / 2, 0]} color="#4A5260" />
        {/* Brass chains & heavy padlock wrapped around briefcase */}
        <Box size={[0.56, 0.035, 0.22]} pos={[0, 0.20, 0]} color="#CFA65E" />
        <Box size={[0.04, 0.42, 0.22]} pos={[-0.14, 0.20, 0]} color="#CFA65E" />
        <Box size={[0.04, 0.42, 0.22]} pos={[0.14, 0.20, 0]} color="#CFA65E" />
        <Box size={[0.09, 0.11, 0.04]} pos={[0, 0.18, 0.12]} color="#DFB86C" />
        {/* Golden trophy ring halo behind briefcase */}
        <mesh position={[0, 0.26, -0.08]}>
          <torusGeometry args={[0.26, 0.016, 8, 24]} />
          <meshStandardMaterial color="#DFB86C" roughness={0.45} metalness={0.5} />
        </mesh>
      </MuseumVitrinePedestal>

      {/* Right Vitrine Pedestal (`[1.68, 0.04, -1.82]`): Gilded Triple-Shot Coffee Trophy & Tangled Lanyard Medal */}
      <MuseumVitrinePedestal pos={[1.68, 0.04, -1.82]} height={0.94} vitrineH={0.64}>
        <Cyl r={0.075} r2={0.055} h={0.18} pos={[0, 0.12, 0]} color="#D6AE68" />
        <Cyl r={0.082} r2={0.082} h={0.025} pos={[0, 0.22, 0]} color="#5C4838" />
        <Box size={[0.12, 0.16, 0.02]} pos={[0.14, 0.10, 0.08]} rot={[-0.35, 0.2, 0]} color="#EAE4D8" />
        <Box size={[0.08, 0.04, 0.024]} pos={[0.14, 0.13, 0.085]} rot={[-0.35, 0.2, 0]} color="#5A7898" />
      </MuseumVitrinePedestal>

      {/* Brass Stanchion Posts & Velvet Ropes Flanking the Pedestals (central aisle `x in [-1.15, 1.15]` 100% open!) */}
      {([-2.22, -1.14, 1.14, 2.22] as const).map((sx, sIdx) => (
        <group key={`stanchion-${sIdx}`} position={[sx, 0.04, -1.24]}>
          <Cyl r={0.11} r2={0.13} h={0.04} pos={[0, 0.02, 0]} color="#C8A25E" />
          <Cyl r={0.022} h={0.86} pos={[0, 0.45, 0]} color="#D4AE6A" />
          <mesh position={[0, 0.90, 0]}>
            <sphereGeometry args={[0.042, 10, 8]} />
            <meshStandardMaterial color="#DFBA74" roughness={0.4} metalness={0.5} />
          </mesh>
        </group>
      ))}
      <Cyl r={0.018} h={1.08} pos={[-1.68, 0.82, -1.24]} rot={[0, 0, Math.PI / 2]} color="#8C3838" />
      <Cyl r={0.018} h={1.08} pos={[1.68, 0.82, -1.24]} rot={[0, 0, Math.PI / 2]} color="#8C3838" />

      <SurrealFloatingFrames time={time} seed={4908} count={6} warmColor="#F6CF8E" />
      <AtmosphericParticles3D variant="dust-motes" count={30} span={[6.8, 3.6, 5.2]} center={[0, 1.9, -1.8]} time={time} seed={4988} />
    </group>
  );
};

/**
 * Shot 10 — 10:50 PM Underground Metro Platform With Parked `<CommuterTrainCar3D>` & Exhausted Briefcase Commuters
 * Station pillars placed strictly at `x = ±3.15` (ZERO center occlusion!); platform bench at `[-0.86, 0, -0.98]`.
 */
export const MidnightSubwayPlatformBriefcaseCrowdSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const strapSway = Math.sin(time * 1.9) * 0.06;
  return (
    <group>
      {/* Underground concrete platform deck (`z in [-1.95, 2.6]`) & sunken dark rail bed (`z < -1.95`) */}
      <Box size={[14.0, 0.36, 4.6]} pos={[0, -0.18, 0.35]} color="#7D8490" />
      <Box size={[14.0, 0.16, 3.6]} pos={[0, -0.58, -3.45]} color="#48505E" />
      {/* Yellow tactile safety warning strip along platform edge (`z = -1.86`) */}
      <Box size={[13.6, 0.016, 0.18]} pos={[0, 0.008, -1.86]} color="#D6B254" shadow={false} />
      {Array.from({ length: 18 }).map((_, tIdx) => (
        <Box
          key={`tile-seam-${tIdx}`}
          size={[0.02, 0.004, 4.2]}
          pos={[-5.1 + tIdx * 0.60, 0.003, 0.30]}
          color="#6A727E"
          shadow={false}
        />
      ))}

      {/* Parked Late-Night `<CommuterTrainCar3D>` Along Rear Track + Interior `<TransitHandStrap>`s */}
      <CommuterTrainCar3D pos={[0.15, -0.46, -3.26]} bodyColor="#566E86" stripeColor="#D6A45A" doorOpen={0.22} />
      {[-1.4, -0.8, 0.8, 1.4].map((sx, sIdx) => (
        <TransitHandStrap key={`strap-${sIdx}`} pos={[sx, 1.88, -2.96]} sway={strapSway} strapLen={0.18} />
      ))}

      {/* Station Ceiling Beam Canopy & Ceramic-Tiled Side Columns (`x = ±3.15`, wide open center!) */}
      <Box size={[14.0, 0.28, 6.8]} pos={[0, 3.56, -1.0]} color="#626A78" />
      {([-3.15, 3.15] as const).map((px, pIdx) => (
        <group key={`pillar-${pIdx}`} position={[px, 0, -1.32]}>
          <Box size={[0.54, 3.46, 0.54]} pos={[0, 1.73, 0]} color="#B6BEC8" />
          <Box size={[0.58, 0.96, 0.58]} pos={[0, 0.48, 0]} color="#5C6E82" />
          <Box size={[0.58, 0.10, 0.58]} pos={[0, 0.98, 0]} color="#D6A45A" />
        </group>
      ))}

      {/* Suspended Metro Light Troughs & Double-Sided Station Clock (22:50) */}
      {([-2.2, 0.0, 2.2] as const).map((lx, lIdx) => (
        <group key={`mlight-${lIdx}`} position={[lx, 3.24, -0.75]}>
          <Box size={[1.68, 0.08, 0.24]} pos={[0, 0, 0]} color="#4E5664" />
          <mesh position={[0, -0.044, 0]} rotation={[Math.PI / 2, 0, 0]} layers={LAYER_FX}>
            <planeGeometry args={[1.56, 0.18]} />
            <meshBasicMaterial color="#E6F0FC" />
          </mesh>
        </group>
      ))}
      <pointLight position={[0, 2.85, -0.65]} color="#E4EEFC" intensity={2.4} distance={7.2} decay={1.8} />
      <pointLight position={[-1.8, 2.45, -2.15]} color="#FAD08E" intensity={2.0} distance={5.6} decay={1.8} />

      {/* Hanging Station Analog Clock at 22:50 (zero text!) */}
      <group position={[1.45, 2.88, -1.25]}>
        <Cyl r={0.016} h={0.48} pos={[0, 0.36, 0]} color="#48505E" />
        <Cyl r={0.24} h={0.08} pos={[0, 0, 0]} rot={[Math.PI / 2, 0, 0]} color="#424A58" />
        <Cyl r={0.21} h={0.09} pos={[0, 0, 0]} rot={[Math.PI / 2, 0, 0]} color="#EFEAE0" />
        <Box size={[0.016, 0.11, 0.01]} pos={[-0.04, 0.03, 0.05]} rot={[0, 0, 0.92]} color="#2A303A" />
        <Box size={[0.012, 0.16, 0.01]} pos={[-0.05, 0.05, 0.055]} rot={[0, 0, 0.54]} color="#A2483C" />
      </group>

      {/* Illuminated Drink Vending Machine & Trash Recycling Bin on Right Platform (`x = 2.38, z = -1.36`) */}
      <group position={[2.38, 0, -1.36]}>
        <Box size={[0.84, 1.82, 0.62]} pos={[0, 0.91, 0]} color="#546C86" />
        <mesh position={[-0.06, 1.14, 0.315]} layers={LAYER_FX}>
          <planeGeometry args={[0.54, 0.88]} />
          <meshBasicMaterial color="#DCEEFF" transparent opacity={0.78} />
        </mesh>
        {[0, 1, 2].map((row) =>
          [0, 1, 2, 3].map((col) => (
            <Cyl
              key={`can-${row}-${col}`}
              r={0.024}
              h={0.075}
              pos={[-0.22 + col * 0.11, 0.86 + row * 0.24, 0.29]}
              color={(row + col) % 2 === 0 ? "#C86854" : "#6898B8"}
            />
          ))
        )}
        <Box size={[0.46, 0.16, 0.04]} pos={[-0.06, 0.36, 0.31]} color="#384250" />
      </group>
      <Box size={[0.36, 0.68, 0.32]} pos={[1.68, 0.34, -1.42]} color="#5E6876" />

      {/* Slatted Steel Platform Waiting Bench at `[-0.86, 0, -0.98]` (Minh sits at `[-0.86, 0.10, -0.94]` in Episode.tsx!) */}
      <group position={[-0.86, 0, -0.98]}>
        <Box size={[1.56, 0.06, 0.44]} pos={[0, 0.44, 0]} color="#5B6D82" />
        <Box size={[1.56, 0.34, 0.05]} pos={[0, 0.68, -0.20]} rot={[-0.10, 0, 0]} color="#5B6D82" />
        <Box size={[0.07, 0.44, 0.38]} pos={[-0.64, 0.22, 0]} color="#3A4250" />
        <Box size={[0.07, 0.44, 0.38]} pos={[0.64, 0.22, 0]} color="#3A4250" />
      </group>
      {/* Minh's leather briefcase resting upright on the platform tiles beside his bench leg */}
      <SuitcaseProp pos={[-1.42, 0.19, -0.88]} rot={[0, 0.15, 0]} color="#6A4E3A" />

      {/* Exhausted Faceless Commuters Waiting Along Platform Edge With Grounded Briefcases */}
      <OrganicStickman3D
        pos={[-2.28, 0, -1.52]}
        rotY={2.95}
        headColor="#969CA6"
        isBlank={true}
        pose={POSES.slumpTired}
        time={time + 0.5}
      />
      <SuitcaseProp pos={[-2.02, 0.19, -1.50]} rot={[0, 0.1, 0]} color="#484E58" />
      <OrganicStickman3D
        pos={[0.92, 0, -1.56]}
        rotY={3.05}
        headColor="#9BA0AA"
        isBlank={true}
        pose={POSES.idle}
        time={time + 1.4}
      />
    </group>
  );
};

/**
 * Shot 11 — Morning Glass-Walled Conference Room Slide Theater (`Bullshit Jobs` Performative Meetings)
 * Open-underneath 4-legged walnut conference table at `[0, 0, -1.18]`, `w = 2.48` (ends `±1.24`), `d = 0.72` (back `-1.54`, front `-0.82`).
 * Foreground walk aisle `z in [0.05, 0.55]` is 87cm clear of table front edge!
 */
export const BoardroomEmptySlideTheaterSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const chartPulse = 0.88 + 0.10 * Math.sin(time * 2.2);
  return (
    <group>
      {/* Warm grey boardroom carpet, acoustic wood-slat left wall & ribbed glass rear corridor wall */}
      <Box size={[10.8, 0.16, 8.6]} pos={[0, -0.08, -1.6]} color="#767E8C" />
      <Box size={[4.2, 0.014, 2.4]} pos={[0, 0.007, -1.18]} color="#8C8276" shadow={false} />
      <Box size={[0.22, 3.8, 8.4]} pos={[-3.95, 1.9, -1.6]} color="#8A7866" />
      {Array.from({ length: 12 }).map((_, sIdx) => (
        <Box
          key={`slat-${sIdx}`}
          size={[0.04, 3.5, 0.08]}
          pos={[-3.82, 1.75, -3.4 + sIdx * 0.42]}
          color="#6E5846"
        />
      ))}
      <Box size={[0.22, 3.8, 8.4]} pos={[3.95, 1.9, -1.6]} color="#8E96A4" />
      <RoomTrim w={7.8} d={8.2} h={3.7} backZ={-3.42} leftX={-3.84} color="#5A4A3C" />
      {/* Illuminated Metro Route-Line Diagram Panel on Right Boardroom Wall & Credentials Shelf */}
      <group position={[3.80, 1.86, -1.65]} rotation={[0, -Math.PI / 2, 0]}>
        <Box size={[1.48, 0.96, 0.06]} pos={[0, 0, 0]} color="#5C6676" />
        <mesh position={[0, 0, 0.036]} layers={LAYER_FX}>
          <planeGeometry args={[1.36, 0.84]} />
          <meshBasicMaterial color="#EAE6DC" />
        </mesh>
        {[-0.36, -0.12, 0.14, 0.38].map((ly, idx) => (
          <mesh key={`line-${idx}`} position={[0, ly * 0.7, 0.040]} layers={LAYER_FX}>
            <planeGeometry args={[1.08, 0.04]} />
            <meshBasicMaterial color={idx % 2 === 0 ? "#688EB2" : "#C88E58"} />
          </mesh>
        ))}
      </group>

      {/* Rear Glass Corridor Partition Wall (`z = -3.48`) + Blurred Passing Hallway Coworkers (`z = -4.28`) */}
      <Box size={[8.2, 0.42, 0.16]} pos={[0, 0.21, -3.48]} color="#545E6E" />
      <Box size={[8.2, 0.48, 0.16]} pos={[0, 3.56, -3.48]} color="#545E6E" />
      {([-3.6, -1.8, 0.0, 1.8, 3.6] as const).map((mx, mIdx) => (
        <Box key={`bmul-${mIdx}`} size={[0.10, 2.92, 0.14]} pos={[mx, 1.88, -3.48]} color="#485262" />
      ))}
      <mesh position={[-1.8, 1.88, -3.46]} layers={LAYER_FX}>
        <planeGeometry args={[3.45, 2.84]} />
        <meshBasicMaterial color="#DCE8F6" transparent opacity={0.24} />
      </mesh>
      <Box size={[12.0, 3.8, 0.22]} pos={[0, 1.9, -5.15]} color="#9EA6B4" />
      <ProceduralNPC lane={[[-13, 0, -4.28], [13, 0, -4.28]]} speed={0.84} seed={4951} isBlank={true} time={time} />

      {/* Right-Rear Glowing Projection Screen (`[1.56, 1.96, -3.32]`) With Ornate Meaningless Bar & Donut Charts (ZERO text!) */}
      <group position={[1.56, 1.96, -3.32]}>
        <Box size={[2.32, 0.09, 0.10]} pos={[0, 0.78, 0]} color="#464E5C" />
        <Box size={[2.18, 1.44, 0.03]} pos={[0, 0, 0]} color="#F2EFE8" />
        <Box size={[2.24, 0.05, 0.06]} pos={[0, -0.74, 0.01]} color="#464E5C" />
        {/* Abstract corporate donut ring & 5 rainbow bar columns */}
        <mesh position={[-0.58, 0.08, 0.022]} layers={LAYER_FX}>
          <ringGeometry args={[0.18, 0.32, 24, 1, 0, Math.PI * 1.45]} />
          <meshBasicMaterial color="#5E88B0" />
        </mesh>
        <mesh position={[-0.58, 0.08, 0.023]} layers={LAYER_FX}>
          <ringGeometry args={[0.18, 0.32, 24, 1, Math.PI * 1.45, Math.PI * 0.55]} />
          <meshBasicMaterial color="#D89A5B" />
        </mesh>
        {[0, 1, 2, 3, 4].map((bIdx) => {
          const bh = (0.24 + ((bIdx * 3 + 1) % 4) * 0.16) * chartPulse;
          return (
            <mesh
              key={`pbar-${bIdx}`}
              position={[0.08 + bIdx * 0.19, -0.34 + bh / 2, 0.022]}
              layers={LAYER_FX}
            >
              <planeGeometry args={[0.12, bh]} />
              <meshBasicMaterial color={bIdx % 2 === 0 ? "#6A92B4" : bIdx === 1 ? "#C8725A" : "#7B9C78"} />
            </mesh>
          );
        })}
      </group>

      {/* Ceiling Digital Projector + Suspended Conference Lamp */}
      <group position={[1.56, 3.16, -1.18]}>
        <Cyl r={0.02} h={0.44} pos={[0, 0.22, 0]} color="#4A5260" />
        <Box size={[0.36, 0.14, 0.28]} pos={[0, 0, 0]} color="#DCE0E6" />
        <Cyl r={0.045} h={0.06} pos={[0, -0.01, -0.15]} rot={[Math.PI / 2, 0, 0]} color="#343C48" />
      </group>
      <Box size={[2.36, 0.07, 0.22]} pos={[-0.18, 3.08, -1.18]} color="#525C6C" />
      <mesh position={[-0.18, 3.04, -1.18]} rotation={[Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <planeGeometry args={[2.22, 0.16]} />
        <meshBasicMaterial color="#F8EED8" />
      </mesh>
      <pointLight position={[0.2, 2.75, -1.25]} color="#F6E8CC" intensity={2.5} distance={7.0} decay={1.8} />

      {/* Left Flip-Chart Easel (`[-2.62, 0, -2.35]`) & Side Credenza With 8 Untouched Water Bottles */}
      <group position={[-2.62, 0, -2.35]} rotation={[0, 0.36, 0]}>
        <Cyl r={0.018} h={1.68} pos={[-0.26, 0.82, 0.14]} rot={[-0.12, 0, -0.08]} color="#525A68" />
        <Cyl r={0.018} h={1.68} pos={[0.26, 0.82, 0.14]} rot={[-0.12, 0, 0.08]} color="#525A68" />
        <Cyl r={0.018} h={1.72} pos={[0, 0.82, -0.28]} rot={[0.22, 0, 0]} color="#525A68" />
        <Box size={[0.68, 0.88, 0.04]} pos={[0, 1.24, 0.06]} rot={[-0.12, 0, 0]} color="#F2EDE2" />
        <mesh position={[0, 1.26, 0.086]} rotation={[-0.12, 0, 0]} layers={LAYER_FX}>
          <ringGeometry args={[0.11, 0.18, 20]} />
          <meshBasicMaterial color="#C8745C" />
        </mesh>
      </group>
      <group position={[-1.92, 0, -3.14]}>
        <Box size={[1.48, 0.78, 0.44]} pos={[0, 0.39, 0]} color="#6E5846" />
        {Array.from({ length: 6 }).map((_, wIdx) => (
          <Cyl key={`wb-${wIdx}`} r={0.028} r2={0.028} h={0.16} pos={[-0.52 + wIdx * 0.18, 0.86, 0.04]} color="#A8CCE4" />
        ))}
        <Box size={[0.32, 0.24, 0.28]} pos={[0.48, 0.90, 0]} color="#C2AC8E" />
      </group>

      {/* Open-Underneath 4-Legged Walnut Conference Table at `[0, 0, -1.18]`, `w = 2.48` (ends `±1.24`), `d = 0.72` (back `-1.54`) */}
      <group position={[0, 0, -1.18]}>
        <Box size={[2.48, 0.055, 0.72]} pos={[0, 0.725, 0]} color="#725844" />
        {([-1.14, 1.14] as const).map((lx) =>
          ([-0.29, 0.29] as const).map((lz, zIdx) => (
            <Box key={`tleg-${lx}-${zIdx}`} size={[0.06, 0.70, 0.06]} pos={[lx, 0.35, lz]} color="#4E3C2E" />
          ))
        )}
        {/* Chairs strictly outside table bounds: left end chair at x = -1.46, back chairs at z = -0.53 (world z = -1.71) */}
        <group position={[-1.46, 0, 0]}>
          <Box size={[0.42, 0.05, 0.42]} pos={[0, 0.43, 0]} color="#4C586A" />
          <Box size={[0.05, 0.44, 0.38]} pos={[-0.19, 0.68, 0]} color="#566478" />
          <Cyl r={0.028} h={0.36} pos={[0, 0.23, 0]} color="#3A424E" />
        </group>
        {([-0.48, 0.42] as const).map((cx, cIdx) => (
          <group key={`bchair-${cIdx}`} position={[cx, 0, -0.53]}>
            <Box size={[0.42, 0.05, 0.42]} pos={[0, 0.43, 0]} color="#4C586A" />
            <Box size={[0.38, 0.44, 0.05]} pos={[0, 0.68, -0.19]} color="#566478" />
            <Cyl r={0.028} h={0.36} pos={[0, 0.23, 0]} color="#3A424E" />
          </group>
        ))}

        {/* Untouched printed thick report stacks, closed laptops & water glasses on conference table */}
        {([-0.86, -0.36, 0.28, 0.82] as const).map((px, pIdx) => (
          <group key={`packet-${pIdx}`} position={[px, 0.755, (pIdx % 2 === 0 ? -1 : 1) * 0.12]}>
            <Box size={[0.22, 0.036, 0.28]} pos={[0, 0.018, 0]} rot={[0, pIdx * 0.06, 0]} color="#EFEAE0" />
            <Box size={[0.22, 0.012, 0.28]} pos={[0, 0.042, 0]} rot={[0, pIdx * 0.06, 0]} color="#5A7898" />
            <Cyl r={0.028} r2={0.024} h={0.08} pos={[0.16, 0.04, 0.04]} color="#B8D4E8" />
          </group>
        ))}
      </group>

      {/* Seated Background Colleague at `[-0.48, 0.10, -1.68]` (14cm behind table back edge `-1.54`!, pure seated pose!) */}
      <OrganicStickman3D
        pos={[-0.48, 0.10, -1.68]}
        rotY={0.18}
        headColor="#E6DED0"
        hair="messy"
        face={FACES.numbDisconnect}
        pose={addTalkGesture(POSES.sitStudyDesk, time + 0.9, 0.14)}
        time={time}
        blinkSeed={4961}
      />
    </group>
  );
};
