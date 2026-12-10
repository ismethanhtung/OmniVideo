// EP27 ACT I — "Danh bạ dài thêm, nhưng người dám gọi lúc 2 giờ sáng lại vơi dần" (Engine v2.7 — 100% NEW SETS)
// OfficeElevatorPoliteSilenceSet (crowd), NetworkingCocktailRooftopSet (crowd),
// ChildhoodSchoolgatePopsicleSet, PhoneContactsScrollBedroomSet, SupermarketSingleBasketCheckoutSet (crowd).
// ZERO indoor potted plants, authentic gouache palette, 100% distance-locked crowd lanes!
import React, { useEffect, useMemo } from "react";
import * as THREE from "three";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look } from "../engine/Stage";
import {
  GOUACHE,
  mutedOfficeLook,
  nostalgicDuskLook,
  lonelyNightRoomLook,
  melancholyAlleyLook,
} from "../engine/ling/moods";
import {
  RoomTrim,
  DetailedCityWindow,
  LivedInBed,
  WardrobeCabinet,
  WallPosterCluster,
  UrbanApartmentFacade,
  OverheadWires,
  PainterlyTree,
  SpeechRibbon3D,
  ProceduralNPC,
} from "../engine/ling/decor3d";
import { OrganicStickman3D } from "../engine/ling/OrganicStickman3D";
import { FACES } from "../engine/ling/faceRig";
import { POSES, addTalkGesture } from "../engine/ling/poseRig";

export const elevatorLobbyLook: Look = {
  ...mutedOfficeLook,
  fog: "#363A42",
  fogNear: 8,
  fogFar: 32,
  sun: { pos: [2, 8, 4], color: "#EAD8B8", intensity: 1.32, shadow: 20 },
  hemi: { sky: "#868E9C", ground: "#2C2A28", intensity: 0.50 },
  ambient: 0.13,
  exposure: 0.94,
  bloom: 0.48,
  aperture: 0.26,
};

export const cocktailRooftopLook: Look = {
  ...nostalgicDuskLook,
  fog: "#262836",
  fogNear: 8,
  fogFar: 34,
  sun: { pos: [-4, 6, 3], color: "#F6CB8E", intensity: 1.32, shadow: 18 },
  hemi: { sky: "#6E7288", ground: "#282428", intensity: 0.48 },
  ambient: 0.12,
  exposure: 0.95,
  bloom: 0.56,
  aperture: 0.28,
};

export const childhoodGateLook: Look = {
  ...melancholyAlleyLook,
  fog: "#8C7A66",
  fogNear: 7,
  fogFar: 30,
  sun: { pos: [-5, 6, -8], color: "#F6CE92", intensity: 1.65, shadow: 20 },
  hemi: { sky: "#C2AC92", ground: "#463C32", intensity: 0.56 },
  ambient: 0.13,
  exposure: 0.95,
  bloom: 0.54,
  aperture: 0.28,
};

export const contactsBedroomLook: Look = {
  ...lonelyNightRoomLook,
  exposure: 0.94,
  bloom: 0.46,
  aperture: 0.30,
};

export const supermarketCheckoutLook: Look = {
  ...mutedOfficeLook,
  fog: "#343A40",
  fogNear: 8,
  fogFar: 32,
  sun: { pos: [0, 8, 4], color: "#F0DFC2", intensity: 1.38, shadow: 20 },
  hemi: { sky: "#8E969E", ground: "#2E2E30", intensity: 0.52 },
  ambient: 0.13,
  exposure: 0.95,
  bloom: 0.48,
  aperture: 0.26,
};

