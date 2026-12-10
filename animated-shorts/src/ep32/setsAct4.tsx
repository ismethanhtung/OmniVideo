// EP32 Act IV — Breathing Room, Fresh Amber Tea & Quiet Sanctuary (>= 600 Lines of Substantive 3D World-Building)
// Shots 19, 20, 21, 22, 23, 24
import React from "react";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look } from "../engine/Stage";
import {
  lonelyNightRoomLook,
  melancholyAlleyLook,
  nostalgicDuskLook,
} from "../engine/ling/moods";
import {
  DrinkMugProp,
  OverheadWires,
  PainterlyTree,
  ProceduralNPC,
  RoomTrim,
  StreetLampProp,
  StuffedBookshelf,
  UrbanApartmentFacade,
} from "../engine/ling/decor3d";

export const macroSunlitRoomInhaleLook: Look = {
  ...nostalgicDuskLook,
  fog: "#38312B",
  fogNear: 5.2,
  fogFar: 22,
  sun: { pos: [2.2, 4.6, 2.0], color: "#F8D8A2", intensity: 1.28, shadow: 10 },
  hemi: { sky: "#A8BACB", ground: "#3E332A", intensity: 0.68 },
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.44,
};

export const pouringHotAmberTeaDeskLook: Look = {
  ...melancholyAlleyLook,
  fog: "#362F29",
  fogNear: 5.4,
  fogFar: 22,
  sun: { pos: [-2.4, 4.8, 2.2], color: "#F8D79E", intensity: 1.30, shadow: 11 },
  hemi: { sky: "#A4B6C8", ground: "#3C3128", intensity: 0.68 },
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.42,
};

export const calmWritingWarmLampWindowLook: Look = {
  ...melancholyAlleyLook,
  fog: "#352F2A",
  fogNear: 6.0,
  fogFar: 24,
  sun: { pos: [2.6, 4.9, 1.8], color: "#F7D69E", intensity: 1.28, shadow: 12 },
  hemi: { sky: "#A4B6CA", ground: "#3B3128", intensity: 0.68 },
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.40,
};

export const sunlitBalconyCleanQuiltLook: Look = {
  ...nostalgicDuskLook,
  fog: "#3C3C3E",
  fogNear: 7.2,
  fogFar: 30,
  sun: { pos: [3.2, 5.8, 2.4], color: "#F9DBA4", intensity: 1.34, shadow: 14 },
  hemi: { sky: "#AEC2D6", ground: "#403830", intensity: 0.70 },
  exposure: 1.00,
  bloom: 0.50,
  aperture: 0.36,
};

export const peacefulEveningWalkHomeLook: Look = {
  ...melancholyAlleyLook,
  fog: "#282834",
  fogNear: 6.6,
  fogFar: 27,
  sun: { pos: [-3.2, 4.4, -2.2], color: "#EAAC72", intensity: 1.16, shadow: 14 },
  hemi: { sky: "#767E98", ground: "#2E2826", intensity: 0.60 },
  exposure: 0.95,
  bloom: 0.54,
  aperture: 0.38,
};

export const craneTidyGlowingWindowFinaleLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#1E2432",
  fogNear: 7.5,
  fogFar: 32,
  sun: { pos: [-2.8, 5.2, 3.0], color: "#9CB4D6", intensity: 0.88, shadow: 16 },
  hemi: { sky: "#5C6E8C", ground: "#222630", intensity: 0.56 },
  exposure: 0.94,
  bloom: 0.56,
  aperture: 0.36,
};

/**
 * Shot 19 — Intimate 85mm Close-Up Inside the Freshly Aired Sunlit Bedroom:
 * Shallow-DOF background of open wooden shutters, billowing linen curtains, tidy cedar shelves,
 * neatly made bed, and slow golden morning dust motes drifting around the peacefully breathing hero.
 */
