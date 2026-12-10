// EP27 ACT III — "Cách giữ lửa và mở cửa ở tuổi trưởng thành" (Engine v2.7 — 100% NEW SETS)
// BadmintonNeighborhoodCourtSet (crowd), RainyAwningTwoStrangersCoffeeSet,
// PostcardMailboxLampSet, TrainCarriageWindowSeatsSet,
// BookshopCafeCourtyardSet (crowd), TwoChairsSmallHotpotTableSet.
// ZERO indoor potted plants, authentic gouache palette, 100% distance-locked crowd lanes!
import React, { useMemo } from "react";
import * as THREE from "three";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look } from "../engine/Stage";
import {
  GOUACHE,
  nostalgicDuskLook,
  rainyDuskStreetLook,
  lonelyNightRoomLook,
  chiaroscuroWallLook,
  melancholyAlleyLook,
} from "../engine/ling/moods";
import {
  RoomTrim,
  DrinkMugProp,
  StreetLampProp,
  ParkBenchProp,
  UrbanApartmentFacade,
  OverheadWires,
  PainterlyTree,
  SpeechRibbon3D,
  ProceduralNPC,
} from "../engine/ling/decor3d";
import { OrganicStickman3D } from "../engine/ling/OrganicStickman3D";
import { FACES } from "../engine/ling/faceRig";
import { POSES, addTalkGesture } from "../engine/ling/poseRig";

export const badmintonHallLook: Look = {
  ...nostalgicDuskLook,
  fog: "#383A38",
  fogNear: 9,
  fogFar: 34,
  sun: { pos: [0, 9, 4], color: "#F4D69E", intensity: 1.45, shadow: 20 },
  hemi: { sky: "#989E96", ground: "#3A322A", intensity: 0.54 },
  ambient: 0.13,
  exposure: 0.95,
  bloom: 0.48,
  aperture: 0.26,
};

export const rainyAwningLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#242C3A",
  fogNear: 6,
  fogFar: 28,
  sun: { pos: [-3, 6, 4], color: "#F6CA8C", intensity: 1.32, shadow: 18 },
  ambient: 0.12,
  exposure: 0.95,
  bloom: 0.56,
  aperture: 0.30,
};

export const mailboxLampLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#222938",
  fogNear: 6,
  fogFar: 28,
  exposure: 0.94,
  bloom: 0.56,
  aperture: 0.28,
};

export const trainCarriageLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#1E2430",
  sun: { pos: [-2, 5, 3], color: "#F4CA8C", intensity: 1.25, shadow: 14 },
  ambient: 0.13,
  exposure: 0.95,
  bloom: 0.50,
  aperture: 0.30,
};

export const bookCourtyardLook: Look = {
  ...melancholyAlleyLook,
  fog: "#4E4A48",
  fogNear: 7,
  fogFar: 32,
  sun: { pos: [-4, 7, -6], color: "#F4CE92", intensity: 1.50, shadow: 20 },
  hemi: { sky: "#9E968E", ground: "#38322E", intensity: 0.54 },
  ambient: 0.13,
  exposure: 0.95,
  bloom: 0.52,
  aperture: 0.26,
};

export const smallHotpotLook: Look = {
  ...chiaroscuroWallLook,
  fog: "#2C2220",
  sun: { pos: [0, 5, 3], color: "#FFD092", intensity: 1.32, shadow: 14 },
  ambient: 0.13,
  exposure: 0.95,
  bloom: 0.54,
  aperture: 0.32,
};

