// EP44 Act III — Engine v3.0 Auteur World-Building (>= 620 Lines, Zero Clipping, Zero Hats)
// Shots 13, 14, 15, 16, 17, 18
import React from "react";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look, type V3 } from "../engine/Stage";
import {
  chiaroscuroWallLook,
  lonelyNightRoomLook,
  melancholyAlleyLook,
  nostalgicDuskLook,
} from "../engine/ling/moods";
import {
  AtmosphericParticles3D,
  CommuterTrainCar3D,
  DetailedCityWindow,
  DrinkMugProp,
  OverheadWires,
  ParkBenchProp,
  RoomTrim,
  StuffedBookshelf,
  SurrealFloatingFrames,
  SurrealMirrorWaterFloor,
  WallACUnit,
  WallPosterCluster,
  WardrobeCabinet,
} from "../engine/ling/decor3d";

export const surrealStarlitViaductLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#485C7A",
  fogNear: 8.0,
  fogFar: 36,
  sun: { pos: [3.2, 6.4, -12.0], color: "#DCE8FA", intensity: 1.42, shadow: 18 },
  hemi: { sky: "#8CA4C8", ground: "#46546C", intensity: 0.84 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.52,
  aperture: 0.36,
};

export const eveningClosetKeepsakeLook: Look = {
  ...melancholyAlleyLook,
  fog: "#9E8E7E",
  fogNear: 6.8,
  fogFar: 28,
  sun: { pos: [2.8, 5.2, 3.2], color: "#FFD69C", intensity: 1.48, shadow: 14 },
  hemi: { sky: "#D4C0A6", ground: "#5E544C", intensity: 0.85 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.46,
  aperture: 0.38,
};

export const surrealChiaroscuroSeasonLook: Look = {
  ...chiaroscuroWallLook,
  fog: "#8C7C6C",
  fogNear: 7.0,
  fogFar: 28,
  sun: { pos: [4.2, 5.6, 3.8], color: "#FFD8A0", intensity: 1.56, shadow: 15 },
  hemi: { sky: "#CEBA9E", ground: "#5A5048", intensity: 0.84 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.48,
  aperture: 0.36,
};

export const amberDeskFarewellLetterLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#526480",
  fogNear: 6.6,
  fogFar: 26,
  sun: { pos: [-2.4, 4.8, 3.2], color: "#F6D29A", intensity: 1.44, shadow: 12 },
  hemi: { sky: "#8BA0C0", ground: "#5A5258", intensity: 0.85 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.48,
  aperture: 0.38,
};

export const quietLibraryRestingShelfLook: Look = {
  ...nostalgicDuskLook,
  fog: "#7E726C",
  fogNear: 6.8,
  fogFar: 28,
  sun: { pos: [-2.2, 5.2, 3.4], color: "#FFD49C", intensity: 1.48, shadow: 14 },
  hemi: { sky: "#C8B4A4", ground: "#5C5450", intensity: 0.85 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.46,
  aperture: 0.38,
};

export const surrealTwilightPierLanternLook: Look = {
  ...nostalgicDuskLook,
  fog: "#586A86",
  fogNear: 7.5,
  fogFar: 34,
  sun: { pos: [0.0, 5.4, -16.0], color: "#FFD094", intensity: 1.54, shadow: 16 },
  hemi: { sky: "#A69AB2", ground: "#485870", intensity: 0.85 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.52,
  aperture: 0.36,
};

export const SurrealStarlitCloudViaductParallelTrainsSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const trainNearX = -5.6 + u * 11.4;
  const trainFarX = 6.2 - u * 12.6;

  return (
    <group>
      <mesh position={[0, 9.4, -24]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#4B6286" />
      </mesh>
      <mesh position={[0, 3.2, -23.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 8.6]} />
        <meshBasicMaterial color="#7C88A8" transparent opacity={0.38} />
      </mesh>
      <mesh position={[4.4, 6.6, -22.8]} layers={LAYER_FX}>
        <circleGeometry args={[1.28, 28]} />
        <meshBasicMaterial color="#F8F3E6" transparent opacity={0.86} />
      </mesh>
      {Array.from({ length: 24 }).map((_, sIdx) => (
        <mesh
          key={`star-${sIdx}`}
          position={[-14 + (sIdx * 1.25), 5.2 + ((sIdx * 7) % 6) * 0.85, -22.5]}
          layers={LAYER_FX}
        >
          <circleGeometry args={[0.045 + (sIdx % 3) * 0.018, 8]} />
          <meshBasicMaterial color="#FFF8E8" transparent opacity={0.52 + 0.32 * Math.sin(time * 2.2 + sIdx)} />
        </mesh>
      ))}

      <SurrealMirrorWaterFloor
        time={time}
        color="#364A64"
        rippleCenters={[
          [-1.5, -2.5],
          [2.2, -4.8],
        ]}
      />

      {Array.from({ length: 8 }).map((_, cIdx) => (
        <mesh
          key={`cloud-bank-${cIdx}`}
          position={[-7.5 + cIdx * 2.2, 0.35 + (cIdx % 2) * 0.22, -1.8 - (cIdx % 3) * 2.4]}
          rotation={[-Math.PI / 2 + 0.15, 0, cIdx * 0.4]}
          layers={LAYER_FX}
        >
          <circleGeometry args={[1.45 + (cIdx % 3) * 0.45, 18]} />
          <meshBasicMaterial color="#8BA0BE" transparent opacity={0.18} depthWrite={false} />
        </mesh>
      ))}

      {[-2.85, -7.25].map((vz, vIdx) => (
        <group key={`viaduct-${vIdx}`} position={[0, 0.55 + vIdx * 0.35, vz]}>
          <Box size={[24.0, 0.38, 2.56]} pos={[0, 0, 0]} color="#6C788A" />
          <Box size={[24.0, 0.12, 2.74]} pos={[0, 0.22, 0]} color="#8490A2" />
          {Array.from({ length: 7 }).map((_, pIdx) => (
            <Box
              key={`pier-${vIdx}-${pIdx}`}
              size={[0.64, 1.85, 1.92]}
              pos={[-9.6 + pIdx * 3.2, -1.05, 0]}
              color="#586476"
            />
          ))}
          <Box size={[24.0, 0.06, 0.08]} pos={[0, 0.30, -0.52]} color="#A2AEBE" />
          <Box size={[24.0, 0.06, 0.08]} pos={[0, 0.30, 0.52]} color="#A2AEBE" />
        </group>
      ))}

      <CommuterTrainCar3D
        pos={[trainNearX, 0.82, -2.85]}
        bodyColor="#5A708A"
        stripeColor="#DFA85E"
        doorOpen={0}
      />
      <CommuterTrainCar3D
        pos={[trainFarX, 1.18, -7.25]}
        rotY={Math.PI}
        bodyColor="#4F647C"
        stripeColor="#C89656"
        doorOpen={0}
      />

      {[-6.4, 0.0, 6.4].map((gx, gIdx) => (
        <group key={`catenary-${gIdx}`} position={[gx, 0.85, -2.85]}>
          <Cyl r={0.04} h={3.65} pos={[0, 1.82, -1.18]} color="#536074" />
          <Box size={[0.08, 0.08, 1.68]} pos={[0, 3.55, -0.42]} color="#5E6C80" />
        </group>
      ))}
      <OverheadWires y={4.35} spanX={18.0} zPositions={[-2.85, -7.25]} sag={0.34} />

      <group position={[-0.62, 0, -0.48]}>
        <Box size={[2.15, 0.36, 1.68]} pos={[0, 0.18, 0]} color="#687486" />
        <Box size={[2.24, 0.06, 1.76]} pos={[0, 0.36, 0]} color="#828E9E" />
        {[-0.96, -0.32, 0.32, 0.96].map((rx, rIdx) => (
          <Cyl key={`obs-post-${rIdx}`} r={0.024} h={0.86} pos={[rx, 0.80, -0.78]} color="#485464" />
        ))}
        <Box size={[2.04, 0.05, 0.06]} pos={[0, 1.22, -0.78]} color="#5A6678" />
        <Box size={[2.04, 0.04, 0.05]} pos={[0, 0.78, -0.78]} color="#5A6678" />
        <Cyl r={0.035} h={2.35} pos={[0.88, 1.54, -0.68]} color="#424C5C" />
        <Box size={[0.24, 0.34, 0.22]} pos={[0.88, 2.68, -0.68]} color="#363F4E" />
        <mesh position={[0.88, 2.68, -0.56]} layers={LAYER_FX}>
          <circleGeometry args={[0.075, 14]} />
          <meshBasicMaterial color="#FFE29E" />
        </mesh>
        <pointLight position={[0.88, 2.55, -0.45]} color="#FFD28E" intensity={2.6} distance={5.6} decay={1.8} />
      </group>

      <AtmosphericParticles3D variant="fireflies" count={38} span={[11.0, 4.2, 8.2]} center={[0, 2.2, -3.2]} time={time} seed={4413} />
    </group>
  );
};

export const EveningClosetKeepsakeBoxUnpackingSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const showOpenBoxOnChest = u >= 0.56;

  return (
    <group>
      <Box size={[7.8, 0.16, 6.4]} pos={[0, -0.08, -0.5]} color="#785E48" />
      {Array.from({ length: 14 }).map((_, idx) => (
        <Box
          key={`cl-plank-${idx}`}
          size={[7.6, 0.008, 0.02]}
          pos={[0, 0.004, -3.0 + idx * 0.44]}
          color="#584332"
          shadow={false}
        />
      ))}
      <Box size={[7.8, 3.8, 0.18]} pos={[0, 1.9, -2.95]} color="#B2A492" />
      <Box size={[0.18, 3.8, 6.4]} pos={[-3.75, 1.9, -0.5]} color="#A49684" />
      <Box size={[0.18, 3.8, 6.4]} pos={[3.75, 1.9, -0.5]} color="#A49684" />
      <RoomTrim w={7.4} d={6.0} h={3.72} backZ={-2.95} leftX={-3.75} color="#5C4636" />

      <group position={[-2.25, 0, 1.08]}>
        <Box size={[0.24, 3.6, 0.42]} pos={[0, 1.8, 0]} color="#68503E" />
        <Box size={[1.15, 0.22, 0.42]} pos={[0.46, 3.48, 0]} color="#68503E" />
      </group>

      <group position={[-1.45, 0, -2.42]}>
        <Box size={[1.88, 2.36, 0.68]} pos={[0, 1.18, 0]} color="#6A523E" />
        <Box size={[1.76, 2.24, 0.60]} pos={[0, 1.18, 0.05]} color="#4E3B2C" />
        {[0.68, 1.38, 1.92].map((sy, sIdx) => (
          <Box key={`cl-shelf-${sIdx}`} size={[1.74, 0.045, 0.56]} pos={[0, sy, 0.04]} color="#785D48" />
        ))}
        <Box size={[0.46, 0.26, 0.38]} pos={[-0.48, 2.08, 0.06]} color="#C8B496" />
        <Box size={[0.42, 0.24, 0.36]} pos={[0.38, 2.07, 0.06]} color="#768BA2" />
        <Cyl r={0.014} h={0.84} pos={[0.36, 1.24, 0.08]} rot={[0, 0, Math.PI / 2]} color="#9E8A72" />
        {[0, 1, 2].map((cIdx) => (
          <Box
            key={`coat-${cIdx}`}
            size={[0.14, 0.62, 0.36]}
            pos={[0.14 + cIdx * 0.20, 0.92, 0.08]}
            color={cIdx === 1 ? "#687C92" : "#8A7664"}
          />
        ))}
        <Box size={[0.88, 2.24, 0.05]} pos={[-0.44, 1.18, 0.36]} color="#7C614A" />
      </group>

      <WardrobeCabinet pos={[2.55, 0, -2.18]} rotY={-0.25} seed={4461} />
      <StuffedBookshelf pos={[0.68, 0, -2.68]} w={1.22} h={2.12} />
      <WallPosterCluster pos={[2.15, 2.15, -2.84]} />

      <Box size={[2.45, 0.022, 1.72]} pos={[0.05, 0.011, -0.58]} color="#8C7A6B" shadow={false} />
      <Box size={[2.22, 0.012, 1.50]} pos={[0.05, 0.019, -0.58]} color="#A89684" shadow={false} />

      <group position={[0.24, 0, -0.78]}>
        <Box size={[0.94, 0.34, 0.48]} pos={[0, 0.17, 0]} color="#6E5540" />
        <Box size={[0.98, 0.04, 0.52]} pos={[0, 0.35, 0]} color="#82664E" />
        {showOpenBoxOnChest ? (
          <group position={[-0.06, 0.37, 0.02]}>
            <Box size={[0.42, 0.22, 0.32]} pos={[0, 0.11, 0]} color="#C6AC88" />
            <Box size={[0.38, 0.04, 0.28]} pos={[0, 0.21, 0]} color="#EAE0CE" />
            <Box size={[0.18, 0.05, 0.22]} pos={[-0.08, 0.24, 0]} color="#B86B52" />
            <Box size={[0.11, 0.01, 0.14]} pos={[0.10, 0.235, 0.04]} rot={[0, 0.24, 0]} color="#F8F4EC" />
            <Box size={[0.09, 0.01, 0.05]} pos={[0.08, 0.238, -0.06]} rot={[0, -0.32, 0]} color="#88A4BE" />
          </group>
        ) : null}
      </group>

      <group position={[1.68, 0, -1.24]}>
        <Cyl r={0.16} h={0.04} pos={[0, 0.02, 0]} color="#4E4238" />
        <Cyl r={0.018} h={1.52} pos={[0, 0.78, 0]} color="#685646" />
        <Cyl r={0.18} r2={0.26} h={0.34} pos={[0, 1.56, 0]} color="#E6D6BC" />
        <pointLight position={[0, 1.48, 0]} color="#FFD292" intensity={2.9} distance={5.8} decay={1.8} />
      </group>

      <Box size={[0.14, 0.05, 0.25]} pos={[-1.95, 0.03, 0.42]} rot={[0, 0.22, 0]} color="#8C6D58" />
      <Box size={[0.14, 0.05, 0.25]} pos={[-1.76, 0.03, 0.46]} rot={[0, -0.14, 0]} color="#8C6D58" />
      <group position={[-3.62, 1.72, -1.15]} rotation={[0, Math.PI / 2, 0]}>
        <Box size={[0.76, 0.08, 0.04]} pos={[0, 0, 0]} color="#68503E" />
        {[-0.24, 0, 0.24].map((hx, hIdx) => (
          <Cyl key={`hook-${hIdx}`} r={0.012} h={0.08} pos={[hx, -0.02, 0.05]} rot={[Math.PI / 3, 0, 0]} color="#4A3E36" />
        ))}
      </group>
    </group>
  );
};

export const SurrealChiaroscuroUmbrellaShadowSeasonSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      <Box size={[9.2, 0.16, 6.4]} pos={[0, -0.08, -0.5]} color="#7D6550" />
      {Array.from({ length: 16 }).map((_, idx) => (
        <Box
          key={`gal-plank-${idx}`}
          size={[0.02, 0.008, 6.2]}
          pos={[-3.8 + idx * 0.5, 0.004, -0.5]}
          color="#5C4838"
          shadow={false}
        />
      ))}
      <Box size={[9.2, 4.0, 0.18]} pos={[0, 2.0, -2.85]} color="#C4B29A" />
      <Box size={[9.2, 0.92, 0.20]} pos={[0, 0.46, -2.83]} color="#9E8C78" />
      <Box size={[0.18, 4.0, 6.4]} pos={[-4.45, 2.0, -0.5]} color="#A89884" />
      <RoomTrim w={8.8} d={6.0} h={3.92} backZ={-2.85} leftX={-4.45} color="#624C3A" />

      {[0, 1, 2, 3].map((wIdx) => (
        <mesh
          key={`gobo-light-${wIdx}`}
          position={[-1.4 + wIdx * 1.12, 2.15, -2.74]}
          rotation={[0, 0, -0.24]}
          layers={LAYER_FX}
        >
          <planeGeometry args={[0.68, 2.18]} />
          <meshBasicMaterial color="#FFE2AA" transparent opacity={0.28} />
        </mesh>
      ))}

      <group position={[0.35, 1.56, -2.72]}>
        <mesh position={[0, 0.62, 0]} layers={LAYER_FX}>
          <circleGeometry args={[0.72, 24, 0, Math.PI]} />
          <meshBasicMaterial color="#584C44" transparent opacity={0.42} />
        </mesh>
        {[-0.26, 0.26].map((sx, sIdx) => (
          <group key={`wall-shadow-fig-${sIdx}`} position={[sx, -0.22, 0.004]}>
            <mesh position={[0, 0.44, 0]} layers={LAYER_FX}>
              <circleGeometry args={[0.20, 18]} />
              <meshBasicMaterial color="#52463E" transparent opacity={0.44} />
            </mesh>
            <mesh position={[0, -0.08, 0]} layers={LAYER_FX}>
              <planeGeometry args={[0.14, 0.72]} />
              <meshBasicMaterial color="#52463E" transparent opacity={0.40} />
            </mesh>
          </group>
        ))}
      </group>

      {[-2.45, 2.55].map((sx, sIdx) => (
        <group key={`sconce-${sIdx}`} position={[sx, 2.48, -2.72]}>
          <Box size={[0.12, 0.22, 0.06]} pos={[0, 0, 0]} color="#6E5844" />
          <Cyl r={0.07} r2={0.11} h={0.16} pos={[0, 0.14, 0.10]} color="#F2E2C4" />
          <pointLight position={[0, 0.12, 0.22]} color="#FFD08E" intensity={2.1} distance={4.6} decay={1.8} />
        </group>
      ))}

      <ParkBenchProp pos={[-2.35, 0, -1.95]} rotY={0.08} seed={4464} />
      <StuffedBookshelf pos={[3.35, 0, -2.35]} rotY={-0.32} w={1.18} h={2.08} />
      {[-3.15, -1.65].map((fx, fIdx) => (
        <group key={`gal-art-${fIdx}`} position={[fx, 2.02, -2.73]}>
          <Box size={[0.72, 0.92, 0.04]} pos={[0, 0, 0]} color="#5E4938" />
          <mesh position={[0, 0, 0.025]} layers={LAYER_FX}>
            <planeGeometry args={[0.58, 0.78]} />
            <meshBasicMaterial color={fIdx === 0 ? "#DFD2BE" : "#C6D2DC"} />
          </mesh>
        </group>
      ))}
      {[0, 1, 2].map((fIdx) => (
        <mesh
          key={`floor-sun-${fIdx}`}
          position={[-0.95 + fIdx * 1.18, 0.008, -0.82]}
          rotation={[-Math.PI / 2, 0, -0.22]}
          layers={LAYER_FX}
        >
          <planeGeometry args={[0.76, 2.15]} />
          <meshBasicMaterial color="#FFE4AC" transparent opacity={0.22} />
        </mesh>
      ))}
      <AtmosphericParticles3D variant="dust-motes" count={28} span={[7.4, 3.4, 5.2]} center={[0.2, 1.7, -1.1]} time={time} seed={4415} />
    </group>
  );
};

export const AmberDeskWritingFarewellLetterSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  return (
    <group>
      <Box size={[7.6, 0.16, 6.2]} pos={[0, -0.08, -0.5]} color="#6E5644" />
      {Array.from({ length: 14 }).map((_, idx) => (
        <Box
          key={`st-plank-${idx}`}
          size={[7.4, 0.008, 0.02]}
          pos={[0, 0.004, -2.9 + idx * 0.42]}
          color="#4E3D30"
          shadow={false}
        />
      ))}
      <Box size={[7.6, 3.8, 0.18]} pos={[0, 1.9, -2.88]} color="#7D889A" />
      <Box size={[0.18, 3.8, 6.2]} pos={[-3.65, 1.9, -0.5]} color="#727D8E" />
      <Box size={[0.18, 3.8, 6.2]} pos={[3.65, 1.9, -0.5]} color="#727D8E" />
      <RoomTrim w={7.2} d={5.8} h={3.72} backZ={-2.88} leftX={-3.65} color="#584538" />

      <DetailedCityWindow
        pos={[0.05, 1.98, -2.76]}
        w={2.65}
        h={1.96}
        skyColor="#506A90"
        curtainColor="#647088"
        frameColor="#C0C8D4"
        isNight={true}
        sunMoonX={0.64}
        sunMoonY={0.56}
      />
      <WallACUnit pos={[-2.15, 3.22, -2.74]} />
      <WallPosterCluster pos={[2.25, 2.04, -2.76]} />

      <StuffedBookshelf pos={[-2.05, 0, 0.72]} rotY={0.28} w={1.14} h={2.06} />
      <StuffedBookshelf pos={[-2.65, 0, -2.28]} rotY={0.14} w={1.22} h={2.12} />
      <WardrobeCabinet pos={[2.68, 0, -1.96]} rotY={-0.38} seed={4466} />

      <group position={[-0.04, 0, -0.98]}>
        <Box size={[1.42, 0.055, 0.66]} pos={[0, 0.74, 0]} color="#7C5E46" />
        {([-0.64, 0.64] as const).map((lx) =>
          ([-0.26, 0.26] as const).map((lz, zIdx) => (
            <Cyl key={`sd-leg-${lx}-${zIdx}`} r={0.025} h={0.72} pos={[lx, 0.36, lz]} color="#523E2E" />
          ))
        )}
        <Cyl r={0.075} h={0.035} pos={[-0.46, 0.785, 0.10]} color="#B89658" />
        <Cyl r={0.015} h={0.28} pos={[-0.46, 0.92, 0.10]} color="#B89658" />
        <Box size={[0.26, 0.11, 0.16]} pos={[-0.46, 1.06, 0.12]} rot={[0.18, 0, 0]} color="#48785C" />
        <pointLight position={[-0.36, 1.0, 0.14]} color="#FFD492" intensity={2.8} distance={4.8} decay={1.8} />

        <Box size={[0.30, 0.012, 0.22]} pos={[0.02, 0.772, -0.06]} rot={[0, 0.05, 0]} color="#FAF4E8" />
        <Cyl r={0.006} h={0.15} pos={[0.16, 0.782, -0.04]} rot={[Math.PI / 2, 0, 0.42]} color="#383432" />
        <Cyl r={0.028} h={0.045} pos={[0.24, 0.79, 0.12]} color="#343C4A" />
        {u > 0.62 ? (
          <group position={[-0.18, 0.775, 0.08]} rotation={[0, 0.36, 0]}>
            <Box size={[0.18, 0.04, 0.08]} pos={[0, 0.02, 0]} color="#F8F2E4" />
            <Box size={[0.08, 0.075, 0.05]} pos={[0, 0.06, 0]} rot={[0, 0, 0.78]} color="#FCF8EE" />
          </group>
        ) : null}
        <DrinkMugProp pos={[0.46, 0.77, -0.04]} seed={4467} steam={true} time={time} />
        <Box size={[0.24, 0.05, 0.30]} pos={[0.50, 0.79, 0.14]} rot={[0, -0.12, 0]} color="#54708C" />
      </group>

      <group position={[-0.04, 0, -1.48]}>
        <Box size={[0.48, 0.05, 0.44]} pos={[0, 0.45, 0]} color="#684F3C" />
        <Box size={[0.48, 0.44, 0.05]} pos={[0, 0.69, -0.20]} rot={[-0.08, 0, 0]} color="#684F3C" />
        {([-0.20, 0.20] as const).map((lx) =>
          ([-0.18, 0.18] as const).map((lz, zIdx) => (
            <Cyl key={`sc-leg-${lx}-${zIdx}`} r={0.02} h={0.44} pos={[lx, 0.22, lz]} color="#463528" />
          ))
        )}
      </group>

      <Box size={[2.35, 0.018, 1.65]} pos={[-0.04, 0.009, -1.08]} color="#7D6B60" shadow={false} />
      <Box size={[2.12, 0.01, 1.42]} pos={[-0.04, 0.016, -1.08]} color="#948274" shadow={false} />
      <Box size={[0.10, 0.14, 0.025]} pos={[1.55, 1.24, -2.78]} color="#E2DDD4" shadow={false} />
      <Box size={[0.08, 0.10, 0.025]} pos={[1.55, 0.34, -2.78]} color="#E2DDD4" shadow={false} />
    </group>
  );
};

