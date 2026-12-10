// EP29 Act III Sets (Shots 13, 14, 15, 16, 17, 18) — Covering the Mirrors & Living Without an Audience
// 100% Episode-Isolated, 0 indoor LushPottedPlant, 0 fillText, warm lived-in craftsmanship!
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

export const mirrorCorridorLook: Look = {
  ...melancholyAlleyLook,
  fog: "#6E635A",
  fogNear: 7,
  fogFar: 28,
  exposure: 0.96,
  bloom: 0.52,
};

export const tailorFittingRoomLook: Look = {
  ...mutedOfficeLook,
  fog: "#6A6058",
  sun: { pos: [2.2, 4.5, 2.8], color: "#FFE0AE", intensity: 1.38, shadow: 12 },
  hemi: { sky: "#C6B29C", ground: "#4C423B", intensity: 0.76 },
  exposure: 0.96,
  bloom: 0.48,
};

export const watchmakerBenchLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#2E2622",
  exposure: 0.96,
  bloom: 0.50,
  aperture: 0.36,
};

export const balconyLaundryCalmLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#2A3646",
  hemi: { sky: "#627A98", ground: "#2F3744", intensity: 0.76 },
  exposure: 0.96,
  bloom: 0.50,
};

export const bakeryAlleyWalkLook: Look = {
  ...melancholyAlleyLook,
  fog: "#6C605C",
  fogNear: 7,
  fogFar: 30,
  exposure: 0.96,
  bloom: 0.54,
};

export const mistyPierSketchLook: Look = {
  ...nostalgicDuskLook,
  fog: "#5C6476",
  fogNear: 7,
  fogFar: 32,
  exposure: 0.96,
  bloom: 0.52,
};

/** Shot 13 — Long Timber Corridor Where Tall Brass Mirrors Are Covered in Warm Linen & End Door Opens */
export const CorridorDrapingTallMirrorsSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    <Box size={[6.8, 0.12, 18]} pos={[0, -0.06, -5]} color="#4E3B2D" />
    <Box size={[0.18, 4.4, 18]} pos={[-2.65, 2.15, -5]} color="#423934" />
    <Box size={[0.18, 4.4, 18]} pos={[2.65, 2.15, -5]} color="#423934" />
    <Box size={[6.8, 0.18, 18]} pos={[0, 4.32, -5]} color="#352D29" />

    {/* 4 Tall Standing Mirrors along left & right walls — ALREADY draped cleanly in soft warm cream linen! */}
    {[-1.4, -4.2].map((mz, idx) => (
      <React.Fragment key={idx}>
        <group position={[-2.35, 0, mz]} rotation={[0, 0.22, 0]}>
          <Box size={[0.10, 2.25, 0.86]} pos={[0, 1.12, 0]} color="#6E563E" />
          {/* Warm cream linen cloth draped gently over the mirror glass */}
          <Box size={[0.13, 2.10, 0.88]} pos={[0.02, 1.16, 0]} color="#DFD5C2" />
        </group>
        <group position={[2.35, 0, mz - 1.1]} rotation={[0, -0.22, 0]}>
          <Box size={[0.10, 2.25, 0.86]} pos={[0, 1.12, 0]} color="#6E563E" />
          <Box size={[0.13, 2.10, 0.88]} pos={[-0.02, 1.16, 0]} color="#D8CEBA" />
        </group>
      </React.Fragment>
    ))}

    {/* Wide-open wooden double doors at the end of the corridor welcoming warm sunset sky & painterly tree! */}
    <group position={[0, 0, -9.8]}>
      <Box size={[2.1, 4.3, 0.2]} pos={[-1.95, 2.15, 0]} color="#3D3430" />
      <Box size={[2.1, 4.3, 0.2]} pos={[1.95, 2.15, 0]} color="#3D3430" />
      <Box size={[5.4, 1.1, 0.2]} pos={[0, 3.85, 0]} color="#3D3430" />
      {/* Swung-open timber doors */}
      <Box size={[0.92, 3.2, 0.08]} pos={[-0.85, 1.6, 0.42]} rot={[0, 1.05, 0]} color="#5A4332" />
      <Box size={[0.92, 3.2, 0.08]} pos={[0.85, 1.6, 0.42]} rot={[0, -1.05, 0]} color="#5A4332" />
      <mesh position={[0, 1.65, -0.35]} layers={LAYER_FX}>
        <planeGeometry args={[2.15, 3.35]} />
        <meshBasicMaterial color="#F5CA82" />
      </mesh>
      <PainterlyTree pos={[0.55, -0.1, -2.2]} seed={29131} mood="dusk" scale={1.1} time={time} />
      <pointLight position={[0, 2.1, 1.2]} color="#FFD28C" intensity={1.05} distance={8.5} />
    </group>
  </group>
);

