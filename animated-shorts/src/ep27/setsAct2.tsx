// EP27 ACT II — "Bốn bức tường vô hình ngăn người lớn xích lại gần nhau" (Engine v2.8 — 100% PURE VISUAL, ZERO TEXT PROPS!)
// CalendarTetrisWallSet (pure visual stone-clockwork-briefcase wall), PorcupineShellsPlazaSet (crowd),
// DivergingEscalatorsAtriumSet (crowd — pure architectural portals), LowBatterySofaCancelTextSet (pure visual).
import React, { useMemo } from "react";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look } from "../engine/Stage";
import {
  GOUACHE,
  chiaroscuroWallLook,
  rainyDuskStreetLook,
  mutedOfficeLook,
  lonelyNightRoomLook,
} from "../engine/ling/moods";
import {
  RoomTrim,
  StuffedBookshelf,
  DrinkMugProp,
  UrbanApartmentFacade,
  PainterlyTree,
} from "../engine/ling/decor3d";
import { OrganicStickman3D } from "../engine/ling/OrganicStickman3D";
import { FACES } from "../engine/ling/faceRig";
import { POSES, crowdLaneState } from "../engine/ling/poseRig";

export const calendarWallLook: Look = {
  ...chiaroscuroWallLook,
  fog: "#2C303A",
  fogNear: 7,
  fogFar: 28,
  sun: { pos: [-3, 7, 4], color: "#F2CE94", intensity: 1.45, shadow: 18 },
  hemi: { sky: "#88909E", ground: "#2A2826", intensity: 0.48 },
  ambient: 0.12,
  exposure: 0.94,
  bloom: 0.50,
  aperture: 0.26,
};

export const shellsPlazaLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#2A3240",
  fogNear: 8,
  fogFar: 34,
  sun: { pos: [3, 6, -8], color: "#EAC48A", intensity: 1.38, shadow: 20 },
  hemi: { sky: "#768294", ground: "#262830", intensity: 0.48 },
  ambient: 0.12,
  exposure: 0.94,
  bloom: 0.52,
  aperture: 0.26,
};

export const escalatorsAtriumLook: Look = {
  ...mutedOfficeLook,
  fog: "#343A44",
  fogNear: 9,
  fogFar: 36,
  sun: { pos: [0, 9, 4], color: "#EADAC0", intensity: 1.38, shadow: 22 },
  hemi: { sky: "#8C96A4", ground: "#2C2E34", intensity: 0.50 },
  ambient: 0.13,
  exposure: 0.94,
  bloom: 0.50,
  aperture: 0.24,
};

export const tiredSofaLook: Look = {
  ...lonelyNightRoomLook,
  exposure: 0.94,
  bloom: 0.46,
  aperture: 0.30,
};