/** Tuesday Night Neighborhood Badminton Hall (CROWD #6 — 8 players rallying on 2 background courts + bench buddy) */
export const BadmintonNeighborhoodCourtSet: React.FC<{ time: number }> = ({ time }) => {
  const shuttleT = (time * 0.95) % 1;
  const shuttleZ = -5.8 + Math.sin(shuttleT * Math.PI * 2) * 1.6;
  const shuttleY = 1.65 + Math.abs(Math.cos(shuttleT * Math.PI * 2)) * 0.95;

  return (
    <group>
      {/* Warm maple gym floor + deep olive-slate gym walls */}
      <Box size={[22, 0.2, 18]} pos={[0, -0.1, -3]} color="#684E38" />
      <Box size={[22, 6.4, 0.26]} pos={[0, 3.1, -9.8]} color="#3E4846" />
      {[-6.5, 0, 6.5].map((wx, i) => (
        <mesh key={i} position={[wx, 4.4, -9.64]} layers={LAYER_FX}>
          <planeGeometry args={[2.8, 1.4]} />
          <meshBasicMaterial color="#CFC6B0" toneMapped={false} />
        </mesh>
      ))}

      {/* 2 Background Badminton Courts with White Court Lines & Stretched Nets */}
      {[-3.4, 3.4].map((cx, c) => (
        <group key={c} position={[cx, 0, -5.8]}>
          <mesh position={[0, 0.014, 0]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
            <planeGeometry args={[3.8, 6.4]} />
            <meshBasicMaterial color="#586A5E" />
          </mesh>
          {/* Net posts & mesh */}
          <Cyl r={0.025} r2={0.025} h={1.55} pos={[-1.95, 0.78, 0]} color="#26282E" />
          <Cyl r={0.025} r2={0.025} h={1.55} pos={[1.95, 0.78, 0]} color="#26282E" />
          <Box size={[3.9, 0.04, 0.03]} pos={[0, 1.52, 0]} color="#EAE4D6" />
          <mesh position={[0, 1.18, 0]} layers={LAYER_FX}>
            <planeGeometry args={[3.88, 0.68]} />
            <meshBasicMaterial color="#D8D2C4" transparent opacity={0.28} side={THREE.DoubleSide} />
          </mesh>
          {/* 4 Doubles Players per court */}
          {[
            [-0.85, -1.85, 0],
            [0.85, -2.15, 0],
            [-0.75, 1.85, Math.PI],
            [0.88, 2.05, Math.PI],
          ].map(([px, pz, pr], p) => (
            <OrganicStickman3D
              key={p}
              pos={[px, 0, pz]}
              rotY={pr}
              isBack={pr > 1.5}
              isBlank={(c + p) % 2 === 1}
              headColor={(c + p) % 2 === 1 ? "#969CA6" : "#EAE2D4"}
              face={FACES.happyArc}
              pose={addTalkGesture(POSES.wakeStretch, time * 1.8 + p + c, 0.55)}
              time={time + p * 0.3}
            />
          ))}
        </group>
      ))}
      {/* Flying shuttlecock */}
      <mesh position={[-3.4, shuttleY, shuttleZ]} layers={LAYER_FX}>
        <sphereGeometry args={[0.055, 8, 8]} />
        <meshBasicMaterial color="#F7F3EA" toneMapped={false} />
      </mesh>

      {/* Foreground wooden court bench (top y=0.45) + gym bag + water bottles + friendly regular sitting beside hero */}
      <Box size={[2.35, 0.06, 0.46]} pos={[0, 0.44, -0.55]} color="#5A4230" />
      <Box size={[0.12, 0.44, 0.42]} pos={[-0.95, 0.22, -0.55]} color="#382A20" />
      <Box size={[0.12, 0.44, 0.42]} pos={[0.95, 0.22, -0.55]} color="#382A20" />
      <Box size={[0.48, 0.28, 0.28]} pos={[-1.45, 0.14, -0.45]} color={GOUACHE.slateBlue} />
      <Cyl r={0.045} r2={0.045} h={0.20} pos={[0.88, 0.56, -0.52]} color="#7C98AC" />

      {/* Friendly badminton regular seated on right of bench (y=0.11) chatting warmly */}
      <OrganicStickman3D
        pos={[0.42, 0.11, -0.55]}
        rotY={-0.28}
        hat="cap"
        face={FACES.warmSmile}
        pose={addTalkGesture(POSES.sitBench, time * 1.4, 0.85)}
        time={time + 0.5}
        headColor="#EFE8DA"
        blinkSeed={2851}
      />
      <pointLight position={[0, 4.4, -1.2]} color="#FFE2AA" intensity={2.8} distance={10} decay={1.6} />
    </group>
  );
};

/** Dusk Rainy Corner Coffee Kiosk Awning — Two People Sheltering Together & Dropping Their Guard */
export const RainyAwningTwoStrangersCoffeeSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    <Box size={[18, 0.2, 14]} pos={[0, -0.1, -1]} color="#2E333C" />
    {/* Wet sidewalk slab */}
    <Box size={[10, 0.12, 3.6]} pos={[0, 0.04, -1.4]} color="#484C54" />
    <UrbanApartmentFacade pos={[0, 3.8, -3.15]} rotY={0} width={16} height={7.8} seed={2861} isNight floors={4} cols={6} />

    {/* Warm glowing take-away coffee window + striped terracotta awning */}
    <Box size={[2.55, 1.55, 0.22]} pos={[0, 1.65, -2.95]} color="#4E3A2C" />
    <mesh position={[0, 1.68, -2.82]} layers={LAYER_FX}>
      <planeGeometry args={[2.25, 1.28]} />
      <meshBasicMaterial color="#F2C884" toneMapped={false} />
    </mesh>
    <Box size={[2.65, 0.08, 0.38]} pos={[0, 0.96, -2.78]} color="#5C4432" />
    <Box size={[3.4, 0.08, 1.65]} pos={[0, 2.55, -2.15]} rot={[0.32, 0, 0]} color={GOUACHE.fadedBrick} />
    <pointLight position={[0, 2.15, -1.85]} color="#FFD696" intensity={2.6} distance={6.5} decay={1.7} />

    {/* Wet street puddle reflections */}
    {[[-1.8, 0.9], [1.6, 1.2]].map(([px, pz], i) => (
      <mesh key={i} position={[px, 0.014, pz]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <circleGeometry args={[0.75, 20]} />
        <meshBasicMaterial color="#9AB2CC" transparent opacity={0.18} />
      </mesh>
    ))}

    {/* Fellow rain-shelterer standing beside hero at y=0.10 (sidewalk top, true standing pose!) listening empathetically */}
    <OrganicStickman3D
      pos={[0.58, 0.10, -1.55]}
      rotY={-0.38}
      hasGlasses
      face={{ ...FACES.warmSmile, mouthSmile: 0.45 }}
      pose={addTalkGesture(POSES.hesitateHand, time * 1.1, 0.45)}
      time={time + 0.6}
      headColor="#EFE8DA"
      blinkSeed={2865}
    />
    <SpeechRibbon3D from={[-0.32, 1.42, -1.55]} to={[0.38, 1.42, -1.55]} time={time} amp={0.04} />
  </group>
);

/** Evening Streetlamp & Vintage Postbox Corner — Sending an Unpolished "Just Remembered You" Message */
export const PostcardMailboxLampSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    <Box size={[18, 0.2, 16]} pos={[0, -0.1, -2]} color="#323640" />
    <Box size={[18, 0.12, 3.4]} pos={[0, 0.04, -1.6]} color="#4A4E56" />
    <UrbanApartmentFacade pos={[0, 3.8, -5.2]} rotY={0} width={18} height={7.8} seed={2871} isNight floors={4} cols={6} />
    <OverheadWires y={4.5} spanX={13} zPositions={[-1.8, -4.4]} sag={0.32} />
    <PainterlyTree pos={[-3.2, 0.1, -2.4]} seed={2872} mood="night" scale={1.15} time={time} />
    <StreetLampProp pos={[1.55, 0.10, -1.65]} />
    {/* Wooden park bench on sidewalk (y=0.10) under streetlamp so seated hero at y=0.20 sits naturally! */}
    <ParkBenchProp pos={[0.32, 0.10, -1.50]} rotY={-0.14} seed={2715} />

    {/* Vintage crimson-ochre cylindrical postbox */}
    <group position={[-1.15, 0.10, -1.55]}>
      <Cyl r={0.22} r2={0.24} h={1.08} pos={[0, 0.54, 0]} color={GOUACHE.fadedBrick} />
      <mesh position={[0, 1.08, 0]}>
        <sphereGeometry args={[0.23, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.5]} />
        <meshStandardMaterial color={GOUACHE.fadedBrick} />
      </mesh>
      <Box size={[0.24, 0.05, 0.06]} pos={[0, 0.86, 0.21]} color="#1E1E22" />
    </group>
    {/* Delicate luminous message ribbon rising from hero's phone toward a warm distant apartment window */}
    <SpeechRibbon3D from={[0.32, 1.05, -1.25]} to={[-1.85, 3.35, -4.85]} time={time} amp={0.07} />
  </group>
);

