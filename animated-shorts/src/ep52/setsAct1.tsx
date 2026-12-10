// EP52 Act I — Auteur Engine v3.1 (>= 650 Lines, 1943 Abraham Wald Bomber Hangar, Bookstore vs Shuttered Cafés & Phantom Airfield)
// Topic: "Thiên kiến ‘Chiếc máy bay trở về’" (Survivorship Bias · Abraham Wald 1943)
// Shots 01, 02, 04, 05, 06 (Shot 03 is <PsychologyConceptPlate index="01" motif="wald-red-bullet-plane" />)
import React from "react";
import * as THREE from "three";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look, type V3 } from "../engine/Stage";
import { POSES } from "../engine/ling/poseRig";
import {
  chiaroscuroWallLook,
  lonelyNightRoomLook,
  melancholyAlleyLook,
  mutedOfficeLook,
  rainyDuskStreetLook,
} from "../engine/ling/moods";
import {
  AtmosphericParticles3D,
  DetailedCityWindow,
  DrinkMugProp,
  OverheadWires,
  PainterlyTree,
  ProceduralNPC,
  RoomTrim,
  StreetLampProp,
  StuffedBookshelf,
  SurrealMirrorWaterFloor,
  UrbanApartmentFacade,
  VintageBicycleProp,
  VintageBomberModel3D,
  WallACUnit,
  WallPosterCluster,
} from "../engine/ling/decor3d";

export const rainyBookstoreVsShutteredRowLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#4B5D78",
  fogNear: 7.0,
  fogFar: 30,
  sun: { pos: [2.8, 5.4, 3.2], color: "#F6CB8E", intensity: 1.44, shadow: 14 },
  hemi: { sky: "#7C92B4", ground: "#4C5568", intensity: 0.84 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.38,
};

