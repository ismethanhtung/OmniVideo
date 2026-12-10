import React from "react";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look } from "../engine/Stage";
import {
  melancholyAlleyLook,
  nostalgicDuskLook,
  rainyDuskStreetLook,
} from "../engine/ling/moods";
import {
  AtmosphericParticles3D,
  CommuterTrainCar3D,
  DrinkMugProp,
  OverheadWires,
  PainterlyTree,
  ParkBenchProp,
  ProceduralNPC,
  StreetLampProp,
  SurrealClockworkGears,
  SurrealMirrorWaterFloor,
  UrbanApartmentFacade,
  VintageBicycleProp,
} from "../engine/ling/decor3d";

export const preDawnPaperBoatHarborLook: Look = {
  ...nostalgicDuskLook,
  fog: "#556886",
  fogNear: 7.5,
  fogFar: 32,
  sun: { pos: [-2.4, 5.4, -12.0], color: "#FFD69E", intensity: 1.52, shadow: 15 },
  hemi: { sky: "#9EB2CE", ground: "#4F5A70", intensity: 0.85 },
  ambient: 0.19,
  exposure: 1.00,
  bloom: 0.50,
  aperture: 0.35,
};

export const dawnTerminalNamelessPartingLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#6A7E9A",
  fogNear: 7.4,
  fogFar: 31,
  sun: { pos: [3.2, 5.8, -8.5], color: "#FFD8A4", intensity: 1.56, shadow: 15 },
  hemi: { sky: "#A6B8D2", ground: "#5B6476", intensity: 0.86 },
  ambient: 0.19,
  exposure: 1.00,
  bloom: 0.48,
  aperture: 0.38,
};

export const earlyBakeryAlleyDawnLook: Look = {
  ...melancholyAlleyLook,
  fog: "#BFA88E",
  fogNear: 7.2,
  fogFar: 31,
  sun: { pos: [2.8, 6.4, -10.0], color: "#FFD9A6", intensity: 1.68, shadow: 15 },
  hemi: { sky: "#D8C4AA", ground: "#626B7E", intensity: 0.86 },
  ambient: 0.19,
  exposure: 1.00,
  bloom: 0.49,
  aperture: 0.36,
};

export const sunlitCourtyardHonestTeaLook: Look = {
  ...melancholyAlleyLook,
  fog: "#CBB69A",
  fogNear: 7.5,
  fogFar: 32,
  sun: { pos: [-3.0, 6.8, 3.8], color: "#FFDCAC", intensity: 1.66, shadow: 14 },
  hemi: { sky: "#DFCCB4", ground: "#666D7E", intensity: 0.86 },
  ambient: 0.19,
  exposure: 1.00,
  bloom: 0.47,
  aperture: 0.40,
};

export const macroDawnOverpassCatharsisLook: Look = {
  ...melancholyAlleyLook,
  fog: "#C8B398",
  fogNear: 6.8,
  fogFar: 30,
  sun: { pos: [2.6, 6.2, -9.0], color: "#FFDCA8", intensity: 1.70, shadow: 13 },
  hemi: { sky: "#DECAB0", ground: "#626A7C", intensity: 0.86 },
  ambient: 0.19,
  exposure: 1.00,
  bloom: 0.50,
  aperture: 0.46,
};

export const grandCraneViaductBoulevardLook: Look = {
  ...melancholyAlleyLook,
  fog: "#CEB99E",
  fogNear: 8.5,
  fogFar: 36,
  sun: { pos: [0.5, 7.6, -16.0], color: "#FFDCA6", intensity: 1.76, shadow: 18 },
  hemi: { sky: "#E2CEB4", ground: "#636C7E", intensity: 0.87 },
  ambient: 0.19,
  exposure: 1.00,
  bloom: 0.50,
  aperture: 0.34,
};

export const SurrealPaperBoatLanternHarborSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const driftZ = -u * 1.15;

  return (
    <group>
      <mesh position={[0, 9.6, -22]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#587096" />
      </mesh>
      <mesh position={[0, 2.2, -21.2]} layers={LAYER_FX}>
        <planeGeometry args={[68, 6.2]} />
        <meshBasicMaterial color="#E6BE8E" transparent opacity={0.30} />
      </mesh>
      <mesh position={[2.4, 3.8, -20.8]} layers={LAYER_FX}>
        <circleGeometry args={[1.25, 24]} />
        <meshBasicMaterial color="#FFE6B4" transparent opacity={0.42} />
      </mesh>

      <SurrealMirrorWaterFloor
        time={time}
        color="#445A78"
        rippleCenters={[
          [-1.4, -1.6],
          [0.8, -2.4],
          [2.4, -3.6],
        ]}
        paperBoats={[
          { pos: [-0.45, 0.01, -1.35 + driftZ], rotY: 0.12, glow: "#FFD992" },
          { pos: [0.68, 0.01, -2.15 + driftZ * 0.9], rotY: -0.16, glow: "#FFD992" },
          { pos: [-1.55, 0.01, -3.10 + driftZ * 0.8], rotY: 0.24, glow: "#FFE4B0" },
          { pos: [1.95, 0.01, -3.95 + driftZ * 0.7], rotY: -0.08, glow: "#FFD992" },
          { pos: [0.15, 0.01, -5.20 + driftZ * 0.6], rotY: 0.05, glow: "#FFE4B0" },
        ]}
      />

      <group position={[0, 0, 0.35]}>
        <Box size={[5.4, 0.24, 2.4]} pos={[0, 0.12, 0.4]} color="#7D6856" />
        {Array.from({ length: 9 }).map((_, idx) => (
          <Box
            key={`dock-board-${idx}`}
            size={[0.56, 0.02, 2.34]}
            pos={[-2.24 + idx * 0.56, 0.245, 0.4]}
            color={idx % 2 === 0 ? "#8B735E" : "#7F6854"}
          />
        ))}
        <Box size={[4.6, 0.14, 0.42]} pos={[0, 0.14, -0.96]} color="#735F4E" />
        <Box size={[4.6, 0.10, 0.42]} pos={[0, 0.06, -1.34]} color="#685545" />

        {([-2.15, 2.15] as const).map((bx, bIdx) => (
          <group key={`bollard-${bIdx}`} position={[bx, 0.24, -0.58]}>
            <Cyl r={0.11} r2={0.13} h={0.42} pos={[0, 0.21, 0]} color="#4E5868" />
            <Cyl r={0.13} h={0.05} pos={[0, 0.43, 0]} color="#5C6678" />
            <Cyl r={0.04} h={0.28} pos={[0, 0.30, 0]} rot={[0, 0, Math.PI / 2]} color="#4E5868" />
            <mesh position={[0, 0.04, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.17, 0.028, 8, 20]} />
              <meshStandardMaterial color="#B89B74" roughness={0.88} />
            </mesh>
          </group>
        ))}
      </group>

      <SurrealClockworkGears pos={[-3.4, 2.5, -8.6]} scale={0.92} time={0.5} tint="#A88E66" />
      <AtmosphericParticles3D
        variant="fireflies"
        count={32}
        span={[9.5, 3.8, 8.0]}
        center={[0, 1.8, -2.5]}
        time={time}
        seed={4519}
      />
    </group>
  );
};

