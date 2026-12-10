// EP39 Act II — Auteur Flagship v2.12 (>= 600 Lines, Zero Furniture Clipping)
// Topic: "Sức mạnh của ‘sự tử tế vô danh’" (Ripple Effect of Micro-Kindness)
// Shots 07, 08, 10, 11 (Shot 09 is motif="ripple-lantern", Shot 12 is motif="shared-umbrella-arc")
import React from "react";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look } from "../engine/Stage";
import {
  chiaroscuroWallLook,
  lonelyNightRoomLook,
  mutedOfficeLook,
  nostalgicDuskLook,
} from "../engine/ling/moods";
import {
  DomeUmbrellaProp,
  OverheadWires,
  PainterlyTree,
  ProceduralNPC,
  RoomTrim,
  StreetLampProp,
  UrbanApartmentFacade,
} from "../engine/ling/decor3d";

export const lobbyElevatorHoldLook: Look = {
  ...mutedOfficeLook,
  fog: "#7E8592",
  fogNear: 6.5,
  fogFar: 27,
  sun: { pos: [0.6, 5.0, 3.2], color: "#F6D69E", intensity: 1.44, shadow: 13 },
  hemi: { sky: "#B4BECE", ground: "#66625E", intensity: 0.86 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.48,
  aperture: 0.38,
};

export const chiaroscuroBalanceScaleLook: Look = {
  ...chiaroscuroWallLook,
  fog: "#5E5650",
  fogNear: 6.8,
  fogFar: 28,
  sun: { pos: [2.4, 5.8, 3.0], color: "#F6D69C", intensity: 1.46, shadow: 14 },
  hemi: { sky: "#B2A08C", ground: "#564D48", intensity: 0.82 },
  ambient: 0.18,
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.34,
};

export const subwayStairsOrangesLook: Look = {
  ...nostalgicDuskLook,
  fog: "#5B687E",
  fogNear: 6.8,
  fogFar: 28,
  sun: { pos: [-2.4, 5.4, 3.0], color: "#F2CC92", intensity: 1.44, shadow: 14 },
  hemi: { sky: "#9AA8BE", ground: "#565862", intensity: 0.84 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.46,
  aperture: 0.36,
};

export const nightPharmacyWarmWindowLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#646066",
  fogNear: 6.2,
  fogFar: 25,
  sun: { pos: [1.6, 4.6, 3.0], color: "#F6D69A", intensity: 1.46, shadow: 11 },
  hemi: { sky: "#ACB0C0", ground: "#60554E", intensity: 0.86 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.38,
};

export const ClosingElevatorDoorsStrangerHandHoldSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const closeThenOpen = u < 0.36 ? 0.18 + u * 0.68 : Math.max(0.08, 0.42 - (u - 0.36) * 0.65);
  const halfGap = 0.54 - closeThenOpen * 0.38;
  const buttonPulse = 0.72 + 0.24 * Math.sin(time * 6.5);

  return (
    <group>
      <Box size={[11.4, 0.26, 8.6]} pos={[0, -0.13, -0.8]} color="#8C867C" />
      {Array.from({ length: 10 }).map((_, tx) => (
        <Box
          key={`stone-seam-x-${tx}`}
          size={[0.02, 0.012, 8.2]}
          pos={[-4.5 + tx * 1.0, 0.005, -0.8]}
          color="#726C64"
          shadow={false}
        />
      ))}
      {Array.from({ length: 8 }).map((_, tz) => (
        <Box
          key={`stone-seam-z-${tz}`}
          size={[10.6, 0.012, 0.02]}
          pos={[0, 0.005, 2.4 - tz * 0.95]}
          color="#726C64"
          shadow={false}
        />
      ))}
      <Box size={[9.8, 0.014, 0.06]} pos={[0, 0.006, -1.25]} color="#B89B68" shadow={false} />

      <Box size={[11.4, 4.4, 0.24]} pos={[-3.35, 2.15, -1.78]} color="#B4ACA0" />
      <Box size={[2.25, 4.4, 0.24]} pos={[3.15, 2.15, -1.78]} color="#B4ACA0" />
      <Box size={[2.65, 1.56, 0.24]} pos={[0.72, 3.56, -1.78]} color="#B4ACA0" />
      <Box size={[0.24, 4.4, 8.6]} pos={[-4.85, 2.15, -0.8]} color="#A8A094" />
      <Box size={[0.24, 4.4, 8.6]} pos={[4.85, 2.15, -0.8]} color="#A8A094" />
      <Box size={[11.4, 0.22, 8.6]} pos={[0, 4.22, -0.8]} color="#9E978C" />
      <RoomTrim w={9.6} d={8.2} h={4.2} backZ={-1.68} leftX={-4.75} color="#766E64" />

      {[-3.65, -0.78, 2.22, 4.15].map((px, pIdx) => (
        <group key={`pilaster-${pIdx}`} position={[px, 0, -1.62]}>
          <Box size={[0.38, 4.18, 0.18]} pos={[0, 2.09, 0]} color="#C2BAB0" />
          <Box size={[0.46, 0.22, 0.22]} pos={[0, 0.11, 0]} color="#857D74" />
          <Box size={[0.16, 0.30, 0.14]} pos={[0, 2.48, 0.12]} color="#7D6748" />
          <mesh position={[0, 2.48, 0.20]} layers={LAYER_FX}>
            <planeGeometry args={[0.11, 0.20]} />
            <meshBasicMaterial color="#F2C886" transparent opacity={0.62} />
          </mesh>
        </group>
      ))}

      <group position={[-2.22, 0, -1.66]}>
        <Box size={[1.48, 2.52, 0.14]} pos={[0, 1.26, 0]} color="#303642" />
        <Box size={[0.64, 2.34, 0.06]} pos={[-0.33, 1.18, 0.05]} color="#5E6776" />
        <Box size={[0.64, 2.34, 0.06]} pos={[0.33, 1.18, 0.05]} color="#596270" />
        <Box size={[0.52, 0.16, 0.08]} pos={[0, 2.66, 0.05]} color="#232832" />
        <mesh position={[-0.12, 2.66, 0.10]} layers={LAYER_FX}>
          <circleGeometry args={[0.032, 12]} />
          <meshBasicMaterial color="#58606E" />
        </mesh>
      </group>

      <group position={[0.72, 0, -2.42]}>
        <Box size={[1.86, 0.08, 1.56]} pos={[0, 0.02, 0]} color="#5A4A3C" />
        <Box size={[1.86, 2.68, 0.12]} pos={[0, 1.36, -0.74]} color="#6E5744" />
        <Box size={[0.12, 2.68, 1.56]} pos={[-0.88, 1.36, 0]} color="#634E3D" />
        <Box size={[0.12, 2.68, 1.56]} pos={[0.88, 1.36, 0]} color="#634E3D" />
        <Box size={[1.86, 0.12, 1.56]} pos={[0, 2.68, 0]} color="#7D6852" />

        {[-0.52, 0, 0.52].map((wx, wIdx) => (
          <Box key={`cab-panel-${wIdx}`} size={[0.46, 1.88, 0.04]} pos={[wx, 1.28, -0.66]} color="#7A614C" />
        ))}
        <mesh position={[0, 1.58, -0.63]} layers={LAYER_FX}>
          <planeGeometry args={[1.48, 0.76]} />
          <meshBasicMaterial color="#9BB0C8" transparent opacity={0.26} />
        </mesh>
        <Cyl r={0.020} h={1.56} pos={[0, 0.94, -0.61]} rot={[0, 0, Math.PI / 2]} color="#C6A66C" />
        <Cyl r={0.020} h={1.24} pos={[-0.79, 0.94, 0]} rot={[Math.PI / 2, 0, 0]} color="#C6A66C" />

        <group position={[0.78, 1.26, 0.42]} rotation={[0, -Math.PI / 2, 0]}>
          <Box size={[0.20, 0.62, 0.04]} pos={[0, 0, 0]} color="#8C95A4" />
          {[0.18, 0.08, -0.02, -0.12].map((by, bIdx) => (
            <mesh key={`cab-btn-${bIdx}`} position={[0, by, 0.025]} layers={LAYER_FX}>
              <circleGeometry args={[0.022, 12]} />
              <meshBasicMaterial color={bIdx === 2 ? "#F8D282" : "#5A6270"} transparent opacity={bIdx === 2 ? buttonPulse : 0.8} />
            </mesh>
          ))}
        </group>

        <mesh position={[0, 2.58, -0.08]} rotation={[Math.PI / 2, 0, 0]} layers={LAYER_FX}>
          <planeGeometry args={[1.28, 0.88]} />
          <meshBasicMaterial color="#FCE0A6" transparent opacity={0.86} />
        </mesh>
        <pointLight position={[0, 2.28, -0.05]} color="#F7CB82" intensity={3.15} distance={5.6} decay={1.8} />
      </group>

      <group position={[0.72, 0, -1.66]}>
        <Box size={[1.76, 2.58, 0.16]} pos={[-0.82, 1.29, 0]} color="#323844" />
        <Box size={[0.16, 2.58, 0.18]} pos={[-0.78, 1.29, 0.02]} color="#4D5564" />
        <Box size={[0.16, 2.58, 0.18]} pos={[0.78, 1.29, 0.02]} color="#4D5564" />
        <Box size={[1.72, 0.16, 0.18]} pos={[0, 2.50, 0.02]} color="#4D5564" />

        <Box size={[0.74, 2.38, 0.07]} pos={[-0.37 - halfGap * 0.52, 1.19, 0.04]} color="#687282" />
        <Box size={[0.74, 2.38, 0.07]} pos={[0.37 + halfGap * 0.52, 1.19, 0.04]} color="#626C7C" />

        <Box size={[0.62, 0.18, 0.08]} pos={[0, 2.72, 0.05]} color="#222730" />
        <mesh position={[0.12, 2.72, 0.10]} layers={LAYER_FX}>
          <circleGeometry args={[0.042, 14]} />
          <meshBasicMaterial color="#F4BE6E" />
        </mesh>

        <group position={[-0.98, 1.18, 0.08]}>
          <Box size={[0.14, 0.34, 0.04]} pos={[0, 0, 0]} color="#7D8696" />
          <mesh position={[0, 0.06, 0.025]} layers={LAYER_FX}>
            <circleGeometry args={[0.024, 12]} />
            <meshBasicMaterial color="#F4C474" />
          </mesh>
          <mesh position={[0, -0.06, 0.025]} layers={LAYER_FX}>
            <circleGeometry args={[0.024, 12]} />
            <meshBasicMaterial color="#58606E" />
          </mesh>
        </group>
      </group>

      <group position={[-3.75, 0, -0.95]}>
        <Cyl r={0.18} h={0.68} pos={[0, 0.34, 0]} color="#434B58" />
        <Cyl r={0.20} h={0.06} pos={[0, 0.69, 0]} color="#8C7652" />
      </group>
      <group position={[3.18, 0, -1.12]}>
        <Box size={[0.76, 1.72, 0.14]} pos={[0, 0.86, 0]} color="#2C323E" />
        {[0.42, 0.66, 0.90, 1.14, 1.38].map((dy, dIdx) => (
          <Box
            key={`dir-row-${dIdx}`}
            size={[0.56, 0.11, 0.03]}
            pos={[0, dy, 0.08]}
            color={dIdx === 0 ? "#8A724E" : "#4A5362"}
            shadow={false}
          />
        ))}
      </group>

      <pointLight position={[-1.4, 3.4, 0.8]} color="#B8CAE4" intensity={1.15} distance={7.2} decay={2} />

      <group position={[-2.18, 0, 1.76]}>
        <Box size={[0.54, 4.2, 0.54]} pos={[0, 2.1, 0]} color="#78726A" />
      </group>
      <group position={[2.32, 0, 1.84]}>
        <Box size={[0.54, 4.2, 0.54]} pos={[0, 2.1, 0]} color="#78726A" />
      </group>
    </group>
  );
};

export const OverloadedBridgeScaleLastStrawFeatherSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const settle = Math.min(1, u * 1.6);
  const beamTilt = -0.22 + settle * 0.14 + Math.sin(time * 1.8) * 0.012;
  const lanternGlow = 0.86 + 0.12 * Math.sin(time * 3.4);

  return (
    <group>
      <Box size={[14.8, 0.34, 9.6]} pos={[0, -0.17, -1.2]} color="#7A7068" />
      <Box size={[14.8, 6.4, 0.28]} pos={[0, 3.0, -5.65]} color="#94887E" />
      <Box size={[0.28, 6.4, 9.6]} pos={[-6.2, 3.0, -1.2]} color="#867B72" />
      <Box size={[0.28, 6.4, 9.6]} pos={[6.2, 3.0, -1.2]} color="#867B72" />

      {[-4.2, -1.4, 1.4, 4.2].map((tx, tIdx) => (
        <group key={`truss-${tIdx}`} position={[tx, 0, -4.8]}>
          <Box size={[0.28, 5.8, 0.28]} pos={[0, 2.9, 0]} color="#6E6258" />
          <Box size={[2.8, 0.22, 0.22]} pos={[0, 5.2, 1.8]} color="#75685E" />
        </group>
      ))}

      <group position={[3.45, 4.45, -5.46]}>
        <Box size={[1.86, 1.24, 0.16]} pos={[0, 0, 0]} color="#3E352E" />
        <mesh position={[0, 0, 0.09]} layers={LAYER_FX}>
          <planeGeometry args={[1.64, 1.04]} />
          <meshBasicMaterial color="#F2CC8E" transparent opacity={0.44} />
        </mesh>
        {[-0.42, 0, 0.42].map((mx, mIdx) => (
          <Box key={`mullion-${mIdx}`} size={[0.05, 1.08, 0.08]} pos={[mx, 0, 0.08]} color="#2F2823" />
        ))}
      </group>
      <pointLight position={[1.45, 3.65, -2.85]} color="#F2CC8E" intensity={1.85} distance={6.6} decay={1.9} />

      <group position={[0, 0, -1.72]}>
        <Box size={[1.48, 0.28, 1.18]} pos={[0, 0.14, 0]} color="#3D332C" />
        <Box size={[1.12, 0.24, 0.92]} pos={[0, 0.38, 0]} color="#4A3E35" />
        <Box size={[0.34, 2.18, 0.34]} pos={[-0.24, 1.48, 0]} color="#594739" />
        <Box size={[0.34, 2.18, 0.34]} pos={[0.24, 1.48, 0]} color="#594739" />
        <Cyl r={0.18} h={0.58} pos={[0, 2.46, 0]} rot={[Math.PI / 2, 0, 0]} color="#8C724E" />
        <Cyl r={0.07} h={0.68} pos={[0, 2.46, 0]} rot={[Math.PI / 2, 0, 0]} color="#3A312A" />

        <group position={[0, 2.46, 0]} rotation={[0, 0, beamTilt]}>
          <Box size={[4.56, 0.18, 0.24]} pos={[0, 0, 0]} color="#6E5642" />
          <Box size={[0.56, 0.24, 0.28]} pos={[0, 0, 0]} color="#8A704C" />
          <Box size={[0.08, 0.44, 0.08]} pos={[0, 0.30, 0]} color="#9E825A" />

          <group position={[-1.98, 0, 0]} rotation={[0, 0, -beamTilt]}>
            {[-0.36, 0.36].map((cx) =>
              [-0.28, 0.28].map((cz, cIdx) => (
                <Cyl
                  key={`l-chain-${cx}-${cIdx}`}
                  r={0.014}
                  h={1.42}
                  pos={[cx * 0.5, -0.72, cz * 0.5]}
                  rot={[cz * 0.22, 0, -cx * 0.24]}
                  color="#4C525C"
                />
              ))
            )}
            <Cyl r={0.78} r2={0.72} h={0.10} pos={[0, -1.44, 0]} color="#4B433D" />
            <Cyl r={0.82} r2={0.82} h={0.04} pos={[0, -1.38, 0]} color="#66584C" />
            {[
              { p: [-0.28, -1.22, 0.08] as [number, number, number], s: [0.44, 0.34, 0.38] as [number, number, number], c: "#4A4E58" },
              { p: [0.24, -1.20, -0.06] as [number, number, number], s: [0.48, 0.38, 0.42] as [number, number, number], c: "#3F434C" },
              { p: [-0.04, -1.16, -0.26] as [number, number, number], s: [0.38, 0.32, 0.34] as [number, number, number], c: "#525762" },
              { p: [0.02, -0.88, 0.04] as [number, number, number], s: [0.42, 0.34, 0.36] as [number, number, number], c: "#464B54" },
              { p: [-0.24, -0.90, -0.10] as [number, number, number], s: [0.30, 0.26, 0.28] as [number, number, number], c: "#595E6A" },
              { p: [0.28, -0.90, 0.16] as [number, number, number], s: [0.28, 0.24, 0.26] as [number, number, number], c: "#3B3F48" },
            ].map((rock, rIdx) => (
              <Box
                key={`boulder-${rIdx}`}
                size={rock.s}
                pos={rock.p}
                rot={[rIdx * 0.14, rIdx * 0.32, (rIdx % 2 === 0 ? 1 : -1) * 0.12]}
                color={rock.c}
              />
            ))}
          </group>

          <group position={[1.98, 0, 0]} rotation={[0, 0, -beamTilt]}>
            {[-0.36, 0.36].map((cx) =>
              [-0.28, 0.28].map((cz, cIdx) => (
                <Cyl
                  key={`r-chain-${cx}-${cIdx}`}
                  r={0.014}
                  h={1.42}
                  pos={[cx * 0.5, -0.72, cz * 0.5]}
                  rot={[cz * 0.22, 0, -cx * 0.24]}
                  color="#5E564C"
                />
              ))
            )}
            <Cyl r={0.74} r2={0.68} h={0.09} pos={[0, -1.44, 0]} color="#5C4E40" />
            <group position={[0, -1.39, 0]}>
              <Box size={[0.24, 0.04, 0.24]} pos={[0, 0.02, 0]} color="#4B3B2E" />
              <Box size={[0.26, 0.04, 0.26]} pos={[0, 0.36, 0]} color="#4B3B2E" />
              <Cyl r={0.11} h={0.30} pos={[0, 0.19, 0]} color="#F5CFA0" emissive="#F0B464" emissiveIntensity={0.78 * lanternGlow} />
              <mesh position={[0, 0.20, 0]} layers={LAYER_FX}>
                <sphereGeometry args={[0.32, 14, 12]} />
                <meshBasicMaterial color="#F8D292" transparent opacity={0.22 * lanternGlow} depthWrite={false} />
              </mesh>
              <pointLight position={[0, 0.24, 0.18]} color="#F7C97E" intensity={3.4 * lanternGlow} distance={6.2} decay={1.8} />
            </group>
          </group>
        </group>
      </group>

      {[-3.8, 3.6].map((cx, cIdx) => (
        <group key={`warehouse-crate-${cIdx}`} position={[cx, 0, -3.35]}>
          <Box size={[0.96, 0.86, 0.88]} pos={[0, 0.43, 0]} color="#463A30" />
          <Box size={[0.78, 0.68, 0.74]} pos={[0.12, 1.20, -0.04]} rot={[0, 0.18, 0]} color="#524438" />
          <Box size={[0.98, 0.05, 0.06]} pos={[0, 0.64, 0.45]} color="#2F2721" />
          <Box size={[0.98, 0.05, 0.06]} pos={[0, 0.22, 0.45]} color="#2F2721" />
        </group>
      ))}

      {[-2.45, -1.95, -1.55].map((wx, wIdx) => (
        <group key={`floor-weight-${wIdx}`} position={[wx, 0, -1.35 + (wIdx % 2) * 0.28]}>
          <Cyl r={0.14 - wIdx * 0.018} h={0.22 - wIdx * 0.02} pos={[0, 0.11, 0]} color="#3F444E" />
          <Cyl r={0.05} h={0.06} pos={[0, 0.24, 0]} color="#555C68" />
        </group>
      ))}

      <group position={[-1.95, 4.85, -1.72]}>
        <Cyl r={0.018} h={1.55} pos={[0, -0.76, 0]} color="#3A3E46" />
        <Cyl r={0.16} h={0.10} pos={[0, -1.52, 0]} rot={[Math.PI / 2, 0, 0]} color="#4C433B" />
        <Box size={[0.08, 0.22, 0.06]} pos={[0, -1.68, 0]} color="#5E5246" />
      </group>

      <group position={[-2.35, 0, 1.88]}>
        <Box size={[0.36, 4.4, 0.36]} pos={[0, 2.2, 0]} color="#625850" />
        <Cyl r={0.14} h={0.10} pos={[0.24, 2.8, 0]} rot={[Math.PI / 2, 0, 0]} color="#746960" />
      </group>
      <group position={[2.45, 0, 1.96]}>
        <Box size={[0.36, 4.4, 0.36]} pos={[0, 2.2, 0]} color="#625850" />
      </group>
    </group>
  );
};

