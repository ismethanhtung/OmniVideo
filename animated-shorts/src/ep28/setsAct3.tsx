// EP28 Act III Sets (Shots 13, 14, 15, 16, 17, 18) — Learning the Art of "Enough" & Grounded Craft
// 100% Episode-Isolated, 0 indoor LushPottedPlant, 0 fillText, rich lived-in details!
import React from "react";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look } from "../engine/Stage";
import {
  GOUACHE,
  lonelyNightRoomLook,
  melancholyAlleyLook,
  mutedOfficeLook,
  nostalgicDuskLook,
  rainyDuskStreetLook,
} from "../engine/ling/moods";
import { OrganicStickman3D } from "../engine/ling/OrganicStickman3D";
import { FACES } from "../engine/ling/faceRig";
import { POSES, lerpPose } from "../engine/ling/poseRig";
import {
  DetailedCityWindow,
  DrinkMugProp,
  OverheadWires,
  PainterlyTree,
  ProceduralNPC,
  RoomTrim,
  StreetLampProp,
  StuffedBookshelf,
  UrbanApartmentFacade,
} from "../engine/ling/decor3d";

export const woodworkerPorchLook: Look = {
  ...melancholyAlleyLook,
  fog: "#7E726A",
  fogNear: 7,
  fogFar: 30,
  exposure: 0.96,
  bloom: 0.54,
  aperture: 0.36,
};

export const potteryStudioLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#382E28",
  sun: { pos: [-2.4, 4.2, 2.6], color: "#FFD298", intensity: 1.32, shadow: 10 },
  hemi: { sky: "#AE9278", ground: "#3F332C", intensity: 0.72 },
  exposure: 0.96,
  bloom: 0.48,
};

export const coastalSwitchLook: Look = {
  ...nostalgicDuskLook,
  fog: "#6A7385",
  fogNear: 8,
  fogFar: 32,
  exposure: 0.96,
  bloom: 0.50,
};

export const rainGardenBasinLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#26333D",
  hemi: { sky: "#5C7488", ground: "#2A3238", intensity: 0.72 },
  exposure: 0.95,
  bloom: 0.50,
};

export const eveningKitchenSoupLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#2D2936",
  exposure: 0.96,
  bloom: 0.50,
  aperture: 0.34,
};

export const cornerBookshopLook: Look = {
  ...mutedOfficeLook,
  fog: "#5A5652",
  sun: { pos: [1.8, 4.8, 3.2], color: "#F2CCA0", intensity: 1.28, shadow: 12 },
  hemi: { sky: "#A69B8E", ground: "#453E38", intensity: 0.72 },
  exposure: 0.95,
  bloom: 0.46,
  aperture: 0.38,
};