export const DawnStationPlatformNamelessNodGoodbyeSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      <mesh position={[0, 9.6, -22]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#6D86AA" />
      </mesh>
      <mesh position={[0, 2.6, -21.2]} layers={LAYER_FX}>
        <planeGeometry args={[68, 6.4]} />
        <meshBasicMaterial color="#F2CCA0" transparent opacity={0.38} />
      </mesh>

      <UrbanApartmentFacade pos={[-6.2, 3.6, -13.0]} width={10.8} height={7.6} seed={4520} isNight={false} floors={4} cols={5} />
      <UrbanApartmentFacade pos={[6.2, 3.6, -13.5]} width={10.8} height={7.6} seed={4530} isNight={false} floors={4} cols={5} />
      <PainterlyTree pos={[-6.0, -0.3, -6.4]} seed={4540} mood="dusk" scale={1.16} time={time} />
      <PainterlyTree pos={[6.1, -0.3, -6.8]} seed={4541} mood="dusk" scale={1.12} time={time} />

      <Box size={[22.0, 0.56, 4.8]} pos={[0, -0.28, 0.98]} color="#949EAE" />
      <Box size={[22.0, 0.08, 0.24]} pos={[0, 0.02, -1.32]} color="#AEB8C8" />
      {Array.from({ length: 24 }).map((_, idx) => (
        <Box
          key={`dtact-${idx}`}
          size={[0.56, 0.018, 0.24]}
          pos={[-6.9 + idx * 0.60, 0.01, -0.96]}
          color="#DFB65E"
          shadow={false}
        />
      ))}
      {Array.from({ length: 15 }).map((_, idx) => (
        <Box
          key={`dpjoint-${idx}`}
          size={[0.024, 0.01, 4.5]}
          pos={[-7.0 + idx * 1.0, 0.005, 0.98]}
          color="#6E7888"
          shadow={false}
        />
      ))}

      <Box size={[22.0, 0.26, 3.6]} pos={[0, -0.58, -2.62]} color="#5C6678" />
      <Box size={[22.0, 0.06, 0.08]} pos={[0, -0.42, -1.94]} color="#96A0AE" />
      <Box size={[22.0, 0.06, 0.08]} pos={[0, -0.42, -3.18]} color="#96A0AE" />

      <CommuterTrainCar3D
        pos={[0.0, -0.44, -2.56]}
        bodyColor="#5F7892"
        stripeColor="#DFB066"
        doorOpen={1}
      />
      <Box size={[1.24, 0.05, 0.36]} pos={[0.0, 0.02, -1.38]} color="#768294" />

      {[-3.65, 3.65].map((cx, cIdx) => (
        <group key={`dcol-${cIdx}`} position={[cx, 0, 1.45]}>
          <Box size={[0.34, 0.22, 0.34]} pos={[0, 0.11, 0]} color="#6E7888" />
          <Box size={[0.18, 3.55, 0.18]} pos={[0, 1.88, 0]} color="#556172" />
          <Box size={[0.16, 0.14, 2.80]} pos={[0, 3.56, -0.95]} rot={[0.08, 0, 0]} color="#556172" />
        </group>
      ))}
      <Box size={[11.8, 0.12, 3.40]} pos={[0, 3.68, 0.48]} rot={[0.06, 0, 0]} color="#6C7B90" />

      <group position={[-2.95, 0, 1.85]}>
        <Box size={[1.38, 0.06, 0.44]} pos={[0, 0.45, 0]} color="#7E624C" />
        <Box size={[1.38, 0.34, 0.05]} pos={[0, 0.68, 0.19]} color="#7E624C" />
        <Box size={[0.08, 0.44, 0.38]} pos={[-0.56, 0.22, 0]} color="#46505E" />
        <Box size={[0.08, 0.44, 0.38]} pos={[0.56, 0.22, 0]} color="#46505E" />
      </group>

      <group position={[2.95, 0, 1.92]}>
        <Box size={[1.46, 1.96, 0.78]} pos={[0, 0.98, 0]} color="#7A6552" />
        <Box size={[1.58, 0.12, 0.92]} pos={[0, 2.02, 0]} color="#586E84" />
        <Box size={[1.18, 1.08, 0.05]} pos={[0, 1.16, -0.40]} color="#8C97A6" />
        {Array.from({ length: 6 }).map((_, rIdx) => (
          <Box
            key={`krib-${rIdx}`}
            size={[1.12, 0.022, 0.02]}
            pos={[0, 0.72 + rIdx * 0.18, -0.42]}
            color="#667180"
            shadow={false}
          />
        ))}
      </group>

      <ProceduralNPC lane={[[-14.0, 0, 2.5], [14.0, 0, 2.5]]} speed={0.78} seed={4548} isBlank={true} time={time} />
    </group>
  );
};

