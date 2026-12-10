// EP30 Act IV — Auteur Flagship v2.11 (>= 600 Lines of Substantive 3D World-Building)
// Topic: "Hội chứng ‘tiếc công’ — Những buổi sớm mai được cứu lấy sau khi buông tấm vé hết hạn"
// Shots 19, 20, 21, 22, 23, 24 (All 6 are full-screen 3D lived-in visual cinema scenes!)
// Real-World Director Cinematography: 85mm train-window portrait close-up, exterior mullion cafe window frame-within-a-frame,
// sidewalk lamp-post parallax tracking, foreground bench ticket rack-focus, hillside OTS coastal viaduct, sweeping morning crane finale.
import React from "react";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look } from "../engine/Stage";
import {
  melancholyAlleyLook,
  nostalgicDuskLook,
} from "../engine/ling/moods";
import {
  OverheadWires,
  PainterlyTree,
  ProceduralNPC,
  RoomTrim,
  StreetLampProp,
  StuffedBookshelf,
  UrbanApartmentFacade,
} from "../engine/ling/decor3d";

export const macroTrainSunriseLook: Look = {
  ...melancholyAlleyLook,
  fog: "#7E7264",
  fogNear: 5.5,
  fogFar: 24,
  sun: { pos: [2.6, 3.8, -2.2], color: "#FFE0A8", intensity: 1.52, shadow: 10 },
  hemi: { sky: "#D8C4A6", ground: "#4D3F33", intensity: 0.78 },
  exposure: 0.98,
  bloom: 0.54,
  aperture: 0.44,
};

export const bookshopCafeWindowLook: Look = {
  ...melancholyAlleyLook,
  fog: "#766C60",
  fogNear: 6.5,
  fogFar: 27,
  sun: { pos: [-2.8, 5.2, 2.8], color: "#FFE2AE", intensity: 1.48, shadow: 13 },
  hemi: { sky: "#CBB89E", ground: "#483C32", intensity: 0.74 },
  exposure: 0.97,
  bloom: 0.50,
  aperture: 0.40,
};

export const sunlitBakeryAlleyLook: Look = {
  ...melancholyAlleyLook,
  fog: "#7A7E86",
  fogNear: 7.5,
  fogFar: 30,
  sun: { pos: [3.4, 5.6, 2.4], color: "#FFE4B2", intensity: 1.46, shadow: 14 },
  hemi: { sky: "#BFCAD6", ground: "#4A4640", intensity: 0.76 },
  exposure: 0.97,
  bloom: 0.48,
  aperture: 0.36,
};

export const benchTicketFootbridgeLook: Look = {
  ...nostalgicDuskLook,
  fog: "#7A766E",
  fogNear: 7.0,
  fogFar: 29,
  sun: { pos: [3.2, 5.0, -2.6], color: "#FFE1AA", intensity: 1.48, shadow: 14 },
  hemi: { sky: "#C6C0B4", ground: "#48433C", intensity: 0.74 },
  exposure: 0.97,
  bloom: 0.50,
  aperture: 0.40,
};

export const hilltopCoastalViaductLook: Look = {
  ...melancholyAlleyLook,
  fog: "#7E828A",
  fogNear: 9.0,
  fogFar: 36,
  sun: { pos: [4.2, 4.8, -5.2], color: "#FFDCA0", intensity: 1.54, shadow: 16 },
  hemi: { sky: "#CAD0D8", ground: "#4A4B42", intensity: 0.76 },
  exposure: 0.98,
  bloom: 0.54,
  aperture: 0.34,
};

export const morningStationBoulevardCraneLook: Look = {
  ...melancholyAlleyLook,
  fog: "#7C7870",
  fogNear: 9.5,
  fogFar: 38,
  sun: { pos: [4.5, 5.8, -3.5], color: "#FFE2AC", intensity: 1.52, shadow: 18 },
  hemi: { sky: "#CFC6B6", ground: "#49443E", intensity: 0.76 },
  exposure: 0.98,
  bloom: 0.52,
  aperture: 0.30,
};

/**
 * Shot 19 — Intimate Morning Train Window Close-Up (Waking Without Self-Deception):
 * Warm walnut-trimmed passenger carriage interior, plush olive-slate seat back, small fold-down tray
 * with hot paper coffee cup & pocket notebook, rolled linen window shade, and passing morning trees & sunbeams outside!
 */
