// EP31 Act I — Auteur Flagship v2.11 (>= 600 Lines of Substantive 3D World-Building)
// Topic: "Cái giá âm thầm của việc luôn chọn phương án an toàn nhất (Inaction Regret · Thomas Gilovich)"
// Shots 01, 02, 04, 05, 06 (Shot 03 is <PsychologyConceptPlate motif="safe-harbor-cage" />)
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
  OverheadWires,
  PainterlyTree,
  ProceduralNPC,
  RoomTrim,
  StreetLampProp,
  StuffedBookshelf,
  UrbanApartmentFacade,
} from "../engine/ling/decor3d";

export const vintageBarbershopViaductLook: Look = {
  ...nostalgicDuskLook,
  fog: "#38343E",
  fogNear: 6.5,
  fogFar: 28,
  sun: { pos: [2.8, 4.8, -6.5], color: "#F2C488", intensity: 1.25, shadow: 14 },
  hemi: { sky: "#8D8292", ground: "#332B28", intensity: 0.64 },
  exposure: 0.95,
  bloom: 0.52,
  aperture: 0.40,
};

export const rainyBusShelterRetreatLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#1F283A",
  fogNear: 6.0,
  fogFar: 26,
  sun: { pos: [-2.6, 5.0, 2.4], color: "#E6BA80", intensity: 1.12, shadow: 14 },
  hemi: { sky: "#51668A", ground: "#232936", intensity: 0.62 },
  exposure: 0.94,
  bloom: 0.56,
  aperture: 0.42,
};

export const lockedDrawerUnmailedEnvelopeLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#242C3E",
  fogNear: 5.5,
  fogFar: 22,
  sun: { pos: [-2.8, 4.2, 2.6], color: "#AEC6EA", intensity: 0.96, shadow: 11 },
  hemi: { sky: "#647CA4", ground: "#2E2724", intensity: 0.58 },
  exposure: 0.95,
  bloom: 0.48,
  aperture: 0.42,
};

export const chainedHarborRowboatDuskLook: Look = {
  ...melancholyAlleyLook,
  fog: "#3B4254",
  fogNear: 6.5,
  fogFar: 30,
  sun: { pos: [3.6, 4.2, -12.0], color: "#F4C284", intensity: 1.38, shadow: 15 },
  hemi: { sky: "#948C9A", ground: "#283242", intensity: 0.64 },
  exposure: 0.95,
  bloom: 0.54,
  aperture: 0.38,
};

export const hallwayIdenticalGreyCoatsLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#2B2C34",
  fogNear: 5.2,
  fogFar: 21,
  sun: { pos: [1.4, 4.4, 2.5], color: "#DFBA88", intensity: 1.04, shadow: 11 },
  hemi: { sky: "#767988", ground: "#2D2724", intensity: 0.58 },
  exposure: 0.94,
  bloom: 0.46,
  aperture: 0.40,
};

export const BarbershopWindowViaductTrainSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const poleSpin = time * 1.8;
  const trainX = -7.2 + u * 14.4;
  const fanRot = time * 1.6;

  return (
    <group>
      <Box size={[9.6, 0.16, 7.6]} pos={[0, -0.08, -0.8]} color="#48403A" />
      {Array.from({ length: 8 }).map((_, rx) =>
        Array.from({ length: 6 }).map((__, rz) => (
          <Box
            key={`tile-${rx}-${rz}`}
            size={[0.88, 0.012, 0.88]}
            pos={[-3.15 + rx * 0.9, 0.005, -2.55 + rz * 0.9]}
            color={(rx + rz) % 2 === 0 ? "#6C645A" : "#433D38"}
            shadow={false}
          />
        ))
      )}

      <Box size={[0.18, 4.2, 7.2]} pos={[-3.45, 2.05, -0.8]} color="#5D534A" />
      <Box size={[0.18, 4.2, 7.2]} pos={[3.55, 2.05, -0.8]} color="#564C44" />
      <Box size={[9.6, 0.96, 0.16]} pos={[0, 0.48, -2.88]} color="#4D3B2E" />
      <Box size={[9.6, 0.82, 0.16]} pos={[0, 3.72, -2.88]} color="#584E46" />
      <Box size={[1.95, 2.42, 0.16]} pos={[-2.62, 2.15, -2.88]} color="#5A5048" />
      <Box size={[1.65, 2.42, 0.16]} pos={[2.82, 2.15, -2.88]} color="#544B43" />
      <RoomTrim w={7.0} d={6.8} h={4.1} backZ={-2.88} leftX={-3.45} color="#3D2E24" />

      <group position={[0.18, 2.12, -2.86]}>
        <Box size={[3.72, 0.10, 0.18]} pos={[0, 1.18, 0]} color="#423226" />
        <Box size={[3.80, 0.08, 0.26]} pos={[0, -1.16, 0.04]} color="#5B4535" />
        <Box size={[0.09, 2.36, 0.16]} pos={[-1.82, 0, 0]} color="#423226" />
        <Box size={[0.09, 2.36, 0.16]} pos={[1.82, 0, 0]} color="#423226" />
        <Box size={[0.06, 2.32, 0.12]} pos={[-0.62, 0, 0]} color="#4B392C" />
        <Box size={[0.06, 2.32, 0.12]} pos={[0.62, 0, 0]} color="#4B392C" />
        <mesh position={[0, -0.82, 0.02]} layers={LAYER_FX}>
          <planeGeometry args={[3.56, 0.62]} />
          <meshBasicMaterial color="#9EB0C4" transparent opacity={0.14} />
        </mesh>
        {Array.from({ length: 14 }).map((_, dIdx) => (
          <mesh
            key={`cond-${dIdx}`}
            position={[-1.55 + dIdx * 0.24, -0.68 + ((dIdx * 7) % 5) * 0.18, 0.03]}
            layers={LAYER_FX}
          >
            <circleGeometry args={[0.016, 8]} />
            <meshBasicMaterial color="#C8D8EA" transparent opacity={0.36} />
          </mesh>
        ))}
      </group>

      <mesh position={[0, 3.2, -13.5]} layers={LAYER_FX}>
        <planeGeometry args={[28, 12]} />
        <meshBasicMaterial color="#353B4E" />
      </mesh>
      <mesh position={[0, 0.95, -13.2]} layers={LAYER_FX}>
        <planeGeometry args={[28, 3.8]} />
        <meshBasicMaterial color="#8A6E62" transparent opacity={0.34} />
      </mesh>
      <Box size={[24.0, 1.4, 4.2]} pos={[0, -0.55, -8.8]} color="#262C38" />
      <PainterlyTree pos={[-4.2, -0.1, -6.4]} scale={0.92} seed={3101} mood="dusk" time={time} />
      <PainterlyTree pos={[3.9, -0.1, -6.8]} scale={0.98} seed={3102} mood="dusk" time={time} />
      <UrbanApartmentFacade pos={[-5.8, 3.8, -10.4]} width={5.8} floors={3} isNight seed={3103} />
      <UrbanApartmentFacade pos={[6.2, 3.8, -10.8]} width={5.8} floors={3} isNight seed={3104} />

      <group position={[0, 0.25, -8.2]}>
        <Box size={[22.0, 0.36, 0.92]} pos={[0, 1.82, 0]} color="#454A56" />
        <Box size={[22.0, 0.12, 1.04]} pos={[0, 2.04, 0]} color="#585E6C" />
        {Array.from({ length: 9 }).map((_, aIdx) => {
          const px = -8.8 + aIdx * 2.2;
          return (
            <group key={`pier-${aIdx}`} position={[px, 0, 0]}>
              <Box size={[0.56, 1.85, 0.86]} pos={[0, 0.82, 0]} color="#3D424E" />
              <Box size={[0.76, 0.24, 0.92]} pos={[-0.68, 1.56, 0]} rot={[0, 0, 0.36]} color="#434854" />
              <Box size={[0.76, 0.24, 0.92]} pos={[0.68, 1.56, 0]} rot={[0, 0, -0.36]} color="#434854" />
            </group>
          );
        })}

        <group position={[trainX, 2.34, 0.05]}>
          {[-3.4, -1.7, 0, 1.7, 3.4].map((cx, cIdx) => (
            <group key={`car-${cIdx}`} position={[cx, 0, 0]}>
              <Box size={[1.58, 0.52, 0.62]} pos={[0, 0, 0]} color="#353E4E" />
              <Box size={[1.54, 0.08, 0.58]} pos={[0, 0.28, 0]} color="#505B6E" />
              {[-0.52, -0.18, 0.18, 0.52].map((wx, wIdx) => (
                <mesh key={`tw-${cIdx}-${wIdx}`} position={[wx, 0.04, 0.32]} layers={LAYER_FX}>
                  <planeGeometry args={[0.24, 0.18]} />
                  <meshBasicMaterial color="#FFE29E" />
                </mesh>
              ))}
            </group>
          ))}
          <mesh position={[4.24, 0.02, 0.22]} layers={LAYER_FX}>
            <circleGeometry args={[0.11, 14]} />
            <meshBasicMaterial color="#FFF2BE" />
          </mesh>
          <pointLight position={[0, 0.35, 0.9]} color="#FFD488" intensity={1.45} distance={7.5} decay={2} />
        </group>
      </group>

      <group position={[-3.12, 0, -0.95]}>
        <Box size={[0.56, 0.88, 3.45]} pos={[0, 0.44, 0]} color="#533F30" />
        <Box size={[0.62, 0.06, 3.55]} pos={[0.02, 0.90, 0]} color="#C2B8A8" />
        {[-1.12, 0.25].map((mz, mIdx) => (
          <group key={`mirror-${mIdx}`} position={[0.24, 1.92, mz]}>
            <Box size={[0.06, 1.56, 1.18]} pos={[-0.52, 0, 0]} color="#4B382A" />
            <mesh position={[-0.48, 0, 0]} rotation={[0, Math.PI / 2, 0]} layers={LAYER_FX}>
              <planeGeometry args={[1.04, 1.42]} />
              <meshBasicMaterial color="#7C8E9E" transparent opacity={0.58} />
            </mesh>
            <Box size={[0.14, 0.18, 0.12]} pos={[-0.44, 0.86, 0]} color="#B8945E" />
            <mesh position={[-0.37, 0.82, 0]} rotation={[0, Math.PI / 2, 0]} layers={LAYER_FX}>
              <circleGeometry args={[0.06, 12]} />
              <meshBasicMaterial color="#FFE2A4" />
            </mesh>
          </group>
        ))}
        <Cyl r={0.075} h={0.22} pos={[0.08, 1.04, -0.82]} color="#5A8AB2" />
        <Cyl r={0.08} h={0.03} pos={[0.08, 1.16, -0.82]} color="#9BA4B0" />
        <Cyl r={0.055} h={0.18} pos={[0.10, 1.02, -0.52]} color="#C89E62" />
        <Cyl r={0.048} h={0.15} pos={[0.06, 1.00, -0.28]} color="#7A947E" />
        <Box size={[0.22, 0.03, 0.34]} pos={[0.12, 0.94, 0.18]} color="#A8B0BA" />
        <Box size={[0.14, 0.015, 0.04]} pos={[0.12, 0.96, 0.14]} rot={[0, 0.3, 0]} color="#5D6570" />
        <Box size={[0.16, 0.015, 0.03]} pos={[0.12, 0.96, 0.24]} rot={[0, -0.2, 0]} color="#2A2F38" />
        <Box size={[0.38, 0.48, 0.44]} pos={[0.04, 1.16, 1.15]} color="#CCC4B6" />
        <Box size={[0.32, 0.36, 0.03]} pos={[0.24, 1.16, 1.15]} color="#8FA2B4" />
      </group>

      <group position={[2.45, 1.88, -2.68]}>
        <Cyl r={0.11} h={0.68} pos={[0, 0, 0]} color="#D8D2C6" />
        <Cyl r={0.13} h={0.08} pos={[0, 0.36, 0]} color="#8E7A58" />
        <Cyl r={0.13} h={0.08} pos={[0, -0.36, 0]} color="#8E7A58" />
        {[-0.18, 0.0, 0.18].map((sy, sIdx) => (
          <Box
            key={`stripe-${sIdx}`}
            size={[0.23, 0.09, 0.04]}
            pos={[0, sy + ((poleSpin * 0.08) % 0.12) - 0.06, 0.10]}
            rot={[0, 0, 0.38]}
            color={sIdx % 2 === 0 ? "#B85248" : "#4A6B94"}
          />
        ))}
      </group>

      <group position={[-0.35, 0, -0.78]} rotation={[0, 0.42, 0]}>
        <Cyl r={0.30} h={0.07} pos={[0, 0.035, 0]} color="#7D8590" />
        <Cyl r={0.09} h={0.36} pos={[0, 0.24, 0]} color="#8E96A2" />
        <Box size={[0.54, 0.09, 0.52]} pos={[0, 0.45, 0]} color="#7C3B36" />
        <Box size={[0.52, 0.56, 0.10]} pos={[0, 0.74, -0.22]} rot={[-0.12, 0, 0]} color="#743631" />
        <Box size={[0.30, 0.14, 0.08]} pos={[0, 1.08, -0.26]} color="#68302C" />
        {[-0.29, 0.29].map((ax, aIdx) => (
          <group key={`barm-${aIdx}`} position={[ax, 0.62, 0.02]}>
            <Box size={[0.07, 0.05, 0.46]} pos={[0, 0.05, 0]} color="#68302C" />
            <Cyl r={0.022} h={0.18} pos={[0, -0.04, 0.16]} color="#9BA3AE" />
          </group>
        ))}
        <Box size={[0.42, 0.04, 0.24]} pos={[0, 0.03, 0.36]} rot={[0.08, 0, 0]} color="#8E96A2" />
      </group>

      <group position={[0.15, 3.68, -1.05]}>
        <Cyl r={0.03} h={0.48} pos={[0, 0.24, 0]} color="#3B3530" />
        <Cyl r={0.14} h={0.09} pos={[0, 0, 0]} color="#4D443C" />
        {[0, 1, 2, 3].map((bIdx) => (
          <group key={`blade-${bIdx}`} rotation={[0, fanRot + (bIdx * Math.PI) / 2, 0]}>
            <Box size={[0.68, 0.018, 0.12]} pos={[0.42, -0.01, 0]} color="#5C4636" />
          </group>
        ))}
      </group>

      <pointLight position={[-1.45, 2.55, -0.45]} color="#FFD699" intensity={1.48} distance={5.8} decay={2} />
      <pointLight position={[1.35, 2.45, -1.65]} color="#C4D4EA" intensity={0.85} distance={5.6} decay={2} />

      <ProceduralNPC pos={[-2.18, 0, -1.35]} rotY={0.72} seed={3108} mode="stand" time={time} />

      <group position={[2.12, 0, 1.78]}>
        <Cyl r={0.22} h={0.05} pos={[0, 0.025, 0]} color="#2F2620" />
        <Cyl r={0.032} h={1.82} pos={[0, 0.92, 0]} color="#3E3128" />
        <Box size={[0.38, 0.78, 0.22]} pos={[-0.08, 1.28, 0.04]} color="#343B46" />
        <Cyl r={0.16} h={0.09} pos={[0.04, 1.84, 0]} rot={[0.15, 0, -0.22]} color="#52463C" />
      </group>
    </group>
  );
};

export const RainyBusShelterRetreatSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const blinkerOn = Math.sin(time * 7.5) > 0;
  const rippleScale = 0.65 + ((time * 0.55) % 0.65);

  return (
    <group>
      <Box size={[16.0, 0.22, 8.8]} pos={[0, -0.11, -0.6]} color="#232833" />
      <Box size={[16.0, 0.16, 3.8]} pos={[0, 0.08, -2.35]} color="#3B414D" />
      <Box size={[16.0, 0.18, 0.22]} pos={[0, 0.09, -0.42]} color="#565E6C" />
      {[-5.2, -2.6, 0, 2.6, 5.2].map((lx, lIdx) => (
        <Box key={`lane-dash-${lIdx}`} size={[1.25, 0.012, 0.14]} pos={[lx, 0.006, 1.45]} color="#8E8668" shadow={false} />
      ))}

      <UrbanApartmentFacade pos={[-4.6, 3.8, -5.85]} width={7.2} floors={3} isNight seed={3111} />
      <UrbanApartmentFacade pos={[4.4, 3.8, -6.15]} width={7.2} floors={3} isNight seed={3112} />
      <PainterlyTree pos={[-5.4, 0.14, -3.45]} scale={0.95} seed={3113} mood="rainy" time={time} />
      <OverheadWires spanX={13.0} y={4.55} zPositions={[-3.2, -5.1]} sag={0.32} />

      <group position={[-1.28, 0.14, -1.78]}>
        <Box size={[3.35, 0.10, 1.48]} pos={[0, 2.48, 0.12]} rot={[0.08, 0, 0]} color="#2F3744" />
        {[-1.52, 0, 1.52].map((px, pIdx) => (
          <Cyl key={`s-post-${pIdx}`} r={0.042} h={2.48} pos={[px, 1.24, -0.48]} color="#384150" />
        ))}
        <mesh position={[-0.76, 1.26, -0.46]} layers={LAYER_FX}>
          <planeGeometry args={[1.42, 2.08]} />
          <meshBasicMaterial color="#6D849E" transparent opacity={0.22} />
        </mesh>
        <mesh position={[0.76, 1.26, -0.46]} layers={LAYER_FX}>
          <planeGeometry args={[1.42, 2.08]} />
          <meshBasicMaterial color="#6D849E" transparent opacity={0.22} />
        </mesh>
        <Box size={[0.78, 1.12, 0.08]} pos={[1.52, 1.32, 0.02]} rot={[0, Math.PI / 2, 0]} color="#3D4756" />
        <mesh position={[1.47, 1.32, 0.02]} rotation={[0, -Math.PI / 2, 0]} layers={LAYER_FX}>
          <planeGeometry args={[0.64, 0.96]} />
          <meshBasicMaterial color="#D8CEBA" />
        </mesh>
        <Box size={[0.02, 0.56, 0.02]} pos={[1.46, 1.34, -0.10]} color="#4E7496" shadow={false} />
        <Box size={[0.02, 0.44, 0.02]} pos={[1.46, 1.28, 0.08]} color="#B8644E" shadow={false} />
        <Box size={[2.15, 0.06, 0.42]} pos={[-0.22, 0.46, -0.22]} color="#685240" />
        <Box size={[0.08, 0.44, 0.36]} pos={[-1.08, 0.22, -0.22]} color="#2E3542" />
        <Box size={[0.08, 0.44, 0.36]} pos={[0.64, 0.22, -0.22]} color="#2E3542" />
        <mesh position={[0, 2.39, 0.06]} rotation={[Math.PI / 2, 0, 0]} layers={LAYER_FX}>
          <planeGeometry args={[2.35, 0.14]} />
          <meshBasicMaterial color="#FFE2AA" />
        </mesh>
        <pointLight position={[-0.2, 2.22, 0.24]} color="#FFD28E" intensity={1.58} distance={5.8} decay={2} />
      </group>

      <group position={[2.25, 0, 0.26]}>
        <Box size={[5.15, 2.38, 1.96]} pos={[0, 1.38, 0]} color="#3D5266" />
        <Box size={[5.18, 0.26, 1.98]} pos={[0, 0.88, 0]} color="#C8A26A" />
        <Box size={[5.05, 0.16, 1.86]} pos={[0, 2.62, 0]} color="#4F6478" />
        {[-1.95, 1.65].map((wx, wIdx) => (
          <group key={`bwheel-${wIdx}`} position={[wx, 0.44, -0.88]}>
            <Cyl r={0.44} h={0.26} pos={[0, 0, 0]} rot={[Math.PI / 2, 0, 0]} color="#1D2128" />
            <Cyl r={0.24} h={0.28} pos={[0, 0, 0]} rot={[Math.PI / 2, 0, 0]} color="#7D8694" />
          </group>
        ))}
        {[-0.85, 0.12, 1.08, 2.02].map((gx, gIdx) => (
          <mesh key={`bus-win-${gIdx}`} position={[gx, 1.72, -0.99]} rotation={[0, Math.PI, 0]} layers={LAYER_FX}>
            <planeGeometry args={[0.78, 0.74]} />
            <meshBasicMaterial color="#FFE09C" />
          </mesh>
        ))}
        <Box size={[0.74, 1.88, 0.12]} pos={[-1.88, 1.24, -0.94]} color="#171C24" />
        <Box size={[0.14, 1.82, 0.06]} pos={[-2.20, 1.24, -0.99]} rot={[0, 0.55, 0]} color="#2A3442" />
        <Box size={[0.14, 1.82, 0.06]} pos={[-1.56, 1.24, -0.99]} rot={[0, -0.55, 0]} color="#2A3442" />
        <Box size={[0.66, 0.08, 0.24]} pos={[-1.88, 0.34, -0.92]} color="#525B68" />
        <Box size={[0.66, 0.08, 0.24]} pos={[-1.88, 0.56, -0.82]} color="#5E6876" />
        <mesh position={[-2.58, 0.72, -0.78]} rotation={[0, -Math.PI / 2, 0]} layers={LAYER_FX}>
          <circleGeometry args={[0.09, 12]} />
          <meshBasicMaterial color={blinkerOn ? "#FFA844" : "#5A4228"} />
        </mesh>
        <mesh position={[-2.58, 0.72, 0.68]} rotation={[0, -Math.PI / 2, 0]} layers={LAYER_FX}>
          <circleGeometry args={[0.12, 14]} />
          <meshBasicMaterial color="#FFF0BE" />
        </mesh>
        <pointLight position={[-1.85, 1.55, -1.42]} color="#FFD48E" intensity={1.42} distance={5.2} decay={2} />
      </group>

      {[
        [-0.85, 0.85],
        [0.45, 1.15],
        [-2.15, 0.62],
      ].map(([px, pz], rIdx) => (
        <group key={`puddle-${rIdx}`} position={[px, 0.008, pz]}>
          <mesh rotation={[-Math.PI / 2, 0, 0]} scale={[1.35, 0.68, 1]} layers={LAYER_FX}>
            <circleGeometry args={[0.56, 22]} />
            <meshBasicMaterial color="#8AA6C8" transparent opacity={0.22} />
          </mesh>
          <mesh rotation={[-Math.PI / 2, 0, 0]} scale={[rippleScale, rippleScale * 0.55, 1]} layers={LAYER_FX}>
            <ringGeometry args={[0.18, 0.21, 20]} />
            <meshBasicMaterial color="#DCE8FA" transparent opacity={0.34 * (1.3 - rippleScale)} />
          </mesh>
        </group>
      ))}

      <ProceduralNPC
        lane={[[-12.5, 0.14, -2.55], [13.5, 0.14, -2.55]]}
        speed={0.68}
        time={time + u * 2.2}
        seed={3115}
        isBlank
      />
      <ProceduralNPC pos={[0.28, 0.14, -0.68]} rotY={1.38} seed={3116} mode="stand" isBlank time={time} />

      <StreetLampProp pos={[-4.25, 0.14, -0.62]} height={4.2} lit />

      <group position={[-2.18, 0, 1.86]}>
        <Cyl r={0.095} h={3.9} pos={[0, 1.95, 0]} color="#1D232E" />
        <Cyl r={0.21} h={0.64} pos={[0.36, 0.32, -0.12]} color="#2A3240" />
      </group>
    </group>
  );
};

