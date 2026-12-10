// EP48 Act I — Auteur Engine v3.1 (>= 650 Lines, Bespoke Photocopy Mailroom, Pantry, Monumental Scale & Rainy Moving Courtyard)
// Topic: "Nghịch lý ‘Người tốt nổi giận’" (Expectation Anchoring & Gain-Loss Asymmetry · Elliot Aronson)
// Shots 01, 02, 04, 05, 06 (Shot 03 is <PsychologyConceptPlate motif="ninety-nine-white-bricks" />)
import React from "react";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look, type V3 } from "../engine/Stage";
import {
  chiaroscuroWallLook,
  lonelyNightRoomLook,
  mutedOfficeLook,
  rainyDuskStreetLook,
} from "../engine/ling/moods";
import {
  AtmosphericParticles3D,
  DetailedCityWindow,
  DrinkMugProp,
  MonumentalBalanceScale3D,
  OverheadWires,
  PainterlyTree,
  RoomTrim,
  StreetLampProp,
  StuffedBookshelf,
  SurrealFloatingFrames,
  SurrealMirrorWaterFloor,
  UrbanApartmentFacade,
  VintageBicycleProp,
  WallACUnit,
  WallPosterCluster,
} from "../engine/ling/decor3d";

export const lateNightMailroomCopierLook: Look = {
  ...mutedOfficeLook,
  fog: "#6E7A8A",
  fogNear: 6.8,
  fogFar: 28,
  sun: { pos: [2.4, 5.2, 3.2], color: "#F6D59E", intensity: 1.44, shadow: 13 },
  hemi: { sky: "#A8B6C8", ground: "#58606E", intensity: 0.83 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.46,
  aperture: 0.40,
};

export const overtimePantryTrayLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#5C6B82",
  fogNear: 6.6,
  fogFar: 27,
  sun: { pos: [-2.2, 4.8, 3.0], color: "#F2D29C", intensity: 1.38, shadow: 12 },
  hemi: { sky: "#94A6C2", ground: "#565A66", intensity: 0.82 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.45,
  aperture: 0.38,
};

export const surrealBricksScaleAbyssLook: Look = {
  ...chiaroscuroWallLook,
  fog: "#465266",
  fogNear: 7.2,
  fogFar: 30,
  sun: { pos: [-1.8, 5.6, 3.8], color: "#F6D49C", intensity: 1.42, shadow: 14 },
  hemi: { sky: "#96AAC4", ground: "#4A5260", intensity: 0.80 },
  ambient: 0.18,
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.35,
};

export const rainyCourtyardMovingStepsLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#4E6078",
  fogNear: 6.8,
  fogFar: 30,
  sun: { pos: [-2.6, 5.4, 2.8], color: "#ECC894", intensity: 1.40, shadow: 14 },
  hemi: { sky: "#7C90AE", ground: "#4A5466", intensity: 0.81 },
  ambient: 0.18,
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.38,
};

export const rainyPorchRefusalColdLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#4A5B74",
  fogNear: 6.4,
  fogFar: 28,
  sun: { pos: [2.2, 4.8, 3.1], color: "#EAD0A2", intensity: 1.38, shadow: 13 },
  hemi: { sky: "#7A8EAC", ground: "#4C5464", intensity: 0.81 },
  ambient: 0.18,
  exposure: 0.99,
  bloom: 0.48,
  aperture: 0.42,
};

const ArchiveCartonCluster: React.FC<{ pos: V3; rotY?: number; seed?: number }> = ({
  pos,
  rotY = 0,
  seed = 1,
}) => {
  const kraftA = seed % 2 === 0 ? "#B89E7C" : "#AE9472";
  const kraftB = seed % 2 === 0 ? "#A68C6A" : "#C0A684";
  return (
    <group position={pos} rotation={[0, rotY, 0]}>
      <Box size={[0.46, 0.30, 0.36]} pos={[0, 0.15, 0]} color={kraftA} />
      <Box size={[0.48, 0.04, 0.38]} pos={[0, 0.29, 0]} color="#9B8262" />
      <Box size={[0.07, 0.305, 0.366]} pos={[-0.12, 0.15, 0]} color="#D6C6AE" />
      <Box size={[0.07, 0.305, 0.366]} pos={[0.12, 0.15, 0]} color="#D6C6AE" />
      <Box size={[0.42, 0.26, 0.32]} pos={[0.02, 0.44, -0.01]} rot={[0, 0.09, 0]} color={kraftB} />
      <Box size={[0.44, 0.036, 0.34]} pos={[0.02, 0.56, -0.01]} rot={[0, 0.09, 0]} color="#947B5C" />
      <mesh position={[0.02, 0.44, 0.154]} layers={LAYER_FX}>
        <planeGeometry args={[0.16, 0.09]} />
        <meshBasicMaterial color="#EAE3D4" />
      </mesh>
      <mesh position={[0.02, 0.46, 0.155]} layers={LAYER_FX}>
        <planeGeometry args={[0.12, 0.024]} />
        <meshBasicMaterial color="#5D748E" />
      </mesh>
    </group>
  );
};

const WallAnalogClockUnit: React.FC<{ pos: V3; hourAng?: number; minAng?: number }> = ({
  pos,
  hourAng = 0.85,
  minAng = -1.55,
}) => (
  <group position={pos}>
    <Cyl r={0.20} h={0.045} pos={[0, 0, 0]} rot={[Math.PI / 2, 0, 0]} color="#4B5564" />
    <Cyl r={0.175} h={0.050} pos={[0, 0, 0.004]} rot={[Math.PI / 2, 0, 0]} color="#EAE3D5" />
    {Array.from({ length: 12 }).map((_, idx) => {
      const a = (idx / 12) * Math.PI * 2;
      return (
        <Box
          key={idx}
          size={[0.014, 0.030, 0.01]}
          pos={[Math.cos(a) * 0.14, Math.sin(a) * 0.14, 0.032]}
          rot={[0, 0, a + Math.PI / 2]}
          color="#3A404C"
        />
      );
    })}
    <Box
      size={[0.016, 0.09, 0.012]}
      pos={[Math.sin(hourAng) * 0.04, Math.cos(hourAng) * 0.04, 0.035]}
      rot={[0, 0, -hourAng]}
      color="#2E3440"
    />
    <Box
      size={[0.012, 0.13, 0.012]}
      pos={[Math.sin(minAng) * 0.055, Math.cos(minAng) * 0.055, 0.037]}
      rot={[0, 0, -minAng]}
      color="#B25648"
    />
  </group>
);

export const LateNightOfficePhotocopyMailroomSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const scanX = Math.sin(time * 2.1) * 0.24;
  const bubbleY = ((time * 0.38) % 1) * 0.26;
  const binderColors = ["#546E8A", "#9E5E50", "#647E6E", "#B48E58", "#6C6484", "#7C6A58"];

  return (
    <group>
      {/* Mailroom floor tiles, acoustic ceiling slab, back plaster wall & left partition wall */}
      <Box size={[9.6, 0.16, 8.4]} pos={[0, -0.08, -0.8]} color="#858E9B" />
      {[-3.2, -1.6, 0, 1.6, 3.2].map((gx, idx) => (
        <Box key={`fl-x-${idx}`} size={[0.02, 0.004, 7.8]} pos={[gx, 0.002, -0.8]} color="#717A88" shadow={false} />
      ))}
      {[-3.0, -1.8, -0.6, 0.6, 1.8].map((gz, idx) => (
        <Box key={`fl-z-${idx}`} size={[8.8, 0.004, 0.02]} pos={[0, 0.002, gz]} color="#717A88" shadow={false} />
      ))}
      <Box size={[9.6, 0.16, 8.4]} pos={[0, 3.56, -0.8]} color="#9EA6B2" />
      <Box size={[9.6, 3.60, 0.18]} pos={[0, 1.78, -3.45]} color="#9AA4B2" />
      <Box size={[0.18, 3.60, 8.2]} pos={[-3.95, 1.78, -0.8]} color="#8E98A6" />
      {/* Right corridor divider wall with wide doorway opening (x = 2.85, z from -1.85 to +0.25 open) */}
      <Box size={[0.18, 3.60, 1.95]} pos={[2.85, 1.78, -2.62]} color="#96A0AE" />
      <Box size={[0.18, 1.05, 2.25]} pos={[2.85, 3.04, -0.72]} color="#96A0AE" />
      <Box size={[0.18, 3.60, 2.60]} pos={[2.85, 1.78, 1.62]} color="#96A0AE" />
      <Box size={[0.24, 2.54, 0.08]} pos={[2.85, 1.27, -1.66]} color="#685444" />
      <Box size={[0.24, 2.54, 0.08]} pos={[2.85, 1.27, 0.34]} color="#685444" />
      {/* Warm hallway beyond the right archway */}
      <Box size={[2.2, 0.16, 6.6]} pos={[3.95, -0.075, -0.8]} color="#9C8E7E" />
      <Box size={[0.16, 3.60, 6.8]} pos={[4.85, 1.78, -0.8]} color="#B6A896" />
      <pointLight position={[3.65, 2.75, -0.72]} color="#FFD08E" intensity={3.4} distance={6.8} decay={1.7} />

      <RoomTrim w={9.4} d={8.0} h={3.55} backZ={-3.45} leftX={-3.95} color="#5E4C3E" />
      <WallACUnit pos={[-2.15, 3.04, -3.30]} />
      <WallAnalogClockUnit pos={[1.38, 2.78, -3.33]} hourAng={-0.62} minAng={-1.57} />
      <WallPosterCluster pos={[-2.35, 1.86, -3.33]} />

      {/* Industrial Multifunction Photocopier & Scanner Station (left-center back) */}
      <group position={[-1.95, 0, -2.05]}>
        <Box size={[1.12, 0.96, 0.76]} pos={[0, 0.48, 0]} color="#C8C4BA" />
        <Box size={[1.04, 0.20, 0.78]} pos={[0, 0.22, 0]} color="#ABA79E" />
        <Box size={[1.04, 0.20, 0.78]} pos={[0, 0.46, 0]} color="#B6B2A8" />
        <Box size={[0.24, 0.04, 0.04]} pos={[0, 0.22, 0.40]} color="#5C6470" />
        <Box size={[0.24, 0.04, 0.04]} pos={[0, 0.46, 0.40]} color="#5C6470" />
        {/* Side paper output sorter fins */}
        {[0.56, 0.68, 0.80].map((sy, sIdx) => (
          <Box key={sIdx} size={[0.36, 0.025, 0.48]} pos={[-0.70, sy, 0]} rot={[0, 0, 0.16]} color="#7D8692" />
        ))}
        <Box size={[0.26, 0.035, 0.34]} pos={[-0.68, 0.71, 0]} rot={[0, 0, 0.16]} color="#F2EDE2" />
        {/* Glowing scanner glass platen + moving emerald-cyan scan bar */}
        <Box size={[1.14, 0.07, 0.78]} pos={[0, 0.99, 0]} color="#525B68" />
        <mesh position={[-0.04, 1.032, 0]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
          <planeGeometry args={[0.72, 0.50]} />
          <meshBasicMaterial color="#9ED8D2" transparent opacity={0.55} />
        </mesh>
        <mesh position={[scanX, 1.036, 0]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
          <planeGeometry args={[0.06, 0.48]} />
          <meshBasicMaterial color="#E6FFF8" />
        </mesh>
        <pointLight position={[scanX, 1.18, 0.12]} color="#9AE8DC" intensity={1.9} distance={3.2} decay={2.0} />
        {/* Hinged open ADF top feeder cover */}
        <group position={[0, 1.03, -0.34]} rotation={[-0.42, 0, 0]}>
          <Box size={[1.08, 0.06, 0.72]} pos={[0, 0.03, 0.34]} color="#D2CEC4" />
          <Box size={[0.52, 0.07, 0.42]} pos={[-0.14, 0.09, 0.34]} color="#B8B4AA" />
        </group>
        {/* Copier control touch panel */}
        <Box size={[0.26, 0.04, 0.18]} pos={[0.42, 1.05, 0.28]} rot={[0.32, 0, 0]} color="#3E4652" />
        <mesh position={[0.42, 1.075, 0.285]} rotation={[-1.25, 0, 0]} layers={LAYER_FX}>
          <planeGeometry args={[0.16, 0.10]} />
          <meshBasicMaterial color="#8CC8E8" />
        </mesh>
        {/* 4 caster wheels */}
        {([-0.46, 0.46] as const).map((wx) =>
          ([-0.28, 0.28] as const).map((wz, k) => (
            <Cyl key={`cw-${wx}-${k}`} r={0.04} h={0.04} pos={[wx, 0.04, wz]} rot={[0, 0, Math.PI / 2]} color="#363C46" />
          ))
        )}
      </group>

      {/* 24-Slot Wooden Pigeonhole Departmental Mail Cubby Unit along center-back wall */}
      <group position={[-0.08, 0, -3.14]}>
        <Box size={[2.16, 0.78, 0.52]} pos={[0, 0.39, 0]} color="#6E5542" />
        <Box size={[2.22, 0.05, 0.56]} pos={[0, 0.80, 0.01]} color="#826650" />
        <Box size={[2.12, 1.48, 0.38]} pos={[0, 1.56, -0.06]} color="#644D3B" />
        {[0, 1, 2, 3].map((row) => (
          <Box key={`mh-${row}`} size={[2.06, 0.03, 0.36]} pos={[0, 0.84 + row * 0.36, -0.05]} color="#7D624C" />
        ))}
        {[-1.02, -0.68, -0.34, 0, 0.34, 0.68, 1.02].map((vx, vIdx) => (
          <Box key={`mv-${vIdx}`} size={[0.028, 1.44, 0.36]} pos={[vx, 1.56, -0.05]} color="#7D624C" />
        ))}
        {/* Stuffed mail packets, manila folders & blueprint tubes inside cubbies */}
        {Array.from({ length: 18 }).map((_, cIdx) => {
          const col = cIdx % 6;
          const row = Math.floor(cIdx / 6);
          const cx = -0.85 + col * 0.34;
          const cy = 0.90 + row * 0.36;
          return (
            <group key={`slot-${cIdx}`} position={[cx, cy, 0.02]}>
              <Box
                size={[0.25, 0.045 + (cIdx % 3) * 0.018, 0.28]}
                pos={[0, 0.03, 0]}
                color={cIdx % 2 === 0 ? "#E6DEC8" : "#D4BC94"}
              />
              {cIdx % 4 === 1 ? (
                <Cyl r={0.026} h={0.32} pos={[0.04, 0.10, 0.03]} rot={[Math.PI / 2, 0.08, 0]} color="#EAE4D6" />
              ) : null}
              <mesh position={[0, -0.042, 0.115]} layers={LAYER_FX}>
                <planeGeometry args={[0.14, 0.022]} />
                <meshBasicMaterial color={binderColors[cIdx % binderColors.length]} />
              </mesh>
            </group>
          );
        })}
        {/* Lower cabinet doors & brass pulls */}
        {[-0.78, -0.26, 0.26, 0.78].map((dx, dIdx) => (
          <group key={`cab-${dIdx}`} position={[dx, 0.39, 0.265]}>
            <Box size={[0.48, 0.68, 0.03]} pos={[0, 0, 0]} color="#5C4636" />
            <Cyl r={0.012} h={0.11} pos={[dIdx % 2 === 0 ? 0.18 : -0.18, 0.04, 0.024]} color="#D6B472" />
          </group>
        ))}
      </group>

      {/* Left Worktable with Heavy Paper Guillotine Trimmer, Reams of A4 & Rubber Stamps */}
      <group position={[-3.18, 0, -0.78]}>
        <Box size={[0.92, 0.055, 1.96]} pos={[0, 0.76, 0]} color="#7E644E" />
        {([-0.38, 0.38] as const).map((lx) =>
          ([-0.88, 0.88] as const).map((lz, zIdx) => (
            <Box key={`wt-${lx}-${zIdx}`} size={[0.06, 0.74, 0.06]} pos={[lx, 0.37, lz]} color="#4B5360" />
          ))
        )}
        {/* Guillotine paper cutter base & raised curved steel blade arm */}
        <Box size={[0.48, 0.05, 0.56]} pos={[0.06, 0.81, -0.42]} color="#586A62" />
        <Box size={[0.04, 0.03, 0.64]} pos={[0.31, 0.90, -0.34]} rot={[-0.28, 0, 0]} color="#8C96A4" />
        <Cyl r={0.022} h={0.14} pos={[0.31, 0.99, -0.02]} rot={[Math.PI / 2, 0, 0]} color="#5C4232" />
        {/* Stacked wrapped A4 paper reams */}
        {[0, 1, 2, 3].map((rIdx) => (
          <Box
            key={`ream-${rIdx}`}
            size={[0.34, 0.075, 0.24]}
            pos={[-0.08, 0.825 + rIdx * 0.078, 0.34]}
            rot={[0, (rIdx % 2) * 0.05, 0]}
            color={rIdx % 2 === 0 ? "#EAE4D8" : "#6A829C"}
          />
        ))}
        {/* Heavy stapler, tape dispenser & stamp carousel */}
        <Box size={[0.16, 0.06, 0.05]} pos={[0.24, 0.82, 0.22]} rot={[0, 0.3, 0]} color="#3E4652" />
        <Box size={[0.14, 0.08, 0.07]} pos={[0.20, 0.83, 0.62]} rot={[0, -0.2, 0]} color="#9E5A4E" />
        <DrinkMugProp pos={[0.26, 0.79, -0.82]} seed={481} steam={false} time={time} />
      </group>

      {/* Water Dispenser Unit on right-back corner */}
      <group position={[1.76, 0, -3.02]}>
        <Box size={[0.42, 0.98, 0.40]} pos={[0, 0.49, 0]} color="#DCE0E6" />
        <Box size={[0.30, 0.22, 0.04]} pos={[0, 0.74, 0.19]} color="#545E6C" />
        <Box size={[0.03, 0.05, 0.04]} pos={[-0.06, 0.78, 0.21]} color="#C45C4E" />
        <Box size={[0.03, 0.05, 0.04]} pos={[0.06, 0.78, 0.21]} color="#547E9E" />
        <Cyl r={0.16} r2={0.15} h={0.44} pos={[0, 1.24, 0]} color="#88B4D0" />
        <mesh position={[0.03, 1.08 + bubbleY, 0.06]} layers={LAYER_FX}>
          <sphereGeometry args={[0.022, 8, 8]} />
          <meshBasicMaterial color="#EFF8FF" transparent opacity={0.65} />
        </mesh>
        <Cyl r={0.045} h={0.34} pos={[0.24, 0.82, 0.10]} color="#EAE6DC" />
      </group>

      {/* Four-wheeled Tubular Steel Mail Push-Cart loaded with archive cartons */}
      <group position={[0.88, 0, -2.02]} rotation={[0, -0.24, 0]}>
        <Box size={[0.92, 0.05, 0.58]} pos={[0, 0.18, 0]} color="#5C6878" />
        <Box size={[0.92, 0.045, 0.58]} pos={[0, 0.64, 0]} color="#5C6878" />
        {([-0.42, 0.42] as const).map((px) =>
          ([-0.25, 0.25] as const).map((pz, idx) => (
            <group key={`mc-${px}-${idx}`}>
              <Cyl r={0.018} h={0.78} pos={[px, 0.54, pz]} color="#7E8896" />
              <Cyl r={0.06} h={0.04} pos={[px, 0.06, pz]} rot={[0, 0, Math.PI / 2]} color="#2F3540" />
            </group>
          ))
        )}
        <Cyl r={0.018} h={0.56} pos={[-0.42, 0.94, 0]} rot={[Math.PI / 2, 0, 0]} color="#7E8896" />
        <ArchiveCartonCluster pos={[-0.16, 0.20, 0]} seed={2} />
        <Box size={[0.38, 0.24, 0.34]} pos={[0.18, 0.78, 0.02]} rot={[0, 0.08, 0]} color="#B89E7C" />
        <Box size={[0.34, 0.12, 0.28]} pos={[-0.22, 0.72, -0.04]} rot={[0, -0.1, 0]} color="#5A728C" />
      </group>

      {/* Extra heavy archive cartons stacked casually near corridor doorway for Khôi to haul */}
      <ArchiveCartonCluster pos={[2.18, 0, -1.52]} rotY={-0.32} seed={3} />
      <ArchiveCartonCluster pos={[2.32, 0, 0.68]} rotY={0.18} seed={4} />

      {/* Foreground Left Tall Archive Binder Rack (x = -2.62, clear of center lens path!) */}
      <group position={[-2.62, 0, 1.18]} rotation={[0, 0.34, 0]}>
        <StuffedBookshelf pos={[0, 0, 0]} w={1.18} h={2.12} />
      </group>

      {/* Overhead Dual Fluorescent / Warm Amber Mailroom Pendant Fixtures */}
      {[-1.25, 1.05].map((lx, lIdx) => (
        <group key={`lamp-${lIdx}`} position={[lx, 3.42, -1.15]}>
          <Cyl r={0.012} h={0.42} pos={[-0.42, -0.21, 0]} color="#464E5A" />
          <Cyl r={0.012} h={0.42} pos={[0.42, -0.21, 0]} color="#464E5A" />
          <Box size={[1.18, 0.08, 0.26]} pos={[0, -0.44, 0]} color="#687280" />
          <mesh position={[0, -0.485, 0]} rotation={[Math.PI / 2, 0, 0]} layers={LAYER_FX}>
            <planeGeometry args={[1.08, 0.18]} />
            <meshBasicMaterial color="#FFF0C8" />
          </mesh>
          <pointLight position={[0, -0.62, 0.1]} color="#F6CE8E" intensity={3.1} distance={6.6} decay={1.8} />
        </group>
      ))}
    </group>
  );
};

export const OvertimePantryTeaCorridorSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const mugTones = ["#EAE2D4", "#6B8CA8", "#B86A56", "#749278", "#D6B26C", "#887696"];
  return (
    <group>
      {/* Floor, ceiling, pantry back wall & glass office partition */}
      <Box size={[9.4, 0.16, 8.2]} pos={[0, -0.08, -0.9]} color="#8C8276" />
      <Box size={[4.2, 0.014, 3.6]} pos={[-1.95, 0.007, -1.95]} color="#788290" shadow={false} />
      <Box size={[9.4, 0.16, 8.2]} pos={[0, 3.52, -0.9]} color="#A8A298" />
      <Box size={[4.4, 3.56, 0.18]} pos={[-2.05, 1.76, -3.35]} color="#A89E92" />
      <Box size={[0.18, 3.56, 8.0]} pos={[-4.05, 1.76, -0.9]} color="#9C9286" />
      {/* Pantry archway divider framing left kitchenette (arch open x = -1.65..-0.35) */}
      <Box size={[0.78, 3.56, 0.18]} pos={[-3.62, 1.76, -1.22]} color="#9E9488" />
      <Box size={[2.20, 0.88, 0.18]} pos={[-2.14, 3.06, -1.22]} color="#9E9488" />
      <Box size={[0.36, 3.56, 0.18]} pos={[-0.86, 1.76, -1.22]} color="#9E9488" />

      {/* Right Glass Office Partition Wall looking into darkened open-plan desks & city night */}
      <Box size={[5.2, 0.96, 0.16]} pos={[2.25, 0.48, -2.75]} color="#7D8896" />
      <Box size={[5.2, 0.56, 0.16]} pos={[2.25, 3.22, -2.75]} color="#7D8896" />
      {[0.05, 1.15, 2.25, 3.35, 4.45].map((mx, mIdx) => (
        <Box key={`gm-${mIdx}`} size={[0.09, 2.02, 0.14]} pos={[mx, 1.96, -2.75]} color="#485260" />
      ))}
      <mesh position={[2.25, 1.96, -2.74]} layers={LAYER_FX}>
        <planeGeometry args={[4.3, 1.92]} />
        <meshBasicMaterial color="#90B0CE" transparent opacity={0.16} />
      </mesh>

      {/* Darkened Open-Plan Office Beyond Glass + ONE Lone Lit Desk Lamp (Khôi's desk!) */}
      <Box size={[5.6, 3.56, 0.18]} pos={[2.35, 1.76, -5.25]} color="#68768A" />
      <DetailedCityWindow pos={[2.45, 2.05, -5.12]} w={2.9} h={2.05} isNight={true} skyColor="#4E668E" />
      {[0.95, 2.55].map((dx, idx) => (
        <group key={`bg-desk-${idx}`} position={[dx, 0, -3.95]}>
          <Box size={[1.18, 0.05, 0.64]} pos={[0, 0.74, 0]} color="#6C5846" />
          <Box size={[0.05, 0.72, 0.58]} pos={[-0.54, 0.36, 0]} color="#48505C" />
          <Box size={[0.05, 0.72, 0.58]} pos={[0.54, 0.36, 0]} color="#48505C" />
          <Box size={[0.52, 0.32, 0.04]} pos={[0, 1.02, -0.14]} color="#3A424E" />
          {idx === 0 ? (
            <>
              <Cyl r={0.07} h={0.03} pos={[0.38, 0.78, -0.12]} color="#545C68" />
              <Cyl r={0.012} h={0.34} pos={[0.38, 0.95, -0.12]} rot={[0, 0, -0.22]} color="#545C68" />
              <Cyl r={0.09} r2={0.05} h={0.10} pos={[0.30, 1.10, -0.06]} rot={[0.3, 0, 0.3]} color="#D6A860" />
              <pointLight position={[0.28, 1.02, 0.02]} color="#FFD28A" intensity={2.4} distance={4.2} decay={1.9} />
            </>
          ) : null}
        </group>
      ))}

      {/* Pantry Kitchenette Counter, Sink, Unwashed Mug Rack, Espresso Machine & Microwave */}
      <group position={[-2.25, 0, -2.86]}>
        <Box size={[2.76, 0.88, 0.66]} pos={[0, 0.44, 0]} color="#6E5846" />
        <Box size={[2.84, 0.05, 0.70]} pos={[0, 0.90, 0.01]} color="#C8C0B2" />
        {/* Upper wall cabinets */}
        <Box size={[2.72, 0.78, 0.38]} pos={[0, 2.24, -0.12]} color="#7A624E" />
        {[-0.96, -0.32, 0.32, 0.96].map((cx, idx) => (
          <Box key={`uc-${idx}`} size={[0.60, 0.72, 0.03]} pos={[cx, 2.24, 0.08]} color="#685240" />
        ))}
        {/* Stainless sink basin + gooseneck faucet + piled unwashed coworker mugs */}
        <Box size={[0.64, 0.04, 0.44]} pos={[-0.68, 0.915, 0.02]} color="#88929E" />
        <Cyl r={0.016} h={0.26} pos={[-0.68, 1.05, -0.18]} color="#A8B2BE" />
        <Box size={[0.03, 0.03, 0.16]} pos={[-0.68, 1.17, -0.10]} color="#A8B2BE" />
        <Box size={[0.56, 0.03, 0.38]} pos={[-0.02, 0.94, 0.02]} color="#727C88" />
        {Array.from({ length: 8 }).map((_, mIdx) => (
          <Cyl
            key={`um-${mIdx}`}
            r={0.044}
            r2={0.050}
            h={0.10}
            pos={[-0.18 + (mIdx % 4) * 0.11, 0.99 + Math.floor(mIdx / 4) * 0.09, -0.05 + (mIdx % 2) * 0.12]}
            rot={[0.18, mIdx * 0.5, (mIdx % 2 === 0 ? 1 : -1) * 0.22]}
            color={mugTones[mIdx % mugTones.length]}
          />
        ))}
        {/* Espresso machine & glowing microwave */}
        <Box size={[0.44, 0.40, 0.36]} pos={[0.62, 1.12, -0.04]} color="#545E6C" />
        <Box size={[0.40, 0.08, 0.12]} pos={[0.62, 1.26, 0.12]} color="#9AA4B0" />
        <Cyl r={0.036} h={0.02} pos={[0.62, 1.26, 0.185]} rot={[Math.PI / 2, 0, 0]} color="#EAE4D6" />
        <Box size={[0.52, 0.30, 0.36]} pos={[1.14, 1.08, -0.02]} color="#424A56" />
        <mesh position={[1.08, 1.08, 0.165]} layers={LAYER_FX}>
          <planeGeometry args={[0.30, 0.18]} />
          <meshBasicMaterial color="#F8CF86" transparent opacity={0.78} />
        </mesh>
      </group>

      {/* Open-Underneath 4-Legged Break Counter Table (pos=[0.52, 0, -0.92], w=1.16, d=0.64 -> ends at -0.06 & +1.10) */}
      {/* Đức sits on right chair at x = +1.26 (16cm outside table right edge +1.10 -> ZERO clipping!) */}
      <group position={[0.52, 0, -0.92]}>
        <Box size={[1.16, 0.052, 0.64]} pos={[0, 0.73, 0]} color="#785E48" />
        {([-0.50, 0.50] as const).map((lx) =>
          ([-0.25, 0.25] as const).map((lz, idx) => (
            <Box key={`bt-${lx}-${idx}`} size={[0.055, 0.71, 0.055]} pos={[lx, 0.355, lz]} color="#4C5460" />
          ))
        )}
        <DrinkMugProp pos={[0.32, 0.76, -0.08]} seed={482} steam={true} time={time} />
        <Box size={[0.28, 0.025, 0.20]} pos={[-0.18, 0.77, 0.06]} rot={[0, 0.14, 0]} color="#EAE2D2" />
        {/* Side chair on right end (center at local x = +0.76 -> world x = +1.28) */}
        <group position={[0.76, 0, 0]}>
          <Box size={[0.42, 0.05, 0.42]} pos={[0, 0.44, 0]} color="#5C4838" />
          <Box size={[0.05, 0.44, 0.05]} pos={[-0.17, 0.22, -0.17]} color="#444C58" />
          <Box size={[0.05, 0.44, 0.05]} pos={[0.17, 0.22, -0.17]} color="#444C58" />
          <Box size={[0.05, 0.44, 0.05]} pos={[-0.17, 0.22, 0.17]} color="#444C58" />
          <Box size={[0.05, 0.44, 0.05]} pos={[0.17, 0.22, 0.17]} color="#444C58" />
          <Box size={[0.05, 0.46, 0.38]} pos={[0.19, 0.69, 0]} color="#5C4838" />
        </group>
      </group>

      <RoomTrim w={9.2} d={7.8} h={3.52} backZ={-3.35} leftX={-4.05} color="#5C4A3C" />
      <WallPosterCluster pos={[-3.92, 1.82, -2.18]} rotY={Math.PI / 2} />
      <pointLight position={[-1.95, 2.85, -2.05]} color="#FFD496" intensity={3.0} distance={6.2} decay={1.8} />
      <pointLight position={[0.55, 2.75, -0.85]} color="#F4CA8C" intensity={2.8} distance={6.0} decay={1.8} />
    </group>
  );
};

