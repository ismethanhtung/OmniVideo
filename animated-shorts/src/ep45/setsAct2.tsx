import React from "react";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look } from "../engine/Stage";
import {
  chiaroscuroWallLook,
  lonelyNightRoomLook,
  rainyDuskStreetLook,
} from "../engine/ling/moods";
import {
  AtmosphericParticles3D,
  CommuterTrainCar3D,
  DeskClutterPack,
  DetailedCityWindow,
  LivedInBed,
  OverheadWires,
  PainterlyTree,
  ProceduralNPC,
  RoomTrim,
  StreetLampProp,
  StuffedBookshelf,
  SurrealClockworkGears,
  TransitHandStrap,
  UrbanApartmentFacade,
  WallACUnit,
  WallPosterCluster,
  WardrobeCabinet,
} from "../engine/ling/decor3d";

export const lateNightPhoneDraftRoomLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#4B5B76",
  fogNear: 6.5,
  fogFar: 26,
  sun: { pos: [-2.6, 4.5, 3.0], color: "#CFE0F8", intensity: 1.36, shadow: 12 },
  hemi: { sky: "#859BC0", ground: "#55505C", intensity: 0.83 },
  ambient: 0.19,
  exposure: 1.00,
  bloom: 0.48,
  aperture: 0.36,
};

export const surrealGlassWebPrisonLook: Look = {
  ...chiaroscuroWallLook,
  fog: "#49546A",
  fogNear: 6.8,
  fogFar: 28,
  sun: { pos: [1.6, 5.2, 3.6], color: "#F2CE9A", intensity: 1.38, shadow: 14 },
  hemi: { sky: "#94A4BE", ground: "#4D4E5C", intensity: 0.82 },
  ambient: 0.18,
  exposure: 0.99,
  bloom: 0.48,
  aperture: 0.35,
};

export const mistyNightStationBoardingLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#4E627E",
  fogNear: 7.2,
  fogFar: 30,
  sun: { pos: [-2.2, 5.4, 3.2], color: "#F6CE92", intensity: 1.44, shadow: 15 },
  hemi: { sky: "#8298BA", ground: "#4F596C", intensity: 0.84 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.38,
};

export const piercedNightTrainCabinLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#52647E",
  fogNear: 6.6,
  fogFar: 27,
  sun: { pos: [1.5, 4.6, 2.9], color: "#F7D49C", intensity: 1.46, shadow: 11 },
  hemi: { sky: "#8EA2BF", ground: "#56535E", intensity: 0.85 },
  ambient: 0.19,
  exposure: 1.00,
  bloom: 0.48,
  aperture: 0.40,
};

export const PhoneContactListUnsentDraftRoomSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const clockSec = time * 1.1;

  return (
    <group>
      <Box size={[8.8, 0.20, 7.2]} pos={[0, -0.10, -0.8]} color="#88715D" />
      {Array.from({ length: 13 }).map((_, idx) => (
        <Box
          key={`rplank-${idx}`}
          size={[0.02, 0.008, 6.8]}
          pos={[-3.8 + idx * 0.64, 0.004, -0.8]}
          color="#695544"
          shadow={false}
        />
      ))}
      <Box size={[2.25, 0.018, 1.45]} pos={[-0.15, 0.01, -0.35]} rot={[0, 0.04, 0]} color="#68788C" />
      <Box size={[2.05, 0.008, 1.25]} pos={[-0.15, 0.02, -0.35]} rot={[0, 0.04, 0]} color="#7D8DA2" />

      <Box size={[8.8, 3.95, 0.24]} pos={[0, 1.97, -3.25]} color="#929CAB" />
      <Box size={[0.24, 3.95, 7.2]} pos={[-4.15, 1.97, -0.8]} color="#8690A0" />
      <Box size={[0.24, 3.95, 7.2]} pos={[4.15, 1.97, -0.8]} color="#8690A0" />
      <RoomTrim w={8.3} d={6.8} h={3.90} backZ={-3.22} leftX={-4.12} color="#5F4C3D" />

      <DetailedCityWindow
        pos={[-1.55, 2.02, -3.10]}
        w={2.25}
        h={1.82}
        skyColor="#4E6994"
        curtainColor="#626F88"
        isNight={true}
      />
      <WallACUnit pos={[1.85, 3.18, -3.02]} />
      <WallPosterCluster pos={[0.52, 2.16, -3.11]} />

      <group position={[2.05, 2.38, -3.11]}>
        <Cyl r={0.22} h={0.04} pos={[0, 0, 0]} rot={[Math.PI / 2, 0, 0]} color="#5C4838" />
        <mesh position={[0, 0, 0.025]} layers={LAYER_FX}>
          <circleGeometry args={[0.19, 20]} />
          <meshBasicMaterial color="#EAE3D5" />
        </mesh>
        <Box size={[0.016, 0.11, 0.01]} pos={[0.03, 0.03, 0.03]} rot={[0, 0, -0.7]} color="#2B2828" />
        <Box size={[0.012, 0.14, 0.01]} pos={[0, 0, 0.032]} rot={[0, 0, -clockSec]} color="#8C4B40" />
      </group>

      <LivedInBed pos={[-2.48, 0, -1.78]} rotY={Math.PI / 2} seed={4507} />
      <StuffedBookshelf pos={[2.75, 0, -2.86]} w={1.18} h={2.06} />
      <WardrobeCabinet pos={[3.35, 0, -0.95]} rotY={-Math.PI / 2} seed={4517} />

      <group position={[0.04, 0, -1.04]}>
        <Box size={[1.48, 0.05, 0.66]} pos={[0, 0.74, 0]} color="#785D48" />
        <Box size={[1.42, 0.035, 0.58]} pos={[0, 0.70, 0]} color="#5E4736" />
        {([-0.68, 0.68] as const).map((lx) =>
          ([-0.27, 0.27] as const).map((lz, kIdx) => (
            <Box key={`dleg-${lx}-${kIdx}`} size={[0.055, 0.70, 0.055]} pos={[lx, 0.35, lz]} color="#564132" />
          ))
        )}
        <DeskClutterPack pos={[0.10, 0.765, -0.04]} time={time} />

        <group position={[-0.50, 0.765, -0.14]}>
          <Cyl r={0.085} r2={0.10} h={0.03} pos={[0, 0.015, 0]} color="#8E724E" />
          <Cyl r={0.012} h={0.34} pos={[0, 0.18, 0]} rot={[0.12, 0, 0.08]} color="#A8895C" />
          <Box size={[0.22, 0.09, 0.13]} pos={[0.04, 0.35, 0.04]} rot={[0.18, -0.2, 0]} color="#4B7462" />
          <mesh position={[0.04, 0.31, 0.05]} layers={LAYER_FX}>
            <sphereGeometry args={[0.045, 10, 8]} />
            <meshBasicMaterial color="#FFF1C2" />
          </mesh>
          <pointLight position={[0.06, 0.28, 0.08]} color="#F8CC82" intensity={2.4} distance={4.4} decay={1.8} />
        </group>

        <Box size={[0.10, 0.014, 0.17]} pos={[0.02, 0.772, 0.12]} rot={[0, -0.08, 0]} color="#343D4B" />
        <mesh position={[0.02, 0.781, 0.12]} rotation={[-Math.PI / 2, 0, -0.08]} layers={LAYER_FX}>
          <planeGeometry args={[0.082, 0.145]} />
          <meshBasicMaterial color="#9AC0EA" transparent opacity={0.75} />
        </mesh>
      </group>

      <group position={[0.04, 0, -1.52]}>
        <Box size={[0.44, 0.045, 0.42]} pos={[0, 0.45, 0]} color="#5D4838" />
        <Box size={[0.42, 0.36, 0.04]} pos={[0, 0.66, -0.19]} color="#5D4838" />
        {([-0.18, 0.18] as const).map((lx) =>
          ([-0.17, 0.17] as const).map((lz, lIdx) => (
            <Box key={`sleg7-${lx}-${lIdx}`} size={[0.04, 0.44, 0.04]} pos={[lx, 0.22, lz]} color="#4A382B" />
          ))
        )}
      </group>

      <group position={[1.18, 0, -0.95]}>
        <Cyl r={0.13} r2={0.10} h={0.32} pos={[0, 0.16, 0]} color="#6E7886" />
        <mesh position={[-0.03, 0.28, 0.02]}>
          <sphereGeometry args={[0.042, 8, 8]} />
          <meshStandardMaterial color="#EFEAE0" roughness={0.9} />
        </mesh>
        <mesh position={[0.04, 0.29, -0.02]}>
          <sphereGeometry args={[0.038, 8, 8]} />
          <meshStandardMaterial color="#EFEAE0" roughness={0.9} />
        </mesh>
      </group>
      <Box size={[0.26, 0.04, 0.09]} pos={[0.88, 0.02, -1.36]} rot={[0, 0.18, 0]} color="#E6E0D6" />
      <Cyl r={0.006} h={0.62} pos={[0.74, 0.32, -1.28]} rot={[0.15, 0, 0.22]} color="#3A404A" />

      <group position={[-3.82, 0, 0.85]}>
        <Box size={[0.42, 0.78, 1.16]} pos={[0, 0.39, 0]} color="#6C5442" />
        <Box size={[0.46, 0.04, 1.22]} pos={[0, 0.80, 0]} color="#7E634E" />
        <Box size={[0.14, 0.06, 0.26]} pos={[0.34, 0.03, -0.18]} rot={[0, 0.22, 0]} color="#526882" />
        <Box size={[0.14, 0.06, 0.26]} pos={[0.36, 0.03, 0.06]} rot={[0, -0.14, 0]} color="#526882" />
        <Cyl r={0.045} r2={0.05} h={0.12} pos={[0.02, 0.88, -0.24]} color="#8C6254" />
        <Box size={[0.18, 0.03, 0.14]} pos={[0.02, 0.835, 0.22]} rot={[0, 0.16, 0]} color="#E8E1D4" />
      </group>

      <group position={[-4.01, 1.65, -0.15]}>
        <Box size={[0.04, 0.12, 0.56]} pos={[0, 0, 0]} color="#685140" />
        {[-0.18, 0, 0.18].map((hz, hIdx) => (
          <group key={`coat-peg-${hIdx}`} position={[0.03, -0.02, hz]}>
            <Cyl r={0.012} h={0.07} pos={[0.02, 0, 0]} rot={[0, 0, Math.PI / 2]} color="#B89662" />
            {hIdx === 0 ? (
              <Box size={[0.12, 0.64, 0.24]} pos={[0.05, -0.34, 0]} rot={[0.05, 0, 0]} color="#4E647E" />
            ) : null}
            {hIdx === 2 ? (
              <Box size={[0.10, 0.48, 0.18]} pos={[0.05, -0.26, 0]} rot={[-0.04, 0, 0]} color="#8C5A4C" />
            ) : null}
          </group>
        ))}
      </group>
    </group>
  );
};

export const SurrealGlassWebReputationPrisonSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const ringNodes = Array.from({ length: 6 }).map((_, idx) => {
    const ang = -Math.PI * 0.82 + (idx / 5) * Math.PI * 1.64;
    const rad = 2.65;
    return {
      x: Math.sin(ang) * rad,
      z: -0.75 - Math.cos(ang) * rad * 0.72,
      ry: Math.atan2(-Math.sin(ang), Math.cos(ang) * 0.72),
      h: 0.22 + (idx % 2) * 0.12,
    };
  });

  return (
    <group>
      <mesh position={[0, 9.2, -20]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#4A5874" />
      </mesh>
      <Box size={[20.0, 0.24, 18.0]} pos={[0, -0.12, -3.0]} color="#687386" />
      {[1.1, 2.0, 3.1].map((r, rIdx) => (
        <mesh key={`mosaic-ring-${rIdx}`} position={[0, 0.008, -0.75]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
          <ringGeometry args={[r, r + 0.035, 36]} />
          <meshBasicMaterial color="#B8C4D4" transparent opacity={0.28} />
        </mesh>
      ))}

      <SurrealClockworkGears pos={[0, 2.85, -5.4]} scale={1.08} time={time} tint="#B8925A" />
      <AtmosphericParticles3D variant="dust-motes" count={28} span={[8.0, 3.8, 7.0]} center={[0, 1.9, -1.8]} time={time} seed={4508} />

      <group position={[0, 0, -0.75]}>
        <Cyl r={0.86} r2={0.94} h={0.10} pos={[0, 0.05, 0]} color="#7D7268" />
        {[
          [-0.62, -0.62],
          [0.62, -0.62],
          [-0.62, 0.62],
          [0.62, 0.62],
        ].map(([px, pz], pIdx) => (
          <Box key={`cage-post-${pIdx}`} size={[0.045, 2.18, 0.045]} pos={[px, 1.18, pz]} color="#9E7E56" />
        ))}
        <Box size={[1.30, 0.05, 1.30]} pos={[0, 2.28, 0]} color="#9E7E56" />
        {[-0.62, 0.62].map((pz, gIdx) => (
          <mesh key={`glass-fb-${gIdx}`} position={[0, 1.18, pz]} layers={LAYER_FX}>
            <planeGeometry args={[1.20, 2.08]} />
            <meshBasicMaterial color="#CFE0F4" transparent opacity={gIdx === 1 ? 0.14 : 0.22} />
          </mesh>
        ))}
        {[-0.62, 0.62].map((px, gIdx) => (
          <mesh key={`glass-lr-${gIdx}`} position={[px, 1.18, 0]} rotation={[0, Math.PI / 2, 0]} layers={LAYER_FX}>
            <planeGeometry args={[1.20, 2.08]} />
            <meshBasicMaterial color="#CFE0F4" transparent opacity={0.20} />
          </mesh>
        ))}
      </group>

      {ringNodes.map((nd, idx) => {
        const dx = 0 - nd.x;
        const dy = 1.28 - (nd.h + 1.05);
        const dz = -0.75 - nd.z;
        const dist = Math.hypot(dx, dy, dz);
        const yaw = Math.atan2(dx, dz);
        const pitch = Math.acos(Math.max(-1, Math.min(1, dy / dist)));

        return (
          <group key={`web-node-${idx}`}>
            <Cyl r={0.34} r2={0.38} h={nd.h} pos={[nd.x, nd.h / 2, nd.z]} color="#5C6676" />
            <ProceduralNPC
              pos={[nd.x, nd.h, nd.z]}
              rotY={nd.ry}
              seed={4540 + idx}
              isBlank={true}
              time={time}
            />
            <mesh
              position={[nd.x + dx * 0.5, nd.h + 1.05 + dy * 0.5, nd.z + dz * 0.5]}
              rotation={[pitch, yaw, 0]}
              layers={LAYER_FX}
            >
              <cylinderGeometry args={[0.005, 0.005, dist, 5]} />
              <meshBasicMaterial color="#D6A86E" transparent opacity={0.52} />
            </mesh>
            <group position={[nd.x + dx * 0.45, nd.h + 1.05 + dy * 0.45 - 0.08, nd.z + dz * 0.45]}>
              <Cyl r={0.022} r2={0.038} h={0.06} pos={[0, 0, 0]} color="#C89E5E" />
            </group>
          </group>
        );
      })}

      {[-3.45, 3.45].map((ax, aIdx) => (
        <group key={`outer-arch-${aIdx}`} position={[ax, 0, -2.65]} rotation={[0, ax < 0 ? 0.42 : -0.42, 0]}>
          <Box size={[0.14, 2.85, 0.14]} pos={[-0.65, 1.42, 0]} color="#5A6374" />
          <Box size={[0.14, 2.85, 0.14]} pos={[0.65, 1.42, 0]} color="#5A6374" />
          <Box size={[1.48, 0.14, 0.18]} pos={[0, 2.88, 0]} color="#687284" />
          <mesh position={[0, 1.42, 0]} layers={LAYER_FX}>
            <planeGeometry args={[1.16, 2.66]} />
            <meshBasicMaterial color="#9BB6D6" transparent opacity={0.14} />
          </mesh>
          <Cyl r={0.008} h={0.42} pos={[0, 2.60, 0]} color="#8C7454" />
          <Box size={[0.16, 0.22, 0.16]} pos={[0, 2.32, 0]} color="#F2C882" />
          <mesh position={[0, 2.32, 0]} layers={LAYER_FX}>
            <sphereGeometry args={[0.24, 10, 8]} />
            <meshBasicMaterial color="#FFE2A6" transparent opacity={0.22} depthWrite={false} />
          </mesh>
        </group>
      ))}

      {Array.from({ length: 5 }).map((_, idx) => {
        const nextIdx = idx + 1;
        const n1 = ringNodes[idx];
        const n2 = ringNodes[nextIdx];
        const mx = (n1.x + n2.x) * 0.5;
        const my = (n1.h + n2.h) * 0.5 + 1.02;
        const mz = (n1.z + n2.z) * 0.5;
        const segLen = Math.hypot(n2.x - n1.x, n2.z - n1.z);
        const segYaw = Math.atan2(n2.x - n1.x, n2.z - n1.z);
        return (
          <mesh key={`cross-web-${idx}`} position={[mx, my, mz]} rotation={[Math.PI / 2, segYaw, 0]} layers={LAYER_FX}>
            <cylinderGeometry args={[0.004, 0.004, segLen, 5]} />
            <meshBasicMaterial color="#C89E66" transparent opacity={0.38} />
          </mesh>
        );
      })}

      <pointLight position={[0, 2.4, -0.3]} color="#F6CE8C" intensity={2.4} distance={6.8} decay={1.8} />
    </group>
  );
};

export const MistyPlatformBoardingLastTrainSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const doorSlide = Math.min(1, 0.65 + u * 0.45);

  return (
    <group>
      <mesh position={[0, 9.6, -22]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#4E6486" />
      </mesh>
      <UrbanApartmentFacade pos={[-6.2, 3.6, -12.8]} width={10.8} height={7.6} seed={4509} isNight={true} floors={4} cols={5} />
      <UrbanApartmentFacade pos={[6.0, 3.6, -13.4]} width={11.0} height={7.6} seed={4510} isNight={true} floors={4} cols={5} />
      <PainterlyTree pos={[-6.4, -0.4, -6.5]} seed={4518} mood="night" scale={1.15} time={time} />
      <PainterlyTree pos={[6.6, -0.4, -7.2]} seed={4519} mood="night" scale={1.08} time={time} />
      <OverheadWires y={5.4} spanX={16.0} zPositions={[-5.2, -9.4]} sag={0.38} />

      <Box size={[22.0, 0.56, 4.6]} pos={[0, -0.28, 0.95]} color="#838E9E" />
      <Box size={[22.0, 0.08, 0.24]} pos={[0, 0.02, -1.22]} color="#9BA6B6" />
      {Array.from({ length: 24 }).map((_, idx) => (
        <Box
          key={`tactile-${idx}`}
          size={[0.56, 0.018, 0.24]}
          pos={[-6.9 + idx * 0.60, 0.01, -0.88]}
          color="#D6AE58"
          shadow={false}
        />
      ))}
      {Array.from({ length: 15 }).map((_, idx) => (
        <Box
          key={`pjoint-${idx}`}
          size={[0.025, 0.01, 4.3]}
          pos={[-7.0 + idx * 1.0, 0.005, 0.95]}
          color="#5E6878"
          shadow={false}
        />
      ))}

      <Box size={[22.0, 0.26, 3.6]} pos={[0, -0.58, -2.55]} color="#535D6E" />
      <Box size={[22.0, 0.06, 0.08]} pos={[0, -0.42, -1.86]} color="#8C96A4" />
      <Box size={[22.0, 0.06, 0.08]} pos={[0, -0.42, -3.12]} color="#8C96A4" />
      {Array.from({ length: 26 }).map((_, tIdx) => (
        <Box
          key={`sleeper-${tIdx}`}
          size={[0.20, 0.06, 1.68]}
          pos={[-7.5 + tIdx * 0.60, -0.46, -2.49]}
          color="#5E4D40"
        />
      ))}

      <CommuterTrainCar3D
        pos={[0.35, -0.44, -2.48]}
        bodyColor="#58708A"
        stripeColor="#D8A85E"
        doorOpen={doorSlide}
      />
      <Box size={[1.18, 0.05, 0.34]} pos={[0.35, 0.02, -1.32]} color="#687484" />

      {[-3.45, 3.65].map((cx, cIdx) => (
        <group key={`canopy-col-${cIdx}`} position={[cx, 0, 1.35]}>
          <Box size={[0.34, 0.22, 0.34]} pos={[0, 0.11, 0]} color="#5E6878" />
          <Box size={[0.18, 3.55, 0.18]} pos={[0, 1.88, 0]} color="#495464" />
          <Box size={[0.16, 0.14, 2.75]} pos={[0, 3.56, -0.95]} rot={[0.08, 0, 0]} color="#495464" />
        </group>
      ))}
      <Box size={[11.6, 0.12, 3.35]} pos={[0.10, 3.68, 0.42]} rot={[0.06, 0, 0]} color="#5D6B7E" />
      {[-2.2, 0.2, 2.6].map((lx, lIdx) => (
        <group key={`plat-light-${lIdx}`} position={[lx, 3.48, 0.32]}>
          <Box size={[1.12, 0.07, 0.16]} pos={[0, 0, 0]} color="#424C5A" />
          <mesh position={[0, -0.042, 0]} rotation={[Math.PI / 2, 0, 0]} layers={LAYER_FX}>
            <planeGeometry args={[0.98, 0.11]} />
            <meshBasicMaterial color="#FFF1C6" />
          </mesh>
        </group>
      ))}

      <group position={[-1.95, 2.74, 0.58]}>
        <Cyl r={0.022} h={0.82} pos={[0, 0.45, 0]} color="#46505E" />
        <Box size={[0.52, 0.52, 0.14]} pos={[0, 0, 0]} color="#3F4856" />
        <mesh position={[0, 0, 0.076]} layers={LAYER_FX}>
          <circleGeometry args={[0.20, 20]} />
          <meshBasicMaterial color="#F2ECE0" />
        </mesh>
        <Box size={[0.016, 0.10, 0.01]} pos={[-0.03, 0.04, 0.082]} rot={[0, 0, 0.42]} color="#262424" />
        <Box size={[0.014, 0.14, 0.01]} pos={[-0.02, 0.05, 0.084]} rot={[0, 0, 0.18]} color="#262424" />
      </group>

      <group position={[-2.65, 0, 1.55]}>
        <Box size={[1.42, 0.06, 0.44]} pos={[0, 0.45, 0]} color="#765B46" />
        <Box size={[1.42, 0.34, 0.05]} pos={[0, 0.68, 0.19]} color="#765B46" />
        <Box size={[0.08, 0.44, 0.38]} pos={[-0.58, 0.22, 0]} color="#3D4654" />
        <Box size={[0.08, 0.44, 0.38]} pos={[0.58, 0.22, 0]} color="#3D4654" />
      </group>

      <group position={[2.85, 0, 1.72]}>
        <Box size={[0.88, 1.82, 0.56]} pos={[0, 0.91, 0]} color="#4F6680" />
        <mesh position={[-0.04, 1.18, -0.285]} rotation={[0, Math.PI, 0]} layers={LAYER_FX}>
          <planeGeometry args={[0.64, 0.76]} />
          <meshBasicMaterial color="#F6D79E" transparent opacity={0.82} />
        </mesh>
        {[-0.20, 0, 0.20].map((vx, vIdx) => (
          <Cyl key={`can-${vIdx}`} r={0.032} h={0.11} pos={[vx - 0.04, 1.16, -0.26]} color={vIdx === 1 ? "#8E4E42" : "#587868"} />
        ))}
      </group>

      <StreetLampProp pos={[-4.85, 0, 0.65]} rotY={0.2} height={4.1} lit={true} />
      <ProceduralNPC pos={[-2.55, 0.10, 1.50]} rotY={Math.PI} seed={4551} mode="sit" isBlank={true} time={time} />

      <group position={[-4.55, 0, 2.05]}>
        <Box size={[1.45, 0.12, 1.85]} pos={[0, -0.04, 0]} color="#788394" />
        {[0, 1, 2, 3].map((stIdx) => (
          <Box
            key={`exit-step-${stIdx}`}
            size={[1.38, 0.12, 0.34]}
            pos={[0, -0.14 - stIdx * 0.12, 0.65 + stIdx * 0.32]}
            color="#6A7586"
          />
        ))}
        {([-0.68, 0.68] as const).map((rx, rIdx) => (
          <group key={`exit-rail-${rIdx}`} position={[rx, 0, 0]}>
            <Cyl r={0.018} h={0.96} pos={[0, 0.48, -0.55]} color="#B8C2D0" />
            <Cyl r={0.018} h={0.96} pos={[0, 0.36, 0.55]} color="#B8C2D0" />
            <Cyl r={0.016} h={1.26} pos={[0, 0.90, 0]} rot={[Math.PI / 2 + 0.10, 0, 0]} color="#C6D0DE" />
          </group>
        ))}
      </group>

      <group position={[1.35, 0, 1.88]}>
        <Cyl r={0.028} h={2.05} pos={[-0.58, 1.02, 0]} color="#495464" />
        <Cyl r={0.028} h={2.05} pos={[0.58, 1.02, 0]} color="#495464" />
        <Box size={[1.28, 0.88, 0.10]} pos={[0, 1.48, 0]} color="#3F4A5A" />
        <mesh position={[0, 1.48, -0.056]} rotation={[0, Math.PI, 0]} layers={LAYER_FX}>
          <planeGeometry args={[1.12, 0.72]} />
          <meshBasicMaterial color="#EAE3D4" />
        </mesh>
        {[-0.22, -0.04, 0.14].map((ry, idx) => (
          <Box
            key={`map-bar-${idx}`}
            size={[0.84, 0.045, 0.02]}
            pos={[0, 1.48 + ry, -0.06]}
            color={idx === 0 ? "#557290" : "#8E6856"}
            shadow={false}
          />
        ))}
      </group>

      <mesh position={[1.15, 0.008, 0.55]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.4, 0.65, 1]} layers={LAYER_FX}>
        <circleGeometry args={[0.64, 22]} />
        <meshBasicMaterial color="#E6BE82" transparent opacity={0.18} />
      </mesh>
    </group>
  );
};

export const PiercedWindowNightTrainParallelCabinSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const scrollX = -((time * 2.35) % 14.0);
  const strapSway = Math.sin(time * 2.2) * 0.065;

  return (
    <group>
      <mesh position={[0, 5.2, -16]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#4B6184" />
      </mesh>

      {[-1, 0, 1].map((blk) => (
        <group key={`scroll-city-${blk}`} position={[scrollX + blk * 14.0, -0.6, -8.8]}>
          <UrbanApartmentFacade pos={[-3.4, 3.6, 0]} width={6.4} height={7.2} seed={4560 + blk} isNight={true} floors={4} cols={3} />
          <UrbanApartmentFacade pos={[3.6, 3.8, -0.8]} width={6.6} height={7.6} seed={4570 + blk} isNight={true} floors={4} cols={3} />
          <StreetLampProp pos={[0.2, 0, 2.6]} rotY={Math.PI / 2} height={4.4} lit={true} />
          <PainterlyTree pos={[-0.2, 0, 1.8]} seed={4580 + blk} mood="night" scale={0.96} time={time} />
        </group>
      ))}

      <Box size={[8.6, 0.20, 3.4]} pos={[0, -0.10, -0.10]} color="#6E7888" />
      {Array.from({ length: 9 }).map((_, rIdx) => (
        <Box
          key={`aisle-rib-${rIdx}`}
          size={[8.2, 0.008, 0.04]}
          pos={[0, 0.005, -0.58 + rIdx * 0.18]}
          color="#555E6C"
          shadow={false}
        />
      ))}

      <Box size={[8.6, 0.22, 3.4]} pos={[0, 2.74, -0.10]} color="#B6BECB" />
      <mesh position={[0, 2.62, -0.24]} rotation={[Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <planeGeometry args={[7.8, 0.56]} />
        <meshBasicMaterial color="#FFE8B6" transparent opacity={0.90} />
      </mesh>
      <pointLight position={[-1.4, 2.28, -0.25]} color="#F8CF8A" intensity={2.6} distance={6.4} decay={1.8} />
      <pointLight position={[1.4, 2.28, -0.25]} color="#F8CF8A" intensity={2.6} distance={6.4} decay={1.8} />

      <Box size={[8.6, 1.06, 0.12]} pos={[0, 0.53, -1.36]} color="#8C97A8" />
      <Box size={[8.6, 0.42, 0.14]} pos={[0, 2.48, -1.36]} color="#96A1B2" />
      <Box size={[8.6, 0.07, 0.18]} pos={[0, 1.06, -1.34]} color="#626D7E" />
      {[-3.6, -2.1, -0.92, 0.92, 2.1, 3.6].map((mx, mIdx) => (
        <Box key={`cab-mull-${mIdx}`} size={[0.12, 1.24, 0.14]} pos={[mx, 1.68, -1.36]} color="#535E6E" />
      ))}
      {[-2.85, 0.0, 2.85].map((gx, gIdx) => (
        <group key={`cab-pane-${gIdx}`} position={[gx, 1.68, -1.33]}>
          <mesh layers={LAYER_FX}>
            <planeGeometry args={[gIdx === 1 ? 1.72 : 1.38, 1.18]} />
            <meshBasicMaterial color="#DCEAF8" transparent opacity={0.14} />
          </mesh>
          {Array.from({ length: 5 }).map((_, dIdx) => (
            <mesh
              key={`wdrop-${dIdx}`}
              position={[-0.52 + dIdx * 0.27, 0.34 - ((time * 0.25 + dIdx * 0.21) % 0.72), 0.01]}
              layers={LAYER_FX}
            >
              <sphereGeometry args={[0.012, 6, 6]} />
              <meshBasicMaterial color="#EBF4FF" transparent opacity={0.48} />
            </mesh>
          ))}
        </group>
      ))}

      <Box size={[7.6, 0.10, 0.44]} pos={[0, 0.44, -1.06]} color="#4B6682" />
      <Box size={[7.6, 0.38, 0.10]} pos={[0, 0.19, -0.92]} color="#566172" />
      <Box size={[7.6, 0.42, 0.08]} pos={[0, 0.72, -1.27]} color="#557290" />
      {[-2.4, -1.6, -0.84, 0.0, 0.84, 1.6, 2.4].map((sx, sIdx) => (
        <Box key={`seat-div-${sIdx}`} size={[0.025, 0.11, 0.45]} pos={[sx, 0.445, -1.06]} color="#3D546C" shadow={false} />
      ))}
      {([-1.88, 1.88] as const).map((px, pIdx) => (
        <group key={`seat-glass-guard-${pIdx}`} position={[px, 0.86, -1.04]}>
          <Cyl r={0.016} h={0.78} pos={[0, 0, 0.16]} color="#B8C2D0" />
          <mesh position={[0, 0.02, -0.02]} rotation={[0, Math.PI / 2, 0]} layers={LAYER_FX}>
            <planeGeometry args={[0.38, 0.62]} />
            <meshBasicMaterial color="#DCEAF8" transparent opacity={0.22} />
          </mesh>
        </group>
      ))}

      <group position={[0, 2.14, -1.16]}>
        <Box size={[7.4, 0.03, 0.34]} pos={[0, 0, 0]} color="#9BA6B6" />
        {Array.from({ length: 15 }).map((_, rIdx) => (
          <Cyl
            key={`lug-bar-${rIdx}`}
            r={0.007}
            h={0.32}
            pos={[-3.5 + rIdx * 0.50, 0.01, 0]}
            rot={[Math.PI / 2, 0, 0]}
            color="#B8C2D0"
          />
        ))}
        <Box size={[0.48, 0.18, 0.26]} pos={[-2.35, 0.11, -0.02]} rot={[0, 0.08, 0]} color="#6E5442" />
        <Box size={[0.40, 0.16, 0.24]} pos={[1.65, 0.10, 0.01]} rot={[0, -0.10, 0]} color="#4E6680" />
        <Cyl r={0.028} h={0.64} pos={[0.55, 0.05, 0.06]} rot={[0, 0, Math.PI / 2]} color="#3F556E" />
      </group>

      <group position={[-1.48, 2.48, -1.28]}>
        <Box size={[1.68, 0.18, 0.03]} pos={[0, 0, 0]} color="#DCE2EC" />
        {Array.from({ length: 8 }).map((_, sIdx) => (
          <mesh key={`route-dot-${sIdx}`} position={[-0.63 + sIdx * 0.18, 0, 0.02]} layers={LAYER_FX}>
            <circleGeometry args={[0.020, 10]} />
            <meshBasicMaterial color={sIdx === 3 ? "#E6A856" : "#58708E"} />
          </mesh>
        ))}
      </group>
      <group position={[1.48, 2.48, -1.28]}>
        <Box size={[1.24, 0.18, 0.03]} pos={[0, 0, 0]} color="#394250" />
        <mesh position={[0, 0, 0.02]} layers={LAYER_FX}>
          <planeGeometry args={[1.04, 0.09]} />
          <meshBasicMaterial color="#F6C97E" transparent opacity={0.75} />
        </mesh>
      </group>

      <Box size={[0.14, 2.72, 3.4]} pos={[-3.95, 1.36, -0.10]} color="#8893A4" />
      <Box size={[0.14, 2.72, 3.4]} pos={[3.95, 1.36, -0.10]} color="#8893A4" />
      <group position={[3.86, 1.32, -0.15]}>
        <Box size={[0.05, 2.08, 0.88]} pos={[0, 0, 0]} color="#626E80" />
        <mesh position={[-0.03, 0.32, 0]} rotation={[0, -Math.PI / 2, 0]} layers={LAYER_FX}>
          <planeGeometry args={[0.52, 0.88]} />
          <meshBasicMaterial color="#DCEAF8" transparent opacity={0.26} />
        </mesh>
      </group>

      <Cyl r={0.018} h={7.6} pos={[0, 2.28, -0.56]} rot={[0, 0, Math.PI / 2]} color="#C0CAD6" />
      {[-2.15, 2.15].map((px, pIdx) => (
        <Cyl key={`stanchion-${pIdx}`} r={0.022} h={2.64} pos={[px, 1.32, -0.56]} color="#C4CEDB" />
      ))}
      {[-2.65, -1.55, -0.55, 0.55, 1.55, 2.65].map((hx, hIdx) => (
        <TransitHandStrap
          key={`strap-${hIdx}`}
          pos={[hx, 2.26, -0.56]}
          sway={strapSway * (hIdx % 2 === 0 ? 1 : 0.85)}
          strapLen={0.19}
        />
      ))}

      <Box size={[0.18, 0.36, 0.48]} pos={[-0.78, 0.18, -0.78]} rot={[0, 0.16, 0]} color="#6E503B" />
      <ProceduralNPC pos={[-2.75, 0.10, -1.02]} rotY={0.08} seed={4588} mode="sit" isBlank={true} time={time} />
    </group>
  );
};
