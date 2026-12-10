// EP42 Act I — Auteur Engine v3.0 (>= 620 Lines, Multi-Waypoint Hallway-to-Dining Reveal & Diverging Wall Shadows)
// Topic: "Sự tàn nhẫn êm ái của những cuộc ‘rời đi trong tâm tưởng’" (Quiet Quitting in Relationships)
// Shots 01, 02, 04, 05, 06 (Shot 03 is <PsychologyConceptPlate motif="diverging-dinner-shadows" />)
import React from "react";
import * as THREE from "three";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look, type V3 } from "../engine/Stage";
import {
  chiaroscuroWallLook,
  lonelyNightRoomLook,
  mutedOfficeLook,
  nostalgicDuskLook,
  rainyDuskStreetLook,
} from "../engine/ling/moods";
import {
  AtmosphericParticles3D,
  DetailedCityWindow,
  DrinkMugProp,
  OverheadWires,
  PainterlyTree,
  RoomTrim,
  StreetLampProp,
  StuffedBookshelf,
  SuitcaseProp,
  UrbanApartmentFacade,
  WallACUnit,
  WallPosterCluster,
} from "../engine/ling/decor3d";

export const warmSilentDiningHallwayLook: Look = {
  ...nostalgicDuskLook,
  fog: "#625C68",
  fogNear: 6.8,
  fogFar: 28,
  sun: { pos: [-1.8, 4.8, 3.2], color: "#FFD59A", intensity: 1.48, shadow: 13 },
  hemi: { sky: "#B8A8B2", ground: "#58525C", intensity: 0.84 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.48,
  aperture: 0.42,
};

export const politeKitchenTeaArchLook: Look = {
  ...mutedOfficeLook,
  fog: "#7C828E",
  fogNear: 6.5,
  fogFar: 27,
  sun: { pos: [2.2, 4.9, 3.0], color: "#F4D6A4", intensity: 1.42, shadow: 12 },
  hemi: { sky: "#B2BCC8", ground: "#5C606C", intensity: 0.83 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.44,
  aperture: 0.40,
};

export const divergingWallShadowDiningLook: Look = {
  ...chiaroscuroWallLook,
  fog: "#4B433E",
  fogNear: 7.0,
  fogFar: 28,
  sun: { pos: [0.2, 3.8, 4.4], color: "#FFD296", intensity: 1.36, shadow: 13 },
  hemi: { sky: "#BEA488", ground: "#4E4642", intensity: 0.80 },
  ambient: 0.18,
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.36,
};

export const midnightFridgeKitchenLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#465872",
  fogNear: 6.4,
  fogFar: 26,
  sun: { pos: [-2.8, 4.5, 2.8], color: "#C4DAF8", intensity: 1.34, shadow: 12 },
  hemi: { sky: "#7E96BE", ground: "#524E5A", intensity: 0.82 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.48,
  aperture: 0.38,
};

export const windyNightBalconyLaundryLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#485B76",
  fogNear: 6.8,
  fogFar: 30,
  sun: { pos: [-2.4, 5.2, 2.6], color: "#EAC690", intensity: 1.40, shadow: 14 },
  hemi: { sky: "#768CAE", ground: "#4A5468", intensity: 0.82 },
  ambient: 0.18,
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.38,
};

/** Shared Long Open-Underneath 4-Legged Walnut Dining Table (tableW=1.92, tableD=0.68; chairs at x=±1.16 facing inward -> ZERO table clipping!) */
const SharedImmaculateDiningTableUnit: React.FC<{ pos: V3; time: number; dimSteam?: boolean }> = ({
  pos,
  time,
  dimSteam = false,
}) => {
  const tableW = 1.92;
  const tableD = 0.68;
  return (
    <group position={pos}>
      {/* Woven linen runner rug under dining area */}
      <Box size={[2.96, 0.016, 1.56]} pos={[0, 0.008, 0]} color="#8C7E70" shadow={false} />
      <Box size={[2.82, 0.018, 1.42]} pos={[0, 0.010, 0]} color="#9E8F7E" shadow={false} />

      {/* Tabletop y=0.74 with open legroom underneath (4 corner legs only) */}
      <Box size={[tableW, 0.055, tableD]} pos={[0, 0.725, 0]} color="#765B46" />
      <Box size={[tableW - 0.08, 0.032, 0.22]} pos={[0, 0.756, 0]} color="#C8BEA8" />
      {([-0.88, 0.88] as const).map((lx) =>
        ([-0.27, 0.27] as const).map((lz, zIdx) => (
          <Box key={`leg-${lx}-${zIdx}`} size={[0.06, 0.70, 0.06]} pos={[lx, 0.35, lz]} color="#5A4434" />
        ))
      )}

      {/* Left & Right end dining chairs at x = ±1.18 (character hips sit at x = ±1.12, 16cm clear of table ends ±0.96!) */}
      {([-1, 1] as const).map((side) => {
        const cx = side * 1.18;
        return (
          <group key={`chair-${side}`} position={[cx, 0, 0]}>
            <Box size={[0.42, 0.05, 0.42]} pos={[0, 0.44, 0]} color="#68503E" />
            <Box size={[0.38, 0.03, 0.38]} pos={[0, 0.47, 0]} color="#A89886" />
            <Box size={[0.05, 0.44, 0.05]} pos={[-0.17, 0.22, -0.17]} color="#543F30" />
            <Box size={[0.05, 0.44, 0.05]} pos={[0.17, 0.22, -0.17]} color="#543F30" />
            <Box size={[0.05, 0.44, 0.05]} pos={[-0.17, 0.22, 0.17]} color="#543F30" />
            <Box size={[0.05, 0.44, 0.05]} pos={[0.17, 0.22, 0.17]} color="#543F30" />
            {/* Open vertical slat backrest behind outer edge */}
            <Box size={[0.045, 0.48, 0.045]} pos={[side * 0.18, 0.70, -0.16]} color="#5C4636" />
            <Box size={[0.045, 0.48, 0.045]} pos={[side * 0.18, 0.70, 0.16]} color="#5C4636" />
            <Box size={[0.04, 0.08, 0.38]} pos={[side * 0.18, 0.90, 0]} color="#68503E" />
            <Box size={[0.03, 0.05, 0.34]} pos={[side * 0.18, 0.72, 0]} color="#68503E" />
          </group>
        );
      })}

      {/* Two meticulously symmetric place settings at far opposite ends + cold center serving dishes */}
      {([-0.74, 0.74] as const).map((px, pIdx) => (
        <group key={`place-${pIdx}`} position={[px, 0.76, 0]}>
          <Box size={[0.28, 0.008, 0.34]} pos={[0, 0.004, 0]} color="#9B8E7E" shadow={false} />
          <Cyl r={0.078} r2={0.052} h={0.055} pos={[0, 0.032, -0.04]} color="#EAE3D5" />
          <Cyl r={0.062} r2={0.062} h={0.012} pos={[0, 0.052, -0.04]} color="#D6C6AE" />
          {/* Ceramic chopstick rest + untouched parallel chopsticks */}
          <Box size={[0.024, 0.014, 0.048]} pos={[px < 0 ? 0.10 : -0.10, 0.010, 0.11]} color="#7D8C84" />
          <Cyl
            r={0.004}
            h={0.21}
            pos={[px < 0 ? 0.04 : -0.04, 0.018, 0.10]}
            rot={[0, 0, Math.PI / 2]}
            color="#523C2C"
          />
          <Cyl
            r={0.004}
            h={0.21}
            pos={[px < 0 ? 0.04 : -0.04, 0.018, 0.122]}
            rot={[0, 0, Math.PI / 2]}
            color="#523C2C"
          />
          <Cyl r={0.036} r2={0.030} h={0.078} pos={[0, 0.042, -0.18]} color="#AFC0CE" />
        </group>
      ))}

      {/* Center untouched covered casserole, side vegetable plates & faint cooling steam */}
      <Cyl r={0.14} r2={0.11} h={0.07} pos={[0, 0.795, -0.02]} color="#C87E62" />
      <Cyl r={0.135} r2={0.04} h={0.035} pos={[0, 0.842, -0.02]} color="#B56D52" />
      <Cyl r={0.10} r2={0.08} h={0.024} pos={[-0.32, 0.774, 0.08]} color="#DCE0D8" />
      <Box size={[0.11, 0.022, 0.08]} pos={[-0.32, 0.790, 0.08]} color="#6E8B6B" />
      <Cyl r={0.10} r2={0.08} h={0.024} pos={[0.32, 0.774, -0.08]} color="#DCE0D8" />
      <Box size={[0.10, 0.024, 0.09]} pos={[0.32, 0.790, -0.08]} color="#C49A62" />

      {!dimSteam
        ? [0, 1].map((sIdx) => {
            const p = (time * 0.28 + sIdx * 0.5) % 1;
            return (
              <mesh
                key={`soup-steam-${sIdx}`}
                position={[Math.sin(p * 4 + sIdx) * 0.04, 0.88 + p * 0.24, -0.02]}
                layers={LAYER_FX}
              >
                <sphereGeometry args={[0.024 + p * 0.026, 8, 8]} />
                <meshBasicMaterial color="#FFF9EC" transparent opacity={(1 - p) * 0.18} depthWrite={false} />
              </mesh>
            );
          })
        : null}
    </group>
  );
};

/** Rounded dome pendant lamp (uses half-sphere dome + warm bulb halo — zero hard cone triangles!) */
const WarmDomePendantLamp: React.FC<{ pos: V3; cordLen?: number; intensity?: number }> = ({
  pos,
  cordLen = 0.92,
  intensity = 2.8,
}) => (
  <group position={pos}>
    <Cyl r={0.055} h={0.03} pos={[0, cordLen, 0]} color="#4A433C" />
    <Cyl r={0.008} h={cordLen} pos={[0, cordLen / 2, 0]} color="#36322E" />
    <mesh position={[0, 0, 0]} castShadow>
      <sphereGeometry args={[0.26, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.52]} />
      <meshStandardMaterial color="#C89E68" roughness={0.85} side={THREE.DoubleSide} />
    </mesh>
    <mesh position={[0, -0.03, 0]} layers={LAYER_FX}>
      <sphereGeometry args={[0.068, 12, 10]} />
      <meshBasicMaterial color="#FFF3CC" />
    </mesh>
    <mesh position={[0, -0.06, 0]} layers={LAYER_FX}>
      <sphereGeometry args={[0.30, 14, 10]} />
      <meshBasicMaterial color="#FFD896" transparent opacity={0.22} depthWrite={false} />
    </mesh>
    <pointLight position={[0, -0.14, 0]} color="#F8C980" intensity={intensity} distance={6.2} decay={1.8} />
  </group>
);

/** Shot 01 — Genkan Hallway Coat Rack & Angled-Away Slippers Gliding Past Foreground Bookshelf Into Long Silent Dinner Table */
export const HallwayArchwayToLongSilentDinnerTableSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const clockSwing = Math.sin(time * 2.1) * 0.14;
  return (
    <group>
      {/* Warm muted gouache hardwood floor + plaster walls */}
      <Box size={[12.4, 0.20, 8.6]} pos={[0, -0.10, -0.4]} color="#856D59" />
      {Array.from({ length: 16 }).map((_, idx) => (
        <Box
          key={`plank-${idx}`}
          size={[0.018, 0.006, 8.2]}
          pos={[-4.8 + idx * 0.64, 0.003, -0.4]}
          color="#5E4A3A"
          shadow={false}
        />
      ))}
      {/* Back dining room wall + left genkan corridor wall + right wall */}
      <Box size={[12.4, 3.8, 0.22]} pos={[0, 1.9, -2.55]} color="#B0A394" />
      <Box size={[0.22, 3.8, 8.6]} pos={[-4.65, 1.9, -0.4]} color="#9C9084" />
      <Box size={[0.22, 3.8, 8.6]} pos={[4.65, 1.9, -0.4]} color="#9E9286" />
      <RoomTrim w={9.3} d={8.2} h={3.65} backZ={-2.55} leftX={-4.65} color="#6C5848" />

      {/* FOREGROUND LEFT GENKAN ENTRYWAY (visible in opening camera waypoint at: 0..0.42!) */}
      <group position={[-2.68, 0, 1.48]}>
        {/* Lowered stone genkan threshold mat + wooden step trim */}
        <Box size={[1.64, 0.025, 1.16]} pos={[0, 0.012, 0.14]} color="#6E7682" />
        <Box size={[1.68, 0.05, 0.08]} pos={[0, 0.025, -0.44]} color="#5C4738" />
        {/* Two pairs of indoor slippers angled AWAY from each other (silent body-language clue!) */}
        <group position={[-0.48, 0.03, 0.08]} rotation={[0, 0.46, 0]}>
          <Box size={[0.11, 0.04, 0.24]} pos={[-0.07, 0, 0]} color="#586E84" />
          <Box size={[0.11, 0.04, 0.24]} pos={[0.07, 0, 0.02]} color="#586E84" />
        </group>
        <group position={[0.48, 0.03, 0.12]} rotation={[0, -0.52, 0]}>
          <Box size={[0.10, 0.04, 0.23]} pos={[-0.07, 0, 0.02]} color="#B47C66" />
          <Box size={[0.10, 0.04, 0.23]} pos={[0.07, 0, 0]} color="#B47C66" />
        </group>

        {/* Wooden wall coat rack with 5 brass pegs — two coats hung at the FAR opposite ends, middle 3 pegs bare */}
        <Box size={[1.46, 0.12, 0.05]} pos={[0, 1.66, -0.58]} color="#624C3B" />
        {[-0.56, -0.28, 0, 0.28, 0.56].map((px, pIdx) => (
          <Cyl
            key={`peg-${pIdx}`}
            r={0.014}
            h={0.09}
            pos={[px, 1.66, -0.52]}
            rot={[Math.PI / 2, 0, 0]}
            color="#C8A86C"
          />
        ))}
        {/* Left navy coat & right camel trench coat separated by 1.12m of empty pegs */}
        <Box size={[0.26, 0.72, 0.09]} pos={[-0.56, 1.26, -0.50]} rot={[0, 0, 0.04]} color="#4B5F78" />
        <Box size={[0.25, 0.74, 0.09]} pos={[0.56, 1.25, -0.50]} rot={[0, 0, -0.05]} color="#B89672" />

        {/* Low shoe cabinet + ceramic key dish with two separate keychains on opposite rims */}
        <Box size={[1.18, 0.76, 0.36]} pos={[0, 0.38, -0.50]} color="#6C5442" />
        <Box size={[0.54, 0.64, 0.03]} pos={[-0.28, 0.38, -0.31]} color="#5C4636" />
        <Box size={[0.54, 0.64, 0.03]} pos={[0.28, 0.38, -0.31]} color="#5C4636" />
        <Cyl r={0.11} r2={0.08} h={0.03} pos={[-0.28, 0.78, -0.48]} color="#DFD8CA" />
        <Cyl r={0.024} h={0.01} pos={[-0.34, 0.80, -0.48]} color="#C8A464" />
        <Cyl r={0.024} h={0.01} pos={[0.32, 0.77, -0.46]} color="#A8B2BE" />
      </group>

      {/* FOREGROUND PARALLAX ARCHWAY PARTITION & STUFFED BOOKSHELF (camera glides past x=-1.15 -> x=0!) */}
      <group position={[-1.42, 0, 0.82]}>
        <Box size={[0.26, 3.65, 0.42]} pos={[-0.58, 1.82, 0]} color="#9E9184" />
        <Box size={[2.24, 0.56, 0.42]} pos={[0.42, 3.36, 0]} color="#9E9184" />
        <StuffedBookshelf pos={[0.18, 0, -0.26]} rotY={0.06} w={1.08} h={1.98} />
        {/* Light switch plate & intercom panel on archway pillar */}
        <Box size={[0.09, 0.13, 0.025]} pos={[-0.52, 1.24, 0.22]} color="#EAE4D8" />
        <Box size={[0.03, 0.05, 0.03]} pos={[-0.52, 1.24, 0.23]} color="#C6BFB2" />
      </group>

      {/* BACKGROUND DINING ROOM: City night window, sideboard credenza, wall clock, AC unit & Long Silent Table */}
      <DetailedCityWindow
        pos={[-2.15, 1.88, -2.42]}
        w={2.25}
        h={1.86}
        skyColor="#4F688E"
        curtainColor="#6E788E"
        isNight={true}
      />
      <WallACUnit pos={[2.25, 2.86, -2.30]} />

      {/* Pendulum wall clock ticking loudly in the silence */}
      <group position={[0.0, 2.34, -2.41]}>
        <Cyl r={0.22} h={0.06} pos={[0, 0, 0]} rot={[Math.PI / 2, 0, 0]} color="#5C4636" />
        <Cyl r={0.18} h={0.065} pos={[0, 0, 0.005]} rot={[Math.PI / 2, 0, 0]} color="#EFE8DA" />
        <Box size={[0.014, 0.12, 0.01]} pos={[0, 0.04, 0.045]} color="#2A2826" shadow={false} />
        <Box size={[0.014, 0.09, 0.01]} pos={[0.04, -0.01, 0.045]} rot={[0, 0, -1.1]} color="#2A2826" shadow={false} />
        <group position={[0, -0.18, -0.01]} rotation={[0, 0, clockSwing]}>
          <Box size={[0.012, 0.22, 0.01]} pos={[0, -0.11, 0]} color="#7D6248" />
          <Cyl r={0.042} h={0.016} pos={[0, -0.23, 0]} rot={[Math.PI / 2, 0, 0]} color="#C8A262" />
        </group>
      </group>

      {/* Right walnut sideboard credenza with stacked ceramic plates, kettle & framed abstract photos */}
      <group position={[2.28, 0, -2.08]}>
        <Box size={[1.56, 0.84, 0.46]} pos={[0, 0.42, 0]} color="#6A5240" />
        <Box size={[0.72, 0.70, 0.03]} pos={[-0.38, 0.42, 0.24]} color="#5A4535" />
        <Box size={[0.72, 0.70, 0.03]} pos={[0.38, 0.42, 0.24]} color="#5A4535" />
        <Cyl r={0.11} r2={0.09} h={0.18} pos={[-0.42, 0.93, 0.02]} color="#D8CFC0" />
        <DrinkMugProp pos={[0.14, 0.84, 0.04]} seed={4201} steam={false} time={time} />
        <DrinkMugProp pos={[0.48, 0.84, -0.04]} seed={4202} steam={false} time={time} />
        {/* Two small photo frames turned slightly away from each other */}
        <Box size={[0.18, 0.22, 0.03]} pos={[-0.12, 0.95, -0.06]} rot={[-0.14, 0.22, 0]} color="#523F32" />
        <Box size={[0.18, 0.22, 0.03]} pos={[0.32, 0.95, -0.06]} rot={[-0.14, -0.24, 0]} color="#523F32" />
      </group>

      <SharedImmaculateDiningTableUnit pos={[0, 0, -0.82]} time={time} />
      <WarmDomePendantLamp pos={[0, 2.02, -0.82]} cordLen={1.58} intensity={3.0} />
      <AtmosphericParticles3D variant="dust-motes" count={18} span={[4.6, 2.4, 3.2]} center={[0, 1.4, -0.8]} time={time} seed={421} />
    </group>
  );
};

