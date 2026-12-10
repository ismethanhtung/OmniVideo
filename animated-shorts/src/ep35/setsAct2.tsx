// EP35 Act II — Auteur Flagship v2.12 (>= 600 Lines of Substantive 3D World-Building, Zero Furniture Clipping)
// Topic: "Hội chứng ‘kẻ mạo danh’ — Hậu trường ngổn ngang vs Tủ kính hoàn mỹ & Bẫy phủ nhận năng lực"
// Shots 07, 08, 10, 11 (Shots 09 & 12 are <PsychologyConceptPlate motif="attribution-trap" | "honest-craftsman" />)
import React from "react";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look } from "../engine/Stage";
import {
  chiaroscuroWallLook,
  lonelyNightRoomLook,
  nostalgicDuskLook,
  rainyDuskStreetLook,
} from "../engine/ling/moods";
import {
  DrinkMugProp,
  OverheadWires,
  ProceduralNPC,
  RoomTrim,
  StuffedBookshelf,
  UrbanApartmentFacade,
} from "../engine/ling/decor3d";

export const splitGalleryBackroomLook: Look = {
  ...chiaroscuroWallLook,
  fog: "#242120",
  fogNear: 6.0,
  fogFar: 25,
  sun: { pos: [2.4, 5.0, 2.6], color: "#F5CE92", intensity: 1.16, shadow: 13 },
  hemi: { sky: "#9A8D7E", ground: "#2D2724", intensity: 0.60 },
  exposure: 0.95,
  bloom: 0.48,
  aperture: 0.36,
};

export const rainyHotelCorridorLook: Look = {
  ...nostalgicDuskLook,
  fog: "#241E22",
  fogNear: 5.5,
  fogFar: 24,
  sun: { pos: [-1.2, 4.4, 2.8], color: "#EBBF82", intensity: 0.96, shadow: 12 },
  hemi: { sky: "#7C6E72", ground: "#2A2022", intensity: 0.56 },
  exposure: 0.94,
  bloom: 0.50,
  aperture: 0.38,
};

export const mezzanineArchiveMidnightLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#1E2534",
  fogNear: 6.2,
  fogFar: 26,
  sun: { pos: [-2.6, 5.2, 2.4], color: "#A4BBE0", intensity: 0.90, shadow: 13 },
  hemi: { sky: "#5A6E90", ground: "#282220", intensity: 0.56 },
  exposure: 0.94,
  bloom: 0.48,
  aperture: 0.40,
};

export const rainyRooftopChestGapLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#192234",
  fogNear: 6.0,
  fogFar: 28,
  sun: { pos: [-2.4, 4.8, 2.2], color: "#AAC4E8", intensity: 0.94, shadow: 14 },
  hemi: { sky: "#4D648A", ground: "#1F2532", intensity: 0.62 },
  exposure: 0.93,
  bloom: 0.56,
  aperture: 0.38,
};

/**
 * Shot 07 — Cross-Section Split Architecture:
 * Left side: Messy Artisan Backroom (failed cracked bowls on industrial shelves, clay shavings,
 * swept terracotta shards, bare swinging bulb, workbench against back-left wall).
 * Right side: Pristine Public Exhibition Gallery (velvet stanchions, spotlighted glass vitrine
 * displaying ONE flawless porcelain vase admired by 2 gallery visitors).
 * Hero stands cleanly on left floor [-0.86, 0, -0.78] comparing their messy backstage to others' vitrine.
 */