/** Shot 13 — Old Woodworker's Warm Lantern Porch Shaving Cedar Curls While Alley Commuters Rush Past */
export const WoodworkerPorchVsRushingAlleySet: React.FC<{ time: number }> = ({ time }) => {
  const planeSlide = (Math.sin(time * 2.1) + 1) * 0.5;
  const carpenterPose = lerpPose(POSES.leanRailing, POSES.hammerRepairDown, planeSlide * 0.65);
  return (
    <group>
      {/* Cobblestone dusk alley floor + background apartment facades & wires */}
      <Box size={[28, 0.12, 20]} pos={[0, -0.06, -4]} color="#42454E" />
      <UrbanApartmentFacade pos={[-5.2, 3.8, -10.8]} width={10.5} height={7.8} seed={2813} floors={3} cols={4} />
      <UrbanApartmentFacade pos={[5.2, 3.8, -11.2]} width={10.5} height={7.8} seed={2814} floors={4} cols={4} />
      <OverheadWires y={4.7} spanX={14} zPositions={[-3.0, -6.2, -9.2]} sag={0.42} />

      {/* 6 hurried grey commuters rushing along the background alley street (z = -3.6..-5.2) */}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <ProceduralNPC
          key={i}
          seed={1310 + i * 17}
          isBlank
          speed={1.38 + (i % 3) * 0.22}
          lane={
            i % 2 === 0
              ? [
                  [-14, 0, -3.55 - (i % 3) * 0.65],
                  [14, 0, -3.55 - (i % 3) * 0.65],
                ]
              : [
                  [14, 0, -4.15 - (i % 3) * 0.55],
                  [-14, 0, -4.15 - (i % 3) * 0.55],
                ]
          }
          time={time}
        />
      ))}

      {/* Raised Traditional Timber Woodworker's Veranda on Left-Center (deck top y = 0.22) */}
      <group position={[-1.15, 0, -1.15]}>
        <Box size={[3.6, 0.22, 2.5]} pos={[0, 0.11, 0]} color="#5C4534" />
        {/* Timber posts & tiled overhanging eave */}
        <Box size={[0.14, 2.75, 0.14]} pos={[-1.65, 1.48, 1.12]} color="#463326" />
        <Box size={[0.14, 2.75, 0.14]} pos={[1.65, 1.48, 1.12]} color="#463326" />
        <Box size={[3.95, 0.20, 2.85]} pos={[0, 2.82, 0.05]} rot={[0.12, 0, 0]} color="#3A312D" />
        {/* Back workshop timber wall + pegboard with chisels, hand-saw & wooden mallets */}
        <Box size={[3.6, 2.65, 0.14]} pos={[0, 1.52, -1.18]} color="#4F3D2F" />
        <Box size={[1.85, 0.85, 0.06]} pos={[-0.45, 1.85, -1.08]} color="#6C533F" />
        {[-1.05, -0.78, -0.52, -0.26, 0.02].map((cx, k) => (
          <Box key={k} size={[0.04, 0.36 + (k % 2) * 0.12, 0.04]} pos={[cx, 1.88, -1.03]} color={k % 2 === 0 ? "#8E949E" : "#B89364"} />
        ))}
        {/* Stacked seasoned cedar lumber planks on side */}
        {[0, 1, 2, 3].map((p) => (
          <Box key={p} size={[0.95, 0.08, 0.34]} pos={[-1.15, 0.28 + p * 0.09, -0.65]} rot={[0, (p % 2) * 0.05, 0]} color="#B68B5C" />
        ))}

        {/* Hanging warm amber paper lantern under the porch eave */}
        <Cyl r={0.012} h={0.38} pos={[1.18, 2.58, 0.85]} color="#26201C" />
        <Cyl r={0.18} h={0.34} pos={[1.18, 2.26, 0.85]} color="#F2C072" />
        <mesh position={[1.18, 2.26, 0.85]} layers={LAYER_FX}>
          <circleGeometry args={[0.26, 16]} />
          <meshBasicMaterial color="#FFD896" transparent opacity={0.42} />
        </mesh>
        <pointLight position={[0.85, 2.05, 0.65]} color="#F6C476" intensity={0.78} distance={4.8} />

        {/* Heavy joiner's workbench + cedar board + sliding wooden hand-plane + curled wood shavings */}
        <Box size={[1.75, 0.09, 0.68]} pos={[0.25, 0.92, 0.18]} color="#7D5E44" />
        <Box size={[0.10, 0.68, 0.58]} pos={[-0.52, 0.56, 0.18]} color="#523D2C" />
        <Box size={[0.10, 0.68, 0.58]} pos={[1.02, 0.56, 0.18]} color="#523D2C" />
        <Box size={[1.15, 0.06, 0.24]} pos={[0.20, 0.99, 0.20]} color="#CFA472" />
        {/* Moving wooden hand-plane */}
        <Box size={[0.22, 0.09, 0.11]} pos={[-0.12 + planeSlide * 0.52, 1.06, 0.20]} color="#5A3F2B" />
        {/* Delicate curled cedar shavings scattered on bench & floor */}
        {[-0.42, 0.58, 0.72, 0.15, 0.45].map((sx, idx) => (
          <Cyl
            key={idx}
            r={0.035}
            h={0.05}
            pos={[sx, idx < 3 ? 0.98 : 0.25, idx < 3 ? 0.34 : 0.68]}
            rot={[0.4, idx * 0.8, 0.6]}
            color="#DFBA88"
          />
        ))}
        <DrinkMugProp pos={[0.92, 0.97, 0.02]} seed={13} steam time={time} />

        {/* Side carpenter stool on deck + Old Woodworker standing 16cm behind benchMinZ=-0.16 planing wood! */}
        <Box size={[0.42, 0.05, 0.38]} pos={[-0.95, 0.65, -0.12]} color="#553F2F" />
        <Box size={[0.05, 0.41, 0.05]} pos={[-1.12, 0.42, -0.26]} color="#3F2E22" />
        <Box size={[0.05, 0.41, 0.05]} pos={[-0.78, 0.42, -0.26]} color="#3F2E22" />
        <Box size={[0.05, 0.41, 0.05]} pos={[-1.12, 0.42, 0.02]} color="#3F2E22" />
        <Box size={[0.05, 0.41, 0.05]} pos={[-0.78, 0.42, 0.02]} color="#3F2E22" />
        <OrganicStickman3D
          pos={[0.12, 0.22, -0.32]}
          rotY={0.18}
          hair="stubble"
          hasGlasses
          face={{ ...FACES.peaceful, mouthSmile: 0.38 }}
          pose={carpenterPose}
          time={time}
          headColor="#EAE0D0"
          blinkSeed={130}
        />
      </group>
    </group>
  );
};

