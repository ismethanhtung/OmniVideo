// EP52 Act IV — Auteur Engine v3.1 (>= 650 Lines, Luminous Engine-Armor Hangar, Windy Terrace Stress Test & Coastal Cliff Launch Finale)
// Topic: "Thiên kiến ‘Chiếc máy bay trở về’" (Structural Resilience & Launching Into Real Wind)
// Shots 19, 20, 21, 22, 23, 24
import React from "react";
import * as THREE from "three";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look, type V3 } from "../engine/Stage";
import {
  melancholyAlleyLook,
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
  RoomTrim,
  StreetLampProp,
  StuffedBookshelf,
  SurrealClockworkGears,
  SurrealMirrorWaterFloor,
  UrbanApartmentFacade,
  VintageBicycleProp,
  VintageBomberModel3D,
  WallACUnit,
} from "../engine/ling/decor3d";

export const surrealLuminousArmorHangarLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#4B5D76",
  fogNear: 7.4,
  fogFar: 32,
  sun: { pos: [-2.4, 5.6, 3.2], color: "#FFD496", intensity: 1.52, shadow: 15 },
  hemi: { sky: "#8CA2C2", ground: "#4A566B", intensity: 0.85 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.52,
  aperture: 0.36,
};

export const windyTerraceStressTestLook: Look = {
  ...melancholyAlleyLook,
  fog: "#7D8B9C",
  fogNear: 7.4,
  fogFar: 32,
  sun: { pos: [-3.4, 5.8, -6.0], color: "#F6CE94", intensity: 1.56, shadow: 15 },
  hemi: { sky: "#B8C4D2", ground: "#5C6472", intensity: 0.85 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.48,
  aperture: 0.38,
};

export const surrealDawnLanternHarborLook: Look = {
  ...nostalgicDuskLook,
  fog: "#666782",
  fogNear: 7.6,
  fogFar: 33,
  sun: { pos: [2.8, 5.6, -10.0], color: "#FFD298", intensity: 1.56, shadow: 16 },
  hemi: { sky: "#C8AEBE", ground: "#4E5870", intensity: 0.85 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.36,
};

export const morningWorkshopOpenShuttersLook: Look = {
  ...mutedOfficeLook,
  fog: "#8E9BAA",
  fogNear: 7.2,
  fogFar: 30,
  sun: { pos: [2.6, 5.4, -4.2], color: "#FFE0AA", intensity: 1.58, shadow: 14 },
  hemi: { sky: "#C8D4E2", ground: "#68625C", intensity: 0.86 },
  ambient: 0.20,
  exposure: 1.00,
  bloom: 0.48,
  aperture: 0.38,
};

export const macroCoastalDawnClarityLook: Look = {
  ...nostalgicDuskLook,
  fog: "#7C7476",
  fogNear: 6.2,
  fogFar: 26,
  sun: { pos: [-2.2, 4.6, -3.2], color: "#FFD69C", intensity: 1.58, shadow: 11 },
  hemi: { sky: "#D4BEA8", ground: "#5E5860", intensity: 0.86 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.48,
  aperture: 0.46,
};

export const coastalCliffDawnFinaleLook: Look = {
  ...melancholyAlleyLook,
  fog: "#8B9EB6",
  fogNear: 8.2,
  fogFar: 36,
  sun: { pos: [3.2, 6.4, -14.0], color: "#FFD69A", intensity: 1.66, shadow: 16 },
  hemi: { sky: "#D6C4B0", ground: "#5A687A", intensity: 0.87 },
  ambient: 0.20,
  exposure: 1.00,
  bloom: 0.50,
  aperture: 0.36,
};

/** Spinning 3-Cup Brass Rooftop Wind Anemometer */
const SpinningBrassAnemometer: React.FC<{ pos: V3; time: number }> = ({ pos, time }) => (
  <group position={pos}>
    <Cyl r={0.08} h={0.05} pos={[0, 0.025, 0]} color="#4E5662" />
    <Cyl r={0.018} h={1.56} pos={[0, 0.80, 0]} color="#687280" />
    {/* Wind-direction arrow vane */}
    <group position={[0, 1.38, 0]} rotation={[0, 0.35 + Math.sin(time * 1.9) * 0.12, 0]}>
      <Cyl r={0.008} h={0.44} pos={[0, 0, 0]} rot={[0, 0, Math.PI / 2]} color="#B89656" />
      <Box size={[0.10, 0.08, 0.012]} pos={[-0.20, 0.02, 0]} color="#D6B268" />
    </group>
    {/* Rapidly spinning 3-arm cup rotor */}
    <group position={[0, 1.58, 0]} rotation={[0, time * 8.5, 0]}>
      {[0, 2.094, 4.188].map((ang, idx) => (
        <group key={`cup-${idx}`} rotation={[0, ang, 0]}>
          <Cyl r={0.006} h={0.22} pos={[0.11, 0, 0]} rot={[0, 0, Math.PI / 2]} color="#9BA6B4" />
          <mesh position={[0.22, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
            <sphereGeometry args={[0.042, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.5]} />
            <meshStandardMaterial color="#E0BA68" roughness={0.5} side={THREE.DoubleSide} />
          </mesh>
        </group>
      ))}
    </group>
  </group>
);

/** Sturdy Reinforced-Keel Wooden Skiff With Brass Ribs & Warm Bow Lantern */
const ReinforcedDawnLanternSkiff: React.FC<{ pos: V3; rotY?: number; time: number; seed?: number }> = ({
  pos,
  rotY = 0.22,
  time,
  seed = 1,
}) => {
  const bob = Math.sin(time * 1.5 + seed * 1.7) * 0.024;
  return (
    <group position={[pos[0], pos[1] + bob, pos[2]]} rotation={[0, rotY, bob * 0.9]}>
      <Box size={[1.18, 0.18, 0.44]} pos={[0, 0.08, 0]} color="#6E533E" />
      {/* Visible external brass keel & rib reinforcements along hull */}
      <Box size={[1.22, 0.04, 0.46]} pos={[0, 0.03, 0]} color="#C8A45C" />
      {[-0.36, 0.0, 0.36].map((rx, idx) => (
        <Box key={`krib-${idx}`} size={[0.04, 0.19, 0.46]} pos={[rx, 0.09, 0]} color="#B89654" />
      ))}
      <Box size={[0.14, 0.03, 0.40]} pos={[-0.22, 0.16, 0]} color="#86684E" />
      <Box size={[0.14, 0.03, 0.40]} pos={[0.18, 0.16, 0]} color="#86684E" />
      {/* Short sturdy mast & warm bow lantern */}
      <Cyl r={0.016} h={0.42} pos={[0.48, 0.34, 0]} color="#5A4434" />
      <Box size={[0.08, 0.11, 0.08]} pos={[0.48, 0.54, 0]} color="#E6BE68" />
      <mesh position={[0.48, 0.54, 0]} layers={LAYER_FX}>
        <sphereGeometry args={[0.18, 10, 8]} />
        <meshBasicMaterial color="#FFE29A" transparent opacity={0.32} depthWrite={false} />
      </mesh>
    </group>
  );
};

/** Shot 19 — Surreal Mindscape #6: Luminous Blueprint Hangar Over Mirror Water — Golden Armor Igniting on the Engine Core */
export const SurrealLuminousEngineArmorHangarSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const showRed = u < 0.44;
  const armorAlpha = Math.max(0.18, Math.min(0.88, (u - 0.22) * 1.35));
  const sway = Math.sin(time * 0.95) * 0.02;

  return (
    <group>
      <mesh position={[0, 9.4, -21]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#4D5F7A" />
      </mesh>
      <SurrealMirrorWaterFloor
        time={time}
        color="#384A62"
        rippleCenters={[
          [-1.48, -1.56],
          [0.08, -1.86],
          [0.92, -0.96],
        ]}
      />

      {/* Open Cathedral-Like Riveted Steel Hangar Arch Ribs Rising From the Mirror Water (`x = ±4.15`) */}
      {[-1.2, -2.9, -4.6].map((az, aIdx) => (
        <group key={`rib-arch-${aIdx}`} position={[0, 0, az]}>
          <Box size={[0.24, 3.85, 0.24]} pos={[-4.15, 1.92, 0]} color="#566272" />
          <Box size={[0.24, 3.85, 0.24]} pos={[4.15, 1.92, 0]} color="#566272" />
          <Box size={[8.54, 0.20, 0.22]} pos={[0, 3.92, 0]} color="#606E80" />
          <Box size={[1.45, 0.14, 0.18]} pos={[-3.52, 3.42, 0]} rot={[0, 0, 0.62]} color="#566272" />
          <Box size={[1.45, 0.14, 0.18]} pos={[3.52, 3.42, 0]} rot={[0, 0, -0.62]} color="#566272" />
          {/* Warm dome hangar lamps hanging from outer arch knees */}
          {([-2.85, 2.85] as const).map((lx, lIdx) => (
            <group key={`alamp-${lIdx}`} position={[lx, 3.12, 0]}>
              <Cyl r={0.008} h={0.78} pos={[0, 0.39, 0]} color="#3E4652" />
              <mesh>
                <sphereGeometry args={[0.22, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.5]} />
                <meshStandardMaterial color="#4D6458" roughness={0.78} side={THREE.DoubleSide} />
              </mesh>
              <mesh position={[0, -0.02, 0]} layers={LAYER_FX}>
                <sphereGeometry args={[0.06, 10, 8]} />
                <meshBasicMaterial color="#FFF3CA" />
              </mesh>
            </group>
          ))}
        </group>
      ))}

      {/* Luminous blueprint coordinate grid lines shimmering softly just beneath the mirror water surface */}
      {[-2.4, -1.2, 0.0, 1.2, 2.4].map((gx, idx) => (
        <mesh key={`bgrid-x-${idx}`} position={[gx, 0.012, -2.2]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
          <planeGeometry args={[0.018, 4.8]} />
          <meshBasicMaterial color="#9EC4E8" transparent opacity={0.22} />
        </mesh>
      ))}
      {[-0.8, -1.8, -2.8, -3.8].map((gz, idx) => (
        <mesh key={`bgrid-z-${idx}`} position={[0, 0.012, gz]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
          <planeGeometry args={[5.6, 0.018]} />
          <meshBasicMaterial color="#9EC4E8" transparent opacity={0.22} />
        </mesh>
      ))}

      {/* Two Raised Timber Stepping Plinths on the Mirror Water for Abraham Wald (`-1.48`) & Minh (`+0.92`) */}
      <group position={[-1.48, 0, -1.56]}>
        <Cyl r={0.52} h={0.08} pos={[0, 0.02, 0]} color="#6E5844" />
        <Cyl r={0.46} h={0.02} pos={[0, 0.065, 0]} color="#846A52" />
      </group>
      <group position={[0.92, 0, -0.96]}>
        <Cyl r={0.52} h={0.08} pos={[0, 0.02, 0]} color="#6E5844" />
        <Cyl r={0.46} h={0.02} pos={[0, 0.065, 0]} color="#846A52" />
      </group>

      {/* Suspended Full-Scale VintageBomberModel3D With Golden Armor Halos Igniting Around the Engine Core & Cockpit */}
      <Cyl r={0.010} h={2.05} pos={[-0.52, 2.92, -1.86]} color="#6E7C8E" />
      <Cyl r={0.010} h={2.05} pos={[0.68, 2.92, -1.86]} color="#6E7C8E" />
      <group position={[0.08, 1.88 + sway, -1.86]} rotation={[0.05, 0.24, -0.06]}>
        <VintageBomberModel3D
          pos={[0, 0, 0]}
          scale={1.24}
          showRedHits={showRed}
          brokenWing={false}
          time={time}
        />
        {/* Golden Protective Armor Collars & Concentric Halos on Port/Starboard Engine Nacelles (±0.84) & Cockpit Core */}
        {([-0.84, 0.0, 0.84] as const).map((nx, nIdx) => (
          <group key={`gcore-${nIdx}`} position={[nx, nIdx === 1 ? 0.26 : -0.025, nIdx === 1 ? 0.44 : 0.38]}>
            <mesh rotation={[0, 0, time * 1.2 * (nIdx % 2 === 0 ? 1 : -1)]}>
              <torusGeometry args={[nIdx === 1 ? 0.24 : 0.21, 0.024, 10, 26]} />
              <meshStandardMaterial color="#F2CC72" roughness={0.38} metalness={0.4} />
            </mesh>
            <mesh layers={LAYER_FX}>
              <sphereGeometry args={[nIdx === 1 ? 0.32 : 0.27, 14, 10]} />
              <meshBasicMaterial color="#FFE39E" transparent opacity={armorAlpha * 0.38} depthWrite={false} />
            </mesh>
          </group>
        ))}
      </group>

      <pointLight position={[0.08, 2.15, -1.35]} color="#FFE09A" intensity={3.4} distance={6.8} decay={1.7} />
      <SurrealClockworkGears pos={[0, 2.86, -5.25]} scale={1.06} time={time} tint="#C4A062" />
      <AtmosphericParticles3D variant="fireflies" count={28} span={[8.4, 3.4, 5.8]} center={[0, 1.6, -2.0]} time={time} seed={5219} />
    </group>
  );
};

/** Shot 20 — Blustery Rooftop Workshop Terrace: Real Wind-Stress Test Rig Holding Steady */
export const WindyWorkshopTerraceStressTestSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const wingFlex = Math.sin(time * 7.2) * 0.014;
  const sockWave = Math.sin(time * 5.8) * 0.08;

  return (
    <group>
      <mesh position={[0, 9.4, -20]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#7B8C9E" />
      </mesh>
      <mesh position={[0, 2.9, -18.8]} layers={LAYER_FX}>
        <planeGeometry args={[58, 6.0]} />
        <meshBasicMaterial color="#D8AE86" transparent opacity={0.28} />
      </mesh>

      {/* Concrete rooftop terrace tiles & brick perimeter parapet wall (`z = -2.35`) */}
      <Box size={[14.8, 0.24, 8.6]} pos={[0, -0.12, -0.6]} color="#828A96" />
      {Array.from({ length: 15 }).map((_, idx) => (
        <Box
          key={`rtile-${idx}`}
          size={[0.02, 0.008, 7.8]}
          pos={[-5.25 + idx * 0.75, 0.004, -0.6]}
          color="#646C78"
          shadow={false}
        />
      ))}
      <Box size={[14.8, 0.96, 0.28]} pos={[0, 0.48, -2.38]} color="#8C7B70" />
      <Box size={[14.9, 0.08, 0.36]} pos={[0, 0.99, -2.38]} color="#A69E94" />
      <Box size={[0.28, 0.96, 8.6]} pos={[4.65, 0.48, -0.6]} color="#8C7B70" />

      {/* Left Rooftop Workshop Penthouse Shed Doorway (`x = -2.55, z = -1.35`) + WallACUnit */}
      <group position={[-2.75, 0, -1.38]}>
        <Box size={[2.35, 2.86, 2.15]} pos={[0, 1.43, 0]} color="#989086" />
        <Box size={[2.48, 0.16, 2.28]} pos={[0, 2.92, 0]} color="#68727E" />
        {/* Open workshop doorway facing right onto the terrace */}
        <Box size={[0.10, 2.18, 0.96]} pos={[1.18, 1.09, 0.18]} color="#5C4738" />
        <mesh position={[1.24, 1.09, 0.18]} rotation={[0, Math.PI / 2, 0]} layers={LAYER_FX}>
          <planeGeometry args={[0.82, 2.02]} />
          <meshBasicMaterial color="#FFE2A8" transparent opacity={0.34} />
        </mesh>
        <WallACUnit pos={[1.24, 2.28, -0.58]} rotY={Math.PI / 2} />
      </group>

      {/* HEAVY TIMBER & STEEL WIND-STRESS TEST RIG (`pos={[0.88, 0, -1.36]}`) HOLDING REINFORCED WING STEADY! */}
      <group position={[0.88, 0, -1.36]} rotation={[0, -0.24, 0]}>
        <Box size={[1.56, 0.08, 0.92]} pos={[0, 0.04, 0]} color="#56606C" />
        {([-0.62, 0.62] as const).map((px) => (
          <group key={`trig-${px}`} position={[px, 0, 0]}>
            <Box size={[0.08, 1.12, 0.08]} pos={[0, 0.58, -0.24]} rot={[0.18, 0, 0]} color="#6C5440" />
            <Box size={[0.08, 1.12, 0.08]} pos={[0, 0.58, 0.24]} rot={[-0.18, 0, 0]} color="#6C5440" />
            <Box size={[0.12, 0.12, 0.22]} pos={[0, 1.12, 0]} color="#48505C" />
          </group>
        ))}
        {/* Clamped Reinforced Prototype Aircraft (`VintageBomberModel3D`) flexing micro-elastically without breaking */}
        <group position={[0, 1.24, 0]} rotation={[wingFlex * 0.5, 0.18, wingFlex]}>
          <VintageBomberModel3D
            pos={[0, 0, 0]}
            scale={0.76}
            showRedHits={false}
            brokenWing={false}
            time={time}
          />
          {([-0.516, 0.516] as const).map((nx, idx) => (
            <mesh key={`tcol-${idx}`} position={[nx, -0.015, 0.23]}>
              <torusGeometry args={[0.118, 0.016, 8, 20]} />
              <meshStandardMaterial color="#E6BE66" roughness={0.42} metalness={0.38} />
            </mesh>
          ))}
        </group>
        {/* Brass tension dial gauge & wooden toolbox beside test rig */}
        <Cyl r={0.075} h={0.04} pos={[-0.62, 0.88, 0.28]} rot={[Math.PI / 2, 0, 0]} color="#EFE8D8" />
        <Box size={[0.42, 0.22, 0.24]} pos={[0.88, 0.15, 0.18]} rot={[0, 0.24, 0]} color="#884B40" />
      </group>

      {/* Spinning Brass Anemometer, Rooftop Galvanized Water Tank & Billowing Orange-Ochre Windsock */}
      <SpinningBrassAnemometer pos={[2.46, 1.02, -2.36]} time={time} />
      <group position={[3.48, 0, -1.72]}>
        {([-0.38, 0.38] as const).map((tx) =>
          ([-0.38, 0.38] as const).map((tz, zIdx) => (
            <Box key={`wtleg-${tx}-${zIdx}`} size={[0.08, 1.42, 0.08]} pos={[tx, 0.71, tz]} color="#545E6A" />
          ))
        )}
        <Cyl r={0.58} h={1.16} pos={[0, 1.96, 0]} color="#7D8896" />
        <Cyl r={0.60} r2={0.08} h={0.28} pos={[0, 2.68, 0]} color="#6C7684" />
        <Cyl r={0.035} h={1.85} pos={[-0.46, 0.92, 0.22]} color="#5E6874" />
      </group>
      {/* Auxiliary wooden field table beside shed doorway holding wind-log clipboard & coiled rope */}
      <group position={[-1.18, 0, -1.86]}>
        <Box size={[0.84, 0.05, 0.48]} pos={[0, 0.72, 0]} color="#765B45" />
        {([-0.36, 0.36] as const).map((lx) =>
          ([-0.18, 0.18] as const).map((lz, zIdx) => (
            <Box key={`ftleg-${lx}-${zIdx}`} size={[0.05, 0.70, 0.05]} pos={[lx, 0.35, lz]} color="#584333" />
          ))
        )}
        <Box size={[0.28, 0.015, 0.22]} pos={[-0.16, 0.755, 0.02]} rot={[0, 0.14, 0]} color="#EAE2D2" />
        <mesh position={[0.20, 0.765, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.10, 0.026, 8, 18]} />
          <meshStandardMaterial color="#B89E76" roughness={0.9} />
        </mesh>
      </group>
      <group position={[-0.68, 1.02, -2.36]}>
        <Cyl r={0.022} h={1.86} pos={[0, 0.93, 0]} color="#545E6A" />
        <group position={[0, 1.76, 0]} rotation={[0, 0.18, sockWave]}>
          <Cyl r={0.14} r2={0.09} h={0.42} pos={[0.24, -0.03, 0]} rot={[0, 0, -1.46]} color="#D67C4E" />
          <Cyl r={0.09} r2={0.05} h={0.38} pos={[0.62, -0.08, 0]} rot={[0, 0, -1.40]} color="#E6CCA4" />
        </group>
      </group>

      {/* Surrounding urban skyline facades, autumn trees & wind-blown leaves */}
      <UrbanApartmentFacade pos={[-3.2, -3.2, -7.2]} width={8.8} height={9.6} seed={5220} isNight={false} floors={4} cols={5} />
      <UrbanApartmentFacade pos={[4.4, -3.4, -7.6]} width={8.8} height={9.8} seed={5225} isNight={false} floors={4} cols={5} />
      <PainterlyTree pos={[3.95, -0.8, -3.6]} seed={5226} mood="autumn" scale={1.22} time={time} />
      <OverheadWires y={4.2} spanX={14} zPositions={[-3.4, -2.6]} sag={0.28} />
      <AtmosphericParticles3D variant="autumn-leaves" count={28} span={[9.6, 3.8, 5.8]} center={[0.4, 1.8, -1.5]} time={time} seed={5227} />
    </group>
  );
};

/** Shot 21 — Surreal Mindscape #7: Pre-Dawn Mirror Harbor of Sturdy Brass-Keeled Lantern Skiffs */
export const SurrealDawnLanternBoatHarborSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const drift = u * 0.55;
  return (
    <group>
      <mesh position={[0, 9.4, -21]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#626682" />
      </mesh>
      <mesh position={[0, 2.8, -19.6]} layers={LAYER_FX}>
        <planeGeometry args={[58, 6.4]} />
        <meshBasicMaterial color="#DDA284" transparent opacity={0.34} />
      </mesh>
      <mesh position={[2.8, 5.4, -18.4]} layers={LAYER_FX}>
        <circleGeometry args={[0.92, 28]} />
        <meshBasicMaterial color="#FFF3D8" />
      </mesh>

      <SurrealMirrorWaterFloor
        time={time}
        color="#43546E"
        rippleCenters={[
          [-1.5, -2.0],
          [0.4, -2.4],
          [2.1, -2.8],
        ]}
        paperBoats={[
          { pos: [-0.65, 0, -1.38], rotY: 0.25, glow: "#FFE09A" },
          { pos: [1.55, 0, -1.52], rotY: 0.18, glow: "#FFE09A" },
        ]}
      />

      {/* Foreground Granite Breakwater Quay (`y = 0.04`, `z = -0.58`) with stone bollards, hawser coils & harbor beacon */}
      <group position={[0, 0, -0.58]}>
        <Box size={[8.4, 0.12, 1.08]} pos={[0, 0.02, 0]} color="#7C8492" />
        {Array.from({ length: 14 }).map((_, idx) => (
          <Box
            key={`qstone-${idx}`}
            size={[0.56, 0.02, 1.04]}
            pos={[-3.9 + idx * 0.60, 0.085, 0]}
            color={idx % 2 === 0 ? "#8C94A2" : "#7D8594"}
          />
        ))}
        {[-2.8, -0.9, 1.0, 2.9].map((bx, idx) => (
          <group key={`qbol-${idx}`} position={[bx, 0.09, -0.42]}>
            <Cyl r={0.09} r2={0.11} h={0.26} pos={[0, 0.13, 0]} color="#5C6472" />
            <Cyl r={0.10} h={0.04} pos={[0, 0.26, 0]} color="#6E7684" />
          </group>
        ))}
        {/* Coiled hemp mooring rope & wooden shipwright tool chest on quay */}
        <mesh position={[-1.78, 0.12, 0.18]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.16, 0.038, 8, 20]} />
          <meshStandardMaterial color="#B89C74" roughness={0.9} />
        </mesh>
        <Box size={[0.48, 0.28, 0.32]} pos={[2.24, 0.23, 0.14]} rot={[0, -0.22, 0]} color="#6D533F" />
        <Box size={[0.50, 0.04, 0.34]} pos={[2.24, 0.38, 0.14]} rot={[0, -0.22, 0]} color="#5A4433" />
      </group>
      {/* Weathered timber dolphin mooring pilings rising out of the dawn mirror harbor on left & right */}
      {[
        [-3.15, -2.55],
        [3.35, -2.95],
      ].map(([mx, mz], mIdx) => (
        <group key={`mpile-${mIdx}`} position={[mx, 0, mz]}>
          <Cyl r={0.075} h={1.48} pos={[-0.10, 0.72, 0]} rot={[0, 0, -0.08]} color="#584536" />
          <Cyl r={0.075} h={1.56} pos={[0.10, 0.76, 0.06]} rot={[-0.06, 0, 0.08]} color="#644E3D" />
          <Cyl r={0.070} h={1.42} pos={[0.0, 0.70, -0.10]} rot={[0.08, 0, 0]} color="#534032" />
          <Cyl r={0.18} h={0.08} pos={[0, 1.12, 0]} color="#9E8664" />
        </group>
      ))}
      <StreetLampProp pos={[-2.95, 0.08, -0.88]} height={3.9} lit={true} />

      {/* Fleet of 4 Sturdy Reinforced-Keel Wooden Skiffs Sailing Calmly Toward Dawn */}
      <ReinforcedDawnLanternSkiff pos={[-1.85 + drift, 0.02, -2.08]} rotY={0.22} time={time} seed={1} />
      <ReinforcedDawnLanternSkiff pos={[0.18 + drift, 0.02, -2.46]} rotY={0.18} time={time} seed={2} />
      <ReinforcedDawnLanternSkiff pos={[2.05 + drift, 0.02, -2.18]} rotY={0.26} time={time} seed={3} />
      <ReinforcedDawnLanternSkiff pos={[-0.62 + drift, 0.02, -3.72]} rotY={0.20} time={time} seed={4} />

      <AtmosphericParticles3D variant="memory-petals" count={26} span={[8.8, 3.6, 6.2]} center={[0, 1.8, -2.2]} time={time} seed={5221} />
    </group>
  );
};

/** Shot 22 — Sun-Dappled Morning Timber Workshop Opening Its Double Louvered Shutters Onto Neighborhood Life */
export const MorningTimberWorkshopOpenShuttersSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      <mesh position={[0, 9.4, -20]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#92ACC8" />
      </mesh>
      {/* Sunny neighborhood street & sidewalk visible outside the open workshop doorway (`z < -2.45`) */}
      <Box size={[18.0, 0.22, 6.4]} pos={[0, -0.12, -5.4]} color="#8C94A0" />
      <PainterlyTree pos={[-2.35, 0, -4.35]} seed={5231} mood="sunny" scale={1.18} time={time} />
      <PainterlyTree pos={[2.55, 0, -4.55]} seed={5232} mood="sunny" scale={1.14} time={time} />
      <ParkBenchProp pos={[1.75, 0, -3.85]} rotY={-0.14} seed={5233} />
      <VintageBicycleProp pos={[-1.78, 0, -3.42]} rotY={0.24} frameColor="#587086" hasFrontBasket={true} />
      <ProceduralNPC lane={[[-14, 0, -4.2], [14, 0, -4.2]]} speed={0.84} seed={5234} isBlank={false} time={time} />

      {/* Warm oak workshop floor + diagonal morning sunbeam patch on floor */}
      <Box size={[11.2, 0.22, 6.2]} pos={[0, -0.11, -0.2]} color="#866E58" />
      {Array.from({ length: 15 }).map((_, idx) => (
        <Box
          key={`mplank-${idx}`}
          size={[0.018, 0.006, 5.8]}
          pos={[-4.5 + idx * 0.64, 0.004, -0.2]}
          color="#604D3D"
          shadow={false}
        />
      ))}
      <mesh position={[0.0, 0.012, -1.15]} rotation={[-Math.PI / 2, 0, 0.14]} layers={LAYER_FX}>
        <planeGeometry args={[1.96, 2.45]} />
        <meshBasicMaterial color="#FFE6AE" transparent opacity={0.26} />
      </mesh>

      {/* Pierced Back Workshop Wall (`z = -2.48`) With Wide Open Center Doorway & Swung-Out Louvered Wooden Shutters */}
      <Box size={[3.65, 3.85, 0.24]} pos={[-2.88, 1.92, -2.48]} color="#A89F94" />
      <Box size={[3.65, 3.85, 0.24]} pos={[2.88, 1.92, -2.48]} color="#A89F94" />
      <Box size={[2.22, 1.18, 0.24]} pos={[0, 3.26, -2.48]} color="#A89F94" />
      <Box size={[0.24, 3.85, 6.2]} pos={[-4.45, 1.92, -0.2]} color="#9A9186" />
      <Box size={[0.24, 3.85, 6.2]} pos={[4.45, 1.92, -0.2]} color="#9A9186" />
      <RoomTrim w={8.9} d={5.8} h={3.7} backZ={-2.48} leftX={-4.45} color="#685444" />

      {/* Open double louvered wooden doors swung outward (`x = ±1.05`) */}
      {([-1, 1] as const).map((side) => (
        <group key={`shut-${side}`} position={[side * 1.04, 0, -2.58]} rotation={[0, side * 1.15, 0]}>
          <Box size={[0.98, 2.58, 0.07]} pos={[-side * 0.49, 1.29, 0]} color="#6C5440" />
          {[0.5, 0.9, 1.3, 1.7, 2.1].map((ly, lIdx) => (
            <Box key={`louv-${lIdx}`} size={[0.76, 0.06, 0.09]} pos={[-side * 0.49, ly, 0]} color="#5A4434" />
          ))}
        </group>
      ))}

      {/* Right Workshop Workbench (`[1.92, 0, -1.28]`, well clear of Minh at `x = -0.86..0.0`), Reserve Drawer Chest & Pegboard */}
      <group position={[1.92, 0, -1.28]} rotation={[0, -0.22, 0]}>
        <Box size={[1.56, 0.06, 0.64]} pos={[0, 0.76, 0]} color="#7D6149" />
        {([-0.68, 0.68] as const).map((lx) =>
          ([-0.26, 0.26] as const).map((lz, zIdx) => (
            <Box key={`owleg-${lx}-${zIdx}`} size={[0.06, 0.74, 0.06]} pos={[lx, 0.37, lz]} color="#5C4636" />
          ))
        )}
        <VintageBomberModel3D
          pos={[-0.12, 0.92, 0]}
          rotY={-0.34}
          scale={0.42}
          showRedHits={false}
          brokenWing={false}
          time={time}
        />
        <DrinkMugProp pos={[0.48, 0.79, 0.12]} seed={5222} steam={true} time={time} />
      </group>

      {/* Wall pegboard of hand tools on right back wall + Safety-Reserve Apothecary Drawer Cabinet + Broom by shutter */}
      <group position={[2.68, 1.96, -2.32]}>
        <Box size={[1.48, 0.86, 0.04]} pos={[0, 0, 0]} color="#8A7056" />
        <Box size={[0.14, 0.44, 0.015]} pos={[-0.42, 0.04, 0.03]} color="#9EA8B6" />
        <Box size={[0.16, 0.11, 0.03]} pos={[-0.42, 0.28, 0.035]} color="#684C38" />
        {[-0.12, 0.06, 0.24, 0.42].map((tx, tIdx) => (
          <Box key={`wtl-${tIdx}`} size={[0.04, 0.32, 0.02]} pos={[tx, 0.04, 0.03]} color="#A8B2BE" />
        ))}
      </group>
      <group position={[2.95, 0, -2.02]}>
        <Box size={[0.96, 0.88, 0.46]} pos={[0, 0.44, 0]} color="#6A5340" />
        {[0.24, 0.50, 0.74].map((dy, dIdx) => (
          <group key={`rdrv-${dIdx}`} position={[0, dy, 0.24]}>
            <Box size={[0.84, 0.18, 0.03]} pos={[0, 0, 0]} color="#5A4535" />
            <Box size={[0.14, 0.04, 0.03]} pos={[0, 0, 0.02]} color="#D6B268" />
          </group>
        ))}
      </group>
      {/* Straw workshop broom leaning beside left doorway jamb */}
      <group position={[-1.36, 0, -2.24]} rotation={[0, 0, -0.14]}>
        <Cyl r={0.014} h={1.26} pos={[0, 0.78, 0]} color="#8C6E4E" />
        <Box size={[0.26, 0.28, 0.08]} pos={[0, 0.14, 0]} color="#C8AC78" />
      </group>
      <StuffedBookshelf pos={[-2.58, 0, -2.02]} w={1.22} h={2.06} />
      <AtmosphericParticles3D variant="dust-motes" count={22} span={[5.2, 2.6, 3.6]} center={[0, 1.5, -1.2]} time={time} seed={5235} />
    </group>
  );
};

/** Shot 23 — Macro Coastal Dawn Window Close-Up: Morning Sunbeams Catching Glasses & Brass Calipers */
export const MacroCoastalDawnClarityCloseUpSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      <mesh position={[0, 8.6, -18]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#8A9FB8" />
      </mesh>
      <mesh position={[-1.4, 3.2, -16.5]} layers={LAYER_FX}>
        <planeGeometry args={[48, 6.2]} />
        <meshBasicMaterial color="#EAC096" transparent opacity={0.38} />
      </mesh>
      {/* Distant coastal ocean horizon & blurred painterly tree outside the casement window */}
      <Box size={[32.0, 0.2, 12.0]} pos={[0, -0.8, -10.0]} color="#5D7490" />
      <PainterlyTree pos={[-1.85, -0.4, -4.2]} seed={5238} mood="dusk" scale={1.12} time={time} />

      {/* Warm plaster workshop interior framing an open timber casement window (`z = -1.32`) behind Minh (`z = -0.68`) */}
      <Box size={[8.2, 0.20, 4.8]} pos={[0, -0.10, -0.4]} color="#826B56" />
      <Box size={[2.8, 3.4, 0.22]} pos={[-2.35, 1.7, -1.36]} color="#A69D92" />
      <Box size={[2.8, 3.4, 0.22]} pos={[2.35, 1.7, -1.36]} color="#A69D92" />
      <Box size={[2.1, 0.88, 0.22]} pos={[0, 0.44, -1.36]} color="#A69D92" />
      <Box size={[2.1, 0.88, 0.22]} pos={[0, 2.96, -1.36]} color="#A69D92" />
      {/* Oak window sill, outward-swung casement panes, pinned structural sketch cards & brass calipers */}
      <Box size={[2.14, 0.06, 0.32]} pos={[0, 0.90, -1.32]} color="#745A44" />
      <Box size={[0.08, 1.64, 0.14]} pos={[-0.96, 1.72, -1.34]} color="#68503D" />
      <Box size={[0.08, 1.64, 0.14]} pos={[0.96, 1.72, -1.34]} color="#68503D" />
      {([-1, 1] as const).map((side) => (
        <group key={`case-${side}`} position={[side * 0.94, 1.72, -1.38]} rotation={[0, side * 0.96, 0]}>
          <Box size={[0.84, 1.56, 0.05]} pos={[-side * 0.42, 0, 0]} color="#6A523E" />
          <mesh position={[-side * 0.42, 0, 0.03]} layers={LAYER_FX}>
            <planeGeometry args={[0.70, 1.40]} />
            <meshBasicMaterial color="#FFECC4" transparent opacity={0.22} />
          </mesh>
        </group>
      ))}
      {/* Pinned structural wing-spar sketch cards on left plaster wall (zero text!) */}
      <group position={[-1.48, 1.62, -1.24]}>
        <Box size={[0.32, 0.24, 0.01]} pos={[0, 0.16, 0]} rot={[0, 0, -0.05]} color="#EFE8D8" />
        <Box size={[0.28, 0.22, 0.01]} pos={[0.06, -0.14, 0]} rot={[0, 0, 0.06]} color="#E6DEC8" />
        <Cyl r={0.014} h={0.02} pos={[0, 0.25, 0.01]} rot={[Math.PI / 2, 0, 0]} color="#C89E54" />
      </group>
      <Cyl r={0.008} h={0.24} pos={[-0.56, 0.94, -1.26]} rot={[0, 0.35, Math.PI / 2]} color="#D8B468" />
      <Cyl r={0.08} r2={0.065} h={0.13} pos={[0.36, 0.99, -1.28]} color="#D6CEC0" />
      <DrinkMugProp pos={[0.62, 0.93, -1.26]} seed={5223} steam={true} time={time} />

      <pointLight position={[-0.9, 1.75, -0.95]} color="#FFD89A" intensity={2.8} distance={4.8} decay={1.8} />
      <AtmosphericParticles3D variant="dust-motes" count={18} span={[2.8, 1.8, 2.2]} center={[0, 1.35, -0.9]} time={time} seed={5239} />
    </group>
  );
};

/** Shot 24 — Multi-Waypoint Grand Coastal Cliff Workshop Launch Finale: Reinforced Craft Climbing Steadily Into Real Wind */
export const CoastalCliffDawnGliderLaunchFinaleSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const craftPos: V3 = [
    0.28 + u * 1.68,
    1.56 + u * 1.54,
    -1.95 - u * 2.65,
  ];
  const sockWave = Math.sin(time * 4.6) * 0.07;

  return (
    <group>
      <mesh position={[0, 9.8, -22]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#8BA2BE" />
      </mesh>
      <mesh position={[0, 3.2, -20.5]} layers={LAYER_FX}>
        <planeGeometry args={[62, 7.2]} />
        <meshBasicMaterial color="#EAB88E" transparent opacity={0.38} />
      </mesh>
      <mesh position={[3.6, 6.2, -19.2]} layers={LAYER_FX}>
        <circleGeometry args={[1.08, 30]} />
        <meshBasicMaterial color="#FFF5DC" />
      </mesh>

      {/* Deep tranquil coastal bay water far below the cliff (`y = -3.6`) + distant harbor headland & lighthouse */}
      <Box size={[46.0, 0.3, 24.0]} pos={[0, -3.75, -10.5]} color="#536E8C" />
      <group position={[5.6, -3.55, -12.8]}>
        <Box size={[5.2, 0.65, 2.8]} pos={[0, 0.32, 0]} color="#68766E" />
        <Cyl r={0.22} r2={0.34} h={2.1} pos={[-0.8, 1.65, 0]} color="#EAE3D4" />
        <mesh position={[-0.8, 2.82, 0]} layers={LAYER_FX}>
          <sphereGeometry args={[0.24, 12, 10]} />
          <meshBasicMaterial color="#FFE5A0" />
        </mesh>
      </group>

      {/* Coastal Cliff Headland Terrace (`y = 0`, `z in [-2.25, +3.6]`), Stone Parapet & Wildflowers */}
      <Box size={[16.8, 3.7, 6.2]} pos={[0, -1.85, 0.85]} color="#727E6E" />
      <Box size={[10.4, 0.08, 4.4]} pos={[0, 0.02, 0.15]} color="#888278" />
      {/* Low dry-stone cliff parapet wall (`z = -2.08`) */}
      <Box size={[12.4, 0.62, 0.34]} pos={[0, 0.31, -2.08]} color="#7D848E" />
      <Box size={[12.6, 0.08, 0.42]} pos={[0, 0.65, -2.08]} color="#949BA6" />
      {/* Cliffside wildflower tufts along stone wall */}
      {[-3.2, -2.1, -1.1, 1.2, 2.3, 3.4].map((fx, idx) => (
        <group key={`flw-${idx}`} position={[fx, 0.06, -1.78]}>
          <Cyl r={0.14} r2={0.08} h={0.16} pos={[0, 0.08, 0]} color="#60785C" />
          <Cyl r={0.04} h={0.04} pos={[-0.04, 0.18, 0.02]} color={idx % 2 === 0 ? "#E8C66A" : "#E49A7A"} />
          <Cyl r={0.035} h={0.04} pos={[0.05, 0.17, -0.02]} color="#EFE7D6" />
        </group>
      ))}

      {/* Left Cliffside Timber Workshop Cabin Porch (`x = -3.55, z = -0.95`) + Launch Workbench & Windsock Mast */}
      <group position={[-3.65, 0.04, -0.92]} rotation={[0, 0.22, 0]}>
        <Box size={[2.45, 2.56, 2.25]} pos={[0, 1.28, 0]} color="#8E745C" />
        <Box size={[2.72, 0.18, 2.52]} pos={[0, 2.64, 0]} rot={[0, 0, -0.14]} color="#5C6876" />
        {/* Glowing warm workshop window */}
        <Box size={[0.88, 0.96, 0.08]} pos={[1.22, 1.42, 0.28]} rot={[0, Math.PI / 2, 0]} color="#5C4636" />
        <mesh position={[1.27, 1.42, 0.28]} rotation={[0, Math.PI / 2, 0]} layers={LAYER_FX}>
          <planeGeometry args={[0.74, 0.82]} />
          <meshBasicMaterial color="#FFE2A4" transparent opacity={0.72} />
        </mesh>
      </group>
      {/* Windsock mast, outdoor timber launch trestle bench & distant coastal harbor houses */}
      <group position={[-1.95, 0.04, -1.88]}>
        <Cyl r={0.026} h={2.85} pos={[0, 1.42, 0]} color="#586270" />
        <group position={[0, 2.74, 0]} rotation={[0, 0.24, sockWave]}>
          <Cyl r={0.14} r2={0.08} h={0.48} pos={[0.26, -0.03, 0]} rot={[0, 0, -1.46]} color="#D67C4E" />
          <Cyl r={0.08} r2={0.045} h={0.40} pos={[0.68, -0.08, 0]} rot={[0, 0, -1.40]} color="#EAE0CC" />
        </group>
      </group>
      {/* Outdoor wooden launch trestle table (`[-1.58, 0.04, -1.28]`, clear of Minh's center cliff walk!) */}
      <group position={[-1.58, 0.04, -1.28]} rotation={[0, 0.24, 0]}>
        <Box size={[1.12, 0.05, 0.54]} pos={[0, 0.74, 0]} color="#7C5F47" />
        {([-0.46, 0.46] as const).map((lx) =>
          ([-0.20, 0.20] as const).map((lz, zIdx) => (
            <Box key={`ltleg-${lx}-${zIdx}`} size={[0.05, 0.72, 0.05]} pos={[lx, 0.36, lz]} color="#5A4434" />
          ))
        )}
        <Box size={[0.32, 0.02, 0.22]} pos={[-0.22, 0.775, 0.02]} color="#EAE3D4" />
        <Cyl r={0.008} h={0.24} pos={[0.16, 0.78, -0.04]} rot={[0, 0.3, Math.PI / 2]} color="#D8B468" />
        <Box size={[0.28, 0.14, 0.18]} pos={[0.36, 0.83, 0.04]} color="#7D4C42" />
      </group>
      {/* Miniature gouache harbor cottages along the distant lower bay shore (`y = -3.4`) */}
      {[-4.2, -2.8, -1.5].map((hx, hIdx) => (
        <group key={`cot-${hIdx}`} position={[hx, -3.45, -11.6]}>
          <Box size={[0.92, 0.72, 0.76]} pos={[0, 0.36, 0]} color={hIdx % 2 === 0 ? "#C8BEB0" : "#B8AE9E"} />
          <Box size={[1.04, 0.28, 0.86]} pos={[0, 0.82, 0]} color={hIdx % 2 === 0 ? "#8E564A" : "#5A6C7E"} />
        </group>
      ))}

      {/* SOARING REINFORCED CRAFT (`VintageBomberModel3D` + Concentric Brass Nacelle Collars) CLIMBING INTO THE REAL DAWN WIND! */}
      <group position={craftPos} rotation={[0.14, -0.24, -0.08 + Math.sin(time * 2.1) * 0.03]}>
        <VintageBomberModel3D
          pos={[0, 0, 0]}
          scale={0.82}
          showRedHits={false}
          brokenWing={false}
          time={time}
        />
        {([-0.557, 0.557] as const).map((nx, idx) => (
          <mesh key={`fcol-${idx}`} position={[nx, -0.016, 0.25]}>
            <torusGeometry args={[0.126, 0.018, 8, 20]} />
            <meshStandardMaterial color="#F0C86C" roughness={0.4} metalness={0.38} />
          </mesh>
        ))}
      </group>

      <PainterlyTree pos={[3.55, 0.04, -1.52]} seed={5241} mood="sunny" scale={1.24} time={time} />
      <ParkBenchProp pos={[2.15, 0.04, -1.42]} rotY={-0.28} seed={5242} />
      <AtmosphericParticles3D variant="fireflies" count={28} span={[10.4, 4.2, 6.8]} center={[0.4, 2.0, -2.4]} time={time} seed={5243} />
    </group>
  );
};
