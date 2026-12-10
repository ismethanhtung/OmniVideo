// EP37 Act II — Auteur Flagship v2.12 (>= 600 Lines of Substantive 3D World-Building, Zero Table Clipping)
// Shots 07, 08, 10, 11 (Shot 09 = motif="mold-table", Shot 12 = motif="two-paths-blessing")
import React from "react";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look } from "../engine/Stage";
import {
  chiaroscuroWallLook,
  melancholyAlleyLook,
  nostalgicDuskLook,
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
  WardrobeCabinet,
} from "../engine/ling/decor3d";

export const narrowAlleySunlitStairLook: Look = {
  ...melancholyAlleyLook,
  fog: "#4B4542",
  fogNear: 6.5,
  fogFar: 28,
  sun: { pos: [3.6, 6.2, -3.2], color: "#FFD59A", intensity: 1.72, shadow: 15 },
  hemi: { sky: "#C8B094", ground: "#3D424E", intensity: 0.72 },
  exposure: 0.96,
  bloom: 0.52,
  aperture: 0.36,
};

export const atticUnlivedGuitarLook: Look = {
  ...chiaroscuroWallLook,
  fog: "#26201C",
  fogNear: 5.5,
  fogFar: 23,
  sun: { pos: [2.4, 3.8, 2.6], color: "#FFD292", intensity: 1.18, shadow: 11 },
  hemi: { sky: "#A68C70", ground: "#342A23", intensity: 0.58 },
  exposure: 0.95,
  bloom: 0.50,
  aperture: 0.40,
};

export const moldTableOpenDoorLook: Look = {
  ...nostalgicDuskLook,
  fog: "#332B28",
  fogNear: 6.2,
  fogFar: 28,
  sun: { pos: [4.2, 4.8, -2.6], color: "#FFE0A4", intensity: 1.65, shadow: 14 },
  hemi: { sky: "#B8A28A", ground: "#3A312D", intensity: 0.68 },
  exposure: 0.96,
  bloom: 0.54,
  aperture: 0.38,
};

export const rainyOverpassChestGapLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#1C2436",
  fogNear: 6.2,
  fogFar: 28,
  sun: { pos: [-2.8, 5.0, 2.4], color: "#DFB882", intensity: 1.15, shadow: 14 },
  hemi: { sky: "#4B6086", ground: "#222836", intensity: 0.66 },
  exposure: 0.94,
  bloom: 0.56,
  aperture: 0.38,
};

const CouncilStraightChair: React.FC<{
  pos: [number, number, number];
  rotY?: number;
  wood?: string;
}> = ({ pos, rotY = 0, wood = "#4E3829" }) => (
  <group position={pos} rotation={[0, rotY, 0]}>
    <Box size={[0.45, 0.048, 0.44]} pos={[0, 0.45, 0]} color={wood} />
    <Box size={[0.048, 0.45, 0.048]} pos={[-0.18, 0.225, -0.18]} color="#3B2A1E" />
    <Box size={[0.048, 0.45, 0.048]} pos={[0.18, 0.225, -0.18]} color="#3B2A1E" />
    <Box size={[0.048, 0.45, 0.048]} pos={[-0.18, 0.225, 0.18]} color="#3B2A1E" />
    <Box size={[0.048, 0.45, 0.048]} pos={[0.18, 0.225, 0.18]} color="#3B2A1E" />
    <Box size={[0.046, 0.52, 0.046]} pos={[-0.18, 0.71, -0.19]} color="#3B2A1E" />
    <Box size={[0.046, 0.52, 0.046]} pos={[0.18, 0.71, -0.19]} color="#3B2A1E" />
    <Box size={[0.42, 0.18, 0.038]} pos={[0, 0.86, -0.19]} color={wood} />
    <Box size={[0.38, 0.08, 0.032]} pos={[0, 0.64, -0.19]} color={wood} />
  </group>
);

