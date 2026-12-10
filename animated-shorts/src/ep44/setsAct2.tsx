// EP44 Act II — Engine v3.0 Auteur World-Building (>= 620 Lines, Zero Clipping, Zero Hats)
// Shots 07, 08, 10, 11 (Shots 09 & 12 are <PsychologyConceptPlate />)
import React from "react";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look } from "../engine/Stage";
import {
  chiaroscuroWallLook,
  melancholyAlleyLook,
  mutedOfficeLook,
  rainyDuskStreetLook,
} from "../engine/ling/moods";
import {
  AtmosphericParticles3D,
  DeskClutterPack,
  DetailedCityWindow,
  DrinkMugProp,
  OverheadWires,
  PainterlyTree,
  ParkBenchProp,
  ProceduralNPC,
  RoomTrim,
  StreetLampProp,
  StuffedBookshelf,
  SurrealClockworkGears,
  SurrealFloatingFrames,
  UrbanApartmentFacade,
  VintageBicycleProp,
  WallACUnit,
  WallPosterCluster,
} from "../engine/ling/decor3d";

export const cornerRainCafeEmptyChairLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#5C6D84",
  fogNear: 6.8,
  fogFar: 28,
  sun: { pos: [-2.6, 5.0, -4.5], color: "#F6CE94", intensity: 1.46, shadow: 14 },
  hemi: { sky: "#94A6BE", ground: "#5C544E", intensity: 0.85 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.48,
  aperture: 0.38,
};

