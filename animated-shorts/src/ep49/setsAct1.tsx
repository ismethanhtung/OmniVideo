// EP49 Act I — Auteur Engine v3.1 (Performative Busyness: 9:15 PM Corporate Dollhouse, Blank-Monitor Side-Eye Standoff & Marionette Stage)
// Shots 01, 02, 04, 05, 06 (Shot 03 is <PsychologyConceptPlate index="01" motif="marionette-office-theater" />)
import React from "react";
import * as THREE from "three";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look, type V3 } from "../engine/Stage";
import {
  chiaroscuroWallLook,
  lonelyNightRoomLook,
  mutedOfficeLook,
  nostalgicDuskLook,
  rainyDuskStreetLook,
} from "../engine/ling/moods";
import { OrganicStickman3D } from "../engine/ling/OrganicStickman3D";
import { FACES } from "../engine/ling/faceRig";
import { POSES, addTalkGesture } from "../engine/ling/poseRig";
import {
  AtmosphericParticles3D,
  DetailedCityWindow,
  DrinkMugProp,
  MarionetteStrings3D,
  OverheadWires,
  PainterlyTree,
  ProceduralNPC,
  RoomTrim,
  StreetLampProp,
  StuffedBookshelf,
  SuitcaseProp,
  SurrealMirrorWaterFloor,
  UrbanApartmentFacade,
  WallACUnit,
  WallPosterCluster,
} from "../engine/ling/decor3d";

export const corporateDollhouseNightLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#465874",
  fogNear: 7.2,
  fogFar: 32,
  sun: { pos: [-2.8, 5.6, 3.4], color: "#EAC894", intensity: 1.42, shadow: 15 },
  hemi: { sky: "#768CAE", ground: "#4C566A", intensity: 0.82 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.36,
};

