// EP44 Act I — Engine v3.0 Auteur World-Building (>= 620 Lines, Zero Clipping, Zero Hats)
// Shots 01, 02, 04, 05, 06 (Shot 03 is <PsychologyConceptPlate motif="passing-twilight-trains" />)
import React from "react";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look, type V3 } from "../engine/Stage";
import {
  lonelyNightRoomLook,
  melancholyAlleyLook,
  nostalgicDuskLook,
} from "../engine/ling/moods";
import { OrganicStickman3D } from "../engine/ling/OrganicStickman3D";
import { FACES } from "../engine/ling/faceRig";
import { POSES } from "../engine/ling/poseRig";
import {
  AtmosphericParticles3D,
  CommuterTrainCar3D,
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
  SurrealFloatingFrames,
  SurrealMirrorWaterFloor,
  TransitHandStrap,
  UrbanApartmentFacade,
  WallACUnit,
  WallPosterCluster,
  WardrobeCabinet,
} from "../engine/ling/decor3d";

export const sunsetTransferPlatformLook: Look = {
  ...melancholyAlleyLook,
  fog: "#C89E78",
  fogNear: 8.0,
  fogFar: 36,
  sun: { pos: [-5.5, 6.2, -16.0], color: "#FFD296", intensity: 1.72, shadow: 18 },
  hemi: { sky: "#DFC0A0", ground: "#5C687E", intensity: 0.86 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.36,
};

export const midnightContactRoomLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#4B5D7A",
  fogNear: 6.5,
  fogFar: 26,
  sun: { pos: [-2.8, 4.5, 3.2], color: "#C6DAF6", intensity: 1.34, shadow: 12 },
  hemi: { sky: "#8298BE", ground: "#58525E", intensity: 0.84 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.46,
  aperture: 0.36,
};

export const flashbackTwilightCabinLook: Look = {
  ...nostalgicDuskLook,
  fog: "#A68A7C",
  fogNear: 7.0,
  fogFar: 30,
  sun: { pos: [2.4, 5.2, -8.5], color: "#FFD094", intensity: 1.56, shadow: 14 },
  hemi: { sky: "#D6B8A4", ground: "#5B6478", intensity: 0.85 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.48,
  aperture: 0.38,
};

export const sunlitBookshopAisleLook: Look = {
  ...melancholyAlleyLook,
  fog: "#B8A288",
  fogNear: 7.0,
  fogFar: 28,
  sun: { pos: [3.6, 5.8, 2.8], color: "#FFE0AE", intensity: 1.54, shadow: 14 },
  hemi: { sky: "#DECAA8", ground: "#62584E", intensity: 0.85 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.46,
  aperture: 0.40,
};

export const surrealSunkenDraftsSeaLook: Look = {
  ...nostalgicDuskLook,
  fog: "#546884",
  fogNear: 7.2,
  fogFar: 32,
  sun: { pos: [-2.2, 5.6, -10.0], color: "#F6CE94", intensity: 1.44, shadow: 16 },
  hemi: { sky: "#8EA4C2", ground: "#46566E", intensity: 0.84 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.36,
};

export const ElevatedSunsetTransferPlatformSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const nearTrainX = -6.2 + u * 13.6;
  const farTrainX = 7.4 - u * 14.8;

  return (
    <group>
      <mesh position={[0, 9.2, -23]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#687C9C" />
      </mesh>
      <mesh position={[0, 3.6, -22.6]} layers={LAYER_FX}>
        <planeGeometry args={[68, 9.6]} />
        <meshBasicMaterial color="#E6B27E" transparent opacity={0.62} />
      </mesh>
      <mesh position={[-4.2, 4.8, -22.2]} layers={LAYER_FX}>
        <circleGeometry args={[1.65, 28]} />
        <meshBasicMaterial color="#FFEAC2" transparent opacity={0.78} />
      </mesh>

      <UrbanApartmentFacade pos={[-7.8, 3.2, -15.4]} width={10.8} height={8.0} seed={4401} isNight={false} floors={4} cols={4} />
      <UrbanApartmentFacade pos={[7.6, 3.0, -16.2]} width={11.2} height={8.0} seed={4402} isNight={false} floors={4} cols={5} />
      <PainterlyTree pos={[-8.8, -0.6, -10.8]} seed={4411} mood="dusk" scale={1.18} time={time} />
      <PainterlyTree pos={[8.6, -0.6, -11.4]} seed={4412} mood="dusk" scale={1.12} time={time} />
      <OverheadWires y={5.6} spanX={18.0} zPositions={[-2.4, -5.2, -9.8]} sag={0.38} />

      <Box size={[20.0, 0.42, 4.2]} pos={[0, -0.21, 0.82]} color="#949AA6" />
      <Box size={[20.0, 0.14, 0.34]} pos={[0, -0.02, -1.16]} color="#B2B8C2" />
      <Box size={[20.0, 0.026, 0.22]} pos={[0, 0.012, -0.86]} color="#D8AE52" shadow={false} />
      {Array.from({ length: 22 }).map((_, idx) => (
        <Box
          key={`tactile-stud-${idx}`}
          size={[0.32, 0.014, 0.16]}
          pos={[-8.4 + idx * 0.8, 0.024, -0.86]}
          color="#C69B3E"
          shadow={false}
        />
      ))}
      {Array.from({ length: 17 }).map((_, idx) => (
        <Box
          key={`plat-seam-${idx}`}
          size={[0.024, 0.01, 3.8]}
          pos={[-8.0 + idx * 1.0, 0.004, 0.85]}
          color="#5E6674"
          shadow={false}
        />
      ))}

      <group position={[-2.95, -0.56, 2.35]}>
        {[0, 1, 2, 3].map((st) => (
          <Box
            key={`stair-${st}`}
            size={[1.65, 0.15, 0.34]}
            pos={[0, st * 0.14, -st * 0.32]}
            color="#7E8694"
          />
        ))}
        <Cyl r={0.022} h={1.56} pos={[-0.78, 0.72, -0.48]} rot={[0.42, 0, 0]} color="#485262" />
        <Cyl r={0.022} h={1.56} pos={[0.78, 0.72, -0.48]} rot={[0.42, 0, 0]} color="#485262" />
      </group>

      <Box size={[24.0, 0.34, 6.8]} pos={[0, -0.88, -4.4]} color="#5C626E" />
      {[-2.55, -5.65].map((tz, tIdx) => (
        <group key={`track-${tIdx}`} position={[0, -0.68, tz]}>
          <Box size={[24.0, 0.06, 0.08]} pos={[0, 0.06, -0.52]} color="#8C96A4" />
          <Box size={[24.0, 0.06, 0.08]} pos={[0, 0.06, 0.52]} color="#8C96A4" />
          {Array.from({ length: 28 }).map((_, sIdx) => (
            <Box
              key={`sleeper-${tIdx}-${sIdx}`}
              size={[0.22, 0.07, 1.48]}
              pos={[-10.8 + sIdx * 0.8, 0.01, 0]}
              color="#5E4D40"
            />
          ))}
        </group>
      ))}

      {[-5.4, -2.35, 2.35, 5.4].map((cx, cIdx) => (
        <group key={`canopy-col-${cIdx}`} position={[cx, 0, 0.65]}>
          <Box size={[0.24, 3.68, 0.24]} pos={[0, 1.84, 0]} color="#4B586A" />
          <Box size={[0.38, 0.16, 0.38]} pos={[0, 0.08, 0]} color="#3B4554" />
          <Box size={[0.14, 0.82, 1.56]} pos={[0, 3.34, -0.62]} rot={[0.38, 0, 0]} color="#556478" />
        </group>
      ))}
      <Box size={[14.8, 0.18, 3.45]} pos={[0, 3.74, -0.15]} rot={[-0.06, 0, 0]} color="#5C6C80" />
      <Box size={[14.9, 0.09, 0.14]} pos={[0, 3.64, -1.82]} color="#424E5E" />
      {Array.from({ length: 9 }).map((_, rIdx) => (
        <Box
          key={`truss-rib-${rIdx}`}
          size={[0.08, 0.12, 3.38]}
          pos={[-6.4 + rIdx * 1.6, 3.66, -0.15]}
          rot={[-0.06, 0, 0]}
          color="#465364"
        />
      ))}

      <group position={[-1.95, 2.98, -0.45]}>
        <Cyl r={0.018} h={0.62} pos={[-0.52, 0.36, 0]} color="#3D4654" />
        <Cyl r={0.018} h={0.62} pos={[0.52, 0.36, 0]} color="#3D4654" />
        <Box size={[1.36, 0.42, 0.14]} pos={[0, 0, 0]} color="#343D4B" />
        <mesh position={[-0.22, 0.06, 0.075]} layers={LAYER_FX}>
          <planeGeometry args={[0.68, 0.07]} />
          <meshBasicMaterial color="#F6C87A" />
        </mesh>
        <mesh position={[-0.28, -0.08, 0.075]} layers={LAYER_FX}>
          <planeGeometry args={[0.56, 0.06]} />
          <meshBasicMaterial color="#9EC4E6" />
        </mesh>
        <mesh position={[0.46, 0, 0.076]} layers={LAYER_FX}>
          <circleGeometry args={[0.13, 18]} />
          <meshBasicMaterial color="#F4EFE4" />
        </mesh>
      </group>

      <ParkBenchProp pos={[-3.85, 0, 1.38]} rotY={0} seed={4403} />
      <ParkBenchProp pos={[3.95, 0, 1.38]} rotY={0} seed={4404} />
      <group position={[5.65, 0, 1.42]}>
        <Box size={[0.92, 1.88, 0.66]} pos={[0, 0.94, 0]} color="#546A82" />
        <mesh position={[0, 1.18, 0.336]} layers={LAYER_FX}>
          <planeGeometry args={[0.74, 0.88]} />
          <meshBasicMaterial color="#FFE6B4" transparent opacity={0.76} />
        </mesh>
        <Box size={[0.68, 0.22, 0.05]} pos={[0, 0.42, 0.34]} color="#364150" />
      </group>

      <ProceduralNPC pos={[-4.15, 0.10, 1.44]} rotY={0.12} seed={4421} mode="sit" isBlank={true} time={time} />
      <ProceduralNPC pos={[2.95, 0, -0.35]} rotY={-0.18} seed={4422} mode="stand" isBlank={true} time={time} />
      <ProceduralNPC lane={[[-14, 0, 1.92], [14, 0, 1.92]]} speed={0.76} seed={4423} isBlank={true} time={time} />

      <group position={[nearTrainX, -0.62, -2.55]}>
        <CommuterTrainCar3D pos={[0, 0, 0]} bodyColor="#5D748E" stripeColor="#DFA85C" doorOpen={0} />
        <OrganicStickman3D
          pos={[1.28, 0.82, 0.36]}
          rotY={0.28}
          headColor="#E8DFD2"
          hair="tuft"
          ponytail={true}
          face={FACES.wistfulNostalgia}
          pose={POSES.idle}
          time={time}
          contactShadow={false}
          blinkSeed={4491}
        />
        <Cyl r={0.11} h={0.075} pos={[1.28, 1.77, 0.37]} color="#B86B52" />
        <Box size={[0.065, 0.22, 0.035]} pos={[1.34, 1.66, 0.46]} rot={[0.08, 0, -0.12]} color="#B86B52" />
      </group>

      <CommuterTrainCar3D
        pos={[farTrainX, -0.62, -5.65]}
        rotY={Math.PI}
        bodyColor="#52677E"
        stripeColor="#C69458"
        doorOpen={0}
      />

      <StreetLampProp pos={[-6.8, 0, 0.4]} rotY={0.4} height={4.1} lit={true} />
      <StreetLampProp pos={[6.8, 0, 0.4]} rotY={-0.4} height={4.1} lit={true} />
      <AtmosphericParticles3D variant="dust-motes" count={30} span={[9.4, 3.6, 6.2]} center={[0, 1.8, -1.4]} time={time} seed={4401} />
    </group>
  );
};

export const MidnightBedroomBottomContactScrollSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const curtainSway = Math.sin(time * 0.95) * 0.025;

  return (
    <group>
      <Box size={[7.4, 0.16, 6.2]} pos={[0, -0.08, -0.5]} color="#6E5A4A" />
      {Array.from({ length: 13 }).map((_, idx) => (
        <Box
          key={`floor-plank-${idx}`}
          size={[7.2, 0.008, 0.02]}
          pos={[0, 0.004, -3.1 + idx * 0.46]}
          color="#4E3F34"
          shadow={false}
        />
      ))}
      <Box size={[7.4, 3.8, 0.18]} pos={[0, 1.9, -2.85]} color="#788496" />
      <Box size={[0.18, 3.8, 6.2]} pos={[-3.55, 1.9, -0.5]} color="#6E7A8C" />
      <Box size={[0.18, 3.8, 6.2]} pos={[3.55, 1.9, -0.5]} color="#6E7A8C" />
      <RoomTrim w={7.1} d={5.9} h={3.72} backZ={-2.85} leftX={-3.55} color="#5A4A3E" />

      <group rotation={[0, 0, curtainSway * 0.3]}>
        <DetailedCityWindow
          pos={[-1.25, 1.96, -2.74]}
          w={2.45}
          h={1.92}
          skyColor="#4E688E"
          curtainColor="#5F6B82"
          frameColor="#BAC2CE"
          isNight={true}
          sunMoonX={-0.62}
          sunMoonY={0.54}
        />
      </group>
      <WallACUnit pos={[-1.25, 3.24, -2.62]} />
      <WallPosterCluster pos={[1.56, 2.04, -2.74]} />

      <LivedInBed pos={[1.72, 0, -1.58]} rotY={-Math.PI / 2} seed={4405} />
      <WardrobeCabinet pos={[-2.74, 0, -1.86]} rotY={0.35} seed={4406} />
      <StuffedBookshelf pos={[-2.88, 0, 0.24]} rotY={Math.PI / 2} w={1.18} h={2.02} />

      <Box size={[2.35, 0.022, 1.56]} pos={[-0.22, 0.011, -0.42]} color="#7D6E64" shadow={false} />
      <Box size={[2.15, 0.012, 1.36]} pos={[-0.22, 0.019, -0.42]} color="#948478" shadow={false} />

      <group position={[-0.22, 0, -0.52]}>
        <Box size={[1.16, 0.08, 0.44]} pos={[0, 0.44, 0]} color="#78604C" />
        <Box size={[1.10, 0.05, 0.40]} pos={[0, 0.49, 0]} color="#9E8E7E" />
        {([-0.50, 0.50] as const).map((lx) =>
          ([-0.16, 0.16] as const).map((lz, zIdx) => (
            <Cyl key={`ott-leg-${lx}-${zIdx}`} r={0.028} h={0.42} pos={[lx, 0.21, lz]} color="#544234" />
          ))
        )}
      </group>

      <group position={[0.58, 0, -2.24]}>
        <Box size={[0.56, 0.58, 0.44]} pos={[0, 0.29, 0]} color="#6A5340" />
        <Box size={[0.46, 0.18, 0.04]} pos={[0, 0.42, 0.22]} color="#584334" />
        <Box size={[0.46, 0.18, 0.04]} pos={[0, 0.18, 0.22]} color="#584334" />
        <Cyl r={0.014} h={0.08} pos={[0, 0.42, 0.25]} rot={[0, 0, Math.PI / 2]} color="#C8AC72" />
        <Cyl r={0.014} h={0.08} pos={[0, 0.18, 0.25]} rot={[0, 0, Math.PI / 2]} color="#C8AC72" />
        <Cyl r={0.08} r2={0.10} h={0.04} pos={[-0.12, 0.60, -0.04]} color="#4B5564" />
        <Cyl r={0.016} h={0.28} pos={[-0.12, 0.74, -0.04]} color="#7A8492" />
        <Cyl r={0.13} r2={0.18} h={0.18} pos={[-0.12, 0.90, -0.04]} color="#C4B69E" />
        <Cyl r={0.042} r2={0.048} h={0.11} pos={[0.14, 0.635, 0.06]} color="#BFD4EA" />
        <Cyl r={0.032} h={0.012} pos={[0.04, 0.588, 0.12]} color="#B89B6A" />
      </group>

      <Box size={[0.10, 0.14, 0.025]} pos={[0.24, 1.24, -2.75]} color="#DFDBD2" shadow={false} />
      <Box size={[0.08, 0.10, 0.025]} pos={[0.24, 0.36, -2.75]} color="#DFDBD2" shadow={false} />
      <Cyl r={0.006} h={0.62} pos={[0.38, 0.34, -2.52]} rot={[0.3, 0, 0.5]} color="#343A44" />

      <group position={[-1.72, 0, 0.76]} rotation={[0, 0.42, 0]}>
        <Cyl r={0.18} r2={0.22} h={0.42} pos={[0, 0.21, 0]} color="#9E8B74" />
        <Box size={[0.26, 0.12, 0.22]} pos={[0.02, 0.44, 0]} rot={[0.1, 0.2, -0.14]} color="#687C94" />
      </group>

      <pointLight position={[-1.2, 2.1, -2.1]} color="#8FB0DE" intensity={2.2} distance={5.6} decay={1.8} />
    </group>
  );
};

export const FlashbackTwilightMetroCabinSharedEarbudsSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const scrollX = -u * 5.8;
  const strapSway = Math.sin(time * 2.3) * 0.075;

  return (
    <group>
      <mesh position={[0, 4.6, -15]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#7C8BA6" />
      </mesh>
      <mesh position={[0, 1.9, -14.6]} layers={LAYER_FX}>
        <planeGeometry args={[68, 7.4]} />
        <meshBasicMaterial color="#ECA872" transparent opacity={0.68} />
      </mesh>

      <group position={[scrollX, -0.6, -7.2]}>
        <UrbanApartmentFacade pos={[-4.5, 3.2, 0]} width={9.2} height={7.2} seed={4407} isNight={false} floors={4} cols={4} />
        <UrbanApartmentFacade pos={[5.5, 3.2, -0.4]} width={9.6} height={7.2} seed={4408} isNight={false} floors={4} cols={4} />
        <PainterlyTree pos={[0.5, 0, 1.4]} seed={4414} mood="dusk" scale={1.08} time={time} />
        <PainterlyTree pos={[9.8, 0, 1.2]} seed={4415} mood="dusk" scale={1.14} time={time} />
      </group>

      <Box size={[6.8, 0.16, 4.2]} pos={[0, -0.08, -0.1]} color="#7D8592" />
      {Array.from({ length: 14 }).map((_, rIdx) => (
        <Box
          key={`aisle-rib-${rIdx}`}
          size={[6.4, 0.008, 0.025]}
          pos={[0, 0.005, -1.4 + rIdx * 0.22]}
          color="#5C6472"
          shadow={false}
        />
      ))}
      <Box size={[6.8, 0.18, 4.2]} pos={[0, 2.74, -0.1]} color="#B8C0CC" />
      <mesh position={[0, 2.63, -0.35]} rotation={[Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <planeGeometry args={[5.8, 0.42]} />
        <meshBasicMaterial color="#FFE8BA" transparent opacity={0.86} />
      </mesh>

      <Box size={[6.8, 0.94, 0.12]} pos={[0, 0.47, -1.62]} color="#8C96A6" />
      <Box size={[6.8, 0.56, 0.14]} pos={[0, 2.42, -1.62]} color="#9AA4B2" />
      {[-3.1, -1.85, -0.62, 0.62, 1.85, 3.1].map((mx, mIdx) => (
        <Box key={`win-mull-${mIdx}`} size={[0.13, 1.22, 0.14]} pos={[mx, 1.54, -1.62]} color="#535E6E" />
      ))}
      {[-2.48, -1.24, 0, 1.24, 2.48].map((wx, wIdx) => (
        <mesh key={`win-pane-${wIdx}`} position={[wx, 1.54, -1.58]} layers={LAYER_FX}>
          <planeGeometry args={[1.10, 1.16]} />
          <meshBasicMaterial color="#FFE2AE" transparent opacity={0.14} />
        </mesh>
      ))}

      <group position={[0, 2.34, -1.53]}>
        <Box size={[3.6, 0.24, 0.03]} pos={[0, 0, 0]} color="#EAE4D8" />
        <mesh position={[0, 0.02, 0.02]} layers={LAYER_FX}>
          <planeGeometry args={[3.1, 0.028]} />
          <meshBasicMaterial color="#C86D52" />
        </mesh>
        {Array.from({ length: 9 }).map((_, stIdx) => (
          <mesh key={`route-dot-${stIdx}`} position={[-1.4 + stIdx * 0.35, 0.02, 0.024]} layers={LAYER_FX}>
            <circleGeometry args={[0.024, 10]} />
            <meshBasicMaterial color={stIdx === 4 ? "#4E789C" : "#F6F2EA"} />
          </mesh>
        ))}
      </group>

      <Box size={[5.8, 0.12, 0.48]} pos={[0, 0.45, -1.28]} color="#546E8C" />
      <Box size={[5.8, 0.34, 0.12]} pos={[0, 0.24, -1.36]} color="#424C5C" />
      <Box size={[5.8, 0.44, 0.09]} pos={[0, 0.72, -1.51]} color="#5E7898" />
      {[-2.1, -0.95, 0.95, 2.1].map((divX, dIdx) => (
        <Cyl key={`arm-div-${dIdx}`} r={0.016} h={0.42} pos={[divX, 0.64, -1.16]} rot={[0.5, 0, 0]} color="#AEB8C6" />
      ))}

      {[-1.75, 1.75].map((px, pIdx) => (
        <Cyl key={`stanchion-${pIdx}`} r={0.022} h={2.66} pos={[px, 1.33, -0.58]} color="#C0C8D4" />
      ))}
      <Cyl r={0.018} h={6.2} pos={[0, 2.26, -0.78]} rot={[0, 0, Math.PI / 2]} color="#B6C0CE" />
      {[-2.15, -1.35, -0.55, 0.55, 1.35, 2.15].map((sx, sIdx) => (
        <TransitHandStrap
          key={`strap-${sIdx}`}
          pos={[sx, 2.24, -0.78]}
          sway={strapSway * (sIdx % 2 === 0 ? 1 : 0.85)}
          strapLen={0.19}
        />
      ))}

      <group position={[3.26, 0, -0.35]}>
        <Box size={[0.14, 2.66, 3.6]} pos={[0, 1.33, 0]} color="#7D8898" />
        <Box size={[0.08, 1.98, 0.92]} pos={[-0.06, 1.04, -0.15]} color="#5D6878" />
        <mesh position={[-0.11, 1.36, -0.15]} rotation={[0, -Math.PI / 2, 0]} layers={LAYER_FX}>
          <planeGeometry args={[0.58, 0.92]} />
          <meshBasicMaterial color="#D8E6F4" transparent opacity={0.32} />
        </mesh>
      </group>

      <ProceduralNPC pos={[-2.12, 0.12, -1.16]} rotY={0.06} seed={4425} mode="sit" isBlank={true} time={time} />
      <ProceduralNPC pos={[2.24, 0, -0.45]} rotY={-0.35} seed={4426} mode="stand" isBlank={true} time={time} />

      <pointLight position={[0, 2.2, -0.5]} color="#FFD69C" intensity={2.8} distance={6.4} decay={1.8} />
    </group>
  );
};

export const QuietBookshopSunlitEmptySideTurnSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      <Box size={[8.2, 0.16, 6.8]} pos={[0, -0.08, -0.6]} color="#785E48" />
      {Array.from({ length: 15 }).map((_, idx) => (
        <Box
          key={`shop-plank-${idx}`}
          size={[0.02, 0.008, 6.6]}
          pos={[-3.5 + idx * 0.5, 0.004, -0.6]}
          color="#564132"
          shadow={false}
        />
      ))}
      <Box size={[8.2, 3.9, 0.18]} pos={[0, 1.95, -3.35]} color="#B6A894" />
      <Box size={[0.18, 3.9, 6.8]} pos={[-3.95, 1.95, -0.6]} color="#A89A86" />
      <Box size={[0.18, 3.9, 6.8]} pos={[3.95, 1.95, -0.6]} color="#AA9C88" />
      <RoomTrim w={7.8} d={6.5} h={3.82} backZ={-3.35} leftX={-3.95} color="#5E4836" />

      <StuffedBookshelf pos={[-2.15, 0, -2.98]} w={1.36} h={2.35} />
      <StuffedBookshelf pos={[-0.65, 0, -2.98]} w={1.36} h={2.35} />
      <StuffedBookshelf pos={[2.55, 0, -2.98]} w={1.36} h={2.35} />
      <StuffedBookshelf pos={[3.45, 0, -1.15]} rotY={-Math.PI / 2} w={1.42} h={2.32} />
      <StuffedBookshelf pos={[-1.92, 0, 0.92]} rotY={0.18} w={1.12} h={2.10} />

      <Cyl r={0.016} h={4.2} pos={[-1.2, 2.42, -2.74]} rot={[0, 0, Math.PI / 2]} color="#9E8254" />
      <group position={[-1.42, 0, -2.52]} rotation={[-0.18, 0, 0]}>
        <Cyl r={0.022} h={2.48} pos={[-0.22, 1.24, 0]} color="#6E523C" />
        <Cyl r={0.022} h={2.48} pos={[0.22, 1.24, 0]} color="#6E523C" />
        {[0.36, 0.72, 1.08, 1.44, 1.80, 2.16].map((ry, rIdx) => (
          <Cyl key={`rung-${rIdx}`} r={0.015} h={0.44} pos={[0, ry, 0]} rot={[0, 0, Math.PI / 2]} color="#7D5E46" />
        ))}
      </group>

      <group position={[1.45, 0, -1.58]}>
        <Box size={[1.18, 0.74, 0.68]} pos={[0, 0.37, 0]} color="#6C523E" />
        <Box size={[1.26, 0.06, 0.76]} pos={[0, 0.76, 0]} color="#84664E" />
        {[0, 1, 2].map((cIdx) => (
          <group key={`vinyl-crate-${cIdx}`} position={[-0.38 + cIdx * 0.38, 0.88, 0]}>
            <Box size={[0.32, 0.22, 0.44]} pos={[0, 0, 0]} color="#8C6E52" />
            {[0, 1, 2, 3].map((vIdx) => (
              <Box
                key={`sleeve-${vIdx}`}
                size={[0.28, 0.28, 0.02]}
                pos={[0, 0.08, -0.14 + vIdx * 0.08]}
                rot={[-0.14, 0, 0]}
                color={vIdx % 2 === 0 ? "#5B7690" : "#C4745A"}
              />
            ))}
          </group>
        ))}
      </group>

      <group position={[0.92, 0, -2.62]}>
        <Box size={[1.34, 0.92, 0.56]} pos={[0, 0.46, 0]} color="#5C4534" />
        <Box size={[1.42, 0.06, 0.62]} pos={[0, 0.94, 0]} color="#785B46" />
        <Cyl r={0.07} h={0.04} pos={[-0.36, 0.99, 0.04]} color="#B89658" />
        <Cyl r={0.016} h={0.26} pos={[-0.36, 1.12, 0.04]} color="#B89658" />
        <Box size={[0.24, 0.11, 0.16]} pos={[-0.36, 1.25, 0.06]} rot={[0.18, 0, 0]} color="#4B785E" />
        <pointLight position={[-0.36, 1.16, 0.14]} color="#FFD89A" intensity={2.4} distance={4.5} decay={1.8} />
        <DrinkMugProp pos={[0.28, 0.97, 0.08]} seed={4409} steam={true} time={time} />
      </group>

      <mesh position={[0.68, 0.008, -0.36]} rotation={[-Math.PI / 2, 0, -0.18]} layers={LAYER_FX}>
        <planeGeometry args={[1.48, 2.25]} />
        <meshBasicMaterial color="#FFE6B4" transparent opacity={0.22} />
      </mesh>
      <mesh position={[2.22, 0.008, -0.28]} rotation={[-Math.PI / 2, 0, -0.18]} layers={LAYER_FX}>
        <planeGeometry args={[1.22, 2.05]} />
        <meshBasicMaterial color="#FFE6B4" transparent opacity={0.18} />
      </mesh>

      <group position={[-0.72, 0, -1.52]}>
        <Box size={[0.88, 0.72, 0.54]} pos={[0, 0.36, 0]} color="#765A44" />
        <Box size={[0.96, 0.05, 0.60]} pos={[0, 0.74, 0]} color="#8C6C52" />
        <Box size={[0.26, 0.05, 0.34]} pos={[-0.22, 0.79, 0.04]} rot={[0, 0.14, 0]} color="#4F7496" />
        <Box size={[0.24, 0.045, 0.31]} pos={[-0.20, 0.84, 0.03]} rot={[0, -0.09, 0]} color="#C26E54" />
        <Cyl r={0.08} r2={0.09} h={0.03} pos={[0.22, 0.78, -0.04]} color="#68503C" />
        <Cyl r={0.012} h={0.16} pos={[0.22, 0.87, -0.04]} color="#B8985C" />
        <mesh position={[0.22, 0.98, -0.04]} castShadow>
          <sphereGeometry args={[0.11, 14, 12]} />
          <meshStandardMaterial color="#7BA0B4" roughness={0.85} />
        </mesh>
      </group>

      {[-0.45, 1.85].map((lx, lIdx) => (
        <group key={`shop-pendant-${lIdx}`} position={[lx, 3.82, -1.15]}>
          <Cyl r={0.008} h={0.78} pos={[0, -0.39, 0]} color="#36322E" />
          <Cyl r={0.12} r2={0.22} h={0.14} pos={[0, -0.82, 0]} color="#62786A" />
          <mesh position={[0, -0.89, 0]} layers={LAYER_FX}>
            <sphereGeometry args={[0.048, 10, 8]} />
            <meshBasicMaterial color="#FFF0C6" />
          </mesh>
        </group>
      ))}

      <WallPosterCluster pos={[0.92, 2.24, -3.24]} />
      <AtmosphericParticles3D variant="dust-motes" count={26} span={[6.4, 3.0, 4.8]} center={[0.5, 1.5, -0.8]} time={time} seed={4405} />
    </group>
  );
};

export const SurrealMirrorSeaSunkenDraftsArchiveSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const boats: Array<{ pos: V3; rotY?: number; glow?: string }> = [
    { pos: [-2.4, 0, -1.6], rotY: 0.42, glow: "#FFD898" },
    { pos: [-1.5, 0, -2.8], rotY: -0.28, glow: "#FFD898" },
    { pos: [-0.6, 0, -3.9], rotY: 0.65 },
    { pos: [0.85, 0, -1.4], rotY: -0.52, glow: "#FFE2AE" },
    { pos: [1.75, 0, -2.5], rotY: 0.34, glow: "#FFD898" },
    { pos: [2.65, 0, -3.8], rotY: -0.18 },
    { pos: [-3.2, 0, -4.4], rotY: 0.24 },
    { pos: [0.35, 0, -5.2], rotY: 0.48, glow: "#FFD898" },
    { pos: [3.1, 0, -1.9], rotY: -0.64 },
    { pos: [-1.85, 0, -0.55], rotY: 0.16, glow: "#FFE2AE" },
    { pos: [1.42, 0, -0.35], rotY: -0.38 },
    { pos: [-0.95, 0, -6.1], rotY: 0.55 },
  ];

  return (
    <group>
      <mesh position={[0, 8.8, -22]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#4D6282" />
      </mesh>
      <mesh position={[0, 2.8, -21.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 8.2]} />
        <meshBasicMaterial color="#9E8A98" transparent opacity={0.44} />
      </mesh>
      <mesh position={[2.8, 5.6, -21.0]} layers={LAYER_FX}>
        <circleGeometry args={[1.15, 24]} />
        <meshBasicMaterial color="#F6EFE0" transparent opacity={0.68} />
      </mesh>

      <SurrealMirrorWaterFloor
        time={time}
        color="#3B4E68"
        rippleCenters={[
          [-0.15, -0.52],
          [1.45, -2.2],
          [-1.85, -1.9],
        ]}
        paperBoats={boats}
      />

      {Array.from({ length: 8 }).map((_, idx) => (
        <group key={`causeway-stone-${idx}`} position={[-1.05 + idx * 0.16, 0, 0.72 - idx * 0.24]}>
          <Box
            size={[0.74 + (idx % 2) * 0.12, 0.09, 0.42]}
            pos={[0, 0.02, 0]}
            rot={[0, (idx % 3 - 1) * 0.08, 0]}
            color="#6E7888"
          />
        </group>
      ))}

      {[-3.8, 3.8, -4.6, 4.6].map((px, pIdx) => {
        const pz = pIdx < 2 ? -3.4 : -8.2;
        return (
          <group key={`sea-post-${pIdx}`} position={[px, 0, pz]}>
            <Cyl r={0.075} r2={0.055} h={4.6} pos={[0, 2.2, 0]} color="#4E423A" />
            <Box size={[0.92, 0.07, 0.07]} pos={[0, 4.15, 0]} color="#5C4E44" />
            <Cyl r={0.03} h={0.12} pos={[-0.36, 4.24, 0]} color="#9EB2C8" />
            <Cyl r={0.03} h={0.12} pos={[0.36, 4.24, 0]} color="#9EB2C8" />
            <mesh position={[0, 3.76, 0.14]} layers={LAYER_FX}>
              <sphereGeometry args={[0.075, 10, 10]} />
              <meshBasicMaterial color="#FFE6B0" />
            </mesh>
            <mesh position={[0, 3.76, 0.14]} layers={LAYER_FX}>
              <sphereGeometry args={[0.32, 12, 10]} />
              <meshBasicMaterial color="#FFD68E" transparent opacity={0.20} depthWrite={false} />
            </mesh>
          </group>
        );
      })}
      <OverheadWires y={4.2} spanX={9.2} zPositions={[-3.4, -8.2]} sag={0.48} />

      {[-2.65, 2.35].map((ax, aIdx) => (
        <group key={`sunken-shelf-${aIdx}`} position={[ax, -0.18, -4.6 - aIdx * 1.1]} rotation={[0.06, aIdx === 0 ? 0.32 : -0.36, aIdx === 0 ? 0.05 : -0.04]}>
          <Box size={[1.06, 1.72, 0.34]} pos={[0, 0.86, 0]} color="#58493E" />
          {[0.44, 0.92, 1.38].map((sy, sIdx) => (
            <Box key={`s-plank-${sIdx}`} size={[0.98, 0.04, 0.32]} pos={[0, sy, 0.02]} color="#6C5A4C" />
          ))}
          {[0, 1, 2, 3].map((bIdx) => (
            <Box
              key={`s-folder-${bIdx}`}
              size={[0.14, 0.28, 0.24]}
              pos={[-0.30 + bIdx * 0.20, 1.08, 0.03]}
              rot={[0, 0, bIdx === 3 ? -0.18 : 0]}
              color={bIdx % 2 === 0 ? "#8298B0" : "#C8B89E"}
            />
          ))}
        </group>
      ))}

      <SurrealFloatingFrames time={time} seed={4406} count={6} warmColor="#F6CF8E" />
      {[-1.35, 1.18, 2.42].map((bx, bIdx) => (
        <group key={`sea-piling-${bIdx}`} position={[bx, 0, -1.85 - bIdx * 1.15]}>
          <Cyl r={0.065} r2={0.058} h={0.72} pos={[0, 0.32, 0]} color="#5A4A3E" />
          <Cyl r={0.072} h={0.04} pos={[0, 0.68, 0]} color="#705D4E" />
          <Box size={[0.14, 0.16, 0.14]} pos={[0, 0.78, 0]} color="#F4EAD8" />
          <mesh position={[0, 0.78, 0]} layers={LAYER_FX}>
            <sphereGeometry args={[0.18, 12, 10]} />
            <meshBasicMaterial color="#FFD692" transparent opacity={0.22} depthWrite={false} />
          </mesh>
        </group>
      ))}
      <AtmosphericParticles3D variant="fireflies" count={34} span={[9.6, 3.8, 7.6]} center={[0, 1.7, -2.6]} time={time} seed={4406} />
    </group>
  );
};