/** Evening Office Lobby & Open Brass-Framed Elevator (CROWD #1 — 6 silent riders inside + 6 lobby walkers) */
export const OfficeElevatorPoliteSilenceSet: React.FC<{ time: number }> = ({ time }) => {
  const riders = useMemo(
    () => [
      { x: -0.68, z: -2.95, blank: true },
      { x: 0.0, z: -3.05, blank: false },
      { x: 0.68, z: -2.92, blank: true },
      { x: -0.45, z: -2.35, blank: false },
      { x: 0.52, z: -2.38, blank: true },
    ],
    [],
  );

  return (
    <group>
      {/* Polished dark terrazzo lobby floor + travertine stone wall */}
      <Box size={[26, 0.2, 16]} pos={[0, -0.1, -1]} color="#383634" />
      <Box size={[10.2, 6.2, 0.28]} pos={[-6.3, 3.0, -1.9]} color="#524D46" />
      <Box size={[10.2, 6.2, 0.28]} pos={[6.3, 3.0, -1.9]} color="#524D46" />
      <Box size={[4.8, 2.8, 0.28]} pos={[0, 4.7, -1.9]} color="#524D46" />

      {/* Open Brass-Framed Elevator Cabin recessed at z=-2.65 (3 open walls + ceiling so interior riders are 100% visible!) */}
      <group position={[0, 0, -2.65]}>
        {/* Back & side cabin walls (OPEN front!) */}
        <Box size={[2.46, 3.3, 0.12]} pos={[0, 1.65, -0.78]} color="#685442" />
        <Box size={[0.12, 3.3, 1.62]} pos={[-1.22, 1.65, 0]} color="#5C4A3A" />
        <Box size={[0.12, 3.3, 1.62]} pos={[1.22, 1.65, 0]} color="#5C4A3A" />
        <Box size={[2.46, 0.12, 1.62]} pos={[0, 3.28, 0]} color="#5C4A3A" />
        {/* Brass rear handrail */}
        <Box size={[2.2, 0.04, 0.04]} pos={[0, 0.95, -0.68]} color="#A88A52" />
        {/* Warm glowing elevator ceiling diffuser */}
        <mesh position={[0, 3.20, 0]} rotation={[Math.PI / 2, 0, 0]} layers={LAYER_FX}>
          <planeGeometry args={[2.1, 1.3]} />
          <meshBasicMaterial color="#FFE2AA" toneMapped={false} />
        </mesh>
        {/* Brass elevator portal frame */}
        <Box size={[0.16, 3.35, 0.22]} pos={[-1.24, 1.67, 0.78]} color="#9A7E4A" />
        <Box size={[0.16, 3.35, 0.22]} pos={[1.24, 1.67, 0.78]} color="#9A7E4A" />
        <Box size={[2.64, 0.16, 0.24]} pos={[0, 3.32, 0.78]} color="#9A7E4A" />
        {/* Digital floor indicator "01 ↓" above doorway */}
        <Box size={[0.68, 0.26, 0.08]} pos={[0, 3.65, 0.82]} color="#1C2026" />
        <mesh position={[0, 3.65, 0.87]} layers={LAYER_FX}>
          <planeGeometry args={[0.56, 0.16]} />
          <meshBasicMaterial color="#E8A458" toneMapped={false} />
        </mesh>
      </group>
      <pointLight position={[0, 2.85, -2.2]} color="#FFDCA0" intensity={2.8} distance={7.5} decay={1.7} />

      {/* Lobby directory board & wall sconces (no indoor plants!) */}
      {[-3.4, 3.4].map((sx, i) => (
        <group key={i} position={[sx, 2.35, -1.72]}>
          <Box size={[0.24, 0.46, 0.10]} pos={[0, 0, 0]} color="#8C7246" />
          <mesh position={[0, 0.06, 0.06]} layers={LAYER_FX}>
            <planeGeometry args={[0.16, 0.28]} />
            <meshBasicMaterial color="#FFE0A6" toneMapped={false} />
          </mesh>
        </group>
      ))}
      <Box size={[1.35, 1.85, 0.08]} pos={[-4.8, 1.85, -1.72]} color="#2A2E36" />

      {/* 5 colleagues standing quietly inside the open elevator cabin */}
      {riders.map((r, i) => (
        <OrganicStickman3D
          key={i}
          pos={[r.x, 0, r.z]}
          rotY={(i - 2) * 0.06}
          isBlank={r.blank}
          headColor={r.blank ? "#989EA8" : "#EAE2D4"}
          face={{ ...FACES.deadpan, lookY: -0.25 }}
          pose={POSES.idle}
          time={time + i * 0.4}
          blinkSeed={2701 + i}
        />
      ))}

      {/* 6 colleagues walking smoothly across 28m lobby lanes in foreground/midground */}
      {Array.from({ length: 6 }).map((_, i) => {
        const right = i % 2 === 0;
        const z = i < 4 ? -0.55 - (i % 2) * 0.38 : 1.55 + (i % 2) * 0.35;
        const lane: [[number, number, number], [number, number, number]] = right
          ? [[-14, 0, z], [14, 0, z]]
          : [[14, 0, z], [-14, 0, z]];
        return <ProceduralNPC key={`lw-${i}`} lane={lane} speed={0.72} seed={2710 + i} isBlank={i % 2 === 1} time={time} />;
      })}
    </group>
  );
};