export const EarlyMorningBakeryAlleyLighterStrideSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      <mesh position={[0, 9.6, -21]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#C8B296" />
      </mesh>
      <mesh position={[2.6, 5.2, -20.2]} layers={LAYER_FX}>
        <circleGeometry args={[1.35, 24]} />
        <meshBasicMaterial color="#FFF0CA" transparent opacity={0.65} />
      </mesh>

      <UrbanApartmentFacade pos={[-5.4, 3.8, -10.8]} width={10.2} height={7.6} seed={4521} isNight={false} floors={4} cols={4} />
      <UrbanApartmentFacade pos={[5.4, 3.8, -11.4]} width={10.4} height={7.6} seed={4531} isNight={false} floors={4} cols={5} />
      <OverheadWires y={5.0} spanX={14.8} zPositions={[-3.2, -6.8, -9.8]} sag={0.40} />
      <PainterlyTree pos={[4.6, 0, -4.2]} seed={4552} mood="sunny" scale={1.14} time={time} />
      <PainterlyTree pos={[-5.2, 0, -5.8]} seed={4553} mood="sunny" scale={1.06} time={time} />

      <Box size={[18.0, 0.26, 8.6]} pos={[0, -0.13, -0.8]} color="#9B9082" />
      {Array.from({ length: 16 }).map((_, idx) => (
        <Box
          key={`cobble-row-${idx}`}
          size={[15.0, 0.008, 0.025]}
          pos={[0, 0.004, -3.6 + idx * 0.45]}
          color="#7D7366"
          shadow={false}
        />
      ))}

      <group position={[-1.45, 0, -2.35]}>
        <Box size={[4.6, 3.7, 0.34]} pos={[0, 1.85, 0]} color="#C8B79E" />
        <Box size={[4.6, 0.38, 0.38]} pos={[0, 0.19, 0.02]} color="#8C7A68" />
        <group position={[0, 2.74, 0.48]} rotation={[0.24, 0, 0]}>
          {Array.from({ length: 9 }).map((_, aIdx) => (
            <Box
              key={`awn-${aIdx}`}
              size={[0.46, 0.045, 1.08]}
              pos={[-1.84 + aIdx * 0.46, 0, 0]}
              color={aIdx % 2 === 0 ? "#9E584A" : "#EAE2D2"}
            />
          ))}
        </group>

        <Box size={[2.25, 1.56, 0.12]} pos={[0.55, 1.48, 0.14]} color="#6E543F" />
        <mesh position={[0.55, 1.48, 0.21]} layers={LAYER_FX}>
          <planeGeometry args={[2.04, 1.36]} />
          <meshBasicMaterial color="#FFE3AE" transparent opacity={0.78} />
        </mesh>
        {[1.06, 1.42, 1.78].map((sy, sIdx) => (
          <group key={`bread-shelf-${sIdx}`}>
            <Box size={[1.92, 0.035, 0.22]} pos={[0.55, sy, 0.12]} color="#7D5F46" />
            {Array.from({ length: 5 }).map((_, bIdx) => (
              <mesh key={`loaf-${bIdx}`} position={[-0.18 + bIdx * 0.36, sy + 0.065, 0.16]} scale={[1.35, 0.75, 0.9]}>
                <sphereGeometry args={[0.075, 10, 8]} />
                <meshStandardMaterial color="#C88B4B" roughness={0.85} />
              </mesh>
            ))}
          </group>
        ))}

        {[0, 1, 2].map((stIdx) => {
          const p = (time * 0.42 + stIdx * 0.33) % 1;
          return (
            <mesh
              key={`bsteam-${stIdx}`}
              position={[0.55 + Math.sin(p * 4 + stIdx) * 0.18, 1.65 + p * 0.75, 0.32]}
              layers={LAYER_FX}
            >
              <sphereGeometry args={[0.045 + p * 0.06, 8, 8]} />
              <meshBasicMaterial color="#FFFDF7" transparent opacity={(1 - p) * 0.28} depthWrite={false} />
            </mesh>
          );
        })}

        <group position={[-1.32, 1.32, 0.16]}>
          <Box size={[1.06, 2.48, 0.08]} pos={[0, 0, 0]} color="#6A513E" />
          <mesh position={[0, 0.42, 0.05]} layers={LAYER_FX}>
            <planeGeometry args={[0.76, 1.12]} />
            <meshBasicMaterial color="#FFE6B8" transparent opacity={0.62} />
          </mesh>
        </group>
        <pointLight position={[0.45, 1.85, 0.75]} color="#F8CC84" intensity={2.6} distance={5.8} decay={1.8} />
      </group>

      <group position={[-3.35, 0, -1.85]}>
        <Box size={[0.42, 0.26, 0.34]} pos={[0, 0.13, 0]} color="#5C748C" />
        <Box size={[0.42, 0.26, 0.34]} pos={[0.02, 0.39, -0.02]} rot={[0, 0.09, 0]} color="#B89462" />
      </group>

      <VintageBicycleProp pos={[1.85, 0, -1.78]} rotY={-0.34} frameColor="#607A6E" hasFrontBasket={true} />
      <StreetLampProp pos={[3.35, 0, -1.45]} rotY={-0.4} height={4.2} lit={false} />
      <ProceduralNPC lane={[[13.0, 0, -3.2], [-13.0, 0, -3.2]]} speed={0.84} seed={4559} isBlank={false} time={time} />
    </group>
  );
};