/** Evening Train Carriage Window Booth — Streaming City Lights Outside & Peaceful Empty Opposite Seat */
export const TrainCarriageWindowSeatsSet: React.FC<{ time: number }> = ({ time }) => {
  const streaks = useMemo(
    () =>
      Array.from({ length: 14 }).map((_, i) => ({
        y: 1.45 + (i % 4) * 0.28,
        w: 0.65 + (i % 3) * 0.45,
        sp: 4.5 + (i % 4) * 1.1,
        off: i * 1.9,
        c: i % 3 === 0 ? "#9EB8D8" : "#F2CA86",
      })),
    [],
  );

  return (
    <group>
      {/* Carriage floor, wood-paneled wall & panoramic night window */}
      <Box size={[9, 0.2, 6]} pos={[0, -0.1, 0]} color="#3A312A" />
      <Box size={[9, 1.05, 0.22]} pos={[0, 0.52, -1.75]} color="#543E2E" />
      <Box size={[9, 1.25, 0.22]} pos={[0, 3.35, -1.75]} color="#543E2E" />
      {[-3.2, -0.95, 1.35, 3.6].map((wx, i) => (
        <Box key={i} size={[0.18, 2.2, 0.24]} pos={[wx, 1.85, -1.75]} color="#463224" />
      ))}
      {/* Night sky backdrop + streaming passing city lights outside window */}
      <mesh position={[0, 2.1, -3.4]} layers={LAYER_FX}>
        <planeGeometry args={[18, 6]} />
        <meshBasicMaterial color="#182030" />
      </mesh>
      {streaks.map((s, i) => {
        const x = 8 - (((time * s.sp + s.off) % 16 + 16) % 16);
        return (
          <mesh key={i} position={[x, s.y, -2.55]} layers={LAYER_FX}>
            <planeGeometry args={[s.w, 0.07]} />
            <meshBasicMaterial color={s.c} transparent opacity={0.72} toneMapped={false} />
          </mesh>
        );
      })}

      {/* Overhead brass luggage rack + canvas travel bag */}
      <Box size={[7.6, 0.04, 0.42]} pos={[0, 2.78, -1.42]} color="#8C7246" />
      <Box size={[0.68, 0.28, 0.34]} pos={[-0.55, 2.94, -1.42]} color={GOUACHE.dustySage} />

      {/* Two facing upholstered train seats (compact w=0.48 at x=-0.92 -> maxX=-0.68 so seated hero shins at x=-0.59 clear cleanly!) */}
      {/* Left booth (hero sits here facing right toward empty opposite seat) */}
      <Box size={[0.48, 0.44, 1.25]} pos={[-0.92, 0.22, -0.95]} color="#4A5D70" />
      <Box size={[0.16, 0.72, 1.25]} pos={[-1.14, 0.76, -0.95]} color="#425364" />
      {/* Right booth (empty opposite seat — friend got off at an earlier station) */}
      <Box size={[0.48, 0.44, 1.25]} pos={[1.28, 0.22, -0.95]} color="#4A5D70" />
      <Box size={[0.16, 0.72, 1.25]} pos={[1.50, 0.76, -0.95]} color="#425364" />
      {/* Small shared window ledge table + 1 warm tea can */}
      <Box size={[0.62, 0.05, 0.48]} pos={[0.18, 0.68, -1.35]} color="#644A36" />
      <Cyl r={0.042} r2={0.042} h={0.13} pos={[0.04, 0.76, -1.32]} color={GOUACHE.mutedOchre} />
      <pointLight position={[0.18, 2.45, -0.65]} color="#FFD89A" intensity={1.65} distance={5.2} decay={1.8} />
    </group>
  );
};