export const MacroSunlitRoomInhaleSereneShineSet: React.FC<{ time: number }> = ({ time }) => {
  const curtainDrift = Math.sin(time * 1.45) * 0.06;

  return (
    <group>
      {/* Warm sunlit oak floor + soft-focus background bedroom walls */}
      <Box size={[7.6, 0.16, 6.4]} pos={[0, -0.08, -1.2]} color="#5A4636" />
      <Box size={[7.6, 4.1, 0.18]} pos={[0, 2.02, -2.85]} color="#665E55" />
      <Box size={[0.18, 4.1, 6.4]} pos={[-3.15, 2.02, -1.2]} color="#5C544C" />
      <Box size={[0.18, 4.1, 6.4]} pos={[3.15, 2.02, -1.2]} color="#5A524A" />
      <RoomTrim w={7.2} d={6.1} h={4.0} backZ={-2.85} leftX={-3.15} color="#403226" />

      {/* Soft-Focus Open Morning Window on Right-Back (Kept offset so sky disc never sits behind hero head!) */}
      <group position={[1.42, 2.08, -2.72]}>
        <mesh layers={LAYER_FX}>
          <planeGeometry args={[1.76, 1.62]} />
          <meshBasicMaterial color="#ACC8DC" />
        </mesh>
        <mesh position={[0, -0.34, 0.004]} layers={LAYER_FX}>
          <planeGeometry args={[1.76, 0.84]} />
          <meshBasicMaterial color="#FCE4B6" transparent opacity={0.55} />
        </mesh>
        <Box size={[1.92, 0.08, 0.16]} pos={[0, 0.84, 0.04]} color="#564436" />
        <Box size={[1.98, 0.08, 0.22]} pos={[0, -0.84, 0.06]} color="#6A5442" />
        <Box size={[0.08, 1.72, 0.16]} pos={[-0.90, 0, 0.04]} color="#564436" />
        <Box size={[0.08, 1.72, 0.16]} pos={[0.90, 0, 0.04]} color="#564436" />
        {/* Swaying sheer cream curtains */}
        {([-1, 1] as const).map((side) => (
          <Box
            key={`mcurt-${side}`}
            size={[0.28, 2.18, 0.08]}
            pos={[side * 0.98, -0.10, 0.16]}
            rot={[0, 0, curtainDrift * side]}
            color="#EAE2D2"
          />
        ))}
      </group>
      <PainterlyTree pos={[1.75, -0.35, -3.95]} scale={0.98} seed={3291} mood="sunny" time={time} />

      {/* Soft-Focus Tidy Cedar Shelves on Left-Back with Folded Sweaters */}
      <group position={[-1.25, 0, -2.35]}>
        <Box size={[1.28, 2.08, 0.48]} pos={[0, 1.04, 0]} color="#735840" />
        {[0.52, 1.02, 1.52].map((sy, sIdx) => (
          <group key={`mshelf-${sIdx}`} position={[0, sy, 0.04]}>
            <Box size={[1.18, 0.04, 0.44]} pos={[0, 0, 0]} color="#85664C" />
            <Box size={[0.28, 0.14, 0.34]} pos={[-0.30, 0.09, 0]} color="#586E84" />
            <Box size={[0.28, 0.14, 0.34]} pos={[0.26, 0.09, 0]} color="#C8B8A2" />
          </group>
        ))}
      </group>

      {/* Warm Morning Sunbeam Ribbon & Slow Golden Bokeh Dust Motes Around Hero */}
      <mesh position={[0.42, 1.48, -1.12]} rotation={[0.35, -0.22, -0.28]} layers={LAYER_FX}>
        <planeGeometry args={[0.78, 2.95]} />
        <meshBasicMaterial color="#FFE8B8" transparent opacity={0.085} side={2} depthWrite={false} />
      </mesh>
      {Array.from({ length: 14 }).map((_, dIdx) => {
        const dx = -0.75 + ((dIdx * 0.24) % 1.65);
        const dy = 0.78 + ((dIdx * 0.19 + time * 0.05) % 1.15);
        const dz = -1.35 + (dIdx % 4) * 0.36;
        return (
          <mesh key={`bmote-${dIdx}`} position={[dx, dy, dz]} layers={LAYER_FX}>
            <circleGeometry args={[0.015 + (dIdx % 3) * 0.005, 10]} />
            <meshBasicMaterial color="#FFF2CE" transparent opacity={0.38} />
          </mesh>
        );
      })}
      <pointLight position={[0.85, 1.75, 0.55]} color="#FFE2AE" intensity={1.42} distance={4.8} decay={2} />
    </group>
  );
};

/**
 * Shot 20 — Pouring Hot Amber Tea from a Ceramic Teapot onto the Freshly Cleared Wooden Desk Corner:
 * Handcrafted stoneware teapot tilted mid-pour, glowing amber tea stream entering a delicate ceramic cup
 * on a bamboo tray, rising fragrant tea steam, the 3 upright aligned hardcover books, warm lamp & sunny window.
 */
