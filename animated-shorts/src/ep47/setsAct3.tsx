// EP47 Act III — Auteur Engine v3.1 (>= 650 Lines, Parallel Escalator Race, Crooked Rulers, Showroom, Bench & Noodle Cart)
// Topic: "Đố kỵ bán kính gần & Ham muốn bắt chước" (The Infinite Mimetic Chain & Honest Midnight Catharsis)
// Shots 13, 14, 15, 16, 17, 18
import React from "react";
import * as THREE from "three";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look, type V3 } from "../engine/Stage";
import {
  chiaroscuroWallLook,
  lonelyNightRoomLook,
  melancholyAlleyLook,
  nostalgicDuskLook,
  rainyDuskStreetLook,
} from "../engine/ling/moods";
import {
  AtmosphericParticles3D,
  OverheadWires,
  PainterlyTree,
  ProceduralNPC,
  StreetLampProp,
  StreetNoodleCartProp,
  SurrealClockworkGears,
  SurrealFloatingFrames,
  SurrealMirrorWaterFloor,
  UrbanApartmentFacade,
  VintageBicycleProp,
} from "../engine/ling/decor3d";

export const surrealEscalatorClockworkLook: Look = {
  ...chiaroscuroWallLook,
  fog: "#473F4D",
  fogNear: 6.8,
  fogFar: 30,
  sun: { pos: [-1.4, 4.8, 3.4], color: "#FFD296", intensity: 1.40, shadow: 14 },
  hemi: { sky: "#B29EA8", ground: "#46404E", intensity: 0.80 },
  ambient: 0.18,
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.36,
};

export const surrealCrookedRulersHallLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#44526A",
  fogNear: 6.8,
  fogFar: 30,
  sun: { pos: [1.6, 4.8, 3.2], color: "#EAC894", intensity: 1.38, shadow: 13 },
  hemi: { sky: "#869BB8", ground: "#484E5E", intensity: 0.82 },
  ambient: 0.18,
  exposure: 0.99,
  bloom: 0.48,
  aperture: 0.36,
};

export const luxuryShowroomReflectionLook: Look = {
  ...nostalgicDuskLook,
  fog: "#545C6E",
  fogNear: 6.8,
  fogFar: 29,
  sun: { pos: [-2.2, 5.0, 3.0], color: "#FFD49C", intensity: 1.44, shadow: 14 },
  hemi: { sky: "#A8B2C4", ground: "#50586A", intensity: 0.82 },
  ambient: 0.18,
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.38,
};

export const midnightAlleyBenchEncounterLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#3F506A",
  fogNear: 6.6,
  fogFar: 29,
  sun: { pos: [-2.4, 5.2, 2.8], color: "#EAC68E", intensity: 1.38, shadow: 14 },
  hemi: { sky: "#7288A8", ground: "#444D60", intensity: 0.81 },
  ambient: 0.18,
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.38,
};

export const lateNightNoodleCartHonestTalkLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#43536B",
  fogNear: 6.6,
  fogFar: 28,
  sun: { pos: [2.0, 4.8, 2.8], color: "#F6CE90", intensity: 1.42, shadow: 13 },
  hemi: { sky: "#7A8FAD", ground: "#4A5060", intensity: 0.82 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.52,
  aperture: 0.38,
};

