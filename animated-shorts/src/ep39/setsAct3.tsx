// EP39 Act III — Auteur Flagship v2.12 (>= 600 Lines, Zero Furniture/Desk/Bench Clipping)
// Topic: "Sức mạnh của ‘sự tử tế vô danh’" (Ripple Effect of Micro-Kindness)
// Shots 13, 14, 15, 16, 17, 18 — Anonymous Dignity & The Three-Degree Ripple Chain Across the City
import React from "react";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look } from "../engine/Stage";
import {
  lonelyNightRoomLook,
  melancholyAlleyLook,
  nostalgicDuskLook,
  rainyDuskStreetLook,
} from "../engine/ling/moods";
import {
  DetailedCityWindow,
  DrinkMugProp,
  LivedInBed,
  OverheadWires,
  PainterlyTree,
  ParkBenchProp,
  ProceduralNPC,
  RoomTrim,
  StreetLampProp,
  StuffedBookshelf,
  TransitHandStrap,
  UrbanApartmentFacade,
  VintageBicycleProp,
  WallPosterCluster,
} from "../engine/ling/decor3d";

export const nightBusQuietExitLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#54657E",
  fogNear: 6.6,
  fogFar: 26,
  sun: { pos: [1.5, 4.6, 2.8], color: "#F6D49A", intensity: 1.46, shadow: 11 },
  hemi: { sky: "#8FA2BE", ground: "#58545E", intensity: 0.85 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.48,
  aperture: 0.38,
};

export const midnightStudioAmberLampLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#5C6476",
  fogNear: 6.2,
  fogFar: 25,
  sun: { pos: [-2.4, 4.5, 2.8], color: "#F2CA90", intensity: 1.42, shadow: 11 },
  hemi: { sky: "#94A4BE", ground: "#5E5552", intensity: 0.85 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.48,
  aperture: 0.36,
};

export const morningBakeryDoorHoldLook: Look = {
  ...melancholyAlleyLook,
  fog: "#C4B094",
  fogNear: 7.0,
  fogFar: 30,
  sun: { pos: [3.2, 6.4, 3.0], color: "#FFDCAA", intensity: 1.48, shadow: 15 },
  hemi: { sky: "#D4C4AC", ground: "#5B6272", intensity: 0.84 },
  ambient: 0.18,
  exposure: 0.98,
  bloom: 0.46,
  aperture: 0.36,
};

export const drizzleSharedUmbrellaLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#566882",
  fogNear: 6.8,
  fogFar: 28,
  sun: { pos: [-2.4, 5.4, 2.8], color: "#EECA96", intensity: 1.42, shadow: 14 },
  hemi: { sky: "#8FA2BC", ground: "#50596A", intensity: 0.84 },
  ambient: 0.18,
  exposure: 0.98,
  bloom: 0.48,
  aperture: 0.36,
};

export const duskCourtyardPorchLampLook: Look = {
  ...nostalgicDuskLook,
  fog: "#666074",
  fogNear: 6.8,
  fogFar: 28,
  sun: { pos: [-2.8, 5.2, 3.0], color: "#F6D49A", intensity: 1.46, shadow: 14 },
  hemi: { sky: "#AC9CAE", ground: "#585A68", intensity: 0.84 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.36,
};

export const autumnConvenienceBenchLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#4B5D78",
  fogNear: 6.6,
  fogFar: 27,
  sun: { pos: [-1.8, 5.0, 3.0], color: "#F4CE96", intensity: 1.40, shadow: 13 },
  hemi: { sky: "#869BB8", ground: "#54505A", intensity: 0.82 },
  ambient: 0.18,
  exposure: 0.98,
  bloom: 0.48,
  aperture: 0.36,
};

export const NightBusWindowTissueInWarmHandsSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const bellGlow = u > 0.18 ? 0.94 : 0.30;
  const doorOpen = Math.min(1, Math.max(0, (u - 0.16) / 0.34));
  const strapSwing = Math.sin(time * 2.4) * 0.055;

  return (
    <group>
      {/* REAL NIGHT STREET OUTSIDE BOTH THE LEFT PIERCED BUS WINDOWS & THE RIGHT OPEN EXIT DOORWAY */}
      <mesh position={[-9.2, 4.5, -2.0]} rotation={[0, Math.PI / 2, 0]} layers={LAYER_FX}>
        <planeGeometry args={[28, 16]} />
        <meshBasicMaterial color="#465A7A" />
      </mesh>
      <mesh position={[9.2, 4.5, -2.0]} rotation={[0, -Math.PI / 2, 0]} layers={LAYER_FX}>
        <planeGeometry args={[28, 16]} />
        <meshBasicMaterial color="#465A7A" />
      </mesh>
      <group position={[-6.4, 2.8, -1.8]} rotation={[0, Math.PI / 2, 0]}>
        <UrbanApartmentFacade pos={[0, 0, 0]} width={11.0} height={7.4} seed={3933} isNight={true} floors={4} cols={5} />
      </group>
      <group position={[6.8, 2.8, -1.6]} rotation={[0, -Math.PI / 2, 0]}>
        <UrbanApartmentFacade pos={[0, 0, 0]} width={11.0} height={7.4} seed={3934} isNight={true} floors={4} cols={5} />
      </group>
      {/* Night sidewalk & warm streetlamp right outside the bus exit door! */}
      <Box size={[4.2, 0.22, 8.8]} pos={[3.8, -0.32, -1.2]} color="#6E7786" />
      <StreetLampProp pos={[3.25, -0.22, -1.35]} rotY={Math.PI} height={4.1} lit={true} />
      <PainterlyTree pos={[-3.8, -0.5, -1.4]} seed={3935} mood="rainy" scale={1.06} time={time} />

      {/* AUTHENTIC TRANSIT BUS CABIN (matching S02 architecture 1:1!) */}
      <Box size={[3.24, 0.16, 8.6]} pos={[0, -0.08, -1.4]} color="#5C6676" />
      <Box size={[1.56, 0.05, 8.2]} pos={[-0.80, 0.025, -1.4]} color="#6E798A" />
      <Box size={[0.04, 0.055, 8.2]} pos={[-0.02, 0.028, -1.4]} color="#D6AD5C" shadow={false} />
      {Array.from({ length: 13 }).map((_, rIdx) => (
        <Box
          key={`act3-aisle-rib-${rIdx}`}
          size={[0.88, 0.010, 0.035]}
          pos={[0.46, 0.005, 2.0 - rIdx * 0.52]}
          color="#4A5362"
          shadow={false}
        />
      ))}

      {/* Left wall: lower waist (y=0..0.90) + TRUE PIERCED CONTINUOUS WINDOWS (y=0.90..2.18) + upper cove header */}
      <Box size={[0.12, 0.90, 8.6]} pos={[-1.58, 0.45, -1.4]} color="#8893A4" />
      <Box size={[0.16, 0.05, 8.6]} pos={[-1.55, 0.91, -1.4]} color="#38414E" />
      <Box size={[0.14, 0.44, 8.6]} pos={[-1.56, 2.40, -1.4]} rot={[0, 0, -0.12]} color="#9BA6B6" />
      {[-4.2, -2.8, -1.4, 0.0, 1.4].map((mz, mIdx) => (
        <Box key={`l-mull-${mIdx}`} size={[0.13, 1.28, 0.11]} pos={[-1.58, 1.55, mz]} color="#384250" />
      ))}
      <mesh position={[-1.53, 1.55, -1.4]} rotation={[0, Math.PI / 2, 0]} layers={LAYER_FX}>
        <planeGeometry args={[8.0, 1.24]} />
        <meshBasicMaterial color="#AFC2D8" transparent opacity={0.14} />
      </mesh>

      {/* Right wall: split around the WIDE PIERCED DOUBLE-LEAF EXIT DOORWAY at z in [-1.15, +0.15]! */}
      <Box size={[0.12, 0.90, 4.2]} pos={[1.58, 0.45, -3.28]} color="#8893A4" />
      <Box size={[0.12, 0.90, 2.6]} pos={[1.58, 0.45, 1.48]} color="#8893A4" />
      <Box size={[0.14, 0.44, 8.6]} pos={[1.56, 2.40, -1.4]} rot={[0, 0, 0.12]} color="#9BA6B6" />
      <Box size={[0.14, 2.24, 0.12]} pos={[1.58, 1.12, -1.16]} color="#384250" />
      <Box size={[0.14, 2.24, 0.12]} pos={[1.58, 1.12, 0.16]} color="#384250" />
      {/* Exit stepwell + yellow safety nosing + glazed bi-fold exit doors opening onto the real night street */}
      <group position={[1.38, 0, -0.50]}>
        <Box size={[0.52, 0.12, 1.24]} pos={[0, -0.14, 0]} color="#424B5A" />
        <Box size={[0.04, 0.03, 1.24]} pos={[-0.24, 0.01, 0]} color="#E2B85C" shadow={false} />
        <Cyl r={0.018} h={1.36} pos={[-0.12, 0.88, -0.56]} color="#B8C2CE" />
        <Cyl r={0.018} h={1.36} pos={[-0.12, 0.88, 0.56]} color="#B8C2CE" />
        {([-1, 1] as const).map((side) => (
          <group
            key={`exit-leaf-${side}`}
            position={[0.18, 1.12, side * (0.34 + doorOpen * 0.22)]}
            rotation={[0, side * doorOpen * 1.15, 0]}
          >
            <Box size={[0.06, 2.08, 0.56]} pos={[0, 0, 0]} color="#343E4D" />
            <mesh position={[-0.035, 0.12, 0]} rotation={[0, -Math.PI / 2, 0]} layers={LAYER_FX}>
              <planeGeometry args={[0.42, 1.56]} />
              <meshBasicMaterial color="#CFE0F4" transparent opacity={0.28} />
            </mesh>
          </group>
        ))}
        {/* Illuminated red/amber "STOPPING / EXIT" indicator sign above exit header */}
        <Box size={[0.09, 0.20, 0.62]} pos={[0.10, 2.34, 0]} color="#252C36" />
        <mesh position={[0.05, 2.34, 0]} rotation={[0, -Math.PI / 2, 0]} layers={LAYER_FX}>
          <planeGeometry args={[0.46, 0.11]} />
          <meshBasicMaterial color="#FF9E64" transparent opacity={bellGlow} />
        </mesh>
      </group>

      {/* Ceiling, roof ribs, cove LEDs & rear window bulkhead */}
      <Box size={[3.24, 0.14, 8.6]} pos={[0, 2.66, -1.4]} color="#AAB4C4" />
      {[-3.8, -2.4, -1.0, 0.4].map((archZ, aIdx) => (
        <group key={`act3-arch-${aIdx}`} position={[0, 2.57, archZ]}>
          <Box size={[3.04, 0.055, 0.09]} pos={[0, 0, 0]} color="#687384" />
          <mesh position={[-0.96, -0.035, 0]} rotation={[Math.PI / 2, 0, 0]} layers={LAYER_FX}>
            <planeGeometry args={[0.52, 0.08]} />
            <meshBasicMaterial color="#FCE2AE" transparent opacity={0.88} />
          </mesh>
        </group>
      ))}
      <Box size={[3.20, 1.04, 0.16]} pos={[0, 0.52, -5.45]} color="#7D889A" />
      <Box size={[3.20, 0.44, 0.16]} pos={[0, 2.44, -5.45]} color="#8C97A8" />

      {/* Left 2-seat divided transit benches + rear right seat */}
      {[-3.40, -2.08, -0.76].map((rz, rIdx) => (
        <group key={`act3-lrow-${rIdx}`} position={[-0.78, 0.05, rz]}>
          <Box size={[0.10, 0.36, 0.34]} pos={[-0.48, 0.18, -0.04]} color="#353E4C" />
          <Box size={[0.10, 0.36, 0.34]} pos={[0.52, 0.18, -0.04]} color="#353E4C" />
          {([-0.35, 0.37] as const).map((cx, cIdx) => (
            <group key={`act3-lc-${cIdx}`} position={[cx, 0, 0]}>
              <Box size={[0.66, 0.09, 0.43]} pos={[0, 0.40, 0.02]} color="#4E6785" />
              <Box size={[0.65, 0.56, 0.085]} pos={[0, 0.70, -0.19]} rot={[-0.08, 0, 0]} color="#465D78" />
              <Box size={[0.54, 0.13, 0.075]} pos={[0, 1.02, -0.22]} rot={[-0.06, 0, 0]} color="#5A7494" />
              <Cyl r={0.014} h={0.52} pos={[0, 1.11, -0.23]} rot={[0, 0, Math.PI / 2]} color="#AEB8C6" />
            </group>
          ))}
          <Box size={[0.06, 0.20, 0.40]} pos={[0.69, 0.52, 0.02]} color="#363F4E" />
        </group>
      ))}
      <group position={[1.19, 0.05, -2.35]}>
        <Box size={[0.60, 0.09, 0.43]} pos={[0, 0.40, 0.02]} color="#4E6785" />
        <Box size={[0.58, 0.56, 0.085]} pos={[0, 0.70, -0.19]} rot={[-0.08, 0, 0]} color="#465D78" />
      </group>

      {/* Vertical stainless stanchion pole at exit stepwell corner with glowing STOP bell button + overhead rails & hollow triangular straps */}
      <Cyl r={0.028} h={2.64} pos={[0.82, 1.32, -0.96]} color="#B8C2CE" />
      <Box size={[0.10, 0.20, 0.08]} pos={[0.80, 1.36, -0.92]} color="#D49A52" />
      <mesh position={[0.80, 1.36, -0.875]} layers={LAYER_FX}>
        <circleGeometry args={[0.030, 14]} />
        <meshBasicMaterial color="#F4664E" transparent opacity={bellGlow} />
      </mesh>
      <pointLight position={[1.95, 1.85, -0.50]} color="#FFE0A6" intensity={1.95} distance={4.8} decay={1.9} />

      <Cyl r={0.020} h={7.4} pos={[-0.22, 2.34, -1.4]} rot={[Math.PI / 2, 0, 0]} color="#B4BECB" />
      <Cyl r={0.020} h={7.4} pos={[0.76, 2.34, -1.4]} rot={[Math.PI / 2, 0, 0]} color="#B4BECB" />
      {[-2.5, -1.3, -0.1, 0.9].map((sz, sIdx) => (
        <group key={`act3-strap-${sIdx}`}>
          <TransitHandStrap pos={[-0.22, 2.33, sz]} sway={strapSwing} />
          <TransitHandStrap pos={[0.76, 2.33, sz]} sway={-strapSwing * 0.85} />
        </group>
      ))}

      <pointLight position={[-0.15, 2.28, -0.38]} color="#FAD498" intensity={2.15} distance={6.2} decay={1.9} />
    </group>
  );
};