export const hangar1943BomberInspectionLook: Look = {
  ...melancholyAlleyLook,
  fog: "#625C58",
  fogNear: 7.4,
  fogFar: 31,
  sun: { pos: [-3.2, 5.8, 3.6], color: "#FFD296", intensity: 1.52, shadow: 15 },
  hemi: { sky: "#B8AE9E", ground: "#56524E", intensity: 0.84 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.48,
  aperture: 0.38,
};

export const waldDraftingBenchLook: Look = {
  ...chiaroscuroWallLook,
  fog: "#5A5550",
  fogNear: 6.6,
  fogFar: 27,
  sun: { pos: [2.2, 4.8, 3.2], color: "#FFD59C", intensity: 1.48, shadow: 13 },
  hemi: { sky: "#C0B29E", ground: "#524C48", intensity: 0.83 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.48,
  aperture: 0.42,
};

export const surrealPhantomBomberMarshLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#4E5F78",
  fogNear: 7.2,
  fogFar: 32,
  sun: { pos: [-2.6, 5.4, -6.0], color: "#EAC692", intensity: 1.42, shadow: 15 },
  hemi: { sky: "#8398B8", ground: "#495468", intensity: 0.83 },
  ambient: 0.18,
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.36,
};

export const midnightStudioSuccessScreenLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#4A5A74",
  fogNear: 6.4,
  fogFar: 26,
  sun: { pos: [-2.4, 4.6, 2.8], color: "#C8DCF8", intensity: 1.36, shadow: 12 },
  hemi: { sky: "#8298BE", ground: "#52505C", intensity: 0.82 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.48,
  aperture: 0.40,
};

/** Authentic 1943 Industrial Green-Enamel Dome Pendant Lamp (half-sphere dome + warm bulb halo — zero coneGeometry!) */
const IndustrialEnamelPendantLamp: React.FC<{
  pos: V3;
  cordLen?: number;
  shadeColor?: string;
  intensity?: number;
}> = ({ pos, cordLen = 1.15, shadeColor = "#4C6458", intensity = 2.9 }) => (
  <group position={pos}>
    <Cyl r={0.06} h={0.04} pos={[0, cordLen, 0]} color="#454A52" />
    <Cyl r={0.010} h={cordLen} pos={[0, cordLen / 2, 0]} color="#34383E" />
    <Cyl r={0.048} h={0.07} pos={[0, 0.05, 0]} color="#5A6068" />
    <mesh position={[0, 0, 0]} castShadow>
      <sphereGeometry args={[0.29, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.50]} />
      <meshStandardMaterial color={shadeColor} roughness={0.78} side={THREE.DoubleSide} />
    </mesh>
    <mesh position={[0, -0.03, 0]} layers={LAYER_FX}>
      <sphereGeometry args={[0.072, 12, 10]} />
      <meshBasicMaterial color="#FFF4CE" />
    </mesh>
    <mesh position={[0, -0.06, 0]} layers={LAYER_FX}>
      <sphereGeometry args={[0.34, 14, 10]} />
      <meshBasicMaterial color="#FFD996" transparent opacity={0.22} depthWrite={false} />
    </mesh>
    <pointLight position={[0, -0.16, 0]} color="#F8CA82" intensity={intensity} distance={6.8} decay={1.8} />
  </group>
);

/** Reusable 1943 Riveted Steel Hangar Arch Column & Diagonal Gusset Brace */
const HangarSteelTrussColumn: React.FC<{ pos: V3; h?: number }> = ({ pos, h = 4.5 }) => (
  <group position={pos}>
    <Box size={[0.22, h, 0.24]} pos={[-0.14, h / 2, 0]} color="#56606C" />
    <Box size={[0.22, h, 0.24]} pos={[0.14, h / 2, 0]} color="#4B5460" />
    {[0.6, 1.3, 2.0, 2.7, 3.4, 4.1].map((by, idx) => (
      <group key={`brace-${idx}`} position={[0, by, 0]}>
        <Box size={[0.32, 0.05, 0.18]} pos={[0, 0, 0]} color="#646F7C" />
        <Box size={[0.34, 0.045, 0.14]} pos={[0, 0.32, 0]} rot={[0, 0, idx % 2 === 0 ? 0.68 : -0.68]} color="#5C6672" />
      </group>
    ))}
    <Box size={[0.64, 0.10, 0.44]} pos={[0, 0.05, 0]} color="#48505A" />
  </group>
);

/** Shot 01 — Rainy Dusk Avenue: Glowing Golden Trophy Bookstore Showcase vs Shuttered Neighborhood Café Storefronts */
export const BookstoreTrophyWindowVsShutteredRowSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const stripFlutter = Math.sin(time * 3.4) * 0.06;
  return (
    <group>
      <mesh position={[0, 9.4, -20]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#4F6486" />
      </mesh>
      <mesh position={[0, 2.6, -18.8]} layers={LAYER_FX}>
        <planeGeometry args={[58, 6.2]} />
        <meshBasicMaterial color="#8A7C86" transparent opacity={0.26} />
      </mesh>

      {/* Wet slate-grey asphalt road, granite curb & tiled sidewalk */}
      <Box size={[24.0, 0.20, 6.4]} pos={[0, -0.14, 1.95]} color="#586476" />
      <Box size={[24.0, 0.24, 5.6]} pos={[0, -0.10, -1.35]} color="#778292" />
      <Box size={[24.0, 0.14, 0.16]} pos={[0, -0.01, 0.42]} color="#8E98A6" />
      {Array.from({ length: 18 }).map((_, idx) => (
        <Box
          key={`sw-seam-${idx}`}
          size={[0.022, 0.008, 4.2]}
          pos={[-6.8 + idx * 0.80, 0.022, -1.25]}
          color="#5D6776"
          shadow={false}
        />
      ))}
      {[-5.2, -2.6, 0.0, 2.6, 5.2].map((lx, idx) => (
        <Box key={`dash-${idx}`} size={[1.18, 0.008, 0.12]} pos={[lx, -0.036, 1.85]} color="#C8C2B2" shadow={false} />
      ))}

      {/* Rain puddles & expanding concentric droplet ripples along wet sidewalk & gutter */}
      {[
        [-1.85, 0.12, 0.62],
        [0.42, 0.06, 0.54],
        [2.15, 0.18, 0.48],
      ].map(([px, pz, rad], pIdx) => (
        <group key={`pud-${pIdx}`} position={[px, 0.026, pz]}>
          <mesh rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
            <circleGeometry args={[rad, 24]} />
            <meshBasicMaterial color={pIdx === 2 ? "#B89A6E" : "#647892"} transparent opacity={0.34} />
          </mesh>
          {[0, 1].map((rIdx) => {
            const p = (time * 0.52 + pIdx * 0.31 + rIdx * 0.5) % 1;
            const rr = 0.08 + p * rad * 0.92;
            return (
              <mesh key={`rip-${rIdx}`} position={[0, 0.003, 0]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
                <ringGeometry args={[rr, rr + 0.020, 24]} />
                <meshBasicMaterial color="#DCE8F8" transparent opacity={(1 - p) * 0.36} />
              </mesh>
            );
          })}
        </group>
      ))}

      {/* LEFT SIDE: TWO SHUTTERED NEIGHBORHOOD CAFÉ STOREFRONTS WITH PAPER LEASE STRIPS (ZERO TEXT!) */}
      <group position={[-1.95, 0.02, -2.02]}>
        <Box size={[4.25, 3.85, 0.34]} pos={[0, 1.92, -0.22]} color="#7E8796" />
        <Box size={[4.35, 0.24, 0.46]} pos={[0, 3.12, -0.06]} color="#646E7C" />
        <Box size={[0.26, 3.20, 0.42]} pos={[-2.02, 1.60, -0.05]} color="#687280" />
        <Box size={[0.24, 3.20, 0.42]} pos={[0.02, 1.60, -0.05]} color="#687280" />
        <Box size={[0.26, 3.20, 0.42]} pos={[2.02, 1.60, -0.05]} color="#687280" />

        {/* Two closed corrugated iron rolling shutters (`cửa cuốn`) */}
        {([-1.0, 1.02] as const).map((sx, sIdx) => (
          <group key={`shut-${sIdx}`} position={[sx, 0, 0]}>
            <Box size={[1.76, 0.28, 0.32]} pos={[0, 2.74, 0.06]} color="#545E6C" />
            <Box size={[1.72, 2.62, 0.08]} pos={[0, 1.31, -0.02]} color="#6D7786" />
            {Array.from({ length: 15 }).map((_, rIdx) => (
              <Box
                key={`slat-${rIdx}`}
                size={[1.70, 0.032, 0.03]}
                pos={[0, 0.16 + rIdx * 0.165, 0.03]}
                color="#56606E"
                shadow={false}
              />
            ))}
            {/* Heavy brass padlock on bottom shutter hasp */}
            <Box size={[0.08, 0.10, 0.05]} pos={[0, 0.12, 0.06]} color="#9E8454" />
            {/* Blank cream & faded-red "for lease" paper strips taped diagonally across shutter (zero text!) */}
            <group position={[0.04, 1.52, 0.05]} rotation={[0, 0, sIdx === 0 ? -0.14 : 0.11]}>
              <Box size={[0.74, 0.22, 0.012]} pos={[0, 0, 0]} color="#DFD7C6" />
              <Box size={[0.14, 0.04, 0.016]} pos={[-0.31, 0.09, 0.004]} rot={[0, 0, 0.4]} color="#B65B4C" />
              <Box size={[0.14, 0.04, 0.016]} pos={[0.31, -0.08, 0.004]} rot={[0, 0, -0.3]} color="#B65B4C" />
              <Box size={[0.48, 0.024, 0.015]} pos={[0, 0.04, 0.003]} color="#8C8376" shadow={false} />
              <Box size={[0.36, 0.020, 0.015]} pos={[-0.04, -0.03, 0.003]} color="#9E9588" shadow={false} />
            </group>
            {/* Second half-peeled fluttering paper notice strip */}
            <group position={[-0.42, 1.12, 0.06]} rotation={[stripFlutter, 0, 0.22 + stripFlutter * 0.5]}>
              <Box size={[0.28, 0.36, 0.010]} pos={[0, -0.14, 0]} color="#D8CEBC" />
              <Box size={[0.09, 0.03, 0.014]} pos={[0, 0.02, 0.003]} color="#B65B4C" />
            </group>
          </group>
        ))}

        {/* Unlit furled canvas awning, copper downspout, dual utility meters & stacked upside-down café stools */}
        <Cyl r={0.09} h={3.92} pos={[0, 2.94, 0.22]} rot={[0, 0, Math.PI / 2]} color="#544842" />
        {/* Copper rainwater downspout & rusted electric meter boxes on center brick pilaster */}
        <Cyl r={0.036} h={3.10} pos={[-1.98, 1.55, 0.18]} color="#5E6A74" />
        {[0.65, 1.45, 2.25].map((cy, cIdx) => (
          <Box key={`clamp-${cIdx}`} size={[0.10, 0.04, 0.08]} pos={[-1.98, cy, 0.16]} color="#48525C" />
        ))}
        <group position={[0.02, 1.48, 0.18]}>
          <Box size={[0.20, 0.28, 0.10]} pos={[0, 0.16, 0]} color="#68727E" />
          <Cyl r={0.055} h={0.04} pos={[0, 0.18, 0.05]} rot={[Math.PI / 2, 0, 0]} color="#9BA8B6" />
          <Box size={[0.18, 0.24, 0.09]} pos={[0, -0.16, 0]} color="#5E6772" />
          <Cyl r={0.009} h={0.85} pos={[0.06, -0.58, -0.02]} color="#48505A" />
        </group>

        <group position={[-1.42, 0, 0.44]}>
          <Box size={[0.36, 0.04, 0.36]} pos={[0, 0.42, 0]} color="#765B46" />
          {([-0.14, 0.14] as const).map((lx) =>
            ([-0.14, 0.14] as const).map((lz, zIdx) => (
              <Box key={`st1-${lx}-${zIdx}`} size={[0.04, 0.42, 0.04]} pos={[lx, 0.21, lz]} color="#584334" />
            ))
          )}
          {/* Second stool stacked upside-down on top */}
          <group position={[0.02, 0.86, 0.01]} rotation={[Math.PI, 0.24, 0]}>
            <Box size={[0.34, 0.04, 0.34]} pos={[0, 0.40, 0]} color="#82654E" />
            {([-0.13, 0.13] as const).map((lx) =>
              ([-0.13, 0.13] as const).map((lz, zIdx) => (
                <Box key={`st2-${lx}-${zIdx}`} size={[0.038, 0.40, 0.038]} pos={[lx, 0.20, lz]} color="#5C4636" />
              ))
            )}
          </group>
        </group>

        {/* Abandoned folded sidewalk A-frame chalkboard & lidded rain bin by the shuttered corner */}
        <group position={[1.56, 0, 0.42]} rotation={[0, -0.28, 0.14]}>
          <Box size={[0.48, 0.78, 0.04]} pos={[0, 0.39, 0]} color="#5E4838" />
          <Box size={[0.40, 0.62, 0.045]} pos={[0, 0.41, 0]} color="#3E464A" />
        </group>
        <group position={[-2.18, 0, 0.36]}>
          <Cyl r={0.20} r2={0.17} h={0.56} pos={[0, 0.28, 0]} color="#56606C" />
          <Cyl r={0.215} h={0.04} pos={[0, 0.57, 0]} color="#4A535E" />
        </group>
      </group>

      {/* Cast-iron curbside storm drain grate & rainy transit bollard */}
      <group position={[-0.78, -0.02, 0.56]}>
        <Box size={[0.58, 0.02, 0.32]} pos={[0, 0, 0]} color="#424A56" />
        {[-0.20, -0.10, 0.0, 0.10, 0.20].map((gx, gIdx) => (
          <Box key={`grate-${gIdx}`} size={[0.03, 0.024, 0.26]} pos={[gx, 0.002, 0]} color="#2E343E" />
        ))}
      </group>
      <Cyl r={0.048} h={0.72} pos={[0.64, 0.36, 0.28]} color="#525C68" />
      <Cyl r={0.054} h={0.06} pos={[0.64, 0.68, 0.28]} color="#C8A862" />

      {/* RIGHT SIDE: WARM SPOTLIGHTED BOOKSTORE DISPLAY WINDOW STACKED WITH GOLDEN TROPHY PEDESTALS */}
      <group position={[1.95, 0.02, -1.96]}>
        <Box size={[3.48, 3.95, 0.86]} pos={[0, 1.98, -0.38]} color="#6A5544" />
        {/* Framed display window casing (pierced showcase alcove) */}
        <Box size={[3.28, 0.62, 0.48]} pos={[0, 0.31, 0.04]} color="#584436" />
        <Box size={[3.32, 0.56, 0.52]} pos={[0, 3.04, 0.04]} color="#584436" />
        <Box size={[0.34, 2.22, 0.48]} pos={[-1.48, 1.68, 0.04]} color="#584436" />
        <Box size={[0.34, 2.22, 0.48]} pos={[1.48, 1.68, 0.04]} color="#584436" />
        {/* Warm ochre interior backdrop + stuffed bookshelves behind showcase */}
        <Box size={[2.76, 2.18, 0.08]} pos={[0, 1.68, -0.58]} color="#B89E7A" />
        <StuffedBookshelf pos={[-0.76, 0.62, -0.46]} w={1.12} h={1.86} />
        <StuffedBookshelf pos={[0.76, 0.62, -0.46]} w={1.12} h={1.86} />

        {/* Three velvet-draped stepped display pedestals crowned with gleaming golden trophies & stacked hardcover books */}
        {[
          { x: -0.78, h: 0.46, cupScale: 0.88, col: "#8C4840" },
          { x: 0.0, h: 0.68, cupScale: 1.16, col: "#7A3B36" },
          { x: 0.78, h: 0.52, cupScale: 0.94, col: "#8C4840" },
        ].map((ped, idx) => (
          <group key={`ped-${idx}`} position={[ped.x, 0.62, -0.06]}>
            <Box size={[0.56, ped.h, 0.42]} pos={[0, ped.h / 2, 0]} color={ped.col} />
            <Box size={[0.60, 0.04, 0.46]} pos={[0, ped.h + 0.02, 0]} color="#D6B46E" />
            {/* Stacked gilded biography books */}
            <Box size={[0.34, 0.055, 0.24]} pos={[0, ped.h + 0.068, 0]} color="#4B5F78" />
            <Box size={[0.32, 0.052, 0.22]} pos={[0.01, ped.h + 0.122, -0.01]} rot={[0, 0.08, 0]} color="#9E5242" />
            <Box size={[0.30, 0.050, 0.21]} pos={[-0.01, ped.h + 0.174, 0.01]} rot={[0, -0.06, 0]} color="#D8AE5C" />
            {/* Gleaming brass trophy chalice on top */}
            <group position={[0, ped.h + 0.20, 0]} scale={[ped.cupScale, ped.cupScale, ped.cupScale]}>
              <Cyl r={0.075} r2={0.095} h={0.05} pos={[0, 0.025, 0]} color="#4A3A2C" />
              <Cyl r={0.024} h={0.10} pos={[0, 0.10, 0]} color="#E6BE68" />
              <Cyl r={0.10} r2={0.045} h={0.14} pos={[0, 0.21, 0]} color="#F2CC74" />
              <mesh position={[0, 0.22, 0]} layers={LAYER_FX}>
                <sphereGeometry args={[0.15, 12, 10]} />
                <meshBasicMaterial color="#FFE29A" transparent opacity={0.26} depthWrite={false} />
              </mesh>
            </group>
          </group>
        ))}

        {/* Warm interior showcase glow & protective plate glass reflection */}
        <pointLight position={[0, 2.38, 0.05]} color="#FAD089" intensity={3.4} distance={6.2} decay={1.8} />
        <mesh position={[0, 1.68, 0.24]} layers={LAYER_FX}>
          <planeGeometry args={[2.62, 2.12]} />
          <meshBasicMaterial color="#FFF0C8" transparent opacity={0.14} />
        </mesh>
      </group>

      {/* Street environment: UrbanApartmentFacade backdrop, streetlamp, parked bicycle, trees, overhead wires & distant commuter */}
      <UrbanApartmentFacade pos={[-4.6, 0, -6.8]} width={8.4} height={9.2} seed={5201} isNight={true} floors={4} cols={5} />
      <UrbanApartmentFacade pos={[4.6, 0, -7.2]} width={8.4} height={9.6} seed={5202} isNight={true} floors={4} cols={5} />
      <StreetLampProp pos={[0.04, 0.02, -1.52]} height={4.2} lit={true} />
      <VintageBicycleProp pos={[-3.38, 0.02, -1.28]} rotY={0.28} frameColor="#586E82" hasFrontBasket={true} />
      <PainterlyTree pos={[-4.55, 0.02, -1.45]} seed={5211} mood="rainy" scale={1.15} time={time} />
      <PainterlyTree pos={[4.68, 0.02, -1.52]} seed={5212} mood="rainy" scale={1.10} time={time} />
      <OverheadWires y={4.45} spanX={14} zPositions={[-1.8, -0.4]} sag={0.32} />
      <ProceduralNPC lane={[[-15, 0.02, -3.4], [15, 0.02, -3.4]]} speed={0.82} seed={5203} isBlank={true} time={time} />
    </group>
  );
};

/** Shot 02 — Atmospheric 1943 Mechanical & Drafting Hangar With Suspended Red-Bullet-Riddled VintageBomberModel3D */
export const Hangar1943SuspendedBomberInspectionSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const sway = Math.sin(time * 0.9) * 0.014;
  return (
    <group>
      {/* Oiled concrete hangar deck with painted yellow-ochre safety bay lines & steel drainage trench */}
      <Box size={[14.8, 0.24, 10.6]} pos={[0, -0.12, -1.2]} color="#767D88" />
      {Array.from({ length: 13 }).map((_, idx) => (
        <Box
          key={`hseam-${idx}`}
          size={[0.024, 0.008, 9.8]}
          pos={[-5.4 + idx * 0.90, 0.004, -1.2]}
          color="#585F6A"
          shadow={false}
        />
      ))}
      <Box size={[5.8, 0.009, 0.09]} pos={[0.15, 0.005, 0.45]} color="#C8A660" shadow={false} />
      <Box size={[5.8, 0.009, 0.09]} pos={[0.15, 0.005, -2.95]} color="#C8A660" shadow={false} />
      <Box size={[10.4, 0.012, 0.28]} pos={[0, 0.006, 1.38]} color="#4E5560" shadow={false} />

      {/* Tall corrugated hangar rear doors (`z = -4.15`) + frosted clerestory windows + side brick/steel walls */}
      <Box size={[14.8, 4.9, 0.26]} pos={[0, 2.45, -4.18]} color="#888E98" />
      {Array.from({ length: 18 }).map((_, cIdx) => (
        <Box
          key={`corr-${cIdx}`}
          size={[0.08, 3.25, 0.06]}
          pos={[-5.1 + cIdx * 0.60, 1.64, -4.02]}
          color="#6D7480"
        />
      ))}
      {/* Frosted clerestory upper factory windows casting dusty amber beams */}
      {[-3.6, -1.2, 1.2, 3.6].map((wx, wIdx) => (
        <group key={`clere-${wIdx}`} position={[wx, 3.82, -4.02]}>
          <Box size={[1.88, 0.88, 0.08]} pos={[0, 0, 0]} color="#4B535E" />
          <mesh position={[0, 0, 0.05]} layers={LAYER_FX}>
            <planeGeometry args={[1.72, 0.72]} />
            <meshBasicMaterial color="#F2D8AA" transparent opacity={0.58} />
          </mesh>
        </group>
      ))}
      <Box size={[0.28, 4.9, 10.6]} pos={[-5.45, 2.45, -1.2]} color="#7D838E" />
      <Box size={[0.28, 4.9, 10.6]} pos={[5.45, 2.45, -1.2]} color="#7D838E" />

      {/* Riveted steel arch columns & overhead gantry crane beam (far off center x = ±4.35 -> zero occlusion!) */}
      <HangarSteelTrussColumn pos={[-4.35, 0, -3.25]} h={4.6} />
      <HangarSteelTrussColumn pos={[4.35, 0, -3.25]} h={4.6} />
      <HangarSteelTrussColumn pos={[-4.35, 0, 0.35]} h={4.6} />
      <HangarSteelTrussColumn pos={[4.35, 0, 0.35]} h={4.6} />
      <Box size={[9.2, 0.24, 0.28]} pos={[0, 4.32, -1.56]} color="#525B68" />
      <Box size={[9.2, 0.18, 0.22]} pos={[0, 4.36, -3.25]} color="#4D5662" />

      {/* SUSPENDED 1943 VINTAGE BOMBER MODEL (`showRedHits={true}`) HUNG ON STEEL CABLES */}
      <Cyl r={0.012} h={2.16} pos={[-0.58, 3.24, -1.56]} color="#3E444E" />
      <Cyl r={0.012} h={2.16} pos={[0.92, 3.24, -1.56]} color="#3E444E" />
      <Cyl r={0.028} h={0.14} pos={[-0.58, 2.42, -1.56]} color="#8C744E" />
      <Cyl r={0.028} h={0.14} pos={[0.92, 2.42, -1.56]} color="#8C744E" />
      <VintageBomberModel3D
        pos={[0.16, 2.02 + sway, -1.56]}
        rotY={0.22}
        pitch={0.06}
        roll={-0.08 + sway * 0.5}
        scale={1.26}
        showRedHits={true}
        brokenWing={false}
        time={time}
      />

      {/* Timber maintenance scaffolding catwalk & ladder behind right wing */}
      <group position={[2.55, 0, -2.28]}>
        {([-0.72, 0.72] as const).map((px) =>
          ([-0.38, 0.38] as const).map((pz, zIdx) => (
            <Box key={`scaf-${px}-${zIdx}`} size={[0.08, 1.88, 0.08]} pos={[px, 0.94, pz]} color="#6E5642" />
          ))
        )}
        <Box size={[1.62, 0.07, 0.88]} pos={[0, 1.54, 0]} color="#866A52" />
        <Box size={[1.62, 0.05, 0.05]} pos={[0, 1.88, -0.38]} color="#6E5642" />
        {[0.32, 0.64, 0.96, 1.28].map((ry, rIdx) => (
          <Box key={`rung-${rIdx}`} size={[0.42, 0.04, 0.04]} pos={[-0.74, ry, 0]} color="#785E48" />
        ))}
      </group>

      {/* Left Chalk-Slate Statistical Board (geometric wing silhouette + red hit bars vs blank engine box — ZERO text!) */}
      <group position={[-2.78, 0, -2.42]} rotation={[0, 0.32, 0]}>
        <Box size={[0.07, 1.92, 0.07]} pos={[-0.78, 0.96, 0]} color="#5C4636" />
        <Box size={[0.07, 1.92, 0.07]} pos={[0.78, 0.96, 0]} color="#5C4636" />
        <Box size={[1.68, 1.08, 0.06]} pos={[0, 1.34, 0]} color="#46544E" />
        <Box size={[1.76, 0.06, 0.12]} pos={[0, 0.78, 0.04]} color="#6A523E" />
        {/* Abstract chalk schematic bars on LAYER_FX */}
        <mesh position={[-0.36, 1.42, 0.036]} layers={LAYER_FX}>
          <planeGeometry args={[0.62, 0.14]} />
          <meshBasicMaterial color="#DCE2DC" transparent opacity={0.78} />
        </mesh>
        {[-0.56, -0.44, -0.30, -0.18].map((dx, dIdx) => (
          <mesh key={`rbar-${dIdx}`} position={[dx, 1.12, 0.038]} layers={LAYER_FX}>
            <planeGeometry args={[0.07, 0.24 + (dIdx % 2) * 0.10]} />
            <meshBasicMaterial color="#C84B42" />
          </mesh>
        ))}
        <mesh position={[0.38, 1.28, 0.038]} layers={LAYER_FX}>
          <ringGeometry args={[0.16, 0.185, 24]} />
          <meshBasicMaterial color="#E6C274" />
        </mesh>
      </group>

      {/* Foreground & quadrant lived-in hangar props: rolling mechanic tool chest, wing-rib jig, air compressor & oil drums */}
      <group position={[-2.35, 0, 0.36]} rotation={[0, 0.38, 0]}>
        <Box size={[0.88, 0.78, 0.48]} pos={[0, 0.45, 0]} color="#8E483E" />
        {[0.24, 0.44, 0.64].map((dy, dIdx) => (
          <Box key={`drw-${dIdx}`} size={[0.78, 0.14, 0.03]} pos={[0, dy, 0.25]} color="#743A32" />
        ))}
        <Cyl r={0.06} h={0.05} pos={[-0.34, 0.06, 0.18]} rot={[0, 0, Math.PI / 2]} color="#2E343C" />
        <Cyl r={0.06} h={0.05} pos={[0.34, 0.06, 0.18]} rot={[0, 0, Math.PI / 2]} color="#2E343C" />
        {/* Wrenches & brass oil can resting on top of mechanic cart */}
        <Box size={[0.24, 0.02, 0.05]} pos={[-0.18, 0.85, 0.04]} rot={[0, 0.32, 0]} color="#9BA4B0" />
        <Cyl r={0.045} r2={0.032} h={0.12} pos={[0.22, 0.90, -0.04]} color="#B89452" />
      </group>

      {/* Left-bay aluminum wing-spar assembly bench & horizontal air-compressor tank */}
      <group position={[-3.55, 0, -1.08]} rotation={[0, 0.22, 0]}>
        <Box size={[1.38, 0.06, 0.62]} pos={[0, 0.78, 0]} color="#6E5844" />
        {([-0.60, 0.60] as const).map((lx) =>
          ([-0.24, 0.24] as const).map((lz, zIdx) => (
            <Box key={`jleg-${lx}-${zIdx}`} size={[0.06, 0.76, 0.06]} pos={[lx, 0.38, lz]} color="#524032" />
          ))
        )}
        {[-0.42, -0.14, 0.14, 0.42].map((rx, rIdx) => (
          <mesh key={`rib-${rIdx}`} position={[rx, 0.94, 0]} rotation={[0, Math.PI / 2, 0]}>
            <torusGeometry args={[0.13, 0.014, 8, 18, Math.PI]} />
            <meshStandardMaterial color="#9BA6B4" roughness={0.55} />
          </mesh>
        ))}
        <Box size={[1.16, 0.03, 0.04]} pos={[0, 0.94, 0]} color="#85909E" />
      </group>

      <group position={[3.18, 0, -0.25]}>
        <Cyl r={0.28} h={0.86} pos={[0, 0.43, 0]} color="#536678" />
        <Cyl r={0.29} h={0.04} pos={[0, 0.58, 0]} color="#687C90" />
        <Cyl r={0.26} h={0.82} pos={[0.58, 0.41, -0.34]} color="#7A6852" />
        {/* Horizontal cylindrical air compressor & pressure gauge */}
        <Cyl r={0.18} h={0.78} pos={[-0.36, 0.26, 0.64]} rot={[0, 0.3, Math.PI / 2]} color="#5C6E64" />
        <Cyl r={0.08} h={0.14} pos={[-0.36, 0.48, 0.64]} color="#424B54" />
        <Cyl r={0.045} h={0.03} pos={[-0.24, 0.52, 0.72]} rot={[Math.PI / 2, 0, 0]} color="#ECE6D8" />
      </group>

      {/* Wall-mounted hangar fire-hose reel & electrical knife-switch box on rear wall */}
      <group position={[3.95, 1.56, -4.00]}>
        <mesh>
          <torusGeometry args={[0.24, 0.045, 8, 22]} />
          <meshStandardMaterial color="#96463E" roughness={0.8} />
        </mesh>
        <Cyl r={0.07} h={0.10} pos={[0, 0, 0]} rot={[Math.PI / 2, 0, 0]} color="#58606A" />
        <Box size={[0.28, 0.38, 0.12]} pos={[-0.64, 0.12, 0.02]} color="#525A64" />
      </group>

      {/* Two Military Officers (NO hats! `hair="tuft"`, olive/slate uniforms via head tones) pointing up at red wing dots */}
      <ProceduralNPC
        pos={[-1.08, 0, -1.32]}
        rotY={0.48}
        seed={5221}
        mode="stand"
        poseOverride={POSES.waveSensor}
        isBlank={false}
        time={time}
      />
      <ProceduralNPC
        pos={[1.36, 0, -1.28]}
        rotY={-0.54}
        seed={5222}
        mode="stand"
        poseOverride={POSES.standElbowsOut}
        isBlank={false}
        time={time}
      />

      <IndustrialEnamelPendantLamp pos={[-1.65, 3.18, -1.48]} cordLen={1.12} intensity={2.8} />
      <IndustrialEnamelPendantLamp pos={[1.85, 3.18, -1.48]} cordLen={1.12} intensity={2.8} />
      <AtmosphericParticles3D variant="dust-motes" count={22} span={[7.5, 3.2, 4.8]} center={[0, 1.9, -1.6]} time={time} seed={522} />
    </group>
  );
};

/** Shot 04 — Abraham Wald's 1943 SRG Drafting Table: Pointing Brass Calipers at the Completely UNMARKED Engine Nacelles */
export const WaldDraftingBenchEngineArmorSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const tableW = 1.76;
  const tableD = 0.68;
  const ringPulse = 0.24 + 0.14 * Math.sin(time * 3.2);
  return (
    <group>
      {/* Timber-plank drafting alcove floor + warm muted hangar partition walls */}
      <Box size={[11.6, 0.22, 8.8]} pos={[0, -0.11, -1.1]} color="#7D6956" />
      {Array.from({ length: 15 }).map((_, idx) => (
        <Box
          key={`dplank-${idx}`}
          size={[0.018, 0.006, 8.2]}
          pos={[-4.5 + idx * 0.64, 0.004, -1.1]}
          color="#5B4A3C"
          shadow={false}
        />
      ))}
      <Box size={[11.6, 4.2, 0.24]} pos={[0, 2.1, -3.75]} color="#9B9388" />
      <Box size={[0.24, 4.2, 8.8]} pos={[-4.45, 2.1, -1.1]} color="#8E867C" />
      <Box size={[0.24, 4.2, 8.8]} pos={[4.45, 2.1, -1.1]} color="#8E867C" />
      <RoomTrim w={8.9} d={8.2} h={4.0} backZ={-3.75} leftX={-4.45} color="#5E4C3E" />

      {/* Background wide hangar observation window & full-scale suspended bomber visible behind Wald */}
      <VintageBomberModel3D
        pos={[-0.32, 2.34, -2.72]}
        rotY={0.18}
        pitch={0.04}
        roll={-0.05}
        scale={1.18}
        showRedHits={true}
        brokenWing={false}
        time={time}
      />
      <HangarSteelTrussColumn pos={[-3.65, 0, -3.15]} h={4.1} />
      <HangarSteelTrussColumn pos={[3.65, 0, -3.15]} h={4.1} />

      {/* Left statistical archive shelves, wooden coat stand & olive steel card-catalog filing cabinets */}
      <StuffedBookshelf pos={[-2.62, 0, -2.96]} w={1.24} h={2.12} />
      {/* Wooden coat tree with Wald's tweed overcoat & folded umbrella in left alcove corner */}
      <group position={[-3.48, 0, -2.28]}>
        <Cyl r={0.22} r2={0.26} h={0.05} pos={[0, 0.025, 0]} color="#584334" />
        <Cyl r={0.026} h={1.74} pos={[0, 0.88, 0]} color="#68503E" />
        {[-1, 1].map((side) => (
          <Cyl
            key={`hook-${side}`}
            r={0.012}
            h={0.18}
            pos={[side * 0.07, 1.66, 0]}
            rot={[0, 0, -side * 0.65]}
            color="#B8985A"
          />
        ))}
        <Box size={[0.26, 0.76, 0.12]} pos={[0.09, 1.24, 0.03]} rot={[0, 0, -0.06]} color="#6E6458" />
      </group>

      {/* Auxiliary oak typing cart holding a 1943 mechanical rotary calculator & punch-card trays */}
      <group position={[-1.82, 0, -1.28]} rotation={[0, 0.28, 0]}>
        <Box size={[0.72, 0.04, 0.48]} pos={[0, 0.68, 0]} color="#745944" />
        <Box size={[0.68, 0.035, 0.44]} pos={[0, 0.30, 0]} color="#684F3C" />
        {([-0.31, 0.31] as const).map((lx) =>
          ([-0.20, 0.20] as const).map((lz, zIdx) => (
            <Cyl key={`cleg-${lx}-${zIdx}`} r={0.02} h={0.68} pos={[lx, 0.34, lz]} color="#4A525C" />
          ))
        )}
        {/* Vintage mechanical rotary calculator */}
        <Box size={[0.32, 0.11, 0.26]} pos={[-0.04, 0.755, 0]} color="#525C58" />
        <Cyl r={0.035} h={0.36} pos={[-0.04, 0.82, -0.08]} rot={[0, 0, Math.PI / 2]} color="#68726E" />
        {[-0.09, -0.03, 0.03, 0.09].map((kx, kIdx) => (
          <Box key={`krow-${kIdx}`} size={[0.035, 0.025, 0.14]} pos={[kx - 0.04, 0.815, 0.03]} color="#DFD8C8" />
        ))}
        <Box size={[0.22, 0.09, 0.30]} pos={[0.14, 0.36, 0]} color="#C8B494" />
      </group>

      {/* Right-wall cork pinboard with abstract survival-scatter cards (zero text!) + card-catalog cabinet */}
      <group position={[2.68, 2.08, -3.60]}>
        <Box size={[1.36, 0.92, 0.05]} pos={[0, 0, 0]} color="#5E4838" />
        <Box size={[1.26, 0.82, 0.055]} pos={[0, 0, 0.005]} color="#A88862" />
        {[
          [-0.38, 0.16, "#EAE3D4"],
          [0.04, 0.18, "#E4DCCB"],
          [0.42, 0.12, "#EAE3D4"],
          [-0.22, -0.18, "#DFD6C4"],
          [0.26, -0.16, "#EAE3D4"],
        ].map(([cx, cy, col], pIdx) => (
          <group key={`pcard-${pIdx}`} position={[cx as number, cy as number, 0.038]}>
            <Box size={[0.26, 0.20, 0.008]} pos={[0, 0, 0]} color={col as string} />
            <Cyl r={0.014} h={0.02} pos={[0, 0.07, 0.008]} rot={[Math.PI / 2, 0, 0]} color={pIdx % 2 === 0 ? "#C44B42" : "#D6AE58"} />
          </group>
        ))}
      </group>

      <group position={[2.52, 0, -2.88]}>
        <Box size={[0.92, 1.48, 0.56]} pos={[0, 0.74, 0]} color="#647068" />
        {[0.26, 0.58, 0.90, 1.22].map((fy, fIdx) => (
          <group key={`cab-${fIdx}`} position={[0, fy, 0.29]}>
            <Box size={[0.80, 0.24, 0.03]} pos={[0, 0, 0]} color="#556058" />
            <Box size={[0.16, 0.04, 0.04]} pos={[0, 0.02, 0.02]} color="#C8A86A" />
          </group>
        ))}
      </group>

      {/* OPEN-UNDERNEATH 4-LEGGED OAK DRAFTING TABLE at [0, 0, -0.92] (w=1.76, d=0.68 -> back edge -1.26; Wald sits at z=-1.38!) */}
      <group position={[0, 0, -0.92]}>
        <Box size={[tableW, 0.055, tableD]} pos={[0, 0.725, 0]} color="#7C5F48" />
        {([-0.80, 0.80] as const).map((lx) =>
          ([-0.27, 0.27] as const).map((lz, zIdx) => (
            <Box key={`wleg-${lx}-${zIdx}`} size={[0.065, 0.70, 0.065]} pos={[lx, 0.35, lz]} color="#5A4434" />
          ))
        )}
        {/* Wooden drafting chair centered behind table at [-0.24, 0, -0.48] (`world z = -1.40`) */}
        <group position={[-0.24, 0, -0.48]}>
          <Box size={[0.44, 0.05, 0.42]} pos={[0, 0.44, 0]} color="#684F3C" />
          <Box size={[0.05, 0.44, 0.05]} pos={[-0.18, 0.22, -0.17]} color="#523E2F" />
          <Box size={[0.05, 0.44, 0.05]} pos={[0.18, 0.22, -0.17]} color="#523E2F" />
          <Box size={[0.05, 0.44, 0.05]} pos={[-0.18, 0.22, 0.17]} color="#523E2F" />
          <Box size={[0.05, 0.44, 0.05]} pos={[0.18, 0.22, 0.17]} color="#523E2F" />
          <Box size={[0.42, 0.08, 0.04]} pos={[0, 0.86, -0.19]} color="#684F3C" />
          <Box size={[0.045, 0.42, 0.045]} pos={[-0.17, 0.66, -0.19]} color="#523E2F" />
          <Box size={[0.045, 0.42, 0.045]} pos={[0.17, 0.66, -0.19]} color="#523E2F" />
        </group>

        {/* Unrolled blueprint sheet, T-square, brass calipers, rolled scrolls & scale VintageBomberModel3D */}
        <Box size={[1.22, 0.008, 0.48]} pos={[-0.08, 0.756, 0.02]} color="#EAE3D2" shadow={false} />
        <mesh position={[-0.08, 0.762, 0.02]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
          <planeGeometry args={[1.10, 0.40]} />
          <meshBasicMaterial color="#5A738E" transparent opacity={0.22} />
        </mesh>
        {/* Wooden T-square & brass caliper arms */}
        <Box size={[0.46, 0.014, 0.04]} pos={[-0.52, 0.766, 0.08]} rot={[0, 0.18, 0]} color="#8C6A4A" />
        <Cyl r={0.007} h={0.24} pos={[-0.18, 0.768, -0.06]} rot={[0, 0.42, Math.PI / 2]} color="#D6B266" />
        <Cyl r={0.007} h={0.24} pos={[-0.14, 0.768, -0.02]} rot={[0, 0.12, Math.PI / 2]} color="#D6B266" />
        {/* Rolled linen blueprint tubes on left corner */}
        <Cyl r={0.032} h={0.44} pos={[-0.72, 0.788, -0.12]} rot={[Math.PI / 2, 0, 0.12]} color="#DFD7C4" />
        <Cyl r={0.030} h={0.42} pos={[-0.66, 0.786, -0.14]} rot={[Math.PI / 2, 0, 0.08]} color="#D4CCB8" />
        <DrinkMugProp pos={[0.66, 0.755, -0.14]} seed={5204} steam={true} time={time} />

        {/* Desktop study bomber model on brass stand with golden insight halo pulsing on the UNMARKED engine nacelle */}
        <Cyl r={0.07} h={0.02} pos={[0.14, 0.766, 0.02]} color="#5C4636" />
        <Cyl r={0.012} h={0.10} pos={[0.14, 0.816, 0.02]} color="#B89858" />
        <group position={[0.14, 0.87, 0.02]} rotation={[0, 0.28, 0]}>
          <VintageBomberModel3D
            pos={[0, 0, 0]}
            scale={0.38}
            showRedHits={true}
            brokenWing={false}
            time={time}
          />
          {u > 0.24
            ? ([-0.258, 0.258] as const).map((ex, idx) => (
                <mesh key={`ehalo-${idx}`} position={[ex, -0.008, 0.12]} layers={LAYER_FX}>
                  <ringGeometry args={[0.064, 0.088, 24]} />
                  <meshBasicMaterial color="#FFE08C" transparent opacity={ringPulse + 0.34} side={THREE.DoubleSide} />
                </mesh>
              ))
            : null}
        </group>
      </group>

      <IndustrialEnamelPendantLamp pos={[0.0, 2.32, -0.92]} cordLen={1.48} intensity={3.1} />
      <AtmosphericParticles3D variant="dust-motes" count={18} span={[4.8, 2.4, 3.2]} center={[0, 1.4, -1.0]} time={time} seed={524} />
    </group>
  );
};

/** Shot 05 — Surreal Mindscape #1: Foggy Phantom Marsh Airfield of Unreturned Broken-Wing Bombers & Glowing Engine Wounds */
export const SurrealFoggyPhantomBomberGraveyardSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const wrecks: Array<{ pos: V3; rotY: number; pitch: number; roll: number; scale: number }> = [
    { pos: [-2.18, 0.22, -2.08], rotY: 0.58, pitch: -0.18, roll: 0.32, scale: 0.96 },
    { pos: [0.24, 0.18, -2.42], rotY: -0.44, pitch: 0.14, roll: -0.28, scale: 1.06 },
    { pos: [2.32, 0.20, -1.96], rotY: -1.12, pitch: -0.12, roll: 0.26, scale: 0.92 },
    { pos: [-0.82, 0.16, -3.75], rotY: 0.94, pitch: 0.16, roll: -0.24, scale: 0.88 },
  ];
  return (
    <group>
      <mesh position={[0, 9.5, -21]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#53617A" />
      </mesh>
      <mesh position={[0, 2.4, -19.5]} layers={LAYER_FX}>
        <planeGeometry args={[58, 5.8]} />
        <meshBasicMaterial color="#8E96A8" transparent opacity={0.28} />
      </mesh>

      <SurrealMirrorWaterFloor
        time={time}
        color="#3B4B62"
        rippleCenters={[
          [-2.1, -2.0],
          [0.2, -2.4],
          [2.3, -1.9],
        ]}
      />

      {/* Weathered timber catwalk boardwalk across the mirror marsh (`y = 0.04`, `z = -0.38`) */}
      <group position={[0, 0, -0.38]}>
        <Box size={[6.6, 0.05, 0.84]} pos={[0, 0.035, 0]} color="#6E5846" />
        {Array.from({ length: 22 }).map((_, pIdx) => (
          <Box
            key={`catplank-${pIdx}`}
            size={[0.26, 0.016, 0.88]}
            pos={[-3.15 + pIdx * 0.30, 0.064, 0]}
            color={pIdx % 2 === 0 ? "#7C634E" : "#6A5442"}
          />
        ))}
        {[-2.8, -1.4, 0.0, 1.4, 2.8].map((px, idx) => (
          <group key={`pile-${idx}`} position={[px, 0, -0.44]}>
            <Cyl r={0.055} h={0.78} pos={[0, 0.34, 0]} color="#534134" />
            <Cyl r={0.062} h={0.04} pos={[0, 0.73, 0]} color="#6A5342" />
          </group>
        ))}
        {/* Sagging hemp guide-ropes between timber pilings along far edge of boardwalk */}
        {[-2.1, -0.7, 0.7, 2.1].map((rx, rIdx) => (
          <Cyl
            key={`rope-${rIdx}`}
            r={0.012}
            h={1.40}
            pos={[rx, 0.62, -0.44]}
            rot={[0, 0, Math.PI / 2]}
            color="#9C886C"
          />
        ))}
      </group>

      {/* Sunken airfield windsock mast & drifting wooden wing-rib debris on mirror water */}
      <group position={[-3.25, 0, -3.18]} rotation={[0.08, 0, 0.14]}>
        <Cyl r={0.036} h={2.65} pos={[0, 1.32, 0]} color="#5C6674" />
        <Cyl r={0.14} r2={0.06} h={0.68} pos={[0.34, 2.48, 0]} rot={[0, 0, -1.32]} color="#B66A4E" />
      </group>
      {[
        [-1.12, -1.36, 0.42],
        [1.24, -1.48, -0.35],
        [0.58, -3.12, 0.68],
      ].map(([dx, dz, ry], dIdx) => (
        <group
          key={`flotsam-${dIdx}`}
          position={[dx, 0.02 + Math.sin(time * 1.4 + dIdx) * 0.012, dz]}
          rotation={[0, ry, 0.06]}
        >
          <Box size={[0.52, 0.026, 0.14]} pos={[0, 0, 0]} color="#7D6550" />
          <Box size={[0.18, 0.032, 0.18]} pos={[0.16, 0.018, 0.04]} color="#647282" />
        </group>
      ))}

      {/* Four Silent Unreturned Broken-Wing Bombers (`brokenWing={true}`, `showRedHits={false}`) + glowing fatal engine wounds */}
      {wrecks.map((w, idx) => {
        const pulse = 0.30 + 0.16 * Math.sin(time * 2.6 + idx * 1.4);
        return (
          <group key={`wreck-${idx}`}>
            <VintageBomberModel3D
              pos={w.pos}
              rotY={w.rotY}
              pitch={w.pitch}
              roll={w.roll}
              scale={w.scale}
              showRedHits={false}
              brokenWing={true}
              time={time}
            />
            {/* Quiet amber fracture glow right on the engine/cockpit core — the silent fatal hit that downed them */}
            <mesh position={[w.pos[0], w.pos[1] + 0.12, w.pos[2] + 0.10]} layers={LAYER_FX}>
              <sphereGeometry args={[0.18, 12, 10]} />
              <meshBasicMaterial color="#FFB86C" transparent opacity={pulse} depthWrite={false} />
            </mesh>
          </group>
        );
      })}

      <PainterlyTree pos={[-4.2, 0, -4.6]} seed={5251} mood="rainy" scale={1.18} time={time} />
      <PainterlyTree pos={[4.4, 0, -4.9]} seed={5252} mood="rainy" scale={1.12} time={time} />
      <AtmosphericParticles3D variant="embers" count={26} span={[9.2, 3.6, 6.2]} center={[0, 1.6, -2.2]} time={time} seed={525} />
    </group>
  );
};

/** Shot 06 — 02:00 AM Cramped Studio Apartment: Glowing Guru Screen & Gilded Books vs Rustling Red Overdue Invoices */
export const MidnightTinyStudioSuccessVideoDeskSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const fanRot = Math.sin(time * 1.8) * 0.42;
  const paperLift = Math.sin(time * 5.2) * 0.025;
  return (
    <group>
      {/* Warm muted apartment wood floor + slate-beige plaster walls */}
      <Box size={[10.4, 0.20, 8.2]} pos={[0, -0.10, -0.8]} color="#7D6754" />
      {Array.from({ length: 14 }).map((_, idx) => (
        <Box
          key={`splank-${idx}`}
          size={[0.018, 0.006, 7.6]}
          pos={[-4.2 + idx * 0.64, 0.004, -0.8]}
          color="#5A483A"
          shadow={false}
        />
      ))}
      <Box size={[10.4, 3.7, 0.22]} pos={[0, 1.85, -2.62]} color="#8C939E" />
      <Box size={[0.22, 3.7, 8.2]} pos={[-4.15, 1.85, -0.8]} color="#828994" />
      <Box size={[0.22, 3.7, 8.2]} pos={[4.15, 1.85, -0.8]} color="#828994" />
      <RoomTrim w={8.3} d={7.6} h={3.55} backZ={-2.62} leftX={-4.15} color="#5C4A3C" />

      {/* Rainy city night window, wall AC unit, poster cluster & foreground parallax bookshelf */}
      <DetailedCityWindow
        pos={[-1.92, 1.84, -2.49]}
        w={1.96}
        h={1.76}
        skyColor="#4E658A"
        curtainColor="#687488"
        isNight={true}
      />
      <WallACUnit pos={[1.95, 2.78, -2.38]} />
      <WallPosterCluster pos={[0.24, 1.98, -2.49]} />
      <StuffedBookshelf pos={[-1.58, 0, 0.58]} rotY={0.14} w={1.04} h={1.92} />

      {/* Right corner lived-in clutter: stacked prototype cartons, mini-counter with electric kettle & oscillating fan */}
      <group position={[2.08, 0, -1.96]}>
        <Box size={[0.88, 0.78, 0.48]} pos={[0, 0.39, 0]} color="#685240" />
        <Cyl r={0.09} r2={0.07} h={0.18} pos={[-0.22, 0.87, 0.02]} color="#D6CEC0" />
        <Box size={[0.42, 0.30, 0.36]} pos={[-0.74, 0.15, 0.12]} rot={[0, 0.18, 0]} color="#B69C7A" />
        <Box size={[0.38, 0.28, 0.34]} pos={[-0.72, 0.44, 0.10]} rot={[0, -0.12, 0]} color="#A88E6C" />
        {/* Oscillating standing fan blowing softly toward the desk */}
        <group position={[0.24, 0.78, 0.06]}>
          <Cyl r={0.11} h={0.03} pos={[0, 0.015, 0]} color="#545C68" />
          <Cyl r={0.016} h={0.28} pos={[0, 0.15, 0]} color="#6A7280" />
          <group position={[0, 0.30, 0]} rotation={[0, fanRot - 0.55, 0]}>
            <mesh>
              <torusGeometry args={[0.15, 0.012, 8, 22]} />
              <meshStandardMaterial color="#7C8694" roughness={0.7} />
            </mesh>
            <Box size={[0.24, 0.035, 0.01]} pos={[0, 0, 0]} rot={[0, 0, time * 14]} color="#9BA6B4" />
          </group>
        </group>
      </group>

      {/* Crooked sneakers, wall coat rack, single floor futon pallet & power strip */}
      <group position={[-2.35, 0.03, -1.45]} rotation={[0, 0.34, 0]}>
        <Box size={[0.11, 0.06, 0.26]} pos={[-0.08, 0, 0]} color="#54687E" />
        <Box size={[0.11, 0.06, 0.26]} pos={[0.09, 0, 0.05]} rot={[0, -0.26, 0]} color="#54687E" />
      </group>
      <Box size={[0.26, 0.03, 0.07]} pos={[0.82, 0.015, -1.12]} color="#E6E0D4" />

      {/* Left wall hooks with hung hoodie, canvas backpack & light switch plate */}
      <group position={[-4.02, 1.62, -1.25]} rotation={[0, Math.PI / 2, 0]}>
        <Box size={[0.78, 0.09, 0.04]} pos={[0, 0, 0]} color="#644E3D" />
        <Box size={[0.26, 0.64, 0.09]} pos={[-0.20, -0.34, 0.05]} rot={[0, 0, 0.04]} color="#53687E" />
        <Box size={[0.28, 0.36, 0.14]} pos={[0.20, -0.26, 0.07]} color="#8C6E52" />
        <Box size={[0.09, 0.13, 0.025]} pos={[0.68, -0.34, 0.01]} color="#EAE4D8" />
        <Box size={[0.03, 0.05, 0.03]} pos={[0.68, -0.34, 0.02]} color="#C4BDB0" />
      </group>

      {/* Right-side low wooden futon pallet bed with folded slate blanket & pillow */}
      <group position={[2.46, 0, -0.36]} rotation={[0, -0.06, 0]}>
        <Box size={[1.12, 0.10, 1.86]} pos={[0, 0.05, 0]} color="#765C46" />
        <Box size={[1.04, 0.12, 1.78]} pos={[0, 0.16, 0]} color="#DFD8CA" />
        <Box size={[1.06, 0.08, 1.18]} pos={[0, 0.23, 0.26]} color="#5E738A" />
        <Box size={[0.64, 0.10, 0.36]} pos={[0, 0.26, -0.62]} rot={[0.08, 0.04, 0]} color="#EFEAE0" />
      </group>

      {/* OPEN-UNDERNEATH 4-LEGGED STUDIO DESK at [0, 0, -1.04] (w=1.48, d=0.66 -> back edge -1.37; Minh sits at z=-1.49!) */}
      <group position={[0, 0, -1.04]}>
        <Box size={[1.48, 0.05, 0.66]} pos={[0, 0.72, 0]} color="#765B46" />
        {([-0.66, 0.66] as const).map((lx) =>
          ([-0.26, 0.26] as const).map((lz, zIdx) => (
            <Box key={`sleg-${lx}-${zIdx}`} size={[0.055, 0.70, 0.055]} pos={[lx, 0.35, lz]} color="#564132" />
          ))
        )}
        {/* Desk chair behind desk at [0, 0, -0.47] (`world z = -1.51`) */}
        <group position={[0, 0, -0.47]}>
          <Box size={[0.42, 0.05, 0.40]} pos={[0, 0.44, 0]} color="#525C6A" />
          <Cyl r={0.025} h={0.42} pos={[0, 0.21, 0]} color="#3E4652" />
          <Box size={[0.46, 0.03, 0.05]} pos={[0, 0.02, 0]} color="#3E4652" />
          <Box size={[0.05, 0.03, 0.46]} pos={[0, 0.02, 0]} color="#3E4652" />
          <Box size={[0.40, 0.38, 0.04]} pos={[0, 0.72, -0.19]} color="#525C6A" />
        </group>

        {/* Laptop playing golden seminar video (`phoneGlow <= 0.32`), gilded books & rustling red overdue invoices */}
        <Box size={[0.38, 0.016, 0.26]} pos={[-0.02, 0.752, -0.02]} color="#5E6774" />
        <group position={[-0.02, 0.76, 0.10]} rotation={[0.24, 0, 0]}>
          <Box size={[0.38, 0.25, 0.014]} pos={[0, 0.125, 0]} color="#4A525E" />
          <mesh position={[0, 0.125, -0.010]} rotation={[0, Math.PI, 0]} layers={LAYER_FX}>
            <planeGeometry args={[0.34, 0.21]} />
            <meshBasicMaterial color="#D8C292" transparent opacity={0.32} />
          </mesh>
        </group>
        <pointLight position={[-0.02, 0.96, -0.14]} color="#B8D2F2" intensity={1.4} distance={2.8} decay={2.0} />

        {/* Stack of gilded "overnight millionaire" books on left vs red-flagged overdue bills on right */}
        <Box size={[0.26, 0.045, 0.19]} pos={[-0.48, 0.768, 0.04]} rot={[0, 0.12, 0]} color="#C8A252" />
        <Box size={[0.25, 0.042, 0.18]} pos={[-0.47, 0.812, 0.03]} rot={[0, -0.06, 0]} color="#8C483E" />
        <group position={[0.44, 0.756, -0.04]}>
          <Box size={[0.24, 0.028, 0.18]} pos={[0, 0.014, 0]} color="#DFD8CA" />
          <Box size={[0.07, 0.032, 0.04]} pos={[-0.08, 0.016, -0.07]} color="#C44B42" />
          <Box
            size={[0.22, 0.008, 0.16]}
            pos={[0.01, 0.034 + Math.max(0, paperLift), 0.01]}
            rot={[paperLift * 1.4, 0.08, paperLift]}
            color="#EFE9DC"
          />
        </group>
        <DrinkMugProp pos={[0.56, 0.746, 0.16]} seed={5206} steam={false} time={time} />
      </group>
    </group>
  );
};
