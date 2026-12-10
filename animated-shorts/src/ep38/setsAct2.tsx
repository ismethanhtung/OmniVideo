// EP38 Act II — Auteur Flagship v2.12 (>= 600 Lines of Substantive 3D World-Building, Zero Furniture-Body Clipping)
// Topic: "Điểm mù trước sự phản bội (Betrayal Blindness) & Cái giá của câu ‘không sao đâu’"
// Shots 07, 08, 10, 11 (Shot 09 is motif="intermittent-thorn", Shot 12 is motif="warm-boundary-door")
import React from "react";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look } from "../engine/Stage";
import {
  chiaroscuroWallLook,
  lonelyNightRoomLook,
  melancholyAlleyLook,
  rainyDuskStreetLook,
} from "../engine/ling/moods";
import {
  DrinkMugProp,
  OverheadWires,
  PainterlyTree,
  ProceduralNPC,
  RoomTrim,
  StreetLampProp,
  StuffedBookshelf,
  UrbanApartmentFacade,
} from "../engine/ling/decor3d";

export const cobblerWorkshopNailLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#25201D",
  fogNear: 5.5,
  fogFar: 22,
  sun: { pos: [-1.8, 4.4, 2.2], color: "#E8B97E", intensity: 1.08, shadow: 11 },
  hemi: { sky: "#7C7068", ground: "#2A211C", intensity: 0.58 },
  exposure: 0.94,
  bloom: 0.50,
  aperture: 0.42,
};

export const windsweptLoggiaChimeLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#242C3A",
  fogNear: 6.2,
  fogFar: 27,
  sun: { pos: [3.2, 5.0, 2.4], color: "#A4B8D4", intensity: 0.96, shadow: 13 },
  hemi: { sky: "#687890", ground: "#282B32", intensity: 0.58 },
  exposure: 0.93,
  bloom: 0.48,
  aperture: 0.38,
};

export const splitWarmTeaColdCorridorLook: Look = {
  ...chiaroscuroWallLook,
  fog: "#212632",
  fogNear: 5.8,
  fogFar: 24,
  sun: { pos: [-2.6, 4.6, 2.4], color: "#EAC084", intensity: 1.06, shadow: 12 },
  hemi: { sky: "#66748A", ground: "#2A2422", intensity: 0.56 },
  exposure: 0.94,
  bloom: 0.52,
  aperture: 0.40,
};

export const midnightTailorDisplayLook: Look = {
  ...melancholyAlleyLook,
  fog: "#1D2433",
  fogNear: 6.4,
  fogFar: 27,
  sun: { pos: [-3.2, 5.2, 2.8], color: "#B8CAE2", intensity: 0.92, shadow: 14 },
  hemi: { sky: "#5C6E88", ground: "#23252C", intensity: 0.56 },
  exposure: 0.93,
  bloom: 0.54,
  aperture: 0.38,
};

