// EP29 Act I Sets (Shots 01, 02, 04, 05, 06 — Shot 03 is <PsychologyConceptPlate motif="looking-glass" />)
// 100% Episode-Isolated, 0 indoor LushPottedPlant, 0 fillText, open-front architectural depth!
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
  OverheadWires,
  PainterlyTree,
  ProceduralNPC,
  RoomTrim,
  StreetLampProp,
  StuffedBookshelf,
  UrbanApartmentFacade,
} from "../engine/ling/decor3d";

export const boutiqueCafePhotoLook: Look = {
  ...melancholyAlleyLook,
  fog: "#7C6E64",
  sun: { pos: [2.4, 4.6, 2.5], color: "#FFD9A6", intensity: 1.42, shadow: 12 },
  hemi: { sky: "#C8B298", ground: "#4C443E", intensity: 0.76 },
  exposure: 0.96,
  bloom: 0.48,
  aperture: 0.36,
};

export const reunionBanquetLook: Look = {
  ...nostalgicDuskLook,
  fog: "#443B42",
  exposure: 0.95,
  bloom: 0.52,
  aperture: 0.38,
};

export const glassShowcaseStreetLook: Look = {
  ...mutedOfficeLook,
  fog: "#6E7684",
  fogNear: 7,
  fogFar: 30,
  exposure: 0.95,
  bloom: 0.46,
};

export const entrywayArmorRackLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#252E42",
  exposure: 0.96,
  bloom: 0.48,
};

export const stormyBalconyPostLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#1D2638",
  exposure: 0.95,
  bloom: 0.54,
};

/** Shot 01 — Sunlit Boutique Cafe Window Table Where Coffee Steam Fades Away While Arranging For Photo */
export const BoutiqueCafeColdCoffeePhotoSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const steamFade = Math.max(0, 1 - u * 1.6);
  return (
    <group>
      {/* Herringbone oak cafe floor + warm plaster back wall + wide street-view mullioned window */}
      <Box size={[8.6, 0.12, 6.8]} pos={[0, -0.06, -1.2]} color="#543F30" />
      <Box size={[8.6, 4.3, 0.16]} pos={[0, 2.1, -3.1]} color="#685C52" />
      <Box size={[0.16, 4.3, 6.8]} pos={[-3.6, 2.1, -1.2]} color="#5A4F46" />
      <RoomTrim w={8.4} d={6.6} h={4.2} backZ={-3.1} leftX={-3.6} color="#463427" />

      <DetailedCityWindow
        pos={[1.15, 2.18, -2.92]}
        w={2.45}
        h={1.95}
        isNight={false}
        skyColor="#CFAF8B"
        curtainColor="#8E7E6C"
      />

      {/* Espresso bar counter & pastry bell-jar shelf in left-background */}
      <group position={[-1.95, 0, -2.35]}>
        <Box size={[1.85, 0.98, 0.72]} pos={[0, 0.49, 0]} color="#4B382A" />
        <Box size={[1.92, 0.06, 0.78]} pos={[0, 1.00, 0.02]} color="#BFB6A6" />
        {/* Brass espresso machine + stacked ceramic cups */}
        <Box size={[0.52, 0.42, 0.36]} pos={[-0.38, 1.24, 0]} color="#8C7452" />
        <Cyl r={0.14} h={0.18} pos={[0.42, 1.12, 0.06]} color="#E6DEC8" />
        <Box size={[1.55, 0.05, 0.28]} pos={[0, 1.92, -0.32]} color="#5C4636" />
        {[-0.48, -0.16, 0.18, 0.48].map((bx, i) => (
          <Cyl key={i} r={0.06} h={0.18} pos={[bx, 2.04, -0.32]} color={i % 2 === 0 ? "#B86E54" : "#6E7F8C"} />
        ))}
      </group>

      {/* Hanging warm cafe pendant bulb above foreground bistro table */}
      <Cyl r={0.012} h={1.4} pos={[0.12, 3.25, -0.82]} color="#2A2420" />
      <Cyl r={0.18} h={0.14} pos={[0.12, 2.48, -0.82]} color="#D8B274" />
      <pointLight position={[0.12, 2.22, -0.72]} color="#F5C67A" intensity={0.62} distance={4.2} />

      {/* Foreground Round Marble-Top Bistro Table (r=0.42 at z=-0.78 -> minZ=-1.20) + Chair Behind Table (hero at z=-1.36, 16cm clear!) */}
      <group position={[0.12, 0, -0.78]}>
        <Cyl r={0.42} h={0.05} pos={[0, 0.74, 0]} color="#DED6C6" />
        <Cyl r={0.045} h={0.72} pos={[0, 0.36, 0]} color="#2E323A" />
        <Cyl r={0.24} h={0.04} pos={[0, 0.02, 0]} color="#2E323A" />
        {/* Chair behind table */}
        <Box size={[0.46, 0.05, 0.44]} pos={[-0.18, 0.44, -0.60]} color="#584333" />
        <Box size={[0.05, 0.42, 0.05]} pos={[-0.36, 0.21, -0.78]} color="#3F3024" />
        <Box size={[0.05, 0.42, 0.05]} pos={[0, 0.21, -0.78]} color="#3F3024" />
        <Box size={[0.05, 0.42, 0.05]} pos={[-0.36, 0.21, -0.42]} color="#3F3024" />
        <Box size={[0.05, 0.42, 0.05]} pos={[0, 0.21, -0.42]} color="#3F3024" />

        {/* Aesthetic latte cup, croissant plate & propped book — steam dying out as coffee turns cold! */}
        <Cyl r={0.08} h={0.11} pos={[-0.10, 0.82, 0.06]} color="#EFE8D8" />
        <Cyl r={0.12} h={0.02} pos={[0.15, 0.775, 0.10]} color="#E6DEC8" />
        <Box size={[0.13, 0.06, 0.08]} pos={[0.15, 0.81, 0.10]} rot={[0, 0.35, 0]} color="#C89154" />
        <Box size={[0.22, 0.035, 0.16]} pos={[0.11, 0.785, -0.15]} rot={[0, -0.25, 0]} color={GOUACHE.slateBlue} />
        {steamFade > 0.05
          ? [0, 1].map((s) => {
              const p = (time * 0.65 + s * 0.5) % 1;
              return (
                <mesh key={s} position={[-0.10, 0.92 + p * 0.28, 0.06]} layers={LAYER_FX}>
                  <circleGeometry args={[0.04 + p * 0.03, 10]} />
                  <meshBasicMaterial color="#F5F0E6" transparent opacity={steamFade * (1 - p) * 0.45} />
                </mesh>
              );
            })
          : null}
      </group>
    </group>
  );
};

