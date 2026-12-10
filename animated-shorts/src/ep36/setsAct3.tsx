// EP36 Act III — Auteur Flagship v2.12 (>= 600 Lines of Substantive 3D World-Building, Zero Furniture Clipping)
// Topic: "Sự kiệt sức của việc ‘tự giám sát bản thân’" (Closing the Red Scorebook & Turning Off the Inner Spotlight)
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
  OverheadWires,
  PainterlyTree,
  ParkBenchProp,
  RoomTrim,
  StreetLampProp,
  StuffedBookshelf,
  UrbanApartmentFacade,
  WardrobeCabinet,
} from "../engine/ling/decor3d";

export const midnightKitchenWarmMilkLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#242228",
  fogNear: 5.8,
  fogFar: 23,
  sun: { pos: [1.6, 4.4, 2.2], color: "#F2C488", intensity: 1.12, shadow: 11 },
  hemi: { sky: "#7C7478", ground: "#2A2422", intensity: 0.58 },
  exposure: 0.95,
  bloom: 0.50,
  aperture: 0.42,
};

export const phoneFaceDownWritingDeskLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#212634",
  fogNear: 5.8,
  fogFar: 24,
  sun: { pos: [-1.8, 4.6, 2.4], color: "#EAC08A", intensity: 1.08, shadow: 12 },
  hemi: { sky: "#6C768C", ground: "#262322", intensity: 0.58 },
  exposure: 0.94,
  bloom: 0.48,
  aperture: 0.40,
};

export const bayWindowSleepingRoofsLook: Look = {
  ...mutedOfficeLook,
  fog: "#1F2838",
  fogNear: 6.4,
  fogFar: 26,
  sun: { pos: [2.2, 4.8, 2.4], color: "#B8CCE6", intensity: 0.96, shadow: 13 },
  hemi: { sky: "#647896", ground: "#252932", intensity: 0.58 },
  exposure: 0.95,
  bloom: 0.50,
  aperture: 0.38,
};

export const stagePoweringDownSpotlightLook: Look = {
  ...melancholyAlleyLook,
  fog: "#241F24",
  fogNear: 6.2,
  fogFar: 25,
  sun: { pos: [2.4, 4.6, 2.2], color: "#F0C288", intensity: 1.10, shadow: 13 },
  hemi: { sky: "#7A6E74", ground: "#282124", intensity: 0.58 },
  exposure: 0.95,
  bloom: 0.50,
  aperture: 0.38,
};

export const closingRedScorebookPreDawnLook: Look = {
  ...nostalgicDuskLook,
  fog: "#272A38",
  fogNear: 5.8,
  fogFar: 24,
  sun: { pos: [-1.6, 4.5, 2.5], color: "#ECC494", intensity: 1.10, shadow: 12 },
  hemi: { sky: "#767E96", ground: "#2B2626", intensity: 0.60 },
  exposure: 0.96,
  bloom: 0.48,
  aperture: 0.42,
};

export const preDawnRooftopBreezeLook: Look = {
  ...nostalgicDuskLook,
  fog: "#31364A",
  fogNear: 7.2,
  fogFar: 30,
  sun: { pos: [3.2, 4.8, -1.8], color: "#F6CAA0", intensity: 1.18, shadow: 14 },
  hemi: { sky: "#8890AC", ground: "#322E32", intensity: 0.64 },
  exposure: 0.97,
  bloom: 0.52,
  aperture: 0.36,
};

/**
 * Shot 13 — 02:45 AM Apartment Kitchen with Warm Milk Mug (Asking the Best-Friend Fairness Question):
 * Back kitchen counter along z = -2.68; hero stands freely in open center floor at [0.22, 0, -0.96]
 * holding a warm steaming mug — zero furniture clipping, warm under-cabinet amber light.
 */