export const CobblerRepairBenchWornSolesNailPainSet: React.FC<{ time: number }> = ({ time }) => {
  const shadeSwing = Math.sin(time * 1.65) * 0.04;
  const bulbPulse = 0.93 + 0.07 * Math.sin(time * 4.7);

  return (
    <group>
      <Box size={[8.4, 0.14, 6.8]} pos={[0, -0.07, -1.1]} color="#3F3126" />
      {Array.from({ length: 11 }).map((_, idx) => (
        <Box
          key={`cplank-${idx}`}
          size={[0.022, 0.008, 6.5]}
          pos={[-3.75 + idx * 0.75, 0.004, -1.1]}
          color="#2D221A"
          shadow={false}
        />
      ))}
      <Box size={[8.4, 4.1, 0.18]} pos={[0, 2.02, -3.38]} color="#574B40" />
      <Box size={[0.18, 4.1, 6.8]} pos={[-3.65, 2.02, -1.1]} color="#4D4238" />
      <Box size={[0.18, 4.1, 6.8]} pos={[3.65, 2.02, -1.1]} color="#493F35" />
      <RoomTrim w={8.0} d={6.5} h={4.0} backZ={-3.38} leftX={-3.65} color="#33261D" />

      {[-1.55, 0.55].map((sx, shelfGroup) => (
        <group key={`shoerack-${shelfGroup}`} position={[sx, 0, -2.96]}>
          <Box size={[1.88, 2.28, 0.38]} pos={[0, 1.14, 0]} color="#4A382B" />
          {[0.38, 0.84, 1.30, 1.76].map((sy, rIdx) => (
            <group key={`srow-${rIdx}`} position={[0, sy, 0.02]}>
              <Box size={[1.78, 0.04, 0.34]} pos={[0, 0, 0]} color="#5D4635" />
              {[-0.62, -0.20, 0.22, 0.62].map((bx, bIdx) => (
                <group key={`pair-${bIdx}`} position={[bx, 0.03, 0.03]}>
                  <Box
                    size={[0.11, 0.09 + ((rIdx + bIdx) % 2) * 0.05, 0.24]}
                    pos={[-0.065, 0.05, 0]}
                    rot={[0, 0.05, 0]}
                    color={(rIdx + bIdx) % 3 === 0 ? "#5C3D2E" : (rIdx + bIdx) % 3 === 1 ? "#353942" : "#6E523C"}
                  />
                  <Box
                    size={[0.11, 0.09 + ((rIdx + bIdx) % 2) * 0.05, 0.24]}
                    pos={[0.065, 0.05, 0]}
                    rot={[0, -0.04, 0]}
                    color={(rIdx + bIdx) % 3 === 0 ? "#5C3D2E" : (rIdx + bIdx) % 3 === 1 ? "#353942" : "#6E523C"}
                  />
                </group>
              ))}
            </group>
          ))}
        </group>
      ))}

      <group position={[2.45, 1.55, -3.18]}>
        <Box size={[1.05, 0.06, 0.10]} pos={[0, 0.42, 0]} color="#453529" />
        {[-0.36, -0.12, 0.12, 0.36].map((hx, hIdx) => (
          <group key={`roll-${hIdx}`} position={[hx, 0.08, 0.06]}>
            <Cyl r={0.055} h={0.58} pos={[0, 0, 0]} rot={[0, 0, 0.04 * (hIdx - 1.5)]} color={hIdx % 2 === 0 ? "#7A563C" : "#5A3F2D"} />
          </group>
        ))}
      </group>

      <group position={[-1.08, 0, -1.12]}>
        <Box size={[1.64, 0.07, 0.74]} pos={[0, 0.78, 0]} color="#644A36" />
        {[
          [-0.72, -0.30],
          [0.72, -0.30],
          [-0.72, 0.30],
          [0.72, 0.30],
        ].map(([lx, lz], idx) => (
          <Box key={`wbleg-${idx}`} size={[0.08, 0.78, 0.08]} pos={[lx, 0.39, lz]} color="#483526" />
        ))}
        <Box size={[1.48, 0.05, 0.56]} pos={[0, 0.22, 0]} color="#523C2B" />

        <group position={[-0.18, 0.82, 0.04]}>
          <Box size={[0.24, 0.06, 0.18]} pos={[0, 0.03, 0]} color="#2B3038" />
          <Cyl r={0.035} h={0.24} pos={[0, 0.16, 0]} color="#343A44" />
          <Box size={[0.26, 0.07, 0.11]} pos={[0.04, 0.28, 0]} rot={[0, 0.18, -0.08]} color="#3D4450" />
        </group>

        <group position={[0.28, 0.83, 0.10]} rotation={[0, -0.32, 0]}>
          <Cyl r={0.016} h={0.28} pos={[0, 0.016, 0]} rot={[0, 0, Math.PI / 2]} color="#7D5C40" />
          <Box size={[0.05, 0.11, 0.05]} pos={[0.13, 0.02, 0]} color="#3A404A" />
        </group>

        {[-0.56, -0.42, 0.54].map((px, pIdx) => (
          <Cyl
            key={`tin-${pIdx}`}
            r={0.052}
            h={0.032}
            pos={[px, 0.835, pIdx === 2 ? -0.14 : 0.16]}
            color={pIdx === 0 ? "#8E4A3E" : pIdx === 1 ? "#C49A5C" : "#3E4652"}
          />
        ))}
        <Box size={[0.22, 0.09, 0.15]} pos={[0.48, 0.86, 0.12]} color="#5E4A3A" />
        {[-0.05, 0, 0.05].map((nx, nIdx) => (
          <Cyl key={`tack-${nIdx}`} r={0.006} h={0.04} pos={[0.48 + nx, 0.92, 0.12]} color="#D6B46E" />
        ))}
      </group>

      <group position={[0.58, 0, -0.86]}>
        {[-0.56, 0.56].map((lx, lIdx) => (
          <Box key={`wait-leg-${lIdx}`} size={[0.07, 0.44, 0.42]} pos={[lx, 0.22, 0]} color="#3B2D22" />
        ))}
        <Box size={[1.34, 0.055, 0.44]} pos={[0, 0.45, 0]} color="#6A503B" />
        <Box size={[1.34, 0.36, 0.05]} pos={[0, 0.68, -0.20]} color="#5E4634" />
      </group>

      <group position={[0.42, 0, -0.32]}>
        <Box size={[0.88, 0.016, 0.52]} pos={[0, 0.008, 0]} color="#544B43" />
        {[-0.14, 0.12].map((sx, sIdx) => (
          <group
            key={`worn-shoe-${sIdx}`}
            position={[sx, 0.02, 0.02]}
            rotation={[0, sIdx === 0 ? 0.16 : -0.22, sIdx === 1 ? 0.34 : 0]}
          >
            <Box size={[0.13, 0.08, 0.29]} pos={[0, 0.04, 0]} color="#5C4030" />
            <Box size={[0.12, 0.05, 0.12]} pos={[0, 0.08, -0.07]} color="#4A3225" />
            <Box size={[0.12, 0.018, 0.11]} pos={[0, 0.005, -0.09]} rot={[0.14, 0, 0]} color="#2E241E" />
            <Cyl r={0.007} h={0.036} pos={[0, 0.035, -0.10]} color="#DFBA74" />
            <Box size={[0.07, 0.008, 0.09]} pos={[0.02, 0.06, -0.07]} color="#C8B496" shadow={false} />
          </group>
        ))}
      </group>

      <group position={[-0.45, 2.78, -0.98]} rotation={[0, 0, shadeSwing]}>
        <Cyl r={0.012} h={1.24} pos={[0, 0.42, 0]} color="#292522" />
        <Cyl r={0.25} r2={0.09} h={0.18} pos={[0, -0.22, 0]} color="#3F584B" />
        <mesh position={[0, -0.31, 0]} rotation={[Math.PI / 2, 0, 0]} layers={LAYER_FX}>
          <circleGeometry args={[0.20, 18]} />
          <meshBasicMaterial color="#FFE3AA" transparent opacity={0.90 * bulbPulse} />
        </mesh>
        <pointLight position={[0.15, -0.42, 0.22]} color="#FFD28E" intensity={1.72 * bulbPulse} distance={5.8} decay={2} />
      </group>

      <group position={[-2.04, 0, 1.56]}>
        <Box size={[0.64, 1.56, 0.38]} pos={[0, 0.78, 0]} color="#2A2019" />
        <Box size={[0.26, 0.14, 0.24]} pos={[0.06, 1.63, 0]} color="#4A372B" />
      </group>

      <group position={[-3.48, 1.48, -1.35]} rotation={[0, Math.PI / 2, 0]}>
        <Box size={[1.42, 0.92, 0.04]} pos={[0, 0, 0]} color="#4A392C" />
        {[-0.48, -0.24, 0.0, 0.24, 0.48].map((tx, tIdx) => (
          <group key={`toolpeg-${tIdx}`} position={[tx, 0.16, 0.04]}>
            <Cyl r={0.01} h={0.06} pos={[0, 0.12, 0]} rot={[Math.PI / 2, 0, 0]} color="#8C949E" />
            <Box
              size={[0.04, 0.24 + (tIdx % 2) * 0.06, 0.025]}
              pos={[0, -0.04, 0.01]}
              rot={[0, 0, (tIdx - 2) * 0.04]}
              color={tIdx % 2 === 0 ? "#6E5038" : "#4E5662"}
            />
          </group>
        ))}
        <Box size={[1.28, 0.05, 0.16]} pos={[0, -0.34, 0.08]} color="#5A4434" />
        {[-0.38, -0.12, 0.16, 0.40].map((jx, jIdx) => (
          <Cyl
            key={`gluejar-${jIdx}`}
            r={0.044}
            h={0.11 + (jIdx % 2) * 0.03}
            pos={[jx, -0.25, 0.09]}
            color={jIdx % 2 === 0 ? "#B68C58" : "#6A7C8E"}
          />
        ))}
      </group>

      <group position={[2.68, 0, -1.65]}>
        <Cyl r={0.22} r2={0.18} h={0.48} pos={[0, 0.24, 0]} color="#4E453D" />
        {[-0.06, 0.02, 0.08].map((rx, rIdx) => (
          <Cyl
            key={`scraproll-${rIdx}`}
            r={0.038}
            h={0.64}
            pos={[rx, 0.46, (rIdx - 1) * 0.04]}
            rot={[0.12 * rIdx, 0, -0.14 + rIdx * 0.12]}
            color={rIdx === 1 ? "#7C583E" : "#5D422F"}
          />
        ))}
      </group>
    </group>
  );
};