export const PouringHotAmberTeaClearedWoodenDeskSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const pourActive = u > 0.12 && u < 0.88;
  const potTilt = pourActive ? 0.46 + 0.04 * Math.sin(time * 2.2) : 0.14;

  return (
    <group>
      {/* Warm wooden bedroom floor + walls + trim */}
      <Box size={[8.2, 0.16, 6.6]} pos={[0, -0.08, -1.1]} color="#564334" />
      <Box size={[8.2, 4.1, 0.18]} pos={[0, 2.02, -3.18]} color="#625A52" />
      <Box size={[0.18, 4.1, 6.6]} pos={[-3.38, 2.02, -1.1]} color="#585048" />
      <RoomTrim w={7.8} d={6.3} h={4.0} backZ={-3.18} leftX={-3.38} color="#3E3025" />

      {/* Open Breezy Window on Left Pouring Morning Sunlight Across the Tea Tray */}
      <group position={[-1.92, 2.14, -3.04]}>
        <mesh layers={LAYER_FX}>
          <planeGeometry args={[1.88, 1.68]} />
          <meshBasicMaterial color="#AAC6DC" />
        </mesh>
        <Box size={[2.04, 0.09, 0.16]} pos={[0, 0.86, 0.04]} color="#544234" />
        <Box size={[2.10, 0.09, 0.22]} pos={[0, -0.86, 0.06]} color="#685242" />
        <Box size={[0.09, 1.78, 0.16]} pos={[-0.98, 0, 0.04]} color="#544234" />
        <Box size={[0.09, 1.78, 0.16]} pos={[0.98, 0, 0.04]} color="#544234" />
      </group>
      <PainterlyTree pos={[-2.15, -0.35, -4.35]} scale={1.04} seed={3301} mood="sunny" time={time} />

      {/* FRESHLY CLEARED WOODEN DESK SANCTUARY WITH CERAMIC TEAPOT, AMBER TEA STREAM & 3 ALIGNED BOOKS (deskZ=-1.04, d=0.68 -> minZ=-1.38) */}
      <group position={[0.12, 0, -1.04]}>
        <Box size={[1.98, 0.06, 0.68]} pos={[0, 0.74, 0]} color="#745842" />
        <Box size={[0.48, 0.71, 0.62]} pos={[-0.72, 0.355, 0]} color="#5E4635" />
        <Box size={[0.07, 0.74, 0.07]} pos={[0.88, 0.37, -0.28]} color="#523D2E" />
        <Box size={[0.07, 0.74, 0.07]} pos={[0.88, 0.37, 0.28]} color="#523D2E" />

        {/* The 3 Upright Hardcover Books Standing Calmly & Flush at Back-Right */}
        <group position={[0.52, 0.77, -0.16]}>
          <Box size={[0.055, 0.30, 0.22]} pos={[-0.08, 0.15, 0]} color="#4D6C88" />
          <Box size={[0.052, 0.28, 0.21]} pos={[-0.024, 0.14, 0]} color="#B66852" />
          <Box size={[0.050, 0.29, 0.215]} pos={[0.030, 0.145, 0]} color="#68846C" />
          <Box size={[0.022, 0.18, 0.18]} pos={[0.072, 0.09, 0]} color="#3F2F23" />
          <Box size={[0.08, 0.016, 0.18]} pos={[0.10, 0.008, 0]} color="#3F2F23" />
        </group>

        {/* Woven Bamboo Tea Tray + Delicate Cream Teacup Filling with Amber Tea */}
        <Box size={[0.48, 0.022, 0.32]} pos={[-0.04, 0.781, 0.08]} color="#9E7E56" />
        <group position={[0.08, 0.792, 0.08]}>
          <Cyl r={0.056} r2={0.042} h={0.075} pos={[0, 0.038, 0]} color="#EFE9DC" />
          {/* Warm translucent amber tea surface inside teacup */}
          <Cyl r={0.048} h={0.008} pos={[0, 0.064, 0]} color="#C87A32" emissive="#B86824" emissiveIntensity={0.35} />
          {/* Rising delicate fragrant steam wisps */}
          {[0, 1, 2].map((sIdx) => {
            const p = (time * 0.46 + sIdx * 0.33) % 1;
            return (
              <mesh
                key={`tsteam-${sIdx}`}
                position={[Math.sin(p * 4.5 + sIdx) * 0.028, 0.10 + p * 0.28, 0]}
                layers={LAYER_FX}
              >
                <circleGeometry args={[0.022 + p * 0.022, 12]} />
                <meshBasicMaterial color="#FFFDF6" transparent opacity={(1 - p) * 0.34} />
              </mesh>
            );
          })}
        </group>

        {/* Tilted Terracotta-Stoneware Teapot Pouring Amber Tea Stream into Cup! */}
        <group position={[-0.14, 1.02, 0.08]} rotation={[0, 0, -potTilt]}>
          <Cyl r={0.095} r2={0.078} h={0.13} pos={[0, 0, 0]} color="#9C5E48" />
          <Cyl r={0.058} h={0.022} pos={[0, 0.072, 0]} color="#884E3A" />
          <Cyl r={0.016} h={0.024} pos={[0, 0.09, 0]} color="#6E3D2C" />
          {/* Pouring spout pointing toward teacup (+X) & curved wooden handle (-X) */}
          <Cyl r={0.016} r2={0.011} h={0.09} pos={[0.10, 0.02, 0]} rot={[0, 0, -0.92]} color="#9C5E48" />
          <Box size={[0.05, 0.09, 0.018]} pos={[-0.11, 0.01, 0]} color="#4E3828" />
        </group>

        {/* Glowing Translucent Golden-Amber Tea Stream Connecting Spout to Cup (LAYER_FX) */}
        {pourActive ? (
          <mesh position={[0.03, 0.91, 0.08]} rotation={[0, 0, 0.12]} layers={LAYER_FX}>
            <planeGeometry args={[0.014, 0.16]} />
            <meshBasicMaterial color="#DF8E3C" transparent opacity={0.88} />
          </mesh>
        ) : null}

        {/* Clean Closed Cream Notebook & Fountain Pen Waiting Beside Tea Tray */}
        <Box size={[0.26, 0.024, 0.34]} pos={[-0.52, 0.782, 0.06]} rot={[0, 0.04, 0]} color="#EAE3D4" />
        <Cyl r={0.007} h={0.16} pos={[-0.34, 0.788, 0.06]} rot={[Math.PI / 2, 0, 0.04]} color="#38485C" />

        {/* Warm Brass Desk Lamp */}
        <Cyl r={0.08} h={0.03} pos={[0.78, 0.785, -0.14]} color="#3D3630" />
        <Cyl r={0.014} h={0.38} pos={[0.76, 0.96, -0.12]} rot={[0, 0, 0.18]} color="#4E453D" />
        <Cyl r={0.11} r2={0.07} h={0.14} pos={[0.66, 1.12, -0.10]} rot={[0.16, 0, 0.40]} color="#C4985E" />
        <pointLight position={[0.26, 1.16, 0.24]} color="#FFE2AA" intensity={1.62} distance={5.2} decay={2} />
      </group>

      <StuffedBookshelf pos={[2.22, 0, -2.58]} rotY={-0.20} w={1.16} h={2.04} />

      {/* FOREGROUND BOKEH WOODEN BOOKCASE EDGE ON OUTER LEFT (x = -2.06) */}
      <group position={[-2.06, 0, 1.48]}>
        <Box size={[0.46, 2.4, 0.38]} pos={[0, 1.2, 0]} color="#342820" />
      </group>
    </group>
  );
};