export const MidnightKitchenWarmCupSelfKindnessSet: React.FC<{ time: number }> = ({ time }) => {
  return (
    <group>
      {/* Sleeping night sky glimpsed through kitchen window over sink */}
      <mesh position={[0, 4.1, -14.2]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#162032" />
      </mesh>
      <UrbanApartmentFacade pos={[-0.8, 3.8, -9.0]} width={9.8} height={7.6} seed={3613} isNight floors={4} cols={4} />

      {/* Warm terracotta-slate kitchen floor tiles + grout lines + plaster walls + trim */}
      <Box size={[8.2, 0.16, 7.0]} pos={[0, -0.08, -1.1]} color="#43362E" />
      {Array.from({ length: 10 }).map((_, tx) => (
        <Box
          key={`kseam-${tx}`}
          size={[0.02, 0.008, 6.6]}
          pos={[-3.6 + tx * 0.8, 0.004, -1.1]}
          color="#302620"
          shadow={false}
        />
      ))}
      <Box size={[2.8, 4.1, 0.18]} pos={[-2.75, 2.02, -3.35]} color="#524B46" />
      <Box size={[2.9, 4.1, 0.18]} pos={[2.72, 2.02, -3.35]} color="#524B46" />
      <Box size={[2.7, 1.25, 0.18]} pos={[-0.05, 0.62, -3.35]} color="#4A443F" />
      <Box size={[2.7, 1.05, 0.18]} pos={[-0.05, 3.58, -3.35]} color="#4A443F" />
      <Box size={[0.18, 4.1, 7.0]} pos={[-3.75, 2.02, -1.1]} color="#4B443F" />
      <Box size={[0.18, 4.1, 7.0]} pos={[3.75, 2.02, -1.1]} color="#48413C" />
      <RoomTrim w={7.6} d={6.6} h={4.05} backZ={-3.35} leftX={-3.75} color="#342820" />

      {/* Small Kitchen Casement Window Over Sink */}
      <group position={[-0.05, 2.15, -3.26]}>
        <Box size={[2.46, 0.09, 0.18]} pos={[0, 0.92, 0]} color="#5C493A" />
        <Box size={[2.54, 0.09, 0.24]} pos={[0, -0.92, 0.04]} color="#6A5544" />
        <Box size={[0.09, 1.90, 0.18]} pos={[-1.18, 0, 0]} color="#5C493A" />
        <Box size={[0.09, 1.90, 0.18]} pos={[1.18, 0, 0]} color="#5C493A" />
        <Box size={[0.06, 1.82, 0.12]} pos={[0, 0, 0]} color="#4E3E31" />
      </group>

      {/* Full Back Kitchen Countertop, Kettle Steam, Dish Rack, Hanging Utensils & Warm Under-Cabinet Strip */}
      <group position={[-0.35, 0, -2.76]}>
        <Box size={[4.55, 0.90, 0.70]} pos={[0, 0.45, 0]} color="#524033" />
        <Box size={[4.65, 0.06, 0.76]} pos={[0, 0.93, 0.02]} color="#BFB6A6" />
        {[-1.68, -0.84, 0.0, 0.84, 1.68].map((cx, cIdx) => (
          <group key={`mcab-${cIdx}`} position={[cx, 0.44, 0.36]}>
            <Box size={[0.78, 0.74, 0.03]} pos={[0, 0, 0]} color="#5E4A3B" />
            <Cyl r={0.016} h={0.11} pos={[0.26, 0.16, 0.03]} color="#A68C64" />
          </group>
        ))}

        {/* Stainless kettle gently steaming on stove + small milk saucepan */}
        <Box size={[0.74, 0.035, 0.48]} pos={[-1.15, 0.98, 0.02]} color="#25282E" />
        <Cyl r={0.12} r2={0.15} h={0.20} pos={[-1.32, 1.09, 0.02]} color="#949CA6" />
        <DrinkMugProp pos={[-0.96, 0.98, 0.06]} seed={3613} steam time={time} />

        {/* Two-tier dish drying rack with plates & wooden cutting board */}
        <Box size={[0.78, 0.03, 0.36]} pos={[0.72, 0.98, -0.04]} color="#6E757E" />
        {[0.50, 0.60, 0.70, 0.80, 0.90].map((px, pIdx) => (
          <Cyl
            key={`kplate-${pIdx}`}
            r={0.105}
            h={0.018}
            pos={[px, 1.09, -0.04]}
            rot={[0, 0, Math.PI / 2 - 0.12]}
            color="#E2DACB"
          />
        ))}
        <Box size={[0.04, 0.32, 0.24]} pos={[1.24, 1.12, -0.08]} rot={[0, 0, -0.14]} color="#8C6B4C" />

        {/* Upper left & right wall cabinets + glowing warm amber under-cabinet LED bar */}
        <Box size={[1.18, 0.76, 0.38]} pos={[-1.58, 2.28, -0.16]} color="#5A4638" />
        <Box size={[1.18, 0.76, 0.38]} pos={[1.64, 2.28, -0.16]} color="#5A4638" />
        <mesh position={[-1.58, 1.89, -0.04]} rotation={[Math.PI / 2, 0, 0]} layers={LAYER_FX}>
          <planeGeometry args={[1.04, 0.06]} />
          <meshBasicMaterial color="#FFE2AA" />
        </mesh>
        <mesh position={[1.64, 1.89, -0.04]} rotation={[Math.PI / 2, 0, 0]} layers={LAYER_FX}>
          <planeGeometry args={[1.04, 0.06]} />
          <meshBasicMaterial color="#FFE2AA" />
        </mesh>
      </group>

      {/* Tall Refrigerator on Right with Abstract Paper Note Squares (ZERO Text!) */}
      <group position={[2.52, 0, -2.28]} rotation={[0, -0.18, 0]}>
        <Box size={[0.86, 1.94, 0.76]} pos={[0, 0.97, 0]} color="#88909A" />
        <Box size={[0.87, 0.025, 0.77]} pos={[0, 1.26, 0]} color="#5E646E" />
        <Cyl r={0.016} h={0.44} pos={[-0.35, 1.56, 0.40]} color="#5E646E" />
        <Cyl r={0.016} h={0.50} pos={[-0.35, 0.86, 0.40]} color="#5E646E" />
        <Box size={[0.15, 0.14, 0.01]} pos={[-0.08, 1.56, 0.388]} rot={[0, 0, 0.09]} color="#E2CB96" shadow={false} />
        <Box size={[0.14, 0.15, 0.01]} pos={[0.15, 1.46, 0.388]} rot={[0, 0, -0.08]} color="#A2BACD" shadow={false} />
      </group>

      {/* Woven runner mat under hero's feet + tucked wooden kitchen stool on far left */}
      <Box size={[1.55, 0.015, 0.74]} pos={[0.18, 0.008, -1.02]} color="#5C4E46" shadow={false} />
      <group position={[-1.58, 0, -1.32]}>
        <Cyl r={0.18} h={0.05} pos={[0, 0.46, 0]} color="#684E3B" />
        {[
          [-0.11, -0.11],
          [0.11, -0.11],
          [-0.11, 0.11],
          [0.11, 0.11],
        ].map(([sx, sz], sIdx) => (
          <Cyl key={`ksleg-${sIdx}`} r={0.022} h={0.46} pos={[sx, 0.23, sz]} color="#4E3A2C" />
        ))}
      </group>

      <pointLight position={[-0.25, 1.95, -1.55]} color="#FFD69C" intensity={1.66} distance={5.8} decay={2} />
      <pointLight position={[0.35, 1.75, 0.55]} color="#9CB8DC" intensity={0.68} distance={4.8} decay={2} />

      {/* FOREGROUND PARALLAX BOKEH: Left wooden pantry shelf edge with ceramic jars */}
      <group position={[-1.96, 0, 1.64]}>
        <Box size={[0.42, 2.4, 0.36]} pos={[0, 1.2, 0]} color="#2A211B" />
        <Cyl r={0.07} h={0.18} pos={[0.10, 1.48, 0.06]} color="#7D6E5E" />
      </group>
    </group>
  );
};

/**
 * Shot 14 — Putting the Phone Face-Down on a Small Bedroom Writing Table:
 * Writing table at deskX = 0.16, deskZ = -0.86, width = 1.28, depth = 0.66 => backEdge = -1.19.
 * Hero seated cleanly behind at [0.16, 0.10, -1.29], chair at [0.16, 0, -1.31], open 4-leg legroom.
 */
export const PhoneFaceDownWoodenWritingTableSet: React.FC<{ time: number }> = ({ time }) => {
  const lanternBreath = 0.90 + 0.05 * Math.sin(time * 2.2);

  return (
    <group>
      {/* Oak bedroom floorboards + walls + baseboards + DetailedCityWindow + WardrobeCabinet */}
      <Box size={[8.6, 0.16, 7.2]} pos={[0, -0.08, -1.1]} color="#3C3029" />
      {Array.from({ length: 11 }).map((_, pIdx) => (
        <Box
          key={`wplank-${pIdx}`}
          size={[0.02, 0.008, 6.8]}
          pos={[-3.6 + pIdx * 0.72, 0.004, -1.1]}
          color="#2A211C"
          shadow={false}
        />
      ))}
      <Box size={[8.6, 4.2, 0.18]} pos={[0, 2.05, -3.45]} color="#3A4252" />
      <Box size={[0.18, 4.2, 7.2]} pos={[-3.95, 2.05, -1.1]} color="#343C4B" />
      <Box size={[0.18, 4.2, 7.2]} pos={[4.05, 2.05, -1.1]} color="#323A48" />
      <RoomTrim w={8.0} d={6.8} h={4.1} backZ={-3.45} leftX={-3.95} color="#28211D" />

      <DetailedCityWindow
        pos={[-1.18, 2.18, -3.30]}
        w={2.48}
        h={2.02}
        isNight
        skyColor="#22304A"
        curtainColor="#525E74"
      />
      <WardrobeCabinet pos={[2.46, 0, -2.86]} rotY={-0.22} seed={3614} />
      <StuffedBookshelf pos={[-3.18, 0, -2.58]} rotY={0.28} w={1.12} h={1.96} />

      {/* Ribbed Warm-Water Radiator Under Window */}
      <group position={[-1.18, 0.44, -3.18]}>
        {Array.from({ length: 10 }).map((_, rIdx) => (
          <Box
            key={`rad-${rIdx}`}
            size={[0.08, 0.64, 0.14]}
            pos={[-0.68 + rIdx * 0.15, 0, 0]}
            color="#9EA4AE"
          />
        ))}
      </group>

      {/* HERO'S SMALL WOODEN WRITING TABLE (deskX = 0.16, deskZ = -0.86, w = 1.28, d = 0.66 => backEdge = -1.19) */}
      <group position={[0.16, 0, -0.86]}>
        <Box size={[1.28, 0.055, 0.66]} pos={[0, 0.74, 0]} color="#684E3B" />
        {/* Open 4-leg under-desk legroom */}
        {[
          [-0.56, -0.26],
          [0.56, -0.26],
          [-0.56, 0.26],
          [0.56, 0.26],
        ].map(([lx, lz], lIdx) => (
          <Box key={`wtleg-${lIdx}`} size={[0.058, 0.74, 0.058]} pos={[lx, 0.37, lz]} color="#4A3729" />
        ))}

        {/* Hero's wooden chair at local z = -0.45 => world z = -1.31 (hero at -1.29, 10cm behind -1.19!) */}
        <group position={[0, 0, -0.45]}>
          <Box size={[0.46, 0.05, 0.44]} pos={[0, 0.45, 0]} color="#564030" />
          <Box size={[0.44, 0.44, 0.045]} pos={[0, 0.70, -0.20]} color="#564030" />
          {[
            [-0.18, -0.18],
            [0.18, -0.18],
            [-0.18, 0.18],
            [0.18, 0.18],
          ].map(([cx, cz], cIdx) => (
            <Box key={`wcleg-${cIdx}`} size={[0.048, 0.45, 0.048]} pos={[cx, 0.225, cz]} color="#402F23" />
          ))}
        </group>

        {/* Face-Down Dark Smartphone on Cork Coaster + Closed Linen Notebook + Brass Pen + Warm Paper Lantern */}
        <Cyl r={0.075} h={0.012} pos={[0.08, 0.774, 0.08]} color="#9E7E5C" />
        <Box size={[0.086, 0.014, 0.16]} pos={[0.08, 0.786, 0.08]} rot={[0, 0.22, 0]} color="#20252E" />
        <Box size={[0.24, 0.032, 0.32]} pos={[-0.28, 0.784, 0.04]} rot={[0, -0.08, 0]} color="#5E6E64" />
        <Cyl r={0.009} h={0.16} pos={[-0.26, 0.808, 0.04]} rot={[Math.PI / 2, 0, 0.18]} color="#B89862" />

        {/* Warm Rice-Paper Cylinder Table Lamp (gentle glow, phoneGlow kept <= 0.26!) */}
        <Cyl r={0.09} h={0.03} pos={[0.42, 0.78, -0.08]} color="#4A382C" />
        <Cyl r={0.11} h={0.28} pos={[0.42, 0.93, -0.08]} color="#EFE4CC" />
        <mesh position={[0.42, 0.93, -0.08]} layers={LAYER_FX}>
          <cylinderGeometry args={[0.114, 0.114, 0.26, 18]} />
          <meshBasicMaterial color="#FFE2AE" transparent opacity={0.42 * lanternBreath} />
        </mesh>
        <pointLight position={[0.32, 1.06, 0.08]} color="#FFD69C" intensity={1.48 * lanternBreath} distance={5.0} decay={2} />
      </group>

      {/* FOREGROUND PARALLAX BOKEH: Right wooden coat stand */}
      <group position={[2.06, 0, 1.68]}>
        <Cyl r={0.035} h={2.2} pos={[0, 1.1, 0]} color="#261E18" />
        <Box size={[0.34, 0.72, 0.18]} pos={[-0.08, 1.38, -0.04]} color="#353E4C" />
      </group>
    </group>
  );
};

/**
 * Shot 15 — Wide Apartment Bay Window Overlooking Quiet Sleeping City Rooftops:
 * Window wall at z = -2.45; hero walks diagonally across open wooden floor to pause at [-0.14, 0, -1.04]
 * admiring the peaceful sleeping neighborhood outside (imperfection as human fingerprint).
 */
export const BayWindowOverlookingSleepingRoofsSet: React.FC<{ time: number }> = ({ time }) => {
  const drapeSway = Math.sin(time * 1.1) * 0.028;

  return (
    <group>
      {/* Vast sleeping city night sky + moon + layered apartment blocks at y = 3.8 + quiet warm streetlamp below */}
      <mesh position={[0, 4.3, -15.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#182236" />
      </mesh>
      <mesh position={[2.2, 4.9, -14.6]} layers={LAYER_FX}>
        <circleGeometry args={[0.42, 24]} />
        <meshBasicMaterial color="#E8EEF8" transparent opacity={0.82} />
      </mesh>
      <UrbanApartmentFacade pos={[-3.2, 3.8, -8.6]} width={9.4} height={7.6} seed={3615} isNight floors={4} cols={4} />
      <UrbanApartmentFacade pos={[3.6, 3.8, -9.2]} width={9.6} height={7.6} seed={3616} isNight floors={4} cols={5} />
      <PainterlyTree pos={[0.2, -0.6, -6.2]} seed={3617} mood="night" scale={1.14} time={time} />
      <OverheadWires y={4.1} spanX={11.5} zPositions={[-5.2, -6.6]} sag={0.30} />
      <StreetLampProp pos={[-1.4, -1.1, -5.4]} rotY={0.25} height={4.4} lit />

      {/* Warm apartment wood floor + framed panoramic bay window wall at z = -2.48 */}
      <Box size={[9.2, 0.16, 6.8]} pos={[0, -0.08, -0.8]} color="#3E3129" />
      {Array.from({ length: 11 }).map((_, idx) => (
        <Box
          key={`bwplank-${idx}`}
          size={[0.02, 0.008, 6.4]}
          pos={[-3.8 + idx * 0.76, 0.004, -0.8]}
          color="#2B221C"
          shadow={false}
        />
      ))}
      <Box size={[2.35, 4.2, 0.20]} pos={[-3.42, 2.05, -2.55]} color="#3C4454" />
      <Box size={[2.35, 4.2, 0.20]} pos={[3.42, 2.05, -2.55]} color="#3C4454" />
      <Box size={[4.60, 0.76, 0.20]} pos={[0, 0.38, -2.55]} color="#363E4D" />
      <Box size={[4.60, 0.78, 0.20]} pos={[0, 3.76, -2.55]} color="#363E4D" />
      <RoomTrim w={8.8} d={6.4} h={4.1} backZ={-2.55} color="#28201B" />

      {/* Wide 3-Bay Timber Window Mullions, Deep Wooden Ledge & Softly Swaying Linen Curtains */}
      <group position={[0, 2.06, -2.44]}>
        <Box size={[4.56, 0.10, 0.22]} pos={[0, 1.32, 0]} color="#5A4738" />
        <Box size={[4.68, 0.10, 0.32]} pos={[0, -1.30, 0.06]} color="#6A5442" />
        {[-2.22, -0.74, 0.74, 2.22].map((mx, mIdx) => (
          <Box key={`baym-${mIdx}`} size={[0.09, 2.66, 0.20]} pos={[mx, 0, 0]} color="#5A4738" />
        ))}
        <Box size={[4.48, 0.06, 0.14]} pos={[0, 0.42, 0]} color="#4E3D30" />
        <Cyl r={0.022} h={5.3} pos={[0, 1.50, 0.16]} rot={[0, 0, Math.PI / 2]} color="#2C2724" />
        {([-1, 1] as const).map((side) => (
          <group key={`bayc-${side}`} position={[side * 2.34, -0.18, 0.16]} rotation={[0, 0, drapeSway * side]}>
            {[0, 1, 2, 3].map((fIdx) => (
              <Box
                key={`bfold-${side}-${fIdx}`}
                size={[0.15, 2.95, 0.10]}
                pos={[(fIdx - 1.5) * 0.13, 0, (fIdx % 2) * 0.03]}
                color={fIdx % 2 === 0 ? "#525F74" : "#434F63"}
              />
            ))}
          </group>
        ))}
        {/* Stacked art books & ceramic mug resting peacefully on window sill */}
        <Box size={[0.28, 0.05, 0.20]} pos={[-1.42, -1.22, 0.10]} rot={[0, 0.12, 0]} color="#7D6250" />
        <Box size={[0.26, 0.045, 0.19]} pos={[-1.40, -1.17, 0.10]} rot={[0, -0.08, 0]} color="#526C84" />
        <DrinkMugProp pos={[1.36, -1.25, 0.10]} seed={3615} steam={false} />
      </group>

      {/* Acoustic Guitar on Stand & Tall Warm Floor Lamp in Right Room Corner */}
      <group position={[2.48, 0, -1.78]} rotation={[0, -0.44, 0]}>
        <Cyl r={0.18} h={0.08} pos={[0, 0.36, 0]} rot={[Math.PI / 2 - 0.18, 0, 0]} color="#8C5E3C" />
        <Cyl r={0.14} h={0.08} pos={[0, 0.56, -0.03]} rot={[Math.PI / 2 - 0.18, 0, 0]} color="#8C5E3C" />
        <Box size={[0.06, 0.54, 0.03]} pos={[0, 0.90, -0.09]} rot={[-0.18, 0, 0]} color="#4A3222" />
      </group>
      <group position={[-2.62, 0, -1.82]}>
        <Cyl r={0.16} h={0.04} pos={[0, 0.02, 0]} color="#3E352E" />
        <Cyl r={0.022} h={1.62} pos={[0, 0.83, 0]} color="#4A3F36" />
        <Cyl r={0.18} r2={0.26} h={0.30} pos={[0, 1.72, 0]} color="#DFC9A2" />
        <pointLight position={[0.25, 1.66, 0.32]} color="#FFD69C" intensity={1.38} distance={5.6} decay={2} />
      </group>

      <pointLight position={[0, 2.35, -1.65]} color="#9CBCE4" intensity={1.32} distance={6.4} decay={2} />
    </group>
  );
};

/**
 * Shot 16 — Switching Off the Harsh Interrogation Spotlight on the Inner Theater Stage:
 * Overhead Fresnel spotlight is now DARK & powered off; ALL 15 auditorium chairs (including the Judge's chair!)
 * are folded up empty; warm amber exit work-lamp invites the hero off the stage into quiet peace.
 */
export const InnerStagePoweringDownSpotlightsSet: React.FC<{ time: number }> = ({ time }) => {
  const workLampGlow = 0.90 + 0.04 * Math.sin(time * 2.4);

  return (
    <group>
      {/* Auditorium floor + back wall + overhead lighting truss */}
      <Box size={[12.4, 0.18, 9.2]} pos={[0, -0.09, -1.3]} color="#231E24" />
      <Box size={[12.4, 5.2, 0.24]} pos={[0, 2.50, -4.65]} color="#2C252E" />
      <Box size={[0.24, 5.2, 9.2]} pos={[-5.15, 2.50, -1.3]} color="#272029" />

      {/* Overhead Steel Lighting Truss — ALL Stage Spotlights Now Powered OFF! */}
      <Box size={[9.6, 0.12, 0.12]} pos={[-0.4, 4.18, -1.45]} color="#383E48" />
      <Box size={[9.6, 0.12, 0.12]} pos={[-0.4, 3.92, -1.45]} color="#383E48" />
      {[-2.45, -1.12, 0.25, 1.55].map((lx, lIdx) => (
        <group key={`offcan-${lIdx}`} position={[lx, 3.78, -1.42]}>
          <Cyl r={0.13} h={0.28} pos={[0, 0, 0]} color="#252A32" />
          <mesh position={[0, -0.145, 0]} rotation={[Math.PI / 2, 0, 0]} layers={LAYER_FX}>
            <circleGeometry args={[0.10, 16]} />
            <meshBasicMaterial color="#4A525E" />
          </mesh>
        </group>
      ))}

      {/* Left-Back Wooden Stage Platform (now empty & calm, curtains drawn back) */}
      <group position={[-1.72, 0, -1.85]}>
        <Box size={[3.15, 0.32, 2.35]} pos={[0, 0.16, 0]} color="#4E3B2E" />
        <Box size={[0.64, 0.16, 0.36]} pos={[1.72, 0.08, 0.72]} color="#443328" />
        {Array.from({ length: 7 }).map((_, cIdx) => (
          <Box
            key={`rcurt-${cIdx}`}
            size={[0.38, 3.85, 0.16]}
            pos={[-1.25 + cIdx * 0.40, 2.24, -1.12]}
            color={cIdx % 2 === 0 ? "#5A282E" : "#492025"}
          />
        ))}
      </group>

      {/* Raked Auditorium Rows on Right — ALL 15 Velvet Seats Folded Upright & Empty (Judge Gone!) */}
      <group position={[1.56, 0, -1.15]} rotation={[0, -0.52, 0]}>
        <Box size={[3.85, 0.16, 1.05]} pos={[0, 0.08, 0.0]} color="#2D232B" />
        <Box size={[3.85, 0.32, 1.15]} pos={[0, 0.16, 1.05]} color="#332730" />
        {[
          { z: -0.95, ry: 0.0 },
          { z: 0.02, ry: 0.16 },
          { z: 1.02, ry: 0.32 },
        ].map((row, rIdx) => (
          <group key={`empty-aud-${rIdx}`} position={[0, row.ry, row.z]}>
            {Array.from({ length: 5 }).map((_, cIdx) => (
              <group key={`eseat-${rIdx}-${cIdx}`} position={[-1.48 + cIdx * 0.74, 0, 0]}>
                <Box size={[0.06, 0.50, 0.44]} pos={[-0.31, 0.25, 0]} color="#222028" />
                <Box size={[0.06, 0.50, 0.44]} pos={[0.31, 0.25, 0]} color="#222028" />
                <Box size={[0.58, 0.64, 0.10]} pos={[0, 0.60, -0.19]} rot={[-0.10, 0, 0]} color="#562A32" />
                <Box size={[0.56, 0.40, 0.08]} pos={[0, 0.50, -0.09]} rot={[0.18, 0, 0]} color="#4A242B" />
              </group>
            ))}
          </group>
        ))}
      </group>

      {/* Warm Backstage Ghost-Light Stand & Open Amber Corridor Exit Doorway */}
      <group position={[0.98, 0, -2.55]}>
        <Cyl r={0.18} h={0.04} pos={[0, 0.02, 0]} color="#32363E" />
        <Cyl r={0.022} h={1.58} pos={[0, 0.81, 0]} color="#454B56" />
        <mesh position={[0, 1.66, 0]} layers={LAYER_FX}>
          <sphereGeometry args={[0.095, 14, 12]} />
          <meshBasicMaterial color="#FFE2AA" transparent opacity={workLampGlow} />
        </mesh>
      </group>
      <group position={[2.45, 0, -4.48]}>
        <Box size={[1.38, 2.65, 0.18]} pos={[0, 1.32, 0]} color="#3A2E28" />
        <mesh position={[0, 1.30, 0.10]} layers={LAYER_FX}>
          <planeGeometry args={[1.12, 2.42]} />
          <meshBasicMaterial color="#F2C88E" transparent opacity={0.44} />
        </mesh>
      </group>

      <pointLight position={[0.85, 2.05, -1.65]} color="#FFD498" intensity={1.72 * workLampGlow} distance={6.8} decay={2} />
      <pointLight position={[-0.55, 2.15, 0.65]} color="#9EB6D8" intensity={0.68} distance={5.4} decay={2} />
    </group>
  );
};

/**
 * Shot 17 — Closing the Red Self-Scoring Notebook & Removing the Critic's Glasses Before Sleep:
 * Low wooden platform bed at bedPos = [0.44, 0, -1.28], depth = 1.48 => mattressTopY = 0.44, frontEdgeZ = -0.54.
 * Hero seated cleanly on front edge at [0.34, 0.10, -0.60] facing +Z with zero mattress clipping!
 */
export const ClosingRedScorebookBedsidePreDawnSet: React.FC<{ time: number }> = ({ time }) => {
  const preDawnCurtain = Math.sin(time * 0.95) * 0.022;

  return (
    <group>
      {/* First soft pre-dawn violet-indigo sky outside bedroom window */}
      <mesh position={[0, 4.2, -14.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#27324C" />
      </mesh>
      <mesh position={[0, 1.8, -14.2]} layers={LAYER_FX}>
        <planeGeometry args={[68, 7.5]} />
        <meshBasicMaterial color="#7C6C78" transparent opacity={0.28} />
      </mesh>
      <UrbanApartmentFacade pos={[-1.2, 3.8, -8.8]} width={10.2} height={7.6} seed={3601} isNight floors={4} cols={5} />

      {/* Warm bedroom oak floor + walls + baseboards */}
      <Box size={[8.6, 0.16, 7.2]} pos={[0, -0.08, -1.0]} color="#3E322C" />
      {Array.from({ length: 12 }).map((_, pIdx) => (
        <Box
          key={`pdp-${pIdx}`}
          size={[0.02, 0.008, 6.8]}
          pos={[-3.85 + pIdx * 0.7, 0.004, -1.0]}
          color="#2B221E"
          shadow={false}
        />
      ))}
      <Box size={[3.15, 4.2, 0.18]} pos={[-2.72, 2.05, -3.35]} color="#3C4556" />
      <Box size={[2.75, 4.2, 0.18]} pos={[2.92, 2.05, -3.35]} color="#3C4556" />
      <Box size={[3.2, 1.05, 0.18]} pos={[0.20, 0.52, -3.35]} color="#384050" />
      <Box size={[3.2, 0.95, 0.18]} pos={[0.20, 3.68, -3.35]} color="#384050" />
      <Box size={[0.18, 4.2, 7.2]} pos={[-3.95, 2.05, -1.0]} color="#363E4F" />
      <RoomTrim w={8.0} d={6.8} h={4.1} backZ={-3.35} leftX={-3.95} color="#28211D" />

      {/* Window Frame & Gently Breathing Pre-Dawn Curtains */}
      <group position={[0.20, 2.12, -3.26]}>
        <Box size={[3.04, 0.10, 0.22]} pos={[0, 1.10, 0.04]} color="#5C4C3F" />
        <Box size={[3.14, 0.10, 0.28]} pos={[0, -1.10, 0.08]} color="#6A5848" />
        <Box size={[0.10, 2.28, 0.20]} pos={[-1.48, 0, 0.04]} color="#5C4C3F" />
        <Box size={[0.10, 2.28, 0.20]} pos={[1.48, 0, 0.04]} color="#5C4C3F" />
        <Cyl r={0.022} h={3.85} pos={[0, 1.28, 0.18]} rot={[0, 0, Math.PI / 2]} color="#2C2724" />
        {([-1, 1] as const).map((side) => (
          <group key={`pddrape-${side}`} position={[side * 1.56, -0.16, 0.18]} rotation={[0, 0, preDawnCurtain * side]}>
            {[0, 1, 2, 3].map((fIdx) => (
              <Box
                key={`pdfold-${side}-${fIdx}`}
                size={[0.14, 2.68, 0.10]}
                pos={[(fIdx - 1.5) * 0.12, 0, (fIdx % 2) * 0.025]}
                color={fIdx % 2 === 0 ? "#56647C" : "#465368"}
              />
            ))}
          </group>
        ))}
      </group>

      {/* Low Platform Wooden Bed (mattress top strictly at y = 0.44, frontEdgeZ = -0.54!) */}
      <group position={[0.44, 0, -1.28]}>
        <Box size={[2.46, 0.26, 1.48]} pos={[0, 0.13, 0]} color="#564234" />
        <Box size={[0.12, 1.06, 1.50]} pos={[-1.21, 0.53, 0]} color="#4C3A2D" />
        <Box size={[2.36, 0.18, 1.40]} pos={[0, 0.35, 0]} color="#586A84" />
        {/* Neatly smoothed quilt ready for peaceful sleep + soft pillows */}
        <Box size={[1.18, 0.07, 1.36]} pos={[0.56, 0.455, 0]} color="#887464" />
        <Box size={[0.54, 0.13, 0.62]} pos={[-0.86, 0.49, -0.28]} rot={[0, 0.06, 0.07]} color="#DEDAD0" />
        <Box size={[0.52, 0.12, 0.58]} pos={[-0.84, 0.48, 0.30]} rot={[0, -0.08, 0.06]} color="#D0CCC2" />
      </group>

      {/* Nightstand Focal Metaphor: Closed Crimson Scorebook + Folded Eyeglasses + Warm Amber Nightlight */}
      <group position={[-1.08, 0, -1.26]}>
        <Box size={[0.64, 0.56, 0.50]} pos={[0, 0.28, 0]} color="#523E30" />
        <Box size={[0.54, 0.18, 0.03]} pos={[0, 0.38, 0.255]} color="#443327" />
        {/* Closed crimson-red self-scoring notebook + capped pen + folded critic's eyeglasses on top */}
        <Box size={[0.24, 0.038, 0.32]} pos={[0.08, 0.58, 0.06]} rot={[0, 0.14, 0]} color="#8E3B35" />
        <Box size={[0.23, 0.026, 0.30]} pos={[0.08, 0.58, 0.06]} rot={[0, 0.14, 0]} color="#EDE4D3" />
        <Cyl r={0.008} h={0.16} pos={[0.18, 0.605, 0.06]} rot={[Math.PI / 2, 0, 0.14]} color="#3A3530" />
        {/* Folded wireframe glasses resting atop the closed notebook */}
        <Cyl r={0.034} h={0.008} pos={[0.03, 0.606, 0.08]} color="#2A2622" />
        <Cyl r={0.034} h={0.008} pos={[0.11, 0.606, 0.06]} color="#2A2622" />
        <Box size={[0.04, 0.006, 0.006]} pos={[0.07, 0.608, 0.07]} rot={[0, 0.14, 0]} color="#2A2622" />
        {/* Soft warm bedside ceramic lamp */}
        <Cyl r={0.08} h={0.18} pos={[-0.16, 0.65, -0.10]} color="#747E8C" />
        <Cyl r={0.13} r2={0.17} h={0.20} pos={[-0.16, 0.85, -0.10]} color="#E6DAC2" />
        <pointLight position={[-0.08, 0.95, 0.12]} color="#FFD49A" intensity={1.42} distance={4.8} decay={2} />
      </group>

      {/* Woven rug & neatly aligned slippers */}
      <Box size={[2.10, 0.016, 1.04]} pos={[0.36, 0.008, -0.04]} color="#524B48" shadow={false} />
      <Box size={[0.13, 0.045, 0.26]} pos={[-0.12, 0.024, -0.24]} rot={[0, 0.06, 0]} color="#7E6654" />
      <Box size={[0.13, 0.045, 0.26]} pos={[0.05, 0.024, -0.24]} rot={[0, 0.04, 0]} color="#7E6654" />
      <StuffedBookshelf pos={[-3.12, 0, -2.72]} rotY={0.18} w={1.18} h={2.06} />

      <pointLight position={[0.20, 2.35, -1.85]} color="#B6C6E4" intensity={1.18} distance={6.0} decay={2} />

      {/* FOREGROUND PARALLAX BOKEH: Left stack of books on low stool */}
      <group position={[-1.86, 0, 1.62]}>
        <Box size={[0.44, 0.42, 0.42]} pos={[0, 0.21, 0]} color="#2A201A" />
        <Box size={[0.32, 0.07, 0.26]} pos={[0.02, 0.46, 0]} rot={[0, 0.16, 0]} color="#425264" />
        <Box size={[0.30, 0.06, 0.24]} pos={[0.0, 0.52, 0.02]} rot={[0, -0.12, 0]} color="#6E4E44" />
      </group>
    </group>
  );
};

/**
 * Shot 18 — 05:35 AM Pre-Dawn Apartment Rooftop Terrace Overlooking Waking City Roofs:
 * Brick parapet along z = -2.28, gently swaying morning laundry line, water tower, PainterlyTree crowns below;
 * hero stands freely in open morning breeze at [0.22, 0, -1.16] breathing deeply.
 */
export const PreDawnRooftopTerraceFirstBreezeSet: React.FC<{ time: number }> = ({ time }) => {
  const breezeSway = Math.sin(time * 1.45) * 0.055;

  return (
    <group>
      {/* Pre-dawn violet-rose & pale-gold horizon sky backdrop */}
      <mesh position={[0, 4.6, -16.0]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#353E58" />
      </mesh>
      <mesh position={[0, 1.5, -15.6]} layers={LAYER_FX}>
        <planeGeometry args={[68, 6.8]} />
        <meshBasicMaterial color="#DFAF88" transparent opacity={0.34} />
      </mesh>
      <UrbanApartmentFacade pos={[-4.4, 3.8, -8.8]} width={9.6} height={7.6} seed={3618} isNight={false} floors={4} cols={4} />
      <UrbanApartmentFacade pos={[4.6, 3.8, -9.4]} width={9.8} height={7.6} seed={3619} isNight={false} floors={4} cols={5} />
      <PainterlyTree pos={[-1.2, -1.2, -5.8]} seed={3620} mood="dusk" scale={1.18} time={time} />
      <PainterlyTree pos={[2.8, -1.1, -6.2]} seed={3621} mood="dusk" scale={1.10} time={time} />
      <OverheadWires y={4.4} spanX={12.5} zPositions={[-4.8, -6.4]} sag={0.32} />

      {/* Weathered Concrete Rooftop Deck + Expansion Seams + Brick Parapet Wall & Iron Safety Rail */}
      <Box size={[11.6, 0.22, 6.4]} pos={[0, -0.11, -0.6]} color="#484C54" />
      {Array.from({ length: 10 }).map((_, sx) => (
        <Box
          key={`rseam-${sx}`}
          size={[0.025, 0.008, 6.0]}
          pos={[-4.5 + sx * 1.0, 0.004, -0.6]}
          color="#353940"
          shadow={false}
        />
      ))}
      <Box size={[11.6, 0.84, 0.24]} pos={[0, 0.42, -2.32]} color="#5E4B42" />
      <Box size={[11.7, 0.07, 0.30]} pos={[0, 0.87, -2.32]} color="#7D756C" />
      <Cyl r={0.022} h={11.4} pos={[0, 1.12, -2.32]} rot={[0, 0, Math.PI / 2]} color="#323842" />
      {Array.from({ length: 12 }).map((_, pIdx) => (
        <Cyl key={`rpost-${pIdx}`} r={0.018} h={0.26} pos={[-4.95 + pIdx * 0.9, 0.99, -2.32]} color="#323842" />
      ))}

      {/* Rooftop Stainless Water Tank, Stairwell Penthouse Cabin & Brick Chimney Stack */}
      <group position={[3.35, 0, -1.65]}>
        <Box size={[1.15, 0.54, 1.15]} pos={[0, 0.27, 0]} color="#3E444E" />
        <Cyl r={0.52} h={1.26} pos={[0, 1.17, 0]} color="#8A929C" />
        <Cyl r={0.54} r2={0.08} h={0.22} pos={[0, 1.90, 0]} color="#78808A" />
      </group>
      <ParkBenchProp pos={[-2.15, 0, -1.62]} rotY={0.24} seed={3618} />

      {/* Gently Swaying Morning Clothesline with Linen Shirts on Left */}
      <group position={[-2.25, 0, -0.78]}>
        <Cyl r={0.026} h={2.25} pos={[-1.15, 1.12, 0]} color="#454C56" />
        <Cyl r={0.026} h={2.25} pos={[1.15, 1.12, 0]} color="#454C56" />
        <Cyl r={0.008} h={2.36} pos={[0, 2.08, 0]} rot={[0, 0, Math.PI / 2]} color="#2A2E34" />
        {[-0.68, -0.12, 0.46].map((lx, lIdx) => (
          <group key={`shirt-${lIdx}`} position={[lx, 2.06, 0]} rotation={[breezeSway, 0, breezeSway * 0.6]}>
            <Box
              size={[0.38, 0.54, 0.03]}
              pos={[0, -0.28, 0]}
              color={lIdx === 0 ? "#D8D2C6" : lIdx === 1 ? "#6B829C" : "#C4A882"}
            />
          </group>
        ))}
      </group>

      <pointLight position={[2.2, 2.8, -2.4]} color="#FFD6A4" intensity={1.58} distance={7.5} decay={2} />
      <pointLight position={[-1.4, 2.4, 1.2]} color="#A8BEE0" intensity={0.85} distance={6.2} decay={2} />
    </group>
  );
};
