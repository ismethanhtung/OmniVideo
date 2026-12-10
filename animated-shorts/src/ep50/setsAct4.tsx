// EP50 Act IV — Auteur Engine v3.1 (Surreal Mirror Doors Master Key, Dawn Lobby Shelter Door, Cloud-Bridge Train & Top-Floor Sunrise Terrace Finale)
// Topic: "Chiếc chìa khóa tổng giữ cửa cho người đi sau & bản lĩnh tử tế khi nắm quyền"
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
  DrinkMugProp,
  GlassElevatorCar3D,
  OverheadWires,
  PainterlyTree,
  ParkBenchProp,
  ProceduralNPC,
  StreetLampProp,
  StreetNoodleCartProp,
  SurrealFloatingFrames,
  SurrealMirrorWaterFloor,
  UrbanApartmentFacade,
  VintageBicycleProp,
} from "../engine/ling/decor3d";

export const surrealMirrorDoorsMasterKeyLook: Look = {
  ...nostalgicDuskLook,
  fog: "#54627A",
  fogNear: 7.0,
  fogFar: 30,
  sun: { pos: [-1.8, 5.4, 3.6], color: "#FFD69A", intensity: 1.48, shadow: 14 },
  hemi: { sky: "#B2A8BE", ground: "#4C586E", intensity: 0.83 },
  ambient: 0.19,
  exposure: 1.00,
  bloom: 0.52,
  aperture: 0.36,
};

export const dawnLobbyShelterDoorLook: Look = {
  ...mutedOfficeLook,
  fog: "#7C889A",
  fogNear: 6.8,
  fogFar: 29,
  sun: { pos: [2.4, 5.2, 3.4], color: "#FFE0AE", intensity: 1.46, shadow: 14 },
  hemi: { sky: "#BCC8D8", ground: "#5C6676", intensity: 0.84 },
  ambient: 0.19,
  exposure: 1.00,
  bloom: 0.46,
  aperture: 0.38,
};

export const surrealSkylineBridgeDawnTrainLook: Look = {
  ...nostalgicDuskLook,
  fog: "#6A6880",
  fogNear: 7.4,
  fogFar: 32,
  sun: { pos: [1.6, 6.2, -12.0], color: "#FFD8A2", intensity: 1.62, shadow: 15 },
  hemi: { sky: "#C8B4BE", ground: "#566078", intensity: 0.84 },
  ambient: 0.19,
  exposure: 1.00,
  bloom: 0.50,
  aperture: 0.36,
};

export const topFloorTerraceSunriseLook: Look = {
  ...melancholyAlleyLook,
  fog: "#C4A88E",
  fogNear: 7.6,
  fogFar: 34,
  sun: { pos: [2.2, 6.8, -14.0], color: "#FFDAA4", intensity: 1.72, shadow: 15 },
  hemi: { sky: "#DEC6AE", ground: "#626C80", intensity: 0.86 },
  ambient: 0.19,
  exposure: 1.00,
  bloom: 0.50,
  aperture: 0.36,
};

export const macroDawnTerraceCloseUpLook: Look = {
  ...melancholyAlleyLook,
  fog: "#CAAD92",
  fogNear: 6.8,
  fogFar: 30,
  sun: { pos: [1.8, 5.2, -6.0], color: "#FFE0AC", intensity: 1.68, shadow: 12 },
  hemi: { sky: "#E4CCB2", ground: "#666E80", intensity: 0.86 },
  ambient: 0.20,
  exposure: 1.00,
  bloom: 0.50,
  aperture: 0.44,
};

export const craneFinaleMorningMetropolisLook: Look = {
  ...melancholyAlleyLook,
  fog: "#CBB094",
  fogNear: 8.2,
  fogFar: 36,
  sun: { pos: [-2.4, 7.6, -16.0], color: "#FFDCA6", intensity: 1.76, shadow: 16 },
  hemi: { sky: "#E4CCB0", ground: "#5E6A7E", intensity: 0.86 },
  ambient: 0.20,
  exposure: 1.00,
  bloom: 0.50,
  aperture: 0.34,
};

/** Freestanding Carved Walnut-and-Brass Doorway on Mirror Water that Swings Open & Stays Propped with Golden Light */
const ProppedOpenMirrorDoorway: React.FC<{ pos: V3; rotY?: number; openAmt: number }> = ({
  pos,
  rotY = 0,
  openAmt,
}) => {
  const angle = 0.25 + Math.max(0, Math.min(1, openAmt)) * 0.95;
  return (
    <group position={pos} rotation={[0, rotY, 0]}>
      {/* Threshold stone step + brass doorpost jambs */}
      <Box size={[1.28, 0.10, 0.34]} pos={[0, 0.05, 0]} color="#6E7888" />
      <Box size={[0.11, 2.38, 0.16]} pos={[-0.54, 1.24, 0]} color="#68503E" />
      <Box size={[0.11, 2.38, 0.16]} pos={[0.54, 1.24, 0]} color="#68503E" />
      <Box size={[1.26, 0.14, 0.20]} pos={[0, 2.46, 0]} color="#7A5E48" />
      {/* Warm golden light curtain spilling out of the unlocked doorway */}
      <mesh position={[0, 1.22, -0.02]} layers={LAYER_FX}>
        <planeGeometry args={[0.96, 2.24]} />
        <meshBasicMaterial color="#FFE2A4" transparent opacity={0.18 + openAmt * 0.24} />
      </mesh>
      {/* Swinging paneled timber door leaf + brass master keyhole plate */}
      <group position={[-0.48, 0.10, 0.04]} rotation={[0, -angle, 0]}>
        <Box size={[0.96, 2.24, 0.06]} pos={[0.48, 1.12, 0]} color="#7D604A" />
        <Box size={[0.72, 0.86, 0.08]} pos={[0.48, 1.56, 0]} color="#6C523E" />
        <Box size={[0.72, 0.78, 0.08]} pos={[0.48, 0.60, 0]} color="#6C523E" />
        <Cyl r={0.028} h={0.09} pos={[0.84, 1.06, 0]} rot={[Math.PI / 2, 0, 0]} color="#D4AE66" />
      </group>
      {/* Brass doorstop wedge holding the door open for those behind */}
      <Box size={[0.10, 0.05, 0.16]} pos={[-0.14, 0.12, 0.26]} rot={[0, 0.35, 0]} color="#C8A25E" />
    </group>
  );
};