/** Shot 14 — Vintage Tailor Room: Oversized Rigid Suit Returned to Mannequin, Soft Sunlight Window */
export const TailorRoomSoftCardiganReleaseSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    <Box size={[8.2, 0.12, 6.4]} pos={[0, -0.06, -1.2]} color="#523E2F" />
    <Box size={[8.2, 4.3, 0.16]} pos={[0, 2.1, -3.0]} color="#665B50" />
    <Box size={[0.16, 4.3, 6.4]} pos={[-3.4, 2.1, -1.2]} color="#5A5047" />
    <RoomTrim w={8.0} d={6.2} h={4.2} backZ={-3.0} leftX={-3.4} color="#443225" />

    <DetailedCityWindow
      pos={[1.25, 2.15, -2.82]}
      w={2.25}
      h={1.85}
      isNight={false}
      skyColor="#D6B58E"
      curtainColor="#9E907E"
    />
    <mesh position={[0.65, 1.55, -1.45]} rotation={[0, 0, 0.44]} layers={LAYER_FX}>
      <planeGeometry args={[1.35, 3.2]} />
      <meshBasicMaterial color="#FFE2AC" transparent opacity={0.15 + Math.sin(time) * 0.02} />
    </mesh>

    {/* Wooden Tailor Mannequin Stand on Left Holding the Discarded Stiff Broad-Shouldered Armor-Suit! */}
    <group position={[-1.45, 0, -1.45]}>
      <Cyl r={0.22} h={0.05} pos={[0, 0.025, 0]} color="#4B382A" />
      <Cyl r={0.03} h={1.25} pos={[0, 0.65, 0]} color="#4B382A" />
      {/* Stiff boxy suit torso & exaggerated padded shoulders left behind */}
      <Box size={[0.62, 0.18, 0.28]} pos={[0, 1.48, 0]} color="#2A3242" />
      <Box size={[0.46, 0.72, 0.26]} pos={[0, 1.12, 0]} color="#252C3B" />
      <Cyl r={0.08} h={0.12} pos={[0, 1.64, 0]} color="#B89B78" />
    </group>

    {/* Bolt-of-fabric shelf & wooden folding screen in background */}
    <StuffedBookshelf pos={[-3.02, 0, -1.65]} rotY={Math.PI / 2} w={1.35} h={2.05} />
    <group position={[-0.25, 0, -2.45]}>
      {[-0.42, 0, 0.42].map((fx, i) => (
        <Box
          key={i}
          size={[0.44, 1.95, 0.06]}
          pos={[fx, 0.98, (i % 2) * 0.08]}
          rot={[0, (i % 2 === 0 ? 1 : -1) * 0.18, 0]}
          color="#7C644E"
        />
      ))}
    </group>
  </group>
);

