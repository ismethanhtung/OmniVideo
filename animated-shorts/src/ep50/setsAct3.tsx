// EP50 Act III — Auteur Engine v3.1 (Rainy Night Security Gatehouse Contrast Test, Surreal Monolith Throne, Warm Booth Tea, Golden Optical Lens & Empty Penthouse)
// Topic: "Phép thử đêm mưa khi không một ai quan trọng đứng nhìn" (Power Amplification Contrast — Khải vs Thảo)
// Shots 13, 14, 15, 16, 17, 18
import React from "react";
import * as THREE from "three";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look, type V3 } from "../engine/Stage";
import {
  chiaroscuroWallLook,
  lonelyNightRoomLook,
  nostalgicDuskLook,
  rainyDuskStreetLook,
} from "../engine/ling/moods";
import {
  AtmosphericParticles3D,
  DeskClutterPack,
  DrinkMugProp,
  OverheadWires,
  PainterlyTree,
  RoomTrim,
  StreetLampProp,
  StuffedBookshelf,
  SurrealClockworkGears,
  SurrealMirrorWaterFloor,
  SurveillanceCameraProp,
  UrbanApartmentFacade,
  VintageBicycleProp,
  WallACUnit,
} from "../engine/ling/decor3d";

export const rainyGatehouseRampColdLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#445672",
  fogNear: 6.6,
  fogFar: 29,
  sun: { pos: [-2.4, 5.2, 2.8], color: "#ECC68E", intensity: 1.40, shadow: 14 },
  hemi: { sky: "#6E84A6", ground: "#465064", intensity: 0.81 },
  ambient: 0.18,
  exposure: 0.99,
  bloom: 0.52,
  aperture: 0.38,
};

export const surrealMonolithThroneIsolationLook: Look = {
  ...chiaroscuroWallLook,
  fog: "#43536B",
  fogNear: 7.0,
  fogFar: 30,
  sun: { pos: [-1.6, 5.8, 3.6], color: "#C8DCF4", intensity: 1.38, shadow: 14 },
  hemi: { sky: "#8298B8", ground: "#444E60", intensity: 0.80 },
  ambient: 0.18,
  exposure: 0.99,
  bloom: 0.48,
  aperture: 0.34,
};

export const rainyGatehouseSharedUmbrellaLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#485B76",
  fogNear: 6.6,
  fogFar: 29,
  sun: { pos: [2.2, 5.0, 3.0], color: "#F6CE92", intensity: 1.44, shadow: 14 },
  hemi: { sky: "#768CAE", ground: "#4A5468", intensity: 0.82 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.52,
  aperture: 0.38,
};

export const warmGatehouseThermosTeaLook: Look = {
  ...nostalgicDuskLook,
  fog: "#5A5868",
  fogNear: 6.2,
  fogFar: 26,
  sun: { pos: [-1.8, 4.6, 3.0], color: "#FFD59A", intensity: 1.48, shadow: 12 },
  hemi: { sky: "#B8A6B0", ground: "#58525C", intensity: 0.84 },
  ambient: 0.19,
  exposure: 1.00,
  bloom: 0.50,
  aperture: 0.40,
};

export const surrealOpticalLensLanternLook: Look = {
  ...nostalgicDuskLook,
  fog: "#5C5464",
  fogNear: 6.8,
  fogFar: 29,
  sun: { pos: [0.4, 5.4, 3.8], color: "#FFD89C", intensity: 1.50, shadow: 14 },
  hemi: { sky: "#C6B0A4", ground: "#52586C", intensity: 0.84 },
  ambient: 0.19,
  exposure: 1.00,
  bloom: 0.54,
  aperture: 0.36,
};

export const midnightEmptyPenthouseDeskLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#44546E",
  fogNear: 6.6,
  fogFar: 28,
  sun: { pos: [-2.6, 4.8, 3.2], color: "#BED4F2", intensity: 1.34, shadow: 13 },
  hemi: { sky: "#7A92B8", ground: "#4E4C58", intensity: 0.81 },
  ambient: 0.18,
  exposure: 0.99,
  bloom: 0.48,
  aperture: 0.38,
};

