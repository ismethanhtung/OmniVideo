// EP34 Act III — Auteur Flagship v2.12 (>= 600 Lines of Substantive 3D World-Building & Zero Furniture Clipping)
// Topic: "Khép bớt những cánh cửa thừa & Cam kết trọn vẹn (Satisficing & Wholehearted Presence)"
// Shots 13, 14, 15, 16, 17, 18
import React from "react";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look } from "../engine/Stage";
import {
  lonelyNightRoomLook,
  melancholyAlleyLook,
  mutedOfficeLook,
  nostalgicDuskLook,
} from "../engine/ling/moods";
import {
  DetailedCityWindow,
  DrinkMugProp,
  LivedInBed,
  OverheadWires,
  PainterlyTree,
  RoomTrim,
  StuffedBookshelf,
  UrbanApartmentFacade,
} from "../engine/ling/decor3d";

export const midnightSubwaySingleTrackLook: Look = {
  ...mutedOfficeLook,
  fog: "#1F2734",
  fogNear: 6.4,
  fogFar: 26,
  sun: { pos: [-2.8, 5.2, 2.4], color: "#C6D8EE", intensity: 0.96, shadow: 13 },
  hemi: { sky: "#64768E", ground: "#262B34", intensity: 0.58 },
  exposure: 0.94,
  bloom: 0.50,
  aperture: 0.38,
};

export const secondhandBookshopReadingLook: Look = {
  ...nostalgicDuskLook,
  fog: "#292320",
  fogNear: 5.8,
  fogFar: 23,
  sun: { pos: [2.2, 4.6, 2.4], color: "#EAC28A", intensity: 1.08, shadow: 11 },
  hemi: { sky: "#86786A", ground: "#30261F", intensity: 0.60 },
  exposure: 0.95,
  bloom: 0.48,
  aperture: 0.42,
};

export const duskClosedLaptopCurtainLook: Look = {
  ...melancholyAlleyLook,
  fog: "#2E2728",
  fogNear: 6.2,
  fogFar: 25,
  sun: { pos: [3.2, 4.4, 1.8], color: "#F4BE7E", intensity: 1.16, shadow: 12 },
  hemi: { sky: "#968074", ground: "#332924", intensity: 0.62 },
  exposure: 0.96,
  bloom: 0.50,
  aperture: 0.38,
};

export const warmHomeKitchenSimpleSoupLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#2A2422",
  fogNear: 5.6,
  fogFar: 22,
  sun: { pos: [2.0, 4.6, 2.4], color: "#F2C68A", intensity: 1.14, shadow: 11 },
  hemi: { sky: "#8C7D70", ground: "#302722", intensity: 0.62 },
  exposure: 0.96,
  bloom: 0.48,
  aperture: 0.42,
};

export const morningBalconySingleSaplingLook: Look = {
  ...nostalgicDuskLook,
  fog: "#333A44",
  fogNear: 6.8,
  fogFar: 27,
  sun: { pos: [2.8, 5.2, 2.2], color: "#F4D6A4", intensity: 1.16, shadow: 13 },
  hemi: { sky: "#8FA0B4", ground: "#38332E", intensity: 0.64 },
  exposure: 0.97,
  bloom: 0.48,
  aperture: 0.38,
};

export const warmEveningDinnerForTwoLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#292324",
  fogNear: 5.8,
  fogFar: 23,
  sun: { pos: [1.8, 4.6, 2.4], color: "#F4C98E", intensity: 1.16, shadow: 11 },
  hemi: { sky: "#8E7F74", ground: "#322822", intensity: 0.62 },
  exposure: 0.96,
  bloom: 0.50,
  aperture: 0.42,
};

export const MidnightSubwayPlatformSingleTrainSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const trainApproach = 0.58 + 0.38 * u;

  return (
    <group>
      <Box size={[15.2, 0.36, 4.2]} pos={[0, -0.18, -0.35]} color="#454B56" />
      {Array.from({ length: 13 }).map((_, tx) => (
        <Box
          key={`sub-tile-${tx}`}
          size={[0.025, 0.008, 4.0]}
          pos={[-6.0 + tx * 1.0, 0.004, -0.35]}
          color="#323740"
          shadow={false}
        />
      ))}

      <Box size={[14.8, 0.018, 0.22]} pos={[0, 0.009, -2.18]} color="#A88E52" shadow={false} />
      <Box size={[14.8, 0.018, 0.16]} pos={[0, 0.009, 1.48]} color="#7D6C44" shadow={false} />

      <Box size={[15.6, 0.24, 2.8]} pos={[0, -0.62, -3.75]} color="#1C2028" />
      <Cyl r={0.035} h={15.4} pos={[0, -0.44, -3.15]} rot={[0, 0, Math.PI / 2]} color="#6E7A8C" />
      <Cyl r={0.035} h={15.4} pos={[0, -0.44, -4.05]} rot={[0, 0, Math.PI / 2]} color="#647082" />
      {Array.from({ length: 20 }).map((_, sIdx) => (
        <Box
          key={`sub-sleeper-${sIdx}`}
          size={[0.22, 0.08, 1.45]}
          pos={[-6.65 + sIdx * 0.7, -0.49, -3.60]}
          color="#382F29"
        />
      ))}

      <Box size={[15.6, 4.2, 0.32]} pos={[0, 1.55, -5.35]} color="#2A313E" />
      {Array.from({ length: 7 }).map((_, wIdx) => (
        <Box
          key={`tunnel-rib-${wIdx}`}
          size={[0.24, 4.1, 0.16]}
          pos={[-6.0 + wIdx * 2.0, 1.55, -5.15]}
          color="#343C4B"
        />
      ))}
      <Box size={[15.6, 0.18, 0.28]} pos={[0, 1.25, -5.12]} color="#4B687E" />

      <Box size={[15.4, 0.24, 7.6]} pos={[0, 3.85, -1.8]} color="#2B313C" />
      {[-4.4, 0.0, 4.4].map((px, pIdx) => (
        <group key={`sub-pillar-${pIdx}`} position={[px, 0, -1.25]}>
          <Box size={[0.52, 3.75, 0.52]} pos={[0, 1.88, 0]} color="#535D6C" />
          <Box size={[0.56, 0.96, 0.56]} pos={[0, 0.48, 0]} color="#3E4654" />
          <Box size={[0.54, 0.16, 0.54]} pos={[0, 2.35, 0]} color="#4B6B7E" />
        </group>
      ))}

      {[-2.2, 2.2].map((sx, sIdx) => (
        <group key={`dir-sign-${sIdx}`} position={[sx, 3.08, -1.55]}>
          <Cyl r={0.02} h={0.68} pos={[-0.68, 0.42, 0]} color="#4A5260" />
          <Cyl r={0.02} h={0.68} pos={[0.68, 0.42, 0]} color="#4A5260" />
          <Box size={[1.64, 0.38, 0.16]} pos={[0, 0, 0]} color="#252B35" />
          <mesh position={[0, 0, 0.088]} layers={LAYER_FX}>
            <planeGeometry args={[1.50, 0.26]} />
            <meshBasicMaterial color={sIdx === 0 ? "#527C88" : "#4A5A70"} />
          </mesh>
          <Box size={[0.78, 0.05, 0.01]} pos={[-0.18, 0.02, 0.095]} color="#E6DFD0" shadow={false} />
          <mesh position={[0.54, 0.0, 0.095]} layers={LAYER_FX}>
            <circleGeometry args={[0.055, 14]} />
            <meshBasicMaterial color="#E6B86E" />
          </mesh>
        </group>
      ))}

      <group position={[1.75, 0, -0.58]}>
        <Box size={[1.62, 0.06, 0.46]} pos={[0, 0.45, 0]} color="#5C6676" />
        <Box size={[0.08, 0.44, 0.40]} pos={[-0.64, 0.22, 0]} color="#343B46" />
        <Box size={[0.08, 0.44, 0.40]} pos={[0.64, 0.22, 0]} color="#343B46" />
        {[-0.52, 0.0, 0.52].map((dx, dIdx) => (
          <Box key={`arm-div-${dIdx}`} size={[0.04, 0.12, 0.42]} pos={[dx, 0.52, 0]} color="#3E4654" />
        ))}
      </group>

      <group position={[-6.2, 0.85, -3.55]}>
        <mesh position={[1.8, 0.35, 0]} rotation={[0, 0, -Math.PI / 2]} layers={LAYER_FX}>
          <coneGeometry args={[1.65, 5.8, 18, 1, true]} />
          <meshBasicMaterial color="#FFE2A4" transparent opacity={0.14 * trainApproach} side={2} />
        </mesh>
        <mesh position={[0.2, 0.35, 0.28]} rotation={[0, Math.PI / 2, 0]} layers={LAYER_FX}>
          <circleGeometry args={[0.18, 16]} />
          <meshBasicMaterial color="#FFF0C4" transparent opacity={trainApproach} />
        </mesh>
        <mesh position={[0.2, 0.35, -0.28]} rotation={[0, Math.PI / 2, 0]} layers={LAYER_FX}>
          <circleGeometry args={[0.18, 16]} />
          <meshBasicMaterial color="#FFF0C4" transparent opacity={trainApproach} />
        </mesh>
      </group>

      <pointLight position={[-3.4, 1.65, -2.45]} color="#FFD996" intensity={1.75 * trainApproach} distance={8.2} decay={2} />
      <pointLight position={[0.35, 3.15, -0.45]} color="#C8DCF4" intensity={1.25} distance={6.8} decay={2} />

      <group position={[2.16, 0, 1.78]}>
        <Box size={[0.54, 3.8, 0.54]} pos={[0, 1.9, 0]} color="#232832" />
      </group>
    </group>
  );
};