/**
 * Shot 21 — Sitting Calmly Writing Under Warm Lamp & Open Window (Visual Mirror of Shot 01 Transformed!):
 * Seen through the welcoming open bedroom doorway on outer right: made bed, folded cedar shelves,
 * open breezy window, and hero seated calmly on the cleared wooden chair writing beside steaming tea & 3 books.
 */
export const CalmWritingUnderWarmLampOpenWindowSet: React.FC<{ time: number }> = ({ time }) => {
  const sway = Math.sin(time * 1.5) * 0.05;

  return (
    <group>
      {/* Clean swept oak floor + tidy woven rug + sunlit walls */}
      <Box size={[8.8, 0.16, 7.2]} pos={[0, -0.08, -1.1]} color="#5A4636" />
      <Box size={[3.0, 0.02, 2.2]} pos={[-0.25, 0.01, -1.25]} color="#6E6256" />
      <Box size={[8.8, 4.15, 0.18]} pos={[0, 2.04, -3.38]} color="#665E55" />
      <Box size={[0.18, 4.15, 7.2]} pos={[-3.58, 2.04, -1.1]} color="#5C544C" />
      <Box size={[0.18, 4.15, 7.2]} pos={[3.58, 2.04, -1.1]} color="#5A524A" />
      <RoomTrim w={8.4} d={6.9} h={4.05} backZ={-3.38} leftX={-3.58} color="#403226" />

      {/* Wide Open Morning Casement Window & Outward-Folded Shutters on Back Wall */}
      <group position={[-0.15, 2.16, -3.22]}>
        <mesh layers={LAYER_FX}>
          <planeGeometry args={[2.16, 1.76]} />
          <meshBasicMaterial color="#ACC8DC" />
        </mesh>
        <Box size={[2.32, 0.09, 0.16]} pos={[0, 0.90, 0.04]} color="#564436" />
        <Box size={[2.38, 0.09, 0.22]} pos={[0, -0.90, 0.06]} color="#6A5442" />
        <Box size={[0.88, 1.72, 0.05]} pos={[-1.52, 0, 0.06]} color="#584536" />
        <Box size={[0.88, 1.72, 0.05]} pos={[1.52, 0, 0.06]} color="#584536" />
        {([-1, 1] as const).map((side) => (
          <Box
            key={`s21-curt-${side}`}
            size={[0.30, 2.24, 0.08]}
            pos={[side * 1.18, -0.12, 0.16]}
            rot={[0, 0, sway * side]}
            color="#EAE2D2"
          />
        ))}
      </group>
      <PainterlyTree pos={[-0.35, -0.35, -4.55]} scale={1.06} seed={3311} mood="sunny" time={time} />

      {/* Neatly Made Bed on Left (Smooth duvet, folded throw, aligned slippers) */}
      <group position={[-2.25, 0, -1.85]}>
        <Box size={[1.68, 0.36, 2.24]} pos={[0, 0.18, 0]} color="#5E4838" />
        <Box size={[1.60, 0.20, 2.12]} pos={[0, 0.45, 0]} color="#5A708A" />
        <Box size={[1.62, 0.21, 0.58]} pos={[0, 0.46, 0.74]} color="#C49C72" />
        <Box size={[0.60, 0.14, 0.38]} pos={[-0.36, 0.60, -0.80]} color="#F2ECE2" />
        <Box size={[0.60, 0.14, 0.38]} pos={[0.36, 0.60, -0.80]} color="#F2ECE2" />
        <Box size={[0.13, 0.05, 0.26]} pos={[0.98, 0.035, 0.38]} color="#8C6D54" />
        <Box size={[0.13, 0.05, 0.26]} pos={[1.15, 0.035, 0.38]} color="#8C6D54" />
      </group>

      {/* TIDY WOODEN STUDY DESK & CLEARED CHAIR WHERE HERO SITS CALMLY WRITING (deskZ=-1.00, d=0.68 -> minZ=-1.34, heroZ=-1.46!) */}
      <group position={[0.45, 0, -1.00]}>
        <Box size={[1.88, 0.06, 0.68]} pos={[0, 0.74, 0]} color="#725741" />
        {[-0.84, 0.84].map((lx, lIdx) => (
          <group key={`s21-leg-${lIdx}`} position={[lx, 0, 0]}>
            <Box size={[0.07, 0.74, 0.07]} pos={[0, 0.37, -0.28]} color="#523D2E" />
            <Box size={[0.07, 0.74, 0.07]} pos={[0, 0.37, 0.28]} color="#523D2E" />
          </group>
        ))}

        {/* Cleared Wooden Chair Behind Desk (world z = -1.48 -> hero at [0.45, 0.10, -1.46] 12cm behind deskMinZ=-1.34!) */}
        <group position={[0, 0, -0.48]}>
          <Box size={[0.48, 0.05, 0.46]} pos={[0, 0.45, 0]} color="#684E3A" />
          {[
            [-0.19, -0.19],
            [0.19, -0.19],
            [-0.19, 0.19],
            [0.19, 0.19],
          ].map(([cx, cz], idx) => (
            <Box key={`s21-cleg-${idx}`} size={[0.05, 0.45, 0.05]} pos={[cx, 0.225, cz]} color="#503B2B" />
          ))}
          <Box size={[0.46, 0.48, 0.05]} pos={[0, 0.71, -0.21]} color="#684E3A" />
        </group>

        {/* Open Fresh White Notebook + Steaming Teacup + Teapot + 3 Aligned Hardcover Books */}
        <Box size={[0.42, 0.022, 0.26]} pos={[-0.02, 0.782, 0.04]} color="#F5EFE2" />
        <DrinkMugProp pos={[0.38, 0.77, 0.12]} seed={3} steam time={time} />
        <Cyl r={0.082} r2={0.068} h={0.11} pos={[0.56, 0.825, 0.02]} color="#9C5E48" />
        <group position={[-0.58, 0.77, 0.10]}>
          <Box size={[0.055, 0.29, 0.21]} pos={[-0.06, 0.145, 0]} color="#4D6C88" />
          <Box size={[0.052, 0.27, 0.20]} pos={[0.0, 0.135, 0]} color="#B66852" />
          <Box size={[0.050, 0.28, 0.205]} pos={[0.056, 0.14, 0]} color="#68846C" />
        </group>

        {/* Warm Brass Desk Lamp */}
        <Cyl r={0.08} h={0.03} pos={[0.76, 0.785, -0.16]} color="#3D3630" />
        <Cyl r={0.014} h={0.38} pos={[0.74, 0.96, -0.14]} rot={[0, 0, 0.18]} color="#4E453D" />
        <Cyl r={0.11} r2={0.07} h={0.14} pos={[0.64, 1.12, -0.12]} rot={[0.16, 0, 0.40]} color="#C69A60" />
        <pointLight position={[0.48, 1.38, 0.48]} color="#FFE2AA" intensity={1.15} distance={5.4} decay={2} />
      </group>

      <StuffedBookshelf pos={[2.48, 0, -2.65]} rotY={-0.25} w={1.16} h={2.04} />

      {/* FOREGROUND WELCOMING OPEN DOORFRAME ON OUTER RIGHT (x = 2.14) */}
      <group position={[2.14, 0, 1.58]}>
        <Box size={[1.15, 3.85, 0.18]} pos={[0.52, 1.92, 0]} color="#342A22" />
        <Box size={[0.10, 3.85, 0.22]} pos={[-0.08, 1.92, 0]} color="#4A3B30" />
      </group>
    </group>
  );
};