/** Shot 15 — Intimate Watchmaker / Repair Workbench: Brass Gears, Magnifier & Warm Amber Lamp */
export const WatchmakerBenchHeirloomRepairSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    <Box size={[7.8, 0.12, 6.2]} pos={[0, -0.06, -1.0]} color="#3F3025" />
    <Box size={[7.8, 4.2, 0.16]} pos={[0, 2.05, -2.8]} color="#363B46" />
    <RoomTrim w={7.6} d={6.0} h={4.1} backZ={-2.8} color="#4F3C2E" />

    {/* Vintage wall clocks & drawer apothecary cabinet on back wall */}
    <StuffedBookshelf pos={[-2.35, 0, -2.35]} w={1.35} h={2.15} />
    {[0.65, 1.55].map((cx, idx) => (
      <group key={idx} position={[cx, 2.25 - idx * 0.22, -2.66]}>
        <Cyl r={0.24 - idx * 0.04} h={0.06} pos={[0, 0, 0]} rot={[Math.PI / 2, 0, 0]} color="#684F3C" />
        <mesh position={[0, 0, 0.04]} layers={LAYER_FX}>
          <circleGeometry args={[0.18 - idx * 0.03, 18]} />
          <meshBasicMaterial color="#EAE1CE" />
        </mesh>
      </group>
    ))}

    {/* Watchmaker's Precision Workbench (d=0.68 at z=-0.82 -> minZ=-1.16) + 4-legged Stool Behind Bench (hero at z=-1.32, 16cm clear!) */}
    <group position={[0, 0, -0.82]}>
      <Box size={[2.15, 0.08, 0.68]} pos={[0, 0.74, 0]} color="#68503D" />
      <Box size={[0.09, 0.72, 0.62]} pos={[-0.96, 0.36, 0]} color="#4A382A" />
      <Box size={[0.09, 0.72, 0.62]} pos={[0.96, 0.36, 0]} color="#4A382A" />
      <Box size={[0.48, 0.06, 0.44]} pos={[-0.22, 0.44, -0.52]} color="#543F30" />
      <Box size={[0.05, 0.42, 0.05]} pos={[-0.41, 0.21, -0.69]} color="#3F2F23" />
      <Box size={[0.05, 0.42, 0.05]} pos={[-0.03, 0.21, -0.69]} color="#3F2F23" />
      <Box size={[0.05, 0.42, 0.05]} pos={[-0.41, 0.21, -0.35]} color="#3F2F23" />
      <Box size={[0.05, 0.42, 0.05]} pos={[-0.03, 0.21, -0.35]} color="#3F2F23" />

      {/* Offset warm brass articulated lamp on far right (never overlapping face!) */}
      <Cyl r={0.11} h={0.04} pos={[0.78, 0.80, -0.14]} color="#9E7E4E" />
      <Cyl r={0.018} h={0.44} pos={[0.72, 1.02, -0.14]} rot={[0, 0, 0.24]} color="#9E7E4E" />
      <Cyl r={0.13} h={0.12} pos={[0.58, 1.22, -0.12]} rot={[0, 0, -0.38]} color="#486052" />
      <pointLight position={[0.32, 1.15, 0.05]} color="#F5C67A" intensity={0.56} distance={3.4} />

      {/* Green repair mat, brass pocket watch, tiny gears, screwdriver tray & steaming tea mug */}
      <Box size={[0.66, 0.015, 0.38]} pos={[-0.12, 0.79, 0.02]} color="#3F5D50" />
      <Cyl r={0.09} h={0.025} pos={[-0.12, 0.81, 0.04]} color="#D8AE64" />
      <Cyl r={0.04} h={0.02} pos={[0.06, 0.805, 0.10]} color="#C89E56" />
      <Cyl r={0.03} h={0.02} pos={[0.14, 0.805, 0.02]} color="#B89252" />
      <DrinkMugProp pos={[-0.72, 0.79, -0.10]} seed={15} steam time={time} />
    </group>
  </group>
);