export const YellowedUnmailedEnvelopeDrawerSet: React.FC<{ time: number }> = ({ time }) => {
  const pendulumSwing = Math.sin(time * 2.4) * 0.18;

  return (
    <group>
      <Box size={[8.2, 0.16, 6.8]} pos={[0, -0.08, -1.0]} color="#49382C" />
      {Array.from({ length: 10 }).map((_, fx) => (
        <Box
          key={`plank-${fx}`}
          size={[0.02, 0.01, 6.4]}
          pos={[-3.6 + fx * 0.8, 0.004, -1.0]}
          color="#35281F"
          shadow={false}
        />
      ))}
      <Box size={[8.2, 4.1, 0.18]} pos={[0, 2.02, -3.35]} color="#4F5462" />
      <Box size={[0.18, 4.1, 6.8]} pos={[-3.45, 2.02, -1.0]} color="#454A58" />
      <Box size={[0.18, 4.1, 6.8]} pos={[3.55, 2.02, -1.0]} color="#424754" />
      <RoomTrim w={7.6} d={6.4} h={4.0} backZ={-3.35} leftX={-3.45} color="#3A2C22" />

      <DetailedCityWindow
        pos={[-1.42, 2.18, -3.18]}
        w={2.35}
        h={1.92}
        isNight
        skyColor="#263856"
        curtainColor="#4C566A"
        sunMoonX={-0.78}
        sunMoonY={0.58}
      />
      <StuffedBookshelf pos={[2.18, 0, -2.82]} w={1.26} h={2.12} />

      <group position={[0.58, 2.38, -3.22]}>
        <Box size={[0.42, 0.78, 0.14]} pos={[0, 0, 0]} color="#533D2D" />
        <mesh position={[0, 0.16, 0.076]} layers={LAYER_FX}>
          <circleGeometry args={[0.14, 18]} />
          <meshBasicMaterial color="#DFD6C4" />
        </mesh>
        <Box size={[0.016, 0.09, 0.01]} pos={[0.02, 0.19, 0.084]} rot={[0, 0, -0.5]} color="#24201C" shadow={false} />
        <group position={[0, -0.02, 0.05]} rotation={[0, 0, pendulumSwing]}>
          <Cyl r={0.008} h={0.28} pos={[0, -0.14, 0]} color="#A88E58" />
          <Cyl r={0.045} h={0.018} pos={[0, -0.28, 0]} rot={[Math.PI / 2, 0, 0]} color="#C8A866" />
        </group>
      </group>

      <group position={[0.08, 0, -0.58]}>
        <Box size={[1.92, 0.06, 0.68]} pos={[0, 0.75, 0]} color="#5D4432" />
        <Box size={[0.52, 0.72, 0.62]} pos={[-0.66, 0.36, 0]} color="#4E392A" />
        <Box size={[0.52, 0.72, 0.62]} pos={[0.66, 0.36, 0]} color="#4E392A" />
        {[-0.22, 0.0, 0.22].map((dy, dIdx) => (
          <group key={`sdrawer-${dIdx}`}>
            <Box size={[0.44, 0.18, 0.03]} pos={[-0.66, 0.48 - dIdx * 0.21, 0.32]} color="#584030" />
            <Box size={[0.44, 0.18, 0.03]} pos={[0.66, 0.48 - dIdx * 0.21, 0.32]} color="#584030" />
            <Cyl r={0.018} h={0.04} pos={[-0.66, 0.48 - dIdx * 0.21, 0.35]} rot={[Math.PI / 2, 0, 0]} color="#A68B5B" />
            <Cyl r={0.018} h={0.04} pos={[0.66, 0.48 - dIdx * 0.21, 0.35]} rot={[Math.PI / 2, 0, 0]} color="#A68B5B" />
          </group>
        ))}

        <group position={[0, 0.64, 0.30]}>
          <Box size={[0.72, 0.11, 0.44]} pos={[0, 0, 0]} color="#684E3A" />
          <Box size={[0.64, 0.02, 0.38]} pos={[0, -0.03, 0]} color="#3D302B" />
          <Cyl r={0.016} h={0.06} pos={[0, 0.01, 0.24]} rot={[Math.PI / 2, 0, 0]} color="#B89B64" />
          <Box size={[0.30, 0.018, 0.21]} pos={[-0.11, 0.01, 0.03]} rot={[0, 0.12, 0]} color="#DEC896" />
          <mesh position={[-0.11, 0.022, 0.03]} rotation={[-Math.PI / 2, 0, 0.12]} layers={LAYER_FX}>
            <circleGeometry args={[0.024, 12]} />
            <meshBasicMaterial color="#9E483E" />
          </mesh>
          <Box size={[0.16, 0.022, 0.20]} pos={[0.16, 0.012, 0.02]} rot={[0, -0.16, 0]} color="#2D3F5E" />
          <Box size={[0.14, 0.008, 0.18]} pos={[0.16, 0.024, 0.02]} rot={[0, -0.16, 0]} color="#D6C8A8" />
          <Cyl r={0.010} h={0.22} pos={[0.02, 0.015, -0.12]} rot={[0, 0.08, Math.PI / 2]} color="#262220" />
        </group>

        <group position={[-0.64, 0.78, -0.10]}>
          {[0, 1, 2, 3, 4].map((fIdx) => (
            <Box
              key={`grey-file-${fIdx}`}
              size={[0.32, 0.035, 0.34]}
              pos={[0, fIdx * 0.038 + 0.02, 0]}
              rot={[0, ((fIdx % 2) - 0.5) * 0.06, 0]}
              color={fIdx % 2 === 0 ? "#6C7480" : "#7E8692"}
            />
          ))}
        </group>

        <group position={[0.68, 0.78, -0.14]}>
          <Cyl r={0.11} h={0.04} pos={[0, 0.02, 0]} color="#9E8354" />
          <Cyl r={0.016} h={0.34} pos={[0, 0.19, -0.04]} rot={[0.15, 0, 0]} color="#9E8354" />
          <Box size={[0.28, 0.12, 0.16]} pos={[-0.04, 0.36, 0.04]} rot={[0.12, -0.25, 0]} color="#3F6B54" />
          <mesh position={[-0.04, 0.30, 0.05]} rotation={[Math.PI / 2, 0, 0]} layers={LAYER_FX}>
            <planeGeometry args={[0.22, 0.11]} />
            <meshBasicMaterial color="#FFE3A8" />
          </mesh>
          <pointLight position={[-0.18, 0.48, 0.22]} color="#FFD494" intensity={1.52} distance={4.8} decay={2} />
        </group>

        <group position={[0, 0, -0.50]}>
          <Box size={[0.48, 0.05, 0.46]} pos={[0, 0.45, 0]} color="#4B3728" />
          <Box size={[0.46, 0.50, 0.05]} pos={[0, 0.72, -0.21]} color="#4B3728" />
          {[-0.19, 0.19].map((lx, lIdx) => (
            <group key={`dchair-${lIdx}`}>
              <Box size={[0.05, 0.45, 0.05]} pos={[lx, 0.225, -0.19]} color="#3B2B1F" />
              <Box size={[0.05, 0.45, 0.05]} pos={[lx, 0.225, 0.19]} color="#3B2B1F" />
            </group>
          ))}
        </group>
      </group>

      <group position={[-1.98, 0, 1.72]}>
        <Box size={[0.52, 3.6, 0.14]} pos={[-0.24, 1.8, 0]} color="#262B36" />
        <Box size={[0.38, 1.05, 0.08]} pos={[0.14, 0.52, 0.12]} rot={[0, 0.32, 0]} color="#2C221B" />
      </group>
    </group>
  );
};

export const ChainedSpotlessHarborRowboatSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const boatBob = Math.sin(time * 1.45) * 0.032;
  const boatRoll = Math.sin(time * 1.15) * 0.035;
  const distantSailX = -2.2 + u * 2.8;
  const beaconPulse = 0.55 + 0.45 * Math.max(0, Math.sin(time * 2.6));

  return (
    <group>
      <mesh position={[0, -0.32, -5.5]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <planeGeometry args={[28, 22]} />
        <meshBasicMaterial color="#222E42" />
      </mesh>
      {Array.from({ length: 14 }).map((_, wIdx) => (
        <mesh
          key={`wave-${wIdx}`}
          position={[((wIdx * 2.3) % 10) - 4.8 + Math.sin(time * 0.8 + wIdx) * 0.22, -0.305, -1.8 - wIdx * 0.92]}
          rotation={[-Math.PI / 2, 0, 0]}
          layers={LAYER_FX}
        >
          <planeGeometry args={[1.45, 0.05]} />
          <meshBasicMaterial color={wIdx > 7 ? "#E6BA7E" : "#6D84A6"} transparent opacity={0.32} />
        </mesh>
      ))}

      <mesh position={[0, 4.4, -15.5]} layers={LAYER_FX}>
        <planeGeometry args={[32, 12]} />
        <meshBasicMaterial color="#3E4458" />
      </mesh>
      <mesh position={[2.8, 1.25, -15.2]} layers={LAYER_FX}>
        <planeGeometry args={[18, 3.6]} />
        <meshBasicMaterial color="#DFAB74" transparent opacity={0.38} />
      </mesh>
      <mesh position={[3.2, 2.35, -15.0]} layers={LAYER_FX}>
        <circleGeometry args={[0.52, 24]} />
        <meshBasicMaterial color="#FFE6B0" transparent opacity={0.78} />
      </mesh>

      <group position={[4.6, -0.25, -11.2]}>
        <Box size={[4.8, 0.72, 2.2]} pos={[0, 0.22, 0]} color="#2A303C" />
        <Cyl r={0.22} r2={0.32} h={1.85} pos={[0.8, 1.38, 0]} color="#D6CFC2" />
        <Cyl r={0.25} h={0.28} pos={[0.8, 2.42, 0]} color="#353B46" />
        <mesh position={[0.8, 2.42, 0.26]} layers={LAYER_FX}>
          <circleGeometry args={[0.14, 14]} />
          <meshBasicMaterial color="#FFE8A8" transparent opacity={beaconPulse} />
        </mesh>
      </group>

      <group position={[distantSailX, -0.28, -9.4]}>
        <Box size={[0.92, 0.16, 0.28]} pos={[0, 0.06, 0]} color="#DDD5C6" />
        <Cyl r={0.016} h={1.15} pos={[0.05, 0.62, 0]} color="#4B3B2E" />
        <mesh position={[-0.18, 0.66, 0.02]} layers={LAYER_FX}>
          <planeGeometry args={[0.44, 0.88]} />
          <meshBasicMaterial color="#F2EAE0" transparent opacity={0.86} />
        </mesh>
      </group>

      <group position={[0.85, 0, -0.85]}>
        <Box size={[4.25, 0.14, 6.4]} pos={[0, 0.15, 0.4]} color="#534133" />
        {Array.from({ length: 16 }).map((_, pIdx) => (
          <Box
            key={`pier-plank-${pIdx}`}
            size={[4.18, 0.03, 0.34]}
            pos={[0, 0.23, -2.55 + pIdx * 0.38]}
            color={pIdx % 2 === 0 ? "#624D3C" : "#564334"}
          />
        ))}
        {[
          [-1.88, -2.35],
          [-1.88, -0.55],
          [-1.88, 1.25],
          [1.88, -2.35],
          [1.88, -0.55],
        ].map(([px, pz], idx) => (
          <group key={`piling-${idx}`} position={[px, 0, pz]}>
            <Cyl r={0.14} h={1.42} pos={[0, 0.28, 0]} color="#3F3126" />
            <Cyl r={0.155} h={0.28} pos={[0, -0.22, 0]} color="#35423E" />
          </group>
        ))}

        <group position={[-1.62, 0.24, -0.48]}>
          <Cyl r={0.15} h={0.34} pos={[0, 0.17, 0]} color="#363B44" />
          <Cyl r={0.21} h={0.08} pos={[0, 0.35, 0]} color="#2D323A" />
          <Cyl r={0.18} h={0.09} pos={[0, 0.14, 0]} color="#8C4B32" />
        </group>

        <Cyl r={0.26} h={0.14} pos={[1.18, 0.31, -1.65]} color="#8E795A" />
        <Box size={[0.72, 0.44, 0.54]} pos={[1.32, 0.46, -0.78]} rot={[0, 0.22, 0]} color="#5C4838" />

        <group position={[-1.58, 0.24, -2.18]}>
          <Cyl r={0.048} h={2.55} pos={[0, 1.28, 0]} color="#2B313C" />
          <Box size={[0.52, 0.06, 0.06]} pos={[-0.22, 2.48, 0]} color="#2B313C" />
          <Cyl r={0.13} h={0.22} pos={[-0.44, 2.34, 0]} color="#A88654" />
          <mesh position={[-0.44, 2.28, 0]} layers={LAYER_FX}>
            <circleGeometry args={[0.11, 14]} />
            <meshBasicMaterial color="#FFE2A4" />
          </mesh>
          <pointLight position={[-0.44, 2.15, 0.25]} color="#FFD18A" intensity={1.58} distance={6.4} decay={2} />
        </group>
      </group>

      {Array.from({ length: 8 }).map((_, cIdx) => {
        const f = cIdx / 7;
        const cx = -0.77 - f * 0.72;
        const cy = 0.36 - f * 0.42 - Math.sin(f * Math.PI) * 0.14 + f * boatBob;
        const cz = -1.30 + f * 0.18;
        return (
          <Box
            key={`rust-link-${cIdx}`}
            size={[0.12, 0.055, 0.075]}
            pos={[cx, cy, cz]}
            rot={[0.2, -0.25, cIdx % 2 === 0 ? 0.45 : -0.35]}
            color={cIdx % 2 === 0 ? "#8E4A2E" : "#743B24"}
          />
        );
      })}

      <group position={[-1.88, -0.22 + boatBob, -1.02]} rotation={[0.02, 0.28, boatRoll]}>
        <Box size={[0.96, 0.36, 2.28]} pos={[0, 0.18, 0]} color="#E2DACB" />
        <Box size={[1.02, 0.09, 2.34]} pos={[0, 0.35, 0]} color="#7D3B36" />
        <Box size={[0.78, 0.24, 1.98]} pos={[0, 0.24, 0]} color="#68503D" />
        {[-0.58, 0.08, 0.68].map((bz, bIdx) => (
          <Box key={`thwart-${bIdx}`} size={[0.88, 0.045, 0.24]} pos={[0, 0.32, bz]} color="#7A5E48" />
        ))}
        <Cyl r={0.022} h={1.65} pos={[-0.24, 0.36, 0.08]} rot={[Math.PI / 2, 0, 0.05]} color="#A88B62" />
        <Cyl r={0.022} h={1.65} pos={[0.24, 0.36, 0.08]} rot={[Math.PI / 2, 0, -0.05]} color="#A88B62" />
        <Cyl r={0.045} h={0.08} pos={[0.36, 0.36, -0.98]} color="#8E4A2E" />
      </group>

      <group position={[2.18, 0, 1.82]}>
        <Cyl r={0.18} h={2.25} pos={[0, 0.85, 0]} color="#28201B" />
        <Cyl r={0.22} h={0.16} pos={[0, 0.32, 0]} color="#4E4234" />
      </group>
    </group>
  );
};