export const openPlanSideEyeStandoffLook: Look = {
  ...mutedOfficeLook,
  fog: "#7E8898",
  fogNear: 6.8,
  fogFar: 28,
  sun: { pos: [1.8, 5.2, 3.2], color: "#EAE6DC", intensity: 1.38, shadow: 14 },
  hemi: { sky: "#B4C0CE", ground: "#5A6474", intensity: 0.83 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.42,
  aperture: 0.40,
};

export const marionetteOfficeTheaterLook: Look = {
  ...chiaroscuroWallLook,
  fog: "#443E46",
  fogNear: 7.0,
  fogFar: 29,
  sun: { pos: [0.4, 4.2, 4.2], color: "#FFD298", intensity: 1.34, shadow: 14 },
  hemi: { sky: "#B49C86", ground: "#484452", intensity: 0.79 },
  ambient: 0.18,
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.36,
};

export const espressoPrinterAlcoveLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#52627A",
  fogNear: 6.5,
  fogFar: 27,
  sun: { pos: [-2.2, 4.8, 3.0], color: "#F2D2A2", intensity: 1.38, shadow: 13 },
  hemi: { sky: "#8BA0C0", ground: "#545664", intensity: 0.82 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.46,
  aperture: 0.38,
};

export const lateNightElevatorLobbyLook: Look = {
  ...nostalgicDuskLook,
  fog: "#5C5C6E",
  fogNear: 6.8,
  fogFar: 28,
  sun: { pos: [2.0, 5.0, 3.4], color: "#F6CFA0", intensity: 1.44, shadow: 13 },
  hemi: { sky: "#AE9EB0", ground: "#52586A", intensity: 0.82 },
  ambient: 0.18,
  exposure: 0.99,
  bloom: 0.48,
  aperture: 0.38,
};

/** Hand-built analog wall clock showing late overtime hour (21:15..22:15, zero text digits!) */
const OvertimeAnalogClock: React.FC<{
  pos: V3;
  rotY?: number;
  radius?: number;
  hourAngle?: number;
  minuteAngle?: number;
}> = ({ pos, rotY = 0, radius = 0.22, hourAngle = 1.62, minuteAngle = -1.57 }) => (
  <group position={pos} rotation={[0, rotY, 0]}>
    <Cyl r={radius + 0.025} h={0.04} pos={[0, 0, 0]} rot={[Math.PI / 2, 0, 0]} color="#4B525E" />
    <Cyl r={radius} h={0.046} pos={[0, 0, 0.004]} rot={[Math.PI / 2, 0, 0]} color="#ECE6D8" />
    {Array.from({ length: 12 }).map((_, idx) => {
      const a = (idx / 12) * Math.PI * 2;
      return (
        <Box
          key={`tick-${idx}`}
          size={[0.012, idx % 3 === 0 ? 0.036 : 0.022, 0.008]}
          pos={[Math.sin(a) * (radius * 0.80), Math.cos(a) * (radius * 0.80), 0.028]}
          rot={[0, 0, -a]}
          color="#323842"
        />
      );
    })}
    <group position={[0, 0, 0.032]} rotation={[0, 0, hourAngle]}>
      <Box size={[0.016, radius * 0.52, 0.008]} pos={[0, radius * 0.22, 0]} color="#2D323A" />
    </group>
    <group position={[0, 0, 0.036]} rotation={[0, 0, minuteAngle]}>
      <Box size={[0.011, radius * 0.74, 0.008]} pos={[0, radius * 0.32, 0]} color="#9E483C" />
    </group>
    <Cyl r={0.016} h={0.016} pos={[0, 0, 0.038]} rot={[Math.PI / 2, 0, 0]} color="#2D323A" />
  </group>
);

/**
 * Open-Underneath 4-Legged Corporate Desk (`w = 1.24, d = 0.66`, open leg space underneath!)
 * With `d = 0.66`, back edge is `deskZ - 0.33`, so any seated worker at `z <= deskZ - 0.44` has >= 11cm full body clearance!
 */
const OpenLegOvertimeWorkstation: React.FC<{
  pos: V3;
  time: number;
  seed?: number;
  screenMode?: "blank-saver" | "spreadsheet-bars" | "dim";
  withChair?: boolean;
}> = ({ pos, time, seed = 1, screenMode = "blank-saver", withChair = true }) => {
  const deskW = 1.24;
  const deskD = 0.66;
  const saverX = Math.sin(time * 1.15 + seed) * 0.13;
  const saverY = Math.cos(time * 0.85 + seed * 1.7) * 0.06;
  return (
    <group position={pos}>
      {/* Tabletop at y = 0.73 with 4 corner steel legs only (100% open legroom underneath!) */}
      <Box size={[deskW, 0.046, deskD]} pos={[0, 0.725, 0]} color="#8A7662" />
      <Box size={[deskW + 0.01, 0.016, 0.025]} pos={[0, 0.725, deskD / 2]} color="#6E5B4A" />
      {([-0.56, 0.56] as const).map((lx) =>
        ([-0.27, 0.27] as const).map((lz, zIdx) => (
          <Box key={`dleg-${lx}-${zIdx}`} size={[0.045, 0.71, 0.045]} pos={[lx, 0.355, lz]} color="#4E5664" />
        ))
      )}
      {/* Low side cable bar at outer left/right edges only */}
      <Box size={[0.036, 0.036, deskD - 0.10]} pos={[-0.56, 0.68, 0]} color="#464E5C" />
      <Box size={[0.036, 0.036, deskD - 0.10]} pos={[0.56, 0.68, 0]} color="#464E5C" />

      {/* Ergonomic swivel office chair placed at z = -0.49 (matching seated hip at z = -0.46 behind desk!) */}
      {withChair ? (
        <group position={[0, 0, -0.49]}>
          <Box size={[0.42, 0.055, 0.40]} pos={[0, 0.43, 0]} color="#4A5566" />
          <Box size={[0.38, 0.44, 0.05]} pos={[0, 0.69, -0.19]} rot={[-0.08, 0, 0]} color="#536074" />
          <Cyl r={0.028} h={0.34} pos={[0, 0.24, 0]} color="#3C434E" />
          {[0, 1, 2, 3, 4].map((sp) => {
            const ang = (sp / 5) * Math.PI * 2;
            return (
              <Box
                key={`star-${sp}`}
                size={[0.035, 0.028, 0.22]}
                pos={[Math.sin(ang) * 0.11, 0.06, Math.cos(ang) * 0.11]}
                rot={[0, ang, 0]}
                color="#363D48"
              />
            );
          })}
        </group>
      ) : null}

      {/* Monitor stand & slim widescreen display facing -Z (toward the seated worker) */}
      <Box size={[0.18, 0.018, 0.14]} pos={[0, 0.757, 0.12]} color="#3E4552" />
      <Box size={[0.042, 0.18, 0.036]} pos={[0, 0.84, 0.14]} color="#3E4552" />
      <Box size={[0.56, 0.34, 0.032]} pos={[0, 0.98, 0.12]} color="#343B46" />
      {/* Back of monitor with subtle status LED */}
      <mesh position={[0.22, 0.84, 0.138]} layers={LAYER_FX}>
        <circleGeometry args={[0.010, 8]} />
        <meshBasicMaterial color="#7EC8E8" />
      </mesh>
      {/* Front glowing screen facing seated worker (-Z) */}
      <mesh position={[0, 0.98, 0.102]} rotation={[0, Math.PI, 0]} layers={LAYER_FX}>
        <planeGeometry args={[0.51, 0.29]} />
        <meshBasicMaterial
          color={screenMode === "dim" ? "#5C6E82" : "#B8D2EC"}
          transparent
          opacity={screenMode === "dim" ? 0.55 : 0.88}
        />
      </mesh>
      {screenMode === "blank-saver" ? (
        <mesh position={[saverX, 0.98 + saverY, 0.099]} rotation={[0, Math.PI, 0]} layers={LAYER_FX}>
          <planeGeometry args={[0.075, 0.055]} />
          <meshBasicMaterial color="#F2E2B6" transparent opacity={0.86} />
        </mesh>
      ) : (
        [-0.14, -0.04, 0.06, 0.16].map((bx, bIdx) => (
          <mesh
            key={`bar-${bIdx}`}
            position={[bx, 0.93 + ((bIdx + seed) % 3) * 0.03, 0.099]}
            rotation={[0, Math.PI, 0]}
            layers={LAYER_FX}
          >
            <planeGeometry args={[0.055, 0.08 + ((bIdx + seed) % 3) * 0.05]} />
            <meshBasicMaterial color={bIdx % 2 === 0 ? "#6A94B8" : "#D8A468"} />
          </mesh>
        ))
      )}

      {/* Mechanical keyboard, mousepad, mouse & stacked overtime clutter */}
      <Box size={[0.34, 0.016, 0.12]} pos={[-0.03, 0.756, -0.10]} color="#424A56" />
      <Box size={[0.16, 0.008, 0.15]} pos={[0.24, 0.752, -0.10]} color="#566272" />
      <Box size={[0.052, 0.022, 0.082]} pos={[0.24, 0.762, -0.10]} color="#383F4A" />
      {/* Stacked folder binders & cold espresso paper cups */}
      <Box size={[0.20, 0.045, 0.26]} pos={[-0.44, 0.77, 0.06]} rot={[0, 0.09, 0]} color="#526E8C" />
      <Box size={[0.19, 0.040, 0.25]} pos={[-0.43, 0.812, 0.07]} rot={[0, -0.06, 0]} color="#B6765C" />
      <Cyl r={0.036} r2={0.028} h={0.095} pos={[0.44, 0.796, 0.08]} color="#EAE2D2" />
      <Cyl r={0.038} r2={0.038} h={0.014} pos={[0.44, 0.846, 0.08]} color="#4E4238" />
      <Cyl r={0.034} r2={0.026} h={0.085} pos={[0.51, 0.790, -0.05]} color="#C89E74" />
    </group>
  );
};

/** Suspended corporate linear acoustic & warm-cool LED light trough */
const SuspendedOfficeLightTrough: React.FC<{ pos: V3; width?: number; glowColor?: string }> = ({
  pos,
  width = 2.6,
  glowColor = "#E6EEF8",
}) => (
  <group position={pos}>
    <Cyl r={0.006} h={0.58} pos={[-width * 0.38, 0.29, 0]} color="#4E5664" />
    <Cyl r={0.006} h={0.58} pos={[width * 0.38, 0.29, 0]} color="#4E5664" />
    <Box size={[width, 0.07, 0.22]} pos={[0, 0, 0]} color="#586272" />
    <mesh position={[0, -0.038, 0]} rotation={[Math.PI / 2, 0, 0]} layers={LAYER_FX}>
      <planeGeometry args={[width - 0.10, 0.16]} />
      <meshBasicMaterial color={glowColor} transparent opacity={0.92} />
    </mesh>
  </group>
);

/**
 * Shot 01 — 9:15 PM Multi-Story Corporate Glass Curtain-Wall Dollhouse Exterior & Pierced Hero Bay
 * 16 glowing office bays (4 columns × 4 floors) with wet street plaza below (`y = -2.90`);
 * center hero bay at `y = 0.0` (`x in [-1.55, 1.55]`) has NO central window mullion at `x = 0` so the spline camera dives cleanly!
 */
export const CorporateCurtainWallDollhouseCraneSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const bayCols = [-4.65, -1.55, 1.55, 4.65];
  const floorYs = [-2.90, 0.0, 2.90, 5.80];
  return (
    <group>
      {/* 68x24 Nocturnal gouache sky backdrop + distant skyline silhouettes */}
      <mesh position={[0, 4.5, -15.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#4C6286" />
      </mesh>
      <mesh position={[0, -0.5, -15.2]} layers={LAYER_FX}>
        <planeGeometry args={[68, 10]} />
        <meshBasicMaterial color="#687FA2" transparent opacity={0.32} />
      </mesh>
      <UrbanApartmentFacade pos={[-11.8, -2.90, -5.8]} rotY={0.18} width={8.4} height={11.2} seed={491} isNight={true} floors={5} cols={4} />
      <UrbanApartmentFacade pos={[11.8, -2.90, -5.8]} rotY={-0.18} width={8.4} height={11.2} seed={492} isNight={true} floors={5} cols={4} />

      {/* Wet nocturnal boulevard & sidewalk below at y = -2.90 */}
      <Box size={[34, 0.24, 18]} pos={[0, -3.02, 4.2]} color="#4C5566" />
      <Box size={[24, 0.14, 3.6]} pos={[0, -2.86, 1.85]} color="#6E788A" />
      {/* Rain puddle concentric ripples on wet boulevard */}
      {([-3.8, 0.4, 4.2] as const).map((rx, rIdx) => {
        const p = (time * 0.42 + rIdx * 0.33) % 1;
        return (
          <mesh
            key={`puddle-${rIdx}`}
            position={[rx, -2.89, 4.6 + (rIdx % 2) * 1.1]}
            rotation={[-Math.PI / 2, 0, 0]}
            layers={LAYER_FX}
          >
            <ringGeometry args={[0.18 + p * 0.65, 0.21 + p * 0.65, 24]} />
            <meshBasicMaterial color="#C8DCF4" transparent opacity={(1 - p) * 0.36} />
          </mesh>
        );
      })}
      <StreetLampProp pos={[-5.4, -2.90, 2.85]} rotY={0.4} height={4.3} lit={true} />
      <StreetLampProp pos={[5.4, -2.90, 2.85]} rotY={2.7} height={4.3} lit={true} />
      <OverheadWires y={0.85} spanX={22} zPositions={[2.95, 3.35]} sag={0.32} />
      <PainterlyTree pos={[-7.2, -2.90, 3.2]} seed={4901} mood="night" scale={0.95} time={time} />
      <PainterlyTree pos={[7.4, -2.90, 3.4]} seed={4902} mood="night" scale={0.98} time={time} />
      <ProceduralNPC lane={[[-14, -2.79, 2.45], [14, -2.79, 2.45]]} speed={0.78} seed={4911} isBlank={true} time={time} />
      <ProceduralNPC lane={[[14, -2.79, 3.05], [-14, -2.79, 3.05]]} speed={0.68} seed={4912} isBlank={true} time={time} />

      {/* Corporate 16-Bay Glass Curtain-Wall Dollhouse Structure (`x in [-6.35, 6.35]`, `z in [-3.20, 0.24]`) */}
      <Box size={[12.9, 12.2, 0.24]} pos={[0, 3.0, -3.22]} color="#6E7A8C" />
      <Box size={[0.26, 12.2, 3.48]} pos={[-6.32, 3.0, -1.52]} color="#546072" />
      <Box size={[0.26, 12.2, 3.48]} pos={[6.32, 3.0, -1.52]} color="#546072" />
      <Box size={[13.2, 0.36, 3.72]} pos={[0, 8.92, -1.48]} color="#4A5568" />

      {/* Horizontal floor slabs & curtain-wall spandrel beams across 4 levels */}
      {floorYs.map((fy, fIdx) => (
        <group key={`slab-${fIdx}`}>
          <Box size={[12.6, 0.18, 3.44]} pos={[0, fy - 0.09, -1.50]} color="#7D8696" />
          <Box size={[12.84, 0.24, 0.14]} pos={[0, fy - 0.08, 0.22]} color="#445062" />
        </group>
      ))}
      <Box size={[12.84, 0.24, 0.14]} pos={[0, 8.70, 0.22]} color="#445062" />

      {/* Vertical curtain-wall steel mullions ONLY at bay boundaries `x = -6.2, -3.1, 0 (SKIPPED on hero bay? NO: bay centers are -4.65, -1.55, +1.55, +4.65 -> Wait!)` */}
      {/* CRITICAL CAMERA CLEARANCE: Make 5 columns OR shift mullions to `x = -6.20, -3.65, -1.55, +1.55, +3.65, +6.20` so `x in [-1.55, +1.55]` is ONE WIDE UNOBSTRUCTED CENTER BAY! */}
      {([-6.20, -3.88, -1.55, 1.55, 3.88, 6.20] as const).map((mx, mIdx) => (
        <group key={`mullion-${mIdx}`}>
          <Box size={[0.14, 11.8, 0.16]} pos={[mx, 2.95, 0.22]} color="#404B5C" />
          {mx !== -6.20 && mx !== 6.20 ? (
            <Box size={[0.12, 11.6, 3.30]} pos={[mx, 2.90, -1.52]} color="#747E8E" />
          ) : null}
        </group>
      ))}

      {/* 16 Living Dollhouse Office Bays: 5 column bays across floors, with hero center bay at `(cx=0, fy=0)` */}
      {([-5.04, -2.72, 0.0, 2.72, 5.04] as const).map((cx, cIdx) =>
        floorYs.map((fy, fIdx) => {
          const isHeroBay = cIdx === 2 && fIdx === 1;
          const bayW = cIdx === 2 ? 2.94 : 2.16;
          if (isHeroBay) {
            return (
              <group key={`hero-bay`} position={[0, 0, 0]}>
                <RoomTrim w={2.96} d={3.2} h={2.80} backZ={-3.10} color="#62584E" />
                <SuspendedOfficeLightTrough pos={[0, 2.48, -1.18]} width={2.24} glowColor="#EBF2FC" />
                <pointLight position={[0, 2.25, -1.05]} color="#F4DFBA" intensity={2.6} distance={5.6} decay={1.8} />
                {/* Hero desk at [0, 0, -1.02], d=0.66 -> back edge -1.35; Minh sits at [0, 0.10, -1.48] in Episode.tsx! */}
                <OpenLegOvertimeWorkstation pos={[0, 0, -1.02]} time={time} seed={49} screenMode="blank-saver" withChair={true} />
                {/* Back wall lived-in shelves, overtime clock at 9:15 PM, filing credenza & coat hook */}
                <StuffedBookshelf pos={[-1.02, 0, -2.86]} w={0.86} h={1.96} />
                <OvertimeAnalogClock pos={[0.04, 1.96, -3.04]} radius={0.22} hourAngle={1.65} minuteAngle={-1.57} />
                <WallPosterCluster pos={[0.96, 1.66, -3.05]} />
                <Box size={[0.82, 0.76, 0.42]} pos={[0.98, 0.38, -2.82]} color="#646E7E" />
                <Box size={[0.32, 0.22, 0.26]} pos={[0.96, 0.87, -2.82]} color="#C2AC8E" />
                <DrinkMugProp pos={[-0.48, 0.75, -0.92]} seed={491} steam={false} time={time} />
              </group>
            );
          }
          const idx = fIdx * 5 + cIdx;
          const warmBay = idx % 3 === 0;
          return (
            <group key={`bay-${cIdx}-${fIdx}`} position={[cx, fy, 0]}>
              <SuspendedOfficeLightTrough
                pos={[0, 2.46, -1.35]}
                width={bayW - 0.38}
                glowColor={warmBay ? "#FCE4B4" : "#DCEAF8"}
              />
              {/* Translucent window sheen on non-hero dollhouse bays */}
              <mesh position={[0, 1.38, 0.21]} layers={LAYER_FX}>
                <planeGeometry args={[bayW, 2.58]} />
                <meshBasicMaterial
                  color={warmBay ? "#FFE4AE" : "#C8E0F8"}
                  transparent
                  opacity={0.14}
                />
              </mesh>
              {/* Miniature open-legged desk at z = -1.28, d = 0.66 -> back edge -1.61 */}
              <OpenLegOvertimeWorkstation
                pos={[0, 0, -1.28]}
                time={time}
                seed={idx + 10}
                screenMode={idx % 2 === 0 ? "blank-saver" : "spreadsheet-bars"}
                withChair={true}
              />
              {/* Seated dollhouse worker at z = -1.75 (14cm clear of desk back edge -1.61!) */}
              {idx % 4 !== 0 ? (
                <OrganicStickman3D
                  pos={[0, 0.10, -1.75]}
                  rotY={0.05 * ((idx % 3) - 1)}
                  scale={0.94}
                  headColor={idx % 2 === 0 ? "#E8E0D2" : "#9AA2AE"}
                  isBlank={idx % 2 !== 0}
                  hair={idx % 2 === 0 ? "tuft" : "none"}
                  face={FACES.hollowExhausted}
                  pose={addTalkGesture(POSES.sitGamer, time + idx, 0.16)}
                  time={time}
                  blinkSeed={4900 + idx}
                />
              ) : null}
            </group>
          );
        })
      )}
    </group>
  );
};

/**
 * Shot 02 — Open-Plan 14th Floor Blank-Monitor Typing & Side-Eye Standoff Toward Coat Rack & Glass Exit Door
 * Front desks at `[-0.96, 0, -0.88]` and `[0.96, 0, -0.88]` (`d = 0.66`, back edge `-1.21`; Minh & Linh sit at `z = -1.34` in Episode.tsx).
 * Back desks at `z = -2.56` (`d = 0.66`, back edge `-2.89`; background coworkers sit at `z = -3.02`, 13cm clear!).
 */
export const OpenPlanBlankMonitorSideEyeStandoffSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      {/* Muted slate-taupe corporate carpet tiles & warm-grey perimeter walls */}
      <Box size={[11.6, 0.16, 9.6]} pos={[0, -0.08, -1.8]} color="#6C7482" />
      {[-4.2, -2.8, -1.4, 0.0, 1.4, 2.8, 4.2].map((tx, idx) => (
        <Box key={`carpet-seam-${idx}`} size={[0.02, 0.004, 8.8]} pos={[tx, 0.002, -1.8]} color="#5E6674" shadow={false} />
      ))}
      <Box size={[11.6, 3.8, 0.22]} pos={[0, 1.9, -4.45]} color="#8C94A2" />
      <Box size={[0.22, 3.8, 9.4]} pos={[-4.65, 1.9, -1.8]} color="#828A98" />
      <Box size={[0.22, 3.8, 9.4]} pos={[3.55, 1.9, -1.8]} color="#88909E" />
      <RoomTrim w={8.2} d={9.0} h={3.65} backZ={-4.35} leftX={-4.55} color="#58606E" />

      {/* Left nocturnal skyline window, AC unit & bulletin board */}
      <DetailedCityWindow pos={[-4.50, 1.88, -1.65]} w={2.7} h={2.05} isNight={true} skyColor="#4A6288" curtainColor="#5E687C" />
      <WallACUnit pos={[-2.45, 3.08, -4.30]} />
      <WallPosterCluster pos={[-0.75, 1.82, -4.32]} />
      <OvertimeAnalogClock pos={[1.38, 2.48, -4.31]} radius={0.25} hourAngle={1.72} minuteAngle={-2.10} />
      <StuffedBookshelf pos={[-3.35, 0, -4.08]} w={1.18} h={2.06} />

      {/* Suspended linear LED office troughs */}
      <SuspendedOfficeLightTrough pos={[-1.05, 3.12, -0.95]} width={2.35} />
      <SuspendedOfficeLightTrough pos={[1.05, 3.12, -0.95]} width={2.35} />
      <SuspendedOfficeLightTrough pos={[0.0, 3.12, -2.65]} width={3.60} />
      <pointLight position={[0.0, 2.75, -1.25]} color="#EDF2FA" intensity={2.2} distance={6.8} decay={1.8} />
      <pointLight position={[2.45, 2.35, -1.35]} color="#F8CA82" intensity={2.4} distance={4.8} decay={1.8} />

      {/* Front Hero Row Open-Legged Workstations (`z = -0.88, d = 0.66` -> back edge -1.21) */}
      <OpenLegOvertimeWorkstation pos={[-0.96, 0, -0.88]} time={time} seed={201} screenMode="blank-saver" withChair={true} />
      <OpenLegOvertimeWorkstation pos={[0.96, 0, -0.88]} time={time} seed={202} screenMode="blank-saver" withChair={true} />
      {/* Low fabric acoustic divider spine between the two desks (`y = 0.74..0.98` behind monitors, never blocking faces!) */}
      <Box size={[0.035, 0.28, 0.56]} pos={[0.0, 0.86, -0.88]} color="#5C6C7E" />

      {/* Back Row Open-Legged Workstations (`z = -2.56, d = 0.66` -> back edge -2.89) + 2 Seated Side-Eye Coworkers at z = -3.02 */}
      <OpenLegOvertimeWorkstation pos={[-1.42, 0, -2.56]} time={time} seed={203} screenMode="blank-saver" withChair={true} />
      <OpenLegOvertimeWorkstation pos={[0.38, 0, -2.56]} time={time} seed={204} screenMode="blank-saver" withChair={true} />
      <OrganicStickman3D
        pos={[-1.42, 0.10, -3.02]}
        rotY={0.14}
        headColor="#E6DED0"
        hair="messy"
        face={FACES.guardedSideEye}
        pose={addTalkGesture(POSES.sitGamer, time + 0.7, 0.18)}
        time={time}
        blinkSeed={4921}
      />
      <OrganicStickman3D
        pos={[0.38, 0.10, -3.02]}
        rotY={0.18}
        headColor="#EAE2D4"
        hair="stubble"
        hasGlasses={true}
        face={FACES.guardedSideEye}
        pose={addTalkGesture(POSES.sitStudyDesk, time + 1.9, 0.16)}
        time={time}
        blinkSeed={4922}
      />

      {/* Far-Right Untouched Wooden Coat Rack & Frosted Glass Exit Door (`x = 2.48..3.42`) — the Hostage Threshold! */}
      <group position={[2.32, 0, -1.62]}>
        <Cyl r={0.22} r2={0.26} h={0.05} pos={[0, 0.025, 0]} color="#5E4836" />
        <Cyl r={0.032} h={1.76} pos={[0, 0.90, 0]} color="#6E543E" />
        {[0, 1, 2, 3].map((hk) => {
          const ang = (hk / 4) * Math.PI * 2 + 0.4;
          return (
            <Cyl
              key={`hook-${hk}`}
              r={0.014}
              h={0.24}
              pos={[Math.sin(ang) * 0.10, 1.66, Math.cos(ang) * 0.10]}
              rot={[Math.cos(ang) * 0.6, 0, -Math.sin(ang) * 0.6]}
              color="#5E4836"
            />
          );
        })}
        {/* Three untouched hanging trench coats & messenger bag waiting at the rack */}
        <Box size={[0.18, 0.76, 0.16]} pos={[-0.10, 1.24, 0.06]} rot={[0, 0, 0.06]} color="#54687E" />
        <Box size={[0.17, 0.72, 0.15]} pos={[0.11, 1.22, -0.05]} rot={[0, 0, -0.07]} color="#9E7E5E" />
        <Box size={[0.14, 0.58, 0.12]} pos={[0.04, 1.28, 0.11]} rot={[0.05, 0, -0.04]} color="#7A5A52" />
        <SuitcaseProp pos={[0.24, 0.19, 0.18]} rot={[0, -0.35, 0]} color="#6E503A" />
      </group>

      {/* Glass Exit Doorway Frame on Right Wall (`x = 3.42, z = -1.12`) */}
      <group position={[3.42, 0, -1.12]} rotation={[0, -Math.PI / 2, 0]}>
        <Box size={[1.34, 2.44, 0.14]} pos={[0, 1.22, 0]} color="#4A5464" />
        <mesh position={[0, 1.18, 0.08]} layers={LAYER_FX}>
          <planeGeometry args={[1.12, 2.22]} />
          <meshBasicMaterial color="#F6DBA8" transparent opacity={0.32} />
        </mesh>
        <Cyl r={0.018} h={0.52} pos={[-0.38, 1.12, 0.12]} color="#D6B474" />
        {/* Glowing green exit lantern box above door (zero text!) */}
        <Box size={[0.38, 0.14, 0.08]} pos={[0, 2.58, 0.06]} color="#3A4452" />
        <mesh position={[0, 2.58, 0.105]} layers={LAYER_FX}>
          <planeGeometry args={[0.32, 0.09]} />
          <meshBasicMaterial color="#7CE09A" />
        </mesh>
      </group>
    </group>
  );
};