/** Weekend Book-Café Courtyard (CROWD #7 — readers at wooden tables + 6 strollers on 28m lanes + waving friend) */
export const BookshopCafeCourtyardSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    <Box size={[24, 0.2, 20]} pos={[0, -0.1, -3]} color="#4A443E" />
    <UrbanApartmentFacade pos={[0, 3.8, -10.8]} rotY={0} width={22} height={8.0} seed={2881} floors={4} cols={7} />
    <PainterlyTree pos={[-4.6, 0, -4.2]} seed={2882} mood="dusk" scale={1.18} time={time} />
    <PainterlyTree pos={[4.8, 0, -5.0]} seed={2883} mood="autumn" scale={1.15} time={time} />

    {/* Overhead courtyard string lights */}
    {Array.from({ length: 14 }).map((_, i) => (
      <mesh key={i} position={[-5.2 + i * 0.8, 3.35 - Math.sin((i / 13) * Math.PI) * 0.3, -2.5]} layers={LAYER_FX}>
        <sphereGeometry args={[0.06, 8, 6]} />
        <meshBasicMaterial color="#FFE0A4" toneMapped={false} />
      </mesh>
    ))}
    <pointLight position={[0, 3.2, -1.5]} color="#FFD898" intensity={2.6} distance={8.5} decay={1.6} />

    {/* Background courtyard tables with quiet readers (16cm table clearance!) */}
    {[[-3.0, -2.4], [2.9, -2.8], [-1.8, -5.2]].map(([tx, tz], i) => (
      <group key={i} position={[tx, 0, tz]}>
        <Cyl r={0.40} r2={0.40} h={0.05} pos={[0, 0.74, 0]} color="#5E4634" />
        <Cyl r={0.04} r2={0.05} h={0.74} pos={[0, 0.37, 0]} color="#2A2420" />
        <Cyl r={0.19} r2={0.19} h={0.05} pos={[-0.56, 0.45, 0]} color="#4A3628" />
        <ProceduralNPC pos={[-0.56, 0.11, 0]} rotY={Math.PI / 2} seed={2885 + i} mode="sit" isBlank={i === 2} time={time + i * 0.4} />
      </group>
    ))}

    {/* Foreground-right open table where one genuine friend sits & waves gently! */}
    <group position={[0.95, 0, -0.45]}>
      <Cyl r={0.40} r2={0.40} h={0.05} pos={[0, 0.74, 0]} color="#644A36" />
      <Cyl r={0.04} r2={0.05} h={0.74} pos={[0, 0.37, 0]} color="#2A2420" />
      <DrinkMugProp pos={[-0.14, 0.77, 0.05]} seed={2890} steam time={time} />
      <DrinkMugProp pos={[0.16, 0.77, -0.04]} seed={2891} steam time={time} />
      <Cyl r={0.20} r2={0.20} h={0.05} pos={[0.58, 0.45, 0]} color="#4E3A2C" />
      <OrganicStickman3D
        pos={[0.58, 0.11, 0]}
        rotY={-0.65}
        face={FACES.warmSmile}
        pose={addTalkGesture(POSES.sitTable, time * 1.3, 0.85)}
        time={time + 0.3}
        headColor="#F0EAE0"
        blinkSeed={2892}
      />
    </group>

    {/* 6 background strollers on 28m off-screen-wrapped lanes */}
    {Array.from({ length: 6 }).map((_, i) => {
      const right = i % 2 === 0;
      const z = -6.6 - (i % 3) * 0.65;
      const lane: [[number, number, number], [number, number, number]] = right
        ? [[-14, 0, z], [14, 0, z]]
        : [[14, 0, z], [-14, 0, z]];
      return <ProceduralNPC key={`bc-${i}`} lane={lane} speed={0.66} seed={2895 + i} isBlank time={time} />;
    })}
  </group>
);