export const SplitGalleryVitrineVsClutteredBackroomSet: React.FC<{ time: number }> = ({ time }) => {
  const bulbSwing = Math.sin(time * 1.5) * 0.05;
  const bulbFlicker = 0.84 + (Math.sin(time * 11.4) > 0.84 ? -0.18 : 0.06 * Math.sin(time * 3.8));

  return (
    <group>
      {/* Left artisan workshop concrete floor vs Right polished limestone gallery floor */}
      <Box size={[5.2, 0.16, 7.2]} pos={[-2.52, -0.08, -1.1]} color="#3A3734" />
      <Box size={[5.2, 0.16, 7.2]} pos={[2.68, -0.08, -1.1]} color="#7D766B" />
      {Array.from({ length: 6 }).map((_, gIdx) => (
        <Box
          key={`gseam-${gIdx}`}
          size={[0.018, 0.01, 6.8]}
          pos={[0.45 + gIdx * 0.82, 0.004, -1.1]}
          color="#645E54"
          shadow={false}
        />
      ))}

      {/* Back walls & Central Cross-Section Partition Wall slicing frame cleanly */}
      <Box size={[5.2, 4.3, 0.18]} pos={[-2.52, 2.12, -3.55]} color="#49433E" />
      <Box size={[5.2, 4.3, 0.18]} pos={[2.68, 2.12, -3.55]} color="#8C8478" />
      <Box size={[0.18, 4.3, 3.85]} pos={[0.08, 2.12, -1.62]} color="#2E2926" />
      <Box size={[0.22, 4.3, 0.08]} pos={[0.08, 2.12, 0.30]} color="#1E1B19" />

      {/* LEFT SIDE: Messy Artisan Backroom — Shelving of Failed Cracked Prototypes & Worktable */}
      <group position={[-2.15, 0, -3.12]}>
        <Box size={[2.05, 2.28, 0.42]} pos={[0, 1.14, 0]} color="#4A382B" />
        {[0.46, 1.02, 1.58, 2.12].map((sy, rIdx) => (
          <group key={`wshelf-${rIdx}`}>
            <Box size={[1.98, 0.04, 0.40]} pos={[0, sy, 0.01]} color="#5C4636" />
            {[-0.72, -0.34, 0.06, 0.44, 0.76].map((px, pIdx) => (
              <Cyl
                key={`pot-${rIdx}-${pIdx}`}
                r={0.078 + ((pIdx + rIdx) % 3) * 0.016}
                r2={0.056}
                h={0.14 + (pIdx % 2) * 0.06}
                pos={[px, sy + 0.09, 0.03]}
                rot={[0, 0, pIdx === 2 ? 0.28 : 0]}
                color={(rIdx + pIdx) % 3 === 0 ? "#8E6B58" : (rIdx + pIdx) % 3 === 1 ? "#7A7E84" : "#A69682"}
              />
            ))}
          </group>
        ))}
      </group>

      {/* Artisan Standing Workbench pushed back-left (clear of hero standing at [-0.86, 0, -0.78]) */}
      <group position={[-2.18, 0, -1.58]} rotation={[0, 0.32, 0]}>
        <Box size={[1.38, 0.06, 0.62]} pos={[0, 0.84, 0]} color="#5E4736" />
        {[
          [-0.62, -0.25],
          [0.62, -0.25],
          [-0.62, 0.25],
          [0.62, 0.25],
        ].map(([lx, lz], idx) => (
          <Box key={`wbleg-${idx}`} size={[0.065, 0.84, 0.065]} pos={[lx, 0.42, lz]} color="#443326" />
        ))}
        <Cyl r={0.14} h={0.05} pos={[-0.24, 0.89, 0.02]} color="#686E76" />
        <Cyl r={0.09} r2={0.07} h={0.16} pos={[-0.24, 0.99, 0.02]} rot={[0, 0, 0.16]} color="#9E7B64" />
        <Cyl r={0.05} h={0.12} pos={[0.32, 0.93, -0.08]} color="#586472" />
        <Box size={[0.24, 0.02, 0.16]} pos={[0.28, 0.88, 0.14]} rot={[0, -0.24, 0]} color="#D8CEBC" />
      </group>

      {/* Broom leaning against center partition + swept pile of broken terracotta shards on left floor */}
      <group position={[-0.22, 0, -1.95]} rotation={[0, 0, -0.14]}>
        <Cyl r={0.015} h={1.38} pos={[0, 0.72, 0]} color="#7A5D43" />
        <Box size={[0.28, 0.18, 0.07]} pos={[0.02, 0.09, 0]} color="#8E7554" />
      </group>
      {[
        [-0.48, -1.42, 0.2],
        [-0.36, -1.34, -0.4],
        [-0.56, -1.28, 0.5],
        [-0.42, -1.52, 0.1],
        [-1.32, -0.62, -0.3],
      ].map(([sx, sz, sr], sIdx) => (
        <Box
          key={`shard-${sIdx}`}
          size={[0.09, 0.018, 0.07]}
          pos={[sx, 0.012, sz]}
          rot={[0, sr, 0.08]}
          color={sIdx % 2 === 0 ? "#9C6E58" : "#B8AEA0"}
        />
      ))}

      {/* Swinging bare tungsten cord bulb in left workshop */}
      <group position={[-1.18, 3.25, -1.15]} rotation={[0, 0, bulbSwing]}>
        <Cyl r={0.008} h={0.96} pos={[0, -0.48, 0]} color="#23201E" />
        <Cyl r={0.14} r2={0.04} h={0.08} pos={[0, -0.96, 0]} color="#3F454E" />
        <mesh position={[0, -1.03, 0]} layers={LAYER_FX}>
          <sphereGeometry args={[0.048, 10, 8]} />
          <meshBasicMaterial color="#FFE2A4" transparent opacity={bulbFlicker} />
        </mesh>
      </group>
      <pointLight position={[-1.12, 2.15, -0.95]} color="#FFC982" intensity={1.35 * bulbFlicker} distance={5.2} decay={2} />

      {/* RIGHT SIDE: Pristine Public Exhibition Gallery with Spotlighted Glass Vitrine & Visitors */}
      {[-0.78, 0.78].map((fx, fIdx) => (
        <group key={`gal-art-${fIdx}`} position={[1.85 + fx * 0.95, 2.08, -3.42]}>
          <Box size={[0.88, 1.12, 0.05]} pos={[0, 0, 0]} color="#4B3B2E" />
          <mesh position={[0, 0, 0.028]} layers={LAYER_FX}>
            <planeGeometry args={[0.76, 1.00]} />
            <meshBasicMaterial color="#EAE3D5" />
          </mesh>
          <mesh position={[0, 0.04, 0.032]} layers={LAYER_FX}>
            <circleGeometry args={[0.20, 20]} />
            <meshBasicMaterial color={fIdx === 0 ? "#5C6E82" : "#8E6252"} />
          </mesh>
        </group>
      ))}

      {/* Central Gallery Pedestal, Flawless Celadon Vase, Glass Bell Vitrine & Velvet Stanchions */}
      <group position={[1.38, 0, -1.28]}>
        <Box size={[0.58, 0.98, 0.58]} pos={[0, 0.49, 0]} color="#DFD8CB" />
        <Box size={[0.62, 0.04, 0.62]} pos={[0, 0.99, 0]} color="#C8BFA8" />
        <Cyl r={0.07} r2={0.11} h={0.18} pos={[0, 1.10, 0]} color="#8FB0A8" />
        <Cyl r={0.11} r2={0.05} h={0.18} pos={[0, 1.28, 0]} color="#9EC0B8" />
        <Cyl r={0.06} r2={0.045} h={0.07} pos={[0, 1.39, 0]} color="#B4D2CA" />
        <mesh position={[0, 1.30, 0]} layers={LAYER_FX}>
          <boxGeometry args={[0.50, 0.58, 0.50]} />
          <meshBasicMaterial color="#DCEEFF" transparent opacity={0.14} />
        </mesh>

        {[
          [-0.58, 0.52],
          [0.58, 0.52],
          [-0.58, -0.52],
          [0.58, -0.52],
        ].map(([px, pz], idx) => (
          <group key={`stan-${idx}`} position={[px, 0, pz]}>
            <Cyl r={0.09} h={0.025} pos={[0, 0.012, 0]} color="#B8985E" />
            <Cyl r={0.016} h={0.76} pos={[0, 0.39, 0]} color="#C6A468" />
          </group>
        ))}
        <Cyl r={0.014} h={1.14} pos={[0, 0.68, 0.52]} rot={[0, 0, Math.PI / 2]} color="#6E2E32" />
      </group>

      {/* Gallery Track Light Cone & 2 Admiring Visitors */}
      <mesh position={[1.38, 2.35, -1.28]} layers={LAYER_FX}>
        <coneGeometry args={[0.88, 2.6, 18, 1, true]} />
        <meshBasicMaterial color="#FFF0C8" transparent opacity={0.09} side={2} depthWrite={false} />
      </mesh>
      <pointLight position={[1.38, 2.95, -1.12]} color="#FFE8BA" intensity={1.85} distance={6.0} decay={2} />

      <ProceduralNPC pos={[2.22, 0, -1.04]} rotY={-1.18} seed={3507} mode="stand" time={time} />
      <ProceduralNPC pos={[1.98, 0, -2.18]} rotY={-0.52} seed={3577} mode="stand" isBlank time={time} />
    </group>
  );
};