/** Exterior Rainy-Night Security Gatehouse Booth + Striped Mechanical Parking Barrier Arm */
const ExteriorSecurityGatehouseBooth: React.FC<{ pos: V3; rotY?: number; barrierRaised?: number; time: number }> = ({
  pos,
  rotY = 0,
  barrierRaised = 0.12,
  time,
}) => {
  return (
    <group position={pos} rotation={[0, rotY, 0]}>
      {/* Raised concrete island curb */}
      <Box size={[2.24, 0.14, 1.96]} pos={[0, 0.07, 0]} color="#788290" />
      <Box size={[2.28, 0.04, 0.08]} pos={[0, 0.13, 0.96]} color="#C8A258" />

      {/* Booth lower steel wainscot walls + pitched corrugated overhang roof */}
      <Box size={[1.82, 0.96, 1.56]} pos={[0, 0.62, 0]} color="#5C6C7E" />
      <Box size={[0.10, 1.32, 0.10]} pos={[-0.86, 1.76, 0.73]} color="#485464" />
      <Box size={[0.10, 1.32, 0.10]} pos={[0.86, 1.76, 0.73]} color="#485464" />
      <Box size={[0.10, 1.32, 0.10]} pos={[-0.86, 1.76, -0.73]} color="#485464" />
      <Box size={[0.10, 1.32, 0.10]} pos={[0.86, 1.76, -0.73]} color="#485464" />
      <Box size={[2.16, 0.14, 1.92]} pos={[0, 2.46, 0.04]} rot={[0.06, 0, 0]} color="#4A5666" />

      {/* Warm glowing glazed booth windows + interior bulb */}
      <mesh position={[0, 1.72, 0.74]} layers={LAYER_FX}>
        <planeGeometry args={[1.62, 1.18]} />
        <meshBasicMaterial color="#FFE2A8" transparent opacity={0.34} />
      </mesh>
      <mesh position={[0.87, 1.72, 0]} rotation={[0, Math.PI / 2, 0]} layers={LAYER_FX}>
        <planeGeometry args={[1.38, 1.18]} />
        <meshBasicMaterial color="#FFE2A8" transparent opacity={0.30} />
      </mesh>
      <mesh position={[0, 2.24, 0]} layers={LAYER_FX}>
        <sphereGeometry args={[0.07, 12, 10]} />
        <meshBasicMaterial color="#FFF3C8" />
      </mesh>
      <pointLight position={[0.1, 1.95, 0.35]} color="#F8CA7E" intensity={2.9} distance={6.2} decay={1.8} />

      {/* Dead/unwatched CCTV mounted under roof eave (`active={false}` — nobody important is watching!) */}
      <SurveillanceCameraProp pos={[0.88, 2.28, 0.78]} rotY={0.45} tilt={-0.36} active={false} time={time} scale={0.92} />

      {/* Mechanical Parking Ramp Barrier Pedestal & Striped Boom Arm */}
      <group position={[1.34, 0.14, 0.56]}>
        <Box size={[0.34, 0.98, 0.32]} pos={[0, 0.49, 0]} color="#C89E54" />
        <Box size={[0.36, 0.12, 0.34]} pos={[0, 0.96, 0]} color="#424B58" />
        <Cyl r={0.045} h={0.36} pos={[0, 0.84, 0]} rot={[Math.PI / 2, 0, 0]} color="#363E4A" />
        <group position={[0.06, 0.84, 0.18]} rotation={[0, 0, barrierRaised]}>
          {Array.from({ length: 8 }).map((_, sIdx) => (
            <Box
              key={`boom-${sIdx}`}
              size={[0.34, 0.075, 0.035]}
              pos={[0.18 + sIdx * 0.34, 0, 0]}
              color={sIdx % 2 === 0 ? "#EAE4D8" : "#B85448"}
            />
          ))}
        </group>
      </group>
    </group>
  );
};

/** Hand-crafted Executive Sedan parked by the wet night curb (hollow torus tires, warm headlights/taillights) */
const ParkedExecutiveSedan3D: React.FC<{ pos: V3; rotY?: number }> = ({ pos, rotY = 0 }) => (
  <group position={pos} rotation={[0, rotY, 0]}>
    <Box size={[2.76, 0.48, 1.24]} pos={[0, 0.46, 0]} color="#3C4656" />
    <Box size={[1.48, 0.42, 1.12]} pos={[-0.12, 0.88, 0]} color="#465264" />
    <mesh position={[0.63, 0.88, 0]} rotation={[0, Math.PI / 2, 0.42]} layers={LAYER_FX}>
      <planeGeometry args={[1.02, 0.42]} />
      <meshBasicMaterial color="#96B2CE" transparent opacity={0.44} side={THREE.DoubleSide} />
    </mesh>
    {([-0.86, 0.86] as const).map((wx) =>
      ([-0.60, 0.60] as const).map((wz, zIdx) => (
        <group key={`cwheel-${wx}-${zIdx}`} position={[wx, 0.28, wz]}>
          <mesh>
            <torusGeometry args={[0.22, 0.055, 10, 22]} />
            <meshStandardMaterial color="#262B34" roughness={0.9} />
          </mesh>
          <Cyl r={0.14} h={0.05} pos={[0, 0, 0]} rot={[Math.PI / 2, 0, 0]} color="#9AA4B2" />
        </group>
      ))
    )}
    {/* Warm amber-white parking lamps & ruby taillights on LAYER_FX */}
    <mesh position={[1.39, 0.50, 0.44]} layers={LAYER_FX}>
      <sphereGeometry args={[0.055, 10, 8]} />
      <meshBasicMaterial color="#FFF0C2" />
    </mesh>
    <mesh position={[1.39, 0.50, -0.44]} layers={LAYER_FX}>
      <sphereGeometry args={[0.055, 10, 8]} />
      <meshBasicMaterial color="#FFF0C2" />
    </mesh>
    <mesh position={[-1.39, 0.52, 0.44]} layers={LAYER_FX}>
      <sphereGeometry args={[0.05, 10, 8]} />
      <meshBasicMaterial color="#E65246" />
    </mesh>
  </group>
);

