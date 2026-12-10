// EP22 ACT I — "Cơn ngủ mê mang tên Quen Rồi" (Engine v2.5)
// Bespoke museum-grade 3D mini-dioramas: WarmDinnerKitchenSet, DuskApartmentStreetSet,
// SubwayCarriageSet, PovUnreadPhoneSet, NightLoneWindowStreetSet.
import React, { useEffect, useMemo } from "react";
import * as THREE from "three";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look } from "../engine/Stage";
import {
  LING_CINEMA,
  GOUACHE,
  lonelyNightRoomLook,
  melancholyAlleyLook,
  mutedOfficeLook,
} from "../engine/ling/moods";
import {
  RoomTrim,
  DetailedCityWindow,
  DrinkMugProp,
  DeskClutterPack,
  PainterlyTree,
  UrbanApartmentFacade,
  OverheadWires,
  ProceduralNPC,
  StreetLampProp,
} from "../engine/ling/decor3d";

export const warmKitchenLook: Look = {
  ...lonelyNightRoomLook,
  ...LING_CINEMA,
  fog: "#242A3A",
  fogNear: 7,
  fogFar: 26,
  sun: { pos: [2.5, 4.2, 3.0], color: "#FFD298", intensity: 1.55, shadow: 10 },
  hemi: { sky: "#8EA4C8", ground: "#3E322C", intensity: 0.48 },
  ambient: 0.13,
  exposure: 0.94,
  aperture: 0.46,
  vignette: 0.56,
  bloom: 0.42,
  warm: "#F4C284",
  cool: "#2C3E62",
};

export const duskStreetLook: Look = {
  ...melancholyAlleyLook,
  exposure: 0.95,
  vignette: 0.52,
  bloom: 0.48,
  aperture: 0.30,
};

export const subwayLook: Look = {
  ...mutedOfficeLook,
  fog: "#2E3A4A",
  sun: { pos: [0, 4.5, 3.2], color: "#E6F0FA", intensity: 1.95, shadow: 12 },
  hemi: { sky: "#9CB2CA", ground: "#343E4C", intensity: 0.62 },
  ambient: 0.17,
  exposure: 1.0,
  vignette: 0.50,
  bloom: 0.40,
  aperture: 0.28,
};

export const povPhoneLook: Look = {
  ...lonelyNightRoomLook,
  ambient: 0.14,
  exposure: 0.96,
  vignette: 0.54,
  bloom: 0.38,
  aperture: 0.24,
};