/** Rooftop / Terrace Social Mixer (CROWD #2 — 10 guests chatting at cocktail bistro tables + SpeechRibbon3D) */
export const NetworkingCocktailRooftopSet: React.FC<{ time: number }> = ({ time }) => {
  const clusters = useMemo(
    () => [
      { tx: -3.2, tz: -1.6, a: [-3.75, -1.55, 1.35] as [number, number, number], b: [-2.65, -1.65, -1.35] as [number, number, number] },
      { tx: -0.8, tz: -2.8, a: [-1.35, -2.75, 1.25] as [number, number, number], b: [-0.25, -2.85, -1.25] as [number, number, number] },
      { tx: 1.8, tz: -3.1, a: [1.25, -3.05, 1.3] as [number, number, number], b: [2.35, -3.15, -1.3] as [number, number, number] },
      { tx: -2.2, tz: 0.4, a: [-2.75, 0.45, 1.2] as [number, number, number], b: [-1.65, 0.35, -1.2] as [number, number, number] },
    ],
    [],
  );

  return (
    <group>
      <Box size={[16, 0.25, 14]} pos={[0, -0.12, -1]} color="#3A3638" />
      {/* Iron terrace balustrade + distant sketched apartment night skyline */}
      <Box size={[16, 0.06, 0.08]} pos={[0, 1.02, -4.8]} color="#22242A" />
      {Array.from({ length: 33 }).map((_, i) => (
        <Cyl key={i} r={0.015} r2={0.015} h={1.0} pos={[-7.6 + i * 0.48, 0.5, -4.8]} color="#22242A" />
      ))}
      <UrbanApartmentFacade pos={[-9, 2.2, -14]} rotY={0.18} width={18} height={9.2} seed={2721} isNight floors={5} cols={6} />
      <UrbanApartmentFacade pos={[8.5, 2.2, -14.5]} rotY={-0.18} width={18} height={9.2} seed={2722} isNight floors={5} cols={6} />

      {/* Warm overhead string festoon bulbs */}
      {Array.from({ length: 18 }).map((_, i) => (
        <mesh key={i} position={[-6.4 + i * 0.76, 3.25 - Math.sin((i / 17) * Math.PI) * 0.35, -2.2 + (i % 2) * 0.9]} layers={LAYER_FX}>
          <sphereGeometry args={[0.065, 8, 6]} />
          <meshBasicMaterial color="#FFE0A4" toneMapped={false} />
        </mesh>
      ))}
      <pointLight position={[0, 3.1, -1.2]} color="#FFD898" intensity={2.8} distance={9} decay={1.6} />

      {/* 4 Chatting Cocktail Clusters with SpeechRibbon3D waves */}
      {clusters.map((cl, i) => (
        <group key={i}>
          <Cyl r={0.34} r2={0.34} h={0.04} pos={[cl.tx, 0.98, cl.tz]} color="#5A4638" />
          <Cyl r={0.035} r2={0.045} h={0.98} pos={[cl.tx, 0.49, cl.tz]} color="#26282E" />
          <Cyl r={0.045} r2={0.035} h={0.12} pos={[cl.tx - 0.12, 1.06, cl.tz]} color="#D8A85C" />
          <Cyl r={0.045} r2={0.035} h={0.12} pos={[cl.tx + 0.12, 1.06, cl.tz]} color="#D8A85C" />
          <OrganicStickman3D
            pos={[cl.a[0], 0, cl.a[1]]}
            rotY={cl.a[2]}
            isBlank={i % 2 === 1}
            bowtie={i === 0}
            headColor={i % 2 === 1 ? "#969CA6" : "#EAE2D4"}
            face={FACES.happyArc}
            pose={addTalkGesture(POSES.standElbowsOut, time * 1.5 + i, 0.95)}
            time={time + i * 0.3}
            blinkSeed={2730 + i * 2}
          />
          <OrganicStickman3D
            pos={[cl.b[0], 0, cl.b[1]]}
            rotY={cl.b[2]}
            isBlank={i > 1}
            ponytail={i === 1}
            headColor={i > 1 ? "#969CA6" : "#EFE7DA"}
            face={FACES.warmSmile}
            pose={addTalkGesture(POSES.idle, time * 1.3 + i, 0.8)}
            time={time + i * 0.5}
            blinkSeed={2731 + i * 2}
          />
          <SpeechRibbon3D from={[cl.a[0] + 0.18, 1.32, cl.a[1]]} to={[cl.b[0] - 0.18, 1.32, cl.b[1]]} time={time + i} amp={0.045} />
        </group>
      ))}

      {/* Hero's solitary bistro table on foreground-right with untouched glass & stack of name cards */}
      <Cyl r={0.36} r2={0.36} h={0.04} pos={[1.95, 0.98, -0.35]} color="#5A4638" />
      <Cyl r={0.035} r2={0.045} h={0.98} pos={[1.95, 0.49, -0.35]} color="#26282E" />
      <Cyl r={0.048} r2={0.038} h={0.13} pos={[1.82, 1.06, -0.32]} color="#D8A85C" />
      <Box size={[0.16, 0.03, 0.10]} pos={[2.08, 1.015, -0.30]} rot={[0, 0.25, 0]} color="#EAE3D2" />
    </group>
  );
};

