// EP30 Act III — Auteur Flagship v2.11 (>= 600 Lines of Substantive 3D World-Building)
// Topic: "Hội chứng ‘tiếc công’ — Tỉnh thức, dừng tưới gốc cây khô & bước xuống ga gần nhất"
// Shots 13, 14, 15, 16, 17, 18 (All 6 are full-screen 3D lived-in visual cinema scenes!)
// Real-World Director Cinematography: Low tiled-floor reflection in 1 AM laundromat, sliding balcony door frame-within-a-frame,
// diagonal sunbeam & dust motes, elevated dual-platform subway symmetry, foreground key-bowl rack focus, lateral ferry railing dolly.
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
  OverheadWires,
  PainterlyTree,
  ProceduralNPC,
  RoomTrim,
  StreetLampProp,
  StuffedBookshelf,
  UrbanApartmentFacade,
} from "../engine/ling/decor3d";
import { OrganicStickman3D } from "../engine/ling/OrganicStickman3D";
import { FACES } from "../engine/ling/faceRig";
import { POSES } from "../engine/ling/poseRig";

export const lateNightLaundromatLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#222B38",
  fogNear: 6.2,
  fogFar: 25,
  sun: { pos: [2.4, 4.6, 2.5], color: "#E8C692", intensity: 1.18, shadow: 12 },
  hemi: { sky: "#6E829C", ground: "#2B2928", intensity: 0.62 },
  exposure: 0.96,
  bloom: 0.52,
  aperture: 0.38,
};

export const mistyBalconyDeadBranchLook: Look = {
  ...mutedOfficeLook,
  fog: "#6A7686",
  fogNear: 6.8,
  fogFar: 28,
  sun: { pos: [-2.8, 4.8, -2.6], color: "#DFC8A6", intensity: 1.22, shadow: 13 },
  hemi: { sky: "#A6B4C6", ground: "#464B52", intensity: 0.72 },
  exposure: 0.96,
  bloom: 0.48,
  aperture: 0.42,
};

export const sunlitPackingBreezeLook: Look = {
  ...melancholyAlleyLook,
  fog: "#7D7266",
  fogNear: 7.0,
  fogFar: 28,
  sun: { pos: [3.4, 5.2, 1.8], color: "#FFE0AC", intensity: 1.48, shadow: 13 },
  hemi: { sky: "#C8B89E", ground: "#4E4238", intensity: 0.74 },
  exposure: 0.97,
  bloom: 0.52,
  aperture: 0.36,
};

export const subwayTransferChoiceLook: Look = {
  ...melancholyAlleyLook,
  fog: "#2E3542",
  fogNear: 7.5,
  fogFar: 30,
  sun: { pos: [3.8, 5.6, 1.6], color: "#F6CE92", intensity: 1.36, shadow: 15 },
  hemi: { sky: "#7C889A", ground: "#2D313A", intensity: 0.64 },
  exposure: 0.96,
  bloom: 0.50,
  aperture: 0.35,
};

export const foregroundKeyBowlDoorLook: Look = {
  ...nostalgicDuskLook,
  fog: "#5E544B",
  fogNear: 6.5,
  fogFar: 26,
  sun: { pos: [-1.8, 4.8, -3.6], color: "#FFE2AE", intensity: 1.44, shadow: 13 },
  hemi: { sky: "#BFA98E", ground: "#45392F", intensity: 0.70 },
  exposure: 0.97,
  bloom: 0.54,
  aperture: 0.44,
};

export const breezyRiverFerryLook: Look = {
  ...melancholyAlleyLook,
  fog: "#6E7C8C",
  fogNear: 8.5,
  fogFar: 34,
  sun: { pos: [3.6, 4.6, -3.8], color: "#FFD89E", intensity: 1.46, shadow: 15 },
  hemi: { sky: "#B4C2D2", ground: "#3F4B58", intensity: 0.74 },
  exposure: 0.97,
  bloom: 0.52,
  aperture: 0.34,
};

/**
 * Shot 13 — 24-Hour Coin Laundromat at 1:15 AM:
 * Checkerboard linoleum floor, bank of 5 stainless-steel front-load washers/dryers with spinning inner drums
 * & tumbling clothes, detergent vending box, folding counter, plastic laundry baskets, wide plate-glass streetfront
 * overlooking wet asphalt & streetlamps, and wooden waiting bench where the protagonist sits reflecting.
 */