/** Pure-Visual Sculptural Wall of Heavy Stone Blocks, Ticking Brass Clocks & Briefcases Separating Two Old Friends (ZERO text!) */
export const CalendarTetrisWallSet: React.FC<{ time: number }> = ({ time }) => {
  const stones = [
    { x: -0.82, y: 0.36, w: 1.18, h: 0.68, c: "#4A5260" },
    { x: 0.82, y: 0.36, w: 1.18, h: 0.68, c: "#584E48" },
    { x: -0.76, y: 1.08, w: 1.26, h: 0.68, c: "#545C6A" },
    { x: 0.84, y: 1.08, w: 1.12, h: 0.68, c: "#4E565E" },
    { x: -0.80, y: 1.80, w: 1.20, h: 0.68, c: "#484E5A" },
    { x: 0.80, y: 1.80, w: 1.20, h: 0.68, c: "#564A44" },
    { x: 0, y: 2.58, w: 2.84, h: 0.78, c: "#3E4654" },
  ];

  const clocks = [
    { x: -0.78, y: 1.08, r: 0.26, sp: 0.9 },
    { x: 0.82, y: 1.80, r: 0.24, sp: -1.3 },
    { x: 0, y: 2.58, r: 0.30, sp: 0.65 },
  ];

  return (
    <group>
      <Box size={[16, 0.2, 14]} pos={[0, -0.1, -1]} color="#2E323C" />
      <Box size={[16, 6.2, 0.24]} pos={[0, 3.0, -4.6]} color="#3A404E" />

      {/* Warm amber backlight shining through the narrow central crack between the two friends */}
      <mesh position={[0, 1.35, -1.25]} layers={LAYER_FX}>
        <planeGeometry args={[0.32, 2.25]} />
        <meshBasicMaterial color="#F2C886" transparent opacity={0.42} toneMapped={false} />
      </mesh>

      {/* Weathered masonry blocks + stacked briefcases & document bundles */}
      {stones.map((b, i) => (
        <Box key={i} size={[b.w, b.h, 0.68]} pos={[b.x, b.y, -0.85]} color={b.c} />
      ))}

      {/* 3 Embedded Analog Brass Clock Faces (ticking hands, ZERO words!) */}
      {clocks.map((ck, i) => (
        <group key={i} position={[ck.x, ck.y, -0.49]}>
          <Cyl r={ck.r + 0.03} r2={ck.r + 0.03} h={0.05} pos={[0, 0, 0]} rot={[Math.PI / 2, 0, 0]} color="#8C7246" />
          <Cyl r={ck.r} r2={ck.r} h={0.06} pos={[0, 0, 0.01]} rot={[Math.PI / 2, 0, 0]} color="#E6DEC8" />
          <Box size={[0.024, ck.r * 0.72, 0.02]} pos={[0, 0, 0.05]} rot={[0, 0, time * ck.sp + i]} color="#1E1E22" />
          <Box size={[0.02, ck.r * 0.50, 0.02]} pos={[0, 0, 0.055]} rot={[0, 0, time * ck.sp * 0.2 + i * 2]} color="#6E3A32" />
        </group>
      ))}

      {/* Heavy leather briefcases & stacked folders at base of the wall + 4-legged wooden bench under left seated hero! */}
      <Box size={[0.56, 0.06, 0.42]} pos={[-1.85, 0.44, -0.47]} rot={[0, 0.45, 0]} color="#5A4232" />
      <Box size={[0.05, 0.42, 0.05]} pos={[-2.04, 0.21, -0.58]} color="#3E2D22" />
      <Box size={[0.05, 0.42, 0.05]} pos={[-1.66, 0.21, -0.36]} color="#3E2D22" />
      <Box size={[0.05, 0.42, 0.05]} pos={[-1.96, 0.21, -0.30]} color="#3E2D22" />
      <Box size={[0.05, 0.42, 0.05]} pos={[-1.74, 0.21, -0.64]} color="#3E2D22" />
      <Box size={[0.48, 0.34, 0.16]} pos={[-1.25, 0.17, -0.35]} rot={[0, 0.22, 0]} color="#5C4030" />
      <Box size={[0.46, 0.32, 0.16]} pos={[1.28, 0.16, -0.38]} rot={[0, -0.18, 0]} color="#4E382A" />
      <Box size={[0.42, 0.12, 0.32]} pos={[-0.78, 2.22, -0.82]} rot={[0, 0.12, 0]} color={GOUACHE.agedCream} />
      <pointLight position={[0, 3.4, 0.8]} color="#FFE0AA" intensity={2.4} distance={7.5} decay={1.7} />
    </group>
  );
};

