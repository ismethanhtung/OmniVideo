// EP51 Act IV — Auteur Engine v3.1 (Night Cedar Shutter Rebuild, Midnight Noodle Broth, Dawn Mirror-Sea Train, Neighbor's Tea Tray & Open-Window Sunrise Crane)
// Topic: "Sự trả thù ngọt ngào của ‘Tâm lý đám đông vô tội’" (Redemption Through Tangible Presence & Moral Courage)
// Shots 19, 20, 21, 22, 23, 24 (All 6 shots are bespoke 3D cinema & surreal mindscape sets)
import React from "react";
import * as THREE from "three";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look, type V3 } from "../engine/Stage";
import {
  lonelyNightRoomLook,
  melancholyAlleyLook,
  nostalgicDuskLook,
  rainyDuskStreetLook,
} from "../engine/ling/moods";
import {
  AtmosphericParticles3D,
  CommuterTrainCar3D,
  DomeUmbrellaProp,
  DrinkMugProp,
  OverheadWires,
  PainterlyTree,
  ParkBenchProp,
  ProceduralNPC,
  StreetLampProp,
  StreetNoodleCartProp,
  SuitcaseProp,
  SurrealMirrorWaterFloor,
  UrbanApartmentFacade,
  VintageBicycleProp,
} from "../engine/ling/decor3d";

export const courtyardNightWoodRepairLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#48586E",
  fogNear: 6.8,
  fogFar: 29,
  sun: { pos: [-2.0, 5.2, 3.4], color: "#F6CE94", intensity: 1.44, shadow: 14 },
  hemi: { sky: "#8298BC", ground: "#52505C", intensity: 0.83 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.36,
};

export const lateNightCourtyardNoodleCartLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#48566C",
  fogNear: 6.6,
  fogFar: 28,
  sun: { pos: [-1.8, 4.8, 3.2], color: "#FFD08E", intensity: 1.46, shadow: 13 },
  hemi: { sky: "#8094B4", ground: "#504C58", intensity: 0.83 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.38,
};