/** Shot 16 — Sheltered Apartment Veranda Calmly Gathering Dry Folded Laundry While Gentle Rain Falls */
export const RainyVerandaCalmLaundryGatherSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    <Box size={[7.8, 0.22, 3.6]} pos={[0, -0.11, -0.9]} color="#4B4642" />
    <Box size={[7.8, 0.18, 3.8]} pos={[0, 2.95, -0.85]} color="#353942" />
    {/* Iron security grille bars along balcony edge overlooking rainy neighborhood */}
    <Box size={[7.4, 0.05, 0.05]} pos={[0, 1.05, -2.55]} color="#262B34" />
    {Array.from({ length: 15 }).map((_, i) => (
      <Box key={i} size={[0.035, 2.95, 0.035]} pos={[-3.5 + i * 0.5, 1.48, -2.55]} color="#262B34" />
    ))}

    {/* Across-alley apartment facade & rainy painterly tree */}
    <UrbanApartmentFacade pos={[0.8, 2.8, -8.6]} width={12} height={7.8} seed={29161} floors={4} cols={5} />
    <PainterlyTree pos={[-3.6, -0.8, -5.4]} seed={29162} mood="rainy" scale={1.18} time={time} />

    {/* Warm balcony wall sconce illuminating the sheltered veranda */}
    <Box size={[0.18, 0.28, 0.16]} pos={[-2.45, 2.05, -0.45]} color="#F4C276" />
    <pointLight position={[-1.45, 2.05, -0.25]} color="#F6C87E" intensity={0.68} distance={4.8} />

    {/* Overhead clothes drying rod + 2 remaining pastel shirts + woven wicker laundry basket of folded clothes */}
    <Cyl r={0.018} h={2.8} pos={[0.65, 2.15, -1.25]} rot={[0, 0, Math.PI / 2]} color="#7D848E" />
    <Box size={[0.38, 0.56, 0.05]} pos={[1.15, 1.82, -1.25]} color="#C8BFA8" />
    <Box size={[0.36, 0.52, 0.05]} pos={[1.65, 1.84, -1.25]} color={GOUACHE.slateBlue} />

    {/* Woven wicker basket on wooden stool filled with neatly folded warm-toned linens */}
    <group position={[0.25, 0, -1.05]}>
      <Box size={[0.58, 0.36, 0.44]} pos={[0, 0.18, 0]} color="#684F3C" />
      <Cyl r={0.28} h={0.28} pos={[0, 0.50, 0]} color="#B89464" />
      <Box size={[0.36, 0.10, 0.28]} pos={[0, 0.66, 0]} color="#EAE1CE" />
      <Box size={[0.34, 0.08, 0.26]} pos={[0, 0.74, 0]} color="#C88B68" />
    </group>
  </group>
);

/** Shot 17 — Dusk Neighborhood Bakery Alley: Hero Strolling With Warm Bread Bag While Sleek Car Speeds Past */
export const DuskAlleyBakeryPaperBagWalkSet: React.FC<{ time: number }> = ({ time }) => {
  const carX = ((time * 5.8) % 30) - 15;
  return (
    <group>
      {/* Brick sidewalk + asphalt lane */}
      <Box size={[28, 0.18, 4.2]} pos={[0, -0.02, -1.2]} color="#6A5F56" />
      <Box size={[28, 0.12, 12.0]} pos={[0, -0.10, -7.2]} color="#363B46" />
      <UrbanApartmentFacade pos={[-5.2, 3.8, -10.8]} width={10.5} height={7.8} seed={29171} floors={3} cols={4} />
      <UrbanApartmentFacade pos={[5.2, 3.8, -11.0]} width={10.5} height={7.8} seed={29172} floors={4} cols={4} />
      <OverheadWires y={4.7} spanX={15} zPositions={[-2.8, -6.4]} sag={0.42} />
      <PainterlyTree pos={[4.45, 0, -2.65]} seed={29173} mood="dusk" scale={1.15} time={time} />

      {/* Warm Glowing Corner Bakery Shopfront on Left Sidewalk */}
      <group position={[-2.45, 0.07, -2.45]}>
        <Box size={[3.25, 2.65, 1.45]} pos={[0, 1.32, 0]} color="#5C4636" />
        {/* Striped fabric awning */}
        <Box size={[3.45, 0.16, 0.95]} pos={[0, 2.38, 0.85]} rot={[0.28, 0, 0]} color={GOUACHE.fadedBrick} />
        {/* Warm golden bakery display window with golden loaves */}
        <mesh position={[0.15, 1.28, 0.74]} layers={LAYER_FX}>
          <planeGeometry args={[2.15, 1.25]} />
          <meshBasicMaterial color="#F5C678" />
        </mesh>
        {[-0.45, 0.15, 0.72].map((lx, k) => (
          <Cyl key={k} r={0.09} h={0.26} pos={[lx, 0.88, 0.78]} rot={[0, 0, Math.PI / 2]} color="#C88B4B" />
        ))}
        <pointLight position={[0.15, 1.55, 1.35]} color="#F6C87E" intensity={0.82} distance={5.2} />
      </group>

      {/* Flashy sleek dark car speeding past on roadway behind sidewalk without disturbing hero's calm */}
      <group position={[carX, -0.02, -4.85]}>
        <Box size={[1.95, 0.48, 0.88]} pos={[0, 0.28, 0]} color="#232A38" />
        <Box size={[1.05, 0.38, 0.82]} pos={[-0.1, 0.65, 0]} color="#2E3748" />
        <mesh position={[0.98, 0.28, 0.32]} layers={LAYER_FX}>
          <circleGeometry args={[0.10, 10]} />
          <meshBasicMaterial color="#FFE4A4" />
        </mesh>
      </group>
    </group>
  );
};

