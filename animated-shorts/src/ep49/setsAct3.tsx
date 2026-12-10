// EP49 Act III — Auteur Engine v3.1 (Paper-Snow Clockwork Treadmill, 00:45 Scheduled Email, Rainy Sunday Cafe, Rest Guilt & Severing Puppet Strings)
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
import { OrganicStickman3D } from "../engine/ling/OrganicStickman3D";
import { FACES } from "../engine/ling/faceRig";
import { POSES, addTalkGesture } from "../engine/ling/poseRig";
import {
  AtmosphericParticles3D,
  DetailedCityWindow,
  DrinkMugProp,
  LivedInBed,
  MarionetteStrings3D,
  OverheadWires,
  PainterlyTree,
  RoomTrim,
  StreetLampProp,
  StuffedBookshelf,
  SuitcaseProp,
  SurrealClockworkGears,
  SurrealFloatingFrames,
  SurrealMirrorWaterFloor,
  VintageBicycleProp,
  WallACUnit,
  WallPosterCluster,
  WardrobeCabinet,
} from "../engine/ling/decor3d";

export const surrealClockworkPaperSnowLook: Look = {
  ...chiaroscuroWallLook,
  fog: "#40485A",
  fogNear: 7.0,
  fogFar: 30,
  sun: { pos: [-1.4, 5.2, 3.8], color: "#DCE8FA", intensity: 1.36, shadow: 14 },
  hemi: { sky: "#94A6C2", ground: "#464C5C", intensity: 0.80 },
  ambient: 0.18,
  exposure: 0.99,
  bloom: 0.48,
  aperture: 0.36,
};

export const cobaltScheduledEmailBedroomLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#42526B",
  fogNear: 6.4,
  fogFar: 26,
  sun: { pos: [-2.6, 4.4, 2.8], color: "#BED4F4", intensity: 1.30, shadow: 12 },
  hemi: { sky: "#7A92BA", ground: "#504C58", intensity: 0.81 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.46,
  aperture: 0.36,
};

export const rainySundayCafeSidewalkLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#4A5B72",
  fogNear: 6.8,
  fogFar: 29,
  sun: { pos: [-2.2, 5.0, 2.8], color: "#ECC894", intensity: 1.40, shadow: 14 },
  hemi: { sky: "#788EAE", ground: "#485264", intensity: 0.82 },
  ambient: 0.18,
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.38,
};