export const TinyStudioDeskDryingTissueNextToLampSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const lampWarmth = 0.92 + 0.05 * Math.sin(time * 3.2);

  return (
    <group>
      <Box size={[8.6, 0.24, 7.2]} pos={[0, -0.12, -1.0]} color="#8C7460" />
      {Array.from({ length: 10 }).map((_, idx) => (
        <Box
          key={`studio-plank-${idx}`}
          size={[0.022, 0.012, 6.8]}
          pos={[-3.6 + idx * 0.8, 0.004, -1.0]}
          color="#725D4C"
          shadow={false}
        />
      ))}
      <mesh position={[0.08, 0.008, -1.12]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.38, 0.92, 1]} layers={LAYER_FX}>
        <circleGeometry args={[1.05, 28]} />
        <meshBasicMaterial color="#A89074" transparent opacity={0.48} />
      </mesh>

      <Box size={[8.6, 4.0, 0.22]} pos={[0, 1.95, -3.55]} color="#C0B5A6" />
      <Box size={[0.22, 4.0, 7.2]} pos={[-3.75, 1.95, -1.0]} color="#B2A798" />
      <Box size={[0.22, 4.0, 7.2]} pos={[3.75, 1.95, -1.0]} color="#B2A798" />
      <Box size={[8.6, 0.20, 7.2]} pos={[0, 3.88, -1.0]} color="#9E9386" />
      <RoomTrim w={7.4} d={6.8} h={3.88} backZ={-3.44} leftX={-3.64} color="#78604C" />

      <DetailedCityWindow
        pos={[-0.35, 2.04, -3.41]}
        w={2.45}
        h={1.92}
        skyColor="#536E98"
        curtainColor="#7A89A0"
        frameColor="#D6CFC2"
        isNight={true}
      />
      <WallPosterCluster pos={[1.75, 2.12, -3.40]} />
      <StuffedBookshelf pos={[2.65, 0, -3.12]} w={1.16} h={2.06} />
      <LivedInBed pos={[-2.28, 0, -2.35]} rotY={Math.PI / 2} seed={3914} />

      <group position={[3.38, 0, -1.45]} rotation={[0, -Math.PI / 2, 0]}>
        <Box size={[0.98, 2.16, 0.08]} pos={[0, 1.08, 0]} color="#634D3C" />
        <Box size={[0.72, 0.05, 0.08]} pos={[0, 1.62, 0.10]} color="#523F31" />
        <Box size={[0.26, 0.62, 0.14]} pos={[-0.18, 1.26, 0.14]} rot={[0, 0, 0.06]} color="#3F5168" />
        <Cyl r={0.024} h={0.68} pos={[0.22, 0.34, 0.18]} rot={[0.12, 0, -0.14]} color="#38485E" />
        <Box size={[0.13, 0.07, 0.25]} pos={[-0.18, 0.035, 0.28]} rot={[0, 0.08, 0]} color="#454D5A" />
        <Box size={[0.13, 0.07, 0.25]} pos={[0.02, 0.035, 0.28]} rot={[0, -0.06, 0]} color="#454D5A" />
      </group>

      <group position={[1.56, 0, -3.08]}>
        <Box size={[0.78, 0.86, 0.46]} pos={[0, 0.43, 0]} color="#6A5240" />
        <Cyl r={0.11} r2={0.09} h={0.22} pos={[-0.14, 0.97, 0.02]} color="#D6CFC2" />
        <DrinkMugProp pos={[0.18, 0.86, 0.06]} seed={3941} steam={true} time={time} />
      </group>

      <group position={[0.12, 0, -0.98]}>
        <Box size={[1.42, 0.045, 0.66]} pos={[0, 0.74, 0]} color="#745A45" />
        {([-0.64, 0.64] as const).map((lx) =>
          ([-0.27, 0.27] as const).map((lz, lIdx) => (
            <Box key={`home-desk-leg-${lx}-${lIdx}`} size={[0.055, 0.72, 0.055]} pos={[lx, 0.36, lz]} color="#594333" />
          ))
        )}

        <group position={[0.48, 0.76, -0.06]}>
          <Cyl r={0.095} h={0.03} pos={[0, 0.015, 0]} color="#8C714E" />
          <Cyl r={0.016} h={0.30} pos={[0, 0.16, 0]} color="#8C714E" />
          <Cyl r={0.15} r2={0.09} h={0.18} pos={[0, 0.33, 0]} color="#F2D7A8" emissive="#E8B268" emissiveIntensity={0.72 * lampWarmth} />
          <pointLight position={[-0.08, 0.28, 0.12]} color="#F6C87E" intensity={2.55 * lampWarmth} distance={5.6} decay={1.8} />
        </group>

        <Box size={[0.36, 0.02, 0.26]} pos={[-0.24, 0.77, 0.04]} rot={[0, 0.08, 0]} color="#EFE8D8" />
        <DrinkMugProp pos={[-0.50, 0.76, -0.08]} seed={3942} steam={true} time={time} />
        <Box size={[0.14, 0.04, 0.095]} pos={[0.15, 0.78, 0.06]} rot={[0, -0.12, 0]} color="#758FA8" />
        <Box size={[0.12, 0.016, 0.085]} pos={[0.15, 0.805, 0.07]} rot={[0, 0.08, 0]} color="#F6F2EA" />
      </group>

      <group position={[0.12, 0, -1.44]}>
        {([-0.19, 0.19] as const).map((lx) =>
          ([-0.18, 0.18] as const).map((lz, lIdx) => (
            <Box key={`wchair-leg-${lx}-${lIdx}`} size={[0.045, 0.44, 0.045]} pos={[lx, 0.22, lz]} color="#5A4434" />
          ))
        )}
        <Box size={[0.46, 0.055, 0.42]} pos={[0, 0.45, 0]} color="#6E5440" />
        <Box size={[0.46, 0.46, 0.05]} pos={[0, 0.72, -0.20]} rot={[-0.08, 0, 0]} color="#664D3A" />
      </group>

      <group position={[-1.92, 0, 1.54]}>
        <Box size={[0.34, 3.8, 0.26]} pos={[0, 1.9, 0]} color="#68584B" />
      </group>
      <group position={[1.98, 0, 1.58]}>
        <Box size={[0.34, 3.8, 0.26]} pos={[0, 1.9, 0]} color="#68584B" />
      </group>
    </group>
  );
};