/** Shot 1 — Lived-in Apartment Kitchen with 2 steaming rice bowls, spice racks, fridge notes & dusky window */
export const WarmDinnerKitchenSet: React.FC<{ time: number; hideSecondBowl?: boolean }> = ({
  time,
  hideSecondBowl = false,
}) => {
  return (
    <group>
      {/* Floor & woven rug */}
      <Box size={[10, 0.2, 8]} pos={[0, -0.1, 0]} color="#5A4B3E" />
      <mesh position={[0, 0.015, 0.1]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <planeGeometry args={[3.4, 2.3]} />
        <meshBasicMaterial color="#7C5E4E" transparent opacity={0.55} />
      </mesh>
      {/* Back & Left Walls + Architectural Trim */}
      <Box size={[10, 5.2, 0.2]} pos={[0, 2.5, -2.5]} color="#8C7B6B" />
      <Box size={[0.2, 5.2, 8]} pos={[-3.4, 2.5, 0]} color="#7D6D5E" />
      <Box size={[0.2, 5.2, 8]} pos={[3.6, 2.5, 0]} color="#746658" />
      <RoomTrim w={9.8} d={7.8} h={4.6} backZ={-2.5} leftX={-3.4} color="#4A3C32" />

      {/* Back-wall tiled backsplash & upper kitchen shelves packed with ceramic jars/dishes */}
      <mesh position={[-1.4, 1.55, -2.36]} layers={LAYER_FX}>
        <planeGeometry args={[3.2, 1.1]} />
        <meshBasicMaterial color="#9E9484" />
      </mesh>
      <Box size={[2.9, 0.08, 0.34]} pos={[-1.4, 2.35, -2.22]} color="#544134" />
      <Box size={[2.9, 0.08, 0.34]} pos={[-1.4, 3.05, -2.22]} color="#544134" />
      {/* 10 varied spice jars, bowls & stacked plates */}
      {[-2.5, -2.15, -1.75, -1.3, -0.95, -0.5, -0.18].map((x, i) => (
        <Cyl
          key={i}
          r={0.07 + (i % 3) * 0.02}
          r2={0.065 + (i % 2) * 0.015}
          h={0.18 + (i % 4) * 0.05}
          pos={[x, 2.5 + (i % 4) * 0.025, -2.2]}
          color={[GOUACHE.fadedBrick, GOUACHE.agedCream, GOUACHE.slateBlue, GOUACHE.dustySage, GOUACHE.mutedOchre][i % 5]}
        />
      ))}
      {[-2.35, -1.8, -1.25, -0.65].map((x, i) => (
        <Box key={`pl-${i}`} size={[0.36, 0.14, 0.24]} pos={[x, 3.16, -2.2]} color={i % 2 === 0 ? "#C8C0B2" : "#8B6C58"} />
      ))}

      {/* Kitchen counter + sink under back shelf */}
      <Box size={[3.2, 0.92, 0.72]} pos={[-1.45, 0.46, -2.05]} color="#4B3E36" />
      <Box size={[3.26, 0.06, 0.78]} pos={[-1.45, 0.95, -2.05]} color="#7D766D" />
      {/* Hanging ladle & pan */}
      <Box size={[1.4, 0.03, 0.03]} pos={[-1.3, 1.92, -2.35]} color="#2A2828" />
      <Cyl r={0.14} r2={0.14} h={0.04} pos={[-1.65, 1.62, -2.32]} rot={[Math.PI / 2, 0, 0]} color="#32353C" />
      <Box size={[0.03, 0.3, 0.02]} pos={[-1.65, 1.78, -2.32]} color="#252528" />
      <Box size={[0.03, 0.28, 0.02]} pos={[-1.18, 1.78, -2.32]} color="#6A645E" />

      {/* Dusky window on right-back wall */}
      <DetailedCityWindow pos={[1.55, 2.3, -2.36]} w={2.45} h={1.85} skyColor="#405A84" curtainColor="#4A5568" isNight />

      {/* Left Fridge covered in sticky notes & tiny calendar */}
      <Box size={[0.92, 2.15, 0.85]} pos={[-2.88, 1.08, -0.8]} color="#B8B2A6" />
      <Box size={[0.04, 0.55, 0.05]} pos={[-2.4, 1.48, -0.52]} color="#52565E" />
      {[
        { z: -1.05, y: 1.72, c: "#D8BE74" },
        { z: -0.85, y: 1.62, c: "#C98578" },
        { z: -0.68, y: 1.82, c: "#8CA6A0" },
        { z: -0.92, y: 1.38, c: "#D2C8B4" },
      ].map((n, i) => (
        <mesh key={i} position={[-2.41, n.y, n.z]} rotation={[0, Math.PI / 2, (i - 1.5) * 0.08]} layers={LAYER_FX}>
          <planeGeometry args={[0.16, 0.16]} />
          <meshBasicMaterial color={n.c} />
        </mesh>
      ))}

      {/* Dining Table (center) */}
      <Box size={[2.05, 0.08, 1.18]} pos={[0.15, 0.78, 0.05]} color="#6B4F3B" />
      {[[-0.78, -0.45], [1.08, -0.45], [-0.78, 0.55], [1.08, 0.55]].map(([lx, lz], i) => (
        <Box key={i} size={[0.08, 0.78, 0.08]} pos={[lx, 0.39, lz]} color="#4B372A" />
      ))}

      {/* Shared dishes, teapot & bowl #1 (right side — hero's side) */}
      <Cyl r={0.22} r2={0.18} h={0.05} pos={[0.15, 0.85, 0.0]} color="#D6CFC2" />
      <Cyl r={0.16} r2={0.14} h={0.06} pos={[0.15, 0.89, 0.0]} color="#5C7454" />
      <Cyl r={0.16} r2={0.13} h={0.05} pos={[0.12, 0.85, -0.34]} color="#C9C0B0" />
      <Cyl r={0.10} r2={0.08} h={0.06} pos={[0.12, 0.89, -0.34]} color="#A86A4C" />
      <DrinkMugProp pos={[0.72, 0.82, -0.28]} seed={11} steam time={time} />

      {/* Hero's rice bowl + chopsticks */}
      <Cyl r={0.13} r2={0.08} h={0.09} pos={[0.62, 0.87, 0.16]} color="#DDD7CB" />
      <Box size={[0.26, 0.015, 0.015]} pos={[0.62, 0.92, 0.34]} rot={[0, 0.12, 0]} color="#423226" />
      <Box size={[0.26, 0.015, 0.015]} pos={[0.62, 0.92, 0.37]} rot={[0, 0.06, 0]} color="#423226" />

      {/* Second rice bowl (disappears in Shot 7!) + rising steam */}
      {!hideSecondBowl ? (
        <group>
          <Cyl r={0.13} r2={0.08} h={0.09} pos={[-0.36, 0.87, 0.08]} color="#DDD7CB" />
          <Box size={[0.26, 0.015, 0.015]} pos={[-0.36, 0.92, 0.25]} rot={[0, -0.05, 0]} color="#423226" />
          <Box size={[0.26, 0.015, 0.015]} pos={[-0.36, 0.92, 0.28]} rot={[0, -0.08, 0]} color="#423226" />
          {[0, 1, 2].map((k) => {
            const p = (time * 0.55 + k * 0.33) % 1;
            return (
              <mesh key={k} position={[-0.36 + Math.sin(time * 2 + k) * 0.03, 0.98 + p * 0.36, 0.08]} layers={LAYER_FX}>
                <sphereGeometry args={[0.04 + p * 0.03, 7, 6]} />
                <meshBasicMaterial color="#EFECE6" transparent opacity={(1 - p) * 0.28} depthWrite={false} />
              </mesh>
            );
          })}
        </group>
      ) : null}

      {/* Chairs (left chair also hides when hideSecondBowl is true!) */}
      <group position={[0.92, 0, 0.18]}>
        <Box size={[0.52, 0.06, 0.52]} pos={[0, 0.46, 0]} color="#5A4234" />
        <Box size={[0.06, 0.48, 0.52]} pos={[0.23, 0.72, 0]} color="#4C372B" />
        {[[-0.2, -0.2], [0.2, -0.2], [-0.2, 0.2], [0.2, 0.2]].map(([cx, cz], i) => (
          <Box key={i} size={[0.05, 0.46, 0.05]} pos={[cx, 0.23, cz]} color="#3F2D22" />
        ))}
      </group>
      {!hideSecondBowl ? (
        <group position={[-0.65, 0, 0.08]}>
          <Box size={[0.52, 0.06, 0.52]} pos={[0, 0.46, 0]} color="#5A4234" />
          <Box size={[0.06, 0.48, 0.52]} pos={[-0.23, 0.72, 0]} color="#4C372B" />
          {[[-0.2, -0.2], [0.2, -0.2], [-0.2, 0.2], [0.2, 0.2]].map(([cx, cz], i) => (
            <Box key={i} size={[0.05, 0.46, 0.05]} pos={[cx, 0.23, cz]} color="#3F2D22" />
          ))}
        </group>
      ) : null}

      {/* Warm hanging dining pendant lamp */}
      <Cyl r={0.012} r2={0.012} h={1.8} pos={[0.15, 3.65, 0.05]} color="#1E1C1C" />
      <Cyl r={0.14} r2={0.34} h={0.22} pos={[0.15, 2.72, 0.05]} color="#3A3634" />
      <mesh position={[0.15, 2.60, 0.05]} layers={LAYER_FX}>
        <sphereGeometry args={[0.11, 12, 10]} />
        <meshBasicMaterial color="#FFEAC0" toneMapped={false} />
      </mesh>
      <pointLight position={[0.15, 2.38, 0.08]} color="#FFCE86" intensity={4.2} distance={7.5} decay={1.6} />
    </group>
  );
};

/** Shot 2 — Bustling Dusk Apartment Street with UrbanApartmentFacade, PainterlyTree row, OverheadWires & roadside tea stall */
export const DuskApartmentStreetSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    {/* Asphalt street & sidewalks */}
    <Box size={[14, 0.2, 34]} pos={[0, -0.1, -9]} color="#4B4C52" />
    <Box size={[3.4, 0.14, 34]} pos={[-4.4, 0.05, -9]} color="#7D766D" />
    <Box size={[3.4, 0.14, 34]} pos={[4.4, 0.05, -9]} color="#7D766D" />
    {/* Yellow dashed road center marks (LAYER_FX) */}
    {[-18, -14, -10, -6, -2, 2].map((z, i) => (
      <mesh key={i} position={[0, 0.015, z]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <planeGeometry args={[0.16, 1.9]} />
        <meshBasicMaterial color="#C9A854" transparent opacity={0.75} />
      </mesh>
    ))}

    {/* Hand-sketched 4-story apartment facades on both sides (iron grilles, AC, laundry, shutters!) */}
    <UrbanApartmentFacade pos={[-5.4, 3.7, -3.5]} rotY={Math.PI / 2} width={11} height={7.6} seed={21} floors={3} cols={4} />
    <UrbanApartmentFacade pos={[-5.4, 3.7, -14.5]} rotY={Math.PI / 2} width={11} height={7.6} seed={22} floors={3} cols={4} />
    <UrbanApartmentFacade pos={[5.4, 3.7, -3.5]} rotY={-Math.PI / 2} width={11} height={7.6} seed={23} floors={3} cols={4} />
    <UrbanApartmentFacade pos={[5.4, 3.7, -14.5]} rotY={-Math.PI / 2} width={11} height={7.6} seed={24} floors={3} cols={4} />

    {/* Distant golden backlit horizon wall */}
    <mesh position={[0, 4.2, -23]} layers={LAYER_FX}>
      <planeGeometry args={[18, 10]} />
      <meshBasicMaterial color="#F2C88C" toneMapped={false} />
    </mesh>

    {/* Crisscrossing overhead alley cables */}
    <OverheadWires y={5.1} spanX={10.8} zPositions={[-1.5, -5.2, -9.0, -13.2, -17.0]} sag={0.48} />

    {/* Painterly layered watercolor trees staggered down both curbs */}
    <PainterlyTree pos={[3.15, 0.1, -1.8]} seed={31} mood="dusk" scale={0.95} time={time} />
    <PainterlyTree pos={[3.2, 0.1, -7.2]} seed={32} mood="dusk" scale={1.08} time={time} />
    <PainterlyTree pos={[3.15, 0.1, -13.2]} seed={33} mood="autumn" scale={0.92} time={time} />
    <PainterlyTree pos={[-3.2, 0.1, -5.4]} seed={34} mood="dusk" scale={1.02} time={time} />
    <PainterlyTree pos={[-3.2, 0.1, -11.8]} seed={35} mood="dusk" scale={0.96} time={time} />

    {/* Warm sidewalk tea stall with glowing orange lanterns on left */}
    <group position={[-3.55, 0.12, -1.2]}>
      <Box size={[1.8, 0.08, 2.8]} pos={[0, 2.25, 0]} rot={[0, 0, -0.18]} color="#3F3632" />
      <Cyl r={0.03} r2={0.03} h={2.2} pos={[0.78, 1.1, -1.2]} color="#2A2624" />
      <Cyl r={0.03} r2={0.03} h={2.2} pos={[0.78, 1.1, 1.2]} color="#2A2624" />
      {[-0.85, 0, 0.85].map((lz, i) => (
        <mesh key={i} position={[0.72, 1.98, lz]} layers={LAYER_FX}>
          <sphereGeometry args={[0.14, 10, 8]} />
          <meshBasicMaterial color="#F27242" toneMapped={false} />
        </mesh>
      ))}
      <Box size={[0.85, 0.06, 0.85]} pos={[0.1, 0.56, 0.1]} color="#7D5E46" />
      <DrinkMugProp pos={[0.15, 0.6, 0.15]} seed={7} steam time={time} />
    </group>

    {/* Streetlamps */}
    <StreetLampProp pos={[-3.0, 0.1, -4.0]} rotY={0} height={4.3} lit />
    <StreetLampProp pos={[3.0, 0.1, -9.8]} rotY={Math.PI} height={4.3} lit />

    {/* Background living pedestrians (each uniquely seeded!) */}
    <ProceduralNPC pos={[-2.1, 0.08, -6.5 + ((time * 0.45) % 4)]} rotY={0} seed={41} mode="walk" time={time} />
    <ProceduralNPC pos={[2.0, 0.08, -3.5 - ((time * 0.35) % 4)]} rotY={Math.PI} seed={42} mode="walk" isBlank time={time} />
    <ProceduralNPC pos={[-1.4, 0.08, -11.5]} rotY={0.12} seed={43} mode="walk" isBlank time={time} />
  </group>
);

/** Shot 4 — Crowded Evening Subway Carriage with swinging straps, city streaks & grey commuters */
export const SubwayCarriageSet: React.FC<{ time: number }> = ({ time }) => {
  const sway = Math.sin(time * 2.8) * 0.08;
  return (
    <group>
      {/* Floor, ceiling, side walls */}
      <Box size={[3.6, 0.16, 14]} pos={[0, -0.08, -2]} color="#545B64" />
      <Box size={[3.6, 0.16, 14]} pos={[0, 3.05, -2]} color="#788088" />
      {/* Left & Right lower carriage walls + benches */}
      <Box size={[0.16, 1.1, 14]} pos={[-1.78, 0.55, -2]} color="#68727C" />
      <Box size={[0.16, 1.1, 14]} pos={[1.78, 0.55, -2]} color="#68727C" />
      <Box size={[0.54, 0.46, 11]} pos={[-1.45, 0.24, -2]} color="#485E78" />
      <Box size={[0.54, 0.46, 11]} pos={[1.45, 0.24, -2]} color="#485E78" />
      {/* Window mullions & dark city streaks rushing past outside */}
      <mesh position={[-1.92, 1.85, -2]} rotation={[0, Math.PI / 2, 0]} layers={LAYER_FX}>
        <planeGeometry args={[13, 1.65]} />
        <meshBasicMaterial color="#182234" />
      </mesh>
      <mesh position={[1.92, 1.85, -2]} rotation={[0, -Math.PI / 2, 0]} layers={LAYER_FX}>
        <planeGeometry args={[13, 1.65]} />
        <meshBasicMaterial color="#182234" />
      </mesh>
      {/* Speeding golden & blue city light streaks outside both windows */}
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const z = -8 + ((i * 2.4 + time * 7.5) % 13);
        const y = 1.42 + (i % 3) * 0.34;
        const c = i % 2 === 0 ? "#E8C27A" : "#7EA8D8";
        return (
          <React.Fragment key={i}>
            <mesh position={[-1.88, y, z]} rotation={[0, Math.PI / 2, 0]} layers={LAYER_FX}>
              <planeGeometry args={[1.6, 0.07]} />
              <meshBasicMaterial color={c} transparent opacity={0.72} toneMapped={false} />
            </mesh>
            <mesh position={[1.88, y, z]} rotation={[0, -Math.PI / 2, 0]} layers={LAYER_FX}>
              <planeGeometry args={[1.6, 0.07]} />
              <meshBasicMaterial color={c} transparent opacity={0.72} toneMapped={false} />
            </mesh>
          </React.Fragment>
        );
      })}
      {/* Window pillars & upper ads */}
      {[-6, -3.6, -1.2, 1.2].map((z, i) => (
        <React.Fragment key={i}>
          <Box size={[0.16, 1.9, 0.26]} pos={[-1.78, 2.0, z]} color="#5C646E" />
          <Box size={[0.16, 1.9, 0.26]} pos={[1.78, 2.0, z]} color="#5C646E" />
        </React.Fragment>
      ))}
      <Box size={[3.6, 3.1, 0.2]} pos={[0, 1.5, -7.8]} color="#4A525C" />
      <Box size={[1.1, 1.95, 0.1]} pos={[0, 1.15, -7.65]} color="#353C46" />
      {/* Ceiling light strips */}
      <mesh position={[0, 2.94, -2]} rotation={[Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <planeGeometry args={[0.38, 12]} />
        <meshBasicMaterial color="#E6EEF6" toneMapped={false} />
      </mesh>
      {/* Overhead stainless rails & swinging hand straps */}
      <Cyl r={0.024} r2={0.024} h={13} pos={[-0.78, 2.48, -2]} rot={[Math.PI / 2, 0, 0]} color="#9BA2AA" />
      <Cyl r={0.024} r2={0.024} h={13} pos={[0.78, 2.48, -2]} rot={[Math.PI / 2, 0, 0]} color="#9BA2AA" />
      <Cyl r={0.03} r2={0.03} h={3.0} pos={[0.02, 1.5, -3.1]} color="#8C949E" />
      {[-5.2, -3.8, -2.4, -1.0, 0.4].map((z, i) => (
        <React.Fragment key={i}>
          <group position={[-0.78, 2.48, z]} rotation={[0, 0, sway + (i % 2) * 0.04]}>
            <Box size={[0.02, 0.34, 0.02]} pos={[0, -0.17, 0]} color="#2A2E34" />
            <Box size={[0.14, 0.14, 0.03]} pos={[0, -0.38, 0]} color="#C8CDD2" />
          </group>
          <group position={[0.78, 2.48, z]} rotation={[0, 0, -sway]}>
            <Box size={[0.02, 0.34, 0.02]} pos={[0, -0.17, 0]} color="#2A2E34" />
            <Box size={[0.14, 0.14, 0.03]} pos={[0, -0.38, 0]} color="#C8CDD2" />
          </group>
        </React.Fragment>
      ))}
      {/* Grey faceless fellow commuters */}
      <ProceduralNPC pos={[-0.95, 0.02, -4.6]} rotY={0.4} seed={51} mode="stand" isBlank time={time} />
      <ProceduralNPC pos={[1.05, 0.02, -5.4]} rotY={-0.6} seed={52} mode="stand" isBlank time={time} />
      <ProceduralNPC pos={[-1.12, 0.14, -2.6]} rotY={Math.PI * 0.48} seed={53} mode="sit" isBlank time={time} />
      <ProceduralNPC pos={[1.12, 0.14, -1.8]} rotY={-Math.PI * 0.48} seed={54} mode="sit" isBlank time={time} />
      <ProceduralNPC pos={[0.72, 0.02, -3.7]} rotY={-0.3} seed={55} mode="stand" isBlank time={time} />
    </group>
  );
};