export const surrealDawnMirrorTrainGardenLook: Look = {
  ...nostalgicDuskLook,
  fog: "#6A6476",
  fogNear: 7.6,
  fogFar: 32,
  sun: { pos: [2.4, 5.6, -8.0], color: "#FFD6A0", intensity: 1.56, shadow: 15 },
  hemi: { sky: "#C6B2BE", ground: "#546078", intensity: 0.84 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.35,
};

export const dawnCourtyardTeaTrayApologyLook: Look = {
  ...nostalgicDuskLook,
  fog: "#969CA8",
  fogNear: 7.4,
  fogFar: 32,
  sun: { pos: [2.8, 6.2, 4.2], color: "#FFE0B2", intensity: 1.58, shadow: 15 },
  hemi: { sky: "#C8D4E4", ground: "#646C7A", intensity: 0.85 },
  ambient: 0.20,
  exposure: 0.99,
  bloom: 0.46,
  aperture: 0.38,
};

export const macroDawnCedarKioskSunbeamLook: Look = {
  ...melancholyAlleyLook,
  fog: "#C8B498",
  fogNear: 6.5,
  fogFar: 26,
  sun: { pos: [2.2, 4.6, 2.8], color: "#FFE0AC", intensity: 1.66, shadow: 12 },
  hemi: { sky: "#E2D0B6", ground: "#686E7E", intensity: 0.86 },
  ambient: 0.20,
  exposure: 0.99,
  bloom: 0.48,
  aperture: 0.44,
};

export const sunriseOpenWindowsCourtyardFinaleLook: Look = {
  ...melancholyAlleyLook,
  fog: "#D4B894",
  fogNear: 8.5,
  fogFar: 36,
  sun: { pos: [2.6, 7.8, -14.0], color: "#FFDA9E", intensity: 1.78, shadow: 17 },
  hemi: { sky: "#E6CFB2", ground: "#626E84", intensity: 0.86 },
  ambient: 0.20,
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.34,
};

/** Rebuilt Warm Cedar Flower & Umbrella Kiosk Unit (freshly planed pine slats, warm brass lantern & golden blossoms) */
const RebuiltCedarKioskUnit: React.FC<{ pos: V3; partialRepair?: boolean }> = ({
  pos,
  partialRepair = false,
}) => (
  <group position={pos}>
    <Box size={[2.36, 0.06, 1.68]} pos={[0, 0.03, -0.20]} color="#765C48" />
    <Box size={[0.09, 2.34, 0.09]} pos={[-1.08, 1.19, 0.46]} color="#664E3C" />
    <Box size={[0.09, 2.34, 0.09]} pos={[1.08, 1.19, 0.46]} color="#664E3C" />
    <Box size={[0.09, 2.54, 0.09]} pos={[-1.08, 1.29, -0.94]} color="#664E3C" />
    <Box size={[0.09, 2.54, 0.09]} pos={[1.08, 1.29, -0.94]} color="#664E3C" />
    <Box size={[2.24, 2.18, 0.08]} pos={[0, 1.14, -0.96]} color="#826650" />
    {/* Fresh light-pine diagonal braces & repaired counter */}
    <Box size={[0.07, 0.54, 0.07]} pos={[-0.86, 2.02, 0.46]} rot={[0, 0, -0.78]} color="#C8AC86" />
    <Box size={[0.07, 0.54, 0.07]} pos={[0.86, 2.02, 0.46]} rot={[0, 0, 0.78]} color="#C8AC86" />
    <Box size={[1.48, 0.055, 0.54]} pos={[0, 0.73, 0]} color="#92745A" />
    {([-0.68, 0.68] as const).map((lx) =>
      ([-0.22, 0.22] as const).map((lz, zIdx) => (
        <Box key={`rk-leg-${lx}-${zIdx}`} size={[0.055, 0.71, 0.055]} pos={[lx, 0.36, lz]} color="#624B3A" />
      ))
    )}
    {/* Pitched awning with fresh golden-pine replacement slats in the middle! */}
    <group position={[0, 2.40, -0.20]} rotation={[0.18, 0, 0]}>
      {Array.from({ length: 8 }).map((_, idx) => {
        if (partialRepair && idx === 4) return null;
        const isFreshPlank = idx >= 2 && idx <= 5;
        return (
          <Box
            key={`rk-awn-${idx}`}
            size={[0.29, 0.045, 1.64]}
            pos={[-1.02 + idx * 0.29, 0, 0]}
            color={isFreshPlank ? "#CFAF84" : idx % 2 === 0 ? "#8E5A4C" : "#C4B49C"}
          />
        );
      })}
    </group>
    {/* Warm glowing mended brass lantern + righted flower buckets brimming with golden & terracotta blossoms */}
    <group position={[0.80, 1.98, 0.40]}>
      <Cyl r={0.008} h={0.22} pos={[0, 0.11, 0]} color="#3A3632" />
      <Cyl r={0.072} r2={0.060} h={0.15} pos={[0, -0.02, 0]} color="#9A7A4E" />
      <mesh position={[0, -0.02, 0]} layers={LAYER_FX}>
        <sphereGeometry args={[0.052, 12, 10]} />
        <meshBasicMaterial color="#FFF2C4" />
      </mesh>
      <mesh position={[0, -0.02, 0]} layers={LAYER_FX}>
        <sphereGeometry args={[0.24, 14, 10]} />
        <meshBasicMaterial color="#FFD68C" transparent opacity={0.24} depthWrite={false} />
      </mesh>
      <pointLight position={[0, -0.08, 0.10]} color="#F8CA7E" intensity={2.9} distance={5.8} decay={1.8} />
    </group>
    {[-0.92, 0.94].map((bx, bIdx) => (
      <group key={`fl-bkt-${bIdx}`} position={[bx, 0.06, 0.32]}>
        <Cyl r={0.13} r2={0.10} h={0.26} pos={[0, 0.13, 0]} color="#7D624C" />
        <mesh position={[-0.03, 0.31, 0.02]}>
          <sphereGeometry args={[0.10, 10, 8]} />
          <meshStandardMaterial color="#E2B870" roughness={0.93} />
        </mesh>
        <mesh position={[0.05, 0.29, -0.03]}>
          <sphereGeometry args={[0.085, 10, 8]} />
          <meshStandardMaterial color="#C87A60" roughness={0.93} />
        </mesh>
      </group>
    ))}
  </group>
);

/** Shot 19 — Misty Midnight Courtyard Rebuild: Wooden Sawhorse, Fresh Pine Planks & Dual Warm Lanterns */
export const CourtyardNightWoodCrateShutterRepairSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      <mesh position={[0, 7.6, -18.0]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#485C7E" />
      </mesh>
      <Box size={[13.8, 0.24, 11.2]} pos={[0, -0.12, -1.6]} color="#606C7E" />
      {Array.from({ length: 8 }).map((_, rIdx) =>
        Array.from({ length: 7 }).map((__, cIdx) => (
          <Box
            key={`rep-cob-${rIdx}-${cIdx}`}
            size={[1.10, 0.014, 0.88]}
            pos={[-3.3 + cIdx * 1.12, 0.007, -4.1 + rIdx * 0.94]}
            color={(rIdx + cIdx) % 2 === 0 ? "#6B778A" : "#586476"}
            shadow={false}
          />
        ))
      )}

      {/* Background courtyard facades — peaceful dark/warm windows instead of harsh cobalt mob glow */}
      <UrbanApartmentFacade pos={[0, 4.4, -4.85]} width={10.6} height={8.4} seed={5119} isNight={true} floors={3} cols={5} />
      <Box size={[0.44, 8.4, 8.2]} pos={[-4.85, 4.2, -1.6]} color="#5A667A" />
      <Box size={[0.44, 8.4, 8.2]} pos={[4.85, 4.2, -1.6]} color="#5E6A7E" />
      <OverheadWires y={6.5} spanX={9.6} zPositions={[-2.6, -4.1]} sag={0.34} />

      {/* Partially rebuilt kiosk at [0.46, 0, -2.06] */}
      <RebuiltCedarKioskUnit pos={[0.46, 0, -2.06]} partialRepair={true} />

      {/* Carpenter sawhorse, stacked fresh pine boards, open metal toolbox, folded dry umbrella & second warm storm lantern */}
      <group position={[1.76, 0, -1.28]} rotation={[0, -0.28, 0]}>
        <Box size={[0.88, 0.06, 0.10]} pos={[0, 0.56, 0]} color="#8C6E52" />
        <Box size={[0.05, 0.58, 0.05]} pos={[-0.34, 0.28, 0.14]} rot={[-0.24, 0, 0]} color="#6E543E" />
        <Box size={[0.05, 0.58, 0.05]} pos={[-0.34, 0.28, -0.14]} rot={[0.24, 0, 0]} color="#6E543E" />
        <Box size={[0.05, 0.58, 0.05]} pos={[0.34, 0.28, 0.14]} rot={[-0.24, 0, 0]} color="#6E543E" />
        <Box size={[0.05, 0.58, 0.05]} pos={[0.34, 0.28, -0.14]} rot={[0.24, 0, 0]} color="#6E543E" />
        {/* Stack of fresh golden-pine planks resting across sawhorse */}
        <Box size={[1.18, 0.035, 0.16]} pos={[0.04, 0.61, 0.02]} rot={[0, 0.06, 0]} color="#D2B286" />
        <Box size={[1.14, 0.035, 0.15]} pos={[-0.02, 0.645, -0.03]} rot={[0, -0.04, 0]} color="#C8A67A" />
      </group>

      {/* Crate with glowing brass lantern & folded umbrella on left at [-1.62, 0, -1.68] */}
      <Box size={[0.48, 0.36, 0.40]} pos={[-1.62, 0.18, -1.68]} rot={[0, 0.18, 0]} color="#785E48" />
      <Cyl r={0.068} h={0.16} pos={[-1.62, 0.44, -1.68]} color="#9A7A4E" />
      <mesh position={[-1.62, 0.44, -1.68]} layers={LAYER_FX}>
        <sphereGeometry args={[0.05, 10, 8]} />
        <meshBasicMaterial color="#FFF1C2" />
      </mesh>
      <pointLight position={[-1.62, 0.52, -1.56]} color="#F8C87C" intensity={2.4} distance={4.8} decay={1.8} />
      <DomeUmbrellaProp pos={[-1.32, 0.08, -1.64]} rot={[0.14, 0, -0.22]} folded={true} shaftLen={0.76} color="#4A627A" />
      {/* Vintage leather toolbag suitcase + open iron carpenter toolbox, hand-saw & curled wood shavings */}
      <SuitcaseProp pos={[1.38, 0.19, -1.78]} rot={[0, -0.42, 0]} color="#7A5A42" />
      <group position={[0.96, 0, -0.92]} rotation={[0, 0.34, 0]}>
        <Box size={[0.38, 0.16, 0.20]} pos={[0, 0.08, 0]} color="#8C564A" />
        <Cyl r={0.010} h={0.34} pos={[0, 0.19, 0]} rot={[0, 0, Math.PI / 2]} color="#525A66" />
        <Box size={[0.32, 0.014, 0.06]} pos={[-0.28, 0.02, 0.14]} rot={[0, 0.24, 0]} color="#9AA4B2" />
        <Box size={[0.10, 0.03, 0.07]} pos={[-0.44, 0.025, 0.17]} rot={[0, 0.24, 0]} color="#6E523E" />
      </group>
      {[
        [0.34, -0.88],
        [0.52, -0.76],
        [0.74, -0.82],
        [0.18, -0.78],
      ].map(([wx, wz], wIdx) => (
        <mesh key={`shav-${wIdx}`} position={[wx, 0.018, wz]} rotation={[Math.PI / 2, 0, wIdx * 0.9]}>
          <torusGeometry args={[0.028, 0.007, 6, 12, Math.PI * 1.3]} />
          <meshStandardMaterial color="#D6B68A" roughness={0.92} />
        </mesh>
      ))}
      {/* Wet post-rain courtyard puddles reflecting the warm rebuild lanterns */}
      {[
        [-0.86, -0.44],
        [1.18, -0.48],
      ].map(([px, pz], pIdx) => (
        <mesh key={`rep-pud-${pIdx}`} position={[px, 0.011, pz]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
          <circleGeometry args={[0.52, 22]} />
          <meshBasicMaterial color="#E6BE7C" transparent opacity={0.20} />
        </mesh>
      ))}
      <PainterlyTree pos={[-3.55, 0, -3.45]} seed={519} mood="night" scale={0.96} time={time} />
    </group>
  );
};

/** Shot 20 — 01:30 AM Courtyard Archway `<StreetNoodleCartProp>`: Hot Broth & Quiet Reconciliation (ZERO Table Clipping!) */
export const LateNightCourtyardNoodleCartHotBrothSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      <mesh position={[0, 7.4, -18.0]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#4A5E80" />
      </mesh>
      <Box size={[14.4, 0.24, 10.6]} pos={[0, -0.12, -1.5]} color="#646E7E" />
      {Array.from({ length: 10 }).map((_, idx) => (
        <Box
          key={`nd-flag-${idx}`}
          size={[1.22, 0.014, 3.6]}
          pos={[-5.2 + idx * 1.18, 0.007, -0.8]}
          color={idx % 2 === 0 ? "#707A8C" : "#5E687A"}
          shadow={false}
        />
      ))}

      {/* Courtyard brick entrance archway & apartment facade behind */}
      <UrbanApartmentFacade pos={[0.8, 4.5, -5.2]} width={11.4} height={8.6} seed={5120} isNight={true} floors={3} cols={5} />
      <Box size={[1.15, 4.6, 0.58]} pos={[-3.85, 2.3, -2.65]} color="#7D6456" />
      <Box size={[1.15, 4.6, 0.58]} pos={[3.85, 2.3, -2.65]} color="#7D6456" />
      <StreetLampProp pos={[3.15, 0, -2.25]} rotY={-2.2} height={4.2} lit={true} />
      <OverheadWires y={5.6} spanX={10.4} zPositions={[-2.8, -4.2]} sag={0.35} />

      {/* Steaming late-night StreetNoodleCartProp on left-back at [-1.96, 0, -2.02] */}
      <StreetNoodleCartProp pos={[-1.96, 0, -2.02]} rotY={0.26} time={time} />
      <VintageBicycleProp pos={[2.38, 0, -1.86]} rotY={-0.38} frameColor="#587086" hasCrate={true} />
      <PainterlyTree pos={[-3.95, 0, -3.55]} seed={520} mood="night" scale={0.98} time={time} />

      {/* STRICT ANTI-CLIPPING 4-LEGGED FOLDING NOODLE TABLE at [0.0, 0, -0.84], w = 1.24, d = 0.66 (x in [-0.62, +0.62]) */}
      {/* Khánh sits at [-0.78, 0.10, -0.84] & Bác Tâm sits at [+0.78, 0.10, -0.84] -> 16cm outside table ends! */}
      <group position={[0.0, 0, -0.84]}>
        <Box size={[1.24, 0.048, 0.66]} pos={[0, 0.71, 0]} color="#886A50" />
        {([-0.56, 0.56] as const).map((lx) =>
          ([-0.27, 0.27] as const).map((lz, zIdx) => (
            <Box key={`nt-leg-${lx}-${zIdx}`} size={[0.048, 0.69, 0.048]} pos={[lx, 0.345, lz]} color="#5A4434" />
          ))
        )}
        {/* Left & Right wooden street stools at x = ±0.80 */}
        {([-0.80, 0.80] as const).map((sx, sIdx) => (
          <group key={`nstool-${sIdx}`} position={[sx, 0, 0]}>
            <Box size={[0.36, 0.042, 0.36]} pos={[0, 0.44, 0]} color="#6E5440" />
            <Box size={[0.042, 0.42, 0.042]} pos={[-0.14, 0.21, -0.14]} color="#543F30" />
            <Box size={[0.042, 0.42, 0.042]} pos={[0.14, 0.21, -0.14]} color="#543F30" />
            <Box size={[0.042, 0.42, 0.042]} pos={[-0.14, 0.21, 0.14]} color="#543F30" />
            <Box size={[0.042, 0.42, 0.042]} pos={[0.14, 0.21, 0.14]} color="#543F30" />
          </group>
        ))}

        {/* Two steaming ceramic noodle bowls, chopstick cylinder, condiment jars & warm tea glasses */}
        {([-0.34, 0.34] as const).map((bx, bIdx) => (
          <group key={`nbowl-${bIdx}`} position={[bx, 0.735, 0]}>
            <Cyl r={0.105} r2={0.068} h={0.072} pos={[0, 0.036, 0]} color="#EFE9DC" />
            <Cyl r={0.092} r2={0.092} h={0.012} pos={[0, 0.064, 0]} color="#D8A862" />
            {[0, 1].map((st) => {
              const p = (time * 0.48 + st * 0.5 + bIdx * 0.25) % 1;
              return (
                <mesh
                  key={`nb-st-${st}`}
                  position={[Math.sin(p * 4 + bIdx) * 0.03, 0.10 + p * 0.26, 0]}
                  layers={LAYER_FX}
                >
                  <sphereGeometry args={[0.026 + p * 0.032, 8, 8]} />
                  <meshBasicMaterial color="#FFFDF6" transparent opacity={(1 - p) * 0.30} depthWrite={false} />
                </mesh>
              );
            })}
          </group>
        ))}
        <Cyl r={0.042} h={0.12} pos={[0.0, 0.795, -0.14]} color="#6E5440" />
        <Cyl r={0.005} h={0.18} pos={[-0.01, 0.85, -0.14]} rot={[0.1, 0, 0.12]} color="#4E3A2A" />
        <Cyl r={0.005} h={0.18} pos={[0.015, 0.85, -0.13]} rot={[-0.1, 0, -0.14]} color="#4E3A2A" />
        <DrinkMugProp pos={[-0.18, 0.735, 0.16]} seed={5201} steam={false} time={time} />
        <DrinkMugProp pos={[0.18, 0.735, 0.16]} seed={5202} steam={false} time={time} />
      </group>

      {/* Bác Tâm's repaired brass lantern & toolbag resting safely beside his stool */}
      <SuitcaseProp pos={[1.16, 0.19, -1.06]} rot={[0, -0.32, 0]} color="#7A5A42" />
      <DomeUmbrellaProp pos={[-1.12, 0.06, -1.04]} rot={[0.12, 0, 0.22]} folded={true} shaftLen={0.76} color="#4A627A" />
    </group>
  );
};