/** Shot 02 — Open Tiled Kitchen Doorway to Dining Sideboard (Polite Tea-Tray Delivery Multi-Beat Set) */
export const PoliteKitchenDoorwayTeaTrayDeliverySet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      {/* Two-zone floor: cool grey kitchen tiles in back, warm oak dining planks in front */}
      <Box size={[10.8, 0.20, 4.2]} pos={[0, -0.10, -2.1]} color="#7D8794" />
      <Box size={[10.8, 0.20, 4.4]} pos={[0, -0.10, 1.2]} color="#866E5A" />
      <Box size={[10.8, 0.03, 0.08]} pos={[0, 0.015, -0.02]} color="#5C4838" />
      {Array.from({ length: 11 }).map((_, idx) => (
        <Box
          key={`ktile-${idx}`}
          size={[0.018, 0.006, 3.8]}
          pos={[-3.5 + idx * 0.70, 0.004, -2.0]}
          color="#5B6472"
          shadow={false}
        />
      ))}

      {/* Back kitchen wall + upper cabinets + backsplash tile grid */}
      <Box size={[10.8, 3.8, 0.22]} pos={[0, 1.9, -3.55]} color="#A8AEB8" />
      <Box size={[0.22, 3.8, 7.6]} pos={[-4.2, 1.9, -0.8]} color="#9BA1AC" />
      <Box size={[0.22, 3.8, 7.6]} pos={[4.2, 1.9, -0.8]} color="#9E9488" />
      <RoomTrim w={8.4} d={7.2} h={3.65} backZ={-3.55} leftX={-4.2} color="#64584E" />

      {/* Kitchen L-counter along back wall (z=-3.05, clear of walking path from [-0.65,0,-2.15] -> [0.22,0,-0.48]!) */}
      <group position={[-0.35, 0, -3.02]}>
        <Box size={[4.6, 0.86, 0.64]} pos={[0, 0.43, 0]} color="#687484" />
        <Box size={[4.68, 0.05, 0.68]} pos={[0, 0.88, 0.01]} color="#D8D4CA" />
        {[-1.72, -0.86, 0, 0.86, 1.72].map((dx, dIdx) => (
          <Box key={`cab-door-${dIdx}`} size={[0.80, 0.74, 0.03]} pos={[dx, 0.42, 0.33]} color="#5B6778" />
        ))}
        {/* Stovetop grates, kettle & lidded soup pot */}
        <Box size={[0.78, 0.025, 0.48]} pos={[-0.95, 0.915, 0]} color="#2D333D" />
        <Cyl r={0.11} r2={0.14} h={0.16} pos={[-1.12, 1.00, 0.02]} color="#B8C0CA" />
        <Cyl r={0.13} r2={0.12} h={0.14} pos={[-0.76, 0.99, -0.02]} color="#B87058" />
        {/* Stainless sink faucet & dish-drying rack + spice jars */}
        <Box size={[0.74, 0.02, 0.46]} pos={[0.55, 0.908, 0]} color="#98A2AE" />
        <Cyl r={0.016} h={0.26} pos={[0.55, 1.04, -0.18]} color="#B8C2CE" />
        <Box size={[0.52, 0.14, 0.38]} pos={[1.36, 0.97, 0]} color="#8C96A4" />
        {[0, 1, 2, 3, 4].map((pIdx) => (
          <Cyl
            key={`plate-${pIdx}`}
            r={0.11}
            h={0.018}
            pos={[1.22 + pIdx * 0.065, 1.02, 0]}
            rot={[0, 0, Math.PI / 2 - 0.16]}
            color="#ECE6DA"
          />
        ))}
        {[-0.22, -0.08, 0.06, 0.20].map((sx, sIdx) => (
          <Cyl
            key={`spice-${sIdx}`}
            r={0.036}
            h={0.11}
            pos={[sx, 0.96, -0.18]}
            color={sIdx % 2 === 0 ? "#C48A5A" : "#6E8878"}
          />
        ))}
      </group>

      {/* Upper kitchen wall cabinets, range hood & under-cabinet warm strip */}
      <group position={[-0.35, 2.28, -3.18]}>
        <Box size={[1.05, 0.56, 0.42]} pos={[-0.95, -0.08, 0]} color="#7D8896" />
        <Box size={[0.36, 0.62, 0.34]} pos={[-0.95, 0.48, -0.04]} color="#6E7886" />
        <Box size={[2.56, 0.72, 0.38]} pos={[0.98, 0.06, 0]} color="#6A7686" />
        {[0.12, 0.98, 1.84].map((ux, uIdx) => (
          <Box key={`up-door-${uIdx}`} size={[0.80, 0.64, 0.03]} pos={[ux, 0.06, 0.20]} color="#5D697A" />
        ))}
        <mesh position={[0.95, -0.31, 0.12]} rotation={[Math.PI / 2, 0, 0]} layers={LAYER_FX}>
          <planeGeometry args={[2.2, 0.18]} />
          <meshBasicMaterial color="#FFE4AC" transparent opacity={0.85} />
        </mesh>
        <pointLight position={[0.6, -0.45, 0.35]} color="#F8CF8C" intensity={2.1} distance={4.8} decay={1.8} />
      </group>

      {/* Pierced archway partition framing the walk from kitchen into dining room (`z = -1.08`) */}
      <Box size={[2.35, 3.65, 0.24]} pos={[-2.95, 1.82, -1.08]} color="#9E9386" />
      <Box size={[2.15, 3.65, 0.24]} pos={[3.05, 1.82, -1.08]} color="#9E9386" />
      <Box size={[3.90, 0.62, 0.24]} pos={[0.10, 3.34, -1.08]} color="#9E9386" />
      {/* Wooden doorframe trim around open kitchen passage */}
      <Box size={[0.09, 3.04, 0.28]} pos={[-1.78, 1.52, -1.08]} color="#66503E" />
      <Box size={[0.09, 3.04, 0.28]} pos={[1.98, 1.52, -1.08]} color="#66503E" />
      <Box size={[3.86, 0.09, 0.28]} pos={[0.10, 3.02, -1.08]} color="#66503E" />

      {/* Wall-mounted paper calendar grid (abstract colored day blocks, zero text!) & oven mitt */}
      <WallPosterCluster pos={[-2.68, 1.72, -0.93]} />

      {/* Foreground right dining sideboard waiting to receive the tea tray (`x = 1.48, z = -0.36`) */}
      <group position={[1.56, 0, -0.36]}>
        <Box size={[1.16, 0.80, 0.48]} pos={[0, 0.40, 0]} color="#6C5340" />
        <Box size={[1.20, 0.04, 0.52]} pos={[0, 0.82, 0]} color="#7D624C" />
        <Cyl r={0.08} r2={0.06} h={0.22} pos={[0.34, 0.95, -0.06]} color="#8A988E" />
        <Box size={[0.26, 0.05, 0.18]} pos={[-0.28, 0.865, -0.08]} color="#B89B78" />
      </group>
      <WarmDomePendantLamp pos={[0.35, 2.24, 0.18]} cordLen={1.36} intensity={2.4} />
    </group>
  );
};