/** Cozy Late-Night Corner Table For Just Two Friends — Steaming Clay Hotpot & Comfortable Silence */
export const TwoChairsSmallHotpotTableSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    <Box size={[9, 0.2, 8]} pos={[0, -0.1, 0]} color="#362A22" />
    <Box size={[9, 4.6, 0.2]} pos={[0, 2.2, -2.2]} color="#4C3E34" />
    <RoomTrim w={8.8} d={7.8} h={4.3} backZ={-2.2} color="#28201B" />

    {/* Wooden menu slats & hanging coats on wall hooks (zero indoor plants!) */}
    {[-1.55, -1.15, -0.75, -0.35].map((mx, i) => (
      <Box key={i} size={[0.24, 0.78, 0.03]} pos={[mx, 2.35, -2.07]} color="#D8CCB4" />
    ))}
    <Box size={[0.42, 0.92, 0.14]} pos={[1.85, 1.65, -2.02]} color={GOUACHE.slateBlue} />
    <Box size={[0.38, 0.86, 0.14]} pos={[2.35, 1.62, -2.02]} color={GOUACHE.mutedOchre} />

    {/* Warm hanging paper lantern */}
    <Cyl r={0.012} r2={0.012} h={1.1} pos={[0, 3.3, -0.85]} color="#1E1C1A" />
    <mesh position={[0, 2.65, -0.85]} scale={[1, 1.18, 1]} layers={LAYER_FX}>
      <sphereGeometry args={[0.22, 16, 12]} />
      <meshBasicMaterial color="#FFDA9B" toneMapped={false} />
    </mesh>
    <pointLight position={[0, 2.35, -0.75]} color="#FFD28E" intensity={2.2} distance={5.8} decay={1.8} />

    {/* Small worn wooden table (w=1.16 -> x ∈ [-0.58, +0.58]; both friends at ±0.76 = 18cm clear!) + bubbling clay pot */}
    <Box size={[1.16, 0.07, 0.76]} pos={[0, 0.74, -0.85]} color="#644834" />
    {[[-0.50, -0.31], [0.50, -0.31], [-0.50, 0.31], [0.50, 0.31]].map(([lx, lz], i) => (
      <Box key={i} size={[0.07, 0.74, 0.07]} pos={[lx, 0.37, -0.85 + lz]} color="#3A2A1E" />
    ))}
    <Cyl r={0.20} r2={0.16} h={0.14} pos={[0, 0.84, -0.85]} color="#7C4838" />
    {[-0.36, 0.36].map((bx, i) => (
      <Cyl key={i} r={0.08} r2={0.055} h={0.07} pos={[bx, 0.81, -0.82]} color="#EAE2D2" />
    ))}
    {[0, 1, 2].map((k) => {
      const p = (time * 0.52 + k * 0.33) % 1;
      return (
        <mesh key={k} position={[Math.sin(p * 5 + k) * 0.05, 0.96 + p * 0.45, -0.85]} layers={LAYER_FX}>
          <circleGeometry args={[0.05 + p * 0.05, 12]} />
          <meshBasicMaterial color="#FFF8EC" transparent opacity={(1 - p) * 0.28} depthWrite={false} />
        </mesh>
      );
    })}

    {/* Two backless wooden stools on left & right (y=0.45) + True Friend seated on right */}
    <Cyl r={0.20} r2={0.20} h={0.05} pos={[-0.78, 0.45, -0.85]} color="#4E3828" />
    <Cyl r={0.04} r2={0.05} h={0.45} pos={[-0.78, 0.225, -0.85]} color="#2A201A" />
    <Cyl r={0.20} r2={0.20} h={0.05} pos={[0.78, 0.45, -0.85]} color="#4E3828" />
    <Cyl r={0.04} r2={0.05} h={0.45} pos={[0.78, 0.225, -0.85]} color="#2A201A" />
    <OrganicStickman3D
      pos={[0.78, 0.11, -0.85]}
      rotY={-0.65}
      hasGlasses
      face={FACES.warmSmile}
      pose={addTalkGesture(POSES.sitTable, time * 1.2 + 0.8, 0.7)}
      time={time + 0.4}
      headColor="#EFE8DA"
      blinkSeed={2899}
    />
  </group>
);