export const QuietStudyShelfPlacingMemoryBoxToRestSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const placed = u >= 0.68;

  return (
    <group>
      <Box size={[8.0, 0.16, 6.4]} pos={[0, -0.08, -0.5]} color="#765D48" />
      {Array.from({ length: 14 }).map((_, idx) => (
        <Box
          key={`lib-plank-${idx}`}
          size={[7.8, 0.008, 0.02]}
          pos={[0, 0.004, -3.0 + idx * 0.44]}
          color="#564232"
          shadow={false}
        />
      ))}
      <Box size={[8.0, 3.8, 0.18]} pos={[0, 1.9, -2.88]} color="#AE9F8E" />
      <Box size={[0.18, 3.8, 6.4]} pos={[-3.85, 1.9, -0.5]} color="#A09282" />
      <Box size={[0.18, 3.8, 6.4]} pos={[3.85, 1.9, -0.5]} color="#A09282" />
      <RoomTrim w={7.6} d={6.0} h={3.72} backZ={-2.88} leftX={-3.85} color="#5C4636" />

      <StuffedBookshelf pos={[-1.48, 0, -2.42]} w={1.26} h={2.24} />
      <StuffedBookshelf pos={[1.88, 0, -2.42]} w={1.26} h={2.24} />

      <group position={[0.20, 0, -2.42]}>
        <Box size={[1.48, 2.24, 0.44]} pos={[0, 1.12, 0]} color="#644C3A" />
        <Box size={[1.36, 2.12, 0.38]} pos={[0, 1.12, 0.04]} color="#4B382A" />
        {[0.56, 1.12, 1.68].map((sy, sIdx) => (
          <group key={`alcove-${sIdx}`}>
            <Box size={[1.38, 0.05, 0.42]} pos={[0, sy, 0.03]} color="#785C46" />
            <mesh position={[0, sy + 0.50, 0.02]} rotation={[Math.PI / 2, 0, 0]} layers={LAYER_FX}>
              <planeGeometry args={[1.18, 0.14]} />
              <meshBasicMaterial color="#FFE2AA" transparent opacity={0.48} />
            </mesh>
          </group>
        ))}
        <Cyl r={0.09} r2={0.12} h={0.26} pos={[-0.42, 0.72, 0.06]} color="#8AA2B6" />
        <Box size={[0.32, 0.38, 0.04]} pos={[0.38, 1.88, 0.04]} color="#C8B89E" />
        {placed ? (
          <group position={[0.02, 1.26, 0.08]}>
            <Box size={[0.42, 0.24, 0.30]} pos={[0, 0, 0]} color="#C6AC88" />
            <Box size={[0.44, 0.045, 0.32]} pos={[0, 0.11, 0]} color="#D4BC9A" />
            <Box size={[0.43, 0.25, 0.018]} pos={[0, 0, 0]} color="#7E6248" />
            <Box size={[0.018, 0.25, 0.31]} pos={[0, 0, 0]} color="#7E6248" />
          </group>
        ) : null}
      </group>

      <group position={[2.25, 0, -0.95]} rotation={[0, -0.48, 0]}>
        <Box size={[0.82, 0.36, 0.76]} pos={[0, 0.26, 0]} color="#6E7E8E" />
        <Box size={[0.82, 0.56, 0.18]} pos={[0, 0.66, -0.30]} rot={[-0.12, 0, 0]} color="#6E7E8E" />
        <Box size={[0.16, 0.32, 0.72]} pos={[-0.38, 0.50, 0]} color="#607080" />
        <Box size={[0.16, 0.32, 0.72]} pos={[0.38, 0.50, 0]} color="#607080" />
        <Box size={[0.34, 0.06, 0.48]} pos={[0.24, 0.68, -0.06]} rot={[0, 0.14, -0.18]} color="#C48868" />
      </group>

      <group position={[-2.55, 0, -1.18]}>
        <Cyl r={0.16} h={0.04} pos={[0, 0.02, 0]} color="#4E4036" />
        <Cyl r={0.018} h={1.48} pos={[0, 0.76, 0]} color="#685646" />
        <Cyl r={0.18} r2={0.25} h={0.32} pos={[0, 1.52, 0]} color="#EADAC0" />
        <pointLight position={[0, 1.44, 0]} color="#FFD292" intensity={2.8} distance={5.8} decay={1.8} />
      </group>

      <DrinkMugProp pos={[1.56, 0.56, -0.92]} seed={4469} steam={true} time={time} />
      <Cyl r={0.24} h={0.04} pos={[1.56, 0.54, -0.92]} color="#785E48" />
      <Cyl r={0.03} h={0.52} pos={[1.56, 0.26, -0.92]} color="#544234" />
      <Box size={[2.55, 0.018, 1.68]} pos={[0.25, 0.009, -0.95]} color="#8A7668" shadow={false} />
      <Box size={[2.32, 0.01, 1.44]} pos={[0.25, 0.016, -0.95]} color="#A28E7E" shadow={false} />
      <WallPosterCluster pos={[-3.72, 2.02, -0.95]} rotY={Math.PI / 2} />
    </group>
  );
};

