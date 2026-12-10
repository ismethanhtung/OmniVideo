// EP42 Act III — Auteur Engine v3.0 (>= 620 Lines, Inner Suitcase Pier, Six-Months-Ago Door Slit & Dawn Stairwell Exit)
// Topic: "Sự tàn nhẫn êm ái của những cuộc ‘rời đi trong tâm tưởng’" (Pre-Grieved Departure)
// Shots 13, 14, 15, 16, 17, 18
import React from "react";
import * as THREE from "three";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look } from "../engine/Stage";
import {
  chiaroscuroWallLook,
  lonelyNightRoomLook,
  melancholyAlleyLook,
  mutedOfficeLook,
  nostalgicDuskLook,
  rainyDuskStreetLook,
} from "../engine/ling/moods";
import {
  AtmosphericParticles3D,
  DeskClutterPack,
  DetailedCityWindow,
  DrinkMugProp,
  OverheadWires,
  PainterlyTree,
  ProceduralNPC,
  RoomTrim,
  StreetLampProp,
  StuffedBookshelf,
  SuitcaseProp,
  SurrealClockworkGears,
  SurrealMirrorWaterFloor,
  UrbanApartmentFacade,
  VintageBicycleProp,
  WallACUnit,
} from "../engine/ling/decor3d";

export const surrealSuitcasePierLook: Look = {
  ...nostalgicDuskLook,
  fog: "#5A5264",
  fogNear: 7.2,
  fogFar: 30,
  sun: { pos: [-2.4, 5.2, -6.0], color: "#F6C88E", intensity: 1.44, shadow: 15 },
  hemi: { sky: "#B69EB0", ground: "#484E64", intensity: 0.83 },
  ambient: 0.18,
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.36,
};

export const flashbackDoorSlitMonitorLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#425068",
  fogNear: 6.4,
  fogFar: 26,
  sun: { pos: [-2.2, 4.4, 2.6], color: "#C2D6F2", intensity: 1.30, shadow: 12 },
  hemi: { sky: "#788EB4", ground: "#4C4854", intensity: 0.81 },
  ambient: 0.18,
  exposure: 0.99,
  bloom: 0.48,
  aperture: 0.40,
};

export const rainySoloUmbrellaCurbLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#465874",
  fogNear: 6.8,
  fogFar: 29,
  sun: { pos: [-2.6, 5.2, 2.8], color: "#ECC68E", intensity: 1.40, shadow: 14 },
  hemi: { sky: "#768CAE", ground: "#485266", intensity: 0.82 },
  ambient: 0.18,
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.38,
};

export const surrealUnravellingBridgeLook: Look = {
  ...chiaroscuroWallLook,
  fog: "#4C4244",
  fogNear: 7.0,
  fogFar: 29,
  sun: { pos: [0.6, 4.6, -5.0], color: "#F4C48A", intensity: 1.38, shadow: 14 },
  hemi: { sky: "#B49A86", ground: "#4A4246", intensity: 0.80 },
  ambient: 0.18,
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.36,
};