export const MorningBakeryDoorHoldPayItForwardSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const doorSwing = 0.55 + Math.min(1, u * 1.8) * 0.42;

  return (
    <group>
      <mesh position={[0, 9.8, -22]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#9BB2C8" />
      </mesh>
      <UrbanApartmentFacade pos={[5.6, 3.8, -10.8]} width={10.2} height={7.6} seed={3945} isNight={false} floors={3} cols={4} />
      <OverheadWires y={5.2} spanX={15.0} zPositions={[-4.8, -8.6]} sag={0.38} />
      <PainterlyTree pos={[3.95, 0, -3.45]} seed={3946} mood="sunny" scale={1.14} time={time} />
      <PainterlyTree pos={[-4.65, 0, -5.25]} seed={3947} mood="sunny" scale={1.06} time={time} />

      <Box size={[16.5, 0.26, 6.2]} pos={[0, -0.13, 0.5]} color="#9E9282" />
      <Box size={[16.5, 0.22, 5.6]} pos={[0, -0.21, -4.8]} color="#5C626E" />
      {Array.from({ length: 13 }).map((_, idx) => (
        <Box
          key={`bakery-tile-${idx}`}
          size={[0.025, 0.012, 5.6]}
          pos={[-5.4 + idx * 0.9, 0.004, 0.5]}
          color="#827768"
          shadow={false}
        />
      ))}

      <group position={[-0.65, 0, -1.65]}>
        <Box size={[5.45, 3.85, 1.85]} pos={[0, 1.92, -0.88]} color="#CBB99E" />
        <Box size={[5.56, 0.24, 1.96]} pos={[0, 3.88, -0.88]} color="#7E6752" />
        <Box size={[5.48, 0.62, 0.06]} pos={[0, 0.31, 0.05]} color="#6E5643" />

        <group position={[0, 2.72, 0.48]} rotation={[0.32, 0, 0]}>
          {Array.from({ length: 11 }).map((_, stIdx) => (
            <Box
              key={`awning-${stIdx}`}
              size={[0.48, 0.06, 1.16]}
              pos={[-2.4 + stIdx * 0.48, 0, 0]}
              color={stIdx % 2 === 0 ? "#9A584A" : "#E4D8C2"}
            />
          ))}
        </group>

        <group position={[-1.25, 1.54, 0.06]}>
          <Box size={[2.18, 1.56, 0.12]} pos={[0, 0, 0]} color="#5E4838" />
          <mesh position={[0, 0, 0.068]} layers={LAYER_FX}>
            <planeGeometry args={[1.98, 1.38]} />
            <meshBasicMaterial color="#F6D59B" transparent opacity={0.62} />
          </mesh>
          {[-0.36, 0.08].map((ry, rIdx) => (
            <group key={`bread-rack-${rIdx}`} position={[0, ry, -0.12]}>
              <Box size={[1.82, 0.04, 0.34]} pos={[0, 0, 0]} color="#6A513E" />
              {[-0.62, -0.20, 0.22, 0.62].map((bx, bIdx) => (
                <Cyl
                  key={`loaf-${rIdx}-${bIdx}`}
                  r={0.085}
                  h={0.28}
                  pos={[bx, 0.09, 0.06]}
                  rot={[0, 0.3, Math.PI / 2]}
                  color={bIdx % 2 === 0 ? "#C88C4B" : "#B87C3E"}
                />
              ))}
            </group>
          ))}
        </group>

        <group position={[1.15, 0, 0.04]}>
          <Box size={[1.18, 2.38, 0.14]} pos={[0, 1.19, -0.04]} color="#4E3B2E" />
          <mesh position={[0, 1.18, -0.06]} layers={LAYER_FX}>
            <planeGeometry args={[1.02, 2.22]} />
            <meshBasicMaterial color="#FCE2AE" transparent opacity={0.76} />
          </mesh>
          <group position={[-0.50, 0, 0.04]} rotation={[0, -doorSwing, 0]}>
            <Box size={[0.98, 2.26, 0.07]} pos={[0.49, 1.13, 0]} color="#684F3C" />
            <mesh position={[0.49, 1.44, 0.04]} layers={LAYER_FX}>
              <planeGeometry args={[0.74, 1.16]} />
              <meshBasicMaterial color="#D8E6F2" transparent opacity={0.45} />
            </mesh>
            <Cyl r={0.018} h={0.24} pos={[0.86, 1.05, 0.06]} color="#C8A668" />
          </group>
        </group>
      </group>

      <group position={[-2.42, 0, -0.45]} rotation={[0, 0.28, 0]}>
        <Box size={[0.56, 0.88, 0.05]} pos={[0, 0.44, 0.14]} rot={[-0.18, 0, 0]} color="#5C4636" />
        <Box size={[0.56, 0.88, 0.05]} pos={[0, 0.44, -0.14]} rot={[0.18, 0, 0]} color="#5C4636" />
        <mesh position={[0, 0.46, 0.17]} rotation={[-0.18, 0, 0]} layers={LAYER_FX}>
          <planeGeometry args={[0.46, 0.72]} />
          <meshBasicMaterial color="#2D3834" />
        </mesh>
      </group>

      <mesh position={[1.25, 0.008, 0.48]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.35, 0.65, 1]} layers={LAYER_FX}>
        <circleGeometry args={[0.58, 22]} />
        <meshBasicMaterial color="#DCEAF8" transparent opacity={0.26} />
      </mesh>
      <pointLight position={[0.52, 2.18, -1.25]} color="#F8D294" intensity={2.1} distance={5.8} decay={1.9} />
    </group>
  );
};