export const sundaySilenceRestGuiltLook: Look = {
  ...melancholyAlleyLook,
  fog: "#9E8E7C",
  fogNear: 7.0,
  fogFar: 29,
  sun: { pos: [-3.2, 4.8, 2.6], color: "#FFD89E", intensity: 1.54, shadow: 13 },
  hemi: { sky: "#D2C0AA", ground: "#625C58", intensity: 0.84 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.46,
  aperture: 0.36,
};

export const surrealMirrorWardrobeLook: Look = {
  ...nostalgicDuskLook,
  fog: "#4C4A5E",
  fogNear: 7.0,
  fogFar: 29,
  sun: { pos: [-1.8, 5.0, 3.4], color: "#F2CCA0", intensity: 1.38, shadow: 13 },
  hemi: { sky: "#A89CB2", ground: "#484E60", intensity: 0.80 },
  ambient: 0.18,
  exposure: 0.99,
  bloom: 0.48,
  aperture: 0.36,
};

export const severingMarionetteStringsLook: Look = {
  ...chiaroscuroWallLook,
  fog: "#4A3E3A",
  fogNear: 7.2,
  fogFar: 29,
  sun: { pos: [0.6, 4.4, 4.2], color: "#FFD698", intensity: 1.44, shadow: 13 },
  hemi: { sky: "#C4A684", ground: "#4E4440", intensity: 0.81 },
  ambient: 0.18,
  exposure: 0.99,
  bloom: 0.52,
  aperture: 0.34,
};

/** Hollow Tailor Mannequin Coat-Stand Displaying an Empty Rigid Business Suit Jacket */
const HollowSuitCoatStand: React.FC<{ pos: V3; rotY?: number; coatColor?: string; tieColor?: string }> = ({
  pos,
  rotY = 0,
  coatColor = "#4C586A",
  tieColor = "#9E4C44",
}) => (
  <group position={pos} rotation={[0, rotY, 0]}>
    <Cyl r={0.20} r2={0.24} h={0.045} pos={[0, 0.022, 0]} color="#5E4836" />
    <Cyl r={0.024} h={1.58} pos={[0, 0.80, 0]} color="#6E543E" />
    <Box size={[0.46, 0.05, 0.06]} pos={[0, 1.48, 0]} color="#7C5E46" />
    {/* Stiff empty suit shoulders, lapels, shirt V-collar & necktie */}
    <Box size={[0.44, 0.64, 0.18]} pos={[0, 1.16, 0.02]} color={coatColor} />
    <Box size={[0.11, 0.54, 0.14]} pos={[-0.26, 1.14, 0.02]} rot={[0, 0, 0.10]} color={coatColor} />
    <Box size={[0.11, 0.54, 0.14]} pos={[0.26, 1.14, 0.02]} rot={[0, 0, -0.10]} color={coatColor} />
    <Box size={[0.14, 0.22, 0.04]} pos={[0, 1.36, 0.10]} color="#ECE6DA" />
    <Box size={[0.04, 0.28, 0.05]} pos={[0, 1.26, 0.11]} color={tieColor} />
  </group>
);

/**
 * Shot 13 — Surreal Mindscape #3: Colossal `SurrealClockworkGears` Treadmill & Paper-Shredder Confetti Snow
 */
export const SurrealClockworkPaperSnowWheelSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const slatShift = (time * 0.72) % 0.42;
  return (
    <group>
      {/* 68x24 Deep slate-blue surreal night cyclorama */}
      <mesh position={[0, 4.6, -15.0]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#3E4C66" />
      </mesh>
      <group position={[0, -0.42, 0]}>
        <SurrealMirrorWaterFloor time={time} color="#2C384C" rippleCenters={[[0, -1.2], [-1.8, -2.4], [1.8, -2.4]]} />
      </group>

      {/* Suspended Iron-and-Timber Conveyor Treadmill Boardwalk (`y = 0`, `x in [-3.4, 3.4]`, `z in [-1.45, -0.25]`) */}
      <Box size={[7.2, 0.12, 1.24]} pos={[0, -0.06, -0.85]} color="#4A5260" />
      <Box size={[7.2, 0.08, 0.08]} pos={[0, 0.02, -1.45]} color="#687282" />
      <Box size={[7.2, 0.08, 0.08]} pos={[0, 0.02, -0.25]} color="#687282" />
      {[-2.6, -1.3, 0.0, 1.3, 2.6].map((tx, idx) => (
        <group key={`trestle-${idx}`} position={[tx, -0.26, -0.85]}>
          <Box size={[0.12, 0.42, 1.18]} pos={[0, 0, 0]} color="#3E4654" />
          <Cyl r={0.14} h={1.16} pos={[0, 0.16, 0]} rot={[Math.PI / 2, 0, 0]} color="#5A6474" />
        </group>
      ))}
      {/* Rolling wooden treadmill slats sliding backward + Rear Iron Safety Rail & Overflowing Wire Inbox Towers */}
      {Array.from({ length: 16 }).map((_, sIdx) => {
        const sx = -3.15 + sIdx * 0.42 - slatShift;
        return (
          <Box
            key={`slat-${sIdx}`}
            size={[0.32, 0.032, 1.12]}
            pos={[sx, 0.016, -0.85]}
            color={sIdx % 2 === 0 ? "#7C624C" : "#6E5642"}
          />
        );
      })}
      {[-2.8, -1.4, 0.0, 1.4, 2.8].map((rx, rIdx) => (
        <Cyl key={`tpost-${rIdx}`} r={0.022} h={0.88} pos={[rx, 0.46, -1.45]} color="#525C6C" />
      ))}
      <Cyl r={0.018} h={5.8} pos={[0, 0.88, -1.45]} rot={[0, 0, Math.PI / 2]} color="#687486" />
      {([-2.95, 2.95] as const).map((bx, bIdx) => (
        <group key={`inbox-tower-${bIdx}`} position={[bx, 0.02, -1.78]}>
          <Box size={[0.56, 0.86, 0.44]} pos={[0, 0.43, 0]} color="#4E5868" />
          {[0, 1, 2, 3, 4].map((st) => (
            <Box
              key={`pile-${st}`}
              size={[0.38, 0.055, 0.30]}
              pos={[0, 0.90 + st * 0.06, 0]}
              rot={[0, (st % 2 === 0 ? 1 : -1) * 0.11, 0]}
              color={st % 2 === 0 ? "#EFEAE0" : "#D8CFC0"}
            />
          ))}
        </group>
      ))}
      {/* Fallen white report sheets scattered across the dark mirror water below */}
      {[-2.1, -0.9, 0.7, 1.9, 2.6].map((fx, fIdx) => (
        <Box
          key={`fallen-doc-${fIdx}`}
          size={[0.26, 0.008, 0.19]}
          pos={[fx, -0.40, -1.95 - (fIdx % 3) * 0.55]}
          rot={[0, fIdx * 0.45, 0]}
          color="#EAE4D8"
          shadow={false}
        />
      ))}

      {/* Colossal Meshing Brass & Iron `<SurrealClockworkGears>` Behind the Treadmill */}
      <SurrealClockworkGears pos={[-0.2, 2.55, -3.75]} scale={1.28} time={time * 1.35} tint="#B8925A" />

      {/* Overhead Brass Paper-Shredder Hopper & Fluttering White Report Sheets + Paper Snow */}
      <group position={[0.15, 4.18, -1.05]}>
        <Box size={[2.86, 0.34, 0.72]} pos={[0, 0, 0]} color="#566070" />
        <Box size={[2.46, 0.12, 0.48]} pos={[0, -0.20, 0]} color="#3E4654" />
        {[-0.85, -0.25, 0.35, 0.95].map((px, pIdx) => (
          <Box
            key={`sheet-${pIdx}`}
            size={[0.24, 0.34, 0.02]}
            pos={[px, 0.28 + Math.sin(time * 2 + pIdx) * 0.05, 0]}
            rot={[0.15, 0, (pIdx % 2 === 0 ? 1 : -1) * 0.14]}
            color="#F2EDE2"
          />
        ))}
      </group>
      <MarionetteStrings3D pos={[0.12, 3.22, -0.85]} spread={0.68} height={1.85} cutProgress={0} time={time} scale={1.04} />

      <AtmosphericParticles3D variant="snow" count={56} span={[8.4, 4.2, 5.6]} center={[0, 2.0, -1.4]} time={time} seed={4913} />
      <pointLight position={[0.2, 3.3, 0.5]} color="#DCE8FC" intensity={2.6} distance={8.0} decay={1.7} />
      <pointLight position={[-1.8, 2.2, -2.4]} color="#F6C884" intensity={2.0} distance={6.5} decay={1.8} />
    </group>
  );
};

/**
 * Shot 14 — 00:45 AM Cobalt-Lit Apartment Bedroom: Untouched Bed vs Scheduled-Email Laptop Desk
 * Open-underneath 4-legged desk at `[0.86, 0, -0.88]`, `w = 1.22, d = 0.66` (back edge `-1.21`; Minh sits at `[0.86, 0.10, -1.34]`, 13cm clear!).
 */
export const CobaltBedroomScheduledEmailDeskSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      {/* Warm walnut bedroom floorboards, woven rug & muted dusty-indigo night walls */}
      <Box size={[9.2, 0.16, 7.8]} pos={[0, -0.08, -1.6]} color="#6C5A4C" />
      <Box size={[2.6, 0.014, 1.9]} pos={[-1.35, 0.007, -1.35]} color="#7D746C" shadow={false} />
      <Box size={[9.2, 3.6, 0.22]} pos={[0, 1.8, -3.18]} color="#788294" />
      <Box size={[0.22, 3.6, 7.6]} pos={[-3.65, 1.8, -1.6]} color="#6E788A" />
      <Box size={[0.22, 3.6, 7.6]} pos={[3.25, 1.8, -1.6]} color="#6E788A" />
      <RoomTrim w={6.8} d={7.2} h={3.5} backZ={-3.06} leftX={-3.54} color="#54463A" />

      {/* Untouched `<LivedInBed>` on Left, `<WardrobeCabinet>`, Night City Window & Wall AC */}
      <LivedInBed pos={[-1.62, 0, -1.72]} rotY={0} seed={4914} />
      <WardrobeCabinet pos={[-2.82, 0, -2.68]} rotY={0.18} seed={4915} />
      <DetailedCityWindow pos={[-0.24, 1.88, -3.04]} w={2.35} h={1.92} isNight={true} skyColor="#445A80" curtainColor="#5C667C" />
      <WallACUnit pos={[1.76, 2.96, -3.02]} />
      <WallPosterCluster pos={[1.92, 1.84, -3.03]} />
      <StuffedBookshelf pos={[2.46, 0, -2.52]} rotY={-0.32} w={1.04} h={1.98} />

      {/* Dim Bedside Nightstand With Turned-Off Lamp (`[-0.22, 0, -2.62]`) */}
      <group position={[-0.22, 0, -2.62]}>
        <Box size={[0.46, 0.54, 0.40]} pos={[0, 0.27, 0]} color="#644E3E" />
        <Cyl r={0.07} r2={0.09} h={0.16} pos={[0, 0.62, 0]} color="#8C7E70" />
        <Cyl r={0.13} r2={0.18} h={0.18} pos={[0, 0.78, 0]} color="#B6AC9C" />
      </group>

      {/* Open-Underneath 4-Legged Home Study Desk at `[0.86, 0, -0.88]`, `w = 1.22, d = 0.66` (back `-1.21`) */}
      <group position={[0.86, 0, -0.88]}>
        <Box size={[1.22, 0.046, 0.66]} pos={[0, 0.725, 0]} color="#785E4A" />
        {([-0.55, 0.55] as const).map((lx) =>
          ([-0.27, 0.27] as const).map((lz, zIdx) => (
            <Box key={`hleg-${lx}-${zIdx}`} size={[0.048, 0.71, 0.048]} pos={[lx, 0.355, lz]} color="#523E30" />
          ))
        )}
        {/* Home desk chair at z = -0.49 (world z = -1.37) */}
        <Box size={[0.42, 0.05, 0.40]} pos={[0, 0.43, -0.49]} color="#5C4A3C" />
        <Box size={[0.38, 0.42, 0.045]} pos={[0, 0.67, -0.68]} color="#685444" />
        <Cyl r={0.026} h={0.35} pos={[0, 0.23, -0.49]} color="#42362C" />

        {/* Open Silver-Slate Laptop Facing -Z With Restrained Cobalt Screen Glow (`phoneGlow <= 0.35`!) */}
        <Box size={[0.36, 0.016, 0.25]} pos={[0, 0.756, -0.02]} color="#8C96A4" />
        <group position={[0, 0.764, 0.10]} rotation={[0.24, 0, 0]}>
          <Box size={[0.36, 0.24, 0.014]} pos={[0, 0.12, 0]} color="#76808E" />
          <mesh position={[0, 0.12, -0.009]} rotation={[0, Math.PI, 0]} layers={LAYER_FX}>
            <planeGeometry args={[0.32, 0.20]} />
            <meshBasicMaterial color="#9CC4F0" transparent opacity={0.86} />
          </mesh>
        </group>
        <pointLight position={[0, 0.96, -0.08]} color="#9EC8F8" intensity={1.18} distance={2.8} decay={1.9} />

        {/* Small 00:45 Analog Table Clock, Cold Tea Mug, Eye-Drop Bottle & Stacked Notebooks */}
        <group position={[-0.40, 0.80, 0.08]} rotation={[0, 0.32, 0]}>
          <Cyl r={0.055} h={0.036} pos={[0, 0, 0]} rot={[Math.PI / 2, 0, 0]} color="#4A5464" />
          <Cyl r={0.046} h={0.040} pos={[0, 0, 0.002]} rot={[Math.PI / 2, 0, 0]} color="#EFEAE0" />
          <Box size={[0.006, 0.024, 0.006]} pos={[0.006, 0.01, 0.024]} rot={[0, 0, -0.35]} color="#2C323C" />
          <Box size={[0.005, 0.034, 0.006]} pos={[-0.014, 0.01, 0.025]} rot={[0, 0, 0.85]} color="#A2483C" />
        </group>
        <DrinkMugProp pos={[0.38, 0.75, 0.04]} seed={1401} steam={false} time={time} />
        <Cyl r={0.016} r2={0.016} h={0.055} pos={[0.26, 0.775, -0.10]} color="#DCE6F2" />
        <Box size={[0.22, 0.035, 0.28]} pos={[-0.42, 0.765, -0.10]} rot={[0, -0.08, 0]} color="#5C7490" />
      </group>

      {/* Briefcase leaning by desk leg, floor power-strip bricks, laundry basket & bedroom door trim */}
      <SuitcaseProp pos={[1.56, 0.19, -0.92]} rot={[0, -0.18, 0]} color="#684C38" />
      <group position={[1.48, 0, -0.52]}>
        <Box size={[0.26, 0.035, 0.08]} pos={[0, 0.018, 0]} rot={[0, 0.25, 0]} color="#DCE0E6" />
        <mesh position={[0.09, 0.038, 0.01]} layers={LAYER_FX}>
          <circleGeometry args={[0.010, 8]} />
          <meshBasicMaterial color="#E86A58" />
        </mesh>
        <Box size={[0.06, 0.04, 0.05]} pos={[-0.05, 0.05, 0]} color="#3A404A" />
      </group>
      <group position={[-2.92, 0, -0.88]}>
        <Cyl r={0.22} r2={0.18} h={0.44} pos={[0, 0.22, 0]} color="#9E8A72" />
        <Box size={[0.24, 0.08, 0.20]} pos={[0.02, 0.45, 0.02]} rot={[0.1, 0.3, 0.12]} color="#5C7088" />
      </group>
      <group position={[3.12, 0, -1.08]} rotation={[0, -Math.PI / 2, 0]}>
        <Box size={[0.98, 2.24, 0.08]} pos={[0, 1.12, 0]} color="#5E4C3E" />
        <Cyl r={0.022} h={0.06} pos={[-0.36, 1.02, 0.06]} rot={[Math.PI / 2, 0, 0]} color="#C8A668" />
        <Box size={[0.08, 0.12, 0.02]} pos={[-0.64, 1.18, 0.04]} color="#EAE4D8" />
      </group>
    </group>
  );
};

