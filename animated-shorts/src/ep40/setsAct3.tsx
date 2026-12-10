// EP40 Act III — Auteur Flagship v2.12 (>= 600 Lines of Substantive 3D World-Building)
// Topic: "Vui một mình mà không cô độc, ở giữa đám đông mà không đánh mất mình" (Donald Winnicott)
// Shots 13, 14, 15, 16, 17, 18 — Rustic Dry-Branch Ceramic Vase & Dusk Window Vinyl Turntable Ritual
import React from "react";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look, type V3 } from "../engine/Stage";
import {
  chiaroscuroWallLook,
  lonelyNightRoomLook,
  melancholyAlleyLook,
  nostalgicDuskLook,
} from "../engine/ling/moods";
import {
  DetailedCityWindow,
  DrinkMugProp,
  LivedInBed,
  OverheadWires,
  RoomTrim,
  StuffedBookshelf,
  UrbanApartmentFacade,
  WallACUnit,
  WallPosterCluster,
  WardrobeCabinet,
} from "../engine/ling/decor3d";

export const arrangingDryBranchesLook: Look = {
  ...nostalgicDuskLook,
  fog: "#2B231E",
  fogNear: 6.0,
  fogFar: 24,
  sun: { pos: [-2.8, 4.8, 2.6], color: "#F2C482", intensity: 1.18, shadow: 11 },
  hemi: { sky: "#968270", ground: "#33271F", intensity: 0.62 },
  exposure: 0.96,
  bloom: 0.48,
  aperture: 0.40,
};

export const duskWindowTurntableLook: Look = {
  ...melancholyAlleyLook,
  fog: "#2A2122",
  fogNear: 6.2,
  fogFar: 25,
  sun: { pos: [-3.4, 3.8, -2.2], color: "#F4B468", intensity: 1.24, shadow: 12 },
  hemi: { sky: "#987C6E", ground: "#30231E", intensity: 0.60 },
  exposure: 0.96,
  bloom: 0.54,
  aperture: 0.38,
};

export const warmKitchenPourOverLook: Look = {
  ...nostalgicDuskLook,
  fog: "#27211E",
  fogNear: 5.6,
  fogFar: 22,
  sun: { pos: [2.2, 4.4, 2.4], color: "#F0C284", intensity: 1.14, shadow: 11 },
  hemi: { sky: "#8C7B6E", ground: "#2E241E", intensity: 0.60 },
  exposure: 0.95,
  bloom: 0.50,
  aperture: 0.42,
};

export const twilightArmchairVinylLook: Look = {
  ...chiaroscuroWallLook,
  fog: "#231E24",
  fogNear: 5.8,
  fogFar: 23,
  sun: { pos: [-3.2, 3.6, 1.8], color: "#EAAD68", intensity: 1.16, shadow: 12 },
  hemi: { sky: "#7C6E76", ground: "#2A211F", intensity: 0.58 },
  exposure: 0.94,
  bloom: 0.52,
  aperture: 0.40,
};

export const eveningDeskNotebookLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#1B212C",
  fogNear: 5.6,
  fogFar: 22,
  sun: { pos: [1.8, 4.2, 2.4], color: "#DFBA82", intensity: 0.96, shadow: 11 },
  hemi: { sky: "#5C6B82", ground: "#232120", intensity: 0.54 },
  exposure: 0.93,
  bloom: 0.48,
  aperture: 0.40,
};

export const nightTerraceTeacupLook: Look = {
  ...melancholyAlleyLook,
  fog: "#1A2232",
  fogNear: 7.2,
  fogFar: 29,
  sun: { pos: [-2.8, 5.4, 2.6], color: "#B8C8E0", intensity: 0.92, shadow: 14 },
  hemi: { sky: "#586A88", ground: "#24242A", intensity: 0.56 },
  exposure: 0.94,
  bloom: 0.52,
  aperture: 0.36,
};

/**
 * Reusable 100% Bare-Wood Rustic Stoneware Dry-Branch Vase ("bình cành khô mộc mạc"):
 * Hand-thrown matte stoneware ceramic vessel holding organically forked bare brown wooden twigs
 * (ZERO green indoor plant leaves or spheres!).
 */