export const MacroPeacefulExhaleMorningTrainWindowSet: React.FC<{ time: number }> = ({ time }) => {
  const treeGlideA = 2.8 - ((time * 1.85) % 6.4);
  const treeGlideB = 2.8 - (((time * 1.85) + 3.2) % 6.4);

  return (
    <group>
      {/* Train carriage floor, walnut Wainscot interior wall & olive-velvet seat */}
      <Box size={[5.4, 0.14, 4.2]} pos={[0, -0.07, -0.4]} color="#47372B" />
      <Box size={[5.4, 0.96, 0.16]} pos={[0, 0.48, -1.38]} color="#5A4433" />
      <Box size={[1.45, 2.45, 0.16]} pos={[-1.95, 2.15, -1.38]} color="#68584A" />
      <Box size={[1.45, 2.45, 0.16]} pos={[1.95, 2.15, -1.38]} color="#68584A" />
      <Box size={[5.4, 0.65, 0.18]} pos={[0, 3.05, -1.38]} color="#5C4D40" />

      {/* Overhead brass luggage rack bar with small canvas travel bag */}
      <Cyl r={0.016} h={3.6} pos={[0, 2.68, -1.08]} rot={[0, 0, Math.PI / 2]} color="#9E8558" />
      <Cyl r={0.014} h={3.6} pos={[0, 2.68, -0.86]} rot={[0, 0, Math.PI / 2]} color="#9E8558" />
      <Box size={[0.64, 0.28, 0.34]} pos={[-0.78, 2.84, -0.98]} rot={[0, 0.08, 0]} color="#7D6A54" />

      {/* Large Train Carriage Window Opening + Rolled Linen Shade + Passing Morning Landscape */}
      <group position={[0, 1.82, -1.36]}>
        <mesh position={[0, 0, -0.95]} layers={LAYER_FX}>
          <planeGeometry args={[5.2, 2.8]} />
          <meshBasicMaterial color="#E6CCA0" />
        </mesh>
        <mesh position={[0.78, 0.46, -0.92]} layers={LAYER_FX}>
          <circleGeometry args={[0.28, 20]} />
          <meshBasicMaterial color="#FFF4CE" />
        </mesh>
        {/* Gliding morning countryside trees outside train window */}
        <PainterlyTree pos={[treeGlideA, -1.65, -0.62]} scale={0.95} seed={3191} mood="sunny" time={time} />
        <PainterlyTree pos={[treeGlideB, -1.72, -0.74]} scale={0.86} seed={3192} mood="autumn" time={time} />

        {/* Brass-cornered wooden window frame + rolled fabric sun-blind */}
        <Box size={[2.56, 0.09, 0.18]} pos={[0, 0.88, 0.04]} color="#4E3A2B" />
        <Box size={[2.56, 0.09, 0.22]} pos={[0, -0.88, 0.06]} color="#4E3A2B" />
        <Box size={[0.09, 1.84, 0.18]} pos={[-1.24, 0, 0.04]} color="#4E3A2B" />
        <Box size={[0.09, 1.84, 0.18]} pos={[1.24, 0, 0.04]} color="#4E3A2B" />
        <Cyl r={0.048} h={2.38} pos={[0, 0.80, 0.09]} rot={[0, 0, Math.PI / 2]} color="#C8BDA8" />
      </group>

      {/* Cushioned Train Bench Seat + Small Window Side-Table with Warm Coffee Cup */}
      <group position={[-0.18, 0, -0.48]}>
        <Box size={[0.88, 0.12, 0.54]} pos={[0, 0.44, 0]} color="#4B5B56" />
        <Box size={[0.86, 0.78, 0.14]} pos={[-0.36, 0.84, -0.02]} rot={[0, 0, 0.08]} color="#43524D" />
        <Box size={[0.10, 0.38, 0.50]} pos={[0, 0.20, 0]} color="#352B24" />
      </group>
      <group position={[0.58, 0, -0.82]}>
        <Box size={[0.54, 0.04, 0.42]} pos={[0, 0.74, 0]} color="#6B513C" />
        <Cyl r={0.024} h={0.74} pos={[0, 0.37, -0.14]} color="#3D3530" />
        <Cyl r={0.052} h={0.13} pos={[-0.10, 0.82, 0.04]} color="#E6DEC8" />
        <Cyl r={0.056} h={0.022} pos={[-0.10, 0.89, 0.04]} color="#5C4636" />
        <Box size={[0.18, 0.024, 0.24]} pos={[0.12, 0.77, 0.02]} rot={[0, -0.16, 0]} color="#6E5A48" />
      </group>

      <pointLight position={[0.45, 1.85, -0.35]} color="#FFE0A6" intensity={1.68} distance={5.2} decay={2} />
    </group>
  );
};

/**
 * Shot 20 — Sunlit Bookshop-Cafe Corner Viewed Through Exterior Mullion Window:
 * Camera placed on stone sidewalk looking slightly diagonally in through warm wooden window mullions (kept on far left/right!):
 * cozy interior oak bookshelves, espresso/tea counter with copper kettle & hanging cups, pendant lamp,
 * and by the window table, the protagonist opening a fresh white notebook beside a steaming teacup!
 */