export const RainPuddleCrosswalkSharedUmbrellaTiltSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const ripple = 0.22 + ((time * 0.7) % 1) * 0.45;

  return (
    <group>
      <mesh position={[0, 9.6, -22]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#6A7E9B" />
      </mesh>
      <UrbanApartmentFacade pos={[-5.2, 3.8, -11.4]} width={10.2} height={7.6} seed={3951} isNight={false} floors={4} cols={4} />
      <UrbanApartmentFacade pos={[5.4, 3.8, -11.8]} width={10.4} height={7.6} seed={3952} isNight={false} floors={3} cols={4} />
      <OverheadWires y={5.3} spanX={15.5} zPositions={[-5.0, -8.8]} sag={0.42} />
      <PainterlyTree pos={[-4.35, 0, -3.95]} seed={3953} mood="rainy" scale={1.16} time={time} />
      <PainterlyTree pos={[4.25, 0, -4.25]} seed={3954} mood="rainy" scale={1.08} time={time} />
      <StreetLampProp pos={[3.15, 0, -1.35]} rotY={-0.3} height={4.3} lit={true} />

      <Box size={[17.0, 0.26, 5.2]} pos={[0, -0.13, 0.6]} color="#828B98" />
      <Box size={[17.0, 0.22, 6.6]} pos={[0, -0.21, -4.6]} color="#5E6878" />
      <Box size={[17.0, 0.17, 0.24]} pos={[0, -0.04, -1.36]} color="#98A2B0" />

      {/* Open-air municipal bus-stop curb sign pole & wooden bench (NO roof overhead, so sharing one rain umbrella makes 100% real-world sense!) */}
      <group position={[1.48, 0, -1.02]}>
        <Cyl r={0.045} h={2.78} pos={[0, 1.39, 0]} color="#353F4E" />
        <Cyl r={0.24} h={0.05} pos={[0, 2.58, 0]} rot={[Math.PI / 2, 0, 0]} color="#4B6884" />
        <mesh position={[0, 2.58, 0.032]} layers={LAYER_FX}>
          <circleGeometry args={[0.17, 18]} />
          <meshBasicMaterial color="#EAE3D2" />
        </mesh>
        <Box size={[0.38, 0.56, 0.05]} pos={[0, 1.66, 0]} color="#EAE3D2" />
        {[-0.12, 0, 0.12].map((ry, rIdx) => (
          <Box key={`tt-${rIdx}`} size={[0.28, 0.04, 0.02]} pos={[0, 1.68 + ry, 0.03]} color="#55667A" shadow={false} />
        ))}
      </group>
      <ParkBenchProp pos={[-0.08, 0, -1.16]} rotY={0} seed={3955} />

      {/* Authentic spoked VintageBicycleProp parked beside the curb (ZERO solid Flintstone discs!) */}
      <VintageBicycleProp pos={[-2.18, 0, -0.92]} rotY={0.24} tiltZ={0.06} frameColor="#5B7388" hasCrate={true} />

      <ProceduralNPC lane={[[-14.5, 0, -4.95], [14.5, 0, -4.95]]} speed={0.82} seed={3958} isBlank={true} time={time} />

      <mesh position={[0.42, 0.008, 0.36]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.42, 0.68, 1]} layers={LAYER_FX}>
        <circleGeometry args={[0.64, 22]} />
        <meshBasicMaterial color="#9EB8D4" transparent opacity={0.22} />
      </mesh>
      <mesh position={[0.42, 0.011, 0.36]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <ringGeometry args={[ripple * 0.58, ripple * 0.58 + 0.022, 22]} />
        <meshBasicMaterial color="#DCE8F8" transparent opacity={0.28} />
      </mesh>
    </group>
  );
};