export const SecondhandBookshopClosingCatalogsOneBookSet: React.FC<{ time: number }> = ({ time }) => {
  return (
    <group>
      <Box size={[8.4, 0.14, 7.2]} pos={[0, -0.07, -1.2]} color="#4B392C" />
      {Array.from({ length: 10 }).map((_, bx) => (
        <Box
          key={`bshop-plank-${bx}`}
          size={[0.02, 0.008, 6.8]}
          pos={[-3.6 + bx * 0.8, 0.004, -1.2]}
          color="#37291F"
          shadow={false}
        />
      ))}
      <Box size={[8.4, 4.2, 0.18]} pos={[0, 2.05, -3.45]} color="#4E433A" />
      <Box size={[0.18, 4.2, 7.2]} pos={[-3.55, 2.05, -1.2]} color="#453B33" />
      <Box size={[0.18, 4.2, 7.2]} pos={[3.65, 2.05, -1.2]} color="#433931" />
      <RoomTrim w={8.0} d={6.9} h={4.1} backZ={-3.45} leftX={-3.55} color="#33261D" />

      <StuffedBookshelf pos={[-2.25, 0, -3.02]} w={1.32} h={2.35} />
      <StuffedBookshelf pos={[-0.78, 0, -3.02]} w={1.32} h={2.35} />
      <StuffedBookshelf pos={[0.72, 0, -3.02]} w={1.32} h={2.35} />
      <StuffedBookshelf pos={[2.22, 0, -3.02]} w={1.32} h={2.35} />
      <StuffedBookshelf pos={[-3.12, 0, -1.35]} rotY={Math.PI / 2} w={1.36} h={2.28} />

      <Cyl r={0.018} h={5.8} pos={[0, 2.46, -2.76]} rot={[0, 0, Math.PI / 2]} color="#9E845A" />
      <group position={[-1.48, 0, -2.56]} rotation={[-0.14, 0, 0]}>
        <Box size={[0.05, 2.58, 0.07]} pos={[-0.22, 1.28, 0]} color="#684F3B" />
        <Box size={[0.05, 2.58, 0.07]} pos={[0.22, 1.28, 0]} color="#684F3B" />
        {Array.from({ length: 7 }).map((_, rIdx) => (
          <Box
            key={`rung-${rIdx}`}
            size={[0.42, 0.035, 0.06]}
            pos={[0, 0.34 + rIdx * 0.32, 0]}
            color="#5A4331"
          />
        ))}
      </group>

      <group position={[0.12, 0, -0.92]}>
        <Box size={[1.48, 0.055, 0.66]} pos={[0, 0.73, 0]} color="#684F3B" />
        {[
          [-0.68, -0.27],
          [0.68, -0.27],
          [-0.68, 0.27],
          [0.68, 0.27],
        ].map(([lx, lz], lIdx) => (
          <Box key={`rtable-leg-${lIdx}`} size={[0.06, 0.73, 0.06]} pos={[lx, 0.365, lz]} color="#4B3829" />
        ))}

        <group position={[0.0, 0.765, 0.04]}>
          <Box size={[0.21, 0.016, 0.28]} pos={[-0.105, 0.01, 0]} rot={[0, 0, -0.05]} color="#EFE7D6" />
          <Box size={[0.21, 0.016, 0.28]} pos={[0.105, 0.01, 0]} rot={[0, 0, 0.05]} color="#F4ECDC" />
          <Box size={[0.44, 0.012, 0.29]} pos={[0, 0, 0]} color="#53685A" />
          <Box size={[0.016, 0.004, 0.32]} pos={[0.03, 0.02, 0.02]} color="#9E4B3E" shadow={false} />
        </group>

        <group position={[-0.52, 0.76, -0.08]} rotation={[0, 0.14, 0]}>
          {[0, 1, 2, 3].map((cIdx) => (
            <Box
              key={`closed-cat-${cIdx}`}
              size={[0.26, 0.024, 0.34]}
              pos={[0, cIdx * 0.025 + 0.012, 0]}
              color={cIdx % 2 === 0 ? "#6C7888" : "#8C7662"}
            />
          ))}
        </group>

        <group position={[0.48, 0.76, -0.10]}>
          <Cyl r={0.09} h={0.03} pos={[0, 0.015, 0]} color="#8C734B" />
          <Cyl r={0.016} h={0.28} pos={[0, 0.16, 0]} color="#8C734B" />
          <Box size={[0.26, 0.11, 0.16]} pos={[-0.04, 0.31, 0.02]} rot={[0, 0.24, 0.12]} color="#3F6E58" />
          <pointLight position={[-0.12, 0.26, 0.08]} color="#FFD696" intensity={1.45} distance={4.8} decay={2} />
        </group>

        <DrinkMugProp pos={[0.34, 0.76, 0.16]} seed={3414} steam time={time} />
      </group>

      <group position={[0.12, 0, -1.38]}>
        <Box size={[0.46, 0.05, 0.44]} pos={[0, 0.45, 0]} color="#584231" />
        <Box size={[0.44, 0.48, 0.05]} pos={[0, 0.71, -0.20]} color="#523D2D" />
        {[
          [-0.19, -0.18],
          [0.19, -0.18],
          [-0.19, 0.18],
          [0.19, 0.18],
        ].map(([lx, lz], idx) => (
          <Box key={`bchair-leg-${idx}`} size={[0.048, 0.45, 0.048]} pos={[lx, 0.225, lz]} color="#443224" />
        ))}
      </group>

      <group position={[-2.04, 0, 1.68]}>
        <Box size={[0.48, 2.9, 0.38]} pos={[0, 1.45, 0]} color="#261D16" />
      </group>
    </group>
  );
};