/** Nostalgic Golden-Dusk Childhood School Gate: Stone Bench, 2 Leaning Bikes, 2 Kids Sharing Twin Popsicle */
export const ChildhoodSchoolgatePopsicleSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    <Box size={[18, 0.2, 16]} pos={[0, -0.1, -2]} color="#4E463E" />
    {/* Old warm brick neighborhood school wall & wrought-iron gate */}
    <Box size={[6.2, 2.5, 0.32]} pos={[-4.6, 1.25, -3.4]} color="#7C5244" />
    <Box size={[6.2, 2.5, 0.32]} pos={[4.6, 1.25, -3.4]} color="#7C5244" />
    {[-1.55, 1.55].map((px, i) => (
      <Box key={i} size={[0.48, 2.95, 0.48]} pos={[px, 1.48, -3.4]} color="#8C6252" />
    ))}
    {Array.from({ length: 13 }).map((_, i) => (
      <Cyl key={i} r={0.018} r2={0.018} h={2.45} pos={[-1.2 + i * 0.20, 1.24, -3.4]} color="#26282E" />
    ))}

    <PainterlyTree pos={[-3.4, 0, -2.5]} seed={2741} mood="autumn" scale={1.18} time={time} />
    <PainterlyTree pos={[3.8, 0, -4.2]} seed={2742} mood="dusk" scale={1.12} time={time} />
    <OverheadWires y={4.4} spanX={13} zPositions={[-1.5, -5.5]} sag={0.34} />

    {/* Two small kid bicycles leaning against right brick wall */}
    {[2.55, 3.45].map((bx, i) => (
      <group key={i} position={[bx, 0, -2.95]} rotation={[0.14, i * 0.18, 0]}>
        <mesh position={[-0.32, 0.32, 0]}>
          <torusGeometry args={[0.28, 0.022, 8, 20]} />
          <meshStandardMaterial color="#2A2C32" />
        </mesh>
        <mesh position={[0.32, 0.32, 0]}>
          <torusGeometry args={[0.28, 0.022, 8, 20]} />
          <meshStandardMaterial color="#2A2C32" />
        </mesh>
        <Box size={[0.68, 0.03, 0.03]} pos={[0, 0.48, 0]} rot={[0, 0, 0.12]} color={i === 0 ? GOUACHE.slateBlue : GOUACHE.fadedBrick} />
      </group>
    ))}

    {/* Stone curb bench (compact d=0.38 at z=-0.87 -> maxZ=-0.68 so kids' shins at z=-0.62 hang cleanly in front!) */}
    <Box size={[1.85, 0.08, 0.38]} pos={[-0.25, 0.36, -0.87]} color="#8C857A" />
    <Box size={[0.18, 0.34, 0.34]} pos={[-0.95, 0.17, -0.87]} color="#787268" />
    <Box size={[0.18, 0.34, 0.34]} pos={[0.45, 0.17, -0.87]} color="#787268" />

    {/* Kid 1 (young hero) & Kid 2 (childhood buddy with baseball cap) */}
    <OrganicStickman3D
      pos={[-0.62, 0.09, -0.85]}
      rotY={0.22}
      scale={0.78}
      face={FACES.happyArc}
      pose={addTalkGesture(POSES.sitBench, time * 1.4, 0.7)}
      time={time}
      headColor="#F4EFE4"
      blinkSeed={2745}
    />
    <OrganicStickman3D
      pos={[0.12, 0.09, -0.85]}
      rotY={-0.24}
      scale={0.78}
      hat="cap"
      face={FACES.gleeful}
      pose={addTalkGesture(POSES.sitBench, time * 1.5 + 1.1, 0.75)}
      time={time + 0.4}
      headColor="#EFE8DA"
      blinkSeed={2746}
    />
    {/* Two halves of orange twin popsicle in their hands */}
    <Box size={[0.055, 0.13, 0.035]} pos={[-0.46, 0.66, -0.58]} rot={[0, 0, -0.18]} color="#D88848" />
    <Box size={[0.055, 0.13, 0.035]} pos={[-0.04, 0.66, -0.58]} rot={[0, 0, 0.18]} color="#D88848" />
  </group>
);