/**
 * Shot 22 — Sunlit Balcony Airing Out a Clean Warm Quilt Over Neighborhood Trees:
 * Elevated wooden-slat apartment balcony, wrought-iron railing draped with a freshly aired
 * cream-and-sage quilt rippling in the breeze, overlooking sunny trees, wires & neighborhood rooftops.
 */
export const SunlitBalconyAiringCleanQuiltOverTreesSet: React.FC<{ time: number }> = ({ time }) => {
  const quiltWave = Math.sin(time * 1.9) * 0.04;

  return (
    <group>
      {/* Elevated wooden-deck apartment balcony floor + concrete slab edge */}
      <Box size={[7.4, 0.22, 3.8]} pos={[0, -0.11, -0.45]} color="#68523E" />
      {Array.from({ length: 11 }).map((_, dx) => (
        <Box
          key={`bdeck-${dx}`}
          size={[0.02, 0.01, 3.5]}
          pos={[-3.0 + dx * 0.6, 0.004, -0.45]}
          color="#4A392B"
          shadow={false}
        />
      ))}

      {/* Exterior Apartment Wall & Open Sliding Glass Balcony Door on Left-Back */}
      <Box size={[2.8, 3.9, 0.24]} pos={[-2.35, 1.92, 1.25]} color="#C4B39A" />
      <group position={[-2.15, 0, -0.35]} rotation={[0, Math.PI / 2, 0]}>
        <Box size={[0.22, 3.8, 2.8]} pos={[0, 1.9, -0.8]} color="#BCAE96" />
        <Box size={[0.12, 2.48, 1.46]} pos={[0.08, 1.24, -0.25]} color="#544234" />
        <mesh position={[0.15, 1.24, -0.25]} rotation={[0, Math.PI / 2, 0]} layers={LAYER_FX}>
          <planeGeometry args={[1.28, 2.28]} />
          <meshBasicMaterial color="#8BA6BE" transparent opacity={0.45} />
        </mesh>
      </group>

      {/* WROUGHT-IRON BALCONY RAILING & FRESHLY AIRED CLEAN WARM QUILT RIPPLING IN SUNLIGHT */}
      <group position={[0.25, 0, -1.92]}>
        <Box size={[5.8, 0.06, 0.08]} pos={[0, 1.04, 0]} color="#2E343E" />
        <Box size={[5.8, 0.05, 0.06]} pos={[0, 0.14, 0]} color="#2E343E" />
        {Array.from({ length: 21 }).map((_, bIdx) => (
          <Cyl key={`bal-bar-${bIdx}`} r={0.014} h={0.90} pos={[-2.7 + bIdx * 0.27, 0.59, 0]} color="#353C46" />
        ))}

        {/* Clean Sun-Warmed Cream & Sage Comforter Draped Smoothly Over Balcony Railing */}
        <group position={[0.72, 1.05, 0]}>
          <Box size={[1.82, 0.08, 0.18]} pos={[0, 0.02, 0]} color="#EFE8DA" />
          <Box
            size={[1.80, 0.78, 0.06]}
            pos={[0, -0.36, 0.08]}
            rot={[quiltWave, 0, 0]}
            color="#EFE8DA"
          />
          <Box
            size={[1.80, 0.24, 0.065]}
            pos={[0, -0.62, 0.085]}
            rot={[quiltWave, 0, 0]}
            color="#768E7E"
          />
          <Box
            size={[1.80, 0.72, 0.06]}
            pos={[0, -0.34, -0.08]}
            rot={[-quiltWave, 0, 0]}
            color="#E4DDD0"
          />
        </group>
      </group>

      {/* Small Wooden Balcony Stool with Steaming Morning Mug & Pair of Clean Linen Slippers */}
      <group position={[-1.12, 0, -1.18]}>
        <Box size={[0.38, 0.04, 0.38]} pos={[0, 0.42, 0]} color="#745942" />
        <Box size={[0.045, 0.42, 0.045]} pos={[-0.14, 0.21, -0.14]} color="#5A4432" />
        <Box size={[0.045, 0.42, 0.045]} pos={[0.14, 0.21, 0.14]} color="#5A4432" />
        <Box size={[0.045, 0.42, 0.045]} pos={[-0.14, 0.21, 0.14]} color="#5A4432" />
        <Box size={[0.045, 0.42, 0.045]} pos={[0.14, 0.21, -0.14]} color="#5A4432" />
        <DrinkMugProp pos={[0, 0.44, 0]} seed={4} steam time={time} />
      </group>

      {/* Lush Neighborhood Canopy of Painterly Sunny Trees & Daytime Urban Facades Below */}
      <PainterlyTree pos={[-1.95, -1.55, -4.15]} scale={1.22} seed={3321} mood="sunny" time={time} />
      <PainterlyTree pos={[1.35, -1.65, -4.45]} scale={1.28} seed={3322} mood="sunny" time={time} />
      <PainterlyTree pos={[3.85, -1.60, -4.25]} scale={1.15} seed={3323} mood="sunny" time={time} />
      <UrbanApartmentFacade pos={[0.4, 1.4, -7.45]} width={13.2} height={8.0} floors={4} cols={5} isNight={false} seed={3324} />
      <OverheadWires spanX={14.0} y={2.85} zPositions={[-3.4, -5.1]} sag={0.30} />
      <pointLight position={[1.45, 2.65, -0.85]} color="#FFE6B4" intensity={1.55} distance={7.2} decay={2} />
    </group>
  );
};