/** Expanding rain puddle rings on wet asphalt */
const RainPuddleRipples: React.FC<{ centers: Array<[number, number]>; time: number }> = ({ centers, time }) => (
  <group>
    {centers.map(([px, pz], cIdx) => (
      <group key={`pud-${cIdx}`} position={[px, 0.006, pz]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
          <circleGeometry args={[0.52 + (cIdx % 2) * 0.18, 22]} />
          <meshBasicMaterial color="#6882A2" transparent opacity={0.22} />
        </mesh>
        {[0, 1].map((rIdx) => {
          const p = (time * 0.55 + rIdx * 0.5 + cIdx * 0.27) % 1;
          const rad = 0.08 + p * 0.44;
          return (
            <mesh key={rIdx} position={[0, 0.002, 0]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
              <ringGeometry args={[rad, rad + 0.018, 24]} />
              <meshBasicMaterial color="#CFE2F6" transparent opacity={(1 - p) * 0.36} />
            </mesh>
          );
        })}
      </group>
    ))}
  </group>
);

/** Shot 13 — Rainy Night Security Gatehouse & Garage Ramp Part A: Khải Walks Past Spilled Wet Parcels */
export const RainySecurityGatehouseRampDismissalSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      <mesh position={[0, 9.2, -22]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#485D80" />
      </mesh>
      <UrbanApartmentFacade pos={[-5.8, 3.6, -13.8]} width={10.2} height={8.4} seed={5013} isNight={true} floors={5} cols={4} />
      <UrbanApartmentFacade pos={[5.8, 3.6, -14.4]} width={10.6} height={8.4} seed={5014} isNight={true} floors={5} cols={5} />
      <OverheadWires y={4.8} spanX={15.6} zPositions={[-6.2, -9.8]} sag={0.42} />
      <PainterlyTree pos={[-5.2, 0, -6.4]} seed={5113} mood="rainy" scale={1.16} time={time} />
      <PainterlyTree pos={[5.4, 0, -7.2]} seed={5114} mood="rainy" scale={1.12} time={time} />

      {/* Wet asphalt driveway & raised stone pedestrian walkway */}
      <Box size={[18.0, 0.24, 14.0]} pos={[0, -0.12, -3.2]} color="#546070" />
      <Box size={[18.0, 0.08, 3.2]} pos={[0, 0.04, 1.8]} color="#6E7886" />
      <Box size={[18.0, 0.09, 0.14]} pos={[0, 0.045, 0.22]} color="#8C96A2" />
      {[-3.6, -1.2, 1.2, 3.6].map((sx, sIdx) => (
        <Box key={`dash-${sIdx}`} size={[1.15, 0.006, 0.12]} pos={[sx, 0.004, -2.45]} color="#C8BC9E" shadow={false} />
      ))}

      <ExteriorSecurityGatehouseBooth pos={[-2.75, 0, -1.95]} rotY={0.14} barrierRaised={0.10} time={time} />
      <ParkedExecutiveSedan3D pos={[2.95, 0, -1.35]} rotY={-0.22} />
      <StreetLampProp pos={[-0.95, 0, -4.15]} height={4.5} lit={true} />

      {/* Tipped metal delivery hand-trolley & scattered rain-soaked cardboard parcels at [-0.52, 0, -1.08] */}
      <group position={[-0.52, 0, -1.08]}>
        <Box size={[0.38, 0.24, 0.30]} pos={[-0.22, 0.12, 0.08]} rot={[0, 0.32, 0]} color="#9E8464" />
        <Box size={[0.32, 0.20, 0.26]} pos={[0.18, 0.10, 0.22]} rot={[0.12, -0.44, 0.08]} color="#8C7355" />
        <Box size={[0.34, 0.22, 0.28]} pos={[0.06, 0.11, -0.18]} rot={[0, 0.58, 0]} color="#A88E6E" />
        {/* Tipped hand-truck resting on its side */}
        <group position={[-0.64, 0.12, -0.14]} rotation={[0, 0.25, 1.38]}>
          <Cyl r={0.015} h={0.96} pos={[-0.16, 0.48, 0]} color="#5A6474" />
          <Cyl r={0.015} h={0.96} pos={[0.16, 0.48, 0]} color="#5A6474" />
          <Box size={[0.40, 0.03, 0.32]} pos={[0, 0.02, 0.12]} color="#4B5462" />
        </group>
      </group>

      <RainPuddleRipples
        centers={[
          [-0.45, -0.42],
          [0.95, -0.85],
          [1.85, -1.95],
        ]}
        time={time}
      />
    </group>
  );
};

/** Shot 14 — Surreal Mindscape #3: Towering Brutalist Monolith Throne Above Empty Tiny Chairs on Mirror Water */
export const SurrealMonolithPodiumCrushingShadowSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      <mesh position={[0, 9.4, -22]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#465878" />
      </mesh>
      <SurrealMirrorWaterFloor
        time={time}
        color="#3E4F68"
        rippleCenters={[
          [0, -1.7],
          [-1.8, -0.8],
          [1.8, -0.9],
        ]}
      />

      {/* Stepped brutalist slate-stone monolith pyramid/podium rising to y = 1.82 at [0, 0, -1.72] */}
      <group position={[0, 0, -1.72]}>
        <Box size={[3.20, 0.36, 2.60]} pos={[0, 0.18, 0]} color="#586476" />
        <Box size={[2.56, 0.36, 2.08]} pos={[0, 0.54, 0]} color="#606D80" />
        <Box size={[1.96, 0.36, 1.62]} pos={[0, 0.90, 0]} color="#68768A" />
        <Box size={[1.42, 0.36, 1.20]} pos={[0, 1.26, 0]} color="#707E92" />
        <Box size={[0.98, 0.38, 0.88]} pos={[0, 1.63, 0]} color="#78869A" />
        {/* Solitary high stone seat block (top at y = 2.28, backrest at rear z = -0.28; open front for hero knees!) */}
        <Box size={[0.58, 0.44, 0.48]} pos={[0, 2.04, -0.06]} color="#525E70" />
        <Box size={[0.58, 0.96, 0.10]} pos={[0, 2.72, -0.26]} color="#4A5566" />
      </group>

      {/* Ring of 6 tiny empty abandoned wooden chairs scattered far below on the flooded mirror sea */}
      {[
        { pos: [-2.15, 0, -0.65] as V3, ry: -0.62, tilt: 0 },
        { pos: [-1.42, 0, 0.42] as V3, ry: -1.15, tilt: 1.48 },
        { pos: [1.46, 0, 0.36] as V3, ry: 1.08, tilt: 0 },
        { pos: [2.22, 0, -0.72] as V3, ry: 0.68, tilt: 1.46 },
        { pos: [-2.75, 0, -2.35] as V3, ry: -0.35, tilt: 0 },
        { pos: [2.78, 0, -2.42] as V3, ry: 0.40, tilt: 0 },
      ].map((ch, cIdx) => (
        <group key={`echair-${cIdx}`} position={ch.pos} rotation={[0, ch.ry, ch.tilt]} scale={[0.78, 0.78, 0.78]}>
          <Box size={[0.40, 0.045, 0.40]} pos={[0, 0.42, 0]} color="#6E5846" />
          <Box size={[0.40, 0.46, 0.045]} pos={[0, 0.66, -0.18]} color="#6E5846" />
          <Box size={[0.045, 0.42, 0.045]} pos={[-0.16, 0.21, -0.16]} color="#584636" />
          <Box size={[0.045, 0.42, 0.045]} pos={[0.16, 0.21, -0.16]} color="#584636" />
          <Box size={[0.045, 0.42, 0.045]} pos={[-0.16, 0.21, 0.16]} color="#584636" />
          <Box size={[0.045, 0.42, 0.045]} pos={[0.16, 0.21, 0.16]} color="#584636" />
        </group>
      ))}

      {/* Tall cold stone obelisk columns flanking deep background */}
      {[-3.85, 3.85].map((ox, oIdx) => (
        <Box key={`ob-${oIdx}`} size={[0.52, 5.4, 0.52]} pos={[ox, 2.7, -5.2]} color="#505E74" />
      ))}
      <AtmosphericParticles3D variant="snow" count={30} span={[7.8, 4.4, 6.2]} center={[0, 2.2, -1.8]} time={time} seed={5014} />
    </group>
  );
};