export const MorningBookshopCafeCornerNewNotebookSet: React.FC<{ time: number }> = ({ time }) => {
  const teaSteam = (time * 0.6) % 1;

  return (
    <group>
      {/* Interior warm walnut floor + exterior stone sidewalk strip in foreground */}
      <Box size={[9.4, 0.14, 6.4]} pos={[0, -0.07, -1.35]} color="#543E2E" />
      <Box size={[9.8, 0.16, 2.2]} pos={[0, -0.09, 2.45]} color="#5A5E66" />
      <Box size={[9.4, 4.2, 0.18]} pos={[0, 2.05, -3.65]} color="#6C6055" />
      <Box size={[0.18, 4.2, 6.4]} pos={[-3.95, 2.05, -1.35]} color="#5E5349" />
      <RoomTrim w={9.0} d={6.0} h={4.0} backZ={-3.65} leftX={-3.95} color="#423124" />

      {/* Back Wall Packed with Two Tall Bookshop Shelves + Wooden Tea Counter */}
      <StuffedBookshelf pos={[-2.45, 0, -3.12]} w={1.24} h={2.18} />
      <StuffedBookshelf pos={[-1.08, 0, -3.12]} w={1.24} h={2.18} />

      <group position={[1.95, 0, -2.75]}>
        <Box size={[2.15, 0.96, 0.74]} pos={[0, 0.48, 0]} color="#4B382A" />
        <Box size={[2.24, 0.06, 0.80]} pos={[0, 0.98, 0.02]} color="#C8BFB0" />
        {/* Copper pour-over kettle, glass jar of tea leaves & hanging ceramic mugs */}
        <Cyl r={0.10} h={0.20} pos={[-0.48, 1.11, 0.04]} color="#B87E52" />
        <Cyl r={0.08} h={0.22} pos={[0.08, 1.12, -0.06]} color="#8AA298" />
        <Box size={[1.68, 0.05, 0.28]} pos={[0, 2.02, -0.28]} color="#564131" />
        {[-0.52, -0.18, 0.18, 0.52].map((mx, mIdx) => (
          <Cyl key={`cmug-${mIdx}`} r={0.055} h={0.11} pos={[mx, 1.90, -0.22]} color="#E6DEC8" />
        ))}
      </group>

      {/* HERO'S SUNNY WINDOW TABLE: Fresh Blank Open Notebook + Brass Pen + Steaming Teacup (tableMinZ=-0.96, heroZ=-1.08!) */}
      <group position={[0.18, 0, -0.56]}>
        <Cyl r={0.40} h={0.05} pos={[0, 0.74, 0]} color="#6E543E" />
        <Cyl r={0.055} h={0.72} pos={[0, 0.36, 0]} color="#3B312A" />
        <Cyl r={0.24} h={0.04} pos={[0, 0.02, 0]} color="#322923" />

        {/* Wooden cafe chair behind table (world z = -1.10 -> hero at -1.08, 12cm behind tableMinZ=-0.96!) */}
        <group position={[0, 0, -0.54]}>
          <Box size={[0.46, 0.05, 0.44]} pos={[0, 0.45, 0]} color="#5C4533" />
          <Box size={[0.05, 0.45, 0.05]} pos={[-0.18, 0.225, -0.18]} color="#483628" />
          <Box size={[0.05, 0.45, 0.05]} pos={[0.18, 0.225, -0.18]} color="#483628" />
          <Box size={[0.05, 0.45, 0.05]} pos={[-0.18, 0.225, 0.18]} color="#483628" />
          <Box size={[0.05, 0.45, 0.05]} pos={[0.18, 0.225, 0.18]} color="#483628" />
          <Box size={[0.44, 0.46, 0.045]} pos={[0, 0.70, -0.20]} color="#5C4533" />
        </group>

        {/* Crisp white open two-page notebook + brass fountain pen + steaming cup */}
        <Box size={[0.32, 0.018, 0.22]} pos={[-0.04, 0.775, 0.04]} rot={[0, 0.06, 0]} color="#F4EFE4" />
        <Box size={[0.008, 0.022, 0.22]} pos={[-0.04, 0.778, 0.04]} rot={[0, 0.06, 0]} color="#C8BFB0" shadow={false} />
        <Cyl r={0.008} h={0.16} pos={[0.15, 0.785, 0.06]} rot={[Math.PI / 2, 0, 0.35]} color="#B89458" />
        <Cyl r={0.052} h={0.09} pos={[-0.25, 0.81, 0.02]} color="#DFD6C4" />
        <mesh position={[-0.25, 0.90 + teaSteam * 0.26, 0.02]} layers={LAYER_FX}>
          <circleGeometry args={[0.038 + teaSteam * 0.03, 10]} />
          <meshBasicMaterial color="#FFF6E2" transparent opacity={(1 - teaSteam) * 0.36} />
        </mesh>

        {/* Warm milk-glass cafe pendant globe (raised above head height so face stays crisp!) */}
        <Cyl r={0.01} h={1.02} pos={[0, 2.76, 0]} color="#352C25" />
        <mesh position={[0, 2.22, 0]} layers={LAYER_FX}>
          <circleGeometry args={[0.14, 18]} />
          <meshBasicMaterial color="#FFE8B6" />
        </mesh>
        <pointLight position={[0.28, 2.05, 0.52]} color="#FFDC9E" intensity={1.34} distance={5.8} decay={2} />
      </group>

      {/* FOREGROUND EXTERIOR BOOKSHOP-CAFE WINDOW FRAME + SIDEWALK EASEL & UMBRELLA STAND */}
      <group position={[0, 0, 1.48]}>
        <Box size={[0.88, 0.68, 0.24]} pos={[-1.92, 0.34, 0]} color="#3F4D48" />
        <Box size={[0.88, 0.68, 0.24]} pos={[1.92, 0.34, 0]} color="#3F4D48" />
        <Box size={[0.16, 3.55, 0.22]} pos={[-1.48, 1.78, 0]} color="#483628" />
        <Box size={[0.16, 3.55, 0.22]} pos={[1.48, 1.78, 0]} color="#483628" />
        <Box size={[4.6, 0.24, 0.58]} pos={[0, 3.35, 0.22]} rot={[0.24, 0, 0]} color="#6E4A3E" />
        {/* Wooden sidewalk A-frame chalkboard easel on far right sidewalk (abstract teacup emblem, zero text!) */}
        <group position={[2.12, 0, 0.52]} rotation={[0, -0.32, 0]}>
          <Box size={[0.48, 0.82, 0.04]} pos={[0, 0.42, 0.12]} rot={[-0.18, 0, 0]} color="#4E3B2C" />
          <Box size={[0.48, 0.82, 0.04]} pos={[0, 0.42, -0.12]} rot={[0.18, 0, 0]} color="#453426" />
          <Box size={[0.38, 0.56, 0.02]} pos={[0, 0.46, 0.14]} rot={[-0.18, 0, 0]} color="#2A3238" />
          <Cyl r={0.07} h={0.015} pos={[0, 0.46, 0.155]} rot={[Math.PI / 2 - 0.18, 0, 0]} color="#DFC492" />
        </group>
        {/* Brass umbrella stand by entrance pillar */}
        <Cyl r={0.11} h={0.46} pos={[-1.56, 0.23, 0.36]} color="#685846" />
      </group>
    </group>
  );
};