export const SunlitBreakfastTableHonestSentenceToFriendSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      <mesh position={[0, 9.2, -20]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#D2BEA4" />
      </mesh>
      <UrbanApartmentFacade pos={[-5.2, 3.8, -11.5]} width={10.2} height={7.6} seed={4522} isNight={false} floors={3} cols={4} />
      <UrbanApartmentFacade pos={[5.2, 3.8, -12.0]} width={10.2} height={7.6} seed={4532} isNight={false} floors={3} cols={4} />
      <PainterlyTree pos={[-3.6, 0, -3.8]} seed={4562} mood="sunny" scale={1.18} time={time} />
      <PainterlyTree pos={[3.8, 0, -4.2]} seed={4563} mood="sunny" scale={1.12} time={time} />

      <Box size={[12.0, 0.22, 8.2]} pos={[0, -0.11, -0.8]} color="#B6A590" />
      {Array.from({ length: 11 }).map((_, idx) => (
        <Box
          key={`ctile-x-${idx}`}
          size={[0.022, 0.008, 7.6]}
          pos={[-4.0 + idx * 0.80, 0.004, -0.8]}
          color="#968674"
          shadow={false}
        />
      ))}
      {Array.from({ length: 9 }).map((_, idx) => (
        <Box
          key={`ctile-z-${idx}`}
          size={[9.6, 0.008, 0.022]}
          pos={[0, 0.004, -3.4 + idx * 0.72]}
          color="#968674"
          shadow={false}
        />
      ))}

      <group position={[0, 0, -2.95]}>
        <Box size={[9.6, 1.32, 0.28]} pos={[0, 0.66, 0]} color="#9E6A5A" />
        <Box size={[9.8, 0.08, 0.36]} pos={[0, 1.35, 0]} color="#C2B4A2" />
        {Array.from({ length: 12 }).map((_, bIdx) => (
          <Box
            key={`brick-pilaster-${bIdx}`}
            size={[0.18, 1.28, 0.32]}
            pos={[-4.4 + bIdx * 0.80, 0.65, 0]}
            color="#8F5D4E"
          />
        ))}
      </group>

      <group position={[0, 0, -1.0]}>
        {([-2.35, 2.35] as const).map((px) =>
          ([-1.75, 1.45] as const).map((pz, zIdx) => (
            <Box key={`perg-post-${px}-${zIdx}`} size={[0.14, 3.10, 0.14]} pos={[px, 1.55, pz]} color="#6E5542" />
          ))
        )}
        <Box size={[5.10, 0.14, 0.14]} pos={[0, 3.12, -1.75]} color="#6E5542" />
        <Box size={[5.10, 0.14, 0.14]} pos={[0, 3.12, 1.45]} color="#6E5542" />
        {Array.from({ length: 9 }).map((_, rIdx) => (
          <Box
            key={`perg-slat-${rIdx}`}
            size={[0.09, 0.10, 3.48]}
            pos={[-2.0 + rIdx * 0.50, 3.22, -0.15]}
            color="#7B604B"
          />
        ))}
      </group>

      <group position={[0, 0, -0.94]}>
        <Box size={[1.44, 0.055, 0.66]} pos={[0, 0.74, 0]} color="#82654E" />
        <Box size={[1.36, 0.035, 0.58]} pos={[0, 0.70, 0]} color="#68503D" />
        {([-0.64, 0.64] as const).map((lx) =>
          ([-0.26, 0.26] as const).map((lz, kIdx) => (
            <Box key={`btleg-${lx}-${kIdx}`} size={[0.058, 0.70, 0.058]} pos={[lx, 0.35, lz]} color="#624B39" />
          ))
        )}

        <group position={[-0.02, 0.77, -0.02]}>
          <Cyl r={0.085} r2={0.105} h={0.13} pos={[0, 0.065, 0]} color="#D8CFC0" />
          <Cyl r={0.055} h={0.025} pos={[0, 0.138, 0]} color="#B8AE9E" />
          <Cyl r={0.014} h={0.10} pos={[0.09, 0.08, 0]} rot={[0, 0, -0.55]} color="#D8CFC0" />
        </group>
        <DrinkMugProp pos={[-0.26, 0.77, -0.10]} seed={4571} steam={true} time={time} />
        <DrinkMugProp pos={[0.38, 0.77, 0.04]} seed={4572} steam={true} time={time} />
        <Cyl r={0.11} h={0.016} pos={[0.16, 0.778, -0.14]} color="#F2ECE0" />
        <mesh position={[0.14, 0.805, -0.14]} scale={[1.2, 0.7, 0.9]}>
          <sphereGeometry args={[0.045, 10, 8]} />
          <meshStandardMaterial color="#C88B4C" roughness={0.86} />
        </mesh>
      </group>

      {[
        { x: -0.28, z: -1.43, ry: 0.12 },
        { x: 0.90, z: -0.94, ry: -Math.PI / 2 + 0.10 },
      ].map((ch, idx) => (
        <group key={`cchair-${idx}`} position={[ch.x, 0, ch.z]} rotation={[0, ch.ry, 0]}>
          <Box size={[0.42, 0.045, 0.40]} pos={[0, 0.45, 0]} color="#6E5440" />
          <Box size={[0.40, 0.36, 0.04]} pos={[0, 0.66, -0.18]} color="#6E5440" />
          {([-0.17, 0.17] as const).map((lx) =>
            ([-0.16, 0.16] as const).map((lz, lIdx) => (
              <Box key={`ccleg-${lx}-${lIdx}`} size={[0.04, 0.44, 0.04]} pos={[lx, 0.22, lz]} color="#564131" />
            ))
          )}
        </group>
      ))}

      <VintageBicycleProp pos={[-2.85, 0, -2.35]} rotY={0.28} frameColor="#5C7488" />
      <group position={[2.85, 0, -2.25]}>
        <Box size={[0.82, 0.56, 0.42]} pos={[0, 0.28, 0]} color="#7D634E" />
        <Box size={[0.88, 0.045, 0.46]} pos={[0, 0.58, 0]} color="#92755E" />
        <Cyl r={0.09} r2={0.12} h={0.22} pos={[-0.18, 0.71, 0]} color="#B8765A" />
        <Cyl r={0.07} r2={0.09} h={0.18} pos={[0.16, 0.69, 0.04]} color="#6A8474" />
        <Cyl r={0.012} h={0.34} pos={[-0.18, 0.92, 0]} rot={[0.12, 0, -0.18]} color="#7A624E" />
        <Cyl r={0.010} h={0.30} pos={[-0.14, 0.90, 0.02]} rot={[-0.10, 0, 0.22]} color="#7A624E" />
      </group>
      <StreetLampProp pos={[-4.25, 0, -2.15]} rotY={0.3} height={4.1} lit={false} />
      <AtmosphericParticles3D variant="dust-motes" count={24} span={[5.6, 2.8, 4.4]} center={[0, 1.6, -1.2]} time={time} seed={4575} />
    </group>
  );
};