export const EveningCourtyardGuardLeavingPorchLightOnSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const porchGlow = 0.94 + 0.04 * Math.sin(time * 2.8);

  return (
    <group>
      <mesh position={[0, 9.8, -22]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#6D728C" />
      </mesh>
      <UrbanApartmentFacade pos={[0.4, 3.8, -6.25]} width={12.4} height={7.6} seed={3961} isNight={true} floors={4} cols={5} />
      <OverheadWires y={5.1} spanX={14.5} zPositions={[-2.8, -5.2]} sag={0.42} />
      <PainterlyTree pos={[3.95, 0, -2.65]} seed={3962} mood="dusk" scale={1.15} time={time} />
      <PainterlyTree pos={[-4.45, 0, -4.15]} seed={3963} mood="dusk" scale={1.08} time={time} />

      <Box size={[16.0, 0.26, 9.4]} pos={[0, -0.13, -1.6]} color="#7D7872" />
      {Array.from({ length: 11 }).map((_, idx) => (
        <Box
          key={`court-seam-${idx}`}
          size={[0.025, 0.012, 8.6]}
          pos={[-5.0 + idx * 1.0, 0.004, -1.6]}
          color="#64605A"
          shadow={false}
        />
      ))}

      {/* Security guardhouse booth with warm interior window & steaming tea mug on sill */}
      <group position={[-1.92, 0, -1.05]}>
        <Box size={[1.56, 2.36, 1.42]} pos={[0, 1.18, 0]} color="#7E8C82" />
        <Box size={[1.76, 0.14, 1.66]} pos={[0, 2.42, 0]} rot={[0.06, 0, 0]} color="#647068" />
        <Box size={[0.96, 0.88, 0.08]} pos={[0.12, 1.42, 0.70]} color="#4A3E33" />
        <mesh position={[0.12, 1.42, 0.75]} layers={LAYER_FX}>
          <planeGeometry args={[0.84, 0.76]} />
          <meshBasicMaterial color="#F6D090" transparent opacity={0.76} />
        </mesh>
        <Box size={[1.08, 0.06, 0.24]} pos={[0.12, 0.96, 0.78]} color="#765C47" />
        <DrinkMugProp pos={[0.42, 0.99, 0.78]} seed={3965} steam={true} time={time} />
      </group>

      {/* REAL RECESSED APARTMENT STAIRWELL VESTIBULE (warm cream tiled lobby + interior stairs visible inside, framed by open dark-steel glass portal + brass porch lantern — ZERO fake cone triangle!) */}
      <group position={[1.18, 0, -2.65]}>
        {/* Outer concrete stairwell portico walls framing the open entrance */}
        <Box size={[0.44, 2.92, 1.24]} pos={[-0.96, 1.46, 0]} color="#8A8278" />
        <Box size={[0.44, 2.92, 1.24]} pos={[0.96, 1.46, 0]} color="#8A8278" />
        <Box size={[2.36, 0.56, 1.24]} pos={[0, 2.64, 0]} color="#8A8278" />
        <Box size={[2.62, 0.14, 1.54]} pos={[0, 2.96, 0.18]} color="#665E55" />
        {/* Warm cream tiled stairwell interior walls & steps visible inside the open vestibule */}
        <Box size={[1.56, 2.42, 0.12]} pos={[0, 1.21, -0.56]} color="#E2D6BF" />
        {[0, 1, 2, 3].map((stIdx) => (
          <Box
            key={`vest-step-${stIdx}`}
            size={[1.32, 0.15, 0.24]}
            pos={[0, 0.22 + stIdx * 0.15, -0.02 - stIdx * 0.14]}
            color={stIdx % 2 === 0 ? "#C8BCA8" : "#BBAE9A"}
          />
        ))}
        {/* Open glazed double-door steel frame + stone threshold step */}
        <Box size={[0.08, 2.32, 0.08]} pos={[-0.70, 1.16, 0.56]} color="#353B45" />
        <Box size={[0.08, 2.32, 0.08]} pos={[0.70, 1.16, 0.56]} color="#353B45" />
        <Box size={[1.48, 0.08, 0.08]} pos={[0, 2.32, 0.56]} color="#353B45" />
        <Box size={[1.76, 0.12, 0.54]} pos={[0, 0.06, 0.72]} color="#948C82" />
        <Box size={[0.12, 0.20, 0.06]} pos={[-0.92, 1.32, 0.65]} color="#E2DBD0" />

        {/* Classic brass wall-mounted porch lantern with soft multi-sphere warm glow */}
        <Box size={[0.08, 0.14, 0.16]} pos={[0, 2.62, 0.66]} color="#4A4038" />
        <mesh position={[0, 2.56, 0.76]} layers={LAYER_FX}>
          <sphereGeometry args={[0.12, 14, 12]} />
          <meshBasicMaterial color="#FFF0C2" />
        </mesh>
        <mesh position={[0, 2.52, 0.76]} layers={LAYER_FX}>
          <sphereGeometry args={[0.44, 16, 12]} />
          <meshBasicMaterial color="#FFE2A4" transparent opacity={0.18 * porchGlow} depthWrite={false} />
        </mesh>
        <pointLight position={[0, 2.38, 0.52]} color="#F8CE88" intensity={3.8 * porchGlow} distance={7.4} decay={1.7} />
      </group>

      {/* Courtyard bicycle shelter with authentic spoked VintageBicycleProp! */}
      <group position={[3.35, 0, -2.55]}>
        <Box size={[1.95, 0.08, 1.24]} pos={[0, 2.15, 0]} rot={[0.14, 0, 0]} color="#555E6C" />
        <Cyl r={0.04} h={2.15} pos={[-0.86, 1.07, 0.46]} color="#3D4450" />
        <Cyl r={0.04} h={2.15} pos={[0.86, 1.07, 0.46]} color="#3D4450" />
        <VintageBicycleProp pos={[-0.18, 0, 0.08]} rotY={1.35} tiltZ={0.04} frameColor="#6B7E92" />
      </group>
    </group>
  );
};

