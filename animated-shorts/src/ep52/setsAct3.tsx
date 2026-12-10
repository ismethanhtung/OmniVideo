// EP52 Act III — Auteur Engine v3.1 (>= 650 Lines, Lit Sailboat vs Sunken Hulls, Gallery of Unreturned Frames, Train & Engine Core Bench)
// Topic: "Thiên kiến ‘Chiếc máy bay trở về’" (Via Negativa & Reinforcing the Unseen Engine Core)
// Shots 13, 14, 15, 16, 17, 18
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
  nostalgicDuskLook,
  rainyDuskStreetLook,
} from "../engine/ling/moods";
import {
  AtmosphericParticles3D,
  CommuterTrainCar3D,
  DetailedCityWindow,
  DrinkMugProp,
  OverheadWires,
  PainterlyTree,
  ProceduralNPC,
  RoomTrim,
  StreetLampProp,
  StreetNoodleCartProp,
  StuffedBookshelf,
  SurrealFloatingFrames,
  TransitHandStrap,
  UrbanApartmentFacade,
  VintageBicycleProp,
  VintageBomberModel3D,
  WallACUnit,
} from "../engine/ling/decor3d";

export const surrealOceanSunkenHullsLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#4B5E78",
  fogNear: 7.4,
  fogFar: 32,
  sun: { pos: [2.6, 5.8, -6.5], color: "#FFD296", intensity: 1.48, shadow: 15 },
  hemi: { sky: "#8BA2C2", ground: "#4A586E", intensity: 0.85 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.36,
};