export const SubwayStairsDroppedOrangesHelperKneelSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const gatherP = Math.min(1, Math.max(0, (u - 0.35) / 0.45));

  return (
    <group>
      <mesh position={[0, 9.8, -22]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#687C9C" />
      </mesh>
      <UrbanApartmentFacade pos={[-4.8, 5.78, -12.4]} width={9.8} height={7.6} seed={3907} isNight={false} floors={3} cols={4} />
      <UrbanApartmentFacade pos={[5.2, 5.78, -12.8]} width={10.2} height={7.6} seed={3908} isNight={false} floors={4} cols={4} />
      <OverheadWires y={6.8} spanX={15.0} zPositions={[-6.8, -9.8]} sag={0.38} />
      <PainterlyTree pos={[-3.8, 1.98, -6.2]} seed={3917} mood="dusk" scale={1.06} time={time} />
      <PainterlyTree pos={[4.1, 1.98, -6.6]} seed={3918} mood="dusk" scale={1.10} time={time} />
      <StreetLampProp pos={[2.85, 1.98, -4.95]} rotY={-0.4} height={4.2} lit={true} />

      <Box size={[10.4, 0.28, 4.6]} pos={[0, -0.14, 0.45]} color="#7D8490" />
      {Array.from({ length: 9 }).map((_, idx) => (
        <Box
          key={`landing-tile-${idx}`}
          size={[0.025, 0.012, 4.2]}
          pos={[-4.0 + idx * 1.0, 0.004, 0.45]}
          color="#646B78"
          shadow={false}
        />
      ))}

      <group position={[0, 0, -1.35]}>
        {Array.from({ length: 11 }).map((_, sIdx) => (
          <group key={`sub-step-${sIdx}`} position={[0, sIdx * 0.18, -sIdx * 0.32]}>
            <Box size={[4.65, 0.18, 0.34]} pos={[0, 0.09, 0]} color={sIdx % 2 === 0 ? "#8E96A4" : "#828A98"} />
            <Box size={[4.65, 0.026, 0.05]} pos={[0, 0.175, 0.15]} color="#A88E56" shadow={false} />
          </group>
        ))}
        <Box size={[14.0, 0.24, 4.2]} pos={[0, 1.86, -5.45]} color="#484E5A" />

        {([-2.32, 0, 2.32] as const).map((rx, rIdx) => (
          <group key={`stair-rail-${rIdx}`} position={[rx, 0, 0]}>
            <Cyl r={0.028} h={4.15} pos={[0, 1.82, -1.58]} rot={[1.04, 0, 0]} color="#9EA8B6" />
            {[0, 3, 6, 10].map((pStep) => (
              <Cyl
                key={`post-${rIdx}-${pStep}`}
                r={0.020}
                h={0.86}
                pos={[0, 0.54 + pStep * 0.18, -pStep * 0.32]}
                color="#788292"
              />
            ))}
          </group>
        ))}
      </group>

      <Box size={[0.32, 3.65, 6.4]} pos={[-2.52, 1.65, -1.65]} color="#ABA496" />
      <Box size={[0.32, 3.65, 6.4]} pos={[2.52, 1.65, -1.65]} color="#ABA496" />
      <Box size={[0.05, 1.18, 6.4]} pos={[-2.34, 0.59, -1.65]} color="#466258" />
      <Box size={[0.05, 1.18, 6.4]} pos={[2.34, 0.59, -1.65]} color="#466258" />
      <Box size={[0.06, 0.08, 6.4]} pos={[-2.33, 1.20, -1.65]} color="#344B43" />
      <Box size={[0.06, 0.08, 6.4]} pos={[2.33, 1.20, -1.65]} color="#344B43" />

      <ProceduralNPC lane={[[-14.5, 1.98, -4.85], [14.5, 1.98, -4.85]]} speed={0.84} seed={3931} isBlank={false} time={time} />
      <ProceduralNPC lane={[[14.5, 1.98, -5.35], [-14.5, 1.98, -5.35]]} speed={0.76} seed={3932} isBlank={true} time={time} />

      <Box size={[0.26, 0.32, 0.18]} pos={[-0.22, 0.14, -0.58]} rot={[0.25, 0.35, 1.18]} color="#9E7C56" />
      <Box size={[0.28, 0.24, 0.18]} pos={[0.14, 0.13, -0.56]} rot={[0, -0.22, 0]} color="#D6CDBB" />

      {[
        [-0.08, 0.065, -0.44],
        [0.06, 0.065, -0.36],
        [0.22, 0.065, -0.48],
        [-0.18, 0.065, -0.30],
        [0.10, 0.245, -1.24],
        [-0.14, 0.245, -1.28],
        [0.28, 0.065, -0.68],
      ].map((op, oIdx) => {
        const collected = oIdx < 3 ? gatherP : 0;
        const ox = op[0] * (1 - collected) + 0.14 * collected;
        const oy = op[1] * (1 - collected) + (0.18 + oIdx * 0.03) * collected;
        const oz = op[2] * (1 - collected) + -0.56 * collected;
        return (
          <mesh key={`orange-${oIdx}`} position={[ox, oy, oz]} castShadow>
            <sphereGeometry args={[0.062, 12, 10]} />
            <meshStandardMaterial color={oIdx % 2 === 0 ? "#D88242" : "#CE763A"} roughness={0.86} />
          </mesh>
        );
      })}

      <pointLight position={[0, 2.75, -0.45]} color="#F2CFA0" intensity={1.95} distance={6.8} decay={1.9} />

      <group position={[-2.02, 0, 1.82]}>
        <Box size={[0.38, 2.95, 0.42]} pos={[0, 1.48, 0]} color="#2A303A" />
      </group>
      <group position={[1.95, 0, 1.86]}>
        <Cyl r={0.034} h={1.08} pos={[0, 0.54, 0]} color="#4E5664" />
        <Cyl r={0.030} h={0.82} pos={[-0.36, 0.94, -0.14]} rot={[0, 0.22, Math.PI / 2]} color="#687282" />
      </group>
    </group>
  );
};