export const NightConvenienceStoreWarmTeaCanOnBenchSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      <mesh position={[0, 9.6, -22]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#556B8E" />
      </mesh>
      <UrbanApartmentFacade pos={[5.6, 3.8, -10.6]} width={10.2} height={7.6} seed={3971} isNight={true} floors={4} cols={4} />
      <OverheadWires y={5.2} spanX={15.0} zPositions={[-4.5, -8.2]} sag={0.40} />
      <PainterlyTree pos={[-3.25, 0, -2.15]} seed={3972} mood="night" scale={1.16} time={time} />
      <PainterlyTree pos={[4.35, 0, -4.35]} seed={3973} mood="autumn" scale={1.08} time={time} />
      <StreetLampProp pos={[3.25, 0, -1.15]} rotY={-0.35} height={4.3} lit={true} />

      <Box size={[16.5, 0.26, 6.2]} pos={[0, -0.13, 0.6]} color="#7D7A7E" />
      <Box size={[16.5, 0.22, 5.8]} pos={[0, -0.21, -4.8]} color="#586272" />
      {Array.from({ length: 12 }).map((_, idx) => (
        <Box
          key={`conv-tile-${idx}`}
          size={[0.025, 0.012, 5.6]}
          pos={[-5.0 + idx * 0.9, 0.004, 0.6]}
          color="#646166"
          shadow={false}
        />
      ))}

      <group position={[-0.35, 0, -2.55]}>
        <Box size={[5.25, 3.35, 1.85]} pos={[0, 1.67, -0.85]} color="#7C8696" />
        <Box size={[5.36, 0.42, 0.26]} pos={[0, 2.86, 0.12]} color="#4F6B7A" />
        <Box size={[5.36, 0.12, 0.28]} pos={[0, 2.68, 0.13]} color="#C89E5C" />
        <mesh position={[0, 2.86, 0.26]} layers={LAYER_FX}>
          <planeGeometry args={[4.96, 0.26]} />
          <meshBasicMaterial color="#F6DFB2" transparent opacity={0.82} />
        </mesh>

        {[-1.28, 1.18].map((wx, wIdx) => (
          <group key={`store-win-${wIdx}`} position={[wx, 1.38, 0.06]}>
            <Box size={[1.92, 1.88, 0.10]} pos={[0, 0, 0]} color="#2D3440" />
            <mesh position={[0, 0, 0.058]} layers={LAYER_FX}>
              <planeGeometry args={[1.76, 1.72]} />
              <meshBasicMaterial color="#F6D59A" transparent opacity={0.74} />
            </mesh>
            {[-0.36, 0.12].map((sy, sIdx) => (
              <Box key={`in-shelf-${wIdx}-${sIdx}`} size={[1.56, 0.06, 0.18]} pos={[0, sy, -0.14]} color="#6A5848" />
            ))}
          </group>
        ))}
        <pointLight position={[0, 2.05, -1.15]} color="#F7CF8E" intensity={2.85} distance={6.8} decay={1.8} />
      </group>

      <group position={[-0.38, 0, -0.68]}>
        <Box size={[0.08, 0.44, 0.42]} pos={[-0.72, 0.22, 0]} color="#2A303A" />
        <Box size={[0.08, 0.44, 0.42]} pos={[0.72, 0.22, 0]} color="#2A303A" />
        <Box size={[1.68, 0.065, 0.44]} pos={[0, 0.45, 0.01]} color="#6E5540" />
        <Box size={[1.68, 0.38, 0.06]} pos={[0, 0.72, -0.20]} rot={[-0.12, 0, 0]} color="#654E3B" />

        <group position={[0.32, 0.48, 0.02]}>
          <Cyl r={0.038} h={0.12} pos={[0, 0.06, 0]} color="#C88B4E" />
          <Cyl r={0.036} h={0.015} pos={[0, 0.122, 0]} color="#D6CFC0" />
          {[0, 1].map((stIdx) => {
            const sp = (time * 0.42 + stIdx * 0.5) % 1;
            return (
              <mesh key={`can-steam-${stIdx}`} position={[Math.sin(sp * 4) * 0.02, 0.15 + sp * 0.20, 0]} layers={LAYER_FX}>
                <sphereGeometry args={[0.018 + sp * 0.018, 8, 8]} />
                <meshBasicMaterial color="#FFFDF6" transparent opacity={(1 - sp) * 0.30} />
              </mesh>
            );
          })}
        </group>
      </group>

      {/* Realistic wide-bottomed flared street-sweeper straw broom (r=0.17 wide bristle base on pavement, r2=0.034 narrow twine-bound neck) + dustpan */}
      <group position={[-1.42, 0, -0.74]} rotation={[0, 0.18, 0.14]}>
        <Cyl r={0.018} h={1.26} pos={[0, 0.63, 0]} color="#8E724C" />
        <Cyl r={0.17} r2={0.034} h={0.34} pos={[0, 0.17, 0]} color="#9E7E4E" />
        <Cyl r={0.042} h={0.032} pos={[0, 0.30, 0]} color="#4B3826" />
        <Box size={[0.28, 0.04, 0.24]} pos={[-0.24, 0.02, 0.08]} color="#4B5564" />
      </group>

      <group position={[2.48, 0, -2.35]}>
        <Box size={[0.88, 1.76, 0.64]} pos={[0, 0.88, 0]} color="#425870" />
        <mesh position={[-0.08, 1.12, 0.33]} layers={LAYER_FX}>
          <planeGeometry args={[0.56, 0.84]} />
          <meshBasicMaterial color="#F4CE8E" transparent opacity={0.68} />
        </mesh>
        {[0, 1, 2].map((rowIdx) => (
          <Box
            key={`vend-row-${rowIdx}`}
            size={[0.48, 0.04, 0.03]}
            pos={[-0.08, 0.88 + rowIdx * 0.24, 0.32]}
            color="#5A6E84"
            shadow={false}
          />
        ))}
        <Box size={[0.44, 0.16, 0.04]} pos={[-0.08, 0.42, 0.32]} color="#28313E" />
      </group>

      <group position={[-2.95, 0, -2.28]}>
        {[0, 1].map((binIdx) => (
          <group key={`recycle-bin-${binIdx}`} position={[binIdx * 0.48, 0, 0]}>
            <Box size={[0.40, 0.72, 0.38]} pos={[0, 0.36, 0]} color={binIdx === 0 ? "#4C6278" : "#526B5C"} />
            <Box size={[0.42, 0.10, 0.40]} pos={[0, 0.75, 0]} color="#343C48" />
          </group>
        ))}
      </group>

      {[-1.65, -0.82, 0.25, 1.18, 1.72].map((lx, lIdx) => (
        <Box
          key={`autumn-leaf-${lIdx}`}
          size={[0.07, 0.008, 0.05]}
          pos={[lx, 0.006, 0.12 + (lIdx % 3) * 0.28]}
          rot={[0, lIdx * 0.7, 0]}
          color={lIdx % 2 === 0 ? "#B86E3E" : "#C8964B"}
          shadow={false}
        />
      ))}
    </group>
  );
};