/**
 * Shot 23 — Peaceful Evening Walk Home Along a Warm Lantern-Lit Neighborhood Alley:
 * Dusk trees, warm streetlamp cones, parked bicycle, gentle evening neighbors walking by,
 * and the hero's apartment entrance welcoming them back to a calm, tidy room.
 */
export const PeacefulEveningWalkHomeWelcomingRoomSet: React.FC<{ time: number }> = ({ time }) => {
  return (
    <group>
      {/* Warm dusk slate sidewalk + quiet neighborhood lane */}
      <Box size={[28.0, 0.24, 11.0]} pos={[0, -0.22, -1.6]} color="#282C36" />
      <Box size={[28.0, 0.14, 5.2]} pos={[0, -0.07, -1.05]} color="#484544" />
      {Array.from({ length: 14 }).map((_, idx) => (
        <Box
          key={`s23-slab-${idx}`}
          size={[0.024, 0.01, 5.0]}
          pos={[-7.8 + idx * 1.2, 0.004, -1.05]}
          color="#353334"
          shadow={false}
        />
      ))}

      {/* Welcoming Apartment Stoop & Warm Amber Entrance Lantern on Right-Midground */}
      <group position={[2.35, 0, -2.55]}>
        <Box size={[3.4, 0.16, 1.6]} pos={[0, 0.08, 0.35]} color="#5C554E" />
        <Box size={[3.4, 4.2, 0.28]} pos={[0, 2.1, -0.35]} color="#4A464C" />
        <Box size={[1.22, 2.42, 0.12]} pos={[-0.35, 1.37, -0.20]} color="#564132" />
        {/* Warm porch lantern beside front door */}
        <Box size={[0.16, 0.26, 0.16]} pos={[0.52, 2.12, -0.16]} color="#3A3530" />
        <mesh position={[0.52, 2.12, -0.07]} layers={LAYER_FX}>
          <planeGeometry args={[0.12, 0.18]} />
          <meshBasicMaterial color="#FFE2A8" />
        </mesh>
        <pointLight position={[0.35, 2.02, 0.45]} color="#FFD18E" intensity={1.75} distance={5.8} decay={2} />
      </group>

      {/* Evening Neighborhood Facades, Dusk Painterly Trees, Lit Streetlamps & Overhead Wires */}
      <UrbanApartmentFacade pos={[-3.4, 3.8, -5.65]} width={9.6} height={7.6} floors={3} cols={4} isNight seed={3331} />
      <UrbanApartmentFacade pos={[5.6, 3.8, -5.85]} width={8.8} height={7.6} floors={3} cols={4} isNight seed={3332} />
      <PainterlyTree pos={[-1.65, 0, -3.45]} scale={1.08} seed={3333} mood="dusk" time={time} />
      <PainterlyTree pos={[4.45, 0, -3.65]} scale={1.04} seed={3334} mood="dusk" time={time} />
      <StreetLampProp pos={[-3.25, 0, -2.15]} height={4.3} lit />
      <StreetLampProp pos={[3.95, 0, -2.15]} height={4.3} lit />
      <OverheadWires spanX={16.0} y={4.55} zPositions={[-3.2, -4.8]} sag={0.34} />

      {/* Parked wooden bench & vintage bicycle resting peacefully along the curb */}
      <group position={[-0.55, 0, -2.65]}>
        <Box size={[1.48, 0.06, 0.44]} pos={[0, 0.45, 0]} color="#6A523E" />
        <Box size={[1.48, 0.34, 0.05]} pos={[0, 0.69, -0.20]} color="#6A523E" />
        <Box size={[0.07, 0.45, 0.38]} pos={[-0.62, 0.225, 0]} color="#2D323A" />
        <Box size={[0.07, 0.45, 0.38]} pos={[0.62, 0.225, 0]} color="#2D323A" />
      </group>

      {/* Calm Evening Neighborhood Strollers (28m lane span, non-blank warm extras) */}
      <ProceduralNPC lane={[[14.0, 0, -2.25], [-14.0, 0, -2.25]]} speed={0.68} time={time + 3.2} seed={3336} isBlank={false} />
      <ProceduralNPC lane={[[-14.0, 0, -2.75], [14.0, 0, -2.75]]} speed={0.64} time={time + 9.4} seed={3337} isBlank={false} />

      {/* FOREGROUND BOKEH LAMP POST BASE ON OUTER LEFT (x = -2.14) */}
      <group position={[-2.14, 0, 1.66]}>
        <Cyl r={0.085} h={3.6} pos={[0, 1.8, 0]} color="#1E232C" />
        <Cyl r={0.16} h={0.28} pos={[0, 0.14, 0]} color="#1A1E26" />
      </group>
    </group>
  );
};