/** Architectural Rooftop Stone & Brass Parapet Rail (waist-high y=1.02 so faces are 100% clear!) */
const ArchitecturalTerraceParapet: React.FC<{ z: number; width?: number }> = ({ z, width = 10.4 }) => (
  <group position={[0, 0, z]}>
    <Box size={[width, 0.34, 0.24]} pos={[0, 0.17, 0]} color="#8A8278" />
    <Box size={[width, 0.08, 0.28]} pos={[0, 0.36, 0]} color="#9C9286" />
    <Box size={[width, 0.06, 0.10]} pos={[0, 1.02, 0]} color="#C49E5C" />
    {Array.from({ length: 15 }).map((_, bIdx) => {
      const bx = -width * 0.46 + bIdx * ((width * 0.92) / 14);
      return <Cyl key={`bal-${bIdx}`} r={0.018} h={0.62} pos={[bx, 0.69, 0]} color="#485260" />;
    })}
    {[-width * 0.48, -width * 0.18, width * 0.18, width * 0.48].map((px, pIdx) => (
      <Box key={`pcol-${pIdx}`} size={[0.24, 1.08, 0.26]} pos={[px, 0.54, 0]} color="#7D756C" />
    ))}
  </group>
);

/** Shot 19 — Surreal Mindscape #5: Endless Mirror-Water Avenue of Unlocked Doors & Floating Frames */
export const SurrealMirrorDoorsMasterKeyWalkSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  return (
    <group>
      <mesh position={[0, 9.2, -22]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#526482" />
      </mesh>
      <SurrealMirrorWaterFloor
        time={time}
        color="#42546E"
        rippleCenters={[
          [0, -0.6],
          [0, -2.4],
          [-1.6, -1.5],
          [1.6, -1.5],
        ]}
        paperBoats={[
          { pos: [-1.15, 0, -0.45], rotY: 0.28, glow: "#FFE29A" },
          { pos: [1.22, 0, -1.65], rotY: -0.34, glow: "#FFE29A" },
          { pos: [-1.28, 0, -3.15], rotY: 0.42, glow: "#FFD484" },
        ]}
      />

      {/* Shallow stepping-stone causeway right down the center (`y = 0.02`) + low brass wayfinding bollards */}
      {[-4.2, -3.0, -1.8, -0.6, 0.6].map((sz, sIdx) => (
        <group key={`stone-${sIdx}`} position={[0, 0, sz]}>
          <Box size={[1.36, 0.04, 0.86]} pos={[0, 0.02, 0]} color="#68768A" />
          <Box size={[1.24, 0.015, 0.74]} pos={[0, 0.045, 0]} color="#78869A" />
          {([-0.92, 0.92] as const).map((bx, bIdx) => (
            <group key={`bol-${bIdx}`} position={[bx, 0, 0]}>
              <Cyl r={0.028} r2={0.036} h={0.44} pos={[0, 0.22, 0]} color="#546072" />
              <Box size={[0.09, 0.11, 0.09]} pos={[0, 0.48, 0]} color="#B89252" />
              <mesh position={[0, 0.48, 0]} layers={LAYER_FX}>
                <sphereGeometry args={[0.032, 8, 8]} />
                <meshBasicMaterial color="#FFE6A8" />
              </mesh>
            </group>
          ))}
        </group>
      ))}

      {/* Distant monumental dawn sanctuary archway at end of causeway (`z = -6.8`) */}
      <group position={[0, 0, -6.8]}>
        <Box size={[0.52, 4.2, 0.52]} pos={[-1.65, 2.1, 0]} color="#5E6E86" />
        <Box size={[0.52, 4.2, 0.52]} pos={[1.65, 2.1, 0]} color="#5E6E86" />
        <Box size={[3.95, 0.48, 0.56]} pos={[0, 4.28, 0]} color="#687890" />
        <mesh position={[0, 2.05, -0.05]} layers={LAYER_FX}>
          <planeGeometry args={[2.76, 4.02]} />
          <meshBasicMaterial color="#FFE0A0" transparent opacity={0.26} />
        </mesh>
      </group>

      {/* Avenue of 6 Freestanding Timber Doorways flanking left & right (`x = ±1.78`, leaving 3.56m wide clear center!) */}
      {[-0.85, -2.55, -4.25].map((dz, dIdx) => {
        const prog = Math.max(0, Math.min(1, (u - dIdx * 0.16) * 1.6));
        return (
          <group key={`dpair-${dIdx}`}>
            <ProppedOpenMirrorDoorway pos={[-1.78, 0, dz]} rotY={0.42} openAmt={prog} />
            <ProppedOpenMirrorDoorway pos={[1.78, 0, dz]} rotY={-0.42} openAmt={prog} />
          </group>
        );
      })}

      <SurrealFloatingFrames time={time} seed={5019} count={6} warmColor="#F8D292" />
      <pointLight position={[0, 2.4, -2.2]} color="#FFD48E" intensity={3.2} distance={8.0} decay={1.7} />
      <AtmosphericParticles3D variant="fireflies" count={28} span={[6.8, 3.6, 6.2]} center={[0, 1.7, -2.0]} time={time} seed={5019} />
    </group>
  );
};