export const BalconyWindChimeFrayedRopeStormSet: React.FC<{ time: number }> = ({ time }) => {
  const chimeSwing = Math.sin(time * 4.6) * 0.22 + Math.cos(time * 7.1) * 0.08;
  const clothFlap = Math.sin(time * 3.8) * 0.18;

  return (
    <group>
      <mesh position={[0, 5.8, -14.8]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#253042" />
      </mesh>

      <Box size={[18.0, 0.24, 9.6]} pos={[0, -2.35, -5.2]} color="#2C313B" />
      <UrbanApartmentFacade pos={[0.45, 1.55, -6.85]} width={13.4} floors={4} cols={4} seed={3808} isNight />
      <PainterlyTree pos={[-4.65, -2.25, -4.65]} scale={1.38} seed={3881} mood="rainy" time={time} />
      <PainterlyTree pos={[4.85, -2.25, -4.85]} scale={1.32} seed={3882} mood="dusk" time={time} />
      <OverheadWires spanX={15.5} y={2.95} zPositions={[-3.4, -4.9]} sag={0.28} />

      <group position={[0, 0, -0.55]}>
        <Box size={[6.8, 0.22, 2.45]} pos={[0, -0.03, -0.25]} color="#4A4E57" />
        {Array.from({ length: 9 }).map((_, tx) => (
          <Box
            key={`ltile-${tx}`}
            size={[0.02, 0.01, 2.35]}
            pos={[-2.8 + tx * 0.7, 0.084, -0.25]}
            color="#373B43"
            shadow={false}
          />
        ))}
        <Box size={[6.8, 0.28, 0.22]} pos={[0, 0.16, -1.36]} color="#565B65" />
        <Box size={[0.26, 3.85, 2.45]} pos={[-3.28, 1.88, -0.25]} color="#505560" />
        <Box size={[0.26, 3.85, 2.45]} pos={[3.28, 1.88, -0.25]} color="#4C515C" />
        <Box size={[6.8, 0.22, 2.55]} pos={[0, 3.68, -0.25]} color="#3F444E" />

        <group position={[0, 0.28, -1.36]}>
          <Box size={[6.32, 0.06, 0.07]} pos={[0, 0.88, 0]} color="#2B313B" />
          <Box size={[6.32, 0.05, 0.06]} pos={[0, 0.08, 0]} color="#2B313B" />
          {Array.from({ length: 21 }).map((_, bIdx) => (
            <Cyl
              key={`gbar-${bIdx}`}
              r={0.016}
              h={0.82}
              pos={[-3.0 + bIdx * 0.30, 0.48, 0]}
              color="#323945"
            />
          ))}
        </group>

        <group position={[-1.42, 3.56, -1.18]} rotation={[0, 0, chimeSwing]}>
          <Cyl r={0.008} h={0.62} pos={[0, -0.31, 0]} color="#9E927E" />
          <Cyl r={0.11} h={0.025} pos={[0, -0.62, 0]} rot={[0, 0, 0.14]} color="#5C4838" />
          {[-0.06, -0.02, 0.03, 0.07].map((cx, cIdx) => (
            <Cyl
              key={`ctube-${cIdx}`}
              r={0.012}
              h={cIdx === 2 ? 0.16 : 0.34 - cIdx * 0.03}
              pos={[cx, -0.82 + (cIdx === 2 ? 0.08 : 0), (cIdx % 2 - 0.5) * 0.04]}
              rot={[0, 0, cIdx === 1 ? 0.18 : -0.08]}
              color="#9BA4B0"
            />
          ))}
        </group>

        <Cyl r={0.014} h={5.8} pos={[0, 2.72, -0.58]} rot={[0, 0, Math.PI / 2]} color="#68707C" />
        {[1.18, 1.86].map((lx, lIdx) => (
          <group
            key={`laundry-${lIdx}`}
            position={[lx, 2.68, -0.58]}
            rotation={[clothFlap * (lIdx === 0 ? 1 : 0.75), 0, -clothFlap * 0.6]}
          >
            <Box size={[0.52, 0.68, 0.03]} pos={[0, -0.34, 0]} color={lIdx === 0 ? "#6C7D92" : "#B8AEA0"} />
          </group>
        ))}

        <group position={[-2.48, 0.08, -0.78]}>
          <Box size={[0.82, 0.58, 0.34]} pos={[0, 0.29, 0]} color="#9E9A90" />
          <Cyl r={0.20} h={0.04} pos={[-0.12, 0.30, 0.18]} rot={[Math.PI / 2, 0, 0]} color="#3A3F48" />
          <Box size={[0.76, 0.04, 0.30]} pos={[0, 0.60, 0]} color="#786A5C" />
          <Cyl r={0.016} h={0.68} pos={[0.44, 0.18, 0.06]} rot={[0, 0, -0.38]} color="#6A7078" />
        </group>

        <Cyl r={0.13} r2={0.09} h={0.22} pos={[-1.56, 0.19, -0.96]} rot={[0, 0, 1.48]} color="#9E624A" />
        <Cyl r={0.11} r2={0.08} h={0.18} pos={[-1.32, 0.17, -1.04]} rot={[Math.PI, 0, 0]} color="#8A5540" />

        <group position={[1.38, 0.08, 0.72]}>
          <Box size={[2.56, 2.75, 0.14]} pos={[0, 1.38, 0]} color="#42362C" />
          <mesh position={[-0.58, 1.38, -0.08]} layers={LAYER_FX}>
            <planeGeometry args={[1.06, 2.38]} />
            <meshBasicMaterial color="#C8A26A" transparent opacity={0.34} />
          </mesh>
          <mesh position={[0.58, 1.38, -0.08]} layers={LAYER_FX}>
            <planeGeometry args={[1.06, 2.38]} />
            <meshBasicMaterial color="#4B596E" transparent opacity={0.44} />
          </mesh>
        </group>
      </group>

      <pointLight position={[0.85, 2.15, 0.45]} color="#E6BA7E" intensity={1.18} distance={5.6} decay={2} />
      <pointLight position={[-1.25, 2.45, -1.65]} color="#9EB6D8" intensity={1.25} distance={6.4} decay={2} />

      <group position={[-1.85, -2.23, -3.45]}>
        {[-1.4, 0.2, 1.9].map((bx, bIdx) => (
          <group key={`cy-bin-${bIdx}`} position={[bx, 0, (bIdx % 2) * 0.35]}>
            <Cyl r={0.22} h={0.62} pos={[0, 0.31, 0]} color="#3E4652" />
            <Cyl r={0.23} h={0.05} pos={[0, 0.63, 0]} color="#2E3540" />
          </group>
        ))}
        <StreetLampProp pos={[4.15, 0, -0.45]} height={3.65} lit />
        <mesh position={[0.45, 0.01, 0.45]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.8, 0.75, 1]} layers={LAYER_FX}>
          <circleGeometry args={[0.72, 20]} />
          <meshBasicMaterial color="#8BA6C8" transparent opacity={0.24} />
        </mesh>
      </group>

      <group position={[-2.92, 0.08, -0.15]}>
        <Box size={[0.54, 1.18, 0.38]} pos={[0, 0.59, 0]} color="#544335" />
        {[0.32, 0.68, 1.02].map((sy, sIdx) => (
          <Box key={`lsh-${sIdx}`} size={[0.48, 0.03, 0.34]} pos={[0, sy, 0.02]} color="#685342" />
        ))}
        <Cyl r={0.08} h={0.18} pos={[-0.10, 1.27, 0.02]} color="#7D8894" />
        <Box size={[0.18, 0.14, 0.20]} pos={[0.12, 1.25, 0.02]} color="#9A8974" />
      </group>
    </group>
  );
};