/** Shot 02 — Reunion Banquet Hall With Round Linen Tables, Chandeliers & Stiffly Performing Guests */
export const ReunionBanquetRoundTablesSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    <Box size={[18, 0.12, 14]} pos={[0, -0.06, -2.5]} color="#3D312E" />
    <Box size={[18, 5.2, 0.2]} pos={[0, 2.5, -7.2]} color="#4A4146" />
    {/* Tall arched banquet windows & velvet drapes along back wall */}
    {[-3.8, 0, 3.8].map((wx, i) => (
      <group key={i} position={[wx, 2.45, -7.02]}>
        <mesh layers={LAYER_FX}>
          <planeGeometry args={[1.65, 2.65]} />
          <meshBasicMaterial color="#2D3B55" />
        </mesh>
        <Box size={[0.28, 2.85, 0.12]} pos={[-0.95, 0, 0.06]} color="#6E4442" />
        <Box size={[0.28, 2.85, 0.12]} pos={[0.95, 0, 0.06]} color="#6E4442" />
      </group>
    ))}

    {/* 2 Warm Brass Chandeliers */}
    {[-2.2, 2.2].map((cx, idx) => (
      <group key={idx} position={[cx, 3.85, -2.8]}>
        <Cyl r={0.02} h={1.2} pos={[0, 0.6, 0]} color="#8C7148" />
        <Cyl r={0.55} h={0.06} pos={[0, 0, 0]} color="#9E8052" />
        {[-0.45, -0.15, 0.15, 0.45].map((bx, k) => (
          <mesh key={k} position={[bx, 0.12, 0]} layers={LAYER_FX}>
            <circleGeometry args={[0.08, 12]} />
            <meshBasicMaterial color="#FFE2A4" />
          </mesh>
        ))}
      </group>
    ))}
    <pointLight position={[0, 3.2, -1.5]} color="#F5C67A" intensity={0.78} distance={7.5} />

    {/* Background Pedestal Banquet Round Tables (open under-table legroom!) with seated NPCs */}
    {[-2.85, 2.85].map((tx, idx) => (
      <group key={idx} position={[tx, 0, -3.65]}>
        <Cyl r={0.56} h={0.06} pos={[0, 0.74, 0]} color="#CFC5B4" />
        <Cyl r={0.57} h={0.11} pos={[0, 0.68, 0]} color="#C4B9A6" />
        <Cyl r={0.09} h={0.70} pos={[0, 0.35, 0]} color="#4B3B31" />
        <Cyl r={0.28} h={0.03} pos={[0, 0.015, 0]} color="#3F3128" />
        <Box size={[0.42, 0.05, 0.42]} pos={[-0.72, 0.44, -0.12]} color="#5A4236" />
        <Box size={[0.42, 0.05, 0.42]} pos={[0.72, 0.44, -0.12]} color="#5A4236" />
        <ProceduralNPC pos={[-0.72, 0.10, -0.10]} rotY={1.10} seed={2901 + idx * 11} mode="sit" time={time} />
        <ProceduralNPC pos={[0.72, 0.10, -0.10]} rotY={-1.10} seed={2905 + idx * 13} mode="sit" time={time} />
      </group>
    ))}

    {/* Foreground Pedestal Banquet Table (r=0.52 at z=-0.96 -> minZ=-1.48; hero at z=-1.64 = 16cm clear!) */}
    <group position={[0, 0, -0.96]}>
      <Cyl r={0.52} h={0.06} pos={[0, 0.74, 0]} color="#DFD6C5" />
      <Cyl r={0.53} h={0.11} pos={[0, 0.68, 0]} color="#D2C8B5" />
      <Cyl r={0.085} h={0.70} pos={[0, 0.35, 0]} color="#4E3D32" />
      <Cyl r={0.26} h={0.03} pos={[0, 0.015, 0]} color="#3F3128" />
      {/* Chairs for hero (center-back) and left/right peers */}
      <Box size={[0.46, 0.05, 0.44]} pos={[0, 0.44, -0.70]} color="#5A4236" />
      <Box size={[0.05, 0.42, 0.05]} pos={[-0.19, 0.21, -0.88]} color="#3F2E25" />
      <Box size={[0.05, 0.42, 0.05]} pos={[0.19, 0.21, -0.88]} color="#3F2E25" />
      <Box size={[0.44, 0.05, 0.44]} pos={[-0.70, 0.44, -0.06]} color="#5A4236" />
      <Box size={[0.44, 0.05, 0.44]} pos={[0.70, 0.44, -0.06]} color="#5A4236" />
      {/* Wine glasses & porcelain plates */}
      {[-0.28, 0, 0.28].map((px, k) => (
        <group key={k} position={[px, 0.77, -0.14 + Math.abs(px) * 0.32]}>
          <Cyl r={0.10} h={0.02} pos={[0, 0, 0]} color="#F4EFE6" />
          <Cyl r={0.032} h={0.13} pos={[0.11, 0.065, 0.03]} color="#C8D6E4" />
        </group>
      ))}
      <ProceduralNPC pos={[-0.70, 0.10, -0.06]} rotY={1.15} seed={2921} mode="sit" time={time} />
      <ProceduralNPC pos={[0.70, 0.10, -0.06]} rotY={-1.15} seed={2922} mode="sit" time={time} />
    </group>
  </group>
);

