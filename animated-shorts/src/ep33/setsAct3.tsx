// EP33 Act III — Auteur Flagship v2.11 (>= 600 Lines of Substantive 3D World-Building)
// Shots 13, 14, 15, 16, 17, 18: Leaving the Midnight Basket Behind & Cultivating Inner Wholeness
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
  DrinkMugProp,
  OverheadWires,
  PainterlyTree,
  ParkBenchProp,
  ProceduralNPC,
  RoomTrim,
  StreetLampProp,
  StuffedBookshelf,
  UrbanApartmentFacade,
} from "../engine/ling/decor3d";
import { OrganicStickman3D } from "../engine/ling/OrganicStickman3D";
import { FACES } from "../engine/ling/faceRig";
import { POSES } from "../engine/ling/poseRig";

export const crispExitConvenienceLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#212D44",
  fogNear: 6.5,
  fogFar: 28,
  sun: { pos: [-2.4, 5.2, 2.8], color: "#F2CA8E", intensity: 1.18, shadow: 14 },
  hemi: { sky: "#5C769E", ground: "#283040", intensity: 0.66 },
  exposure: 0.96,
  bloom: 0.52,
  aperture: 0.38,
};

export const warmSoupKitchenLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#342A26",
  fogNear: 6.0,
  fogFar: 24,
  sun: { pos: [2.0, 4.6, 2.8], color: "#F8CE92", intensity: 1.28, shadow: 12 },
  hemi: { sky: "#A8907C", ground: "#3A2E28", intensity: 0.68 },
  exposure: 0.97,
  bloom: 0.50,
  aperture: 0.38,
};

export const fridayReadingLampLook: Look = {
  ...nostalgicDuskLook,
  fog: "#322B30",
  fogNear: 5.8,
  fogFar: 24,
  sun: { pos: [-2.2, 4.5, 2.6], color: "#F6CA8E", intensity: 1.24, shadow: 11 },
  hemi: { sky: "#9E8A82", ground: "#342B28", intensity: 0.66 },
  exposure: 0.96,
  bloom: 0.48,
  aperture: 0.40,
};

export const morningRiversideWalkLook: Look = {
  ...melancholyAlleyLook,
  fog: "#D8C4A4",
  fogNear: 7.5,
  fogFar: 32,
  sun: { pos: [3.2, 6.4, -4.8], color: "#FFE0AC", intensity: 1.62, shadow: 16 },
  hemi: { sky: "#E4D2B8", ground: "#586472", intensity: 0.78 },
  exposure: 0.98,
  bloom: 0.50,
  aperture: 0.36,
};

export const sunlitBakeryBreadLook: Look = {
  ...melancholyAlleyLook,
  fog: "#DEC8A6",
  fogNear: 7.0,
  fogFar: 30,
  sun: { pos: [-2.8, 6.2, 3.4], color: "#FFDC9E", intensity: 1.56, shadow: 15 },
  hemi: { sky: "#E6D2B4", ground: "#5E564E", intensity: 0.78 },
  exposure: 0.98,
  bloom: 0.48,
  aperture: 0.38,
};

export const sunlitCrossroadsDeclineLook: Look = {
  ...melancholyAlleyLook,
  fog: "#DBC6A6",
  fogNear: 7.2,
  fogFar: 31,
  sun: { pos: [2.6, 6.5, 3.2], color: "#FFDEAA", intensity: 1.58, shadow: 15 },
  hemi: { sky: "#E4D0B4", ground: "#565B64", intensity: 0.78 },
  exposure: 0.98,
  bloom: 0.48,
  aperture: 0.36,
};