/** 3D Flat-Ink Shadow Stickman Silhouette flat against the back plaster wall for Surreal Mindscape #1 */
const WallShadowStickmanSilhouette: React.FC<{
  x: number;
  dir: -1 | 1;
  walkCycle: number;
}> = ({ x, dir, walkCycle }) => {
  const sw = Math.sin(walkCycle * Math.PI * 2);
  const liftA = Math.max(0, sw) * 0.07;
  const liftB = Math.max(0, -sw) * 0.07;
  const shadowCol = "#232126";
  return (
    <group position={[x, 0.08, -2.18]} scale={[1.14, 1.18, 0.12]}>
      {/* Head shadow */}
      <mesh position={[0, 1.30, 0]} layers={LAYER_FX}>
        <circleGeometry args={[0.31, 24]} />
        <meshBasicMaterial color={shadowCol} transparent opacity={0.74} />
      </mesh>
      {/* Slender torso & neck shadow */}
      <Box size={[0.045, 0.88, 0.04]} pos={[0, 0.58, 0]} color={shadowCol} shadow={false} />
      {/* Walking legs shadow */}
      <Box
        size={[0.036, 0.44, 0.04]}
        pos={[dir * (0.08 + sw * 0.10), 0.21 + liftA, 0]}
        rot={[0, 0, -dir * sw * 0.34]}
        color={shadowCol}
        shadow={false}
      />
      <Box
        size={[0.036, 0.44, 0.04]}
        pos={[dir * (-0.06 - sw * 0.10), 0.21 + liftB, 0]}
        rot={[0, 0, dir * sw * 0.34]}
        color={shadowCol}
        shadow={false}
      />
      {/* Carrying arm locked onto dark suitcase silhouette */}
      <Box
        size={[0.034, 0.38, 0.04]}
        pos={[dir * 0.14, 0.68, 0]}
        rot={[0, 0, dir * 0.26]}
        color={shadowCol}
        shadow={false}
      />
      <Box
        size={[0.034, 0.36, 0.04]}
        pos={[-dir * 0.10, 0.70, 0]}
        rot={[0, 0, -dir * 0.18]}
        color={shadowCol}
        shadow={false}
      />
      {/* Suitcase shadow silhouette carried outward toward opposite doors */}
      <SuitcaseProp
        pos={[dir * 0.26, 0.34 + Math.abs(sw) * 0.018, 0]}
        rot={[0, dir > 0 ? Math.PI / 2 : -Math.PI / 2, 0]}
        color="#232126"
      />
    </group>
  );
};