/**
 * Shot 21 — Post-Rain Sunlit Neighborhood Bakery Alley & Parked Wicker-Basket Bicycle:
 * Freshly washed stone pavement with sky-reflecting puddle, warm corner bakery with open wooden shutters
 * & golden loaves on display shelf, vintage bicycle parked against brick wall, overhead wires,
 * blooming PainterlyTree, strolling neighbor NPC, and foreground cast-iron lamp post for tracking parallax!
 */
export const SunlitAlleyBicycleRepairAndBakeryLifeSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    {/* Sun-dappled cobblestone lane + raised sidewalk + drying sky-mirror puddle */}
    <Box size={[15.5, 0.18, 4.6]} pos={[0, -0.09, 1.25]} color="#4C5058" />
    <Box size={[15.5, 0.22, 4.2]} pos={[0, 0.02, -2.15]} color="#645E56" />
    <Box size={[15.5, 0.16, 0.18]} pos={[0, 0.04, -0.08]} color="#78726A" />
    <mesh position={[0.85, 0.008, 0.85]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.5, 0.62, 1]} layers={LAYER_FX}>
      <circleGeometry args={[0.64, 20]} />
      <meshBasicMaterial color="#D8E4F0" transparent opacity={0.30} />
    </mesh>

    {/* Warm Neighborhood Shophouse Row + Open Corner Bakery Storefront on Left-Center */}
    <UrbanApartmentFacade pos={[0.8, 3.88, -4.45]} width={13.4} floors={3} seed={3021} />
    <group position={[-1.55, 0.13, -3.25]}>
      <Box size={[2.85, 2.68, 0.96]} pos={[0, 1.34, -0.35]} color="#6E5B4B" />
      {/* Striped terracotta-and-cream cloth awning */}
      <Box size={[2.96, 0.08, 0.92]} pos={[0, 2.42, 0.42]} rot={[0.28, 0, 0]} color="#9E5E48" />
      {/* Warm glowing bakery display window + wooden bread shelves with baguettes & round loaves */}
      <mesh position={[0, 1.38, 0.14]} layers={LAYER_FX}>
        <planeGeometry args={[2.15, 1.25]} />
        <meshBasicMaterial color="#FFE3AB" />
      </mesh>
      <Box size={[2.28, 0.08, 0.22]} pos={[0, 0.74, 0.18]} color="#543E2E" />
      {[-0.68, -0.22, 0.24, 0.68].map((bx, bIdx) => (
        <Cyl
          key={`loaf-${bIdx}`}
          r={0.075}
          h={0.28}
          pos={[bx, 0.94, 0.16]}
          rot={[0, 0.2, Math.PI / 2]}
          color="#C88E4E"
        />
      ))}
      <pointLight position={[0, 1.65, 0.75]} color="#FFD898" intensity={1.65} distance={5.8} decay={2} />
    </group>

    {/* Vintage Town Bicycle with Wicker Front Basket Parked Against Brick Wall */}
    <group position={[1.62, 0.13, -2.55]} rotation={[0, -0.18, 0.08]}>
      <Cyl r={0.28} h={0.04} pos={[-0.48, 0.28, 0]} rot={[Math.PI / 2, 0, 0]} color="#2D323A" />
      <Cyl r={0.28} h={0.04} pos={[0.48, 0.28, 0]} rot={[Math.PI / 2, 0, 0]} color="#2D323A" />
      <Cyl r={0.015} h={0.62} pos={[-0.12, 0.48, 0]} rot={[0, 0, -0.58]} color="#4B686E" />
      <Cyl r={0.015} h={0.58} pos={[0.18, 0.52, 0]} rot={[0, 0, 0.42]} color="#4B686E" />
      <Box size={[0.20, 0.05, 0.14]} pos={[-0.24, 0.74, 0]} color="#5C412E" />
      {/* Woven wicker handlebar basket */}
      <Box size={[0.22, 0.20, 0.26]} pos={[0.46, 0.72, 0]} color="#9E825B" />
    </group>

    {/* Painterly Morning Trees, Overhead Wires & Peaceful Neighbor Strolling */}
    <PainterlyTree pos={[4.15, 0.12, -2.95]} scale={1.32} seed={3211} mood="sunny" time={time} />
    <OverheadWires spanX={13.5} y={3.88} zPositions={[-2.6, -3.4]} sag={0.18} />
    <ProceduralNPC lane={[[13.0, 0.13, -1.75], [-13.0, 0.13, -1.75]]} speed={0.72} time={time + 4.5} seed={3215} />

    {/* FOREGROUND CAST-IRON STREETLAMP POST on Far Left (`x = -2.35, z = 1.85`) */}
    <StreetLampProp pos={[-2.35, 0, 1.85]} height={3.55} lit />
  </group>
);