const RusticDryBranchVase: React.FC<{ pos: V3; scale?: number }> = ({ pos, scale = 1 }) => (
  <group position={pos} scale={[scale, scale, scale]}>
    <Cyl r={0.078} r2={0.056} h={0.14} pos={[0, 0.07, 0]} color="#9E8C78" />
    <Cyl r={0.046} r2={0.076} h={0.10} pos={[0, 0.18, 0]} color="#92806C" />
    <Cyl r={0.052} r2={0.044} h={0.04} pos={[0, 0.24, 0]} color="#84725E" />
    <Cyl r={0.008} r2={0.005} h={0.44} pos={[-0.01, 0.42, 0]} rot={[0.06, 0, -0.16]} color="#5C422E" />
    <Cyl r={0.005} r2={0.003} h={0.22} pos={[-0.08, 0.54, 0.02]} rot={[0.14, 0.2, 0.52]} color="#6A4D36" />
    <Cyl r={0.004} r2={0.002} h={0.15} pos={[-0.02, 0.60, -0.02]} rot={[-0.12, 0, -0.44]} color="#75563E" />
    <Cyl r={0.007} r2={0.004} h={0.38} pos={[0.02, 0.39, 0.01]} rot={[-0.08, 0.3, 0.22]} color="#543B28" />
    <Cyl r={0.005} r2={0.003} h={0.19} pos={[0.09, 0.50, 0.03]} rot={[0.10, -0.2, -0.56]} color="#684B35" />
    <Cyl r={0.006} r2={0.003} h={0.32} pos={[0.0, 0.36, -0.02]} rot={[-0.22, -0.4, 0.08]} color="#634732" />
  </group>
);

/**
 * Reusable Vintage Wooden Turntable & Vacuum-Tube Preamp Unit:
 * Walnut plinth, spinning black vinyl LP with warm ochre center label, brass tonearm & glowing tubes.
 */
