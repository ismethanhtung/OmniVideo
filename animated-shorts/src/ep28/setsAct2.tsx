// EP28 Act II Sets (Shots 07, 08, 10, 11 — Shots 09 & 12 are <PsychologyConceptPlate />)
// 100% Episode-Isolated, 0 indoor LushPottedPlant, 0 fillText, distance-locked crowd lanes!
import React from "react";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look } from "../engine/Stage";
import {
  GOUACHE,
  chiaroscuroWallLook,
  mutedOfficeLook,
  nostalgicDuskLook,
  rainyDuskStreetLook,
} from "../engine/ling/moods";
import {
  ChainLinkFence,
  ProceduralNPC,
  RoomTrim,
  StreetLampProp,
} from "../engine/ling/decor3d";

export const glassAtriumLook: Look = {
  ...mutedOfficeLook,
  fog: "#6D7787",
  fogNear: 7,
  fogFar: 30,
  exposure: 0.94,
  aperture: 0.36,
};

export const crackedTeacupLook: Look = {
  ...chiaroscuroWallLook,
  fog: "#2A231E",
  exposure: 0.95,
  aperture: 0.40,
  bloom: 0.46,
};

export const stadiumTrackLook: Look = {
  ...nostalgicDuskLook,
  fog: "#232B3D",
  fogNear: 7,
  fogFar: 30,
  exposure: 0.93,
  bloom: 0.56,
};

export const highwayOverpassLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#1B2436",
  fogNear: 7,
  fogFar: 32,
  exposure: 0.94,
  bloom: 0.58,
};

/** Shot 07 — Multi-Tier Glass Corporate Atrium With Endless Upper Balconies & Hurrying Figures */
export const MultiTierGlassAtriumStaircaseSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    {/* Polished slate atrium floor + tall back curtain-wall mullions */}
    <Box size={[18, 0.14, 16]} pos={[0, -0.07, -3]} color="#4B5360" />
    <Box size={[18, 11, 0.22]} pos={[0, 5.2, -8.8]} color="#5C697C" />
    {[-6, -3, 0, 3, 6].map((mx, i) => (
      <Box key={i} size={[0.14, 11, 0.28]} pos={[mx, 5.2, -8.65]} color="#353E4C" />
    ))}

    {/* 3 Ascending Mezzanine Tiers (y = 1.65, 3.45, 5.25) + diagonal steel-oak staircase flights */}
    {[0, 1, 2].map((tier) => {
      const ty = 1.65 + tier * 1.85;
      const tz = -2.4 - tier * 1.85;
      return (
        <group key={tier}>
          <Box size={[15, 0.22, 2.2]} pos={[0, ty, tz]} color="#5E6674" />
          <Box size={[15, 0.08, 0.08]} pos={[0, ty + 0.92, tz + 1.02]} color="#38404E" />
          <mesh position={[0, ty + 0.48, tz + 1.02]} layers={LAYER_FX}>
            <planeGeometry args={[14.8, 0.82]} />
            <meshBasicMaterial color="#9BB2CC" transparent opacity={0.22} />
          </mesh>
          {/* Commuters endlessly marching across each upper mezzanine tier */}
          {[0, 1, 2].map((k) => (
            <ProceduralNPC
              key={`t-${tier}-${k}`}
              seed={1020 + tier * 31 + k * 11}
              isBlank
              speed={0.95 + k * 0.18}
              lane={
                tier % 2 === 0
                  ? [
                      [-13, ty + 0.11, tz],
                      [13, ty + 0.11, tz],
                    ]
                  : [
                      [13, ty + 0.11, tz],
                      [-13, ty + 0.11, tz],
                    ]
              }
              time={time}
            />
          ))}
        </group>
      );
    })}

    {/* Diagonal staircase flights linking ground -> Tier 1 -> Tier 2 */}
    <Box size={[1.45, 0.18, 3.6]} pos={[-2.2, 0.85, -0.9]} rot={[0.46, 0, 0]} color={GOUACHE.weatheredWood} />
    <Box size={[1.45, 0.18, 3.6]} pos={[2.2, 2.65, -2.8]} rot={[0.46, 0, 0]} color={GOUACHE.weatheredWood} />

    {/* Hanging architectural pendant globes */}
    {[-2.8, 0, 2.8].map((lx, idx) => (
      <group key={idx} position={[lx, 4.6 - (idx % 2) * 0.55, -1.6]}>
        <Cyl r={0.012} h={2.2} pos={[0, 1.1, 0]} color="#2A2E36" />
        <mesh layers={LAYER_FX}>
          <circleGeometry args={[0.18, 16]} />
          <meshBasicMaterial color="#F3D299" />
        </mesh>
      </group>
    ))}
  </group>
);