/**
 * Shot 15 — Rainy Sunday Afternoon Cafe Storefront & Wet Cobblestone Sidewalk
 * Inside pierced café window (`z = -1.42`): patron hunched over laptop at open-legged table `[0.82, 0.06, -1.88]`, `d = 0.64` (patron at `z = -2.33`, 13cm clear!).
 */
export const RainySundayCafeLaptopUmbrellaSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      {/* 68x24 Rainy overcast slate-blue sky backdrop */}
      <mesh position={[0, 4.5, -14.8]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#566A86" />
      </mesh>

      {/* Wet Rainy Sidewalk (`z in [-1.40, 1.40]`) & Asphalt Road (`z > 1.40`) */}
      <Box size={[18.0, 0.18, 2.9]} pos={[0, -0.09, -0.05]} color="#7A8290" />
      <Box size={[18.0, 0.20, 5.4]} pos={[0, -0.16, 4.0]} color="#525A68" />
      {([-1.8, 0.4, 2.2] as const).map((rx, rIdx) => {
        const p = (time * 0.48 + rIdx * 0.33) % 1;
        return (
          <mesh key={`srip-${rIdx}`} position={[rx, 0.006, 0.42 + (rIdx % 2) * 0.35]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
            <ringGeometry args={[0.14 + p * 0.44, 0.17 + p * 0.44, 22]} />
            <meshBasicMaterial color="#D4E4F6" transparent opacity={(1 - p) * 0.36} />
          </mesh>
        );
      })}

      {/* Warm Brick & Timber Corner Cafe Facade With True Pierced Picture Window (`x in [-0.45, 2.05]`, `z = -1.42`) */}
      <Box size={[3.4, 4.2, 0.24]} pos={[-2.15, 2.1, -1.42]} color="#8C5E50" />
      <Box size={[3.2, 4.2, 0.24]} pos={[3.65, 2.1, -1.42]} color="#8C5E50" />
      <Box size={[2.52, 0.72, 0.24]} pos={[0.80, 0.36, -1.42]} color="#485E54" />
      <Box size={[2.52, 1.76, 0.24]} pos={[0.80, 3.32, -1.42]} color="#8C5E50" />
      {/* Window timber framing & subtle warm rain-mist glass pane */}
      <Box size={[2.56, 0.08, 0.28]} pos={[0.80, 0.74, -1.42]} color="#5C4434" />
      <Box size={[2.56, 0.08, 0.28]} pos={[0.80, 2.42, -1.42]} color="#5C4434" />
      <Box size={[0.08, 1.68, 0.26]} pos={[-0.44, 1.58, -1.42]} color="#5C4434" />
      <Box size={[0.08, 1.68, 0.26]} pos={[2.04, 1.58, -1.42]} color="#5C4434" />
      <mesh position={[0.80, 1.58, -1.39]} layers={LAYER_FX}>
        <planeGeometry args={[2.40, 1.60]} />
        <meshBasicMaterial color="#FFE6B8" transparent opacity={0.15} />
      </mesh>

      {/* Striped Canvas Cafe Awning Above Window */}
      <group position={[0.80, 2.58, -0.96]} rotation={[0.32, 0, 0]}>
        {Array.from({ length: 7 }).map((_, aIdx) => (
          <Box
            key={`awn-${aIdx}`}
            size={[0.38, 0.045, 1.04]}
            pos={[-1.14 + aIdx * 0.38, 0, 0]}
            color={aIdx % 2 === 0 ? "#4A6458" : "#EAE2D2"}
          />
        ))}
      </group>

      {/* Cafe Interior Behind Pierced Window (`z in [-3.40, -1.45]`): Warm Plaster Back Wall, Pendant & Stressed Sunday Laptop Worker */}
      <Box size={[4.6, 0.12, 2.2]} pos={[0.80, 0.0, -2.50]} color="#7C624C" />
      <Box size={[4.6, 3.6, 0.20]} pos={[0.80, 1.8, -3.52]} color="#B8A690" />
      <StuffedBookshelf pos={[-0.18, 0.06, -3.26]} w={0.96} h={1.92} />
      <Box size={[1.45, 0.92, 0.48]} pos={[1.45, 0.52, -3.14]} color="#68503E" />
      <Cyl r={0.008} h={0.62} pos={[0.82, 2.24, -1.88]} color="#3A342E" />
      <mesh position={[0.82, 1.92, -1.88]}>
        <sphereGeometry args={[0.18, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.52]} />
        <meshStandardMaterial color="#C69A62" roughness={0.85} side={THREE.DoubleSide} />
      </mesh>
      <pointLight position={[0.82, 1.82, -1.88]} color="#F8C87E" intensity={2.8} distance={5.4} decay={1.8} />

      {/* Open-Underneath Cafe Table at `[0.82, 0.06, -1.88]`, `w = 0.78, d = 0.64` (back `-2.20`) + Patron Seated at `z = -2.33` (13cm clear!) */}
      <group position={[0.82, 0.06, -1.88]}>
        <Box size={[0.78, 0.045, 0.64]} pos={[0, 0.72, 0]} color="#785C46" />
        {([-0.33, 0.33] as const).map((lx) =>
          ([-0.26, 0.26] as const).map((lz, zIdx) => (
            <Box key={`cfleg-${lx}-${zIdx}`} size={[0.045, 0.70, 0.045]} pos={[lx, 0.35, lz]} color="#4E3C2E" />
          ))
        )}
        <Box size={[0.40, 0.045, 0.40]} pos={[0, 0.43, -0.48]} color="#5E4836" />
        <Box size={[0.36, 0.40, 0.04]} pos={[0, 0.66, -0.66]} color="#5E4836" />
        {/* Open laptop & cold mug on cafe table */}
        <Box size={[0.30, 0.014, 0.21]} pos={[0, 0.75, -0.04]} color="#7C8694" />
        <Box size={[0.30, 0.20, 0.014]} pos={[0, 0.85, 0.06]} rot={[0.2, 0, 0]} color="#6E7886" />
        <DrinkMugProp pos={[0.24, 0.74, 0.04]} seed={1501} steam={true} time={time} />
      </group>
      <OrganicStickman3D
        pos={[0.82, 0.16, -2.33]}
        rotY={0.04}
        headColor="#E6DED0"
        hair="messy"
        hasGlasses={true}
        face={FACES.hollowExhausted}
        pose={addTalkGesture(POSES.sitGamer, time + 0.5, 0.18)}
        time={time}
        blinkSeed={4955}
      />

      {/* Exterior Street Props: Cafe Chalkboard Stand, Downspout, `<VintageBicycleProp>`, `<StreetLampProp>`, `<PainterlyTree>` & `<OverheadWires>` */}
      <group position={[-0.78, 0, -1.04]} rotation={[0, 0.28, 0]}>
        <Box size={[0.46, 0.72, 0.04]} pos={[0, 0.38, 0.10]} rot={[-0.18, 0, 0]} color="#5C4434" />
        <Box size={[0.46, 0.72, 0.04]} pos={[0, 0.38, -0.10]} rot={[0.18, 0, 0]} color="#5C4434" />
        <mesh position={[0, 0.40, 0.126]} rotation={[-0.18, 0, 0]} layers={LAYER_FX}>
          <planeGeometry args={[0.38, 0.56]} />
          <meshBasicMaterial color="#36443E" />
        </mesh>
        <mesh position={[0, 0.46, 0.130]} rotation={[-0.18, 0, 0]} layers={LAYER_FX}>
          <circleGeometry args={[0.075, 14]} />
          <meshBasicMaterial color="#E6C288" />
        </mesh>
      </group>
      <Cyl r={0.038} h={4.1} pos={[-0.58, 2.05, -1.28]} color="#4E5662" />
      <Box size={[0.44, 0.02, 0.28]} pos={[-0.58, 0.01, 1.24]} color="#424A56" shadow={false} />
      <VintageBicycleProp pos={[-1.78, 0, -1.08]} rotY={0.16} frameColor="#546E7A" hasFrontBasket={true} />
      <StreetLampProp pos={[-2.92, 0, -0.82]} rotY={0.2} height={4.2} lit={true} />
      <PainterlyTree pos={[3.18, 0, -0.95]} seed={4915} mood="rainy" scale={1.02} time={time} />
      <OverheadWires y={3.85} spanX={16} zPositions={[-0.65, -0.25]} sag={0.28} />
    </group>
  );
};