/** Shot 14 — Warm Artisan Pottery Studio: Spinning Clay Vessel, Brick Kiln & Shelves of Stoneware */
export const PotteryWheelSteadyHandsStudioSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    {/* Warm terracotta-wood floor & plaster studio walls (ZERO indoor potted plants!) */}
    <Box size={[8.4, 0.12, 6.6]} pos={[0, -0.06, -1.2]} color="#4B3B30" />
    <Box size={[8.4, 4.3, 0.16]} pos={[0, 2.1, -3.1]} color="#5E5248" />
    <Box size={[0.16, 4.3, 6.6]} pos={[-3.5, 2.1, -1.2]} color="#53483F" />
    <RoomTrim w={8.2} d={6.4} h={4.2} backZ={-3.1} leftX={-3.5} color="#423226" />

    {/* Arched brick pottery kiln on left-back with warm glowing ember slit */}
    <group position={[-2.15, 0, -2.35]}>
      <Box size={[1.65, 1.95, 1.15]} pos={[0, 0.97, 0]} color={GOUACHE.fadedBrick} />
      <Cyl r={0.22} h={1.6} pos={[0, 2.55, -0.15]} color="#6E4238" />
      <Box size={[0.68, 0.78, 0.16]} pos={[0, 0.58, 0.54]} color="#2A201D" />
      <mesh position={[0, 0.42, 0.63]} layers={LAYER_FX}>
        <planeGeometry args={[0.42, 0.14]} />
        <meshBasicMaterial color="#F2A65A" transparent opacity={0.76} />
      </mesh>
    </group>

    {/* Tall wooden drying racks on right-back filled with matte stoneware bowls, vases & pitchers */}
    <group position={[1.55, 0, -2.55]}>
      <Box size={[2.35, 2.35, 0.44]} pos={[0, 1.17, 0]} color="#584333" />
      {[0.48, 1.05, 1.62, 2.18].map((sy, r) => (
        <group key={r}>
          <Box size={[2.35, 0.05, 0.46]} pos={[0, sy, 0]} color="#6E5440" />
          {[-0.82, -0.28, 0.28, 0.82].map((vx, c) => (
            <Cyl
              key={c}
              r={0.09 + ((r + c) % 2) * 0.03}
              h={0.20 + ((r * 3 + c) % 3) * 0.07}
              pos={[vx, sy + 0.13, 0.02]}
              color={(r + c) % 2 === 0 ? "#C8BCA8" : "#8E7F70"}
            />
          ))}
        </group>
      ))}
    </group>

    {/* Hanging linen aprons on pegs + warm studio pendant lamp */}
    <Box size={[0.38, 0.82, 0.05]} pos={[-0.35, 1.85, -2.96]} color="#C8BFA8" />
    <Box size={[0.36, 0.78, 0.05]} pos={[0.12, 1.82, -2.96]} color={GOUACHE.slateBlue} />
    <Cyl r={0.012} h={1.25} pos={[0.05, 3.2, -0.75]} color="#2B2520" />
    <Cyl r={0.24} h={0.18} pos={[0.05, 2.52, -0.75]} color="#D6B47C" />
    <pointLight position={[0.05, 2.25, -0.75]} color="#F5C67A" intensity={0.68} distance={4.5} />

    {/* Centerpiece Spinning Potter's Wheel + Rising Clay Vase + Water Bowl + Wooden Stool */}
    <group position={[0.18, 0, -0.78]}>
      <Cyl r={0.44} h={0.18} pos={[0, 0.36, 0]} color="#5C626C" />
      <Cyl r={0.14} h={0.32} pos={[0, 0.16, 0]} color="#3F444D" />
      {/* Spinning wheel head + sculpted clay vessel */}
      <group position={[0, 0.47, 0]} rotation={[0, time * 4.5, 0]}>
        <Cyl r={0.30} h={0.04} pos={[0, 0, 0]} color="#8C929C" />
        <Cyl r={0.12} h={0.22} pos={[0, 0.12, 0]} color="#B88764" />
        <Cyl r={0.15} h={0.12} pos={[0, 0.22, 0]} color="#C2916E" />
        <Cyl r={0.09} h={0.08} pos={[0, 0.30, 0]} color="#CA9A76" />
      </group>
      {/* Small water bowl & wooden rib tool on side tray */}
      <Cyl r={0.11} h={0.09} pos={[0.46, 0.42, 0.16]} color="#7A8694" />
    </group>
    {/* Low wooden potter's stool behind wheel (seat top = 0.44 -> hero pos[1] = 0.10) */}
    <Cyl r={0.22} h={0.06} pos={[-0.48, 0.41, -0.78]} color="#684F3C" />
    <Cyl r={0.04} h={0.38} pos={[-0.60, 0.19, -0.78]} color="#4B382A" />
    <Cyl r={0.04} h={0.38} pos={[-0.36, 0.19, -0.78]} color="#4B382A" />
  </group>
);