export const ConvenienceStoreSettingDownBasketExitSet: React.FC<{ time: number }> = ({ time }) => {
  return (
    <group>
      <Box size={[10.4, 0.14, 4.2]} pos={[0, -0.05, 0.45]} color="#CFC7B8" />
      {Array.from({ length: 11 }).map((_, idx) => (
        <Box
          key={`in-tile-${idx}`}
          size={[0.02, 0.01, 4.0]}
          pos={[-4.0 + idx * 0.8, 0.024, 0.45]}
          color="#ADA494"
          shadow={false}
        />
      ))}

      <Box size={[18.0, 0.18, 8.6]} pos={[0, -0.09, -5.85]} color="#363D4A" />
      <Box size={[18.0, 0.14, 0.22]} pos={[0, -0.02, -3.15]} color="#555E6E" />
      <UrbanApartmentFacade pos={[-3.8, 3.9, -7.8]} width={9.6} height={7.8} floors={3} cols={4} isNight seed={3341} />
      <UrbanApartmentFacade pos={[4.4, 3.9, -8.2]} width={9.6} height={7.8} floors={3} cols={4} isNight seed={3342} />
      <PainterlyTree pos={[2.85, 0, -5.25]} mood="night" scale={1.12} seed={3343} time={time} />
      <StreetLampProp pos={[-2.65, 0, -3.65]} height={4.3} lit />
      <OverheadWires spanX={12.0} y={4.75} zPositions={[-3.8, -6.4]} sag={0.38} />

      <Box size={[10.4, 0.18, 4.2]} pos={[0, 3.28, 0.45]} color="#3F4654" />
      {[-2.2, 2.2].map((lx, lIdx) => (
        <group key={`exit-tube-${lIdx}`} position={[lx, 3.16, 0.25]}>
          <Box size={[1.48, 0.05, 0.22]} pos={[0, 0.02, 0]} color="#8A929E" />
          <mesh position={[0, -0.015, 0]} rotation={[Math.PI / 2, 0, 0]} layers={LAYER_FX}>
            <planeGeometry args={[1.38, 0.14]} />
            <meshBasicMaterial color="#FFF2D6" transparent opacity={0.86} />
          </mesh>
        </group>
      ))}

      <group position={[0, 0, -1.62]}>
        <Box size={[3.15, 2.95, 0.10]} pos={[-3.05, 1.48, 0]} color="#343C4A" />
        <mesh position={[-3.05, 1.50, 0.06]} layers={LAYER_FX}>
          <planeGeometry args={[2.82, 2.52]} />
          <meshBasicMaterial color="#9EBAD8" transparent opacity={0.18} />
        </mesh>
        <Box size={[3.15, 2.95, 0.10]} pos={[3.05, 1.48, 0]} color="#343C4A" />
        <mesh position={[3.05, 1.50, 0.06]} layers={LAYER_FX}>
          <planeGeometry args={[2.82, 2.52]} />
          <meshBasicMaterial color="#9EBAD8" transparent opacity={0.18} />
        </mesh>
        <Box size={[0.10, 2.98, 0.14]} pos={[-1.42, 1.49, 0]} color="#4B5566" />
        <Box size={[0.10, 2.98, 0.14]} pos={[1.42, 1.49, 0]} color="#4B5566" />
        <Box size={[10.4, 0.36, 0.22]} pos={[0, 3.08, 0]} color="#2E3644" />
        <Box size={[1.38, 0.025, 0.82]} pos={[0, 0.028, 0.35]} color="#444B58" shadow={false} />
      </group>

      <group position={[-2.65, 0, -0.35]}>
        <Box size={[1.48, 0.94, 0.68]} pos={[0, 0.47, 0]} color="#5C4A3C" />
        <Box size={[1.54, 0.06, 0.74]} pos={[0, 0.96, 0]} color="#D6CEC0" />
        <Box size={[0.36, 0.28, 0.14]} pos={[0.32, 1.14, 0.06]} rot={[0, 0.28, 0]} color="#282E38" />
        <ProceduralNPC pos={[-0.08, 0, -0.56]} rotY={0.35} seed={3344} mode="stand" time={time} />
      </group>

      <group position={[-1.08, 0, -0.58]}>
        <Box size={[0.56, 0.38, 0.46]} pos={[0, 0.19, 0]} color="#4A5260" />
        {[0, 1, 2].map((bIdx) => (
          <Box
            key={`nested-basket-${bIdx}`}
            size={[0.48, 0.14, 0.38]}
            pos={[0, 0.44 + bIdx * 0.07, 0]}
            color="#B8664E"
          />
        ))}
        <group position={[0, 0.68, 0]}>
          <Box size={[0.50, 0.20, 0.40]} pos={[0, 0, 0]} color="#C46B52" />
          <Box size={[0.18, 0.16, 0.14]} pos={[-0.12, 0.14, -0.06]} rot={[0.14, 0.24, -0.12]} color="#C89E54" />
          <Box size={[0.16, 0.15, 0.14]} pos={[0.12, 0.14, 0.04]} rot={[-0.12, -0.22, 0.16]} color="#5C7A96" />
          <Cyl r={0.065} h={0.16} pos={[0.02, 0.15, -0.08]} color="#7A8C68" />
          <Cyl r={0.045} h={0.14} pos={[-0.10, 0.15, 0.09]} color="#B65B4E" />
        </group>
      </group>

      <group position={[2.25, 0, -0.45]} rotation={[0, -0.22, 0]}>
        <Box size={[0.84, 1.58, 1.24]} pos={[0, 0.79, 0]} color="#4B525E" />
        {[0.28, 0.68, 1.08, 1.44].map((sy, sIdx) => (
          <group key={`ex-shelf-${sIdx}`} position={[0, sy, 0]}>
            <Box size={[0.88, 0.03, 1.20]} pos={[0, 0, 0]} color="#CFC8BA" />
            {Array.from({ length: 4 }).map((_, pIdx) => (
              <Box
                key={`ex-pkg-${pIdx}`}
                size={[0.16, 0.20, 0.18]}
                pos={[-0.24, 0.115, -0.42 + pIdx * 0.28]}
                color={(pIdx + sIdx) % 2 === 0 ? "#C89B58" : "#5D7892"}
              />
            ))}
          </group>
        ))}
      </group>

      <pointLight position={[-0.85, 2.55, -0.15]} color="#FFE2AA" intensity={1.45} distance={6.2} decay={2} />
      <pointLight position={[0.25, 2.65, -3.25]} color="#9EC2EE" intensity={1.18} distance={7.4} decay={2} />

      <group position={[2.06, 0, 1.66]}>
        <Box size={[0.78, 1.18, 0.36]} pos={[0, 0.59, 0]} color="#353C48" />
        {[0.36, 0.72, 1.04].map((my, mIdx) => (
          <Box key={`mag-tier-${mIdx}`} size={[0.72, 0.18, 0.04]} pos={[0, my, 0.18]} rot={[-0.22, 0, 0]} color="#8C7E6C" />
        ))}
      </group>
    </group>
  );
};