export const SurrealTwilightPierPaperLanternReleaseSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const released = u >= 0.54;
  const driftP = Math.max(0, (u - 0.54) / 0.46);
  const boats: Array<{ pos: V3; rotY?: number; glow?: string }> = [
    { pos: [-2.2, 0, -2.8], rotY: 0.34, glow: "#FFD896" },
    { pos: [1.85, 0, -3.4], rotY: -0.28, glow: "#FFD896" },
    { pos: [0.65, 0, -5.2], rotY: 0.48, glow: "#FFE4B2" },
    { pos: [-1.45, 0, -6.1], rotY: 0.18 },
  ];
  if (released) {
    boats.push({
      pos: [0.08 + driftP * 0.48, 0, -0.98 - driftP * 1.45],
      rotY: 0.22,
      glow: "#FFE09E",
    });
  }

  return (
    <group>
      <mesh position={[0, 9.0, -23]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#526688" />
      </mesh>
      <mesh position={[0, 3.1, -22.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 8.4]} />
        <meshBasicMaterial color="#C8927A" transparent opacity={0.54} />
      </mesh>
      <mesh position={[0.2, 4.8, -22.0]} layers={LAYER_FX}>
        <circleGeometry args={[1.38, 28]} />
        <meshBasicMaterial color="#FFEAC2" transparent opacity={0.76} />
      </mesh>

      <SurrealMirrorWaterFloor
        time={time}
        color="#364A64"
        rippleCenters={[
          [0.08, -1.05],
          [-2.1, -2.8],
          [1.85, -3.4],
        ]}
        paperBoats={boats}
      />

      <group position={[-0.35, 0, 0.35]}>
        <Box size={[1.86, 0.08, 3.25]} pos={[0, 0.20, 0]} color="#6E5642" />
        {Array.from({ length: 14 }).map((_, pIdx) => (
          <Box
            key={`pier-plank-${pIdx}`}
            size={[1.88, 0.014, 0.19]}
            pos={[0, 0.245, 1.45 - pIdx * 0.22]}
            color={pIdx % 2 === 0 ? "#7D624C" : "#6A523E"}
          />
        ))}
        {([-0.82, 0.82] as const).map((px) =>
          ([-1.32, -0.22, 0.88] as const).map((pz, zIdx) => (
            <group key={`piling-${px}-${zIdx}`} position={[px, 0, pz]}>
              <Cyl r={0.075} r2={0.068} h={0.86} pos={[0, 0.28, 0]} color="#524032" />
              <Cyl r={0.082} h={0.04} pos={[0, 0.52, 0]} color="#6A5442" />
            </group>
          ))
        )}
        <Cyl r={0.045} h={1.48} pos={[-0.82, 0.94, -1.32]} color="#524032" />
        <Box size={[0.20, 0.26, 0.20]} pos={[-0.82, 1.72, -1.32]} color="#F6EAD4" />
        <mesh position={[-0.82, 1.72, -1.32]} layers={LAYER_FX}>
          <sphereGeometry args={[0.28, 12, 10]} />
          <meshBasicMaterial color="#FFD692" transparent opacity={0.26} depthWrite={false} />
        </mesh>
        <pointLight position={[-0.72, 1.66, -1.18]} color="#FFD08A" intensity={2.8} distance={6.0} decay={1.8} />
      </group>

      <SurrealFloatingFrames time={time} seed={4418} count={4} warmColor="#F8D292" />
      <group position={[0.48, 0.25, 0.62]}>
        <Box size={[0.42, 0.22, 0.32]} pos={[0, 0.11, 0]} color="#7A5E46" />
        <Box size={[0.14, 0.16, 0.14]} pos={[-0.08, 0.28, 0]} rot={[0, 0.28, 0]} color="#F4EAD6" />
        <mesh position={[0.14, 0.23, 0.04]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.08, 0.016, 8, 18]} />
          <meshStandardMaterial color="#B69C78" roughness={0.9} />
        </mesh>
      </group>
      {[-3.4, 2.9, 3.8].map((lx, lIdx) => (
        <group key={`lake-post-${lIdx}`} position={[lx, 0, -3.2 - lIdx * 1.4]}>
          <Cyl r={0.055} h={1.25} pos={[0, 0.56, 0]} color="#4E4034" />
          <Box size={[0.16, 0.20, 0.16]} pos={[0, 1.24, 0]} color="#F4E8D2" />
          <mesh position={[0, 1.24, 0]} layers={LAYER_FX}>
            <sphereGeometry args={[0.22, 12, 10]} />
            <meshBasicMaterial color="#FFD690" transparent opacity={0.22} depthWrite={false} />
          </mesh>
        </group>
      ))}
      <AtmosphericParticles3D variant="embers" count={32} span={[8.8, 3.8, 6.8]} center={[0, 1.8, -1.8]} time={time} seed={4418} />
      <AtmosphericParticles3D variant="memory-petals" count={26} span={[9.2, 3.6, 6.8]} center={[0, 2.0, -2.2]} time={time} seed={4419} />
    </group>
  );
};