export const SplitWarmTeaColdCorridorPendulumSet: React.FC<{ time: number }> = ({ time }) => {
  const coldFlicker = 0.78 + 0.08 * Math.sin(time * 7.4);

  return (
    <group>
      <Box size={[4.6, 0.14, 7.2]} pos={[-2.25, -0.07, -1.4]} color="#543F30" />
      <Box size={[4.8, 0.14, 8.8]} pos={[2.35, -0.07, -2.2]} color="#343B46" />

      <Box size={[4.6, 4.1, 0.18]} pos={[-2.25, 2.02, -3.55]} color="#685A4E" />
      <Box size={[0.18, 4.1, 7.2]} pos={[-4.15, 2.02, -1.4]} color="#5C4F44" />

      <Box size={[0.24, 4.15, 0.44]} pos={[0.06, 2.04, -1.42]} color="#3F3835" />
      <Box size={[4.95, 0.28, 0.36]} pos={[0.06, 3.92, -1.42]} color="#3A3431" />

      <StuffedBookshelf pos={[-3.38, 0, -2.92]} w={1.22} h={2.12} />
      <Box size={[2.25, 0.018, 1.56]} pos={[-1.42, 0.01, -1.12]} color="#6E5444" shadow={false} />

      <group position={[-1.38, 0, -1.06]}>
        <Box size={[0.96, 0.05, 0.58]} pos={[0, 0.52, 0]} color="#6E523C" />
        {[
          [-0.41, -0.23],
          [0.41, -0.23],
          [-0.41, 0.23],
          [0.41, 0.23],
        ].map(([lx, lz], idx) => (
          <Box key={`wtle-${idx}`} size={[0.055, 0.52, 0.055]} pos={[lx, 0.26, lz]} color="#523C2B" />
        ))}
        <DrinkMugProp pos={[0.16, 0.55, 0.04]} seed={3810} steam time={time} />
        <Cyl r={0.11} h={0.07} pos={[-0.22, 0.58, -0.04]} color="#B68B58" />
        <Cyl r={0.112} h={0.018} pos={[-0.28, 0.56, 0.14]} rot={[0.22, 0, 0.35]} color="#C49A66" />
      </group>

      <group position={[-2.28, 0, -1.68]}>
        <Cyl r={0.20} h={0.04} pos={[0, 0.02, 0]} color="#3D3128" />
        <Cyl r={0.024} h={1.68} pos={[0, 0.86, 0]} color="#4A3C31" />
        <Cyl r={0.22} r2={0.30} h={0.32} pos={[0, 1.78, 0]} color="#D8BE94" />
        <mesh position={[0, 1.72, 0]} layers={LAYER_FX}>
          <circleGeometry args={[0.14, 16]} />
          <meshBasicMaterial color="#FFE4AD" />
        </mesh>
        <pointLight position={[0.25, 1.66, 0.35]} color="#FFD28E" intensity={1.76} distance={5.4} decay={2} />
      </group>

      <group position={[-1.45, 0, -2.05]}>
        <Box size={[1.48, 0.42, 0.72]} pos={[0, 0.24, 0]} color="#685A52" />
        <Box size={[1.48, 0.48, 0.16]} pos={[0, 0.66, -0.28]} color="#5D5048" />
        <Box size={[0.36, 0.24, 0.14]} pos={[-0.42, 0.58, -0.14]} rot={[0, 0, 0.18]} color="#B89B78" />
      </group>

      <group position={[1.55, 0, -2.55]}>
        <Box size={[2.95, 4.1, 0.18]} pos={[0, 2.02, -3.25]} color="#2B3340" />
        <Box size={[0.18, 4.1, 6.8]} pos={[1.48, 2.02, 0.1]} color="#313948" />
        <Box size={[0.18, 4.1, 4.2]} pos={[-1.42, 2.02, -1.15]} color="#2F3745" />

        {Array.from({ length: 8 }).map((_, cIdx) => (
          <Box
            key={`cgrid-${cIdx}`}
            size={[2.75, 0.008, 0.02]}
            pos={[0, 0.005, 1.4 - cIdx * 0.62]}
            color="#242A34"
            shadow={false}
          />
        ))}

        <group position={[0.08, 0, -3.12]}>
          <Box size={[1.28, 2.58, 0.10]} pos={[0, 1.29, 0]} color="#262E3A" />
          <Box size={[1.42, 0.10, 0.14]} pos={[0, 2.60, 0.02]} color="#1E242E" />
          <Cyl r={0.03} h={0.10} pos={[-0.46, 1.14, 0.07]} rot={[Math.PI / 2, 0, 0]} color="#7A8494" />
        </group>

        <group position={[-0.48, 0.18, 0.72]} rotation={[0.15, 0.42, 1.52]}>
          <Cyl r={0.18} h={0.045} pos={[0, 0.22, 0]} color="#473A32" />
          <Cyl r={0.024} h={0.44} pos={[-0.11, 0, -0.11]} color="#382D26" />
          <Cyl r={0.024} h={0.44} pos={[0.11, 0, -0.11]} color="#382D26" />
          <Cyl r={0.024} h={0.44} pos={[0, 0, 0.13]} color="#382D26" />
        </group>

        <Cyl r={0.04} h={0.012} pos={[0.18, 0.012, 1.12]} color="#9AA4B2" />
        <Box size={[0.07, 0.010, 0.022]} pos={[0.23, 0.012, 1.13]} rot={[0, 0.36, 0]} color="#8B95A4" />

        <Box size={[0.92, 0.05, 0.14]} pos={[0, 3.74, -1.15]} color="#3F4856" />
        <mesh position={[0, 3.70, -1.15]} rotation={[Math.PI / 2, 0, 0]} layers={LAYER_FX}>
          <planeGeometry args={[0.82, 0.08]} />
          <meshBasicMaterial color="#B8D2F2" transparent opacity={coldFlicker} />
        </mesh>
        <pointLight position={[0.15, 3.12, -1.05]} color="#90B2DC" intensity={1.38 * coldFlicker} distance={5.8} decay={2} />

        <ProceduralNPC pos={[0.12, 0, -2.35]} rotY={Math.PI} seed={3812} isBlank time={time} />
      </group>

      <group position={[-2.18, 0, 1.58]}>
        <Box size={[0.58, 1.24, 0.22]} pos={[0, 0.62, 0]} color="#2C231C" />
      </group>
      <group position={[2.22, 0, 1.58]}>
        <Box size={[0.58, 1.52, 0.24]} pos={[0, 0.76, 0]} color="#1E242E" />
      </group>

      <group position={[-1.55, 2.24, -3.42]}>
        {[-0.62, 0.18].map((fx, fIdx) => (
          <group key={`wframe-${fIdx}`} position={[fx, fIdx * 0.14, 0]}>
            <Box size={[0.54, 0.68, 0.04]} pos={[0, 0, 0]} color="#523E30" />
            <mesh position={[0, 0, 0.024]} layers={LAYER_FX}>
              <planeGeometry args={[0.44, 0.56]} />
              <meshBasicMaterial color={fIdx === 0 ? "#D8C4A2" : "#BFA988"} />
            </mesh>
          </group>
        ))}
      </group>

      <group position={[2.88, 1.68, -1.85]} rotation={[0, -Math.PI / 2, 0]}>
        <Box size={[0.52, 0.68, 0.12]} pos={[0, 0, 0]} color="#3D4654" />
        <Box size={[0.44, 0.58, 0.03]} pos={[0, 0, 0.07]} color="#495364" />
        {[-0.14, 0, 0.14].map((by, bIdx) => (
          <Box key={`fswitch-${bIdx}`} size={[0.26, 0.04, 0.02]} pos={[0, by, 0.09]} color="#282F3A" />
        ))}
        <Box size={[0.88, 0.05, 0.06]} pos={[0.92, 0.18, 0.02]} color="#2C333E" />
        {[-0.28, 0.0, 0.28].map((hx, hIdx) => (
          <Cyl key={`chook-${hIdx}`} r={0.012} h={0.08} pos={[0.92 + hx, 0.16, 0.07]} rot={[Math.PI / 2, 0, 0]} color="#7D8694" />
        ))}
        <Box size={[0.26, 0.78, 0.10]} pos={[0.64, -0.26, 0.08]} rot={[0, 0, 0.05]} color="#2B3442" />
      </group>
    </group>
  );
};