/** Shot 04 — Surreal Street-Side Glass Display Box Apartment Where Passersby Walk Past Without Looking */
export const GlassShowcaseRoomPassersbySet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    {/* Wide urban stone sidewalk + dusk apartment street backdrop */}
    <Box size={[28, 0.14, 22]} pos={[0, -0.07, -4]} color="#484D58" />
    <UrbanApartmentFacade pos={[-5.4, 3.8, -10.8]} width={10.5} height={7.8} seed={2904} floors={4} cols={4} />
    <UrbanApartmentFacade pos={[5.4, 3.8, -11.0]} width={10.5} height={7.8} seed={2906} floors={4} cols={4} />
    <PainterlyTree pos={[-5.8, 0, -7.2]} seed={2941} mood="dusk" scale={1.15} time={time} />
    <PainterlyTree pos={[5.8, 0, -7.4]} seed={2942} mood="dusk" scale={1.15} time={time} />
    <OverheadWires y={4.8} spanX={15} zPositions={[-3.5, -7.2]} sag={0.42} />

    {/* Centerpiece Museum/Shopfront Glass Showcase Cube Sitting Right on the Sidewalk (deck top = 0.24) */}
    <group position={[0, 0, -1.65]}>
      <Box size={[3.45, 0.24, 2.35]} pos={[0, 0.12, 0]} color="#5C4736" />
      <Box size={[3.45, 0.14, 2.35]} pos={[0, 2.72, 0]} color="#353B46" />
      {/* 4 Slender dark iron corner mullions framing transparent glass walls */}
      {[
        [-1.66, -1.10],
        [1.66, -1.10],
        [-1.66, 1.10],
        [1.66, 1.10],
      ].map(([cx, cz], i) => (
        <Box key={i} size={[0.08, 2.52, 0.08]} pos={[cx, 1.46, cz]} color="#282D36" />
      ))}
      <mesh position={[0, 1.46, 1.11]} layers={LAYER_FX}>
        <planeGeometry args={[3.24, 2.38]} />
        <meshBasicMaterial color="#A8C0D8" transparent opacity={0.14} />
      </mesh>
      {/* Meticulously arranged "showroom" furniture inside the glass box */}
      <StuffedBookshelf pos={[-1.12, 0.24, -0.68]} w={1.05} h={1.85} />
      <Box size={[1.15, 0.42, 0.56]} pos={[0.68, 0.45, -0.45]} color={GOUACHE.slateBlue} />
      <Box size={[0.65, 0.34, 0.38]} pos={[0.68, 0.41, 0.32]} color="#7A5D46" />
      <pointLight position={[0, 2.35, 0.2]} color="#FFE0A6" intensity={0.72} distance={4.5} />
    </group>

    {/* 8 Indifferent grey pedestrians walking briskly past in front & behind without glancing once */}
    {[0, 1, 2, 3].map((i) => (
      <ProceduralNPC
        key={`bg-${i}`}
        seed={2950 + i * 19}
        isBlank
        speed={1.25 + (i % 2) * 0.2}
        lane={[
          [-14.5, 0, -3.65 - (i % 2) * 0.65],
          [14.5, 0, -3.65 - (i % 2) * 0.65],
        ]}
        time={time}
      />
    ))}
    {[0, 1, 2].map((i) => (
      <ProceduralNPC
        key={`fg-${i}`}
        seed={2970 + i * 23}
        isBlank
        speed={1.35}
        lane={[
          [14.5, 0, 0.55 + i * 0.38],
          [-14.5, 0, 0.55 + i * 0.38],
        ]}
        time={time + i * 2.1}
      />
    ))}
  </group>
);