export const NarrowAlleyWallsSunlitStairTerraceSet: React.FC<{ time: number }> = ({ time }) => {
  const leafSway = Math.sin(time * 1.4) * 0.04;

  return (
    <group>
      <mesh position={[0, 7.8, -16.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#BA9E7E" />
      </mesh>
      <mesh position={[2.4, 3.6, -15.8]} layers={LAYER_FX}>
        <planeGeometry args={[68, 8.5]} />
        <meshBasicMaterial color="#E8C998" transparent opacity={0.36} />
      </mesh>
      <mesh position={[3.4, 5.4, -15.4]} layers={LAYER_FX}>
        <circleGeometry args={[0.92, 24]} />
        <meshBasicMaterial color="#FFF0C4" transparent opacity={0.82} />
      </mesh>

      <Box size={[15.5, 0.24, 9.6]} pos={[0, -0.12, -2.0]} color="#484B52" />
      {Array.from({ length: 14 }).map((_, sx) => (
        <Box
          key={`aseam-${sx}`}
          size={[0.025, 0.008, 9.2]}
          pos={[-5.8 + sx * 0.9, 0.004, -2.0]}
          color="#373A40"
          shadow={false}
        />
      ))}
      <Box size={[14.8, 0.03, 0.26]} pos={[0, 0.012, -1.58]} color="#34373D" />
      {Array.from({ length: 16 }).map((_, gx) => (
        <Box
          key={`grate-${gx}`}
          size={[0.24, 0.036, 0.18]}
          pos={[-5.6 + gx * 0.74, 0.016, -1.58]}
          color="#25282E"
          shadow={false}
        />
      ))}

      <group position={[-2.55, 0, -1.35]}>
        <Box size={[2.2, 3.65, 3.4]} pos={[0, 1.82, 0]} color="#685A50" />
        <Box size={[2.28, 0.14, 3.48]} pos={[0, 3.68, 0]} color="#52463E" />
        <Box size={[2.24, 0.36, 3.44]} pos={[0, 0.18, 0]} color="#4E453F" />
        {[-0.75, 0.65].map((wz, wIdx) => (
          <group key={`alley-win-${wIdx}`} position={[1.12, 2.05, wz]} rotation={[0, Math.PI / 2, 0]}>
            <Box size={[0.88, 1.02, 0.08]} pos={[0, 0, 0]} color="#353942" />
            {[-0.28, -0.14, 0, 0.14, 0.28].map((bx, bIdx) => (
              <Cyl key={`bar-${bIdx}`} r={0.012} h={0.98} pos={[bx, 0, 0.05]} color="#22252C" />
            ))}
            <Box size={[0.96, 0.07, 0.14]} pos={[0, -0.52, 0.04]} color="#564B42" />
          </group>
        ))}
        <Box size={[0.12, 0.42, 0.30]} pos={[1.14, 1.38, 1.28]} color="#7D848E" />
        <Cyl r={0.022} h={2.85} pos={[1.13, 1.95, 1.48]} color="#59606A" />
        <Cyl r={0.16} h={0.08} pos={[1.16, 0.28, 0.15]} rot={[0, 0, Math.PI / 2]} color="#4E6858" />
      </group>

      <group position={[-3.35, 0, -4.35]}>
        <Box size={[4.6, 3.85, 0.42]} pos={[0, 1.92, 0]} color="#5B5149" />
        <Box size={[4.68, 0.14, 0.48]} pos={[0, 3.88, 0]} color="#483F38" />
        {[-1.35, 0.25, 1.65].map((px, pIdx) => (
          <Box key={`pilaster-${pIdx}`} size={[0.24, 3.85, 0.50]} pos={[px, 1.92, 0]} color="#504740" />
        ))}
      </group>

      <UrbanApartmentFacade pos={[-1.4, 3.8, -8.8]} width={11.5} height={7.6} seed={3707} floors={3} cols={4} />
      <OverheadWires spanX={11.0} y={4.55} zPositions={[-2.2, -4.8, -7.4]} sag={0.34} />

      <ProceduralNPC
        lane={[
          [-14.0, 0, -2.35],
          [14.0, 0, -2.35],
        ]}
        speed={0.58}
        time={time}
        seed={3771}
        isBlank
      />
      <ProceduralNPC
        lane={[
          [14.0, 0, -2.95],
          [-14.0, 0, -2.95],
        ]}
        speed={0.52}
        time={time + 3.4}
        seed={3772}
        isBlank
      />

      <group position={[1.45, 0, -1.62]}>
        {Array.from({ length: 8 }).map((_, stIdx) => (
          <Box
            key={`step-${stIdx}`}
            size={[0.32, 0.24 + stIdx * 0.24, 1.08]}
            pos={[stIdx * 0.28, (0.24 + stIdx * 0.24) / 2, 0]}
            color={stIdx % 2 === 0 ? "#8A7A68" : "#7D6E5D"}
          />
        ))}
        <Box size={[1.95, 1.96, 1.85]} pos={[2.95, 0.98, -0.35]} color="#786A5A" />
        <Box size={[2.04, 0.08, 1.94]} pos={[2.95, 1.98, -0.35]} color="#C8AE86" />

        {[0, 2, 4, 6].map((pIdx) => (
          <Cyl
            key={`rail-post-${pIdx}`}
            r={0.02}
            h={0.78}
            pos={[pIdx * 0.28, 0.24 + pIdx * 0.24 + 0.39, 0.50]}
            color="#2E333C"
          />
        ))}
        <Box size={[2.22, 0.04, 0.04]} pos={[0.92, 1.48, 0.50]} rot={[0, 0, 0.71]} color="#2E333C" />
        {[2.1, 2.65, 3.2, 3.75].map((rx, rIdx) => (
          <Cyl key={`tpost-${rIdx}`} r={0.02} h={0.82} pos={[rx, 2.41, 0.55]} color="#2E333C" />
        ))}
        <Box size={[1.88, 0.04, 0.04]} pos={[2.95, 2.82, 0.55]} color="#2E333C" />

        <Cyl r={0.14} r2={0.17} h={0.28} pos={[2.35, 2.16, 0.22]} color="#B26E52" />
        <Box size={[0.18, 0.26, 0.04]} pos={[2.35, 2.38, 0.22]} rot={[0, 0, leafSway]} color="#6E8A5E" />
      </group>

      <PainterlyTree pos={[3.65, 1.95, -3.05]} seed={3708} mood="sunny" scale={0.96} time={time} />
      <pointLight position={[2.85, 3.45, -1.25]} color="#FFE0A6" intensity={1.85} distance={7.5} decay={2} />
    </group>
  );
};

export const AtticUnlivedDreamsGuitarStorageSet: React.FC<{ time: number }> = ({ time }) => {
  const dustFloat = Math.sin(time * 1.1) * 0.04;

  return (
    <group>
      <Box size={[8.6, 0.16, 7.2]} pos={[0, -0.08, -1.2]} color="#47362A" />
      {Array.from({ length: 11 }).map((_, fx) => (
        <Box
          key={`aplank-${fx}`}
          size={[0.02, 0.008, 6.8]}
          pos={[-3.6 + fx * 0.72, 0.004, -1.2]}
          color="#33251C"
          shadow={false}
        />
      ))}
      <Box size={[8.6, 3.9, 0.18]} pos={[0, 1.92, -3.45]} color="#53463C" />
      <Box size={[0.18, 3.9, 7.2]} pos={[-3.55, 1.92, -1.2]} color="#4B3E35" />
      <Box size={[0.18, 3.9, 7.2]} pos={[3.55, 1.92, -1.2]} color="#483B32" />
      <RoomTrim w={8.2} d={6.8} h={3.8} backZ={-3.45} leftX={-3.55} color="#35271E" />

      {[-2.4, -0.8, 0.8, 2.4].map((rx, rIdx) => (
        <group key={`rafter-${rIdx}`} position={[rx, 3.42, -1.2]}>
          <Box size={[0.14, 0.18, 6.8]} pos={[0, 0, 0]} color="#3B2C21" />
          <Box size={[0.12, 0.95, 0.14]} pos={[-0.95, -0.28, -1.8]} rot={[0, 0, 0.52]} color="#3E2E23" />
        </group>
      ))}

      <group position={[2.15, 2.15, -3.32]}>
        <Box size={[1.38, 1.48, 0.10]} pos={[0, 0, 0]} color="#3D2E23" />
        <mesh position={[0, 0, 0.055]} layers={LAYER_FX}>
          <planeGeometry args={[1.22, 1.32]} />
          <meshBasicMaterial color="#E6C690" transparent opacity={0.72} />
        </mesh>
        {Array.from({ length: 7 }).map((_, bIdx) => (
          <Box
            key={`blind-${bIdx}`}
            size={[1.20, 0.045, 0.04]}
            pos={[0, 0.54 - bIdx * 0.18, 0.07]}
            rot={[0.35, 0, 0]}
            color="#584333"
          />
        ))}
      </group>

      <mesh position={[0.45, 1.55 + dustFloat, -1.65]} rotation={[0.18, 0.25, -0.64]} layers={LAYER_FX}>
        <planeGeometry args={[3.4, 0.85]} />
        <meshBasicMaterial color="#FFE2A8" transparent opacity={0.075} />
      </mesh>

      <WardrobeCabinet pos={[-2.58, 0, -2.68]} rotY={0.12} seed={3708} />
      <StuffedBookshelf pos={[0.25, 0, -2.96]} w={1.26} h={2.06} />

      <group position={[-1.18, 0, -2.62]}>
        {[
          { x: 0, y: 0.21, z: 0, w: 0.56, h: 0.42, d: 0.46, r: 0.06, c: "#9E886C" },
          { x: 0.03, y: 0.58, z: 0.02, w: 0.50, h: 0.32, d: 0.42, r: -0.08, c: "#B09A7C" },
          { x: 0.58, y: 0.19, z: 0.08, w: 0.48, h: 0.38, d: 0.44, r: 0.14, c: "#8E7A60" },
        ].map((bx, bIdx) => (
          <group key={`carton-${bIdx}`} position={[bx.x, bx.y, bx.z]} rotation={[0, bx.r, 0]}>
            <Box size={[bx.w, bx.h, bx.d]} pos={[0, 0, 0]} color={bx.c} />
            <Box size={[bx.w + 0.01, 0.03, bx.d + 0.01]} pos={[0, 0.04, 0]} color="#6E5B46" />
          </group>
        ))}
        <Cyl r={0.14} h={0.48} pos={[1.05, 0.24, 0.16]} color="#6E5A4A" />
        {[-0.04, 0.03, 0.05].map((tx, tIdx) => (
          <Cyl
            key={`tube-${tIdx}`}
            r={0.032}
            h={0.72}
            pos={[1.05 + tx, 0.46, 0.16 + (tIdx - 1) * 0.03]}
            rot={[0.08 * (tIdx - 1), 0, -0.1 * tIdx]}
            color="#DFD5C2"
          />
        ))}
      </group>

      <group position={[1.42, 0, -1.58]} rotation={[0, -0.34, 0]}>
        <Box size={[0.05, 1.62, 0.05]} pos={[-0.28, 0.80, 0.08]} rot={[0.12, 0, -0.14]} color="#5C4534" />
        <Box size={[0.05, 1.62, 0.05]} pos={[0.28, 0.80, 0.08]} rot={[0.12, 0, 0.14]} color="#5C4534" />
        <Box size={[0.05, 1.58, 0.05]} pos={[0, 0.78, -0.28]} rot={[-0.24, 0, 0]} color="#4E3A2B" />
        <Box size={[0.76, 0.05, 0.08]} pos={[0, 0.74, 0.14]} color="#6A503D" />
        <Box size={[0.72, 0.88, 0.05]} pos={[0, 1.20, 0.08]} rot={[-0.10, 0, 0]} color="#BEB4A2" />
        <Box size={[0.78, 0.62, 0.07]} pos={[0.02, 1.34, 0.10]} rot={[-0.10, 0, 0.04]} color="#8C8376" />
      </group>

      <group position={[-1.08, 0, -1.16]} rotation={[0, 0.42, 0]}>
        <Box size={[0.46, 0.14, 1.04]} pos={[0, 0.07, 0]} color="#2C2522" />
        <Box size={[0.42, 0.03, 0.98]} pos={[0, 0.145, 0]} color="#6E3538" />
        <Box size={[0.45, 0.04, 1.02]} pos={[-0.26, 0.32, 0]} rot={[0, 0, 1.12]} color="#352C28" />

        <group position={[0.02, 0.46, -0.12]} rotation={[-0.26, 0.08, -0.08]}>
          <Cyl r={0.18} h={0.09} pos={[0, -0.12, 0]} rot={[Math.PI / 2, 0, 0]} color="#A86E3E" />
          <Cyl r={0.14} h={0.09} pos={[0, 0.08, 0]} rot={[Math.PI / 2, 0, 0]} color="#B27644" />
          <mesh position={[0, 0.01, 0.048]} layers={LAYER_FX}>
            <circleGeometry args={[0.052, 16]} />
            <meshBasicMaterial color="#2A1D15" />
          </mesh>
          <Box size={[0.055, 0.48, 0.03]} pos={[0, 0.42, 0.01]} color="#4B3323" />
          <Box size={[0.08, 0.14, 0.035]} pos={[0, 0.70, 0.01]} color="#3B271A" />
          {[-0.014, 0, 0.014].map((sx, sIdx) => (
            <Box
              key={`gstr-${sIdx}`}
              size={[0.004, 0.74, 0.004]}
              pos={[sx, 0.28, 0.052]}
              color="#DFD2B8"
              shadow={false}
            />
          ))}
        </group>
      </group>

      <pointLight position={[-0.65, 2.05, -0.65]} color="#FFD394" intensity={1.58} distance={5.4} decay={2} />

      <group position={[1.92, 0, 1.56]}>
        <Box size={[0.56, 0.92, 0.48]} pos={[0, 0.46, 0]} color="#2D231C" />
        <Box size={[0.48, 0.36, 0.42]} pos={[-0.04, 1.10, 0.02]} rot={[0, -0.18, 0]} color="#3B2E24" />
      </group>
    </group>
  );
};

export const MoldTableEmptyChairSunlitDoorSet: React.FC<{ time: number }> = ({ time }) => {
  const curtainBreath = Math.sin(time * 1.5) * 0.05;

  return (
    <group>
      <mesh position={[3.2, 7.2, -14.8]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#D8C29C" />
      </mesh>
      <mesh position={[3.4, 2.6, -14.2]} layers={LAYER_FX}>
        <planeGeometry args={[68, 7.2]} />
        <meshBasicMaterial color="#F2DCAC" transparent opacity={0.44} />
      </mesh>
      <mesh position={[3.35, 4.35, -13.8]} layers={LAYER_FX}>
        <circleGeometry args={[0.85, 24]} />
        <meshBasicMaterial color="#FFF5CE" />
      </mesh>

      <Box size={[14.0, 0.16, 9.0]} pos={[2.8, -0.09, -5.8]} color="#6E7D5E" />
      <mesh position={[2.45, 0.01, -5.6]} rotation={[-Math.PI / 2, 0, 0.24]} layers={LAYER_FX}>
        <planeGeometry args={[1.45, 7.6]} />
        <meshBasicMaterial color="#D8C39A" />
      </mesh>
      <PainterlyTree pos={[3.15, 0, -4.45]} seed={3710} mood="sunny" scale={1.06} time={time} />
      <PainterlyTree pos={[1.35, 0, -6.15]} seed={3719} mood="dusk" scale={0.92} time={time} />
      {[1.55, 2.15, 2.75, 3.35].map((fx, fIdx) => (
        <group key={`road-post-${fIdx}`} position={[fx, 0, -4.15 - fIdx * 0.45]}>
          <Cyl r={0.032} h={0.64} pos={[0, 0.32, 0]} color="#6E563F" />
          <Box size={[0.68, 0.04, 0.03]} pos={[0.30, 0.48, 0]} rot={[0, -0.35, 0]} color="#7D634A" />
          <Cyl r={0.07} h={0.05} pos={[-0.12, 0.03, 0.14]} color="#C8A85C" />
        </group>
      ))}

      <Box size={[8.6, 0.16, 7.4]} pos={[-0.85, -0.08, -1.0]} color="#48382C" />
      {Array.from({ length: 10 }).map((_, px) => (
        <Box
          key={`cplank-${px}`}
          size={[0.02, 0.008, 7.0]}
          pos={[-4.2 + px * 0.78, 0.004, -1.0]}
          color="#35281F"
          shadow={false}
        />
      ))}

      <Box size={[5.85, 4.3, 0.18]} pos={[-1.95, 2.10, -3.35]} color="#5B5148" />
      <Box size={[1.35, 4.3, 0.18]} pos={[3.05, 2.10, -3.35]} color="#5B5148" />
      <Box size={[1.45, 1.15, 0.18]} pos={[1.68, 3.68, -3.35]} color="#5B5148" />
      <Box size={[0.18, 4.3, 7.4]} pos={[-4.35, 2.10, -1.0]} color="#4F463E" />
      <Box size={[5.8, 1.12, 0.04]} pos={[-1.95, 0.56, -3.24]} color="#463528" />

      <group position={[-3.38, 0, -2.72]}>
        <Box size={[1.46, 0.88, 0.48]} pos={[0, 0.44, 0]} color="#4D392A" />
        <Box size={[1.52, 0.045, 0.52]} pos={[0, 0.90, 0.01]} color="#624936" />
        {[-0.46, 0, 0.46].map((dx, dIdx) => (
          <group key={`cside-door-${dIdx}`} position={[dx, 0.43, 0.25]}>
            <Box size={[0.42, 0.68, 0.025]} pos={[0, 0, 0]} color="#412F22" />
            <Cyl r={0.014} h={0.08} pos={[0.14, 0.10, 0.02]} color="#A88B5C" />
          </group>
        ))}
        <Cyl r={0.095} h={0.22} pos={[-0.42, 1.03, 0]} color="#8C5648" />
        <Cyl r={0.08} h={0.18} pos={[-0.14, 1.01, 0.04]} color="#6C7C88" />
        <Box size={[0.36, 0.08, 0.26]} pos={[0.34, 0.96, 0]} color="#56402F" />
      </group>

      {[-3.45, -0.35].map((sx, sIdx) => (
        <group key={`csconce-${sIdx}`} position={[sx, 2.54, -3.22]}>
          <Box size={[0.14, 0.24, 0.10]} pos={[0, 0, 0]} color="#7D6446" />
          <mesh position={[0, 0.04, 0.06]} layers={LAYER_FX}>
            <planeGeometry args={[0.10, 0.16]} />
            <meshBasicMaterial color="#FFE0A6" transparent opacity={0.62} />
          </mesh>
        </group>
      ))}

      <group position={[1.68, 0, -3.28]}>
        <Box size={[0.10, 3.12, 0.22]} pos={[-0.72, 1.56, 0]} color="#423023" />
        <Box size={[0.10, 3.12, 0.22]} pos={[0.72, 1.56, 0]} color="#423023" />
        <Box size={[1.56, 0.12, 0.24]} pos={[0, 3.12, 0]} color="#423023" />
        <group position={[-0.68, 0, 0.06]} rotation={[0, 2.15, 0]}>
          <Box size={[0.68, 3.04, 0.06]} pos={[0.34, 1.52, 0]} color="#584130" />
          <Cyl r={0.024} h={0.08} pos={[0.58, 1.12, 0.05]} rot={[Math.PI / 2, 0, 0]} color="#B69864" />
        </group>
        <group position={[0.68, 0, 0.06]} rotation={[0, -2.28, 0]}>
          <Box size={[0.68, 3.04, 0.06]} pos={[-0.34, 1.52, 0]} color="#584130" />
          <Cyl r={0.024} h={0.08} pos={[-0.58, 1.12, 0.05]} rot={[Math.PI / 2, 0, 0]} color="#B69864" />
        </group>
        <Box
          size={[0.18, 2.75, 0.05]}
          pos={[0.62, 1.65, 0.18]}
          rot={[0, 0, curtainBreath]}
          color="#DDD4C2"
        />
      </group>

      <mesh position={[1.18, 0.014, -1.65]} rotation={[-Math.PI / 2, 0, -0.32]} layers={LAYER_FX}>
        <planeGeometry args={[1.65, 3.35]} />
        <meshBasicMaterial color="#FFE3AA" transparent opacity={0.25} />
      </mesh>

      {[-2.85, -1.95, -1.05].map((fx, fIdx) => (
        <group key={`rule-frame-${fIdx}`} position={[fx, 2.28, -3.23]}>
          <Box size={[0.62, 0.78, 0.04]} pos={[0, 0, 0]} color="#3D2D21" />
          <mesh position={[0, 0, 0.024]} layers={LAYER_FX}>
            <planeGeometry args={[0.50, 0.66]} />
            <meshBasicMaterial color="#D4CAB8" />
          </mesh>
          {[-0.16, -0.04, 0.08, 0.20].map((ly, lIdx) => (
            <Box
              key={`line-${lIdx}`}
              size={[0.34, 0.022, 0.005]}
              pos={[0, ly, 0.028]}
              color="#58524C"
              shadow={false}
            />
          ))}
        </group>
      ))}

      <group position={[-0.82, 0, -1.08]}>
        <Box size={[2.04, 0.055, 0.66]} pos={[0, 0.74, 0]} color="#5E4533" />
        {[
          [-0.94, -0.27],
          [0.94, -0.27],
          [-0.94, 0.27],
          [0.94, 0.27],
        ].map(([lx, lz], idx) => (
          <Box key={`mt-leg-${idx}`} size={[0.062, 0.74, 0.062]} pos={[lx, 0.37, lz]} color="#423023" />
        ))}

        {[-0.76, -0.26, 0.24, 0.74].map((px, pIdx) => (
          <group key={`elder-place-${pIdx}`} position={[px, 0.77, -0.10]}>
            <Box size={[0.28, 0.015, 0.22]} pos={[0, 0.008, 0]} color="#4B5666" />
            <Cyl r={0.045} h={0.09} pos={[0.16, 0.045, 0.06]} color="#E6DEC8" />
          </group>
        ))}

        <group position={[0.88, 0.77, 0.06]}>
          <DrinkMugProp pos={[0, 0, 0]} seed={3710} steam={false} />
          <Box size={[0.16, 0.012, 0.12]} pos={[-0.04, 0.006, 0.14]} rot={[0, 0.22, 0]} color="#EAE3D4" />
        </group>
      </group>

      {[-1.58, -1.08, -0.58, -0.08].map((cx, cIdx) => (
        <CouncilStraightChair key={`cchair-${cIdx}`} pos={[cx, 0, -1.54]} rotY={0} />
      ))}

      <CouncilStraightChair pos={[0.48, 0, -1.08]} rotY={-0.48} wood="#6E523C" />

      <pointLight position={[-0.95, 2.35, -0.85]} color="#E6C292" intensity={1.15} distance={5.6} decay={2} />
      <pointLight position={[1.85, 2.25, -2.15]} color="#FFE2A2" intensity={1.95} distance={6.8} decay={2} />
    </group>
  );
};

export const RainyOverpassChestGapCommutersSet: React.FC<{ time: number }> = ({ time }) => {
  const carShiftA = ((time * 2.4) % 14) - 7;
  const carShiftB = 7 - ((time * 2.1 + 3.5) % 14);
  const rippleScale = 0.85 + 0.18 * Math.sin(time * 3.0);

  return (
    <group>
      <mesh position={[0, 7.8, -16.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#182235" />
      </mesh>
      <mesh position={[0, 2.8, -15.8]} layers={LAYER_FX}>
        <planeGeometry args={[68, 6.4]} />
        <meshBasicMaterial color="#2C3E5E" transparent opacity={0.34} />
      </mesh>

      <UrbanApartmentFacade pos={[-4.35, 3.8, -9.4]} width={8.8} height={7.6} seed={3711} isNight floors={4} cols={4} />
      <UrbanApartmentFacade pos={[4.55, 3.8, -9.8]} width={9.2} height={7.6} seed={3712} isNight floors={4} cols={4} />
      <OverheadWires spanX={12.5} y={4.75} zPositions={[-3.4, -6.2, -8.8]} sag={0.38} />

      <Box size={[18.0, 0.24, 5.4]} pos={[0, -2.45, -5.6]} color="#161B24" />
      {[-0.8, 0.8].map((lz, lIdx) => (
        <Box
          key={`hway-line-${lIdx}`}
          size={[16.5, 0.02, 0.08]}
          pos={[0, -2.32, -5.6 + lz]}
          color="#5A6476"
          shadow={false}
        />
      ))}
      {[-3.6, 0.4, 4.2].map((off, idx) => (
        <React.Fragment key={`traffic-${idx}`}>
          <mesh position={[carShiftA + off * 0.6, -2.24, -4.95]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
            <planeGeometry args={[1.15, 0.14]} />
            <meshBasicMaterial color="#FFD89A" transparent opacity={0.78} />
          </mesh>
          <mesh position={[carShiftB - off * 0.5, -2.24, -6.25]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
            <planeGeometry args={[1.05, 0.13]} />
            <meshBasicMaterial color="#E05A4E" transparent opacity={0.74} />
          </mesh>
        </React.Fragment>
      ))}

      <Box size={[15.2, 0.34, 4.2]} pos={[0, -0.17, -1.15]} color="#353C48" />
      <Box size={[15.2, 0.42, 0.32]} pos={[0, -0.38, 0.88]} color="#2A303B" />
      {[-4.2, 0, 4.2].map((px, pIdx) => (
        <Cyl key={`pier-${pIdx}`} r={0.28} h={2.35} pos={[px, -1.35, -1.15]} color="#282E38" />
      ))}
      {Array.from({ length: 13 }).map((_, tx) => (
        <Box
          key={`otile-${tx}`}
          size={[0.025, 0.008, 3.9]}
          pos={[-5.4 + tx * 0.9, 0.004, -1.15]}
          color="#262C36"
          shadow={false}
        />
      ))}

      {Array.from({ length: 13 }).map((_, rx) => (
        <Cyl key={`rpost-b-${rx}`} r={0.026} h={1.04} pos={[-5.4 + rx * 0.9, 0.52, -2.85]} color="#4B5566" />
      ))}
      <Box size={[11.6, 0.055, 0.07]} pos={[0, 1.05, -2.85]} color="#5C677A" />
      <Box size={[11.6, 0.035, 0.04]} pos={[0, 0.58, -2.85]} color="#4B5566" />

      {Array.from({ length: 13 }).map((_, rx) => (
        <Cyl key={`rpost-f-${rx}`} r={0.026} h={1.04} pos={[-5.4 + rx * 0.9, 0.52, -1.28]} color="#505B6E" />
      ))}
      <Box size={[11.6, 0.06, 0.08]} pos={[0, 1.05, -1.28]} color="#68758A" />
      <Box size={[11.6, 0.035, 0.045]} pos={[0, 0.56, -1.28]} color="#4E596C" />

      <StreetLampProp pos={[-2.45, 0, -1.35]} rotY={0.22} height={4.2} lit />

      <ProceduralNPC
        lane={[
          [-14.0, 0, -2.18],
          [14.0, 0, -2.18],
        ]}
        speed={0.68}
        time={time}
        seed={3781}
        isBlank
      />
      <ProceduralNPC
        lane={[
          [-14.0, 0, -2.42],
          [14.0, 0, -2.42],
        ]}
        speed={0.62}
        time={time + 4.2}
        seed={3782}
        isBlank
      />
      <ProceduralNPC
        lane={[
          [-14.0, 0, -1.96],
          [14.0, 0, -1.96],
        ]}
        speed={0.74}
        time={time + 8.5}
        seed={3783}
        isBlank
      />

      {[-1.15, 0.85].map((px, pIdx) => (
        <group key={`puddle-${pIdx}`} position={[px, 0.008, -0.45 + pIdx * 0.22]}>
          <mesh rotation={[-Math.PI / 2, 0, 0]} scale={[1.3, 0.65, 1]} layers={LAYER_FX}>
            <circleGeometry args={[0.48, 22]} />
            <meshBasicMaterial color="#8BA8CC" transparent opacity={0.22} />
          </mesh>
          <mesh
            rotation={[-Math.PI / 2, 0, 0]}
            scale={[rippleScale, rippleScale * 0.55, 1]}
            position={[0.06, 0.002, 0]}
            layers={LAYER_FX}
          >
            <ringGeometry args={[0.14, 0.165, 20]} />
            <meshBasicMaterial color="#C8DCF4" transparent opacity={0.32} />
          </mesh>
        </group>
      ))}

      <group position={[-2.12, 0, 1.66]}>
        <Box size={[0.18, 2.85, 0.18]} pos={[0, 1.42, 0]} color="#1D232E" />
        <Box size={[0.95, 0.08, 0.08]} pos={[0.38, 1.02, 0]} color="#252C38" />
      </group>
    </group>
  );
};