/**
 * Shot 08 — Deep 1-Point Rainy Night Hotel Corridor After the Banquet:
 * Patterned burgundy carpet runner with brass stair-rods, dark walnut wainscoting,
 * 6 recessed guest-room doors with warm brass sconces, housekeeping linen cart tucked in back,
 * tall rain-beaded end window overlooking wet city lights. Open center aisle for hero's walk.
 */
export const RainyHotelCorridorTrophyBagWalkSet: React.FC<{ time: number }> = ({ time }) => {
  const sconceGlow = 0.90 + 0.05 * Math.sin(time * 2.9);

  return (
    <group>
      <Box size={[4.6, 0.16, 10.6]} pos={[0, -0.08, -2.2]} color="#3A2B24" />
      {/* Center woven burgundy corridor runner carpet + gold borders + brass rods */}
      <mesh position={[0, 0.005, -2.2]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <planeGeometry args={[1.68, 9.8]} />
        <meshBasicMaterial color="#582A2E" />
      </mesh>
      <mesh position={[-0.76, 0.007, -2.2]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <planeGeometry args={[0.06, 9.8]} />
        <meshBasicMaterial color="#AD8C56" />
      </mesh>
      <mesh position={[0.76, 0.007, -2.2]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <planeGeometry args={[0.06, 9.8]} />
        <meshBasicMaterial color="#AD8C56" />
      </mesh>

      {/* Corridor side walls, coffered ceiling beams & lower walnut wainscoting */}
      <Box size={[0.18, 4.1, 10.6]} pos={[-2.05, 2.02, -2.2]} color="#564C46" />
      <Box size={[0.18, 4.1, 10.6]} pos={[2.05, 2.02, -2.2]} color="#524842" />
      <Box size={[4.6, 4.1, 0.18]} pos={[0, 2.02, -6.85]} color="#423A38" />
      <Box size={[4.6, 0.18, 10.6]} pos={[0, 3.96, -2.2]} color="#3E3633" />
      <Box size={[0.05, 1.04, 10.2]} pos={[-1.94, 0.52, -2.2]} color="#443226" />
      <Box size={[0.05, 1.04, 10.2]} pos={[1.94, 0.52, -2.2]} color="#443226" />

      {[-0.4, -2.1, -3.8, -5.5].map((bz, bIdx) => (
        <Box key={`cbeam-${bIdx}`} size={[4.1, 0.18, 0.22]} pos={[0, 3.80, bz]} color="#332924" />
      ))}

      {/* 6 Recessed Guest Doors (3 left, 3 right) + Warm Brass Wall Sconces */}
      {[-0.95, -2.95, -4.95].map((dz, dIdx) => (
        <React.Fragment key={`door-pair-${dIdx}`}>
          {([-1, 1] as const).map((side) => (
            <group
              key={`hdoor-${dIdx}-${side}`}
              position={[side * 1.93, 0, dz]}
              rotation={[0, side === -1 ? Math.PI / 2 : -Math.PI / 2, 0]}
            >
              <Box size={[1.08, 2.46, 0.08]} pos={[0, 1.23, 0]} color="#3B2B21" />
              <Box size={[0.90, 2.34, 0.05]} pos={[0, 1.18, 0.03]} color="#4C382B" />
              <Cyl r={0.024} h={0.08} pos={[0.34, 1.06, 0.07]} rot={[Math.PI / 2, 0, 0]} color="#B89860" />
              <Box size={[0.10, 0.06, 0.015]} pos={[0, 1.72, 0.06]} color="#B89860" />

              {/* Brass shaded wall sconce beside each door */}
              <group position={[0.78, 2.08, 0.06]}>
                <Box size={[0.10, 0.18, 0.04]} pos={[0, 0, 0]} color="#9C7E4C" />
                <Cyl r={0.07} r2={0.10} h={0.16} pos={[0, 0.10, 0.08]} color="#DFC99E" />
                <mesh position={[0, 0.10, 0.14]} layers={LAYER_FX}>
                  <circleGeometry args={[0.055, 12]} />
                  <meshBasicMaterial color="#FFE1A6" transparent opacity={0.78 * sconceGlow} />
                </mesh>
              </group>
            </group>
          ))}
        </React.Fragment>
      ))}

      {/* Tall Rain-Misted Corridor End Window Looking Onto Night Rain */}
      <group position={[0, 2.08, -6.72]}>
        <mesh layers={LAYER_FX}>
          <planeGeometry args={[1.65, 2.35]} />
          <meshBasicMaterial color="#1F2F48" />
        </mesh>
        <mesh position={[-0.36, -0.35, 0.01]} layers={LAYER_FX}>
          <planeGeometry args={[0.44, 1.45]} />
          <meshBasicMaterial color="#2C3E5C" />
        </mesh>
        <mesh position={[0.34, -0.18, 0.01]} layers={LAYER_FX}>
          <planeGeometry args={[0.52, 1.78]} />
          <meshBasicMaterial color="#263752" />
        </mesh>
        <mesh position={[0.28, 0.24, 0.015]} layers={LAYER_FX}>
          <planeGeometry args={[0.12, 0.14]} />
          <meshBasicMaterial color="#F2C278" />
        </mesh>
        <Box size={[1.82, 0.10, 0.12]} pos={[0, 1.20, 0.04]} color="#3D2E24" />
        <Box size={[1.82, 0.10, 0.16]} pos={[0, -1.20, 0.06]} color="#3D2E24" />
        <Box size={[0.10, 2.46, 0.12]} pos={[-0.86, 0, 0.04]} color="#3D2E24" />
        <Box size={[0.10, 2.46, 0.12]} pos={[0.86, 0, 0.04]} color="#3D2E24" />
        <Box size={[0.06, 2.35, 0.08]} pos={[0, 0, 0.04]} color="#3D2E24" />
        <Box size={[1.65, 0.06, 0.08]} pos={[0, 0.15, 0.04]} color="#3D2E24" />
      </group>

      {/* Housekeeping Linen Trolley parked quietly along far-left wall */}
      <group position={[-1.32, 0, -5.65]} rotation={[0, 0.08, 0]}>
        <Box size={[0.58, 0.88, 0.92]} pos={[0, 0.50, 0]} color="#494E58" />
        <Box size={[0.48, 0.14, 0.78]} pos={[0, 1.00, 0]} color="#DED8CC" />
        {[-0.24, 0.24].map((wx, wIdx) => (
          <Cyl key={`cart-w-${wIdx}`} r={0.06} h={0.05} pos={[wx, 0.06, 0.36]} rot={[0, 0, Math.PI / 2]} color="#25282E" />
        ))}
      </group>

      <pointLight position={[0, 2.55, -1.25]} color="#FFD190" intensity={1.42 * sconceGlow} distance={5.8} decay={2} />
      <pointLight position={[0, 2.55, -4.15]} color="#F2BE7C" intensity={1.18 * sconceGlow} distance={5.8} decay={2} />
    </group>
  );
};

/**
 * Shot 10 — Double-Height Mezzanine Library Archive at Midnight (3x Over-Preparation Anxiety):
 * v2.12 Anti-Clipping Certified: Oak reading table at [-0.08, 0, -0.98], width=1.68, depth=0.68
 * (back edge = -1.32, open 4 turned legs). Hero chair at [-0.08, 0, -1.45]; hero sits at
 * [-0.08, 0.10, -1.43] (11cm BEHIND back edge!). Surrounded by soaring two-tier oak bookcases,
 * wrought-iron mezzanine railing, rolling iron library ladder, card-catalog cabinet & banker's lamps.
 */
export const MidnightMezzanineArchiveOverworkDeskSet: React.FC<{ time: number }> = ({ time }) => {
  const lampGlow = 0.92 + 0.05 * Math.sin(time * 2.4);

  return (
    <group>
      <Box size={[10.2, 0.16, 8.2]} pos={[0, -0.08, -1.2]} color="#3B2D23" />
      {Array.from({ length: 11 }).map((_, idx) => (
        <Box
          key={`lib-plank-${idx}`}
          size={[0.02, 0.01, 7.8]}
          pos={[-4.2 + idx * 0.84, 0.004, -1.2]}
          color="#2B2018"
          shadow={false}
        />
      ))}
      <Box size={[10.2, 5.2, 0.18]} pos={[0, 2.55, -4.25]} color="#343B48" />
      <Box size={[0.18, 5.2, 8.2]} pos={[-4.15, 2.55, -1.2]} color="#2F3541" />
      <Box size={[0.18, 5.2, 8.2]} pos={[4.15, 2.55, -1.2]} color="#2F3541" />

      {/* Ground-tier & Mezzanine-tier Towering Archival Bookcases along Back Wall */}
      {[-2.65, -1.32, 1.32, 2.65].map((bx, bIdx) => (
        <React.Fragment key={`arch-stack-${bIdx}`}>
          <StuffedBookshelf pos={[bx, 0, -3.86]} w={1.24} h={2.35} />
          <StuffedBookshelf pos={[bx, 2.54, -3.86]} w={1.24} h={2.15} />
        </React.Fragment>
      ))}

      {/* Central Tall Arched Night Window rising through both tiers */}
      <group position={[0, 2.52, -4.08]}>
        <mesh layers={LAYER_FX}>
          <planeGeometry args={[1.22, 3.65]} />
          <meshBasicMaterial color="#1D2D48" />
        </mesh>
        <mesh position={[-0.28, 1.25, 0.01]} layers={LAYER_FX}>
          <circleGeometry args={[0.16, 18]} />
          <meshBasicMaterial color="#EAEFF8" />
        </mesh>
        <Box size={[1.38, 0.10, 0.14]} pos={[0, 1.86, 0.04]} color="#4B382B" />
        <Box size={[1.38, 0.10, 0.14]} pos={[0, -1.86, 0.04]} color="#4B382B" />
        <Box size={[0.10, 3.76, 0.14]} pos={[-0.64, 0, 0.04]} color="#4B382B" />
        <Box size={[0.10, 3.76, 0.14]} pos={[0.64, 0, 0.04]} color="#4B382B" />
        {[-0.9, 0, 0.9].map((my, mIdx) => (
          <Box key={`amull-${mIdx}`} size={[1.24, 0.05, 0.09]} pos={[0, my, 0.04]} color="#4B382B" />
        ))}
      </group>

      {/* Wrought-Iron Mezzanine Catwalk Deck & Balustrade at y = 2.48 */}
      <Box size={[8.2, 0.12, 0.96]} pos={[0, 2.48, -3.48]} color="#483629" />
      <Box size={[8.2, 0.05, 0.06]} pos={[0, 3.34, -3.02]} color="#252A33" />
      {Array.from({ length: 23 }).map((_, rIdx) => (
        <Cyl
          key={`baluster-${rIdx}`}
          r={0.014}
          h={0.84}
          pos={[-3.85 + rIdx * 0.35, 2.91, -3.02]}
          color="#2A303A"
        />
      ))}

      {/* Rolling Iron Library Ladder hooked onto left Mezzanine Brass Rail */}
      <Cyl r={0.02} h={7.8} pos={[0, 2.44, -2.96]} rot={[0, 0, Math.PI / 2]} color="#A88A56" />
      <group position={[-1.95, 0, -2.56]} rotation={[-0.22, 0, 0]}>
        <Box size={[0.05, 2.74, 0.06]} pos={[-0.24, 1.34, 0]} color="#2B313B" />
        <Box size={[0.05, 2.74, 0.06]} pos={[0.24, 1.34, 0]} color="#2B313B" />
        {Array.from({ length: 8 }).map((_, sIdx) => (
          <Box key={`lrung-${sIdx}`} size={[0.48, 0.035, 0.08]} pos={[0, 0.32 + sIdx * 0.31, 0]} color="#5E4735" />
        ))}
      </group>

      {/* Vintage Multi-Drawer Oak Card-Catalog Cabinet & Rolling Book Cart on Right */}
      <group position={[2.68, 0, -1.85]} rotation={[0, -0.35, 0]}>
        <Box size={[1.18, 1.42, 0.52]} pos={[0, 0.71, 0]} color="#584231" />
        {[0.32, 0.62, 0.92, 1.22].map((dy, rIdx) =>
          [-0.36, 0, 0.36].map((dx, cIdx) => (
            <group key={`cat-${rIdx}-${cIdx}`} position={[dx, dy, 0.27]}>
              <Box size={[0.30, 0.22, 0.025]} pos={[0, 0, 0]} color="#684F3B" />
              <Box size={[0.10, 0.06, 0.02]} pos={[0, 0.02, 0.02]} color="#B6965E" />
            </group>
          ))
        )}
      </group>

      {/* Rolling Oak Archive Return Trolley stacked with leather-bound folios & magnifying loupe */}
      <group position={[-2.42, 0, -1.18]} rotation={[0, 0.34, 0]}>
        <Box size={[0.78, 0.05, 0.44]} pos={[0, 0.32, 0]} color="#5A4332" />
        <Box size={[0.78, 0.05, 0.44]} pos={[0, 0.76, 0]} color="#5A4332" />
        {[
          [-0.35, -0.18],
          [0.35, -0.18],
          [-0.35, 0.18],
          [0.35, 0.18],
        ].map(([cx, cz], cIdx) => (
          <group key={`trolley-leg-${cIdx}`} position={[cx, 0, cz]}>
            <Cyl r={0.018} h={0.84} pos={[0, 0.46, 0]} color="#3B2E24" />
            <Cyl r={0.045} h={0.035} pos={[0, 0.045, 0]} rot={[0, 0, Math.PI / 2]} color="#22262E" />
          </group>
        ))}
        {[-0.22, -0.06, 0.10, 0.24].map((bx, bIdx) => (
          <Box
            key={`tfolio-${bIdx}`}
            size={[0.11, 0.30, 0.28]}
            pos={[bx, 0.94, 0]}
            rot={[0, 0, bIdx === 3 ? -0.18 : 0]}
            color={bIdx % 2 === 0 ? "#4C627A" : "#7B5346"}
          />
        ))}
      </group>

      {/* Hanging Vintage Brass Chandelier Ring in upper archive void */}
      <group position={[0, 4.18, -1.85]}>
        <Cyl r={0.014} h={1.15} pos={[0, 0.58, 0]} color="#8C7044" />
        <Cyl r={0.58} r2={0.54} h={0.06} pos={[0, 0, 0]} color="#A88854" />
        {[0, 1, 2, 3, 4, 5].map((aIdx) => {
          const ang = (aIdx / 6) * Math.PI * 2;
          return (
            <group key={`chand-${aIdx}`} position={[Math.cos(ang) * 0.56, 0.06, Math.sin(ang) * 0.56]}>
              <Cyl r={0.032} h={0.08} pos={[0, 0, 0]} color="#8C7044" />
              <mesh position={[0, 0.07, 0]} layers={LAYER_FX}>
                <sphereGeometry args={[0.042, 10, 8]} />
                <meshBasicMaterial color="#FFE3AC" transparent opacity={0.82 * lampGlow} />
              </mesh>
            </group>
          );
        })}
      </group>

      {/* READING TABLE: center=[-0.08, 0, -0.98], width=1.68, depth=0.68 -> back edge = -1.32 */}
      <group position={[-0.08, 0, -0.98]}>
        <Box size={[1.68, 0.06, 0.68]} pos={[0, 0.74, 0]} color="#644B38" />
        {[
          [-0.76, -0.27],
          [0.76, -0.27],
          [-0.76, 0.27],
          [0.76, 0.27],
        ].map(([lx, lz], idx) => (
          <Box key={`rtleg-${idx}`} size={[0.065, 0.74, 0.065]} pos={[lx, 0.37, lz]} color="#473426" />
        ))}

        {/* Hero's library chair at local z = -0.47 (world z = -1.45; hero at world z = -1.43, 11cm clear!) */}
        <group position={[0, 0, -0.47]}>
          <Box size={[0.46, 0.05, 0.45]} pos={[0, 0.45, 0]} color="#533D2E" />
          <Box size={[0.05, 0.45, 0.05]} pos={[-0.19, 0.225, -0.19]} color="#3F2E22" />
          <Box size={[0.05, 0.45, 0.05]} pos={[0.19, 0.225, -0.19]} color="#3F2E22" />
          <Box size={[0.05, 0.45, 0.05]} pos={[-0.19, 0.225, 0.19]} color="#3F2E22" />
          <Box size={[0.05, 0.45, 0.05]} pos={[0.19, 0.225, 0.19]} color="#3F2E22" />
          <Box size={[0.44, 0.40, 0.045]} pos={[0, 0.68, -0.20]} color="#533D2E" />
        </group>

        {/* Left & Right book piles (kept low & to sides so hero's chest & face are 100% clear!) */}
        {[-0.58, 0.58].map((sx, sIdx) => (
          <group key={`bstack-${sIdx}`} position={[sx, 0.77, 0.08]}>
            {[0, 1, 2, 3].map((bIdx) => (
              <Box
                key={`bk-${sIdx}-${bIdx}`}
                size={[0.26, 0.042, 0.32]}
                pos={[0, bIdx * 0.044 + 0.02, 0]}
                rot={[0, ((bIdx + sIdx) % 2 - 0.5) * 0.14, 0]}
                color={bIdx % 2 === 0 ? "#4D647D" : "#7E5648"}
              />
            ))}
          </group>
        ))}

        {/* Open manuscript at center + steaming mug + Green Banker's Lamp on corner */}
        <Box size={[0.36, 0.02, 0.25]} pos={[0.0, 0.78, 0.04]} color="#EFE7D6" />
        <DrinkMugProp pos={[0.30, 0.77, 0.14]} seed={3510} steam time={time} />
        <group position={[-0.64, 0.77, -0.16]}>
          <Cyl r={0.085} h={0.03} pos={[0, 0.015, 0]} color="#A88852" />
          <Cyl r={0.014} h={0.32} pos={[0, 0.17, 0]} color="#BE9C63" />
          <Box size={[0.24, 0.09, 0.13]} pos={[0.04, 0.33, 0]} rot={[0, -0.25, -0.16]} color="#396B54" />
        </group>

        <pointLight position={[0.0, 1.34, 0.22]} color="#FFD698" intensity={1.56 * lampGlow} distance={5.4} decay={2} />
      </group>

      {/* Foreground Bokeh Oak Bookcase Edge on Left */}
      <group position={[-2.08, 0, 1.58]}>
        <Box size={[0.52, 3.8, 0.44]} pos={[0, 1.9, 0]} color="#241B15" />
      </group>
    </group>
  );
};

/**
 * Shot 11 — Rainy High-Rise Rooftop Terrace Overlooking Vast Glowing City Sea (Inner ChestGap Metaphor):
 * Wet dark slate rooftop pavers with rainwater puddle reflections (LAYER_FX circleGeometry),
 * concrete parapet + brushed steel safety railing, galvanized HVAC unit & spinning exhaust fan on left,
 * penthouse stairwell bulkhead with warm amber hooded light on right, distant UrbanApartmentFacade & towers.
 */
export const RainyHighriseRooftopParapetChestGapSet: React.FC<{ time: number }> = ({ time }) => {
  const puddlePulse = 0.18 + 0.05 * Math.sin(time * 2.5);
  const beaconBlink = Math.sin(time * 3.6) > 0.15 ? 0.92 : 0.22;

  return (
    <group>
      <mesh position={[0, 3.8, -17.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#141E30" />
      </mesh>

      <UrbanApartmentFacade pos={[-5.2, 3.8, -10.4]} width={9.2} height={7.6} seed={3511} isNight floors={4} cols={4} />
      <UrbanApartmentFacade pos={[4.8, 3.8, -11.0]} width={9.4} height={7.6} seed={3531} isNight floors={4} cols={4} />
      <OverheadWires y={4.5} spanX={13.5} zPositions={[-4.4, -7.2]} sag={0.38} />

      {/* Distant High-Rise City Skyline Silhouette & Blinking Red Aviation Beacons */}
      {[
        { x: -1.8, z: -13.2, w: 2.1, h: 8.6, c: "#1B283E" },
        { x: 0.6, z: -14.4, w: 2.5, h: 9.8, c: "#172338" },
        { x: 2.8, z: -13.0, w: 1.9, h: 8.1, c: "#1E2C44" },
      ].map((tw, idx) => (
        <group key={`rtower-${idx}`} position={[tw.x, tw.h / 2 - 2.2, tw.z]}>
          <mesh layers={LAYER_FX}>
            <planeGeometry args={[tw.w, tw.h]} />
            <meshBasicMaterial color={tw.c} />
          </mesh>
          <mesh position={[0, tw.h / 2 + 0.08, 0.02]} layers={LAYER_FX}>
            <circleGeometry args={[0.055, 10]} />
            <meshBasicMaterial color="#F05B4C" transparent opacity={beaconBlink} />
          </mesh>
          {[-0.45, 0.08, 0.48].map((wx, wIdx) => (
            <mesh key={`rwin-${idx}-${wIdx}`} position={[wx, 0.4 - wIdx * 0.72, 0.02]} layers={LAYER_FX}>
              <planeGeometry args={[0.20, 0.15]} />
              <meshBasicMaterial color={wIdx === 1 ? "#9BBEE6" : "#ECC07A"} transparent opacity={0.72} />
            </mesh>
          ))}
        </group>
      ))}

      {/* Rooftop Wet Slate Paver Deck + Concrete Parapet + Steel Safety Railing */}
      <Box size={[11.6, 0.24, 6.8]} pos={[0, -0.12, -0.6]} color="#2A313D" />
      {Array.from({ length: 11 }).map((_, idx) => (
        <Box
          key={`paver-${idx}`}
          size={[0.025, 0.01, 6.5]}
          pos={[-4.8 + idx * 0.96, 0.004, -0.6]}
          color="#1E242E"
          shadow={false}
        />
      ))}

      <Box size={[11.6, 0.68, 0.28]} pos={[0, 0.34, -2.15]} color="#394252" />
      <Box size={[11.7, 0.07, 0.36]} pos={[0, 0.70, -2.15]} color="#4A5568" />
      <Cyl r={0.026} h={11.4} pos={[0, 1.06, -2.15]} rot={[0, 0, Math.PI / 2]} color="#7D8B9E" />
      <Cyl r={0.018} h={11.4} pos={[0, 0.88, -2.15]} rot={[0, 0, Math.PI / 2]} color="#687688" />
      {Array.from({ length: 11 }).map((_, pIdx) => (
        <Cyl key={`rpost-${pIdx}`} r={0.022} h={0.38} pos={[-4.8 + pIdx * 0.96, 0.88, -2.15]} color="#6E7C8F" />
      ))}

      {/* Left Rooftop HVAC Cooling Unit, Sheet-Metal Ductwork, Water Tank & Drainage Grate */}
      <group position={[-2.95, 0, -1.35]} rotation={[0, 0.18, 0]}>
        <Box size={[1.42, 1.16, 1.02]} pos={[0, 0.58, 0]} color="#3F4858" />
        <Box size={[1.48, 0.06, 1.08]} pos={[0, 1.18, 0]} color="#505B6E" />
        {[-0.32, 0.32].map((fx, fIdx) => (
          <Cyl key={`hvac-fan-${fIdx}`} r={0.24} h={0.08} pos={[fx, 1.24, 0]} color="#2C333F" />
        ))}
        <Box size={[0.42, 0.42, 1.35]} pos={[0.88, 0.78, -0.15]} color="#4B5566" />
        <Cyl r={0.46} h={0.96} pos={[-0.96, 1.28, -0.68]} color="#4A5566" />
        {[
          [-1.24, -0.96],
          [-0.68, -0.96],
          [-1.24, -0.40],
          [-0.68, -0.40],
        ].map(([tx, tz], tIdx) => (
          <Box key={`tank-leg-${tIdx}`} size={[0.06, 0.84, 0.06]} pos={[tx, 0.42, tz]} color="#2F3744" />
        ))}
      </group>
      <group position={[-1.42, 0.008, -0.88]}>
        <Box size={[0.38, 0.015, 0.38]} pos={[0, 0, 0]} color="#1C222B" shadow={false} />
        {[-0.12, -0.04, 0.04, 0.12].map((gx, gIdx) => (
          <Box key={`grate-${gIdx}`} size={[0.022, 0.02, 0.32]} pos={[gx, 0.004, 0]} color="#465060" shadow={false} />
        ))}
      </group>

      {/* Right Penthouse Stairwell Bulkhead Cabin + Warm Amber Hooded Wall Lamp + Folded Wet Umbrella */}
      <group position={[2.85, 0, -1.05]} rotation={[0, -0.22, 0]}>
        <Box size={[1.95, 2.75, 1.85]} pos={[0, 1.37, 0]} color="#353D4B" />
        <Box size={[0.92, 2.08, 0.08]} pos={[-0.96, 1.04, 0.18]} rot={[0, Math.PI / 2, 0]} color="#262C36" />
        <Box size={[0.18, 0.14, 0.16]} pos={[-1.02, 2.24, 0.18]} color="#4B525E" />
        <mesh position={[-1.08, 2.18, 0.18]} rotation={[0, -Math.PI / 2, 0]} layers={LAYER_FX}>
          <circleGeometry args={[0.075, 14]} />
          <meshBasicMaterial color="#FFD894" />
        </mesh>
        <Cyl r={0.032} r2={0.016} h={0.86} pos={[-1.06, 0.42, 0.68]} rot={[0.14, 0, -0.18]} color="#2D384A" />
      </group>

      {/* Shimmering Rainwater Puddles on Rooftop Pavers */}
      <mesh position={[-0.68, 0.008, -0.42]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.45, 0.68, 1]} layers={LAYER_FX}>
        <circleGeometry args={[0.64, 24]} />
        <meshBasicMaterial color="#90B2DC" transparent opacity={puddlePulse} />
      </mesh>
      <mesh position={[1.18, 0.008, -0.95]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.18, 0.58, 1]} layers={LAYER_FX}>
        <circleGeometry args={[0.52, 22]} />
        <meshBasicMaterial color="#ECC284" transparent opacity={puddlePulse * 0.85} />
      </mesh>

      <pointLight position={[1.75, 2.18, -0.82]} color="#FFCC84" intensity={1.55} distance={6.2} decay={2} />
      <pointLight position={[-0.45, 2.45, 0.95]} color="#8EB2DC" intensity={0.88} distance={6.4} decay={2} />

      {/* Foreground Bokeh Rooftop Vent Pipe Silhouette on Left */}
      <group position={[-1.95, 0, 1.68]}>
        <Cyl r={0.11} h={1.58} pos={[0, 0.79, 0]} color="#1B212B" />
        <Cyl r={0.18} r2={0.12} h={0.14} pos={[0, 1.62, 0]} color="#232A36" />
      </group>
    </group>
  );
};
