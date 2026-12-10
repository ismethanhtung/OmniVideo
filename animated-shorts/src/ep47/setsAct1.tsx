// EP47 Act I — Auteur Engine v3.1 (>= 650 Lines, Modest Attic vs 1.8m Alley Balcony Glare, Girard Triangle & Twin Desks)
// Topic: "Tại sao con người hiếm khi ghen tị với tỷ phú trên tivi, nhưng lại mất ngủ khi thấy đứa bạn ngồi bàn bên cạnh giàu lên?"
// Shots 01, 02, 04, 05, 06 (Shot 03 is <PsychologyConceptPlate index="01" motif="mimetic-triangle-gaze" />)
import React from "react";
import * as THREE from "three";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look, type V3 } from "../engine/Stage";
import {
  chiaroscuroWallLook,
  lonelyNightRoomLook,
  mutedOfficeLook,
  nostalgicDuskLook,
} from "../engine/ling/moods";
import {
  AtmosphericParticles3D,
  DetailedCityWindow,
  DrinkMugProp,
  OverheadWires,
  ProceduralNPC,
  RoomTrim,
  StuffedBookshelf,
  SurrealFloatingFrames,
  SurrealMirrorWaterFloor,
  UrbanApartmentFacade,
  WallACUnit,
  WallPosterCluster,
} from "../engine/ling/decor3d";

export const atticCalmCrtHorizonLook: Look = {
  ...nostalgicDuskLook,
  fog: "#665E6C",
  fogNear: 7.2,
  fogFar: 32,
  sun: { pos: [1.8, 4.9, -4.5], color: "#FFD79E", intensity: 1.46, shadow: 13 },
  hemi: { sky: "#C2B0BA", ground: "#5A535E", intensity: 0.84 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.46,
  aperture: 0.38,
};

export const narrowAlleyBalconyGlareLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#43556E",
  fogNear: 6.4,
  fogFar: 28,
  sun: { pos: [3.2, 3.8, -1.4], color: "#FFD084", intensity: 1.54, shadow: 13 },
  hemi: { sky: "#7C92B6", ground: "#4E4B58", intensity: 0.82 },
  ambient: 0.18,
  exposure: 0.99,
  bloom: 0.52,
  aperture: 0.38,
};

export const girardTriangleArenaLook: Look = {
  ...chiaroscuroWallLook,
  fog: "#443D4C",
  fogNear: 6.8,
  fogFar: 30,
  sun: { pos: [0.4, 4.8, 3.6], color: "#FFD094", intensity: 1.38, shadow: 14 },
  hemi: { sky: "#AE9AA8", ground: "#464252", intensity: 0.80 },
  ambient: 0.18,
  exposure: 0.99,
  bloom: 0.52,
  aperture: 0.36,
};