/** Shot 15 — Rainy Night Security Gatehouse Part B: Thảo's Contrast Test Sharing Her Umbrella When Nobody Is Watching */
export const RainyGatehouseSharedUmbrellaShelterSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      <mesh position={[0, 9.2, -22]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#4A6082" />
      </mesh>
      <UrbanApartmentFacade pos={[-5.4, 3.6, -13.6]} width={9.8} height={8.4} seed={5015} isNight={true} floors={5} cols={4} />
      <UrbanApartmentFacade pos={[5.6, 3.6, -14.0]} width={10.2} height={8.4} seed={5016} isNight={true} floors={5} cols={5} />
      <OverheadWires y={4.7} spanX={15.2} zPositions={[-5.8, -9.4]} sag={0.40} />
      <PainterlyTree pos={[-4.8, 0, -5.8]} seed={5115} mood="rainy" scale={1.18} time={time} />
      <PainterlyTree pos={[5.2, 0, -6.4]} seed={5116} mood="rainy" scale={1.14} time={time} />

      {/* Wet stone lobby plaza steps on left + asphalt security lane + glowing gatehouse on right */}
      <Box size={[18.0, 0.24, 14.0]} pos={[0, -0.12, -3.0]} color="#566272" />
      <Box size={[5.4, 0.12, 4.2]} pos={[-2.6, 0.06, -0.6]} color="#76808E" />
      <Box size={[4.8, 0.18, 0.22]} pos={[-2.6, 2.86, -1.85]} color="#4E5868" />
      <ExteriorSecurityGatehouseBooth pos={[2.55, 0, -2.05]} rotY={-0.28} barrierRaised={0.08} time={time} />
      <StreetLampProp pos={[-1.45, 0, -3.85]} height={4.5} lit={true} />

      {/* Bác Hòa's old courier bicycle with wooden crate parked beside the curb (`[-2.25, 0.12, -1.35]`) */}
      <VintageBicycleProp pos={[-2.25, 0.12, -1.35]} rotY={0.34} frameColor="#587084" hasCrate={true} hasFrontBasket={true} />

      {/* Wet parcel boxes gathered neatly beside Bác Hòa (`[0.42, 0, -0.82]`) */}
      <group position={[0.68, 0, -0.78]}>
        <Box size={[0.36, 0.24, 0.28]} pos={[0, 0.12, 0]} rot={[0, -0.18, 0]} color="#A88E6E" />
        <Box size={[0.32, 0.20, 0.26]} pos={[0.02, 0.34, -0.02]} rot={[0, 0.14, 0]} color="#987E5E" />
      </group>

      <RainPuddleRipples
        centers={[
          [-0.65, -0.38],
          [0.35, -0.52],
          [1.45, -1.35],
        ]}
        time={time}
      />
    </group>
  );
};