/** Shot 04 — Surreal Mindscape #1: Couple Motionless at Long Dinner Table While Living Wall Shadows Stand Up & Walk Opposite Ways With Suitcases */
export const SurrealDivergingWallShadowsDinnerSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const drift = 0.42 + u * 1.68;
  const cycle = drift / 0.82;
  return (
    <group>
      <Box size={[12.8, 0.20, 7.6]} pos={[0, -0.10, -0.4]} color="#7D6654" />
      {/* Chiaroscuro ochre-taupe plaster back wall designed as a dramatic shadow theater canvas */}
      <Box size={[12.8, 4.1, 0.22]} pos={[0, 2.05, -2.32]} color="#B6A38C" />
      <Box size={[0.22, 4.1, 7.6]} pos={[-4.95, 2.05, -0.4]} color="#948474" />
      <Box size={[0.22, 4.1, 7.6]} pos={[4.95, 2.05, -0.4]} color="#948474" />
      <RoomTrim w={9.9} d={7.4} h={3.92} backZ={-2.32} leftX={-4.95} color="#624E3E" />

      {/* Diagonal window mullion gobo shadow bars slicing across the back plaster wall */}
      {[-3.2, -2.4, 2.4, 3.2].map((sx, sIdx) => (
        <mesh key={`gobo-${sIdx}`} position={[sx, 2.05, -2.195]} rotation={[0, 0, -0.22]} layers={LAYER_FX}>
          <planeGeometry args={[0.22, 3.6]} />
          <meshBasicMaterial color="#3A332E" transparent opacity={0.18} />
        </mesh>
      ))}
      {/* Subtle vertical crack seam right down center of plaster wall (`x = 0`) */}
      {[0, 1, 2, 3, 4].map((cIdx) => (
        <Box
          key={`crack-${cIdx}`}
          size={[0.016, 0.62, 0.01]}
          pos={[(cIdx % 2 === 0 ? 0.02 : -0.02), 0.55 + cIdx * 0.58, -2.20]}
          rot={[0, 0, cIdx % 2 === 0 ? 0.08 : -0.09]}
          color="#5A4E44"
          shadow={false}
        />
      ))}

      {/* Two dark closed doorways at far left & far right edges of the wall toward which the shadows depart */}
      {([-3.65, 3.65] as const).map((dx, dIdx) => (
        <group key={`far-door-${dIdx}`} position={[dx, 0, -2.20]}>
          <Box size={[1.02, 2.28, 0.08]} pos={[0, 1.14, 0]} color="#685240" />
          <Box size={[0.88, 2.16, 0.05]} pos={[0, 1.08, 0.03]} color="#7A624E" />
          <Cyl
            r={0.024}
            h={0.06}
            pos={[dx < 0 ? 0.34 : -0.34, 1.02, 0.07]}
            rot={[Math.PI / 2, 0, 0]}
            color="#C8A66A"
          />
        </group>
      ))}

      {/* SURREAL LIVING WALL SHADOWS walking steadily away from each other with dark suitcases! */}
      <WallShadowStickmanSilhouette x={-drift} dir={-1} walkCycle={cycle} />
      <WallShadowStickmanSilhouette x={drift} dir={1} walkCycle={cycle + 0.35} />

      {/* Left & right lived-in framing furniture: floor lamp (unlit) + stacked books + credenza */}
      <StuffedBookshelf pos={[-2.42, 0, -1.96]} w={0.96} h={1.88} />
      <group position={[2.45, 0, -1.96]}>
        <Box size={[0.98, 0.78, 0.42]} pos={[0, 0.39, 0]} color="#644E3D" />
        <Cyl r={0.09} r2={0.07} h={0.24} pos={[-0.18, 0.90, 0]} color="#9AA49C" />
        <Box size={[0.32, 0.06, 0.22]} pos={[0.20, 0.81, 0.02]} color="#54687E" />
      </group>

      <SharedImmaculateDiningTableUnit pos={[0, 0, -0.82]} time={time} dimSteam={true} />
      <WarmDomePendantLamp pos={[0, 1.96, -0.82]} cordLen={1.74} intensity={3.3} />
      <AtmosphericParticles3D variant="dust-motes" count={22} span={[5.4, 2.6, 3.0]} center={[0, 1.4, -1.2]} time={time} seed={424} />
    </group>
  );
};

