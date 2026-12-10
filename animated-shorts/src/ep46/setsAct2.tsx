// EP46 Act II — Auteur Engine v3.1 (Unattended Open Cash Drawer, Dropped Wallet Alley, Darkened Panopticon & Blackout Crossroad)
// Topic: "Chiếc nhẫn tàng hình của Plato: Nếu ngày mai mọi camera tắt hết và không ai biết bạn là ai, bạn có chắc mình vẫn là người tốt?"
// Shots 07, 08, 10, 11 (Shot 09 is <PsychologyConceptPlate index="02" />, Shot 12 is <PsychologyConceptPlate index="03" />)
import React from "react";
import * as THREE from "three";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look, type V3 } from "../engine/Stage";
import {
  chiaroscuroWallLook,
  lonelyNightRoomLook,
  mutedOfficeLook,
  rainyDuskStreetLook,
} from "../engine/ling/moods";
import { OrganicStickman3D } from "../engine/ling/OrganicStickman3D";
import { FACES } from "../engine/ling/faceRig";
import { POSES } from "../engine/ling/poseRig";
import {
  AtmosphericParticles3D,
  DrinkMugProp,
  OverheadWires,
  PainterlyTree,
  ProceduralNPC,
  RoomTrim,
  StreetLampProp,
  StuffedBookshelf,
  SurrealMirrorWaterFloor,
  SurveillanceCameraProp,
  UrbanApartmentFacade,
  VintageBicycleProp,
  WallACUnit,
} from "../engine/ling/decor3d";

export const unattendedBlackoutCashDrawerLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#4B5A72",
  fogNear: 6.4,
  fogFar: 27,
  sun: { pos: [2.4, 4.6, 2.8], color: "#C4D8F6", intensity: 1.38, shadow: 13 },
  hemi: { sky: "#8298BC", ground: "#544E4A", intensity: 0.83 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.48,
  aperture: 0.40,
};

export const wetAlleyDroppedWalletLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#4A5C76",
  fogNear: 6.6,
  fogFar: 29,
  sun: { pos: [-2.2, 5.2, 3.2], color: "#BFD4F2", intensity: 1.38, shadow: 13 },
  hemi: { sky: "#7C92B4", ground: "#4C5464", intensity: 0.82 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.48,
  aperture: 0.38,
};