/**
 * Shot 04 — Surreal Mindscape #1: Giant Dark Theatrical Marionette Stage Over Mirror-Water Abyss
 * Overhead `MarionetteStrings3D` wooden cross-bars pull strings above 3 open-legged workstations (`y = 0.08, z = -0.88, d = 0.66`).
 * Minh & 2 flanking coworkers sit at `y = 0.18, z = -1.34` (13cm clear of desk back edge -1.21!).
 */
export const SurrealMarionetteCrossbarOfficeStageSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const masterSway = Math.sin(time * 1.4) * 0.06;
  return (
    <group>
      {/* 68x24 Deep theatrical plum-charcoal twilight cyclorama */}
      <mesh position={[0, 4.4, -14.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#3B3A4E" />
      </mesh>
      <SurrealMirrorWaterFloor
        time={time}
        color="#2E3A4E"
        rippleCenters={[[-1.56, -0.9], [0, -0.9], [1.56, -0.9]]}
      />

      {/* Elevated circular-apron wooden theater stage (`y = 0..0.08`) */}
      <Box size={[5.8, 0.08, 2.9]} pos={[0, 0.04, -1.05]} color="#68503E" />
      <Box size={[5.92, 0.04, 0.12]} pos={[0, 0.07, 0.42]} color="#8C6C4E" />
      {[-2.2, -1.1, 0.0, 1.1, 2.2].map((px, pIdx) => (
        <group key={`footlight-${pIdx}`} position={[px, 0.09, 0.36]}>
          <Box size={[0.16, 0.07, 0.12]} pos={[0, 0.035, 0]} color="#4A3E36" />
          <mesh position={[0, 0.05, -0.04]} layers={LAYER_FX}>
            <sphereGeometry args={[0.042, 10, 8]} />
            <meshBasicMaterial color="#FFE5A8" />
          </mesh>
        </group>
      ))}

      {/* Left & Right Velvet Theatrical Proscenium Curtains (`x = ±3.65`, wide open center!) */}
      {([-1, 1] as const).map((side) => (
        <group key={`drape-${side}`} position={[side * 3.65, 0, -1.15]}>
          {[0, 1, 2, 3].map((fold) => (
            <Box
              key={`fold-${fold}`}
              size={[0.24, 4.8, 0.26]}
              pos={[side * (fold - 1.5) * 0.18, 2.4, (fold % 2) * 0.08]}
              color={fold % 2 === 0 ? "#7A3E3E" : "#643234"}
            />
          ))}
        </group>
      ))}

      {/* Three Open-Legged Office Desks on the Theater Stage (`y = 0.08, z = -0.88, d = 0.66`) */}
      <OpenLegOvertimeWorkstation pos={[-1.56, 0.08, -0.88]} time={time} seed={401} screenMode="blank-saver" withChair={true} />
      <OpenLegOvertimeWorkstation pos={[0.0, 0.08, -0.88]} time={time} seed={402} screenMode="blank-saver" withChair={true} />
      <OpenLegOvertimeWorkstation pos={[1.56, 0.08, -0.88]} time={time} seed={403} screenMode="blank-saver" withChair={true} />

      {/* Three Engine v3.1 `MarionetteStrings3D` Cross-Bars Pulling Over the Three Workers */}
      <MarionetteStrings3D pos={[-1.56, 2.96, -1.02]} spread={0.62} height={1.85} cutProgress={0} time={time + 0.6} scale={1.0} />
      <MarionetteStrings3D pos={[0.0, 3.08, -1.02]} spread={0.68} height={1.95} cutProgress={0} time={time} scale={1.06} />
      <MarionetteStrings3D pos={[1.56, 2.96, -1.02]} spread={0.62} height={1.85} cutProgress={0} time={time + 1.3} scale={1.0} />

      {/* Colossal Master Puppeteer Timber Cross-Beam & Giant Ticking Clock Dial High Above */}
      <group position={[0, 4.18, -1.15]} rotation={[0, 0, masterSway]}>
        <Box size={[5.4, 0.16, 0.18]} pos={[0, 0, 0]} color="#5C4432" />
        <Box size={[0.18, 0.16, 1.65]} pos={[0, 0, 0]} color="#6E523C" />
        {([-1.56, 0.0, 1.56] as const).map((sx, sIdx) => (
          <Cyl key={`master-cord-${sIdx}`} r={0.008} h={1.15} pos={[sx, -0.58, 0.12]} color="#C8BEA8" />
        ))}
      </group>
      <OvertimeAnalogClock pos={[0, 3.35, -3.25]} radius={0.78} hourAngle={1.75} minuteAngle={time * 0.9} />

      <pointLight position={[0, 3.6, 0.6]} color="#FFD292" intensity={3.2} distance={8.5} decay={1.7} />
      <pointLight position={[-2.2, 2.8, -0.4]} color="#7C9EC8" intensity={1.8} distance={6.5} decay={1.8} />
      <AtmosphericParticles3D variant="dust-motes" count={34} span={[7.2, 3.8, 4.8]} center={[0, 2.0, -1.2]} time={time} seed={4904} />
    </group>
  );
};

/**
 * Shot 05 — 9:40 PM Office Espresso & Laser-Printer Alcove Lined With Triple-Shot Cups, Cold Takeout & Wall Clocks
 * Foreground walk lane `z in [-1.08, -0.35]` is 100% unobstructed for Minh's `choreographPath` + locked `<CarriedProp>` mug!
 */
export const EspressoAndPrinterAlcoveBadgeWallSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const blinkOn = Math.sin(time * 5.2) > 0;
  return (
    <group>
      {/* Breakroom tile floor & muted sage-slate pantry walls */}
      <Box size={[9.4, 0.16, 7.6]} pos={[0, -0.08, -1.4]} color="#7E848E" />
      <Box size={[9.4, 3.6, 0.22]} pos={[0, 1.8, -2.55]} color="#9EA4AE" />
      <Box size={[0.22, 3.6, 7.4]} pos={[-3.35, 1.8, -1.4]} color="#8E96A2" />
      <Box size={[0.22, 3.6, 7.4]} pos={[3.35, 1.8, -1.4]} color="#8E96A2" />
      <RoomTrim w={6.7} d={7.2} h={3.5} backZ={-2.44} leftX={-3.25} color="#5C626E" />

      <SuspendedOfficeLightTrough pos={[0, 3.05, -1.15]} width={3.2} glowColor="#F6E6C8" />
      <pointLight position={[0.4, 2.45, -0.95]} color="#FAD498" intensity={2.6} distance={6.2} decay={1.8} />

      {/* Heavy Commercial Office Photocopier / Laser Printer on Left (`x = -1.96, z = -1.68`) */}
      <group position={[-1.96, 0, -1.68]}>
        <Box size={[0.92, 1.06, 0.72]} pos={[0, 0.53, 0]} color="#C8CED6" />
        <Box size={[0.94, 0.14, 0.74]} pos={[0, 1.12, 0]} color="#5C6676" />
        <Box size={[0.76, 0.08, 0.56]} pos={[-0.04, 1.22, -0.02]} rot={[0, 0, 0.05]} color="#AEB6C2" />
        {/* Paper drawers & protruding side output catch tray */}
        {[0.24, 0.48, 0.72].map((dy, dIdx) => (
          <group key={`tray-${dIdx}`}>
            <Box size={[0.78, 0.18, 0.03]} pos={[0, dy, 0.365]} color="#B6BEC8" />
            <Box size={[0.16, 0.035, 0.04]} pos={[0, dy + 0.02, 0.38]} color="#545E6E" />
          </group>
        ))}
        <Box size={[0.34, 0.03, 0.44]} pos={[0.58, 0.78, 0]} rot={[0, 0, 0.14]} color="#646E7E" />
        <Box size={[0.26, 0.045, 0.34]} pos={[0.55, 0.81, 0]} rot={[0, 0, 0.14]} color="#F4EFE6" />
        {/* Blinking amber jam/toner status LED & control screen */}
        <mesh position={[0.28, 1.13, 0.375]} layers={LAYER_FX}>
          <planeGeometry args={[0.18, 0.08]} />
          <meshBasicMaterial color="#88B8D8" />
        </mesh>
        <mesh position={[0.41, 1.13, 0.376]} layers={LAYER_FX}>
          <circleGeometry args={[0.016, 8]} />
          <meshBasicMaterial color={blinkOn ? "#F6A04C" : "#6E5238"} />
        </mesh>
      </group>
      {/* Stacked copy-paper ream cartons & overflowing wastebin beside printer */}
      <Box size={[0.42, 0.28, 0.34]} pos={[-2.74, 0.14, -1.62]} color="#C2AC8E" />
      <Box size={[0.42, 0.28, 0.34]} pos={[-2.72, 0.42, -1.60]} rot={[0, 0.08, 0]} color="#B69E80" />
      <Cyl r={0.16} r2={0.12} h={0.38} pos={[-1.26, 0.19, -1.72]} color="#545E6C" />
      <Box size={[0.09, 0.08, 0.09]} pos={[-1.28, 0.40, -1.70]} rot={[0.3, 0.4, 0.2]} color="#EFEAE0" />
      <Box size={[0.08, 0.08, 0.08]} pos={[-1.21, 0.39, -1.74]} rot={[0.1, 0.7, 0.5]} color="#EAE4D8" />

      {/* Back Espresso & Takeout Counter (`x = 0.48, z = -1.94`, depth 0.64 -> front face at z = -1.62) */}
      <group position={[0.48, 0, -1.94]}>
        <Box size={[2.76, 0.88, 0.64]} pos={[0, 0.44, 0]} color="#6A5646" />
        <Box size={[2.84, 0.05, 0.68]} pos={[0, 0.90, 0.01]} color="#C8C2B8" />
        {/* Commercial Brushed-Steel Dual-Group Espresso Machine */}
        <Box size={[0.64, 0.46, 0.42]} pos={[-0.68, 1.15, -0.04]} color="#8C96A4" />
        <Box size={[0.60, 0.08, 0.44]} pos={[-0.68, 1.36, -0.03]} color="#5E6878" />
        <Cyl r={0.09} r2={0.06} h={0.18} pos={[-0.82, 1.48, -0.04]} color="#524034" />
        <Cyl r={0.09} r2={0.06} h={0.18} pos={[-0.54, 1.48, -0.04]} color="#524034" />
        <Cyl r={0.014} h={0.16} pos={[-0.76, 1.08, 0.20]} rot={[Math.PI / 2, 0, 0]} color="#383E48" />
        <Cyl r={0.014} h={0.16} pos={[-0.60, 1.08, 0.20]} rot={[Math.PI / 2, 0, 0]} color="#383E48" />
        <DrinkMugProp pos={[-0.68, 0.93, 0.14]} seed={501} steam={true} time={time} />

        {/* Badge-of-Honor Pyramid of 10 Empty Triple-Shot Paper Espresso Cups! */}
        {[-0.12, -0.02, 0.08, 0.18].map((cx, idx) => (
          <Cyl key={`cup-b1-${idx}`} r={0.036} r2={0.028} h={0.092} pos={[cx, 0.972, 0.04]} color={idx % 2 === 0 ? "#EAE2D4" : "#C69A72"} />
        ))}
        {[-0.07, 0.03, 0.13].map((cx, idx) => (
          <Cyl key={`cup-b2-${idx}`} r={0.036} r2={0.028} h={0.092} pos={[cx, 1.064, 0.04]} color="#DFD6C6" />
        ))}
        {[-0.02, 0.08].map((cx, idx) => (
          <Cyl key={`cup-b3-${idx}`} r={0.036} r2={0.028} h={0.092} pos={[cx, 1.156, 0.04]} color="#C69A72" />
        ))}
        <Cyl r={0.036} r2={0.028} h={0.092} pos={[0.03, 1.248, 0.04]} color="#EAE2D4" />

        {/* Cold Takeout Containers, Chopsticks & Microwave on Right End of Counter */}
        <Box size={[0.26, 0.09, 0.20]} pos={[0.52, 0.97, 0.08]} rot={[0, 0.12, 0]} color="#E6DFD2" />
        <Box size={[0.24, 0.08, 0.19]} pos={[0.54, 1.05, 0.06]} rot={[0, -0.08, 0]} color="#D8CFC0" />
        <Cyl r={0.004} h={0.22} pos={[0.56, 1.10, 0.08]} rot={[0, 0.3, Math.PI / 2]} color="#6A4E3A" />
        <Box size={[0.52, 0.32, 0.38]} pos={[1.04, 1.08, -0.04]} color="#4E5664" />
        <mesh position={[0.98, 1.08, 0.155]} layers={LAYER_FX}>
          <planeGeometry args={[0.30, 0.20]} />
          <meshBasicMaterial color="#F2CA86" transparent opacity={0.48} />
        </mesh>

        {/* Upper pantry wall cabinets & Three Wall Clocks Worn Like Overtime Medals */}
        <Box size={[1.42, 0.56, 0.34]} pos={[-0.64, 2.02, -0.32]} color="#76604E" />
        <OvertimeAnalogClock pos={[0.36, 2.04, -0.46]} radius={0.19} hourAngle={1.82} minuteAngle={2.05} />
        <OvertimeAnalogClock pos={[0.84, 2.04, -0.46]} radius={0.19} hourAngle={2.35} minuteAngle={2.05} />
        <OvertimeAnalogClock pos={[1.32, 2.04, -0.46]} radius={0.19} hourAngle={0.95} minuteAngle={2.05} />
      </group>

      {/* Water Dispenser Cooler on Far Right (`x = 2.34, z = -1.78`) */}
      <group position={[2.34, 0, -1.78]}>
        <Box size={[0.38, 0.96, 0.38]} pos={[0, 0.48, 0]} color="#DCE0E6" />
        <Cyl r={0.15} r2={0.15} h={0.44} pos={[0, 1.18, 0]} color="#76A4CC" />
      </group>
    </group>
  );
};