export const autumnGinkgoAvenueLook: Look = {
  ...melancholyAlleyLook,
  fog: "#C8A67E",
  fogNear: 7.5,
  fogFar: 34,
  sun: { pos: [4.2, 6.4, -14.0], color: "#FFD69C", intensity: 1.68, shadow: 18 },
  hemi: { sky: "#E2C6A2", ground: "#626878", intensity: 0.86 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.48,
  aperture: 0.36,
};

export const surrealClockworkSeasonsLook: Look = {
  ...chiaroscuroWallLook,
  fog: "#4B5566",
  fogNear: 7.2,
  fogFar: 30,
  sun: { pos: [1.4, 5.4, 4.2], color: "#FFD49B", intensity: 1.44, shadow: 16 },
  hemi: { sky: "#A89E92", ground: "#4C505E", intensity: 0.82 },
  ambient: 0.18,
  exposure: 0.99,
  bloom: 0.48,
  aperture: 0.36,
};

export const afternoonOfficeForcedFineLook: Look = {
  ...mutedOfficeLook,
  fog: "#848F9E",
  fogNear: 6.8,
  fogFar: 28,
  sun: { pos: [-2.4, 5.6, 3.2], color: "#EFE6D8", intensity: 1.42, shadow: 14 },
  hemi: { sky: "#B2BECC", ground: "#5E6674", intensity: 0.84 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.42,
  aperture: 0.38,
};

export const CornerCafeWindowEmptyOppositeChairSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const ripple = ((time * 0.55) % 1) * 0.44 + 0.16;

  return (
    <group>
      <mesh position={[0, 6.2, -18]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#5A6E8C" />
      </mesh>
      <UrbanApartmentFacade pos={[-2.2, 3.4, -10.6]} width={10.4} height={7.4} seed={4431} isNight={false} floors={4} cols={4} />
      <PainterlyTree pos={[-3.4, -0.2, -5.8]} seed={4432} mood="rainy" scale={1.06} time={time} />
      <VintageBicycleProp pos={[-1.45, -0.05, -4.15]} rotY={0.22} frameColor="#587288" hasFrontBasket={true} />
      <StreetLampProp pos={[1.65, -0.05, -5.2]} rotY={-0.3} height={4.0} lit={true} />
      <group position={[0.45, -0.05, -3.75]} rotation={[0, -0.25, 0]}>
        <Box size={[0.52, 0.78, 0.04]} pos={[0, 0.42, 0.09]} rot={[-0.18, 0, 0]} color="#4B3E34" />
        <Box size={[0.52, 0.78, 0.04]} pos={[0, 0.42, -0.09]} rot={[0.18, 0, 0]} color="#4B3E34" />
        <mesh position={[0, 0.44, 0.115]} rotation={[-0.18, 0, 0]} layers={LAYER_FX}>
          <planeGeometry args={[0.42, 0.58]} />
          <meshBasicMaterial color="#3A4C44" />
        </mesh>
      </group>
      <Box size={[14.0, 0.18, 4.4]} pos={[0, -0.14, -5.2]} color="#687282" />
      <mesh position={[-1.1, -0.04, -4.6]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <ringGeometry args={[ripple, ripple + 0.025, 24]} />
        <meshBasicMaterial color="#CEDCEB" transparent opacity={0.32} />
      </mesh>

      <Box size={[8.0, 0.16, 6.2]} pos={[0, -0.08, -0.4]} color="#765D48" />
      {Array.from({ length: 15 }).map((_, idx) => (
        <Box
          key={`cafe-plank-${idx}`}
          size={[7.8, 0.008, 0.02]}
          pos={[0, 0.004, -2.8 + idx * 0.4]}
          color="#564232"
          shadow={false}
        />
      ))}
      <Box size={[8.0, 3.8, 0.16]} pos={[0, 3.32, -2.82]} color="#9E9284" />
      <Box size={[8.0, 0.78, 0.16]} pos={[0, 0.39, -2.82]} color="#6C5542" />
      <Box size={[2.2, 2.18, 0.16]} pos={[2.9, 1.86, -2.82]} color="#A69A8C" />
      <Box size={[1.4, 2.18, 0.16]} pos={[-3.3, 1.86, -2.82]} color="#A69A8C" />
      {[-2.55, -1.15, 0.25, 1.75].map((mx, mIdx) => (
        <Box key={`cafe-mull-${mIdx}`} size={[0.11, 2.18, 0.18]} pos={[mx, 1.86, -2.82]} color="#524032" />
      ))}
      <Box size={[4.5, 0.08, 0.24]} pos={[-0.4, 0.80, -2.76]} color="#846850" />
      {[-1.85, -0.45, 1.0].map((wx, wIdx) => (
        <mesh key={`cafe-glass-${wIdx}`} position={[wx, 1.86, -2.79]} layers={LAYER_FX}>
          <planeGeometry args={[1.28, 2.04]} />
          <meshBasicMaterial color="#CFE0F0" transparent opacity={0.14} />
        </mesh>
      ))}
      <Box size={[0.18, 3.8, 6.2]} pos={[-3.88, 1.9, -0.4]} color="#9C9082" />
      <Box size={[0.18, 3.8, 6.2]} pos={[3.88, 1.9, -0.4]} color="#9C9082" />
      <RoomTrim w={7.6} d={5.8} h={3.72} backZ={-2.82} leftX={-3.88} color="#584434" />

      <group position={[0.0, 0, -0.92]}>
        <Box size={[0.92, 0.055, 0.66]} pos={[0, 0.74, 0]} color="#7D5F48" />
        {([-0.39, 0.39] as const).map((lx) =>
          ([-0.26, 0.26] as const).map((lz, zIdx) => (
            <Cyl key={`t-leg-${lx}-${zIdx}`} r={0.024} h={0.72} pos={[lx, 0.36, lz]} color="#3C3430" />
          ))
        )}
        <DrinkMugProp pos={[-0.14, 0.77, -0.14]} seed={4433} steam={true} time={time} />
        <Cyl r={0.055} h={0.01} pos={[0.12, 0.772, 0.16]} color="#B89B74" />
        <Cyl r={0.044} r2={0.048} h={0.09} pos={[0.04, 0.815, 0.06]} color="#E6DFD2" />
        <Cyl r={0.046} h={0.018} pos={[0.04, 0.865, 0.06]} color="#6E5642" />
        <Cyl r={0.028} r2={0.036} h={0.12} pos={[-0.30, 0.83, 0.08]} color="#9CB4C8" />
        <Cyl r={0.005} h={0.22} pos={[-0.29, 0.94, 0.08]} rot={[0.08, 0, 0.14]} color="#C8A86C" />
        <Cyl r={0.005} h={0.19} pos={[-0.31, 0.92, 0.07]} rot={[-0.06, 0, -0.12]} color="#D4B87C" />
      </group>

      <group position={[0.0, 0, -1.40]}>
        <Box size={[0.46, 0.05, 0.44]} pos={[0, 0.45, 0]} color="#6A503C" />
        <Box size={[0.46, 0.42, 0.05]} pos={[0, 0.68, -0.20]} rot={[-0.08, 0, 0]} color="#6A503C" />
        {([-0.19, 0.19] as const).map((lx) =>
          ([-0.18, 0.18] as const).map((lz, zIdx) => (
            <Cyl key={`hc-leg-${lx}-${zIdx}`} r={0.018} h={0.44} pos={[lx, 0.22, lz]} color="#3E322A" />
          ))
        )}
      </group>

      <group position={[0.0, 0, -0.34]} rotation={[0, Math.PI, 0]}>
        <Box size={[0.46, 0.05, 0.44]} pos={[0, 0.45, 0]} color="#6A503C" />
        <Box size={[0.46, 0.42, 0.05]} pos={[0, 0.68, -0.20]} rot={[-0.08, 0, 0]} color="#6A503C" />
        {([-0.19, 0.19] as const).map((lx) =>
          ([-0.18, 0.18] as const).map((lz, zIdx) => (
            <Cyl key={`ec-leg-${lx}-${zIdx}`} r={0.018} h={0.44} pos={[lx, 0.22, lz]} color="#3E322A" />
          ))
        )}
      </group>

      <group position={[2.55, 0, -1.55]}>
        <Box size={[1.45, 1.02, 0.62]} pos={[0, 0.51, 0]} color="#5C4636" />
        <Box size={[1.54, 0.06, 0.68]} pos={[0, 1.04, 0]} color="#82654E" />
        <Box size={[0.52, 0.42, 0.36]} pos={[-0.32, 1.28, -0.04]} color="#AEB6C2" />
        <Cyl r={0.08} h={0.22} pos={[-0.32, 1.56, -0.04]} color="#7D8694" />
        <Cyl r={0.015} h={0.14} pos={[-0.18, 1.18, 0.16]} rot={[0.4, 0, 0]} color="#423832" />
        <Cyl r={0.14} h={0.12} pos={[0.34, 1.13, 0.04]} color="#D6E4F0" />
        <Cyl r={0.16} h={0.02} pos={[0.34, 1.08, 0.04]} color="#8C6E54" />
        <Cyl r={0.06} r2={0.08} h={0.16} pos={[0.06, 1.15, 0.06]} color="#B69662" />
      </group>

      <group position={[2.72, 1.82, -2.66]}>
        {[0, 0.44, 0.88].map((sy, sIdx) => (
          <group key={`bar-shelf-${sIdx}`} position={[0, sy, 0]}>
            <Box size={[1.38, 0.045, 0.26]} pos={[0, 0, 0]} color="#6A503C" />
            <Box size={[0.04, 0.14, 0.22]} pos={[-0.56, -0.08, -0.02]} color="#3E322A" />
            <Box size={[0.04, 0.14, 0.22]} pos={[0.56, -0.08, -0.02]} color="#3E322A" />
            {[0, 1, 2, 3].map((jIdx) => (
              <Cyl
                key={`jar-${sIdx}-${jIdx}`}
                r={0.055}
                r2={0.06}
                h={0.14 + (jIdx % 2) * 0.04}
                pos={[-0.44 + jIdx * 0.29, 0.09, 0.02]}
                color={jIdx % 2 === 0 ? "#D8CFC0" : "#8A684E"}
              />
            ))}
          </group>
        ))}
      </group>

      {[-0.65, 0.15].map((py, pIdx) => (
        <group key={`left-frame-${pIdx}`} position={[-3.76, 1.95 + py * 0.62, -1.15 + pIdx * 0.72]} rotation={[0, Math.PI / 2, 0]}>
          <Box size={[0.56, 0.68, 0.04]} pos={[0, 0, 0]} color="#5E4836" />
          <mesh position={[0, 0, 0.024]} layers={LAYER_FX}>
            <planeGeometry args={[0.46, 0.58]} />
            <meshBasicMaterial color={pIdx === 0 ? "#D8CBB6" : "#BAC8D4"} />
          </mesh>
        </group>
      ))}

      {Array.from({ length: 10 }).map((_, rIdx) => (
        <mesh
          key={`win-drop-${rIdx}`}
          position={[-2.1 + rIdx * 0.36, 1.42 + ((rIdx * 7) % 5) * 0.22, -2.77]}
          layers={LAYER_FX}
        >
          <planeGeometry args={[0.014, 0.18 + (rIdx % 3) * 0.06]} />
          <meshBasicMaterial color="#DCEAF8" transparent opacity={0.32} />
        </mesh>
      ))}

      <group position={[-2.95, 0, -1.95]}>
        <Cyl r={0.16} h={0.04} pos={[0, 0.02, 0]} color="#4B3B2E" />
        <Cyl r={0.022} h={1.74} pos={[0, 0.87, 0]} color="#5A4638" />
        <Box size={[0.26, 0.72, 0.16]} pos={[0.08, 1.22, 0.04]} rot={[0, 0, -0.08]} color="#7D6B58" />
        <Cyl r={0.11} r2={0.13} h={0.44} pos={[0.42, 0.22, 0.12]} color="#4E5A68" />
        <Cyl r={0.014} h={0.58} pos={[0.42, 0.38, 0.12]} rot={[0.14, 0, 0.18]} color="#3C546C" />
      </group>

      {[0.0, 2.35].map((lx, lIdx) => (
        <group key={`cafe-lamp-${lIdx}`} position={[lx, 3.68, -0.92]}>
          <Cyl r={0.008} h={0.96} pos={[0, -0.48, 0]} color="#2E2A28" />
          <Cyl r={0.10} r2={0.21} h={0.15} pos={[0, -1.00, 0]} color="#B68E56" />
          <mesh position={[0, -1.07, 0]} layers={LAYER_FX}>
            <sphereGeometry args={[0.052, 12, 10]} />
            <meshBasicMaterial color="#FFF1C8" />
          </mesh>
          <pointLight position={[0, -1.16, 0]} color="#F8C87E" intensity={2.6} distance={4.8} decay={1.8} />
        </group>
      ))}

      <ProceduralNPC pos={[-2.18, 0.10, -1.42]} rotY={0.35} seed={4435} mode="sit" isBlank={true} time={time} />
    </group>
  );
};

export const AutumnGinkgoAvenueDriftingApartWalkSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      <mesh position={[0, 9.2, -22]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#788AA6" />
      </mesh>
      <mesh position={[0, 3.4, -21.6]} layers={LAYER_FX}>
        <planeGeometry args={[68, 8.8]} />
        <meshBasicMaterial color="#E6B682" transparent opacity={0.58} />
      </mesh>

      <UrbanApartmentFacade pos={[-6.4, 3.6, -13.8]} width={10.8} height={7.6} seed={4436} isNight={false} floors={4} cols={4} />
      <UrbanApartmentFacade pos={[6.2, 3.6, -14.4]} width={11.0} height={7.6} seed={4437} isNight={false} floors={4} cols={5} />
      <OverheadWires y={5.4} spanX={17.0} zPositions={[-3.8, -7.6, -11.2]} sag={0.42} />

      <Box size={[22.0, 0.24, 6.6]} pos={[0, -0.12, 0.4]} color="#9C9284" />
      <Box size={[22.0, 0.20, 6.4]} pos={[0, -0.20, -5.8]} color="#68707E" />
      <Box size={[22.0, 0.16, 0.26]} pos={[0, -0.04, -2.68]} color="#B0A89C" />
      {Array.from({ length: 16 }).map((_, idx) => (
        <Box
          key={`ave-seam-${idx}`}
          size={[0.025, 0.01, 5.2]}
          pos={[-7.5 + idx * 1.0, 0.004, 0.2]}
          color="#6E655A"
          shadow={false}
        />
      ))}
      {Array.from({ length: 14 }).map((_, idx) => (
        <mesh
          key={`leaf-patch-${idx}`}
          position={[-5.4 + idx * 0.84, 0.008, -2.1 + ((idx * 3) % 5) * 0.62]}
          rotation={[-Math.PI / 2, 0, idx * 0.7]}
          layers={LAYER_FX}
        >
          <circleGeometry args={[0.14 + (idx % 3) * 0.05, 10]} />
          <meshBasicMaterial color={idx % 2 === 0 ? "#D89648" : "#C6783C"} transparent opacity={0.68} />
        </mesh>
      ))}

      <PainterlyTree pos={[-5.2, 0, -2.1]} seed={4441} mood="autumn" scale={1.16} time={time} />
      <PainterlyTree pos={[-1.8, 0, -2.3]} seed={4442} mood="autumn" scale={1.10} time={time} />
      <PainterlyTree pos={[2.2, 0, -2.2]} seed={4443} mood="autumn" scale={1.18} time={time} />
      <PainterlyTree pos={[5.8, 0, -2.4]} seed={4444} mood="autumn" scale={1.12} time={time} />
      <PainterlyTree pos={[0.2, 0, -8.8]} seed={4445} mood="dusk" scale={1.22} time={time} />

      <group position={[0, 0, -2.42]}>
        {Array.from({ length: 11 }).map((_, pIdx) => (
          <Box
            key={`fence-post-${pIdx}`}
            size={[0.09, 1.06, 0.09]}
            pos={[-6.0 + pIdx * 1.2, 0.53, 0]}
            color="#3E4652"
          />
        ))}
        <Box size={[12.4, 0.05, 0.05]} pos={[0, 0.94, 0]} color="#3E4652" />
        <Box size={[12.4, 0.05, 0.05]} pos={[0, 0.28, 0]} color="#3E4652" />
      </group>

      <ParkBenchProp pos={[-3.35, 0, -1.78]} rotY={0.04} seed={4446} />
      <VintageBicycleProp pos={[3.15, 0, -1.68]} rotY={-0.36} frameColor="#6A7E6E" hasFrontBasket={true} hasCrate={true} />
      <StreetLampProp pos={[-0.35, 0, -2.05]} rotY={0.2} height={4.2} lit={true} />

      <group position={[4.55, 0, -1.76]}>
        <Cyl r={0.22} h={1.08} pos={[0, 0.54, 0]} color="#9E5648" />
        <mesh position={[0, 1.08, 0]} castShadow>
          <sphereGeometry args={[0.22, 14, 10]} />
          <meshStandardMaterial color="#9E5648" roughness={0.85} />
        </mesh>
        <Box size={[0.24, 0.06, 0.06]} pos={[0, 0.86, 0.20]} color="#2E323A" />
      </group>

      <group position={[-4.85, 0, -1.72]}>
        <Cyl r={0.045} h={1.82} pos={[-0.46, 0.91, 0]} color="#584638" />
        <Cyl r={0.045} h={1.82} pos={[0.46, 0.91, 0]} color="#584638" />
        <Box size={[1.12, 0.10, 0.32]} pos={[0, 1.84, 0]} rot={[0.14, 0, 0]} color="#6E5440" />
        <Box size={[0.88, 0.68, 0.06]} pos={[0, 1.32, 0]} color="#7D624B" />
        {[0, 1, 2, 3].map((nIdx) => (
          <mesh
            key={`kiosk-note-${nIdx}`}
            position={[-0.26 + nIdx * 0.18, 1.34 + ((nIdx % 2) - 0.5) * 0.14, 0.036]}
            rotation={[0, 0, (nIdx - 1.5) * 0.06]}
            layers={LAYER_FX}
          >
            <planeGeometry args={[0.14, 0.19]} />
            <meshBasicMaterial color={nIdx % 2 === 0 ? "#F2EAD8" : "#D8C29C"} />
          </mesh>
        ))}
      </group>

      {Array.from({ length: 6 }).map((_, zIdx) => (
        <Box
          key={`zebra-${zIdx}`}
          size={[0.42, 0.012, 1.85]}
          pos={[5.2, -0.09, -5.2 + zIdx * 0.44]}
          color="#DCD6CA"
          shadow={false}
        />
      ))}
      {[-2.4, 1.4, 4.9].map((bx, bIdx) => (
        <group key={`bollard-${bIdx}`} position={[bx, 0, -2.52]}>
          <Cyl r={0.055} h={0.68} pos={[0, 0.34, 0]} color="#4A5260" />
          <Cyl r={0.058} h={0.06} pos={[0, 0.56, 0]} color="#D6B26A" />
        </group>
      ))}

      <ProceduralNPC lane={[[-14, 0, -3.65], [14, 0, -3.65]]} speed={0.78} seed={4447} isBlank={true} time={time} />
      <ProceduralNPC lane={[[14, 0, 2.35], [-14, 0, 2.35]]} speed={0.72} seed={4448} isBlank={true} time={time} />
      <AtmosphericParticles3D variant="autumn-leaves" count={38} span={[10.5, 4.0, 6.8]} center={[0, 2.0, -1.2]} time={time} seed={4408} />
    </group>
  );
};

export const SurrealStoppedCalendarClockworkHallSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      <mesh position={[0, 8.6, -20]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#465266" />
      </mesh>
      <mesh position={[0.4, 3.8, -19.5]} layers={LAYER_FX}>
        <circleGeometry args={[3.4, 28]} />
        <meshBasicMaterial color="#E6BE88" transparent opacity={0.26} />
      </mesh>

      <Box size={[22.0, 0.24, 18.0]} pos={[0, -0.12, -3.5]} color="#556072" />
      {Array.from({ length: 11 }).map((_, rIdx) => (
        <mesh
          key={`dial-ring-${rIdx}`}
          position={[0.2, 0.008, -1.8]}
          rotation={[-Math.PI / 2, 0, 0]}
          layers={LAYER_FX}
        >
          <ringGeometry args={[0.75 + rIdx * 0.48, 0.77 + rIdx * 0.48, 36]} />
          <meshBasicMaterial color="#D8C4A0" transparent opacity={0.16} />
        </mesh>
      ))}

      <SurrealClockworkGears pos={[0.25, 2.85, -5.2]} scale={1.18} time={time} tint="#C29A60" />

      <group position={[0.25, 2.85, -6.2]} rotation={[0.22, time * 0.12, 0.14]}>
        <mesh>
          <torusGeometry args={[2.65, 0.035, 10, 44]} />
          <meshStandardMaterial color="#8E7A5C" roughness={0.65} />
        </mesh>
      </group>

      <group position={[-0.72, 0, -0.12]}>
        <Box size={[1.65, 0.12, 1.56]} pos={[0, 0.06, 0]} color="#768090" />
        <Box size={[1.28, 0.12, 1.22]} pos={[0.16, 0.18, -0.16]} color="#8690A0" />
        <Cyl r={0.035} h={0.92} pos={[-0.52, 0.64, -0.52]} color="#525C6C" />
        <Cyl r={0.035} h={0.92} pos={[-0.52, 0.64, 0.36]} color="#525C6C" />
        <Box size={[0.06, 0.05, 0.96]} pos={[-0.52, 1.08, -0.08]} color="#687282" />
      </group>

      {[0, 1, 2, 3].map((pIdx) => {
        const floatY = 0.24 + pIdx * 0.09 + Math.sin(time * 1.4 + pIdx) * 0.035;
        return (
          <Box
            key={`broken-span-${pIdx}`}
            size={[0.32, 0.06, 0.68]}
            pos={[0.18 + pIdx * 0.44, floatY, -0.52 - pIdx * 0.28]}
            rot={[0.04 * (pIdx - 1), -0.32, 0.05 * ((pIdx % 2) * 2 - 1)]}
            color="#7E644C"
          />
        );
      })}

      <group position={[2.25, 0, -1.85]}>
        <Box size={[1.48, 0.36, 1.42]} pos={[0, 0.18, 0]} color="#6C7686" />
        <Box size={[1.18, 0.14, 1.12]} pos={[0, 0.42, 0]} color="#808A9A" />
        <ParkBenchProp pos={[0, 0.48, -0.12]} rotY={-0.48} seed={4451} />
      </group>

      {[-3.2, 3.4, -4.1, 4.3].map((hx, hIdx) => {
        const hz = hIdx < 2 ? -3.4 : -6.8;
        return (
          <group key={`hourglass-col-${hIdx}`} position={[hx, 0, hz]}>
            <Box size={[0.56, 0.22, 0.56]} pos={[0, 0.11, 0]} color="#5E6878" />
            <Cyl r={0.18} r2={0.05} h={1.15} pos={[0, 0.78, 0]} color="#8FA4BC" />
            <Cyl r={0.05} r2={0.18} h={1.15} pos={[0, 1.92, 0]} color="#8FA4BC" />
            <Box size={[0.56, 0.20, 0.56]} pos={[0, 2.58, 0]} color="#5E6878" />
            <mesh position={[0, 1.35, 0]} layers={LAYER_FX}>
              <sphereGeometry args={[0.14, 12, 10]} />
              <meshBasicMaterial color="#FFE2A8" transparent opacity={0.55} />
            </mesh>
          </group>
        );
      })}

      <SurrealFloatingFrames time={time} seed={4410} count={5} warmColor="#F4CA86" />
      {[-5.2, 5.4, -5.8, 6.0].map((cx, cIdx) => {
        const cz = cIdx < 2 ? -2.2 : -5.6;
        return (
          <group key={`hall-col-${cIdx}`} position={[cx, 0, cz]}>
            <Box size={[0.74, 0.28, 0.74]} pos={[0, 0.14, 0]} color="#5E6878" />
            <Cyl r={0.26} r2={0.29} h={4.4} pos={[0, 2.48, 0]} color="#6E788A" />
            <Box size={[0.82, 0.24, 0.82]} pos={[0, 4.78, 0]} color="#5E6878" />
          </group>
        );
      })}
      {[-1.55, 2.85].map((bx, bIdx) => (
        <group key={`hall-brazier-${bIdx}`} position={[bx, 0, -1.25 - bIdx * 1.15]}>
          <Cyl r={0.12} r2={0.18} h={0.86} pos={[0, 0.43, 0]} color="#5A4E44" />
          <Cyl r={0.24} r2={0.14} h={0.14} pos={[0, 0.92, 0]} color="#7D6852" />
          <mesh position={[0, 1.04, 0]} layers={LAYER_FX}>
            <sphereGeometry args={[0.09, 12, 10]} />
            <meshBasicMaterial color="#FFE5AA" />
          </mesh>
          <mesh position={[0, 1.04, 0]} layers={LAYER_FX}>
            <sphereGeometry args={[0.30, 12, 10]} />
            <meshBasicMaterial color="#FFD084" transparent opacity={0.22} depthWrite={false} />
          </mesh>
        </group>
      ))}
      <pointLight position={[0.2, 2.8, -1.8]} color="#FFD698" intensity={3.2} distance={8.5} decay={1.7} />
      <AtmosphericParticles3D variant="dust-motes" count={32} span={[9.2, 4.0, 7.0]} center={[0.2, 1.9, -2.2]} time={time} seed={4410} />
    </group>
  );
};

export const AfternoonOfficePantryForcedFineMaskSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      <Box size={[8.6, 0.16, 6.6]} pos={[0, -0.08, -0.5]} color="#868E9A" />
      {Array.from({ length: 14 }).map((_, idx) => (
        <Box
          key={`off-tile-${idx}`}
          size={[0.02, 0.008, 6.4]}
          pos={[-3.8 + idx * 0.58, 0.004, -0.5]}
          color="#6C7482"
          shadow={false}
        />
      ))}
      <Box size={[8.6, 3.8, 0.18]} pos={[0, 1.9, -3.15]} color="#A8B0BC" />
      <Box size={[0.18, 3.8, 6.6]} pos={[-4.15, 1.9, -0.5]} color="#9BA4B2" />
      <Box size={[0.18, 3.8, 6.6]} pos={[4.15, 1.9, -0.5]} color="#9BA4B2" />
      <RoomTrim w={8.2} d={6.2} h={3.72} backZ={-3.15} leftX={-4.15} color="#68707E" />

      <DetailedCityWindow
        pos={[0.45, 2.02, -3.04]}
        w={2.95}
        h={1.98}
        skyColor="#90A4BE"
        curtainColor="#768294"
        frameColor="#CFD6E0"
        isNight={false}
        sunMoonX={0.78}
        sunMoonY={0.58}
      />
      <WallACUnit pos={[-2.35, 3.22, -3.02]} />
      <WallPosterCluster pos={[2.75, 2.06, -3.04]} />
      <StuffedBookshelf pos={[3.45, 0, -2.15]} rotY={-Math.PI / 2} w={1.24} h={2.08} />

      <group position={[-2.15, 0, 0.92]}>
        <Box size={[0.10, 2.35, 1.15]} pos={[0, 1.175, 0]} color="#5E6878" />
        <mesh position={[0.06, 1.38, 0]} rotation={[0, Math.PI / 2, 0]} layers={LAYER_FX}>
          <planeGeometry args={[0.96, 1.24]} />
          <meshBasicMaterial color="#DCE8F4" transparent opacity={0.22} />
        </mesh>
      </group>

      <group position={[-2.75, 0, -1.65]}>
        <Box size={[1.42, 0.88, 0.58]} pos={[0, 0.44, 0]} color="#707A88" />
        <Box size={[1.48, 0.05, 0.62]} pos={[0, 0.90, 0]} color="#C8C2B8" />
        <Box size={[0.48, 0.30, 0.36]} pos={[-0.36, 1.07, -0.04]} color="#DCE0E6" />
        <Box size={[0.30, 0.20, 0.03]} pos={[-0.40, 1.07, 0.15]} color="#3C4654" />
        <Cyl r={0.09} r2={0.11} h={0.20} pos={[0.16, 1.02, 0.04]} color="#AEB6C2" />
        <DrinkMugProp pos={[0.44, 0.93, 0.08]} seed={4452} steam={true} time={time} />
      </group>
      <group position={[-1.72, 0, -2.55]}>
        <Box size={[0.38, 0.96, 0.38]} pos={[0, 0.48, 0]} color="#E6E4DE" />
        <Cyl r={0.15} h={0.42} pos={[0, 1.18, 0]} color="#88B4D8" />
      </group>

      <group position={[0.18, 0, -1.04]}>
        <Box size={[1.32, 0.05, 0.66]} pos={[0, 0.74, 0]} color="#B8A894" />
        {([-0.58, 0.58] as const).map((lx) =>
          ([-0.26, 0.26] as const).map((lz, zIdx) => (
            <Cyl key={`hd-leg-${lx}-${zIdx}`} r={0.022} h={0.72} pos={[lx, 0.36, lz]} color="#545E6C" />
          ))
        )}
        <Box size={[0.52, 0.32, 0.04]} pos={[-0.12, 0.98, 0.08]} color="#3A424E" />
        <Box size={[0.08, 0.14, 0.08]} pos={[-0.12, 0.81, 0.08]} color="#5C6472" />
        <mesh position={[-0.12, 0.98, 0.056]} rotation={[0, Math.PI, 0]} layers={LAYER_FX}>
          <planeGeometry args={[0.46, 0.26]} />
          <meshBasicMaterial color="#9EC0DF" transparent opacity={0.68} />
        </mesh>
        <DeskClutterPack pos={[0.24, 0.765, -0.04]} time={time} />
      </group>
      <group position={[0.18, 0, -1.52]}>
        <Box size={[0.48, 0.06, 0.46]} pos={[0, 0.45, 0]} color="#4B5868" />
        <Box size={[0.46, 0.46, 0.06]} pos={[0, 0.70, -0.21]} rot={[-0.08, 0, 0]} color="#4B5868" />
        <Cyl r={0.028} h={0.42} pos={[0, 0.21, 0]} color="#38404C" />
        <Box size={[0.52, 0.04, 0.08]} pos={[0, 0.03, 0]} color="#38404C" />
        <Box size={[0.08, 0.04, 0.52]} pos={[0, 0.03, 0]} color="#38404C" />
      </group>

      <group position={[-1.35, 0, -1.04]}>
        <Box size={[1.22, 0.05, 0.66]} pos={[0, 0.74, 0]} color="#B8A894" />
        {([-0.54, 0.54] as const).map((lx) =>
          ([-0.26, 0.26] as const).map((lz, zIdx) => (
            <Cyl key={`cd-leg-${lx}-${zIdx}`} r={0.022} h={0.72} pos={[lx, 0.36, lz]} color="#545E6C" />
          ))
        )}
        <Box size={[0.48, 0.30, 0.04]} pos={[0, 0.97, 0.08]} color="#3A424E" />
        <Box size={[0.08, 0.14, 0.08]} pos={[0, 0.81, 0.08]} color="#5C6472" />
        <DrinkMugProp pos={[0.36, 0.765, -0.08]} seed={4453} steam={false} time={time} />
      </group>
      <group position={[-1.35, 0, -1.52]}>
        <Box size={[0.48, 0.06, 0.46]} pos={[0, 0.45, 0]} color="#526072" />
        <Box size={[0.46, 0.46, 0.06]} pos={[0, 0.70, -0.21]} rot={[-0.08, 0, 0]} color="#526072" />
        <Cyl r={0.028} h={0.42} pos={[0, 0.21, 0]} color="#38404C" />
        <Box size={[0.52, 0.04, 0.08]} pos={[0, 0.03, 0]} color="#38404C" />
      </group>

      <group position={[2.15, 0, -2.42]}>
        <Box size={[0.72, 0.96, 0.54]} pos={[0, 0.48, 0]} color="#7D8796" />
        <Box size={[0.58, 0.32, 0.44]} pos={[0, 1.12, 0]} color="#DCE0E6" />
        <Box size={[0.34, 0.03, 0.26]} pos={[0, 1.29, 0.06]} color="#F6F4EE" />
      </group>

      <group position={[-2.75, 1.98, -2.84]}>
        <Box size={[1.38, 0.62, 0.34]} pos={[0, 0, 0]} color="#8A94A2" />
        <Box size={[0.64, 0.56, 0.04]} pos={[-0.34, 0, 0.18]} color="#9BA4B2" />
        <Box size={[0.64, 0.56, 0.04]} pos={[0.34, 0, 0.18]} color="#9BA4B2" />
        <Cyl r={0.012} h={0.14} pos={[-0.06, -0.04, 0.21]} color="#545E6C" />
        <Cyl r={0.012} h={0.14} pos={[0.06, -0.04, 0.21]} color="#545E6C" />
      </group>

      <group position={[-3.98, 1.78, -0.62]} rotation={[0, Math.PI / 2, 0]}>
        <Box size={[1.56, 0.98, 0.05]} pos={[0, 0, 0]} color="#6E7886" />
        <mesh position={[0, 0, 0.03]} layers={LAYER_FX}>
          <planeGeometry args={[1.44, 0.86]} />
          <meshBasicMaterial color="#F2F4F7" />
        </mesh>
        {[0, 1, 2, 3, 4].map((sIdx) => (
          <mesh
            key={`wb-note-${sIdx}`}
            position={[-0.48 + sIdx * 0.24, 0.16 - (sIdx % 2) * 0.22, 0.034]}
            layers={LAYER_FX}
          >
            <planeGeometry args={[0.16, 0.16]} />
            <meshBasicMaterial color={sIdx % 2 === 0 ? "#F6DC86" : "#A6CBE4"} />
          </mesh>
        ))}
      </group>

      <group position={[0.62, 0, -1.02]}>
        <Box size={[0.36, 0.54, 0.48]} pos={[0, 0.27, 0]} color="#687282" />
        {[0.12, 0.28, 0.44].map((dy, dIdx) => (
          <Box key={`ped-dr-${dIdx}`} size={[0.32, 0.13, 0.03]} pos={[0, dy, 0.25]} color="#7D8796" />
        ))}
      </group>

      <group position={[-0.92, 0, -1.02]}>
        <Box size={[0.36, 0.54, 0.48]} pos={[0, 0.27, 0]} color="#687282" />
        {[0.12, 0.28, 0.44].map((dy, dIdx) => (
          <Box key={`cped-dr-${dIdx}`} size={[0.32, 0.13, 0.03]} pos={[0, dy, 0.25]} color="#7D8796" />
        ))}
      </group>

      <group position={[-1.35, 2.74, -3.04]}>
        <Cyl r={0.20} h={0.04} pos={[0, 0, 0]} rot={[Math.PI / 2, 0, 0]} color="#4E5866" />
        <mesh position={[0, 0, 0.025]} layers={LAYER_FX}>
          <circleGeometry args={[0.17, 20]} />
          <meshBasicMaterial color="#F4F2EC" />
        </mesh>
        <Box size={[0.014, 0.11, 0.01]} pos={[0, 0.04, 0.03]} color="#2A303A" shadow={false} />
        <Box size={[0.09, 0.014, 0.01]} pos={[0.035, 0, 0.03]} color="#2A303A" shadow={false} />
      </group>

      {[-1.2, 1.2].map((fx, fIdx) => (
        <group key={`ceil-baffle-${fIdx}`} position={[fx, 3.68, -1.05]}>
          <Box size={[1.64, 0.08, 0.50]} pos={[0, 0.04, 0]} color="#6E7886" />
          <mesh rotation={[Math.PI / 2, 0, 0]} layers={LAYER_FX}>
            <planeGeometry args={[1.55, 0.42]} />
            <meshBasicMaterial color="#F4F6FA" transparent opacity={0.82} />
          </mesh>
        </group>
      ))}
      <ProceduralNPC lane={[[-14, 0, -2.25], [14, 0, -2.25]]} speed={0.74} seed={4454} isBlank={true} time={time} />
    </group>
  );
};