/**
 * Shot 16 — Quiet Sunday Afternoon Living Room: Closed Laptop, Loud Pendulum Clock & Rest-Guilt Armchair
 * Armchair at `[0, 0, -1.12]` has ZERO coffee table in front; small side table is off at `x = 0.88` (64cm clear!).
 */
export const QuietSundayLivingRoomRestGuiltSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const pendSwing = Math.sin(time * 2.6) * 0.22;
  return (
    <group>
      {/* Warm oak living-room floor, soft linen area rug & sunlit plaster walls */}
      <Box size={[9.4, 0.16, 7.8]} pos={[0, -0.08, -1.5]} color="#846A54" />
      <Box size={[3.2, 0.016, 2.2]} pos={[0.1, 0.008, -1.05]} color="#B2A696" shadow={false} />
      <Box size={[9.4, 3.7, 0.22]} pos={[0, 1.85, -3.05]} color="#B8AC9C" />
      <Box size={[0.22, 3.7, 7.6]} pos={[-3.45, 1.85, -1.5]} color="#ACA090" />
      <Box size={[0.22, 3.7, 7.6]} pos={[3.45, 1.85, -1.5]} color="#ACA090" />
      <RoomTrim w={6.8} d={7.2} h={3.6} backZ={-2.94} leftX={-3.34} color="#685442" />

      {/* Left Afternoon Window Casting Warm Diagonal Sunbeam Shafts + Floating Dust Motes */}
      <DetailedCityWindow
        pos={[-3.30, 1.88, -1.25]}
        w={2.4}
        h={2.0}
        isNight={false}
        skyColor="#DFC69E"
        curtainColor="#8E8274"
      />
      {[0, 1].map((sb) => (
        <mesh
          key={`sunbeam-${sb}`}
          position={[-1.65 + sb * 0.55, 1.48 - sb * 0.18, -1.18 + sb * 0.22]}
          rotation={[0, 0.12, -0.58]}
          layers={LAYER_FX}
        >
          <planeGeometry args={[0.72, 3.1]} />
          <meshBasicMaterial color="#FFE5AC" transparent opacity={0.075} depthWrite={false} side={THREE.DoubleSide} />
        </mesh>
      ))}
      <AtmosphericParticles3D variant="dust-motes" count={32} span={[5.2, 2.8, 3.8]} center={[-0.6, 1.5, -1.2]} time={time} seed={4916} />
      <pointLight position={[-1.8, 2.6, -0.8]} color="#FFD89A" intensity={2.6} distance={6.8} decay={1.8} />

      {/* Framed Gouache Landscape Above Console & Neatly Aligned House Slippers by Rug Edge */}
      <group position={[-0.26, 1.92, -2.92]}>
        <Box size={[0.84, 0.58, 0.04]} pos={[0, 0, 0]} color="#6A523E" />
        <mesh position={[0, 0, 0.025]} layers={LAYER_FX}>
          <planeGeometry args={[0.74, 0.48]} />
          <meshBasicMaterial color="#C8B494" />
        </mesh>
        <mesh position={[0, -0.08, 0.028]} layers={LAYER_FX}>
          <planeGeometry args={[0.74, 0.22]} />
          <meshBasicMaterial color="#7C8E7A" />
        </mesh>
      </group>
      <Box size={[0.12, 0.05, 0.24]} pos={[-0.92, 0.025, -0.32]} rot={[0, 0.08, 0]} color="#8C6E58" />
      <Box size={[0.12, 0.05, 0.24]} pos={[-0.76, 0.025, -0.32]} rot={[0, -0.05, 0]} color="#8C6E58" />

      {/* Rear Bookshelf, Closed Laptop Tucked Away on Console & Loud Ticking Wooden Pendulum Clock */}
      <StuffedBookshelf pos={[-1.68, 0, -2.68]} w={1.16} h={2.05} />
      <group position={[-0.26, 0, -2.68]}>
        <Box size={[1.18, 0.74, 0.42]} pos={[0, 0.37, 0]} color="#6E5642" />
        {/* Shut silver laptop & silent face-down smartphone put away */}
        <Box size={[0.36, 0.024, 0.25]} pos={[-0.18, 0.752, 0.02]} rot={[0, 0.08, 0]} color="#848E9C" />
        <Box size={[0.09, 0.012, 0.16]} pos={[0.22, 0.746, 0.04]} rot={[0, -0.14, 0]} color="#3E4652" />
        <SuitcaseProp pos={[0.42, 0.19, 0.32]} rot={[0, 0.25, 0]} color="#684C38" />
      </group>

      {/* Wall-Mounted Vintage Pendulum Clock (`[0.98, 2.08, -2.88]`) */}
      <group position={[0.98, 2.08, -2.88]}>
        <Box size={[0.42, 0.78, 0.14]} pos={[0, 0, 0]} color="#5E4634" />
        <Cyl r={0.14} h={0.03} pos={[0, 0.16, 0.07]} rot={[Math.PI / 2, 0, 0]} color="#EFE8DA" />
        <Box size={[0.010, 0.08, 0.008]} pos={[0.02, 0.18, 0.09]} rot={[0, 0, -0.6]} color="#2E3238" />
        <Box size={[0.008, 0.11, 0.008]} pos={[-0.02, 0.19, 0.092]} rot={[0, 0, 0.4]} color="#8E4238" />
        <group position={[0, 0.02, 0.06]} rotation={[0, 0, pendSwing]}>
          <Cyl r={0.006} h={0.26} pos={[0, -0.13, 0]} color="#C8A25E" />
          <Cyl r={0.045} h={0.018} pos={[0, -0.26, 0]} rot={[Math.PI / 2, 0, 0]} color="#D6B06A" />
        </group>
      </group>

      {/* Woven Laundry Basket With Folded Linens on Right (`[2.05, 0, -2.18]`) */}
      <group position={[2.05, 0, -2.18]}>
        <Cyl r={0.26} r2={0.20} h={0.42} pos={[0, 0.21, 0]} color="#B89E7C" />
        <Box size={[0.28, 0.07, 0.24]} pos={[0, 0.44, 0]} rot={[0, 0.2, 0]} color="#EAE4D8" />
        <Box size={[0.26, 0.06, 0.22]} pos={[0.02, 0.50, 0]} rot={[0, -0.1, 0]} color="#768CA2" />
      </group>

      {/* Center Fabric Armchair at `[0, 0, -1.12]` (Minh sits at `[0, 0.10, -1.08]`, 100% open front!) + Side Table at `x = 0.88` */}
      <group position={[0, 0, -1.12]}>
        <Box size={[0.78, 0.16, 0.68]} pos={[0, 0.36, 0]} color="#6E7C8C" />
        <Box size={[0.74, 0.54, 0.14]} pos={[0, 0.68, -0.28]} rot={[-0.10, 0, 0]} color="#647282" />
        <Box size={[0.12, 0.32, 0.66]} pos={[-0.42, 0.48, 0]} color="#5E6C7C" />
        <Box size={[0.12, 0.32, 0.66]} pos={[0.42, 0.48, 0]} color="#5E6C7C" />
        {([-0.34, 0.34] as const).map((lx) =>
          ([-0.26, 0.26] as const).map((lz, zIdx) => (
            <Cyl key={`aleg-${lx}-${zIdx}`} r={0.028} r2={0.020} h={0.28} pos={[lx, 0.14, lz]} color="#5C4634" />
          ))
        )}
      </group>
      <group position={[0.88, 0, -1.06]}>
        <Cyl r={0.24} r2={0.24} h={0.04} pos={[0, 0.58, 0]} color="#745A44" />
        <Cyl r={0.036} r2={0.044} h={0.56} pos={[0, 0.28, 0]} color="#5C4634" />
        <Cyl r={0.16} r2={0.18} h={0.03} pos={[0, 0.015, 0]} color="#5C4634" />
        <DrinkMugProp pos={[-0.04, 0.60, 0.02]} seed={1601} steam={true} time={time} />
      </group>
    </group>
  );
};