/**
 * Shot 06 — 10:15 PM Corporate Stone & Brass Elevator Lobby With Exhausted Briefcase Commuters
 */
export const LateNightElevatorLobbyBriefcaseCheckSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const dialAngle = -1.1 + Math.sin(time * 0.45) * 0.55;
  return (
    <group>
      {/* Polished travertine stone lobby floor & slate-plaster architectural walls */}
      <Box size={[10.4, 0.16, 8.4]} pos={[0, -0.08, -1.6]} color="#8A847C" />
      {[-3.2, -1.6, 0.0, 1.6, 3.2].map((gx, gIdx) => (
        <Box key={`stone-joint-${gIdx}`} size={[0.018, 0.004, 8.0]} pos={[gx, 0.002, -1.6]} color="#706A62" shadow={false} />
      ))}
      <Box size={[10.4, 4.0, 0.24]} pos={[0, 2.0, -2.68]} color="#9A9288" />
      <Box size={[0.24, 4.0, 8.2]} pos={[-3.85, 2.0, -1.6]} color="#88827A" />
      <Box size={[0.24, 4.0, 8.2]} pos={[3.85, 2.0, -1.6]} color="#88827A" />
      {/* Wainscoting dado rail & crown trim */}
      <Box size={[7.6, 1.05, 0.06]} pos={[0, 0.525, -2.54]} color="#6E6860" />
      <RoomTrim w={7.6} d={8.0} h={3.85} backZ={-2.56} leftX={-3.73} color="#58524C" />

      {/* Twin Brushed-Bronze Elevator Portals (`x = -1.28` and `x = 1.28`, `z = -2.50`) */}
      {([-1.28, 1.28] as const).map((ex, eIdx) => (
        <group key={`elev-${eIdx}`} position={[ex, 0, -2.50]}>
          <Box size={[1.48, 2.48, 0.16]} pos={[0, 1.24, 0]} color="#5C4E40" />
          <Box size={[0.64, 2.30, 0.08]} pos={[-0.33, 1.15, 0.05]} color="#7C7062" />
          <Box size={[0.64, 2.30, 0.08]} pos={[0.33, 1.15, 0.05]} color="#766A5C" />
          <Box size={[0.024, 2.30, 0.10]} pos={[0, 1.15, 0.05]} color="#3E362E" />
          {/* Vintage Brass Semicircular Floor Dial Pointer Above Portal */}
          <mesh position={[0, 2.66, 0.08]} layers={LAYER_FX}>
            <circleGeometry args={[0.22, 20, 0, Math.PI]} />
            <meshBasicMaterial color="#FFE2A4" transparent opacity={0.85} />
          </mesh>
          <group position={[0, 2.68, 0.09]} rotation={[0, 0, eIdx === 0 ? dialAngle : 0.65]}>
            <Box size={[0.016, 0.17, 0.01]} pos={[0, 0.08, 0]} color="#4E3828" />
          </group>
        </group>
      ))}

      {/* Central Call-Button Panel, Warm Brass Wall Sconces & Overtime Clock (22:15) */}
      <Box size={[0.16, 0.34, 0.05]} pos={[0, 1.18, -2.50]} color="#685A4A" />
      <mesh position={[0, 1.13, -2.47]} layers={LAYER_FX}>
        <circleGeometry args={[0.022, 10]} />
        <meshBasicMaterial color="#FFB86C" />
      </mesh>
      <OvertimeAnalogClock pos={[0, 2.74, -2.50]} radius={0.22} hourAngle={2.12} minuteAngle={-1.57} />

      {([-2.56, 0.0, 2.56] as const).map((sx, sIdx) => (
        <group key={`sconce-${sIdx}`} position={[sx, 2.06, -2.48]}>
          <Box size={[0.14, 0.28, 0.10]} pos={[0, 0, 0]} color="#5E4E3E" />
          <mesh position={[0, 0.06, 0.07]} layers={LAYER_FX}>
            <sphereGeometry args={[0.075, 12, 10]} />
            <meshBasicMaterial color="#FFEAB8" />
          </mesh>
          <pointLight position={[0, 0.05, 0.24]} color="#F8C882" intensity={2.1} distance={4.8} decay={1.8} />
        </group>
      ))}

      {/* Left Frosted Glass Office Entrance Door & Right City-View Window + Umbrella Stand */}
      <group position={[-3.70, 0, -0.95]} rotation={[0, Math.PI / 2, 0]}>
        <Box size={[1.46, 2.46, 0.14]} pos={[0, 1.23, 0]} color="#525C6C" />
        <mesh position={[0, 1.20, 0.08]} layers={LAYER_FX}>
          <planeGeometry args={[1.22, 2.22]} />
          <meshBasicMaterial color="#DCEAF8" transparent opacity={0.34} />
        </mesh>
      </group>
      <DetailedCityWindow pos={[3.70, 1.88, -1.15]} w={2.2} h={2.05} isNight={true} skyColor="#465C82" curtainColor="#666E80" />
      {/* Brass lobby ash/trash bin & umbrella stand by right wall */}
      <Cyl r={0.16} r2={0.16} h={0.62} pos={[2.95, 0.31, -2.18]} color="#685A4A" />
      <Cyl r={0.13} r2={0.11} h={0.48} pos={[-2.95, 0.24, -2.18]} color="#505866" />

      {/* Two Exhausted Background Commuters Waiting by Right Elevator Checking Empty Phones */}
      <OrganicStickman3D
        pos={[1.64, 0, -1.86]}
        rotY={-0.25}
        headColor="#9BA0A8"
        isBlank={true}
        pose={POSES.slumpTired}
        time={time + 0.8}
      />
      <SuitcaseProp pos={[1.88, 0.19, -1.82]} rot={[0, -0.2, 0]} color="#4E3C30" />
    </group>
  );
};