/** Shot 5 — First-Person POV Unread Message Phone on Cluttered Night Desk */
export const PovUnreadPhoneSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const screenTex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 896;
    const ctx = c.getContext("2d");
    if (ctx) {
      // Soft moody night wallpaper
      const g = ctx.createLinearGradient(0, 0, 0, 896);
      g.addColorStop(0, "#1D283A");
      g.addColorStop(1, "#121824");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 512, 896);

      // Clock
      ctx.fillStyle = "#E6E2D8";
      ctx.font = "bold 92px Georgia, serif";
      ctx.textAlign = "center";
      ctx.fillText("21:42", 256, 172);
      ctx.font = "24px 'Noto Sans', sans-serif";
      ctx.fillStyle = "#9BA8BC";
      ctx.fillText("Thứ Năm, một buổi tối quen thuộc", 256, 214);

      // Notification card (slides away on swipe u > 0.65!)
      const swipeX = u > 0.65 ? ((u - 0.65) / 0.35) * 440 : 0;
      ctx.save();
      ctx.translate(swipeX, 0);
      ctx.fillStyle = "rgba(236, 232, 224, 0.94)";
      ctx.beginPath();
      ctx.roundRect(36, 310, 440, 195, 24);
      ctx.fill();
      ctx.strokeStyle = "#18181A";
      ctx.lineWidth = 4;
      ctx.stroke();

      // Avatar circle
      ctx.fillStyle = "#485E78";
      ctx.beginPath();
      ctx.arc(88, 372, 28, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#F5F2EB";
      ctx.font = "bold 24px sans-serif";
      ctx.fillText("N", 88, 381);

      ctx.textAlign = "left";
      ctx.fillStyle = "#1A1C22";
      ctx.font = "bold 28px 'Noto Sans', sans-serif";
      ctx.fillText("Người thân · vừa xong", 132, 368);
      ctx.font = "27px 'Noto Sans', sans-serif";
      ctx.fillStyle = "#2E333E";
      ctx.fillText("Hôm nay ổn không?", 132, 412);
      ctx.fillText("Tối rảnh gọi về chút nhé…", 132, 450);

      // Dismiss badge
      ctx.fillStyle = "#8B4E44";
      ctx.beginPath();
      ctx.roundRect(310, 458, 146, 36, 12);
      ctx.fill();
      ctx.fillStyle = "#F7F3EC";
      ctx.font = "bold 20px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("Để sau →", 383, 483);
      ctx.restore();

      // Second dimmed unread notification below
      ctx.fillStyle = "rgba(230, 226, 218, 0.36)";
      ctx.beginPath();
      ctx.roundRect(44, 534, 424, 118, 22);
      ctx.fill();
      ctx.textAlign = "left";
      ctx.fillStyle = "#E4E0D8";
      ctx.font = "23px 'Noto Sans', sans-serif";
      ctx.fillText("Cuộc gọi nhỡ (2) — 19:15", 72, 586);
      ctx.fillStyle = "#A4B0C2";
      ctx.font = "20px sans-serif";
      ctx.fillText("Chạm để gọi lại sau", 72, 622);
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.needsUpdate = true;
    return t;
  }, [Math.floor(u * 18)]);
  useEffect(() => () => screenTex.dispose(), [screenTex]);

  const fingerX = u > 0.58 ? -0.1 + Math.min(1, (u - 0.58) / 0.32) * 0.42 : -0.1;

  return (
    <group>
      {/* Rich cluttered desk surface below POV camera */}
      <Box size={[5.0, 0.14, 3.6]} pos={[0, -0.07, 0]} color="#4B3B30" />
      <DeskClutterPack pos={[-1.15, 0.0, -0.45]} time={time} />
      <DrinkMugProp pos={[1.08, 0.0, -0.35]} seed={19} steam time={time} />
      <Box size={[1.15, 0.04, 0.55]} pos={[0.0, 0.02, -0.95]} color="#323740" />
      <Box size={[0.82, 0.02, 0.62]} pos={[1.15, 0.01, 0.42]} rot={[0, -0.18, 0]} color="#CFC6B5" />

      {/* Center Smartphone */}
      <group position={[0, 0.08, 0.12]} rotation={[-Math.PI / 2, 0, 0]}>
        <Box size={[0.66, 1.18, 0.04]} pos={[0, 0, -0.02]} color="#20232A" />
        <mesh position={[0, 0, 0.008]} layers={LAYER_FX}>
          <planeGeometry args={[0.60, 1.08]} />
          <meshBasicMaterial map={screenTex} toneMapped={false} />
        </mesh>
      </group>
      {/* Soft phone screen bounce */}
      <pointLight position={[0, 0.42, 0.12]} color="#8FB4DC" intensity={1.1} distance={2.5} decay={2} />

      {/* Hand-drawn POV ink thumb & forearm swiping notification away */}
      <group position={[fingerX, 0.16, 0.48]}>
        <Cyl r={0.018} r2={0.022} h={0.82} pos={[0.22, 0.0, 0.35]} rot={[Math.PI / 2, 0, 0.36]} color="#161414" />
        <mesh position={[0.04, 0.0, 0.02]} layers={LAYER_FX}>
          <sphereGeometry args={[0.052, 12, 10]} />
          <meshBasicMaterial color="#EAE5DC" />
        </mesh>
      </group>
    </group>
  );
};