/**
 * Shot 22 — Old Paper Ticket Left Peacefully on Sunlit Wooden Bench Before Open Canal Footbridge:
 * Low foreground bench composition: on the left foreground wooden slat bench sits the faded expired ticket
 * warmed by morning sun; in the right-center background, an arched timber-and-iron footbridge crosses a calm canal!
 */
export const WoodenFootbridgeLeavingOldTicketOnBenchSet: React.FC<{ time: number }> = ({ time }) => {
  const rippleShift = Math.sin(time * 1.5) * 0.12;

  return (
    <group>
      {/* Stone station forecourt plaza + canal embankment + shimmering morning canal water */}
      <Box size={[14.0, 0.22, 5.2]} pos={[0, -0.11, 0.65]} color="#625C54" />
      <Box size={[14.0, 0.28, 0.34]} pos={[0, 0.04, -1.88]} color="#766F66" />
      <Box size={[16.0, 0.18, 5.6]} pos={[0, -0.58, -4.65]} color="#3F5668" />
      <Box size={[16.0, 0.28, 3.8]} pos={[0, -0.08, -8.85]} color="#5C6258" />

      {/* Sunlit ripples on canal surface */}
      {[-2.4, 0.2, 2.8].map((rx, rIdx) => (
        <mesh
          key={`cripple-${rIdx}`}
          position={[rx + rippleShift, -0.47, -4.35 - rIdx * 0.45]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={[1.8, 0.28, 1]}
          layers={LAYER_FX}
        >
          <circleGeometry args={[0.55, 16]} />
          <meshBasicMaterial color="#FFE5B0" transparent opacity={0.24} />
        </mesh>
      ))}

      {/* FOREGROUND HERO METAPHOR (Left Foreground): Weathered Bench + Faded Old Ticket Resting in Sunlight */}
      <group position={[-1.18, 0, 0.72]} rotation={[0, 0.24, 0]}>
        {[-0.68, 0.68].map((lx, lIdx) => (
          <group key={`fbleg-${lIdx}`} position={[lx, 0, 0]}>
            <Box size={[0.08, 0.44, 0.48]} pos={[0, 0.22, 0]} color="#323842" />
            <Box size={[0.08, 0.44, 0.08]} pos={[0, 0.64, -0.20]} color="#323842" />
          </group>
        ))}
        {[-0.14, 0.0, 0.14].map((sz, sIdx) => (
          <Box key={`fbslat-${sIdx}`} size={[1.56, 0.045, 0.11]} pos={[0, 0.45, sz]} color="#745B44" />
        ))}
        {[0.58, 0.72].map((by, bIdx) => (
          <Box key={`fbback-${bIdx}`} size={[1.56, 0.09, 0.045]} pos={[0, by, -0.21]} color="#6B533D" />
        ))}
        {/* The Left-Behind Expired Paper Ticket resting peacefully on the sunlit wooden slat */}
        <Box size={[0.20, 0.008, 0.10]} pos={[0.32, 0.478, 0.08]} rot={[0, -0.28, 0]} color="#DFC492" />
        <Box size={[0.03, 0.010, 0.09]} pos={[0.39, 0.479, 0.06]} rot={[0, -0.28, 0]} color="#9E6E52" shadow={false} />
      </group>

      {/* Open Arched Timber & Iron Footbridge Spanning the Canal Toward Sunlit Trees */}
      <group position={[1.15, 0, -4.25]}>
        {/* Bridge deck segments + handrails */}
        <Box size={[2.15, 0.16, 4.95]} pos={[0, 0.16, 0]} color="#6E5640" />
        {Array.from({ length: 14 }).map((_, pIdx) => (
          <Box
            key={`bplank-${pIdx}`}
            size={[2.08, 0.02, 0.26]}
            pos={[0, 0.25, 2.15 - pIdx * 0.33]}
            color={pIdx % 2 === 0 ? "#7B6149" : "#6D553F"}
          />
        ))}
        {[-1.02, 1.02].map((rx, rIdx) => (
          <group key={`brail-${rIdx}`} position={[rx, 0.25, 0]}>
            <Box size={[0.06, 0.06, 4.95]} pos={[0, 0.92, 0]} color="#3A424C" />
            {[-2.1, -1.05, 0, 1.05, 2.1].map((pz, pIdx) => (
              <Box key={`bpost-${pIdx}`} size={[0.06, 0.92, 0.06]} pos={[0, 0.46, pz]} color="#3A424C" />
            ))}
          </group>
        ))}
      </group>

      {/* Moored Wooden Canal Skiff + Mooring Bollard + Bridge Lantern */}
      <group position={[-2.15, -0.46, -3.35]} rotation={[0, 0.28, 0]}>
        <Box size={[1.48, 0.22, 0.56]} pos={[0, 0.08, 0]} color="#5C4432" />
        <Box size={[1.22, 0.05, 0.44]} pos={[0, 0.16, 0]} color="#463325" />
        <Box size={[0.12, 0.04, 0.48]} pos={[-0.25, 0.19, 0]} color="#745840" />
        <Box size={[0.12, 0.04, 0.48]} pos={[0.25, 0.19, 0]} color="#745840" />
      </group>
      <Cyl r={0.075} h={0.34} pos={[-1.75, 0.17, -1.88]} color="#353B44" />
      <StreetLampProp pos={[-0.12, 0, -1.78]} height={3.25} lit />

      {/* Lush Morning PainterlyTrees Flanking Both Banks of the Canal */}
      <PainterlyTree pos={[-2.95, 0, -2.35]} scale={1.28} seed={3221} mood="autumn" time={time} />
      <PainterlyTree pos={[3.65, 0, -2.45]} scale={1.34} seed={3222} mood="sunny" time={time} />
      <PainterlyTree pos={[0.35, -0.05, -7.85]} scale={1.42} seed={3223} mood="sunny" time={time} />
      <PainterlyTree pos={[3.25, -0.05, -8.15]} scale={1.30} seed={3224} mood="autumn" time={time} />
    </group>
  );
};

/**
 * Shot 23 — Hillside Overlook Above a Sunrise Coastal Stone-Arch Railway Viaduct:
 * Gentle grassy bluff with split-rail cedar fence, weathered stone milepost & vintage railway signal post;
 * far below in the golden morning bay, a stone-arch viaduct carries a small warm-lit train smoothly forward!
 */
export const HilltopOverlookCoastalRailwaySunriseSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const trainX = -4.2 + u * 6.8;
  const grassSway = Math.sin(time * 2.1) * 0.06;

  return (
    <group>
      {/* Foreground Grassy Hilltop Ridge + Sandy Dirt Footpath */}
      <Box size={[14.5, 0.36, 5.4]} pos={[0, -0.18, 0.45]} color="#4E5644" />
      <Box size={[13.8, 0.03, 1.45]} pos={[0, 0.008, 0.15]} color="#6E6150" />
      {/* Swaying wild grass tufts along ridge edge */}
      {Array.from({ length: 14 }).map((_, gIdx) => (
        <Box
          key={`grass-${gIdx}`}
          size={[0.04, 0.28 + (gIdx % 3) * 0.07, 0.04]}
          pos={[-4.2 + gIdx * 0.65, 0.14, -1.68 + (gIdx % 2) * 0.16]}
          rot={[0, 0, grassSway + ((gIdx % 3) - 1) * 0.12]}
          color="#646E52"
        />
      ))}

      {/* Rustic Split-Rail Cedar Fence Along Bluff Edge + Vintage Signal Mast */}
      <group position={[0, 0, -1.85]}>
        {[-3.6, -1.8, 0.0, 1.8, 3.6].map((px, pIdx) => (
          <Box key={`fpost-${pIdx}`} size={[0.09, 0.88, 0.09]} pos={[px, 0.44, 0]} color="#5C4634" />
        ))}
        <Box size={[7.6, 0.06, 0.05]} pos={[0, 0.72, 0.04]} color="#6B523D" />
        <Box size={[7.6, 0.06, 0.05]} pos={[0, 0.40, 0.04]} color="#6B523D" />

        {/* Classic railway semaphore mast raised to "clear/proceed" */}
        <Cyl r={0.045} h={2.95} pos={[-2.65, 1.48, -0.15]} color="#48505A" />
        <Box size={[0.56, 0.11, 0.04]} pos={[-2.42, 2.68, -0.12]} rot={[0, 0, 0.45]} color="#B86B4E" />
        <mesh position={[-2.65, 2.58, -0.09]} layers={LAYER_FX}>
          <circleGeometry args={[0.045, 12]} />
          <meshBasicMaterial color="#96CFA8" />
        </mesh>
      </group>

      {/* Painterly Hilltop Pine/Cedar Tree + Hiker Trail Bench & Stone Waymarker Cairn */}
      <PainterlyTree pos={[-3.45, 0, -1.25]} scale={1.35} seed={3231} mood="sunny" time={time} />
      <group position={[2.65, 0, -0.65]} rotation={[0, -0.35, 0]}>
        <Box size={[1.18, 0.06, 0.38]} pos={[0, 0.44, 0]} color="#68503C" />
        <Box size={[0.12, 0.44, 0.34]} pos={[-0.44, 0.22, 0]} color="#4D3B2C" />
        <Box size={[0.12, 0.44, 0.34]} pos={[0.44, 0.22, 0]} color="#4D3B2C" />
      </group>
      {/* Stacked stone trail cairn + distant headland lighthouse across bay */}
      <group position={[1.75, 0, -1.52]}>
        <Cyl r={0.16} h={0.10} pos={[0, 0.05, 0]} color="#6E6A62" />
        <Cyl r={0.12} h={0.09} pos={[0.01, 0.14, 0]} color="#7A756C" />
        <Cyl r={0.08} h={0.08} pos={[-0.01, 0.22, 0]} color="#868076" />
      </group>
      <group position={[-6.8, -2.05, -11.4]}>
        <Box size={[3.6, 0.65, 1.8]} pos={[0, 0.32, 0]} color="#484E56" />
        <Cyl r={0.18} h={1.65} pos={[0.85, 1.42, 0]} color="#DDD6C8" />
        <mesh position={[0.85, 2.32, 0.12]} layers={LAYER_FX}>
          <circleGeometry args={[0.09, 12]} />
          <meshBasicMaterial color="#FFE8B0" />
        </mesh>
      </group>

      {/* DISTANT SUNLIT COASTAL BAY + MULTI-ARCH STONE RAILWAY VIADUCT + GLIDING MORNING TRAIN */}
      <Box size={[28.0, 0.20, 16.0]} pos={[0, -2.25, -9.8]} color="#455B6E" />
      <mesh position={[4.15, 2.78, -13.5]} layers={LAYER_FX}>
        <circleGeometry args={[0.92, 24]} />
        <meshBasicMaterial color="#FFEAB8" transparent opacity={0.85} />
      </mesh>
      <mesh position={[3.85, -2.12, -8.5]} rotation={[-Math.PI / 2, 0, 0]} scale={[2.4, 0.8, 1]} layers={LAYER_FX}>
        <circleGeometry args={[1.25, 20]} />
        <meshBasicMaterial color="#FFE2A2" transparent opacity={0.28} />
      </mesh>

      {/* Stone-arch coastal viaduct spanning valley at z = -7.6 */}
      <group position={[0, -2.15, -7.6]}>
        <Box size={[15.6, 0.26, 0.92]} pos={[0, 1.62, 0]} color="#6E665C" />
        {Array.from({ length: 9 }).map((_, aIdx) => (
          <Box
            key={`vpier-${aIdx}`}
            size={[0.42, 1.56, 0.86]}
            pos={[-6.4 + aIdx * 1.6, 0.78, 0]}
            color="#5E574E"
          />
        ))}
        {/* Miniature warm-lit 3-car morning train gliding smoothly across viaduct */}
        <group position={[trainX, 1.88, 0]}>
          {[-1.18, 0.0, 1.18].map((cx, cIdx) => (
            <group key={`tcar-${cIdx}`} position={[cx, 0, 0]}>
              <Box size={[1.08, 0.34, 0.42]} pos={[0, 0.08, 0]} color="#526474" />
              <Box size={[1.08, 0.06, 0.43]} pos={[0, -0.05, 0]} color="#C89E62" />
              {[-0.32, 0.0, 0.32].map((wx, wIdx) => (
                <mesh key={`tw-${wIdx}`} position={[wx, 0.10, 0.22]} layers={LAYER_FX}>
                  <planeGeometry args={[0.18, 0.12]} />
                  <meshBasicMaterial color="#FFE6AE" />
                </mesh>
              ))}
            </group>
          ))}
        </group>
      </group>
    </group>
  );
};