/** Shot 05 — 01:40 AM Midnight Shared Kitchen: Open Refrigerator Light Spill & Two Mugs on Separate Shelves */
export const MidnightRefrigeratorGlowSeparatedMugsKitchenSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const fridgeDoorAngle = 0.58 + Math.min(0.28, u * 0.32);
  return (
    <group>
      <Box size={[11.2, 0.20, 7.6]} pos={[0, -0.10, -0.8]} color="#6E7886" />
      {Array.from({ length: 14 }).map((_, idx) => (
        <Box
          key={`mtile-${idx}`}
          size={[0.018, 0.006, 7.2]}
          pos={[-4.2 + idx * 0.65, 0.004, -0.8]}
          color="#4E5664"
          shadow={false}
        />
      ))}
      <Box size={[11.2, 3.8, 0.22]} pos={[0, 1.9, -2.85]} color="#7D8898" />
      <Box size={[0.22, 3.8, 7.6]} pos={[-4.35, 1.9, -0.8]} color="#707B8B" />
      <Box size={[0.22, 3.8, 7.6]} pos={[4.35, 1.9, -0.8]} color="#707B8B" />
      <RoomTrim w={8.7} d={7.4} h={3.65} backZ={-2.85} leftX={-4.35} color="#525A68" />

      {/* Left moonlit window overlooking dark city towers */}
      <DetailedCityWindow
        pos={[-2.28, 1.88, -2.72]}
        w={2.10}
        h={1.78}
        skyColor="#486086"
        curtainColor="#5A667E"
        isNight={true}
      />

      {/* Center kitchen counter (`z = -2.32`) with two open wooden shelves holding TWO SEPARATED MUGS */}
      <group position={[-0.12, 0, -2.32]}>
        <Box size={[2.56, 0.86, 0.62]} pos={[0, 0.43, 0]} color="#5C6878" />
        <Box size={[2.62, 0.05, 0.66]} pos={[0, 0.88, 0.01]} color="#C8C4BA" />
        {[-0.86, 0, 0.86].map((cx, cIdx) => (
          <Box key={`mcab-${cIdx}`} size={[0.78, 0.72, 0.03]} pos={[cx, 0.42, 0.32]} color="#505C6C" />
        ))}
        {/* Microwave with faint green clock bar, electric kettle & water pitcher */}
        <Box size={[0.54, 0.32, 0.38]} pos={[-0.86, 1.06, -0.04]} color="#424B58" />
        <mesh position={[-0.92, 1.06, 0.155]} layers={LAYER_FX}>
          <planeGeometry args={[0.28, 0.18]} />
          <meshBasicMaterial color="#343D4A" />
        </mesh>
        <mesh position={[-0.68, 1.14, 0.155]} layers={LAYER_FX}>
          <planeGeometry args={[0.08, 0.03]} />
          <meshBasicMaterial color="#7CE0A6" />
        </mesh>
        <Cyl r={0.09} r2={0.11} h={0.20} pos={[-0.18, 1.00, 0.04]} color="#AEB8C4" />
        <Cyl r={0.08} r2={0.08} h={0.24} pos={[0.56, 1.02, -0.02]} color="#BFD4E6" />

        {/* Two wall shelves above counter: His mug alone on lower-left shelf, Her mug alone on upper-right shelf */}
        <Box size={[1.12, 0.04, 0.26]} pos={[-0.52, 1.62, -0.22]} color="#6E5744" />
        <DrinkMugProp pos={[-0.82, 1.64, -0.20]} seed={4205} steam={false} time={time} />
        <Box size={[1.12, 0.04, 0.26]} pos={[0.62, 1.96, -0.22]} color="#6E5744" />
        <DrinkMugProp pos={[0.92, 1.98, -0.20]} seed={4206} steam={false} time={time} />
      </group>

      {/* Right tall apartment refrigerator (`x = 1.68, z = -2.18`) with ajar door casting warm amber-cream light across floor! */}
      <group position={[1.68, 0, -2.18]}>
        <Box size={[0.92, 1.98, 0.72]} pos={[0, 0.99, 0]} color="#B8C0CA" />
        {/* Upper freezer door (closed) with two separate sticky notes on far left & far right */}
        <Box size={[0.88, 0.62, 0.04]} pos={[0, 1.64, 0.37]} color="#C6CED8" />
        <mesh position={[-0.28, 1.70, 0.395]} rotation={[0, 0, 0.05]} layers={LAYER_FX}>
          <planeGeometry args={[0.13, 0.13]} />
          <meshBasicMaterial color="#F2DC84" />
        </mesh>
        <mesh position={[0.28, 1.62, 0.395]} rotation={[0, 0, -0.06]} layers={LAYER_FX}>
          <planeGeometry args={[0.13, 0.13]} />
          <meshBasicMaterial color="#A8D0E6" />
        </mesh>
        {/* Glowing open lower refrigerator cavity + glass shelves & milk cartons */}
        <Box size={[0.82, 1.18, 0.62]} pos={[0, 0.66, 0.04]} color="#EAE4D4" />
        <mesh position={[0, 0.66, 0.32]} layers={LAYER_FX}>
          <planeGeometry args={[0.76, 1.10]} />
          <meshBasicMaterial color="#FFF1C8" transparent opacity={0.44} />
        </mesh>
        {[0.36, 0.68, 0.98].map((sy, sIdx) => (
          <Box key={`fshelf-${sIdx}`} size={[0.76, 0.02, 0.52]} pos={[0, sy, 0.06]} color="#CFE0EE" />
        ))}
        <Box size={[0.14, 0.24, 0.14]} pos={[-0.22, 0.82, 0.12]} color="#6B8EAE" />
        <Box size={[0.18, 0.12, 0.16]} pos={[0.18, 0.44, 0.12]} color="#D6946A" />
        <Cyl r={0.07} h={0.22} pos={[0.14, 0.81, 0.10]} color="#88A67E" />
        {/* Hinged open fridge door swung right */}
        <group position={[0.44, 0.66, 0.36]} rotation={[0, fridgeDoorAngle, 0]}>
          <Box size={[0.88, 1.24, 0.05]} pos={[-0.44, 0, 0]} color="#C6CED8" />
          <Cyl r={0.014} h={0.34} pos={[-0.80, 0.12, 0.05]} color="#8E98A6" />
        </group>
        <pointLight position={[-0.12, 0.78, 0.62]} color="#FFE2A8" intensity={2.9} distance={5.2} decay={1.8} />
      </group>

      {/* Foreground hallway doorframe walls (frame-within-a-frame look into the midnight kitchen!) */}
      <Box size={[2.45, 3.65, 0.26]} pos={[-2.95, 1.82, 0.95]} color="#5C6676" />
      <Box size={[2.45, 3.65, 0.26]} pos={[2.95, 1.82, 0.95]} color="#5C6676" />
      <Box size={[3.60, 0.56, 0.26]} pos={[0, 3.37, 0.95]} color="#5C6676" />
    </group>
  );
};