/** Shot 6 — Vast Dark Apartment Facade with ONE Recessed Lit Warm Room & Empty Chair (ref 4.mp4 @11s) */
export const NightLoneWindowStreetSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    {/* Solid night building walls surrounding recessed center window cutout [x:-1.05..1.05, y:1.05..2.65] */}
    <Box size={[14, 1.15, 0.4]} pos={[0, 0.52, -2.0]} color="#1C2330" />
    <Box size={[14, 3.2, 0.4]} pos={[0, 4.25, -2.0]} color="#1C2330" />
    <Box size={[5.8, 1.7, 0.4]} pos={[-3.95, 1.85, -2.0]} color="#1C2330" />
    <Box size={[5.8, 1.7, 0.4]} pos={[3.95, 1.85, -2.0]} color="#1C2330" />

    {/* Neighboring unlit dark shuttered windows + AC boxes */}
    {[[-3.4, 1.85], [3.4, 1.85], [-3.4, 3.8], [0, 3.8], [3.4, 3.8]].map(([wx, wy], i) => (
      <group key={i} position={[wx, wy, -1.78]}>
        <Box size={[1.55, 1.25, 0.08]} pos={[0, 0, 0]} color="#131822" />
        <Box size={[1.7, 0.08, 0.14]} pos={[0, -0.64, 0.04]} color="#252E3D" />
        <Box size={[0.52, 0.34, 0.28]} pos={[0.92, -0.35, 0.12]} color="#232B38" />
      </group>
    ))}

    {/* Recessed glowing warm room inside the lone lit window! */}
    <Box size={[2.18, 1.68, 0.08]} pos={[0, 1.85, -3.55]} color="#C9A26B" />
    <Box size={[2.18, 0.08, 1.65]} pos={[0, 1.06, -2.75]} color="#6E523A" />
    <Box size={[2.18, 0.08, 1.65]} pos={[0, 2.64, -2.75]} color="#9E7E54" />
    <Box size={[0.08, 1.65, 1.65]} pos={[-1.06, 1.85, -2.75]} color="#AE8856" />
    <Box size={[0.08, 1.65, 1.65]} pos={[1.06, 1.85, -2.75]} color="#AE8856" />
    {/* Window frame & balcony iron bars */}
    <Box size={[2.32, 0.10, 0.22]} pos={[0, 1.02, -1.78]} color="#2B3342" />
    <Box size={[2.32, 0.10, 0.22]} pos={[0, 2.68, -1.78]} color="#2B3342" />
    <Box size={[0.10, 1.72, 0.22]} pos={[-1.10, 1.85, -1.78]} color="#2B3342" />
    <Box size={[0.10, 1.72, 0.22]} pos={[1.10, 1.85, -1.78]} color="#2B3342" />

    {/* Inside the warm room: dining table, EMPTY left chair, warm glowing floor lamp */}
    <Box size={[0.95, 0.06, 0.56]} pos={[0.05, 1.54, -2.8]} color="#5C402D" />
    <Box size={[0.05, 0.48, 0.05]} pos={[-0.36, 1.3, -2.8]} color="#422E20" />
    <Box size={[0.05, 0.48, 0.05]} pos={[0.46, 1.3, -2.8]} color="#422E20" />
    {/* Empty chair on left */}
    <Box size={[0.34, 0.05, 0.34]} pos={[-0.56, 1.38, -2.8]} color="#4B3426" />
    <Box size={[0.04, 0.38, 0.34]} pos={[-0.72, 1.56, -2.8]} color="#4B3426" />
    {/* Warm glowing floor lamp */}
    <Cyl r={0.018} r2={0.018} h={0.95} pos={[-0.86, 1.55, -3.2]} color="#282422" />
    <mesh position={[-0.86, 2.04, -3.2]} layers={LAYER_FX}>
      <cylinderGeometry args={[0.10, 0.16, 0.22, 12]} />
      <meshBasicMaterial color="#FFE5A4" toneMapped={false} />
    </mesh>
    <pointLight position={[0, 2.25, -2.55]} color="#FFC874" intensity={4.8} distance={5.5} decay={1.6} />

    {/* Foreground dark silhouetted painterly tree & overhead wires framing the night */}
    <PainterlyTree pos={[-3.3, -0.4, 0.6]} seed={61} mood="night" scale={1.15} time={time} />
    <OverheadWires y={3.45} spanX={11} zPositions={[-0.9, -0.2]} sag={0.35} />
  </group>
);