/** Shot 20 — Dawn Office Lobby Entrance After Rain: Holding the Heavy Glass Shelter Door Open With Master Keycard */
export const DawnLobbyShelterDoorStewardshipSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      {/* 68x24 post-rain early dawn sky */}
      <mesh position={[0, 9.0, -21]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#667C9E" />
      </mesh>
      <mesh position={[0, 2.2, -20.8]} layers={LAYER_FX}>
        <planeGeometry args={[42, 4.8]} />
        <meshBasicMaterial color="#E6C69E" transparent opacity={0.28} />
      </mesh>
      <UrbanApartmentFacade pos={[-5.6, 3.8, -13.6]} width={10.0} height={8.4} seed={5020} isNight={false} floors={5} cols={4} />
      <UrbanApartmentFacade pos={[5.8, 3.8, -14.2]} width={10.4} height={8.4} seed={5021} isNight={false} floors={5} cols={5} />
      <OverheadWires y={4.9} spanX={15.6} zPositions={[-6.4, -10.2]} sag={0.40} />
      <PainterlyTree pos={[-4.9, 0, -6.2]} seed={5120} mood="dusk" scale={1.18} time={time} />
      <PainterlyTree pos={[5.1, 0, -6.8]} seed={5121} mood="dusk" scale={1.14} time={time} />
      <StreetLampProp pos={[-3.4, 0, -4.8]} height={4.4} lit={false} />

      {/* Rain-washed exterior plaza sidewalk (`z < -0.95`) + evaporating dawn rain puddles & dry travertine lobby (`z >= -0.95`) */}
      <Box size={[16.0, 0.24, 10.0]} pos={[0, -0.12, -5.8]} color="#687484" />
      <Box size={[12.0, 0.24, 4.6]} pos={[0, -0.12, 1.3]} color="#9E9488" />
      {[
        [-1.35, -2.45],
        [1.42, -2.85],
        [0.15, -3.65],
      ].map(([px, pz], pIdx) => (
        <mesh key={`dpud-${pIdx}`} position={[px, 0.005, pz]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
          <circleGeometry args={[0.48 + pIdx * 0.12, 20]} />
          <meshBasicMaterial color="#98B2CE" transparent opacity={0.24} />
        </mesh>
      ))}
      {/* Exterior stainless step handrails wide on sides (`x = ±2.08`) */}
      {([-2.08, 2.08] as const).map((hx, hIdx) => (
        <group key={`hrail-${hIdx}`} position={[hx, 0, -1.55]}>
          <Cyl r={0.018} h={0.92} pos={[0, 0.46, -0.45]} color="#8C96A4" />
          <Cyl r={0.018} h={0.92} pos={[0, 0.46, 0.45]} color="#8C96A4" />
          <Cyl r={0.020} h={1.04} pos={[0, 0.92, 0]} rot={[Math.PI / 2, 0, 0]} color="#A2ACB8" />
        </group>
      ))}

      {/* Woven entryway welcome mat, umbrella drip stand & right foreground marble lobby reception console */}
      <Box size={[1.56, 0.016, 0.92]} pos={[0.05, 0.008, -0.22]} color="#5C6674" shadow={false} />
      <group position={[-1.46, 0, -0.28]}>
        <Cyl r={0.15} r2={0.17} h={0.50} pos={[0, 0.25, 0]} color="#586270" />
        <Cyl r={0.014} h={0.76} pos={[-0.04, 0.44, 0.03]} rot={[0.12, 0, -0.12]} color="#4B6680" />
        <Cyl r={0.014} h={0.74} pos={[0.05, 0.43, -0.02]} rot={[-0.10, 0, 0.14]} color="#9E6E5A" />
      </group>
      <group position={[2.68, 0, 0.28]} rotation={[0, -0.42, 0]}>
        <Box size={[1.36, 0.96, 0.48]} pos={[0, 0.48, 0]} color="#7D7368" />
        <Box size={[1.42, 0.05, 0.54]} pos={[0, 0.98, 0]} color="#D6CEC0" />
        <Cyl r={0.07} h={0.025} pos={[-0.36, 1.02, 0]} color="#B89252" />
        <Cyl r={0.012} h={0.26} pos={[-0.36, 1.15, 0]} color="#B89252" />
        <mesh position={[-0.36, 1.29, 0]}>
          <sphereGeometry args={[0.11, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.52]} />
          <meshStandardMaterial color="#CFA864" roughness={0.68} />
        </mesh>
        <Box size={[0.32, 0.035, 0.24]} pos={[0.18, 1.02, 0.04]} color="#526478" />
      </group>
      {/* Brushed-brass lobby floor directory plaque (abstract gouache horizontal floor strips, zero text!) */}
      <group position={[-2.92, 1.72, -0.76]}>
        <Box size={[0.72, 1.04, 0.05]} pos={[0, 0, 0]} color="#584638" />
        <mesh position={[0, 0, 0.03]} layers={LAYER_FX}>
          <planeGeometry args={[0.60, 0.92]} />
          <meshBasicMaterial color="#3E4756" />
        </mesh>
        {[-0.30, -0.15, 0.0, 0.15, 0.30].map((sy, sIdx) => (
          <mesh key={`dstrip-${sIdx}`} position={[0, sy, 0.035]} layers={LAYER_FX}>
            <planeGeometry args={[0.46, 0.06]} />
            <meshBasicMaterial color={sIdx === 4 ? "#DFB86E" : "#B8C6D6"} />
          </mesh>
        ))}
      </group>

      {/* Parked commuter bicycle dry under left exterior portico (`[-2.55, 0, -1.75]`) */}
      <VintageBicycleProp pos={[-2.55, 0, -1.75]} rotY={0.28} frameColor="#5E788E" hasFrontBasket={true} />

      {/* Architectural Brass & Glass Building Entrance Facade (`z = -0.95`, wide open center doorway x in [-0.96, +0.96]!) */}
      <group position={[0, 0, -0.95]}>
        {/* Outer stone pilasters & cantilevered rain canopy */}
        <Box size={[2.2, 3.8, 0.32]} pos={[-3.35, 1.9, 0]} color="#888076" />
        <Box size={[2.2, 3.8, 0.32]} pos={[3.35, 1.9, 0]} color="#888076" />
        <Box size={[4.6, 0.48, 0.32]} pos={[0, 3.56, 0]} color="#888076" />
        <Box size={[5.4, 0.14, 1.48]} pos={[0, 3.24, -0.72]} color="#525C6C" />

        {/* Left & Right glazed sidelight panels (`x = ±1.62`) */}
        {([-1.62, 1.62] as const).map((sx, sIdx) => (
          <group key={`side-${sIdx}`} position={[sx, 1.62, 0]}>
            <Box size={[1.28, 3.24, 0.10]} pos={[0, 0, 0]} color="#4A5464" />
            <mesh position={[0, 0, 0.055]} layers={LAYER_FX}>
              <planeGeometry args={[1.12, 3.04]} />
              <meshBasicMaterial color="#C6DCF0" transparent opacity={0.22} />
            </mesh>
          </group>
        ))}

        {/* Brass executive keycard reader pedestal (`x = -1.06`) with glowing green unlocked indicator! */}
        <Box size={[0.12, 1.18, 0.14]} pos={[-1.06, 0.59, 0.14]} color="#485260" />
        <Box size={[0.10, 0.16, 0.04]} pos={[-1.06, 1.04, 0.22]} color="#323842" />
        <mesh position={[-1.06, 1.09, 0.245]} layers={LAYER_FX}>
          <circleGeometry args={[0.020, 10]} />
          <meshBasicMaterial color="#72E298" />
        </mesh>

        {/* Left glass door leaf held wide open inward (`hinged at x = -0.94`, swung open 1.12 rad!) */}
        <group position={[-0.94, 0, 0]} rotation={[0, 1.12, 0]}>
          <Box size={[0.92, 0.10, 0.06]} pos={[0.46, 0.06, 0]} color="#B89252" />
          <Box size={[0.92, 0.10, 0.06]} pos={[0.46, 2.52, 0]} color="#B89252" />
          <Box size={[0.06, 2.56, 0.06]} pos={[0.03, 1.28, 0]} color="#B89252" />
          <Box size={[0.06, 2.56, 0.06]} pos={[0.89, 1.28, 0]} color="#B89252" />
          <mesh position={[0.46, 1.28, 0]} layers={LAYER_FX}>
            <planeGeometry args={[0.80, 2.36]} />
            <meshBasicMaterial color="#D2E6F8" transparent opacity={0.22} side={THREE.DoubleSide} />
          </mesh>
          <Cyl r={0.014} h={0.38} pos={[0.80, 1.08, 0.05]} color="#D6B06A" />
        </group>

        {/* Right glass door leaf resting closed/ajar (`x = +0.48`) */}
        <group position={[0.94, 0, 0]} rotation={[0, -0.32, 0]}>
          <Box size={[0.92, 0.10, 0.06]} pos={[-0.46, 0.06, 0]} color="#B89252" />
          <Box size={[0.92, 0.10, 0.06]} pos={[-0.46, 2.52, 0]} color="#B89252" />
          <Box size={[0.06, 2.56, 0.06]} pos={[-0.89, 1.28, 0]} color="#B89252" />
          <mesh position={[-0.46, 1.28, 0]} layers={LAYER_FX}>
            <planeGeometry args={[0.80, 2.36]} />
            <meshBasicMaterial color="#D2E6F8" transparent opacity={0.20} side={THREE.DoubleSide} />
          </mesh>
        </group>
      </group>

      <pointLight position={[0, 2.6, 0.4]} color="#FFD696" intensity={2.9} distance={6.8} decay={1.8} />
    </group>
  );
};