/** Shot 18 — Misty Wooden Lake Pier At Dusk: Sketching Quietly By Water With Zero Audience */
export const MistyPierQuietSketchbookSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    {/* Calm misty dusk lake surface + golden horizon reflection on LAYER_FX */}
    <Box size={[32, 0.12, 28]} pos={[0, -0.42, -8]} color="#354458" />
    <mesh position={[0.6, -0.34, -9.5]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
      <planeGeometry args={[8.5, 16]} />
      <meshBasicMaterial color="#E6BA7A" transparent opacity={0.30 + Math.sin(time * 1.4) * 0.04} />
    </mesh>

    {/* Distant misty hills & lakeside willow/autumn trees */}
    <Box size={[24, 1.65, 3.0]} pos={[0, 0.35, -16.5]} color="#465064" />
    <PainterlyTree pos={[-3.65, -0.25, -4.45]} seed={29181} mood="dusk" scale={1.25} time={time} />
    <PainterlyTree pos={[3.95, -0.25, -5.85]} seed={29182} mood="dusk" scale={1.15} time={time} />

    {/* Weathered Timber Pier Extending Into Lake (deck top = 0.08, bench crate top = 0.45 -> hero pos[1]=0.10) */}
    <group position={[-0.25, 0, -1.35]}>
      {Array.from({ length: 12 }).map((_, i) => (
        <Box
          key={i}
          size={[2.35, 0.08, 0.28]}
          pos={[0, 0.04, 1.4 - i * 0.34]}
          color={i % 2 === 0 ? "#68503D" : "#5C4635"}
        />
      ))}
      {[
        [-1.05, 0.8],
        [1.05, 0.8],
        [-1.05, -2.1],
        [1.05, -2.1],
      ].map(([px, pz], idx) => (
        <Cyl key={idx} r={0.09} h={1.25} pos={[px, -0.15, pz]} color="#463427" />
      ))}
      {/* Open 4-legged wooden pier bench for hero (pier deck top = 0.08, seat top = 0.53 -> hero pos[1]=0.18, zero shin clipping!) */}
      <Box size={[0.56, 0.06, 0.44]} pos={[-0.15, 0.50, -0.36]} color="#543E2E" />
      <Box size={[0.05, 0.40, 0.05]} pos={[-0.38, 0.28, -0.53]} color="#412F22" />
      <Box size={[0.05, 0.40, 0.05]} pos={[0.08, 0.28, -0.53]} color="#412F22" />
      <Box size={[0.05, 0.40, 0.05]} pos={[-0.38, 0.28, -0.19]} color="#412F22" />
      <Box size={[0.05, 0.40, 0.05]} pos={[0.08, 0.28, -0.19]} color="#412F22" />
      <Cyl r={0.10} h={0.22} pos={[0.62, 0.19, -0.85]} color="#F4C274" />
      <pointLight position={[0.55, 0.55, -0.65]} color="#F6C87E" intensity={0.62} distance={4.2} />
    </group>
  </group>
);