/** Shot 05 — Midnight Genkan Apartment Entryway: Heavy Stiff Suit-Coats Hanging Over Shoe Step */
export const EntrywayHeavyArmorCoatsRackSet: React.FC<{ time: number }> = () => (
  <group>
    {/* Lower tiled shoe-entry genkan (x <= 0.15, top = 0) + raised warm wood hallway floor on right (x >= 0.15, top = 0.18) */}
    <Box size={[7.6, 0.12, 6.2]} pos={[0, -0.06, -1.0]} color="#353942" />
    <Box size={[4.0, 0.18, 4.2]} pos={[2.15, 0.09, -1.2]} color="#543F30" />
    <Box size={[7.6, 4.2, 0.16]} pos={[0, 2.05, -2.9]} color="#384152" />
    <Box size={[0.16, 4.2, 6.2]} pos={[-2.95, 2.05, -1.0]} color="#2F3746" />
    <RoomTrim w={7.4} d={6.0} h={4.1} backZ={-2.9} leftX={-2.95} color="#4A382A" />

    {/* Closed wooden apartment front door on left with brass lock & key tray */}
    <Box size={[1.35, 2.55, 0.12]} pos={[-1.85, 1.28, -2.80]} color="#4C392B" />
    <Cyl r={0.035} h={0.08} pos={[-1.34, 1.18, -2.72]} rot={[Math.PI / 2, 0, 0]} color="#B8965A" />
    {/* Neat pair of leather work shoes kicked off on tiled step */}
    <Box size={[0.14, 0.08, 0.28]} pos={[-1.25, 0.04, -1.65]} rot={[0, 0.18, 0]} color="#262220" />
    <Box size={[0.14, 0.08, 0.28]} pos={[-1.02, 0.04, -1.58]} rot={[0, -0.12, 0]} color="#262220" />

    {/* Heavy Wall Coat-Rack holding 4 stiff broad-shouldered "social armor" coats clearly visible against wall */}
    <group position={[0.55, 1.98, -2.72]}>
      <Box size={[2.35, 0.14, 0.08]} pos={[0, 0, 0]} color="#6E533E" />
      {[-0.78, -0.26, 0.26, 0.78].map((hx, idx) => (
        <group key={idx} position={[hx, -0.45, 0.12]}>
          <Box size={[0.46, 0.15, 0.18]} pos={[0, 0.26, 0]} color={idx % 2 === 0 ? "#7E756B" : "#5D6E84"} />
          <Box size={[0.38, 0.78, 0.16]} pos={[0, -0.16, 0]} color={idx % 2 === 0 ? "#6E665D" : "#506074"} />
        </group>
      ))}
    </group>

    {/* Warm hallway overhead sconce + console night-lamp */}
    <Box size={[0.95, 0.86, 0.44]} pos={[2.25, 0.61, -2.45]} color="#5A4434" />
    <Cyl r={0.11} h={0.18} pos={[2.25, 1.15, -2.45]} color="#E6BA74" />
    <pointLight position={[0.25, 2.25, -1.65]} color="#F5C478" intensity={0.62} distance={4.8} />
  </group>
);