export const MacroDawnOverpassBreezeCatharsisSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      <mesh position={[0, 9.0, -21]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#D4BFA4" />
      </mesh>
      <mesh position={[2.2, 4.4, -19.8]} layers={LAYER_FX}>
        <circleGeometry args={[1.45, 24]} />
        <meshBasicMaterial color="#FFF3D0" transparent opacity={0.68} />
      </mesh>

      <UrbanApartmentFacade pos={[-5.6, 2.2, -12.6]} width={10.6} height={7.6} seed={4523} isNight={false} floors={4} cols={4} />
      <UrbanApartmentFacade pos={[5.6, 2.4, -13.2]} width={10.8} height={7.6} seed={4533} isNight={false} floors={4} cols={5} />
      <PainterlyTree pos={[-2.6, -1.2, -4.6]} seed={4581} mood="sunny" scale={1.32} time={time} />
      <PainterlyTree pos={[2.8, -1.1, -4.9]} seed={4582} mood="sunny" scale={1.28} time={time} />
      <OverheadWires y={3.8} spanX={14.0} zPositions={[-6.4, -9.6]} sag={0.36} />

      <Box size={[10.4, 0.24, 3.2]} pos={[0, -0.12, -0.35]} color="#9A948C" />
      {Array.from({ length: 12 }).map((_, idx) => (
        <Box
          key={`deck-seam-${idx}`}
          size={[0.022, 0.008, 3.0]}
          pos={[-4.4 + idx * 0.80, 0.005, -0.35]}
          color="#78726B"
          shadow={false}
        />
      ))}

      <group position={[0, 0, -1.65]}>
        <Box size={[10.4, 0.14, 0.18]} pos={[0, 0.07, 0]} color="#7D7872" />
        <Box size={[10.4, 0.06, 0.10]} pos={[0, 1.06, 0]} color="#7D624C" />
        <Box size={[10.4, 0.035, 0.04]} pos={[0, 0.56, 0]} color="#5A6474" />
        {Array.from({ length: 21 }).map((_, bIdx) => (
          <Cyl
            key={`baluster-${bIdx}`}
            r={0.016}
            h={0.96}
            pos={[-4.8 + bIdx * 0.48, 0.56, 0]}
            color="#535D6C"
          />
        ))}
      </group>

      <group position={[0, 0, 1.18]}>
        <Box size={[10.4, 0.12, 0.16]} pos={[0, 0.06, 0]} color="#7D7872" />
        <Box size={[10.4, 0.055, 0.09]} pos={[0, 1.02, 0]} color="#7D624C" />
        {[-3.6, -1.8, 1.8, 3.6].map((rx, rIdx) => (
          <Cyl key={`frail-${rIdx}`} r={0.018} h={0.94} pos={[rx, 0.52, 0]} color="#535D6C" />
        ))}
      </group>

      <group position={[-2.95, 0, -1.15]}>
        <ParkBenchProp pos={[0, 0, 0]} rotY={0.08} seed={4584} />
        <Cyl r={0.14} r2={0.12} h={0.46} pos={[1.18, 0.23, 0.04]} color="#5B6676" />
        <Cyl r={0.15} h={0.04} pos={[1.18, 0.47, 0.04]} color="#495362" />
      </group>

      <StreetLampProp pos={[-3.4, -0.8, -3.2]} rotY={0.3} height={4.4} lit={false} />
      <AtmosphericParticles3D
        variant="dust-motes"
        count={28}
        span={[5.2, 2.6, 3.8]}
        center={[0, 1.45, -0.8]}
        time={time}
        seed={4583}
      />
    </group>
  );
};