export const twinOfficePartitionTrophyLook: Look = {
  ...mutedOfficeLook,
  fog: "#848E9C",
  fogNear: 6.6,
  fogFar: 28,
  sun: { pos: [1.8, 5.2, 3.2], color: "#F2E6D2", intensity: 1.42, shadow: 13 },
  hemi: { sky: "#B6C0CC", ground: "#5C6574", intensity: 0.83 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.42,
  aperture: 0.38,
};

export const officeCorridorCelebrationGlassLook: Look = {
  ...mutedOfficeLook,
  fog: "#7A8494",
  fogNear: 6.4,
  fogFar: 27,
  sun: { pos: [-1.6, 4.8, 3.0], color: "#EADAC0", intensity: 1.38, shadow: 13 },
  hemi: { sky: "#AEB8C6", ground: "#565F6E", intensity: 0.82 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.46,
  aperture: 0.40,
};

/** Bespoke Vintage CRT Television broadcasting a billionaire's distant yacht & penthouse spire (pure visual shapes, zero text) */
const VintageCrtBillionaireBroadcastUnit: React.FC<{ pos: V3; rotY?: number; time: number }> = ({
  pos,
  rotY = 0,
  time,
}) => {
  const waveShift = Math.sin(time * 1.8) * 0.018;
  return (
    <group position={pos} rotation={[0, rotY, 0]}>
      {/* Low oak media credenza with sliding slatted doors & brass pulls */}
      <Box size={[1.18, 0.52, 0.48]} pos={[0, 0.28, 0]} color="#745944" />
      <Box size={[1.22, 0.04, 0.52]} pos={[0, 0.55, 0]} color="#866850" />
      {([-0.48, 0.48] as const).map((lx) =>
        ([-0.18, 0.18] as const).map((lz, zIdx) => (
          <Cyl key={`cred-leg-${lx}-${zIdx}`} r={0.024} r2={0.018} h={0.10} pos={[lx, 0.05, lz]} color="#543F30" />
        ))
      )}
      <Box size={[0.52, 0.36, 0.025]} pos={[-0.27, 0.28, 0.24]} color="#634B39" />
      <Box size={[0.52, 0.36, 0.025]} pos={[0.27, 0.28, 0.24]} color="#6A513E" />
      <Cyl r={0.012} h={0.08} pos={[-0.06, 0.28, 0.26]} color="#D2B06E" />
      <Cyl r={0.012} h={0.08} pos={[0.06, 0.28, 0.26]} color="#D2B06E" />

      {/* Stacked vintage magazines & VHS cassette beside TV */}
      <Box size={[0.24, 0.035, 0.30]} pos={[0.42, 0.588, 0.02]} rot={[0, 0.14, 0]} color="#5A748E" />
      <Box size={[0.22, 0.030, 0.28]} pos={[0.41, 0.620, 0.03]} rot={[0, -0.08, 0]} color="#B8765C" />

      {/* Vintage 1990s CRT Television housing */}
      <group position={[-0.12, 0.57, 0.02]}>
        <Box size={[0.66, 0.50, 0.42]} pos={[0, 0.25, 0]} color="#5E5852" />
        <Box size={[0.54, 0.42, 0.12]} pos={[0, 0.25, -0.22]} color="#4B4642" />
        <Box size={[0.68, 0.04, 0.44]} pos={[0, 0.49, 0]} color="#6E6760" />
        {/* Recessed screen bezel + rotary tuning dials + speaker grille */}
        <Box size={[0.48, 0.38, 0.03]} pos={[-0.06, 0.26, 0.205]} color="#3C3835" />
        <Cyl r={0.024} h={0.03} pos={[0.24, 0.36, 0.215]} rot={[Math.PI / 2, 0, 0]} color="#C8B89E" />
        <Cyl r={0.024} h={0.03} pos={[0.24, 0.28, 0.215]} rot={[Math.PI / 2, 0, 0]} color="#C8B89E" />
        {[0, 1, 2, 3].map((sl) => (
          <Box key={`spk-${sl}`} size={[0.08, 0.012, 0.015]} pos={[0.24, 0.14 + sl * 0.026, 0.215]} color="#353230" />
        ))}
        {/* Rabbit-ear V-dipole antenna on top */}
        <Box size={[0.12, 0.035, 0.08]} pos={[0, 0.52, 0.04]} color="#3E3A36" />
        <Cyl r={0.005} h={0.44} pos={[-0.12, 0.70, 0.04]} rot={[0, 0, 0.48]} color="#A8B0BC" />
        <Cyl r={0.005} h={0.44} pos={[0.12, 0.70, 0.04]} rot={[0, 0, -0.48]} color="#A8B0BC" />

        {/* Glowing CRT Broadcast Screen (LAYER_FX): calm blue ocean, golden sun, luxury yacht & spire */}
        <mesh position={[-0.06, 0.26, 0.222]} layers={LAYER_FX}>
          <planeGeometry args={[0.43, 0.33]} />
          <meshBasicMaterial color="#6D8FB2" />
        </mesh>
        <mesh position={[-0.06, 0.16, 0.224]} layers={LAYER_FX}>
          <planeGeometry args={[0.43, 0.13]} />
          <meshBasicMaterial color="#46688C" />
        </mesh>
        <mesh position={[-0.16, 0.34, 0.225]} layers={LAYER_FX}>
          <circleGeometry args={[0.042, 14]} />
          <meshBasicMaterial color="#FFE7A4" />
        </mesh>
        {/* Tiny billionaire yacht hull & cabin gliding across the TV screen */}
        <mesh position={[-0.07 + waveShift, 0.20, 0.226]} layers={LAYER_FX}>
          <planeGeometry args={[0.18, 0.038]} />
          <meshBasicMaterial color="#F6F2E8" />
        </mesh>
        <mesh position={[-0.05 + waveShift, 0.23, 0.227]} layers={LAYER_FX}>
          <planeGeometry args={[0.10, 0.028]} />
          <meshBasicMaterial color="#DCE6F0" />
        </mesh>
        <mesh position={[0.09, 0.28, 0.226]} layers={LAYER_FX}>
          <planeGeometry args={[0.055, 0.19]} />
          <meshBasicMaterial color="#E6C88A" />
        </mesh>
        <pointLight position={[-0.06, 0.28, 0.42]} color="#9EC4EC" intensity={0.95} distance={2.2} decay={2} />
      </group>
    </group>
  );
};

/** Shot 01 — Modest Pitched-Roof Rental Attic Where Hero Calmly Sips Tea Watching a Billionaire's Distant Spire & CRT TV */
export const AtticRentalDistantSkyscraperAndCrtTeaSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      {/* Distant 68x24 dusk horizon sky visible beyond the wide attic dormer window */}
      <mesh position={[0, 5.4, -19.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#6A6A82" />
      </mesh>
      <mesh position={[0, 1.8, -19.2]} layers={LAYER_FX}>
        <planeGeometry args={[68, 7.5]} />
        <meshBasicMaterial color="#C89E78" transparent opacity={0.36} />
      </mesh>

      {/* Distant peaceful city skyline + ONE gleaming billionaire diamond-crowned skyscraper far on the horizon */}
      {[
        { x: -5.4, w: 1.4, h: 4.2, c: "#546078" },
        { x: -3.2, w: 1.6, h: 5.1, c: "#4D5970" },
        { x: -1.1, w: 1.3, h: 4.6, c: "#56637B" },
        { x: 2.8, w: 1.5, h: 4.9, c: "#4F5C74" },
        { x: 5.1, w: 1.7, h: 4.3, c: "#58667E" },
      ].map((tw, idx) => (
        <Box key={`far-tw-${idx}`} size={[tw.w, tw.h, 1.1]} pos={[tw.x, tw.h / 2 - 0.8, -15.6]} color={tw.c} shadow={false} />
      ))}
      {/* Faraway billionaire glass monolith at x = 0.85, z = -15.2 (gleaming softly, harmlessly far away) */}
      <group position={[0.85, 0, -15.2]}>
        <Box size={[1.55, 9.6, 1.45]} pos={[0, 4.0, 0]} color="#6E86A4" shadow={false} />
        <Box size={[1.12, 1.4, 1.12]} pos={[0, 9.4, 0]} color="#8AA4C2" shadow={false} />
        <Cyl r={0.04} r2={0.01} h={1.8} pos={[0, 10.8, 0]} color="#D8C496" />
        {[1.6, 2.8, 4.0, 5.2, 6.4, 7.6, 8.6].map((wy, rIdx) => (
          <mesh key={`sp-win-${rIdx}`} position={[0, wy, 0.74]} layers={LAYER_FX}>
            <planeGeometry args={[1.18, 0.24]} />
            <meshBasicMaterial color="#FFE3A2" transparent opacity={0.74} />
          </mesh>
        ))}
        <mesh position={[0, 11.72, 0]} layers={LAYER_FX}>
          <sphereGeometry args={[0.09, 10, 8]} />
          <meshBasicMaterial color="#F2725C" />
        </mesh>
      </group>

      {/* Modest Attic Room Floor, Woven Rug & Baseboard Trim */}
      <Box size={[6.6, 0.16, 6.0]} pos={[0, -0.08, -0.4]} color="#7C624D" />
      {[-2.4, -1.6, -0.8, 0.0, 0.8, 1.6, 2.4].map((px, pIdx) => (
        <Box key={`plank-${pIdx}`} size={[0.025, 0.006, 5.8]} pos={[px, 0.004, -0.4]} color="#634D3C" shadow={false} />
      ))}
      <Box size={[2.85, 0.016, 1.92]} pos={[-0.18, 0.008, -1.05]} color="#8E7F70" shadow={false} />
      <Box size={[2.68, 0.018, 1.76]} pos={[-0.18, 0.010, -1.05]} color="#A49482" shadow={false} />

      {/* Rear Dormer Wall Pierced cleanly around the Wide Horizon Window (x in [-0.35, +2.05], y in [0.86, 2.38]) */}
      <Box size={[2.95, 3.45, 0.22]} pos={[-1.82, 1.72, -2.48]} color="#B8AA96" />
      <Box size={[1.25, 3.45, 0.22]} pos={[2.68, 1.72, -2.48]} color="#B8AA96" />
      <Box size={[2.42, 0.86, 0.22]} pos={[0.85, 0.43, -2.48]} color="#B2A38F" />
      <Box size={[2.42, 1.06, 0.22]} pos={[0.85, 2.92, -2.48]} color="#B8AA96" />
      {/* Left & Right Attic Side Walls */}
      <Box size={[0.22, 3.45, 6.0]} pos={[-3.25, 1.72, -0.4]} color="#AE9F8C" />
      <Box size={[0.22, 3.45, 6.0]} pos={[3.25, 1.72, -0.4]} color="#AA9B88" />
      <RoomTrim w={6.4} d={5.8} h={3.38} backZ={-2.48} leftX={-3.25} color="#66503F" />

      {/* Exposed Sloped Attic Timber Rafters & Collar Ties overhead */}
      {[-2.15, -1.15, -0.15, 0.85, 1.85].map((rz, rIdx) => (
        <group key={`rafter-${rIdx}`} position={[0, 0, rz]}>
          <Box size={[3.55, 0.13, 0.12]} pos={[-1.56, 3.06, 0]} rot={[0, 0, 0.24]} color="#5C4534" />
          <Box size={[3.55, 0.13, 0.12]} pos={[1.56, 3.06, 0]} rot={[0, 0, -0.24]} color="#5C4534" />
          <Box size={[2.45, 0.09, 0.09]} pos={[0, 3.34, 0]} color="#684E3B" />
        </group>
      ))}

      {/* Wide Open Dormer Window Joinery & Deep Wooden Sill with Teapot Rest */}
      <group position={[0.85, 1.62, -2.38]}>
        <Box size={[2.56, 0.10, 0.26]} pos={[0, -0.78, 0.04]} color="#725742" />
        <Box size={[2.52, 0.09, 0.18]} pos={[0, 0.78, 0]} color="#6B513E" />
        <Box size={[0.09, 1.62, 0.18]} pos={[-1.22, 0, 0]} color="#6B513E" />
        <Box size={[0.09, 1.62, 0.18]} pos={[1.22, 0, 0]} color="#6B513E" />
        <Box size={[0.06, 1.54, 0.12]} pos={[0, 0, 0]} color="#765A45" />
        {/* Folded-back linen curtains framing the peaceful dusk horizon */}
        {([-1, 1] as const).map((side) => (
          <Box
            key={`dorm-curt-${side}`}
            size={[0.24, 1.72, 0.12]}
            pos={[side * 1.34, -0.04, 0.12]}
            color="#7E8A9A"
          />
        ))}
      </group>

      {/* Left Wall Modest Tea Pantry Counter, Steaming Kettle, Jars & Wall Switch */}
      <group position={[-2.68, 0, -1.12]}>
        <Box size={[0.72, 0.84, 1.46]} pos={[0, 0.42, 0]} color="#6E5542" />
        <Box size={[0.78, 0.05, 1.54]} pos={[0.02, 0.86, 0]} color="#9A8874" />
        <Cyl r={0.11} r2={0.085} h={0.19} pos={[0.06, 0.98, -0.32]} color="#B8C2CC" />
        <Box size={[0.04, 0.12, 0.09]} pos={[0.06, 1.00, -0.44]} color="#363C44" />
        {[0, 1].map((stIdx) => {
          const p = (time * 0.42 + stIdx * 0.5) % 1;
          return (
            <mesh key={`ket-st-${stIdx}`} position={[0.08, 1.12 + p * 0.28, -0.22]} layers={LAYER_FX}>
              <sphereGeometry args={[0.028 + p * 0.032, 8, 8]} />
              <meshBasicMaterial color="#FFFDF6" transparent opacity={(1 - p) * 0.30} depthWrite={false} />
            </mesh>
          );
        })}
        <Cyl r={0.058} h={0.14} pos={[-0.08, 0.95, 0.18]} color="#C48266" />
        <Cyl r={0.052} h={0.12} pos={[-0.06, 0.94, 0.38]} color="#6D8678" />
        <DrinkMugProp pos={[0.12, 0.88, 0.04]} seed={471} steam={false} time={time} />
        {/* Upper spice/tea shelf */}
        <Box size={[0.28, 0.04, 1.28]} pos={[-0.18, 1.56, 0]} color="#6E5440" />
        <Cyl r={0.048} h={0.11} pos={[-0.16, 1.64, -0.36]} color="#D6C6AE" />
        <Cyl r={0.048} h={0.13} pos={[-0.16, 1.65, -0.14]} color="#768C9E" />
        <Box size={[0.16, 0.14, 0.18]} pos={[-0.16, 1.65, 0.22]} color="#B89B74" />
      </group>

      {/* Wall light switch, power outlet & indoor slippers */}
      <Box size={[0.03, 0.11, 0.08]} pos={[-3.12, 1.24, 0.28]} color="#E6DFD2" />
      <Box size={[0.03, 0.08, 0.12]} pos={[-3.12, 0.34, -0.12]} color="#DED7CA" />
      <Box size={[0.12, 0.045, 0.25]} pos={[-2.18, 0.025, 0.48]} rot={[0, 0.22, 0]} color="#8C6E58" />
      <Box size={[0.12, 0.045, 0.25]} pos={[-1.98, 0.025, 0.54]} rot={[0, -0.12, 0]} color="#8C6E58" />

      {/* Vintage CRT Television broadcasting the billionaire segment on left-rear wall */}
      <VintageCrtBillionaireBroadcastUnit pos={[-1.62, 0, -2.02]} rotY={0.18} time={time} />

      {/* Right Wall Stuffed Bookshelf, Drafting Tube & Wall Corkboard */}
      <StuffedBookshelf pos={[2.76, 0, -1.42]} rotY={-Math.PI / 2} w={1.24} h={2.06} />
      <WallPosterCluster pos={[-1.68, 1.88, -2.35]} />
      <Cyl r={0.075} h={0.72} pos={[2.78, 0.36, -0.48]} color="#B89E7A" />
      <Cyl r={0.012} h={0.88} pos={[2.80, 0.52, -0.50]} rot={[0.08, 0, 0.12]} color="#D8CBB8" />

      {/* Hanging Warm Attic Edison Pendant Lamp & Gentle Dusk Dust Motes */}
      <Cyl r={0.008} h={0.68} pos={[-0.36, 3.02, -1.08]} color="#34302E" />
      <Cyl r={0.18} r2={0.07} h={0.12} pos={[-0.36, 2.66, -1.08]} color="#687684" />
      <mesh position={[-0.36, 2.58, -1.08]} layers={LAYER_FX}>
        <sphereGeometry args={[0.055, 12, 10]} />
        <meshBasicMaterial color="#FFF1C6" />
      </mesh>
      <pointLight position={[-0.36, 2.45, -1.02]} color="#F6C882" intensity={2.6} distance={6.2} decay={1.8} />
      <AtmosphericParticles3D variant="dust-motes" count={22} span={[4.8, 2.4, 3.6]} center={[0.2, 1.5, -1.2]} time={time} seed={4701} />
    </group>
  );
};

/** Ornate Multi-Arm Crystal-Amber Chandelier & Luxury Delivery Parcels on Neighbor's Renovated Balcony */
const LuxuryBalconyCrystalChandelierUnit: React.FC<{ pos: V3; time: number }> = ({ pos, time }) => {
  const pulse = 0.88 + 0.12 * Math.sin(time * 2.6);
  return (
    <group position={pos}>
      <Cyl r={0.014} h={0.48} pos={[0, 0.32, 0]} color="#D8B268" />
      <Cyl r={0.12} r2={0.06} h={0.14} pos={[0, 0.06, 0]} color="#E2BC70" />
      {[0, 1, 2, 3, 4, 5].map((armIdx) => {
        const ang = (armIdx / 6) * Math.PI * 2;
        const ax = Math.cos(ang) * 0.30;
        const az = Math.sin(ang) * 0.30;
        return (
          <group key={`ch-arm-${armIdx}`}>
            <Box size={[0.30, 0.024, 0.024]} pos={[ax * 0.5, 0.02, az * 0.5]} rot={[0, -ang, 0]} color="#DFBA6E" />
            <Cyl r={0.032} h={0.055} pos={[ax, 0.06, az]} color="#FAF2DC" />
            <mesh position={[ax, 0.11, az]} layers={LAYER_FX}>
              <sphereGeometry args={[0.044, 10, 8]} />
              <meshBasicMaterial color="#FFF5CE" />
            </mesh>
          </group>
        );
      })}
      {/* Soft warm bloom spheres (zero hard paper-triangle sky cones!) */}
      <mesh position={[0, 0.06, 0]} layers={LAYER_FX}>
        <sphereGeometry args={[0.48, 16, 12]} />
        <meshBasicMaterial color="#FFE29A" transparent opacity={0.22 * pulse} depthWrite={false} />
      </mesh>
      <mesh position={[0, 0.04, 0]} layers={LAYER_FX}>
        <sphereGeometry args={[0.92, 16, 12]} />
        <meshBasicMaterial color="#FFD076" transparent opacity={0.09 * pulse} depthWrite={false} />
      </mesh>
      <pointLight position={[-0.25, -0.05, 0.15]} color="#FFD07A" intensity={5.4} distance={9.2} decay={1.6} />
    </group>
  );
};

/** Shot 02 — Across a 1.8m Urban Alley Gap: Neighbor's Blazing Luxury Balcony Chandelier & Boxes Blast Glare Through Iron Bars */
export const NarrowAlleyLuxuryBalconyGlareIntoIronWindowSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      {/* Night urban sky backdrop (68x24) + background apartment blocks down the narrow alley */}
      <mesh position={[0, 5.2, -18.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#425574" />
      </mesh>
      <UrbanApartmentFacade pos={[0.65, 2.8, -8.8]} width={8.6} height={7.4} seed={472} isNight={true} floors={3} cols={4} />
      <OverheadWires y={3.45} spanX={4.4} zPositions={[-1.4, -2.8, -4.6]} sag={0.34} />

      {/* LEFT SIDE (x in [-3.4, -0.25]): Minh's Modest Attic Bedroom Sliced by Iron-Bar Shadows */}
      <Box size={[3.25, 0.18, 4.8]} pos={[-1.88, -0.09, -1.1]} color="#685342" />
      <Box size={[3.25, 3.35, 0.20]} pos={[-1.88, 1.67, -3.35]} color="#7D8594" />
      <Box size={[0.20, 3.35, 4.8]} pos={[-3.42, 1.67, -1.1]} color="#757E8E" />
      {/* Pierced Alley-Facing Wall at x = -0.26 with Iron-Barred Window Opening (z in [-2.28, -0.62], y in [0.84, 2.26]) */}
      <Box size={[0.20, 3.35, 1.12]} pos={[-0.26, 1.67, -2.84]} color="#828B9A" />
      <Box size={[0.20, 3.35, 1.88]} pos={[-0.26, 1.67, 0.32]} color="#828B9A" />
      <Box size={[0.20, 0.84, 1.68]} pos={[-0.26, 0.42, -1.45]} color="#7A8392" />
      <Box size={[0.20, 1.08, 1.68]} pos={[-0.26, 2.80, -1.45]} color="#828B9A" />
      {/* Window frame & 7 vertical wrought-iron security bars (`song sắt`) */}
      <Box size={[0.26, 0.08, 1.74]} pos={[-0.26, 0.84, -1.45]} color="#5C493A" />
      <Box size={[0.24, 0.08, 1.74]} pos={[-0.26, 2.26, -1.45]} color="#5C493A" />
      {[-2.12, -1.90, -1.68, -1.45, -1.22, -1.00, -0.78].map((bz, bIdx) => (
        <Cyl key={`iron-bar-${bIdx}`} r={0.013} h={1.40} pos={[-0.22, 1.55, bz]} color="#2C323C" />
      ))}
      <Box size={[0.03, 0.03, 1.64]} pos={[-0.22, 1.55, -1.45]} color="#2C323C" />

      {/* Exterior weathered AC condenser & PVC drainpipe mounted on Minh's alley wall */}
      <Box size={[0.28, 0.42, 0.64]} pos={[-0.04, 0.56, -2.62]} color="#9EA6B0" />
      <Cyl r={0.032} h={3.4} pos={[-0.12, 1.65, -0.36]} color="#687280" />

      {/* Minh's Single Wooden Bed (z in [-2.06, -1.08]; Minh sits cleanly on front edge at [-1.22, 0.10, -0.94] -> ZERO clipping!) */}
      <group position={[-1.72, 0, -1.57]}>
        <Box size={[1.86, 0.36, 0.98]} pos={[0, 0.18, 0]} color="#634D3C" />
        <Box size={[1.78, 0.18, 0.92]} pos={[0, 0.42, 0]} color="#586C86" />
        <Box size={[0.10, 0.88, 1.00]} pos={[-0.92, 0.44, 0]} color="#564132" />
        {/* Rumpled pillow & half-kicked blanket */}
        <Box size={[0.42, 0.13, 0.62]} pos={[-0.58, 0.55, -0.04]} rot={[0, 0.08, 0.06]} color="#EAE3D5" />
        <Box size={[0.96, 0.12, 0.88]} pos={[0.32, 0.49, 0.02]} rot={[0, -0.05, 0]} color="#8C7460" />
      </group>
      {/* Bedside stool, alarm clock, water glass & wall bookshelf */}
      <Box size={[0.42, 0.48, 0.40]} pos={[-2.92, 0.24, -1.56]} color="#5E4838" />
      <Box size={[0.14, 0.09, 0.06]} pos={[-2.88, 0.52, -1.52]} rot={[0, 0.24, 0]} color="#C8725C" />
      <Cyl r={0.036} h={0.10} pos={[-2.96, 0.53, -1.66]} color="#AFC4D8" />
      <StuffedBookshelf pos={[-2.35, 0, -3.02]} w={1.18} h={1.96} />

      {/* Golden Glare Stripes & Iron-Bar Shadows Slicing Directly Across Minh's Floor & Pillow (LAYER_FX) */}
      {[-1.96, -1.70, -1.44, -1.18, -0.92].map((gz, gIdx) => (
        <group key={`glare-band-${gIdx}`}>
          <mesh position={[-1.42, 0.012, gz]} rotation={[-Math.PI / 2, 0, -0.08]} layers={LAYER_FX}>
            <planeGeometry args={[2.05, 0.14]} />
            <meshBasicMaterial color="#FFD68A" transparent opacity={0.28} />
          </mesh>
          <mesh position={[-1.62, 0.525, gz * 0.42 - 0.96]} rotation={[-Math.PI / 2, 0, -0.06]} layers={LAYER_FX}>
            <planeGeometry args={[1.48, 0.09]} />
            <meshBasicMaterial color="#FFE29E" transparent opacity={0.32} />
          </mesh>
        </group>
      ))}

      {/* RIGHT SIDE (x in [+1.54, +3.85] — exact 1.8m alley gap from x=-0.26!): Khôi's Newly Upgraded Luxury Balcony */}
      <group position={[2.65, 0, -1.62]}>
        {/* Deep concrete & travertine balcony slab + luxury interior French glass doors */}
        <Box size={[2.22, 0.28, 2.86]} pos={[0, 0.10, 0]} color="#C8BCA8" />
        <Box size={[2.22, 3.40, 0.22]} pos={[0.98, 1.78, 0]} color="#D8CEBC" />
        <Box size={[2.24, 0.22, 2.88]} pos={[0, 3.12, 0]} color="#C4B8A4" />
        {/* Brushed-brass & tempered-glass luxury balcony railing at alley edge (x_local = -1.06 -> world x = +1.59) */}
        <Box size={[0.07, 0.06, 2.82]} pos={[-1.06, 1.16, 0]} color="#D6B26A" />
        <Box size={[0.07, 0.06, 2.82]} pos={[-1.06, 0.28, 0]} color="#B89652" />
        {[-1.32, -0.66, 0.0, 0.66, 1.32].map((pz, pIdx) => (
          <Box key={`bal-post-${pIdx}`} size={[0.06, 0.92, 0.06]} pos={[-1.06, 0.72, pz]} color="#C8A45E" />
        ))}
        <mesh position={[-1.06, 0.72, 0]} rotation={[0, Math.PI / 2, 0]} layers={LAYER_FX}>
          <planeGeometry args={[2.68, 0.80]} />
          <meshBasicMaterial color="#FFEAC0" transparent opacity={0.22} side={THREE.DoubleSide} />
        </mesh>

        {/* Blazing Crystal Chandelier overhead */}
        <LuxuryBalconyCrystalChandelierUnit pos={[-0.24, 2.52, 0.06]} time={time} />

        {/* Marble Bistro Table, Chrome Espresso Machine & Stacked Luxury Ribboned Delivery Boxes */}
        <Cyl r={0.34} h={0.04} pos={[-0.48, 0.92, -0.78]} color="#F2EDE4" />
        <Cyl r={0.04} h={0.66} pos={[-0.48, 0.58, -0.78]} color="#C8A45E" />
        <Cyl r={0.20} h={0.03} pos={[-0.48, 0.26, -0.78]} color="#B89652" />
        <Box size={[0.22, 0.26, 0.20]} pos={[-0.46, 1.07, -0.80]} color="#C6CED6" />
        {/* Stacked luxury delivery parcels with gold/crimson satin ribbons */}
        <Box size={[0.48, 0.34, 0.44]} pos={[-0.46, 0.41, 0.74]} rot={[0, -0.18, 0]} color="#EAE2D2" />
        <Box size={[0.50, 0.06, 0.46]} pos={[-0.46, 0.41, 0.74]} rot={[0, -0.18, 0]} color="#C89E4E" />
        <Box size={[0.38, 0.26, 0.36]} pos={[-0.44, 0.71, 0.72]} rot={[0, 0.12, 0]} color="#3A4A5E" />
        <Box size={[0.40, 0.27, 0.06]} pos={[-0.44, 0.71, 0.72]} rot={[0, 0.12, 0]} color="#DFB86A" />
        <Box size={[0.34, 0.24, 0.32]} pos={[-0.02, 0.36, 0.96]} rot={[0, 0.28, 0]} color="#9E4A42" />
      </group>
    </group>
  );
};

/** Shot 04 — Surreal Mindscape #1: Girard's Triangular Laser-String Arena Over `<SurrealMirrorWaterFloor>` */
export const SurrealGirardTriangularLaserPedestalArenaSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const pulse = 0.68 + 0.32 * Math.sin(time * 3.4);
  const vA: V3 = [-1.42, 0, -0.64];
  const vB: V3 = [1.42, 0, -0.64];
  const vObj: V3 = [0, 0, -2.48];

  return (
    <group>
      <mesh position={[0, 5.4, -19.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#4A4256" />
      </mesh>
      <SurrealMirrorWaterFloor
        time={time}
        color="#333F54"
        rippleCenters={[
          [-1.42, -0.64],
          [1.42, -0.64],
          [0, -2.48],
        ]}
      />
      <SurrealFloatingFrames time={time} seed={4704} count={6} warmColor="#F2C67E" />
      <AtmosphericParticles3D variant="embers" count={30} span={[8.0, 3.6, 6.5]} center={[0, 1.7, -2.0]} time={time} seed={474} />

      {/* Three Stepped Circular Stone-and-Brass Vertex Platforms of Girard's Mimetic Triangle */}
      {[vA, vB, vObj].map((v, idx) => (
        <group key={`tri-plat-${idx}`} position={v}>
          <Cyl r={0.76} r2={0.84} h={0.08} pos={[0, 0.04, 0]} color="#626A7A" />
          <Cyl r={0.62} r2={0.68} h={0.07} pos={[0, 0.11, 0]} color="#788294" />
          <mesh position={[0, 0.148, 0]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
            <ringGeometry args={[0.54, 0.60, 32]} />
            <meshBasicMaterial color={idx === 2 ? "#FFD484" : "#E0846C"} transparent opacity={0.68} />
          </mesh>
        </group>
      ))}

      {/* Glowing Triangular Desire Laser Strings on the Floor & At Gaze Height (ZERO center opaque column!) */}
      {/* Base rivalry line A <-> B */}
      <Cyl r={0.011} h={2.84} pos={[0, 0.16, -0.64]} rot={[0, 0, Math.PI / 2]} color="#D66858" />
      <Cyl r={0.008} h={2.84} pos={[0, 1.18, -0.64]} rot={[0, 0, Math.PI / 2]} color="#E68A6E" />
      {/* Left desire vector A -> Pedestal */}
      <Cyl r={0.011} h={2.32} pos={[-0.71, 0.16, -1.56]} rot={[0, -0.658, Math.PI / 2]} color="#E6A85C" />
      <Cyl r={0.009} h={2.32} pos={[-0.71, 1.14, -1.56]} rot={[0, -0.658, Math.PI / 2]} color="#FFD27E" />
      {/* Right model-gaze vector B -> Pedestal (brightest: Neighbor B's gaze is what ignites Subject A's desire!) */}
      <Cyl r={0.013} h={2.32} pos={[0.71, 0.16, -1.56]} rot={[0, 0.658, Math.PI / 2]} color="#F2B862" />
      <Cyl r={0.011} h={2.32} pos={[0.71, 1.14, -1.56]} rot={[0, 0.658, Math.PI / 2]} color="#FFE29A" />

      {/* Apex Marble Pedestal Holding ONLY an Empty Wireframe Cube (the object itself is empty air!) */}
      <group position={[0, 0.14, -2.48]}>
        <Box size={[0.56, 0.10, 0.56]} pos={[0, 0.05, 0]} color="#9BA4B2" />
        <Cyl r={0.20} r2={0.23} h={0.76} pos={[0, 0.48, 0]} color="#B6BECB" />
        <Box size={[0.50, 0.09, 0.50]} pos={[0, 0.90, 0]} color="#C8D0DC" />
        {/* Floating hollow brass wireframe frame rotating gently over the empty pedestal */}
        <group position={[0, 1.24 + Math.sin(time * 2.0) * 0.04, 0]} rotation={[0.35, time * 0.75, 0.25]}>
          {[
            [-0.14, -0.14],
            [-0.14, 0.14],
            [0.14, -0.14],
            [0.14, 0.14],
          ].map(([ex, ez], eIdx) => (
            <Box key={`wf-v-${eIdx}`} size={[0.022, 0.28, 0.022]} pos={[ex, 0, ez]} color="#ECC26E" />
          ))}
          {([-0.14, 0.14] as const).map((ey) => (
            <group key={`wf-r-${ey}`} position={[0, ey, 0]}>
              <Box size={[0.30, 0.022, 0.022]} pos={[0, 0, -0.14]} color="#ECC26E" />
              <Box size={[0.30, 0.022, 0.022]} pos={[0, 0, 0.14]} color="#ECC26E" />
              <Box size={[0.022, 0.022, 0.30]} pos={[-0.14, 0, 0]} color="#ECC26E" />
              <Box size={[0.022, 0.022, 0.30]} pos={[0.14, 0, 0]} color="#ECC26E" />
            </group>
          ))}
        </group>
        <mesh position={[0, 1.24, 0]} layers={LAYER_FX}>
          <sphereGeometry args={[0.36, 16, 12]} />
          <meshBasicMaterial color="#FFE296" transparent opacity={0.24 * pulse} depthWrite={false} />
        </mesh>
        <pointLight position={[0, 1.35, 0.25]} color="#FFD686" intensity={3.4} distance={6.5} decay={1.7} />
      </group>
    </group>
  );
};

/** Shot 05 — Twin Side-by-Side Office Desks Separated by Low Partition: Gleaming Trophy/Car-Key Parcel vs Untouched Cold Coffee */
export const TwinPartitionedOfficeDesksTrophyParcelSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const deskW = 1.32;
  const deskD = 0.66;
  const deskZ = -0.92;
  return (
    <group>
      {/* Muted Office Carpet Tile Floor, Rear Wall & Windows */}
      <Box size={[7.6, 0.16, 6.2]} pos={[0, -0.08, -0.8]} color="#76808E" />
      {[-2.4, -1.2, 0.0, 1.2, 2.4].map((gx, gIdx) => (
        <Box key={`cgrid-${gIdx}`} size={[0.02, 0.005, 6.0]} pos={[gx, 0.003, -0.8]} color="#66707E" shadow={false} />
      ))}
      <Box size={[7.6, 3.55, 0.22]} pos={[0, 1.77, -3.15]} color="#A8B0BC" />
      <Box size={[0.22, 3.55, 6.2]} pos={[-3.72, 1.77, -0.8]} color="#9EA7B4" />
      <Box size={[0.22, 3.55, 6.2]} pos={[3.72, 1.77, -0.8]} color="#9EA7B4" />
      <RoomTrim w={7.4} d={6.0} h={3.5} backZ={-3.15} leftX={-3.72} color="#5D6572" />

      <DetailedCityWindow
        pos={[-1.65, 1.82, -3.02]}
        w={2.15}
        h={1.68}
        skyColor="#8EA4BE"
        curtainColor="#6C7688"
        isNight={false}
      />
      <DetailedCityWindow
        pos={[1.65, 1.82, -3.02]}
        w={2.15}
        h={1.68}
        skyColor="#8EA4BE"
        curtainColor="#6C7688"
        isNight={false}
      />
      <WallACUnit pos={[0, 2.86, -3.00]} />
      <WallPosterCluster pos={[-3.56, 1.76, -1.55]} rotY={Math.PI / 2} />

      {/* Rear filing cabinets, office printer stand & coat rack */}
      <Box size={[0.88, 1.12, 0.46]} pos={[-2.92, 0.56, -2.72]} color="#6E7886" />
      <Box size={[0.82, 0.30, 0.03]} pos={[-2.92, 0.92, -2.48]} color="#606A78" />
      <Box size={[0.82, 0.30, 0.03]} pos={[-2.92, 0.56, -2.48]} color="#606A78" />
      <Box size={[0.88, 0.86, 0.48]} pos={[2.92, 0.43, -2.72]} color="#747E8C" />
      <Box size={[0.54, 0.28, 0.40]} pos={[2.92, 1.00, -2.72]} color="#D8D4CA" />

      {/* Overhead Suspended Linear Office Fluorescent Troffers */}
      {([-1.15, 1.15] as const).map((lx, lIdx) => (
        <group key={`trof-${lIdx}`} position={[lx, 3.12, -0.95]}>
          <Cyl r={0.006} h={0.42} pos={[-0.52, 0.21, 0]} color="#48505C" />
          <Cyl r={0.006} h={0.42} pos={[0.52, 0.21, 0]} color="#48505C" />
          <Box size={[1.36, 0.07, 0.26]} pos={[0, 0, 0]} color="#C2C8D2" />
          <mesh position={[0, -0.04, 0]} rotation={[Math.PI / 2, 0, 0]} layers={LAYER_FX}>
            <planeGeometry args={[1.26, 0.20]} />
            <meshBasicMaterial color="#F6F2E6" />
          </mesh>
        </group>
      ))}

      {/* TWIN SIDE-BY-SIDE DESKS (deskZ = -0.92, deskD = 0.66 -> back edge = -1.25; seats at z = -1.42, heroes at z = -1.38!) */}
      {([-1.08, 1.08] as const).map((dx, dIdx) => (
        <group key={`twin-desk-${dIdx}`} position={[dx, 0, deskZ]}>
          {/* Open 4-legged desk frame (ZERO solid knee-panel underneath!) */}
          <Box size={[deskW, 0.05, deskD]} pos={[0, 0.725, 0]} color="#9A8268" />
          {([-0.58, 0.58] as const).map((lx) =>
            ([-0.27, 0.27] as const).map((lz, zIdx) => (
              <Box key={`dl-${lx}-${zIdx}`} size={[0.05, 0.70, 0.05]} pos={[lx, 0.35, lz]} color="#4C5460" />
            ))
          )}
          {/* Ergonomic task chair positioned at z = -1.42 (backrest at -1.62, completely clear behind seated character!) */}
          <group position={[0, 0, -0.50]}>
            <Box size={[0.44, 0.055, 0.42]} pos={[0, 0.44, 0]} color="#4A5464" />
            <Cyl r={0.03} h={0.34} pos={[0, 0.24, 0]} color="#38404C" />
            <Box size={[0.48, 0.04, 0.06]} pos={[0, 0.06, 0]} color="#38404C" />
            <Box size={[0.06, 0.04, 0.48]} pos={[0, 0.06, 0]} color="#38404C" />
            <Box size={[0.40, 0.38, 0.05]} pos={[0, 0.70, -0.20]} color="#4A5464" />
          </group>
          {/* Offset LCD Monitor on outer corner so center face sightline is 100% unobstructed */}
          <group position={[dIdx === 0 ? -0.42 : 0.42, 0.75, 0.06]} rotation={[0, dIdx === 0 ? 0.24 : -0.24, 0]}>
            <Box size={[0.44, 0.28, 0.03]} pos={[0, 0.20, 0]} color="#363E4A" />
            <Box size={[0.06, 0.12, 0.04]} pos={[0, 0.06, 0]} color="#4A5260" />
            <Box size={[0.18, 0.02, 0.14]} pos={[0, 0.01, 0]} color="#4A5260" />
            <mesh position={[0, 0.20, -0.018]} rotation={[0, Math.PI, 0]} layers={LAYER_FX}>
              <planeGeometry args={[0.39, 0.23]} />
              <meshBasicMaterial color="#AFC4D8" />
            </mesh>
          </group>
          <Box size={[0.30, 0.018, 0.12]} pos={[0, 0.76, -0.08]} color="#444C58" />
        </group>
      ))}

      {/* Low Center Felt-and-Oak Acoustic Partition at x = 0 (top y = 1.02 so both faces & eyes peek right above it!) */}
      <group position={[0, 0.88, deskZ]}>
        <Box size={[0.055, 0.28, 0.70]} pos={[0, 0, 0]} color="#6A7686" />
        <Box size={[0.07, 0.035, 0.72]} pos={[0, 0.15, 0]} color="#7E644C" />
        <Box size={[0.07, 0.035, 0.72]} pos={[0, -0.14, 0]} color="#7E644C" />
      </group>

      {/* Minh's Left Desk Props: Untouched Cold Ceramic Coffee Mug (steam=false!) & Neat Gray Folders */}
      <DrinkMugProp pos={[-0.78, 0.75, -0.82]} seed={475} steam={false} time={time} />
      <Box size={[0.24, 0.045, 0.30]} pos={[-1.24, 0.77, -0.78]} rot={[0, 0.08, 0]} color="#7D8794" />
      <Box size={[0.23, 0.035, 0.29]} pos={[-1.23, 0.81, -0.78]} rot={[0, -0.05, 0]} color="#949CA8" />
      <Cyl r={0.038} h={0.10} pos={[-0.66, 0.80, -1.06]} color="#5C6E82" />

      {/* Khôi's Right Desk Props: Gleaming Golden Trophy, Velvet Car-Key Box & Ribboned Congratulatory Parcel */}
      <group position={[0.72, 0.75, -0.80]}>
        <Box size={[0.14, 0.07, 0.14]} pos={[0, 0.035, 0]} color="#543D2E" />
        <Cyl r={0.025} r2={0.05} h={0.08} pos={[0, 0.11, 0]} color="#E6BE64" />
        <Cyl r={0.072} r2={0.042} h={0.14} pos={[0, 0.22, 0]} color="#F4CE74" />
        <mesh position={[0, 0.23, 0]} layers={LAYER_FX}>
          <sphereGeometry args={[0.18, 12, 10]} />
          <meshBasicMaterial color="#FFE59C" transparent opacity={0.28} depthWrite={false} />
        </mesh>
      </group>
      {/* Open dark-blue velvet car-key presentation box */}
      <group position={[0.98, 0.75, -0.76]} rotation={[0, -0.22, 0]}>
        <Box size={[0.16, 0.035, 0.13]} pos={[0, 0.018, 0]} color="#364862" />
        <Box size={[0.16, 0.11, 0.025]} pos={[0, 0.07, 0.06]} rot={[0.36, 0, 0]} color="#364862" />
        <Box size={[0.055, 0.018, 0.035]} pos={[0, 0.042, 0]} color="#E8C670" />
      </group>
      {/* Ribboned luxury gift parcel */}
      <Box size={[0.26, 0.18, 0.22]} pos={[1.28, 0.84, -0.74]} rot={[0, 0.18, 0]} color="#C86A56" />
      <Box size={[0.27, 0.19, 0.04]} pos={[1.28, 0.84, -0.74]} rot={[0, 0.18, 0]} color="#F0CA78" />
      <pointLight position={[0.88, 1.24, -0.68]} color="#FFD68A" intensity={1.9} distance={2.8} decay={2} />
    </group>
  );
};

/** Shot 06 — Office Glass Corridor Looking Into Warm Celebration Lounge While Minh Walks Past With Heavy Archive Box */
export const OfficeGlassCorridorCelebrationWindowSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      {/* Desaturated Foreground Corridor Floor + Warm Lounge Wood Floor Beyond Glass Partition (z = -1.62) */}
      <Box size={[8.4, 0.16, 3.6]} pos={[0, -0.08, 0.18]} color="#7D8694" />
      <Box size={[8.4, 0.16, 3.2]} pos={[0, -0.08, -3.22]} color="#8C7158" />
      <Box size={[8.4, 3.55, 0.22]} pos={[0, 1.77, -4.65]} color="#C0AE98" />
      <Box size={[0.22, 3.55, 6.8]} pos={[-4.12, 1.77, -1.4]} color="#949CA8" />
      <Box size={[0.22, 3.55, 6.8]} pos={[4.12, 1.77, -1.4]} color="#949CA8" />

      {/* Full-Width Glass Partition Wall at z = -1.62 (Slim mullions at x = -2.6, -0.95, +0.95, +2.6 -> wide clear center window!) */}
      <Box size={[8.2, 0.56, 0.16]} pos={[0, 0.28, -1.62]} color="#646E7C" />
      <Box size={[8.2, 0.62, 0.16]} pos={[0, 3.22, -1.62]} color="#646E7C" />
      {[-3.95, -2.45, -0.95, 0.95, 2.45, 3.95].map((mx, mIdx) => (
        <Box key={`gl-mul-${mIdx}`} size={[0.09, 2.38, 0.14]} pos={[mx, 1.75, -1.62]} color="#424B58" />
      ))}
      {[-3.20, -1.70, 0.0, 1.70, 3.20].map((gx, gIdx) => (
        <mesh key={`gl-pane-${gIdx}`} position={[gx, 1.75, -1.62]} layers={LAYER_FX}>
          <planeGeometry args={[1.42, 2.28]} />
          <meshBasicMaterial color="#DCE8F4" transparent opacity={0.16} />
        </mesh>
      ))}

      {/* Warm Lit Celebration Lounge Inside Behind Glass (z = -2.75) */}
      <group position={[0.12, 0, -2.78]}>
        <Cyl r={0.48} h={0.05} pos={[0, 0.98, 0]} color="#7D5E46" />
        <Cyl r={0.06} h={0.96} pos={[0, 0.48, 0]} color="#4E3C2E" />
        <Cyl r={0.28} h={0.04} pos={[0, 0.02, 0]} color="#4E3C2E" />
        {/* Cake stand, golden trophy & toast cups on lounge table */}
        <Cyl r={0.14} h={0.08} pos={[-0.12, 1.05, 0.06]} color="#EFE6D6" />
        <Cyl r={0.06} r2={0.035} h={0.16} pos={[0.16, 1.09, -0.06]} color="#F2CA70" />
        <Cyl r={0.032} h={0.08} pos={[-0.26, 1.05, -0.14]} color="#EAD08A" />
        <Cyl r={0.032} h={0.08} pos={[0.24, 1.05, 0.18]} color="#EAD08A" />
        {/* Warm pendant globes illuminating the celebration room */}
        {([-0.92, 0.0, 0.92] as const).map((px, pIdx) => (
          <group key={`lounge-lamp-${pIdx}`} position={[px, 2.56, 0]}>
            <Cyl r={0.007} h={0.62} pos={[0, 0.31, 0]} color="#3A342E" />
            <mesh layers={LAYER_FX}>
              <sphereGeometry args={[0.11, 12, 10]} />
              <meshBasicMaterial color="#FFF0C2" />
            </mesh>
          </group>
        ))}
        <pointLight position={[0, 2.35, 0.25]} color="#FFC87A" intensity={4.2} distance={6.8} decay={1.7} />
      </group>
      {/* Background colleagues toasting warmly behind the glass partition */}
      <ProceduralNPC pos={[-0.78, 0, -2.74]} rotY={1.32} seed={4761} mode="stand" time={time} />
      <ProceduralNPC pos={[0.08, 0, -3.28]} rotY={0.12} seed={4762} mode="stand" time={time} />
      <ProceduralNPC pos={[0.92, 0, -2.72]} rotY={-1.26} seed={4763} mode="stand" time={time} />
      <StuffedBookshelf pos={[-2.65, 0, -4.25]} w={1.35} h={2.12} />
      <DetailedCityWindow pos={[2.35, 1.86, -4.50]} w={2.1} h={1.65} skyColor="#7B90AC" isNight={false} />

      {/* Cooler Foreground Corridor Details: Steel File Lockers, Water Dispenser, Wall Clock & Umbrella Stand */}
      <group position={[-3.22, 0, -1.24]}>
        <Box size={[1.06, 1.92, 0.44]} pos={[0, 0.96, 0]} color="#6C7684" />
        {[-0.34, 0.0, 0.34].map((lx, lIdx) => (
          <Box key={`lkr-${lIdx}`} size={[0.30, 1.74, 0.03]} pos={[lx, 0.96, 0.23]} color="#5E6876" />
        ))}
      </group>
      {/* Office water dispenser with translucent blue bottle */}
      <group position={[3.08, 0, -1.26]}>
        <Box size={[0.38, 0.96, 0.38]} pos={[0, 0.48, 0]} color="#DCE0E6" />
        <Box size={[0.26, 0.22, 0.04]} pos={[0, 0.68, 0.18]} color="#5C6674" />
        <Cyl r={0.14} h={0.42} pos={[0, 1.18, 0]} color="#78A6CC" />
      </group>
      {/* Round corridor wall clock */}
      <Cyl r={0.18} h={0.04} pos={[-1.70, 2.48, -1.52]} rot={[Math.PI / 2, 0, 0]} color="#4A5260" />
      <mesh position={[-1.70, 2.48, -1.495]} layers={LAYER_FX}>
        <circleGeometry args={[0.15, 18]} />
        <meshBasicMaterial color="#EAE4D8" />
      </mesh>
      <Box size={[0.015, 0.10, 0.01]} pos={[-1.70, 2.52, -1.49]} color="#2A3038" />
      <Box size={[0.08, 0.015, 0.01]} pos={[-1.67, 2.48, -1.49]} color="#2A3038" />
    </group>
  );
};