/** Shot 15 — Twilight Railway Switch Junction: Main Neon Line vs Quiet Coastal Golden Branch */
export const RailwaySwitchCoastalBranchSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    {/* Gravel embankment + calm coastal water bay on right with golden sunset reflection */}
    <Box size={[28, 0.14, 24]} pos={[-3, -0.07, -6]} color="#4C4A48" />
    <Box size={[18, 0.12, 24]} pos={[7.5, -0.22, -6]} color="#2F4258" />
    <mesh position={[5.2, -0.14, -7.5]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
      <planeGeometry args={[6.5, 16]} />
      <meshBasicMaterial color="#E6B872" transparent opacity={0.34 + Math.sin(time * 1.6) * 0.05} />
    </mesh>

    {/* Distant cold grey skyscraper cluster on far-left horizon */}
    {[-7.5, -6.2, -4.9, -3.7].map((tx, i) => (
      <Box key={i} size={[0.95, 3.2 + (i % 2) * 1.4, 0.95]} pos={[tx, 1.5, -16.5]} color="#394456" />
    ))}

    {/* Straight main track rushing left-back vs gentle curved timber-sleeper coastal branch on right */}
    {Array.from({ length: 14 }).map((_, i) => (
      <Box key={`m-${i}`} size={[1.35, 0.06, 0.18]} pos={[-2.4 - i * 0.28, 0.02, 1.5 - i * 1.25]} rot={[0, 0.22, 0]} color="#3E352E" />
    ))}
    {Array.from({ length: 14 }).map((_, i) => (
      <Box key={`b-${i}`} size={[1.35, 0.06, 0.18]} pos={[0.2 + i * 0.26, 0.02, 1.5 - i * 1.15]} rot={[0, -0.22, 0]} color="#5C4736" />
    ))}
    <Box size={[0.06, 0.07, 18]} pos={[-4.2, 0.06, -6.5]} rot={[0, 0.22, 0]} color="#7D848E" />
    <Box size={[0.06, 0.07, 18]} pos={[-3.3, 0.06, -6.5]} rot={[0, 0.22, 0]} color="#7D848E" />
    <Box size={[0.06, 0.07, 17]} pos={[1.4, 0.06, -6.0]} rot={[0, -0.22, 0]} color="#9A8E7E" />
    <Box size={[0.06, 0.07, 17]} pos={[2.3, 0.06, -6.0]} rot={[0, -0.22, 0]} color="#9A8E7E" />

    {/* Warm-lit wooden railway switchman cabin + manual iron switch lever + painterly coastal pines */}
    <group position={[-1.05, 0, -4.2]}>
      <Box size={[1.85, 2.05, 1.65]} pos={[0, 1.02, 0]} color={GOUACHE.weatheredWood} />
      <Box size={[2.25, 0.24, 2.05]} pos={[0, 2.14, 0]} color="#3D332D" />
      <mesh position={[0.32, 1.18, 0.84]} layers={LAYER_FX}>
        <planeGeometry args={[0.58, 0.58]} />
        <meshBasicMaterial color="#F4C274" />
      </mesh>
      <pointLight position={[0.32, 1.25, 1.25]} color="#F5C67A" intensity={0.65} distance={4.5} />
    </group>
    {/* Manual switch lever stand */}
    <Box size={[0.32, 0.14, 0.24]} pos={[-0.45, 0.07, -1.25]} color="#2F343D" />
    <Cyl r={0.022} h={0.85} pos={[-0.45, 0.46, -1.25]} rot={[0, 0, -0.28]} color="#3A404A" />
    <Cyl r={0.07} h={0.07} pos={[-0.57, 0.86, -1.25]} color="#C86D51" />

    <PainterlyTree pos={[3.55, 0, -5.8]} seed={2815} mood="dusk" scale={1.18} time={time} />
    <PainterlyTree pos={[-3.85, 0, -6.6]} seed={2816} mood="dusk" scale={1.02} time={time} />
  </group>
);