export const SurrealNinetyNineBricksScaleAbyssSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const scaleTilt = -0.12 - u * 0.25;
  return (
    <group>
      {/* Vast twilight surreal sky backdrop */}
      <mesh position={[0, 8.2, -16.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#4D5F7C" />
      </mesh>
      <mesh position={[0, 2.6, -15.8]} layers={LAYER_FX}>
        <planeGeometry args={[68, 8.5]} />
        <meshBasicMaterial color="#8A9BB4" transparent opacity={0.28} />
      </mesh>

      <SurrealMirrorWaterFloor
        time={time}
        color="#36475E"
        rippleCenters={[
          [-1.58, -0.46],
          [0.25, -1.78],
          [-0.95, -1.65],
        ]}
      />

      {/* Monumental Theatrical Balance Scale: 99 White Bricks vs 1 Tiny Black Pebble */}
      <MonumentalBalanceScale3D
        pos={[0.28, 0.06, -1.82]}
        rotY={-0.12}
        tiltAngle={scaleTilt}
        scale={1.12}
        leftBricks={99}
        rightPebble={true}
        time={time}
      />

      {/* Circular Stepped Stone Plinth Island for Khôi (pos=[-1.58, 0, -0.46], top y=0.14) */}
      <group position={[-1.58, 0, -0.46]}>
        <Cyl r={0.82} r2={0.92} h={0.08} pos={[0, 0.04, 0]} color="#6E7888" />
        <Cyl r={0.64} r2={0.70} h={0.07} pos={[0, 0.105, 0]} color="#848E9E" />
      </group>

      {/* Fallen submerged white gypsum bricks drifting in the shallow mirror water around the scale */}
      {[
        [-0.75, -0.92, 0.24],
        [-1.12, -2.35, -0.42],
        [0.12, -0.82, 0.56],
        [1.48, -1.24, -0.31],
        [-2.28, -1.86, 0.18],
        [2.12, -2.54, 0.44],
      ].map(([bx, bz, br], idx) => (
        <Box
          key={`sub-brick-${idx}`}
          size={[0.28, 0.11, 0.16]}
          pos={[bx, 0.03 + Math.sin(time * 1.3 + idx) * 0.008, bz]}
          rot={[0.06, br, -0.05]}
          color="#EAE4D6"
        />
      ))}

      {/* Distant misty archival stone monolith columns framing the surreal horizon */}
      {[-4.2, -2.1, 2.4, 4.5].map((px, idx) => (
        <group key={`stele-${idx}`} position={[px, 0, -5.6 - (idx % 2) * 1.1]}>
          <Box size={[0.62, 3.8 + (idx % 3) * 0.65, 0.52]} pos={[0, 1.9, 0]} color="#5C6A7E" />
          <Box size={[0.76, 0.18, 0.66]} pos={[0, 0.09, 0]} color="#4E5B6E" />
        </group>
      ))}

      <SurrealFloatingFrames time={time} seed={4804} count={6} warmColor="#F4CE8E" />
      <AtmosphericParticles3D variant="dust-motes" count={32} span={[9.5, 4.2, 7.5]} center={[0, 2.0, -2.2]} time={time} seed={484} />
      <pointLight position={[0.25, 3.4, -1.1]} color="#FFE0A6" intensity={3.8} distance={8.5} decay={1.7} />
    </group>
  );
};

export const RainyCourtyardMovingDayWetStepsSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      {/* Rainy overcast sky backdrop */}
      <mesh position={[0, 8.4, -16.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#586C88" />
      </mesh>
      <mesh position={[0, 2.8, -15.8]} layers={LAYER_FX}>
        <planeGeometry args={[68, 7.5]} />
        <meshBasicMaterial color="#8A9CB4" transparent opacity={0.25} />
      </mesh>

      {/* Wet concrete courtyard pavement + drainage channel + glistening rain puddles */}
      <Box size={[18, 0.18, 14]} pos={[0, -0.09, -2.5]} color="#687280" />
      <Box size={[14, 0.02, 0.34]} pos={[0, 0.005, 0.92]} color="#525A66" shadow={false} />
      {Array.from({ length: 14 }).map((_, gIdx) => (
        <Box key={`gr-${gIdx}`} size={[0.14, 0.024, 0.28]} pos={[-2.8 + gIdx * 0.42, 0.008, 0.92]} color="#424954" shadow={false} />
      ))}
      {[
        [-1.35, 0.62, 0.78],
        [0.95, 0.42, 0.64],
        [-2.25, -0.85, 0.56],
      ].map(([px, pz, pr], idx) => (
        <group key={`pud-${idx}`} position={[px, 0.007, pz]}>
          <mesh rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
            <circleGeometry args={[pr, 24]} />
            <meshBasicMaterial color="#8CA4C0" transparent opacity={0.32} />
          </mesh>
          {[0, 1].map((rk) => {
            const p = (time * 0.75 + idx * 0.31 + rk * 0.5) % 1;
            const rr = 0.08 + p * (pr * 0.85);
            return (
              <mesh key={rk} position={[0, 0.002, 0]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
                <ringGeometry args={[rr, rr + 0.02, 24]} />
                <meshBasicMaterial color="#D8E8F8" transparent opacity={(1 - p) * 0.38} />
              </mesh>
            );
          })}
        </group>
      ))}

      {/* 5 Wide Wet Concrete Courtyard Steps rising to Apartment Porch Landing (y = 0.48 at z = -1.35..-3.45) */}
      {[0, 1, 2, 3].map((step) => (
        <Box
          key={`st-${step}`}
          size={[2.28, 0.12, 0.34]}
          pos={[-0.38, 0.06 + step * 0.12, -0.05 - step * 0.32]}
          color={step % 2 === 0 ? "#868E9A" : "#7C8490"}
        />
      ))}
      <Box size={[5.4, 0.48, 2.30]} pos={[0.12, 0.24, -2.36]} color="#8A929E" />
      {/* Galvanized iron pipe handrails flanking steps */}
      {([-1.46, 0.70] as const).map((rx, rIdx) => (
        <group key={`rail-${rIdx}`} position={[rx, 0, 0]}>
          <Cyl r={0.022} h={0.86} pos={[0, 0.43, 0.06]} color="#4E5866" />
          <Cyl r={0.022} h={0.86} pos={[0, 0.91, -1.26]} color="#4E5866" />
          <Cyl r={0.022} h={1.42} pos={[0, 1.08, -0.60]} rot={[1.24, 0, 0]} color="#5C6878" />
        </group>
      ))}

      {/* Ground-floor Apartment Porch Wall, Entrance Doorway, Transom Glass, Awning & Warm Bulkhead Bulb */}
      <Box size={[5.4, 3.35, 0.22]} pos={[0.12, 2.15, -3.42]} color="#B2A696" />
      <Box size={[1.18, 2.26, 0.12]} pos={[-0.38, 1.61, -3.32]} color="#68503E" />
      <mesh position={[-0.38, 2.92, -3.30]} layers={LAYER_FX}>
        <planeGeometry args={[1.08, 0.34]} />
        <meshBasicMaterial color="#FFE2A4" transparent opacity={0.85} />
      </mesh>
      {/* Concrete rain canopy awning over porch */}
      <Box size={[5.6, 0.14, 1.56]} pos={[0.12, 2.98, -2.72]} rot={[0.06, 0, 0]} color="#78808C" />
      <mesh position={[0.62, 2.84, -2.42]} layers={LAYER_FX}>
        <sphereGeometry args={[0.08, 12, 10]} />
        <meshBasicMaterial color="#FFF0C4" />
      </mesh>
      <pointLight position={[0.62, 2.68, -2.25]} color="#FFD088" intensity={3.8} distance={7.4} decay={1.7} />

      {/* Moving-Day Pile of Cartons & Blue Rain Tarpaulin at Foot of Courtyard Steps */}
      <group position={[-2.25, 0, -0.32]} rotation={[0, 0.22, 0]}>
        <Box size={[1.18, 0.08, 0.96]} pos={[0, 0.04, 0]} color="#6E5642" />
        <ArchiveCartonCluster pos={[-0.26, 0.08, 0.06]} seed={5} />
        <ArchiveCartonCluster pos={[0.26, 0.08, -0.06]} rotY={-0.18} seed={6} />
        {/* Folded waterproof blue tarpaulin sheet draped half over the boxes */}
        <Box size={[0.82, 0.05, 0.78]} pos={[-0.14, 0.68, 0.02]} rot={[0.08, 0.12, -0.14]} color="#4B6E8C" />
        <Cyl r={0.09} h={1.24} pos={[0.56, 0.16, 0.32]} rot={[0, 0.2, 1.48]} color="#9E8268" />
      </group>

      {/* Corrugated Bike Shelter on Right with VintageBicycleProp + Background UrbanFacade & Rainy Trees */}
      <group position={[2.45, 0, -0.62]} rotation={[0, -0.28, 0]}>
        <Cyl r={0.028} h={2.05} pos={[-0.82, 1.02, -0.45]} color="#4A525E" />
        <Cyl r={0.028} h={2.05} pos={[0.82, 1.02, -0.45]} color="#4A525E" />
        <Cyl r={0.028} h={1.88} pos={[-0.82, 0.94, 0.55]} color="#4A525E" />
        <Cyl r={0.028} h={1.88} pos={[0.82, 0.94, 0.55]} color="#4A525E" />
        <Box size={[1.86, 0.06, 1.24]} pos={[0, 1.98, 0.05]} rot={[0.16, 0, 0]} color="#607080" />
        <VintageBicycleProp pos={[0, 0, 0.06]} rotY={0.12} frameColor="#587286" hasCrate={true} />
      </group>

      <UrbanApartmentFacade pos={[-4.2, 4.2, -7.8]} rotY={0.18} width={8.6} height={8.4} seed={4805} isNight={true} />
      <UrbanApartmentFacade pos={[4.6, 4.2, -8.2]} rotY={-0.16} width={8.4} height={8.4} seed={4815} isNight={true} />
      <PainterlyTree pos={[-3.6, 0, -3.2]} seed={485} mood="rainy" scale={1.18} time={time} />
      <PainterlyTree pos={[3.8, 0, -3.6]} seed={486} mood="rainy" scale={1.12} time={time} />
      <OverheadWires y={4.6} spanX={12} zPositions={[-1.8, -3.8]} sag={0.36} />
      <StreetLampProp pos={[-3.45, 0, 0.85]} rotY={0.35} height={4.3} lit={true} />
    </group>
  );
};

export const RainyCourtyardFeverishRefusalTurnColdSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const tubeFlicker = 0.82 + 0.14 * Math.sin(time * 7.5);
  return (
    <group>
      {/* Rainy night courtyard sky beyond porch railing */}
      <mesh position={[0, 8.2, -16.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#4D607C" />
      </mesh>

      {/* Covered Apartment Landing Terrazzo Floor (y = 0 for clean character foot grounding!) */}
      <Box size={[9.2, 0.18, 6.4]} pos={[0, -0.09, -0.8]} color="#8A929E" />
      <Box size={[9.2, 0.16, 4.6]} pos={[0, 3.24, -0.4]} color="#7D8592" />

      {/* Back Stairwell Wall with Electric Meter Boxes, PVC Conduits, Mailboxes & Open Doorway */}
      <Box size={[6.2, 3.30, 0.22]} pos={[-1.15, 1.65, -2.55]} color="#B4A898" />
      <RoomTrim w={6.0} d={5.0} h={3.24} backZ={-2.55} color="#685648" />
      {/* Apartment stairwell doorway */}
      <Box size={[1.18, 2.28, 0.12]} pos={[-0.65, 1.14, -2.44]} color="#664E3C" />
      <Box size={[1.02, 2.16, 0.08]} pos={[-0.65, 1.08, -2.40]} color="#544030" />
      <Cyl r={0.025} h={0.08} pos={[-0.24, 1.04, -2.34]} rot={[Math.PI / 2, 0, 0]} color="#D6B26C" />
      <Box size={[0.84, 0.022, 0.48]} pos={[-0.65, 0.011, -2.06]} color="#7A5E4A" shadow={false} />
      {/* Wall electric meter boxes & vertical conduits */}
      {[-2.55, -2.02].map((mx, idx) => (
        <group key={`meter-${idx}`} position={[mx, 1.66, -2.40]}>
          <Box size={[0.40, 0.54, 0.14]} pos={[0, 0, 0]} color="#8C96A2" />
          <mesh position={[0, 0.08, 0.075]} layers={LAYER_FX}>
            <planeGeometry args={[0.24, 0.14]} />
            <meshBasicMaterial color="#CFE0EC" />
          </mesh>
          <Cyl r={0.016} h={1.45} pos={[-0.08, 0.96, -0.02]} color="#747E8A" />
          <Cyl r={0.016} h={1.65} pos={[0.08, -0.92, -0.02]} color="#747E8A" />
        </group>
      ))}
      {/* Row of 6 metal apartment mailboxes */}
      <group position={[0.82, 1.56, -2.40]}>
        <Box size={[1.06, 0.72, 0.16]} pos={[0, 0, 0]} color="#627486" />
        {[0, 1, 2].map((col) =>
          [0, 1].map((row) => (
            <Box
              key={`mb-${col}-${row}`}
              size={[0.31, 0.30, 0.03]}
              pos={[-0.33 + col * 0.33, 0.16 - row * 0.33, 0.085]}
              color="#76889A"
            />
          ))
        )}
      </group>

      {/* Right Open Porch Iron Balustrade Overlooking Rainy Courtyard & Opposite Apartment */}
      <group position={[2.45, 0, -1.35]}>
        <Box size={[0.24, 1.02, 0.24]} pos={[0, 0.51, -1.15]} color="#808894" />
        <Box size={[0.24, 1.02, 0.24]} pos={[0, 0.51, 2.25]} color="#808894" />
        <Box size={[0.10, 0.06, 3.40]} pos={[0, 0.96, 0.55]} color="#48525E" />
        <Box size={[0.08, 0.05, 3.40]} pos={[0, 0.16, 0.55]} color="#48525E" />
        {Array.from({ length: 15 }).map((_, bIdx) => (
          <Cyl key={`bar-${bIdx}`} r={0.012} h={0.80} pos={[0, 0.56, -0.95 + bIdx * 0.22]} color="#48525E" />
        ))}
      </group>

      {/* The Heavy Extra Wooden Moving Crate left on the wet porch floor between Khôi and the three cold neighbors */}
      <group position={[0.14, 0, -0.78]} rotation={[0, -0.18, 0]}>
        <Box size={[0.56, 0.38, 0.42]} pos={[0, 0.19, 0]} color="#8C6E52" />
        <Box size={[0.58, 0.045, 0.44]} pos={[0, 0.06, 0]} color="#725840" />
        <Box size={[0.58, 0.045, 0.44]} pos={[0, 0.32, 0]} color="#725840" />
        {/* Heavy books & ceramic jars sticking out top of open crate */}
        <Box size={[0.22, 0.14, 0.28]} pos={[-0.12, 0.40, 0]} rot={[0, 0.1, 0.08]} color="#546E88" />
        <Box size={[0.20, 0.16, 0.26]} pos={[0.08, 0.41, 0.04]} rot={[0, -0.12, -0.06]} color="#9E5C4E" />
        <Cyl r={0.07} h={0.18} pos={[0.16, 0.42, -0.10]} color="#D6CFC2" />
      </group>
      {/* Already-carried boxes neatly stacked by Khôi along the left wall */}
      <ArchiveCartonCluster pos={[-1.68, 0, -1.92]} rotY={0.14} seed={7} />
      <ArchiveCartonCluster pos={[-1.18, 0, -1.96]} rotY={-0.08} seed={8} />
      {/* Wet umbrella stand bucket beside doorway */}
      <Cyl r={0.13} r2={0.10} h={0.38} pos={[-1.36, 0.19, -2.12]} color="#5A6E82" />
      <Cyl r={0.014} h={0.62} pos={[-1.34, 0.42, -2.12]} rot={[0.18, 0, -0.22]} color="#48586C" />

      {/* Overhead Porch Fluorescent Strip Fixture */}
      <Box size={[1.36, 0.06, 0.16]} pos={[0.15, 3.14, -1.05]} color="#626B78" />
      <mesh position={[0.15, 3.10, -1.05]} rotation={[Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <planeGeometry args={[1.26, 0.10]} />
        <meshBasicMaterial color="#EAEFF8" transparent opacity={tubeFlicker} />
      </mesh>
      <pointLight position={[0.15, 2.86, -0.95]} color="#DCE8F8" intensity={2.7 * tubeFlicker} distance={6.4} decay={1.8} />
      <pointLight position={[-0.65, 2.45, -1.95]} color="#FFD08E" intensity={2.2} distance={5.2} decay={1.9} />

      {/* Rainy courtyard background across right railing */}
      <UrbanApartmentFacade pos={[5.4, 3.6, -7.4]} rotY={-0.38} width={8.4} height={8.2} seed={4806} isNight={true} />
      <PainterlyTree pos={[4.1, -0.5, -3.8]} seed={487} mood="rainy" scale={1.16} time={time} />
      <OverheadWires y={4.2} spanX={10} zPositions={[-3.2, -5.0]} sag={0.32} />
    </group>
  );
};