/** Shot 16 — Inside the Warm Steaming Security Gatehouse Booth at Midnight (Zero Counter Clipping!) */
export const WarmGatehouseThermosTeaPauseSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      {/* Exterior rainy street backdrop visible through the gatehouse's 3-sided pierced windows! */}
      <mesh position={[0, 8.8, -20]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#485E80" />
      </mesh>
      <UrbanApartmentFacade pos={[0.4, 3.4, -12.6]} width={11.2} height={8.2} seed={5017} isNight={true} floors={5} cols={5} />
      <PainterlyTree pos={[-3.2, 0, -5.8]} seed={5117} mood="rainy" scale={1.12} time={time} />
      <StreetLampProp pos={[2.2, 0, -5.2]} rotY={Math.PI} height={4.4} lit={true} />

      {/* Cozy cramped security booth interior (`w = 4.6, d = 3.8`) */}
      <Box size={[5.2, 0.22, 4.4]} pos={[0, -0.11, -0.9]} color="#7D6956" />
      {/* Back booth wall with large pierced rain-window (`z = -2.28`) */}
      <Box size={[5.2, 1.02, 0.18]} pos={[0, 0.51, -2.28]} color="#687686" />
      <Box size={[5.2, 0.58, 0.18]} pos={[0, 2.78, -2.28]} color="#687686" />
      <Box size={[1.15, 1.46, 0.18]} pos={[-2.02, 1.75, -2.28]} color="#687686" />
      <Box size={[1.15, 1.46, 0.18]} pos={[2.02, 1.75, -2.28]} color="#687686" />
      <mesh position={[0, 1.75, -2.22]} layers={LAYER_FX}>
        <planeGeometry args={[2.86, 1.42]} />
        <meshBasicMaterial color="#B8D0EA" transparent opacity={0.20} />
      </mesh>

      {/* Left & Right booth walls */}
      <Box size={[0.18, 3.1, 4.4]} pos={[-2.52, 1.55, -0.9]} color="#7A8492" />
      <Box size={[0.18, 3.1, 4.4]} pos={[2.52, 1.55, -0.9]} color="#7A8492" />
      <RoomTrim w={5.0} d={4.2} h={3.02} backZ={-2.28} leftX={-2.52} color="#584638" />

      {/* Left wall wooden key-pegboard with 10 hanging brass building key-rings (zero text!) */}
      <group position={[-2.38, 1.68, -1.15]} rotation={[0, Math.PI / 2, 0]}>
        <Box size={[1.12, 0.74, 0.05]} pos={[0, 0, 0]} color="#7C5E46" />
        {[0, 1].map((row) =>
          [-0.38, -0.19, 0, 0.19, 0.38].map((kx, kIdx) => (
            <group key={`key-${row}-${kIdx}`} position={[kx, 0.16 - row * 0.28, 0.04]}>
              <Cyl r={0.008} h={0.04} pos={[0, 0.04, 0]} rot={[Math.PI / 2, 0, 0]} color="#C8A25E" />
              <mesh>
                <torusGeometry args={[0.028, 0.006, 6, 14]} />
                <meshStandardMaterial color="#D6B26A" roughness={0.55} />
              </mesh>
              <Box size={[0.016, 0.06, 0.008]} pos={[0, -0.05, 0]} color="#C8A25E" />
            </group>
          ))
        )}
      </group>

      {/* Glowing warm coil electric space-heater & coat hook with damp raincoat on right wall */}
      <group position={[1.52, 0, -1.45]} rotation={[0, -0.42, 0]}>
        <Box size={[0.48, 0.38, 0.18]} pos={[0, 0.21, 0]} color="#5C6470" />
        <mesh position={[0, 0.22, 0.095]} layers={LAYER_FX}>
          <planeGeometry args={[0.38, 0.18]} />
          <meshBasicMaterial color="#FFB264" />
        </mesh>
        <pointLight position={[0, 0.28, 0.25]} color="#FFA85C" intensity={1.8} distance={3.6} decay={1.8} />
      </group>
      <group position={[2.36, 1.56, -0.85]} rotation={[0, -Math.PI / 2, 0]}>
        <Box size={[0.64, 0.10, 0.04]} pos={[0, 0.34, 0]} color="#624C3C" />
        <Cyl r={0.012} h={0.08} pos={[-0.18, 0.34, 0.05]} rot={[Math.PI / 2, 0, 0]} color="#C49E5A" />
        <Cyl r={0.012} h={0.08} pos={[0.18, 0.34, 0.05]} rot={[Math.PI / 2, 0, 0]} color="#C49E5A" />
        <Box size={[0.26, 0.74, 0.09]} pos={[-0.18, -0.06, 0.06]} rot={[0, 0, 0.05]} color="#4E667E" />
        <Cyl r={0.13} r2={0.15} h={0.42} pos={[0.22, -1.34, 0.12]} color="#525C6A" />
      </group>
      {/* Booth wall clock ticking gently */}
      <group position={[1.64, 2.34, -2.18]}>
        <Cyl r={0.17} h={0.05} pos={[0, 0, 0]} rot={[Math.PI / 2, 0, 0]} color="#4B5462" />
        <Cyl r={0.14} h={0.055} pos={[0, 0, 0.004]} rot={[Math.PI / 2, 0, 0]} color="#EFE9DC" />
        <Box size={[0.012, 0.09, 0.01]} pos={[0, 0.03, 0.04]} color="#2A2826" shadow={false} />
        <Box size={[0.010, 0.07, 0.01]} pos={[0.03, 0, 0.04]} rot={[0, 0, -1.2]} color="#2A2826" shadow={false} />
      </group>

      {/* OPEN-UNDERNEATH 4-LEGGED GUARD DESK at [-0.55, 0, -0.88] (w=1.14, d=0.64 -> back edge -1.20; Bác Hòa sits at z=-1.32!) */}
      <group position={[-0.55, 0, -0.88]}>
        <Box size={[1.14, 0.05, 0.64]} pos={[0, 0.72, 0]} color="#7E624C" />
        {([-0.51, 0.51] as const).map((lx) =>
          ([-0.26, 0.26] as const).map((lz, zIdx) => (
            <Box key={`gleg-${lx}-${zIdx}`} size={[0.05, 0.70, 0.05]} pos={[lx, 0.35, lz]} color="#564234" />
          ))
        )}
        {/* Guard wooden chair at relative z = -0.48 (world -1.36) */}
        <Box size={[0.42, 0.05, 0.42]} pos={[0, 0.44, -0.48]} color="#68503E" />
        <Box size={[0.42, 0.46, 0.05]} pos={[0, 0.68, -0.66]} color="#68503E" />
        <Box size={[0.045, 0.44, 0.045]} pos={[-0.17, 0.22, -0.65]} color="#523E30" />
        <Box size={[0.045, 0.44, 0.045]} pos={[0.17, 0.22, -0.65]} color="#523E30" />
        <Box size={[0.045, 0.44, 0.045]} pos={[-0.17, 0.22, -0.31]} color="#523E30" />
        <Box size={[0.045, 0.44, 0.045]} pos={[0.17, 0.22, -0.31]} color="#523E30" />

        {/* Stainless ginger-tea thermos, radio, logbook & steaming ceramic mug */}
        <Cyl r={0.068} h={0.28} pos={[-0.36, 0.88, -0.10]} color="#8E9AA8" />
        <Cyl r={0.070} h={0.05} pos={[-0.36, 1.04, -0.10]} color="#B85C4E" />
        <Box size={[0.28, 0.03, 0.22]} pos={[-0.04, 0.76, -0.02]} color="#54687E" />
        <DrinkMugProp pos={[0.28, 0.745, 0.06]} seed={5016} steam={true} time={time} />
      </group>

      {/* Warm hanging Edison bulb overhead */}
      <Cyl r={0.008} h={0.56} pos={[0, 2.72, -0.78]} color="#36322E" />
      <mesh position={[0, 2.40, -0.78]} layers={LAYER_FX}>
        <sphereGeometry args={[0.065, 12, 10]} />
        <meshBasicMaterial color="#FFF3C8" />
      </mesh>
      <pointLight position={[0, 2.32, -0.72]} color="#F8CA80" intensity={2.9} distance={5.6} decay={1.8} />
    </group>
  );
};

