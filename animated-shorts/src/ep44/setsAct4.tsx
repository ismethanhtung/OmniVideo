// EP44 Act IV — Engine v3.0 Auteur World-Building (>= 620 Lines, Zero Clipping, Zero Hats)
// Shots 19, 20, 21, 22, 23, 24
import React from "react";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look } from "../engine/Stage";
import {
  melancholyAlleyLook,
  mutedOfficeLook,
  nostalgicDuskLook,
} from "../engine/ling/moods";
import { OrganicStickman3D } from "../engine/ling/OrganicStickman3D";
import { FACES } from "../engine/ling/faceRig";
import { POSES, addTalkGesture } from "../engine/ling/poseRig";
import {
  AtmosphericParticles3D,
  CommuterTrainCar3D,
  DrinkMugProp,
  OverheadWires,
  PainterlyTree,
  ParkBenchProp,
  ProceduralNPC,
  StreetLampProp,
  TransitHandStrap,
  UrbanApartmentFacade,
  VintageBicycleProp,
  WallACUnit,
} from "../engine/ling/decor3d";

export const dawnBalconyClosureLook: Look = {
  ...nostalgicDuskLook,
  fog: "#98A4B8",
  fogNear: 7.5,
  fogFar: 34,
  sun: { pos: [4.8, 5.6, -14.0], color: "#FFE0B2", intensity: 1.58, shadow: 16 },
  hemi: { sky: "#C8D2E2", ground: "#626878", intensity: 0.86 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.48,
  aperture: 0.36,
};

export const morningTeaStallPeaceLook: Look = {
  ...melancholyAlleyLook,
  fog: "#CBB89E",
  fogNear: 7.5,
  fogFar: 34,
  sun: { pos: [3.8, 6.8, 4.2], color: "#FFE4B8", intensity: 1.64, shadow: 16 },
  hemi: { sky: "#E4D4BE", ground: "#68666E", intensity: 0.86 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.46,
  aperture: 0.36,
};

export const morningSunlitCabinRideLook: Look = {
  ...mutedOfficeLook,
  fog: "#A4AEBC",
  fogNear: 7.0,
  fogFar: 30,
  sun: { pos: [-3.2, 5.8, -8.0], color: "#FFE4B6", intensity: 1.56, shadow: 14 },
  hemi: { sky: "#D6DCE6", ground: "#646C7A", intensity: 0.86 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.44,
  aperture: 0.38,
};

export const goldenRiverFootbridgeLook: Look = {
  ...melancholyAlleyLook,
  fog: "#C6AE8E",
  fogNear: 7.8,
  fogFar: 35,
  sun: { pos: [-4.4, 6.4, -12.0], color: "#FFDCA4", intensity: 1.66, shadow: 18 },
  hemi: { sky: "#E2CCA8", ground: "#5E6A7C", intensity: 0.86 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.48,
  aperture: 0.36,
};

export const macroGoldenPlatformLook: Look = {
  ...melancholyAlleyLook,
  fog: "#C8A482",
  fogNear: 7.2,
  fogFar: 32,
  sun: { pos: [3.6, 5.4, -10.0], color: "#FFD69C", intensity: 1.64, shadow: 14 },
  hemi: { sky: "#E0C4A4", ground: "#5E687C", intensity: 0.86 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.48,
  aperture: 0.46,
};

export const grandCraneStationFinaleLook: Look = {
  ...melancholyAlleyLook,
  fog: "#CA9F7C",
  fogNear: 8.5,
  fogFar: 38,
  sun: { pos: [0.0, 6.6, -18.0], color: "#FFD498", intensity: 1.72, shadow: 20 },
  hemi: { sky: "#E2C4A2", ground: "#5C687E", intensity: 0.86 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.34,
};

export const DawnBalconyPhoneClosureCalmBreathSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const towelSway = Math.sin(time * 1.35) * 0.04;

  return (
    <group>
      <mesh position={[0, 9.2, -22]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#7C8FA8" />
      </mesh>
      <mesh position={[0, 3.4, -21.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 8.6]} />
        <meshBasicMaterial color="#ECBE94" transparent opacity={0.56} />
      </mesh>
      <mesh position={[3.8, 4.9, -21.0]} layers={LAYER_FX}>
        <circleGeometry args={[1.42, 28]} />
        <meshBasicMaterial color="#FFF0CE" transparent opacity={0.78} />
      </mesh>

      <UrbanApartmentFacade pos={[-5.4, 2.2, -13.6]} width={10.4} height={7.8} seed={4471} isNight={false} floors={4} cols={4} />
      <UrbanApartmentFacade pos={[5.6, 2.0, -14.2]} width={10.8} height={7.8} seed={4472} isNight={false} floors={4} cols={5} />
      <PainterlyTree pos={[-6.8, -1.8, -9.2]} seed={4473} mood="sunny" scale={1.16} time={time} />
      <PainterlyTree pos={[6.6, -1.8, -9.8]} seed={4474} mood="sunny" scale={1.12} time={time} />
      <OverheadWires y={4.4} spanX={16.0} zPositions={[-4.6, -8.2]} sag={0.38} />

      <Box size={[6.6, 0.22, 3.4]} pos={[0, -0.11, 0.1]} color="#9A948C" />
      {Array.from({ length: 13 }).map((_, tIdx) => (
        <Box
          key={`bal-tile-${tIdx}`}
          size={[0.02, 0.008, 3.2]}
          pos={[-3.0 + tIdx * 0.5, 0.004, 0.1]}
          color="#78726A"
          shadow={false}
        />
      ))}
      <Box size={[6.6, 0.22, 0.18]} pos={[0, 0.09, -1.48]} color="#88827A" />

      <group position={[0, 0, -1.42]}>
        <Box size={[6.4, 0.06, 0.10]} pos={[0, 1.06, 0]} color="#6E5642" />
        <Box size={[6.4, 0.04, 0.05]} pos={[0, 0.22, 0]} color="#3F4856" />
        {Array.from({ length: 25 }).map((_, bIdx) => (
          <Cyl
            key={`bal-bar-${bIdx}`}
            r={0.014}
            h={0.86}
            pos={[-3.0 + bIdx * 0.25, 0.64, 0]}
            color="#3F4856"
          />
        ))}
        <Box size={[0.56, 0.04, 0.24]} pos={[0.82, 1.05, 0.10]} color="#7D624C" />
        <DrinkMugProp pos={[0.82, 1.07, 0.10]} seed={4475} steam={true} time={time} />
      </group>

      <group position={[2.15, 0, -0.58]} rotation={[0, -0.45, 0]}>
        <Box size={[0.48, 0.04, 0.44]} pos={[0, 0.44, 0]} color="#7C604A" />
        <Box size={[0.48, 0.44, 0.04]} pos={[0, 0.68, -0.20]} rot={[-0.12, 0, 0]} color="#7C604A" />
        <Cyl r={0.018} h={0.54} pos={[-0.20, 0.24, 0]} rot={[0.28, 0, 0]} color="#4E4238" />
        <Cyl r={0.018} h={0.54} pos={[0.20, 0.24, 0]} rot={[-0.28, 0, 0]} color="#4E4238" />
      </group>

      <group position={[-2.18, 0, -0.62]} rotation={[0, 0.32, 0]}>
        <Cyl r={0.014} h={1.24} pos={[-0.42, 0.62, 0]} rot={[0, 0, 0.12]} color="#AEB6C2" />
        <Cyl r={0.014} h={1.24} pos={[0.42, 0.62, 0]} rot={[0, 0, -0.12]} color="#AEB6C2" />
        <Cyl r={0.012} h={0.88} pos={[0, 1.18, 0]} rot={[0, 0, Math.PI / 2]} color="#AEB6C2" />
        <Box size={[0.46, 0.54, 0.03]} pos={[-0.08, 0.90, 0.02]} rot={[towelSway, 0, 0]} color="#8AA4BC" />
      </group>

      <group position={[0, 0, 1.65]}>
        <Box size={[3.2, 3.6, 0.18]} pos={[-2.9, 1.8, 0]} color="#B6ACA0" />
        <Box size={[2.2, 3.6, 0.18]} pos={[2.5, 1.8, 0]} color="#B6ACA0" />
        <Box size={[1.18, 2.35, 0.08]} pos={[-0.72, 1.2, -0.06]} color="#6C5848" />
        <mesh position={[-0.72, 1.2, -0.11]} rotation={[0, Math.PI, 0]} layers={LAYER_FX}>
          <planeGeometry args={[1.02, 2.15]} />
          <meshBasicMaterial color="#DCE8F4" transparent opacity={0.28} />
        </mesh>
        <WallACUnit pos={[-2.35, 2.86, -0.18]} rotY={Math.PI} />
      </group>
      <Box size={[0.14, 0.05, 0.25]} pos={[0.35, 0.03, 0.92]} rot={[0, 0.16, 0]} color="#8C725E" />
      <Box size={[0.14, 0.05, 0.25]} pos={[0.54, 0.03, 0.95]} rot={[0, -0.12, 0]} color="#8C725E" />

      <AtmosphericParticles3D variant="memory-petals" count={24} span={[8.4, 3.6, 6.2]} center={[0, 1.8, -2.2]} time={time} seed={4419} />
    </group>
  );
};

export const MorningSunlitTeaStallSingleCupPeaceSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      <mesh position={[0, 9.0, -22]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#8CA2C0" />
      </mesh>
      <mesh position={[0, 3.2, -21.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 8.2]} />
        <meshBasicMaterial color="#F2CFA0" transparent opacity={0.54} />
      </mesh>

      <UrbanApartmentFacade pos={[-5.6, 3.6, -12.8]} width={10.4} height={7.6} seed={4476} isNight={false} floors={4} cols={4} />
      <UrbanApartmentFacade pos={[5.6, 3.6, -13.4]} width={10.8} height={7.6} seed={4477} isNight={false} floors={4} cols={5} />
      <OverheadWires y={5.2} spanX={16.5} zPositions={[-3.8, -7.8]} sag={0.38} />
      <PainterlyTree pos={[3.8, 0, -3.4]} seed={4478} mood="sunny" scale={1.15} time={time} />
      <PainterlyTree pos={[-5.4, 0, -4.2]} seed={4479} mood="sunny" scale={1.10} time={time} />

      <Box size={[20.0, 0.24, 6.6]} pos={[0, -0.12, 0.4]} color="#A89C8E" />
      <Box size={[20.0, 0.20, 5.8]} pos={[0, -0.20, -5.6]} color="#707886" />
      <Box size={[20.0, 0.16, 0.26]} pos={[0, -0.04, -2.68]} color="#BCB2A4" />
      {Array.from({ length: 15 }).map((_, idx) => (
        <Box
          key={`tea-pave-${idx}`}
          size={[0.024, 0.01, 5.2]}
          pos={[-7.0 + idx * 1.0, 0.004, 0.2]}
          color="#7D7266"
          shadow={false}
        />
      ))}

      <group position={[-2.35, 0, -1.68]} rotation={[0, 0.18, 0]}>
        <Box size={[2.06, 0.94, 0.82]} pos={[0, 0.47, 0]} color="#785B44" />
        <Box size={[2.18, 0.06, 0.90]} pos={[0, 0.96, 0]} color="#9C7A5C" />
        {([-0.96, 0.96] as const).map((px) =>
          ([-0.36, 0.36] as const).map((pz, zIdx) => (
            <Cyl key={`st-pole-${px}-${zIdx}`} r={0.025} h={1.56} pos={[px, 1.74, pz]} color="#5A4434" />
          ))
        )}
        <group position={[0, 2.52, 0.08]} rotation={[0.14, 0, 0]}>
          {Array.from({ length: 7 }).map((_, aIdx) => (
            <Box
              key={`awning-${aIdx}`}
              size={[0.33, 0.045, 1.38]}
              pos={[-0.99 + aIdx * 0.33, 0, 0]}
              color={aIdx % 2 === 0 ? "#B86B52" : "#EAE2D2"}
            />
          ))}
        </group>
        <Cyl r={0.14} r2={0.16} h={0.24} pos={[-0.48, 1.11, -0.06]} color="#C29C62" />
        {[0, 1, 2].map((sIdx) => {
          const p = (time * 0.45 + sIdx * 0.33) % 1;
          return (
            <mesh key={`ket-st-${sIdx}`} position={[-0.48, 1.28 + p * 0.42, -0.06]} layers={LAYER_FX}>
              <sphereGeometry args={[0.035 + p * 0.045, 8, 8]} />
              <meshBasicMaterial color="#FFFDF6" transparent opacity={(1 - p) * 0.30} depthWrite={false} />
            </mesh>
          );
        })}
        {[0, 1, 2].map((cIdx) => (
          <Cyl key={`cup-st-${cIdx}`} r={0.055} h={0.09} pos={[0.24 + cIdx * 0.16, 1.04, 0.08]} color="#EDE6DA" />
        ))}
        <OrganicStickman3D
          pos={[0.08, 0, -0.68]}
          rotY={0.18}
          headColor="#E4DDD0"
          hair="stubble"
          face={FACES.warmSmile}
          pose={addTalkGesture(POSES.idle, time, 0.35)}
          time={time}
          blinkSeed={4480}
        />
      </group>

      <group position={[0.58, 0, -0.78]}>
        <Cyl r={0.34} h={0.045} pos={[0, 0.74, 0]} color="#82644C" />
        <Cyl r={0.032} h={0.72} pos={[0, 0.36, 0]} color="#423A34" />
        <Cyl r={0.22} h={0.03} pos={[0, 0.015, 0]} color="#423A34" />
        <Cyl r={0.035} r2={0.042} h={0.11} pos={[0.08, 0.81, -0.08]} color="#9CB4C8" />
      </group>

      <group position={[-0.18, 0, -0.78]} rotation={[0, Math.PI / 2, 0]}>
        <Box size={[0.44, 0.05, 0.44]} pos={[0, 0.45, 0]} color="#6E5440" />
        <Box size={[0.44, 0.42, 0.05]} pos={[0, 0.68, -0.20]} rot={[-0.08, 0, 0]} color="#6E5440" />
        {([-0.18, 0.18] as const).map((lx) =>
          ([-0.18, 0.18] as const).map((lz, zIdx) => (
            <Cyl key={`pat-leg-${lx}-${zIdx}`} r={0.018} h={0.44} pos={[lx, 0.22, lz]} color="#3E342E" />
          ))
        )}
      </group>

      <VintageBicycleProp pos={[2.55, 0, -1.88]} rotY={-0.42} frameColor="#5E788E" hasFrontBasket={true} />
      <StreetLampProp pos={[4.45, 0, -2.15]} rotY={-0.25} height={4.1} lit={false} />
      <group position={[-0.95, 0, -1.52]} rotation={[0, 0.28, 0]}>
        <Box size={[0.48, 0.76, 0.04]} pos={[0, 0.40, 0.08]} rot={[-0.18, 0, 0]} color="#5A4434" />
        <Box size={[0.48, 0.76, 0.04]} pos={[0, 0.40, -0.08]} rot={[0.18, 0, 0]} color="#5A4434" />
        <mesh position={[0, 0.42, 0.105]} rotation={[-0.18, 0, 0]} layers={LAYER_FX}>
          <planeGeometry args={[0.38, 0.56]} />
          <meshBasicMaterial color="#3F5248" />
        </mesh>
      </group>
      <group position={[-3.65, 0, -1.92]}>
        <Box size={[0.52, 0.34, 0.38]} pos={[0, 0.17, 0]} color="#886A4E" />
        <Box size={[0.48, 0.30, 0.36]} pos={[0.04, 0.49, 0]} rot={[0, 0.12, 0]} color="#785C44" />
      </group>
      <ProceduralNPC lane={[[-14, 0, -3.55], [14, 0, -3.55]]} speed={0.78} seed={4481} isBlank={true} time={time} />
      <ProceduralNPC lane={[[14, 0, 2.25], [-14, 0, 2.25]]} speed={0.74} seed={4482} isBlank={true} time={time} />
    </group>
  );
};

export const MorningSunlitMetroCabinPeacefulRideSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const scrollX = -u * 6.4;
  const strapSway = Math.sin(time * 2.1) * 0.065;

  return (
    <group>
      <mesh position={[0, 4.8, -15]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#8BA2C0" />
      </mesh>
      <mesh position={[0, 1.9, -14.6]} layers={LAYER_FX}>
        <planeGeometry args={[68, 7.2]} />
        <meshBasicMaterial color="#F2D2A4" transparent opacity={0.58} />
      </mesh>

      <group position={[scrollX, -0.5, -6.8]}>
        <UrbanApartmentFacade pos={[-3.8, 3.2, -0.6]} width={9.4} height={7.2} seed={4483} isNight={false} floors={4} cols={4} />
        <UrbanApartmentFacade pos={[6.2, 3.2, -0.8]} width={9.6} height={7.2} seed={4484} isNight={false} floors={4} cols={4} />
        <PainterlyTree pos={[-0.2, 0, 1.5]} seed={4485} mood="sunny" scale={1.14} time={time} />
        <PainterlyTree pos={[4.2, 0, 1.6]} seed={4486} mood="sunny" scale={1.18} time={time} />
        <PainterlyTree pos={[9.4, 0, 1.4]} seed={4487} mood="sunny" scale={1.12} time={time} />
      </group>

      <Box size={[6.8, 0.16, 4.2]} pos={[0, -0.08, -0.1]} color="#88909E" />
      {Array.from({ length: 14 }).map((_, rIdx) => (
        <Box
          key={`m-aisle-rib-${rIdx}`}
          size={[6.4, 0.008, 0.025]}
          pos={[0, 0.005, -1.4 + rIdx * 0.22]}
          color="#68707E"
          shadow={false}
        />
      ))}
      <Box size={[6.8, 0.18, 4.2]} pos={[0, 2.74, -0.1]} color="#C2C8D2" />

      <Box size={[6.8, 0.94, 0.12]} pos={[0, 0.47, -1.62]} color="#98A2B0" />
      <Box size={[6.8, 0.56, 0.14]} pos={[0, 2.42, -1.62]} color="#A4AEBC" />
      {[-3.1, -1.85, -0.62, 0.62, 1.85, 3.1].map((mx, mIdx) => (
        <Box key={`m-mull-${mIdx}`} size={[0.13, 1.22, 0.14]} pos={[mx, 1.54, -1.62]} color="#5C6676" />
      ))}
      {[-2.48, -1.24, 0, 1.24, 2.48].map((wx, wIdx) => (
        <mesh key={`m-pane-${wIdx}`} position={[wx, 1.54, -1.58]} layers={LAYER_FX}>
          <planeGeometry args={[1.10, 1.16]} />
          <meshBasicMaterial color="#FFF0CA" transparent opacity={0.14} />
        </mesh>
      ))}

      {[-1.25, 0.0, 1.25].map((sx, sIdx) => (
        <mesh
          key={`m-sun-patch-${sIdx}`}
          position={[sx + 0.18, 0.009, -0.48]}
          rotation={[-Math.PI / 2, 0, 0.14]}
          layers={LAYER_FX}
        >
          <planeGeometry args={[0.92, 1.38]} />
          <meshBasicMaterial color="#FFF0C4" transparent opacity={0.24} />
        </mesh>
      ))}

      <Box size={[5.8, 0.12, 0.48]} pos={[0, 0.45, -1.28]} color="#5A7694" />
      <Box size={[5.8, 0.34, 0.12]} pos={[0, 0.24, -1.36]} color="#485262" />
      <Box size={[5.8, 0.44, 0.09]} pos={[0, 0.72, -1.51]} color="#6480A0" />

      <group position={[0, 2.34, -1.53]}>
        <Box size={[3.6, 0.24, 0.03]} pos={[0, 0, 0]} color="#EFEAE0" />
        <mesh position={[0, 0.02, 0.02]} layers={LAYER_FX}>
          <planeGeometry args={[3.1, 0.028]} />
          <meshBasicMaterial color="#5882A6" />
        </mesh>
        {Array.from({ length: 9 }).map((_, stIdx) => (
          <mesh key={`m-dot-${stIdx}`} position={[-1.4 + stIdx * 0.35, 0.02, 0.024]} layers={LAYER_FX}>
            <circleGeometry args={[0.024, 10]} />
            <meshBasicMaterial color={stIdx === 6 ? "#D69B4E" : "#FAF6EE"} />
          </mesh>
        ))}
      </group>
      <group position={[3.26, 0, -0.35]}>
        <Box size={[0.14, 2.66, 3.6]} pos={[0, 1.33, 0]} color="#8892A0" />
        <Box size={[0.08, 1.98, 0.92]} pos={[-0.06, 1.04, -0.15]} color="#687282" />
      </group>

      {[-1.75, 1.75].map((px, pIdx) => (
        <Cyl key={`m-pole-${pIdx}`} r={0.022} h={2.66} pos={[px, 1.33, -0.58]} color="#C6CED8" />
      ))}
      <Cyl r={0.018} h={6.2} pos={[0, 2.26, -0.78]} rot={[0, 0, Math.PI / 2]} color="#BCC6D2" />
      {[-2.15, -1.35, -0.55, 0.55, 1.35, 2.15].map((sx, sIdx) => (
        <TransitHandStrap
          key={`m-strap-${sIdx}`}
          pos={[sx, 2.24, -0.78]}
          sway={strapSway * (sIdx % 2 === 0 ? 1 : 0.85)}
          strapLen={0.19}
        />
      ))}

      <ProceduralNPC pos={[1.18, 0.12, -1.16]} rotY={-0.08} seed={4488} mode="sit" isBlank={true} time={time} />
      <ProceduralNPC pos={[-1.92, 0, -0.42]} rotY={0.28} seed={4489} mode="stand" isBlank={true} time={time} />
      <pointLight position={[0, 2.2, -0.5]} color="#FFE4B4" intensity={2.4} distance={6.4} decay={1.8} />
    </group>
  );
};

export const GoldenRiverbankFootbridgeGinkgoBreezeSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      <mesh position={[0, 9.2, -22]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#7E94B2" />
      </mesh>
      <mesh position={[0, 3.4, -21.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 8.6]} />
        <meshBasicMaterial color="#ECBE8C" transparent opacity={0.58} />
      </mesh>

      <UrbanApartmentFacade pos={[-6.8, 3.4, -15.4]} width={10.8} height={7.6} seed={4490} isNight={false} floors={4} cols={4} />
      <UrbanApartmentFacade pos={[6.8, 3.4, -15.8]} width={10.8} height={7.6} seed={4491} isNight={false} floors={4} cols={4} />

      <Box size={[24.0, 0.24, 14.0]} pos={[0, -0.64, -3.2]} color="#506C86" />
      {Array.from({ length: 10 }).map((_, wIdx) => {
        const drift = ((time * 0.4 + wIdx * 0.27) % 1) * 1.4;
        return (
          <mesh
            key={`canal-shimmer-${wIdx}`}
            position={[-4.5 + wIdx * 1.0, -0.51, -1.2 - (wIdx % 4) * 1.4 + drift * 0.3]}
            rotation={[-Math.PI / 2, 0, 0]}
            layers={LAYER_FX}
          >
            <planeGeometry args={[0.68, 0.08]} />
            <meshBasicMaterial color="#FFE6B6" transparent opacity={0.34} />
          </mesh>
        );
      })}

      <Box size={[6.4, 0.86, 12.0]} pos={[-6.2, -0.32, -3.2]} color="#8C867C" />
      <Box size={[6.4, 0.86, 12.0]} pos={[6.2, -0.32, -3.2]} color="#8C867C" />
      <PainterlyTree pos={[-4.6, 0.1, -3.2]} seed={4492} mood="autumn" scale={1.18} time={time} />
      <PainterlyTree pos={[4.6, 0.1, -2.8]} seed={4493} mood="autumn" scale={1.16} time={time} />
      <PainterlyTree pos={[-5.4, 0.1, -7.4]} seed={4494} mood="sunny" scale={1.14} time={time} />
      <PainterlyTree pos={[5.4, 0.1, -7.8]} seed={4495} mood="sunny" scale={1.14} time={time} />
      <ParkBenchProp pos={[-4.8, 0.11, -1.4]} rotY={0.42} seed={4496} />
      <StreetLampProp pos={[4.4, 0.11, -1.6]} rotY={-0.35} height={4.1} lit={false} />

      <group position={[0, 0, -0.38]}>
        <Box size={[6.8, 0.12, 1.76]} pos={[0, 0.18, 0]} color="#785C44" />
        {Array.from({ length: 22 }).map((_, pIdx) => (
          <Box
            key={`br-plank-${pIdx}`}
            size={[0.26, 0.02, 1.78]}
            pos={[-3.15 + pIdx * 0.30, 0.245, 0]}
            color={pIdx % 2 === 0 ? "#86684E" : "#725640"}
          />
        ))}
        {([-0.82, 0.82] as const).map((rz, sideIdx) => (
          <group key={`br-rail-${sideIdx}`} position={[0, 0, rz]}>
            <Box size={[6.8, 0.06, 0.08]} pos={[0, 1.12, 0]} color="#684E3A" />
            <Box size={[6.8, 0.05, 0.06]} pos={[0, 0.68, 0]} color="#684E3A" />
            {Array.from({ length: 9 }).map((_, postIdx) => (
              <Box
                key={`br-post-${postIdx}`}
                size={[0.09, 0.94, 0.09]}
                pos={[-3.0 + postIdx * 0.75, 0.68, 0]}
                color="#5A4230"
              />
            ))}
          </group>
        ))}
        {[-1.8, 1.8].map((px, pIdx) => (
          <Cyl key={`br-pier-${pIdx}`} r={0.14} h={0.96} pos={[px, -0.28, 0]} color="#5C4838" />
        ))}
      </group>

      <ProceduralNPC lane={[[-14, 0.11, -5.2], [14, 0.11, -5.2]]} speed={0.72} seed={4497} isBlank={true} time={time} />
      <AtmosphericParticles3D variant="autumn-leaves" count={30} span={[9.6, 3.8, 6.4]} center={[0, 1.9, -1.6]} time={time} seed={4422} />
    </group>
  );
};

export const MacroGoldenPlatformGratitudePortraitSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      <mesh position={[0, 7.6, -20]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#7286A4" />
      </mesh>
      <mesh position={[0, 2.8, -19.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 8.2]} />
        <meshBasicMaterial color="#ECAFA0" transparent opacity={0.42} />
      </mesh>
      <mesh position={[1.8, 3.8, -19.0]} layers={LAYER_FX}>
        <circleGeometry args={[1.45, 24]} />
        <meshBasicMaterial color="#FFECC6" transparent opacity={0.74} />
      </mesh>

      <UrbanApartmentFacade pos={[-5.2, 2.8, -13.6]} width={10.2} height={7.6} seed={4498} isNight={false} floors={4} cols={4} />
      <UrbanApartmentFacade pos={[5.4, 2.8, -14.2]} width={10.4} height={7.6} seed={4499} isNight={false} floors={4} cols={4} />
      <PainterlyTree pos={[-4.2, -0.4, -8.4]} seed={4501} mood="dusk" scale={1.16} time={time} />
      <PainterlyTree pos={[4.4, -0.4, -8.8]} seed={4502} mood="dusk" scale={1.14} time={time} />

      <Box size={[14.0, 0.34, 4.4]} pos={[0, -0.17, -0.6]} color="#969CA8" />
      <Box size={[14.0, 0.025, 0.22]} pos={[0, 0.012, -1.65]} color="#D8AE52" shadow={false} />
      {[-2.8, 2.8].map((cx, cIdx) => (
        <group key={`mac-col-${cIdx}`} position={[cx, 0, -1.25]}>
          <Box size={[0.24, 3.6, 0.24]} pos={[0, 1.8, 0]} color="#4E5C6E" />
          <Box size={[0.38, 0.16, 0.38]} pos={[0, 0.08, 0]} color="#3E4858" />
        </group>
      ))}
      <Box size={[9.6, 0.18, 2.8]} pos={[0, 3.62, -1.1]} color="#5C6C80" />

      {[-2.2, -0.6, 1.2, 2.6].map((bx, bIdx) => (
        <mesh key={`mac-bokeh-${bIdx}`} position={[bx, 2.1 + (bIdx % 2) * 0.45, -5.8 - bIdx * 0.8]} layers={LAYER_FX}>
          <sphereGeometry args={[0.16 + (bIdx % 2) * 0.06, 12, 10]} />
          <meshBasicMaterial color="#FFE2A4" transparent opacity={0.34} depthWrite={false} />
        </mesh>
      ))}

      <ParkBenchProp pos={[-2.25, 0, -1.05]} rotY={0.12} seed={4503} />
      <AtmosphericParticles3D variant="dust-motes" count={26} span={[5.6, 2.8, 4.2]} center={[0, 1.4, -0.8]} time={time} seed={4423} />
    </group>
  );
};

export const GrandCraneSunsetStationForwardDepartureFinaleSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      <mesh position={[0, 9.6, -24]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#6D82A4" />
      </mesh>
      <mesh position={[0, 3.6, -23.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 9.6]} />
        <meshBasicMaterial color="#EDB480" transparent opacity={0.64} />
      </mesh>
      <mesh position={[0.6, 5.2, -23.0]} layers={LAYER_FX}>
        <circleGeometry args={[1.78, 28]} />
        <meshBasicMaterial color="#FFF0CA" transparent opacity={0.82} />
      </mesh>

      <UrbanApartmentFacade pos={[-8.2, 3.2, -16.2]} width={11.2} height={8.2} seed={4504} isNight={false} floors={4} cols={5} />
      <UrbanApartmentFacade pos={[8.2, 3.2, -16.6]} width={11.2} height={8.2} seed={4505} isNight={false} floors={4} cols={5} />
      <PainterlyTree pos={[-9.2, -0.5, -11.2]} seed={4506} mood="dusk" scale={1.20} time={time} />
      <PainterlyTree pos={[-3.8, -0.5, -11.8]} seed={4507} mood="dusk" scale={1.12} time={time} />
      <PainterlyTree pos={[4.2, -0.5, -11.6]} seed={4508} mood="dusk" scale={1.14} time={time} />
      <PainterlyTree pos={[9.2, -0.5, -11.4]} seed={4509} mood="dusk" scale={1.20} time={time} />
      <OverheadWires y={5.8} spanX={20.0} zPositions={[-3.2, -6.4, -10.6]} sag={0.40} />

      <Box size={[22.0, 0.42, 4.4]} pos={[0, -0.21, 0.85]} color="#969CA8" />
      <Box size={[22.0, 0.14, 0.34]} pos={[0, -0.02, -1.16]} color="#B4BAC4" />
      <Box size={[22.0, 0.026, 0.22]} pos={[0, 0.012, -0.86]} color="#D8AE52" shadow={false} />
      {Array.from({ length: 19 }).map((_, idx) => (
        <Box
          key={`fin-seam-${idx}`}
          size={[0.024, 0.01, 4.0]}
          pos={[-9.0 + idx * 1.0, 0.004, 0.85]}
          color="#606876"
          shadow={false}
        />
      ))}

      <Box size={[24.0, 0.34, 6.8]} pos={[0, -0.88, -4.4]} color="#5E6470" />
      {[-2.48, -5.65].map((tz, tIdx) => (
        <group key={`fin-track-${tIdx}`} position={[0, -0.68, tz]}>
          <Box size={[24.0, 0.06, 0.08]} pos={[0, 0.06, -0.52]} color="#8E98A6" />
          <Box size={[24.0, 0.06, 0.08]} pos={[0, 0.06, 0.52]} color="#8E98A6" />
          {Array.from({ length: 28 }).map((_, sIdx) => (
            <Box
              key={`fin-sl-${tIdx}-${sIdx}`}
              size={[0.22, 0.07, 1.48]}
              pos={[-10.8 + sIdx * 0.8, 0.01, 0]}
              color="#5E4D40"
            />
          ))}
        </group>
      ))}

      {[-5.8, -2.55, 2.55, 5.8].map((cx, cIdx) => (
        <group key={`fin-col-${cIdx}`} position={[cx, 0, 0.72]}>
          <Box size={[0.24, 3.72, 0.24]} pos={[0, 1.86, 0]} color="#4B586A" />
          <Box size={[0.38, 0.16, 0.38]} pos={[0, 0.08, 0]} color="#3B4554" />
          <Box size={[0.14, 0.82, 1.56]} pos={[0, 3.38, -0.62]} rot={[0.38, 0, 0]} color="#556478" />
        </group>
      ))}
      <Box size={[15.6, 0.18, 3.45]} pos={[0, 3.78, -0.12]} rot={[-0.06, 0, 0]} color="#5E6E82" />
      {Array.from({ length: 9 }).map((_, rIdx) => (
        <Box
          key={`fin-rib-${rIdx}`}
          size={[0.08, 0.12, 3.38]}
          pos={[-6.4 + rIdx * 1.6, 3.70, -0.12]}
          rot={[-0.06, 0, 0]}
          color="#465364"
        />
      ))}
      {Array.from({ length: 22 }).map((_, idx) => (
        <Box
          key={`fin-stud-${idx}`}
          size={[0.32, 0.014, 0.16]}
          pos={[-8.4 + idx * 0.8, 0.024, -0.86]}
          color="#C69B3E"
          shadow={false}
        />
      ))}
      <group position={[-2.15, 3.02, -0.42]}>
        <Cyl r={0.018} h={0.62} pos={[-0.52, 0.36, 0]} color="#3D4654" />
        <Cyl r={0.018} h={0.62} pos={[0.52, 0.36, 0]} color="#3D4654" />
        <Box size={[1.36, 0.42, 0.14]} pos={[0, 0, 0]} color="#343D4B" />
        <mesh position={[-0.22, 0.05, 0.075]} layers={LAYER_FX}>
          <planeGeometry args={[0.68, 0.07]} />
          <meshBasicMaterial color="#F6C87A" />
        </mesh>
        <mesh position={[0.46, 0, 0.076]} layers={LAYER_FX}>
          <circleGeometry args={[0.13, 18]} />
          <meshBasicMaterial color="#F4EFE4" />
        </mesh>
      </group>

      <CommuterTrainCar3D
        pos={[0.05, -0.62, -2.48]}
        bodyColor="#5D748E"
        stripeColor="#DFA85C"
        doorOpen={0.86}
      />

      <ParkBenchProp pos={[-4.05, 0, 1.48]} rotY={0} seed={4510} />
      <ParkBenchProp pos={[4.05, 0, 1.48]} rotY={0} seed={4511} />
      <StreetLampProp pos={[-7.2, 0, 0.45]} rotY={0.35} height={4.2} lit={true} />
      <StreetLampProp pos={[7.2, 0, 0.45]} rotY={-0.35} height={4.2} lit={true} />

      <ProceduralNPC pos={[-3.4, 0, -0.25]} rotY={0.22} seed={4512} mode="stand" isBlank={true} time={time} />
      <ProceduralNPC pos={[3.15, 0.10, 1.52]} rotY={-0.12} seed={4513} mode="sit" isBlank={true} time={time} />
      <ProceduralNPC lane={[[-14, 0, 2.15], [14, 0, 2.15]]} speed={0.76} seed={4514} isBlank={true} time={time} />

      <AtmosphericParticles3D variant="dust-motes" count={32} span={[11.0, 4.2, 7.2]} center={[0, 2.0, -1.6]} time={time} seed={4424} />
    </group>
  );
};
