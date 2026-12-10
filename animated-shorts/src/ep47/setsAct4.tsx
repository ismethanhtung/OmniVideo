// EP47 Act IV — Auteur Engine v3.1 (>= 650 Lines, Closing Alley Shutter & Opening River Window, Craft Studio, Train & River Finale)
// Topic: "Khép cửa hẻm so sánh, mở cửa sổ chân trời riêng" (Autonomous Intrinsic Value & Exiting the Mimetic Arena)
// Shots 19, 20, 21, 22, 23, 24
import React from "react";
import * as THREE from "three";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look, type V3 } from "../engine/Stage";
import {
  melancholyAlleyLook,
  mutedOfficeLook,
  nostalgicDuskLook,
} from "../engine/ling/moods";
import {
  AtmosphericParticles3D,
  CommuterTrainCar3D,
  DetailedCityWindow,
  DrinkMugProp,
  PainterlyTree,
  ParkBenchProp,
  ProceduralNPC,
  RoomTrim,
  StreetLampProp,
  StuffedBookshelf,
  TransitHandStrap,
  UrbanApartmentFacade,
  VintageBicycleProp,
  WallACUnit,
  WallPosterCluster,
} from "../engine/ling/decor3d";

export const dawnAtticShutterRiverWindowLook: Look = {
  ...melancholyAlleyLook,
  fog: "#8E847E",
  fogNear: 7.4,
  fogFar: 34,
  sun: { pos: [0.2, 5.6, -15.0], color: "#FFE0A8", intensity: 1.72, shadow: 15 },
  hemi: { sky: "#DFC8B2", ground: "#5E6476", intensity: 0.86 },
  ambient: 0.19,
  exposure: 1.00,
  bloom: 0.50,
  aperture: 0.36,
};

export const morningSunbeamBookbindingStudioLook: Look = {
  ...nostalgicDuskLook,
  fog: "#8A7D74",
  fogNear: 7.0,
  fogFar: 30,
  sun: { pos: [2.4, 5.4, -3.6], color: "#FFE2AD", intensity: 1.56, shadow: 14 },
  hemi: { sky: "#D8C6B4", ground: "#625852", intensity: 0.85 },
  ambient: 0.19,
  exposure: 1.00,
  bloom: 0.48,
  aperture: 0.38,
};