/**
 * Shot 24 — Grand Auteur Crane Pull-Back Finale Over a Sunlit Morning Station Square:
 * Full poetic symmetry with Shot 01's dead midnight terminal:
 * Now it is golden morning outside a welcoming arched glass-and-iron station entrance with a glowing warm clock,
 * corner cafe tables & chairs, blooming boulevard trees, gentle morning commuters, and an open sky!
 */
export const CranePullbackOpenMorningStationBoulevardFinaleSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    {/* Wide Sunlit Stone Station Plaza + Cobblestone Boulevard + Curb */}
    <Box size={[22.0, 0.24, 14.0]} pos={[0, -0.12, -2.0]} color="#686056" />
    <Box size={[22.0, 0.18, 4.8]} pos={[0, -0.14, 4.2]} color="#4E525A" />
    {Array.from({ length: 13 }).map((_, sx) => (
      <Box
        key={`plaza-seam-${sx}`}
        size={[0.03, 0.012, 11.6]}
        pos={[-7.2 + sx * 1.2, 0.005, -2.0]}
        color="#544D44"
        shadow={false}
      />
    ))}

    {/* Welcoming Morning Railway Station Pavilion (Glowing Warm Arched Canopy & Live Morning Clock!) */}
    <group position={[-0.65, 0, -4.65]}>
      <Box size={[7.4, 3.85, 2.2]} pos={[0, 1.92, -0.85]} color="#6E6356" />
      <Box size={[7.8, 0.22, 2.6]} pos={[0, 3.92, -0.75]} color="#52483E" />
      {/* Warm sunlit glass entrance portals */}
      {[-1.85, 0.0, 1.85].map((gx, gIdx) => (
        <group key={`sportal-${gIdx}`} position={[gx, 1.42, 0.26]}>
          <Box size={[1.28, 2.68, 0.12]} pos={[0, 0, 0]} color="#483B30" />
          <mesh position={[0, 0, 0.07]} layers={LAYER_FX}>
            <planeGeometry args={[1.08, 2.45]} />
            <meshBasicMaterial color="#FFE4AD" />
          </mesh>
        </group>
      ))}
      {/* Cast-iron & glass projecting entrance canopy */}
      <Box size={[5.6, 0.12, 1.85]} pos={[0, 2.96, 1.05]} color="#3B454E" />
      {[-2.4, 2.4].map((cx, cIdx) => (
        <Cyl key={`can-col-${cIdx}`} r={0.08} h={2.96} pos={[cx, 1.48, 1.82]} color="#3B454E" />
      ))}
      {/* Bright Morning Station Clock Reading 07:15 AM */}
      <Cyl r={0.42} h={0.14} pos={[0, 3.55, 0.34]} rot={[Math.PI / 2, 0, 0]} color="#3B434C" />
      <mesh position={[0, 3.55, 0.42]} layers={LAYER_FX}>
        <circleGeometry args={[0.35, 24]} />
        <meshBasicMaterial color="#FFF4D8" />
      </mesh>
      <Box size={[0.025, 0.18, 0.02]} pos={[-0.06, 3.49, 0.43]} rot={[0, 0, 0.72]} color="#262A30" shadow={false} />
      <Box size={[0.020, 0.24, 0.02]} pos={[0.08, 3.55, 0.435]} rot={[0, 0, -1.48]} color="#262A30" shadow={false} />
      <pointLight position={[0, 2.65, 1.35]} color="#FFDC9E" intensity={2.05} distance={8.5} decay={2} />
    </group>

    {/* Neighboring Townhouse, Morning Flower Kiosk, Cafe Chairs & Crosswalk Stripes */}
    <UrbanApartmentFacade pos={[6.2, 3.8, -5.35]} width={6.8} floors={3} seed={3024} />
    {[3.25, 4.65].map((tx, tIdx) => (
      <group key={`ctable-${tIdx}`} position={[tx, 0, -2.55]}>
        <Cyl r={0.36} h={0.04} pos={[0, 0.72, 0]} color="#745A44" />
        <Cyl r={0.04} h={0.72} pos={[0, 0.36, 0]} color="#383E46" />
        <Cyl r={0.045} h={0.08} pos={[0.08, 0.78, 0.04]} color="#EFE7D8" />
        {/* Pair of bistro chairs flanking each outdoor table */}
        {[-0.48, 0.48].map((cx, cIdx) => (
          <group key={`bchair-${cIdx}`} position={[cx, 0, 0]}>
            <Box size={[0.36, 0.04, 0.36]} pos={[0, 0.44, 0]} color="#5C4634" />
            <Box size={[0.04, 0.44, 0.04]} pos={[-0.14, 0.22, -0.14]} color="#353B42" />
            <Box size={[0.04, 0.44, 0.04]} pos={[0.14, 0.22, 0.14]} color="#353B42" />
            <Box size={[0.34, 0.38, 0.04]} pos={[0, 0.65, -0.16]} color="#5C4634" />
          </group>
        ))}
      </group>
    ))}

    {/* Vintage Wooden Morning Flower & Paper Kiosk on Left Side of Square */}
    <group position={[-4.55, 0, -3.15]}>
      <Box size={[1.65, 2.28, 1.25]} pos={[0, 1.14, 0]} color="#4B5D56" />
      <Box size={[1.88, 0.14, 1.48]} pos={[0, 2.32, 0.08]} rot={[0.12, 0, 0]} color="#6E4E3E" />
      <mesh position={[0, 1.38, 0.64]} layers={LAYER_FX}>
        <planeGeometry args={[1.18, 0.88]} />
        <meshBasicMaterial color="#FFE4AD" />
      </mesh>
      {/* Three galvanized flower buckets outside kiosk */}
      {[-0.46, 0.0, 0.46].map((fx, fIdx) => (
        <group key={`fbucket-${fIdx}`} position={[fx, 0, 0.84]}>
          <Cyl r={0.12} h={0.28} pos={[0, 0.14, 0]} color="#7D8690" />
          <Cyl r={0.14} h={0.12} pos={[0, 0.32, 0]} color={fIdx === 1 ? "#D8A65C" : "#C47864"} />
        </group>
      ))}
    </group>

    {/* Boulevard Pedestrian Crosswalk Stripes in Foreground */}
    {Array.from({ length: 7 }).map((_, cwIdx) => (
      <Box
        key={`cwalk-${cwIdx}`}
        size={[0.42, 0.012, 1.85]}
        pos={[-2.4 + cwIdx * 0.8, -0.045, 3.35]}
        color="#BEB6A6"
        shadow={false}
      />
    ))}

    {/* Avenue of Painterly Morning Trees, Classic Streetlamps & Gentle Morning Pedestrians */}
    <PainterlyTree pos={[-5.15, 0, -2.45]} scale={1.38} seed={3241} mood="autumn" time={time} />
    <PainterlyTree pos={[-3.25, 0, 0.85]} scale={1.28} seed={3242} mood="sunny" time={time} />
    <PainterlyTree pos={[4.35, 0, 0.65]} scale={1.35} seed={3243} mood="autumn" time={time} />
    <PainterlyTree pos={[6.45, 0, -2.15]} scale={1.42} seed={3244} mood="sunny" time={time} />
    <StreetLampProp pos={[-2.45, 0, 1.35]} height={3.65} lit />
    <StreetLampProp pos={[3.15, 0, 1.35]} height={3.65} lit />
    <OverheadWires spanX={16.0} y={4.35} zPositions={[-3.2, -4.2]} sag={0.22} />

    {/* Living Morning Boulevard Crowd Walking Naturally (`lane >= 28m`) */}
    <ProceduralNPC lane={[[-14.0, 0, -1.65], [14.0, 0, -1.65]]} speed={0.78} time={time + 2.4} seed={3245} />
    <ProceduralNPC lane={[[14.0, 0, -0.85], [-14.0, 0, -0.85]]} speed={0.72} time={time + 7.9} seed={3246} />
    <ProceduralNPC lane={[[-14.0, 0, 1.85], [14.0, 0, 1.85]]} speed={0.84} time={time + 12.2} seed={3247} isBlank />
  </group>
);
