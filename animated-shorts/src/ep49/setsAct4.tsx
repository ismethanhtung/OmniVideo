// EP49 Act IV — Auteur Engine v3.1 (6:00 PM Sharp Golden Laptop Close, Sunset Plaza Breeze, Unhurried Noodle Stall & Firefly River Pier Finale)
// Shots 19, 20, 21, 22, 23, 24
import React from "react";
import * as THREE from "three";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look, type V3 } from "../engine/Stage";
import {
  melancholyAlleyLook,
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
  OverheadWires,
  PainterlyTree,
  ParkBenchProp,
  ProceduralNPC,
  RoomTrim,
  StreetLampProp,
  StreetNoodleCartProp,
  StuffedBookshelf,
  SurrealClockworkGears,
  SurrealFloatingFrames,
  SurrealMirrorWaterFloor,
  UrbanApartmentFacade,
  VintageBicycleProp,
  WallACUnit,
  WallPosterCluster,
} from "../engine/ling/decor3d";

export const sixPmGoldenOfficeExitLook: Look = {
  ...melancholyAlleyLook,
  fog: "#A48E7A",
  fogNear: 7.0,
  fogFar: 30,
  sun: { pos: [-3.8, 4.6, 2.2], color: "#FFD28E", intensity: 1.62, shadow: 14 },
  hemi: { sky: "#D8BE9E", ground: "#5E6472", intensity: 0.85 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.38,
};

export const sunsetPlazaThresholdBreezeLook: Look = {
  ...melancholyAlleyLook,
  fog: "#C6A47E",
  fogNear: 7.4,
  fogFar: 33,
  sun: { pos: [-3.0, 6.2, -12.0], color: "#FFD698", intensity: 1.74, shadow: 16 },
  hemi: { sky: "#DFC4A2", ground: "#626A7C", intensity: 0.86 },
  ambient: 0.19,
  exposure: 1.00,
  bloom: 0.50,
  aperture: 0.36,
};

export const warmNoodleStallUnhurriedLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#4B5970",
  fogNear: 6.8,
  fogFar: 29,
  sun: { pos: [-2.2, 5.0, 2.8], color: "#F2CA8E", intensity: 1.40, shadow: 14 },
  hemi: { sky: "#7C90AE", ground: "#4A5264", intensity: 0.82 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.38,
};

export const surrealFireflyStoppedClockPierLook: Look = {
  ...nostalgicDuskLook,
  fog: "#525870",
  fogNear: 7.2,
  fogFar: 31,
  sun: { pos: [-2.4, 5.2, -8.0], color: "#FFD296", intensity: 1.48, shadow: 14 },
  hemi: { sky: "#A8A2BA", ground: "#4A566C", intensity: 0.82 },
  ambient: 0.18,
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.36,
};

export const macroRiverPierTwilightLook: Look = {
  ...nostalgicDuskLook,
  fog: "#5E5A6E",
  fogNear: 6.8,
  fogFar: 28,
  sun: { pos: [-2.4, 3.8, 2.2], color: "#FFD496", intensity: 1.56, shadow: 12 },
  hemi: { sky: "#C6AEAE", ground: "#525C72", intensity: 0.84 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.46,
};

export const craneFinaleRiverPromenadeLook: Look = {
  ...melancholyAlleyLook,
  fog: "#847882",
  fogNear: 8.0,
  fogFar: 35,
  sun: { pos: [-2.5, 6.4, -16.0], color: "#FFD496", intensity: 1.68, shadow: 16 },
  hemi: { sky: "#CBB2A8", ground: "#566278", intensity: 0.85 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.36,
};

/** Open-Underneath 4-Legged Sunset Office Desk Bank (`w = 1.24, d = 0.66`) Placed Flanking the Wide 2.10m Center Aisle */
const SunsetFlankingOfficeDesk: React.FC<{
  pos: V3;
  laptopClosed?: boolean;
  time: number;
}> = ({ pos, laptopClosed = false, time }) => (
  <group position={pos}>
    <Box size={[1.24, 0.046, 0.66]} pos={[0, 0.725, 0]} color="#8A745E" />
    {([-0.56, 0.56] as const).map((lx) =>
      ([-0.27, 0.27] as const).map((lz, zIdx) => (
        <Box key={`sleg-${lx}-${zIdx}`} size={[0.045, 0.71, 0.045]} pos={[lx, 0.355, lz]} color="#4E5664" />
      ))
    )}
    <group position={[0, 0, -0.49]}>
      <Box size={[0.42, 0.055, 0.40]} pos={[0, 0.43, 0]} color="#4E5A6C" />
      <Box size={[0.38, 0.44, 0.05]} pos={[0, 0.69, -0.19]} color="#58667A" />
      <Cyl r={0.028} h={0.34} pos={[0, 0.24, 0]} color="#3C4450" />
    </group>
    {laptopClosed ? (
      /* Minh's cleanly closed laptop & dark monitor at 6:00 PM sharp! */
      <>
        <Box size={[0.54, 0.33, 0.03]} pos={[0, 0.98, 0.13]} color="#363E4A" />
        <mesh position={[0, 0.98, 0.113]} rotation={[0, Math.PI, 0]} layers={LAYER_FX}>
          <planeGeometry args={[0.49, 0.28]} />
          <meshBasicMaterial color="#38404C" />
        </mesh>
        <Box size={[0.35, 0.024, 0.24]} pos={[0, 0.758, -0.06]} color="#949EA8" />
        <DrinkMugProp pos={[0.42, 0.75, 0.06]} seed={1901} steam={false} time={time} />
      </>
    ) : (
      /* Still-lit pale blue coworker monitor & open keyboard */
      <>
        <Box size={[0.54, 0.33, 0.03]} pos={[0, 0.98, 0.13]} color="#363E4A" />
        <Box size={[0.04, 0.16, 0.03]} pos={[0, 0.83, 0.14]} color="#404854" />
        <mesh position={[0, 0.98, 0.113]} rotation={[0, Math.PI, 0]} layers={LAYER_FX}>
          <planeGeometry args={[0.49, 0.28]} />
          <meshBasicMaterial color="#B8D4F0" />
        </mesh>
        <Box size={[0.34, 0.016, 0.12]} pos={[0, 0.756, -0.10]} color="#424A56" />
        <Box size={[0.20, 0.045, 0.25]} pos={[-0.44, 0.77, 0.04]} color="#56728E" />
      </>
    )}
  </group>
);

/**
 * Shot 19 — 6:00 PM Sharp Golden-Hour Laptop Close & Unhurried Walk Down the Sunlit Central Office Aisle
 * Desks placed at `x = ±1.68` (`w = 1.24`, inner edges at `x = ±1.06`) -> 2.12m wide open center aisle (`x in [-1.06, 1.06]`)!
 */
export const SixPmSharpLaptopCloseDepartureSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      {/* Warm sunlit corporate carpet & golden-washed perimeter walls */}
      <Box size={[11.4, 0.16, 9.6]} pos={[0, -0.08, -1.8]} color="#767880" />
      <Box size={[1.86, 0.008, 8.6]} pos={[0, 0.004, -1.6]} color="#8E8478" shadow={false} />
      <Box size={[11.4, 3.8, 0.22]} pos={[0, 1.9, -4.55]} color="#9E9890" />
      <Box size={[0.22, 3.8, 9.4]} pos={[-4.55, 1.9, -1.8]} color="#948E86" />
      <Box size={[0.22, 3.8, 9.4]} pos={[4.25, 1.9, -1.8]} color="#948E86" />
      <RoomTrim w={8.6} d={9.0} h={3.7} backZ={-4.44} leftX={-4.44} color="#645A50" />

      {/* Panoramic Golden-Hour Sunset Window on Left (`[-4.40, 1.88, -1.45]`) + Warm Diagonal Sunbeam Shafts */}
      <DetailedCityWindow
        pos={[-4.40, 1.88, -1.45]}
        w={3.1}
        h={2.15}
        isNight={false}
        skyColor="#E8B87C"
        curtainColor="#8A7C70"
      />
      {[0, 1, 2].map((sb) => (
        <mesh
          key={`goldbeam-${sb}`}
          position={[-1.95 + sb * 1.15, 1.56 - sb * 0.16, -1.45 + sb * 0.48]}
          rotation={[0, 0.14, -0.64]}
          layers={LAYER_FX}
        >
          <planeGeometry args={[0.88, 3.6]} />
          <meshBasicMaterial color="#FFE09E" transparent opacity={0.085} depthWrite={false} side={THREE.DoubleSide} />
        </mesh>
      ))}
      <AtmosphericParticles3D variant="dust-motes" count={34} span={[6.6, 3.2, 5.2]} center={[0, 1.6, -1.4]} time={time} seed={4919} />
      <pointLight position={[-2.2, 2.6, -0.8]} color="#FFD088" intensity={3.0} distance={7.8} decay={1.7} />

      {/* Wall Clock Pointing Cleanly to 6:00 PM Sharp (`hourAngle = Math.PI, minuteAngle = 0`!) */}
      <group position={[0, 2.62, -4.40]}>
        <Cyl r={0.27} h={0.04} pos={[0, 0, 0]} rot={[Math.PI / 2, 0, 0]} color="#4E545E" />
        <Cyl r={0.24} h={0.046} pos={[0, 0, 0.004]} rot={[Math.PI / 2, 0, 0]} color="#F2ECE0" />
        <Box size={[0.016, 0.12, 0.008]} pos={[0, -0.05, 0.032]} color="#2E323A" />
        <Box size={[0.012, 0.18, 0.008]} pos={[0, 0.08, 0.036]} color="#A84A3C" />
      </group>
      <WallACUnit pos={[-2.35, 3.12, -4.40]} />
      <WallPosterCluster pos={[2.15, 1.92, -4.42]} />
      <StuffedBookshelf pos={[-3.35, 0, -4.16]} w={1.16} h={2.06} />

      {/* Left Desk (Minh's Closed-Laptop Desk at `[-1.68, 0, -1.18]`) & Right Desk (Linh's Desk at `[1.68, 0, -1.18]`, `d = 0.66` -> back `-1.51`) */}
      <SunsetFlankingOfficeDesk pos={[-1.68, 0, -1.18]} laptopClosed={true} time={time} />
      <SunsetFlankingOfficeDesk pos={[1.68, 0, -1.18]} laptopClosed={false} time={time} />

      {/* Rear Desk Pair (`z = -2.86, d = 0.66` -> back `-3.19`) + 2 Startled Seated Coworkers at `z = -3.32` (13cm clear!) */}
      <SunsetFlankingOfficeDesk pos={[-1.68, 0, -2.86]} laptopClosed={false} time={time} />
      <SunsetFlankingOfficeDesk pos={[1.68, 0, -2.86]} laptopClosed={false} time={time} />
      <OrganicStickman3D
        pos={[-1.68, 0.10, -3.32]}
        rotY={0.22}
        headColor="#E6DED0"
        hair="messy"
        face={FACES.startledRecognition}
        pose={addTalkGesture(POSES.sitStudyDesk, time + 0.4, 0.16)}
        time={time}
        blinkSeed={4991}
      />
      <OrganicStickman3D
        pos={[1.68, 0.10, -3.32]}
        rotY={-0.22}
        headColor="#EAE2D4"
        hair="stubble"
        hasGlasses={true}
        face={FACES.guardedSideEye}
        pose={addTalkGesture(POSES.sitGamer, time + 1.2, 0.16)}
        time={time}
        blinkSeed={4992}
      />

      {/* Coat Tree on Right Foreground (`[2.85, 0, -0.45]`) With One Hook Now Empty + Sunlit Glass Exit Doorway & Ceiling Troughs */}
      <group position={[2.85, 0, -0.45]}>
        <Cyl r={0.22} r2={0.26} h={0.05} pos={[0, 0.025, 0]} color="#5E4836" />
        <Cyl r={0.032} h={1.76} pos={[0, 0.90, 0]} color="#6E543E" />
        <Box size={[0.17, 0.72, 0.15]} pos={[0.11, 1.22, -0.05]} rot={[0, 0, -0.07]} color="#9E7E5E" />
      </group>
      {([-1.68, 1.68] as const).map((lx, lIdx) => (
        <group key={`s19-trough-${lIdx}`} position={[lx, 3.14, -1.85]}>
          <Box size={[1.85, 0.07, 0.22]} pos={[0, 0, 0]} color="#5A6270" />
          <mesh position={[0, -0.038, 0]} rotation={[Math.PI / 2, 0, 0]} layers={LAYER_FX}>
            <planeGeometry args={[1.72, 0.16]} />
            <meshBasicMaterial color="#F8E8CC" />
          </mesh>
        </group>
      ))}
      <Box size={[0.44, 0.62, 0.48]} pos={[-2.48, 0.31, -1.18]} color="#626C7C" />
      <Box size={[0.44, 0.62, 0.48]} pos={[2.48, 0.31, -1.18]} color="#626C7C" />
      <group position={[4.12, 0, 0.15]} rotation={[0, -Math.PI / 2, 0]}>
        <Box size={[1.38, 2.48, 0.14]} pos={[0, 1.24, 0]} color="#5C5248" />
        <mesh position={[0, 1.20, 0.08]} layers={LAYER_FX}>
          <planeGeometry args={[1.14, 2.24]} />
          <meshBasicMaterial color="#FFE2A8" transparent opacity={0.42} />
        </mesh>
      </group>
    </group>
  );
};

/**
 * Shot 20 — Stepping Out Through the Corporate Stone Colonnade Into Golden Autumn Sunset Breeze
 * Wide open central entrance portal (`columns at x = ±2.48` -> ZERO center obstruction!)
 */
export const SunsetBuildingThresholdIntoGoldenBreezeSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      {/* 68x24 Warm amber-apricot sunset sky backdrop */}
      <mesh position={[0, 4.8, -16.0]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#D8A878" />
      </mesh>
      <mesh position={[0, 1.2, -15.6]} layers={LAYER_FX}>
        <planeGeometry args={[68, 8]} />
        <meshBasicMaterial color="#FFE2AE" transparent opacity={0.38} />
      </mesh>
      <mesh position={[-4.2, 5.4, -15.4]} layers={LAYER_FX}>
        <circleGeometry args={[0.92, 24]} />
        <meshBasicMaterial color="#FFF4CC" />
      </mesh>

      {/* Wide Travertine Sunset Plaza Paving (`y = 0`) & Curbside Avenue (`z > 2.2`) */}
      <Box size={[24.0, 0.18, 9.6]} pos={[0, -0.09, -0.6]} color="#B6A896" />
      {[-4.8, -2.4, 0.0, 2.4, 4.8].map((px, pIdx) => (
        <Box key={`plaza-seam-${pIdx}`} size={[0.025, 0.005, 8.8]} pos={[px, 0.003, -0.6]} color="#9C8E7C" shadow={false} />
      ))}

      {/* Corporate Entrance Stone & Glass Colonnade Behind Minh (`z = -2.85`, columns strictly at `x = ±2.48` & `±5.20`!) */}
      <Box size={[4.2, 5.4, 0.32]} pos={[-4.65, 2.7, -2.95]} color="#7D8696" />
      <Box size={[4.2, 5.4, 0.32]} pos={[4.65, 2.7, -2.95]} color="#7D8696" />
      <Box size={[13.6, 1.35, 0.46]} pos={[0, 4.72, -2.88]} color="#6E7888" />
      <Box size={[6.2, 0.24, 1.45]} pos={[0, 3.88, -2.25]} color="#5A6474" />
      {([-2.48, 2.48] as const).map((cx, cIdx) => (
        <Box key={`pcol-${cIdx}`} size={[0.48, 4.05, 0.48]} pos={[cx, 2.025, -2.68]} color="#9AA2AE" />
      ))}
      {/* Open glazed lobby doors behind Minh */}
      <mesh position={[-1.45, 1.85, -2.88]} layers={LAYER_FX}>
        <planeGeometry args={[1.65, 3.4]} />
        <meshBasicMaterial color="#DCEAF8" transparent opacity={0.28} />
      </mesh>
      <mesh position={[1.45, 1.85, -2.88]} layers={LAYER_FX}>
        <planeGeometry args={[1.65, 3.4]} />
        <meshBasicMaterial color="#DCEAF8" transparent opacity={0.28} />
      </mesh>

      {/* Autumn Plaza Trees, Stone Planter Curbs, Fallen Ginkgo Leaves, Streetlamps, Bench & Parked Bicycle */}
      {([-3.45, 3.45] as const).map((px, pIdx) => (
        <group key={`planter-${pIdx}`} position={[px, 0, -1.95]}>
          <Box size={[1.36, 0.38, 0.86]} pos={[0, 0.19, 0]} color="#988C7E" />
          <Box size={[1.44, 0.06, 0.94]} pos={[0, 0.40, 0]} color="#ACA092" />
          <Box size={[1.22, 0.05, 0.72]} pos={[0, 0.38, 0]} color="#5E4C3C" />
        </group>
      ))}
      {[-2.4, -1.1, 0.6, 1.8, 2.9, -0.4].map((lx, lIdx) => (
        <mesh
          key={`plaza-leaf-${lIdx}`}
          position={[lx, 0.008, -0.35 + (lIdx % 3) * 0.65]}
          rotation={[-Math.PI / 2, 0, lIdx * 0.9]}
          layers={LAYER_FX}
        >
          <planeGeometry args={[0.09, 0.06]} />
          <meshBasicMaterial color={lIdx % 2 === 0 ? "#D89246" : "#C6723C"} />
        </mesh>
      ))}
      <PainterlyTree pos={[-3.85, 0, -0.65]} seed={4920} mood="autumn" scale={1.12} time={time} />
      <PainterlyTree pos={[3.95, 0, -0.85]} seed={4921} mood="autumn" scale={1.08} time={time} />
      <StreetLampProp pos={[-2.95, 0, 0.85]} rotY={0.35} height={4.3} lit={true} />
      <StreetLampProp pos={[3.25, 0, 0.95]} rotY={2.75} height={4.3} lit={true} />
      <ParkBenchProp pos={[2.55, 0, -1.15]} rotY={-0.32} seed={2001} />
      <VintageBicycleProp pos={[-2.35, 0, -1.28]} rotY={0.38} frameColor="#687E74" hasCrate={true} />
      <UrbanApartmentFacade pos={[-10.8, 0, -6.5]} rotY={0.24} width={7.8} height={9.6} seed={4922} isNight={false} floors={4} cols={4} />
      <UrbanApartmentFacade pos={[10.8, 0, -6.5]} rotY={-0.24} width={7.8} height={9.6} seed={4923} isNight={false} floors={4} cols={4} />

      <ProceduralNPC lane={[[-14, 0, 1.65], [14, 0, 1.65]]} speed={0.74} seed={4981} isBlank={false} time={time} />
      <AtmosphericParticles3D variant="autumn-leaves" count={34} span={[9.2, 4.0, 6.4]} center={[0, 2.0, -0.6]} time={time} seed={4920} />
    </group>
  );
};