/** 11:45 PM Pure-Visual Midnight Bedroom: Edge of Bed, Soft Phone Glow, Empty Desk Chair, City Window (ZERO text panels!) */
export const PhoneContactsScrollBedroomSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    <Box size={[10, 0.2, 8]} pos={[0, -0.1, 0]} color="#342C26" />
    <Box size={[10, 4.6, 0.2]} pos={[0, 2.2, -2.4]} color="#3F4756" />
    <Box size={[0.2, 4.6, 8]} pos={[-3.8, 2.2, 0]} color="#38404E" />
    <RoomTrim w={9.8} d={7.8} h={4.3} backZ={-2.4} leftX={-3.8} color="#26221E" />

    {/* LivedInBed flush against back wall (z=-1.44 -> frame maxZ=-0.63 so hero seated at z=-0.68 has 100% clear shins!) */}
    <LivedInBed pos={[-1.45, 0, -1.44]} seed={2751} />
    <DetailedCityWindow pos={[0.85, 2.25, -2.28]} isNight />
    <WardrobeCabinet pos={[2.75, 0, -1.78]} />
    <WallPosterCluster pos={[-1.55, 2.35, -2.26]} />

    {/* Small quiet study desk + empty stool under city window */}
    <Box size={[1.35, 0.06, 0.68]} pos={[0.85, 0.74, -1.85]} color="#5A4434" />
    <Box size={[0.06, 0.74, 0.06]} pos={[0.26, 0.37, -1.85]} color="#382A20" />
    <Box size={[0.06, 0.74, 0.06]} pos={[1.44, 0.37, -1.85]} color="#382A20" />
    <Cyl r={0.18} r2={0.18} h={0.05} pos={[0.85, 0.44, -1.35]} color="#4E3A2C" />
    <Cyl r={0.035} r2={0.04} h={0.44} pos={[0.85, 0.22, -1.35]} color="#2A221E" />

    {/* Analog wall clock (pure hands, zero text) */}
    <Cyl r={0.22} r2={0.22} h={0.04} pos={[-0.22, 2.85, -2.28]} rot={[Math.PI / 2, 0, 0]} color="#E4DCCB" />
    <Box size={[0.02, 0.14, 0.02]} pos={[-0.22, 2.90, -2.24]} color="#1E1E22" />
    <Box size={[0.11, 0.02, 0.02]} pos={[-0.17, 2.85, -2.24]} color="#1E1E22" />

    {/* Bedside nightstand + low warm lamp far left + tiny glowing smartphone held in hero's hands */}
    <Box size={[0.56, 0.54, 0.48]} pos={[-3.15, 0.27, -1.65]} color="#544032" />
    <Cyl r={0.11} r2={0.14} h={0.22} pos={[-3.15, 0.72, -1.65]} color="#DEC89A" />
    <pointLight position={[-2.85, 1.05, -1.35]} color="#FFD698" intensity={1.15} distance={4.2} decay={2} />

    {/* Tiny smartphone in hero's hands casting a soft cobalt screen glow (phoneGlow <= 0.30 so face stays crisp!) */}
    <Box size={[0.11, 0.18, 0.02]} pos={[-0.68, 0.92, -0.38]} rot={[-0.55, 0.18, 0]} color="#1C2430" />
    <mesh position={[-0.68, 0.93, -0.39]} rotation={[-0.55, 0.18, 0]} layers={LAYER_FX}>
      <planeGeometry args={[0.09, 0.15]} />
      <meshBasicMaterial color="#9EC0E6" toneMapped={false} />
    </mesh>
    <pointLight position={[-0.68, 1.00, -0.36]} color="#8EB4E0" intensity={0.28 + Math.sin(time * 2) * 0.03} distance={1.4} decay={2} />
  </group>
);

