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
  CommuterTrainCar3D,
  OverheadWires,
  PainterlyTree,
  StreetLampProp,
  StreetNoodleCartProp,
  SurrealFloatingFrames,
  SurrealMirrorWaterFloor,
  TransitHandStrap,
  UrbanApartmentFacade,
  VintageBicycleProp,
  WallACUnit,
} from "../engine/ling/decor3d";

export const starlitMirrorSeaTrainLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#445A7C",
  fogNear: 8.0,
  fogFar: 34,
  sun: { pos: [-2.2, 6.2, 3.6], color: "#F6D49C", intensity: 1.46, shadow: 16 },
  hemi: { sky: "#829CC2", ground: "#485872", intensity: 0.85 },
  ambient: 0.19,
  exposure: 1.00,
  bloom: 0.52,
  aperture: 0.34,
};

export const noodleStallConfessionWarmLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#4D607C",
  fogNear: 6.6,
  fogFar: 27,
  sun: { pos: [1.6, 4.8, 3.0], color: "#F9D398", intensity: 1.48, shadow: 12 },
  hemi: { sky: "#8498B8", ground: "#535A6A", intensity: 0.85 },
  ambient: 0.19,
  exposure: 1.00,
  bloom: 0.50,
  aperture: 0.44,
};

export const twilightMaskPierMindscapeLook: Look = {
  ...nostalgicDuskLook,
  fog: "#585A72",
  fogNear: 7.0,
  fogFar: 29,
  sun: { pos: [-2.0, 5.2, 3.4], color: "#F7D09A", intensity: 1.44, shadow: 13 },
  hemi: { sky: "#A8A4BE", ground: "#4E556A", intensity: 0.83 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.49,
  aperture: 0.36,
};

export const midnightBarleyTeaAlleyLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#4E627E",
  fogNear: 7.0,
  fogFar: 29,
  sun: { pos: [-2.4, 5.0, 2.8], color: "#F7CE92", intensity: 1.46, shadow: 14 },
  hemi: { sky: "#8296B6", ground: "#50586A", intensity: 0.84 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.38,
};

export const chestStonesToEmbersSkyLook: Look = {
  ...chiaroscuroWallLook,
  fog: "#4B5670",
  fogNear: 7.0,
  fogFar: 30,
  sun: { pos: [1.2, 5.0, 3.8], color: "#FFD296", intensity: 1.42, shadow: 13 },
  hemi: { sky: "#92A2BE", ground: "#504D58", intensity: 0.83 },
  ambient: 0.18,
  exposure: 0.99,
  bloom: 0.52,
  aperture: 0.36,
};

export const quietTrainReflectionAftermathLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#556884",
  fogNear: 6.8,
  fogFar: 28,
  sun: { pos: [1.6, 4.8, 3.0], color: "#F6D4A0", intensity: 1.45, shadow: 11 },
  hemi: { sky: "#94A8C6", ground: "#585662", intensity: 0.85 },
  ambient: 0.19,
  exposure: 1.00,
  bloom: 0.48,
  aperture: 0.40,
};

export const SurrealStarlitMirrorSeaTrainSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const tieOffset = -((time * 1.65) % 0.65);

  return (
    <group>
      <mesh position={[0, 10.0, -24]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#486086" />
      </mesh>
      <mesh position={[-5.2, 7.6, -22.5]} layers={LAYER_FX}>
        <circleGeometry args={[0.72, 24]} />
        <meshBasicMaterial color="#FFF4D2" />
      </mesh>
      <mesh position={[-5.2, 7.6, -22.6]} layers={LAYER_FX}>
        <circleGeometry args={[1.55, 24]} />
        <meshBasicMaterial color="#FFE2A4" transparent opacity={0.18} />
      </mesh>

      {Array.from({ length: 28 }).map((_, sIdx) => {
        const sx = -18 + ((sIdx * 4.3) % 36);
        const sy = 4.2 + ((sIdx * 2.7) % 7.4);
        const pulse = 0.42 + 0.48 * Math.sin(time * 2.4 + sIdx);
        return (
          <mesh key={`star-${sIdx}`} position={[sx, sy, -22.2]} layers={LAYER_FX}>
            <circleGeometry args={[0.045 + (sIdx % 3) * 0.018, 8]} />
            <meshBasicMaterial color="#FFF7E2" transparent opacity={pulse} />
          </mesh>
        );
      })}

      <SurrealMirrorWaterFloor
        time={time}
        color="#3B506C"
        rippleCenters={[
          [-2.2, 1.1],
          [0.6, 0.9],
          [3.1, 1.3],
        ]}
        paperBoats={[
          { pos: [-2.8, 0.01, 1.45], rotY: 0.25, glow: "#FFD992" },
          { pos: [1.9, 0.01, 1.72], rotY: -0.18, glow: "#FFD992" },
          { pos: [3.8, 0.01, 1.15], rotY: 0.32, glow: "#FFE4AE" },
        ]}
      />

      <Box size={[26.0, 0.05, 0.08]} pos={[0, 0.04, -1.12]} color="#9AA6B6" />
      <Box size={[26.0, 0.05, 0.08]} pos={[0, 0.04, -2.56]} color="#9AA6B6" />
      {Array.from({ length: 34 }).map((_, idx) => (
        <Box
          key={`sea-tie-${idx}`}
          size={[0.20, 0.045, 1.86]}
          pos={[-10.5 + idx * 0.65 + tieOffset, 0.015, -1.84]}
          color="#6A5848"
        />
      ))}

      <CommuterTrainCar3D
        pos={[0.10, 0.04, -1.84]}
        bodyColor="#58728E"
        stripeColor="#DFB066"
        doorOpen={0}
      />

      <mesh position={[0.10, 0.014, 0.15]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <planeGeometry args={[8.4, 1.65]} />
        <meshBasicMaterial color="#F8CE86" transparent opacity={0.20} />
      </mesh>

      {[-5.4, -1.8, 2.2, 5.8].map((bx, bIdx) => {
        const bob = Math.sin(time * 1.4 + bIdx) * 0.04;
        return (
          <group key={`buoy-${bIdx}`} position={[bx, bob, -4.6 - (bIdx % 2) * 1.4]}>
            <Cyl r={0.03} h={1.42} pos={[0, 0.71, 0]} color="#5C4C3E" />
            <Box size={[0.22, 0.28, 0.22]} pos={[0, 1.48, 0]} color="#F2C882" />
            <mesh position={[0, 1.48, 0]} layers={LAYER_FX}>
              <sphereGeometry args={[0.28, 12, 10]} />
              <meshBasicMaterial color="#FFE09E" transparent opacity={0.26} depthWrite={false} />
            </mesh>
          </group>
        );
      })}

      <AtmosphericParticles3D
        variant="fireflies"
        count={38}
        span={[11.5, 4.2, 8.5]}
        center={[0, 1.9, -1.4]}
        time={time}
        seed={4513}
      />
    </group>
  );
};

export const NoodleStallParallelConfessionCloseSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const fringeSway = Math.sin(time * 1.8) * 0.028;

  return (
    <group>
      <mesh position={[0, 8.8, -18]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#4D6384" />
      </mesh>
      <UrbanApartmentFacade pos={[-4.6, 3.8, -9.6]} width={9.6} height={7.6} seed={4514} isNight={true} floors={4} cols={4} />
      <UrbanApartmentFacade pos={[4.9, 3.8, -10.2]} width={9.8} height={7.6} seed={4524} isNight={true} floors={4} cols={4} />
      <OverheadWires y={4.8} spanX={13.0} zPositions={[-3.2, -6.4]} sag={0.38} />

      <Box size={[14.0, 0.26, 6.4]} pos={[0, -0.13, -0.4]} color="#768292" />
      <Box size={[14.0, 0.22, 5.0]} pos={[0, -0.19, 4.8]} color="#556173" />
      <Box size={[14.0, 0.16, 0.24]} pos={[0, -0.04, 2.25]} color="#8E99A8" />
      <Box size={[8.8, 3.7, 0.26]} pos={[0, 1.85, -2.48]} color="#8B8279" />
      <WallACUnit pos={[2.25, 3.05, -2.24]} />

      <StreetNoodleCartProp pos={[-1.80, 0, -0.96]} rotY={0.16} time={time} />

      <group position={[0.10, 0, -0.44]}>
        {([-1.14, 1.22] as const).map((px) =>
          ([-1.06, 1.06] as const).map((pz, zIdx) => (
            <Cyl key={`cp3-${px}-${zIdx}`} r={0.024} h={2.50} pos={[px, 1.25, pz]} color="#56483C" />
          ))
        )}
        <group position={[0.04, 2.42, 0]} rotation={[0.08, 0, 0]}>
          {Array.from({ length: 9 }).map((_, stIdx) => (
            <Box
              key={`cst3-${stIdx}`}
              size={[0.28, 0.04, 2.30]}
              pos={[-1.08 + stIdx * 0.28, 0, 0]}
              color={stIdx % 2 === 0 ? "#8E4C42" : "#4C647E"}
            />
          ))}
        </group>
        {Array.from({ length: 9 }).map((_, fIdx) => (
          <Box
            key={`cfr3-${fIdx}`}
            size={[0.26, 0.19, 0.024]}
            pos={[-1.08 + fIdx * 0.28, 2.23, 1.14]}
            rot={[fringeSway, 0, 0]}
            color={fIdx % 2 === 0 ? "#8E4C42" : "#4C647E"}
          />
        ))}
        <Cyl r={0.008} h={0.30} pos={[0.06, 2.24, -0.10]} color="#303640" />
        <mesh position={[0.06, 2.05, -0.10]} layers={LAYER_FX}>
          <sphereGeometry args={[0.056, 12, 10]} />
          <meshBasicMaterial color="#FFF3CA" />
        </mesh>
        <mesh position={[0.06, 2.05, -0.10]} layers={LAYER_FX}>
          <sphereGeometry args={[0.28, 14, 10]} />
          <meshBasicMaterial color="#FFD892" transparent opacity={0.24} depthWrite={false} />
        </mesh>
        <pointLight position={[0.06, 1.96, -0.02]} color="#F8CA82" intensity={3.4} distance={6.4} decay={1.8} />
      </group>

      <group position={[0.06, 0, -0.24]}>
        <Box size={[1.52, 0.045, 0.56]} pos={[0, 0.72, 0]} color="#B0BAC6" />
        <Box size={[1.54, 0.024, 0.58]} pos={[0, 0.695, 0]} color="#7D8794" />
        {([-0.68, 0.68] as const).map((lx) =>
          ([-0.23, 0.23] as const).map((lz, kIdx) => (
            <Cyl key={`ctleg-${lx}-${kIdx}`} r={0.016} h={0.70} pos={[lx, 0.35, lz]} color="#687280" />
          ))
        )}
        {([-0.42, 0.42] as const).map((bx, bIdx) => (
          <group key={`cbowl-${bIdx}`} position={[bx, 0.745, -0.04]}>
            <Cyl r={0.108} r2={0.070} h={0.088} pos={[0, 0.044, 0]} color="#F0EAE0" />
            <Cyl r={0.094} r2={0.094} h={0.014} pos={[0, 0.068, 0]} color="#C89250" />
            <Box size={[0.22, 0.008, 0.008]} pos={[0.02, 0.092, 0.03]} rot={[0, 0.18, 0]} color="#7A5A3E" />
            <Box size={[0.22, 0.008, 0.008]} pos={[0.02, 0.092, 0.05]} rot={[0, 0.14, 0]} color="#7A5A3E" />
            {[0, 1, 2].map((sIdx) => {
              const p = (time * 0.48 + sIdx * 0.33 + bIdx * 0.25) % 1;
              return (
                <mesh
                  key={`csteam-${sIdx}`}
                  position={[Math.sin(p * 4.5 + bIdx) * 0.034, 0.12 + p * 0.38, 0]}
                  layers={LAYER_FX}
                >
                  <sphereGeometry args={[0.028 + p * 0.034, 8, 8]} />
                  <meshBasicMaterial color="#FFFDF7" transparent opacity={(1 - p) * 0.34} depthWrite={false} />
                </mesh>
              );
            })}
          </group>
        ))}
        <Cyl r={0.044} r2={0.048} h={0.13} pos={[0.0, 0.805, 0.08]} color="#6E523E" />
        <Cyl r={0.038} h={0.13} pos={[0.16, 0.805, 0.10]} color="#8C4D3D" />
        <Cyl r={0.034} h={0.12} pos={[-0.16, 0.80, 0.10]} color="#536E5E" />
      </group>

      {([-0.38, 0.48] as const).map((sx, idx) => (
        <group key={`cstool-${idx}`} position={[sx, 0, -0.66]}>
          <Box size={[0.31, 0.045, 0.31]} pos={[0, 0.43, 0]} color={idx === 0 ? "#8E4B42" : "#4A6680"} />
          {([-0.12, 0.12] as const).map((lx) =>
            ([-0.12, 0.12] as const).map((lz, lIdx) => (
              <Box
                key={`csleg-${lx}-${lIdx}`}
                size={[0.032, 0.42, 0.032]}
                pos={[lx, 0.21, lz]}
                rot={[lz * 0.35, 0, -lx * 0.35]}
                color={idx === 0 ? "#783E36" : "#3E566C"}
              />
            ))
          )}
        </group>
      ))}

      <group position={[-0.86, 0.72, 1.05]}>
        <Cyl r={0.055} h={0.18} pos={[0, 0.09, 0]} color="#8C4D3D" />
        <Cyl r={0.048} h={0.16} pos={[0.13, 0.08, 0.04]} color="#526C5C" />
      </group>
      <Box size={[0.18, 0.36, 0.48]} pos={[-0.66, 0.18, -0.64]} rot={[0, 0.14, 0]} color="#6E503B" />
    </group>
  );
};

export const SurrealUnhookingPorcelainMaskSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const hungOnPost = u >= 0.72;

  return (
    <group>
      <mesh position={[0, 9.2, -21]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#555C78" />
      </mesh>
      <SurrealMirrorWaterFloor
        time={time}
        color="#43536E"
        rippleCenters={[
          [-1.6, -1.8],
          [1.8, -2.4],
        ]}
      />

      <group position={[0, 0, -0.45]}>
        <Box size={[2.35, 0.10, 6.8]} pos={[0, 0.08, -1.0]} color="#78614D" />
        {Array.from({ length: 16 }).map((_, idx) => (
          <Box
            key={`pier-plank-${idx}`}
            size={[2.32, 0.016, 0.36]}
            pos={[0, 0.138, 2.1 - idx * 0.42]}
            color={idx % 2 === 0 ? "#88705B" : "#7C6551"}
          />
        ))}
        {([-1.10, 1.10] as const).map((px) =>
          [-2.8, -1.2, 0.4, 2.0].map((pz, pIdx) => (
            <group key={`pier-post-${px}-${pIdx}`} position={[px, 0, pz]}>
              <Cyl r={0.055} h={1.16} pos={[0, 0.58, 0]} color="#5E4A3A" />
              {pIdx % 2 === 0 ? (
                <group position={[0, 1.22, 0]}>
                  <Box size={[0.14, 0.18, 0.14]} pos={[0, 0, 0]} color="#F2C882" />
                  <mesh layers={LAYER_FX}>
                    <sphereGeometry args={[0.20, 10, 8]} />
                    <meshBasicMaterial color="#FFE2A4" transparent opacity={0.24} depthWrite={false} />
                  </mesh>
                </group>
              ) : null}
            </group>
          ))
        )}
      </group>

      <group position={[0.28, 0.14, -1.28]}>
        <Cyl r={0.18} r2={0.22} h={0.05} pos={[0, 0.025, 0]} color="#5A4636" />
        <Cyl r={0.036} h={1.68} pos={[0, 0.84, 0]} color="#6D5542" />
        <Box size={[0.36, 0.045, 0.045]} pos={[-0.14, 1.48, 0]} color="#6D5542" />
        <Cyl r={0.012} h={0.10} pos={[-0.28, 1.44, 0.03]} rot={[0.45, 0, 0]} color="#B88E58" />
        {hungOnPost ? (
          <group position={[-0.28, 1.26, 0.06]} rotation={[0, -0.25, Math.sin(time * 1.6) * 0.04]}>
            <mesh scale={[0.86, 1.05, 0.34]} castShadow>
              <sphereGeometry args={[0.24, 20, 16]} />
              <meshStandardMaterial color="#F4EFE4" roughness={0.78} />
            </mesh>
            <Box size={[0.08, 0.018, 0.02]} pos={[-0.07, 0.04, 0.08]} rot={[0, 0, 0.16]} color="#2A2626" />
            <Box size={[0.08, 0.018, 0.02]} pos={[0.07, 0.04, 0.08]} rot={[0, 0, -0.16]} color="#2A2626" />
            <Box size={[0.13, 0.022, 0.02]} pos={[0, -0.07, 0.08]} color="#8C483E" />
          </group>
        ) : null}
      </group>

      <SurrealFloatingFrames time={time} seed={4515} count={6} warmColor="#F6D094" />
      <AtmosphericParticles3D
        variant="memory-petals"
        count={34}
        span={[8.4, 3.8, 7.2]}
        center={[0, 1.9, -1.6]}
        time={time}
        seed={4525}
      />
      <pointLight position={[0.1, 2.3, -0.8]} color="#F8CF8E" intensity={2.6} distance={7.0} decay={1.8} />
    </group>
  );
};

export const NoodleVendorPouringHotBrothKettleSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      <mesh position={[0, 9.2, -20]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#4F6586" />
      </mesh>
      <UrbanApartmentFacade pos={[-5.2, 3.8, -10.5]} width={10.2} height={7.6} seed={4516} isNight={true} floors={4} cols={4} />
      <UrbanApartmentFacade pos={[5.4, 3.8, -11.2]} width={10.6} height={7.6} seed={4526} isNight={true} floors={4} cols={5} />
      <OverheadWires y={5.0} spanX={14.8} zPositions={[-3.5, -7.0, -9.8]} sag={0.42} />
      <PainterlyTree pos={[5.2, 0, -4.8]} seed={4536} mood="rainy" scale={1.08} time={time} />

      <Box size={[17.0, 0.26, 6.2]} pos={[0, -0.13, -0.4]} color="#768292" />
      <Box size={[17.0, 0.22, 6.0]} pos={[0, -0.20, 5.2]} color="#556173" />
      <Box size={[17.0, 0.16, 0.24]} pos={[0, -0.04, 2.36]} color="#8E99A8" />
      <Box size={[9.4, 3.8, 0.26]} pos={[-0.2, 1.9, -2.58]} color="#8B8279" />
      <WallACUnit pos={[-2.4, 3.12, -2.32]} />
      <WallACUnit pos={[2.5, 3.08, -2.32]} />

      <StreetNoodleCartProp pos={[-2.18, 0, -1.08]} rotY={0.16} time={time} />

      <group position={[0.10, 0, -0.44]}>
        {([-1.18, 1.24] as const).map((px) =>
          ([-1.06, 1.06] as const).map((pz, zIdx) => (
            <Cyl key={`vp-${px}-${zIdx}`} r={0.024} h={2.52} pos={[px, 1.26, pz]} color="#56483C" />
          ))
        )}
        <group position={[0.03, 2.44, 0]} rotation={[0.08, 0, 0]}>
          {Array.from({ length: 9 }).map((_, stIdx) => (
            <Box
              key={`vst-${stIdx}`}
              size={[0.28, 0.04, 2.32]}
              pos={[-1.10 + stIdx * 0.28, 0, 0]}
              color={stIdx % 2 === 0 ? "#8E4C42" : "#4C647E"}
            />
          ))}
        </group>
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
            <Cyl key={`vtleg-${lx}-${kIdx}`} r={0.016} h={0.70} pos={[lx, 0.35, lz]} color="#687280" />
          ))
        )}
        {([-0.42, 0.42] as const).map((bx, bIdx) => (
          <group key={`vbowl-${bIdx}`} position={[bx, 0.745, -0.04]}>
            <Cyl r={0.106} r2={0.068} h={0.086} pos={[0, 0.043, 0]} color="#F0EAE0" />
            <Cyl r={0.092} r2={0.092} h={0.014} pos={[0, 0.066, 0]} color="#C89250" />
          </group>
        ))}
        <Cyl r={0.044} r2={0.048} h={0.13} pos={[0.0, 0.805, 0.08]} color="#6E523E" />
      </group>

      {([-0.38, 0.48] as const).map((sx, idx) => (
        <group key={`vstool-${idx}`} position={[sx, 0, -0.66]}>
          <Box size={[0.31, 0.045, 0.31]} pos={[0, 0.43, 0]} color={idx === 0 ? "#8E4B42" : "#4A6680"} />
          {([-0.12, 0.12] as const).map((lx) =>
            ([-0.12, 0.12] as const).map((lz, lIdx) => (
              <Box
                key={`vsleg-${lx}-${lIdx}`}
                size={[0.032, 0.42, 0.032]}
                pos={[lx, 0.21, lz]}
                rot={[lz * 0.35, 0, -lx * 0.35]}
                color={idx === 0 ? "#783E36" : "#3E566C"}
              />
            ))
          )}
        </group>
      ))}

      <VintageBicycleProp pos={[2.35, 0, -1.58]} rotY={-0.25} frameColor="#587086" hasCrate={true} />
      <StreetLampProp pos={[3.45, 0, 1.85]} rotY={-2.4} height={4.2} lit={true} />
    </group>
  );
};