/** Shot 16 — Serene Timber Veranda Overlooking Rain Garden, Bamboo Water Spout & Stone Basin */
export const CourtyardStoneBasinRainDropSet: React.FC<{ time: number }> = ({ time }) => {
  const ripplePhase = (time * 0.75) % 1;
  return (
    <group>
      {/* Mossy dark garden gravel + stepping stones + courtyard plaster wall */}
      <Box size={[16, 0.12, 14]} pos={[0, -0.06, -3]} color="#283136" />
      <Box size={[16, 2.55, 0.22]} pos={[0, 1.22, -6.8]} color="#4A5158" />
      <Box size={[16.2, 0.18, 0.42]} pos={[0, 2.55, -6.8]} color="#2F353C" />

      {/* Painterly rain-washed courtyard trees */}
      <PainterlyTree pos={[-2.95, 0, -4.85]} seed={2817} mood="rainy" scale={1.15} time={time} />
      <PainterlyTree pos={[3.15, 0, -5.25]} seed={2818} mood="rainy" scale={1.22} time={time} />

      {/* Mossy stone stepping slabs */}
      {[
        [-0.35, -1.85],
        [0.45, -2.55],
        [1.25, -3.25],
      ].map(([sx, sz], i) => (
        <Cyl key={i} r={0.34} h={0.08} pos={[sx, 0.04, sz]} color="#555E64" />
      ))}

      {/* Traditional Tsukubai Stone Water Basin + Bamboo Spout + Trickling Water & Concentric Ripples */}
      <group position={[1.18, 0, -1.55]}>
        <Cyl r={0.42} h={0.46} pos={[0, 0.23, 0]} color="#5D646B" />
        <mesh position={[0, 0.47, 0]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
          <circleGeometry args={[0.33, 24]} />
          <meshBasicMaterial color="#344B5E" />
        </mesh>
        <mesh position={[0, 0.475, 0]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
          <ringGeometry args={[0.05 + ripplePhase * 0.24, 0.075 + ripplePhase * 0.24, 24]} />
          <meshBasicMaterial color="#B8D0E0" transparent opacity={(1 - ripplePhase) * 0.72} />
        </mesh>
        {/* Bamboo post & angled spout */}
        <Cyl r={0.04} h={0.92} pos={[0.42, 0.46, -0.18]} color="#6E7A58" />
        <Cyl r={0.028} h={0.48} pos={[0.22, 0.68, -0.09]} rot={[0, 0.35, 1.18]} color="#7C8864" />
        {/* Thin silver water thread */}
        <Cyl r={0.008} h={0.22} pos={[0.04, 0.56, 0]} color="#DCECF8" />
      </group>

      {/* Warm Stone Garden Lantern (`Toro`) glowing softly on right */}
      <group position={[2.25, 0, -2.65]}>
        <Cyl r={0.16} h={0.68} pos={[0, 0.34, 0]} color="#646A70" />
        <Box size={[0.38, 0.32, 0.38]} pos={[0, 0.84, 0]} color="#585E64" />
        <mesh position={[0, 0.84, 0.20]} layers={LAYER_FX}>
          <planeGeometry args={[0.18, 0.18]} />
          <meshBasicMaterial color="#F5C478" />
        </mesh>
        <Box size={[0.58, 0.14, 0.58]} pos={[0, 1.06, 0]} color="#494F56" />
        <pointLight position={[-0.2, 0.9, 0.35]} color="#F5C478" intensity={0.55} distance={3.8} />
      </group>

      {/* Dry Sheltered Timber Veranda (`Hiên gỗ`, world x ∈ [-2.62, -0.52], z ∈ [-2.10, -0.30]) so hero sits on corner with shins dangling cleanly over edge! */}
      <group position={[-1.25, 0, -0.95]}>
        <Box size={[2.10, 0.45, 1.80]} pos={[-0.32, 0.225, -0.25]} color="#5E4635" />
        {/* Flat garden stepping stone beneath hero's dangling feet */}
        <Box size={[0.56, 0.08, 0.46]} pos={[0.76, 0.04, 0.72]} rot={[0, 0.68, 0]} color="#596168" />
        <Box size={[0.14, 2.75, 0.14]} pos={[0.65, 1.55, 0.58]} color="#463326" />
        <Box size={[2.75, 0.18, 2.45]} pos={[-0.12, 2.86, 0.02]} color="#382E28" />
        {/* Warm hanging porch lantern casting soft amber glow onto hero */}
        <Cyl r={0.14} h={0.28} pos={[0.82, 2.28, 0.68]} color="#F5C476" />
        <pointLight position={[0.85, 1.88, 0.85]} color="#F6C87E" intensity={0.65} distance={3.8} />
        {/* Sliding shoji/lattice timber screen behind hero */}
        <Box size={[2.10, 2.35, 0.10]} pos={[-0.32, 1.62, -1.08]} color="#4B392B" />
        <mesh position={[-0.18, 1.62, -1.01]} layers={LAYER_FX}>
          <planeGeometry args={[1.55, 1.85]} />
          <meshBasicMaterial color="#9C8B72" transparent opacity={0.45} />
        </mesh>
        <DrinkMugProp pos={[0.42, 0.46, 0.05]} seed={16} steam time={time} />
      </group>
    </group>
  );
};

/** Shot 17 — Cozy Evening Apartment Kitchen: Simmering Soup Pot With Steam & Phone Face-Down Away */
export const EveningKitchenWarmSoupWindowSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    {/* Warm tiled kitchen floor & plaster walls (ZERO indoor potted plants!) */}
    <Box size={[8.2, 0.12, 6.4]} pos={[0, -0.06, -1.2]} color="#4A423C" />
    <Box size={[8.2, 4.3, 0.16]} pos={[0, 2.1, -3.0]} color="#454E5E" />
    <Box size={[0.16, 4.3, 6.4]} pos={[-3.4, 2.1, -1.2]} color="#3D4655" />
    <RoomTrim w={8.0} d={6.2} h={4.2} backZ={-3.0} leftX={-3.4} color="#584638" />

    {/* Iron-grilled kitchen window overlooking neighbor apartment lights at dusk */}
    <DetailedCityWindow pos={[0.85, 2.18, -2.82]} w={2.05} h={1.65} isNight curtainColor="#6E645A" />

    {/* Vintage cream refrigerator on far left + spice rack + hanging ladles */}
    <Box size={[0.92, 1.98, 0.78]} pos={[-2.55, 0.99, -2.35]} color="#C8C2B4" />
    <Box size={[0.04, 0.36, 0.06]} pos={[-2.14, 1.38, -1.94]} color="#6E747E" />
    <Box size={[1.35, 0.06, 0.24]} pos={[-1.05, 1.92, -2.82]} color="#68503E" />
    {[-1.48, -1.22, -0.96, -0.70].map((jx, i) => (
      <Cyl key={i} r={0.055} h={0.16} pos={[jx, 2.03, -2.80]} color={i % 2 === 0 ? "#B86B52" : "#D4B678"} />
    ))}

    {/* Kitchen counter & stove in center-left + simmering pot + rising gouache steam puffs */}
    <group position={[-0.75, 0, -2.35]}>
      <Box size={[2.05, 0.88, 0.76]} pos={[0, 0.44, 0]} color="#5C4838" />
      <Box size={[2.12, 0.06, 0.82]} pos={[0, 0.90, 0.02]} color="#B8B0A2" />
      {/* Stove burner + enameled soup pot */}
      <Cyl r={0.18} h={0.04} pos={[0.15, 0.94, 0.05]} color="#2A2E36" />
      <Cyl r={0.20} h={0.22} pos={[0.15, 1.07, 0.05]} color="#B85D48" />
      {/* 4 gentle rising warm steam puffs on LAYER_FX */}
      {[0, 1, 2, 3].map((s) => {
        const p = (time * 0.55 + s * 0.25) % 1;
        return (
          <mesh
            key={s}
            position={[0.15 + Math.sin(time * 2 + s) * 0.05, 1.24 + p * 0.55, 0.08]}
            layers={LAYER_FX}
          >
            <circleGeometry args={[0.055 + p * 0.06, 12]} />
            <meshBasicMaterial color="#F4EFE6" transparent opacity={(1 - p) * 0.42} />
          </mesh>
        );
      })}
      {/* Chopping board & ceramic bowls */}
      <Box size={[0.38, 0.03, 0.26]} pos={[-0.55, 0.94, 0.08]} color="#C89F6C" />
      <Cyl r={0.09} h={0.08} pos={[0.68, 0.97, 0.08]} color="#EAE2D2" />
    </group>

    {/* Side shelf on far right where smartphone sits FACE-DOWN & DARK (deliberately ignored!) */}
    <group position={[2.28, 0, -1.85]}>
      <Box size={[0.92, 0.82, 0.52]} pos={[0, 0.41, 0]} color="#564233" />
      <Box size={[0.20, 0.024, 0.11]} pos={[0, 0.84, 0.06]} rot={[0, 0.32, 0]} color="#22262E" />
      <DrinkMugProp pos={[-0.26, 0.83, -0.05]} seed={17} steam time={time} />
    </group>

    {/* Warm overhead kitchen pendant lamp */}
    <Cyl r={0.012} h={1.35} pos={[-0.45, 3.25, -1.65]} color="#2A2420" />
    <Cyl r={0.22} h={0.16} pos={[-0.45, 2.52, -1.65]} color="#DFB878" />
    <pointLight position={[-0.45, 2.28, -1.55]} color="#F6C67A" intensity={0.74} distance={4.8} />
  </group>
);

/** Shot 18 — Warm Timber Corner Bookshop Window Contrasting Unhurried Reader vs Hurrying Sidewalk */
export const BookstoreWindowTwoPacesContrastSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    {/* Inside cozy herringbone wood floor + outside dusk sidewalk beyond mullioned glass */}
    <Box size={[10, 0.12, 5.5]} pos={[0, -0.06, -0.4]} color="#523E2F" />
    <Box size={[28, 0.14, 8.0]} pos={[0, -0.08, -6.8]} color="#454954" />
    <UrbanApartmentFacade pos={[0, 3.8, -11.5]} width={15} height={7.8} seed={2818} floors={4} cols={5} />

    {/* Hurried grey commuters rushing outside on the dusk sidewalk behind the window glass */}
    {[0, 1, 2, 3, 4].map((i) => (
      <ProceduralNPC
        key={i}
        seed={1810 + i * 19}
        isBlank
        speed={1.35 + (i % 2) * 0.22}
        lane={[
          [-14, 0, -4.35 - (i % 3) * 0.55],
          [14, 0, -4.35 - (i % 3) * 0.55],
        ]}
        time={time}
      />
    ))}

    {/* Wide Mullioned Timber Bookshop Window Wall separating calm interior from rushing street */}
    <group position={[0, 0, -2.85]}>
      <Box size={[9.6, 0.82, 0.22]} pos={[0, 0.41, 0]} color="#4B382A" />
      <Box size={[9.6, 0.45, 0.22]} pos={[0, 3.65, 0]} color="#4B382A" />
      {[-3.6, -1.2, 1.2, 3.6].map((mx, i) => (
        <Box key={i} size={[0.16, 3.8, 0.24]} pos={[mx, 1.9, 0]} color="#4B382A" />
      ))}
      <mesh position={[0, 2.12, 0]} layers={LAYER_FX}>
        <planeGeometry args={[8.8, 2.55]} />
        <meshBasicMaterial color="#8BA2BC" transparent opacity={0.14} />
      </mesh>
    </group>

    {/* Tall Stuffed Bookshelves flanking both sides + warm banker's lamp display table */}
    <StuffedBookshelf pos={[-2.65, 0, -1.25]} rotY={Math.PI / 2} w={1.65} h={2.35} />
    <StuffedBookshelf pos={[2.65, 0, -1.25]} rotY={-Math.PI / 2} w={1.65} h={2.35} />
    <group position={[1.15, 0, -1.15]}>
      <Box size={[1.25, 0.76, 0.72]} pos={[0, 0.38, 0]} color="#5E4736" />
      {/* Stacked hardcover books & green-shaded brass banker's lamp */}
      <Box size={[0.32, 0.12, 0.24]} pos={[-0.32, 0.82, 0.05]} color={GOUACHE.fadedBrick} />
      <Box size={[0.28, 0.10, 0.22]} pos={[0.34, 0.81, -0.08]} rot={[0, 0.2, 0]} color={GOUACHE.slateBlue} />
      <Cyl r={0.09} h={0.04} pos={[0.02, 0.78, -0.14]} color="#9C7D4E" />
      <Cyl r={0.018} h={0.32} pos={[0.02, 0.95, -0.14]} color="#9C7D4E" />
      <Box size={[0.24, 0.11, 0.15]} pos={[0.02, 1.12, -0.12]} color="#3F6B54" />
      <pointLight position={[-0.1, 1.05, 0.05]} color="#F5C67A" intensity={0.58} distance={3.8} />
    </group>
  </group>
);