/** Shot 08 — Intimate Chiaroscuro Desk: Pouring Teapot Overflowing a Hairline-Cracked Porcelain Cup */
export const OverflowingCrackedTeacupDeskSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const spillR = 0.18 + u * 0.36;
  return (
    <group>
      {/* Dark warm walnut study corner */}
      <Box size={[7.6, 0.12, 6.0]} pos={[0, -0.06, -1.0]} color="#382B22" />
      <Box size={[7.6, 4.2, 0.16]} pos={[0, 2.05, -2.8]} color="#2E2723" />
      <RoomTrim w={7.4} d={5.8} h={4.1} backZ={-2.8} color="#4F3D30" />

      {/* Framed ink landscape scroll & shelf of ledgers on back wall */}
      <Box size={[1.25, 1.65, 0.06]} pos={[1.25, 2.15, -2.66]} color="#5C4838" />
      <mesh position={[1.25, 2.15, -2.61]} layers={LAYER_FX}>
        <planeGeometry args={[1.05, 1.45]} />
        <meshBasicMaterial color="#B8AC98" />
      </mesh>
      <Box size={[1.85, 0.08, 0.32]} pos={[-1.45, 1.95, -2.56]} color="#544032" />
      {[-1.95, -1.68, -1.42, -1.12].map((bx, i) => (
        <Box key={i} size={[0.14, 0.38 + (i % 2) * 0.08, 0.24]} pos={[bx, 2.19, -2.55]} color={i % 2 === 0 ? GOUACHE.slateBlue : GOUACHE.fadedBrick} />
      ))}

      {/* Foreground wooden desk (compact d=0.68 at z=-0.46 -> minZ=-0.80; hero at z=-0.96 = 16cm clear!) + 4-legged chair */}
      <Box size={[2.45, 0.08, 0.68]} pos={[0, 0.74, -0.46]} color="#5A4434" />
      <Box size={[0.10, 0.72, 0.62]} pos={[-1.12, 0.36, -0.46]} color="#423125" />
      <Box size={[0.10, 0.72, 0.62]} pos={[1.12, 0.36, -0.46]} color="#423125" />
      <Box size={[0.48, 0.06, 0.44]} pos={[-0.58, 0.44, -0.98]} color="#4A382B" />
      <Box size={[0.05, 0.42, 0.05]} pos={[-0.77, 0.21, -1.15]} color="#382A20" />
      <Box size={[0.05, 0.42, 0.05]} pos={[-0.39, 0.21, -1.15]} color="#382A20" />
      <Box size={[0.05, 0.42, 0.05]} pos={[-0.77, 0.21, -0.81]} color="#382A20" />
      <Box size={[0.05, 0.42, 0.05]} pos={[-0.39, 0.21, -0.81]} color="#382A20" />

      {/* Gooseneck brass desk lamp moved cleanly left of hero's face (zero face overlap & no head blowout!) */}
      <Cyl r={0.11} h={0.05} pos={[-1.02, 0.80, -0.38]} color="#9A7B4F" />
      <Cyl r={0.02} h={0.48} pos={[-0.98, 1.04, -0.38]} rot={[0, 0, -0.22]} color="#9A7B4F" />
      <Cyl r={0.13} h={0.14} pos={[-0.86, 1.24, -0.36]} rot={[0, 0, 0.45]} color="#4D5E52" />
      <pointLight position={[0.18, 1.32, 0.15]} color="#F5C478" intensity={0.52} distance={3.2} />

      {/* Centerpiece: Warm terracotta teapot pouring amber stream into cracked porcelain cup + spreading spill */}
      <group position={[0.20, 0.78, -0.42]}>
        {/* Expanding dark amber tea puddle across desk */}
        <mesh position={[0.04, 0.008, 0.06]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
          <circleGeometry args={[spillR, 26]} />
          <meshBasicMaterial color="#8E582E" transparent opacity={0.78} />
        </mesh>
        {/* Cracked cream porcelain cup */}
        <Cyl r={0.125} h={0.20} pos={[0, 0.10, 0]} color="#EFE7D6" />
        <Box size={[0.014, 0.16, 0.018]} pos={[0.02, 0.10, 0.122]} rot={[0, 0, 0.18]} color="#181614" />
        <Box size={[0.012, 0.09, 0.018]} pos={[0.05, 0.06, 0.120]} rot={[0, 0, -0.28]} color="#181614" />

        {/* Warm terracotta clay teapot suspended pouring steady amber stream */}
        <group position={[0.36, 0.38 + Math.sin(time * 2) * 0.01, -0.02]} rotation={[0, 0, 0.48]}>
          <Cyl r={0.155} h={0.21} pos={[0, 0, 0]} color="#B67352" />
          <Cyl r={0.07} h={0.04} pos={[0, 0.12, 0]} color="#9E5E40" />
          <Cyl r={0.032} h={0.19} pos={[-0.17, 0.02, 0]} rot={[0, 0, 0.68]} color="#B67352" />
        </group>
        {/* Amber pouring tea stream */}
        <Cyl r={0.015} h={0.27} pos={[0.15, 0.24, -0.01]} rot={[0, 0, -0.18]} color="#E6A452" />

        {/* Stacked papers getting soaked on right */}
        <Box size={[0.38, 0.05, 0.28]} pos={[0.56, 0.025, 0.08]} rot={[0, 0.14, 0]} color="#DCD3C0" />
      </group>
    </group>
  );
};