export const surrealDarkenedPanopticonLook: Look = {
  ...mutedOfficeLook,
  fog: "#4E6280",
  fogNear: 7.4,
  fogFar: 33,
  sun: { pos: [-2.8, 5.8, 3.8], color: "#CADCF6", intensity: 1.40, shadow: 15 },
  hemi: { sky: "#8BA2C4", ground: "#48566C", intensity: 0.84 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.36,
};

export const blackoutCrossroadOpportunistsLook: Look = {
  ...chiaroscuroWallLook,
  fog: "#4D5E78",
  fogNear: 6.8,
  fogFar: 30,
  sun: { pos: [2.6, 5.4, 3.0], color: "#C8DAF4", intensity: 1.36, shadow: 14 },
  hemi: { sky: "#7E94B6", ground: "#505462", intensity: 0.82 },
  ambient: 0.18,
  exposure: 0.99,
  bloom: 0.46,
  aperture: 0.38,
};

/** Detailed Spilled Brown Leather Wallet & Brass House Key Prop on Wet Stone */
const DroppedLeatherWalletAndKeyProp: React.FC<{ pos: V3; rotY?: number; time: number }> = ({
  pos,
  rotY = 0.36,
  time,
}) => {
  const glint = 0.24 + 0.14 * Math.sin(time * 3.4);
  return (
    <group position={pos} rotation={[0, rotY, 0]}>
      {/* Folded saddle-brown bifold wallet half-open on wet stone */}
      <Box size={[0.20, 0.028, 0.14]} pos={[0, 0.014, 0]} color="#6A4832" />
      <Box size={[0.19, 0.018, 0.13]} pos={[-0.02, 0.034, -0.03]} rot={[-0.36, 0, 0.08]} color="#7D563C" />
      {/* Neat protruding gouache paper banknotes (sage & ochre currency, zero text!) */}
      <Box size={[0.16, 0.008, 0.09]} pos={[0.04, 0.026, 0.03]} rot={[0, 0.14, 0]} color="#8AA68E" />
      <Box size={[0.15, 0.008, 0.08]} pos={[0.06, 0.030, 0.04]} rot={[0, 0.24, 0]} color="#C6AC7E" />
      {/* Glinting brass ring & notched house key spilled 12cm beside wallet */}
      <group position={[0.18, 0.010, 0.05]} rotation={[0, -0.48, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.024, 0.0045, 8, 18]} />
          <meshStandardMaterial color="#DFBA6A" roughness={0.4} metalness={0.6} />
        </mesh>
        <Box size={[0.065, 0.006, 0.014]} pos={[0.052, 0, 0]} color="#DFBA6A" />
        <Box size={[0.014, 0.006, 0.012]} pos={[0.072, 0, 0.012]} color="#DFBA6A" />
        <Box size={[0.010, 0.006, 0.010]} pos={[0.054, 0, 0.011]} color="#DFBA6A" />
      </group>
      <mesh position={[0.16, 0.03, 0.04]} layers={LAYER_FX}>
        <sphereGeometry args={[0.11, 10, 10]} />
        <meshBasicMaterial color="#FFE6A4" transparent opacity={glint} depthWrite={false} />
      </mesh>
    </group>
  );
};

/** Shot 07 — Unattended Blackout Sundries & Watch-Repair Counter With Popped-Open Mechanical Cash Drawer */
export const UnattendedBlackoutConvenienceCashDrawerSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      {/* Checkered linoleum shop floor + gouache plaster walls + exposed ceiling joists */}
      <Box size={[11.4, 0.22, 8.4]} pos={[0, -0.11, -0.8]} color="#757F8E" />
      {Array.from({ length: 14 }).map((_, idx) => (
        <Box
          key={`sgrid-${idx}`}
          size={[0.018, 0.006, 8.0]}
          pos={[-4.2 + idx * 0.65, 0.004, -0.8]}
          color="#56606E"
          shadow={false}
        />
      ))}
      <Box size={[11.4, 3.8, 0.24]} pos={[0, 1.9, -3.15]} color="#8E96A4" />
      <Box size={[0.24, 3.8, 8.4]} pos={[-4.45, 1.9, -0.8]} color="#828B9A" />
      <Box size={[0.24, 3.8, 8.4]} pos={[4.45, 1.9, -0.8]} color="#828B9A" />
      <RoomTrim w={8.9} d={8.0} h={3.66} backZ={-3.15} leftX={-4.45} color="#584C42" />

      {/* Dead unlit ceiling twin-tube fluorescent fixtures */}
      {[-1.4, 1.2].map((fx, fIdx) => (
        <group key={`dead-fluor-${fIdx}`} position={[fx, 3.56, -1.1]}>
          <Box size={[1.65, 0.06, 0.24]} pos={[0, 0, 0]} color="#626C7A" />
          <Cyl r={0.018} h={1.56} pos={[0, -0.04, -0.05]} rot={[0, 0, Math.PI / 2]} color="#8E98A6" />
          <Cyl r={0.018} h={1.56} pos={[0, -0.04, 0.05]} rot={[0, 0, Math.PI / 2]} color="#8E98A6" />
        </group>
      ))}

      {/* DEAD CEILING CCTV CAMERA drooping over the unattended register (active={false}!) */}
      <SurveillanceCameraProp pos={[1.38, 3.16, -1.56]} rotY={-0.64} tilt={0.48} active={false} time={time} scale={1.10} />
      <WallACUnit pos={[-1.95, 3.12, -2.92]} />

      {/* Right ajar glass shopfront entrance door letting cool blue street moonlight spill across the counter */}
      <group position={[2.68, 0, -2.96]}>
        <Box size={[1.64, 2.68, 0.14]} pos={[0, 1.34, 0]} color="#4E5868" />
        <mesh position={[0, 1.34, -0.04]} layers={LAYER_FX}>
          <planeGeometry args={[1.46, 2.48]} />
          <meshBasicMaterial color="#58749C" />
        </mesh>
        <group position={[-0.72, 0, 0.06]} rotation={[0, -0.46, 0]}>
          <Box size={[1.44, 2.52, 0.06]} pos={[0.72, 1.26, 0]} color="#5A6678" />
          <mesh position={[0.72, 1.32, 0.036]} layers={LAYER_FX}>
            <planeGeometry args={[1.24, 2.18]} />
            <meshBasicMaterial color="#B8D4F4" transparent opacity={0.22} />
          </mesh>
        </group>
        <pointLight position={[-0.4, 1.8, 0.9]} color="#C6DCF8" intensity={2.7} distance={6.8} decay={1.7} />
      </group>

      {/* Back wall stocked convenience & watchmaker shelves + dark dead beverage cooler */}
      <group position={[-2.95, 0, -2.56]}>
        <Box size={[1.32, 2.26, 0.68]} pos={[0, 1.13, 0]} color="#546272" />
        <mesh position={[0, 1.16, 0.348]} layers={LAYER_FX}>
          <planeGeometry args={[1.14, 1.88]} />
          <meshBasicMaterial color="#7C92AA" transparent opacity={0.24} />
        </mesh>
        {[0.52, 0.96, 1.40, 1.82].map((sy, sIdx) => (
          <group key={`coolshelf-${sIdx}`}>
            <Box size={[1.12, 0.025, 0.54]} pos={[0, sy, 0.02]} color="#8894A2" />
            {[-0.38, -0.18, 0.02, 0.22, 0.40].map((bx, bIdx) => (
              <Cyl
                key={`btl-${bIdx}`}
                r={0.042}
                h={0.22}
                pos={[bx, sy + 0.12, 0.08]}
                color={(sIdx + bIdx) % 2 === 0 ? "#62829E" : "#9E7862"}
              />
            ))}
          </group>
        ))}
      </group>
      <StuffedBookshelf pos={[-1.18, 0, -2.82]} w={1.22} h={2.16} />
      <StuffedBookshelf pos={[0.38, 0, -2.82]} w={1.22} h={2.16} />

      {/* Wall-mounted tripped electrical breaker box (main red switch flipped DOWN!) + watch-repair pegboard */}
      <group position={[1.56, 1.72, -3.00]}>
        <Box size={[0.48, 0.64, 0.12]} pos={[0, 0, 0]} color="#687280" />
        <Box size={[0.40, 0.54, 0.03]} pos={[0, 0, 0.065]} color="#545E6C" />
        {[-0.12, 0, 0.12].map((bx, bIdx) => (
          <group key={`brk-${bIdx}`} position={[bx, 0.08, 0.085]}>
            <Box size={[0.07, 0.16, 0.02]} pos={[0, 0, 0]} color="#363E4A" />
            <Box
              size={[0.045, 0.055, 0.03]}
              pos={[0, -0.04, 0.015]}
              rot={[0.42, 0, 0]}
              color={bIdx === 1 ? "#C85A4C" : "#7D8794"}
            />
          </group>
        ))}
      </group>

      {/* Horologist pegboard hanging repaired brass pocket watches behind counter */}
      <group position={[1.56, 0.92, -3.00]}>
        <Box size={[0.74, 0.56, 0.04]} pos={[0, 0, 0]} color="#7A604B" />
        {[-0.24, -0.08, 0.08, 0.24].map((wx, wIdx) => (
          <group key={`pwatch-${wIdx}`} position={[wx, 0.04 - (wIdx % 2) * 0.10, 0.035]}>
            <Cyl r={0.008} h={0.04} pos={[0, 0.07, 0]} rot={[Math.PI / 2, 0, 0]} color="#C8A460" />
            <Cyl r={0.048} h={0.016} pos={[0, 0, 0]} rot={[Math.PI / 2, 0, 0]} color="#D6B26A" />
            <Cyl r={0.038} h={0.018} pos={[0, 0, 0.002]} rot={[Math.PI / 2, 0, 0]} color="#ECE4D4" />
          </group>
        ))}
      </group>

      {/* Coir entrance mat, umbrella drip bucket & stacked morning newspaper bundles by ajar door */}
      <Box size={[0.92, 0.018, 0.56]} pos={[2.32, 0.009, -2.18]} rot={[0, -0.08, 0]} color="#7D6854" shadow={false} />
      <Cyl r={0.13} r2={0.10} h={0.44} pos={[1.82, 0.22, -2.62]} color="#5C6878" />
      <Cyl r={0.012} h={0.66} pos={[1.80, 0.40, -2.60]} rot={[0.14, 0, 0.16]} color="#4A627A" />
      <group position={[3.36, 0, -2.14]}>
        <Box size={[0.44, 0.18, 0.34]} pos={[0, 0.09, 0]} color="#C8BFA8" />
        <Box size={[0.42, 0.16, 0.32]} pos={[0.02, 0.26, -0.01]} rot={[0, 0.12, 0]} color="#BEB49E" />
        <Box size={[0.45, 0.02, 0.04]} pos={[0, 0.18, 0]} color="#7A5E46" />
      </group>

      {/* UNATTENDED WOODEN SHOP COUNTER (pos=[0.32,0,-1.12], w=2.06, d=0.62 -> front edge -0.81) */}
      {/* Hero stands cleanly in customer aisle at [-0.46, 0, -0.32] (49cm clear of counter front!) */}
      <group position={[0.32, 0, -1.12]}>
        <Box size={[2.06, 0.88, 0.62]} pos={[0, 0.44, 0]} color="#6E5542" />
        <Box size={[2.14, 0.05, 0.68]} pos={[0, 0.90, 0.01]} color="#9C846C" />
        <Box size={[1.92, 0.72, 0.03]} pos={[0, 0.44, 0.32]} color="#5D4635" />

        {/* Empty wooden shopkeeper stool pushed back behind counter (no shopkeeper in sight!) */}
        <group position={[0.24, 0, -0.62]}>
          <Cyl r={0.18} h={0.045} pos={[0, 0.52, 0]} color="#7A5E48" />
          <Cyl r={0.024} h={0.52} pos={[-0.11, 0.26, -0.10]} color="#4E3B2C" />
          <Cyl r={0.024} h={0.52} pos={[0.11, 0.26, -0.10]} color="#4E3B2C" />
          <Cyl r={0.024} h={0.52} pos={[-0.11, 0.26, 0.10]} color="#4E3B2C" />
          <Cyl r={0.024} h={0.52} pos={[0.11, 0.26, 0.10]} color="#4E3B2C" />
        </group>

        {/* VINTAGE MECHANICAL CASH REGISTER WITH SPRING-POPPED OPEN CASH DRAWER! */}
        <group position={[-0.08, 0.925, 0.04]}>
          <Box size={[0.46, 0.28, 0.38]} pos={[0, 0.14, -0.04]} color="#7C8694" />
          <Box size={[0.40, 0.16, 0.22]} pos={[0, 0.32, -0.10]} color="#687280" />
          {/* Dark unlit digital customer display screen */}
          <Box size={[0.22, 0.09, 0.05]} pos={[0.10, 0.45, -0.08]} rot={[0, 0.25, 0]} color="#2E3642" />
          {/* Popped-out open cash tray protruding +0.24m toward customer side (+Z) */}
          <group position={[0, 0.05, 0.24]}>
            <Box size={[0.42, 0.08, 0.32]} pos={[0, 0, 0]} color="#4A525E" />
            <Box size={[0.38, 0.03, 0.28]} pos={[0, 0.03, 0]} color="#343B46" />
            {/* 3 neat compartments of stacked gouache banknotes + glinting brass coins */}
            <Box size={[0.10, 0.028, 0.20]} pos={[-0.12, 0.05, 0.01]} color="#88A68C" />
            <Box size={[0.10, 0.024, 0.20]} pos={[0.0, 0.048, 0.01]} color="#C8AC7E" />
            <Box size={[0.10, 0.020, 0.20]} pos={[0.12, 0.046, 0.01]} color="#7E98B0" />
            <Cyl r={0.024} h={0.022} pos={[-0.08, 0.052, 0.11]} color="#DFBA6A" />
            <Cyl r={0.022} h={0.018} pos={[0.06, 0.050, 0.11]} color="#D4AE5E" />
          </group>
          <pointLight position={[0, 0.34, 0.32]} color="#D6E6FC" intensity={1.95} distance={3.4} decay={1.9} />
        </group>

        {/* Glass jar of candies, brass service bell, cooling tea mug & tray of repaired watches on counter */}
        <Cyl r={0.09} h={0.20} pos={[0.58, 1.02, 0.06]} color="#BFD4E6" />
        <Cyl r={0.095} h={0.025} pos={[0.58, 1.13, 0.06]} color="#8C6E52" />
        <Cyl r={0.055} r2={0.02} h={0.045} pos={[-0.64, 0.948, 0.12]} color="#D8B264" />
        <DrinkMugProp pos={[0.78, 0.925, -0.08]} seed={4607} steam={false} time={time} />
      </group>

      {/* Foreground left low wooden display gondola (x=-2.45, z=0.68 -> clear of camera waypoints x >= -1.36!) */}
      <group position={[-2.45, 0, 0.68]} rotation={[0, 0.18, 0]}>
        <Box size={[1.16, 1.08, 0.56]} pos={[0, 0.54, 0]} color="#685240" />
        {[0.34, 0.72, 1.08].map((gy, gIdx) => (
          <group key={`gondola-${gIdx}`}>
            <Box size={[1.10, 0.03, 0.52]} pos={[0, gy, 0]} color="#7D634E" />
            {[-0.36, -0.12, 0.12, 0.36].map((px, pIdx) => (
              <Box
                key={`pkg-${pIdx}`}
                size={[0.18, 0.22, 0.14]}
                pos={[px, gy + 0.12, 0.04]}
                color={(gIdx + pIdx) % 2 === 0 ? "#B88662" : "#668298"}
              />
            ))}
          </group>
        ))}
      </group>

      <AtmosphericParticles3D variant="dust-motes" count={20} span={[4.6, 2.5, 3.6]} center={[0.2, 1.4, -0.8]} time={time} seed={4607} />
    </group>
  );
};