/** Late-Evening Supermarket Checkout Lanes (CROWD #3 — pure visual glowing pendant globes, ZERO text signs!) */
export const SupermarketSingleBasketCheckoutSet: React.FC<{ time: number }> = ({ time }) => {
  return (
    <group>
      <Box size={[26, 0.2, 18]} pos={[0, -0.1, -2]} color="#484A4E" />
      <Box size={[26, 5.8, 0.25]} pos={[0, 2.8, -7.2]} color="#50565E" />

      {/* Back grocery shelves stocked with muted gouache boxes */}
      {[-5.5, -1.8, 1.8, 5.5].map((sx, i) => (
        <group key={i} position={[sx, 0, -6.2]}>
          <Box size={[2.8, 2.9, 0.55]} pos={[0, 1.45, 0]} color="#3E444C" />
          {[0.65, 1.35, 2.05, 2.65].map((sy, r) => (
            <group key={r}>
              <Box size={[2.82, 0.05, 0.58]} pos={[0, sy, 0]} color="#2A2E34" />
              {Array.from({ length: 6 }).map((__, b) => (
                <Box
                  key={b}
                  size={[0.32, 0.36, 0.34]}
                  pos={[-1.05 + b * 0.42, sy + 0.21, 0]}
                  color={[GOUACHE.mutedOchre, GOUACHE.slateBlue, GOUACHE.fadedBrick, GOUACHE.dustySage, GOUACHE.agedCream][(b + r + i) % 5]}
                />
              ))}
            </group>
          ))}
        </group>
      ))}

      {/* 3 Checkout Counters + Warm Pendant Lamp Globes (pure visual, zero text!) + Cashiers */}
      {[-3.4, 0, 3.4].map((cx, i) => (
        <group key={i} position={[cx, 0, -1.65]}>
          <Box size={[0.88, 0.86, 2.35]} pos={[0, 0.43, 0]} color="#5C5852" />
          <mesh position={[0, 0.87, 0]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
            <planeGeometry args={[0.62, 2.15]} />
            <meshBasicMaterial color="#24262A" />
          </mesh>
          <Box size={[0.38, 0.32, 0.32]} pos={[-0.12, 1.02, -0.55]} color="#323840" />
          {/* Warm glass pendant globe lamp over each lane */}
          <Cyl r={0.012} r2={0.012} h={1.35} pos={[0, 3.35, -0.3]} color="#1E2024" />
          <mesh position={[0, 2.62, -0.3]} layers={LAYER_FX}>
            <sphereGeometry args={[0.16, 14, 12]} />
            <meshBasicMaterial color="#FFE0A6" toneMapped={false} />
          </mesh>
          {/* Cashier standing behind register */}
          <ProceduralNPC pos={[-0.78, 0, -0.52]} rotY={Math.PI / 2} seed={2760 + i} mode="stand" isBlank={i !== 1} time={time + i * 0.3} />
        </group>
      ))}
      <pointLight position={[0, 3.6, -1.0]} color="#F6E2BA" intensity={2.6} distance={9} decay={1.6} />

      {/* 8 shoppers walking smoothly along 28m cross-aisles (zero pop, exact stride!) */}
      {Array.from({ length: 8 }).map((_, i) => {
        const right = i % 2 === 0;
        const z = i < 5 ? -4.15 - (i % 2) * 0.45 : 2.25 + (i % 2) * 0.35;
        const lane: [[number, number, number], [number, number, number]] = right
          ? [[-14, 0, z], [14, 0, z]]
          : [[14, 0, z], [-14, 0, z]];
        return <ProceduralNPC key={`gw-${i}`} lane={lane} speed={0.68} seed={2770 + i} isBlank={i % 3 !== 0} time={time} />;
      })}
    </group>
  );
};
