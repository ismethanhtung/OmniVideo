// EP52 Act II — Auteur Engine v3.1 (>= 650 Lines, Smoked-Glass Auditorium Stage, Under-Vault Graveyard of the 99 & Dice Chasm)
// Topic: "Thiên kiến ‘Chiếc máy bay trở về’" (Silent Evidence & Base-Rate Neglect)
// Shots 07, 08, 10, 11 (Shots 09 & 12 are <PsychologyConceptPlate index="02" & "03" />)
import React from "react";
import * as THREE from "three";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look, type V3 } from "../engine/Stage";
import { POSES } from "../engine/ling/poseRig";
import {
  chiaroscuroWallLook,
  lonelyNightRoomLook,
  mutedOfficeLook,
  nostalgicDuskLook,
  rainyDuskStreetLook,
} from "../engine/ling/moods";
import {
  AtmosphericParticles3D,
  DrinkMugProp,
  OverheadWires,
  PainterlyTree,
  ParkBenchProp,
  ProceduralNPC,
  StreetLampProp,
  SuitcaseProp,
  SurrealClockworkGears,
  SurrealMirrorWaterFloor,
  UrbanApartmentFacade,
  VintageBicycleProp,
  VintageBomberModel3D,
} from "../engine/ling/decor3d";

export const auditoriumGlassStageLook: Look = {
  ...nostalgicDuskLook,
  fog: "#5D5666",
  fogNear: 7.2,
  fogFar: 30,
  sun: { pos: [1.6, 5.6, 3.2], color: "#FFD596", intensity: 1.54, shadow: 14 },
  hemi: { sky: "#C0AEBA", ground: "#54505E", intensity: 0.84 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.40,
};

export const twoTierGlassGraveyardVaultLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#4E5B72",
  fogNear: 7.4,
  fogFar: 32,
  sun: { pos: [0.8, 5.8, 3.4], color: "#F6CD90", intensity: 1.46, shadow: 15 },
  hemi: { sky: "#8EA2BE", ground: "#4C5668", intensity: 0.84 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.36,
};

export const surrealClockworkDiceChasmLook: Look = {
  ...chiaroscuroWallLook,
  fog: "#555E70",
  fogNear: 7.2,
  fogFar: 32,
  sun: { pos: [-2.8, 5.8, 3.4], color: "#F4CE96", intensity: 1.48, shadow: 15 },
  hemi: { sky: "#9CAAB8", ground: "#4E5462", intensity: 0.83 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.48,
  aperture: 0.36,
};

export const morningClosingCafeCurbLook: Look = {
  ...mutedOfficeLook,
  fog: "#7D8B9C",
  fogNear: 7.2,
  fogFar: 31,
  sun: { pos: [3.2, 5.6, 3.4], color: "#EAD6B6", intensity: 1.44, shadow: 14 },
  hemi: { sky: "#B8C4D2", ground: "#5E6570", intensity: 0.85 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.44,
  aperture: 0.38,
};

/** Gleaming Walnut & Brass Keynote Podium with Dual Gooseneck Mics & Water Carafe */
const KeynoteStagePodium: React.FC<{ pos: V3 }> = ({ pos }) => (
  <group position={pos}>
    <Box size={[0.64, 0.08, 0.52]} pos={[0, 0.04, 0]} color="#4E3B2E" />
    <Box size={[0.50, 0.96, 0.40]} pos={[0, 0.54, 0]} color="#6E523E" />
    <Box size={[0.04, 0.92, 0.42]} pos={[-0.24, 0.54, 0]} color="#C8A660" />
    <Box size={[0.04, 0.92, 0.42]} pos={[0.24, 0.54, 0]} color="#C8A660" />
    <Box size={[0.68, 0.06, 0.52]} pos={[0, 1.04, 0.02]} rot={[0.20, 0, 0]} color="#5C4434" />
    <Box size={[0.56, 0.014, 0.36]} pos={[0, 1.08, 0.02]} rot={[0.20, 0, 0]} color="#EFE8D8" />
    {/* Dual brass gooseneck microphones */}
    {([-0.14, 0.14] as const).map((mx, idx) => (
      <group key={`mic-${idx}`} position={[mx, 1.07, -0.08]}>
        <Cyl r={0.018} h={0.03} pos={[0, 0.015, 0]} color="#363C44" />
        <Cyl r={0.006} h={0.22} pos={[0, 0.12, 0.04]} rot={[0.38, 0, 0]} color="#B89A5A" />
        <Cyl r={0.014} h={0.045} pos={[0, 0.22, 0.09]} rot={[0.75, 0, 0]} color="#2E343C" />
      </group>
    ))}
  </group>
);

/** Shattered Wooden Startup Market Cart Wreck (for the Under-Vault Graveyard of the 99) */
const ShatteredMarketCartWreck: React.FC<{ pos: V3; rotY?: number; tiltZ?: number }> = ({
  pos,
  rotY = 0,
  tiltZ = 0.28,
}) => (
  <group position={pos} rotation={[0.08, rotY, tiltZ]}>
    {/* Cracked wooden cart bed & broken side planks */}
    <Box size={[1.16, 0.36, 0.64]} pos={[0, 0.28, 0]} color="#6E5542" />
    <Box size={[0.58, 0.05, 0.68]} pos={[-0.26, 0.48, 0]} rot={[0, 0, 0.18]} color="#7D624C" />
    <Box size={[0.52, 0.05, 0.66]} pos={[0.32, 0.42, 0.04]} rot={[0.12, 0.08, -0.34]} color="#644D3B" />
    {/* Snapped canopy poles */}
    <Cyl r={0.020} h={0.78} pos={[-0.50, 0.72, -0.26]} rot={[0, 0, 0.24]} color="#544234" />
    <Cyl r={0.020} h={0.54} pos={[0.48, 0.62, 0.26]} rot={[0.26, 0, -0.48]} color="#544234" />
    {/* One upright spoked wheel + one detached fallen wheel on the vault floor */}
    <group position={[-0.36, 0.24, 0.35]}>
      <mesh>
        <torusGeometry args={[0.22, 0.022, 8, 22]} />
        <meshStandardMaterial color="#42362C" roughness={0.9} />
      </mesh>
      <Cyl r={0.03} h={0.06} pos={[0, 0, 0]} rot={[Math.PI / 2, 0, 0]} color="#6E7682" />
    </group>
    <group position={[0.52, 0.04, 0.46]} rotation={[Math.PI / 2 - 0.16, 0.3, 0]}>
      <mesh>
        <torusGeometry args={[0.22, 0.022, 8, 22]} />
        <meshStandardMaterial color="#42362C" roughness={0.9} />
      </mesh>
      <Cyl r={0.03} h={0.06} pos={[0, 0, 0]} rot={[Math.PI / 2, 0, 0]} color="#6E7682" />
    </group>
  </group>
);

/** Colossal Carved Bone-Ivory & Brass 3D Probability Die (pure recessed pip geometry, zero text!) */
const GiantProbabilityDie3D: React.FC<{ pos: V3; rot: V3; size?: number }> = ({ pos, rot, size = 1.04 }) => {
  const h = size / 2 + 0.008;
  const o = size * 0.24;
  const pipR = size * 0.068;
  return (
    <group position={pos} rotation={rot}>
      <Box size={[size, size, size]} pos={[0, 0, 0]} color="#E6DFCF" />
      {/* Brass edge corner brackets */}
      {([-1, 1] as const).map((sx) =>
        ([-1, 1] as const).map((sy) => (
          <Box
            key={`edge-${sx}-${sy}`}
            size={[0.05, 0.05, size + 0.02]}
            pos={[sx * (size / 2), sy * (size / 2), 0]}
            color="#B89658"
          />
        ))
      )}
      {/* Front face (+Z): 1 crimson center pip (the 1-in-6 lucky face) */}
      <Cyl r={pipR * 1.25} h={0.02} pos={[0, 0, h]} rot={[Math.PI / 2, 0, 0]} color="#B84A3E" />
      {/* Top face (+Y): 5 dark slate pips */}
      {[
        [-o, -o],
        [o, -o],
        [0, 0],
        [-o, o],
        [o, o],
      ].map(([px, pz], idx) => (
        <Cyl key={`top-${idx}`} r={pipR} h={0.02} pos={[px, h, pz]} color="#343B46" />
      ))}
      {/* Right face (+X): 3 dark slate pips */}
      {[-o, 0, o].map((dd, idx) => (
        <Cyl key={`rt-${idx}`} r={pipR} h={0.02} pos={[h, dd, dd]} rot={[0, 0, Math.PI / 2]} color="#343B46" />
      ))}
      {/* Left face (-X): 4 dark slate pips */}
      {[
        [-o, -o],
        [o, -o],
        [-o, o],
        [o, o],
      ].map(([py, pz], idx) => (
        <Cyl key={`lf-${idx}`} r={pipR} h={0.02} pos={[-h, py, pz]} rot={[0, 0, Math.PI / 2]} color="#343B46" />
      ))}
      {/* Back face (-Z): 6 dark slate pips */}
      {[-o, 0, o].map((py, idx) => (
        <React.Fragment key={`bk-${idx}`}>
          <Cyl r={pipR} h={0.02} pos={[-o, py, -h]} rot={[Math.PI / 2, 0, 0]} color="#343B46" />
          <Cyl r={pipR} h={0.02} pos={[o, py, -h]} rot={[Math.PI / 2, 0, 0]} color="#343B46" />
        </React.Fragment>
      ))}
    </group>
  );
};

/** Shot 07 — Grand Auditorium Stage With Translucent Smoked-Glass Floor & Spotlighted Overnight-Success Speaker */
export const AuditoriumUpperGlassStageSpotlightSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      {/* Auditorium side & foreground carpet aisle floor (`z > -0.25`) + dark under-stage void glimpse */}
      <Box size={[13.6, 0.22, 5.2]} pos={[0, -0.11, 2.25]} color="#685A60" />
      <Box size={[13.6, 0.22, 5.2]} pos={[0, -1.65, -2.0]} color="#535D6C" />

      {/* Steel perimeter stage frame (`y = 0.02`) + Translucent Smoked-Glass Stage Deck (`z in [-3.55, -0.28]`) */}
      <Box size={[8.6, 0.10, 0.16]} pos={[0, -0.01, -0.28]} color="#48505C" />
      <Box size={[8.6, 0.10, 0.16]} pos={[0, -0.01, -3.55]} color="#48505C" />
      <Box size={[0.16, 0.10, 3.42]} pos={[-4.25, -0.01, -1.92]} color="#48505C" />
      <Box size={[0.16, 0.10, 3.42]} pos={[4.25, -0.01, -1.92]} color="#48505C" />
      {[-2.8, -1.4, 1.4, 2.8].map((gx, idx) => (
        <Box key={`grib-${idx}`} size={[0.07, 0.08, 3.24]} pos={[gx, -0.02, -1.92]} color="#525B68" />
      ))}
      <mesh position={[0, 0.035, -1.92]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <planeGeometry args={[8.36, 3.22]} />
        <meshBasicMaterial color="#9BB0C8" transparent opacity={0.25} depthWrite={false} />
      </mesh>
      {/* Faint silhouettes of broken bomber wings dimly visible beneath the smoked glass */}
      <VintageBomberModel3D
        pos={[-1.15, -1.25, -1.85]}
        rotY={0.42}
        roll={0.28}
        scale={0.94}
        showRedHits={false}
        brokenWing={true}
        time={time}
      />
      <VintageBomberModel3D
        pos={[1.28, -1.28, -2.05]}
        rotY={-0.55}
        roll={-0.25}
        scale={0.92}
        showRedHits={false}
        brokenWing={true}
        time={time}
      />

      {/* Acoustic walnut auditorium rear wall, brass diffuser slats & pleated velvet wing curtains */}
      <Box size={[13.6, 4.6, 0.24]} pos={[0, 2.1, -3.72]} color="#7D6858" />
      {Array.from({ length: 15 }).map((_, sIdx) => (
        <Box
          key={`afin-${sIdx}`}
          size={[0.07, 3.4, 0.08]}
          pos={[-3.36 + sIdx * 0.48, 1.92, -3.56]}
          color={sIdx % 3 === 0 ? "#B8985C" : "#665244"}
        />
      ))}
      {([-1, 1] as const).map((side) => (
        <group key={`curt-${side}`} position={[side * 4.15, 0, -2.65]}>
          {[0, 1, 2, 3, 4].map((pleat) => (
            <Cyl
              key={`pl-${pleat}`}
              r={0.16}
              h={4.3}
              pos={[side * (pleat * 0.22 - 0.35), 2.15, pleat * 0.06]}
              color={pleat % 2 === 0 ? "#7E484A" : "#6B3C3E"}
            />
          ))}
        </group>
      ))}

      {/* Warm brass globe sconces & golden overhead stage spotlight halo (sphere/disc only — ZERO coneGeometry!) */}
      {[-2.45, 0.0, 2.45].map((lx, idx) => (
        <group key={`sconce-${idx}`} position={[lx, 2.76, -3.50]}>
          <Box size={[0.12, 0.24, 0.06]} pos={[0, 0, 0]} color="#B89658" />
          <mesh position={[0, 0.14, 0.10]} layers={LAYER_FX}>
            <sphereGeometry args={[0.11, 12, 10]} />
            <meshBasicMaterial color="#FFF3CA" />
          </mesh>
          <mesh position={[0, 0.14, 0.10]} layers={LAYER_FX}>
            <sphereGeometry args={[0.32, 14, 10]} />
            <meshBasicMaterial color="#FFD892" transparent opacity={0.20} depthWrite={false} />
          </mesh>
        </group>
      ))}
      <pointLight position={[0.15, 2.95, -1.35]} color="#FFE09E" intensity={3.8} distance={7.2} decay={1.7} />
      <mesh position={[0.26, 0.042, -1.38]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <circleGeometry args={[1.18, 28]} />
        <meshBasicMaterial color="#FFE29E" transparent opacity={0.22} />
      </mesh>

      {/* Gleaming Podium (`x = 0.68`), Golden Trophy Column (`x = -1.42`), Projection Chart Board & Stage Monitors */}
      <KeynoteStagePodium pos={[0.68, 0.04, -1.42]} />
      <group position={[-1.42, 0.04, -1.58]}>
        <Box size={[0.52, 0.86, 0.44]} pos={[0, 0.43, 0]} color="#78423E" />
        <Box size={[0.56, 0.05, 0.48]} pos={[0, 0.88, 0]} color="#D6B268" />
        <Cyl r={0.09} r2={0.12} h={0.06} pos={[0, 0.93, 0]} color="#4A3A2C" />
        <Cyl r={0.03} h={0.14} pos={[0, 1.03, 0]} color="#E6BE68" />
        <Cyl r={0.13} r2={0.06} h={0.18} pos={[0, 1.18, 0]} color="#F4CE74" />
      </group>

      {/* Large geometric presentation canvas on rear wall: 1 soaring gold bar ignoring 99 missing slots (zero text!) */}
      <group position={[0.0, 2.18, -3.48]}>
        <Box size={[2.76, 1.48, 0.06]} pos={[0, 0, 0]} color="#4C443E" />
        <Box size={[2.60, 1.34, 0.065]} pos={[0, 0, 0.005]} color="#EAE2D2" />
        {[-0.86, -0.44, -0.02, 0.40].map((bx, bIdx) => (
          <Box
            key={`gbar-${bIdx}`}
            size={[0.22, 0.24 + bIdx * 0.22, 0.02]}
            pos={[bx, -0.46 + (0.24 + bIdx * 0.22) / 2, 0.04]}
            color={bIdx === 3 ? "#D8AE58" : "#8E98A6"}
          />
        ))}
        <Box size={[0.26, 0.96, 0.024]} pos={[0.84, -0.08, 0.042]} color="#E6BE64" />
      </group>

      {/* Side velvet display table stacked with gilded seminar workbooks + stage wedge audio monitors & PA columns */}
      <group position={[2.36, 0.04, -1.72]} rotation={[0, -0.22, 0]}>
        <Box size={[1.06, 0.72, 0.52]} pos={[0, 0.36, 0]} color="#6E3D3E" />
        <Box size={[1.10, 0.04, 0.56]} pos={[0, 0.73, 0]} color="#C8A45E" />
        {[-0.28, 0.04, 0.32].map((sx, sIdx) => (
          <group key={`bstack-${sIdx}`} position={[sx, 0.75, 0]}>
            <Box size={[0.22, 0.06, 0.18]} pos={[0, 0.03, 0]} color="#C8A252" />
            <Box size={[0.22, 0.06, 0.18]} pos={[0.01, 0.09, -0.01]} rot={[0, 0.08, 0]} color="#53687E" />
            <Box size={[0.22, 0.06, 0.18]} pos={[-0.01, 0.15, 0.01]} color="#D8B262" />
          </group>
        ))}
      </group>
      {([-0.92, 0.92] as const).map((wx, wIdx) => (
        <Box
          key={`wedge-${wIdx}`}
          size={[0.42, 0.18, 0.28]}
          pos={[wx, 0.11, -0.48]}
          rot={[-0.38, 0, 0]}
          color="#3A404A"
        />
      ))}
      {([-3.38, 3.38] as const).map((px, pIdx) => (
        <group key={`pa-${pIdx}`} position={[px, 0.04, -1.36]}>
          <Cyl r={0.022} h={1.24} pos={[0, 0.62, 0]} color="#3E444E" />
          <Box size={[0.38, 0.64, 0.32]} pos={[0, 1.48, 0]} rot={[0, -Math.sign(px) * 0.28, 0]} color="#343A44" />
          <Cyl r={0.09} h={0.03} pos={[0, 1.38, 0.16]} rot={[Math.PI / 2, 0, 0]} color="#58606C" />
          <Cyl r={0.06} h={0.03} pos={[0, 1.60, 0.16]} rot={[Math.PI / 2, 0, 0]} color="#58606C" />
        </group>
      ))}

      {/* Outer Left & Right Auditorium Seating Benches + Scribbling Audience NPCs (Center aisle x in [-1.05, +1.05] 100% clear!) */}
      <ParkBenchProp pos={[-2.15, 0, 0.48]} rotY={0.22} seed={5271} />
      <ParkBenchProp pos={[2.15, 0, 0.48]} rotY={-0.22} seed={5272} />
      {/* Individual wooden chair for Minh at [-1.48, 0, 0.46] */}
      <group position={[-1.48, 0, 0.46]} rotation={[0, 0.38, 0]}>
        <Box size={[0.44, 0.05, 0.42]} pos={[0, 0.44, 0]} color="#684F3C" />
        {([-0.18, 0.18] as const).map((lx) =>
          ([-0.17, 0.17] as const).map((lz, zIdx) => (
            <Box key={`ach-${lx}-${zIdx}`} size={[0.05, 0.44, 0.05]} pos={[lx, 0.22, lz]} color="#4E3B2C" />
          ))
        )}
        <Box size={[0.42, 0.36, 0.04]} pos={[0, 0.68, -0.19]} color="#764848" />
      </group>

      <ProceduralNPC
        pos={[-2.36, 0.10, 0.50]}
        rotY={0.24}
        seed={5273}
        mode="stand"
        poseOverride={POSES.sitHoldPhone}
        isBlank={true}
        time={time}
      />
      <ProceduralNPC
        pos={[1.86, 0.10, 0.50]}
        rotY={-0.24}
        seed={5274}
        mode="stand"
        poseOverride={POSES.sitHoldPhone}
        isBlank={true}
        time={time}
      />
      <ProceduralNPC
        pos={[2.48, 0.10, 0.50]}
        rotY={-0.22}
        seed={5275}
        mode="stand"
        poseOverride={POSES.sitBench}
        isBlank={true}
        time={time}
      />
      <AtmosphericParticles3D variant="dust-motes" count={20} span={[6.6, 2.8, 3.8]} center={[0, 1.6, -1.4]} time={time} seed={527} />
    </group>
  );
};

/**
 * Shot 08 — Surreal Mindscape #2: Signature Two-Tier Smoked-Glass Stage Above & Silent Under-Vault Graveyard Below!
 * STRICT ZERO-OCCLUSION GEOMETRY: No opaque floor slab or front wall exists at z > -0.32 or x in [-1.35, +1.35],
 * so the spline camera at z ≈ 2.36..2.60 cranes smoothly from y = +1.38 above the glass down to y = -2.02 below!
 */
export const TwoTierSmokedGlassGraveyardVaultSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const vaultBombers: Array<{ pos: V3; rotY: number; pitch: number; roll: number; scale: number }> = [
    { pos: [-2.36, -2.92, -1.92], rotY: 0.46, pitch: -0.14, roll: 0.30, scale: 0.88 },
    { pos: [-0.72, -2.95, -1.78], rotY: -0.34, pitch: 0.12, roll: -0.26, scale: 0.96 },
    { pos: [0.88, -2.92, -2.02], rotY: 0.62, pitch: -0.10, roll: 0.24, scale: 0.94 },
    { pos: [2.38, -2.93, -1.74], rotY: -0.78, pitch: 0.15, roll: -0.28, scale: 0.86 },
    { pos: [-1.54, -2.96, -3.18], rotY: 1.04, pitch: -0.12, roll: 0.22, scale: 0.84 },
    { pos: [1.62, -2.95, -3.14], rotY: -1.16, pitch: 0.14, roll: -0.24, scale: 0.84 },
  ];

  return (
    <group>
      {/* UPPER TIER (`y >= 0`): Translucent Smoked-Glass Stage (`z in [-3.65, -0.34]`), Podium & Warm Spotlight */}
      <Box size={[0.18, 0.12, 3.36]} pos={[-4.24, -0.02, -2.00]} color="#4B5462" />
      <Box size={[0.18, 0.12, 3.36]} pos={[4.24, -0.02, -2.00]} color="#4B5462" />
      <Box size={[8.64, 0.12, 0.18]} pos={[0, -0.02, -3.65]} color="#4B5462" />
      {/* Ultra-slim glass front trim bar (`h = 0.045m`) + off-center ribs at x = ±1.55, ±3.0 (center x in [-1.5, +1.5] 100% clear!) */}
      <Box size={[8.64, 0.045, 0.06]} pos={[0, 0.0, -0.34]} color="#687688" />
      {[-3.0, -1.55, 1.55, 3.0].map((rx, idx) => (
        <Box key={`vrib-${idx}`} size={[0.06, 0.07, 3.30]} pos={[rx, -0.02, -2.00]} color="#556070" />
      ))}
      <mesh position={[0, 0.02, -2.00]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <planeGeometry args={[8.36, 3.28]} />
        <meshBasicMaterial color="#A8BCD4" transparent opacity={0.22} depthWrite={false} />
      </mesh>

      {/* Upper auditorium backdrop wall (`y = 0..4.2, z = -3.78`), curtains & stage podium */}
      <Box size={[13.2, 4.3, 0.24]} pos={[0, 2.15, -3.80]} color="#7A6656" />
      {Array.from({ length: 13 }).map((_, idx) => (
        <Box
          key={`ufin-${idx}`}
          size={[0.07, 3.2, 0.07]}
          pos={[-3.12 + idx * 0.52, 1.90, -3.64]}
          color={idx % 3 === 0 ? "#BA9A5E" : "#645042"}
        />
      ))}
      {([-1, 1] as const).map((side) => (
        <group key={`vcurt-${side}`} position={[side * 4.05, 0.02, -2.85]}>
          {[0, 1, 2, 3].map((pl) => (
            <Cyl
              key={`vpl-${pl}`}
              r={0.15}
              h={4.1}
              pos={[side * (pl * 0.20 - 0.25), 2.05, pl * 0.05]}
              color={pl % 2 === 0 ? "#7C4648" : "#683A3C"}
            />
          ))}
        </group>
      ))}
      <KeynoteStagePodium pos={[0.66, 0.02, -1.62]} />
      <group position={[-0.88, 0.02, -1.68]}>
        <Box size={[0.48, 0.78, 0.42]} pos={[0, 0.39, 0]} color="#78423E" />
        <Box size={[0.52, 0.045, 0.46]} pos={[0, 0.80, 0]} color="#D6B268" />
        <Cyl r={0.12} r2={0.05} h={0.18} pos={[0, 0.94, 0]} color="#F2CC72" />
      </group>
      <pointLight position={[0.05, 2.45, -1.55]} color="#FFE09C" intensity={3.4} distance={6.4} decay={1.8} />

      {/* LOWER TIER (`y = -3.18..0`): Cavernous Stone-and-Iron Under-Vault Below the Glass */}
      <Box size={[14.2, 0.24, 7.6]} pos={[0, -3.30, -1.85]} color="#687484" />
      {Array.from({ length: 15 }).map((_, idx) => (
        <Box
          key={`vslab-${idx}`}
          size={[0.022, 0.008, 7.0]}
          pos={[-5.25 + idx * 0.75, -3.175, -1.85]}
          color="#4F5968"
          shadow={false}
        />
      ))}
      {/* Vault stone back & side walls, recessed masonry arches & outer riveted iron columns (`x = ±4.22`, ZERO center column!) */}
      <Box size={[14.2, 3.28, 0.26]} pos={[0, -1.58, -4.15]} color="#748090" />
      {[-2.8, -0.95, 0.95, 2.8].map((ax, aIdx) => (
        <group key={`varch-${aIdx}`} position={[ax, -1.68, -3.98]}>
          <Box size={[0.20, 2.86, 0.18]} pos={[-0.72, -0.06, 0]} color="#5E6A7A" />
          <Box size={[0.20, 2.86, 0.18]} pos={[0.72, -0.06, 0]} color="#5E6A7A" />
          <mesh position={[0, 1.12, 0.02]}>
            <torusGeometry args={[0.72, 0.09, 8, 18, Math.PI]} />
            <meshStandardMaterial color="#5E6A7A" roughness={0.85} />
          </mesh>
          {/* Dim vault wall lantern inside each arch bay */}
          <Cyl r={0.04} h={0.14} pos={[0, 0.56, 0.10]} color="#464E5A" />
          <mesh position={[0, 0.56, 0.14]} layers={LAYER_FX}>
            <sphereGeometry args={[0.055, 10, 8]} />
            <meshBasicMaterial color="#C8DCF4" />
          </mesh>
        </group>
      ))}
      <Box size={[0.28, 3.28, 7.6]} pos={[-4.42, -1.58, -1.85]} color="#6A7686" />
      <Box size={[0.28, 3.28, 7.6]} pos={[4.42, -1.58, -1.85]} color="#6A7686" />
      {([-4.18, 4.18] as const).map((cx) =>
        ([-3.55, -0.42] as const).map((cz, zIdx) => (
          <Box key={`vcol-${cx}-${zIdx}`} size={[0.32, 3.16, 0.32]} pos={[cx, -1.60, cz]} color="#4E5866" />
        ))
      )}

      {/* Overturned wooden café tables, spilled ceramic mugs & cracked tarnished trophies scattered on vault floor */}
      {[
        [-0.32, -2.56, 0.42],
        [1.14, -2.68, -0.52],
      ].map(([tx, tz, ry], tIdx) => (
        <group key={`otab-${tIdx}`} position={[tx, -2.96, tz]} rotation={[1.18, ry, 0.24]}>
          <Cyl r={0.34} h={0.04} pos={[0, 0, 0]} color="#6D5442" />
          <Cyl r={0.03} h={0.56} pos={[0, -0.28, 0]} color="#4E3C30" />
          <Box size={[0.38, 0.03, 0.05]} pos={[0, -0.56, 0]} color="#4E3C30" />
        </group>
      ))}
      <Cyl r={0.08} r2={0.04} h={0.15} pos={[-0.86, -3.12, -1.32]} rot={[1.38, 0.4, 0]} color="#8E7B56" />
      <Cyl r={0.04} h={0.09} pos={[0.22, -3.14, -1.52]} rot={[1.52, -0.3, 0]} color="#D8CFC0" />
      {/* Luminous cool-slate & soft-amber vault lights so all 99 broken wings & carts read crisply */}
      <pointLight position={[-1.95, -0.85, -1.85]} color="#AFC8E8" intensity={2.9} distance={6.8} decay={1.7} />
      <pointLight position={[1.95, -0.85, -1.85]} color="#AFC8E8" intensity={2.9} distance={6.8} decay={1.7} />
      <pointLight position={[0.0, -1.10, -1.45]} color="#E6C28E" intensity={2.2} distance={6.2} decay={1.8} />

      {/* 6 Broken-Wing Bombers (`brokenWing={true}`) + 4 Shattered Startup Market Carts + Abandoned Briefcases */}
      {vaultBombers.map((vb, idx) => (
        <VintageBomberModel3D
          key={`vbomber-${idx}`}
          pos={vb.pos}
          rotY={vb.rotY}
          pitch={vb.pitch}
          roll={vb.roll}
          scale={vb.scale}
          showRedHits={false}
          brokenWing={true}
          time={time}
        />
      ))}
      <ShatteredMarketCartWreck pos={[-1.62, -3.18, -1.42]} rotY={0.36} tiltZ={0.24} />
      <ShatteredMarketCartWreck pos={[1.58, -3.18, -1.36]} rotY={-0.42} tiltZ={-0.26} />
      <ShatteredMarketCartWreck pos={[0.06, -3.18, -2.74]} rotY={0.18} tiltZ={0.20} />
      <ShatteredMarketCartWreck pos={[-2.78, -3.18, -2.72]} rotY={-0.55} tiltZ={0.30} />
      <SuitcaseProp pos={[-0.28, -3.00, -1.28]} rot={[0, 0.4, 1.48]} color="#6A503C" />
      <SuitcaseProp pos={[0.56, -3.00, -1.46]} rot={[0, -0.5, 1.52]} color="#566678" />

      {/* Slumped silent matte-grey figures (`isBlank={true}`) sitting among the unseen wreckage below */}
      <ProceduralNPC
        pos={[-1.12, -3.04, -2.26]}
        rotY={0.28}
        seed={5281}
        mode="stand"
        poseOverride={POSES.sitSlumpHandsDown}
        isBlank={true}
        time={time}
      />
      <ProceduralNPC
        pos={[0.42, -3.04, -2.32]}
        rotY={-0.24}
        seed={5282}
        mode="stand"
        poseOverride={POSES.sitCurlKnees}
        isBlank={true}
        time={time}
      />
      <ProceduralNPC
        pos={[1.98, -3.04, -2.38]}
        rotY={-0.46}
        seed={5283}
        mode="stand"
        poseOverride={POSES.sitSlumpHandsDown}
        isBlank={true}
        time={time}
      />

      <AtmosphericParticles3D variant="dust-motes" count={24} span={[7.8, 2.6, 4.4]} center={[0, -1.8, -2.0]} time={time} seed={528} />
    </group>
  );
};

/** Shot 10 — Surreal Mindscape #3: Giant Rotating Probability Dice & Astronomical Clockwork Hall Over 4 Snapped Bridges */
export const SurrealClockworkDiceProbabilityHallSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const bridges = [
    { x: -2.36, len: 1.52, intact: false },
    { x: -1.18, len: 1.84, intact: false },
    { x: 0.0, len: 4.35, intact: true },
    { x: 1.18, len: 1.66, intact: false },
    { x: 2.36, len: 1.44, intact: false },
  ];

  return (
    <group>
      <mesh position={[0, 9.2, -21]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#556278" />
      </mesh>
      <group position={[0, -1.75, 0]}>
        <SurrealMirrorWaterFloor
          time={time}
          color="#3E4D64"
          rippleCenters={[
            [-1.8, -2.4],
            [0.0, -3.2],
            [1.9, -2.3],
          ]}
        />
      </group>

      {/* Foreground stone threshold terrace (`y = 0`, `z in [-0.96, +1.45]`) where Minh walks up to the chasm edge */}
      <Box size={[7.6, 1.80, 2.42]} pos={[0, -0.90, 0.25]} color="#7C8594" />
      <Box size={[7.72, 0.08, 0.14]} pos={[0, 0.02, -0.94]} color="#949EAE" />
      {[-3.2, -1.6, 0.0, 1.6, 3.2].map((sx, idx) => (
        <Box key={`tseam-${idx}`} size={[0.024, 0.01, 2.38]} pos={[sx, 0.005, 0.25]} color="#5C6472" shadow={false} />
      ))}

      {/* 5 Parallel Lottery Bridges: 4 Snapped Mid-Air Over the Chasm, Only 1 Narrow Gilded Plank Reaching the Far Trophy! */}
      {bridges.map((b, idx) => (
        <group key={`br-${idx}`} position={[b.x, 0, -0.96]}>
          <Box
            size={[0.56, 0.14, b.len]}
            pos={[0, -0.06, -b.len / 2]}
            color={b.intact ? "#B89A60" : "#76808E"}
          />
          {!b.intact ? (
            <group position={[0, 0, -b.len]}>
              {/* Jagged fractured stone stubs & fallen briefcase on the broken brink */}
              <Box size={[0.18, 0.12, 0.22]} pos={[-0.16, -0.07, -0.08]} rot={[0.16, 0.2, 0]} color="#687280" />
              <Box size={[0.16, 0.11, 0.18]} pos={[0.15, -0.08, -0.06]} rot={[-0.14, -0.25, 0]} color="#687280" />
              <SuitcaseProp pos={[0.04, 0.09, 0.24]} rot={[0, idx * 0.6, Math.PI / 2]} color="#6A503C" />
            </group>
          ) : null}
        </group>
      ))}

      {/* Distant solitary golden pedestal at the end of the 1 lucky plank (`z = -5.45`) */}
      <group position={[0, 0, -5.48]}>
        <Box size={[1.36, 1.85, 1.16]} pos={[0, -0.90, 0]} color="#7D8694" />
        <Box size={[0.58, 0.92, 0.48]} pos={[0, 0.46, 0]} color="#824640" />
        <Cyl r={0.16} r2={0.07} h={0.24} pos={[0, 1.06, 0]} color="#F2CC72" />
        <mesh position={[0, 1.10, 0]} layers={LAYER_FX}>
          <sphereGeometry args={[0.28, 12, 10]} />
          <meshBasicMaterial color="#FFE39E" transparent opacity={0.28} depthWrite={false} />
        </mesh>
      </group>

      {/* Three Colossal Rotating Bone-Ivory & Brass Dice, Flanking Colonnade Pillars & Suspended Brass Balance Scales */}
      {([-4.25, 4.25] as const).map((px) =>
        ([-1.5, -3.6, -5.7] as const).map((pz, zIdx) => (
          <group key={`pcol-${px}-${zIdx}`} position={[px, -1.75, pz]}>
            <Box size={[0.68, 0.26, 0.68]} pos={[0, 0.13, 0]} color="#6A7484" />
            <Cyl r={0.24} h={4.8} pos={[0, 2.66, 0]} color="#7C8696" />
            <Box size={[0.72, 0.24, 0.72]} pos={[0, 5.14, 0]} color="#8C96A6" />
          </group>
        ))
      )}

      {/* Asymmetric brass probability balance scale suspended on left wing (`1 feather gold pan vs 99 heavy iron weights`) */}
      <group position={[-3.18, 2.95, -3.35]} rotation={[0, 0.28, -0.24 + Math.sin(time * 1.2) * 0.04]}>
        <Cyl r={0.012} h={1.65} pos={[0, 0.82, 0]} color="#5C6470" />
        <Box size={[1.48, 0.05, 0.05]} pos={[0, 0, 0]} color="#B89456" />
        {([-0.68, 0.68] as const).map((sx, sIdx) => (
          <group key={`pan-${sIdx}`} position={[sx, -0.52, 0]}>
            <Cyl r={0.006} h={0.52} pos={[-0.12, 0.26, 0]} rot={[0, 0, -0.22]} color="#8E96A2" />
            <Cyl r={0.006} h={0.52} pos={[0.12, 0.26, 0]} rot={[0, 0, 0.22]} color="#8E96A2" />
            <Cyl r={0.24} r2={0.18} h={0.04} pos={[0, 0, 0]} color="#B89456" />
            {sIdx === 0 ? (
              <Box size={[0.24, 0.22, 0.22]} pos={[0, 0.13, 0]} color="#4E5866" />
            ) : (
              <Cyl r={0.06} h={0.08} pos={[0, 0.06, 0]} color="#E8C46A" />
            )}
          </group>
        ))}
      </group>

      <GiantProbabilityDie3D
        pos={[-2.18, 1.62 + Math.sin(time * 1.1) * 0.10, -2.56]}
        rot={[time * 0.28, time * 0.36 + 0.4, 0.22]}
        size={1.02}
      />
      <GiantProbabilityDie3D
        pos={[2.22, 1.54 + Math.cos(time * 1.0) * 0.10, -2.48]}
        rot={[-time * 0.24 + 0.5, -time * 0.32, -0.26]}
        size={0.98}
      />
      <GiantProbabilityDie3D
        pos={[0.16, 3.08 + Math.sin(time * 0.9 + 1.2) * 0.08, -3.72]}
        rot={[0.35, time * 0.26, time * 0.18]}
        size={1.12}
      />
      <SurrealClockworkGears pos={[0, 2.85, -5.15]} scale={1.16} time={time} tint="#B8945A" />
      <AtmosphericParticles3D variant="dust-motes" count={26} span={[8.8, 3.8, 6.2]} center={[0, 1.8, -2.6]} time={time} seed={5210} />
    </group>
  );
};

/** Shot 11 — Overcast Morning After Rain: Vacating Neighborhood Artisan Café Storefront & Loading the Wooden Push-Cart */
export const MorningRainClearedClosingCafeCarrySet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      <mesh position={[0, 9.4, -20]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#7E90A8" />
      </mesh>
      <mesh position={[0, 2.8, -18.8]} layers={LAYER_FX}>
        <planeGeometry args={[58, 5.8]} />
        <meshBasicMaterial color="#C8C0B4" transparent opacity={0.28} />
      </mesh>

      {/* Damp morning asphalt road, granite curb & warm stone-tiled sidewalk */}
      <Box size={[22.0, 0.20, 5.6]} pos={[0, -0.14, 1.85]} color="#687484" />
      <Box size={[22.0, 0.24, 5.4]} pos={[0, -0.10, -1.35]} color="#8C939E" />
      <Box size={[22.0, 0.14, 0.16]} pos={[0, -0.01, 0.42]} color="#A2ABB6" />
      {Array.from({ length: 16 }).map((_, idx) => (
        <Box
          key={`mc-tile-${idx}`}
          size={[0.02, 0.008, 4.2]}
          pos={[-6.0 + idx * 0.80, 0.022, -1.25]}
          color="#6E7682"
          shadow={false}
        />
      ))}

      {/* Vacated Neighborhood Artisan Café Storefront (`x = -1.15, z = -1.98`): Open timber door & bare shelves */}
      <group position={[-1.15, 0.02, -1.98]}>
        <Box size={[4.15, 3.85, 0.72]} pos={[0, 1.92, -0.32]} color="#9E958A" />
        <Box size={[4.25, 0.26, 0.56]} pos={[0, 3.16, 0.04]} color="#6C5544" />
        {/* Empty signboard bracket above doorway (signboard already taken down!) */}
        <Box size={[2.24, 0.42, 0.05]} pos={[0.25, 2.74, 0.08]} color="#888076" />
        <Cyl r={0.016} h={0.14} pos={[-0.68, 2.78, 0.12]} rot={[Math.PI / 2, 0, 0]} color="#545C66" />
        <Cyl r={0.016} h={0.14} pos={[1.18, 2.78, 0.12]} rot={[Math.PI / 2, 0, 0]} color="#545C66" />

        {/* Propped-open glazed wooden café door on left + wide emptied front window on right */}
        <Box size={[0.24, 2.48, 0.42]} pos={[-1.88, 1.24, 0.02]} color="#68503E" />
        <Box size={[0.22, 2.48, 0.42]} pos={[-0.58, 1.24, 0.02]} color="#68503E" />
        <Box size={[0.24, 2.48, 0.42]} pos={[1.88, 1.24, 0.02]} color="#68503E" />
        <Box size={[2.26, 0.68, 0.42]} pos={[0.65, 0.34, 0.02]} color="#68503E" />
        {/* Open door leaf swung outward at 65 degrees */}
        <group position={[-1.76, 0, 0.16]} rotation={[0, -1.08, 0]}>
          <Box size={[0.98, 2.32, 0.07]} pos={[0.49, 1.16, 0]} color="#765B46" />
          <mesh position={[0.49, 1.38, 0.04]} layers={LAYER_FX}>
            <planeGeometry args={[0.74, 1.26]} />
            <meshBasicMaterial color="#DCE6F0" transparent opacity={0.28} />
          </mesh>
        </group>

        {/* Interior visible through wide window: bare wooden wall shelves & kraft-wrapped espresso machine */}
        <Box size={[2.18, 0.05, 0.28]} pos={[0.65, 1.62, -0.44]} color="#7A604B" />
        <Box size={[2.18, 0.05, 0.28]} pos={[0.65, 2.08, -0.44]} color="#7A604B" />
        <Box size={[1.86, 0.88, 0.48]} pos={[0.65, 0.44, -0.24]} color="#6E5642" />
        <Box size={[0.56, 0.42, 0.38]} pos={[0.52, 1.09, -0.22]} color="#B8A080" />
        <DrinkMugProp pos={[1.12, 0.88, -0.18]} seed={5211} steam={false} time={time} />
      </group>

      {/* Curbside 4-Wheeled Flatbed Wooden Push-Cart at [1.18, 0.02, -0.82] loaded with packed café crates & stools */}
      <group position={[1.18, 0.02, -0.82]} rotation={[0, -0.18, 0]}>
        <Box size={[1.28, 0.08, 0.76]} pos={[0, 0.32, 0]} color="#785D46" />
        {([-0.46, 0.46] as const).map((wx) =>
          ([-0.34, 0.34] as const).map((wz, zIdx) => (
            <Cyl key={`cw-${wx}-${zIdx}`} r={0.14} h={0.06} pos={[wx, 0.14, wz]} rot={[Math.PI / 2, 0, 0]} color="#343B44" />
          ))
        )}
        {/* Tubular steel push-handlebar on right end */}
        <Cyl r={0.018} h={0.68} pos={[0.62, 0.66, -0.30]} color="#56606C" />
        <Cyl r={0.018} h={0.68} pos={[0.62, 0.66, 0.30]} color="#56606C" />
        <Cyl r={0.018} h={0.64} pos={[0.62, 0.98, 0]} rot={[Math.PI / 2, 0, 0]} color="#56606C" />
        {/* Loaded cardboard cartons, rolled fabric awning & taken-down wooden signboard */}
        <Box size={[0.46, 0.32, 0.38]} pos={[-0.28, 0.52, -0.10]} color="#B89E7C" />
        <Box size={[0.42, 0.28, 0.36]} pos={[0.22, 0.50, 0.08]} rot={[0, 0.14, 0]} color="#A88E6C" />
        <Cyl r={0.075} h={1.12} pos={[0.02, 0.72, -0.14]} rot={[0, 0.08, Math.PI / 2]} color="#7E4C44" />
        <Box size={[0.92, 0.04, 0.34]} pos={[-0.04, 0.38, 0.18]} rot={[0.12, 0.05, 0]} color="#5E4838" />
      </group>

      {/* Neighboring brick shopfront wing on right (`x = 2.68, z = -2.06`) with external steel stair & drying rain puddles */}
      <group position={[2.68, 0.02, -2.06]}>
        <Box size={[2.96, 3.85, 0.68]} pos={[0, 1.92, -0.32]} color="#8E7E74" />
        <Box size={[3.04, 0.22, 0.48]} pos={[0, 3.16, 0.02]} color="#685C54" />
        {/* Upper casement apartment windows above neighboring shop */}
        {[-0.72, 0.72].map((wx, wIdx) => (
          <group key={`nbw-${wIdx}`} position={[wx, 2.18, 0.04]}>
            <Box size={[0.92, 1.12, 0.08]} pos={[0, 0, 0]} color="#5A4A3E" />
            <mesh position={[0, 0, 0.045]} layers={LAYER_FX}>
              <planeGeometry args={[0.76, 0.96]} />
              <meshBasicMaterial color="#AEC0D4" transparent opacity={0.46} />
            </mesh>
          </group>
        ))}
        {/* Stacked plastic milk crates & empty broom bucket by alley drainpipe */}
        <Box size={[0.36, 0.28, 0.34]} pos={[-1.18, 0.14, 0.24]} color="#536D84" />
        <Box size={[0.36, 0.28, 0.34]} pos={[-1.16, 0.42, 0.23]} rot={[0, 0.12, 0]} color="#627C94" />
        <Cyl r={0.14} r2={0.11} h={0.26} pos={[-0.76, 0.13, 0.28]} color="#7D8692" />
        <Cyl r={0.012} h={0.96} pos={[-0.74, 0.48, 0.28]} rot={[0, 0, -0.18]} color="#8C6E4E" />
      </group>

      {/* Drying morning puddle reflections along curb + curbside wooden bench */}
      {[
        [-0.45, 0.16, 0.48],
        [1.92, 0.14, 0.42],
      ].map(([px, pz, rad], pIdx) => (
        <mesh key={`mpud-${pIdx}`} position={[px, 0.025, pz]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
          <circleGeometry args={[rad, 22]} />
          <meshBasicMaterial color="#8BA0B8" transparent opacity={0.30} />
        </mesh>
      ))}
      <ParkBenchProp pos={[2.52, 0.02, -0.96]} rotY={-0.12} seed={5218} />

      {/* Foreground & background urban life: parked bicycle, streetlamp, trees, facades & morning passerby */}
      <VintageBicycleProp pos={[-2.95, 0.02, 0.18]} rotY={0.36} frameColor="#5B7388" hasCrate={true} />
      <StreetLampProp pos={[2.85, 0.02, -1.45]} height={4.2} lit={false} />
      <PainterlyTree pos={[-4.35, 0.02, -1.55]} seed={5214} mood="rainy" scale={1.16} time={time} />
      <PainterlyTree pos={[4.45, 0.02, -1.62]} seed={5215} mood="sunny" scale={1.12} time={time} />
      <UrbanApartmentFacade pos={[3.8, 0, -6.4]} width={8.6} height={9.4} seed={5216} isNight={false} floors={4} cols={5} />
      <OverheadWires y={4.4} spanX={14} zPositions={[-1.7, -0.3]} sag={0.30} />
      <ProceduralNPC lane={[[-15, 0.02, -3.5], [15, 0.02, -3.5]]} speed={0.78} seed={5217} isBlank={true} time={time} />
    </group>
  );
};