/** Shot 06 — Stormy Rain-Lashed Apartment Balcony at Night (posting a curated bright photo amidst storm) */
export const LateNightBalconyRainyStormSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    {/* Wet balcony tile deck + iron security railing + swaying rainy street tree below */}
    <Box size={[6.5, 0.24, 3.2]} pos={[0, -0.12, -0.8]} color="#343C4A" />
    <Box size={[6.5, 4.2, 0.18]} pos={[0, 2.0, -2.35]} color="#2C3444" />
    {/* Sliding balcony glass door behind hero */}
    <mesh position={[-1.35, 1.38, -2.22]} layers={LAYER_FX}>
      <planeGeometry args={[1.85, 2.35]} />
      <meshBasicMaterial color="#3A4C68" transparent opacity={0.45} />
    </mesh>

    {/* Iron balcony balustrade along right/front-back overlooking stormy night street */}
    <Box size={[4.2, 0.06, 0.06]} pos={[1.1, 1.02, -0.25]} color="#1E232D" />
    {Array.from({ length: 11 }).map((_, i) => (
      <Box key={i} size={[0.04, 1.02, 0.04]} pos={[-0.8 + i * 0.38, 0.51, -0.25]} color="#1E232D" />
    ))}

    {/* Background rain-lashed apartment facade, streetlamp & wind-swayed tree */}
    <UrbanApartmentFacade pos={[1.8, 2.8, -8.8]} width={11} height={7.8} seed={2908} isNight floors={4} cols={4} />
    <PainterlyTree
      pos={[2.65, -1.2, -5.2]}
      seed={2909}
      mood="rainy"
      scale={1.25}
      rotY={Math.sin(time * 2.4) * 0.08}
      time={time}
    />
    <StreetLampProp pos={[-2.2, -1.2, -4.8]} height={3.6} lit />
    {/* 4-legged wooden balcony stool under seated hero (pos={[0.12, 0.10, -0.95]}) */}
    <group position={[0.12, 0, -0.97]}>
      <Box size={[0.44, 0.05, 0.42]} pos={[0, 0.44, 0]} color="#564131" />
      <Box size={[0.045, 0.42, 0.045]} pos={[-0.17, 0.21, -0.16]} color="#3E2F23" />
      <Box size={[0.045, 0.42, 0.045]} pos={[0.17, 0.21, -0.16]} color="#3E2F23" />
      <Box size={[0.045, 0.42, 0.045]} pos={[-0.17, 0.21, 0.16]} color="#3E2F23" />
      <Box size={[0.045, 0.42, 0.045]} pos={[0.17, 0.21, 0.16]} color="#3E2F23" />
    </group>
    {/* Controlled subtle phone screen light (<= 0.28 so head ink stays crisp!) */}
    <pointLight position={[0.15, 1.18, -0.65]} color="#7AA2D4" intensity={0.26} distance={2.2} />
  </group>
);