/** Shot 17 — Surreal Mindscape #4: Same Optical Magnifying-Lens Crown Amplifying a Warm Golden Chest Lantern */
export const SurrealOpticalLensLanternCoreSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const glowPulse = 1 + 0.08 * Math.sin(time * 2.8) + u * 0.28;
  return (
    <group>
      <mesh position={[0, 9.2, -21]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#585268" />
      </mesh>
      <SurrealMirrorWaterFloor
        time={time}
        color="#465670"
        rippleCenters={[
          [0, -0.85],
          [-1.5, -1.2],
          [1.5, -1.1],
        ]}
        paperBoats={[
          { pos: [-1.42, 0, -0.62], rotY: 0.42, glow: "#FFE29A" },
          { pos: [1.48, 0, -0.58], rotY: -0.36, glow: "#FFE29A" },
          { pos: [-2.25, 0, -1.85], rotY: 0.58, glow: "#FFD484" },
          { pos: [2.18, 0, -1.92], rotY: -0.52, glow: "#FFD484" },
        ]}
      />

      <SurrealClockworkGears pos={[0, 2.85, -4.55]} scale={1.12} time={time} tint="#CFA462" />

      {/* Suspended Colossal Brass Magnifying-Lens Crown (`[0, 2.86, -0.85]`) */}
      <group position={[0, 2.86, -0.85]}>
        <Cyl r={0.022} h={1.65} pos={[-1.42, 0.86, 0]} color="#685E54" />
        <Cyl r={0.022} h={1.65} pos={[1.42, 0.86, 0]} color="#685E54" />
        <group rotation={[1.28, 0, 0]}>
          <mesh>
            <torusGeometry args={[1.28, 0.075, 12, 40]} />
            <meshStandardMaterial color="#D4AA62" roughness={0.52} />
          </mesh>
          <mesh rotation={[0, 0, time * 0.18]}>
            <torusGeometry args={[1.14, 0.032, 10, 36]} />
            <meshStandardMaterial color="#B88E4A" roughness={0.60} />
          </mesh>
          {Array.from({ length: 12 }).map((_, tIdx) => {
            const ang = (tIdx / 12) * Math.PI * 2 + time * 0.18;
            return (
              <Box
                key={`gtick-${tIdx}`}
                size={[0.036, 0.12, 0.04]}
                pos={[Math.cos(ang) * 1.21, Math.sin(ang) * 1.21, 0.03]}
                rot={[0, 0, ang + Math.PI / 2]}
                color="#F2D89C"
              />
            );
          })}
          <mesh position={[0, 0, -0.26]} rotation={[Math.PI / 2, 0, 0]} layers={LAYER_FX}>
            <sphereGeometry args={[1.24, 24, 16, 0, Math.PI * 2, 0, 0.72]} />
            <meshBasicMaterial color="#FFE6B4" transparent opacity={0.26} side={THREE.DoubleSide} depthWrite={false} />
          </mesh>
        </group>
      </group>

      {/* Perimeter warm brass lantern posts rising out of the mirror sea */}
      {[
        [-2.75, -0.85],
        [-2.35, -2.45],
        [2.35, -2.45],
        [2.75, -0.85],
      ].map(([lx, lz], lIdx) => (
        <group key={`lpost-${lIdx}`} position={[lx, 0, lz]}>
          <Cyl r={0.04} r2={0.06} h={1.56} pos={[0, 0.78, 0]} color="#7D6852" />
          <Box size={[0.22, 0.28, 0.22]} pos={[0, 1.66, 0]} color="#B68E52" />
          <mesh position={[0, 1.66, 0]} layers={LAYER_FX}>
            <sphereGeometry args={[0.075, 10, 8]} />
            <meshBasicMaterial color="#FFF0C2" />
          </mesh>
        </group>
      ))}

      {/* MAGNIFIED GOLDEN LANTERN SANCTUARY projected behind Thảo (`z = -2.35`) — warm shelter instead of thorns! */}
      <group position={[0, 1.38, -2.35]} scale={[glowPulse, glowPulse, glowPulse]}>
        <Box size={[1.18, 0.12, 1.18]} pos={[0, -1.24, 0]} color="#B68E52" />
        <Box size={[1.04, 0.12, 1.04]} pos={[0, 0.96, 0]} color="#C89E5C" />
        {([-0.46, 0.46] as const).map((px) =>
          ([-0.46, 0.46] as const).map((pz, zIdx) => (
            <Cyl key={`lp-${px}-${zIdx}`} r={0.032} h={2.16} pos={[px, -0.14, pz]} color="#CFA664" />
          ))
        )}
        <mesh position={[0, -0.10, 0]} layers={LAYER_FX}>
          <sphereGeometry args={[0.42, 18, 14]} />
          <meshBasicMaterial color="#FFF2C6" transparent opacity={0.86} />
        </mesh>
        <mesh position={[0, -0.10, 0]} layers={LAYER_FX}>
          <sphereGeometry args={[0.96, 18, 14]} />
          <meshBasicMaterial color="#FFD68A" transparent opacity={0.22} depthWrite={false} />
        </mesh>
        <pointLight position={[0, -0.10, 0.35]} color="#FFD284" intensity={4.0} distance={8.5} decay={1.6} />
      </group>

      <AtmosphericParticles3D variant="fireflies" count={32} span={[7.2, 3.8, 5.6]} center={[0, 1.7, -1.6]} time={time} seed={5017} />
    </group>
  );
};

