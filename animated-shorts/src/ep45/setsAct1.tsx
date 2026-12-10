import React from "react";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look } from "../engine/Stage";
import {
  chiaroscuroWallLook,
  lonelyNightRoomLook,
  nostalgicDuskLook,
  rainyDuskStreetLook,
} from "../engine/ling/moods";
import {
  AtmosphericParticles3D,
  DrinkMugProp,
  OverheadWires,
  PainterlyTree,
  ProceduralNPC,
  RoomTrim,
  StreetLampProp,
  StreetNoodleCartProp,
  SurrealFloatingFrames,
  UrbanApartmentFacade,
  VintageBicycleProp,
  WallACUnit,
} from "../engine/ling/decor3d";

export const midnightNoodleCornerLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#4B5E7A",
  fogNear: 7.2,
  fogFar: 30,
  sun: { pos: [-2.4, 5.2, 2.8], color: "#F6CD90", intensity: 1.46, shadow: 14 },
  hemi: { sky: "#7E94B6", ground: "#4E586A", intensity: 0.84 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.38,
};

export const rainCurtainTarpaulinLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#4E617D",
  fogNear: 6.8,
  fogFar: 28,
  sun: { pos: [1.8, 4.8, 3.2], color: "#F8D298", intensity: 1.48, shadow: 12 },
  hemi: { sky: "#8398BA", ground: "#525A6B", intensity: 0.85 },
  ambient: 0.19,
  exposure: 1.00,
  bloom: 0.49,
  aperture: 0.42,
};

export const reunionBanquetAmberLook: Look = {
  ...nostalgicDuskLook,
  fog: "#6E625C",
  fogNear: 7.0,
  fogFar: 27,
  sun: { pos: [-1.8, 5.0, 3.4], color: "#FFD69C", intensity: 1.48, shadow: 13 },
  hemi: { sky: "#C6B2A4", ground: "#5C565E", intensity: 0.84 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.48,
  aperture: 0.42,
};

export const porcelainMaskGalleryLook: Look = {
  ...chiaroscuroWallLook,
  fog: "#4D5568",
  fogNear: 6.8,
  fogFar: 28,
  sun: { pos: [1.4, 4.8, 3.8], color: "#F4CE98", intensity: 1.38, shadow: 13 },
  hemi: { sky: "#9AA8C0", ground: "#4F4D58", intensity: 0.82 },
  ambient: 0.18,
  exposure: 0.99,
  bloom: 0.48,
  aperture: 0.36,
};

export const parentsKitchenThresholdLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#5A5864",
  fogNear: 6.4,
  fogFar: 25,
  sun: { pos: [-2.2, 4.6, 3.0], color: "#F7CF94", intensity: 1.44, shadow: 12 },
  hemi: { sky: "#9AA6BC", ground: "#5B5350", intensity: 0.84 },
  ambient: 0.19,
  exposure: 1.00,
  bloom: 0.47,
  aperture: 0.38,
};

export const MidnightNoodleTarpaulinArrivalSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const rippleA = (time * 0.58) % 1;
  const rippleB = (time * 0.58 + 0.48) % 1;
  const valenceSway = Math.sin(time * 2.1) * 0.035;

  return (
    <group>
      <mesh position={[0, 9.5, -21]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#4F6586" />
      </mesh>
      <UrbanApartmentFacade pos={[-5.4, 3.8, -10.8]} width={10.4} height={7.6} seed={4501} isNight={true} floors={4} cols={4} />
      <UrbanApartmentFacade pos={[5.6, 3.8, -11.6]} width={10.8} height={7.6} seed={4502} isNight={true} floors={4} cols={5} />
      <OverheadWires y={5.1} spanX={15.2} zPositions={[-3.6, -7.2, -10.2]} sag={0.44} />
      <PainterlyTree pos={[-5.5, 0, -4.4]} seed={4511} mood="rainy" scale={1.12} time={time} />
      <PainterlyTree pos={[5.6, 0, -5.2]} seed={4512} mood="rainy" scale={1.06} time={time} />

      <Box size={[18.0, 0.26, 6.2]} pos={[0, -0.13, -0.4]} color="#768292" />
      <Box size={[18.0, 0.24, 7.0]} pos={[0, -0.21, 5.8]} color="#556173" />
      <Box size={[18.0, 0.18, 0.26]} pos={[0, -0.04, 2.55]} color="#8F9AA9" />
      {Array.from({ length: 14 }).map((_, idx) => (
        <Box
          key={`curb-seg-${idx}`}
          size={[0.03, 0.19, 0.28]}
          pos={[-6.5 + idx * 1.0, -0.035, 2.55]}
          color="#3E4654"
          shadow={false}
        />
      ))}
      {Array.from({ length: 13 }).map((_, idx) => (
        <Box
          key={`tile-line-${idx}`}
          size={[0.024, 0.01, 5.6]}
          pos={[-6.0 + idx * 1.0, 0.004, -0.3]}
          color="#465060"
          shadow={false}
        />
      ))}

      <Box size={[9.6, 3.8, 0.26]} pos={[-0.4, 1.9, -2.65]} color="#8C837A" />
      <Box size={[9.6, 0.34, 0.30]} pos={[-0.4, 0.17, -2.62]} color="#68635E" />
      {[-3.4, -1.2, 1.4, 3.4].map((sx, sIdx) => (
        <group key={`shutter-bay-${sIdx}`} position={[sx, 1.54, -2.49]}>
          <Box size={[1.76, 2.42, 0.05]} pos={[0, 0, 0]} color="#6D7888" />
          {Array.from({ length: 11 }).map((_, rIdx) => (
            <Box
              key={`rib-${rIdx}`}
              size={[1.68, 0.025, 0.02]}
              pos={[0, -1.04 + rIdx * 0.21, 0.032]}
              color="#4E5868"
              shadow={false}
            />
          ))}
          <Box size={[1.84, 0.12, 0.14]} pos={[0, 1.26, 0.04]} color="#535D6C" />
        </group>
      ))}
      <WallACUnit pos={[-2.35, 3.15, -2.38]} />
      <WallACUnit pos={[2.45, 3.08, -2.38]} />
      <Cyl r={0.042} h={3.75} pos={[4.15, 1.88, -2.46]} color="#5E6876" />
      <Box size={[0.32, 0.44, 0.16]} pos={[0.25, 1.86, -2.46]} color="#7D8694" />

      <StreetNoodleCartProp pos={[-1.96, 0, -1.06]} rotY={0.18} time={time} />

      <group position={[0.12, 0, -0.46]}>
        {([-1.08, 1.18] as const).map((px) =>
          ([-1.04, 1.02] as const).map((pz, zIdx) => (
            <Cyl key={`tarp-pole-${px}-${zIdx}`} r={0.024} h={2.52} pos={[px, 1.26, pz]} color="#56493E" />
          ))
        )}
        <Cyl r={0.018} h={2.32} pos={[0.05, 2.48, -1.04]} rot={[0, 0, Math.PI / 2]} color="#56493E" />
        <Cyl r={0.018} h={2.32} pos={[0.05, 2.34, 1.02]} rot={[0, 0, Math.PI / 2]} color="#56493E" />
        <group position={[0.05, 2.44, -0.01]} rotation={[0.07, 0, 0]}>
          {Array.from({ length: 9 }).map((_, stIdx) => (
            <Box
              key={`canopy-stripe-${stIdx}`}
              size={[0.27, 0.04, 2.28]}
              pos={[-1.08 + stIdx * 0.27, 0, 0]}
              color={stIdx % 2 === 0 ? "#8C4C42" : "#4E6680"}
            />
          ))}
        </group>
        {Array.from({ length: 9 }).map((_, fIdx) => (
          <Box
            key={`fringe-${fIdx}`}
            size={[0.25, 0.18, 0.025]}
            pos={[-1.08 + fIdx * 0.27, 2.26, 1.12]}
            rot={[valenceSway, 0, 0]}
            color={fIdx % 2 === 0 ? "#8C4C42" : "#4E6680"}
          />
        ))}
        <Cyl r={0.008} h={0.32} pos={[0.08, 2.24, -0.12]} color="#323842" />
        <mesh position={[0.08, 2.05, -0.12]} layers={LAYER_FX}>
          <sphereGeometry args={[0.055, 12, 10]} />
          <meshBasicMaterial color="#FFF2C6" />
        </mesh>
        <mesh position={[0.08, 2.05, -0.12]} layers={LAYER_FX}>
          <sphereGeometry args={[0.26, 14, 10]} />
          <meshBasicMaterial color="#FFD996" transparent opacity={0.22} depthWrite={false} />
        </mesh>
        <pointLight position={[0.08, 1.98, -0.05]} color="#F7C980" intensity={3.1} distance={6.2} decay={1.8} />
      </group>

      <group position={[0.06, 0, -0.24]}>
        <Box size={[1.52, 0.045, 0.56]} pos={[0, 0.72, 0]} color="#AEB8C4" />
        <Box size={[1.54, 0.025, 0.58]} pos={[0, 0.695, 0]} color="#7D8794" />
        {([-0.68, 0.68] as const).map((lx) =>
          ([-0.23, 0.23] as const).map((lz, kIdx) => (
            <Cyl key={`fleg-${lx}-${kIdx}`} r={0.016} h={0.70} pos={[lx, 0.35, lz]} color="#6A7380" />
          ))
        )}
        <Cyl r={0.045} r2={0.05} h={0.13} pos={[0.04, 0.805, 0.08]} color="#6E523F" />
        <Cyl r={0.006} h={0.19} pos={[0.03, 0.86, 0.08]} rot={[0.08, 0, 0.12]} color="#C8A678" />
        <Cyl r={0.006} h={0.19} pos={[0.05, 0.86, 0.07]} rot={[-0.08, 0, -0.10]} color="#C8A678" />
        <Cyl r={0.036} h={0.12} pos={[0.56, 0.80, 0.06]} color="#8E4E3E" />
        <Cyl r={0.032} h={0.11} pos={[0.65, 0.795, -0.04]} color="#536E5E" />
        <Box size={[0.14, 0.08, 0.10]} pos={[-0.58, 0.78, 0.08]} color="#607890" />
        <Box size={[0.09, 0.04, 0.07]} pos={[-0.58, 0.83, 0.08]} color="#F2EDE4" />

        <group position={[0.42, 0.745, -0.04]}>
          <Cyl r={0.105} r2={0.068} h={0.085} pos={[0, 0.042, 0]} color="#EFE9DD" />
          <Cyl r={0.092} r2={0.092} h={0.015} pos={[0, 0.072, 0]} color="#C89352" />
          {[0, 1].map((sIdx) => {
            const p = (time * 0.5 + sIdx * 0.5) % 1;
            return (
              <mesh key={`sbowl-${sIdx}`} position={[Math.sin(p * 4) * 0.03, 0.12 + p * 0.28, 0]} layers={LAYER_FX}>
                <sphereGeometry args={[0.028 + p * 0.03, 8, 8]} />
                <meshBasicMaterial color="#FFFDF7" transparent opacity={(1 - p) * 0.30} depthWrite={false} />
              </mesh>
            );
          })}
        </group>
      </group>

      {([-0.38, 0.48] as const).map((sx, idx) => (
        <group key={`stool-${idx}`} position={[sx, 0, -0.66]}>
          <Box size={[0.31, 0.045, 0.31]} pos={[0, 0.43, 0]} color={idx === 0 ? "#8E4B42" : "#4A6680"} />
          {([-0.12, 0.12] as const).map((lx) =>
            ([-0.12, 0.12] as const).map((lz, lIdx) => (
              <Box
                key={`sleg-${lx}-${lIdx}`}
                size={[0.032, 0.42, 0.032]}
                pos={[lx, 0.21, lz]}
                rot={[lz * 0.35, 0, -lx * 0.35]}
                color={idx === 0 ? "#783E36" : "#3E566C"}
              />
            ))
          )}
        </group>
      ))}

      <group position={[-2.95, 0, -1.72]}>
        <Box size={[0.46, 0.28, 0.36]} pos={[0, 0.14, 0]} color="#4E6882" />
        <Box size={[0.46, 0.28, 0.36]} pos={[0.03, 0.42, -0.02]} rot={[0, 0.08, 0]} color="#8C5246" />
        <Cyl r={0.14} h={0.44} pos={[0.52, 0.22, 0.08]} color="#5C6878" />
      </group>

      <VintageBicycleProp pos={[2.55, 0, -1.68]} rotY={-0.28} frameColor="#587086" hasCrate={true} />
      <StreetLampProp pos={[3.65, 0, 1.95]} rotY={-2.4} height={4.3} lit={true} />

      <mesh position={[0.45, 0.008, 1.45]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.6, 0.72, 1]} layers={LAYER_FX}>
        <circleGeometry args={[0.88, 24]} />
        <meshBasicMaterial color="#E6BD80" transparent opacity={0.20} />
      </mesh>
      <mesh position={[0.45, 0.011, 1.45]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <ringGeometry args={[0.16 + rippleA * 0.66, 0.185 + rippleA * 0.66, 24]} />
        <meshBasicMaterial color="#DCEAF8" transparent opacity={(1 - rippleA) * 0.34} />
      </mesh>
      <mesh position={[-1.05, 0.011, 1.85]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <ringGeometry args={[0.14 + rippleB * 0.54, 0.162 + rippleB * 0.54, 24]} />
        <meshBasicMaterial color="#DCEAF8" transparent opacity={(1 - rippleB) * 0.30} />
      </mesh>

      <ProceduralNPC lane={[[-13.5, 0, 3.6], [13.5, 0, 3.6]]} speed={0.82} seed={4521} isBlank={true} time={time} />
    </group>
  );
};

export const ParallelPlasticStoolsFacingRainSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const dropPhase = (time * 0.75) % 1;
  const fringeSway = Math.sin(time * 1.9) * 0.03;

  return (
    <group>
      <mesh position={[0, 9.2, -19]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#4D6384" />
      </mesh>
      <UrbanApartmentFacade pos={[-4.8, 3.8, -9.8]} width={9.8} height={7.6} seed={4503} isNight={true} floors={4} cols={4} />
      <UrbanApartmentFacade pos={[5.1, 3.8, -10.4]} width={10.2} height={7.6} seed={4504} isNight={true} floors={4} cols={4} />
      <OverheadWires y={4.9} spanX={13.6} zPositions={[-3.2, -6.4, -9.0]} sag={0.40} />

      <Box size={[15.0, 0.26, 6.4]} pos={[0, -0.13, -0.4]} color="#778394" />
      <Box size={[15.0, 0.22, 5.4]} pos={[0, -0.19, 5.0]} color="#556173" />
      <Box size={[15.0, 0.16, 0.24]} pos={[0, -0.04, 2.32]} color="#8E99A8" />
      <Box size={[9.2, 3.7, 0.26]} pos={[0, 1.85, -2.52]} color="#8A8178" />
      <Box size={[9.2, 0.30, 0.30]} pos={[0, 0.15, -2.49]} color="#66605B" />

      {[-2.8, 2.6].map((wx, idx) => (
        <group key={`back-shutter-${idx}`} position={[wx, 1.52, -2.36]}>
          <Box size={[1.86, 2.38, 0.05]} pos={[0, 0, 0]} color="#6B7686" />
          {Array.from({ length: 10 }).map((_, rIdx) => (
            <Box
              key={`srib-${rIdx}`}
              size={[1.76, 0.025, 0.02]}
              pos={[0, -0.98 + rIdx * 0.21, 0.03]}
              color="#4D5766"
              shadow={false}
            />
          ))}
        </group>
      ))}

      <StreetNoodleCartProp pos={[-1.82, 0, -1.04]} rotY={0.14} time={time} />

      <group position={[0.10, 0, -0.44]}>
        {([-1.14, 1.22] as const).map((px) =>
          ([-1.06, 1.08] as const).map((pz, zIdx) => (
            <Cyl key={`p2-${px}-${zIdx}`} r={0.024} h={2.50} pos={[px, 1.25, pz]} color="#56483C" />
          ))
        )}
        <group position={[0.04, 2.42, 0.01]} rotation={[0.08, 0, 0]}>
          {Array.from({ length: 9 }).map((_, stIdx) => (
            <Box
              key={`st2-${stIdx}`}
              size={[0.28, 0.04, 2.34]}
              pos={[-1.08 + stIdx * 0.28, 0, 0]}
              color={stIdx % 2 === 0 ? "#8E4C42" : "#4C647E"}
            />
          ))}
        </group>
        {Array.from({ length: 9 }).map((_, fIdx) => (
          <group key={`fr2-${fIdx}`} position={[-1.08 + fIdx * 0.28, 2.22, 1.16]}>
            <Box
              size={[0.26, 0.20, 0.024]}
              pos={[0, 0, 0]}
              rot={[fringeSway, 0, 0]}
              color={fIdx % 2 === 0 ? "#8E4C42" : "#4C647E"}
            />
            <mesh position={[0, -0.14 - ((dropPhase + fIdx * 0.17) % 1) * 0.55, 0.02]} layers={LAYER_FX}>
              <sphereGeometry args={[0.014, 6, 6]} />
              <meshBasicMaterial color="#DCEAF8" transparent opacity={0.58} />
            </mesh>
          </group>
        ))}
        <Cyl r={0.008} h={0.30} pos={[0.06, 2.24, -0.10]} color="#303640" />
        <mesh position={[0.06, 2.06, -0.10]} layers={LAYER_FX}>
          <sphereGeometry args={[0.055, 12, 10]} />
          <meshBasicMaterial color="#FFF3CA" />
        </mesh>
        <pointLight position={[0.06, 1.98, -0.02]} color="#F8CA82" intensity={3.3} distance={6.4} decay={1.8} />
      </group>

      <group position={[0.06, 0, -0.24]}>
        <Box size={[1.52, 0.045, 0.56]} pos={[0, 0.72, 0]} color="#B0BAC6" />
        <Box size={[1.54, 0.024, 0.58]} pos={[0, 0.695, 0]} color="#7D8794" />
        {([-0.68, 0.68] as const).map((lx) =>
          ([-0.23, 0.23] as const).map((lz, kIdx) => (
            <Cyl key={`tleg2-${lx}-${kIdx}`} r={0.016} h={0.70} pos={[lx, 0.35, lz]} color="#687280" />
          ))
        )}
        {([-0.42, 0.42] as const).map((bx, bIdx) => (
          <group key={`noodle-bowl-${bIdx}`} position={[bx, 0.745, -0.04]}>
            <Cyl r={0.108} r2={0.070} h={0.088} pos={[0, 0.044, 0]} color="#F0EAE0" />
            <Cyl r={0.095} r2={0.095} h={0.014} pos={[0, 0.076, 0]} color="#C89250" />
            {[0, 1, 2].map((sIdx) => {
              const p = (time * 0.48 + sIdx * 0.33 + bIdx * 0.2) % 1;
              return (
                <mesh
                  key={`st-${sIdx}`}
                  position={[Math.sin(p * 4.5 + bIdx) * 0.032, 0.12 + p * 0.34, 0]}
                  layers={LAYER_FX}
                >
                  <sphereGeometry args={[0.026 + p * 0.032, 8, 8]} />
                  <meshBasicMaterial color="#FFFDF7" transparent opacity={(1 - p) * 0.32} depthWrite={false} />
                </mesh>
              );
            })}
          </group>
        ))}
        <Cyl r={0.044} r2={0.048} h={0.13} pos={[0.0, 0.805, 0.08]} color="#6E523E" />
        <Cyl r={0.006} h={0.19} pos={[-0.01, 0.86, 0.08]} rot={[0.06, 0, 0.14]} color="#CAA77A" />
        <Cyl r={0.006} h={0.19} pos={[0.01, 0.86, 0.07]} rot={[-0.06, 0, -0.12]} color="#CAA77A" />
        <Cyl r={0.036} h={0.12} pos={[0.16, 0.80, 0.10]} color="#8C4D3D" />
        <Box size={[0.13, 0.08, 0.10]} pos={[-0.18, 0.78, 0.10]} color="#5C748C" />
      </group>

      {([-0.38, 0.48] as const).map((sx, idx) => (
        <group key={`p-stool-${idx}`} position={[sx, 0, -0.66]}>
          <Box size={[0.31, 0.045, 0.31]} pos={[0, 0.43, 0]} color={idx === 0 ? "#8E4B42" : "#4A6680"} />
          {([-0.12, 0.12] as const).map((lx) =>
            ([-0.12, 0.12] as const).map((lz, lIdx) => (
              <Box
                key={`psleg-${lx}-${lIdx}`}
                size={[0.032, 0.42, 0.032]}
                pos={[lx, 0.21, lz]}
                rot={[lz * 0.35, 0, -lx * 0.35]}
                color={idx === 0 ? "#783E36" : "#3E566C"}
              />
            ))
          )}
        </group>
      ))}

      <Box size={[0.18, 0.36, 0.48]} pos={[-0.66, 0.18, -0.64]} rot={[0, 0.14, 0]} color="#6E503B" />
      <Cyl r={0.028} h={0.62} pos={[-0.64, 0.38, -0.44]} rot={[0.25, 0, -0.18]} color="#3E546E" />
      <StreetLampProp pos={[3.15, 0, 1.72]} rotY={-2.5} height={4.2} lit={true} />
    </group>
  );
};

export const TenYearReunionBanquetForcedFineSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const lazySusanRot = time * 0.18;

  return (
    <group>
      <Box size={[9.6, 0.20, 7.6]} pos={[0, -0.10, -0.8]} color="#8C735E" />
      {Array.from({ length: 14 }).map((_, idx) => (
        <Box
          key={`plank-${idx}`}
          size={[0.022, 0.008, 7.2]}
          pos={[-4.2 + idx * 0.65, 0.004, -0.8]}
          color="#6A5442"
          shadow={false}
        />
      ))}
      <Box size={[9.6, 4.1, 0.24]} pos={[0, 2.05, -3.15]} color="#B8AA98" />
      <Box size={[9.6, 1.15, 0.06]} pos={[0, 0.58, -3.02]} color="#7B624E" />
      <Box size={[0.24, 4.1, 7.6]} pos={[-4.55, 2.05, -0.8]} color="#AE9F8D" />
      <Box size={[0.24, 4.1, 7.6]} pos={[4.55, 2.05, -0.8]} color="#AE9F8D" />
      <RoomTrim w={9.1} d={7.2} h={4.05} backZ={-3.12} leftX={-4.52} color="#5D4838" />

      {[-1.85, 1.85].map((wx, wIdx) => (
        <group key={`banquet-win-${wIdx}`} position={[wx, 2.15, -3.01]}>
          <Box size={[1.48, 1.56, 0.08]} pos={[0, 0, 0]} color="#634D3C" />
          <mesh position={[0, 0, 0.045]} layers={LAYER_FX}>
            <planeGeometry args={[1.30, 1.38]} />
            <meshBasicMaterial color="#4D6486" />
          </mesh>
          {[-0.36, 0.02, 0.38].map((bx, bIdx) => (
            <mesh key={`bokeh-${bIdx}`} position={[bx, -0.18 + (bIdx % 2) * 0.28, 0.05]} layers={LAYER_FX}>
              <circleGeometry args={[0.075, 12]} />
              <meshBasicMaterial color="#F8CF88" transparent opacity={0.62} />
            </mesh>
          ))}
          <Box size={[1.44, 0.05, 0.09]} pos={[0, 0, 0.02]} color="#634D3C" />
          <Box size={[0.05, 1.52, 0.09]} pos={[0, 0, 0.02]} color="#634D3C" />
        </group>
      ))}

      <group position={[0, 2.25, -3.01]}>
        <Box size={[1.16, 0.84, 0.06]} pos={[0, 0, 0]} color="#664E3C" />
        <mesh position={[0, 0, 0.036]} layers={LAYER_FX}>
          <planeGeometry args={[1.00, 0.68]} />
          <meshBasicMaterial color="#D8C8AE" />
        </mesh>
        <mesh position={[-0.22, -0.06, 0.04]} layers={LAYER_FX}>
          <circleGeometry args={[0.15, 14]} />
          <meshBasicMaterial color="#8E6C56" />
        </mesh>
        <mesh position={[0.20, 0.05, 0.04]} layers={LAYER_FX}>
          <circleGeometry args={[0.18, 14]} />
          <meshBasicMaterial color="#6D8070" />
        </mesh>
      </group>

      <group position={[-3.65, 0, -2.55]}>
        <Cyl r={0.18} r2={0.22} h={0.05} pos={[0, 0.025, 0]} color="#5A4535" />
        <Cyl r={0.028} h={1.78} pos={[0, 0.89, 0]} color="#5A4535" />
        <Box size={[0.24, 0.58, 0.16]} pos={[-0.12, 1.34, 0.04]} rot={[0, 0, 0.08]} color="#4F657E" />
        <Box size={[0.22, 0.52, 0.14]} pos={[0.13, 1.30, -0.03]} rot={[0, 0, -0.07]} color="#8C5A4C" />
      </group>

      <group position={[3.45, 0, -2.52]}>
        <Box size={[1.28, 0.92, 0.46]} pos={[0, 0.46, 0]} color="#68503E" />
        <Box size={[1.34, 0.05, 0.50]} pos={[0, 0.94, 0]} color="#7D624D" />
        <Cyl r={0.042} h={0.26} pos={[-0.36, 1.09, 0]} color="#4E6858" />
        <Cyl r={0.042} h={0.26} pos={[-0.22, 1.09, 0.04]} color="#7A4C44" />
        <DrinkMugProp pos={[0.24, 0.96, 0.02]} seed={4531} steam={true} time={time} />
      </group>

      {[-0.74, 0.74].map((lx, idx) => (
        <group key={`pendant-${idx}`} position={[lx, 2.52, -0.88]}>
          <Cyl r={0.008} h={1.25} pos={[0, 0.62, 0]} color="#342E2A" />
          <Cyl r={0.14} r2={0.26} h={0.18} pos={[0, 0.06, 0]} color="#B88754" />
          <mesh position={[0, -0.02, 0]} layers={LAYER_FX}>
            <sphereGeometry args={[0.065, 12, 10]} />
            <meshBasicMaterial color="#FFF3CA" />
          </mesh>
          <mesh position={[0, -0.03, 0]} layers={LAYER_FX}>
            <sphereGeometry args={[0.28, 14, 10]} />
            <meshBasicMaterial color="#FFD892" transparent opacity={0.20} depthWrite={false} />
          </mesh>
          <pointLight position={[0, -0.10, 0]} color="#F8CA82" intensity={2.6} distance={5.6} decay={1.8} />
        </group>
      ))}

      <group position={[0, 0, -0.88]}>
        <Box size={[2.46, 0.06, 0.68]} pos={[0, 0.74, 0]} color="#7A5D47" />
        <Box size={[2.38, 0.04, 0.60]} pos={[0, 0.70, 0]} color="#5F4736" />
        {([-1.14, 1.14] as const).map((lx) =>
          ([-0.28, 0.28] as const).map((lz, kIdx) => (
            <Box key={`bleg-${lx}-${kIdx}`} size={[0.065, 0.70, 0.065]} pos={[lx, 0.35, lz]} color="#5A4333" />
          ))
        )}
        <group position={[0.05, 0.775, 0]} rotation={[0, lazySusanRot, 0]}>
          <Cyl r={0.25} h={0.022} pos={[0, 0.011, 0]} color="#9E8D7B" />
          <Cyl r={0.09} r2={0.06} h={0.055} pos={[-0.11, 0.045, 0.06]} color="#EAE3D5" />
          <Cyl r={0.08} r2={0.08} h={0.014} pos={[-0.11, 0.065, 0.06]} color="#B86B4B" />
          <Cyl r={0.09} r2={0.06} h={0.055} pos={[0.12, 0.045, -0.05]} color="#EAE3D5" />
          <Cyl r={0.08} r2={0.08} h={0.014} pos={[0.12, 0.065, -0.05]} color="#6C8C68" />
        </group>
        {[-0.88, -0.38, 0.48, 0.92].map((px, pIdx) => (
          <group key={`setting-${pIdx}`} position={[px, 0.775, pIdx === 0 || pIdx === 3 ? 0.04 : -0.18]}>
            <Cyl r={0.085} h={0.014} pos={[0, 0.007, 0]} color="#EFEAE0" />
            <Cyl r={0.028} r2={0.024} h={0.095} pos={[0.11, 0.048, 0.03]} color="#E6C27A" />
          </group>
        ))}
      </group>

      {[
        { x: -0.38, z: -1.40, ry: 0 },
        { x: 0.48, z: -1.40, ry: 0 },
        { x: -1.42, z: -0.88, ry: Math.PI / 2 },
        { x: 1.42, z: -0.88, ry: -Math.PI / 2 },
      ].map((ch, cIdx) => (
        <group key={`bchair-${cIdx}`} position={[ch.x, 0, ch.z]} rotation={[0, ch.ry, 0]}>
          <Box size={[0.42, 0.045, 0.40]} pos={[0, 0.45, 0]} color="#6B513E" />
          <Box size={[0.40, 0.38, 0.04]} pos={[0, 0.67, -0.18]} color="#6B513E" />
          {([-0.17, 0.17] as const).map((lx) =>
            ([-0.16, 0.16] as const).map((lz, lIdx) => (
              <Box key={`cleg-${lx}-${lIdx}`} size={[0.04, 0.44, 0.04]} pos={[lx, 0.22, lz]} color="#533E2F" />
            ))
          )}
        </group>
      ))}
    </group>
  );
};