export const SurrealChestStonesDissolvingIntoEmbersSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const stones = [
    { x: -0.14, z: -0.36, phase: 0.0, s: 0.13 },
    { x: 0.12, z: -0.32, phase: 0.22, s: 0.11 },
    { x: -0.04, z: -0.28, phase: 0.45, s: 0.12 },
    { x: 0.18, z: -0.40, phase: 0.68, s: 0.10 },
    { x: -0.20, z: -0.30, phase: 0.84, s: 0.09 },
  ];

  return (
    <group>
      <mesh position={[0, 9.6, -21]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#495E82" />
      </mesh>
      {Array.from({ length: 24 }).map((_, idx) => (
        <mesh
          key={`ember-star-${idx}`}
          position={[-14 + ((idx * 3.9) % 28), 3.6 + ((idx * 2.3) % 6.8), -19.5]}
          layers={LAYER_FX}
        >
          <circleGeometry args={[0.042 + (idx % 3) * 0.015, 8]} />
          <meshBasicMaterial color="#FFF4D8" transparent opacity={0.45 + 0.4 * Math.sin(time * 2 + idx)} />
        </mesh>
      ))}

      <SurrealMirrorWaterFloor time={time} color="#3D4E68" rippleCenters={[[0, -0.55]]} />

      <group position={[0, 0, -0.55]}>
        {([-1.25, 1.25] as const).map((px) =>
          ([-0.95, 0.95] as const).map((pz, zIdx) => (
            <Cyl key={`frame-pole-${px}-${zIdx}`} r={0.022} h={2.65} pos={[px, 1.32, pz]} color="#685444" />
          ))
        )}
        <Cyl r={0.018} h={2.54} pos={[0, 2.64, -0.95]} rot={[0, 0, Math.PI / 2]} color="#685444" />
        <Cyl r={0.018} h={2.54} pos={[0, 2.64, 0.95]} rot={[0, 0, Math.PI / 2]} color="#685444" />
        <Cyl r={0.008} h={0.34} pos={[0, 2.46, 0]} color="#3A3838" />
        <mesh position={[0, 2.26, 0]} layers={LAYER_FX}>
          <sphereGeometry args={[0.06, 12, 10]} />
          <meshBasicMaterial color="#FFF3CA" />
        </mesh>
        <mesh position={[0, 2.26, 0]} layers={LAYER_FX}>
          <sphereGeometry args={[0.32, 14, 10]} />
          <meshBasicMaterial color="#FFD892" transparent opacity={0.24} depthWrite={false} />
        </mesh>
        <pointLight position={[0, 2.15, 0.1]} color="#F8CA82" intensity={3.2} distance={7.2} decay={1.7} />
      </group>

      {stones.map((st, idx) => {
        const lift = ((u * 0.85 + st.phase + time * 0.08) % 1);
        const curY = 0.86 + lift * 2.15;
        const shrink = Math.max(0.18, 1 - lift * 0.82);
        return (
          <group
            key={`chest-stone-${idx}`}
            position={[st.x + Math.sin(lift * 5 + idx) * 0.14, curY, st.z]}
            rotation={[lift * 2.4, lift * 1.8, idx]}
            scale={[shrink, shrink, shrink]}
          >
            <Box size={[st.s, st.s * 0.82, st.s * 0.92]} pos={[0, 0, 0]} color={lift > 0.55 ? "#D89E5C" : "#5D6676"} />
            <mesh layers={LAYER_FX}>
              <sphereGeometry args={[st.s * 1.15, 10, 8]} />
              <meshBasicMaterial color="#FFB86C" transparent opacity={lift * 0.34} depthWrite={false} />
            </mesh>
          </group>
        );
      })}

      {Array.from({ length: 8 }).map((_, wIdx) => {
        const wp = (time * 0.38 + wIdx * 0.125) % 1;
        return (
          <mesh
            key={`steam-plume-${wIdx}`}
            position={[Math.sin(wp * 5 + wIdx) * 0.32, 0.95 + wp * 2.45, -0.35]}
            layers={LAYER_FX}
          >
            <sphereGeometry args={[0.06 + wp * 0.12, 10, 8]} />
            <meshBasicMaterial color="#FFFDF5" transparent opacity={(1 - wp) * 0.26} depthWrite={false} />
          </mesh>
        );
      })}

      <AtmosphericParticles3D
        variant="embers"
        count={42}
        span={[5.6, 4.2, 4.8]}
        center={[0, 2.1, -0.5]}
        time={time}
        seed={4517}
      />
    </group>
  );
};