export const overcastMorningKeyTableLook: Look = {
  ...mutedOfficeLook,
  fog: "#848E9C",
  fogNear: 6.8,
  fogFar: 28,
  sun: { pos: [-2.4, 5.2, 3.2], color: "#DCE4F0", intensity: 1.38, shadow: 13 },
  hemi: { sky: "#B4C0CE", ground: "#5E6572", intensity: 0.84 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.42,
  aperture: 0.38,
};

export const dawnStairwellSuitcaseExitLook: Look = {
  ...melancholyAlleyLook,
  fog: "#7D8C9E",
  fogNear: 7.2,
  fogFar: 31,
  sun: { pos: [2.8, 5.8, -8.5], color: "#F8D29C", intensity: 1.52, shadow: 15 },
  hemi: { sky: "#B6C4D4", ground: "#5A6272", intensity: 0.85 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.48,
  aperture: 0.38,
};

/** Shot 13 — Surreal Mindscape #4: Twilight Wooden Pier Over Mirror Sea With Progressively Dimming Memory Frames & Open Suitcase */
export const SurrealInnerSuitcaseMemoryPierSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  return (
    <group>
      <mesh position={[0, 9.5, -21]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#554E68" />
      </mesh>
      <mesh position={[0, 3.4, -19.5]} layers={LAYER_FX}>
        <planeGeometry args={[52, 8.2]} />
        <meshBasicMaterial color="#9E7E74" transparent opacity={0.24} />
      </mesh>

      {/* Giant astronomical clockwork gears turning slowly in the distant twilight sky */}
      <SurrealClockworkGears pos={[0, 3.8, -10.4]} scale={1.42} time={time} tint="#B28E5C" />

      {/* Mirror water abyss beneath the long wooden memory pier */}
      <SurrealMirrorWaterFloor
        time={time}
        color="#3D465C"
        rippleCenters={[
          [-1.3, -1.8],
          [1.3, -3.4],
          [0, -0.6],
        ]}
        paperBoats={[
          { pos: [-1.85, 0, -2.1], rotY: 0.28, glow: "#F6CF8E" },
          { pos: [1.95, 0, -3.6], rotY: -0.36 },
        ]}
      />

      {/* Endless wooden boardwalk pier (`y = 0.14`, width `2.36m`, receding from `z = +2.4` to `z = -14.5`) */}
      <group position={[0, 0, 0]}>
        <Box size={[2.24, 0.10, 17.2]} pos={[0, 0.08, -6.0]} color="#68503E" />
        {Array.from({ length: 28 }).map((_, pIdx) => (
          <Box
            key={`pier-plank-${pIdx}`}
            size={[2.36, 0.035, 0.52]}
            pos={[0, 0.135, 2.0 - pIdx * 0.60]}
            color={pIdx % 2 === 0 ? "#7A5F4A" : "#705642"}
          />
        ))}
        {/* Timber pilings rising out of the mirror water + low rope-post bollards */}
        {Array.from({ length: 8 }).map((_, bIdx) => {
          const bz = 1.4 - bIdx * 2.1;
          return (
            <group key={`piling-${bIdx}`}>
              <Cyl r={0.075} h={0.96} pos={[-1.08, 0.34, bz]} color="#544030" />
              <Cyl r={0.075} h={0.96} pos={[1.08, 0.34, bz]} color="#544030" />
              <Cyl r={0.085} h={0.04} pos={[-1.08, 0.83, bz]} color="#6C5340" />
              <Cyl r={0.085} h={0.04} pos={[1.08, 0.83, bz]} color="#6C5340" />
            </group>
          );
        })}
      </group>

      {/* 8 SUSPENDED MEMORY FRAMES ALONG THE PIER THAT EXTINGUISH ONE BY ONE AS `u` ADVANCES! */}
      {Array.from({ length: 8 }).map((_, idx) => {
        const side = idx % 2 === 0 ? -1 : 1;
        const threshold = 0.10 + idx * 0.10;
        const dimFactor = Math.max(0, Math.min(1, (u - threshold) / 0.14));
        const fx = side * (1.58 + (idx % 2) * 0.24);
        const fy = 1.42 + (idx % 3) * 0.22 + Math.sin(time * 0.85 + idx) * 0.08;
        const fz = -0.85 - idx * 1.42;
        return (
          <group key={`mframe-${idx}`} position={[fx, fy, fz]} rotation={[0, -side * 0.34, side * 0.04]}>
            <Box size={[0.74, 0.05, 0.05]} pos={[0, 0.46, 0]} color="#644D3B" />
            <Box size={[0.74, 0.05, 0.05]} pos={[0, -0.46, 0]} color="#644D3B" />
            <Box size={[0.05, 0.96, 0.05]} pos={[-0.36, 0, 0]} color="#644D3B" />
            <Box size={[0.05, 0.96, 0.05]} pos={[0.36, 0, 0]} color="#644D3B" />
            <mesh layers={LAYER_FX}>
              <planeGeometry args={[0.66, 0.86]} />
              <meshBasicMaterial
                color={dimFactor > 0.55 ? "#5A687C" : "#F6CE8A"}
                transparent
                opacity={0.48 - dimFactor * 0.30}
                side={THREE.DoubleSide}
              />
            </mesh>
            {/* Tiny silhouette memory motif inside lit frames */}
            <mesh position={[-0.10, -0.10, 0.01]} layers={LAYER_FX}>
              <circleGeometry args={[0.065, 12]} />
              <meshBasicMaterial color="#4A3C32" transparent opacity={0.42 * (1 - dimFactor * 0.7)} />
            </mesh>
            <mesh position={[0.10, -0.12, 0.01]} layers={LAYER_FX}>
              <circleGeometry args={[0.06, 12]} />
              <meshBasicMaterial color="#4A3C32" transparent opacity={0.42 * (1 - dimFactor * 0.7)} />
            </mesh>
          </group>
        );
      })}

      {/* Open vintage suitcase on the pier planks (`pos={[0.0, 0.15, -0.48]}`) + neatly folded keepsakes beside it */}
      <SuitcaseProp pos={[0.0, 0.15, -0.48]} open={true} color="#7A5840" />
      <Box size={[0.24, 0.05, 0.20]} pos={[-0.52, 0.18, -0.54]} rot={[0, 0.18, 0]} color="#B88664" />
      <Box size={[0.22, 0.045, 0.18]} pos={[-0.50, 0.23, -0.52]} rot={[0, -0.10, 0]} color="#687E94" />
      <Box size={[0.20, 0.03, 0.26]} pos={[0.52, 0.17, -0.50]} rot={[0, -0.22, 0]} color="#5C4838" />
      <pointLight position={[0, 1.35, -0.35]} color="#F8CA84" intensity={2.4} distance={5.0} decay={1.8} />

      <AtmosphericParticles3D
        variant="autumn-leaves"
        count={36}
        span={[8.6, 4.2, 7.6]}
        center={[0, 2.0, -2.4]}
        time={time}
        seed={4213}
      />
    </group>
  );
};

/** Shot 14 — Flashback Six Months Earlier: Narrow Amber Door Slit of Silent Tears vs Foreground Glowing Monitor Desk */
export const FlashbackMidnightDoorSlitAndMonitorDeskSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const screenPulse = 1.9 + Math.sin(time * 4.4) * 0.16;
  return (
    <group>
      <Box size={[11.4, 0.20, 8.6]} pos={[0, -0.10, -1.2]} color="#746050" />
      {Array.from({ length: 15 }).map((_, idx) => (
        <Box
          key={`fplank-${idx}`}
          size={[0.018, 0.006, 8.2]}
          pos={[-4.5 + idx * 0.64, 0.003, -1.2]}
          color="#524236"
          shadow={false}
        />
      ))}
      <Box size={[11.4, 3.8, 0.22]} pos={[0, 1.9, -3.85]} color="#8C8278" />
      <Box size={[0.22, 3.8, 8.6]} pos={[-4.4, 1.9, -1.2]} color="#7A746E" />
      <Box size={[0.22, 3.8, 8.6]} pos={[4.4, 1.9, -1.2]} color="#767E8C" />
      <RoomTrim w={8.8} d={8.2} h={3.65} backZ={-3.85} leftX={-4.4} color="#58483C" />

      {/* BACKGROUND LEFT ALCOVE (`x = -0.96, z = -2.56`): Warm inner washroom/study with HALF-AJAR DOOR leaving a narrow vertical light slit! */}
      <group position={[-0.96, 0, -2.06]}>
        {/* Partition wall separating dark hallway/study from the warm lit inner room */}
        <Box size={[1.86, 3.65, 0.18]} pos={[-1.52, 1.82, 0]} color="#687282" />
        <Box size={[0.72, 3.65, 0.18]} pos={[0.82, 1.82, 0]} color="#687282" />
        <Box size={[1.08, 0.92, 0.18]} pos={[-0.06, 3.19, 0]} color="#687282" />
        {/* Doorframe jambs */}
        <Box size={[0.08, 2.74, 0.22]} pos={[-0.58, 1.37, 0]} color="#544234" />
        <Box size={[0.08, 2.74, 0.22]} pos={[0.46, 1.37, 0]} color="#544234" />
        {/* Half-closed wooden door leaving a clear 0.56m wide viewing gap (`xLocal in [-0.54, +0.02]`) so Hà curled on the floor inside is clearly framed! */}
        <group position={[0.44, 1.35, 0.02]} rotation={[0, -0.58, 0]}>
          <Box size={[0.92, 2.68, 0.05]} pos={[-0.46, 0, 0]} color="#6A5340" />
          <Cyl r={0.022} h={0.07} pos={[-0.82, -0.18, 0.05]} rot={[Math.PI / 2, 0, 0]} color="#C8A66A" />
        </group>
        {/* Warm tiled wainscot, towel bar & warm amber ceiling bulb inside the alcove (`zLocal = -1.65`) */}
        <Box size={[2.2, 1.35, 0.06]} pos={[-0.1, 0.68, -1.68]} color="#C8BCAA" />
        <Cyl r={0.012} h={0.64} pos={[-0.56, 1.28, -1.60]} rot={[0, 0, Math.PI / 2]} color="#9AA4B0" />
        <Box size={[0.38, 0.46, 0.04]} pos={[-0.56, 1.04, -1.58]} color="#D8CFC2" />
        {/* Warm amber light wedge spilling across the dark floorboards through the ajar doorway */}
        <mesh position={[-0.22, 0.012, 0.48]} rotation={[-Math.PI / 2, 0, -0.14]} layers={LAYER_FX}>
          <planeGeometry args={[0.72, 1.56]} />
          <meshBasicMaterial color="#FFD894" transparent opacity={0.26} />
        </mesh>
        <pointLight position={[-0.18, 2.15, -0.82]} color="#F8C67A" intensity={2.7} distance={4.8} decay={1.8} />
      </group>

      {/* Center dividing bookcase pillar between hallway & foreground right work desk */}
      <Box size={[0.32, 3.65, 1.42]} pos={[0.04, 1.82, -1.82]} color="#6C7686" />
      <StuffedBookshelf pos={[2.46, 0, -2.28]} rotY={-0.18} w={1.12} h={2.02} />
      <DetailedCityWindow
        pos={[2.38, 1.92, -3.70]}
        w={1.88}
        h={1.68}
        skyColor="#485E84"
        curtainColor="#5A667E"
        isNight={true}
      />

      {/* FOREGROUND RIGHT STUDY DESK at [0.92, 0, -0.86], w=1.18, d=0.66 (back edge -1.19 -> An sits at z=-1.31, 12cm clear!) */}
      <group position={[0.92, 0, -0.86]}>
        <Box size={[1.18, 0.05, 0.66]} pos={[0, 0.725, 0]} color="#685240" />
        {([-0.52, 0.52] as const).map((lx) =>
          ([-0.26, 0.26] as const).map((lz, zIdx) => (
            <Box key={`sdleg-${lx}-${zIdx}`} size={[0.05, 0.70, 0.05]} pos={[lx, 0.35, lz]} color="#4B3B2E" />
          ))
        )}
        {/* Office chair behind desk at zLocal = -0.49 (`world z = -1.35`) */}
        <group position={[0, 0, -0.49]}>
          <Box size={[0.44, 0.05, 0.42]} pos={[0, 0.44, 0]} color="#485260" />
          <Cyl r={0.03} h={0.38} pos={[0, 0.23, 0]} color="#343B46" />
          <Box size={[0.48, 0.04, 0.06]} pos={[0, 0.04, 0]} color="#343B46" />
          <Box size={[0.06, 0.04, 0.48]} pos={[0, 0.04, 0]} color="#343B46" />
          <Box size={[0.42, 0.46, 0.05]} pos={[0, 0.70, -0.19]} rot={[-0.08, 0, 0]} color="#485260" />
        </group>
        {/* Wide glowing cobalt monitor facing An (`-Z`), keyboard, mouse & cold coffee mug */}
        <Cyl r={0.09} h={0.02} pos={[0, 0.76, 0.14]} color="#323842" />
        <Box size={[0.04, 0.18, 0.04]} pos={[0, 0.85, 0.16]} color="#323842" />
        <Box size={[0.64, 0.38, 0.035]} pos={[0, 0.99, 0.14]} color="#2A303A" />
        <mesh position={[0, 0.99, 0.118]} rotation={[0, Math.PI, 0]} layers={LAYER_FX}>
          <planeGeometry args={[0.58, 0.33]} />
          <meshBasicMaterial color="#9AC4F8" />
        </mesh>
        <Box size={[0.34, 0.016, 0.12]} pos={[-0.04, 0.758, -0.08]} color="#3A424E" />
        <Box size={[0.06, 0.02, 0.09]} pos={[0.22, 0.758, -0.08]} color="#3A424E" />
        <DrinkMugProp pos={[-0.42, 0.75, -0.04]} seed={4214} steam={false} time={time} />
        <pointLight position={[0, 1.02, -0.08]} color="#92BEF6" intensity={screenPulse} distance={2.8} decay={2.0} />
      </group>
    </group>
  );
};

/** Shot 15 — Rainy Evening Curbside: Opening Her Own Umbrella Alone Without Waiting to Be Picked Up */
export const RainyEveningSidewalkSoloUmbrellaStopSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const rip1 = 0.20 + ((time * 0.62) % 1) * 0.52;
  const rip2 = 0.18 + (((time * 0.62) + 0.48) % 1) * 0.54;
  return (
    <group>
      <mesh position={[0, 9.5, -21]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#4A5F80" />
      </mesh>
      <UrbanApartmentFacade pos={[-5.4, 3.8, -11.8]} width={10.2} height={7.6} seed={4215} isNight={true} floors={4} cols={4} />
      <UrbanApartmentFacade pos={[5.5, 3.8, -12.4]} width={10.6} height={7.6} seed={4216} isNight={true} floors={4} cols={5} />
      <OverheadWires y={5.1} spanX={15.4} zPositions={[-4.5, -8.0, -11.0]} sag={0.44} />
      <PainterlyTree pos={[-4.9, 0, -4.8]} seed={4225} mood="rainy" scale={1.14} time={time} />
      <PainterlyTree pos={[5.4, 0, -5.6]} seed={4226} mood="rainy" scale={1.08} time={time} />

      {/* Wet sidewalk (`y = 0, z in [-1.35, +2.8]`) + dark wet asphalt roadway (`y = -0.14, z < -1.35`) */}
      <Box size={[18.5, 0.28, 4.4]} pos={[0, -0.14, 0.85]} color="#747E8D" />
      <Box size={[18.5, 0.22, 7.2]} pos={[0, -0.24, -4.95]} color="#525D6E" />
      <Box size={[18.5, 0.18, 0.24]} pos={[0, -0.05, -1.36]} color="#8C96A6" />
      {Array.from({ length: 14 }).map((_, idx) => (
        <Box
          key={`pave15-${idx}`}
          size={[0.024, 0.01, 4.0]}
          pos={[-6.5 + idx * 1.0, 0.004, 0.8]}
          color="#464E5C"
          shadow={false}
        />
      ))}

      {/* Glowing wet puddle reflections & expanding raindrop rings on sidewalk */}
      {[
        { x: -1.25, z: 0.42, r: rip1 },
        { x: 1.38, z: -0.28, r: rip2 },
      ].map((pd, pIdx) => (
        <group key={`pud-${pIdx}`} position={[pd.x, 0.007, pd.z]}>
          <mesh rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
            <circleGeometry args={[0.62, 24]} />
            <meshBasicMaterial color="#6880A0" transparent opacity={0.32} />
          </mesh>
          <mesh position={[0, 0.002, 0]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
            <ringGeometry args={[pd.r, pd.r + 0.024, 24]} />
            <meshBasicMaterial color="#DCE8F8" transparent opacity={0.34} />
          </mesh>
        </group>
      ))}

      {/* Brick storefront overhang & warm bakery/bookshop window behind sidewalk (`x = -2.35, z = 1.65` / `-2.2`) */}
      <group position={[-2.65, 0, -0.86]}>
        <Cyl r={0.055} h={2.56} pos={[-1.08, 1.28, -0.34]} color="#36404E" />
        <Cyl r={0.055} h={2.56} pos={[1.08, 1.28, -0.34]} color="#36404E" />
        <Box size={[2.46, 0.09, 1.18]} pos={[0, 2.58, 0.10]} rot={[0.10, 0, 0]} color="#4B5B70" />
        <Box size={[1.38, 0.07, 0.42]} pos={[0, 0.45, 0.16]} color="#765B46" />
        <Box size={[0.08, 0.44, 0.36]} pos={[-0.54, 0.22, 0.16]} color="#323B48" />
        <Box size={[0.08, 0.44, 0.36]} pos={[0.54, 0.22, 0.16]} color="#323B48" />
      </group>

      <StreetLampProp pos={[2.25, 0, -1.08]} rotY={Math.PI} height={4.3} lit={true} />
      <VintageBicycleProp pos={[2.86, 0, -0.78]} rotY={-0.38} frameColor="#5C748A" hasFrontBasket={true} />

      {/* Streaming car taillight & headlight ribbons on far wet roadway + 28m lane crowd pedestrians */}
      {[-3.2, 2.4].map((cx, cIdx) => {
        const driftX = ((cx + time * (cIdx === 0 ? 3.2 : -2.8) + 12) % 24) - 12;
        return (
          <mesh key={`streak-${cIdx}`} position={[driftX, 0.36, -3.4 - cIdx * 1.1]} layers={LAYER_FX}>
            <planeGeometry args={[1.45, 0.12]} />
            <meshBasicMaterial color={cIdx === 0 ? "#F28B78" : "#FFE6AC"} transparent opacity={0.48} />
          </mesh>
        );
      })}
      <ProceduralNPC lane={[[-14, 0, -2.3], [14, 0, -2.3]]} speed={0.86} seed={4251} isBlank={true} time={time} />
      <ProceduralNPC lane={[[14, 0, -2.9], [-14, 0, -2.9]]} speed={0.78} seed={4252} isBlank={true} time={time} />
      <ProceduralNPC lane={[[-14, 0, 1.55], [14, 0, 1.55]]} speed={0.72} seed={4253} isBlank={true} time={time} />
    </group>
  );
};

/** Shot 16 — Surreal Mindscape #5: Stopped Clockwork Hall & Unravelled Plank Footbridge Across Misty Chasm */
export const SurrealUnravellingBridgeClockworkHallSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const slowTime = time * 0.22;
  return (
    <group>
      <mesh position={[0, 9.5, -21]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#4D4348" />
      </mesh>
      <SurrealClockworkGears pos={[0, 3.0, -6.2]} scale={1.36} time={slowTime} tint="#B8905A" />

      {/* Left cliff ledge (`x in [-5.8, -0.88]`) where An reaches out vs empty Right cliff ledge (`x in [+1.25, +5.8]`) */}
      <group position={[-3.34, 0, -0.85]}>
        <Box size={[4.92, 1.8, 3.6]} pos={[0, -0.90, 0]} color="#5C5350" />
        <Box size={[4.96, 0.08, 3.64]} pos={[0, 0.02, 0]} color="#7A6E66" />
        <Cyl r={0.055} h={1.08} pos={[2.28, 0.54, -0.46]} color="#4A3E36" />
        <Cyl r={0.055} h={1.08} pos={[2.28, 0.54, 0.46]} color="#4A3E36" />
      </group>
      <group position={[3.52, 0, -0.85]}>
        <Box size={[4.56, 1.8, 3.6]} pos={[0, -0.90, 0]} color="#545058" />
        <Box size={[4.60, 0.08, 3.64]} pos={[0, 0.02, 0]} color="#6E6A74" />
        <Cyl r={0.055} h={1.08} pos={[-2.12, 0.54, -0.46]} color="#46424C" />
        <Cyl r={0.055} h={1.08} pos={[-2.12, 0.54, 0.46]} color="#46424C" />
        {/* Empty extinguished lantern post & faint suitcase imprint on the far cliff */}
        <Cyl r={0.04} h={2.25} pos={[-1.45, 1.12, -0.62]} color="#48444E" />
        <Box size={[0.24, 0.30, 0.24]} pos={[-1.45, 2.28, -0.62]} color="#5E6472" />
      </group>

      {/* Dismantled wooden suspension bridge planks drifting downward into the chasm mist */}
      {Array.from({ length: 7 }).map((_, pIdx) => {
        const px = -0.78 + pIdx * 0.32;
        const drop = pIdx >= 2 && pIdx <= 5 ? (0.35 + (pIdx - 1) * 0.22 + u * 0.38) : 0.02;
        const tilt = pIdx >= 2 && pIdx <= 5 ? (pIdx % 2 === 0 ? 0.36 : -0.42) : 0;
        return (
          <Box
            key={`bplank-${pIdx}`}
            size={[0.22, 0.045, 0.92]}
            pos={[px, -drop, -0.85]}
            rot={[tilt * 0.4, 0, tilt]}
            color="#765B46"
          />
        );
      })}
      {/* Broken slack golden-amber rope threads hanging down from the left bridge posts */}
      {[-0.46, 0.46].map((rz, rIdx) => (
        <group key={`rope-${rIdx}`} position={[-1.06, 0.96, -0.85 + rz]}>
          <Cyl r={0.010} h={0.96} pos={[0.38, -0.26, 0]} rot={[0, 0, -1.04]} color="#C89A62" />
          <Cyl r={0.009} h={0.78} pos={[0.88, -0.74, 0]} rot={[0, 0, -0.52]} color="#B88852" />
        </group>
      ))}

      <pointLight position={[-1.2, 2.2, 0.8]} color="#F8C67E" intensity={2.5} distance={6.0} decay={1.8} />
      {/* Receding stone bridge pylons & floating unlit brass lanterns suspended in the chasm mist */}
      {[
        { x: -3.2, y: -1.4, z: -4.2, h: 3.6 },
        { x: 3.4, y: -1.6, z: -4.6, h: 3.4 },
        { x: -1.8, y: -2.2, z: -7.4, h: 4.2 },
        { x: 2.1, y: -2.0, z: -7.8, h: 4.0 },
      ].map((pl, lIdx) => (
        <group key={`chasm-pylon-${lIdx}`} position={[pl.x, pl.y, pl.z]}>
          <Box size={[0.72, pl.h, 0.72]} pos={[0, 0, 0]} color="#4A444C" />
          <Box size={[0.84, 0.14, 0.84]} pos={[0, pl.h / 2 + 0.06, 0]} color="#5E565E" />
        </group>
      ))}
      <AtmosphericParticles3D variant="embers" count={34} span={[8.4, 4.4, 6.6]} center={[0, 1.4, -1.8]} time={time} seed={4216} />
    </group>
  );
};

/** Shot 17 — Overcast Morning Dining Table: Unlit Pendant Lamp, Packed Suitcase by the Arch & House Key Placed Gently on Wood */
export const OvercastMorningKeyOnDiningTableSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      <Box size={[12.0, 0.20, 8.0]} pos={[0, -0.10, -0.5]} color="#826C5A" />
      {Array.from({ length: 15 }).map((_, idx) => (
        <Box
          key={`mplank-${idx}`}
          size={[0.018, 0.006, 7.6]}
          pos={[-4.5 + idx * 0.64, 0.003, -0.5]}
          color="#5D4B3D"
          shadow={false}
        />
      ))}
      <Box size={[12.0, 3.8, 0.22]} pos={[0, 1.9, -2.48]} color="#A8A49E" />
      <Box size={[0.22, 3.8, 8.0]} pos={[-4.55, 1.9, -0.5]} color="#96928C" />
      <Box size={[0.22, 3.8, 8.0]} pos={[4.55, 1.9, -0.5]} color="#96928C" />
      <RoomTrim w={9.1} d={7.6} h={3.65} backZ={-2.48} leftX={-4.55} color="#645446" />

      {/* Cool overcast morning city window + WallACUnit + StuffedBookshelf */}
      <DetailedCityWindow
        pos={[-2.15, 1.88, -2.34]}
        w={2.22}
        h={1.84}
        skyColor="#9BB0C6"
        curtainColor="#7A8494"
        isNight={false}
      />
      <WallACUnit pos={[2.25, 2.86, -2.24]} />
      <StuffedBookshelf pos={[-2.68, 0, -1.58]} rotY={0.28} w={1.04} h={1.96} />

      {/* Packed upright suitcase & folded camel coat waiting calmly beside the right hallway doorway (`x = 1.98, z = -1.58`) */}
      <SuitcaseProp pos={[1.98, 0.19, -1.58]} rot={[0, -0.36, 0]} color="#7A5840" />
      <Box size={[0.26, 0.08, 0.36]} pos={[1.98, 0.42, -1.58]} rot={[0, -0.36, 0]} color="#B89672" />

      {/* Long walnut dining table (`tableW = 1.92, tableD = 0.68` at `[0, 0, -0.82]`; chairs at `x = ±1.18`, zero clipping!) */}
      <group position={[0, 0, -0.82]}>
        <Box size={[2.92, 0.016, 1.52]} pos={[0, 0.008, 0]} color="#8C8074" shadow={false} />
        <Box size={[1.92, 0.055, 0.68]} pos={[0, 0.725, 0]} color="#765B46" />
        <Box size={[1.84, 0.028, 0.22]} pos={[0, 0.755, 0]} color="#CEC6B6" />
        {([-0.88, 0.88] as const).map((lx) =>
          ([-0.27, 0.27] as const).map((lz, zIdx) => (
            <Box key={`kleg-${lx}-${zIdx}`} size={[0.06, 0.70, 0.06]} pos={[lx, 0.35, lz]} color="#5A4434" />
          ))
        )}
        {([-1, 1] as const).map((side) => (
          <group key={`kchair-${side}`} position={[side * 1.18, 0, 0]}>
            <Box size={[0.42, 0.05, 0.42]} pos={[0, 0.44, 0]} color="#68503E" />
            <Box size={[0.05, 0.44, 0.05]} pos={[-0.17, 0.22, -0.17]} color="#543F30" />
            <Box size={[0.05, 0.44, 0.05]} pos={[0.17, 0.22, -0.17]} color="#543F30" />
            <Box size={[0.05, 0.44, 0.05]} pos={[-0.17, 0.22, 0.17]} color="#543F30" />
            <Box size={[0.05, 0.44, 0.05]} pos={[0.17, 0.22, 0.17]} color="#543F30" />
            <Box size={[0.045, 0.48, 0.045]} pos={[side * 0.18, 0.70, -0.16]} color="#5C4636" />
            <Box size={[0.045, 0.48, 0.045]} pos={[side * 0.18, 0.70, 0.16]} color="#5C4636" />
            <Box size={[0.04, 0.08, 0.38]} pos={[side * 0.18, 0.90, 0]} color="#68503E" />
          </group>
        ))}
        {/* Two untouched morning tea mugs + THE BRASS HOUSE KEY RING resting clearly on the table runner! */}
        <DrinkMugProp pos={[-0.68, 0.76, -0.06]} seed={4217} steam={true} time={time} />
        <DrinkMugProp pos={[0.68, 0.76, 0.04]} seed={4218} steam={false} time={time} />
        <group position={[0.22, 0.772, 0.02]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.036, 0.006, 8, 20]} />
            <meshStandardMaterial color="#D6B268" roughness={0.45} metalness={0.4} />
          </mesh>
          <Box size={[0.075, 0.008, 0.018]} pos={[-0.062, 0, 0.01]} rot={[0, 0.22, 0]} color="#D6B268" />
          <Box size={[0.068, 0.008, 0.016]} pos={[-0.058, 0, -0.016]} rot={[0, -0.18, 0]} color="#C0C8D2" />
        </group>
      </group>

      {/* Switched-OFF cold pendant lamp above the morning table + Sideboard with one missing photo frame & wall clock at 07:15 */}
      <group position={[0, 2.02, -0.82]}>
        <Cyl r={0.008} h={1.58} pos={[0, 0.79, 0]} color="#3A3632" />
        <mesh>
          <sphereGeometry args={[0.26, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.52]} />
          <meshStandardMaterial color="#8E8274" roughness={0.9} side={THREE.DoubleSide} />
        </mesh>
      </group>
      <group position={[0.05, 2.34, -2.34]}>
        <Cyl r={0.21} h={0.055} pos={[0, 0, 0]} rot={[Math.PI / 2, 0, 0]} color="#5C4A3B" />
        <Cyl r={0.175} h={0.06} pos={[0, 0, 0.005]} rot={[Math.PI / 2, 0, 0]} color="#EBE5D8" />
        <Box size={[0.014, 0.11, 0.01]} pos={[0.05, 0, 0.042]} rot={[0, 0, -Math.PI / 2]} color="#2B2928" shadow={false} />
        <Box size={[0.014, 0.08, 0.01]} pos={[-0.04, -0.03, 0.042]} rot={[0, 0, 0.95]} color="#2B2928" shadow={false} />
      </group>
      <group position={[2.46, 0, -2.06]}>
        <Box size={[1.28, 0.80, 0.44]} pos={[0, 0.40, 0]} color="#685240" />
        <Box size={[0.58, 0.66, 0.03]} pos={[-0.30, 0.40, 0.23]} color="#5A4535" />
        <Box size={[0.58, 0.66, 0.03]} pos={[0.30, 0.40, 0.23]} color="#5A4535" />
        {/* Only ONE photo frame left standing; pale rectangular dust imprint where the second frame stood */}
        <Box size={[0.18, 0.22, 0.03]} pos={[-0.28, 0.92, -0.04]} rot={[-0.12, 0.18, 0]} color="#523F32" />
        <Box size={[0.20, 0.006, 0.08]} pos={[0.24, 0.804, -0.04]} color="#9E8B78" shadow={false} />
      </group>
    </group>
  );
};