/** Shot 18 — Midnight Empty Penthouse 60F Executive Office Alone (Zero Desk Clipping!) */
export const MidnightEmptyPenthouseReflectionSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      <mesh position={[0, 8.8, -21]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#465B7E" />
      </mesh>
      <UrbanApartmentFacade pos={[-5.4, 2.2, -13.4]} width={9.8} height={8.8} seed={5018} isNight={true} floors={6} cols={4} />
      <UrbanApartmentFacade pos={[5.4, 2.0, -13.8]} width={10.2} height={8.8} seed={5019} isNight={true} floors={6} cols={5} />

      {/* Vast empty walnut floor + cold blue-slate area rug */}
      <Box size={[12.4, 0.22, 8.6]} pos={[0, -0.11, -0.9]} color="#6E5644" />
      <Box size={[3.2, 0.016, 2.1]} pos={[0, 0.008, -0.84]} color="#586476" shadow={false} />

      {/* Panoramic glass back wall (mullions strictly at x = ±2.15, ±4.15 -> ZERO center mullion!) */}
      <Box size={[12.4, 0.26, 0.24]} pos={[0, 0.13, -2.85]} color="#525C6C" />
      <Box size={[12.4, 0.26, 0.24]} pos={[0, 3.66, -2.85]} color="#465060" />
      {[-4.15, -2.15, 2.15, 4.15].map((mx, mIdx) => (
        <Box key={`emull-${mIdx}`} size={[0.11, 3.44, 0.16]} pos={[mx, 1.88, -2.85]} color="#3E4756" />
      ))}
      <mesh position={[0, 1.88, -2.80]} layers={LAYER_FX}>
        <planeGeometry args={[8.2, 3.3]} />
        <meshBasicMaterial color="#9BB6D4" transparent opacity={0.13} depthWrite={false} />
      </mesh>

      <Box size={[0.24, 3.8, 8.6]} pos={[-4.65, 1.9, -0.9]} color="#644E3E" />
      <Box size={[0.24, 3.8, 8.6]} pos={[4.65, 1.9, -0.9]} color="#644E3E" />
      <RoomTrim w={9.3} d={8.4} h={3.72} backZ={-2.85} leftX={-4.65} color="#4E3C30" />

      <StuffedBookshelf pos={[-3.72, 0, -1.85]} rotY={0.36} w={1.18} h={2.12} />
      <StuffedBookshelf pos={[3.72, 0, -1.85]} rotY={-0.36} w={1.18} h={2.12} />
      <WallACUnit pos={[4.05, 2.98, -0.85]} rotY={-Math.PI / 2} />

      {/* Lonely walnut credenza on left with untouched glass decanter & trophy award */}
      <group position={[-3.68, 0, -0.24]} rotation={[0, 0.45, 0]}>
        <Box size={[1.28, 0.80, 0.44]} pos={[0, 0.40, 0]} color="#5C4535" />
        <Box size={[1.32, 0.04, 0.48]} pos={[0, 0.82, 0]} color="#C6BCAE" />
        <Cyl r={0.075} r2={0.042} h={0.22} pos={[-0.28, 0.95, 0]} color="#B8D0E4" />
        <Cyl r={0.032} h={0.08} pos={[-0.08, 0.88, 0.05]} color="#CFE2F2" />
        <Box size={[0.14, 0.05, 0.14]} pos={[0.32, 0.865, 0]} color="#3E4654" />
        <Cyl r={0.036} r2={0.064} h={0.22} pos={[0.32, 1.00, 0]} color="#C8A25E" />
      </group>

      {/* Two empty visitor armchairs sitting untouched in foreground sides (`x = ±1.68, z = 0.22`) */}
      {([-1.68, 1.68] as const).map((vx, vIdx) => (
        <group key={`vchair-${vIdx}`} position={[vx, 0, 0.22]} rotation={[0, vx < 0 ? 2.55 : -2.55, 0]}>
          <Box size={[0.64, 0.34, 0.60]} pos={[0, 0.24, 0]} color="#4B5666" />
          <Box size={[0.64, 0.52, 0.12]} pos={[0, 0.62, -0.24]} color="#4B5666" />
        </group>
      ))}

      {/* OPEN-UNDERNEATH 4-LEGGED WALNUT EXECUTIVE DESK at [0, 0, -0.84] (w=1.64, d=0.66 -> back edge -1.17; Khải sits at z=-1.29!) */}
      <group position={[0, 0, -0.84]}>
        <Box size={[1.64, 0.06, 0.66]} pos={[0, 0.725, 0]} color="#664A38" />
        {([-0.75, 0.75] as const).map((lx) =>
          ([-0.27, 0.27] as const).map((lz, zIdx) => (
            <Box key={`eleg-${lx}-${zIdx}`} size={[0.06, 0.70, 0.06]} pos={[lx, 0.35, lz]} color="#4B3628" />
          ))
        )}
        {/* Executive chair behind desk at relative z = -0.50 (world -1.34) */}
        <Box size={[0.44, 0.06, 0.44]} pos={[0, 0.44, -0.50]} color="#3E4654" />
        <Box size={[0.44, 0.62, 0.07]} pos={[0, 0.76, -0.70]} color="#3E4654" />
        <Cyl r={0.034} h={0.36} pos={[0, 0.22, -0.50]} color="#788290" />

        {/* Brass banker's desk lamp (rounded dome hood, zero cone!), cold mug & executive nameplate block (zero text!) */}
        <group position={[-0.54, 0.755, -0.08]}>
          <Cyl r={0.075} h={0.025} pos={[0, 0.012, 0]} color="#B89252" />
          <Cyl r={0.012} h={0.28} pos={[0, 0.15, 0]} color="#B89252" />
          <mesh position={[0.05, 0.28, 0]} rotation={[0, 0, -0.25]}>
            <sphereGeometry args={[0.11, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.52]} />
            <meshStandardMaterial color="#4E7862" roughness={0.65} side={THREE.DoubleSide} />
          </mesh>
          <pointLight position={[0.06, 0.22, 0.06]} color="#FFD692" intensity={2.4} distance={4.4} decay={1.8} />
        </group>
        <Box size={[0.24, 0.055, 0.05]} pos={[0.48, 0.78, 0.18]} rot={[-0.22, -0.18, 0]} color="#C49E5A" />
        <DeskClutterPack pos={[0.06, 0.755, -0.04]} time={time} />
      </group>
    </group>
  );
};