/**
 * Shot 17 — Surreal Mindscape #4: Twilight Mirror-Water Hall of Hollow Suit-Jackets & Slackening Marionette Strings
 */
export const SurrealMirrorMaskWardrobeHallSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      {/* 68x24 Twilight mauve-indigo mirror hall sky */}
      <mesh position={[0, 4.6, -15.0]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#464862" />
      </mesh>
      <SurrealMirrorWaterFloor
        time={time}
        color="#2E3A4E"
        rippleCenters={[[-0.18, -0.86], [0.46, -1.68], [-1.85, -1.95]]}
      />

      {/* Row of 6 Hollow Business Suit-Jacket Coat Stands Flanking the Mirror Corridor (`|x| >= 1.68`, wide open center!) */}
      <HollowSuitCoatStand pos={[-1.74, 0.02, -0.95]} rotY={0.42} coatColor="#4A5668" tieColor="#9E4A42" />
      <HollowSuitCoatStand pos={[-2.18, 0.02, -2.15]} rotY={0.35} coatColor="#586476" tieColor="#5A7896" />
      <HollowSuitCoatStand pos={[-2.58, 0.02, -3.35]} rotY={0.28} coatColor="#4E5868" tieColor="#B88E54" />
      <HollowSuitCoatStand pos={[1.74, 0.02, -0.95]} rotY={-0.42} coatColor="#546072" tieColor="#5A7896" />
      <HollowSuitCoatStand pos={[2.18, 0.02, -2.15]} rotY={-0.35} coatColor="#4A5668" tieColor="#9E4A42" />
      <HollowSuitCoatStand pos={[2.58, 0.02, -3.35]} rotY={-0.28} coatColor="#5E6878" tieColor="#B88E54" />

      {/* Tall Sculpted Walnut Standing Mirror Frame Facing Minh (`[0.48, 0.02, -1.72]`, rotY = -0.34) */}
      <group position={[0.48, 0.02, -1.72]} rotation={[0, -0.34, 0]}>
        <Box size={[1.08, 0.08, 0.42]} pos={[0, 0.04, 0]} color="#5C4634" />
        <Box size={[0.07, 2.16, 0.08]} pos={[-0.46, 1.12, 0]} color="#6E543E" />
        <Box size={[0.07, 2.16, 0.08]} pos={[0.46, 1.12, 0]} color="#6E543E" />
        <Box size={[0.98, 0.08, 0.09]} pos={[0, 2.18, 0]} color="#6E543E" />
        <Box size={[0.98, 0.07, 0.08]} pos={[0, 0.16, 0]} color="#6E543E" />
        <mesh position={[0, 1.17, 0.01]} layers={LAYER_FX}>
          <planeGeometry args={[0.84, 1.94]} />
          <meshBasicMaterial color="#B8CEE6" transparent opacity={0.36} side={THREE.DoubleSide} />
        </mesh>
      </group>

      <MarionetteStrings3D pos={[-0.18, 2.98, -0.86]} spread={0.66} height={1.82} cutProgress={0.28} time={time} scale={1.04} />
      <SurrealFloatingFrames time={time} seed={4917} count={6} warmColor="#F4CA8A" />
      <AtmosphericParticles3D variant="memory-petals" count={28} span={[7.4, 3.6, 5.4]} center={[0, 1.8, -1.8]} time={time} seed={4977} />
      <pointLight position={[0.1, 2.9, 0.4]} color="#F8D298" intensity={2.6} distance={7.2} decay={1.8} />
    </group>
  );
};