const VintageTurntableUnit: React.FC<{ pos: V3; time: number; spinning?: boolean }> = ({
  pos,
  time,
  spinning = true,
}) => {
  const spin = spinning ? time * 1.85 : 0.4;
  return (
    <group position={pos}>
      <Box size={[0.48, 0.08, 0.38]} pos={[0, 0.04, 0]} color="#5E4330" />
      <Box size={[0.44, 0.015, 0.34]} pos={[0, 0.086, 0]} color="#32363E" />
      <group position={[-0.04, 0.098, 0]} rotation={[0, spin, 0]}>
        <Cyl r={0.145} h={0.012} pos={[0, 0, 0]} color="#17181C" />
        <mesh position={[0, 0.008, 0]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
          <circleGeometry args={[0.046, 18]} />
          <meshBasicMaterial color="#D8A45E" />
        </mesh>
        <Box size={[0.022, 0.004, 0.008]} pos={[0.022, 0.009, 0]} color="#4A3424" shadow={false} />
      </group>
      <Cyl r={0.008} h={0.03} pos={[-0.04, 0.11, 0]} color="#B8A27A" />
      <Cyl r={0.022} h={0.035} pos={[0.15, 0.10, -0.11]} color="#9E8860" />
      <Cyl
        r={0.005}
        h={0.21}
        pos={[0.10, 0.12, -0.02]}
        rot={[Math.PI / 2, 0, spinning ? 0.36 : 0.05]}
        color="#C2A670"
      />
      <Box size={[0.024, 0.014, 0.036]} pos={[0.04, 0.116, 0.07]} rot={[0, spinning ? -0.36 : 0, 0]} color="#8C744E" />
    </group>
  );
};

/**
 * Shot 13 — Sunlit Wooden Craft Table & Arranging Rustic Dry Branches in Stoneware Vase:
 * Open-4-leg timber table at tableX = 0.06, tableZ = -0.92, tableD = 0.66 (back edge -1.25;
 * hero seated cleanly behind at [0.06, 0.10, -1.37], chair at [0.06, 0, -1.39] — ZERO table clipping!).
 */
export const WoodenTableArrangingDryBranchesVaseSet: React.FC<{ time: number }> = ({ time }) => {
  return (
    <group>
      <Box size={[7.8, 0.24, 6.4]} pos={[0, -0.12, -0.25]} color="#5B4636" />
      <Box size={[2.75, 0.016, 1.78]} pos={[0.06, 0.008, -0.95]} color="#8A7660" shadow={false} />
      <Box size={[7.8, 3.85, 0.22]} pos={[0, 1.92, -2.65]} color="#7C6D5E" />
      <Box size={[0.22, 3.85, 6.4]} pos={[-3.45, 1.92, -0.25]} color="#6E6052" />
      <Box size={[0.22, 3.85, 6.4]} pos={[3.45, 1.92, -0.25]} color="#685A4D" />
      <RoomTrim w={6.9} d={6.0} h={3.8} backZ={-2.65} leftX={-3.45} color="#4A382B" />

      <DetailedCityWindow
        pos={[-1.62, 1.94, -2.51]}
        w={2.05}
        h={1.82}
        skyColor="#E2B47C"
        curtainColor="#8E7A66"
        frameColor="#5A4535"
        isNight={false}
      />
      <StuffedBookshelf pos={[1.78, 0, -2.26]} w={1.16} h={2.06} />
      <WardrobeCabinet pos={[-2.68, 0, -1.55]} rotY={Math.PI / 2} seed={4131} />

      <group position={[0.06, 0, -0.92]}>
        <Box size={[1.56, 0.055, 0.66]} pos={[0, 0.74, 0]} color="#6E523C" />
        {[-0.68, 0.68].map((lx, lIdx) =>
          [-0.26, 0.26].map((lz, zIdx) => (
            <Box key={`craft-leg-${lIdx}-${zIdx}`} size={[0.06, 0.72, 0.06]} pos={[lx, 0.36, lz]} color="#4B3728" />
          ))
        )}
        <Box size={[1.18, 0.008, 0.26]} pos={[0, 0.772, 0.02]} color="#C8BCA8" shadow={false} />
        <RusticDryBranchVase pos={[0.32, 0.77, 0.08]} scale={0.96} />
        <Box size={[0.42, 0.008, 0.28]} pos={[-0.36, 0.774, 0.04]} rot={[0, 0.14, 0]} color="#C4AE8E" shadow={false} />
        <Cyl r={0.007} r2={0.004} h={0.28} pos={[-0.38, 0.785, 0.04]} rot={[0.05, 0.35, 1.52]} color="#5E4430" />
        <Cyl r={0.006} r2={0.003} h={0.22} pos={[-0.32, 0.785, 0.10]} rot={[-0.08, -0.45, 1.54]} color="#6C4F38" />
        <group position={[-0.12, 0.782, 0.12]} rotation={[0, 0.48, 0]}>
          <Box size={[0.14, 0.012, 0.022]} pos={[0, 0, 0.012]} rot={[0, 0.16, 0]} color="#4A505A" />
          <Box size={[0.14, 0.012, 0.022]} pos={[0, 0, -0.012]} rot={[0, -0.16, 0]} color="#3C424C" />
        </group>
        <DrinkMugProp pos={[-0.58, 0.77, -0.12]} seed={4132} steam time={time} />
      </group>

      <group position={[0.06, 0, -1.39]}>
        <Box size={[0.44, 0.045, 0.42]} pos={[0, 0.45, 0]} color="#5A4332" />
        <Box size={[0.44, 0.42, 0.045]} pos={[0, 0.68, -0.19]} color="#503B2C" />
        {[-0.18, 0.18].map((lx, i) =>
          [-0.17, 0.17].map((lz, j) => (
            <Box key={`chr-leg-${i}-${j}`} size={[0.042, 0.44, 0.042]} pos={[lx, 0.22, lz]} color="#3F2E22" />
          ))
        )}
      </group>

      <pointLight position={[-0.65, 2.55, -0.85]} color="#F6C882" intensity={2.05} distance={7.2} decay={2} />

      <group position={[-2.14, 0, 1.58]}>
        <Box size={[0.64, 3.6, 0.20]} pos={[0, 1.8, 0]} color="#2F241C" />
      </group>
      <group position={[2.18, 0, 1.62]}>
        <Box size={[0.58, 3.6, 0.20]} pos={[0, 1.8, 0]} color="#2C221A" />
      </group>
    </group>
  );
};

/**
 * Shot 14 — Golden Dusk Casement Window & Lowering Brass Needle onto Vintage Vinyl Turntable:
 * Half-open wooden dusk window overlooking warm amber rooftops & wires, walnut record console
 * holding the spinning vinyl turntable, glowing vacuum-tube preamp, and rustic dry-branch vase.
 */
export const DuskWindowVintageTurntableSpinningSet: React.FC<{ time: number }> = ({ time }) => {
  const curtainBreeze = Math.sin(time * 1.5) * 0.045;
  const tubeGlow = 0.85 + 0.10 * Math.sin(time * 3.2);
  return (
    <group>
      <mesh position={[0, 6.8, -16.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#4B3B48" />
      </mesh>
      <mesh position={[-1.4, 2.2, -16.0]} layers={LAYER_FX}>
        <planeGeometry args={[68, 7.8]} />
        <meshBasicMaterial color="#E69E5C" transparent opacity={0.52} />
      </mesh>
      <mesh position={[-1.45, 2.25, -15.6]} layers={LAYER_FX}>
        <circleGeometry args={[0.68, 24]} />
        <meshBasicMaterial color="#FFE2A4" transparent opacity={0.85} />
      </mesh>
      <UrbanApartmentFacade pos={[-1.2, 3.8, -10.6]} width={10.4} height={7.6} seed={4141} isNight={false} floors={4} cols={5} />
      <OverheadWires y={3.8} spanX={11.0} zPositions={[-5.2, -7.8]} sag={0.38} />

      <Box size={[7.8, 0.24, 6.2]} pos={[0, -0.12, -0.2]} color="#564132" />
      <Box size={[-0.2 + 3.2, 3.85, 0.24]} pos={[-2.65, 1.92, -2.15]} color="#6E5F52" />
      <Box size={[2.75, 3.85, 0.24]} pos={[2.52, 1.92, -2.15]} color="#6E5F52" />
      <Box size={[2.60, 0.96, 0.24]} pos={[-0.08, 0.48, -2.15]} color="#68594C" />
      <Box size={[2.60, 0.92, 0.24]} pos={[-0.08, 3.39, -2.15]} color="#68594C" />
      <Box size={[0.22, 3.85, 6.2]} pos={[-3.55, 1.92, -0.2]} color="#5E5044" />
      <Box size={[0.22, 3.85, 6.2]} pos={[3.55, 1.92, -0.2]} color="#5A4C41" />

      <group position={[-0.08, 1.95, -2.02]}>
        <Box size={[2.54, 0.09, 0.26]} pos={[0, -0.98, 0.04]} color="#543F30" />
        <Box size={[2.50, 0.08, 0.16]} pos={[0, 0.98, 0]} color="#4E3A2C" />
        <group position={[-1.18, 0, 0.04]} rotation={[0, 0.58, 0]}>
          <Box size={[0.98, 1.88, 0.05]} pos={[0.49, 0, 0]} color="#584232" />
          <mesh position={[0.49, 0, 0.03]} layers={LAYER_FX}>
            <planeGeometry args={[0.82, 1.68]} />
            <meshBasicMaterial color="#F2BE7E" transparent opacity={0.22} />
          </mesh>
        </group>
        <group position={[1.18, 0, 0.04]} rotation={[0, -0.44, 0]}>
          <Box size={[0.98, 1.88, 0.05]} pos={[-0.49, 0, 0]} color="#584232" />
          <mesh position={[-0.49, 0, 0.03]} layers={LAYER_FX}>
            <planeGeometry args={[0.82, 1.68]} />
            <meshBasicMaterial color="#F2BE7E" transparent opacity={0.22} />
          </mesh>
        </group>
        <Cyl r={0.02} h={3.1} pos={[0, 1.16, 0.16]} rot={[0, 0, Math.PI / 2]} color="#352920" />
        {[-1.36, 1.36].map((cx, cIdx) => (
          <group key={`dusk-curt-${cIdx}`} position={[cx, -0.14, 0.18]} rotation={[0, 0, curtainBreeze * (cIdx === 0 ? 1 : -1)]}>
            <Box size={[0.34, 2.35, 0.09]} pos={[0, 0, 0]} color="#9C8872" />
          </group>
        ))}
      </group>

      <group position={[0.46, 0, -1.24]}>
        <Box size={[1.38, 0.52, 0.46]} pos={[0, 0.52, 0]} color="#5A402E" />
        {[-0.58, 0.58].map((lx, i) =>
          [-0.18, 0.18].map((lz, j) => (
            <Cyl key={`con-leg-${i}-${j}`} r={0.025} r2={0.018} h={0.28} pos={[lx, 0.14, lz]} color="#3F2C1F" />
          ))
        )}
        <Box size={[0.03, 0.44, 0.42]} pos={[0.02, 0.52, 0]} color="#473224" />
        {Array.from({ length: 11 }).map((_, rIdx) => (
          <Box
            key={`con-lp-${rIdx}`}
            size={[0.018, 0.34, 0.34]}
            pos={[-0.56 + rIdx * 0.048, 0.48, 0.02]}
            rot={[0, 0, rIdx === 10 ? -0.14 : 0]}
            color={rIdx % 2 === 0 ? "#B86E52" : "#5A748C"}
          />
        ))}
        <Box size={[0.48, 0.14, 0.34]} pos={[0.34, 0.38, 0.02]} color="#343840" />
        <VintageTurntableUnit pos={[-0.26, 0.78, 0]} time={time} spinning />
        <group position={[0.24, 0.78, -0.02]}>
          <Box size={[0.28, 0.08, 0.22]} pos={[0, 0.04, 0]} color="#383C44" />
          {[-0.07, 0.0, 0.07].map((tx, tIdx) => (
            <mesh key={`vac-tube-${tIdx}`} position={[tx, 0.105, 0.02]} layers={LAYER_FX}>
              <cylinderGeometry args={[0.014, 0.014, 0.055, 10]} />
              <meshBasicMaterial color="#FFB85C" transparent opacity={tubeGlow} />
            </mesh>
          ))}
        </group>
        <RusticDryBranchVase pos={[0.52, 0.78, 0.02]} scale={0.86} />
      </group>

      <StuffedBookshelf pos={[2.32, 0, -1.78]} rotY={-0.18} w={1.12} h={2.04} />
      <pointLight position={[-0.15, 2.15, -1.25]} color="#F8B868" intensity={2.35} distance={7.4} decay={2} />
    </group>
  );
};

/**
 * Shot 15 — Warm Small Apartment Kitchen & Gooseneck Kettle Pour-Over Tea Ritual:
 * Tiled backsplash, open timber dish rack with stacked ceramic plates, copper pan,
 * warm enamel pendant lamp, countertop along back/right while hero stands cleanly in front
 * at [-0.22, 0, -0.78] pouring steaming hot water into a stoneware teacup.
 */
export const StovetopPourOverKettleWarmKitchenSet: React.FC<{ time: number }> = ({ time }) => {
  return (
    <group>
      <Box size={[7.2, 0.24, 6.0]} pos={[0, -0.12, -0.2]} color="#53453A" />
      {Array.from({ length: 10 }).map((_, tIdx) => (
        <Box
          key={`kit-tile-${tIdx}`}
          size={[0.025, 0.01, 5.6]}
          pos={[-2.7 + tIdx * 0.60, 0.005, -0.2]}
          color="#3E332B"
          shadow={false}
        />
      ))}
      <Box size={[7.2, 3.75, 0.22]} pos={[0, 1.88, -2.35]} color="#6E6356" />
      <Box size={[0.22, 3.75, 6.0]} pos={[-3.25, 1.88, -0.2]} color="#5E5448" />
      <Box size={[0.22, 3.75, 6.0]} pos={[3.25, 1.88, -0.2]} color="#5A5045" />
      <RoomTrim w={6.5} d={5.6} h={3.7} backZ={-2.35} leftX={-3.25} color="#46362A" />

      <group position={[0.15, 0, -1.68]}>
        <Box size={[3.85, 0.88, 0.62]} pos={[0, 0.44, 0]} color="#584333" />
        <Box size={[3.95, 0.055, 0.68]} pos={[0, 0.90, 0.02]} color="#8C7E6E" />
        {[-1.35, -0.45, 0.45, 1.35].map((dx, dIdx) => (
          <Box key={`cab-door-${dIdx}`} size={[0.82, 0.72, 0.03]} pos={[dx, 0.43, 0.32]} color="#4B382A" />
        ))}
        <Box size={[0.72, 0.04, 0.46]} pos={[-0.95, 0.93, 0.02]} color="#2A2E35" />
        <mesh position={[-0.95, 0.955, 0.02]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
          <ringGeometry args={[0.08, 0.11, 20]} />
          <meshBasicMaterial color="#7AB4F2" transparent opacity={0.68} />
        </mesh>

        <Cyl r={0.085} r2={0.068} h={0.18} pos={[0.04, 1.02, 0.10]} color="#B89862" />
        <Cyl r={0.012} h={0.20} pos={[0.15, 1.04, 0.10]} rot={[0, 0, -0.78]} color="#B89862" />
        <DrinkMugProp pos={[0.30, 0.93, 0.10]} seed={4151} steam time={time} />
        {[-0.22, -0.38].map((jx, jIdx) => (
          <group key={`jar-${jIdx}`} position={[jx, 0.93, -0.12]}>
            <Cyl r={0.055} h={0.15} pos={[0, 0.075, 0]} color={jIdx === 0 ? "#C8B89E" : "#8A9C8E"} />
            <Cyl r={0.058} h={0.03} pos={[0, 0.16, 0]} color="#4E3B2C" />
          </group>
        ))}
      </group>

      <group position={[0.15, 1.86, -2.12]}>
        <Box size={[2.85, 0.045, 0.28]} pos={[0, 0, 0]} color="#5A4332" />
        {Array.from({ length: 7 }).map((_, pIdx) => (
          <Cyl
            key={`plate-${pIdx}`}
            r={0.13}
            h={0.018}
            pos={[-1.05 + pIdx * 0.065, 0.15, 0.02]}
            rot={[0, 0, Math.PI / 2 - 0.12]}
            color="#E6DFD2"
          />
        ))}
        {[-0.25, 0.02, 0.28].map((bx, bIdx) => (
          <Cyl key={`bowl-${bIdx}`} r={0.085} r2={0.055} h={0.07} pos={[bx, 0.06, 0.02]} color="#D8CFC0" />
        ))}
        <Cyl r={0.15} h={0.035} pos={[0.92, -0.26, 0.06]} rot={[Math.PI / 2, 0, 0]} color="#A86B46" />
        <Box size={[0.03, 0.22, 0.02]} pos={[0.92, -0.06, 0.06]} color="#352B24" />
      </group>

      <group position={[-0.05, 2.74, -1.05]}>
        <Cyl r={0.01} h={0.86} pos={[0, 0.43, 0]} color="#28231F" />
        <Cyl r={0.20} r2={0.06} h={0.14} pos={[0, 0.04, 0]} color="#4E685A" />
        <mesh position={[0, -0.04, 0]} layers={LAYER_FX}>
          <sphereGeometry args={[0.055, 10, 8]} />
          <meshBasicMaterial color="#FFE5AA" />
        </mesh>
      </group>
      <pointLight position={[-0.05, 2.38, -0.95]} color="#F5C682" intensity={2.15} distance={6.8} decay={2} />

      <group position={[-2.06, 0, 1.56]}>
        <Box size={[0.72, 3.5, 0.22]} pos={[0, 1.75, 0]} color="#2B211A" />
      </group>
      <group position={[2.12, 0, 1.62]}>
        <Box size={[0.62, 2.15, 0.48]} pos={[0, 1.08, 0]} color="#362A21" />
      </group>
    </group>
  );
};

/**
 * Shot 16 — Twilight Armchair by the Window Listening to Vinyl & Dry-Branch Vase:
 * Hero sits peacefully in cushioned mid-century wooden armchair at [-0.42, 0.10, -0.94]
 * (open floor in front; tea stool to the side at [0.24, 0, -0.92] and record console at [0.96, 0, -1.14]).
 */
export const WindowArmchairListeningVinylTwilightSet: React.FC<{ time: number }> = ({ time }) => {
  const ringPhase = (time * 0.38) % 1;
  return (
    <group>
      <Box size={[7.8, 0.24, 6.4]} pos={[0, -0.12, -0.25]} color="#4B392C" />
      <Box size={[2.8, 0.016, 1.85]} pos={[-0.12, 0.008, -0.88]} color="#6E5A4C" shadow={false} />
      <Box size={[7.8, 3.85, 0.22]} pos={[0, 1.92, -2.55]} color="#564C48" />
      <Box size={[0.22, 3.85, 6.4]} pos={[-3.45, 1.92, -0.25]} color="#4B423F" />
      <Box size={[0.22, 3.85, 6.4]} pos={[3.45, 1.92, -0.25]} color="#473E3C" />
      <RoomTrim w={6.9} d={6.0} h={3.8} backZ={-2.55} leftX={-3.45} color="#3B2D23" />

      <DetailedCityWindow
        pos={[-1.42, 1.95, -2.41]}
        w={2.22}
        h={1.86}
        skyColor="#4A3C54"
        curtainColor="#6E5F58"
        frameColor="#523E30"
        isNight={false}
      />

      <mesh position={[-0.28, 0.014, -0.62]} rotation={[-Math.PI / 2, 0, -0.24]} layers={LAYER_FX}>
        <planeGeometry args={[1.45, 1.85]} />
        <meshBasicMaterial color="#F2B86E" transparent opacity={0.16} />
      </mesh>

      <group position={[-0.42, 0, -0.98]} rotation={[0, 0.24, 0]}>
        <Box size={[0.64, 0.12, 0.56]} pos={[0, 0.40, 0]} color="#6A7668" />
        <Box size={[0.62, 0.54, 0.12]} pos={[0, 0.70, -0.22]} rot={[-0.14, 0, 0]} color="#5E6A5C" />
        <Box size={[0.07, 0.05, 0.54]} pos={[-0.33, 0.60, 0.02]} color="#58402E" />
        <Box size={[0.07, 0.05, 0.54]} pos={[0.33, 0.60, 0.02]} color="#58402E" />
        {[-0.28, 0.28].map((lx, i) =>
          [-0.22, 0.22].map((lz, j) => (
            <Cyl key={`arm-leg-${i}-${j}`} r={0.026} h={0.40} pos={[lx, 0.20, lz]} color="#483425" />
          ))
        )}
      </group>

      <group position={[0.26, 0, -0.92]}>
        <Cyl r={0.20} h={0.04} pos={[0, 0.46, 0]} color="#644A36" />
        {[-0.11, 0.11].map((sx, sIdx) => (
          <Cyl key={`tea-leg-${sIdx}`} r={0.02} h={0.46} pos={[sx, 0.23, 0.08]} color="#463325" />
        ))}
        <Cyl r={0.02} h={0.46} pos={[0, 0.23, -0.11]} color="#463325" />
        <DrinkMugProp pos={[-0.02, 0.48, 0.02]} seed={4161} steam time={time} />
      </group>

      <group position={[1.06, 0, -1.18]} rotation={[0, -0.22, 0]}>
        <Box size={[1.28, 0.48, 0.44]} pos={[0, 0.50, 0]} color="#583E2D" />
        {[-0.54, 0.54].map((lx, i) =>
          [-0.17, 0.17].map((lz, j) => (
            <Cyl key={`c2-leg-${i}-${j}`} r={0.024} h={0.26} pos={[lx, 0.13, lz]} color="#3D2B1E" />
          ))
        )}
        <VintageTurntableUnit pos={[-0.24, 0.74, 0]} time={time} spinning />
        <RusticDryBranchVase pos={[0.38, 0.74, 0.02]} scale={0.88} />
        {[0, 1].map((wIdx) => {
          const p = (ringPhase + wIdx * 0.5) % 1;
          return (
            <mesh key={`vinyl-ring-${wIdx}`} position={[-0.26, 0.96 + p * 0.55, 0.12]} layers={LAYER_FX}>
              <ringGeometry args={[0.14 + p * 0.46, 0.16 + p * 0.46, 28]} />
              <meshBasicMaterial color="#F2C888" transparent opacity={(1 - p) * 0.30} />
            </mesh>
          );
        })}
      </group>

      <StuffedBookshelf pos={[-2.52, 0, -1.96]} rotY={0.24} w={1.14} h={2.05} />
      <group position={[2.24, 0, -1.62]}>
        <Cyl r={0.16} h={0.04} pos={[0, 0.02, 0]} color="#3E322A" />
        <Cyl r={0.02} h={1.52} pos={[0, 0.78, 0]} color="#524032" />
        <Cyl r={0.22} r2={0.14} h={0.28} pos={[0, 1.58, 0]} color="#D8C49E" />
      </group>
      <pointLight position={[1.95, 1.55, -1.35]} color="#F4C27C" intensity={1.85} distance={6.6} decay={2} />
    </group>
  );
};

/**
 * Shot 17 — Quiet Night Study Desk, Face-Down Phone & Green Banker's Lamp Journal:
 * Open-4-leg walnut desk at deskX = 0, deskZ = -0.96, deskD = 0.66 (back edge -1.29;
 * hero seated cleanly behind at [-0.04, 0.10, -1.41], chair at [-0.04, 0, -1.43] — ZERO desk clipping!).
 */
export const EveningDeskPoliteDeclineNotebookSet: React.FC<{ time: number }> = ({ time }) => {
  return (
    <group>
      <Box size={[7.6, 0.24, 6.2]} pos={[0, -0.12, -0.25]} color="#423429" />
      <Box size={[7.6, 3.8, 0.22]} pos={[0, 1.9, -2.55]} color="#363E4C" />
      <Box size={[0.22, 3.8, 6.2]} pos={[-3.35, 1.9, -0.25]} color="#2F3643" />
      <Box size={[0.22, 3.8, 6.2]} pos={[3.35, 1.9, -0.25]} color="#2C3340" />
      <RoomTrim w={6.7} d={5.8} h={3.75} backZ={-2.55} leftX={-3.35} color="#3B2E24" />

      <DetailedCityWindow
        pos={[1.68, 1.94, -2.41]}
        w={2.05}
        h={1.78}
        skyColor="#1A2438"
        curtainColor="#4A5468"
        frameColor="#78808E"
        isNight
      />
      <WallPosterCluster pos={[-1.42, 2.02, -2.42]} />
      <WallACUnit pos={[-1.45, 3.12, -2.38]} />
      <LivedInBed pos={[-2.18, 0, -0.58]} rotY={Math.PI / 2} seed={4171} />

      <group position={[0, 0, -0.96]}>
        <Box size={[1.48, 0.055, 0.66]} pos={[0, 0.74, 0]} color="#5C4433" />
        {[-0.64, 0.64].map((lx, i) =>
          [-0.26, 0.26].map((lz, j) => (
            <Box key={`dsk-leg-${i}-${j}`} size={[0.058, 0.72, 0.058]} pos={[lx, 0.36, lz]} color="#3D2C20" />
          ))
        )}
        <Box size={[0.38, 0.02, 0.26]} pos={[-0.04, 0.778, 0.04]} rot={[0, 0.04, 0]} color="#F2EBDC" />
        <Cyl r={0.007} h={0.14} pos={[0.18, 0.782, 0.06]} rot={[0, -0.32, Math.PI / 2]} color="#9E7E4E" />
        <Box size={[0.09, 0.016, 0.16]} pos={[-0.48, 0.776, 0.06]} rot={[0, -0.24, 0]} color="#242932" />
        <group position={[0.46, 0.77, -0.10]}>
          <Cyl r={0.075} h={0.025} pos={[0, 0.012, 0]} color="#9E8250" />
          <Cyl r={0.014} h={0.26} pos={[0, 0.14, -0.02]} color="#9E8250" />
          <Box size={[0.22, 0.08, 0.12]} pos={[0, 0.27, 0.02]} rot={[0.18, 0, 0]} color="#3E6E54" />
          <mesh position={[0, 0.23, 0.03]} layers={LAYER_FX}>
            <sphereGeometry args={[0.035, 8, 8]} />
            <meshBasicMaterial color="#FFE5A8" />
          </mesh>
        </group>
        <DrinkMugProp pos={[0.28, 0.77, 0.12]} seed={4172} steam time={time} />
      </group>

      <group position={[-0.04, 0, -1.43]}>
        <Box size={[0.44, 0.045, 0.42]} pos={[0, 0.45, 0]} color="#4E3A2C" />
        <Box size={[0.44, 0.44, 0.045]} pos={[0, 0.69, -0.19]} color="#453326" />
        {[-0.18, 0.18].map((lx, i) =>
          [-0.17, 0.17].map((lz, j) => (
            <Box key={`s17-cleg-${i}-${j}`} size={[0.042, 0.44, 0.042]} pos={[lx, 0.22, lz]} color="#36281E" />
          ))
        )}
      </group>

      <group position={[2.22, 0, -1.78]} rotation={[0, -0.25, 0]}>
        <Box size={[0.88, 0.76, 0.42]} pos={[0, 0.38, 0]} color="#523D2E" />
        <RusticDryBranchVase pos={[0, 0.76, 0]} scale={0.86} />
      </group>

      <pointLight position={[0.32, 1.32, -0.92]} color="#F6C87E" intensity={1.55} distance={4.8} decay={2} />
    </group>
  );
};

/**
 * Shot 18 — Breezy Night Rooftop Terrace Overlooking Glowing City Horizon:
 * Warm self-possessed room glowing softly behind french terrace doors on left,
 * stone parapet & timber handrail, warm lantern & teacup as hero looks peacefully over the city.
 */
export const TerraceTeacupListeningToCityHazeSet: React.FC<{ time: number }> = ({ time }) => {
  return (
    <group>
      <mesh position={[0, 7.5, -18.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#161E2E" />
      </mesh>
      <mesh position={[0, 1.9, -18.0]} layers={LAYER_FX}>
        <planeGeometry args={[68, 7.2]} />
        <meshBasicMaterial color="#3A425C" transparent opacity={0.38} />
      </mesh>

      <Box size={[10.8, 0.28, 5.6]} pos={[0, -0.14, -0.2]} color="#474340" />
      {Array.from({ length: 14 }).map((_, pIdx) => (
        <Box
          key={`ter-tile-${pIdx}`}
          size={[0.025, 0.01, 5.2]}
          pos={[-4.55 + pIdx * 0.70, 0.005, -0.2]}
          color="#33302D"
          shadow={false}
        />
      ))}

      <group position={[0, 0, -1.52]}>
        <Box size={[10.8, 0.62, 0.28]} pos={[0, 0.31, 0]} color="#56514C" />
        <Box size={[10.8, 0.06, 0.12]} pos={[0, 0.98, 0]} color="#5C4534" />
        {Array.from({ length: 19 }).map((_, bIdx) => (
          <Cyl key={`ter-post-${bIdx}`} r={0.016} h={0.34} pos={[-4.5 + bIdx * 0.50, 0.79, 0]} color="#2B313C" />
        ))}
      </group>

      <group position={[-2.55, 0, -0.45]} rotation={[0, 0.42, 0]}>
        <Box size={[1.85, 2.85, 0.28]} pos={[0, 1.42, 0]} color="#3E4450" />
        <mesh position={[0, 1.32, 0.15]} layers={LAYER_FX}>
          <planeGeometry args={[1.38, 2.24]} />
          <meshBasicMaterial color="#EAB872" transparent opacity={0.76} />
        </mesh>
        <Box size={[0.06, 2.30, 0.06]} pos={[0, 1.32, 0.16]} color="#4A382B" />
      </group>

      <group position={[1.85, 0, -0.88]} rotation={[0, -0.18, 0]}>
        <Box size={[1.18, 0.06, 0.44]} pos={[0, 0.45, 0]} color="#5E4736" />
        <Box size={[0.07, 0.44, 0.38]} pos={[-0.48, 0.22, 0]} color="#353B45" />
        <Box size={[0.07, 0.44, 0.38]} pos={[0.48, 0.22, 0]} color="#353B45" />
        <Box size={[0.16, 0.24, 0.16]} pos={[0.32, 0.60, 0]} color="#383E48" />
        <mesh position={[0.32, 0.60, 0]} layers={LAYER_FX}>
          <sphereGeometry args={[0.055, 10, 8]} />
          <meshBasicMaterial color="#FFE2A2" />
        </mesh>
      </group>

      <DrinkMugProp pos={[0.32, 1.01, -1.50]} seed={4181} steam time={time} />

      <UrbanApartmentFacade pos={[-5.6, 3.8, -12.4]} width={9.8} height={7.6} seed={4182} isNight floors={4} cols={4} />
      <UrbanApartmentFacade pos={[4.8, 3.8, -12.8]} width={10.4} height={7.6} seed={4183} isNight floors={4} cols={5} />
      <OverheadWires y={4.5} spanX={13.5} zPositions={[-4.6, -8.2]} sag={0.46} />

      {Array.from({ length: 12 }).map((_, lIdx) => (
        <mesh key={`distant-lamp-${lIdx}`} position={[-5.5 + lIdx * 1.0, 0.85, -9.8]} layers={LAYER_FX}>
          <circleGeometry args={[0.065, 10]} />
          <meshBasicMaterial color={lIdx % 3 === 0 ? "#9CC0EA" : "#F5C67E"} transparent opacity={0.78} />
        </mesh>
      ))}

      <pointLight position={[-1.85, 2.15, 0.25]} color="#F2BE78" intensity={1.75} distance={6.8} decay={2} />
    </group>
  );
};