export const NightTrainWindowReflectionSharedSilenceSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const scrollX = -((time * 1.95) % 14.0);
  const strapSway = Math.sin(time * 1.8) * 0.048;

  return (
    <group>
      <mesh position={[0, 5.2, -16]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#556D92" />
      </mesh>
      <mesh position={[0, 1.4, -15.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 4.8]} />
        <meshBasicMaterial color="#D8B88E" transparent opacity={0.22} />
      </mesh>

      {[-1, 0, 1].map((blk) => (
        <group key={`dawn-scroll-${blk}`} position={[scrollX + blk * 14.0, -0.6, -9.2]}>
          <PainterlyTree pos={[-3.8, 0, 1.2]} seed={4590 + blk} mood="dusk" scale={1.12} time={time} />
          <UrbanApartmentFacade pos={[1.6, 3.5, -0.6]} width={6.8} height={7.0} seed={4595 + blk} isNight={true} floors={3} cols={3} />
          <StreetLampProp pos={[-1.2, 0, 2.4]} rotY={Math.PI / 2} height={4.3} lit={true} />
        </group>
      ))}

      <Box size={[8.6, 0.20, 3.4]} pos={[0, -0.10, -0.10]} color="#727C8C" />
      <Box size={[8.6, 0.22, 3.4]} pos={[0, 2.74, -0.10]} color="#B8C0CE" />
      <mesh position={[0, 2.62, -0.24]} rotation={[Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <planeGeometry args={[7.8, 0.56]} />
        <meshBasicMaterial color="#FFE9BC" transparent opacity={0.88} />
      </mesh>
      <pointLight position={[-1.3, 2.26, -0.25]} color="#F8D08E" intensity={2.5} distance={6.4} decay={1.8} />
      <pointLight position={[1.3, 2.26, -0.25]} color="#F8D08E" intensity={2.5} distance={6.4} decay={1.8} />

      <Box size={[8.6, 1.06, 0.12]} pos={[0, 0.53, -1.36]} color="#909BAC" />
      <Box size={[8.6, 0.42, 0.14]} pos={[0, 2.48, -1.36]} color="#9AA5B6" />
      <Box size={[8.6, 0.07, 0.18]} pos={[0, 1.06, -1.34]} color="#667182" />
      {[-3.6, -2.1, -0.92, 0.92, 2.1, 3.6].map((mx, mIdx) => (
        <Box key={`mull18-${mIdx}`} size={[0.12, 1.24, 0.14]} pos={[mx, 1.68, -1.36]} color="#566172" />
      ))}
      {[-2.85, 0.0, 2.85].map((gx, gIdx) => (
        <mesh key={`pane18-${gIdx}`} position={[gx, 1.68, -1.33]} layers={LAYER_FX}>
          <planeGeometry args={[gIdx === 1 ? 1.72 : 1.38, 1.18]} />
          <meshBasicMaterial color="#E4F0FC" transparent opacity={0.15} />
        </mesh>
      ))}

      <Box size={[7.6, 0.10, 0.44]} pos={[0, 0.44, -1.06]} color="#4D6884" />
      <Box size={[7.6, 0.38, 0.10]} pos={[0, 0.19, -0.92]} color="#586374" />
      <Box size={[7.6, 0.42, 0.08]} pos={[0, 0.72, -1.27]} color="#577492" />

      <Cyl r={0.018} h={7.6} pos={[0, 2.28, -0.56]} rot={[0, 0, Math.PI / 2]} color="#C2CCD8" />
      {[-2.15, 2.15].map((px, pIdx) => (
        <Cyl key={`st18-${pIdx}`} r={0.022} h={2.64} pos={[px, 1.32, -0.56]} color="#C6D0DC" />
      ))}
      {[-2.65, -1.55, -0.55, 0.55, 1.55, 2.65].map((hx, hIdx) => (
        <TransitHandStrap key={`hs18-${hIdx}`} pos={[hx, 2.26, -0.56]} sway={strapSway} strapLen={0.19} />
      ))}

      <group position={[0, 2.14, -1.16]}>
        <Box size={[7.4, 0.03, 0.34]} pos={[0, 0, 0]} color="#9BA6B6" />
        {Array.from({ length: 14 }).map((_, rIdx) => (
          <Cyl
            key={`rack-bar18-${rIdx}`}
            r={0.007}
            h={0.32}
            pos={[-3.25 + rIdx * 0.50, 0.01, 0]}
            rot={[Math.PI / 2, 0, 0]}
            color="#B8C2D0"
          />
        ))}
        <Box size={[0.46, 0.18, 0.26]} pos={[-1.85, 0.11, -0.02]} rot={[0, 0.08, 0]} color="#6E5442" />
        <Box size={[0.38, 0.15, 0.24]} pos={[1.95, 0.09, 0.01]} rot={[0, -0.10, 0]} color="#4E6680" />
      </group>

      <group position={[-1.45, 2.48, -1.28]}>
        <Box size={[1.65, 0.18, 0.03]} pos={[0, 0, 0]} color="#DCE2EC" />
        {Array.from({ length: 7 }).map((_, sIdx) => (
          <mesh key={`stop-dot-${sIdx}`} position={[-0.60 + sIdx * 0.20, 0, 0.02]} layers={LAYER_FX}>
            <circleGeometry args={[0.022, 10]} />
            <meshBasicMaterial color={sIdx === 5 ? "#E6A856" : "#5A7290"} />
          </mesh>
        ))}
      </group>

      {[-2.4, -1.6, -0.84, 0.0, 0.84, 1.6, 2.4].map((sx, sIdx) => (
        <Box
          key={`sdiv18-${sIdx}`}
          size={[0.025, 0.11, 0.45]}
          pos={[sx, 0.445, -1.06]}
          color="#3D546C"
          shadow={false}
        />
      ))}
      <Box size={[0.18, 0.36, 0.48]} pos={[-0.78, 0.18, -0.78]} rot={[0, 0.18, 0]} color="#6E503B" />
    </group>
  );
};