/** Shot 21 — Surreal Mindscape #6: Dawn `<CommuterTrainCar3D>` Across Mirror Sea Where Fallen Pebbles Sprout Into Golden Lantern Buds */
export const SurrealDawnTrainOverHealingMirrorGardenSet: React.FC<{
  time: number;
  u: number;
  trainX: number;
}> = ({ time, trainX }) => {
  return (
    <group>
      <mesh position={[0, 7.6, -18.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#7C7086" />
      </mesh>
      {/* Warm golden-rose dawn horizon band */}
      <mesh position={[0, 2.2, -18.2]} layers={LAYER_FX}>
        <planeGeometry args={[68, 6.4]} />
        <meshBasicMaterial color="#E6B88E" transparent opacity={0.38} />
      </mesh>

      <SurrealMirrorWaterFloor
        time={time}
        color="#42526A"
        rippleCenters={[
          [-0.6, 0.1],
          [1.6, -1.2],
          [-2.0, -1.5],
        ]}
        paperBoats={[
          { pos: [-2.1, 0, -0.8], rotY: 0.28, glow: "#FFD892" },
          { pos: [1.3, 0, -0.7], rotY: -0.22, glow: "#FFD892" },
          { pos: [2.5, 0, -1.4], rotY: 0.44, glow: "#FFD892" },
        ]}
      />

      {/* Submerged timber rail sleepers & rails carrying the warm dawn CommuterTrainCar3D */}
      <Box size={[24.0, 0.04, 0.08]} pos={[0, 0.03, -2.02]} color="#6E7A8C" />
      <Box size={[24.0, 0.04, 0.08]} pos={[0, 0.03, -3.08]} color="#6E7A8C" />
      {Array.from({ length: 22 }).map((_, sIdx) => (
        <Box
          key={`slp-${sIdx}`}
          size={[0.24, 0.03, 1.44]}
          pos={[-8.8 + sIdx * 0.84, 0.015, -2.55]}
          color="#5C4A3C"
        />
      ))}
      <CommuterTrainCar3D pos={[trainX, 0.04, -2.55]} bodyColor="#5E7690" stripeColor="#E0B066" doorOpen={0} />

      {/* Foreground shallow stone causeway where smooth grey pebbles now sprout warm golden flower shoots! */}
      <Box size={[5.4, 0.08, 1.16]} pos={[-0.2, 0.02, 0.12]} color="#6E788A" />
      {[
        [-1.65, 0.36],
        [-1.18, -0.18],
        [0.36, 0.28],
        [0.98, -0.14],
        [1.58, 0.24],
      ].map(([px, pz], idx) => (
        <group key={`sprout-${idx}`} position={[px, 0.06, pz]}>
          {/* Smooth grey pebble on the causeway */}
          <mesh scale={[1.2, 0.65, 1.0]}>
            <sphereGeometry args={[0.075, 10, 8]} />
            <meshStandardMaterial color="#7C8696" roughness={0.9} />
          </mesh>
          {/* Golden stem & glowing blossom rising right beside the fallen stone */}
          <Cyl r={0.008} h={0.22} pos={[0.04, 0.11, 0]} rot={[0, 0, -0.12]} color="#6B8A68" />
          <mesh position={[0.06, 0.23, 0]} layers={LAYER_FX}>
            <sphereGeometry args={[0.046, 10, 8]} />
            <meshBasicMaterial color="#FFE29A" />
          </mesh>
          <mesh position={[0.06, 0.23, 0]} layers={LAYER_FX}>
            <sphereGeometry args={[0.13, 10, 8]} />
            <meshBasicMaterial color="#FFD68A" transparent opacity={0.26} depthWrite={false} />
          </mesh>
        </group>
      ))}

      <AtmosphericParticles3D
        variant="memory-petals"
        count={30}
        span={[9.4, 4.0, 6.4]}
        center={[0, 2.2, -1.2]}
        time={time}
        seed={5121}
      />
      <AtmosphericParticles3D
        variant="fireflies"
        count={20}
        span={[7.2, 2.8, 4.8]}
        center={[0, 1.3, -0.8]}
        time={time}
        seed={5122}
      />
    </group>
  );
};

/** Shot 22 — Misty Dawn Courtyard Well: Neighbor Stepping Out of Archway With Warm Tea Tray Before the Rebuilt Kiosk */
export const DawnCourtyardSecondPairOfHandsTeaTraySet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      <mesh position={[0, 7.8, -18.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#BACAE0" />
      </mesh>
      <Box size={[14.2, 0.24, 11.2]} pos={[0, -0.12, -1.6]} color="#8C867E" />
      {Array.from({ length: 8 }).map((_, rIdx) =>
        Array.from({ length: 7 }).map((__, cIdx) => (
          <Box
            key={`dw-cob-${rIdx}-${cIdx}`}
            size={[1.10, 0.014, 0.88]}
            pos={[-3.3 + cIdx * 1.12, 0.007, -4.1 + rIdx * 0.94]}
            color={(rIdx + cIdx) % 2 === 0 ? "#9A938A" : "#868078"}
            shadow={false}
          />
        ))
      )}

      {/* Daylight courtyard apartment facades + brick stairwell entrance archway on left */}
      <UrbanApartmentFacade pos={[0.6, 4.5, -5.1]} width={11.2} height={8.6} seed={5122} isNight={false} floors={3} cols={5} />
      <group position={[-2.25, 0, -2.05]}>
        <Box size={[1.86, 3.6, 0.46]} pos={[0, 1.8, 0]} color="#B6A896" />
        <Box size={[1.08, 2.46, 0.54]} pos={[0, 1.23, 0]} color="#6E665E" />
        <Box size={[1.28, 0.14, 0.54]} pos={[0, 2.50, 0.04]} color="#856A54" />
        <Box size={[1.34, 0.08, 0.42]} pos={[0, 0.04, 0.32]} color="#7D766E" />
      </group>

      {/* Freshly repaired wooden flower & umbrella kiosk glowing gently on right at [0.58, 0, -2.02] */}
      <RebuiltCedarKioskUnit pos={[0.58, 0, -2.02]} partialRepair={false} />

      <PainterlyTree pos={[-3.85, 0, -3.25]} seed={522} mood="sunny" scale={1.04} time={time} />
      <PainterlyTree pos={[3.95, 0, -3.45]} seed={523} mood="sunny" scale={0.96} time={time} />
      <VintageBicycleProp pos={[2.75, 0, -1.68]} rotY={-0.42} frameColor="#58748A" hasFrontBasket={true} />
      <ParkBenchProp pos={[-3.35, 0, -1.18]} rotY={0.48} seed={522} />
      {/* Courtyard stone flower trough & communal water tap standpipe */}
      <group position={[-1.08, 0, -2.52]}>
        <Box size={[0.96, 0.36, 0.42]} pos={[0, 0.18, 0]} color="#7E8692" />
        <Box size={[0.86, 0.08, 0.32]} pos={[0, 0.36, 0]} color="#5C4A3C" />
        {[-0.26, 0.0, 0.26].map((fx, fIdx) => (
          <group key={`tr-fl-${fIdx}`} position={[fx, 0.44, 0]}>
            <Cyl r={0.012} h={0.16} pos={[0, 0.06, 0]} color="#587A56" />
            <mesh position={[0, 0.16, 0]}>
              <sphereGeometry args={[0.065, 10, 8]} />
              <meshStandardMaterial color={fIdx === 1 ? "#E2B86E" : "#C87A60"} roughness={0.92} />
            </mesh>
          </group>
        ))}
      </group>
      <group position={[2.22, 0, -2.58]}>
        <Cyl r={0.036} h={0.78} pos={[0, 0.39, 0]} color="#626E7E" />
        <Box size={[0.04, 0.04, 0.14]} pos={[0, 0.70, 0.06]} color="#A88A58" />
        <Box size={[0.48, 0.12, 0.44]} pos={[0, 0.06, 0.14]} color="#76808E" />
      </group>
      <OverheadWires y={6.2} spanX={10.2} zPositions={[-2.8, -4.2]} sag={0.34} />
      <AtmosphericParticles3D
        variant="dust-motes"
        count={24}
        span={[6.8, 3.0, 4.6]}
        center={[0, 1.6, -1.4]}
        time={time}
        seed={5123}
      />
    </group>
  );
};

/** Shot 23 — Macro Golden-Morning Close-Up Beside Freshly Planed Cedar Kiosk Post & Hanging Brass Wind-Lantern */
export const MacroDawnCourtyardWindowConscienceSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const sway = Math.sin(time * 1.4) * 0.04;
  return (
    <group>
      <mesh position={[0, 5.5, -14.0]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#D8C6AC" />
      </mesh>
      <Box size={[8.4, 0.20, 6.8]} pos={[0, -0.10, -1.2]} color="#9A8E80" />
      <UrbanApartmentFacade pos={[0.2, 3.8, -5.6]} width={10.4} height={7.8} seed={5123} isNight={false} floors={3} cols={4} />
      <PainterlyTree pos={[-2.15, 0, -3.15]} seed={524} mood="sunny" scale={1.05} time={time} />

      {/* Close-up freshly planed golden-cedar kiosk corner post & eave beam on right (x = +0.74 -> clear of face at x = 0!) */}
      <Box size={[0.14, 2.65, 0.14]} pos={[0.74, 1.32, -0.92]} color="#B69268" />
      <Box size={[2.2, 0.12, 0.16]} pos={[0.12, 2.28, -0.92]} color="#9E7C56" />
      {/* Gently swaying brass wind-lantern & dried golden blossom bundle hanging from the cedar beam */}
      <group position={[0.48, 2.22, -0.84]} rotation={[0, 0, sway]}>
        <Cyl r={0.006} h={0.28} pos={[0, -0.14, 0]} color="#4A423A" />
        <Cyl r={0.058} r2={0.048} h={0.13} pos={[0, -0.34, 0]} color="#A88652" />
        <mesh position={[0, -0.34, 0]} layers={LAYER_FX}>
          <sphereGeometry args={[0.044, 10, 8]} />
          <meshBasicMaterial color="#FFF3C8" />
        </mesh>
        <mesh position={[0, -0.34, 0]} layers={LAYER_FX}>
          <sphereGeometry args={[0.18, 12, 10]} />
          <meshBasicMaterial color="#FFD892" transparent opacity={0.26} depthWrite={false} />
        </mesh>
      </group>
      <pointLight position={[0.68, 1.68, 0.42]} color="#FFE0A6" intensity={2.2} distance={4.2} decay={1.8} />

      <AtmosphericParticles3D
        variant="dust-motes"
        count={26}
        span={[3.2, 2.2, 2.6]}
        center={[0, 1.35, -0.8]}
        time={time}
        seed={5124}
      />
    </group>
  );
};

/** Shot 24 — Grand Crane Pullback Sunrise Finale: Rebuilt Courtyard Kiosk & Dozens of Apartment Windows Swinging Open to Real Sunlight */
export const GrandCraneSunriseOpenWindowsCourtyardFinaleSet: React.FC<{ time: number; u: number }> = ({
  time,
  u,
}) => {
  const shutterOpen = 0.35 + 0.65 * Math.min(1, u * 1.25);
  return (
    <group>
      <mesh position={[0, 8.6, -19.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#DFC6A2" />
      </mesh>
      <mesh position={[1.8, 6.2, -19.0]} layers={LAYER_FX}>
        <circleGeometry args={[1.65, 28]} />
        <meshBasicMaterial color="#FFF4D2" transparent opacity={0.76} />
      </mesh>

      {/* Sunlit courtyard flagstones & central stone promenade */}
      <Box size={[18.6, 0.24, 14.8]} pos={[0, -0.12, -2.2]} color="#A89D8E" />
      {Array.from({ length: 12 }).map((_, idx) => (
        <Box
          key={`fin-path-${idx}`}
          size={[1.48, 0.016, 0.92]}
          pos={[0.0, 0.008, 2.4 - idx * 1.02]}
          color={idx % 2 === 0 ? "#C2B6A4" : "#B4A896"}
          shadow={false}
        />
      ))}

      {/* Back & Side courtyard apartment wings whose windows now SWING OPEN wooden shutters to golden morning air! */}
      <Box size={[13.2, 9.2, 0.46]} pos={[0, 4.6, -6.2]} color="#C8B8A2" />
      <UrbanApartmentFacade pos={[0, 4.6, -5.94]} width={12.8} height={9.0} seed={5124} isNight={false} floors={3} cols={6} />
      {[0, 1].map((fl) =>
        [-4.0, -2.0, 0.0, 2.0, 4.0].map((wx, cIdx) => (
          <group key={`open-w-${fl}-${cIdx}`} position={[wx, 3.1 + fl * 2.2, -5.86]}>
            <Box size={[1.14, 1.32, 0.12]} pos={[0, 0, 0]} color="#78604C" />
            <mesh position={[0, 0, 0.07]} layers={LAYER_FX}>
              <planeGeometry args={[0.98, 1.16]} />
              <meshBasicMaterial color="#FFE5B4" transparent opacity={0.82} />
            </mesh>
            {/* Left & Right wooden shutters swinging wide open! */}
            <group position={[-0.54, 0, 0.08]} rotation={[0, -shutterOpen * 1.15, 0]}>
              <Box size={[0.48, 1.24, 0.04]} pos={[0.24, 0, 0]} color="#5E786C" />
            </group>
            <group position={[0.54, 0, 0.08]} rotation={[0, shutterOpen * 1.15, 0]}>
              <Box size={[0.48, 1.24, 0.04]} pos={[-0.24, 0, 0]} color="#5E786C" />
            </group>
          </group>
        ))
      )}

      {/* Left & Right courtyard apartment wings also swinging their wooden shutters open to morning light */}
      {([-1, 1] as const).map((side) => (
        <group key={`fin-wing-${side}`} position={[side * 5.85, 0, -2.6]}>
          <Box size={[0.46, 8.8, 7.6]} pos={[0, 4.4, 0]} color="#C2B29C" />
          {[-2.0, 0.2, 2.2].map((wz, wIdx) => (
            <group
              key={`sw-${wIdx}`}
              position={[-side * 0.25, 3.2 + (wIdx % 2) * 1.9, wz]}
              rotation={[0, -side * (Math.PI / 2), 0]}
            >
              <Box size={[1.08, 1.26, 0.12]} pos={[0, 0, 0]} color="#78604C" />
              <mesh position={[0, 0, 0.07]} layers={LAYER_FX}>
                <planeGeometry args={[0.92, 1.10]} />
                <meshBasicMaterial color="#FFE5B4" transparent opacity={0.80} />
              </mesh>
              <group position={[-0.50, 0, 0.08]} rotation={[0, -shutterOpen * 1.1, 0]}>
                <Box size={[0.44, 1.18, 0.04]} pos={[0.22, 0, 0]} color="#5E786C" />
              </group>
              <group position={[0.50, 0, 0.08]} rotation={[0, shutterOpen * 1.1, 0]}>
                <Box size={[0.44, 1.18, 0.04]} pos={[-0.22, 0, 0]} color="#5E786C" />
              </group>
            </group>
          ))}
        </group>
      ))}

      {/* Rebuilt thriving wooden flower & umbrella kiosk on left-midground + trees, bench, bicycle & peaceful 28m neighbors */}
      <RebuiltCedarKioskUnit pos={[-2.15, 0, -2.55]} partialRepair={false} />
      <PainterlyTree pos={[-4.65, 0, -3.45]} seed={525} mood="sunny" scale={1.12} time={time} />
      <PainterlyTree pos={[4.35, 0, -3.15]} seed={526} mood="sunny" scale={1.08} time={time} />
      <PainterlyTree pos={[3.25, 0, -0.65]} seed={527} mood="sunny" scale={0.94} time={time} />
      <ParkBenchProp pos={[2.55, 0, -1.95]} rotY={-0.32} seed={52} />
      <VintageBicycleProp pos={[-3.65, 0, -1.85]} rotY={0.36} frameColor="#58748A" hasFrontBasket={true} />
      <StreetLampProp pos={[3.55, 0, -3.95]} rotY={-2.1} height={4.3} lit={false} />
      <OverheadWires y={7.4} spanX={12.0} zPositions={[-3.4, -4.9]} sag={0.36} />

      {/* 28m Background Morning Neighbor Lanes strolling calmly through the sunlit courtyard */}
      {[0, 1, 2].map((idx) => (
        <ProceduralNPC
          key={`fin-npc-${idx}`}
          lane={[
            [-14.2, 0, -3.95 - idx * 0.45],
            [14.2, 0, -3.95 - idx * 0.45],
          ]}
          speed={0.74}
          seed={810 + idx * 17}
          isBlank={false}
          time={time}
        />
      ))}

      <AtmosphericParticles3D
        variant="dust-motes"
        count={32}
        span={[9.6, 4.2, 6.8]}
        center={[0, 2.2, -1.8]}
        time={time}
        seed={5125}
      />
    </group>
  );
};