/** Shot 10 — Nocturnal Running Track Under Stadium Floodlights (endless runners vs exhausted hero stopping) */
export const EndlessStadiumTrackLanternSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    {/* Terracotta-brick running track + dark infield grass + white lane lines on LAYER_FX */}
    <Box size={[28, 0.12, 22]} pos={[0, -0.06, -3]} color="#6E4238" />
    <Box size={[28, 0.13, 8]} pos={[0, -0.05, -10.5]} color="#283630" />
    {[-0.4, -1.4, -2.4, -3.4, -4.4].map((lz, i) => (
      <mesh key={i} position={[0, 0.012, lz]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <planeGeometry args={[28, 0.06]} />
        <meshBasicMaterial color="#DED7C8" transparent opacity={0.68} />
      </mesh>
    ))}

    {/* Chain-link perimeter fence & tall stadium floodlight towers */}
    <ChainLinkFence pos={[0, 1.55, -6.2]} width={22} height={3.1} opacity={0.36} />
    {[-5.5, 5.5].map((tx, idx) => (
      <group key={idx} position={[tx, 0, -8.5]}>
        <Cyl r={0.12} h={6.8} pos={[0, 3.4, 0]} color="#2A303C" />
        <Box size={[1.45, 0.55, 0.25]} pos={[0, 6.85, 0.15]} rot={[0.35, 0, 0]} color="#1E232D" />
        {[-0.45, 0, 0.45].map((bx, k) => (
          <mesh key={k} position={[bx, 6.82, 0.30]} layers={LAYER_FX}>
            <circleGeometry args={[0.16, 14]} />
            <meshBasicMaterial color="#FFF0CE" />
          </mesh>
        ))}
      </group>
    ))}

    {/* 10 relentless grey runners sprinting continuously across visible stadium lanes behind hero */}
    {Array.from({ length: 10 }).map((_, i) => (
      <ProceduralNPC
        key={i}
        seed={1151 + i * 37}
        isBlank
        speed={1.75 + (i % 3) * 0.25}
        lane={[
          [-12.5, 0, -1.45 - (i % 4) * 0.75],
          [12.5, 0, -1.45 - (i % 4) * 0.75],
        ]}
        time={time + i * 1.4}
      />
    ))}
  </group>
);