/**
 * Shot 21 — Warm Twilight Alley `<StreetNoodleCartProp>` With Phone Placed Face-Down on Wooden Diner Table
 * Open-underneath 4-legged diner table at `[-0.68, 0, -0.70]`, `w = 0.84, d = 0.64` (back `-1.02`; Minh sits at `[-0.68, 0.10, -1.15]`, 13cm clear!).
 */
export const WarmEveningNoodleStallUnhurriedSupperSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      {/* 68x24 Deep twilight indigo-amber sky backdrop */}
      <mesh position={[0, 4.5, -14.8]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#4C5E80" />
      </mesh>

      {/* Cobblestone Alley Pavement & Warm Weathered Brick Alley Wall (`z = -3.18`) */}
      <Box size={[15.0, 0.18, 8.6]} pos={[0, -0.09, -0.8]} color="#686E7A" />
      <Box size={[11.6, 4.2, 0.26]} pos={[0, 2.1, -3.18]} color="#8C6658" />
      <WallACUnit pos={[-1.95, 2.96, -3.02]} />
      <DetailedCityWindow pos={[-2.15, 1.72, -3.03]} w={1.65} h={1.38} isNight={true} skyColor="#465C82" curtainColor="#7A6C60" />
      <OverheadWires y={3.75} spanX={13} zPositions={[-2.25, -1.45]} sag={0.30} />

      {/* Warm Overhead String Bulbs Stretching From Brick Wall to Streetlamp */}
      {[-2.2, -1.3, -0.4, 0.5, 1.4, 2.3].map((bx, bIdx) => {
        const sagY = 2.78 - Math.sin((bIdx / 5) * Math.PI) * 0.24;
        return (
          <group key={`bulb-${bIdx}`} position={[bx, sagY, -1.25]}>
            <mesh layers={LAYER_FX}>
              <sphereGeometry args={[0.048, 10, 8]} />
              <meshBasicMaterial color="#FFF0C2" />
            </mesh>
            <mesh layers={LAYER_FX}>
              <sphereGeometry args={[0.16, 10, 8]} />
              <meshBasicMaterial color="#FFD68A" transparent opacity={0.18} depthWrite={false} />
            </mesh>
          </group>
        );
      })}

      {/* Engine v3.0 `<StreetNoodleCartProp>` on Right (`[1.18, 0, -1.42]`) + Warm Friendly Noodle Vendor Behind Cart */}
      <StreetNoodleCartProp pos={[1.18, 0, -1.42]} rotY={-0.28} time={time} />
      <OrganicStickman3D
        pos={[1.34, 0, -2.14]}
        rotY={-0.24}
        headColor="#EFE6D8"
        hair="stubble"
        face={FACES.warmSmile}
        pose={addTalkGesture(POSES.idle, time + 0.6, 0.18)}
        time={time}
        blinkSeed={4971}
      />

      {/* Open-Underneath 4-Legged Folding Wooden Diner Table at `[-0.68, 0, -0.70]`, `w = 0.84, d = 0.64` (back `-1.02`) */}
      <group position={[-0.68, 0, -0.70]}>
        <Box size={[0.84, 0.042, 0.64]} pos={[0, 0.71, 0]} color="#84644A" />
        {([-0.36, 0.36] as const).map((lx) =>
          ([-0.26, 0.26] as const).map((lz, zIdx) => (
            <Box key={`ndleg-${lx}-${zIdx}`} size={[0.042, 0.69, 0.042]} pos={[lx, 0.345, lz]} color="#584232" />
          ))
        )}
        {/* Wooden diner stool at z = -0.47 (world z = -1.17, matching Minh at z = -1.15!) */}
        <Box size={[0.36, 0.042, 0.36]} pos={[0, 0.43, -0.47]} color="#6E523C" />
        {([-0.14, 0.14] as const).map((sx) =>
          ([-0.61, -0.33] as const).map((sz, zIdx) => (
            <Box key={`stleg-${sx}-${zIdx}`} size={[0.036, 0.42, 0.036]} pos={[sx, 0.21, sz]} color="#523C2C" />
          ))
        )}

        {/* Steaming Ceramic Noodle Bowl, Chopsticks, Condiment Jar & Face-Down Dark Smartphone! */}
        <Cyl r={0.11} r2={0.072} h={0.075} pos={[0, 0.768, -0.04]} color="#F2ECE0" />
        <Cyl r={0.096} r2={0.096} h={0.014} pos={[0, 0.798, -0.04]} color="#D6A468" />
        {[0, 1, 2].map((stIdx) => {
          const p = (time * 0.46 + stIdx * 0.33) % 1;
          return (
            <mesh
              key={`bowl-steam-${stIdx}`}
              position={[Math.sin(p * 4 + stIdx) * 0.035, 0.84 + p * 0.28, -0.04]}
              layers={LAYER_FX}
            >
              <sphereGeometry args={[0.026 + p * 0.032, 8, 8]} />
              <meshBasicMaterial color="#FFFDF6" transparent opacity={(1 - p) * 0.32} depthWrite={false} />
            </mesh>
          );
        })}
        <Cyl r={0.004} h={0.21} pos={[0.14, 0.742, -0.06]} rot={[0, 0.15, Math.PI / 2]} color="#5A402E" />
        <Cyl r={0.032} h={0.095} pos={[-0.26, 0.778, 0.12]} color="#9E5242" />
        {/* Smartphone placed face-down & completely unlit on far right corner of table */}
        <Box size={[0.085, 0.012, 0.155]} pos={[0.28, 0.737, 0.10]} rot={[0, -0.24, 0]} color="#363E4A" />
      </group>

      <StreetLampProp pos={[-2.68, 0, -1.25]} rotY={0.3} height={4.2} lit={true} />
      <VintageBicycleProp pos={[2.72, 0, -2.42]} rotY={-0.35} frameColor="#5C7484" hasFrontBasket={true} />
      <PainterlyTree pos={[-3.35, 0, -2.15]} seed={4931} mood="night" scale={0.98} time={time} />
      {/* Stacked Beverage Crates Behind Cart, Folded Spare Table Against Brick Wall & Warm Amber Alley Puddles */}
      <group position={[2.28, 0, -1.68]}>
        <Box size={[0.38, 0.28, 0.32]} pos={[0, 0.14, 0]} color="#4E6B82" />
        <Box size={[0.38, 0.28, 0.32]} pos={[0.02, 0.42, 0]} rot={[0, 0.12, 0]} color="#8C4E42" />
      </group>
      <Box size={[0.78, 0.72, 0.06]} pos={[-1.72, 0.36, -2.96]} rot={[-0.14, 0.08, 0]} color="#765A44" />
      <Cyl r={0.036} h={4.1} pos={[2.95, 2.05, -3.02]} color="#4E5664" />
      {([-1.45, 0.35] as const).map((px, pIdx) => (
        <mesh key={`npuddle-${pIdx}`} position={[px, 0.005, 0.25 + pIdx * 0.3]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
          <circleGeometry args={[0.36 + pIdx * 0.12, 20]} />
          <meshBasicMaterial color="#F6C87E" transparent opacity={0.14} />
        </mesh>
      ))}
    </group>
  );
};