export const WarmKitchenCookingWholesomeSoupSet: React.FC<{ time: number }> = ({ time }) => {
  return (
    <group>
      <Box size={[8.2, 0.16, 6.8]} pos={[0, -0.08, -1.0]} color="#5C4636" />
      {Array.from({ length: 10 }).map((_, idx) => (
        <Box
          key={`wkplank-${idx}`}
          size={[0.02, 0.01, 6.5]}
          pos={[-3.6 + idx * 0.8, 0.004, -1.0]}
          color="#423125"
          shadow={false}
        />
      ))}
      <Box size={[2.35, 0.02, 0.76]} pos={[0.05, 0.012, -1.18]} color="#8C6E54" shadow={false} />
      <Box size={[8.2, 4.1, 0.18]} pos={[0, 2.02, -3.28]} color="#7D6F62" />
      <Box size={[0.18, 4.1, 6.8]} pos={[-3.45, 2.02, -1.0]} color="#6E6155" />
      <Box size={[0.18, 4.1, 6.8]} pos={[3.45, 2.02, -1.0]} color="#685C50" />
      <RoomTrim w={7.8} d={6.5} h={4.0} backZ={-3.28} leftX={-3.45} color="#4A382B" />

      <DetailedCityWindow
        pos={[2.05, 2.16, -3.12]}
        w={1.95}
        h={1.68}
        isNight
        skyColor="#263652"
        curtainColor="#7A6858"
        sunMoonX={0.62}
        sunMoonY={0.52}
      />

      <group position={[-0.38, 0, -2.02]}>
        <Box size={[3.85, 0.92, 0.76]} pos={[0, 0.46, 0]} color="#624B39" />
        <Box size={[3.94, 0.06, 0.82]} pos={[0, 0.94, 0.02]} color="#D6CBB8" />
        {[-1.42, -0.48, 0.48, 1.42].map((cx, cIdx) => (
          <group key={`wcab-${cIdx}`} position={[cx, 0.45, 0.39]}>
            <Box size={[0.84, 0.76, 0.03]} pos={[0, 0, 0]} color="#705642" />
            <Cyl r={0.016} h={0.12} pos={[0.30, 0.16, 0.03]} color="#B89B6A" />
          </group>
        ))}

        <Box size={[3.85, 0.88, 0.04]} pos={[0, 1.41, -0.36]} color="#9E9384" />
        <Cyl r={0.014} h={1.85} pos={[0.15, 1.72, -0.31]} rot={[0, 0, Math.PI / 2]} color="#4B3B2E" />
        {[-0.45, -0.05, 0.35, 0.75].map((ux, uIdx) => (
          <group key={`utensil-${uIdx}`} position={[ux, 1.56, -0.29]}>
            <Cyl r={0.010} h={0.26} pos={[0, 0, 0]} color="#7D5C42" />
            <Cyl r={0.055} h={0.02} pos={[0, -0.14, 0]} rot={[Math.PI / 2, 0, 0]} color={uIdx % 2 === 0 ? "#B87E52" : "#6E7680"} />
          </group>
        ))}

        <Box size={[0.82, 0.04, 0.54]} pos={[-0.38, 0.99, 0.04]} color="#2A2E35" />
        <mesh position={[-0.38, 1.015, 0.04]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
          <circleGeometry args={[0.16, 20]} />
          <meshBasicMaterial color="#FFAE58" transparent opacity={0.76} />
        </mesh>
        <Cyl r={0.22} r2={0.19} h={0.24} pos={[-0.38, 1.14, 0.04]} color="#B8644C" />
        <Cyl r={0.19} h={0.03} pos={[-0.38, 1.25, 0.04]} color="#E6B86A" />
        <Cyl r={0.016} h={0.32} pos={[-0.26, 1.34, 0.06]} rot={[0.25, 0, -0.48]} color="#8C6848" />

        {[0, 1, 2].map((sIdx) => {
          const p = (time * 0.42 + sIdx * 0.33) % 1;
          return (
            <mesh
              key={`soup-steam-${sIdx}`}
              position={[-0.38 + Math.sin(p * 5 + sIdx) * 0.05, 1.32 + p * 0.42, 0.04]}
              layers={LAYER_FX}
            >
              <sphereGeometry args={[0.035 + p * 0.035, 10, 8]} />
              <meshBasicMaterial color="#FFFDF6" transparent opacity={(1 - p) * 0.34} />
            </mesh>
          );
        })}

        <Box size={[0.52, 0.03, 0.36]} pos={[0.48, 0.985, 0.06]} color="#B89468" />
        {[-0.12, -0.05, 0.02].map((vx, vIdx) => (
          <Cyl key={`carrot-${vIdx}`} r={0.028} h={0.018} pos={[0.38 + vx, 1.01, 0.08]} color="#D87848" />
        ))}
        {[0.08, 0.15, 0.22].map((gx, gIdx) => (
          <Box key={`greens-${gIdx}`} size={[0.05, 0.025, 0.14]} pos={[0.46 + gx, 1.012, 0.04]} rot={[0, 0.18, 0]} color="#5E8458" />
        ))}
        <Box size={[0.24, 0.012, 0.04]} pos={[0.58, 1.01, 0.16]} rot={[0, -0.35, 0]} color="#8E96A0" />

        <Cyl r={0.11} h={0.08} pos={[1.16, 1.01, -0.06]} color="#EAE2D2" />
        <Cyl r={0.11} h={0.08} pos={[1.16, 1.08, -0.06]} color="#E2D9C8" />
        {[-1.38, -1.20, -1.02].map((jx, jIdx) => (
          <Cyl key={`sjar-${jIdx}`} r={0.048} h={0.14} pos={[jx, 1.04, -0.14]} color={jIdx === 1 ? "#C88E56" : "#CFC6B4"} />
        ))}
        <Box size={[1.12, 0.40, 0.50]} pos={[-0.38, 2.28, -0.12]} color="#686E78" />
      </group>

      <Cyl r={0.012} h={1.12} pos={[-0.25, 2.94, -1.35]} color="#322B26" />
      <Cyl r={0.25} h={0.16} pos={[-0.25, 2.38, -1.35]} color="#C89658" />
      <mesh position={[-0.25, 2.29, -1.35]} rotation={[Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <circleGeometry args={[0.20, 18]} />
        <meshBasicMaterial color="#FFE6B4" />
      </mesh>
      <pointLight position={[-0.25, 2.15, -1.15]} color="#FFD494" intensity={1.85} distance={6.2} decay={2} />

      <group position={[-2.06, 0, 1.66]}>
        <Box size={[0.88, 2.35, 0.42]} pos={[0, 1.18, 0]} color="#423226" />
        {[0.55, 1.15, 1.75].map((sy, sIdx) => (
          <group key={`pantry-${sIdx}`} position={[0, sy, 0]}>
            <Box size={[0.82, 0.04, 0.38]} pos={[0, 0, 0]} color="#544030" />
            <Cyl r={0.07} h={0.18} pos={[0.18, 0.11, 0.04]} color="#B89B72" />
          </group>
        ))}
      </group>
    </group>
  );
};

export const QuietFridayArmchairReadingLampSet: React.FC<{ time: number }> = ({ time }) => {
  const discSpin = time * 1.4;

  return (
    <group>
      <Box size={[8.4, 0.16, 7.0]} pos={[0, -0.08, -1.0]} color="#4E3B2E" />
      {Array.from({ length: 10 }).map((_, idx) => (
        <Box
          key={`rplank-${idx}`}
          size={[0.02, 0.01, 6.6]}
          pos={[-3.6 + idx * 0.8, 0.004, -1.0]}
          color="#382A20"
          shadow={false}
        />
      ))}
      <mesh position={[0.18, 0.012, -0.78]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.55, 1.12, 1]} layers={LAYER_FX}>
        <circleGeometry args={[0.92, 26]} />
        <meshBasicMaterial color="#7D6856" />
      </mesh>

      <Box size={[8.4, 4.1, 0.18]} pos={[0, 2.02, -3.35]} color="#5E534A" />
      <Box size={[0.18, 4.1, 7.0]} pos={[-3.55, 2.02, -1.0]} color="#524840" />
      <Box size={[0.18, 4.1, 7.0]} pos={[3.55, 2.02, -1.0]} color="#4E453D" />
      <RoomTrim w={8.0} d={6.7} h={4.0} backZ={-3.35} leftX={-3.55} color="#3C2D22" />

      <DetailedCityWindow
        pos={[1.85, 2.16, -3.18]}
        w={2.25}
        h={1.88}
        isNight
        skyColor="#263652"
        curtainColor="#6E5E54"
        sunMoonX={0.76}
        sunMoonY={0.58}
      />
      <StuffedBookshelf pos={[-2.45, 0, -2.92]} w={1.22} h={2.12} />
      <StuffedBookshelf pos={[-1.12, 0, -2.92]} w={1.18} h={2.12} />

      <group position={[0.25, 2.38, -3.22]}>
        <Box size={[0.64, 0.48, 0.04]} pos={[0, 0, 0]} color="#4B392C" />
        <mesh position={[0, 0, 0.024]} layers={LAYER_FX}>
          <planeGeometry args={[0.54, 0.38]} />
          <meshBasicMaterial color="#C8BA9E" />
        </mesh>
        <mesh position={[-0.08, -0.04, 0.028]} layers={LAYER_FX}>
          <circleGeometry args={[0.09, 16]} />
          <meshBasicMaterial color="#6A7E66" />
        </mesh>
      </group>

      <group position={[2.35, 0, -1.45]} rotation={[0, -Math.PI / 2, 0]}>
        <Box size={[1.38, 0.72, 0.46]} pos={[0, 0.36, 0]} color="#5C4534" />
        <Box size={[0.48, 0.08, 0.38]} pos={[-0.28, 0.76, 0]} color="#3A2E26" />
        <Cyl r={0.14} h={0.015} pos={[-0.30, 0.81, 0]} rot={[0, discSpin, 0]} color="#1E2026" />
        {Array.from({ length: 8 }).map((_, vIdx) => (
          <Box
            key={`vinyl-${vIdx}`}
            size={[0.02, 0.32, 0.32]}
            pos={[0.24 + vIdx * 0.032, 0.88, 0]}
            rot={[0, 0, vIdx === 7 ? -0.18 : 0]}
            color={vIdx % 2 === 0 ? "#8E5E4B" : "#566C80"}
          />
        ))}
      </group>

      <group position={[0.29, 0, -0.90]} rotation={[0, -0.28, 0]}>
        <Box size={[0.88, 0.26, 0.66]} pos={[0, 0.24, 0]} color="#685240" />
        <Box size={[0.76, 0.12, 0.60]} pos={[0, 0.42, 0.02]} color="#8C6E54" />
        <Box size={[0.78, 0.62, 0.15]} pos={[0, 0.74, -0.26]} rot={[-0.14, 0, 0]} color="#7D624B" />
        <Box size={[0.14, 0.42, 0.64]} pos={[-0.41, 0.52, 0]} color="#6E5642" />
        <Box size={[0.14, 0.42, 0.64]} pos={[0.41, 0.52, 0]} color="#6E5642" />
        {[
          [-0.36, -0.26],
          [0.36, -0.26],
          [-0.36, 0.26],
          [0.36, 0.26],
        ].map(([lx, lz], idx) => (
          <Cyl key={`chair-leg-${idx}`} r={0.028} h={0.16} pos={[lx, 0.08, lz]} color="#423124" />
        ))}
      </group>

      <group position={[-0.58, 0, -0.66]}>
        <Cyl r={0.28} h={0.04} pos={[0, 0.56, 0]} color="#684E3A" />
        <Cyl r={0.035} h={0.56} pos={[0, 0.28, 0]} color="#4A3728" />
        <Cyl r={0.18} h={0.03} pos={[0, 0.015, 0]} color="#4A3728" />
        <DrinkMugProp pos={[0.04, 0.58, 0.04]} seed={3345} steam time={time} />
        <Box size={[0.16, 0.035, 0.08]} pos={[-0.10, 0.595, -0.06]} rot={[0, 0.34, 0]} color="#4E5C6C" />
      </group>

      <group position={[0.98, 0, -1.16]}>
        <Cyl r={0.18} h={0.04} pos={[0, 0.02, 0]} color="#8E744E" />
        <Cyl r={0.020} h={2.26} pos={[0, 1.13, 0]} color="#9E8258" />
        <Box size={[0.42, 0.03, 0.03]} pos={[-0.18, 2.26, 0]} color="#9E8258" />
        <Cyl r={0.22} r2={0.12} h={0.24} pos={[-0.34, 2.22, 0]} color="#DFC496" />
        <pointLight position={[-0.34, 2.04, 0.16]} color="#FFD698" intensity={1.78} distance={5.8} decay={2} />
      </group>

      <group position={[-2.08, 0, 1.68]}>
        <Box size={[0.78, 2.45, 0.38]} pos={[0, 1.22, 0]} color="#3A2C22" />
        {[0.5, 1.1, 1.7].map((sy, sIdx) => (
          <Box key={`fg-bk-${sIdx}`} size={[0.68, 0.24, 0.28]} pos={[0.04, sy, 0.04]} color="#5C4838" />
        ))}
      </group>
    </group>
  );
};

export const MorningRiversideJogSteadyBreathSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const shimmer = 0.24 + 0.06 * Math.sin(time * 2.5);

  return (
    <group>
      <Box size={[22.0, 0.24, 4.4]} pos={[0, -0.12, -0.45]} color="#7D766C" />
      {Array.from({ length: 15 }).map((_, idx) => (
        <Box
          key={`prom-seam-${idx}`}
          size={[0.03, 0.012, 4.2]}
          pos={[-6.3 + idx * 0.9, 0.005, -0.45]}
          color="#625B52"
          shadow={false}
        />
      ))}
      <Box size={[22.0, 0.14, 1.35]} pos={[0, 0.04, -2.12]} color="#5E7354" />
      <Box size={[22.0, 0.16, 0.18]} pos={[0, 0.06, -1.42]} color="#8C857A" />

      <mesh position={[0, -0.88, -6.2]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <planeGeometry args={[28.0, 10.0]} />
        <meshBasicMaterial color="#6D8CA6" />
      </mesh>
      {[-3.6, -0.8, 2.2, 4.6].map((sx, sIdx) => (
        <mesh
          key={`sun-glint-${sIdx}`}
          position={[sx, -0.85, -4.8 - (sIdx % 2) * 1.2]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={[1.85, 0.42, 1]}
          layers={LAYER_FX}
        >
          <circleGeometry args={[0.58, 20]} />
          <meshBasicMaterial color="#FFE6B4" transparent opacity={shimmer} />
        </mesh>
      ))}

      <UrbanApartmentFacade pos={[-4.6, 3.4, -10.2]} width={10.5} height={7.8} floors={3} cols={5} isNight={false} seed={3346} />
      <UrbanApartmentFacade pos={[5.2, 3.4, -10.6]} width={10.5} height={7.8} floors={3} cols={5} isNight={false} seed={3347} />

      <group position={[0, 0, -2.72]}>
        <Box size={[22.0, 0.22, 0.28]} pos={[0, 0.11, 0]} color="#8E867A" />
        <Box size={[22.0, 0.09, 0.24]} pos={[0, 0.94, 0]} color="#9A9286" />
        {Array.from({ length: 27 }).map((_, bIdx) => (
          <Cyl
            key={`river-bal-${bIdx}`}
            r={0.042}
            r2={0.032}
            h={0.72}
            pos={[-6.5 + bIdx * 0.5, 0.56, 0]}
            color="#857D72"
          />
        ))}
      </group>

      {[-4.8, -1.6, 1.8, 5.0].map((tx, tIdx) => (
        <PainterlyTree
          key={`prom-tree-${tIdx}`}
          pos={[tx, 0.08, -2.18]}
          mood="sunny"
          scale={1.08 + (tIdx % 2) * 0.10}
          seed={3348 + tIdx}
          time={time}
        />
      ))}

      <ParkBenchProp pos={[-2.55, 0, -1.65]} seed={3352} />
      <StreetLampProp pos={[3.25, 0, -1.72]} height={4.2} lit={false} />

      <group position={[1.15, 0, -1.68]}>
        <Box size={[0.16, 0.72, 0.16]} pos={[0, 0.36, 0]} color="#6E5640" />
        <Box size={[0.18, 0.06, 0.18]} pos={[0, 0.74, 0]} color="#8C7458" />
      </group>

      <ProceduralNPC
        lane={[[14.5, 0, -1.15], [-14.5, 0, -1.15]]}
        speed={0.95}
        time={time + u * 1.6}
        seed={3353}
      />

      <group position={[2.12, 0, 1.68]}>
        <Cyl r={0.10} h={0.88} pos={[0, 0.44, 0]} color="#4A5058" />
        <mesh position={[0, 0.92, 0]}>
          <sphereGeometry args={[0.11, 12, 10]} />
          <meshStandardMaterial color="#4A5058" roughness={0.92} />
        </mesh>
      </group>
    </group>
  );
};

export const MorningBakeryChoosingFreshBreadSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  return (
    <group>
      <Box size={[15.0, 0.22, 7.6]} pos={[0, -0.11, -0.8]} color="#7A7268" />
      {Array.from({ length: 12 }).map((_, idx) => (
        <Box
          key={`bstone-${idx}`}
          size={[0.03, 0.012, 7.2]}
          pos={[-4.95 + idx * 0.9, 0.005, -0.8]}
          color="#5E574E"
          shadow={false}
        />
      ))}

      <UrbanApartmentFacade pos={[4.65, 3.85, -3.85]} width={8.4} height={7.6} floors={3} cols={4} isNight={false} seed={3354} />
      <PainterlyTree pos={[3.65, 0, -2.35]} mood="sunny" scale={1.12} seed={3355} time={time} />
      <OverheadWires spanX={11.0} y={4.65} zPositions={[-1.8, -4.2]} sag={0.36} />

      <group position={[-0.65, 0, -2.05]}>
        <Box size={[5.45, 3.45, 1.45]} pos={[0, 1.72, -0.45]} color="#C8B69C" />
        <Box size={[5.55, 0.92, 0.08]} pos={[0, 0.46, 0.29]} color="#6A523E" />

        {Array.from({ length: 9 }).map((_, sIdx) => (
          <Box
            key={`awning-stripe-${sIdx}`}
            size={[0.58, 0.08, 1.28]}
            pos={[-2.32 + sIdx * 0.58, 2.76, 0.72]}
            rot={[0.26, 0, 0]}
            color={sIdx % 2 === 0 ? "#A65A48" : "#E4D8C4"}
          />
        ))}

        <Box size={[2.85, 0.92, 0.68]} pos={[-0.45, 0.46, 0.52]} color="#6E543E" />
        <Box size={[2.95, 0.06, 0.76]} pos={[-0.45, 0.94, 0.54]} color="#BFA888" />
        <ProceduralNPC pos={[-0.55, 0, 0.02]} rotY={0.14} seed={3356} mode="stand" time={time} />

        {[0.0, 0.34].map((ry, rIdx) => (
          <group key={`bread-rack-${rIdx}`} position={[-0.45, 1.02 + ry, 0.54]}>
            <Box size={[2.45, 0.03, 0.48]} pos={[0, 0, 0]} color="#8C6E4E" />
            {[-0.92, -0.52, -0.12, 0.28, 0.68].map((bx, bIdx) => (
              <Box
                key={`loaf-${rIdx}-${bIdx}`}
                size={[0.26, 0.13, 0.18]}
                pos={[bx, 0.08, 0.02]}
                rot={[0, ((bIdx + rIdx) % 3 - 1) * 0.12, 0]}
                color={(bIdx + rIdx) % 2 === 0 ? "#C88E4B" : "#B87C3E"}
              />
            ))}
          </group>
        ))}

        {[-0.12, 0.0, 0.12].map((gx, gIdx) => (
          <Cyl
            key={`baguette-${gIdx}`}
            r={0.042}
            h={0.52}
            pos={[0.74 + gx, 1.22, 0.54]}
            rot={[0.24, 0, -0.18 + gIdx * 0.12]}
            color="#CE9652"
          />
        ))}

        <group position={[1.68, 0, 0.68]}>
          <Box size={[1.18, 0.58, 0.68]} pos={[0, 0.29, 0]} color="#785C44" />
          {[-0.32, 0.32].map((wx, wIdx) => (
            <group key={`fruit-crate-${wIdx}`} position={[wx, 0.66, 0]}>
              <Box size={[0.48, 0.16, 0.48]} pos={[0, 0, 0]} color="#9E7E58" />
              {Array.from({ length: 6 }).map((_, fIdx) => (
                <mesh
                  key={`fruit-${wIdx}-${fIdx}`}
                  position={[-0.12 + (fIdx % 3) * 0.12, 0.10, -0.08 + Math.floor(fIdx / 3) * 0.16]}
                  castShadow
                >
                  <sphereGeometry args={[0.055, 10, 8]} />
                  <meshStandardMaterial color={wIdx === 0 ? "#B85648" : "#D48E48"} roughness={0.9} />
                </mesh>
              ))}
            </group>
          ))}
        </group>

        <pointLight position={[-0.35, 2.35, 0.85]} color="#FFE2AE" intensity={1.38} distance={5.8} decay={2} />
      </group>

      <ProceduralNPC
        lane={[[-14.5, 0, -0.35], [14.5, 0, -0.35]]}
        speed={0.78}
        time={time + u * 1.4}
        seed={3357}
      />

      <group position={[-2.08, 0, 1.68]} rotation={[0, 0.35, 0]}>
        <Cyl r={0.32} h={0.04} pos={[0, 0.34, 0]} rot={[Math.PI / 2, 0, 0]} color="#2E323A" />
        <Cyl r={0.02} h={0.62} pos={[0.18, 0.58, 0]} rot={[0, 0, 0.24]} color="#54685E" />
        <Box size={[0.26, 0.22, 0.28]} pos={[0.26, 0.78, 0]} color="#8C6E4E" />
      </group>
    </group>
  );
};

export const SunlitCrossroadsPoliteDeclineSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  return (
    <group>
      <Box size={[18.0, 0.24, 7.4]} pos={[0, -0.12, 1.9]} color="#3F444E" />
      <Box size={[18.0, 0.18, 6.2]} pos={[0, 0.05, -1.6]} color="#857D72" />
      <Box size={[18.0, 0.16, 0.22]} pos={[0, 0.06, 1.38]} color="#9E968A" />

      {Array.from({ length: 7 }).map((_, zIdx) => (
        <Box
          key={`zebra-${zIdx}`}
          size={[1.85, 0.012, 0.36]}
          pos={[-2.85, 0.008, 1.85 + zIdx * 0.62]}
          color="#DED8CA"
          shadow={false}
        />
      ))}

      <UrbanApartmentFacade pos={[-4.2, 3.9, -4.45]} width={9.2} height={7.8} floors={3} cols={4} isNight={false} seed={3358} />
      <UrbanApartmentFacade pos={[4.6, 3.9, -4.65]} width={9.2} height={7.8} floors={3} cols={4} isNight={false} seed={3359} />
      <PainterlyTree pos={[0.45, 0.14, -3.45]} mood="sunny" scale={1.18} seed={3360} time={time} />
      <PainterlyTree pos={[-4.85, 0.14, -2.95]} mood="sunny" scale={1.04} seed={3363} time={time} />
      <OverheadWires spanX={12.4} y={4.75} zPositions={[-2.2, -4.5]} sag={0.38} />

      <group position={[2.85, 0.14, -2.35]}>
        <Box size={[2.25, 0.08, 1.15]} pos={[0, 2.58, 0.35]} rot={[0.22, 0, 0]} color="#5A7260" />
        <Cyl r={0.38} h={0.04} pos={[-0.35, 0.72, 0.48]} color="#CFC6B6" />
        <Cyl r={0.04} h={0.72} pos={[-0.35, 0.36, 0.48]} color="#353A42" />
        <ProceduralNPC pos={[-0.82, 0.10, 0.48]} rotY={Math.PI / 2} seed={3364} mode="sit" time={time} />
      </group>

      <group position={[-1.95, 0.14, 0.95]}>
        <Cyl r={0.055} h={3.55} pos={[0, 1.77, 0]} color="#343B46" />
        <Box size={[0.24, 0.58, 0.22]} pos={[0.14, 2.95, 0]} color="#252A32" />
        <mesh position={[0.14, 2.80, 0.116]} layers={LAYER_FX}>
          <circleGeometry args={[0.055, 14]} />
          <meshBasicMaterial color="#78C68E" />
        </mesh>
      </group>

      <group position={[-0.62, 0.14, -0.78]}>
        <OrganicStickman3D
          pos={[0, 0, 0]}
          rotY={1.24}
          headColor="#DFD6C8"
          hat="cap"
          face={FACES.awkwardSweat}
          pose={POSES.holdStringRight}
          time={time}
          blinkSeed={3365}
        />
        <Box size={[0.22, 0.16, 0.18]} pos={[0.34, 0.72, 0.14]} rot={[0.12, 0.42, -0.14]} color="#B8564A" />
        <Box size={[0.23, 0.03, 0.19]} pos={[0.34, 0.80, 0.14]} rot={[0.12, 0.42, -0.14]} color="#DFBA74" />
      </group>

      <ProceduralNPC
        lane={[[14.5, 0.14, -2.05], [-14.5, 0.14, -2.05]]}
        speed={0.82}
        time={time + u * 1.5}
        seed={3366}
      />

      <group position={[2.14, 0.14, 1.66]}>
        <Cyl r={0.09} h={0.86} pos={[0, 0.43, 0]} color="#484E58" />
        <Box size={[0.20, 0.05, 0.20]} pos={[0, 0.025, 0]} color="#353A42" />
      </group>
    </group>
  );
};