export const SurrealPorcelainMaskGallerySet: React.FC<{
  time: number;
  u: number;
  heroPos: [number, number, number];
}> = ({ time, heroPos }) => {
  const stands = [
    { x: -1.68, z: -0.45, h: 2.28, sway: 0.04 },
    { x: 1.68, z: -0.65, h: 2.34, sway: -0.04 },
    { x: -1.82, z: -2.15, h: 2.42, sway: 0.03 },
    { x: 1.82, z: -2.35, h: 2.38, sway: -0.03 },
    { x: -1.96, z: -3.95, h: 2.48, sway: 0.04 },
    { x: 1.96, z: -4.15, h: 2.45, sway: -0.04 },
  ];

  return (
    <group>
      <mesh position={[0, 9.0, -20]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#4C5872" />
      </mesh>
      <Box size={[18.0, 0.22, 18.0]} pos={[0, -0.11, -3.5]} color="#6C7484" />
      {Array.from({ length: 15 }).map((_, idx) => (
        <Box
          key={`aisle-plank-${idx}`}
          size={[2.6, 0.015, 0.42]}
          pos={[0, 0.008, 2.2 - idx * 0.72]}
          color={idx % 2 === 0 ? "#857363" : "#7A695A"}
        />
      ))}

      <SurrealFloatingFrames time={time} seed={4505} count={8} warmColor="#F2CA8A" />
      <AtmosphericParticles3D variant="dust-motes" count={32} span={[7.5, 3.6, 8.0]} center={[0, 1.8, -2.2]} time={time} seed={4515} />

      {stands.map((st, idx) => {
        const bob = Math.sin(time * 1.4 + idx * 1.1) * 0.04;
        const maskY = st.h - 0.48 + bob;
        const dx = heroPos[0] - st.x * 0.72;
        const dy = (heroPos[1] + 0.88) - maskY;
        const dz = heroPos[2] - st.z;
        const dist = Math.max(0.2, Math.hypot(dx, dy, dz));
        const midX = st.x * 0.72 + dx * 0.5;
        const midY = maskY + dy * 0.5;
        const midZ = st.z + dz * 0.5;
        const yaw = Math.atan2(dx, dz);
        const pitch = Math.acos(Math.max(-1, Math.min(1, dy / dist)));

        return (
          <group key={`mask-stand-${idx}`}>
            <group position={[st.x, 0, st.z]}>
              <Cyl r={0.22} r2={0.26} h={0.06} pos={[0, 0.03, 0]} color="#5B4738" />
              <Cyl r={0.034} h={st.h} pos={[0, st.h / 2, 0]} color="#6C5442" />
              <Box
                size={[0.64, 0.05, 0.05]}
                pos={[st.x < 0 ? 0.28 : -0.28, st.h - 0.14, 0]}
                color="#6C5442"
              />
              <Cyl
                r={0.008}
                h={0.34}
                pos={[st.x < 0 ? 0.48 : -0.48, st.h - 0.31, 0]}
                color="#B88358"
              />
              <group
                position={[st.x < 0 ? 0.48 : -0.48, maskY, 0]}
                rotation={[0, st.x < 0 ? 0.52 : -0.52, Math.sin(time * 1.2 + idx) * st.sway]}
              >
                <mesh scale={[0.88, 1.08, 0.36]} castShadow>
                  <sphereGeometry args={[0.32, 22, 18]} />
                  <meshStandardMaterial color="#F2ECE0" roughness={0.76} />
                </mesh>
                <Box size={[0.11, 0.022, 0.03]} pos={[-0.10, 0.06, 0.11]} rot={[0, 0, 0.18]} color="#2A2626" />
                <Box size={[0.11, 0.022, 0.03]} pos={[0.10, 0.06, 0.11]} rot={[0, 0, -0.18]} color="#2A2626" />
                <Box size={[0.18, 0.026, 0.03]} pos={[0, -0.10, 0.11]} color="#8C483E" />
              </group>
            </group>

            {idx < 4 ? (
              <mesh position={[midX, midY, midZ]} rotation={[pitch, yaw, 0]} layers={LAYER_FX}>
                <cylinderGeometry args={[0.0045, 0.0045, dist, 5]} />
                <meshBasicMaterial color="#C86D58" transparent opacity={0.46} />
              </mesh>
            ) : null}
          </group>
        );
      })}

      <group position={[0, 2.35, -6.2]}>
        <Box size={[2.2, 3.6, 0.16]} pos={[0, -0.55, 0]} color="#5C4A3E" />
        <mesh position={[0, -0.55, 0.10]} layers={LAYER_FX}>
          <planeGeometry args={[1.76, 3.12]} />
          <meshBasicMaterial color="#F6D49B" transparent opacity={0.38} />
        </mesh>
        <pointLight position={[0, 0.2, 0.8]} color="#F6CE8E" intensity={2.8} distance={8.5} decay={1.7} />
      </group>
    </group>
  );
};

export const ParentsKitchenDoorwayUnsaidAcheSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      <Box size={[9.2, 0.20, 7.6]} pos={[0, -0.10, -1.0]} color="#9A8B7A" />
      {Array.from({ length: 12 }).map((_, idx) => (
        <Box
          key={`ktile-${idx}`}
          size={[0.02, 0.008, 7.2]}
          pos={[-3.6 + idx * 0.66, 0.004, -1.0]}
          color="#786B5D"
          shadow={false}
        />
      ))}

      <Box size={[9.2, 3.9, 0.24]} pos={[0, 1.95, -3.55]} color="#C0B29E" />
      <Box size={[0.24, 3.9, 7.6]} pos={[-4.25, 1.95, -1.0]} color="#B4A592" />
      <Box size={[0.24, 3.9, 7.6]} pos={[4.25, 1.95, -1.0]} color="#B4A592" />
      <RoomTrim w={8.6} d={7.2} h={3.85} backZ={-3.52} leftX={-4.22} color="#6A5544" />

      <Box size={[3.25, 3.9, 0.22]} pos={[-2.48, 1.95, -0.62]} color="#AE9F8C" />
      <Box size={[2.35, 3.9, 0.22]} pos={[2.88, 1.95, -0.62]} color="#AE9F8C" />
      <Box size={[3.15, 0.86, 0.22]} pos={[0.42, 3.47, -0.62]} color="#AE9F8C" />
      <Box size={[0.12, 3.04, 0.26]} pos={[-0.86, 1.52, -0.62]} color="#685140" />
      <Box size={[0.12, 3.04, 0.26]} pos={[1.70, 1.52, -0.62]} color="#685140" />
      <Box size={[2.68, 0.12, 0.26]} pos={[0.42, 3.02, -0.62]} color="#685140" />

      <group position={[1.66, 1.50, -0.60]} rotation={[0, -0.62, 0]}>
        <Box size={[0.96, 2.94, 0.06]} pos={[-0.48, 0, 0]} color="#765B47" />
        <mesh position={[-0.48, 0.56, 0.036]} layers={LAYER_FX}>
          <planeGeometry args={[0.68, 1.18]} />
          <meshBasicMaterial color="#F6D8A4" transparent opacity={0.34} />
        </mesh>
        <Cyl r={0.022} h={0.09} pos={[-0.84, -0.06, 0.05]} rot={[Math.PI / 2, 0, 0]} color="#C8A86C" />
      </group>

      <group position={[-1.58, 1.42, -0.49]}>
        <Box size={[0.11, 0.16, 0.025]} pos={[0, 0, 0]} color="#EAE3D6" />
        <Box size={[0.03, 0.05, 0.035]} pos={[0, 0.01, 0.012]} color="#C6BBAE" />
      </group>
      <group position={[-2.15, 0, -0.22]}>
        <Box size={[0.88, 0.54, 0.36]} pos={[0, 0.27, 0]} color="#6E5643" />
        <Box size={[0.14, 0.06, 0.26]} pos={[-0.22, 0.03, 0.34]} rot={[0, 0.14, 0]} color="#8C5A4C" />
        <Box size={[0.14, 0.06, 0.26]} pos={[-0.02, 0.03, 0.36]} rot={[0, -0.08, 0]} color="#8C5A4C" />
      </group>

      <group position={[0.45, 0, -3.05]}>
        <Box size={[3.20, 0.88, 0.64]} pos={[0, 0.44, 0]} color="#785E4A" />
        <Box size={[3.28, 0.05, 0.68]} pos={[0, 0.90, 0]} color="#B8AFA2" />
        {[-1.08, -0.36, 0.36, 1.08].map((dx, dIdx) => (
          <Box key={`cab-door-${dIdx}`} size={[0.66, 0.74, 0.03]} pos={[dx, 0.44, 0.33]} color="#68503E" />
        ))}
        <Box size={[0.72, 0.04, 0.44]} pos={[-0.65, 0.92, 0.02]} color="#8C96A4" />
        <Cyl r={0.018} h={0.28} pos={[-0.65, 1.06, -0.16]} color="#9EA8B6" />
        <Cyl r={0.018} h={0.16} pos={[-0.65, 1.18, -0.09]} rot={[Math.PI / 2, 0, 0]} color="#9EA8B6" />

        <group position={[0.12, 0.93, -0.04]}>
          <Box size={[0.56, 0.24, 0.38]} pos={[0, 0.12, 0]} color="#8A94A2" />
          {Array.from({ length: 6 }).map((_, pIdx) => (
            <Cyl
              key={`plate-${pIdx}`}
              r={0.11}
              h={0.016}
              pos={[-0.18 + pIdx * 0.07, 0.16, 0]}
              rot={[0, 0, Math.PI / 2 - 0.12]}
              color="#F2ECE2"
            />
          ))}
        </group>

        <group position={[0.96, 0.93, 0.02]}>
          <Cyl r={0.13} r2={0.16} h={0.18} pos={[0, 0.09, 0]} color="#B88858" />
          <Cyl r={0.14} h={0.03} pos={[0, 0.19, 0]} color="#8E6842" />
          {[0, 1, 2].map((sIdx) => {
            const p = (time * 0.46 + sIdx * 0.33) % 1;
            return (
              <mesh key={`ksteam-${sIdx}`} position={[Math.sin(p * 4) * 0.03, 0.24 + p * 0.36, 0]} layers={LAYER_FX}>
                <sphereGeometry args={[0.028 + p * 0.03, 8, 8]} />
                <meshBasicMaterial color="#FFFDF6" transparent opacity={(1 - p) * 0.30} depthWrite={false} />
              </mesh>
            );
          })}
        </group>
      </group>

      <group position={[0.45, 2.24, -3.22]}>
        <Box size={[2.80, 0.68, 0.38]} pos={[0, 0, 0]} color="#745B47" />
        <Cyl r={0.045} h={0.16} pos={[-1.65, -0.22, 0.04]} color="#9A6254" />
        <Cyl r={0.042} h={0.18} pos={[-1.52, -0.21, 0.04]} color="#5E7868" />
      </group>

      <group position={[0.42, 2.72, -2.15]}>
        <Cyl r={0.008} h={0.86} pos={[0, 0.43, 0]} color="#352F2B" />
        <Cyl r={0.12} r2={0.22} h={0.14} pos={[0, 0.04, 0]} color="#D6B88C" />
        <mesh position={[0, -0.03, 0]} layers={LAYER_FX}>
          <sphereGeometry args={[0.058, 12, 10]} />
          <meshBasicMaterial color="#FFF2C6" />
        </mesh>
        <pointLight position={[0, -0.10, 0]} color="#F8CA80" intensity={3.0} distance={6.2} decay={1.8} />
      </group>
    </group>
  );
};