/**
 * Shot 22 — Surreal Mindscape #6: Firefly Wooden Pier Over Mirror Sea & Motionless `<SurrealClockworkGears time={0} />`
 */
export const SurrealFireflyRiverClockworkStoppedPierSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      {/* 68x24 Serene twilight lavender-indigo horizon */}
      <mesh position={[0, 4.8, -15.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#4E5878" />
      </mesh>
      <mesh position={[0, 0.8, -15.1]} layers={LAYER_FX}>
        <planeGeometry args={[68, 6.5]} />
        <meshBasicMaterial color="#D8AE82" transparent opacity={0.26} />
      </mesh>

      <SurrealMirrorWaterFloor
        time={time}
        color="#2E3E56"
        rippleCenters={[[0, -1.3], [-1.8, -2.6], [1.9, -2.4]]}
        paperBoats={[
          { pos: [-1.45, 0, -1.95], rotY: 0.35, glow: "#FFE29A" },
          { pos: [1.52, 0, -2.35], rotY: -0.28, glow: "#FFE29A" },
          { pos: [-0.62, 0, -3.45], rotY: 0.52, glow: "#FFD484" },
        ]}
      />

      {/* Stopped `<SurrealClockworkGears time={0} />` Resting Quietly on the Distant Horizon (`time={0}`!) */}
      <SurrealClockworkGears pos={[0.25, 1.45, -5.65]} scale={1.15} time={0} tint="#9C8462" />

      {/* Weathered Timber River Pier Deck (`y = 0..0.16`, `x in [-1.32, 1.32]`, `z in [-1.36, 2.4]`) */}
      <Box size={[2.64, 0.10, 3.8]} pos={[0, 0.11, 0.52]} color="#6E5642" />
      {Array.from({ length: 14 }).map((_, pIdx) => (
        <Box
          key={`pier-plank-${pIdx}`}
          size={[2.58, 0.025, 0.22]}
          pos={[0, 0.165, -1.24 + pIdx * 0.27]}
          color={pIdx % 2 === 0 ? "#7E644E" : "#725A46"}
        />
      ))}
      {/* Timber pilings, front pier railing (`z = -1.32`) & warm brass lantern post */}
      {([-1.18, 1.18] as const).map((px) =>
        ([-1.26, -0.10, 1.10] as const).map((pz, zIdx) => (
          <Cyl key={`pile-${px}-${zIdx}`} r={0.09} r2={0.09} h={0.95} pos={[px, 0.28, pz]} color="#584434" />
        ))
      )}
      <Box size={[2.46, 0.07, 0.08]} pos={[0, 0.96, -1.28]} color="#6E543E" />
      <Cyl r={0.036} h={1.56} pos={[1.14, 0.94, -1.24]} color="#4A3C30" />
      <mesh position={[1.14, 1.76, -1.24]} layers={LAYER_FX}>
        <sphereGeometry args={[0.075, 12, 10]} />
        <meshBasicMaterial color="#FFF0C0" />
      </mesh>
      <pointLight position={[1.14, 1.72, -1.12]} color="#F8C87C" intensity={2.8} distance={6.4} decay={1.8} />

      <SurrealFloatingFrames time={time} seed={4922} count={4} warmColor="#F6CF8E" />
      {/* Mooring Bollards & Coiled Hemp Ropes Along the Timber Pier Edges */}
      {([-1.08, 1.08] as const).map((bx, bIdx) => (
        <group key={`bollard-${bIdx}`} position={[bx, 0.17, -0.35 + bIdx * 0.45]}>
          <Cyl r={0.065} r2={0.075} h={0.26} pos={[0, 0.13, 0]} color="#4A423A" />
          <Cyl r={0.085} r2={0.085} h={0.04} pos={[0, 0.26, 0]} color="#3E3630" />
          <mesh position={[0, 0.03, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.12, 0.022, 8, 18]} />
            <meshStandardMaterial color="#B69C78" roughness={0.92} />
          </mesh>
        </group>
      ))}
      <AtmosphericParticles3D variant="fireflies" count={36} span={[7.8, 3.4, 5.8]} center={[0, 1.6, -1.8]} time={time} seed={4982} />
    </group>
  );
};