/** Shot 08 — Wet Rain-Slicked Cobblestone Alley Under Dead CCTV: Dropped Leather Wallet & Brass Key Beside Puddle */
export const WetCobblestoneAlleyDroppedWalletDeadCameraSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      {/* 68x24 misty midnight-slate sky backdrop */}
      <mesh position={[0, 9.4, -22]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#4B6182" />
      </mesh>

      {/* Wet cobblestone alley floor + raised stone side curbs */}
      <Box size={[8.6, 0.24, 16.4]} pos={[0, -0.12, -3.6]} color="#5C6676" />
      <Box size={[1.25, 0.18, 16.4]} pos={[-3.15, 0.06, -3.6]} color="#727C8C" />
      <Box size={[1.25, 0.18, 16.4]} pos={[3.15, 0.06, -3.6]} color="#727C8C" />

      {/* Cobblestone transverse rows */}
      {Array.from({ length: 18 }).map((_, idx) => (
        <Box
          key={`cobble-${idx}`}
          size={[4.8, 0.006, 0.03]}
          pos={[0, 0.004, 1.8 - idx * 0.68]}
          color="#48515F"
          shadow={false}
        />
      ))}

      {/* Shimmering rainwater puddle with concentric ripple rings right beside the dropped wallet! */}
      <mesh position={[0.62, 0.006, -0.46]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <circleGeometry args={[0.58, 24]} />
        <meshBasicMaterial color="#7C9AC0" transparent opacity={0.34} />
      </mesh>
      {[0, 1].map((rIdx) => {
        const p = (time * 0.42 + rIdx * 0.5) % 1;
        return (
          <mesh key={`arip-${rIdx}`} position={[0.62, 0.009, -0.46]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
            <ringGeometry args={[0.10 + p * 0.42, 0.12 + p * 0.42, 24]} />
            <meshBasicMaterial color="#CFE2F8" transparent opacity={(1 - p) * 0.36} />
          </mesh>
        );
      })}

      {/* THE DROPPED LEATHER WALLET & BRASS HOUSE KEY AT [0.22, 0.005, -0.56] */}
      <DroppedLeatherWalletAndKeyProp pos={[0.22, 0.005, -0.56]} rotY={0.42} time={time} />

      {/* LEFT ALLEY BUILDING WALL: Ribbed rolling iron shutters, drainpipe, AC unit & wooden crates */}
      <group position={[-3.38, 0, -2.4]}>
        <Box size={[0.42, 6.4, 14.2]} pos={[0, 3.2, 0]} color="#7E8694" />
        {/* Ribbed iron rolling shop shutters (cửa cuốn) */}
        {[-1.2, 2.4].map((sz, sIdx) => (
          <group key={`shutter-${sIdx}`} position={[0.22, 0.15, sz]}>
            <Box size={[0.06, 2.38, 1.86]} pos={[0, 1.19, 0]} color="#545E6E" />
            <Box size={[0.14, 0.24, 1.98]} pos={[0.04, 2.46, 0]} color="#464F5E" />
            {Array.from({ length: 10 }).map((_, rIdx) => (
              <Box
                key={`rib-${rIdx}`}
                size={[0.08, 0.025, 1.82]}
                pos={[0.01, 0.24 + rIdx * 0.22, 0]}
                color="#3E4754"
              />
            ))}
          </group>
        ))}
        <Cyl r={0.042} h={6.2} pos={[0.24, 3.1, 0.62]} color="#56606E" />
        <Box size={[0.26, 0.08, 0.32]} pos={[0.32, 0.19, 0.62]} color="#646E7C" />
        <Box size={[0.48, 0.42, 0.54]} pos={[0.52, 0.36, 0.92]} color="#7C624C" />
        <Box size={[0.42, 0.36, 0.48]} pos={[0.50, 0.75, 0.90]} rot={[0, 0.16, 0]} color="#8C7058" />
        {/* Upper-floor wrought-iron security window grilles (song sắt) along left alley wall */}
        {[-2.4, 1.4].map((wz, wIdx) => (
          <group key={`lgrille-${wIdx}`} position={[0.24, 3.86, wz]}>
            <Box size={[0.28, 1.24, 1.16]} pos={[0, 0, 0]} color="#424B58" />
            <mesh position={[-0.08, 0, 0]} rotation={[0, Math.PI / 2, 0]} layers={LAYER_FX}>
              <planeGeometry args={[1.02, 1.08]} />
              <meshBasicMaterial color="#3A485C" />
            </mesh>
            {[-0.42, -0.21, 0, 0.21, 0.42].map((gz, gIdx) => (
              <Cyl key={`gbar-${gIdx}`} r={0.011} h={1.20} pos={[0.13, 0, gz]} color="#323A46" />
            ))}
          </group>
        ))}
      </group>

      {/* RIGHT ALLEY BUILDING WALL: Dead Streetlamp, Dead Wall-Bracket CCTV Camera, Stone Stoop & Brick Pilasters */}
      <group position={[3.38, 0, -2.4]}>
        <Box size={[0.42, 6.4, 14.2]} pos={[0, 3.2, 0]} color="#847E78" />
        {[-3.6, -0.4, 2.8].map((pz, pIdx) => (
          <Box key={`pil-${pIdx}`} size={[0.14, 6.4, 0.42]} pos={[-0.24, 3.2, pz]} color="#6E6862" />
        ))}
        {/* Side alley timber back-door with stone stoop step & unlit brass porch lantern */}
        <group position={[-0.22, 0.15, -1.95]}>
          <Box size={[0.38, 0.16, 1.18]} pos={[-0.18, 0.08, 0]} color="#6C7480" />
          <Box size={[0.08, 2.18, 0.98]} pos={[0, 1.24, 0]} color="#5C4736" />
          <Cyl r={0.026} h={0.06} pos={[-0.06, 1.12, 0.34]} rot={[0, 0, Math.PI / 2]} color="#C8A462" />
          <Box size={[0.14, 0.22, 0.14]} pos={[-0.10, 2.04, 0.56]} color="#3E4652" />
        </group>
        {/* Galvanized lidded alley rubbish bins */}
        {[-0.15, 0.42].map((bz, bIdx) => (
          <group key={`abin-${bIdx}`} position={[-0.56, 0.15, 1.95 + bz]}>
            <Cyl r={0.20} r2={0.17} h={0.62} pos={[0, 0.31, 0]} color="#6E7886" />
            <Cyl r={0.22} r2={0.18} h={0.06} pos={[0, 0.64, 0]} color="#5A6472" />
          </group>
        ))}
        {/* External AC condenser unit + copper conduit pipes */}
        <group position={[-0.36, 2.86, 0.85]}>
          <Box size={[0.36, 0.58, 0.82]} pos={[0, 0, 0]} color="#B8C0CA" />
          <Cyl r={0.19} h={0.04} pos={[-0.19, 0, -0.08]} rot={[0, 0, Math.PI / 2]} color="#485260" />
        </group>
      </group>

      {/* UNLIT STREETLAMP & DEAD OVERHEAD CCTV CAMERA (zero witnesses, zero recording!) */}
      <StreetLampProp pos={[2.32, 0.15, -1.78]} rotY={Math.PI} height={4.3} lit={false} />
      <group position={[2.92, 3.04, -1.18]}>
        <Box size={[0.44, 0.07, 0.07]} pos={[-0.20, 0, 0]} color="#38414E" />
        <SurveillanceCameraProp pos={[-0.42, -0.04, 0]} rotY={-0.72} tilt={0.46} active={false} time={time} scale={1.12} />
      </group>

      {/* Deep alley mouth skyline, overhead wires, painterly tree & distant departing elder unaware of lost wallet */}
      <UrbanApartmentFacade pos={[0, 4.2, -13.4]} width={11.6} height={8.6} seed={4608} isNight={false} floors={5} cols={5} />
      <OverheadWires y={4.6} spanX={6.6} zPositions={[-1.4, -4.6, -7.8]} sag={0.34} />
      <PainterlyTree pos={[-2.4, 0, -9.8]} seed={4618} mood="rainy" scale={1.15} time={time} />
      <ProceduralNPC pos={[0.42, 0, -7.6]} rotY={Math.PI} seed={4628} mode="stand" isBlank={true} time={time} />
    </group>
  );
};

/** Shot 10 — Surreal Mindscape #2: Colossal Darkened Panopticon Watchtower Over Mirror Sea & Ring of Unmasked Figures */
export const SurrealDarkenedPanopticonMirrorSeaSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const towerLit = u < 0.28;
  const fadeGlow = Math.max(0, 1 - u * 2.6);
  // 6 outer stone plinths arranged in a wide semicircle around center causeway (open in front +Z so camera is NEVER blocked!)
  const plinthAngles = [-2.25, -1.72, -1.18, 1.18, 1.72, 2.25];
  return (
    <group>
      {/* 68x24 surreal slate-indigo twilight sky */}
      <mesh position={[0, 9.6, -22]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#4D6384" />
      </mesh>

      <SurrealMirrorWaterFloor
        time={time}
        color="#364860"
        rippleCenters={[
          [0, -1.0],
          [-2.2, -2.6],
          [2.2, -2.6],
        ]}
        paperBoats={[
          { pos: [-1.45, 0, -0.35], rotY: 0.42 },
          { pos: [1.62, 0, -1.15], rotY: -0.36 },
        ]}
      />

      {/* Center stone causeway leading across the mirror water toward the colossal darkened Panopticon */}
      <Box size={[1.42, 0.16, 5.6]} pos={[0, 0.04, -1.4]} color="#7A8494" />
      <Box size={[1.54, 0.04, 5.7]} pos={[0, 0.11, -1.4]} color="#8E98A8" />
      {Array.from({ length: 9 }).map((_, sIdx) => (
        <Box
          key={`cjoint-${sIdx}`}
          size={[1.46, 0.008, 0.03]}
          pos={[0, 0.134, 1.1 - sIdx * 0.62]}
          color="#5C6676"
          shadow={false}
        />
      ))}

      {/* COLOSSAL CENTRAL PANOPTICON WATCHTOWER AT [0, 0, -5.6] */}
      <group position={[0, 0, -5.6]}>
        {/* Stepped octagonal stone foundation plinth */}
        <Cyl r={2.25} r2={2.48} h={0.42} pos={[0, 0.21, 0]} color="#687282" />
        <Cyl r={1.82} r2={2.02} h={0.38} pos={[0, 0.60, 0]} color="#768090" />
        {/* Tall ribbed masonry & wrought-iron watchtower shaft */}
        <Cyl r={1.32} r2={1.56} h={3.85} pos={[0, 2.70, 0]} color="#6E7888" />
        {Array.from({ length: 8 }).map((_, rIdx) => {
          const a = (rIdx / 8) * Math.PI * 2;
          return (
            <Box
              key={`rib-${rIdx}`}
              size={[0.14, 3.85, 0.18]}
              pos={[Math.sin(a) * 1.42, 2.70, Math.cos(a) * 1.42]}
              rot={[0, a, 0]}
              color="#4E5868"
            />
          );
        })}

        {/* Cantilevered 360-degree Panopticon Observation Gallery (y = 4.65..5.65) */}
        <Cyl r={1.88} r2={1.44} h={0.28} pos={[0, 4.72, 0]} color="#545E6E" />
        <Cyl r={1.82} r2={1.82} h={0.84} pos={[0, 5.26, 0]} color="#424C5C" />
        {/* 8 Observation Window Bays whose searchlight glow dies completely as u progresses! */}
        {Array.from({ length: 8 }).map((_, wIdx) => {
          const a = (wIdx / 8) * Math.PI * 2;
          return (
            <group key={`pwin-${wIdx}`} position={[Math.sin(a) * 1.83, 5.26, Math.cos(a) * 1.83]} rotation={[0, a, 0]}>
              <mesh layers={LAYER_FX}>
                <planeGeometry args={[0.76, 0.54]} />
                <meshBasicMaterial color={fadeGlow > 0.05 ? "#FFE09E" : "#343E4C"} transparent opacity={0.28 + fadeGlow * 0.62} />
              </mesh>
              {/* Mechanical iron shutter sliding down to seal the watchtower eye */}
              <Box
                size={[0.80, 0.06 + (1 - fadeGlow) * 0.50, 0.06]}
                pos={[0, 0.25 - (1 - fadeGlow) * 0.25, 0.03]}
                color="#2E3642"
              />
            </group>
          );
        })}
        {fadeGlow > 0.04 ? (
          <pointLight position={[0, 5.2, 2.2]} color="#FFD892" intensity={3.8 * fadeGlow} distance={10} decay={1.6} />
        ) : null}

        {/* Conical/domed iron cupola roof + 4 radial dead CCTV horns around gallery rim */}
        <Cyl r={0.22} r2={1.96} h={0.78} pos={[0, 6.06, 0]} color="#4A5464" />
        <Cyl r={0.045} h={0.85} pos={[0, 6.82, 0]} color="#38414E" />
        {[-0.85, -0.28, 0.28, 0.85].map((ca, cIdx) => (
          <SurveillanceCameraProp
            key={`pcam-${cIdx}`}
            pos={[Math.sin(ca) * 1.94, 4.62, Math.cos(ca) * 1.94]}
            rotY={ca}
            tilt={0.52}
            active={towerLit}
            time={time + cIdx}
            scale={1.16}
          />
        ))}
      </group>

      {/* RING OF 6 OUTER STONE PLINTHS WHERE SILHOUETTES LOWER THEIR POLITE IVORY SMILE MASKS */}
      {plinthAngles.map((ang, idx) => {
        const px = Math.sin(ang) * 3.55;
        const pz = -2.35 + Math.cos(ang) * 2.25;
        return (
          <group key={`plinth-${idx}`} position={[px, 0, pz]} rotation={[0, -ang * 0.55, 0]}>
            <Cyl r={0.44} r2={0.50} h={0.22} pos={[0, 0.11, 0]} color="#6E7888" />
            <Cyl r={0.48} r2={0.52} h={0.06} pos={[0, 0.03, 0]} color="#5A6474" />
            <OrganicStickman3D
              pos={[0, 0.22, 0]}
              rotY={0}
              headColor="#929AA6"
              isBlank={true}
              face={FACES.numbDisconnect}
              pose={POSES.standHoldSuitcaseRight}
              time={time + idx * 0.4}
              blinkSeed={4650 + idx}
            />
            {/* Lowered warm-ivory "polite smile mask" held down at the figure's right hip now that the tower is dark! */}
            <group position={[0.26, 0.66, 0.08]} rotation={[0.24, 0, -0.18]}>
              <mesh>
                <sphereGeometry args={[0.16, 14, 12, 0, Math.PI * 2, 0, Math.PI * 0.45]} />
                <meshStandardMaterial color="#EFE8DA" roughness={0.8} />
              </mesh>
            </group>
          </group>
        );
      })}

      {/* Half-submerged broken surveillance masts tilting out of the dark mirror water on far flanks */}
      {([-3.85, 3.85] as const).map((sx, sIdx) => (
        <group
          key={`sunk-mast-${sIdx}`}
          position={[sx, -0.12, -3.95]}
          rotation={[0.18, sIdx === 0 ? 0.42 : -0.42, sIdx === 0 ? -0.28 : 0.28]}
        >
          <Cyl r={0.055} h={2.25} pos={[0, 1.12, 0]} color="#485262" />
          <Box size={[0.52, 0.06, 0.06]} pos={[sIdx === 0 ? 0.22 : -0.22, 2.18, 0]} color="#3C4554" />
          <SurveillanceCameraProp
            pos={[sIdx === 0 ? 0.44 : -0.44, 2.14, 0]}
            rotY={sIdx === 0 ? 0.5 : -0.5}
            tilt={0.55}
            active={false}
            time={time}
            scale={1.04}
          />
        </group>
      ))}

      <AtmosphericParticles3D variant="snow" count={32} span={[9.6, 4.4, 8.2]} center={[0, 2.2, -2.6]} time={time} seed={4610} />
    </group>
  );
};

/** Shot 11 — Blackout Commercial Crossroad: Ajar Display Window & Opportunists Slipping Away vs Khải Holding Rescued Parcel */
export const BlackoutCrossroadBrokenDisplayAndOpportunistsSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      {/* 68x24 dark slate-blue blackout city sky */}
      <mesh position={[0, 9.5, -22]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#485E7E" />
      </mesh>

      {/* Sidewalk brick arcade & darkened street asphalt */}
      <Box size={[17.4, 0.24, 4.8]} pos={[0, -0.12, 1.1]} color="#76808E" />
      <Box size={[17.4, 0.22, 0.18]} pos={[0, -0.09, -1.32]} color="#606A78" />
      <Box size={[17.4, 0.24, 7.6]} pos={[0, -0.20, -5.1]} color="#505968" />

      {/* FOREGROUND/MIDGROUND BRICK ARCADE ARCHWAY PILLARS AT x=±3.15 (5.9m clear center span — ZERO camera occlusion!) */}
      {([-3.15, 3.15] as const).map((ax, aIdx) => (
        <group key={`arcade-pil-${aIdx}`} position={[ax, 0, 0.42]}>
          <Box size={[0.56, 3.85, 0.58]} pos={[0, 1.925, 0]} color="#8A7668" />
          <Box size={[0.66, 0.22, 0.68]} pos={[0, 0.11, 0]} color="#6E5E52" />
          <Box size={[0.66, 0.20, 0.68]} pos={[0, 3.68, 0]} color="#6E5E52" />
        </group>
      ))}
      <Box size={[6.9, 0.44, 0.54]} pos={[0, 3.96, 0.42]} color="#7D6B5E" />
      <SurveillanceCameraProp pos={[2.76, 3.44, 0.52]} rotY={-0.58} tilt={0.40} active={false} time={time} scale={1.06} />

      {/* MIDGROUND COMMERCIAL SHOPFRONT WITH AJAR DISPLAY DOOR & SPILLED COURIER PARCELS (z=-2.85) */}
      <group position={[-0.65, 0, -2.85]}>
        <Box size={[6.8, 3.9, 0.34]} pos={[0, 1.95, 0]} color="#828C9A" />
        {/* Unlit shop signboard frame (abstract geometric bands, zero text!) */}
        <Box size={[3.6, 0.58, 0.14]} pos={[0, 3.24, 0.22]} color="#485464" />
        <Box size={[3.4, 0.42, 0.04]} pos={[0, 3.24, 0.30]} color="#606E80" />
        {/* Large pierced glass display window with toppled display pedestals inside */}
        <Box size={[2.65, 1.82, 0.12]} pos={[-1.15, 1.44, 0.16]} color="#4A5462" />
        <mesh position={[-1.15, 1.44, 0.22]} layers={LAYER_FX}>
          <planeGeometry args={[2.45, 1.64]} />
          <meshBasicMaterial color="#8AA4C0" transparent opacity={0.20} />
        </mesh>
        <Box size={[0.38, 0.62, 0.38]} pos={[-1.55, 0.62, -0.25]} rot={[0, 0, 0.32]} color="#9C8874" />
        <Box size={[0.42, 0.48, 0.38]} pos={[-0.78, 0.54, -0.22]} rot={[0.18, 0.24, -0.14]} color="#6C7E92" />

        {/* Ajar shop entrance door & overturned delivery hand-truck + scattered cardboard boxes on pavement */}
        <group position={[1.45, 0, 0.18]}>
          <Box size={[1.18, 2.38, 0.12]} pos={[0, 1.19, 0]} color="#4A5462" />
          <group position={[-0.52, 0, 0.06]} rotation={[0, -0.58, 0]}>
            <Box size={[1.04, 2.26, 0.06]} pos={[0.52, 1.13, 0]} color="#5C6878" />
          </group>
        </group>
        <SurveillanceCameraProp pos={[2.45, 2.98, 0.32]} rotY={-0.44} tilt={0.38} active={false} time={time + 1.4} scale={1.02} />
      </group>

      {/* Overturned wooden crate & spilled boxes on the sidewalk near [-1.45, 0, -1.05] */}
      <group position={[-1.56, 0, -1.08]}>
        <Box size={[0.52, 0.36, 0.42]} pos={[0, 0.18, 0]} rot={[0, 0.28, 0.12]} color="#8C7258" />
        <Box size={[0.34, 0.24, 0.28]} pos={[0.42, 0.12, 0.18]} rot={[0, -0.34, 0]} color="#B89E7E" />
        <Box size={[0.30, 0.20, 0.26]} pos={[-0.36, 0.10, 0.28]} rot={[0, 0.42, 0]} color="#7A8E9E" />
      </group>

      {/* Right darkened corner utility cabinet & shuttered pastry kiosk + steel curb pedestrian guardrails */}
      <group position={[3.32, 0, -2.42]}>
        <Box size={[1.85, 3.45, 0.42]} pos={[0, 1.725, 0]} color="#7A7672" />
        <Box size={[1.36, 1.92, 0.08]} pos={[0, 0.96, 0.24]} color="#525C6A" />
        {Array.from({ length: 8 }).map((_, sIdx) => (
          <Box key={`rshut-${sIdx}`} size={[1.32, 0.03, 0.10]} pos={[0, 0.24 + sIdx * 0.23, 0.25]} color="#3F4854" />
        ))}
        {/* Street electrical traffic controller cabinet (all status indicators dead) */}
        <Box size={[0.62, 1.18, 0.44]} pos={[-1.24, 0.59, 0.88]} color="#687280" />
        <Box size={[0.54, 0.98, 0.04]} pos={[-1.24, 0.60, 1.11]} color="#586270" />
      </group>

      {[-2.4, 2.4].map((rx, rIdx) => (
        <group key={`curb-rail-${rIdx}`} position={[rx, 0, -1.26]}>
          <Cyl r={0.024} h={0.86} pos={[-0.64, 0.43, 0]} color="#7E8896" />
          <Cyl r={0.024} h={0.86} pos={[0.64, 0.43, 0]} color="#7E8896" />
          <Box size={[1.32, 0.045, 0.045]} pos={[0, 0.84, 0]} color="#949EAA" />
          <Box size={[1.28, 0.035, 0.035]} pos={[0, 0.48, 0]} color="#7E8896" />
        </group>
      ))}

      {/* Toppled bicycle, dead streetlamps, dark apartment skyline & 3 opportunist NPCs hurrying into the dark */}
      <VintageBicycleProp pos={[2.05, 0, -1.12]} rotY={-0.38} tiltZ={0.28} frameColor="#5E768C" hasCrate={true} />
      <StreetLampProp pos={[-3.6, 0, -3.4]} height={4.5} lit={false} />
      <StreetLampProp pos={[3.8, 0, -3.8]} rotY={Math.PI} height={4.5} lit={false} />
      <UrbanApartmentFacade pos={[-5.4, 4.1, -12.2]} width={10.2} height={8.4} seed={4611} isNight={false} floors={5} cols={4} />
      <UrbanApartmentFacade pos={[5.4, 4.1, -12.6]} width={10.6} height={8.4} seed={4612} isNight={false} floors={5} cols={5} />
      <OverheadWires y={4.8} spanX={16.4} zPositions={[-3.2, -6.8, -10.4]} sag={0.42} />
      <PainterlyTree pos={[-4.8, 0, -7.2]} seed={4619} mood="night" scale={1.18} time={time} />
      <PainterlyTree pos={[4.9, 0, -7.6]} seed={4620} mood="night" scale={1.14} time={time} />

      {/* Hurried grey opportunist silhouettes slipping rapidly along dark background lanes */}
      <ProceduralNPC lane={[[-14, 0, -4.3], [14, 0, -4.3]]} speed={1.38} seed={4631} isBlank={true} time={time} />
      <ProceduralNPC lane={[[14, 0, -5.2], [-14, 0, -5.2]]} speed={1.44} seed={4632} isBlank={true} time={time} />
      <ProceduralNPC lane={[[-14, 0, -6.1], [14, 0, -6.1]]} speed={1.26} seed={4633} isBlank={true} time={time} />
    </group>
  );
};