/**
 * Shot 18 — Surreal Mindscape #5: Cathartic Golden Stage Where `MarionetteStrings3D` Parts (`cutProgress` 0 -> 1!)
 */
export const SurrealSeveringMarionetteStringsStageSet: React.FC<{ time: number; u: number; cutProgress: number }> = ({
  time,
  cutProgress,
}) => {
  return (
    <group>
      {/* 68x24 Warm amber-umbral catharsis backdrop */}
      <mesh position={[0, 4.5, -14.8]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#463C42" />
      </mesh>
      <SurrealMirrorWaterFloor
        time={time}
        color="#323A4A"
        rippleCenters={[[0, -0.92], [-1.35, -1.6], [1.35, -1.6]]}
      />

      {/* Circular Inlaid Timber Stage Island (`[0, 0, -0.92]`, `r = 1.92`, `y = 0..0.06`) + Warm Brass Rim Footlights */}
      <Cyl r={1.92} r2={1.98} h={0.06} pos={[0, 0.03, -0.92]} color="#765A44" />
      <mesh position={[0, 0.063, -0.92]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <ringGeometry args={[1.64, 1.70, 40]} />
        <meshBasicMaterial color="#DFB874" transparent opacity={0.55} />
      </mesh>
      {[-1.15, -0.58, 0.0, 0.58, 1.15].map((fx, fIdx) => {
        const fz = -0.92 + Math.sqrt(Math.max(0.2, 1.82 * 1.82 - fx * fx));
        return (
          <group key={`cfoot-${fIdx}`} position={[fx, 0.06, fz]}>
            <Box size={[0.14, 0.06, 0.10]} pos={[0, 0.03, 0]} color="#4E4036" />
            <mesh position={[0, 0.05, -0.03]} layers={LAYER_FX}>
              <sphereGeometry args={[0.038, 10, 8]} />
              <meshBasicMaterial color="#FFE6A6" />
            </mesh>
          </group>
        );
      })}
      {/* Coiled Snapped Puppet Strings Resting Harmlessly Around Stage Floor as `cutProgress` Rises */}
      {([-0.52, 0.48] as const).map((cx, cIdx) => (
        <mesh
          key={`fallen-cord-${cIdx}`}
          position={[cx, 0.068, -0.78 + cIdx * 0.14]}
          rotation={[-Math.PI / 2, 0, cIdx * 1.2]}
          layers={LAYER_FX}
        >
          <ringGeometry args={[0.11, 0.125, 20, 1, 0, Math.PI * 1.45]} />
          <meshBasicMaterial color="#DFC89A" transparent opacity={0.25 + cutProgress * 0.65} side={THREE.DoubleSide} />
        </mesh>
      ))}

      {/* Discarded Open Empty Briefcase & Unplugged Broken Wall Clock Resting Off to the Sides */}
      <SuitcaseProp pos={[-1.16, 0.06, -1.18]} rot={[0, 0.48, 0]} color="#5C4636" open={true} />
      <group position={[1.22, 0.09, -1.24]} rotation={[-Math.PI / 2 + 0.18, 0.25, -0.4]}>
        <Cyl r={0.26} h={0.05} pos={[0, 0, 0]} rot={[Math.PI / 2, 0, 0]} color="#525A68" />
        <Cyl r={0.22} h={0.055} pos={[0, 0, 0.003]} rot={[Math.PI / 2, 0, 0]} color="#EAE2D2" />
      </group>

      {/* Engine v3.1 `<MarionetteStrings3D>` Animating `cutProgress` 0 -> 1 Directly Above Minh! */}
      <MarionetteStrings3D
        pos={[0.0, 2.96, -0.92]}
        spread={0.70}
        height={1.86}
        cutProgress={cutProgress}
        time={time}
        scale={1.10}
      />

      {/* Rising Golden Catharsis Embers & Warm Overhead Liberation Spotlight */}
      <AtmosphericParticles3D variant="embers" count={42} span={[6.4, 3.8, 4.6]} center={[0, 1.8, -0.95]} time={time} seed={4918} />
      <pointLight position={[0, 3.4, 0.2]} color="#FFD48C" intensity={3.4} distance={8.2} decay={1.7} />
      <pointLight position={[0, 1.2, -2.2]} color="#F6B86E" intensity={2.0} distance={5.8} decay={1.8} />
    </group>
  );
};