export const morningViaductCommuterTrainLook: Look = {
  ...mutedOfficeLook,
  fog: "#8B98A8",
  fogNear: 7.2,
  fogFar: 32,
  sun: { pos: [-2.2, 5.8, -6.0], color: "#FFE4B4", intensity: 1.52, shadow: 14 },
  hemi: { sky: "#C8D4E2", ground: "#5E6878", intensity: 0.85 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.44,
  aperture: 0.38,
};

export const daylightTwinDesksPeacefulTeaLook: Look = {
  ...mutedOfficeLook,
  fog: "#929BA8",
  fogNear: 6.8,
  fogFar: 29,
  sun: { pos: [-1.8, 5.4, -2.8], color: "#FFF0D4", intensity: 1.48, shadow: 13 },
  hemi: { sky: "#C4CEDB", ground: "#606978", intensity: 0.85 },
  ambient: 0.20,
  exposure: 0.99,
  bloom: 0.42,
  aperture: 0.38,
};

export const macroGoldenRiverCasementLook: Look = {
  ...melancholyAlleyLook,
  fog: "#9B8674",
  fogNear: 6.5,
  fogFar: 28,
  sun: { pos: [-1.4, 4.4, -8.5], color: "#FFDCA2", intensity: 1.68, shadow: 12 },
  hemi: { sky: "#E4CAAE", ground: "#5E6272", intensity: 0.86 },
  ambient: 0.19,
  exposure: 1.00,
  bloom: 0.50,
  aperture: 0.44,
};

export const craneFinaleRiverPromenadeLook: Look = {
  ...melancholyAlleyLook,
  fog: "#8E7A6E",
  fogNear: 8.0,
  fogFar: 36,
  sun: { pos: [1.5, 6.8, -18.0], color: "#FFD99E", intensity: 1.78, shadow: 16 },
  hemi: { sky: "#E0C4AA", ground: "#586278", intensity: 0.86 },
  ambient: 0.19,
  exposure: 1.00,
  bloom: 0.50,
  aperture: 0.34,
};

/** Shot 19 — Dawn Attic Workshop: Closing the Side Alley Wooden Shutter Against Glare & Opening the Wide River Window */
export const DawnAtticClosingSideShutterOpeningRiverWindowSet: React.FC<{ time: number; u: number }> = ({
  time,
  u,
}) => {
  const closeSide = Math.min(1, Math.max(0, u / 0.36));
  const openFront = Math.min(1, Math.max(0, (u - 0.34) / 0.44));
  const sideAngle = (1 - closeSide) * 1.22;
  const frontAngle = 0.12 + openFront * 1.28;

  return (
    <group>
      {/* 68x24 Serene Rose-Gold Dawn River Sky & Shimmering River Valley Outside Front Casement Window */}
      <mesh position={[0, 5.6, -19.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#7C8EA8" />
      </mesh>
      <mesh position={[0, 2.0, -19.1]} layers={LAYER_FX}>
        <planeGeometry args={[68, 8.2]} />
        <meshBasicMaterial color="#F2C896" transparent opacity={0.48} />
      </mesh>
      {/* Tranquil Dawn River Surface, Morning Mist Band & Far Riverbank Painterly Trees */}
      <Box size={[32.0, 0.14, 11.0]} pos={[0, -0.35, -10.8]} color="#6884A2" shadow={false} />
      <mesh position={[0, -0.26, -9.8]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <planeGeometry args={[3.4, 9.6]} />
        <meshBasicMaterial color="#FFE5AA" transparent opacity={0.32} />
      </mesh>
      <PainterlyTree pos={[-3.2, -0.3, -7.8]} seed={4791} mood="sunny" scale={1.18} time={time} />
      <PainterlyTree pos={[3.4, -0.3, -8.2]} seed={4792} mood="sunny" scale={1.14} time={time} />
      <PainterlyTree pos={[0.6, -0.3, -12.4]} seed={4793} mood="dusk" scale={1.25} time={time} />
      {/* Gentle Wooden River Skiff Drifting Across the Dawn Mist Outside */}
      <group position={[-1.4 + u * 2.2, -0.26, -8.9]} rotation={[0, 0.14, 0]}>
        <Box size={[1.18, 0.12, 0.34]} pos={[0, 0.04, 0]} color="#684E3B" />
        <Box size={[0.36, 0.10, 0.30]} pos={[-0.12, 0.11, 0]} color="#7D5E47" />
        <mesh position={[0.38, 0.18, 0]} layers={LAYER_FX}>
          <sphereGeometry args={[0.07, 10, 8]} />
          <meshBasicMaterial color="#FFE6A8" />
        </mesh>
      </group>

      {/* Attic Timber Floor, Rug, Pitched Roof Rafters & Baseboards */}
      <Box size={[6.8, 0.16, 5.8]} pos={[0, -0.08, -0.7]} color="#7D634E" />
      {[-2.4, -1.6, -0.8, 0.0, 0.8, 1.6, 2.4].map((px, pIdx) => (
        <Box key={`d-pl-${pIdx}`} size={[0.024, 0.005, 5.6]} pos={[px, 0.004, -0.7]} color="#624D3C" shadow={false} />
      ))}
      <Box size={[2.72, 0.016, 1.86]} pos={[0, 0.008, -1.12]} color="#968674" shadow={false} />
      <Box size={[0.22, 3.45, 5.8]} pos={[-3.32, 1.72, -0.7]} color="#B6A794" />
      <RoomTrim w={6.6} d={5.6} h={3.38} backZ={-2.52} leftX={-3.32} color="#644E3D" />

      {[-2.15, -1.05, 0.05, 1.15].map((rz, rIdx) => (
        <group key={`s19-raf-${rIdx}`} position={[0, 0, rz]}>
          <Box size={[3.5, 0.12, 0.11]} pos={[-1.56, 3.08, 0]} rot={[0, 0, 0.23]} color="#5C4635" />
          <Box size={[3.5, 0.12, 0.11]} pos={[1.56, 3.08, 0]} rot={[0, 0, -0.23]} color="#5C4635" />
          <Box size={[2.4, 0.09, 0.09]} pos={[0, 3.34, 0]} color="#684F3C" />
        </group>
      ))}

      {/* RIGHT ALLEY WALL AT x = 2.74: Narrow Iron-Barred Window Whose Hinged Louvered Wooden Shutters Swing CLOSED! */}
      <Box size={[0.22, 3.45, 1.85]} pos={[2.74, 1.72, -2.68]} color="#B2A390" />
      <Box size={[0.22, 3.45, 2.15]} pos={[2.74, 1.72, 0.82]} color="#B2A390" />
      <Box size={[0.22, 0.90, 1.54]} pos={[2.74, 0.45, -0.98]} color="#AA9B88" />
      <Box size={[0.22, 1.18, 1.54]} pos={[2.74, 2.86, -0.98]} color="#B2A390" />
      {[-1.56, -1.36, -1.16, -0.98, -0.80, -0.60, -0.40].map((bz, bIdx) => (
        <Cyl key={`s19-bar-${bIdx}`} r={0.012} h={1.36} pos={[2.72, 1.58, bz]} color="#363C46" />
      ))}
      {/* Left & Right Hinged Wooden Alley Shutters Closing Out the Artificial Glare */}
      <group position={[2.62, 1.58, -1.72]} rotation={[0, sideAngle, 0]}>
        <Box size={[0.045, 1.36, 0.74]} pos={[0, 0, 0.37]} color="#6E5440" />
        <Box size={[0.055, 0.08, 0.68]} pos={[0, 0.34, 0.37]} color="#5C4534" />
        <Box size={[0.055, 0.08, 0.68]} pos={[0, -0.34, 0.37]} color="#5C4534" />
      </group>
      <group position={[2.62, 1.58, -0.24]} rotation={[0, -sideAngle, 0]}>
        <Box size={[0.045, 1.36, 0.74]} pos={[0, 0, -0.37]} color="#6E5440" />
        <Box size={[0.055, 0.08, 0.68]} pos={[0, 0.34, -0.37]} color="#5C4534" />
        <Box size={[0.055, 0.08, 0.68]} pos={[0, -0.34, -0.37]} color="#5C4534" />
      </group>

      {/* FRONT RIVER-FACING WALL AT z = -2.52: Wide Double Wooden Casement Windows Swinging WIDE OPEN Onto Dawn River! */}
      <Box size={[2.05, 3.45, 0.22]} pos={[-2.35, 1.72, -2.52]} color="#BCAD9A" />
      <Box size={[2.05, 3.45, 0.22]} pos={[2.35, 1.72, -2.52]} color="#BCAD9A" />
      <Box size={[2.68, 0.84, 0.22]} pos={[0, 0.42, -2.52]} color="#B4A592" />
      <Box size={[2.68, 1.02, 0.22]} pos={[0, 2.94, -2.52]} color="#BCAD9A" />
      <Box size={[2.82, 0.10, 0.26]} pos={[0, 0.84, -2.46]} color="#6E5440" />
      <Box size={[2.78, 0.09, 0.18]} pos={[0, 2.44, -2.48]} color="#644C3A" />
      {/* Outward-Opening Left & Right Glazed Casement Window Leaves */}
      <group position={[-1.30, 1.64, -2.54]} rotation={[0, -frontAngle, 0]}>
        <Box size={[1.28, 1.54, 0.06]} pos={[0.64, 0, 0]} color="#684F3C" />
        <mesh position={[0.64, 0, 0]} layers={LAYER_FX}>
          <planeGeometry args={[1.12, 1.38]} />
          <meshBasicMaterial color="#FFE6B8" transparent opacity={0.22} side={THREE.DoubleSide} />
        </mesh>
      </group>
      <group position={[1.30, 1.64, -2.54]} rotation={[0, frontAngle, 0]}>
        <Box size={[1.28, 1.54, 0.06]} pos={[-0.64, 0, 0]} color="#684F3C" />
        <mesh position={[-0.64, 0, 0]} layers={LAYER_FX}>
          <planeGeometry args={[1.12, 1.38]} />
          <meshBasicMaterial color="#FFE6B8" transparent opacity={0.22} side={THREE.DoubleSide} />
        </mesh>
      </group>

      {/* Left Attic Craft Sideboard, Bookshelf & Morning Dust Motes Streaming Through the River Window */}
      <StuffedBookshelf pos={[-2.42, 0, -2.18]} w={1.22} h={2.06} />
      <Box size={[0.74, 0.82, 1.38]} pos={[-2.78, 0.41, -0.58]} color="#6E5542" />
      <Cyl r={0.10} r2={0.08} h={0.18} pos={[-2.74, 0.91, -0.78]} color="#B8C2CC" />
      <DrinkMugProp pos={[-2.72, 0.82, -0.34]} seed={4719} steam={true} time={time} />
      <WallPosterCluster pos={[2.12, 1.86, -2.38]} />
      {/* Attic wall switches, indoor slippers, pendant lamp & leaning wooden drafting board on left */}
      <Box size={[0.03, 0.12, 0.08]} pos={[-3.18, 1.24, 0.32]} color="#EAE3D5" />
      <Box size={[0.03, 0.08, 0.12]} pos={[-3.18, 0.34, -0.14]} color="#DFD8CA" />
      <Box size={[0.74, 0.96, 0.04]} pos={[-3.06, 0.48, 0.65]} rot={[0, Math.PI / 2, -0.16]} color="#9E7E5E" />
      <Box size={[0.12, 0.045, 0.25]} pos={[-1.96, 0.025, 0.24]} rot={[0, 0.22, 0]} color="#846852" />
      <Box size={[0.12, 0.045, 0.25]} pos={[-1.76, 0.025, 0.30]} rot={[0, -0.14, 0]} color="#846852" />
      <Cyl r={0.007} h={0.62} pos={[0, 3.02, -1.12]} color="#3A342E" />
      <Cyl r={0.17} r2={0.07} h={0.11} pos={[0, 2.68, -1.12]} color="#6E7C88" />
      <mesh position={[0, 2.60, -1.12]} layers={LAYER_FX}>
        <sphereGeometry args={[0.048, 10, 8]} />
        <meshBasicMaterial color="#FFF1CA" />
      </mesh>
      {/* Brass casement stay-hooks on front river sill */}
      <Cyl r={0.010} h={0.22} pos={[-1.08, 0.90, -2.42]} rot={[0, 0.45, Math.PI / 2]} color="#C8A25A" />
      <Cyl r={0.010} h={0.22} pos={[1.08, 0.90, -2.42]} rot={[0, -0.45, Math.PI / 2]} color="#C8A25A" />
      <pointLight position={[0, 1.95, -2.2]} color="#FFE0A4" intensity={3.2 * (0.45 + 0.55 * openFront)} distance={7.2} decay={1.7} />
      <AtmosphericParticles3D variant="dust-motes" count={28} span={[5.0, 2.6, 4.2]} center={[0, 1.6, -1.4]} time={time} seed={4719} />
    </group>
  );
};

/** Shot 20 — Morning Sunlight in Minh's Woodbinding & Bookcraft Studio: Reclaiming Intrinsic Craftsmanship */
export const MorningSunbeamBookbindingCraftStudioSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      <mesh position={[0, 5.4, -19.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#9BB2CA" />
      </mesh>
      <PainterlyTree pos={[2.2, -0.2, -5.8]} seed={4720} mood="sunny" scale={1.16} time={time} />

      {/* Warm Sunlit Oak Plank Floor, Woven Runner & Woodshop Walls */}
      <Box size={[7.4, 0.16, 6.0]} pos={[0, -0.08, -0.8]} color="#82664F" />
      <Box size={[2.85, 0.015, 1.85]} pos={[0, 0.008, -0.95]} color="#9E8C78" shadow={false} />
      <Box size={[7.4, 3.55, 0.22]} pos={[0, 1.77, -3.15]} color="#C6B6A0" />
      <Box size={[7.4, 1.05, 0.05]} pos={[0, 0.52, -3.02]} color="#765B46" />
      <Box size={[0.22, 3.55, 6.0]} pos={[-3.62, 1.77, -0.8]} color="#BCAEA0" />
      <Box size={[0.22, 3.55, 6.0]} pos={[3.62, 1.77, -0.8]} color="#BCAEA0" />
      <RoomTrim w={7.2} d={5.8} h={3.48} backZ={-3.15} leftX={-3.62} color="#644D3B" />

      {/* Sunlit Arched Shopfront Window on Rear-Right + Warm Morning Sunpatches Across the Wood Floor */}
      <group position={[1.76, 1.78, -3.00]}>
        <mesh layers={LAYER_FX}>
          <planeGeometry args={[2.18, 1.76]} />
          <meshBasicMaterial color="#CFE0F0" />
        </mesh>
        <Box size={[2.30, 0.10, 0.16]} pos={[0, 0.90, 0.04]} color="#684F3C" />
        <Box size={[2.34, 0.11, 0.24]} pos={[0, -0.90, 0.08]} color="#745944" />
        <Box size={[0.10, 1.84, 0.16]} pos={[-1.12, 0, 0.04]} color="#684F3C" />
        <Box size={[0.10, 1.84, 0.16]} pos={[1.12, 0, 0.04]} color="#684F3C" />
        <Box size={[0.06, 1.76, 0.12]} pos={[0, 0, 0.04]} color="#684F3C" />
        <Box size={[2.18, 0.06, 0.12]} pos={[0, 0.06, 0.04]} color="#684F3C" />
      </group>
      {[-0.45, 0.65].map((sx, sIdx) => (
        <mesh
          key={`sunpatch-${sIdx}`}
          position={[sx, 0.012, -1.15 + sIdx * 0.35]}
          rotation={[-Math.PI / 2, 0, -0.24]}
          layers={LAYER_FX}
        >
          <planeGeometry args={[1.18, 1.95]} />
          <meshBasicMaterial color="#FFE8B6" transparent opacity={0.24} />
        </mesh>
      ))}

      {/* Left & Center-Rear Bookcases, Bookbinding Press Credenza & Spool Rack (Foreground z=-0.9..+0.4 clear for walk!) */}
      <StuffedBookshelf pos={[-2.28, 0, -2.82]} w={1.34} h={2.24} />
      <StuffedBookshelf pos={[-3.26, 0, -1.32]} rotY={Math.PI / 2} w={1.34} h={2.16} />
      <group position={[-0.48, 0, -2.56]}>
        <Box size={[1.56, 0.82, 0.56]} pos={[0, 0.41, 0]} color="#705540" />
        <Box size={[1.62, 0.05, 0.62]} pos={[0, 0.84, 0]} color="#886950" />
        {/* Wooden display cradle showcasing finished cedar-bound journals */}
        <Box size={[0.34, 0.22, 0.24]} pos={[-0.42, 0.96, 0.02]} rot={[-0.28, 0.18, 0]} color="#A87E58" />
        <Box size={[0.30, 0.20, 0.22]} pos={[0.04, 0.95, 0.04]} rot={[-0.28, -0.12, 0]} color="#5C748A" />
        <DrinkMugProp pos={[0.52, 0.86, 0.08]} seed={4721} steam={true} time={time} />
        {/* Wall rack of colorful waxed linen bookbinding thread spools */}
        <Box size={[1.18, 0.52, 0.05]} pos={[0, 1.66, -0.24]} color="#8C6E52" />
        {[-0.42, -0.21, 0.0, 0.21, 0.42].map((tx, tIdx) => (
          <Cyl
            key={`spool-${tIdx}`}
            r={0.036}
            h={0.075}
            pos={[tx, 1.68, -0.18]}
            rot={[Math.PI / 2, 0, 0]}
            color={["#C86852", "#587692", "#D8A856", "#64886E", "#EAE2D0"][tIdx]}
          />
        ))}
      </group>
      <pointLight position={[1.4, 2.2, -1.6]} color="#FFE2AA" intensity={3.0} distance={7.0} decay={1.7} />
      {/* Right-Side Book-Trimming Joinery Table, Paper Reams, Canvas Craftsman Apron & Peg Rack */}
      <group position={[2.46, 0, -1.62]}>
        <Box size={[1.18, 0.055, 0.62]} pos={[0, 0.74, 0]} color="#8A6B50" />
        {([-0.50, 0.50] as const).map((lx) =>
          ([-0.24, 0.24] as const).map((lz, zIdx) => (
            <Box key={`jb-leg-${lx}-${zIdx}`} size={[0.055, 0.72, 0.055]} pos={[lx, 0.36, lz]} color="#5C4635" />
          ))
        )}
        <Box size={[0.38, 0.14, 0.28]} pos={[-0.24, 0.84, 0.02]} color="#EFE7D6" />
        <Box size={[0.36, 0.10, 0.26]} pos={[0.24, 0.82, -0.04]} color="#A87E58" />
        <Cyl r={0.055} h={0.12} pos={[0.42, 0.83, 0.14]} color="#B89454" />
      </group>
      <group position={[3.46, 1.62, -0.62]} rotation={[0, -Math.PI / 2, 0]}>
        <Box size={[0.72, 0.08, 0.05]} pos={[0, 0.26, 0]} color="#644D3B" />
        <Box size={[0.32, 0.64, 0.04]} pos={[-0.16, -0.10, 0.03]} color="#6E7C6E" />
        <Box size={[0.14, 0.48, 0.04]} pos={[0.20, -0.02, 0.03]} color="#586E84" />
      </group>
      <WallPosterCluster pos={[-2.24, 1.92, -3.01]} />
      <AtmosphericParticles3D variant="dust-motes" count={24} span={[5.2, 2.6, 4.0]} center={[0.3, 1.6, -1.2]} time={time} seed={4720} />
    </group>
  );
};

/** Shot 21 — Morning `<CommuterTrainCar3D>` Viaduct Ride: Peaceful Transit Cabin Overlooking Sunlit River Valley */
export const MorningRiverViaductCommuterTrainInteriorSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const scrollX = (u * 5.4) % 3.6;
  return (
    <group>
      {/* 68x24 Crisp Morning Sky, River Valley & Parallel `<CommuterTrainCar3D>` Gliding Outside the Cabin Windows */}
      <mesh position={[0, 5.2, -19.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#8BA6C4" />
      </mesh>
      <mesh position={[0, 1.8, -19.1]} layers={LAYER_FX}>
        <planeGeometry args={[68, 6.8]} />
        <meshBasicMaterial color="#F6D8AC" transparent opacity={0.40} />
      </mesh>
      <Box size={[36.0, 0.14, 10.0]} pos={[0, -0.65, -10.5]} color="#6886A6" shadow={false} />
      {/* Parallel commuter train gliding across the distant viaduct span + Stone Viaduct Bridge Piers */}
      <CommuterTrainCar3D pos={[-2.2 + u * 4.4, -0.15, -9.2]} bodyColor="#5E768E" stripeColor="#D8A85E" />
      <Box size={[24.0, 0.34, 1.8]} pos={[0, -0.34, -9.2]} color="#727A88" shadow={false} />
      {[-6.4, -2.2, 2.0, 6.2].map((px, pIdx) => (
        <Box key={`v-pier-${pIdx}`} size={[0.68, 2.2, 1.4]} pos={[px - scrollX * 0.4, -1.55, -9.2]} color="#646C7A" shadow={false} />
      ))}
      {[-3.6, 0.0, 3.6, 7.2].map((bx, bIdx) => (
        <PainterlyTree key={`viad-tr-${bIdx}`} pos={[bx - scrollX, -0.6, -5.8]} seed={4810 + bIdx} mood="sunny" scale={1.12} time={time} />
      ))}

      {/* Cutaway Interior Commuter Train Cabin (Floor, Ceiling Cove Lights, Pierced Rear Windows & Blue Longitudinal Bench) */}
      <Box size={[8.6, 0.16, 3.4]} pos={[0, -0.08, -0.35]} color="#6E7684" />
      <Box size={[8.6, 0.02, 0.24]} pos={[0, 0.005, -0.12]} color="#848E9C" shadow={false} />
      <Box size={[8.6, 0.22, 3.4]} pos={[0, 2.88, -0.35]} color="#B8C0CC" />
      {/* Rear Train Wall at z = -1.68 Pierced by 3 Panoramic Transit Windows (y in [1.18, 2.34]) */}
      <Box size={[8.6, 1.18, 0.14]} pos={[0, 0.59, -1.68]} color="#949EA9" />
      <Box size={[8.6, 0.52, 0.14]} pos={[0, 2.60, -1.68]} color="#949EA9" />
      {[-3.95, -2.05, -0.68, 0.68, 2.05, 3.95].map((mx, mIdx) => (
        <Box key={`tr-mul-${mIdx}`} size={[0.14, 1.22, 0.15]} pos={[mx, 1.76, -1.68]} color="#5C6674" />
      ))}
      {[-3.00, -1.36, 0.0, 1.36, 3.00].map((wx, wIdx) => (
        <mesh key={`tr-glass-${wIdx}`} position={[wx, 1.76, -1.67]} layers={LAYER_FX}>
          <planeGeometry args={[1.22, 1.12]} />
          <meshBasicMaterial color="#FFF0CE" transparent opacity={0.15} />
        </mesh>
      ))}

      {/* Longitudinal Blue Upholstered Transit Bench Along z = -1.32 (NO table in front -> zero clipping!) */}
      <Box size={[7.6, 0.38, 0.52]} pos={[0, 0.19, -1.36]} color="#545E6C" />
      <Box size={[7.6, 0.09, 0.54]} pos={[0, 0.43, -1.34]} color="#4B6682" />
      <Box size={[7.6, 0.48, 0.09]} pos={[0, 0.72, -1.58]} color="#53708E" />

      {/* Brushed Steel Stanchion Poles (placed at x = ±1.68 so center camera view is 100% unobstructed!) & Swaying Hand-Straps */}
      <Cyl r={0.022} h={2.82} pos={[-1.68, 1.41, -0.78]} color="#C0C8D4" />
      <Cyl r={0.022} h={2.82} pos={[1.68, 1.41, -0.78]} color="#C0C8D4" />
      <Cyl r={0.016} h={7.6} pos={[0, 2.48, -0.82]} rot={[0, 0, Math.PI / 2]} color="#BAC2CE" />
      {[-2.2, -1.3, -0.5, 0.5, 1.3, 2.2].map((sx, sIdx) => (
        <TransitHandStrap
          key={`strap-${sIdx}`}
          pos={[sx, 2.46, -0.82]}
          sway={Math.sin(time * 1.9 + sIdx * 0.7) * 0.05}
          strapLen={0.19}
        />
      ))}

      {/* Peaceful Morning Commuters Sharing the Bench & Aisle + Overhead Luggage Rack & Route Line Strip */}
      <Box size={[7.4, 0.03, 0.32]} pos={[0, 2.38, -1.42]} color="#AEB8C6" />
      <Box size={[0.42, 0.18, 0.26]} pos={[-1.45, 2.49, -1.42]} color="#7A5E46" />
      <Box size={[0.38, 0.16, 0.24]} pos={[1.62, 2.48, -1.42]} color="#546A82" />
      <mesh position={[0, 2.58, -1.59]} layers={LAYER_FX}>
        <planeGeometry args={[2.8, 0.18]} />
        <meshBasicMaterial color="#EAE6DC" />
      </mesh>
      {[-1.1, -0.55, 0.0, 0.55, 1.1].map((dx, dIdx) => (
        <mesh key={`rt-dot-${dIdx}`} position={[dx, 2.58, -1.585]} layers={LAYER_FX}>
          <circleGeometry args={[0.026, 10]} />
          <meshBasicMaterial color={dIdx === 2 ? "#D68256" : "#587898"} />
        </mesh>
      ))}
      <ProceduralNPC pos={[-1.96, 0.10, -1.08]} rotY={0.06} seed={47211} mode="sit" time={time} />
      <ProceduralNPC pos={[1.18, 0.10, -1.08]} rotY={-0.08} seed={47212} mode="sit" time={time} />
      <ProceduralNPC pos={[2.32, 0, -0.62]} rotY={-1.42} seed={47213} mode="stand" isBlank={true} time={time} />
      <pointLight position={[0, 2.55, -0.3]} color="#FFF0D2" intensity={2.6} distance={7.0} decay={1.8} />
    </group>
  );
};

/** Shot 22 — Daylight Twin Office Desks Revisited: Minh Peacefully Offers a Warm Cup of Tea Across the Low Partition */
export const DaylightTwinOfficeDesksPeacefulTeaGestureSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const deskW = 1.32;
  const deskD = 0.66;
  const deskZ = -0.92;
  return (
    <group>
      {/* Warm Sunlit Office Carpet, Walls & Bright Morning Windows */}
      <Box size={[7.6, 0.16, 6.2]} pos={[0, -0.08, -0.8]} color="#7E8896" />
      <Box size={[7.6, 3.55, 0.22]} pos={[0, 1.77, -3.15]} color="#B6BEC9" />
      <Box size={[0.22, 3.55, 6.2]} pos={[-3.72, 1.77, -0.8]} color="#ACB5C2" />
      <Box size={[0.22, 3.55, 6.2]} pos={[3.72, 1.77, -0.8]} color="#ACB5C2" />
      <RoomTrim w={7.4} d={6.0} h={3.5} backZ={-3.15} leftX={-3.72} color="#646C7A" />

      <DetailedCityWindow pos={[-1.65, 1.82, -3.02]} w={2.15} h={1.68} skyColor="#9AB4D0" curtainColor="#768294" isNight={false} />
      <DetailedCityWindow pos={[1.65, 1.82, -3.02]} w={2.15} h={1.68} skyColor="#9AB4D0" curtainColor="#768294" isNight={false} />
      <WallACUnit pos={[0, 2.86, -3.00]} />
      <StuffedBookshelf pos={[-3.18, 0, -2.55]} w={1.12} h={2.02} />
      <WallPosterCluster pos={[3.56, 1.76, -1.55]} rotY={-Math.PI / 2} />

      {/* Twin Open 4-Legged Desks (deskZ = -0.92, d = 0.66 -> back edge -1.25, front edge -0.59; Khôi sits at -1.38!) */}
      {([-1.08, 1.08] as const).map((dx, dIdx) => (
        <group key={`day-desk-${dIdx}`} position={[dx, 0, deskZ]}>
          <Box size={[deskW, 0.05, deskD]} pos={[0, 0.725, 0]} color="#A2896E" />
          {([-0.58, 0.58] as const).map((lx) =>
            ([-0.27, 0.27] as const).map((lz, zIdx) => (
              <Box key={`ddl-${lx}-${zIdx}`} size={[0.05, 0.70, 0.05]} pos={[lx, 0.35, lz]} color="#525A66" />
            ))
          )}
          <group position={[0, 0, -0.50]}>
            <Box size={[0.44, 0.055, 0.42]} pos={[0, 0.44, 0]} color="#4E5868" />
            <Cyl r={0.03} h={0.34} pos={[0, 0.24, 0]} color="#3A424E" />
            <Box size={[0.40, 0.38, 0.05]} pos={[0, 0.70, -0.20]} color="#4E5868" />
          </group>
          <group position={[dIdx === 0 ? -0.42 : 0.42, 0.75, 0.06]} rotation={[0, dIdx === 0 ? 0.24 : -0.24, 0]}>
            <Box size={[0.44, 0.28, 0.03]} pos={[0, 0.20, 0]} color="#3A424E" />
            <Box size={[0.06, 0.12, 0.04]} pos={[0, 0.06, 0]} color="#4E5664" />
            <Box size={[0.18, 0.02, 0.14]} pos={[0, 0.01, 0]} color="#4E5664" />
          </group>
        </group>
      ))}

      {/* Low Center Partition + Minh's Hand-Carved Cedar Sketchbook on Left Desk + Modest Trophy on Right Desk */}
      <group position={[0, 0.88, deskZ]}>
        <Box size={[0.055, 0.28, 0.70]} pos={[0, 0, 0]} color="#727E8E" />
        <Box size={[0.07, 0.035, 0.72]} pos={[0, 0.15, 0]} color="#866A52" />
      </group>
      <Box size={[0.26, 0.035, 0.20]} pos={[-0.86, 0.77, -0.84]} rot={[0, 0.14, 0]} color="#A87E58" />
      <DrinkMugProp pos={[-1.12, 0.75, -0.82]} seed={4722} steam={true} time={time} />
      <Cyl r={0.055} r2={0.035} h={0.15} pos={[1.38, 0.83, -1.04]} color="#E8C26A" />
      <Box size={[0.26, 0.04, 0.30]} pos={[0.88, 0.77, -0.84]} rot={[0, -0.08, 0]} color="#EAE3D4" />
      {/* Overhead Morning Linear Lights, Rear Filing Cabinets & Sunpatches Across the Office Floor */}
      {([-1.15, 1.15] as const).map((lx, lIdx) => (
        <group key={`s22-trof-${lIdx}`} position={[lx, 3.12, -0.95]}>
          <Box size={[1.36, 0.07, 0.26]} pos={[0, 0, 0]} color="#C8CFD8" />
          <mesh position={[0, -0.04, 0]} rotation={[Math.PI / 2, 0, 0]} layers={LAYER_FX}>
            <planeGeometry args={[1.26, 0.20]} />
            <meshBasicMaterial color="#FFF7EA" />
          </mesh>
        </group>
      ))}
      <Box size={[0.88, 0.96, 0.46]} pos={[2.92, 0.48, -2.70]} color="#7C8694" />
      <Box size={[0.52, 0.26, 0.38]} pos={[2.92, 1.09, -2.70]} color="#DFDBD0" />
      <mesh position={[-0.65, 0.008, -0.25]} rotation={[-Math.PI / 2, 0, -0.18]} layers={LAYER_FX}>
        <planeGeometry args={[1.85, 1.35]} />
        <meshBasicMaterial color="#FFF0C8" transparent opacity={0.22} />
      </mesh>
      <AtmosphericParticles3D variant="dust-motes" count={18} span={[5.4, 2.4, 3.6]} center={[0, 1.6, -1.2]} time={time} seed={4722} />
    </group>
  );
};

/** Shot 23 — Macro Golden-Hour Riverfront Casement Close-Up: Watery `shine` Eyes Free From Borrowed Measures */
export const MacroGoldenRiverfrontCasementAwakeningSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      <mesh position={[0, 3.8, -14.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#7E8CA6" />
      </mesh>
      <mesh position={[0, 1.4, -14.1]} layers={LAYER_FX}>
        <planeGeometry args={[68, 7.6]} />
        <meshBasicMaterial color="#F8CE96" transparent opacity={0.54} />
      </mesh>
      <PainterlyTree pos={[-1.85, -0.35, -3.6]} seed={4723} mood="autumn" scale={1.15} time={time} />
      <PainterlyTree pos={[1.95, -0.35, -4.1]} seed={4724} mood="sunny" scale={1.12} time={time} />

      {/* Warm Attic Wood Floor & Framed Open Casement Window Behind Hero (Hero stands at [0, 0, -0.68]) */}
      <Box size={[5.2, 0.16, 4.2]} pos={[0, -0.08, -0.8]} color="#7D624C" />
      <Box size={[1.55, 3.2, 0.20]} pos={[-1.92, 1.60, -1.48]} color="#C0B09C" />
      <Box size={[1.55, 3.2, 0.20]} pos={[1.92, 1.60, -1.48]} color="#C0B09C" />
      <Box size={[2.32, 0.78, 0.20]} pos={[0, 0.39, -1.48]} color="#B6A692" />
      <Box size={[2.46, 0.09, 0.26]} pos={[0, 0.80, -1.42]} color="#6E5440" />
      {/* Hand-carved cedar paper-boat keepsake & steaming tea cup resting on the left window sill */}
      <Box size={[0.18, 0.05, 0.08]} pos={[-0.76, 0.87, -1.40]} rot={[0, 0.24, 0]} color="#A87E58" />
      <DrinkMugProp pos={[0.78, 0.84, -1.40]} seed={4723} steam={true} time={time} />
      {/* Outward-Opened Wooden Casement Sashes Framing the Golden River Horizon Behind Minh */}
      {([-1.16, 1.16] as const).map((wx, wIdx) => (
        <group key={`s23-sash-${wIdx}`} position={[wx, 1.62, -1.52]} rotation={[0, wIdx === 0 ? -1.18 : 1.18, 0]}>
          <Box size={[0.92, 1.54, 0.05]} pos={[wIdx === 0 ? 0.46 : -0.46, 0, 0]} color="#684F3C" />
          <mesh position={[wIdx === 0 ? 0.46 : -0.46, 0, 0]} layers={LAYER_FX}>
            <planeGeometry args={[0.78, 1.38]} />
            <meshBasicMaterial color="#FFE8BA" transparent opacity={0.22} side={THREE.DoubleSide} />
          </mesh>
        </group>
      ))}
      <WallPosterCluster pos={[-1.82, 1.78, -1.36]} />
      <pointLight position={[-0.4, 1.65, -1.9]} color="#FFD896" intensity={3.2} distance={5.6} decay={1.7} />
      <AtmosphericParticles3D variant="dust-motes" count={22} span={[3.2, 2.0, 2.6]} center={[0, 1.35, -0.9]} time={time} seed={4723} />
    </group>
  );
};

/** Shot 24 — Grand Multi-Waypoint Crane Pullback Finale: Dusk Riverfront Promenade Below a Hundred Warm Windows */
export const CraneFinaleRiverPromenadeHundredWindowsSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      {/* 68x24 Warm Golden Dusk Sky + Peaceful Faraway Billionaire Spire Tiny on the Horizon */}
      <mesh position={[0, 6.2, -21.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#687896" />
      </mesh>
      <mesh position={[0, 2.0, -21.1]} layers={LAYER_FX}>
        <planeGeometry args={[68, 8.4]} />
        <meshBasicMaterial color="#F2C28E" transparent opacity={0.48} />
      </mesh>
      <Box size={[1.4, 8.2, 1.4]} pos={[4.8, 3.4, -18.2]} color="#667A96" shadow={false} />

      {/* Wide Stone Riverfront Promenade Walkway, Carved Embankment Balustrade & Shimmering Golden River */}
      <Box size={[22.0, 0.18, 5.4]} pos={[0, -0.09, -0.2]} color="#827E78" />
      <Box size={[32.0, 0.16, 14.0]} pos={[0, -0.46, -9.8]} color="#546E8C" shadow={false} />
      <mesh position={[1.2, -0.36, -8.4]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <planeGeometry args={[4.2, 11.5]} />
        <meshBasicMaterial color="#FFE2A2" transparent opacity={0.26} />
      </mesh>

      {/* Stone Embankment Parapet & Wrought-Iron River Balustrade Along z = -2.42 */}
      <Box size={[20.0, 0.36, 0.34]} pos={[0, 0.18, -2.42]} color="#726E6A" />
      <Box size={[20.0, 0.06, 0.10]} pos={[0, 0.98, -2.42]} color="#3A424E" />
      {[-7.2, -5.4, -3.6, -1.8, 0.0, 1.8, 3.6, 5.4, 7.2].map((px, pIdx) => (
        <Box key={`emb-p-${pIdx}`} size={[0.24, 0.96, 0.28]} pos={[px, 0.48, -2.42]} color="#7D7872" />
      ))}
      {Array.from({ length: 24 }).map((_, spIdx) => (
        <Cyl key={`emb-sp-${spIdx}`} r={0.012} h={0.60} pos={[-6.9 + spIdx * 0.60, 0.66, -2.42]} color="#3A424E" />
      ))}

      {/* Distant Stone-Arch River Bridge & Twin Lantern Riverboats Gliding Across the Golden Dusk Water */}
      <group position={[2.4, -0.35, -12.6]}>
        <Box size={[18.0, 0.38, 1.4]} pos={[0, 1.95, 0]} color="#626D80" shadow={false} />
        {[-5.4, -1.8, 1.8, 5.4].map((bx, bIdx) => (
          <Box key={`br-p-${bIdx}`} size={[0.72, 2.0, 1.5]} pos={[bx, 0.95, 0]} color="#566174" shadow={false} />
        ))}
        {[-3.6, 0.0, 3.6].map((lx, lIdx) => (
          <mesh key={`br-l-${lIdx}`} position={[lx, 2.38, 0.65]} layers={LAYER_FX}>
            <sphereGeometry args={[0.11, 10, 8]} />
            <meshBasicMaterial color="#FFE6A8" />
          </mesh>
        ))}
      </group>
      {[
        { x: -2.4 + time * 0.18, z: -5.8, ry: 0.12 },
        { x: 4.2 - time * 0.14, z: -8.4, ry: -3.02 },
      ].map((bt, bIdx) => (
        <group key={`fin-boat-${bIdx}`} position={[bt.x, -0.38, bt.z]} rotation={[0, bt.ry, 0]}>
          <Box size={[1.42, 0.16, 0.42]} pos={[0, 0.06, 0]} color="#5E4736" />
          <Box size={[0.58, 0.24, 0.34]} pos={[-0.10, 0.22, 0]} color="#765A44" />
          <mesh position={[0.42, 0.24, 0]} layers={LAYER_FX}>
            <sphereGeometry args={[0.08, 10, 8]} />
            <meshBasicMaterial color="#FFE49E" />
          </mesh>
        </group>
      ))}

      {/* Warm Evening Apartment Facades on the Left Boulevard + Autumn Trees, Benches, Lamps & Hero's Bicycle */}
      <UrbanApartmentFacade pos={[-6.2, 3.4, -5.8]} rotY={0.28} width={9.4} height={7.6} seed={47241} isNight={true} floors={3} cols={4} />
      <UrbanApartmentFacade pos={[-12.4, 3.4, -8.4]} rotY={0.22} width={9.2} height={7.6} seed={47242} isNight={true} floors={3} cols={4} />
      <PainterlyTree pos={[-3.2, 0, -2.05]} seed={47243} mood="autumn" scale={1.16} time={time} />
      <PainterlyTree pos={[3.1, 0, -2.05]} seed={47244} mood="autumn" scale={1.18} time={time} />
      <PainterlyTree pos={[7.2, 0, -2.15]} seed={47245} mood="dusk" scale={1.14} time={time} />

      <StreetLampProp pos={[-4.2, 0, -2.12]} rotY={0.2} height={4.3} lit={true} />
      <StreetLampProp pos={[0.8, 0, -2.12]} rotY={0.2} height={4.3} lit={true} />
      <StreetLampProp pos={[5.6, 0, -2.12]} rotY={0.2} height={4.3} lit={true} />
      {/* Cast-iron river mooring bollards along the stone quay wall */}
      {[-4.8, -0.9, 2.7, 6.4].map((mx, mIdx) => (
        <group key={`moor-${mIdx}`} position={[mx, 0.36, -2.42]}>
          <Cyl r={0.07} r2={0.09} h={0.22} pos={[0, 0.11, 0]} color="#343C48" />
          <Cyl r={0.095} h={0.05} pos={[0, 0.22, 0]} color="#3E4754" />
          <Cyl r={0.022} h={0.26} pos={[0, 0.15, 0]} rot={[0, 0, Math.PI / 2]} color="#343C48" />
        </group>
      ))}

      <ParkBenchProp pos={[-1.45, 0, -1.92]} seed={4724} />
      <ParkBenchProp pos={[4.15, 0, -1.92]} seed={4725} />
      <VintageBicycleProp pos={[2.18, 0, -1.84]} rotY={-0.22} frameColor="#587086" hasFrontBasket={true} />
      {/* Stone Promenade Paving Seams, Cast-Iron Trash Receptacle & Warm Riverside Book-Exchange Box */}
      {[-8.0, -6.0, -4.0, -2.0, 0.0, 2.0, 4.0, 6.0, 8.0].map((sx, sIdx) => (
        <Box key={`prom-seam-${sIdx}`} size={[0.03, 0.006, 4.8]} pos={[sx, 0.004, -0.2]} color="#6E6A64" shadow={false} />
      ))}
      <group position={[-2.65, 0, -1.94]}>
        <Cyl r={0.18} r2={0.15} h={0.58} pos={[0, 0.29, 0]} color="#3E4652" />
        <Cyl r={0.19} r2={0.08} h={0.09} pos={[0, 0.62, 0]} color="#323A44" />
      </group>
      {/* Little free riverside wooden book-sharing cabinet on post (pure visual books inside, zero text!) */}
      <group position={[3.05, 0, -1.96]} rotation={[0, -0.18, 0]}>
        <Box size={[0.09, 1.04, 0.09]} pos={[0, 0.52, 0]} color="#5C4635" />
        <Box size={[0.44, 0.48, 0.30]} pos={[0, 1.24, 0]} color="#765A44" />
        <Box size={[0.50, 0.08, 0.36]} pos={[-0.12, 1.50, 0]} rot={[0, 0, 0.26]} color="#644B38" />
        <Box size={[0.50, 0.08, 0.36]} pos={[0.12, 1.50, 0]} rot={[0, 0, -0.26]} color="#644B38" />
        {[-0.12, -0.04, 0.04, 0.12].map((bx, bIdx) => (
          <Box
            key={`fb-${bIdx}`}
            size={[0.06, 0.24, 0.20]}
            pos={[bx, 1.18, 0.02]}
            color={["#C46A54", "#56748E", "#D6A856", "#64866E"][bIdx]}
          />
        ))}
        <mesh position={[0, 1.24, 0.155]} layers={LAYER_FX}>
          <planeGeometry args={[0.36, 0.38]} />
          <meshBasicMaterial color="#FFEAC2" transparent opacity={0.28} />
        </mesh>
      </group>

      {/* Peaceful Evening Promenade Strollers on 30m Off-Screen Lane */}
      <ProceduralNPC
        lane={[
          [-15.0, 0, -1.42],
          [15.0, 0, -1.42],
        ]}
        speed={0.76}
        seed={47246}
        time={time}
      />
      <ProceduralNPC
        lane={[
          [15.0, 0, -1.68],
          [-15.0, 0, -1.68],
        ]}
        speed={0.72}
        seed={47247}
        isBlank={true}
        time={time}
      />
      <AtmosphericParticles3D variant="autumn-leaves" count={28} span={[11.0, 4.2, 6.5]} center={[0, 2.2, -1.6]} time={time} seed={4724} />
    </group>
  );
};