export const LaundromatLateNightSpinningDrumsSet: React.FC<{ time: number }> = ({ time }) => {
  const spinAngle = time * 3.8;

  return (
    <group>
      {/* Muted cream-and-slate checkerboard linoleum floor + ceramic-tiled walls */}
      <Box size={[10.4, 0.14, 7.6]} pos={[0, -0.07, -1.1]} color="#484E56" />
      {Array.from({ length: 8 }).map((_, rx) =>
        Array.from({ length: 6 }).map((__, rz) =>
          (rx + rz) % 2 === 0 ? (
            <Box
              key={`ltile-${rx}-${rz}`}
              size={[0.92, 0.008, 0.92]}
              pos={[-3.25 + rx * 0.94, 0.004, -3.2 + rz * 0.94]}
              color="#5E646C"
              shadow={false}
            />
          ) : null
        )
      )}
      <Box size={[10.4, 4.1, 0.18]} pos={[0, 2.02, -3.55]} color="#686E74" />
      <Box size={[0.18, 4.1, 7.6]} pos={[4.45, 2.02, -1.1]} color="#5C6268" />
      <RoomTrim w={10.0} d={7.2} h={4.0} backZ={-3.55} color="#3B4048" />

      {/* Left Plate-Glass Storefront Window Looking Out onto Wet Night Street & Streetlamp */}
      <group position={[-4.15, 0, -1.15]}>
        <Box size={[0.16, 0.76, 6.8]} pos={[0, 0.38, 0]} color="#414852" />
        <Box size={[0.16, 0.72, 6.8]} pos={[0, 3.64, 0]} color="#414852" />
        {[-2.8, -0.8, 1.2].map((mz, mIdx) => (
          <Box key={`mullion-${mIdx}`} size={[0.14, 2.56, 0.09]} pos={[0, 2.04, mz]} color="#353B44" />
        ))}
        <mesh position={[-0.06, 2.04, -0.6]} rotation={[0, Math.PI / 2, 0]} layers={LAYER_FX}>
          <planeGeometry args={[6.2, 2.52]} />
          <meshBasicMaterial color="#1E293B" />
        </mesh>
        <StreetLampProp pos={[-1.45, 0, -1.45]} height={3.35} lit />
      </group>

      {/* Bank of 5 Industrial Front-Load Washing Machines Along Back Wall */}
      {[-2.36, -1.24, -0.12, 1.00, 2.12].map((wx, wIdx) => {
        const isSpinning = wIdx === 1 || wIdx === 2 || wIdx === 3;
        return (
          <group key={`washer-${wIdx}`} position={[wx, 0, -2.92]}>
            {/* Concrete plinth + enameled machine cabinet + top control console */}
            <Box size={[1.04, 0.16, 0.88]} pos={[0, 0.08, 0]} color="#3A3F46" />
            <Box size={[0.98, 1.38, 0.82]} pos={[0, 0.85, 0]} color={wIdx % 2 === 0 ? "#AEB4BC" : "#A2A9B2"} />
            <Box size={[0.98, 0.24, 0.84]} pos={[0, 1.66, 0]} color="#4B535E" />
            {/* Coin slot & rotary dial */}
            <Cyl r={0.045} h={0.04} pos={[-0.28, 1.66, 0.43]} rot={[Math.PI / 2, 0, 0]} color="#D8D2C6" />
            <Box size={[0.14, 0.08, 0.03]} pos={[0.26, 1.66, 0.43]} color="#68727E" />
            {/* Chrome porthole bezel + dark drum interior + tumbling colored clothes */}
            <Cyl r={0.34} h={0.08} pos={[0, 0.88, 0.42]} rot={[Math.PI / 2, 0, 0]} color="#7D858E" />
            <Cyl r={0.27} h={0.09} pos={[0, 0.88, 0.43]} rot={[Math.PI / 2, 0, 0]} color="#1E242C" />
            <group position={[0, 0.88, 0.48]} rotation={[0, 0, isSpinning ? spinAngle + wIdx * 1.3 : 0.4]}>
              <Box size={[0.24, 0.12, 0.02]} pos={[-0.06, -0.09, 0]} color="#8C6B58" shadow={false} />
              <Box size={[0.20, 0.11, 0.02]} pos={[0.08, 0.07, 0.005]} color="#5C748C" shadow={false} />
            </group>
            {/* Status pilot lamp */}
            <mesh position={[0.0, 1.66, 0.435]} layers={LAYER_FX}>
              <circleGeometry args={[0.022, 10]} />
              <meshBasicMaterial color={isSpinning ? "#E8B668" : "#5A626C"} />
            </mesh>
          </group>
        );
      })}

      {/* Wall-Mounted Soap Dispenser Box & Folding Laundry Table + Basket on Right */}
      <group position={[3.52, 0, -2.15]}>
        <Box size={[0.52, 0.86, 0.28]} pos={[0.56, 1.62, -0.45]} color="#5E7388" />
        <Box size={[0.82, 0.05, 1.36]} pos={[0.22, 0.78, 0.55]} color="#7D6852" />
        <Box size={[0.06, 0.78, 0.06]} pos={[-0.12, 0.39, 0.02]} color="#4B4F56" />
        <Box size={[0.06, 0.78, 0.06]} pos={[-0.12, 0.39, 1.08]} color="#4B4F56" />
        {/* Folded towels on table */}
        <Box size={[0.34, 0.08, 0.28]} pos={[0.18, 0.84, 0.42]} color="#D8D0C2" />
        <Box size={[0.32, 0.07, 0.26]} pos={[0.20, 0.91, 0.44]} color="#8FA4B8" />
      </group>

      {/* Slatted Wooden Waiting Bench & Plastic Laundry Basket Beside Hero */}
      <group position={[0.28, 0, -0.58]}>
        <Box size={[1.72, 0.055, 0.48]} pos={[0, 0.45, 0]} color="#745A44" />
        <Box size={[0.08, 0.45, 0.44]} pos={[-0.72, 0.225, 0]} color="#343A42" />
        <Box size={[0.08, 0.45, 0.44]} pos={[0.72, 0.225, 0]} color="#343A42" />
        {/* Perforated muted-blue laundry basket with folded sweater */}
        <Cyl r={0.23} h={0.34} pos={[-1.08, 0.17, 0.08]} color="#566E84" />
        <Cyl r={0.20} h={0.08} pos={[-1.08, 0.34, 0.08]} color="#CEC4B4" />
      </group>

      {/* Overhead Warm-White Laundromat Ceiling Strip Light */}
      <Box size={[2.8, 0.06, 0.24]} pos={[0.1, 3.84, -1.25]} color="#4E5560" />
      <mesh position={[0.1, 3.79, -1.25]} rotation={[Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <planeGeometry args={[2.6, 0.16]} />
        <meshBasicMaterial color="#FFF0D4" />
      </mesh>
      <pointLight position={[0.1, 3.15, -0.85]} color="#FFE2B0" intensity={1.68} distance={6.8} decay={2} />
    </group>
  );
};

/**
 * Shot 14 — Morning-Mist Apartment Balcony & Dead Dry Terracotta Pot (Stopping Futile Watering):
 * Framed from INSIDE the apartment through open sliding glass doors & sheer curtains:
 * tiled balcony floor, weathered iron balustrade, wall-mounted AC condenser & copper pipes,
 * wooden stand holding a dry cracked pot with a completely leafless dead twig, tin watering can set down at rest,
 * and living painterly trees blooming across the misty street beyond!
 */
export const BalconyDeadBonsaiClayPotMorningMistSet: React.FC<{ time: number }> = ({ time }) => {
  const curtainSway = Math.sin(time * 1.6) * 0.04;

  return (
    <group>
      {/* Interior oak floor threshold + sunken exterior ceramic balcony floor tiles */}
      <Box size={[8.4, 0.16, 2.8]} pos={[0, 0.0, 1.45]} color="#564132" />
      <Box size={[8.4, 0.14, 3.2]} pos={[0, -0.07, -1.15]} color="#585E66" />
      {Array.from({ length: 10 }).map((_, bx) => (
        <Box
          key={`btile-${bx}`}
          size={[0.02, 0.01, 2.9]}
          pos={[-3.6 + bx * 0.8, 0.004, -1.15]}
          color="#434850"
          shadow={false}
        />
      ))}

      {/* Balcony Iron Railing & Concrete Parapet Curb at z = -2.28 */}
      <Box size={[7.8, 0.24, 0.18]} pos={[0, 0.12, -2.28]} color="#4D535C" />
      <Box size={[7.8, 0.05, 0.09]} pos={[0, 1.06, -2.28]} color="#343B44" />
      <Box size={[7.8, 0.035, 0.06]} pos={[0, 0.32, -2.28]} color="#343B44" />
      {Array.from({ length: 23 }).map((_, rIdx) => (
        <Cyl
          key={`bal-bar-${rIdx}`}
          r={0.014}
          h={0.76}
          pos={[-3.52 + rIdx * 0.32, 0.69, -2.28]}
          color="#3A424C"
        />
      ))}

      {/* Wall-Mounted AC Outdoor Unit + Copper Refrigerant Pipes + Balcony Slippers on Right */}
      <group position={[2.35, 0, -1.55]}>
        <Box size={[0.18, 3.8, 1.65]} pos={[0.68, 1.9, 0.25]} color="#646970" />
        <Box size={[0.42, 0.62, 0.84]} pos={[0.36, 1.92, -0.05]} color="#A8ADB4" />
        <Cyl r={0.21} h={0.05} pos={[0.14, 1.92, -0.14]} rot={[0, 0, Math.PI / 2]} color="#343940" />
        <Cyl r={0.022} h={1.15} pos={[0.52, 1.22, 0.32]} color="#8C7B68" />
        {/* Pair of everyday balcony sandals near threshold */}
        <Box size={[0.12, 0.03, 0.26]} pos={[-0.58, 0.015, 1.15]} rot={[0, 0.14, 0]} color="#5E7082" />
        <Box size={[0.12, 0.03, 0.26]} pos={[-0.38, 0.015, 1.18]} rot={[0, -0.08, 0]} color="#5E7082" />
      </group>

      {/* CENTERPIECE METAPHOR ON WOODEN STOOL: Cracked Clay Pot with Dead Dry Rootless Branch + Resting Watering Can */}
      <group position={[-0.68, 0, -1.48]}>
        {/* 4-legged weathered cedar stool */}
        <Box size={[0.48, 0.045, 0.44]} pos={[0, 0.56, 0]} color="#68503D" />
        <Box size={[0.05, 0.56, 0.05]} pos={[-0.18, 0.28, -0.16]} color="#523E2E" />
        <Box size={[0.05, 0.56, 0.05]} pos={[0.18, 0.28, -0.16]} color="#523E2E" />
        <Box size={[0.05, 0.56, 0.05]} pos={[-0.18, 0.28, 0.16]} color="#523E2E" />
        <Box size={[0.05, 0.56, 0.05]} pos={[0.18, 0.28, 0.16]} color="#523E2E" />

        {/* Terracotta pot + dry cracked grey soil + completely bare dead winter twigs (NO leaves!) */}
        <Cyl r={0.17} h={0.24} pos={[0, 0.70, 0]} color="#8E5B46" />
        <Cyl r={0.185} h={0.04} pos={[0, 0.81, 0]} color="#9C654E" />
        <Cyl r={0.155} h={0.02} pos={[0, 0.825, 0]} color="#6E655C" />
        <Cyl r={0.018} h={0.38} pos={[0, 1.00, 0]} rot={[0, 0, 0.16]} color="#5C524A" />
        <Cyl r={0.012} h={0.24} pos={[-0.09, 1.12, 0.02]} rot={[0.12, 0, 0.68]} color="#5C524A" />
        <Cyl r={0.010} h={0.20} pos={[0.08, 1.08, -0.02]} rot={[-0.1, 0, -0.74]} color="#5C524A" />

        {/* Galvanized tin watering can placed peacefully down on balcony tiles beside stool */}
        <group position={[0.46, 0, 0.18]} rotation={[0, -0.45, 0]}>
          <Cyl r={0.12} h={0.26} pos={[0, 0.13, 0]} color="#7D8690" />
          <Cyl r={0.022} h={0.28} pos={[0.16, 0.18, 0]} rot={[0, 0, -0.72]} color="#7D8690" />
          <Cyl r={0.042} h={0.03} pos={[0.27, 0.27, 0]} rot={[0, 0, -0.72]} color="#68717B" />
          <Cyl r={0.012} h={0.22} pos={[-0.12, 0.20, 0]} color="#68717B" />
        </group>
      </group>

      {/* Living Morning Neighborhood Across the Misty Street (PainterlyTrees & Distant Facade) */}
      <UrbanApartmentFacade pos={[0, 3.2, -7.2]} width={13.4} floors={3} seed={3014} />
      <PainterlyTree pos={[-2.95, -0.6, -4.85]} scale={1.32} seed={3141} mood="sunny" time={time} />
      <PainterlyTree pos={[2.85, -0.6, -5.15]} scale={1.38} seed={3142} mood="sunny" time={time} />
      <OverheadWires spanX={12.0} y={3.15} zPositions={[-3.8, -4.5]} sag={0.18} />

      {/* FOREGROUND SLIDING BALCONY DOOR FRAMES & SHEER LINEN CURTAINS (Left & Right Edges!) */}
      <Box size={[8.4, 0.14, 0.18]} pos={[0, 3.45, 0.35]} color="#4B3B2E" />
      {[-1, 1].map((side) => (
        <group key={`sdoor-${side}`} position={[side * 2.15, 0, 0.35]}>
          <Box size={[0.92, 3.42, 0.08]} pos={[side * 0.42, 1.71, 0]} color="#4E3E30" />
          <Box size={[0.08, 3.42, 0.10]} pos={[0, 1.71, 0.02]} color="#5E4B3A" />
          {/* Soft billowing sheer curtain panel */}
          <Box
            size={[0.46, 3.28, 0.06]}
            pos={[side * -0.18 + curtainSway * side, 1.68, 0.14]}
            rot={[0, 0, curtainSway * 0.35]}
            color="#CFC8BA"
          />
        </group>
      ))}
    </group>
  );
};

/**
 * Shot 15 — Sunlit Living Room While Packing Lightly & Opening Wide Casement Window:
 * Warm diagonal morning sunbeam slicing across oak floorboards, pale rectangular ghost mark on plaster wall
 * where an old framed picture was gently removed, half-cleared bookshelf, two neat sealed boxes on woven rug,
 * low coffee table with packing tape & scissors, and wide-open casement window welcoming fresh air!
 */
export const ApartmentPackingTapeOpenWindowBreezeSet: React.FC<{ time: number }> = ({ time }) => {
  const dustFloat = Math.sin(time * 1.5) * 0.05;

  return (
    <group>
      {/* Warm honey-walnut floorboards + woven linen rug + cream-taupe plaster walls */}
      <Box size={[9.6, 0.14, 7.2]} pos={[0, -0.07, -1.2]} color="#5B4433" />
      <Box size={[3.4, 0.02, 2.3]} pos={[-0.25, 0.01, -0.85]} color="#8C8070" />
      <Box size={[3.1, 0.022, 2.0]} pos={[-0.25, 0.012, -0.85]} color="#9E917F" />
      <Box size={[9.6, 4.2, 0.18]} pos={[0, 2.05, -3.45]} color="#766B60" />
      <Box size={[0.18, 4.2, 7.2]} pos={[-3.85, 2.05, -1.2]} color="#685E54" />
      <RoomTrim w={9.2} d={6.9} h={4.1} backZ={-3.45} leftX={-3.85} color="#4A382A" />

      {/* Subtle Pale Wall Rectangle Where Old Picture Frame Was Gently Taken Down + Brass Nail */}
      <group position={[-0.95, 2.28, -3.34]}>
        <Box size={[0.78, 0.58, 0.008]} pos={[0, 0, 0]} color="#8A7E72" shadow={false} />
        <Cyl r={0.012} h={0.04} pos={[0, 0.31, 0.02]} rot={[Math.PI / 2, 0, 0]} color="#9E865C" />
      </group>
      {/* Framed picture resting neatly upright beside bookshelf (not smashed — treated with gratitude!) */}
      <Box size={[0.76, 0.56, 0.04]} pos={[-1.92, 0.28, -3.02]} rot={[-0.14, 0.18, 0]} color="#543E2E" />

      {/* Half-Cleared Wooden Bookshelf on Left Back Wall */}
      <StuffedBookshelf pos={[-2.78, 0, -2.95]} w={1.18} h={2.08} />

      {/* WIDE-OPEN CASEMENT WINDOW ON RIGHT WITH BILLOWING CURTAINS & DIAGONAL SUNBEAM */}
      <group position={[1.65, 2.15, -3.32]}>
        <mesh layers={LAYER_FX}>
          <planeGeometry args={[2.35, 1.98]} />
          <meshBasicMaterial color="#DFC496" />
        </mesh>
        <PainterlyTree pos={[0.45, -1.95, -1.65]} scale={1.16} seed={3151} mood="autumn" time={time} />
        {/* Outer window casing + outward-pushed open casement sashes */}
        <Box size={[2.52, 0.10, 0.16]} pos={[0, 1.02, 0.04]} color="#5C4736" />
        <Box size={[2.52, 0.10, 0.24]} pos={[0, -1.02, 0.08]} color="#6E5642" />
        <Box size={[0.10, 2.12, 0.16]} pos={[-1.22, 0, 0.04]} color="#5C4736" />
        <Box size={[0.10, 2.12, 0.16]} pos={[1.22, 0, 0.04]} color="#5C4736" />
        {/* Open wooden sash swung inward/outward */}
        <group position={[-1.16, 0, 0.06]} rotation={[0, 0.85, 0]}>
          <Box size={[0.92, 1.92, 0.05]} pos={[0.46, 0, 0]} color="#68503C" />
        </group>
        <group position={[1.16, 0, 0.06]} rotation={[0, -0.85, 0]}>
          <Box size={[0.92, 1.92, 0.05]} pos={[-0.46, 0, 0]} color="#68503C" />
        </group>

        {/* Soft layered volumetric morning sunbeam ribbons + 5 floating golden dust motes */}
        <mesh position={[-0.78, -0.62, 1.12]} rotation={[0.28, 0, 0.48]} layers={LAYER_FX}>
          <planeGeometry args={[0.92, 3.4]} />
          <meshBasicMaterial color="#FFEAB8" transparent opacity={0.055} />
        </mesh>
        <mesh position={[-1.08, -0.72, 1.24]} rotation={[0.28, 0, 0.54]} layers={LAYER_FX}>
          <planeGeometry args={[0.68, 3.2]} />
          <meshBasicMaterial color="#FFEAB8" transparent opacity={0.042} />
        </mesh>
        <pointLight position={[-0.25, 0.25, 0.85]} color="#FFE2A4" intensity={1.55} distance={6.2} decay={2} />
        {[0, 1, 2, 3, 4].map((mIdx) => (
          <mesh
            key={`mote-${mIdx}`}
            position={[-0.35 - mIdx * 0.28, 0.15 - mIdx * 0.22 + dustFloat * (mIdx % 2 === 0 ? 1 : -1), 0.75 + mIdx * 0.22]}
            layers={LAYER_FX}
          >
            <circleGeometry args={[0.018, 8]} />
            <meshBasicMaterial color="#FFF4D2" transparent opacity={0.58} />
          </mesh>
        ))}
      </group>

      {/* Low Oak Coffee Table + Packing Tape Roll + Scissors + Two Neatly Taped Moving Boxes */}
      <group position={[-0.55, 0, -0.92]}>
        <Box size={[1.16, 0.05, 0.64]} pos={[0, 0.44, 0]} color="#6B513C" />
        <Box size={[0.05, 0.44, 0.05]} pos={[-0.48, 0.22, -0.24]} color="#4F3B2B" />
        <Box size={[0.05, 0.44, 0.05]} pos={[0.48, 0.22, -0.24]} color="#4F3B2B" />
        <Box size={[0.05, 0.44, 0.05]} pos={[-0.48, 0.22, 0.24]} color="#4F3B2B" />
        <Box size={[0.05, 0.44, 0.05]} pos={[0.48, 0.22, 0.24]} color="#4F3B2B" />
        {/* Roll of packing tape, scissors & ceramic mug */}
        <Cyl r={0.075} h={0.045} pos={[-0.22, 0.49, 0.06]} color="#B89B6E" />
        <Cyl r={0.042} h={0.048} pos={[-0.22, 0.49, 0.06]} color="#6B513C" />
        <Box size={[0.16, 0.012, 0.04]} pos={[0.06, 0.475, 0.10]} rot={[0, 0.42, 0]} color="#8C949E" />
        <Cyl r={0.05} h={0.10} pos={[0.34, 0.51, -0.08]} color="#E6DEC8" />

        {/* Two neat, calm moving boxes (manageable, light, organized!) */}
        <Box size={[0.56, 0.42, 0.46]} pos={[-0.96, 0.21, 0.18]} rot={[0, 0.12, 0]} color="#8A7056" />
        <Box size={[0.57, 0.012, 0.06]} pos={[-0.96, 0.425, 0.18]} rot={[0, 0.12, 0]} color="#B89D72" shadow={false} />
        <Box size={[0.50, 0.38, 0.42]} pos={[-0.92, 0.61, 0.16]} rot={[0, -0.06, 0]} color="#7D644C" />
      </group>
    </group>
  );
};

/**
 * Shot 16 — Underground Subway Transfer Concourse (Choosing the Sunlit Exit Over the Old Loop):
 * Wide architectural concourse split by concrete tile pillars:
 * LEFT SIDE = dim cold corridor where matte-grey crowd NPCs rush down into the old underground loop;
 * RIGHT SIDE = spacious warm amber-lit ascending staircase leading up to fresh daylight!
 */
export const SubwayTransferConcourseChoosingOppositePlatformSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    {/* Polished terrazzo concourse floor + tactile dividing line + ribbed ceiling beams */}
    <Box size={[15.0, 0.24, 9.6]} pos={[0, -0.12, -1.4]} color="#424750" />
    <Box size={[0.16, 0.015, 8.8]} pos={[0, 0.005, -1.4]} color="#8C7B56" shadow={false} />
    <Box size={[15.0, 0.24, 9.6]} pos={[0, 4.18, -1.4]} color="#2F343D" />
    {[-4.2, -1.4, 1.4, 4.2].map((bz, bIdx) => (
      <Box key={`vault-${bIdx}`} size={[14.8, 0.22, 0.28]} pos={[0, 3.98, bz - 1.2]} color="#3A404B" />
    ))}

    {/* Central Row of Ceramic-Tiled Structural Columns Splitting Past vs Future */}
    {[-0.65, -3.25].map((cz, cIdx) => (
      <group key={`sub-col-${cIdx}`} position={[-0.15, 0, cz]}>
        <Box size={[0.54, 4.08, 0.54]} pos={[0, 2.04, 0]} color="#5C636E" />
        <Box size={[0.58, 1.15, 0.58]} pos={[0, 0.58, 0]} color="#464D58" />
      </group>
    ))}

    {/* Overhead Directional Sign Box (Pure Arrow Icons — ZERO text!) */}
    <group position={[0.15, 3.28, -1.65]}>
      <Cyl r={0.02} h={0.68} pos={[-1.35, 0.45, 0]} color="#484F5A" />
      <Cyl r={0.02} h={0.68} pos={[1.35, 0.45, 0]} color="#484F5A" />
      <Box size={[3.25, 0.52, 0.16]} pos={[0, 0, 0]} color="#252B34" />
      {/* Left cold slate bar vs Right warm amber upward bar */}
      <mesh position={[-0.78, 0, 0.09]} layers={LAYER_FX}>
        <planeGeometry args={[1.18, 0.28]} />
        <meshBasicMaterial color="#5A6E84" />
      </mesh>
      <mesh position={[0.78, 0, 0.09]} layers={LAYER_FX}>
        <planeGeometry args={[1.18, 0.28]} />
        <meshBasicMaterial color="#E6B872" />
      </mesh>
    </group>

    {/* LEFT CORRIDOR: Dim Slate Tunnel + Rushing Matte-Grey Crowd Heading Deeper Underground */}
    <Box size={[5.8, 3.9, 0.28]} pos={[-3.35, 1.95, -5.45]} color="#262C36" />
    <Box size={[2.85, 2.75, 0.32]} pos={[-2.85, 1.38, -5.38]} color="#161A22" />
    <ProceduralNPC lane={[[-2.15, 0, 6.5], [-2.55, 0, -19.5]]} speed={1.05} time={time + 1.2} seed={3161} isBlank />
    <ProceduralNPC lane={[[-3.05, 0, 7.5], [-3.15, 0, -18.5]]} speed={0.96} time={time + 5.8} seed={3162} isBlank />
    <ProceduralNPC lane={[[-1.65, 0, 8.2], [-2.15, 0, -17.8]]} speed={1.12} time={time + 11.4} seed={3163} isBlank />

    {/* RIGHT ASCENDING DAYLIGHT STAIRCASE: Warm Golden Sunlight Pouring Down Wide Stone Steps! */}
    <group position={[2.65, 0, -2.45]}>
      {Array.from({ length: 9 }).map((_, sIdx) => (
        <Box
          key={`upstep-${sIdx}`}
          size={[2.68, 0.18, 0.38]}
          pos={[0, 0.09 + sIdx * 0.18, 0.85 - sIdx * 0.36]}
          color={sIdx % 2 === 0 ? "#7E7468" : "#72685C"}
        />
      ))}
      {/* Stainless handrails flanking sunlit steps */}
      {[-1.26, 1.26].map((hx, hIdx) => (
        <Cyl
          key={`hrail-${hIdx}`}
          r={0.025}
          h={3.45}
          pos={[hx, 1.35, -0.58]}
          rot={[-1.10, 0, 0]}
          color="#9BA4AE"
        />
      ))}
      {/* Glowing sunlit open sky portal at top of stairs */}
      <mesh position={[0, 2.55, -2.35]} layers={LAYER_FX}>
        <planeGeometry args={[2.72, 2.25]} />
        <meshBasicMaterial color="#FFE6B2" />
      </mesh>
      <pointLight position={[0, 2.45, -1.25]} color="#FFD996" intensity={2.15} distance={7.5} decay={2} />
    </group>
  </group>
);

/**
 * Shot 17 — Extreme Rack-Focus Interior: Brass Apartment Key Left Gently in Foreground Ceramic Dish:
 * Right foreground (`z = +1.15`): edge of warm walnut table holding a glazed ceramic bowl with brass key + clear water glass;
 * Left-center background (`z = -2.45`): sunlit open apartment doorway where the protagonist pauses calmly before closing the door.
 */
export const KeyBowlWoodenTableClosingDoorQuietlySet: React.FC<{ time: number }> = () => (
  <group>
    {/* Clean swept apartment floorboards + calm morning walls + doorway out to sunlit landing */}
    <Box size={[8.6, 0.14, 7.6]} pos={[0, -0.07, -1.0]} color="#554030" />
    <Box size={[3.4, 4.1, 0.20]} pos={[-2.55, 2.02, -2.85]} color="#6C6258" />
    <Box size={[3.8, 4.1, 0.20]} pos={[2.25, 2.02, -2.85]} color="#6C6258" />
    <Box size={[1.6, 1.25, 0.20]} pos={[-0.25, 3.45, -2.85]} color="#6C6258" />
    <Box size={[0.18, 4.1, 7.6]} pos={[-3.95, 2.02, -1.0]} color="#5E554C" />
    <RoomTrim w={8.2} d={7.2} h={4.0} backZ={-2.85} leftX={-3.95} color="#423124" />

    {/* Open Front Doorway Portal at [-0.25, 0, -2.85] Revealing Warm Sunlit Exterior Landing & Railing */}
    <group position={[-0.25, 0, -2.85]}>
      <Box size={[0.10, 2.85, 0.24]} pos={[-0.78, 1.42, 0]} color="#4B382A" />
      <Box size={[0.10, 2.85, 0.24]} pos={[0.78, 1.42, 0]} color="#4B382A" />
      <Box size={[1.66, 0.10, 0.24]} pos={[0, 2.84, 0]} color="#4B382A" />
      {/* Sunlit exterior corridor wall & balustrade beyond threshold */}
      <Box size={[5.2, 0.14, 2.4]} pos={[0, -0.05, -1.15]} color="#6E665C" />
      <mesh position={[0, 1.65, -2.15]} layers={LAYER_FX}>
        <planeGeometry args={[4.6, 3.2]} />
        <meshBasicMaterial color="#FFE5B4" />
      </mesh>
      <Box size={[4.4, 0.05, 0.06]} pos={[0, 1.02, -1.85]} color="#484E56" />
      {[-1.5, -0.9, -0.3, 0.3, 0.9, 1.5].map((bx, bIdx) => (
        <Cyl key={`ext-bar-${bIdx}`} r={0.014} h={0.98} pos={[bx, 0.52, -1.85]} color="#484E56" />
      ))}
      {/* Open wooden door leaf with brass handle */}
      <group position={[0.74, 0, 0.06]} rotation={[0, -1.08, 0]}>
        <Box size={[1.38, 2.76, 0.07]} pos={[-0.69, 1.38, 0]} color="#533E2E" />
        <Cyl r={0.028} h={0.11} pos={[-1.22, 1.08, 0.05]} rot={[Math.PI / 2, 0, 0]} color="#B89B68" />
      </group>
      <pointLight position={[0, 2.15, -0.85]} color="#FFDC9E" intensity={1.95} distance={6.8} decay={2} />
    </group>

    {/* Tidy Empty Bookshelf & Folded Blanket on Bench (Peaceful Closure) */}
    <StuffedBookshelf pos={[-2.85, 0, -2.35]} w={1.12} h={2.02} />

    {/* FOREGROUND RACK-FOCUS HERO OBJECT (Right Foreground): Oak Table Corner + Ceramic Dish + Brass Key */}
    <group position={[0.88, 0, 0.92]}>
      <Box size={[1.18, 0.06, 0.78]} pos={[0, 0.76, 0]} color="#684E3A" />
      <Box size={[0.065, 0.76, 0.065]} pos={[-0.48, 0.38, -0.28]} color="#4D3929" />
      <Box size={[0.065, 0.76, 0.065]} pos={[0.48, 0.38, -0.28]} color="#4D3929" />
      {/* Glazed cream ceramic key saucer */}
      <Cyl r={0.15} h={0.032} pos={[-0.24, 0.805, -0.06]} color="#E6DEC8" />
      <Cyl r={0.11} h={0.015} pos={[-0.24, 0.822, -0.06]} color="#D2C8B2" />
      {/* Brass key + ring resting cleanly inside saucer */}
      <Cyl r={0.032} h={0.012} pos={[-0.28, 0.832, -0.05]} color="#C8A262" />
      <Box size={[0.09, 0.012, 0.022]} pos={[-0.21, 0.832, -0.06]} rot={[0, 0.18, 0]} color="#C8A262" />
      {/* Clear water tumbler beside saucer */}
      <Cyl r={0.052} h={0.13} pos={[0.14, 0.855, -0.10]} color="#B8CEDE" />
    </group>
  </group>
);

/**
 * Shot 18 — Passenger River Ferry Deck Pulling Away from the Old Grey Shore at Dusk-Break:
 * Riveted steel ferry deck, white-iron guardrails, orange-ochre lifebuoy ring on cabin bulkhead,
 * glowing round brass portholes, churning white wake foam trailing toward receding grey dock towers,
 * wide shimmering river surface & open horizon ahead!
 */
export const FerryDeckCrossingWideRiverWindSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const waveBob = Math.sin(time * 1.8) * 0.022;
  const shoreDistZ = -7.2 - u * 2.4;

  return (
    <group>
      {/* Vast Slate-Silver River Expanse + Shimmering Horizon Sun Track + Churning Ferry Wake */}
      <Box size={[28.0, 0.20, 26.0]} pos={[0, -0.78, -5.5]} color="#344658" />
      {Array.from({ length: 9 }).map((_, wIdx) => (
        <mesh
          key={`river-glint-${wIdx}`}
          position={[1.8 + Math.sin(time * 1.4 + wIdx) * 0.25, -0.66, -2.4 - wIdx * 1.35]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={[1.8 - wIdx * 0.1, 0.24, 1]}
          layers={LAYER_FX}
        >
          <circleGeometry args={[0.62, 16]} />
          <meshBasicMaterial color="#FFE2AA" transparent opacity={0.22 - wIdx * 0.015} />
        </mesh>
      ))}
      {/* Foaming white wake trails behind stern on left */}
      {[-3.8, -2.4, -1.0].map((fx, fIdx) => (
        <mesh
          key={`wake-${fIdx}`}
          position={[fx, -0.66, -2.1 - fIdx * 0.45]}
          rotation={[-Math.PI / 2, 0, 0.18]}
          scale={[2.2, 0.38, 1]}
          layers={LAYER_FX}
        >
          <circleGeometry args={[0.52, 16]} />
          <meshBasicMaterial color="#DCE6F0" transparent opacity={0.28} />
        </mesh>
      ))}

      {/* Receding Old Grey Dock & Industrial Blocks Far Behind on Left-Rear */}
      <group position={[-4.2, -0.65, shoreDistZ]}>
        <Box size={[6.4, 0.45, 1.8]} pos={[0, 0.22, 0]} color="#3B424E" />
        <Box size={[1.4, 2.2, 1.2]} pos={[-1.8, 1.3, -0.4]} color="#323946" />
        <Box size={[1.6, 2.8, 1.2]} pos={[-0.1, 1.6, -0.5]} color="#2D3440" />
        <Box size={[1.2, 1.9, 1.1]} pos={[1.6, 1.1, -0.3]} color="#363E4B" />
      </group>

      {/* FERRY PASSENGER DECK STRUCTURE (Gentle river swell) */}
      <group position={[0, waveBob, 0]}>
        {/* Anti-slip painted steel deck + raised gunwale coaming */}
        <Box size={[9.6, 0.24, 4.4]} pos={[0, -0.12, 0.15]} color="#4A525C" />
        <Box size={[9.6, 0.16, 0.18]} pos={[0, 0.08, -1.88]} color="#CFC8BA" />

        {/* White-painted tubular steel deck railing along river edge (z = -1.88) */}
        <Cyl r={0.03} h={9.4} pos={[0, 1.04, -1.88]} rot={[0, 0, Math.PI / 2]} color="#DDD6C8" />
        <Cyl r={0.02} h={9.4} pos={[0, 0.62, -1.88]} rot={[0, 0, Math.PI / 2]} color="#C8C0B2" />
        {Array.from({ length: 13 }).map((_, pIdx) => (
          <Cyl
            key={`fpost-${pIdx}`}
            r={0.024}
            h={0.98}
            pos={[-4.2 + pIdx * 0.7, 0.55, -1.88]}
            color="#D2CAB8"
          />
        ))}

        {/* Ferry Cabin Bulkhead on Left/Foreground-Left with Warm Portholes, Bench & Lifebuoy */}
        <group position={[-2.95, 0, 0.55]}>
          <Box size={[3.2, 2.65, 2.25]} pos={[0, 1.32, 0]} color="#68727E" />
          <Box size={[3.36, 0.12, 2.42]} pos={[0, 2.68, 0]} color="#4B535E" />
          {/* Two glowing brass porthole windows */}
          {[-0.68, 0.58].map((pz, pIdx) => (
            <group key={`porthole-${pIdx}`} position={[1.62, 1.64, pz]} rotation={[0, Math.PI / 2, 0]}>
              <Cyl r={0.24} h={0.06} pos={[0, 0, 0]} rot={[Math.PI / 2, 0, 0]} color="#9E8458" />
              <mesh position={[0, 0, 0.035]} layers={LAYER_FX}>
                <circleGeometry args={[0.19, 18]} />
                <meshBasicMaterial color="#FFE2A8" />
              </mesh>
            </group>
          ))}
          {/* Classic lifebuoy ring hung on bulkhead */}
          <Cyl r={0.28} h={0.08} pos={[1.63, 1.08, 0.0]} rot={[0, 0, Math.PI / 2]} color="#C86D48" />
          <Cyl r={0.15} h={0.09} pos={[1.63, 1.08, 0.0]} rot={[0, 0, Math.PI / 2]} color="#68727E" />
          {/* Exterior slatted wooden deck bench */}
          <Box size={[0.42, 0.05, 1.65]} pos={[1.86, 0.45, -0.05]} color="#6E543E" />
          <Box size={[0.36, 0.45, 0.06]} pos={[1.86, 0.225, -0.76]} color="#3B424B" />
          <Box size={[0.36, 0.45, 0.06]} pos={[1.86, 0.225, 0.66]} color="#3B424B" />
        </group>

        {/* Quiet fellow passenger near forward bow enjoying the river breeze */}
        <OrganicStickman3D
          pos={[2.85, 0, -1.42]}
          rotY={-2.85}
          headColor="#C6C0B4"
          face={FACES.calm}
          pose={POSES.leanRailing}
          time={time}
          blinkSeed={3182}
        />
      </group>

      {/* Warm horizon glow reflecting onto ferry deck */}
      <pointLight position={[2.8, 2.4, -3.2]} color="#FFDAA0" intensity={1.75} distance={8.5} decay={2} />
    </group>
  );
};