export const surrealUnreturnedFramesGalleryLook: Look = {
  ...nostalgicDuskLook,
  fog: "#5D596C",
  fogNear: 7.0,
  fogFar: 30,
  sun: { pos: [-2.4, 5.4, 3.2], color: "#F2CCA0", intensity: 1.42, shadow: 14 },
  hemi: { sky: "#B4AABF", ground: "#52505E", intensity: 0.83 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.46,
  aperture: 0.38,
};

export const eveningTrainNotebookTurnLook: Look = {
  ...melancholyAlleyLook,
  fog: "#5C6478",
  fogNear: 6.8,
  fogFar: 29,
  sun: { pos: [-2.8, 5.2, 3.0], color: "#FFD094", intensity: 1.46, shadow: 14 },
  hemi: { sky: "#A6B2C8", ground: "#525868", intensity: 0.84 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.48,
  aperture: 0.40,
};

export const duskWorkshopClearingHypeLook: Look = {
  ...mutedOfficeLook,
  fog: "#747B86",
  fogNear: 6.6,
  fogFar: 28,
  sun: { pos: [-2.6, 4.9, 3.2], color: "#F2CE9C", intensity: 1.44, shadow: 13 },
  hemi: { sky: "#B6BEC8", ground: "#5C5A58", intensity: 0.84 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.44,
  aperture: 0.38,
};

export const midnightEngineCoreBenchLook: Look = {
  ...chiaroscuroWallLook,
  fog: "#554F4B",
  fogNear: 6.4,
  fogFar: 26,
  sun: { pos: [1.8, 4.6, 3.0], color: "#FFD394", intensity: 1.46, shadow: 12 },
  hemi: { sky: "#BEA890", ground: "#504A46", intensity: 0.82 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.42,
};

export const rainyMidnightNoodleMentorLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#495B74",
  fogNear: 6.8,
  fogFar: 29,
  sun: { pos: [-2.4, 5.0, 2.8], color: "#F4CA8C", intensity: 1.42, shadow: 14 },
  hemi: { sky: "#7C92B2", ground: "#4C5466", intensity: 0.83 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.38,
};

/** 1 Illuminated Survivor Sailboat Gliding Gracefully Above the Clear Dark Ocean Surface */
const LitSurvivorSailboat: React.FC<{ pos: V3; time: number }> = ({ pos, time }) => {
  const bob = Math.sin(time * 1.6) * 0.028;
  const roll = Math.sin(time * 1.3) * 0.035;
  return (
    <group position={[pos[0], pos[1] + bob, pos[2]]} rotation={[0, -0.28, roll]}>
      {/* Tapered wooden boat hull + deck coaming + rudder */}
      <Box size={[1.46, 0.22, 0.48]} pos={[0, 0.08, 0]} color="#7D5E46" />
      <Box size={[0.42, 0.20, 0.34]} pos={[0.82, 0.10, 0]} rot={[0, 0.36, 0]} color="#7D5E46" />
      <Box size={[0.42, 0.20, 0.34]} pos={[0.82, 0.10, 0]} rot={[0, -0.36, 0]} color="#7D5E46" />
      <Box size={[1.38, 0.04, 0.44]} pos={[0, 0.20, 0]} color="#C8B494" />
      {/* Tall spruce mast, boom & billowing cream canvas mainsail + jib */}
      <Cyl r={0.022} h={1.86} pos={[0.12, 1.12, 0]} color="#684E3A" />
      <Cyl r={0.016} h={1.08} pos={[-0.38, 0.46, 0]} rot={[0, 0, Math.PI / 2]} color="#684E3A" />
      <mesh position={[-0.32, 1.16, 0.03]} rotation={[0, 0.08, 0]}>
        <planeGeometry args={[0.92, 1.28]} />
        <meshStandardMaterial color="#F4EDE0" roughness={0.85} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0.52, 1.04, -0.02]} rotation={[0, -0.10, -0.22]}>
        <planeGeometry args={[0.54, 1.02]} />
        <meshStandardMaterial color="#EFE7D8" roughness={0.85} side={THREE.DoubleSide} />
      </mesh>
      {/* Warm golden masthead lantern casting glow on the sail */}
      <Box size={[0.09, 0.13, 0.09]} pos={[0.24, 0.62, 0]} color="#D8AE5C" />
      <mesh position={[0.24, 0.62, 0]} layers={LAYER_FX}>
        <sphereGeometry args={[0.22, 12, 10]} />
        <meshBasicMaterial color="#FFE29A" transparent opacity={0.34} depthWrite={false} />
      </mesh>
      <pointLight position={[0.24, 0.72, 0.15]} color="#FAD084" intensity={2.8} distance={5.4} decay={1.8} />
    </group>
  );
};

/** Sunken Wooden Ship Hull Wreck Resting Silently on the Seabed With Cracked Ribs & Unlit Lantern */
const SunkenBoatHullWreck: React.FC<{ pos: V3; rotY: number; tiltZ: number; scale?: number }> = ({
  pos,
  rotY,
  tiltZ,
  scale = 1,
}) => (
  <group position={pos} rotation={[0.10, rotY, tiltZ]} scale={[scale, scale, scale]}>
    {/* Fractured keel & exposed curved hull ribs (missing structural reinforcing beams!) */}
    <Box size={[1.32, 0.16, 0.44]} pos={[0, 0.08, 0]} color="#536070" />
    {[-0.44, -0.22, 0.0, 0.22, 0.44].map((rx, idx) => (
      <mesh key={`srib-${idx}`} position={[rx, 0.20, 0]} rotation={[0, Math.PI / 2, Math.PI]}>
        <torusGeometry args={[0.22, 0.018, 6, 14, Math.PI]} />
        <meshStandardMaterial color="#627082" roughness={0.9} />
      </mesh>
    ))}
    {/* Snapped mast stub & tattered sunken spar */}
    <Cyl r={0.022} h={0.68} pos={[0.10, 0.42, 0]} rot={[0.14, 0, -0.36]} color="#4B5666" />
    <Cyl r={0.016} h={0.74} pos={[-0.28, 0.18, 0.24]} rot={[1.35, 0.4, 0.5]} color="#4B5666" />
    {/* Extinguished iron lantern & anchor chain resting on sand */}
    <Box size={[0.09, 0.12, 0.09]} pos={[0.38, 0.07, 0.28]} rot={[0.4, 0.3, 1.2]} color="#46505E" />
    <mesh position={[0.62, 0.03, 0.22]} rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry args={[0.08, 0.014, 6, 16]} />
      <meshStandardMaterial color="#586474" roughness={0.85} />
    </mesh>
  </group>
);

/** Shot 13 — Surreal Mindscape #4: Clear Dark Ocean Mirror-Surface With 1 Lit Sailboat Above & 5 Sunken Hulls Beneath */
export const SurrealOceanSurfaceVsSunkenHullsSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const sailX = 0.82 + u * 0.64;
  return (
    <group>
      <mesh position={[0, 9.4, -21]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#526380" />
      </mesh>
      <mesh position={[0, 3.0, -19.6]} layers={LAYER_FX}>
        <planeGeometry args={[58, 5.8]} />
        <meshBasicMaterial color="#C89E7E" transparent opacity={0.26} />
      </mesh>

      {/* SEABED FLOOR (`y = -1.68`) BELOW THE CLEAR WATER: Sand ridges, rocks & 5 Sunken Wooden Ship Hulls */}
      <Box size={[26.0, 0.24, 18.0]} pos={[0, -1.80, -3.5]} color="#53647A" />
      <pointLight position={[-1.2, -0.45, -1.8]} color="#9EC0E6" intensity={2.8} distance={6.6} decay={1.7} />
      <pointLight position={[1.4, -0.45, -2.0]} color="#9EC0E6" intensity={2.8} distance={6.6} decay={1.7} />

      <SunkenBoatHullWreck pos={[-1.72, -1.66, -1.92]} rotY={0.44} tiltZ={0.32} scale={0.96} />
      <SunkenBoatHullWreck pos={[-0.24, -1.68, -1.68]} rotY={-0.36} tiltZ={-0.28} scale={1.04} />
      <SunkenBoatHullWreck pos={[1.28, -1.66, -1.86]} rotY={0.58} tiltZ={0.26} scale={0.98} />
      <SunkenBoatHullWreck pos={[-0.92, -1.68, -3.05]} rotY={-0.82} tiltZ={0.34} scale={0.88} />
      <SunkenBoatHullWreck pos={[2.16, -1.67, -2.88]} rotY={0.92} tiltZ={-0.30} scale={0.90} />

      {/* Submerged stone reef outcrops, broken ship steering helm & distant horizon lighthouse */}
      {[
        [-2.55, -2.35, 0.36],
        [0.52, -2.42, 0.30],
        [2.65, -1.95, 0.34],
      ].map(([rx, rz, rr], idx) => (
        <Box key={`reef-${idx}`} size={[rr * 2.1, rr * 1.1, rr * 1.6]} pos={[rx, -1.56, rz]} rot={[0.1, idx, 0.14]} color="#48566A" />
      ))}
      {/* Sunken wooden ship helm wheel half-buried in seabed sand */}
      <group position={[0.36, -1.52, -1.24]} rotation={[1.18, 0.42, 0.25]}>
        <mesh>
          <torusGeometry args={[0.24, 0.022, 8, 22]} />
          <meshStandardMaterial color="#586474" roughness={0.9} />
        </mesh>
        {[0, 0.785, 1.57, 2.356].map((ang, sIdx) => (
          <Cyl key={`hsp-${sIdx}`} r={0.010} h={0.54} pos={[0, 0, 0]} rot={[0, 0, ang]} color="#4E5A6A" />
        ))}
      </group>
      {/* Distant rocky headland & warm lighthouse tower on far right horizon (`x = 4.2, z = -10.5`) */}
      <group position={[4.25, 0.26, -10.5]}>
        <Box size={[2.8, 0.46, 1.8]} pos={[0, 0.18, 0]} color="#4D5A6E" />
        <Cyl r={0.22} r2={0.34} h={2.25} pos={[0.24, 1.48, 0]} color="#D8D2C4" />
        <Cyl r={0.24} h={0.28} pos={[0.24, 2.72, 0]} color="#485260" />
        <mesh position={[0.24, 2.72, 0]} layers={LAYER_FX}>
          <sphereGeometry args={[0.26, 12, 10]} />
          <meshBasicMaterial color="#FFE39C" transparent opacity={0.44} depthWrite={false} />
        </mesh>
      </group>

      {/* TRANSLUCENT WATERLINE SURFACE (`y = 0.28`) + Expanding Ripples + 1 Lit Sailboat Skimming Above */}
      <mesh position={[0, 0.28, -3.5]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <planeGeometry args={[26.0, 18.0]} />
        <meshBasicMaterial color="#6D8CB0" transparent opacity={0.24} depthWrite={false} />
      </mesh>
      {[0, 1, 2].map((rIdx) => {
        const p = (time * 0.34 + rIdx * 0.33) % 1;
        const rad = 0.35 + p * 2.15;
        return (
          <mesh key={`srip-${rIdx}`} position={[sailX, 0.286, -2.36]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
            <ringGeometry args={[rad, rad + 0.025, 28]} />
            <meshBasicMaterial color="#E4F0FC" transparent opacity={(1 - p) * 0.32} />
          </mesh>
        );
      })}
      <LitSurvivorSailboat pos={[sailX, 0.28, -2.36]} time={time} />

      {/* Left Weathered Timber Jetty Pier (`y = 0.42`, `x in [-2.35, -0.82]`) where Minh leans looking DOWN into the water */}
      <group position={[-1.56, 0, -0.78]}>
        <Box size={[1.52, 0.08, 2.56]} pos={[0, 0.38, 0]} color="#6E5642" />
        {Array.from({ length: 10 }).map((_, pIdx) => (
          <Box
            key={`jplank-${pIdx}`}
            size={[1.54, 0.018, 0.22]}
            pos={[0, 0.43, -1.12 + pIdx * 0.25]}
            color={pIdx % 2 === 0 ? "#7D634D" : "#6A5340"}
          />
        ))}
        {/* Deep wooden pier pilings descending all the way from y=0.42 down to seabed y=-1.68! */}
        {([-0.64, 0.64] as const).map((px) =>
          ([-1.05, 0.0, 1.05] as const).map((pz, zIdx) => (
            <Cyl key={`jpile-${px}-${zIdx}`} r={0.07} h={2.24} pos={[px, -0.68, pz]} color="#534032" />
          ))
        )}
        {/* Timber pier railing & iron mooring bollard on right inner edge (`xLocal = +0.68`) */}
        <Box size={[0.06, 0.86, 0.06]} pos={[0.68, 0.85, -1.08]} color="#5E4838" />
        <Box size={[0.06, 0.86, 0.06]} pos={[0.68, 0.85, 0.0]} color="#5E4838" />
        <Box size={[0.06, 0.86, 0.06]} pos={[0.68, 0.85, 1.08]} color="#5E4838" />
        <Box size={[0.07, 0.06, 2.32]} pos={[0.68, 1.26, 0]} color="#785D48" />
        <Cyl r={0.065} h={0.22} pos={[-0.48, 0.53, -0.88]} color="#48505C" />
        <Cyl r={0.085} h={0.04} pos={[-0.48, 0.64, -0.88]} color="#48505C" />
      </group>

      <AtmosphericParticles3D variant="fireflies" count={26} span={[8.4, 2.8, 5.2]} center={[0.2, -0.6, -2.2]} time={time} seed={5213} />
    </group>
  );
};

/** Shot 14 — Surreal Mindscape #5: Twilight Gallery of Silent Unreturned Frames & Unfinished Prototypes */
export const SurrealGalleryOfSilentUnreturnedFramesSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const plinths = [
    { x: -1.78, z: -0.65, artifact: "propeller" },
    { x: 1.78, z: -0.65, artifact: "wing" },
    { x: -1.86, z: -2.18, artifact: "frame" },
    { x: 1.86, z: -2.18, artifact: "gear" },
    { x: -1.94, z: -3.72, artifact: "wing" },
    { x: 1.94, z: -3.72, artifact: "frame" },
  ] as const;

  return (
    <group>
      <mesh position={[0, 9.2, -21]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#59576E" />
      </mesh>

      {/* Polished slate archive floor + muted ochre-burgundy runner carpet down the center aisle */}
      <Box size={[14.6, 0.22, 13.6]} pos={[0, -0.11, -2.4]} color="#6E7684" />
      <Box size={[1.56, 0.016, 11.2]} pos={[0, 0.008, -2.2]} color="#7C5652" shadow={false} />
      <Box size={[1.38, 0.018, 11.0]} pos={[0, 0.010, -2.2]} color="#8E6760" shadow={false} />
      {Array.from({ length: 12 }).map((_, idx) => (
        <Box
          key={`gseam-${idx}`}
          size={[12.8, 0.006, 0.022]}
          pos={[0, 0.004, 1.6 - idx * 0.90]}
          color="#565E6C"
          shadow={false}
        />
      ))}

      {/* Flanking Display Plinths & Wooden Easels Holding Unlit Frames & Broken Craft Artifacts (`x = ±1.85`) */}
      {plinths.map((pl, idx) => (
        <group key={`plinth-${idx}`} position={[pl.x, 0, pl.z]} rotation={[0, -Math.sign(pl.x) * 0.28, 0]}>
          <Box size={[0.58, 0.92, 0.52]} pos={[0, 0.46, 0]} color="#7C8492" />
          <Box size={[0.64, 0.06, 0.58]} pos={[0, 0.94, 0]} color="#646C7A" />
          {pl.artifact === "propeller" ? (
            <group position={[0, 1.18, 0]}>
              <Cyl r={0.07} h={0.10} pos={[0, 0, 0]} rot={[Math.PI / 2, 0, 0]} color="#B69458" />
              <Box size={[0.48, 0.07, 0.03]} pos={[-0.22, 0.06, 0]} rot={[0, 0, -0.22]} color="#6E543E" />
              {/* Second blade snapped short */}
              <Box size={[0.20, 0.07, 0.03]} pos={[0.12, -0.04, 0]} rot={[0, 0, -0.22]} color="#6E543E" />
            </group>
          ) : pl.artifact === "wing" ? (
            <group position={[0, 1.12, 0]} rotation={[0, 0, 0.18]}>
              <Box size={[0.52, 0.03, 0.16]} pos={[0, 0, 0]} color="#8C6E52" />
              {[-0.18, 0.0, 0.18].map((rx, rIdx) => (
                <Box key={`wr-${rIdx}`} size={[0.025, 0.06, 0.20]} pos={[rx, 0.03, 0]} color="#A88A6A" />
              ))}
            </group>
          ) : pl.artifact === "gear" ? (
            <mesh position={[0, 1.18, 0]}>
              <torusGeometry args={[0.17, 0.032, 8, 20, Math.PI * 1.45]} />
              <meshStandardMaterial color="#8E7652" roughness={0.7} />
            </mesh>
          ) : (
            /* Unlit empty portrait frame on wooden easel cradle */
            <group position={[0, 1.28, 0]} rotation={[-0.12, 0, 0]}>
              <Box size={[0.48, 0.04, 0.04]} pos={[0, 0.28, 0]} color="#644E3C" />
              <Box size={[0.48, 0.04, 0.04]} pos={[0, -0.28, 0]} color="#644E3C" />
              <Box size={[0.04, 0.56, 0.04]} pos={[-0.22, 0, 0]} color="#644E3C" />
              <Box size={[0.04, 0.56, 0.04]} pos={[0.22, 0, 0]} color="#644E3C" />
              <mesh>
                <planeGeometry args={[0.40, 0.48]} />
                <meshStandardMaterial color="#5A6474" roughness={0.9} />
              </mesh>
            </group>
          )}
        </group>
      ))}

      {/* Tall outer stone archive columns (`x = ±3.65`), stone architrave beams & floor museum uplights */}
      {([-3.65, 3.65] as const).map((cx) =>
        ([-0.8, -2.8, -4.8] as const).map((cz, zIdx) => (
          <group key={`gcol-${cx}-${zIdx}`} position={[cx, 0, cz]}>
            <Box size={[0.62, 0.22, 0.62]} pos={[0, 0.11, 0]} color="#5E6674" />
            <Cyl r={0.22} h={4.1} pos={[0, 2.26, 0]} color="#7D8594" />
            <Box size={[0.66, 0.22, 0.66]} pos={[0, 4.42, 0]} color="#8C94A4" />
          </group>
        ))
      )}
      <Box size={[0.32, 0.28, 6.4]} pos={[-3.65, 4.66, -2.8]} color="#6E7684" />
      <Box size={[0.32, 0.28, 6.4]} pos={[3.65, 4.66, -2.8]} color="#6E7684" />
      {[-0.65, -2.18, -3.72].map((uz, uIdx) => (
        <React.Fragment key={`upl-${uIdx}`}>
          <pointLight position={[-1.45, 0.45, uz]} color="#D8C49E" intensity={1.4} distance={3.2} decay={2.0} />
          <pointLight position={[1.45, 0.45, uz]} color="#D8C49E" intensity={1.4} distance={3.2} decay={2.0} />
        </React.Fragment>
      ))}
      <SurrealFloatingFrames time={time} seed={5214} count={8} warmColor="#E6C288" />
      <AtmosphericParticles3D variant="memory-petals" count={26} span={[7.8, 3.6, 6.8]} center={[0, 1.9, -2.4]} time={time} seed={5215} />
    </group>
  );
};

/** Shot 15 — Evening `<CommuterTrainCar3D>`: Folding Away the Gilded Playbook & Opening the Grid Engineering Notebook */
export const EveningTrainCarDiscardingHypeBookSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const strapSway = Math.sin(time * 2.3) * 0.08;
  return (
    <group>
      <mesh position={[0, 9.2, -20]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#5A6680" />
      </mesh>
      {/* Streaming evening amber city window streaks rushing past behind the train (`z = -4.2`) */}
      {Array.from({ length: 14 }).map((_, idx) => {
        const sx = ((((idx * 1.9 - time * 3.6) % 18) + 18) % 18) - 9;
        return (
          <mesh key={`streak-${idx}`} position={[sx, 1.55 + (idx % 3) * 0.48, -4.15]} layers={LAYER_FX}>
            <planeGeometry args={[0.92, 0.14]} />
            <meshBasicMaterial color={idx % 2 === 0 ? "#FFD694" : "#9CC0E8"} transparent opacity={0.42} />
          </mesh>
        );
      })}

      {/* Station track gravel ballast, platform canopy columns & vintage station clock visible outside rear windows */}
      <Box size={[18.0, 0.24, 7.6]} pos={[0, -0.64, -0.4]} color="#5E6674" />
      <Box size={[18.0, 0.08, 0.10]} pos={[0, -0.48, 0.92]} color="#7E8896" />
      {[-3.4, 0.0, 3.4].map((px, pIdx) => (
        <group key={`plat-${pIdx}`} position={[px, -0.52, -2.95]}>
          <Cyl r={0.12} h={3.65} pos={[0, 1.82, 0]} color="#4D5664" />
          <Box size={[2.8, 0.14, 0.24]} pos={[0, 3.66, 0]} color="#5C6676" />
        </group>
      ))}
      <group position={[1.45, 2.28, -2.85]}>
        <Cyl r={0.22} h={0.08} pos={[0, 0, 0]} rot={[Math.PI / 2, 0, 0]} color="#464E5A" />
        <Cyl r={0.18} h={0.09} pos={[0, 0, 0]} rot={[Math.PI / 2, 0, 0]} color="#EFE8D8" />
        <Box size={[0.016, 0.12, 0.02]} pos={[0, 0.04, 0.05]} color="#2B3038" />
        <Box size={[0.016, 0.09, 0.02]} pos={[0.04, -0.01, 0.05]} rot={[0, 0, -1.1]} color="#2B3038" />
      </group>

      {/* Pierced-Window Commuter Train Car (`doorOpen={0.95}` so center doorway x in [-0.82, +0.82] is 100% unobstructed!) */}
      <CommuterTrainCar3D
        pos={[0, -0.52, -0.16]}
        bodyColor="#5B728A"
        stripeColor="#D8A85E"
        doorOpen={0.95}
      />

      {/* Interior Swaying Transit Hand-Straps & Overhead Grab Rail */}
      <Cyl r={0.014} h={5.6} pos={[0, 2.04, -0.46]} rot={[0, 0, Math.PI / 2]} color="#B8C2CE" />
      {[-1.65, -0.95, -0.12, 0.65, 1.48].map((hx, idx) => (
        <TransitHandStrap
          key={`strap-${idx}`}
          pos={[hx, 2.02, -0.46]}
          sway={strapSway * (idx % 2 === 0 ? 1 : -0.85)}
          strapLen={0.19}
        />
      ))}

      {/* Minh's leather canvas satchel on the blue train seat beside him (`x = 0.08, y = 0.50, z = -1.04`) with gold book tucked inside */}
      <group position={[0.12, 0.48, -1.02]} rotation={[0, -0.18, 0]}>
        <Box size={[0.32, 0.24, 0.16]} pos={[0, 0.12, 0]} color="#6E533E" />
        <Box size={[0.24, 0.05, 0.18]} pos={[0, 0.25, 0.01]} rot={[0.18, 0, 0]} color="#C8A252" />
      </group>

      {/* Fellow evening commuters seated on left & right wings of the longitudinal bench */}
      <ProceduralNPC
        pos={[-1.58, 0.10, -1.02]}
        rotY={0.04}
        seed={5219}
        mode="stand"
        poseOverride={POSES.sitHoldPhone}
        isBlank={true}
        time={time}
      />
      <ProceduralNPC
        pos={[1.48, 0.10, -1.02]}
        rotY={-0.06}
        seed={5220}
        mode="stand"
        poseOverride={POSES.sitSlumpHandsDown}
        isBlank={true}
        time={time}
      />
    </group>
  );
};

/** Shot 16 — Late-Dusk Timber & Mechanical Workshop: Carrying Out the Box of Flashy Trophies & Gilded Manuals */
export const StudioClearingHypeBooksCarrySet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      {/* Timber workshop plank floor + warm painted brick/plaster walls */}
      <Box size={[11.6, 0.22, 8.4]} pos={[0, -0.11, -1.0]} color="#7D6753" />
      {Array.from({ length: 15 }).map((_, idx) => (
        <Box
          key={`wplank-${idx}`}
          size={[0.018, 0.006, 7.8]}
          pos={[-4.5 + idx * 0.64, 0.004, -1.0]}
          color="#5A4839"
          shadow={false}
        />
      ))}
      <Box size={[11.6, 3.85, 0.24]} pos={[0, 1.92, -2.72]} color="#9C9388" />
      <Box size={[0.24, 3.85, 8.4]} pos={[-4.45, 1.92, -1.0]} color="#8E867C" />
      <Box size={[0.24, 3.85, 8.4]} pos={[4.45, 1.92, -1.0]} color="#8E867C" />
      <RoomTrim w={8.9} d={7.8} h={3.7} backZ={-2.72} leftX={-4.45} color="#5E4C3E" />

      {/* Left Clean Craft Workbench (`z = -1.86`, well behind walk lane `z = -0.82`!) + Wall Pegboard of Real Tools */}
      <group position={[-1.65, 0, -1.92]}>
        <Box size={[1.76, 0.06, 0.64]} pos={[0, 0.78, 0]} color="#7C5F47" />
        {([-0.78, 0.78] as const).map((lx) =>
          ([-0.26, 0.26] as const).map((lz, zIdx) => (
            <Box key={`tbleg-${lx}-${zIdx}`} size={[0.065, 0.76, 0.065]} pos={[lx, 0.38, lz]} color="#5A4434" />
          ))
        )}
        {/* Cast-iron bench vise, brass calipers & clean grid blueprint left ready on workbench */}
        <Box size={[0.18, 0.14, 0.22]} pos={[-0.68, 0.86, 0.24]} color="#4E5866" />
        <Box size={[0.68, 0.008, 0.42]} pos={[0.12, 0.816, 0]} color="#EAE3D4" />
        <Cyl r={0.008} h={0.26} pos={[0.38, 0.825, 0.05]} rot={[0, 0.3, Math.PI / 2]} color="#D6B266" />
      </group>

      {/* Wall Pegboard mounted above workbench (`[-1.65, 1.88, -2.56]`): hand saw, square, chisels & clamps */}
      <group position={[-1.65, 1.88, -2.56]}>
        <Box size={[1.72, 0.96, 0.04]} pos={[0, 0, 0]} color="#8A7056" />
        {/* Carpenter's L-square */}
        <Box size={[0.34, 0.04, 0.02]} pos={[-0.56, 0.24, 0.03]} color="#A8B2BE" />
        <Box size={[0.04, 0.42, 0.02]} pos={[-0.71, 0.05, 0.03]} color="#A8B2BE" />
        {/* Hand saw blade + wooden grip */}
        <Box size={[0.14, 0.48, 0.015]} pos={[-0.22, 0.04, 0.03]} color="#9BA6B4" />
        <Box size={[0.16, 0.12, 0.03]} pos={[-0.22, 0.30, 0.035]} color="#684C38" />
        {/* Row of 4 wood chisels & wrenches */}
        {[0.08, 0.22, 0.36, 0.50].map((cx, cIdx) => (
          <group key={`chis-${cIdx}`} position={[cx, 0.10, 0.03]}>
            <Cyl r={0.018} h={0.14} pos={[0, 0.14, 0]} color="#76563E" />
            <Box size={[0.022, 0.22, 0.01]} pos={[0, -0.04, 0]} color="#AEB8C4" />
          </group>
        ))}
      </group>

      {/* Dusk city window, wall AC, engineering bookshelf & right-side wooden storage/discard crate */}
      <DetailedCityWindow
        pos={[0.48, 1.88, -2.58]}
        w={1.86}
        h={1.72}
        skyColor="#687A96"
        curtainColor="#7A8290"
        isNight={false}
      />
      <WallACUnit pos={[2.45, 2.86, -2.48]} />
      <StuffedBookshelf pos={[2.55, 0, -2.22]} w={1.16} h={2.04} />

      {/* Vertical spruce lumber rack on far left + discard wooden bin on right (`[1.68, 0, -0.82]`) */}
      <group position={[-3.38, 0, -1.96]}>
        {[-0.24, -0.08, 0.08, 0.24].map((lx, idx) => (
          <Box
            key={`lumb-${idx}`}
            size={[0.11, 2.15 + (idx % 2) * 0.22, 0.04]}
            pos={[lx, 1.08, 0]}
            rot={[-0.08, 0, 0]}
            color={idx % 2 === 0 ? "#B89A74" : "#A68862"}
          />
        ))}
      </group>
      <group position={[1.76, 0, -0.84]} rotation={[0, -0.22, 0]}>
        <Box size={[0.66, 0.54, 0.52]} pos={[0, 0.27, 0]} color="#6E5642" />
        <Box size={[0.68, 0.05, 0.54]} pos={[0, 0.52, 0]} color="#5A4534" />
      </group>

      <pointLight position={[-0.4, 2.65, -1.2]} color="#FAD08E" intensity={2.9} distance={6.8} decay={1.8} />
      <AtmosphericParticles3D variant="dust-motes" count={18} span={[5.6, 2.6, 3.6]} center={[0, 1.5, -1.2]} time={time} seed={5216} />
    </group>
  );
};

/** Shot 17 — Late-Night Drafting & Craft Bench: Fitting Solid Brass Armor Onto the Engine Core & Wing Root */
export const WaldPrincipleEngineReinforcementDeskSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const tableW = 1.68;
  const tableD = 0.68;
  const coreGlow = 0.26 + 0.12 * Math.sin(time * 2.8);
  return (
    <group>
      <Box size={[10.8, 0.22, 8.2]} pos={[0, -0.11, -1.0]} color="#786350" />
      {Array.from({ length: 14 }).map((_, idx) => (
        <Box
          key={`rplank-${idx}`}
          size={[0.018, 0.006, 7.6]}
          pos={[-4.2 + idx * 0.64, 0.004, -1.0]}
          color="#564537"
          shadow={false}
        />
      ))}
      <Box size={[10.8, 3.8, 0.24]} pos={[0, 1.9, -2.68]} color="#8E867E" />
      <Box size={[0.24, 3.8, 8.2]} pos={[-4.25, 1.9, -1.0]} color="#827B74" />
      <Box size={[0.24, 3.8, 8.2]} pos={[4.25, 1.9, -1.0]} color="#827B74" />
      <RoomTrim w={8.5} d={7.6} h={3.65} backZ={-2.68} leftX={-4.25} color="#584638" />

      {/* Background workshop shelves, structural diagram pinboard & night window */}
      <DetailedCityWindow
        pos={[-2.08, 1.86, -2.54]}
        w={1.84}
        h={1.74}
        skyColor="#4B6284"
        curtainColor="#647082"
        isNight={true}
      />
      <StuffedBookshelf pos={[2.28, 0, -2.18]} w={1.18} h={2.02} />
      <group position={[0.22, 2.02, -2.54]}>
        <Box size={[1.42, 0.88, 0.04]} pos={[0, 0, 0]} color="#5C4738" />
        <Box size={[1.32, 0.78, 0.045]} pos={[0, 0, 0.005]} color="#485B70" />
        {/* White blueprint cross-lines & golden engine-nacelle armor circles (zero text!) */}
        <mesh position={[0, 0, 0.032]} layers={LAYER_FX}>
          <planeGeometry args={[1.12, 0.016]} />
          <meshBasicMaterial color="#DCE8F4" transparent opacity={0.65} />
        </mesh>
        {([-0.28, 0.28] as const).map((cx, idx) => (
          <mesh key={`bcir-${idx}`} position={[cx, 0.02, 0.034]} layers={LAYER_FX}>
            <ringGeometry args={[0.13, 0.16, 24]} />
            <meshBasicMaterial color="#F2CC74" />
          </mesh>
        ))}
      </group>

      {/* OPEN-UNDERNEATH 4-LEGGED OAK WORKBENCH at [0, 0, -0.96] (w=1.68, d=0.68 -> back edge -1.30; Minh sits at z=-1.42!) */}
      <group position={[0, 0, -0.96]}>
        <Box size={[tableW, 0.055, tableD]} pos={[0, 0.725, 0]} color="#7A5E46" />
        {([-0.76, 0.76] as const).map((lx) =>
          ([-0.27, 0.27] as const).map((lz, zIdx) => (
            <Box key={`mleg-${lx}-${zIdx}`} size={[0.065, 0.70, 0.065]} pos={[lx, 0.35, lz]} color="#584333" />
          ))
        )}
        {/* Workshop wooden chair centered behind table at [0, 0, -0.48] (`world z = -1.44`) */}
        <group position={[0, 0, -0.48]}>
          <Box size={[0.44, 0.05, 0.42]} pos={[0, 0.44, 0]} color="#664E3B" />
          {([-0.18, 0.18] as const).map((lx) =>
            ([-0.17, 0.17] as const).map((lz, zIdx) => (
              <Box key={`mcleg-${lx}-${zIdx}`} size={[0.05, 0.44, 0.05]} pos={[lx, 0.22, lz]} color="#4E3B2D" />
            ))
          )}
          <Box size={[0.42, 0.08, 0.04]} pos={[0, 0.84, -0.19]} color="#664E3B" />
          <Box size={[0.045, 0.40, 0.045]} pos={[-0.17, 0.65, -0.19]} color="#4E3B2D" />
          <Box size={[0.045, 0.40, 0.045]} pos={[0.17, 0.65, -0.19]} color="#4E3B2D" />
        </group>

        {/* Articulated brass gooseneck desk lamp on left corner (half-sphere shade + warm bulb — zero coneGeometry!) */}
        <group position={[-0.62, 0.755, -0.14]}>
          <Cyl r={0.09} h={0.03} pos={[0, 0.015, 0]} color="#4A525C" />
          <Cyl r={0.012} h={0.34} pos={[0.04, 0.18, 0.02]} rot={[0, 0, -0.24]} color="#B8985A" />
          <Cyl r={0.012} h={0.26} pos={[0.16, 0.38, 0.04]} rot={[0, 0, -0.92]} color="#B8985A" />
          <group position={[0.28, 0.42, 0.05]} rotation={[0.18, 0, -0.48]}>
            <mesh>
              <sphereGeometry args={[0.11, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.52]} />
              <meshStandardMaterial color="#4C665A" roughness={0.75} side={THREE.DoubleSide} />
            </mesh>
            <mesh position={[0, -0.02, 0]} layers={LAYER_FX}>
              <sphereGeometry args={[0.042, 10, 8]} />
              <meshBasicMaterial color="#FFF4CE" />
            </mesh>
          </group>
          <pointLight position={[0.30, 0.36, 0.08]} color="#F8CA80" intensity={3.2} distance={4.8} decay={1.8} />
        </group>

        {/* Precision blueprint mat, reinforced craft `VintageBomberModel3D` + concentric brass nacelle armor collars */}
        <Box size={[0.96, 0.008, 0.44]} pos={[0.02, 0.756, 0.02]} color="#4A645A" shadow={false} />
        <Cyl r={0.075} h={0.02} pos={[0.02, 0.766, 0.04]} color="#5A4535" />
        <Cyl r={0.012} h={0.10} pos={[0.02, 0.816, 0.04]} color="#B89858" />
        <group position={[0.02, 0.88, 0.04]} rotation={[0, 0.22, 0]}>
          <VintageBomberModel3D
            pos={[0, 0, 0]}
            scale={0.42}
            showRedHits={false}
            brokenWing={false}
            time={time}
          />
          {([-0.285, 0.285] as const).map((nx, idx) => (
            <mesh key={`nring-${idx}`} position={[nx, -0.008, 0.13]}>
              <torusGeometry args={[0.066, 0.011, 8, 20]} />
              <meshStandardMaterial color="#E6BE66" roughness={0.42} metalness={0.38} />
            </mesh>
          ))}
          <mesh position={[0, 0.02, 0.14]} layers={LAYER_FX}>
            <sphereGeometry args={[0.18, 12, 10]} />
            <meshBasicMaterial color="#FFE29A" transparent opacity={coreGlow} depthWrite={false} />
          </mesh>
        </group>

        {/* Brass strips, calipers, wood plane & steaming mug on right side of workbench */}
        <Box size={[0.18, 0.012, 0.06]} pos={[0.42, 0.760, 0.08]} rot={[0, 0.24, 0]} color="#D8B262" />
        <Box size={[0.16, 0.012, 0.05]} pos={[0.46, 0.760, -0.02]} rot={[0, -0.18, 0]} color="#C8A254" />
        <Box size={[0.24, 0.028, 0.18]} pos={[-0.36, 0.768, 0.10]} rot={[0, 0.12, 0]} color="#EAE3D4" />
        <DrinkMugProp pos={[0.64, 0.755, -0.12]} seed={5217} steam={true} time={time} />
      </group>

      {/* Left auxiliary benchtop drill-press cart & wood shavings on workshop floor */}
      <group position={[-1.78, 0, -1.18]} rotation={[0, 0.26, 0]}>
        <Box size={[0.68, 0.72, 0.48]} pos={[0, 0.36, 0]} color="#5E6874" />
        <Box size={[0.72, 0.04, 0.52]} pos={[0, 0.74, 0]} color="#785D46" />
        {/* Benchtop precision drill-press column & head */}
        <Box size={[0.24, 0.03, 0.30]} pos={[0, 0.775, 0]} color="#48505C" />
        <Cyl r={0.024} h={0.56} pos={[0, 1.05, -0.08]} color="#9BA6B4" />
        <Box size={[0.18, 0.14, 0.32]} pos={[0, 1.28, -0.02]} color="#53665C" />
        <Cyl r={0.016} h={0.14} pos={[0, 1.15, 0.08]} color="#8E98A6" />
        {/* Glass jar of brass rivets */}
        <Cyl r={0.05} h={0.11} pos={[0.22, 0.815, 0.10]} color="#D6B46A" />
      </group>
      {[
        [-0.58, -0.52],
        [0.44, -0.48],
        [0.72, -1.18],
      ].map(([sx, sz], sIdx) => (
        <mesh key={`shav-${sIdx}`} position={[sx, 0.014, sz]} rotation={[Math.PI / 2, 0, sIdx]} >
          <torusGeometry args={[0.045, 0.008, 6, 14, Math.PI * 1.4]} />
          <meshStandardMaterial color="#C8AE86" roughness={0.9} />
        </mesh>
      ))}
      <WallACUnit pos={[2.25, 2.84, -2.44]} />
      <AtmosphericParticles3D variant="dust-motes" count={18} span={[4.6, 2.4, 3.2]} center={[0, 1.4, -1.0]} time={time} seed={5277} />
    </group>
  );
};

/** Shot 18 — Rainy Midnight `<StreetNoodleCartProp>`: Listening to the Veteran Carpenter Mentor's Survival Scars */
export const RainyMidnightNoodleStallVeteranMentorSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      <mesh position={[0, 9.4, -20]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#4E6282" />
      </mesh>

      {/* Wet midnight street & tiled alley sidewalk */}
      <Box size={[22.0, 0.20, 5.8]} pos={[0, -0.14, 1.95]} color="#566274" />
      <Box size={[22.0, 0.24, 5.6]} pos={[0, -0.10, -1.45]} color="#747F8E" />
      <Box size={[22.0, 0.14, 0.16]} pos={[0, -0.01, 0.42]} color="#8C96A4" />
      {[
        [-1.35, 0.14, 0.56],
        [0.62, 0.18, 0.64],
      ].map(([px, pz, rad], idx) => (
        <mesh key={`npud-${idx}`} position={[px, 0.025, pz]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
          <circleGeometry args={[rad, 24]} />
          <meshBasicMaterial color="#C6A26E" transparent opacity={0.30} />
        </mesh>
      ))}

      {/* Urban apartment facades, steaming StreetNoodleCartProp (`x = 1.42`) & vendor NPC */}
      <UrbanApartmentFacade pos={[-3.4, 0, -5.8]} width={8.2} height={9.2} seed={5284} isNight={true} floors={4} cols={5} />
      <UrbanApartmentFacade pos={[4.4, 0, -6.2]} width={8.2} height={9.4} seed={5285} isNight={true} floors={4} cols={5} />
      <StreetNoodleCartProp pos={[1.42, 0.02, -1.42]} rotY={-0.28} time={time} />
      <ProceduralNPC
        pos={[1.54, 0.02, -2.04]}
        rotY={-0.24}
        seed={5286}
        mode="stand"
        poseOverride={POSES.standElbowsOut}
        isBlank={false}
        time={time}
      />

      {/* OPEN-UNDERNEATH 4-LEGGED FOLDING TABLE at [-0.42, 0, -0.74], w=1.16, d=0.64 (back edge -1.06 -> seats at z=-1.18, 12cm clear!) */}
      <group position={[-0.42, 0.02, -0.74]}>
        <Box size={[1.16, 0.04, 0.64]} pos={[0, 0.70, 0]} color="#7A5D46" />
        {([-0.50, 0.50] as const).map((lx) =>
          ([-0.26, 0.26] as const).map((lz, zIdx) => (
            <Cyl key={`nleg-${lx}-${zIdx}`} r={0.022} h={0.69} pos={[lx, 0.345, lz]} color="#4A525E" />
          ))
        )}
        {/* Two low wooden stools behind back edge at xLocal = -0.30 & +0.32 (`world x = -0.72 & -0.10, world z = -1.20`) */}
        {([-0.30, 0.32] as const).map((sx, sIdx) => (
          <group key={`nstool-${sIdx}`} position={[sx, 0, -0.46]}>
            <Cyl r={0.18} h={0.04} pos={[0, 0.44, 0]} color="#6C513D" />
            {([-0.11, 0.11] as const).map((lx) =>
              ([-0.10, 0.10] as const).map((lz, zIdx) => (
                <Cyl key={`nsl-${lx}-${zIdx}`} r={0.02} h={0.44} pos={[lx, 0.22, lz]} color="#4C392B" />
              ))
            )}
          </group>
        ))}

        {/* Two steaming ceramic noodle bowls, chopstick tube & chili/vinegar jars */}
        {([-0.30, 0.32] as const).map((bx, bIdx) => (
          <group key={`nbowl-${bIdx}`} position={[bx, 0.72, -0.06]}>
            <Cyl r={0.105} r2={0.068} h={0.07} pos={[0, 0.035, 0]} color="#EFE9DC" />
            <Cyl r={0.092} r2={0.092} h={0.014} pos={[0, 0.062, 0]} color="#D6A266" />
            {[0, 1].map((st) => {
              const p = (time * 0.44 + bIdx * 0.35 + st * 0.5) % 1;
              return (
                <mesh
                  key={`st-${st}`}
                  position={[Math.sin(p * 5 + bIdx) * 0.03, 0.10 + p * 0.28, 0]}
                  layers={LAYER_FX}
                >
                  <sphereGeometry args={[0.024 + p * 0.032, 8, 8]} />
                  <meshBasicMaterial color="#FFFDF6" transparent opacity={(1 - p) * 0.30} depthWrite={false} />
                </mesh>
              );
            })}
          </group>
        ))}
        <Cyl r={0.040} h={0.13} pos={[0.02, 0.785, 0.12]} color="#5C4838" />
        <Cyl r={0.032} h={0.10} pos={[-0.08, 0.77, 0.14]} color="#9E4E3E" />
      </group>

      {/* Supply crates & cylindrical propane tank beside noodle cart + distant night pedestrian lane */}
      <group position={[2.62, 0.02, -1.72]} rotation={[0, -0.22, 0]}>
        <Box size={[0.42, 0.28, 0.34]} pos={[0, 0.14, 0]} color="#5C748C" />
        <Box size={[0.40, 0.26, 0.32]} pos={[0.02, 0.41, -0.01]} rot={[0, 0.12, 0]} color="#8C6B4E" />
        <Cyl r={0.14} h={0.48} pos={[-0.38, 0.24, 0.08]} color="#6B7886" />
        <Cyl r={0.07} h={0.08} pos={[-0.38, 0.51, 0.08]} color="#4A5462" />
      </group>
      <StreetLampProp pos={[-2.68, 0.02, -1.58]} height={4.3} lit={true} />
      <VintageBicycleProp pos={[-2.18, 0.02, -1.36]} rotY={0.32} frameColor="#5B7388" />
      <PainterlyTree pos={[-4.25, 0.02, -1.75]} seed={5287} mood="rainy" scale={1.14} time={time} />
      <OverheadWires y={4.4} spanX={14} zPositions={[-1.8, -0.4]} sag={0.32} />
      <ProceduralNPC lane={[[-15, 0.02, -3.3], [15, 0.02, -3.3]]} speed={0.76} seed={5288} isBlank={true} time={time} />
    </group>
  );
};