export const HallwayIdenticalGreyCoatsRackSet: React.FC<{ time: number }> = ({ time }) => {
  const lampSway = Math.sin(time * 0.95) * 0.02;

  return (
    <group>
      <Box size={[6.4, 0.16, 8.2]} pos={[0, -0.08, -1.4]} color="#4E3C2E" />
      {Array.from({ length: 8 }).map((_, px) => (
        <Box
          key={`hall-plank-${px}`}
          size={[0.02, 0.01, 7.8]}
          pos={[-2.1 + px * 0.6, 0.004, -1.4]}
          color="#3A2B20"
          shadow={false}
        />
      ))}
      <Box size={[6.4, 4.2, 0.18]} pos={[0, 2.05, -4.45]} color="#55524E" />
      <Box size={[0.18, 4.2, 8.2]} pos={[-1.92, 2.05, -1.4]} color="#5C5852" />
      <Box size={[0.18, 4.2, 8.2]} pos={[2.12, 2.05, -1.4]} color="#4F4C48" />
      <RoomTrim w={4.2} d={7.8} h={4.1} backZ={-4.45} leftX={-1.92} color="#3A2D23" />

      <group position={[0.18, 0, -4.32]}>
        <Box size={[1.34, 2.68, 0.12]} pos={[0, 1.34, 0]} color="#433428" />
        <Box size={[1.08, 2.46, 0.06]} pos={[0, 1.24, 0.04]} color="#524032" />
        <mesh position={[0, 2.96, 0.05]} layers={LAYER_FX}>
          <planeGeometry args={[1.18, 0.36]} />
          <meshBasicMaterial color="#8BA2BC" transparent opacity={0.42} />
        </mesh>
        <Cyl r={0.028} h={0.09} pos={[0.42, 1.12, 0.09]} rot={[Math.PI / 2, 0, 0]} color="#A88E60" />
      </group>

      <group position={[1.88, 0.44, -2.55]}>
        <Box size={[0.18, 0.68, 1.32]} pos={[0, 0, 0]} color="#9E9A92" />
        {Array.from({ length: 11 }).map((_, rIdx) => (
          <Box
            key={`rad-fin-${rIdx}`}
            size={[0.22, 0.64, 0.05]}
            pos={[-0.02, 0, -0.55 + rIdx * 0.11]}
            color="#B2ADA4"
          />
        ))}
        <Box size={[0.26, 0.05, 1.44]} pos={[-0.02, 0.42, 0]} color="#68503E" />
        <Cyl r={0.11} h={0.04} pos={[-0.02, 0.46, 0.38]} color="#C8C0B2" />
        <Box size={[0.18, 0.22, 0.04]} pos={[-0.08, 1.32, 0.38]} rot={[0, -Math.PI / 2, 0]} color="#DFD8C8" />
        <Box size={[0.18, 0.06, 0.045]} pos={[-0.08, 1.40, 0.38]} rot={[0, -Math.PI / 2, 0]} color="#9E4B42" />
      </group>

      <group position={[-1.78, 0, -1.35]}>
        <Box size={[0.08, 0.14, 3.65]} pos={[0.04, 1.88, 0]} color="#564132" />
        <Box size={[0.24, 0.05, 3.65]} pos={[0.12, 2.02, 0]} color="#624B3A" />
        {Array.from({ length: 10 }).map((_, cIdx) => {
          const cz = -1.58 + cIdx * 0.35;
          const greyShade = cIdx % 2 === 0 ? "#666D78" : "#5D6470";
          return (
            <group key={`coat-${cIdx}`} position={[0.18, 0, cz]}>
              <Cyl r={0.014} h={0.12} pos={[-0.06, 1.88, 0]} rot={[0, 0, Math.PI / 2]} color="#9E865A" />
              <Box size={[0.04, 0.08, 0.24]} pos={[0.02, 1.82, 0]} color="#6E533E" />
              <Box size={[0.18, 0.96, 0.28]} pos={[0.04, 1.32, 0]} color={greyShade} />
              <Box size={[0.20, 0.14, 0.24]} pos={[0.05, 1.74, 0]} color="#545B66" />
              <Box size={[0.09, 0.72, 0.10]} pos={[0.10, 1.36, 0.10]} rot={[0.05, 0, 0]} color={greyShade} />
              <Box size={[0.24, 0.08, 0.11]} pos={[0.12, 0.04, -0.05]} color="#4B4642" />
              <Box size={[0.24, 0.08, 0.11]} pos={[0.12, 0.04, 0.08]} color="#4B4642" />
            </group>
          );
        })}
      </group>

      <group position={[-1.52, 0, -3.68]}>
        <Cyl r={0.16} h={0.54} pos={[0, 0.27, 0]} color="#3F4652" />
        <Cyl r={0.022} h={0.78} pos={[-0.03, 0.46, 0.02]} rot={[0.08, 0, 0.12]} color="#2B313C" />
        <Cyl r={0.022} h={0.76} pos={[0.04, 0.45, -0.03]} rot={[-0.08, 0, -0.10]} color="#525864" />
      </group>

      <group position={[0.12, 3.85, -1.55]} rotation={[0, 0, lampSway]}>
        <Cyl r={0.012} h={1.02} pos={[0, -0.51, 0]} color="#2A2622" />
        <Cyl r={0.16} h={0.12} pos={[0, -1.04, 0]} color="#A6895A" />
        <mesh position={[0, -1.16, 0]} layers={LAYER_FX}>
          <sphereGeometry args={[0.16, 14, 12]} />
          <meshBasicMaterial color="#FFE2AA" />
        </mesh>
        <pointLight position={[0, -1.32, 0.15]} color="#FFD394" intensity={1.56} distance={6.0} decay={2} />
      </group>

      <group position={[1.92, 0, 1.65]}>
        <Box size={[0.88, 3.9, 0.20]} pos={[0.38, 1.95, 0]} color="#2D2723" />
        <Box size={[0.12, 3.9, 0.26]} pos={[-0.08, 1.95, 0]} color="#433428" />
        <Box size={[0.08, 0.13, 0.03]} pos={[0.14, 1.26, 0.11]} color="#C8C0B2" />
      </group>
    </group>
  );
};