/** Dusk City Plaza Where Every Adult Walks Inside a Personal Boundary Ring (CROWD #4 — 12 walkers) */
export const PorcupineShellsPlazaSet: React.FC<{ time: number }> = ({ time }) => {
  const walkers = useMemo(
    () =>
      Array.from({ length: 12 }).map((_, i) => {
        const right = i % 2 === 0;
        const z = -5.5 + Math.floor(i / 2) * 1.35;
        const laneStart: [number, number, number] = right ? [-15, 0, z] : [15, 0, z];
        const laneEnd: [number, number, number] = right ? [15, 0, z] : [-15, 0, z];
        return { laneStart, laneEnd, seed: 2801 + i, blank: i % 3 !== 0 };
      }),
    [],
  );

  return (
    <group>
      <Box size={[30, 0.2, 22]} pos={[0, -0.1, -3]} color="#343A44" />
      {Array.from({ length: 11 }).map((_, i) => (
        <mesh key={i} position={[-10 + i * 2, 0.012, -3]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
          <planeGeometry args={[0.025, 22]} />
          <meshBasicMaterial color="#252A32" />
        </mesh>
      ))}
      <UrbanApartmentFacade pos={[0, 3.8, -11.5]} rotY={0} width={28} height={8.2} seed={2815} isNight floors={4} cols={9} />
      <PainterlyTree pos={[-5.6, 0, -6.8]} seed={2816} mood="night" scale={1.2} time={time} />
      <PainterlyTree pos={[5.8, 0, -7.2]} seed={2817} mood="dusk" scale={1.18} time={time} />

      {walkers.map((w, i) => {
        const st = crowdLaneState(w.laneStart, w.laneEnd, 0.68 + (i % 3) * 0.06, time, w.seed);
        return (
          <group key={i}>
            <OrganicStickman3D
              pos={st.pos}
              rotY={st.rotY}
              isBlank={w.blank}
              headColor={w.blank ? "#969CA6" : "#EAE2D4"}
              face={FACES.deadpan}
              pose={st.pose}
              time={time + i * 0.25}
              blinkSeed={w.seed}
            />
            <mesh position={[st.pos[0], 0.024, st.pos[2]]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
              <ringGeometry args={[0.62, 0.67, 28]} />
              <meshBasicMaterial color="#9EB8D4" transparent opacity={0.42} />
            </mesh>
            <mesh position={[st.pos[0], 0.78, st.pos[2]]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.58, 0.012, 8, 24]} />
              <meshStandardMaterial color="#7C8FA6" />
            </mesh>
          </group>
        );
      })}
    </group>
  );
};

/** Multi-Level Atrium With 3 Diverging Escalators Leading Into 3 Distinct Illuminated Portals (ZERO text signs!) */
export const DivergingEscalatorsAtriumSet: React.FC<{ time: number }> = ({ time }) => {
  const ramps = [
    { x0: -2.6, x1: -4.4, z0: -1.4, z1: -7.6, y1: 3.1, yaw: 0.28, glow: "#F2C47E" },
    { x0: 0.0, x1: 0.0, z0: -1.6, z1: -8.0, y1: 3.3, yaw: 0.0, glow: "#9AB6D6" },
    { x0: 2.6, x1: 4.4, z0: -1.4, z1: -7.6, y1: 3.1, yaw: -0.28, glow: "#D8A682" },
  ];

  return (
    <group>
      <Box size={[24, 0.2, 20]} pos={[0, -0.1, -3]} color="#42464E" />
      <Box size={[24, 7.6, 0.3]} pos={[0, 3.7, -9.4]} color="#3E444E" />
      <Box size={[20, 0.28, 2.4]} pos={[0, 3.15, -8.2]} color="#5A5E68" />

      {ramps.map((rm, rIdx) => {
        const dx = rm.x1 - rm.x0;
        const dz = rm.z1 - rm.z0;
        const horiz = Math.hypot(dx, dz);
        const len = Math.hypot(horiz, rm.y1);
        const pitch = Math.atan2(rm.y1, horiz);
        const mx = (rm.x0 + rm.x1) * 0.5;
        const mz = (rm.z0 + rm.z1) * 0.5;
        return (
          <group key={rIdx}>
            <group position={[mx, rm.y1 * 0.5 - 0.12, mz]} rotation={[pitch, rm.yaw, 0]}>
              <Box size={[1.18, 0.28, len]} pos={[0, 0, 0]} color="#343A42" />
              <Box size={[0.08, 0.72, len]} pos={[-0.56, 0.42, 0]} color="#68727E" />
              <Box size={[0.08, 0.72, len]} pos={[0.56, 0.42, 0]} color="#68727E" />
            </group>
            {/* Pure architectural glowing doorway portal at top of each escalator (warm home vs cool office vs distant arch) */}
            <group position={[rm.x1 * 0.92, 4.35, -9.18]}>
              <Box size={[1.65, 2.15, 0.18]} pos={[0, 0, 0]} color="#2A3038" />
              <mesh position={[0, 0, 0.10]} layers={LAYER_FX}>
                <planeGeometry args={[1.38, 1.92]} />
                <meshBasicMaterial color={rm.glow} toneMapped={false} />
              </mesh>
            </group>
            {[0, 1, 2, 3].map((k) => {
              const f = (k * 0.25 + time * 0.085) % 1;
              const px = rm.x0 + dx * f;
              const py = rm.y1 * f;
              const pz = rm.z0 + dz * f;
              return (
                <OrganicStickman3D
                  key={k}
                  pos={[px, py, pz]}
                  rotY={Math.PI + rm.yaw}
                  isBack
                  isBlank={k % 2 === 1}
                  headColor={k % 2 === 1 ? "#989EA8" : "#EAE2D4"}
                  pose={POSES.idle}
                  time={time + k * 0.3}
                />
              );
            })}
          </group>
        );
      })}
      <pointLight position={[0, 5.2, -3.5]} color="#F6E2BA" intensity={2.8} distance={11} decay={1.5} />
    </group>
  );
};

/** Pure-Visual Sunday Night Sofa Exhaustion: Dropped Briefcase, Kicked-Off Shoes, Untouched Glowing Phone on Table (ZERO text cards!) */
export const LowBatterySofaCancelTextSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    <Box size={[10, 0.2, 8]} pos={[0, -0.1, 0]} color="#362E28" />
    <Box size={[10, 4.6, 0.2]} pos={[0, 2.2, -2.3]} color="#424958" />
    <RoomTrim w={9.8} d={7.8} h={4.3} backZ={-2.3} color="#26221E" />
    <StuffedBookshelf pos={[-2.65, 0, -1.92]} />

    {/* Framed muted gouache painting above sofa + warm floor lamp on right */}
    <Box size={[1.45, 0.85, 0.04]} pos={[0, 2.35, -2.16]} color="#5C4838" />
    <mesh position={[0, 2.35, -2.12]} layers={LAYER_FX}>
      <planeGeometry args={[1.32, 0.72]} />
      <meshBasicMaterial color="#7C8A98" />
    </mesh>
    <Cyl r={0.18} r2={0.22} h={0.04} pos={[2.25, 0.02, -1.45]} color="#3A3028" />
    <Cyl r={0.022} r2={0.022} h={1.68} pos={[2.25, 0.86, -1.45]} color="#7C6848" />
    <Cyl r={0.20} r2={0.28} h={0.34} pos={[2.25, 1.78, -1.45]} color="#DEC696" />
    <pointLight position={[2.05, 1.72, -1.25]} color="#FFD698" intensity={1.32} distance={4.8} decay={1.9} />

    {/* Cozy 2-seater fabric sofa (compact d=0.66 at z=-1.20 -> maxZ=-0.87 so seated hero shins at z=-0.76 hang cleanly in front!) */}
    <group position={[-0.25, 0, -1.20]}>
      <Box size={[2.35, 0.44, 0.66]} pos={[0, 0.22, 0]} color="#526072" />
      <Box size={[2.35, 0.58, 0.18]} pos={[0, 0.68, -0.26]} color="#4A5768" />
      <Box size={[0.20, 0.56, 0.66]} pos={[-1.12, 0.48, 0]} color="#4A5768" />
      <Box size={[0.20, 0.56, 0.66]} pos={[1.12, 0.48, 0]} color="#4A5768" />
      <Box size={[0.62, 0.08, 0.60]} pos={[0.68, 0.47, 0.02]} color={GOUACHE.mutedOchre} />
    </group>

    {/* Dropped work briefcase & kicked-off shoes showing sheer end-of-day exhaustion */}
    <Box size={[0.48, 0.34, 0.14]} pos={[1.22, 0.17, -0.68]} rot={[0, -0.35, 0.14]} color="#5A3E2E" />
    <Box size={[0.14, 0.07, 0.26]} pos={[-1.25, 0.035, 0.15]} rot={[0, 0.32, 0]} color="#2C2A2A" />
    <Box size={[0.14, 0.07, 0.26]} pos={[-0.98, 0.035, 0.24]} rot={[0, -0.18, 0]} color="#2C2A2A" />

    {/* Low wooden coffee table + mug + tiny face-up glowing smartphone pulsing softly */}
    <Box size={[1.35, 0.06, 0.62]} pos={[-0.15, 0.42, 0.12]} color="#5E4634" />
    <Box size={[0.06, 0.42, 0.06]} pos={[-0.72, 0.21, 0.12]} color="#382A20" />
    <Box size={[0.06, 0.42, 0.06]} pos={[0.42, 0.21, 0.12]} color="#382A20" />
    <DrinkMugProp pos={[-0.45, 0.45, 0.10]} seed={2831} time={time} />
    <Box size={[0.14, 0.02, 0.22]} pos={[0.16, 0.46, 0.12]} rot={[0, 0.22, 0]} color="#1E2430" />
    <mesh position={[0.16, 0.473, 0.12]} rotation={[-Math.PI / 2, 0, 0.22]} layers={LAYER_FX}>
      <planeGeometry args={[0.11, 0.18]} />
      <meshBasicMaterial color="#9EC2EA" toneMapped={false} />
    </mesh>
    <pointLight position={[0.16, 0.62, 0.12]} color="#8EB4E0" intensity={0.35 + Math.sin(time * 2.5) * 0.06} distance={1.5} decay={2} />
  </group>
);