/**
 * Shot 24 — Sweeping Auteur Crane Pull-Back from the Warm Glowing Tidy 2nd-Floor Bedroom Window:
 * Full 3D recessed 2nd-floor sanctuary (floorY = 1.65) with open wooden shutters, warm glowing brass lamp,
 * 3 aligned books, teapot, neatly made bed, and hero sitting peacefully inside — surrounded by dark blue
 * city apartment facades, night PainterlyTrees, crisscrossing overhead wires, and streetlamp cones below!
 */
export const CranePullbackWarmGlowingTidyWindowFinaleSet: React.FC<{ time: number }> = ({ time }) => {
  const lampGlow = 0.96 + 0.04 * Math.sin(time * 2.4);

  return (
    <group>
      {/* Night street & courtyard ground below (y = 0) */}
      <Box size={[28.0, 0.24, 14.0]} pos={[0, -0.12, -1.8]} color="#1B202A" />
      <Box size={[28.0, 0.12, 4.4]} pos={[0, 0.04, -0.65]} color="#2B313E" />

      {/* HERO'S APARTMENT BUILDING EXTERIOR WALL WITH REAL CUTOUT FOR THE 2ND-FLOOR SANCTUARY WINDOW */}
      {/* Window cutout spans x = [-1.18, +1.18] (w = 2.36), y = [2.05, 3.65] (h = 1.60) at z = -1.65 */}
      <Box size={[8.6, 2.05, 0.26]} pos={[0, 1.025, -1.65]} color="#2A3242" />
      <Box size={[8.6, 1.35, 0.26]} pos={[0, 4.325, -1.65]} color="#262E3D" />
      <Box size={[3.11, 1.60, 0.26]} pos={[-2.735, 2.85, -1.65]} color="#283040" />
      <Box size={[3.11, 1.60, 0.26]} pos={[2.735, 2.85, -1.65]} color="#283040" />
      {/* Cornice ledge, dark neighboring ground-floor rolling shutters & AC condensers on facade */}
      <Box size={[8.8, 0.12, 0.36]} pos={[0, 2.02, -1.58]} color="#364052" />
      <Box size={[8.8, 0.16, 0.42]} pos={[0, 5.02, -1.56]} color="#323B4C" />
      {[-2.65, 2.65].map((sx, sIdx) => (
        <group key={`ext-win-${sIdx}`} position={[sx, 2.85, -1.50]}>
          <Box size={[1.18, 1.18, 0.08]} pos={[0, 0, 0]} color="#181E28" />
          <Box size={[0.52, 0.36, 0.26]} pos={[0.88 * (sIdx === 0 ? -1 : 1), -0.22, 0.08]} color="#3A4352" />
        </group>
      ))}
      {[-2.2, 0, 2.2].map((gx, gIdx) => (
        <Box key={`gshut-${gIdx}`} size={[1.65, 1.55, 0.08]} pos={[gx, 0.88, -1.50]} color="#1E2532" />
      ))}

      {/* Wide-Open Wooden Window Frame & Outward-Folded Louver Shutters Framing the Warm Glowing Room */}
      <group position={[0, 2.85, -1.52]}>
        <Box size={[2.52, 0.10, 0.22]} pos={[0, 0.82, 0]} color="#4B3A2E" />
        <Box size={[2.62, 0.10, 0.28]} pos={[0, -0.82, 0.04]} color="#5C4738" />
        <Box size={[0.10, 1.72, 0.22]} pos={[-1.21, 0, 0]} color="#4B3A2E" />
        <Box size={[0.10, 1.72, 0.22]} pos={[1.21, 0, 0]} color="#4B3A2E" />
        {/* Open shutters folded cleanly against outer masonry */}
        <Box size={[0.88, 1.58, 0.06]} pos={[-1.72, 0, 0.06]} color="#4A392C" />
        <Box size={[0.88, 1.58, 0.06]} pos={[1.72, 0, 0.06]} color="#4A392C" />
      </group>

      {/* RECESSED 2ND-FLOOR TIDY SANCTUARY BEDROOM INTERIOR (floorY = 1.65!) */}
      <group position={[0, 1.65, -2.85]}>
        <Box size={[3.8, 0.12, 2.5]} pos={[0, -0.06, 0]} color="#68503C" />
        <Box size={[3.8, 2.35, 0.14]} pos={[0, 1.18, -1.18]} color="#8C7A66" emissive="#6E5538" emissiveIntensity={0.22} />
        <Box size={[0.14, 2.35, 2.5]} pos={[-1.84, 1.18, 0]} color="#7D6C5A" />
        <Box size={[0.14, 2.35, 2.5]} pos={[1.84, 1.18, 0]} color="#7D6C5A" />
        <Box size={[3.8, 0.12, 2.5]} pos={[0, 2.32, 0]} color="#6E5E4E" />

        {/* Tidy Wooden Desk + Cleared Chair (desk worldZ=-2.07, d=0.64 -> minZ=-2.39, heroZ=-2.51, chair worldZ=-2.53!) */}
        <Box size={[1.56, 0.05, 0.64]} pos={[0.08, 0.74, 0.78]} color="#745842" />
        <Box size={[0.06, 0.74, 0.06]} pos={[-0.64, 0.37, 0.52]} color="#543E2E" />
        <Box size={[0.06, 0.74, 0.06]} pos={[0.80, 0.37, 0.52]} color="#543E2E" />
        <Box size={[0.06, 0.74, 0.06]} pos={[-0.64, 0.37, 1.04]} color="#543E2E" />
        <Box size={[0.06, 0.74, 0.06]} pos={[0.80, 0.37, 1.04]} color="#543E2E" />
        <Box size={[0.46, 0.05, 0.44]} pos={[0.08, 0.45, 0.32]} color="#684E3A" />
        {/* 3 Aligned Books + Teapot + Warm Brass Lamp Inside Window */}
        <Box size={[0.05, 0.26, 0.18]} pos={[-0.42, 0.89, 0.78]} color="#4D6C88" />
        <Box size={[0.05, 0.25, 0.18]} pos={[-0.36, 0.885, 0.78]} color="#B66852" />
        <Box size={[0.05, 0.26, 0.18]} pos={[-0.30, 0.89, 0.78]} color="#68846C" />
        <Cyl r={0.075} h={0.10} pos={[0.38, 0.82, 0.80]} color="#9C5E48" />
        <Cyl r={0.10} r2={0.06} h={0.13} pos={[0.62, 1.06, 0.74]} color="#D6A668" emissive="#FFD08A" emissiveIntensity={0.75} />

        {/* Neatly Made Bed & Tidy Cedar Bookshelf in Warm Background of Recessed Room */}
        <Box size={[1.18, 0.34, 1.48]} pos={[-1.12, 0.17, -0.25]} color="#5E4838" />
        <Box size={[1.12, 0.18, 1.40]} pos={[-1.12, 0.42, -0.25]} color="#5A708A" />
        <Box size={[0.88, 1.78, 0.34]} pos={[1.22, 0.89, -0.92]} color="#684E3A" />

        {/* Warm Golden Amber Sanctuary Glow Radiating Out Through the Open Window */}
        <pointLight position={[0.12, 1.38, 0.45]} color="#FFD392" intensity={2.35 * lampGlow} distance={6.8} decay={1.8} />
      </group>

      {/* Surrounding Night Urban Context Revealed as the Crane Pulls Back */}
      <UrbanApartmentFacade pos={[-8.8, 3.8, -2.45]} width={8.8} height={7.6} floors={4} cols={4} isNight seed={3341} />
      <UrbanApartmentFacade pos={[8.8, 3.8, -2.45]} width={8.8} height={7.6} floors={4} cols={4} isNight seed={3342} />
      <PainterlyTree pos={[-3.35, 0, 0.25]} scale={1.12} seed={3343} mood="night" time={time} />
      <PainterlyTree pos={[3.45, 0, 0.15]} scale={1.08} seed={3344} mood="night" time={time} />
      <StreetLampProp pos={[-4.25, 0, 0.65]} height={4.2} lit />
      <StreetLampProp pos={[4.35, 0, 0.65]} height={4.2} lit />
      <OverheadWires spanX={18.0} y={4.35} zPositions={[0.45, 1.65]} sag={0.36} />
    </group>
  );
};