/** Shot 11 — Rainy Pedestrian Overpass Above Multi-Lane Night Highway Tollgate Streams */
export const MidnightHighwayTollgateCarsSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    {/* Lower 6-lane wet highway + glowing headlight/taillight streams far below */}
    <Box size={[32, 0.12, 28]} pos={[0, -3.2, -8]} color="#181F2C" />
    {/* Distant tollgate steel canopy */}
    <Box size={[18, 0.42, 1.8]} pos={[0, -0.85, -14.5]} color="#2E384A" />
    {[-6, -2, 2, 6].map((px, i) => (
      <group key={i} position={[px, -2.0, -14.5]}>
        <Box size={[0.35, 2.3, 0.45]} pos={[0, 0, 0]} color="#394458" />
        <mesh position={[1.4, 0.95, 0.95]} layers={LAYER_FX}>
          <planeGeometry args={[0.9, 0.22]} />
          <meshBasicMaterial color="#F2B866" />
        </mesh>
      </group>
    ))}

    {/* Flowing rivers of cars & light trails along the highway below */}
    {Array.from({ length: 18 }).map((_, i) => {
      const incoming = i % 2 === 0;
      const laneX = incoming ? -4.8 + (i % 3) * 1.65 : 1.4 + (i % 3) * 1.65;
      const rawZ = ((i * 3.1 + time * (incoming ? 6.5 : -6.5)) % 26 + 26) % 26 - 21;
      return (
        <group key={i} position={[laneX, -2.95, rawZ]}>
          <Box size={[0.78, 0.42, 1.55]} pos={[0, 0.21, 0]} color="#252E3E" />
          <mesh position={[-0.24, 0.22, incoming ? 0.82 : -0.82]} layers={LAYER_FX}>
            <circleGeometry args={[0.11, 10]} />
            <meshBasicMaterial color={incoming ? "#F6D48E" : "#E45C4E"} />
          </mesh>
          <mesh position={[0.24, 0.22, incoming ? 0.82 : -0.82]} layers={LAYER_FX}>
            <circleGeometry args={[0.11, 10]} />
            <meshBasicMaterial color={incoming ? "#F6D48E" : "#E45C4E"} />
          </mesh>
        </group>
      );
    })}

    {/* Foreground pedestrian overpass deck (top at y = 0) + iron safety railing */}
    <Box size={[14, 0.34, 2.4]} pos={[0, -0.17, 0.2]} color="#485160" />
    <Box size={[14, 0.07, 0.08]} pos={[0, 0.98, -0.92]} color="#2C3340" />
    <Box size={[14, 0.05, 0.06]} pos={[0, 0.52, -0.92]} color="#2C3340" />
    {Array.from({ length: 15 }).map((_, i) => (
      <Box key={i} size={[0.05, 0.98, 0.05]} pos={[-6.3 + i * 0.9, 0.49, -0.92]} color="#2C3340" />
    ))}
    <StreetLampProp pos={[-3.2, 0, -0.82]} height={3.2} lit />
    <StreetLampProp pos={[3.4, 0, -0.82]} height={3.2} lit />
  </group>
);