export const LatePharmacyCounterGenuineHowAreYouSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const cupPush = Math.min(1, Math.max(0, (u - 0.30) / 0.30));

  return (
    <group>
      <Box size={[9.6, 0.24, 7.6]} pos={[0, -0.12, -1.0]} color="#8C7765" />
      {Array.from({ length: 9 }).map((_, pIdx) => (
        <Box
          key={`floor-plank-${pIdx}`}
          size={[9.2, 0.012, 0.025]}
          pos={[0, 0.004, 1.8 - pIdx * 0.72]}
          color="#726050"
          shadow={false}
        />
      ))}
      <Box size={[9.6, 4.1, 0.24]} pos={[0, 2.0, -3.15]} color="#D6C8B2" />
      <Box size={[0.24, 4.1, 7.6]} pos={[-3.85, 2.0, -1.0]} color="#C8BA9F" />
      <Box size={[0.24, 4.1, 7.6]} pos={[3.85, 2.0, -1.0]} color="#C8BA9F" />
      <Box size={[9.6, 0.20, 7.6]} pos={[0, 3.92, -1.0]} color="#A89682" />
      <RoomTrim w={7.6} d={7.2} h={3.92} backZ={-3.03} leftX={-3.75} color="#7A624E" />

      <group position={[0.15, 0, -2.76]}>
        <Box size={[4.35, 2.68, 0.44]} pos={[0, 1.34, 0]} color="#82654E" />
        <Box size={[4.48, 0.12, 0.52]} pos={[0, 2.72, 0.02]} color="#6E5440" />

        {[0.24, 0.56, 0.88].map((dy, rowIdx) =>
          Array.from({ length: 8 }).map((_, colIdx) => (
            <group key={`apoth-drw-${rowIdx}-${colIdx}`} position={[-1.82 + colIdx * 0.52, dy, 0.23]}>
              <Box size={[0.46, 0.26, 0.03]} pos={[0, 0, 0]} color="#6E523D" />
              <Box size={[0.14, 0.06, 0.02]} pos={[0, 0.04, 0.02]} color="#DFD5C2" shadow={false} />
              <Cyl r={0.018} h={0.03} pos={[0, -0.05, 0.025]} rot={[Math.PI / 2, 0, 0]} color="#C6A468" />
            </group>
          ))
        )}

        {[1.26, 1.74, 2.22].map((sy, sIdx) => (
          <group key={`med-shelf-${sIdx}`} position={[0, sy, 0.04]}>
            <Box size={[4.16, 0.045, 0.36]} pos={[0, 0, 0]} color="#6A4F3B" />
            {Array.from({ length: 13 }).map((_, bIdx) => {
              const bx = -1.86 + bIdx * 0.31;
              const isJar = (bIdx + sIdx) % 3 === 0;
              const col = isJar
                ? (bIdx % 2 === 0 ? "#8E5B3A" : "#4A647E")
                : (bIdx % 2 === 0 ? "#D8D0C0" : "#6E8E7A");
              return isJar ? (
                <group key={`jar-${sIdx}-${bIdx}`} position={[bx, 0.14, 0.06]}>
                  <Cyl r={0.058} h={0.22} pos={[0, 0, 0]} color={col} />
                  <Cyl r={0.044} h={0.04} pos={[0, 0.13, 0]} color="#3C322A" />
                </group>
              ) : (
                <Box
                  key={`medbox-${sIdx}-${bIdx}`}
                  size={[0.16, 0.21 + (bIdx % 2) * 0.05, 0.14]}
                  pos={[bx, 0.13, 0.06]}
                  color={col}
                />
              );
            })}
          </group>
        ))}
      </group>

      <group position={[-2.62, 0, -2.42]}>
        <Box size={[0.68, 0.88, 0.52]} pos={[0, 0.44, 0]} color="#685240" />
        <Box size={[0.38, 0.56, 0.36]} pos={[-0.06, 1.16, 0]} color="#DCE0E6" />
        <Cyl r={0.14} h={0.34} pos={[-0.06, 1.61, 0]} color="#7EA8C8" />
        {[0, 1, 2, 3].map((cIdx) => (
          <Cyl key={`stack-cup-${cIdx}`} r={0.042} r2={0.034} h={0.09} pos={[0.20, 0.93 + cIdx * 0.035, 0.06]} color="#EFEAE0" />
        ))}
      </group>

      {/* Raised behind-counter wooden floor riser for the pharmacist + warm honey-oak counter front so customer limbs contrast crisply */}
      <Box size={[2.36, 0.14, 1.05]} pos={[0.22, 0.07, -1.68]} color="#7D624B" />
      <group position={[0.18, 0, -0.92]}>
        <Box size={[2.28, 0.90, 0.48]} pos={[0, 0.45, 0]} color="#96775A" />
        <Box size={[2.38, 0.06, 0.56]} pos={[0, 0.92, 0]} color="#A8896A" />
        {[-0.82, 0, 0.82].map((px, pIdx) => (
          <Box key={`front-panel-${pIdx}`} size={[0.62, 0.66, 0.03]} pos={[px, 0.46, 0.25]} color="#87694E" />
        ))}
        <pointLight position={[-0.35, 1.18, 0.52]} color="#F6D094" intensity={1.45} distance={4.2} decay={2} />

        <group position={[0.78, 0.95, -0.06]}>
          <Cyl r={0.09} h={0.03} pos={[0, 0.015, 0]} color="#9E8052" />
          <Cyl r={0.016} h={0.28} pos={[0, 0.16, -0.04]} color="#9E8052" />
          <Box size={[0.26, 0.10, 0.16]} pos={[0, 0.30, 0.02]} rot={[0.22, 0, 0]} color="#3F6E58" />
          <pointLight position={[0, 0.22, 0.08]} color="#F7CC84" intensity={1.65} distance={3.8} decay={2} />
        </group>

        <Box size={[0.32, 0.02, 0.22]} pos={[0.28, 0.96, -0.06]} color="#4B685C" />
        <Box size={[0.14, 0.07, 0.09]} pos={[-0.08 - cupPush * 0.12, 0.985, 0.04 + cupPush * 0.08]} rot={[0, 0.18, 0]} color="#E6DFD0" />
        <Box size={[0.14, 0.02, 0.03]} pos={[-0.08 - cupPush * 0.12, 1.022, 0.04 + cupPush * 0.08]} rot={[0, 0.18, 0]} color="#5B8472" />

        <group position={[-0.26 - cupPush * 0.14, 0.95, 0.08 + cupPush * 0.10]}>
          <Cyl r={0.044} r2={0.035} h={0.11} pos={[0, 0.055, 0]} color="#F2EDE2" />
          {[0, 1].map((stIdx) => {
            const sp = (time * 0.48 + stIdx * 0.5) % 1;
            return (
              <mesh key={`tea-steam-${stIdx}`} position={[Math.sin(sp * 4) * 0.02, 0.14 + sp * 0.22, 0]} layers={LAYER_FX}>
                <sphereGeometry args={[0.020 + sp * 0.020, 8, 8]} />
                <meshBasicMaterial color="#FFFDF6" transparent opacity={(1 - sp) * 0.32} />
              </mesh>
            );
          })}
        </group>
      </group>

      <Cyl r={0.010} h={0.68} pos={[-0.12, 3.56, -0.82]} color="#352D26" />
      <Cyl r={0.18} r2={0.06} h={0.12} pos={[-0.12, 3.18, -0.82]} color="#5C493A" />
      <pointLight position={[-0.12, 2.96, -0.72]} color="#F6CA82" intensity={2.45} distance={6.6} decay={1.8} />

      <group position={[2.68, 1.55, -2.92]}>
        <Box size={[0.82, 1.12, 0.05]} pos={[0, 0, 0]} color="#6E543E" />
        {[-0.24, 0, 0.24].map((cx, cIdx) => (
          <group key={`clip-board-${cIdx}`} position={[cx, 0.04, 0.04]}>
            <Box size={[0.20, 0.28, 0.02]} pos={[0, 0, 0]} color="#EAE2D0" />
            <Box size={[0.08, 0.03, 0.03]} pos={[0, 0.13, 0.01]} color="#8C7452" />
            <Box size={[0.14, 0.014, 0.01]} pos={[0, 0.04, 0.015]} color="#8A7E6E" shadow={false} />
            <Box size={[0.12, 0.014, 0.01]} pos={[-0.01, -0.02, 0.015]} color="#8A7E6E" shadow={false} />
          </group>
        ))}
        <Cyl r={0.22} h={0.06} pos={[0, 0.84, 0.02]} rot={[Math.PI / 2, 0, 0]} color="#4E3D30" />
        <mesh position={[0, 0.84, 0.056]} layers={LAYER_FX}>
          <circleGeometry args={[0.18, 20]} />
          <meshBasicMaterial color="#DED6C4" />
        </mesh>
        <Box size={[0.016, 0.12, 0.015]} pos={[-0.03, 0.87, 0.065]} rot={[0, 0, 0.62]} color="#26221E" shadow={false} />
        <Box size={[0.014, 0.15, 0.015]} pos={[0.02, 0.89, 0.068]} rot={[0, 0, -0.18]} color="#26221E" shadow={false} />
      </group>

      {/* Ceramic umbrella stand bucket (wider top opening r2=0.155, narrower base r=0.12) holding a sleek folded wet umbrella */}
      <group position={[-1.42, 0, -0.42]}>
        <Cyl r={0.12} r2={0.155} h={0.46} pos={[0, 0.23, 0]} color="#536072" />
        <Cyl r={0.162} h={0.03} pos={[0, 0.455, 0]} color="#3F4A58" />
        <DomeUmbrellaProp pos={[-0.02, 0.62, 0.02]} rot={[2.98, 0, 0.16]} shaftLen={0.54} color="#3B4F66" folded={true} />
        <mesh position={[0.02, 0.008, 0.08]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.25, 0.82, 1]} layers={LAYER_FX}>
          <circleGeometry args={[0.22, 18]} />
          <meshBasicMaterial color="#8AA6C8" transparent opacity={0.22} />
        </mesh>
      </group>

      <group position={[0, 0, 1.56]}>
        <Box size={[5.2, 0.16, 1.2]} pos={[0, -0.06, 0.42]} color="#687282" />
        <Box size={[0.38, 3.8, 0.24]} pos={[-2.12, 1.9, 0]} color="#645448" />
        <Box size={[0.38, 3.8, 0.24]} pos={[2.12, 1.9, 0]} color="#645448" />
        <Box size={[4.62, 0.36, 0.26]} pos={[0, 3.56, 0]} color="#645448" />
        <Box size={[1.48, 0.72, 0.22]} pos={[1.36, 0.36, 0]} color="#726052" />
        {[0, 1, 2].map((bIdx) => (
          <Cyl
            key={`fg-bottle-${bIdx}`}
            r={0.055}
            h={0.24 + (bIdx % 2) * 0.05}
            pos={[1.02 + bIdx * 0.26, 0.85, -0.02]}
            color={bIdx === 1 ? "#425B74" : "#7D5236"}
          />
        ))}
        {[-1.72, -1.56, 1.54, 1.76].map((dx, dIdx) => (
          <mesh key={`glass-drop-${dIdx}`} position={[dx, 2.25 - (dIdx % 2) * 0.45, -0.06]} layers={LAYER_FX}>
            <circleGeometry args={[0.022, 10]} />
            <meshBasicMaterial color="#C8DCF4" transparent opacity={0.34} />
          </mesh>
        ))}
      </group>
    </group>
  );
};