/**
 * Shot 23 — Macro Golden-Twilight River Pier Close-Up Backdrop (Shallow DOF Harbor Bokeh & Shimmering Water)
 */
export const MacroTwilightRiverPierPresenceSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      {/* 68x24 Warm twilight rose-indigo river sky */}
      <mesh position={[0, 3.8, -12.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#5A6482" />
      </mesh>
      <mesh position={[0, 1.1, -12.1]} layers={LAYER_FX}>
        <planeGeometry args={[68, 6.0]} />
        <meshBasicMaterial color="#E6B686" transparent opacity={0.36} />
      </mesh>

      {/* Pier Planks Under Minh (`y = 0`) & Low Timber Balustrade Behind Him (`z = -1.35`, below shoulder height `y = 0.86`!) */}
      <Box size={[4.8, 0.14, 3.2]} pos={[0, -0.07, -0.4]} color="#765C46" />
      <Box size={[4.6, 0.07, 0.09]} pos={[0, 0.84, -1.35]} color="#68503C" />
      {[-1.6, -0.8, 0.8, 1.6].map((px, idx) => (
        <Box key={`mpost-${idx}`} size={[0.08, 0.86, 0.08]} pos={[px, 0.43, -1.35]} color="#5A4434" />
      ))}

      {/* Calm Twilight River Plane & Soft Out-of-Focus Harbor Bokeh Lights Across the Water */}
      <Box size={[24.0, 0.12, 9.0]} pos={[0, -0.45, -6.2]} color="#3C4E68" />
      {[
        { x: -2.4, y: 1.45, z: -5.8, r: 0.18, c: "#FFD896" },
        { x: -1.3, y: 1.62, z: -6.4, r: 0.14, c: "#FFE8B8" },
        { x: 0.9, y: 1.52, z: -6.0, r: 0.20, c: "#FFC87E" },
        { x: 2.1, y: 1.38, z: -5.5, r: 0.16, c: "#FFDCA0" },
        { x: 1.4, y: 0.15, z: -4.6, r: 0.22, c: "#F6BE76" },
      ].map((bk, idx) => (
        <mesh key={`bokeh-${idx}`} position={[bk.x, bk.y, bk.z]} layers={LAYER_FX}>
          <sphereGeometry args={[bk.r, 14, 12]} />
          <meshBasicMaterial color={bk.c} transparent opacity={0.34} depthWrite={false} />
        </mesh>
      ))}
      <PainterlyTree pos={[-2.95, -0.1, -3.65]} seed={4923} mood="dusk" scale={1.05} time={time} />
      <AtmosphericParticles3D variant="fireflies" count={18} span={[4.6, 2.4, 3.6]} center={[0, 1.3, -1.8]} time={time} seed={4993} />
      <pointLight position={[-1.4, 2.1, 0.8]} color="#FFD28E" intensity={2.4} distance={5.2} decay={1.8} />
    </group>
  );
};