/** Shot 06 — High-Rise Windy Night Balcony: Two Rows of Hanging Shirts Blowing in Opposite Currents & Pierced Sliding Glass Door */
export const WindyNightApartmentBalconyOppositeLaundrySet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const windLeft = Math.sin(time * 2.4) * 0.16 + 0.10;
  const windRight = -Math.sin(time * 2.2 + 0.9) * 0.16 - 0.10;
  return (
    <group>
      {/* 68x24 exterior night sky plane + urban apartment skyline + catenary wires + trees below */}
      <mesh position={[0, 9.5, -21]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#4D6385" />
      </mesh>
      <UrbanApartmentFacade pos={[-5.2, 1.4, -12.4]} width={9.8} height={8.4} seed={4206} isNight={true} floors={5} cols={4} />
      <UrbanApartmentFacade pos={[5.4, 1.2, -13.2]} width={10.4} height={8.4} seed={4207} isNight={true} floors={5} cols={5} />
      <OverheadWires y={2.8} spanX={15.6} zPositions={[-5.2, -8.4, -11.2]} sag={0.42} />
      <PainterlyTree pos={[-4.8, -3.2, -6.4]} seed={4216} mood="night" scale={1.18} time={time} />
      <PainterlyTree pos={[5.2, -3.2, -7.2]} seed={4217} mood="night" scale={1.12} time={time} />
      <StreetLampProp pos={[-3.2, -3.2, -5.6]} height={4.6} lit={true} />

      {/* High-rise balcony tiled concrete slab (`z in [-2.05, +0.15]`) + interior room oak floor (`z in [+0.15, +3.2]`) */}
      <Box size={[8.6, 0.24, 2.24]} pos={[0, -0.12, -0.95]} color="#788290" />
      <Box size={[8.6, 0.24, 3.20]} pos={[0, -0.10, 1.75]} color="#846C58" />
      <Box size={[0.24, 3.6, 5.4]} pos={[-4.18, 1.8, 0.6]} color="#8E96A2" />
      <Box size={[0.24, 3.6, 5.4]} pos={[4.18, 1.8, 0.6]} color="#8E96A2" />

      {/* Wrought-iron balcony railing (`z = -1.96`, height 1.06m) */}
      <group position={[0, 0, -1.96]}>
        <Box size={[8.2, 0.14, 0.16]} pos={[0, 0.07, 0]} color="#687280" />
        <Box size={[8.2, 0.055, 0.075]} pos={[0, 1.06, 0]} color="#363E4B" />
        <Box size={[8.2, 0.035, 0.05]} pos={[0, 0.18, 0]} color="#363E4B" />
        {Array.from({ length: 27 }).map((_, bIdx) => (
          <Cyl key={`bar-${bIdx}`} r={0.013} h={0.88} pos={[-3.9 + bIdx * 0.30, 0.62, 0]} color="#3A4352" />
        ))}
      </group>

      {/* Wall-mounted exterior AC condenser unit with slowly spinning fan grille on left balcony wall */}
      <group position={[-3.48, 1.38, -1.18]}>
        <Box size={[0.38, 0.62, 0.84]} pos={[0, 0, 0]} color="#C8CED6" />
        <Cyl r={0.21} h={0.04} pos={[0.19, 0, -0.10]} rot={[0, 0, Math.PI / 2]} color="#485260" />
        <Box size={[0.42, 0.05, 0.06]} pos={[0, -0.34, -0.32]} color="#545E6C" />
        <Box size={[0.42, 0.05, 0.06]} pos={[0, -0.34, 0.32]} color="#545E6C" />
      </group>

      {/* Overhead clothesline steel cable (`y = 2.28, z = -1.32`) with TWO SEPARATE CLUSTERS of shirts blowing opposite ways! */}
      <Cyl r={0.007} h={7.8} pos={[0, 2.28, -1.32]} rot={[0, 0, Math.PI / 2]} color="#8C96A4" />
      {[-2.35, -1.92, -1.48].map((lx, lIdx) => (
        <group key={`lshirt-${lIdx}`} position={[lx, 2.26, -1.32]} rotation={[windLeft * 0.4, 0, -windLeft]}>
          <Cyl r={0.006} h={0.10} pos={[0, -0.05, 0]} color="#38404C" />
          <Box
            size={[0.34, 0.56, 0.03]}
            pos={[0, -0.36, 0]}
            color={lIdx === 1 ? "#627A94" : "#8A98A8"}
          />
          <Box size={[0.12, 0.28, 0.03]} pos={[-0.21, -0.24, 0]} rot={[0, 0, 0.28]} color="#627A94" />
          <Box size={[0.12, 0.28, 0.03]} pos={[0.21, -0.24, 0]} rot={[0, 0, -0.28]} color="#627A94" />
        </group>
      ))}
      {[1.52, 1.96, 2.40].map((rx, rIdx) => (
        <group key={`rshirt-${rIdx}`} position={[rx, 2.26, -1.32]} rotation={[-windRight * 0.4, 0, -windRight]}>
          <Cyl r={0.006} h={0.10} pos={[0, -0.05, 0]} color="#38404C" />
          <Box
            size={[0.32, 0.58, 0.03]}
            pos={[0, -0.37, 0]}
            color={rIdx === 1 ? "#C8A68C" : "#DED6C8"}
          />
          <Box size={[0.11, 0.26, 0.03]} pos={[-0.20, -0.24, 0]} rot={[0, 0, 0.24]} color="#C8A68C" />
          <Box size={[0.11, 0.26, 0.03]} pos={[0.20, -0.24, 0]} rot={[0, 0, -0.24]} color="#C8A68C" />
        </group>
      ))}

      {/* PIERCED SLIDING GLASS BALCONY PARTITION (`z = 0.16`) separating An indoors from Hà out on the windy balcony! */}
      <group position={[0, 0, 0.16]}>
        <Box size={[2.25, 3.4, 0.18]} pos={[-3.05, 1.7, 0]} color="#9E9386" />
        <Box size={[2.25, 3.4, 0.18]} pos={[3.05, 1.7, 0]} color="#9E9386" />
        <Box size={[3.86, 0.72, 0.18]} pos={[0, 3.04, 0]} color="#9E9386" />
        {/* Left fixed glass pane (behind which An stands indoors) + Right half-open sliding glass door */}
        <Box size={[1.88, 2.66, 0.07]} pos={[-0.96, 1.33, 0]} color="#4E5868" />
        <mesh position={[-0.96, 1.33, 0.04]} layers={LAYER_FX}>
          <planeGeometry args={[1.72, 2.48]} />
          <meshBasicMaterial color="#B8CEE6" transparent opacity={0.24} />
        </mesh>
        {/* Framing mullions around left glass pane */}
        <Box size={[0.08, 2.66, 0.09]} pos={[-1.88, 1.33, 0]} color="#424B58" />
        <Box size={[0.08, 2.66, 0.09]} pos={[-0.04, 1.33, 0]} color="#424B58" />
        {/* Right open passage (`x in [0.0, +1.35]`) with slid-back glass door frame at `x = +1.56` */}
        <Box size={[0.78, 2.66, 0.08]} pos={[1.56, 1.33, -0.05]} color="#424B58" />
        <mesh position={[1.56, 1.33, -0.005]} layers={LAYER_FX}>
          <planeGeometry args={[0.64, 2.48]} />
          <meshBasicMaterial color="#FFE4B4" transparent opacity={0.18} />
        </mesh>
        {/* Soft warm indoor lamp spill vs cool blue outdoor night */}
        <pointLight position={[-1.1, 2.2, 1.1]} color="#F8CA82" intensity={2.2} distance={5.0} decay={1.8} />
      </group>
    </group>
  );
};