export const DeskClosingLaptopOpeningCurtainsDuskSet: React.FC<{ time: number }> = ({ time }) => {
  const curtainSway = Math.sin(time * 1.5) * 0.045;

  return (
    <group>
      <mesh position={[1.5, 8.2, -18.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#58464C" />
      </mesh>
      <mesh position={[1.5, 2.8, -17.8]} layers={LAYER_FX}>
        <planeGeometry args={[48, 7.5]} />
        <meshBasicMaterial color="#E6AE74" transparent opacity={0.44} />
      </mesh>

      <Box size={[8.4, 0.14, 6.8]} pos={[0, -0.07, -1.1]} color="#524032" />
      <Box size={[2.2, 4.1, 0.18]} pos={[-2.85, 2.02, -3.25]} color="#554E49" />
      <Box size={[2.0, 4.1, 0.18]} pos={[2.95, 2.02, -3.25]} color="#554E49" />
      <Box size={[4.2, 0.92, 0.18]} pos={[0.10, 0.46, -3.25]} color="#554E49" />
      <Box size={[4.2, 0.78, 0.18]} pos={[0.10, 3.68, -3.25]} color="#554E49" />
      <Box size={[0.18, 4.1, 6.8]} pos={[-3.65, 2.02, -1.1]} color="#4C4641" />
      <Box size={[0.18, 4.1, 6.8]} pos={[3.75, 2.02, -1.1]} color="#49433E" />
      <RoomTrim w={8.0} d={6.5} h={4.0} backZ={-3.25} leftX={-3.65} color="#3B2E24" />

      <group position={[0.10, 2.10, -3.16]}>
        <Box size={[3.86, 0.10, 0.24]} pos={[0, -1.18, 0.04]} color="#6E5643" />
        <Box size={[3.86, 0.10, 0.18]} pos={[0, 1.18, 0.02]} color="#5E4939" />
        <Cyl r={0.022} h={4.4} pos={[0, 1.34, 0.14]} rot={[0, 0, Math.PI / 2]} color="#3A332E" />
        {([-1, 1] as const).map((side) => (
          <group
            key={`open-curtain-${side}`}
            position={[side * 1.88, -0.14, 0.16]}
            rotation={[0, 0, side * (0.06 + curtainSway)]}
          >
            {[0, 1, 2].map((pIdx) => (
              <Box
                key={`pleat-${side}-${pIdx}`}
                size={[0.16, 2.74, 0.10]}
                pos={[(pIdx - 1) * 0.13, 0, (pIdx % 2) * 0.03]}
                color={pIdx % 2 === 0 ? "#8A7A6C" : "#74665A"}
              />
            ))}
          </group>
        ))}
        <group position={[-1.82, 0, 0]} rotation={[0, 1.05, 0]}>
          <Box size={[1.18, 2.26, 0.06]} pos={[0.59, 0, 0]} color="#685240" />
          <mesh position={[0.59, 0, 0.034]} layers={LAYER_FX}>
            <planeGeometry args={[1.02, 2.08]} />
            <meshBasicMaterial color="#F2C88E" transparent opacity={0.18} />
          </mesh>
        </group>
        <group position={[1.82, 0, 0]} rotation={[0, -1.05, 0]}>
          <Box size={[1.18, 2.26, 0.06]} pos={[-0.59, 0, 0]} color="#685240" />
          <mesh position={[-0.59, 0, 0.034]} layers={LAYER_FX}>
            <planeGeometry args={[1.02, 2.08]} />
            <meshBasicMaterial color="#F2C88E" transparent opacity={0.18} />
          </mesh>
        </group>
      </group>

      <UrbanApartmentFacade pos={[0.4, 3.8, -9.8]} width={10.2} height={7.6} seed={3415} isNight={false} floors={4} cols={5} />
      <PainterlyTree pos={[-2.2, -0.6, -6.4]} seed={3451} mood="dusk" scale={1.08} time={time} />
      <PainterlyTree pos={[2.6, -0.6, -6.8]} seed={3452} mood="dusk" scale={1.02} time={time} />
      <OverheadWires y={4.35} spanX={11.0} zPositions={[-5.2, -7.8]} sag={0.34} />

      <group position={[-1.58, 0, -1.52]} rotation={[0, 0.34, 0]}>
        <Box size={[1.36, 0.055, 0.66]} pos={[0, 0.73, 0]} color="#6B533F" />
        {[
          [-0.62, -0.27],
          [0.62, -0.27],
          [-0.62, 0.27],
          [0.62, 0.27],
        ].map(([lx, lz], idx) => (
          <Box key={`cdesk-leg-${idx}`} size={[0.055, 0.73, 0.055]} pos={[lx, 0.365, lz]} color="#4B392B" />
        ))}
        <Box size={[0.38, 0.026, 0.26]} pos={[0.04, 0.77, 0.02]} color="#5C6472" />
        <Box size={[0.24, 0.035, 0.30]} pos={[-0.42, 0.775, -0.04]} color="#5A7062" />
        <Cyl r={0.045} h={0.11} pos={[0.42, 0.81, 0.10]} color="#DFD6C6" />
      </group>

      <LivedInBed pos={[2.38, 0, -1.78]} rotY={-Math.PI / 2} seed={3453} />

      <mesh position={[0.25, 0.012, -1.55]} rotation={[-Math.PI / 2, 0, -0.12]} layers={LAYER_FX}>
        <planeGeometry args={[2.35, 1.95]} />
        <meshBasicMaterial color="#F6C884" transparent opacity={0.16} />
      </mesh>
      <pointLight position={[0.45, 2.25, -2.35]} color="#F8C682" intensity={1.68} distance={6.6} decay={2} />
    </group>
  );
};

export const SmallNeighborhoodKitchenCookingOneSimpleMealSet: React.FC<{ time: number }> = ({ time }) => {
  return (
    <group>
      <Box size={[7.8, 0.14, 6.8]} pos={[0, -0.07, -1.1]} color="#4F3D31" />
      {Array.from({ length: 9 }).map((_, tx) => (
        <Box
          key={`ck-tile-${tx}`}
          size={[0.02, 0.008, 6.4]}
          pos={[-3.2 + tx * 0.8, 0.004, -1.1]}
          color="#3A2C23"
          shadow={false}
        />
      ))}
      <Box size={[7.8, 4.1, 0.18]} pos={[0, 2.02, -3.35]} color="#62584E" />
      <Box size={[0.18, 4.1, 6.8]} pos={[-3.25, 2.02, -1.1]} color="#574E45" />
      <Box size={[0.18, 4.1, 6.8]} pos={[3.45, 2.02, -1.1]} color="#534A41" />
      <RoomTrim w={7.4} d={6.5} h={4.0} backZ={-3.35} leftX={-3.25} color="#3C2E24" />

      <DetailedCityWindow pos={[0.78, 2.18, -3.18]} w={2.15} h={1.82} isNight skyColor="#2C3B56" curtainColor="#766A5E" />

      <group position={[-1.65, 0, -1.25]}>
        <Box size={[0.74, 0.90, 2.85]} pos={[0, 0.45, 0]} color="#544133" />
        <Box size={[0.80, 0.055, 2.92]} pos={[0.02, 0.92, 0]} color="#C2B8A8" />
        {[-0.95, -0.32, 0.32, 0.95].map((cz, cIdx) => (
          <Box key={`lcab-door-${cIdx}`} size={[0.03, 0.74, 0.56]} pos={[0.38, 0.45, cz]} color="#624C3B" />
        ))}

        <Box size={[0.52, 0.035, 0.68]} pos={[0.04, 0.96, 0.18]} color="#262A32" />
        <Cyl r={0.18} h={0.20} pos={[0.04, 1.08, 0.18]} color="#C87A5A" />
        <Cyl r={0.16} h={0.02} pos={[0.04, 1.18, 0.18]} color="#E6C284" />
        {[0, 1, 2].map((sIdx) => {
          const p = (time * 0.48 + sIdx * 0.33) % 1;
          return (
            <mesh
              key={`soup-steam-${sIdx}`}
              position={[0.04 + Math.sin(p * 5 + sIdx) * 0.04, 1.24 + p * 0.42, 0.18]}
              layers={LAYER_FX}
            >
              <sphereGeometry args={[0.035 + p * 0.035, 8, 8]} />
              <meshBasicMaterial color="#FFFDF6" transparent opacity={(1 - p) * 0.34} />
            </mesh>
          );
        })}

        <Box size={[0.36, 0.03, 0.46]} pos={[0.08, 0.96, 0.88]} color="#9E7B56" />
        {Array.from({ length: 6 }).map((_, gIdx) => (
          <Cyl
            key={`scallion-${gIdx}`}
            r={0.016}
            h={0.07}
            pos={[0.06 + (gIdx % 3) * 0.04, 0.985, 0.82 + Math.floor(gIdx / 3) * 0.08]}
            rot={[0, 0.3, Math.PI / 2]}
            color="#5E8A58"
          />
        ))}
        <Cyl r={0.11} h={0.07} pos={[0.06, 0.98, -0.58]} color="#EAE2D2" />
        <Cyl r={0.11} h={0.07} pos={[0.06, 1.03, -0.58]} color="#E2D9C8" />
        {[-1.08, -0.92, -0.76].map((jz, jIdx) => (
          <Cyl key={`sjar-${jIdx}`} r={0.046} h={0.13} pos={[-0.14, 1.01, jz]} color={jIdx === 1 ? "#B86B4E" : "#CEC4B2"} />
        ))}

        <Box size={[0.56, 0.42, 0.86]} pos={[-0.08, 2.22, 0.18]} color="#5C636E" />
      </group>

      <group position={[2.35, 0, -2.35]}>
        <Box size={[0.86, 1.94, 0.76]} pos={[0, 0.97, 0]} color="#8C939C" />
        <Box size={[0.88, 0.025, 0.78]} pos={[0, 1.26, 0]} color="#5F6670" />
        <Cyl r={0.016} h={0.44} pos={[-0.35, 1.54, 0.40]} color="#5F6670" />
      </group>

      <group position={[-0.25, 2.65, -1.05]}>
        <Cyl r={0.012} h={0.96} pos={[0, 0.48, 0]} color="#2E2925" />
        <Cyl r={0.24} h={0.15} pos={[0, -0.02, 0]} color="#B88E58" />
        <pointLight position={[0.05, -0.18, 0.16]} color="#FFD696" intensity={1.62} distance={5.6} decay={2} />
      </group>

      <group position={[-2.02, 0, 1.66]}>
        <Box size={[0.46, 2.65, 0.36]} pos={[0, 1.32, 0]} color="#2C221A" />
        {[0.72, 1.44].map((py, pIdx) => (
          <group key={`pantry-${pIdx}`} position={[0.06, py, 0]}>
            <Box size={[0.42, 0.04, 0.34]} pos={[0, 0, 0]} color="#3D2F25" />
            <Cyl r={0.07} h={0.20} pos={[0.05, 0.12, 0.04]} color="#7C6450" />
          </group>
        ))}
      </group>
    </group>
  );
};

export const BalconyPottingSingleOliveSaplingSet: React.FC<{ time: number }> = ({ time }) => {
  const leafSway = Math.sin(time * 1.7) * 0.04;

  return (
    <group>
      <mesh position={[0, 8.4, -19.0]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#6D8299" />
      </mesh>
      <mesh position={[0, 3.2, -18.2]} layers={LAYER_FX}>
        <planeGeometry args={[52, 8.0]} />
        <meshBasicMaterial color="#EAD2A8" transparent opacity={0.38} />
      </mesh>

      <Box size={[7.6, 0.22, 3.2]} pos={[0, -0.11, -0.55]} color="#5A534C" />
      {Array.from({ length: 10 }).map((_, tx) => (
        <Box
          key={`balc-tile-${tx}`}
          size={[0.02, 0.008, 3.0]}
          pos={[-3.2 + tx * 0.72, 0.004, -0.55]}
          color="#443E38"
          shadow={false}
        />
      ))}

      <group position={[0, 0, -1.86]}>
        <Box size={[7.4, 0.16, 0.18]} pos={[0, 0.08, 0]} color="#4B4640" />
        <Box size={[7.4, 0.06, 0.08]} pos={[0, 1.06, 0]} color="#353B44" />
        <Box size={[7.4, 0.04, 0.05]} pos={[0, 0.22, 0]} color="#353B44" />
        {Array.from({ length: 25 }).map((_, bIdx) => (
          <Cyl
            key={`baluster-${bIdx}`}
            r={0.014}
            h={0.86}
            pos={[-3.48 + bIdx * 0.29, 0.63, 0]}
            color="#2E333C"
          />
        ))}
      </group>

      <group position={[-2.95, 0, -0.55]}>
        <Box size={[0.22, 3.8, 3.2]} pos={[0, 1.9, 0]} color="#685E54" />
        <Box size={[0.08, 2.48, 1.42]} pos={[0.13, 1.28, 0.18]} color="#4E4034" />
        <mesh position={[0.18, 1.28, 0.18]} rotation={[0, Math.PI / 2, 0]} layers={LAYER_FX}>
          <planeGeometry args={[1.24, 2.26]} />
          <meshBasicMaterial color="#9EB6CC" transparent opacity={0.26} />
        </mesh>
      </group>

      <group position={[-1.78, 0, -1.32]}>
        <Box size={[0.92, 0.045, 0.44]} pos={[0, 0.52, 0]} color="#6A523E" />
        <Box size={[0.05, 0.52, 0.38]} pos={[-0.40, 0.26, 0]} color="#4E3B2C" />
        <Box size={[0.05, 0.52, 0.38]} pos={[0.40, 0.26, 0]} color="#4E3B2C" />
        {[-0.22, 0.18].map((px, pIdx) => (
          <Cyl key={`stored-pot-${pIdx}`} r={0.11} r2={0.14} h={0.22} pos={[px, 0.11, 0]} color="#9E5E47" />
        ))}
        <Box size={[0.26, 0.18, 0.20]} pos={[0.16, 0.63, -0.02]} color="#7D6B58" />
      </group>

      <group position={[-0.36, 0, -1.12]}>
        <Box size={[0.48, 0.045, 0.48]} pos={[0, 0.48, 0]} color="#6E5540" />
        {[
          [-0.19, -0.19],
          [0.19, -0.19],
          [-0.19, 0.19],
          [0.19, 0.19],
        ].map(([lx, lz], idx) => (
          <Box key={`stand-leg-${idx}`} size={[0.045, 0.48, 0.045]} pos={[lx, 0.24, lz]} color="#523E2E" />
        ))}

        <Cyl r={0.14} r2={0.18} h={0.28} pos={[0, 0.64, 0]} color="#B66B4E" />
        <Cyl r={0.185} r2={0.185} h={0.04} pos={[0, 0.77, 0]} color="#C27456" />
        <Cyl r={0.165} h={0.025} pos={[0, 0.785, 0]} color="#3F3126" />

        <group position={[0, 0.79, 0]} rotation={[0, 0, leafSway]}>
          <Cyl r={0.018} r2={0.012} h={0.48} pos={[0, 0.24, 0]} color="#544332" />
          <Cyl r={0.011} r2={0.008} h={0.24} pos={[-0.08, 0.42, 0.02]} rot={[0, 0, 0.52]} color="#544332" />
          <Cyl r={0.011} r2={0.008} h={0.22} pos={[0.09, 0.38, -0.02]} rot={[0, 0, -0.48]} color="#544332" />
          {[
            { pos: [0, 0.54, 0.02] as [number, number, number], r: 0.13, c: "#668A5E" },
            { pos: [-0.14, 0.48, 0.04] as [number, number, number], r: 0.10, c: "#789C6A" },
            { pos: [0.14, 0.44, -0.02] as [number, number, number], r: 0.10, c: "#5A7D54" },
            { pos: [0.03, 0.62, -0.03] as [number, number, number], r: 0.09, c: "#88AA74" },
          ].map((lf, lIdx) => (
            <mesh key={`sapling-leaf-${lIdx}`} position={lf.pos} layers={LAYER_FX}>
              <circleGeometry args={[lf.r, 14]} />
              <meshBasicMaterial color={lf.c} side={2} />
            </mesh>
          ))}
        </group>
      </group>

      <UrbanApartmentFacade pos={[0.4, 3.8, -10.5]} width={11.0} height={7.6} seed={3417} isNight={false} floors={4} cols={5} />
      <PainterlyTree pos={[-2.6, -1.4, -6.5]} seed={3461} mood="sunny" scale={1.12} time={time} />
      <PainterlyTree pos={[2.8, -1.4, -6.8]} seed={3462} mood="sunny" scale={1.06} time={time} />
      <OverheadWires y={4.45} spanX={12.0} zPositions={[-4.8, -7.6]} sag={0.36} />

      <pointLight position={[0.65, 2.45, -0.85]} color="#F8DDA8" intensity={1.38} distance={6.2} decay={2} />
    </group>
  );
};

export const EveningDiningTableTwoPeopleWarmSoupSet: React.FC<{ time: number }> = ({ time }) => {
  return (
    <group>
      <Box size={[8.2, 0.14, 6.8]} pos={[0, -0.07, -1.1]} color="#4E3C2F" />
      {Array.from({ length: 10 }).map((_, px) => (
        <Box
          key={`dinner-plank-${px}`}
          size={[0.02, 0.008, 6.4]}
          pos={[-3.6 + px * 0.8, 0.004, -1.1]}
          color="#3A2C22"
          shadow={false}
        />
      ))}
      <Box size={[2.35, 0.014, 1.65]} pos={[0, 0.008, -0.92]} color="#68584C" />

      <Box size={[8.2, 4.1, 0.18]} pos={[0, 2.02, -3.35]} color="#5A524A" />
      <Box size={[0.18, 4.1, 6.8]} pos={[-3.45, 2.02, -1.1]} color="#504841" />
      <Box size={[0.18, 4.1, 6.8]} pos={[3.55, 2.02, -1.1]} color="#4D453E" />
      <RoomTrim w={7.8} d={6.5} h={4.0} backZ={-3.35} leftX={-3.45} color="#3A2C22" />

      <DetailedCityWindow pos={[0.0, 2.22, -3.18]} w={2.45} h={1.88} isNight skyColor="#2B3D5E" curtainColor="#7C6E60" />
      <StuffedBookshelf pos={[-2.48, 0, -2.86]} w={1.18} h={2.06} />

      <group position={[2.22, 0, -2.76]}>
        <Box size={[1.34, 0.82, 0.46]} pos={[0, 0.41, 0]} color="#5C4636" />
        <Box size={[1.40, 0.05, 0.50]} pos={[0, 0.84, 0.01]} color="#6E5542" />
        <Box size={[0.15, 0.016, 0.085]} pos={[-0.24, 0.875, 0.06]} rot={[0, 0.18, 0]} color="#232832" />
        <Box size={[0.15, 0.016, 0.085]} pos={[-0.04, 0.875, 0.08]} rot={[0, -0.12, 0]} color="#2A303B" />
        <Cyl r={0.09} h={0.22} pos={[0.38, 0.96, -0.04]} color="#C8BCA8" />
      </group>

      <group position={[0.0, 0, -0.92]}>
        <Box size={[1.16, 0.055, 0.68]} pos={[0, 0.73, 0]} color="#6E543F" />
        {[
          [-0.52, -0.28],
          [0.52, -0.28],
          [-0.52, 0.28],
          [0.52, 0.28],
        ].map(([lx, lz], idx) => (
          <Box key={`dtable-leg-${idx}`} size={[0.058, 0.73, 0.058]} pos={[lx, 0.365, lz]} color="#4F3B2B" />
        ))}

        <Cyl r={0.15} h={0.13} pos={[0, 0.82, -0.04]} color="#B86E52" />
        <Cyl r={0.16} h={0.025} pos={[0, 0.895, -0.04]} color="#9E5B42" />
        {[0, 1].map((sIdx) => {
          const p = (time * 0.42 + sIdx * 0.5) % 1;
          return (
            <mesh
              key={`dinner-steam-${sIdx}`}
              position={[Math.sin(p * 4 + sIdx) * 0.03, 0.96 + p * 0.32, -0.04]}
              layers={LAYER_FX}
            >
              <sphereGeometry args={[0.028 + p * 0.028, 8, 8]} />
              <meshBasicMaterial color="#FFFDF6" transparent opacity={(1 - p) * 0.30} />
            </mesh>
          );
        })}

        {[-0.36, 0.36].map((bx, bIdx) => (
          <group key={`warm-bowl-${bIdx}`} position={[bx, 0.76, 0.04]}>
            <Cyl r={0.095} h={0.07} pos={[0, 0.035, 0]} color="#EAE2D2" />
            <Cyl r={0.084} h={0.018} pos={[0, 0.068, 0]} color="#E2BC7E" />
            <Box size={[0.22, 0.011, 0.011]} pos={[0, 0.08, 0.09]} rot={[0, 0.08, 0]} color="#543B2A" />
            <Box size={[0.22, 0.011, 0.011]} pos={[0, 0.08, 0.11]} rot={[0, -0.06, 0]} color="#543B2A" />
          </group>
        ))}
        <Cyl r={0.11} h={0.03} pos={[0, 0.775, 0.18]} color="#92A69A" />

        <Cyl r={0.012} h={1.22} pos={[0, 2.34, 0]} color="#2D2824" />
        <Cyl r={0.25} h={0.16} pos={[0, 1.68, 0]} color="#C0935A" />
        <mesh position={[0, 1.59, 0]} rotation={[Math.PI / 2, 0, 0]} layers={LAYER_FX}>
          <circleGeometry args={[0.20, 18]} />
          <meshBasicMaterial color="#FFE5B2" />
        </mesh>
        <pointLight position={[0, 1.48, 0.14]} color="#FFD89A" intensity={1.68} distance={5.6} decay={2} />
      </group>

      {([-1, 1] as const).map((side) => (
        <group
          key={`dinner-chair-${side}`}
          position={[side * 0.74, 0, -0.92]}
          rotation={[0, side < 0 ? Math.PI / 2 : -Math.PI / 2, 0]}
        >
          <Box size={[0.46, 0.05, 0.44]} pos={[0, 0.45, 0]} color="#5C4634" />
          <Box size={[0.44, 0.46, 0.05]} pos={[0, 0.70, -0.20]} color="#564130" />
          {[
            [-0.19, -0.18],
            [0.19, -0.18],
            [-0.19, 0.18],
            [0.19, 0.18],
          ].map(([lx, lz], idx) => (
            <Box key={`dc-leg-${side}-${idx}`} size={[0.048, 0.45, 0.048]} pos={[lx, 0.225, lz]} color="#473527" />
          ))}
        </group>
      ))}

      <group position={[-2.04, 0, 1.68]}>
        <Box size={[0.18, 3.6, 0.26]} pos={[0, 1.8, 0]} color="#2E241C" />
      </group>
    </group>
  );
};