/**
 * Shot 24 — Multi-Waypoint Grand Crane Pullback Finale: Breezy Twilight Riverside Promenade vs Tiny Distant Glass Office Tower
 */
export const CraneFinaleTwilightRiverPierVsDistantTowerSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      {/* 68x24 Expansive twilight horizon sky */}
      <mesh position={[0, 5.2, -17.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#586888" />
      </mesh>
      <mesh position={[0, 1.2, -17.1]} layers={LAYER_FX}>
        <planeGeometry args={[68, 7.5]} />
        <meshBasicMaterial color="#E4B282" transparent opacity={0.35} />
      </mesh>

      {/* Stone-and-Timber Riverside Promenade (`z in [-1.85, 3.6]`) & Calm Reflective River (`z in [-11.5, -1.85]`) */}
      <Box size={[28.0, 0.22, 5.6]} pos={[0, -0.11, 0.9]} color="#8C847A" />
      <Box size={[28.0, 0.28, 0.34]} pos={[0, 0.08, -1.82]} color="#766E66" />
      <Box size={[28.0, 0.16, 10.5]} pos={[0, -0.62, -7.1]} color="#3B4D66" />
      {/* Shimmering amber reflection ribbons on twilight river water */}
      {[-4.2, -1.4, 1.8, 4.6].map((wx, wIdx) => (
        <mesh
          key={`shimmer-${wIdx}`}
          position={[wx + Math.sin(time * 0.9 + wIdx) * 0.18, -0.52, -3.8 - (wIdx % 2) * 1.4]}
          rotation={[-Math.PI / 2, 0, 0]}
          layers={LAYER_FX}
        >
          <planeGeometry args={[1.45, 0.16]} />
          <meshBasicMaterial color="#FFD692" transparent opacity={0.28} />
        </mesh>
      ))}

      {/* Riverside Wrought-Iron & Timber Railing (`z = -1.78`) */}
      <Box size={[22.0, 0.07, 0.09]} pos={[0, 0.94, -1.78]} color="#5C4838" />
      {Array.from({ length: 15 }).map((_, rIdx) => (
        <Box key={`rpost-${rIdx}`} size={[0.07, 0.92, 0.07]} pos={[-9.8 + rIdx * 1.4, 0.46, -1.78]} color="#3E4652" />
      ))}

      {/* Promenade Trees, Warm Streetlamps, Park Benches & Parked Bicycle */}
      <PainterlyTree pos={[-5.2, 0, -1.15]} seed={4941} mood="dusk" scale={1.14} time={time} />
      <PainterlyTree pos={[0.8, 0, -1.25]} seed={4942} mood="autumn" scale={1.06} time={time} />
      <PainterlyTree pos={[5.8, 0, -1.15]} seed={4943} mood="dusk" scale={1.16} time={time} />
      <StreetLampProp pos={[-3.4, 0, -1.35]} rotY={0.4} height={4.3} lit={true} />
      <StreetLampProp pos={[3.4, 0, -1.35]} rotY={2.7} height={4.3} lit={true} />
      <ParkBenchProp pos={[-1.85, 0, -1.28]} rotY={0} seed={2401} />
      <ParkBenchProp pos={[4.45, 0, -1.28]} rotY={0} seed={2402} />
      <VintageBicycleProp pos={[-2.95, 0, -1.18]} rotY={0.22} frameColor="#5E7682" hasFrontBasket={true} />

      {/* Warm Homeward Apartment Windows on Left Embankment vs Tiny Shrunk Corporate Glass Tower Far Across the River! */}
      <UrbanApartmentFacade pos={[-8.6, -0.35, -8.8]} rotY={0.22} width={8.6} height={9.8} seed={4944} isNight={true} floors={4} cols={4} />
      <group position={[5.4, -0.55, -10.8]} scale={[0.42, 0.42, 0.42]}>
        <Box size={[5.4, 11.2, 2.8]} pos={[0, 5.6, 0]} color="#52647C" />
        {[1.8, 3.8, 5.8, 7.8, 9.6].map((wy, yIdx) =>
          [-1.6, -0.5, 0.6, 1.7].map((wx, xIdx) => (
            <mesh key={`tiny-win-${yIdx}-${xIdx}`} position={[wx, wy, 1.42]} layers={LAYER_FX}>
              <planeGeometry args={[0.72, 1.15]} />
              <meshBasicMaterial color={(xIdx + yIdx) % 3 === 0 ? "#8AA8C8" : "#BCE0FA"} transparent opacity={0.68} />
            </mesh>
          ))
        )}
      </group>

      {/* Unhurried Evening Strollers on Wide 28m Promenade Lanes, Moored Wooden Skiff, Distant Arched River Bridge & Fireflies */}
      <group position={[-2.45, -0.48 + Math.sin(time * 1.4) * 0.025, -2.95]} rotation={[0, 0.18, Math.sin(time * 1.2) * 0.03]}>
        <Box size={[1.48, 0.22, 0.54]} pos={[0, 0.11, 0]} color="#6E523C" />
        <Box size={[1.28, 0.06, 0.44]} pos={[0, 0.18, 0]} color="#84664C" />
        <mesh position={[0.52, 0.28, 0]} layers={LAYER_FX}>
          <sphereGeometry args={[0.055, 10, 8]} />
          <meshBasicMaterial color="#FFE6AA" />
        </mesh>
      </group>
      <group position={[-0.6, -0.25, -13.2]}>
        <Box size={[14.5, 0.28, 0.65]} pos={[0, 1.85, 0]} color="#4E5C72" />
        {[-4.8, -1.6, 1.6, 4.8].map((px, idx) => (
          <Box key={`bpeer-${idx}`} size={[0.52, 1.85, 0.68]} pos={[px, 0.92, 0]} color="#46546A" />
        ))}
        {[-5.2, -2.6, 0.0, 2.6, 5.2].map((lx, idx) => (
          <mesh key={`blamp-${idx}`} position={[lx, 2.18, 0.2]} layers={LAYER_FX}>
            <sphereGeometry args={[0.09, 10, 8]} />
            <meshBasicMaterial color="#FFE29E" />
          </mesh>
        ))}
      </group>
      <ProceduralNPC lane={[[-14, 0, 0.92], [14, 0, 0.92]]} speed={0.66} seed={4995} isBlank={false} time={time} />
      <ProceduralNPC lane={[[14, 0, 1.56], [-14, 0, 1.56]]} speed={0.62} seed={4996} isBlank={false} time={time} />
      <AtmosphericParticles3D variant="fireflies" count={32} span={[11.0, 3.8, 6.8]} center={[0, 1.8, -1.2]} time={time} seed={4999} />
    </group>
  );
};