export const LateNightTailorShopMannequinTornSeamsSet: React.FC<{ time: number }> = ({ time }) => {
  const signGlow = 0.86 + 0.08 * Math.sin(time * 4.2);

  return (
    <group>
      <mesh position={[0, 6.0, -14.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#192334" />
      </mesh>

      <Box size={[19.0, 0.20, 4.6]} pos={[0, -0.16, 2.25]} color="#242933" />
      <Box size={[19.0, 0.24, 5.2]} pos={[0, -0.06, -1.65]} color="#3F434D" />
      <Box size={[19.0, 0.18, 0.20]} pos={[0, -0.02, 0.86]} color="#565B66" />

      {Array.from({ length: 13 }).map((_, sIdx) => (
        <Box
          key={`sw-seam-${sIdx}`}
          size={[0.025, 0.008, 4.8]}
          pos={[-6.6 + sIdx * 1.1, 0.064, -1.65]}
          color="#2E323A"
          shadow={false}
        />
      ))}

      <mesh position={[-0.95, 0.066, 0.24]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.5, 0.62, 1]} layers={LAYER_FX}>
        <circleGeometry args={[0.62, 20]} />
        <meshBasicMaterial color="#9BB6DA" transparent opacity={0.24} />
      </mesh>

      <UrbanApartmentFacade pos={[0.45, 3.8, -4.95]} width={13.8} floors={3} cols={4} seed={3811} isNight />
      <PainterlyTree pos={[-5.15, 0.06, -2.35]} scale={1.30} seed={3815} mood="night" time={time} />
      <PainterlyTree pos={[5.25, 0.06, -2.25]} scale={1.26} seed={3816} mood="rainy" time={time} />
      <OverheadWires spanX={15.6} y={4.38} zPositions={[-2.6, -3.8]} sag={0.22} />

      <group position={[0.18, 0.06, -2.55]}>
        <Box size={[4.35, 3.18, 1.96]} pos={[0, 1.59, -0.86]} color="#352B24" />
        <Box size={[4.15, 0.12, 1.82]} pos={[0, 0.06, -0.82]} color="#4A392C" />

        {[-1.08, 0.0, 1.08].map((mx, mIdx) => (
          <group key={`mannequin-${mIdx}`} position={[mx, 0.12, -0.58]} rotation={[0, (mIdx - 1) * -0.18, 0]}>
            <Cyl r={0.18} h={0.04} pos={[0, 0.02, 0]} color="#3A2B20" />
            <Cyl r={0.024} h={0.68} pos={[0, 0.36, 0]} color="#453428" />
            <Cyl r={0.16} r2={0.13} h={0.64} pos={[0, 0.98, 0]} color="#C4B69E" />
            <Box size={[0.38, 0.14, 0.20]} pos={[0, 1.28, 0]} color="#BCAD95" />
            <Cyl r={0.075} h={0.09} pos={[0, 1.39, 0]} color="#3F3024" />

            <Box size={[0.016, 0.44, 0.016]} pos={[0.02, 1.02, 0.155]} rot={[0, 0, 0.22]} color="#A84C42" shadow={false} />
            {[-0.12, -0.02, 0.08].map((py, pIdx) => (
              <Box
                key={`pin-${pIdx}`}
                size={[0.08, 0.010, 0.012]}
                pos={[0.02, 1.02 + py, 0.16]}
                rot={[0, 0, -0.25]}
                color="#E6DFD0"
                shadow={false}
              />
            ))}
            {mIdx === 1 ? (
              <Box size={[0.03, 0.56, 0.01]} pos={[-0.09, 1.06, 0.155]} rot={[0, 0, 0.08]} color="#D8BC6A" shadow={false} />
            ) : null}
          </group>
        ))}

        <group position={[-1.58, 0.12, -1.36]}>
          <Box size={[0.88, 2.05, 0.36]} pos={[0, 1.02, 0]} color="#4D3A2C" />
          {[0.45, 0.95, 1.45].map((sy, sIdx) => (
            <group key={`fabric-row-${sIdx}`} position={[0, sy, 0.03]}>
              <Box size={[0.80, 0.035, 0.32]} pos={[0, 0, 0]} color="#5F4836" />
              {[-0.24, 0.0, 0.24].map((fx, fIdx) => (
                <Cyl
                  key={`bolt-${fIdx}`}
                  r={0.065}
                  h={0.28}
                  pos={[fx, 0.08, 0]}
                  rot={[Math.PI / 2, 0, 0]}
                  color={(sIdx + fIdx) % 3 === 0 ? "#5C6E84" : (sIdx + fIdx) % 3 === 1 ? "#8A5448" : "#A89B86"}
                />
              ))}
            </group>
          ))}
        </group>

        <group position={[1.46, 0.12, -1.18]}>
          <Box size={[0.78, 0.045, 0.44]} pos={[0, 0.72, 0]} color="#684E3A" />
          <Box size={[0.05, 0.72, 0.38]} pos={[-0.32, 0.36, 0]} color="#262B33" />
          <Box size={[0.05, 0.72, 0.38]} pos={[0.32, 0.36, 0]} color="#262B33" />
          <Cyl r={0.14} h={0.03} pos={[0.24, 0.42, 0]} rot={[0, 0, Math.PI / 2]} color="#323842" />
          <Box size={[0.28, 0.20, 0.12]} pos={[-0.04, 0.84, 0]} color="#232830" />
        </group>

        <Box size={[4.38, 0.48, 0.22]} pos={[0, 0.24, 0.04]} color="#3F342C" />
        <Box size={[4.38, 0.42, 0.26]} pos={[0, 2.94, 0.06]} color="#3B312A" />
        <Box size={[0.16, 2.56, 0.22]} pos={[-2.11, 1.58, 0.04]} color="#42362E" />
        <Box size={[0.16, 2.56, 0.22]} pos={[-0.72, 1.58, 0.04]} color="#42362E" />
        <Box size={[0.16, 2.56, 0.22]} pos={[0.72, 1.58, 0.04]} color="#42362E" />
        <Box size={[0.16, 2.56, 0.22]} pos={[2.11, 1.58, 0.04]} color="#42362E" />

        <mesh position={[0, 1.58, 0.09]} layers={LAYER_FX}>
          <planeGeometry args={[4.08, 2.24]} />
          <meshBasicMaterial color="#96B2CC" transparent opacity={0.13} />
        </mesh>

        <Box size={[4.48, 0.12, 0.68]} pos={[0, 2.76, 0.34]} rot={[0.22, 0, 0]} color="#5C443A" />
        <pointLight position={[0, 2.24, -0.45]} color="#FFD698" intensity={1.74 * signGlow} distance={5.8} decay={2} />
      </group>

      <StreetLampProp pos={[-2.85, 0.06, 0.35]} height={4.05} lit />
      <StreetLampProp pos={[3.15, 0.06, 1.65]} height={3.85} lit={false} />
      <ProceduralNPC lane={[[14.0, 0.06, -0.95], [-14.0, 0.06, -0.95]]} speed={0.74} time={time + 5.1} seed={3819} isBlank />

      <group position={[2.95, 0.06, -1.55]} rotation={[0, -0.26, 0.07]}>
        <Cyl r={0.28} h={0.04} pos={[-0.46, 0.28, 0]} rot={[Math.PI / 2, 0, 0]} color="#252A32" />
        <Cyl r={0.28} h={0.04} pos={[0.46, 0.28, 0]} rot={[Math.PI / 2, 0, 0]} color="#252A32" />
        <Cyl r={0.015} h={0.60} pos={[-0.12, 0.48, 0]} rot={[0, 0, -0.56]} color="#3F4E5A" />
        <Cyl r={0.015} h={0.56} pos={[0.18, 0.50, 0]} rot={[0, 0, 0.44]} color="#3F4E5A" />
        <Box size={[0.20, 0.05, 0.13]} pos={[-0.22, 0.73, 0]} color="#4A3526" />
        <Box size={[0.22, 0.18, 0.24]} pos={[0.44, 0.70, 0]} color="#7D6648" />
      </group>

      <group position={[-3.35, 0.06, -1.78]}>
        <Box size={[0.56, 1.04, 0.44]} pos={[0, 0.52, 0]} color="#324654" />
        <Box size={[0.62, 0.12, 0.50]} pos={[0, 1.08, 0]} color="#293946" />
        <Box size={[0.36, 0.08, 0.04]} pos={[0, 0.84, 0.23]} color="#1D2630" />
      </group>

      <group position={[1.45, -0.02, 0.96]}>
        <Box size={[0.62, 0.02, 0.36]} pos={[0, 0, 0]} color="#232830" />
        {[-0.22, -0.11, 0, 0.11, 0.22].map((gx, gIdx) => (
          <Box key={`grate-${gIdx}`} size={[0.03, 0.025, 0.30]} pos={[gx, 0.004, 0]} color="#3A414E" shadow={false} />
        ))}
      </group>
    </group>
  );
};