/** Shot 21 — Surreal Mindscape #6: Elevated Cloud-Line Stone Sky-Bridge & Dawn `<CommuterTrainCar3D>` */
export const SurrealSkylineBridgeDawnTrainSet: React.FC<{ time: number; u: number; trainX: number }> = ({
  time,
  trainX,
}) => {
  return (
    <group>
      <mesh position={[0, 9.2, -22]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#6D7290" />
      </mesh>
      <mesh position={[0, 2.6, -21.5]} layers={LAYER_FX}>
        <planeGeometry args={[48, 5.4]} />
        <meshBasicMaterial color="#F2C89E" transparent opacity={0.34} />
      </mesh>

      {/* Soft painted morning mist banks drifting below the elevated viaduct (`LAYER_FX`) */}
      {[-4.2, -1.2, 2.0, 4.6].map((mx, mIdx) => (
        <mesh
          key={`mist-${mIdx}`}
          position={[mx + Math.sin(time * 0.4 + mIdx) * 0.25, -0.35 - (mIdx % 2) * 0.28, -5.2 - mIdx * 1.2]}
          layers={LAYER_FX}
        >
          <sphereGeometry args={[1.85 + (mIdx % 2) * 0.45, 16, 12]} />
          <meshBasicMaterial color="#CFC6CE" transparent opacity={0.24} depthWrite={false} />
        </mesh>
      ))}

      {/* Elevated Stone Viaduct Arches (`z = -3.15`) + railway catenary gantries carrying the Dawn `<CommuterTrainCar3D>` */}
      <group position={[0, 0, -3.15]}>
        <Box size={[22.0, 0.32, 2.75]} pos={[0, 0.36, 0]} color="#747C8C" />
        <Box size={[22.0, 0.14, 0.12]} pos={[0, 0.60, 1.30]} color="#848C9C" />
        {[-6.4, -3.2, 0.0, 3.2, 6.4].map((px, pIdx) => (
          <group key={`vpier-${pIdx}`} position={[px, 0, 0]}>
            <Box size={[0.64, 3.2, 1.45]} pos={[0, -1.35, 0]} color="#626A7A" />
            <Box size={[0.10, 3.75, 0.10]} pos={[0, 2.38, -1.18]} color="#525C6C" />
            <Box size={[0.10, 0.08, 1.42]} pos={[0, 4.18, -0.50]} color="#525C6C" />
          </group>
        ))}
        <Cyl r={0.012} h={22.0} pos={[0, 4.12, -0.15]} rot={[0, 0, Math.PI / 2]} color="#424854" />
        <CommuterTrainCar3D pos={[trainX, 0.52, 0]} bodyColor="#5E7690" stripeColor="#DFAF64" doorOpen={0} />
      </group>

      {/* Foreground Stone Sky-Terrace Promenade (`z in [-0.95, +2.0]`) + bench & brass compass plinth */}
      <Box size={[11.6, 0.26, 3.0]} pos={[0, -0.13, 0.55]} color="#88827A" />
      <ArchitecturalTerraceParapet z={-0.92} width={11.2} />
      <StreetLampProp pos={[-3.45, 0, -0.76]} height={3.9} lit={true} />
      <StreetLampProp pos={[3.45, 0, -0.76]} rotY={Math.PI} height={3.9} lit={true} />
      <ParkBenchProp pos={[2.28, 0, -0.36]} rotY={-0.28} seed={5021} />
      <group position={[1.18, 0, -0.58]}>
        <Cyl r={0.14} r2={0.18} h={0.86} pos={[0, 0.43, 0]} color="#767068" />
        <Cyl r={0.19} h={0.05} pos={[0, 0.88, 0]} color="#C8A25E" />
        <mesh position={[0, 0.915, 0]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
          <ringGeometry args={[0.11, 0.15, 24]} />
          <meshBasicMaterial color="#EFE8D8" />
        </mesh>
      </group>

      <AtmosphericParticles3D variant="memory-petals" count={28} span={[8.2, 3.8, 5.8]} center={[0, 1.9, -1.8]} time={time} seed={5021} />
    </group>
  );
};

/** Shot 22 — Quiet Top-Floor Architectural Terrace Garden at Sunrise */
export const TopFloorArchitecturalTerraceSunriseSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const chimeSway = Math.sin(time * 2.0) * 0.08;
  return (
    <group>
      {/* 68x24 warm sunrise sky + golden dawn horizon glow */}
      <mesh position={[0, 9.2, -22]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#8E8696" />
      </mesh>
      <mesh position={[0, 2.4, -21.6]} layers={LAYER_FX}>
        <planeGeometry args={[48, 5.6]} />
        <meshBasicMaterial color="#FAD29C" transparent opacity={0.42} />
      </mesh>
      <mesh position={[2.4, 3.8, -21.2]} layers={LAYER_FX}>
        <circleGeometry args={[0.92, 28]} />
        <meshBasicMaterial color="#FFF4D2" transparent opacity={0.78} />
      </mesh>

      {/* Distant morning urban rooftops viewed from the top-floor architectural terrace */}
      <UrbanApartmentFacade pos={[-5.8, -0.4, -14.2]} width={10.4} height={8.2} seed={5022} isNight={false} floors={5} cols={4} />
      <UrbanApartmentFacade pos={[5.8, -0.6, -14.8]} width={10.8} height={8.2} seed={5023} isNight={false} floors={5} cols={5} />

      {/* Weathered cedar wood terrace deck & stone perimeter */}
      <Box size={[11.2, 0.24, 6.2]} pos={[0, -0.12, -0.2]} color="#886E58" />
      {Array.from({ length: 15 }).map((_, idx) => (
        <Box
          key={`tplank-${idx}`}
          size={[10.8, 0.006, 0.018]}
          pos={[0, 0.003, -2.1 + idx * 0.36]}
          color="#644E3C"
          shadow={false}
        />
      ))}
      <ArchitecturalTerraceParapet z={-2.18} width={10.8} />

      {/* Open-air cedar timber pergola overhead (columns at x = ±3.15 ONLY -> 6.3m clear center!) */}
      <group position={[0, 0, -0.65]}>
        {([-3.15, 3.15] as const).map((px) =>
          ([-1.15, 1.15] as const).map((pz, zIdx) => (
            <Box key={`pcol-${px}-${zIdx}`} size={[0.16, 2.96, 0.16]} pos={[px, 1.48, pz]} color="#6C523E" />
          ))
        )}
        <Box size={[6.68, 0.14, 0.16]} pos={[0, 2.98, -1.15]} color="#6C523E" />
        <Box size={[6.68, 0.14, 0.16]} pos={[0, 2.98, 1.15]} color="#6C523E" />
        {Array.from({ length: 9 }).map((_, rIdx) => (
          <Box key={`rafter-${rIdx}`} size={[0.08, 0.10, 2.68]} pos={[-2.8 + rIdx * 0.70, 3.10, 0]} color="#7D604A" />
        ))}
        {/* Swaying brass wind-chime suspended from left pergola beam */}
        <group position={[-2.35, 2.92, -1.15]} rotation={[0, 0, chimeSway]}>
          <Cyl r={0.075} h={0.02} pos={[0, -0.08, 0]} color="#8C6E4A" />
          {[-0.045, -0.015, 0.015, 0.045].map((cx, cIdx) => (
            <Cyl
              key={`chime-${cIdx}`}
              r={0.007}
              h={0.22 + (cIdx % 2) * 0.06}
              pos={[cx, -0.22, (cIdx % 2) * 0.02]}
              color="#D4AE66"
            />
          ))}
        </group>
      </group>

      {/* Outdoor raised stone planter beds with `<PainterlyTree>` + bubbling stone water basin & bench */}
      <group position={[-2.65, 0, -1.35]}>
        <Box size={[1.38, 0.46, 1.24]} pos={[0, 0.23, 0]} color="#7D766E" />
        <Box size={[1.24, 0.06, 1.10]} pos={[0, 0.45, 0]} color="#5A4A3C" />
        <PainterlyTree pos={[0, 0.42, 0]} seed={5222} mood="dusk" scale={0.92} time={time} />
      </group>
      <group position={[3.05, 0, -1.72]}>
        <Box size={[1.18, 0.42, 1.08]} pos={[0, 0.21, 0]} color="#7D766E" />
        <PainterlyTree pos={[0, 0.38, 0]} seed={5224} mood="sunny" scale={0.86} time={time} />
      </group>
      {/* Carved stone terrace water basin with bamboo spout & gentle concentric ripples */}
      <group position={[2.46, 0, -0.18]}>
        <Cyl r={0.34} r2={0.28} h={0.44} pos={[0, 0.22, 0]} color="#7A746C" />
        <mesh position={[0, 0.445, 0]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
          <circleGeometry args={[0.28, 22]} />
          <meshBasicMaterial color="#7BA2BE" transparent opacity={0.76} />
        </mesh>
        <mesh position={[0, 0.448, 0]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
          <ringGeometry args={[0.10 + ((time * 0.3) % 0.16), 0.12 + ((time * 0.3) % 0.16), 20]} />
          <meshBasicMaterial color="#E6F2FC" transparent opacity={0.48} />
        </mesh>
        <Cyl r={0.018} h={0.38} pos={[0.22, 0.56, 0]} rot={[0, 0, 0.62]} color="#8C9A68" />
      </group>
      <ParkBenchProp pos={[2.24, 0, -1.24]} rotY={-0.36} seed={5022} />
      <group position={[1.22, 0, -1.56]}>
        <Box size={[0.46, 0.56, 0.46]} pos={[0, 0.28, 0]} color="#7E766E" />
        <DrinkMugProp pos={[0, 0.56, 0]} seed={5223} steam={true} time={time} />
      </group>

      <AtmosphericParticles3D variant="dust-motes" count={20} span={[6.4, 2.8, 4.2]} center={[0, 1.6, -1.0]} time={time} seed={5022} />
    </group>
  );
};

/** Shot 23 — Macro Golden-Dawn Terrace Parapet Close-Up */
export const MacroDawnTerraceIntegrityCloseUpSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const chimeSway = Math.sin(time * 1.9) * 0.07;
  return (
    <group>
      <mesh position={[0, 8.6, -20]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#9A8E8C" />
      </mesh>
      <mesh position={[0.6, 2.2, -19.5]} layers={LAYER_FX}>
        <planeGeometry args={[38, 5.4]} />
        <meshBasicMaterial color="#FFE0AA" transparent opacity={0.48} />
      </mesh>
      <UrbanApartmentFacade pos={[-4.2, -0.2, -11.5]} width={9.4} height={7.8} seed={5024} isNight={false} floors={4} cols={4} />
      <UrbanApartmentFacade pos={[4.4, -0.4, -12.4]} width={9.6} height={7.8} seed={5028} isNight={false} floors={4} cols={4} />
      <PainterlyTree pos={[2.4, -0.4, -5.6]} seed={5123} mood="sunny" scale={1.15} time={time} />
      <PainterlyTree pos={[-2.8, -0.5, -6.2]} seed={5124} mood="dusk" scale={1.08} time={time} />

      <Box size={[7.6, 0.22, 4.4]} pos={[0, -0.11, -0.4]} color="#886E58" />
      <ArchitecturalTerraceParapet z={-1.52} width={7.4} />
      <Box size={[0.18, 2.9, 0.18]} pos={[-1.65, 1.45, -1.25]} color="#6C523E" />
      <Box size={[3.6, 0.12, 0.14]} pos={[0, 2.86, -1.25]} color="#6C523E" />

      {/* Background bokeh brass wind-chime catching morning sunlight on right (`x = 1.18`) */}
      <group position={[1.18, 2.78, -1.25]} rotation={[0, 0, chimeSway]}>
        <Cyl r={0.065} h={0.02} pos={[0, -0.06, 0]} color="#8C6E4A" />
        {[-0.036, 0, 0.036].map((cx, cIdx) => (
          <Cyl key={`mchime-${cIdx}`} r={0.007} h={0.24 + cIdx * 0.04} pos={[cx, -0.21, 0]} color="#DFB86E" />
        ))}
      </group>
      {/* Diagonal golden morning sunbeam shafts on LAYER_FX */}
      {[-0.65, 0.45].map((sx, sIdx) => (
        <mesh key={`beam-${sIdx}`} position={[sx, 1.85, -1.05]} rotation={[0, 0, -0.42]} layers={LAYER_FX}>
          <planeGeometry args={[0.56, 3.2]} />
          <meshBasicMaterial color="#FFE8B8" transparent opacity={0.11} depthWrite={false} />
        </mesh>
      ))}

      <pointLight position={[1.4, 1.8, 0.6]} color="#FFE2AE" intensity={2.2} distance={5.4} decay={1.8} />
      <AtmosphericParticles3D variant="dust-motes" count={18} span={[3.2, 2.0, 2.6]} center={[0, 1.35, -0.7]} time={time} seed={5023} />
    </group>
  );
};

/** Shot 24 — Grand Multi-Waypoint Crane Pullback Finale: Open Terrace Door, Sunlight Glass Elevator & Waking Metropolis */
export const CraneFinaleMorningMetropolisTerraceSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      {/* 68x24 radiant morning sky */}
      <mesh position={[0, 9.6, -23]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#948B92" />
      </mesh>
      <mesh position={[0, 2.8, -22.5]} layers={LAYER_FX}>
        <planeGeometry args={[52, 6.2]} />
        <meshBasicMaterial color="#FCE0AE" transparent opacity={0.46} />
      </mesh>

      {/* BACKGROUND MORNING METROPOLIS BOULEVARD (`y = -2.2, z in [-15, -5.5]`) */}
      <group position={[0, -2.2, 0]}>
        <Box size={[34.0, 0.24, 12.0]} pos={[0, -0.12, -9.5]} color="#6C7684" />
        {[-9.0, -4.5, 0.0, 4.5, 9.0].map((dx, dIdx) => (
          <Box key={`rdash-${dIdx}`} size={[1.8, 0.008, 0.14]} pos={[dx, 0.005, -8.8]} color="#D6CCB4" shadow={false} />
        ))}
        <UrbanApartmentFacade pos={[-7.2, 3.8, -14.2]} width={10.2} height={8.4} seed={5025} isNight={false} floors={5} cols={4} />
        <UrbanApartmentFacade pos={[0.2, 4.1, -15.0]} width={10.6} height={8.8} seed={5026} isNight={false} floors={5} cols={5} />
        <UrbanApartmentFacade pos={[7.6, 3.8, -14.4]} width={10.2} height={8.4} seed={5027} isNight={false} floors={5} cols={4} />
        <OverheadWires y={5.0} spanX={22.0} zPositions={[-7.5, -11.2]} sag={0.44} />
        <PainterlyTree pos={[-6.2, 0, -7.2]} seed={5125} mood="sunny" scale={1.16} time={time} />
        <PainterlyTree pos={[-1.8, 0, -7.6]} seed={5126} mood="sunny" scale={1.10} time={time} />
        <PainterlyTree pos={[2.6, 0, -7.4]} seed={5127} mood="sunny" scale={1.14} time={time} />
        <PainterlyTree pos={[6.8, 0, -7.2]} seed={5128} mood="sunny" scale={1.18} time={time} />
        <StreetLampProp pos={[-4.2, 0, -6.6]} height={4.3} lit={false} />
        <StreetLampProp pos={[4.4, 0, -6.6]} rotY={Math.PI} height={4.3} lit={false} />

        {/* Morning street-corner breakfast noodle stall & parked bicycles below */}
        <StreetNoodleCartProp pos={[-5.1, 0, -6.0]} rotY={0.28} time={time} />
        <VintageBicycleProp pos={[3.3, 0, -6.2]} rotY={-0.32} frameColor="#5B7388" hasFrontBasket={true} />

        {/* Waking morning pedestrians walking along 30m off-screen-wrapping boulevard lanes */}
        <ProceduralNPC lane={[[-15, 0, -6.4], [15, 0, -6.4]]} speed={0.76} seed={5241} isBlank={false} time={time} />
        <ProceduralNPC lane={[[15, 0, -7.1], [-15, 0, -7.1]]} speed={0.70} seed={5242} isBlank={true} time={time} />
        <ProceduralNPC lane={[[-15, 0, -6.8], [15, 0, -6.8]]} speed={0.82} seed={5243} isBlank={false} time={time + 4.2} />
        <ProceduralNPC lane={[[15, 0, -6.2], [-15, 0, -6.2]]} speed={0.74} seed={5244} isBlank={false} time={time + 7.5} />
      </group>

      {/* FOREGROUND ARCHITECTURAL ROOFTOP TERRACE (`y = 0`) with Propped-Open Shelter Door & Docked Open Glass Elevator! */}
      <Box size={[11.8, 2.4, 5.4]} pos={[0, -1.20, -0.2]} color="#7D766E" />
      <Box size={[11.8, 0.16, 5.4]} pos={[0, -0.06, -0.2]} color="#886E58" />
      <ArchitecturalTerraceParapet z={-2.68} width={11.4} />

      {/* Left Rooftop Stairhead Pavilion with its wooden-and-brass door propped WIDE OPEN in warm light (`[-2.55, 0, -0.95]`) */}
      <group position={[-2.55, 0, -0.95]}>
        <Box size={[1.96, 2.68, 1.56]} pos={[0, 1.34, 0]} color="#9A9084" />
        <Box size={[2.16, 0.16, 1.76]} pos={[0, 2.74, 0]} color="#6C5440" />
        <ProppedOpenMirrorDoorway pos={[0.98, 0, 0.08]} rotY={Math.PI / 2} openAmt={1.0} />
      </group>
      {/* Terrace stone planter with morning `<PainterlyTree>`, timber pergola trellis & stone water basin */}
      <group position={[-4.25, 0, -1.75]}>
        <Box size={[1.22, 0.44, 1.12]} pos={[0, 0.22, 0]} color="#7A736A" />
        <PainterlyTree pos={[0, 0.40, 0]} seed={5229} mood="sunny" scale={0.94} time={time} />
      </group>
      <group position={[0.45, 0, -1.15]}>
        {([-1.65, 1.65] as const).map((px) =>
          ([-0.85, 0.85] as const).map((pz, zIdx) => (
            <Box key={`fpcol-${px}-${zIdx}`} size={[0.14, 2.78, 0.14]} pos={[px, 1.39, pz]} color="#6C523E" />
          ))
        )}
        <Box size={[3.62, 0.12, 0.14]} pos={[0, 2.82, -0.85]} color="#6C523E" />
        <Box size={[3.62, 0.12, 0.14]} pos={[0, 2.82, 0.85]} color="#6C523E" />
        {Array.from({ length: 7 }).map((_, rIdx) => (
          <Box key={`frafter-${rIdx}`} size={[0.07, 0.09, 2.02]} pos={[-1.5 + rIdx * 0.50, 2.92, 0]} color="#7D604A" />
        ))}
      </group>
      <group position={[-0.88, 0, -2.05]}>
        <Cyl r={0.30} r2={0.25} h={0.42} pos={[0, 0.21, 0]} color="#7A746C" />
        <mesh position={[0, 0.425, 0]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
          <circleGeometry args={[0.24, 20]} />
          <meshBasicMaterial color="#7BA2BE" transparent opacity={0.78} />
        </mesh>
      </group>
      {/* Warm brass rooftop garden bollards flanking terrace edge */}
      {[-3.4, -1.5, 1.4, 3.8].map((bx, bIdx) => (
        <group key={`tbol-${bIdx}`} position={[bx, 0, -2.35]}>
          <Cyl r={0.035} r2={0.045} h={0.56} pos={[0, 0.28, 0]} color="#545E6C" />
          <Box size={[0.12, 0.14, 0.12]} pos={[0, 0.62, 0]} color="#C49E5A" />
          <mesh position={[0, 0.62, 0]} layers={LAYER_FX}>
            <sphereGeometry args={[0.04, 8, 8]} />
            <meshBasicMaterial color="#FFF0C4" />
          </mesh>
        </group>
      ))}

      {/* Right Sunlit Panoramic `<GlassElevatorCar3D>` docked with doors open (`[2.65, 0, -1.55]`) */}
      <GlassElevatorCar3D pos={[2.65, 0, -1.55]} rotY={-0.24} doorOpen={1.0} floorProgress={1.0} scale={0.92} />
      <ParkBenchProp pos={[0.55, 0, -1.95]} rotY={-0.12} seed={5024} />

      <AtmosphericParticles3D variant="dust-motes" count={24} span={[8.4, 3.6, 5.4]} center={[0, 1.8, -1.6]} time={time} seed={5024} />
    </group>
  );
};