export const GrandCraneDawnViaductTrainAndBoulevardFinaleSet: React.FC<{ time: number; u: number }> = ({
  time,
  u,
}) => {
  const trainX = -3.8 + u * 7.6;

  return (
    <group>
      <mesh position={[0, 10.5, -24]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#D6C2A6" />
      </mesh>
      <mesh position={[0, 3.6, -23.0]} layers={LAYER_FX}>
        <planeGeometry args={[68, 7.6]} />
        <meshBasicMaterial color="#FFE6BA" transparent opacity={0.44} />
      </mesh>
      <mesh position={[1.8, 6.2, -22.5]} layers={LAYER_FX}>
        <circleGeometry args={[1.55, 24]} />
        <meshBasicMaterial color="#FFF5D4" transparent opacity={0.72} />
      </mesh>

      <UrbanApartmentFacade pos={[-7.2, 4.0, -15.6]} width={11.4} height={8.0} seed={4524} isNight={false} floors={4} cols={5} />
      <UrbanApartmentFacade pos={[7.2, 4.0, -16.0]} width={11.4} height={8.0} seed={4534} isNight={false} floors={4} cols={5} />

      <group position={[0, 0, -9.2]}>
        <Box size={[28.0, 0.56, 2.8]} pos={[0, 3.15, 0]} color="#9E9488" />
        <Box size={[28.0, 0.34, 0.14]} pos={[0, 3.56, 1.34]} color="#B2A89B" />
        <Box size={[28.0, 0.34, 0.14]} pos={[0, 3.56, -1.34]} color="#B2A89B" />
        {[-9.6, -4.8, 0.0, 4.8, 9.6].map((px, pIdx) => (
          <group key={`viaduct-pier-${pIdx}`} position={[px, 0, 0]}>
            <Box size={[1.15, 3.0, 2.4]} pos={[0, 1.50, 0]} color="#8E8478" />
            <Box size={[1.36, 0.24, 2.6]} pos={[0, 2.92, 0]} color="#A2988C" />
          </group>
        ))}
        <CommuterTrainCar3D
          pos={[trainX, 2.95, 0]}
          bodyColor="#5C7690"
          stripeColor="#E0B066"
          doorOpen={0}
        />
      </group>

      <Box size={[26.0, 0.20, 4.8]} pos={[0, -0.42, -5.2]} color="#6E8BA8" />
      {Array.from({ length: 12 }).map((_, wIdx) => (
        <mesh
          key={`river-glint-${wIdx}`}
          position={[-6.5 + wIdx * 1.2 + Math.sin(time * 1.4 + wIdx) * 0.2, -0.30, -4.6 - (wIdx % 3) * 0.6]}
          rotation={[-Math.PI / 2, 0, 0]}
          layers={LAYER_FX}
        >
          <planeGeometry args={[0.72, 0.08]} />
          <meshBasicMaterial color="#FFF2CA" transparent opacity={0.55} />
        </mesh>
      ))}

      <Box size={[24.0, 0.28, 5.4]} pos={[0, -0.14, 0.1]} color="#A69B8D" />
      <Box size={[24.0, 0.24, 4.8]} pos={[0, -0.20, 5.0]} color="#7D8490" />
      <Box size={[24.0, 0.18, 0.26]} pos={[0, -0.04, 2.68]} color="#BCB2A4" />

      <group position={[0, 0, -2.45]}>
        <Box size={[24.0, 0.72, 0.28]} pos={[0, 0.36, 0]} color="#9A8F82" />
        <Box size={[24.0, 0.10, 0.36]} pos={[0, 0.76, 0]} color="#B6ACA0" />
        {Array.from({ length: 13 }).map((_, idx) => (
          <Box key={`parapet-post-${idx}`} size={[0.34, 0.84, 0.36]} pos={[-9.6 + idx * 1.6, 0.42, 0]} color="#8C8276" />
        ))}
      </group>

      <PainterlyTree pos={[-5.2, 0, -1.75]} seed={4591} mood="sunny" scale={1.18} time={time} />
      <PainterlyTree pos={[-1.6, 0, -1.82]} seed={4592} mood="sunny" scale={1.12} time={time} />
      <PainterlyTree pos={[2.4, 0, -1.78]} seed={4593} mood="sunny" scale={1.20} time={time} />
      <PainterlyTree pos={[6.2, 0, -1.80]} seed={4594} mood="sunny" scale={1.14} time={time} />

      <ParkBenchProp pos={[-3.35, 0, -1.68]} rotY={0} seed={4595} />
      <ParkBenchProp pos={[4.15, 0, -1.68]} rotY={0} seed={4596} />
      <VintageBicycleProp pos={[3.15, 0, -1.62]} rotY={-0.25} frameColor="#5A748A" hasFrontBasket={true} />
      <StreetLampProp pos={[-4.2, 0, -1.95]} rotY={0} height={4.4} lit={false} />
      <StreetLampProp pos={[0.8, 0, -1.95]} rotY={0} height={4.4} lit={false} />
      <StreetLampProp pos={[5.4, 0, -1.95]} rotY={0} height={4.4} lit={false} />

      <ProceduralNPC lane={[[-14.5, 0, -0.95], [14.5, 0, -0.95]]} speed={0.86} seed={4597} isBlank={false} time={time} />
      <ProceduralNPC lane={[[14.5, 0, 1.35], [-14.5, 0, 1.35]]} speed={0.80} seed={4598} isBlank={false} time={time} />
      <ProceduralNPC lane={[[-14.5, 0, 1.85], [14.5, 0, 1.85]]} speed={0.92} seed={4599} isBlank={true} time={time} />

      <AtmosphericParticles3D
        variant="dust-motes"
        count={30}
        span={[12.0, 4.0, 7.0]}
        center={[0, 1.8, -1.0]}
        time={time}
        seed={4600}
      />
    </group>
  );
};