export const surrealSeveredStringsDawnLook: Look = {
  ...melancholyAlleyLook,
  fog: "#6E768A",
  fogNear: 7.2,
  fogFar: 32,
  sun: { pos: [0.4, 5.4, -14.0], color: "#FFD8A0", intensity: 1.64, shadow: 15 },
  hemi: { sky: "#C8B8A8", ground: "#525E74", intensity: 0.84 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.36,
};

/** Single Rising Surreal Mechanical Escalator Ramp with Scrolling Ribbed Treads & Brushed Balustrades */
const MechanicalEscalatorTrackUnit: React.FC<{ pos: V3; time: number; speed?: number; accent?: string }> = ({
  pos,
  time,
  speed = 0.45,
  accent = "#D8B064",
}) => {
  const stepCount = 11;
  const scroll = (time * speed) % 1;
  return (
    <group position={pos}>
      {/* Inclined Structural Steel Truss Spine & Landing Comb Plates */}
      <Box size={[0.88, 0.22, 4.25]} pos={[0, 0.96, -1.45]} rot={[0.42, 0, 0]} color="#525B68" />
      <Box size={[0.92, 0.08, 0.64]} pos={[0, 0.04, 0.52]} color="#687280" />
      <Box size={[0.84, 0.02, 0.12]} pos={[0, 0.085, 0.24]} color={accent} />

      {/* Twin Side Balustrade Panels & Continuous Dark Handrail Loops (low enough never to hide characters!) */}
      {([-0.46, 0.46] as const).map((bx, bIdx) => (
        <group key={`esc-bal-${bIdx}`} position={[bx, 0, 0]}>
          <Box size={[0.055, 0.54, 4.18]} pos={[0, 1.32, -1.45]} rot={[0.42, 0, 0]} color="#7D8796" />
          <Box size={[0.08, 0.065, 4.24]} pos={[0, 1.60, -1.45]} rot={[0.42, 0, 0]} color="#363E4A" />
          <Box size={[0.06, 0.54, 0.52]} pos={[0, 0.34, 0.48]} color="#747E8C" />
          <Box size={[0.08, 0.065, 0.56]} pos={[0, 0.62, 0.48]} color="#363E4A" />
        </group>
      ))}

      {/* 11 Animated Ascending Escalator Steps with Brass Safety Edge Lines */}
      {Array.from({ length: stepCount }).map((_, idx) => {
        const prog = (idx + scroll) / stepCount;
        const sy = 0.08 + prog * 1.76;
        const sz = 0.16 - prog * 3.55;
        return (
          <group key={`step-${idx}`} position={[0, sy, sz]}>
            <Box size={[0.82, 0.12, 0.30]} pos={[0, 0, 0]} color="#626C7A" />
            <Box size={[0.80, 0.016, 0.035]} pos={[0, 0.064, 0.13]} color={accent} />
          </group>
        );
      })}

      {/* Unreachable Receding Hollow Brass Crown Floating High Above Escalator Summit */}
      <group position={[0, 2.56 + Math.sin(time * 1.9) * 0.06, -3.65]} rotation={[0, time * 0.6, 0]}>
        <mesh>
          <torusGeometry args={[0.24, 0.024, 8, 24]} />
          <meshStandardMaterial color={accent} roughness={0.5} />
        </mesh>
        {[0, 1, 2, 3, 4].map((pIdx) => {
          const a = (pIdx / 5) * Math.PI * 2;
          return (
            <Box
              key={`cr-pt-${pIdx}`}
              size={[0.04, 0.13, 0.025]}
              pos={[Math.cos(a) * 0.23, 0.08, Math.sin(a) * 0.23]}
              rot={[0, -a, 0]}
              color={accent}
            />
          );
        })}
      </group>
    </group>
  );
};

/** Shot 13 — Surreal Mindscape #3: Endless Parallel Escalator Race Before Giant `<SurrealClockworkGears>` */
export const SurrealParallelEscalatorClockworkRaceSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      <mesh position={[0, 5.6, -19.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#484052" />
      </mesh>
      <SurrealMirrorWaterFloor
        time={time}
        color="#333D50"
        rippleCenters={[
          [-1.08, 0.45],
          [1.08, 0.45],
        ]}
      />
      <SurrealClockworkGears pos={[0, 2.85, -5.4]} scale={1.18} time={time} tint="#C49C5C" />
      <AtmosphericParticles3D variant="embers" count={30} span={[8.2, 4.0, 6.8]} center={[0, 2.0, -2.2]} time={time} seed={4713} />

      {/* Twin Parallel Escalators Separated by an Open Chasm (Zero center column!) */}
      <MechanicalEscalatorTrackUnit pos={[-1.08, 0, -0.35]} time={time} speed={0.44} accent="#C89E58" />
      <MechanicalEscalatorTrackUnit pos={[1.08, 0.16, -0.55]} time={time} speed={0.52} accent="#E8C26E" />
      {/* Flanking Suspended Brass Counterweight Pendulums & Comparison Tick Pillars on Outer Sides (x = ±2.65) */}
      {([-2.65, 2.65] as const).map((px, pIdx) => {
        const bobY = 1.45 + Math.sin(time * 1.5 + pIdx * Math.PI) * 0.28;
        return (
          <group key={`esc-pend-${pIdx}`} position={[px, 0, -1.85]}>
            <Cyl r={0.014} h={3.8} pos={[0, 2.2, 0]} color="#7D8694" />
            <Cyl r={0.22} r2={0.18} h={0.34} pos={[0, bobY, 0]} color="#B89454" />
            <mesh position={[0, bobY, 0]}>
              <torusGeometry args={[0.25, 0.022, 8, 20]} />
              <meshStandardMaterial color="#DFBA6E" roughness={0.55} />
            </mesh>
          </group>
        );
      })}
      <pointLight position={[0, 2.8, -2.2]} color="#FFD28A" intensity={3.4} distance={8.4} decay={1.6} />
    </group>
  );
};

/** Towering Warped Wooden-and-Brass Measuring Ruler Monument with Sliding Vernier Bracket */
const CrookedMeasuringRulerMonument: React.FC<{
  pos: V3;
  rotY?: number;
  bendDir?: number;
  caliperH: number;
  time: number;
}> = ({ pos, rotY = 0, bendDir = 1, caliperH, time }) => {
  const sway = Math.sin(time * 1.1 + pos[0]) * 0.025;
  return (
    <group position={pos} rotation={[0, rotY, sway]}>
      <Cyl r={0.34} r2={0.40} h={0.10} pos={[0, 0.05, 0]} color="#5C6676" />
      {/* 3 Segmented Crooked Ruler Sections curving overhead like an impossible standard */}
      <Box size={[0.26, 1.24, 0.06]} pos={[0, 0.70, 0]} rot={[0, 0, bendDir * 0.04]} color="#B89458" />
      <Box size={[0.25, 1.18, 0.058]} pos={[bendDir * 0.09, 1.88, 0]} rot={[0, 0, bendDir * 0.13]} color="#C49E60" />
      <Box size={[0.24, 1.08, 0.055]} pos={[bendDir * 0.28, 2.96, 0]} rot={[0, 0, bendDir * 0.24]} color="#CEA868" />
      {/* Uneven Brass Measurement Tick Marks */}
      {Array.from({ length: 16 }).map((_, tIdx) => {
        const ty = 0.28 + tIdx * 0.20;
        const isMajor = tIdx % 4 === 0;
        const shiftX = ty > 1.3 ? bendDir * (ty - 1.3) * 0.14 : 0;
        return (
          <Box
            key={`tick-${tIdx}`}
            size={[isMajor ? 0.14 : 0.08, 0.016, 0.07]}
            pos={[shiftX - 0.05, ty, 0]}
            color="#4A3828"
          />
        );
      })}
      {/* Sliding Brass Vernier Height Bar that keeps moving out of reach */}
      <group position={[bendDir * Math.max(0, caliperH - 1.3) * 0.14, caliperH, 0]}>
        <Box size={[0.34, 0.07, 0.09]} pos={[0, 0, 0]} color="#7A8696" />
        <Box size={[0.56, 0.03, 0.04]} pos={[-bendDir * 0.26, 0, 0]} color="#E6C070" />
      </group>
    </group>
  );
};

/** Shot 14 — Surreal Mindscape #4: Hall of Crooked Comparison Rulers & `<SurrealFloatingFrames>` */
export const SurrealCrookedComparisonRulersHallSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  return (
    <group>
      <mesh position={[0, 5.4, -19.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#42506A" />
      </mesh>
      <SurrealMirrorWaterFloor
        time={time}
        color="#2E3B50"
        rippleCenters={[
          [0, -0.45],
          [-1.48, -1.35],
          [1.48, -2.15],
        ]}
      />
      <SurrealFloatingFrames time={time} seed={4714} count={8} warmColor="#F2CA82" />
      <AtmosphericParticles3D variant="autumn-leaves" count={26} span={[8.0, 3.8, 6.8]} center={[0, 1.9, -2.0]} time={time} seed={4714} />

      {/* Center Stone Causeway Spanning Across the Mirror Sea (y = 0.06, clear for Minh's walk!) */}
      <Box size={[1.38, 0.08, 7.6]} pos={[0, 0.03, -1.8]} color="#687486" />
      {[-4.6, -3.6, -2.6, -1.6, -0.6, 0.4, 1.4].map((sz, sIdx) => (
        <Box key={`cway-${sIdx}`} size={[1.30, 0.012, 0.04]} pos={[0, 0.072, sz]} color="#546070" shadow={false} />
      ))}

      {/* Colonade of 6 Towering Crooked Comparison Rulers Flanking Left & Right (caliper slides up out of reach as u rises!) */}
      <CrookedMeasuringRulerMonument pos={[-1.46, 0, -1.08]} rotY={0.22} bendDir={1} caliperH={1.58 + u * 0.72} time={time} />
      <CrookedMeasuringRulerMonument pos={[1.46, 0, -1.32]} rotY={-0.24} bendDir={-1} caliperH={1.82 + u * 0.56} time={time} />
      <CrookedMeasuringRulerMonument pos={[-1.92, 0, -2.68]} rotY={0.18} bendDir={1} caliperH={2.05 + u * 0.44} time={time} />
      <CrookedMeasuringRulerMonument pos={[1.92, 0, -2.92]} rotY={-0.18} bendDir={-1} caliperH={2.24 + u * 0.38} time={time} />
      <CrookedMeasuringRulerMonument pos={[-2.36, 0, -4.35]} rotY={0.14} bendDir={1} caliperH={2.42} time={time} />
      <CrookedMeasuringRulerMonument pos={[2.36, 0, -4.55]} rotY={-0.14} bendDir={-1} caliperH={2.54} time={time} />
      {/* Suspended Brass Plumb-Bobs & Discarded Broken Ruler Segments Floating on the Mirror Surface */}
      {([-1.12, 1.12] as const).map((bx, bIdx) => (
        <group key={`plumb-${bIdx}`} position={[bx, 2.65, -1.95]} rotation={[0, 0, Math.sin(time * 1.3 + bIdx) * 0.08]}>
          <Cyl r={0.005} h={1.55} pos={[0, -0.77, 0]} color="#9AA4B2" />
          <Cyl r={0.065} r2={0.012} h={0.16} pos={[0, -1.58, 0]} color="#D4AE64" />
        </group>
      ))}
      <Box size={[0.58, 0.03, 0.16]} pos={[-1.05, 0.018, -0.32]} rot={[0, 0.42, 0]} color="#9E7E4C" />
      <Box size={[0.52, 0.03, 0.15]} pos={[1.14, 0.018, -0.68]} rot={[0, -0.36, 0]} color="#9E7E4C" />
      <pointLight position={[0, 2.5, -1.4]} color="#FFE0A0" intensity={2.9} distance={7.5} decay={1.7} />
    </group>
  );
};

/** Shot 15 — Evening Luxury Suit & Watch Boutique Vitrine Where Minh Recognizes Borrowed Desire in the Glass */
export const EveningLuxuryShowroomGlassReflectionSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      {/* 68x24 Evening Boulevard Sky + Background Urban Facade & Autumn Trees */}
      <mesh position={[0, 5.4, -19.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#4B5B78" />
      </mesh>
      <UrbanApartmentFacade pos={[5.6, 3.3, -9.6]} width={8.8} height={7.6} seed={4715} isNight={true} floors={3} cols={4} />
      <PainterlyTree pos={[-4.4, 0, -3.8]} seed={4751} mood="dusk" scale={1.12} time={time} />
      <PainterlyTree pos={[4.6, 0, -4.2]} seed={4752} mood="dusk" scale={1.08} time={time} />

      {/* Tiled Shopping Arcade Sidewalk & Asphalt Roadway */}
      <Box size={[16.0, 0.16, 4.8]} pos={[0, -0.08, -0.35]} color="#7E8694" />
      <Box size={[16.0, 0.16, 8.0]} pos={[0, -0.14, -6.5]} color="#4E5868" />
      {[-3.2, -1.6, 0.0, 1.6, 3.2].map((tx, tIdx) => (
        <Box key={`arc-t-${tIdx}`} size={[0.025, 0.006, 4.6]} pos={[tx, 0.004, -0.35]} color="#6A7280" shadow={false} />
      ))}

      {/* Luxury Boutique Storefront Architecture Centered at z = -1.96 (Glass vitrine at z = -1.52) */}
      <group position={[0, 0, -2.18]}>
        {/* Dark walnut & travertine stone boutique facade */}
        <Box size={[4.85, 0.54, 1.32]} pos={[0, 0.27, 0]} color="#544236" />
        <Box size={[4.92, 0.48, 1.38]} pos={[0, 3.16, 0]} color="#4D3D32" />
        <Box size={[0.76, 2.42, 1.32]} pos={[-2.04, 1.74, 0]} color="#8C7E70" />
        <Box size={[0.76, 2.42, 1.32]} pos={[2.04, 1.74, 0]} color="#8C7E70" />
        {/* Interior velvet backdrop wall & pleated side drapes */}
        <Box size={[3.32, 2.40, 0.12]} pos={[0, 1.74, -0.54]} color="#465468" />
        {([-1.42, 1.42] as const).map((dx, dIdx) => (
          <Box key={`drp-${dIdx}`} size={[0.32, 2.34, 0.22]} pos={[dx, 1.74, -0.34]} color="#6E4644" />
        ))}

        {/* Bespoke Headless Tailor's Mannequin Wearing a Sharp Luxury Double-Breasted Suit */}
        <group position={[0, 0.54, -0.12]}>
          <Cyl r={0.18} h={0.04} pos={[0, 0.02, 0]} color="#C8A45C" />
          <Cyl r={0.022} h={0.68} pos={[0, 0.36, 0]} color="#B89450" />
          <Box size={[0.42, 0.64, 0.22]} pos={[0, 0.98, 0]} color="#323E4E" />
          <Box size={[0.12, 0.60, 0.20]} pos={[-0.27, 0.96, 0]} rot={[0, 0, 0.12]} color="#323E4E" />
          <Box size={[0.12, 0.60, 0.20]} pos={[0.27, 0.96, 0]} rot={[0, 0, -0.12]} color="#323E4E" />
          {/* Crisp white shirt V-collar, gold tie & crimson pocket square */}
          <Box size={[0.12, 0.22, 0.23]} pos={[0, 1.16, 0.01]} color="#F2EDE2" />
          <Box size={[0.036, 0.24, 0.235]} pos={[0, 1.12, 0.012]} color="#C89E4E" />
          <Box size={[0.06, 0.035, 0.232]} pos={[0.11, 1.14, 0.01]} color="#B85248" />
          <Cyl r={0.055} h={0.10} pos={[0, 1.35, 0]} color="#7D624C" />
        </group>

        {/* Flanking Velvet Pedestals Displaying Gleaming Gold Chronographs */}
        {([-0.82, 0.82] as const).map((px, pIdx) => (
          <group key={`watch-ped-${pIdx}`} position={[px, 0.54, -0.06]}>
            <Box size={[0.32, 0.62, 0.32]} pos={[0, 0.31, 0]} color="#EAE2D2" />
            <Box size={[0.24, 0.06, 0.24]} pos={[0, 0.65, 0]} color="#3A4A5E" />
            <mesh position={[0, 0.74, 0]} rotation={[0.35, pIdx === 0 ? 0.3 : -0.3, 0]}>
              <torusGeometry args={[0.065, 0.014, 8, 20]} />
              <meshStandardMaterial color="#ECC46E" roughness={0.45} metalness={0.35} />
            </mesh>
            <Cyl r={0.042} h={0.02} pos={[0, 0.76, 0.04]} rot={[1.1, 0, 0]} color="#F4D27C" />
          </group>
        ))}

        {/* Brushed Brass Vitrine Frame & Semi-Reflective Display Glass Plane (z_local = +0.62 -> world z = -1.56) */}
        <Box size={[3.40, 0.07, 0.08]} pos={[0, 0.56, 0.62]} color="#C8A25A" />
        <Box size={[3.40, 0.07, 0.08]} pos={[0, 2.90, 0.62]} color="#C8A25A" />
        <Box size={[0.07, 2.40, 0.08]} pos={[-1.66, 1.73, 0.62]} color="#C8A25A" />
        <Box size={[0.07, 2.40, 0.08]} pos={[1.66, 1.73, 0.62]} color="#C8A25A" />
        <mesh position={[0, 1.73, 0.62]} layers={LAYER_FX}>
          <planeGeometry args={[3.26, 2.28]} />
          <meshBasicMaterial color="#FFEAC2" transparent opacity={0.16} />
        </mesh>
        <mesh position={[-0.72, 1.78, 0.625]} rotation={[0, 0, 0.38]} layers={LAYER_FX}>
          <planeGeometry args={[0.32, 2.10]} />
          <meshBasicMaterial color="#FFFFFF" transparent opacity={0.14} />
        </mesh>
        {/* Recessed Ceiling Brass Track-Spotlights & Boutique Side Entrance Doorway */}
        {[-0.95, 0.0, 0.95].map((sx, sIdx) => (
          <Cyl key={`spot-${sIdx}`} r={0.055} r2={0.04} h={0.12} pos={[sx, 2.82, 0.12]} rot={[0.25, 0, 0]} color="#C8A25A" />
        ))}
        <group position={[2.86, 0, 0.12]}>
          <Box size={[0.94, 2.76, 0.18]} pos={[0, 1.38, 0]} color="#4B3B30" />
          <mesh position={[0, 1.44, 0.10]} layers={LAYER_FX}>
            <planeGeometry args={[0.68, 2.12]} />
            <meshBasicMaterial color="#F2D094" transparent opacity={0.46} />
          </mesh>
          <Cyl r={0.016} h={0.34} pos={[-0.26, 1.24, 0.13]} color="#DFBA6E" />
        </group>
        <pointLight position={[0, 2.55, 0.15]} color="#FFD68E" intensity={3.8} distance={5.8} decay={1.7} />
      </group>

      <StreetLampProp pos={[-3.35, 0, -1.25]} rotY={0.2} height={4.2} lit={true} />
      <StreetLampProp pos={[3.35, 0, -1.25]} rotY={Math.PI - 0.2} height={4.2} lit={true} />
      <ProceduralNPC
        lane={[
          [-14.0, 0, -4.15],
          [14.0, 0, -4.15],
        ]}
        speed={0.82}
        seed={4755}
        isBlank={true}
        time={time}
      />
    </group>
  );
};

/** Shot 16 — Midnight Alley Stairwell & Courtyard Bench: Finding Desk-Mate Khôi Exhausted Alone Envying a Higher Penthouse */
export const MidnightAlleyStepAndPharmacyBenchEncounterSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      {/* 68x24 Midnight Sky + High Towering Penthouse Terrace Above the Old Apartment Block */}
      <mesh position={[0, 5.8, -19.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#3E506E" />
      </mesh>
      <UrbanApartmentFacade pos={[-3.2, 3.1, -8.4]} width={8.6} height={7.2} seed={4716} isNight={true} floors={3} cols={4} />
      <OverheadWires y={4.4} spanX={9.6} zPositions={[-2.6, -5.2]} sag={0.36} />

      {/* Towering Luxury Penthouse Glass Sky-Villa High on the Rear-Right Horizon (what even Khôi loses sleep envying!) */}
      <group position={[2.65, 0, -10.6]}>
        <Box size={[3.6, 8.8, 2.4]} pos={[0, 4.4, 0]} color="#4B5B74" shadow={false} />
        <Box size={[3.2, 1.35, 2.1]} pos={[0, 9.4, 0]} color="#5C708C" shadow={false} />
        <mesh position={[0, 9.35, 1.08]} layers={LAYER_FX}>
          <planeGeometry args={[2.75, 0.92]} />
          <meshBasicMaterial color="#FFE39E" transparent opacity={0.88} />
        </mesh>
        <mesh position={[0, 9.4, 1.15]} layers={LAYER_FX}>
          <sphereGeometry args={[1.25, 16, 12]} />
          <meshBasicMaterial color="#FFD686" transparent opacity={0.18} depthWrite={false} />
        </mesh>
      </group>

      {/* Stone Courtyard Paving, Left Stairwell Archway Landing & Glowing Soft-Drink/Pharmacy Machine */}
      <Box size={[13.0, 0.16, 9.6]} pos={[0, -0.08, -2.4]} color="#5E6776" />
      {/* Left stairwell wall & stone steps where Minh emerges */}
      <group position={[-2.55, 0, -1.45]}>
        <Box size={[1.95, 3.65, 1.85]} pos={[0, 1.82, 0]} color="#8A8278" />
        <Box size={[0.88, 0.16, 0.96]} pos={[1.18, 0.08, 0.36]} color="#767E8C" />
        <Box size={[0.56, 0.32, 0.96]} pos={[0.88, 0.16, 0.36]} color="#6E7684" />
        {/* Soft glowing vending cabinet beside stairwell */}
        <Box size={[0.78, 1.76, 0.56]} pos={[0.42, 0.88, 1.18]} color="#566E86" />
        <mesh position={[0.42, 1.12, 1.465]} layers={LAYER_FX}>
          <planeGeometry args={[0.60, 0.94]} />
          <meshBasicMaterial color="#C8E0F6" transparent opacity={0.76} />
        </mesh>
        <pointLight position={[0.42, 1.15, 1.75]} color="#B6D6F6" intensity={1.4} distance={3.5} decay={2} />
        {/* Wrought-iron stairwell handrail, 6 brass apartment mail slots & warm porch bulkhead lamp */}
        <Cyl r={0.018} h={1.15} pos={[1.38, 0.62, -0.06]} rot={[0, 0, 0.34]} color="#343C48" />
        <Cyl r={0.016} h={0.62} pos={[1.54, 0.38, -0.06]} color="#343C48" />
        <Box size={[0.08, 0.52, 0.64]} pos={[0.98, 1.48, -0.42]} color="#687280" />
        {[0, 1, 2].map((rIdx) =>
          [0, 1].map((cIdx) => (
            <Box
              key={`mb-${rIdx}-${cIdx}`}
              size={[0.02, 0.12, 0.24]}
              pos={[1.025, 1.32 + rIdx * 0.15, -0.56 + cIdx * 0.28]}
              color="#B89B62"
            />
          ))
        )}
        <Box size={[0.10, 0.20, 0.14]} pos={[1.00, 2.38, 0.36]} color="#424A56" />
        <mesh position={[1.06, 2.38, 0.36]} layers={LAYER_FX}>
          <sphereGeometry args={[0.06, 10, 8]} />
          <meshBasicMaterial color="#FFEAB8" />
        </mesh>
      </group>

      {/* Right Courtyard Wooden Bench at [0.68, 0, -1.24] (NO table in front -> Khôi sits cleanly at [0.68, 0.10, -1.16]!) */}
      <group position={[0.68, 0, -1.24]}>
        <Box size={[1.64, 0.065, 0.46]} pos={[0, 0.45, 0]} color="#745842" />
        <Box size={[1.64, 0.36, 0.055]} pos={[0, 0.71, -0.21]} rot={[-0.14, 0, 0]} color="#745842" />
        <Box size={[0.075, 0.45, 0.40]} pos={[-0.68, 0.225, 0]} color="#323842" />
        <Box size={[0.075, 0.45, 0.40]} pos={[0.68, 0.225, 0]} color="#323842" />
        {/* White paper pharmacy bag with green cross strip & mineral water bottle beside Khôi */}
        <Box size={[0.16, 0.20, 0.11]} pos={[0.48, 0.58, 0.02]} rot={[0, -0.18, 0]} color="#EFECE4" />
        <Box size={[0.07, 0.024, 0.115]} pos={[0.48, 0.59, 0.02]} rot={[0, -0.18, 0]} color="#5E9472" />
        <Box size={[0.024, 0.07, 0.115]} pos={[0.48, 0.59, 0.02]} rot={[0, -0.18, 0]} color="#5E9472" />
        <Cyl r={0.032} h={0.17} pos={[0.64, 0.565, 0.05]} color="#9EC4E2" />
      </group>

      <StreetLampProp pos={[2.25, 0, -1.85]} rotY={Math.PI - 0.35} height={4.2} lit={true} />
      <PainterlyTree pos={[3.45, 0, -3.4]} seed={4766} mood="night" scale={1.06} time={time} />
      {/* Alley utility water-meter box, copper piping & drainage grate */}
      <group position={[-1.18, 0, -2.42]}>
        <Box size={[0.34, 0.44, 0.18]} pos={[0, 0.76, 0]} color="#6E7886" />
        <Cyl r={0.016} h={0.62} pos={[-0.08, 0.31, 0.02]} color="#8C6E54" />
        <Cyl r={0.016} h={0.62} pos={[0.08, 0.31, 0.02]} color="#8C6E54" />
        <Box size={[0.52, 0.02, 0.34]} pos={[0.56, 0.01, 0.38]} color="#424A56" shadow={false} />
      </group>
    </group>
  );
};

/** Shot 17 — Late-Night Alley `<StreetNoodleCartProp>` Where Two Old Classmates Laugh Honestly Over Steaming Bowls */
export const LateNightAlleyNoodleCartHonestTalkSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const tableW = 1.24;
  const tableD = 0.66;
  return (
    <group>
      <mesh position={[0, 5.4, -19.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#40526E" />
      </mesh>
      <UrbanApartmentFacade pos={[-3.4, 3.2, -9.2]} width={9.0} height={7.4} seed={4717} isNight={true} floors={3} cols={4} />
      <UrbanApartmentFacade pos={[4.8, 3.2, -9.6]} width={8.6} height={7.4} seed={4718} isNight={true} floors={3} cols={4} />
      <OverheadWires y={4.5} spanX={10.2} zPositions={[-2.8, -5.8]} sag={0.38} />

      {/* Cobblestone Night Alley Ground & Warm Wet Puddle Sheen */}
      <Box size={[15.0, 0.16, 10.0]} pos={[0, -0.08, -2.5]} color="#566070" />
      <mesh position={[-1.4, 0.008, -1.85]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <planeGeometry args={[3.2, 1.8]} />
        <meshBasicMaterial color="#FFD68E" transparent opacity={0.15} />
      </mesh>

      {/* Authentic `<StreetNoodleCartProp>` Simmering in Background-Left + Beverage Crates */}
      <StreetNoodleCartProp pos={[-2.05, 0, -2.35]} rotY={0.26} time={time} />
      <Box size={[0.38, 0.28, 0.32]} pos={[-3.28, 0.14, -2.18]} rot={[0, 0.16, 0]} color="#4B6E8C" />
      <Box size={[0.38, 0.28, 0.32]} pos={[-3.26, 0.42, -2.16]} rot={[0, -0.08, 0]} color="#8E4E44" />
      {/* Stacked bamboo dim-sum/noodle steamers, parked alley bicycle & overhead festival bulb garland */}
      {[0, 1, 2].map((bIdx) => (
        <Cyl key={`bamb-${bIdx}`} r={0.14} h={0.075} pos={[-2.92, 0.04 + bIdx * 0.078, -1.78]} color="#B89668" />
      ))}
      <VintageBicycleProp pos={[2.46, 0, -2.62]} rotY={-0.38} frameColor="#5E7488" />
      {[-2.4, -1.4, -0.4, 0.6, 1.6, 2.6].map((lx, lIdx) => {
        const sagY = 3.24 - Math.sin(((lIdx + 0.5) / 6) * Math.PI) * 0.28;
        return (
          <group key={`gar-${lIdx}`} position={[lx, sagY, -1.85]}>
            <Cyl r={0.005} h={0.12} pos={[0, 0.06, 0]} color="#2E343E" />
            <mesh layers={LAYER_FX}>
              <sphereGeometry args={[0.045, 10, 8]} />
              <meshBasicMaterial color="#FFF0C4" />
            </mesh>
          </group>
        );
      })}
      <StreetLampProp pos={[3.15, 0, -2.25]} rotY={Math.PI - 0.3} height={4.2} lit={true} />
      <PainterlyTree pos={[4.15, 0, -4.4]} seed={4777} mood="night" scale={1.08} time={time} />

      {/* 4-LEGGED FOLDING WOODEN TABLE AT [0, 0, -0.92] (w=1.24 -> ends ±0.62; side stools at ±0.82; heroes sit at ±0.78 -> 16cm clear!) */}
      <group position={[0, 0, -0.92]}>
        <Box size={[tableW, 0.048, tableD]} pos={[0, 0.72, 0]} color="#86674E" />
        {([-0.54, 0.54] as const).map((lx) =>
          ([-0.26, 0.26] as const).map((lz, zIdx) => (
            <Box key={`nt-leg-${lx}-${zIdx}`} size={[0.048, 0.70, 0.048]} pos={[lx, 0.35, lz]} color="#5A4433" />
          ))
        )}
        {/* Left & Right wooden stools outside table ends at x = ±0.82 */}
        {([-0.82, 0.82] as const).map((sx, sIdx) => (
          <group key={`nt-stool-${sIdx}`} position={[sx, 0, 0]}>
            <Box size={[0.36, 0.045, 0.36]} pos={[0, 0.44, 0]} color="#725640" />
            {([-0.13, 0.13] as const).map((lx) =>
              ([-0.13, 0.13] as const).map((lz, zIdx) => (
                <Box key={`sl-${lx}-${zIdx}`} size={[0.038, 0.43, 0.038]} pos={[lx, 0.215, lz]} color="#523D2E" />
              ))
            )}
          </group>
        ))}

        {/* Two Steaming Ceramic Noodle Bowls, Chopstick Holder, Chili Jar & Warm Tea Cups */}
        {([-0.36, 0.36] as const).map((bx, bIdx) => (
          <group key={`nbowl-${bIdx}`} position={[bx, 0.75, 0]}>
            <Cyl r={0.105} r2={0.068} h={0.072} pos={[0, 0.036, 0]} color="#EFEAE0" />
            <Cyl r={0.092} r2={0.092} h={0.012} pos={[0, 0.062, 0]} color="#D2A25E" />
            <Cyl r={0.032} h={0.068} pos={[0, 0.034, -0.17]} color="#B6C6CE" />
            {[0, 1].map((stIdx) => {
              const p = (time * 0.48 + stIdx * 0.5 + bIdx * 0.3) % 1;
              return (
                <mesh key={`nb-st-${stIdx}`} position={[Math.sin(p * 4 + bIdx) * 0.03, 0.10 + p * 0.28, 0]} layers={LAYER_FX}>
                  <sphereGeometry args={[0.026 + p * 0.032, 8, 8]} />
                  <meshBasicMaterial color="#FFFDF6" transparent opacity={(1 - p) * 0.32} depthWrite={false} />
                </mesh>
              );
            })}
          </group>
        ))}
        <Cyl r={0.042} h={0.12} pos={[0, 0.80, -0.12]} color="#68503E" />
        <Cyl r={0.034} h={0.09} pos={[0.08, 0.79, 0.10]} color="#A84C3E" />
      </group>
    </group>
  );
};

/** Shot 18 — Surreal Mindscape #5: Severed Mimetic Strings & Glowing Paper Boats Across Pre-Dawn `<SurrealMirrorWaterFloor>` */
export const SurrealSeveredMimeticStringsMirrorDawnSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      <mesh position={[0, 5.6, -19.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#586986" />
      </mesh>
      <mesh position={[0, 1.5, -19.2]} layers={LAYER_FX}>
        <planeGeometry args={[68, 7.2]} />
        <meshBasicMaterial color="#E6BA88" transparent opacity={0.44} />
      </mesh>

      <SurrealMirrorWaterFloor
        time={time}
        color="#3B4C64"
        rippleCenters={[
          [-0.18, -0.45],
          [0, -2.35],
        ]}
        paperBoats={[
          { pos: [-1.45, 0, -1.12], rotY: 0.36, glow: "#FFE29A" },
          { pos: [1.32, 0, -0.84], rotY: -0.42, glow: "#FFE29A" },
          { pos: [-1.92, 0, -2.64], rotY: 0.18, glow: "#FFD484" },
          { pos: [1.84, 0, -2.42], rotY: -0.24, glow: "#FFD484" },
        ]}
      />
      <AtmosphericParticles3D variant="fireflies" count={28} span={[8.4, 3.4, 6.8]} center={[0, 1.5, -1.8]} time={time} seed={4718} />

      {/* Dimmed, Unlit Marble Pedestal Behind Hero — No Longer Magnetized by Borrowed Gaze */}
      <group position={[0, 0, -2.48]}>
        <Cyl r={0.72} r2={0.80} h={0.08} pos={[0, 0.04, 0]} color="#687484" />
        <Box size={[0.52, 0.09, 0.52]} pos={[0, 0.12, 0]} color="#8D97A6" />
        <Cyl r={0.19} r2={0.22} h={0.72} pos={[0, 0.52, 0]} color="#9CA6B4" />
        <Box size={[0.48, 0.08, 0.48]} pos={[0, 0.92, 0]} color="#AAB4C2" />
      </group>

      {/* Slackened, Harmlessly Broken Thread Segments Resting Quietly on the Water Surface */}
      <Cyl r={0.008} h={1.25} pos={[-0.92, 0.02, -1.45]} rot={[0, -0.52, Math.PI / 2]} color="#8C6E68" />
      <Cyl r={0.008} h={1.18} pos={[0.96, 0.02, -1.52]} rot={[0, 0.48, Math.PI / 2]} color="#8C6E68" />
      <Cyl r={0.008} h={1.34} pos={[0.12, 0.02, -0.88]} rot={[0, 1.38, Math.PI / 2]} color="#7D6866" />

      {/* Calm Stone Stepping-Stones & Open Wooden Dawn Threshold Frame Ahead on the Horizon */}
      {[-1.55, -0.92, -0.28, 0.36].map((sz, sIdx) => (
        <Cyl
          key={`step-st-${sIdx}`}
          r={0.32}
          r2={0.36}
          h={0.045}
          pos={[sIdx % 2 === 0 ? -0.08 : -0.18, 0.022, sz]}
          color="#727E8E"
        />
      ))}
      <mesh position={[0, 2.35, -18.8]} layers={LAYER_FX}>
        <circleGeometry args={[1.35, 28]} />
        <meshBasicMaterial color="#FFE8B0" transparent opacity={0.56} />
      </mesh>
      <mesh position={[0, 0.012, -8.5]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <planeGeometry args={[2.2, 12.0]} />
        <meshBasicMaterial color="#FFE2A4" transparent opacity={0.18} />
      </mesh>
      {/* Distant Open Timber Dawn Horizon Threshold Frame & Twin Water-Lantern Posts Flanking the Exit Path */}
      {([-1.68, 1.68] as const).map((px, pIdx) => (
        <group key={`dawn-post-${pIdx}`} position={[px, 0, -0.36]}>
          <Cyl r={0.045} h={1.52} pos={[0, 0.76, 0]} color="#5C493A" />
          <Box size={[0.20, 0.04, 0.20]} pos={[0, 1.54, 0]} color="#6E5643" />
          <Box size={[0.15, 0.20, 0.15]} pos={[0, 1.66, 0]} color="#EAE0CE" />
          <Box size={[0.22, 0.05, 0.22]} pos={[0, 1.78, 0]} color="#5C493A" />
          <mesh position={[0, 1.66, 0]} layers={LAYER_FX}>
            <sphereGeometry args={[0.18, 12, 10]} />
            <meshBasicMaterial color="#FFE39E" transparent opacity={0.32} depthWrite={false} />
          </mesh>
        </group>
      ))}
      <group position={[0, 0, -5.85]}>
        <Box size={[0.14, 2.86, 0.14]} pos={[-1.42, 1.43, 0]} color="#6A5442" />
        <Box size={[0.14, 2.86, 0.14]} pos={[1.42, 1.43, 0]} color="#6A5442" />
        <Box size={[3.32, 0.16, 0.18]} pos={[0, 2.88, 0]} color="#78604C" />
        <Box size={[2.98, 0.10, 0.14]} pos={[0, 2.64, 0]} color="#6A5442" />
      </group>
      <pointLight position={[0, 1.85, 0.65]} color="#FFD692" intensity={2.6} distance={6.8} decay={1.7} />
    </group>
  );
};