/** Shot 18 — Dawn Apartment Terrazzo Stairwell & Courtyard Archway: Walking Down & Out With Suitcase While Partner Watches Above */
export const DawnApartmentStairwellSuitcaseExitSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      <mesh position={[0, 9.5, -21]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#8DA2BC" />
      </mesh>
      <UrbanApartmentFacade pos={[-5.2, 3.8, -12.2]} width={10.0} height={7.6} seed={4218} isNight={false} floors={4} cols={4} />
      <UrbanApartmentFacade pos={[5.4, 3.8, -12.8]} width={10.4} height={7.6} seed={4219} isNight={false} floors={4} cols={5} />
      <OverheadWires y={5.2} spanX={15.2} zPositions={[-5.2, -8.6, -11.4]} sag={0.42} />
      <PainterlyTree pos={[-4.6, 0, -5.8]} seed={4228} mood="dusk" scale={1.14} time={time} />
      <PainterlyTree pos={[4.9, 0, -6.4]} seed={4229} mood="dusk" scale={1.10} time={time} />

      {/* Terrazzo courtyard & ground lobby floor (`y = 0`) + sidewalk & morning street */}
      <Box size={[14.6, 0.24, 9.4]} pos={[0, -0.12, -1.4]} color="#88909C" />
      {Array.from({ length: 12 }).map((_, idx) => (
        <Box
          key={`tseam-${idx}`}
          size={[0.02, 0.006, 8.8]}
          pos={[-5.5 + idx * 1.0, 0.004, -1.4]}
          color="#646C78"
          shadow={false}
        />
      ))}

      {/* UPPER MEZZANINE LANDING (`y = 1.36, x in [-3.4, -0.65], z in [-2.45, -1.15]`) + DESCENDING TERRAZZO STAIRS */}
      <group position={[0, 0, 0]}>
        <Box size={[2.86, 1.36, 1.36]} pos={[-2.08, 0.68, -1.82]} color="#9B968E" />
        <Box size={[2.92, 0.06, 1.42]} pos={[-2.08, 1.37, -1.82]} color="#AEA89E" />
        {/* Wrought-iron upper landing balustrade where An leans (`x = -1.56, y = 1.38, z = -1.26`) */}
        <Box size={[2.76, 0.05, 0.06]} pos={[-2.04, 2.30, -1.16]} color="#3E4654" />
        {Array.from({ length: 11 }).map((_, bIdx) => (
          <Cyl key={`ubal-${bIdx}`} r={0.013} h={0.92} pos={[-3.32 + bIdx * 0.25, 1.84, -1.16]} color="#465060" />
        ))}
        {/* 7 descending terrazzo stair steps from `x = -0.65` down to `x = +1.10` (`z = -1.72`) */}
        {Array.from({ length: 7 }).map((_, sIdx) => {
          const sh = 1.18 - sIdx * 0.17;
          return (
            <Box
              key={`stair-${sIdx}`}
              size={[0.28, sh, 1.18]}
              pos={[-0.52 + sIdx * 0.25, sh / 2, -1.72]}
              color={sIdx % 2 === 0 ? "#A6A096" : "#989288"}
            />
          );
        })}
        {/* Slanted stair handrail */}
        <Cyl r={0.018} h={2.12} pos={[0.24, 1.26, -1.14]} rot={[0, 0, 0.96]} color="#3E4654" />
      </group>

      {/* PIERCED APARTMENT COURTYARD PORTAL & MAILBOX BANK (`z = -3.15`) framing the open dawn street beyond! */}
      <Box size={[3.6, 4.2, 0.34]} pos={[-3.85, 2.1, -3.15]} color="#9A9288" />
      <Box size={[3.6, 4.2, 0.34]} pos={[3.85, 2.1, -3.15]} color="#9A9288" />
      <Box size={[4.2, 0.96, 0.34]} pos={[0, 3.72, -3.15]} color="#9A9288" />
      {/* Grid of 8 metal apartment mailboxes on right lobby pier */}
      <group position={[2.46, 1.48, -2.95]}>
        <Box size={[0.88, 0.68, 0.14]} pos={[0, 0, 0]} color="#627080" />
        {[-0.28, -0.09, 0.09, 0.28].map((mx, mIdx) =>
          [-0.16, 0.16].map((my, yIdx) => (
            <Box key={`mbox-${mIdx}-${yIdx}`} size={[0.16, 0.24, 0.02]} pos={[mx, my, 0.075]} color="#78889A" />
          ))
        )}
      </group>

      {/* Wrought-iron courtyard gate leaves swung open + stairwell electric utility meter boxes & conduit pipes */}
      {([-1, 1] as const).map((side) => (
        <group
          key={`cgate-${side}`}
          position={[side * 1.98, 0, -3.15]}
          rotation={[0, side < 0 ? 0.82 : -0.88, 0]}
        >
          <Box size={[0.96, 0.05, 0.05]} pos={[-side * 0.48, 2.18, 0]} color="#38414E" />
          <Box size={[0.96, 0.05, 0.05]} pos={[-side * 0.48, 0.18, 0]} color="#38414E" />
          {[0.12, 0.32, 0.52, 0.72, 0.90].map((gx, gIdx) => (
            <Cyl key={`gbar-${gIdx}`} r={0.013} h={2.02} pos={[-side * gx, 1.18, 0]} color="#3F4858" />
          ))}
        </group>
      ))}
      <group position={[-2.92, 1.48, -2.94]}>
        <Box size={[0.52, 0.68, 0.14]} pos={[0, 0, 0]} color="#7D8692" />
        <Cyl r={0.018} h={2.45} pos={[-0.16, 0.48, -0.02]} color="#68707C" />
        <Cyl r={0.018} h={2.45} pos={[0.16, 0.48, -0.02]} color="#68707C" />
        <mesh position={[0, 0.10, 0.075]} layers={LAYER_FX}>
          <planeGeometry args={[0.32, 0.22]} />
          <meshBasicMaterial color="#BAC8D8" />
        </mesh>
      </group>

      <VintageBicycleProp pos={[2.22, 0, -1.85]} rotY={-0.46} frameColor="#6A8074" hasCrate={true} />
      <StreetLampProp pos={[-1.95, 0, -4.45]} height={4.3} lit={false} />
      <ProceduralNPC lane={[[-14, 0, -5.2], [14, 0, -5.2]]} speed={0.76} seed={4258} isBlank={true} time={time} />
      <ProceduralNPC lane={[[14, 0, -6.1], [-14, 0, -6.1]]} speed={0.70} seed={4259} isBlank={true} time={time} />
    </group>
  );
};
