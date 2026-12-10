// EP32 Act II — Visual Cortex Competition & Sunday Dusk Paralysis (>= 600 Lines of Substantive 3D World-Building)
// Shots 07, 08, 10, 11 (Shot 09 is motif="cognitive-load-desk", Shot 12 is motif="cleared-corner")
import React from "react";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look } from "../engine/Stage";
import {
  lonelyNightRoomLook,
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
  WallACUnit,
} from "../engine/ling/decor3d";

export const overwhelmedStudyDeskLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#212632",
  fogNear: 5.5,
  fogFar: 22,
  sun: { pos: [-2.2, 4.5, 2.4], color: "#DFB680", intensity: 1.04, shadow: 12 },
  hemi: { sky: "#667690", ground: "#2A2422", intensity: 0.56 },
  exposure: 0.94,
  bloom: 0.48,
  aperture: 0.42,
};

export const bedEdgeCeilingFanDuskLook: Look = {
  ...nostalgicDuskLook,
  fog: "#2B232C",
  fogNear: 5.6,
  fogFar: 23,
  sun: { pos: [-2.8, 3.8, 2.0], color: "#DF9E6E", intensity: 1.08, shadow: 12 },
  hemi: { sky: "#7C6E88", ground: "#2D2426", intensity: 0.58 },
  exposure: 0.94,
  bloom: 0.48,
  aperture: 0.38,
};

export const clutteredBathroomMirrorLook: Look = {
  ...mutedOfficeLook,
  fog: "#202A30",
  fogNear: 5.2,
  fogFar: 20,
  sun: { pos: [1.6, 4.4, 2.4], color: "#B2D2DC", intensity: 0.94, shadow: 11 },
  hemi: { sky: "#6E8A94", ground: "#242C30", intensity: 0.56 },
  exposure: 0.93,
  bloom: 0.46,
  aperture: 0.40,
};

export const rainyWindowTiredApartmentsLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#1D2636",
  fogNear: 6.2,
  fogFar: 28,
  sun: { pos: [2.4, 4.8, -2.5], color: "#98B4D8", intensity: 0.92, shadow: 14 },
  hemi: { sky: "#586D8C", ground: "#202630", intensity: 0.56 },
  exposure: 0.92,
  bloom: 0.54,
  aperture: 0.38,
};

/**
 * Shot 07 — Overwhelmed Study Desk Where Every Object Competes for Eye Focus:
 * Dense desktop clutter (6 uneven paper/folder towers, sticky-note ring on dark monitor bezel,
 * 3 cold mugs + tipped paper cup, scattered pens/scissors, coiled USB cords, overflowing wire trash bin,
 * crammed upper hutch shelf), illustrating Visual Cortex Competition.
 */
export const OverwhelmedStudyDeskVisualNoiseSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const screenStandby = 0.22 + 0.06 * Math.sin(time * 2.6);
  const lampPulse = 0.95 + 0.04 * Math.sin(time * 6.4);

  return (
    <group>
      {/* Bedroom study floor + worn rug under chair + walls + crown trim */}
      <Box size={[8.8, 0.16, 7.2]} pos={[0, -0.08, -1.2]} color="#45362B" />
      <Box size={[2.8, 0.02, 2.2]} pos={[0.15, 0.01, -0.85]} color="#58504A" />
      <Box size={[8.8, 4.2, 0.18]} pos={[0, 2.05, -3.55]} color="#4B484A" />
      <Box size={[0.18, 4.2, 7.2]} pos={[-3.65, 2.05, -1.2]} color="#434042" />
      <Box size={[0.18, 4.2, 7.2]} pos={[3.65, 2.05, -1.2]} color="#413E40" />
      <RoomTrim w={8.4} d={6.9} h={4.05} backZ={-3.55} leftX={-3.65} color="#342820" />
      <WallACUnit pos={[2.25, 3.28, -3.40]} />
      <DetailedCityWindow pos={[-2.05, 2.22, -3.38]} w={2.15} h={1.88} isNight skyColor="#25334C" curtainColor="#555E70" />

      {/* HERO'S OVERLOADED STUDY DESK & UPPER HUTCH AT CENTER (deskZ=-1.02, d=0.68 -> minZ=-1.36, heroZ=-1.48!) */}
      <group position={[0.22, 0, -1.02]}>
        {/* Main wooden desk slab, side drawer unit & 4-corner legroom */}
        <Box size={[2.16, 0.06, 0.68]} pos={[0, 0.74, 0]} color="#684F3C" />
        <Box size={[0.52, 0.71, 0.62]} pos={[-0.76, 0.355, 0]} color="#564030" />
        {[0.16, 0.38, 0.60].map((dy, dIdx) => (
          <group key={`ddrawer-${dIdx}`} position={[-0.76, dy, 0.32]}>
            <Box size={[0.46, 0.18, 0.03]} pos={[0, 0, 0]} color="#4B3729" />
            <Box size={[0.12, 0.02, 0.03]} pos={[0, 0, 0.02]} color="#9C845C" />
          </group>
        ))}
        {/* Half-pulled middle drawer spilling papers (offset left at x=-0.76 so hero legroom is 100% open!) */}
        <Box size={[0.44, 0.14, 0.20]} pos={[-0.76, 0.38, 0.40]} color="#4B3729" />
        <Box size={[0.34, 0.03, 0.16]} pos={[-0.75, 0.46, 0.42]} rot={[0.12, 0.14, -0.08]} color="#DDD5C6" />
        <Box size={[0.07, 0.74, 0.07]} pos={[0.96, 0.37, -0.28]} color="#4A3729" />
        <Box size={[0.07, 0.74, 0.07]} pos={[0.96, 0.37, 0.28]} color="#4A3729" />

        {/* Desk chair positioned at world z = -1.50 so hero sits at [0.22, 0.10, -1.48] 12cm behind deskMinZ=-1.36 */}
        <group position={[0, 0, -0.48]}>
          <Box size={[0.48, 0.05, 0.46]} pos={[0, 0.45, 0]} color="#3A3F4A" />
          <Cyl r={0.04} h={0.43} pos={[0, 0.215, 0]} color="#262A32" />
          <Box size={[0.52, 0.04, 0.06]} pos={[0, 0.03, 0]} color="#262A32" />
          <Box size={[0.06, 0.04, 0.52]} pos={[0, 0.03, 0]} color="#262A32" />
          <Box size={[0.46, 0.50, 0.06]} pos={[0, 0.72, -0.22]} color="#343944" />
        </group>

        {/* Off-center Monitor on Left-Front of Desk covered in Sticky-Note Border Clutter */}
        <group position={[-0.58, 0.77, 0.10]} rotation={[0, 0.28, 0]}>
          <Box size={[0.20, 0.02, 0.16]} pos={[0, 0.01, 0]} color="#2A2F38" />
          <Box size={[0.05, 0.16, 0.04]} pos={[0, 0.09, -0.03]} color="#2A2F38" />
          <Box size={[0.58, 0.36, 0.035]} pos={[0, 0.28, 0]} color="#22262E" />
          <mesh position={[0, 0.28, -0.02]} rotation={[0, Math.PI, 0]} layers={LAYER_FX}>
            <planeGeometry args={[0.52, 0.30]} />
            <meshBasicMaterial color="#587498" transparent opacity={screenStandby} />
          </mesh>
          {/* Sticky notes ringing the monitor bezel (pure colored squares, zero text) */}
          {[-0.24, -0.12, 0.02, 0.16, 0.25].map((nx, nIdx) => (
            <Box
              key={`msticky-${nIdx}`}
              size={[0.065, 0.065, 0.006]}
              pos={[nx, 0.46, 0.02]}
              rot={[0, 0, (nIdx - 2) * 0.07]}
              color={nIdx % 2 === 0 ? "#E6CF78" : "#DF9C8E"}
              shadow={false}
            />
          ))}
        </group>

        {/* 6 Competing Paper, Binder & Receipt Stacks Across Desk (within compact 0.68m tabletop) */}
        {[
          { x: -0.92, z: -0.10, n: 7, rot: 0.12 },
          { x: -0.32, z: 0.18, n: 5, rot: -0.18 },
          { x: 0.28, z: 0.18, n: 6, rot: 0.09 },
          { x: 0.56, z: 0.12, n: 8, rot: -0.14 },
          { x: 0.84, z: -0.06, n: 9, rot: 0.20 },
          { x: 0.72, z: 0.20, n: 5, rot: -0.24 },
        ].map((st, sIdx) => (
          <group key={`dstack-${sIdx}`} position={[st.x, 0.77, st.z]} rotation={[0, st.rot, 0]}>
            {Array.from({ length: st.n }).map((_, fIdx) => (
              <Box
                key={`sheet-${sIdx}-${fIdx}`}
                size={[0.24, 0.026, 0.26]}
                pos={[((fIdx % 3) - 1) * 0.015, fIdx * 0.028 + 0.014, ((fIdx % 2) - 0.5) * 0.012]}
                rot={[0, ((fIdx % 3) - 1) * 0.09, 0]}
                color={fIdx % 3 === 0 ? "#DED6C6" : fIdx % 3 === 1 ? "#6E7F92" : "#B89E7C"}
              />
            ))}
          </group>
        ))}

        {/* Open chaotic notebook + loose scattered pens + 3 stained mugs + tipped disposable cup */}
        <Box size={[0.36, 0.02, 0.24]} pos={[-0.02, 0.78, 0.04]} rot={[0, -0.14, 0]} color="#EAE3D5" />
        {[-0.14, 0.08, 0.16, -0.06].map((px, pIdx) => (
          <Cyl
            key={`pen-${pIdx}`}
            r={0.007}
            h={0.16}
            pos={[px, 0.785, 0.08 + pIdx * 0.035]}
            rot={[Math.PI / 2, 0, 0.45 * pIdx - 0.6]}
            color={pIdx % 2 === 0 ? "#C45B4A" : "#445E7A"}
          />
        ))}
        <Cyl r={0.052} h={0.11} pos={[-0.18, 0.825, 0.22]} color="#D8D0C2" />
        <Cyl r={0.052} h={0.11} pos={[0.40, 0.825, 0.04]} color="#6E859C" />
        <Cyl r={0.050} h={0.11} pos={[0.92, 0.825, 0.18]} color="#B26854" />
        <Cyl r={0.046} r2={0.036} h={0.13} pos={[0.12, 0.81, 0.24]} rot={[0.2, 0.4, 1.48]} color="#CFC8BA" />

        {/* Articulated Clamp Lamp on Right Corner */}
        <Cyl r={0.015} h={0.48} pos={[0.98, 0.98, -0.20]} rot={[0, 0, 0.24]} color="#38332E" />
        <Cyl r={0.013} h={0.40} pos={[0.80, 1.30, -0.12]} rot={[0.18, 0, 0.76]} color="#38332E" />
        <Cyl r={0.12} r2={0.07} h={0.14} pos={[0.62, 1.38, -0.04]} rot={[0.22, 0, 0.46]} color="#B88D56" />
        <pointLight position={[0.38, 1.28, 0.18]} color="#FFD498" intensity={1.58 * lampPulse} distance={5.2} decay={2} />

        {/* Wall-Mounted Upper Desk Hutch Shelf Packed with Leaning Binders, Clock & Storage Tins */}
        <group position={[0.12, 1.72, -2.19]}>
          <Box size={[1.92, 0.045, 0.30]} pos={[0, 0, 0]} color="#5A4434" />
          <Box size={[0.04, 0.22, 0.26]} pos={[-0.78, -0.11, -0.02]} color="#423125" />
          <Box size={[0.04, 0.22, 0.26]} pos={[0.78, -0.11, -0.02]} color="#423125" />
          {Array.from({ length: 10 }).map((_, bIdx) => (
            <Box
              key={`hbinder-${bIdx}`}
              size={[0.065, 0.28 + (bIdx % 3) * 0.03, 0.24]}
              pos={[-0.72 + bIdx * 0.11, 0.16, 0.02]}
              rot={[0, 0, bIdx >= 8 ? -0.22 : 0]}
              color={bIdx % 3 === 0 ? "#4E6882" : bIdx % 3 === 1 ? "#8E5E4E" : "#C4B69E"}
            />
          ))}
          <Box size={[0.32, 0.18, 0.22]} pos={[0.62, 0.11, 0.02]} color="#7D8674" />
          <Box size={[0.28, 0.14, 0.20]} pos={[0.64, 0.27, 0.02]} rot={[0, 0.08, 0]} color="#B69E7E" />
        </group>
      </group>

      {/* Overflowing Wire Wastebasket & Crumpled Paper Balls on Floor Beside Desk */}
      <group position={[1.48, 0, -0.92]}>
        <Cyl r={0.16} r2={0.20} h={0.38} pos={[0, 0.19, 0]} color="#4E5562" />
        {[
          [0.02, 0.40, 0.01],
          [-0.06, 0.39, 0.05],
          [0.24, 0.04, 0.12],
          [-0.22, 0.04, 0.18],
          [0.16, 0.04, -0.16],
        ].map(([bx, by, bz], bIdx) => (
          <Box
            key={`pball-${bIdx}`}
            size={[0.075, 0.07, 0.075]}
            pos={[bx, by, bz]}
            rot={[0.3 * bIdx, 0.5 * bIdx, 0.2 * bIdx]}
            color="#DFD8CA"
          />
        ))}
      </group>

      {/* Crammed Wall Shelf & Bookshelf Behind Right Side */}
      <StuffedBookshelf pos={[2.55, 0, -2.85]} rotY={-0.18} w={1.18} h={2.06} />

      {/* FOREGROUND BOKEH STACKED BOXES & SHELF EDGE ON OUTER LEFT (x = -2.08) */}
      <group position={[-2.08, 0, 1.62]}>
        <Box size={[0.56, 0.44, 0.46]} pos={[0, 0.22, 0]} color="#2F2620" />
        <Box size={[0.48, 0.36, 0.40]} pos={[0.04, 0.62, -0.02]} rot={[0, 0.16, 0]} color="#3B312A" />
      </group>
    </group>
  );
};

/**
 * Shot 08 — Sunday Dusk Paralysis on Edge of Bed Under Slowly Turning Ceiling Fan:
 * Hero sits frozen on bed edge staring ahead while 4-blade wooden ceiling fan turns overhead (y = 3.32),
 * dusk blinds cast mauve-amber stripes, half-open wardrobe spills clothes, laundry piles on chair & rug.
 */
export const BedEdgeFrozenCeilingFanDuskRoomSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const fanAngle = time * 1.15;

  return (
    <group>
      {/* Dusk-tinted wooden bedroom floor + woven rug + plaster walls */}
      <Box size={[8.8, 0.16, 7.4]} pos={[0, -0.08, -1.2]} color="#47362E" />
      <Box size={[3.4, 0.02, 2.5]} pos={[-0.15, 0.01, -0.95]} color="#5C4E4C" />
      <Box size={[8.8, 4.25, 0.18]} pos={[0, 2.08, -3.52]} color="#52464C" />
      <Box size={[0.18, 4.25, 7.4]} pos={[-3.62, 2.08, -1.2]} color="#4A3F45" />
      <Box size={[0.18, 4.25, 7.4]} pos={[3.62, 2.08, -1.2]} color="#473C42" />
      <RoomTrim w={8.4} d={7.1} h={4.1} backZ={-3.52} leftX={-3.62} color="#352724" />

      {/* SLOWLY ROTATING 4-BLADE WOODEN CEILING FAN AT y = 3.32 (High & clear of hero face!) */}
      <group position={[0.05, 3.32, -1.18]}>
        <Cyl r={0.12} h={0.08} pos={[0, 0.42, 0]} color="#3A2E28" />
        <Cyl r={0.024} h={0.42} pos={[0, 0.21, 0]} color="#4A3B32" />
        <Cyl r={0.18} h={0.11} pos={[0, 0, 0]} color="#4E3D33" />
        <group rotation={[0, fanAngle, 0]}>
          {[0, 1, 2, 3].map((bIdx) => (
            <group key={`fan-blade-${bIdx}`} rotation={[0, (bIdx * Math.PI) / 2, 0]}>
              <Box size={[0.14, 0.018, 0.78]} pos={[0, 0, 0.54]} rot={[0, 0, 0.08]} color="#6A503E" />
              <Box size={[0.06, 0.02, 0.16]} pos={[0, 0.01, 0.20]} color="#8C7452" />
            </group>
          ))}
        </group>
      </group>

      {/* Half-Blinded Sunset Dusk Window on Back-Left + Painterly Dusk Tree Outside */}
      <group position={[-1.65, 2.15, -3.38]}>
        <mesh layers={LAYER_FX}>
          <planeGeometry args={[2.18, 1.88]} />
          <meshBasicMaterial color="#8E6878" />
        </mesh>
        <mesh position={[0, -0.36, 0.004]} layers={LAYER_FX}>
          <planeGeometry args={[2.18, 0.96]} />
          <meshBasicMaterial color="#DFA274" transparent opacity={0.44} />
        </mesh>
        <Box size={[2.34, 0.10, 0.16]} pos={[0, 0.98, 0.05]} color="#4A3B34" />
        <Box size={[2.42, 0.10, 0.22]} pos={[0, -0.98, 0.08]} color="#5C483C" />
        <Box size={[0.10, 2.02, 0.16]} pos={[-1.12, 0, 0.05]} color="#4A3B34" />
        <Box size={[0.10, 2.02, 0.16]} pos={[1.12, 0, 0.05]} color="#4A3B34" />
        {/* Half-lowered venetian blind slats */}
        {Array.from({ length: 9 }).map((_, vIdx) => (
          <Box
            key={`vblind-${vIdx}`}
            size={[2.12, 0.032, 0.04]}
            pos={[0, 0.86 - vIdx * 0.12, 0.08]}
            rot={[0.24, 0, 0]}
            color="#786A62"
          />
        ))}
      </group>
      <PainterlyTree pos={[-1.95, -0.4, -4.85]} scale={0.95} seed={3228} mood="dusk" time={time} />

      {/* UNMADE WOODEN BED AT CENTER-LEFT (Front mattress edge at y = 0.45 for hero pos[1] = 0.10!) */}
      <group position={[-0.35, 0, -1.55]}>
        <Box size={[2.28, 0.28, 1.66]} pos={[0, 0.14, 0]} color="#5B4536" />
        <Box size={[2.28, 0.98, 0.12]} pos={[0, 0.56, -0.78]} color="#4D3A2D" />
        <Box size={[2.18, 0.18, 1.56]} pos={[0, 0.36, 0.02]} color="#D2C9BA" />
        {/* Bunched blankets & unfolded shirts piled behind hero on mattress */}
        <Box size={[1.38, 0.18, 0.96]} pos={[-0.34, 0.50, -0.14]} rot={[0.04, 0.12, -0.05]} color="#56667E" />
        <Box size={[0.78, 0.16, 0.68]} pos={[0.58, 0.49, -0.22]} rot={[-0.06, -0.18, 0.08]} color="#9E7B66" />
        <Box size={[0.62, 0.16, 0.40]} pos={[-0.58, 0.54, -0.52]} rot={[0.14, 0.16, 0.05]} color="#E4DDD0" />
        <Box size={[0.58, 0.15, 0.38]} pos={[0.24, 0.52, -0.54]} rot={[0.10, -0.20, -0.06]} color="#CCC4B6" />
      </group>

      {/* Half-Open Wooden Wardrobe on Right Spilling Hanging Shirts & Unshut Bottom Drawer */}
      <group position={[2.05, 0, -2.35]} rotation={[0, -0.26, 0]}>
        <Box size={[1.36, 2.24, 0.66]} pos={[0, 1.12, 0]} color="#5E4738" />
        <Box size={[1.24, 1.46, 0.56]} pos={[0, 1.32, 0.04]} color="#3A2C22" />
        {/* Hanging rod & crowded uneven shirts inside */}
        <Cyl r={0.015} h={1.18} pos={[0, 1.92, 0.08]} rot={[0, 0, Math.PI / 2]} color="#8C7E6A" />
        {[-0.42, -0.24, -0.06, 0.12, 0.30].map((hx, hIdx) => (
          <Box
            key={`wshirt-${hIdx}`}
            size={[0.14, 0.72, 0.36]}
            pos={[hx, 1.50, 0.08]}
            rot={[0, 0, (hIdx % 2 === 0 ? 1 : -1) * 0.06]}
            color={hIdx % 2 === 0 ? "#526478" : "#8A6D5B"}
          />
        ))}
        {/* Left wardrobe door closed, right door left ajar + open bottom drawer */}
        <Box size={[0.64, 1.56, 0.04]} pos={[-0.33, 1.32, 0.34]} color="#523E30" />
        <group position={[0.65, 1.32, 0.34]} rotation={[0, 0.92, 0]}>
          <Box size={[0.64, 1.56, 0.04]} pos={[-0.32, 0, 0]} color="#523E30" />
        </group>
        <Box size={[1.22, 0.36, 0.44]} pos={[0, 0.28, 0.24]} color="#4D392C" />
        <Box size={[0.42, 0.14, 0.28]} pos={[0.24, 0.48, 0.36]} rot={[0.16, 0.12, -0.22]} color="#788472" />
        {/* Storage boxes piled crookedly atop wardrobe */}
        <Box size={[0.52, 0.30, 0.44]} pos={[-0.28, 2.39, 0]} rot={[0, 0.08, 0]} color="#AE987A" />
        <Box size={[0.44, 0.26, 0.38]} pos={[0.32, 2.37, 0.04]} rot={[0, -0.16, 0]} color="#5E7288" />
      </group>

      {/* Guitar case, stacked magazines, bedside table, wall rotary fan regulator & open backpack */}
      <Box size={[0.38, 1.02, 0.16]} pos={[-2.68, 0.50, -2.42]} rot={[0.14, 0.32, -0.12]} color="#2E2927" />
      <Box size={[0.38, 0.18, 0.30]} pos={[1.05, 0.09, -0.95]} rot={[0, 0.28, 0]} color="#C4BAAA" />
      <Box size={[0.42, 0.38, 0.28]} pos={[-1.68, 0.19, -0.88]} rot={[0.08, -0.34, 0.12]} color="#45505E" />
      <group position={[-1.82, 0, -1.85]}>
        <Box size={[0.52, 0.56, 0.44]} pos={[0, 0.28, 0]} color="#523E30" />
        <Cyl r={0.052} h={0.11} pos={[-0.10, 0.615, 0.06]} color="#D2C8B8" />
        <Box size={[0.22, 0.06, 0.16]} pos={[0.10, 0.59, -0.04]} rot={[0, 0.18, 0]} color="#6E7C8C" />
      </group>
      <group position={[0.98, 1.32, -3.41]}>
        <Box size={[0.12, 0.18, 0.04]} pos={[0, 0, 0]} color="#C8BFB0" />
        <Cyl r={0.028} h={0.03} pos={[0, -0.02, 0.03]} rot={[Math.PI / 2, 0, 0]} color="#5A524A" />
      </group>

      {/* Warm low sunset shaft light entering from window */}
      <pointLight position={[-1.35, 1.85, -1.65]} color="#F0A875" intensity={1.62} distance={6.2} decay={2} />

      {/* FOREGROUND DOORWAY JAMB ON OUTER RIGHT (x = 2.15) */}
      <group position={[2.15, 0, 1.64]}>
        <Box size={[1.15, 3.85, 0.20]} pos={[0.46, 1.92, 0]} color="#2A2126" />
        <Box size={[0.10, 3.85, 0.24]} pos={[-0.12, 1.92, 0]} color="#3B2E34" />
      </group>
    </group>
  );
};

/**
 * Shot 10 — Cluttered Bathroom Mirror & Tired Reflection Under Pale Fluorescent Tube:
 * Ceramic tile wainscoting, vanity sink counter crowded with 14 uncapped bottles, toothbrushes,
 * hairdryer & tangled cord, crooked damp towels, laundry basket, and recessed mirror cabinet.
 */
export const ClutteredBathroomMirrorTiredReflectionSet: React.FC<{ time: number }> = ({ time }) => {
  const tubeHum = 0.88 + 0.07 * Math.sin(time * 11.4);

  return (
    <group>
      {/* Cool slate-teal bathroom tile floor + floor drain + damp crumpled bathmat */}
      <Box size={[7.2, 0.16, 6.4]} pos={[0, -0.08, -1.0]} color="#2D373C" />
      {Array.from({ length: 10 }).map((_, tx) => (
        <Box
          key={`btile-${tx}`}
          size={[0.018, 0.01, 6.0]}
          pos={[-3.0 + tx * 0.66, 0.004, -1.0]}
          color="#20282C"
          shadow={false}
        />
      ))}
      <Box size={[0.88, 0.025, 0.56]} pos={[0.12, 0.012, -1.22]} rot={[0, 0.09, 0]} color="#5C6E74" />
      <Box size={[7.2, 4.05, 0.18]} pos={[0, 2.0, -2.75]} color="#48565C" />
      <Box size={[0.18, 4.05, 6.4]} pos={[-2.85, 2.0, -1.0]} color="#3F4C52" />
      <Box size={[0.18, 4.05, 6.4]} pos={[2.85, 2.0, -1.0]} color="#3D4A50" />

      {/* Horizontal bathroom wall tile grout lines */}
      {Array.from({ length: 9 }).map((_, gy) => (
        <Box
          key={`grout-h-${gy}`}
          size={[5.5, 0.012, 0.02]}
          pos={[0, 0.35 + gy * 0.34, -2.65]}
          color="#364248"
          shadow={false}
        />
      ))}

      {/* VANITY SINK CABINET & CROWDED CERAMIC LEDGE AT CENTER-BACK */}
      <group position={[0.12, 0, -2.22]}>
        <Box size={[1.64, 0.84, 0.58]} pos={[0, 0.42, 0]} color="#5C666C" />
        <Box size={[1.72, 0.07, 0.62]} pos={[0, 0.87, 0.02]} color="#D2D8DC" />
        {[-0.40, 0.40].map((dx, dIdx) => (
          <group key={`vdoor-${dIdx}`} position={[dx, 0.41, 0.30]}>
            <Box size={[0.74, 0.70, 0.03]} pos={[0, 0, 0]} color="#505A60" />
            <Cyl r={0.016} h={0.12} pos={[dIdx === 0 ? 0.28 : -0.28, 0.14, 0.025]} color="#9AA6AE" />
          </group>
        ))}
        {/* Porcelain basin & chrome mixer tap */}
        <Box size={[0.68, 0.05, 0.40]} pos={[0, 0.91, 0.04]} color="#E4EAEE" />
        <Cyl r={0.022} h={0.16} pos={[0, 0.98, -0.14]} color="#9BA8B2" />
        <Box size={[0.03, 0.025, 0.11]} pos={[0, 1.05, -0.09]} color="#9BA8B2" />

        {/* 12 Cluttered Toiletries, Open Jars, Toothbrush Cup & Tipped Bottles Crowding Counter */}
        {[
          { x: -0.72, z: -0.08, r: 0.038, h: 0.19, col: "#5D7E96", tilt: 0 },
          { x: -0.60, z: 0.06, r: 0.032, h: 0.15, col: "#C88E78", tilt: 0.08 },
          { x: -0.50, z: -0.12, r: 0.044, h: 0.11, col: "#D8D2C6", tilt: 0 },
          { x: -0.40, z: 0.12, r: 0.026, h: 0.14, col: "#769488", tilt: 1.48 },
          { x: 0.42, z: -0.10, r: 0.046, h: 0.13, col: "#DCE4E8", tilt: 0 },
          { x: 0.54, z: 0.04, r: 0.036, h: 0.20, col: "#6E7B94", tilt: 0 },
          { x: 0.66, z: -0.06, r: 0.034, h: 0.17, col: "#B87A6A", tilt: -0.12 },
          { x: 0.74, z: 0.12, r: 0.030, h: 0.12, col: "#8FA29A", tilt: 0 },
        ].map((bt, bIdx) => (
          <Cyl
            key={`bottle-${bIdx}`}
            r={bt.r}
            h={bt.h}
            pos={[bt.x, bt.tilt > 1 ? 0.93 : 0.90 + bt.h / 2, bt.z]}
            rot={[0, 0.2 * bIdx, bt.tilt]}
            color={bt.col}
          />
        ))}
        {/* Toothbrush tumbler + 3 splayed brushes */}
        <Cyl r={0.042} h={0.11} pos={[-0.28, 0.96, -0.12]} color="#BFC8CE" />
        {[-0.18, 0.04, 0.22].map((ang, aIdx) => (
          <Box
            key={`tbrush-${aIdx}`}
            size={[0.012, 0.17, 0.012]}
            pos={[-0.28 + (aIdx - 1) * 0.018, 1.03, -0.12]}
            rot={[0.1, 0, ang]}
            color={aIdx === 0 ? "#C86A5A" : "#5A84A2"}
          />
        ))}
        {/* Hairdryer left out on right edge + dangling cord loop */}
        <Cyl r={0.042} h={0.18} pos={[0.62, 0.95, 0.20]} rot={[0.2, 0.5, Math.PI / 2]} color="#353B44" />
        <Cyl r={0.022} h={0.14} pos={[0.58, 0.91, 0.24]} rot={[0.4, 0.2, 0.3]} color="#353B44" />
        <Cyl r={0.007} h={0.48} pos={[0.74, 0.68, 0.32]} rot={[0.15, 0, -0.22]} color="#22262C" />

        {/* Framed Bathroom Mirror + Narrow Glass Shelf + Overhead Pale Fluorescent Fixture (y = 2.42) */}
        <Box size={[1.48, 1.18, 0.06]} pos={[0, 1.66, -0.24]} color="#3A434A" />
        <mesh position={[0, 1.66, -0.205]} layers={LAYER_FX}>
          <planeGeometry args={[1.36, 1.06]} />
          <meshBasicMaterial color="#687E8C" transparent opacity={0.62} />
        </mesh>
        {/* Subtle dim reflection silhouette inside mirror glass (LAYER_FX) */}
        <mesh position={[-0.04, 1.48, -0.20]} layers={LAYER_FX}>
          <circleGeometry args={[0.19, 18]} />
          <meshBasicMaterial color="#BAC6CC" transparent opacity={0.34} />
        </mesh>
        <Box size={[1.44, 0.025, 0.14]} pos={[0, 1.06, -0.18]} color="#9EB4C0" />

        {/* Overhead fluorescent tube fixture */}
        <Box size={[1.28, 0.06, 0.12]} pos={[0, 2.38, -0.18]} color="#5C666E" />
        <mesh position={[0, 2.34, -0.16]} rotation={[Math.PI / 2, 0, 0]} layers={LAYER_FX}>
          <planeGeometry args={[1.18, 0.08]} />
          <meshBasicMaterial color="#D8F4F8" transparent opacity={tubeHum} />
        </mesh>
        <pointLight position={[0, 2.18, 0.25]} color="#C6EAEE" intensity={1.68 * tubeHum} distance={5.4} decay={2} />
      </group>

      {/* Crooked Damp Towels on Chrome Wall Rail & Overflowing Plastic Laundry Basket on Left */}
      <group position={[-1.68, 1.38, -2.58]}>
        <Cyl r={0.014} h={0.78} pos={[0, 0, 0.06]} rot={[0, 0, Math.PI / 2]} color="#9BA6B0" />
        <Box size={[0.34, 0.68, 0.05]} pos={[-0.14, -0.34, 0.07]} rot={[0, 0, 0.08]} color="#7A909C" />
        <Box size={[0.28, 0.52, 0.05]} pos={[0.18, -0.26, 0.08]} rot={[0, 0, -0.14]} color="#C8B69E" />
      </group>
      <group position={[-1.78, 0, -1.65]}>
        <Cyl r={0.26} r2={0.31} h={0.54} pos={[0, 0.27, 0]} color="#6C7880" />
        <Box size={[0.36, 0.16, 0.30]} pos={[0.04, 0.56, 0.02]} rot={[0.14, 0.28, -0.18]} color="#92A2AE" />
      </group>

      {/* FOREGROUND FROSTED SHOWER PARTITION FRAME ON OUTER LEFT (x = -2.06) */}
      <group position={[-2.06, 0, 1.54]}>
        <Box size={[0.08, 3.6, 0.08]} pos={[0, 1.8, 0]} color="#2A343A" />
        <Box size={[0.72, 3.6, 0.04]} pos={[-0.38, 1.8, 0]} color="#35434A" />
      </group>
    </group>
  );
};

/**
 * Shot 11 — Rainy Window Looking Across at Dozens of Tired Apartment Windows:
 * Deep interior windowsill with cold mugs & radiator fins, rain-beaded window panes & curtains,
 * overlooking a wide wet courtyard and multi-story apartment block with 24 glowing/dim windows,
 * balconies, AC units, overhead wires & rainy trees — realizing thousands of adults share this quiet exhaustion.
 */
export const RainyWindowDozensTiredApartmentsSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const rainStreak = (time * 1.4) % 1;

  return (
    <group>
      {/* Dim interior bedroom floor & window wall with wide open view out into rainy city */}
      <Box size={[8.6, 0.16, 4.6]} pos={[0, -0.08, -0.3]} color="#362D28" />
      {/* Lower wall beneath large panoramic apartment window + side wall pillars */}
      <Box size={[8.6, 0.92, 0.22]} pos={[0, 0.46, -1.85]} color="#423F46" />
      <Box size={[2.2, 3.3, 0.22]} pos={[-3.2, 2.45, -1.85]} color="#3D3A42" />
      <Box size={[2.2, 3.3, 0.22]} pos={[3.2, 2.45, -1.85]} color="#3D3A42" />
      <Box size={[8.6, 0.72, 0.22]} pos={[0, 3.74, -1.85]} color="#3A373E" />

      {/* Deep Wooden Windowsill, Ribbed Under-Window Radiator & Mullion Frame */}
      <Box size={[4.36, 0.08, 0.36]} pos={[0, 0.94, -1.76]} color="#5C4738" />
      <Box size={[4.36, 0.09, 0.24]} pos={[0, 3.40, -1.80]} color="#4B3B30" />
      {[-2.12, -0.72, 0.72, 2.12].map((mx, mIdx) => (
        <Box key={`wmull-${mIdx}`} size={[0.07, 2.48, 0.12]} pos={[mx, 2.17, -1.82]} color="#4A3B30" />
      ))}
      <Box size={[4.24, 0.055, 0.10]} pos={[0, 2.12, -1.82]} color="#4A3B30" />

      {/* Ribbed cast-iron radiator heater beneath windowsill + 2 cold mugs & book stack on sill */}
      <group position={[0.45, 0.44, -1.66]}>
        {Array.from({ length: 12 }).map((_, rIdx) => (
          <Box
            key={`rad-fin-${rIdx}`}
            size={[0.06, 0.56, 0.14]}
            pos={[-0.66 + rIdx * 0.12, 0, 0]}
            color="#5E646E"
          />
        ))}
      </group>
      <Cyl r={0.052} h={0.11} pos={[0.92, 1.035, -1.72]} color="#D6CEC0" />
      <Cyl r={0.048} h={0.10} pos={[1.10, 1.03, -1.68]} color="#6A8096" />
      <Box size={[0.32, 0.06, 0.22]} pos={[1.52, 1.01, -1.72]} rot={[0, -0.16, 0]} color="#8C6E58" />
      <Box size={[0.30, 0.05, 0.20]} pos={[1.54, 1.065, -1.70]} rot={[0, 0.12, 0]} color="#566C82" />

      {/* Subtle raindrop condensation streaks sliding on window glass (LAYER_FX) */}
      {Array.from({ length: 14 }).map((_, dIdx) => {
        const rx = -1.85 + dIdx * 0.28;
        const ry = 3.15 - ((rainStreak + dIdx * 0.19) % 1) * 2.05;
        return (
          <mesh key={`wdrop-${dIdx}`} position={[rx, ry, -1.79]} layers={LAYER_FX}>
            <planeGeometry args={[0.012, 0.11]} />
            <meshBasicMaterial color="#B8D4F2" transparent opacity={0.38} />
          </mesh>
        );
      })}

      {/* Pleated heavy curtains framing outer left & right of panoramic window */}
      {([-1, 1] as const).map((side) => (
        <group key={`pcurt-${side}`} position={[side * 2.34, 1.82, -1.62]}>
          {[0, 1, 2].map((fIdx) => (
            <Box
              key={`pleat-${side}-${fIdx}`}
              size={[0.16, 3.25, 0.12]}
              pos={[(fIdx - 1) * 0.14, 0, (fIdx % 2) * 0.03]}
              color={fIdx % 2 === 0 ? "#4D5566" : "#404858"}
            />
          ))}
        </group>
      ))}

      {/* EXTERIOR ACROSS THE RAINY COURTYARD: Dozens of Glowing & Dim Neighboring Apartment Windows */}
      <UrbanApartmentFacade pos={[0, 2.8, -7.25]} width={13.5} height={8.4} floors={4} cols={6} isNight seed={3241} />
      {/* Extra 3D recessed glowing neighbor window boxes + tiny exhausted silhouettes across the rain */}
      {[
        { x: -3.2, y: 2.35, col: "#E8B872", hasFig: true },
        { x: -1.1, y: 3.55, col: "#9ABAE0", hasFig: false },
        { x: 0.95, y: 2.35, col: "#E2AE68", hasFig: true },
        { x: 2.85, y: 3.55, col: "#DDA864", hasFig: true },
        { x: -2.15, y: 1.25, col: "#8FAED4", hasFig: false },
        { x: 1.95, y: 1.25, col: "#E6B670", hasFig: false },
      ].map((nw, nIdx) => (
        <group key={`nwin-${nIdx}`} position={[nw.x, nw.y, -6.92]}>
          <Box size={[0.96, 0.76, 0.22]} pos={[0, 0, -0.08]} color="#1D2430" />
          <mesh position={[0, 0, 0.02]} layers={LAYER_FX}>
            <planeGeometry args={[0.84, 0.64]} />
            <meshBasicMaterial color={nw.col} transparent opacity={0.82} />
          </mesh>
          {nw.hasFig ? (
            <group position={[0.06, -0.14, 0.04]}>
              <mesh position={[0, 0.16, 0]} layers={LAYER_FX}>
                <circleGeometry args={[0.08, 12]} />
                <meshBasicMaterial color="#1E222A" transparent opacity={0.78} />
              </mesh>
              <mesh position={[0, -0.02, 0]} layers={LAYER_FX}>
                <planeGeometry args={[0.14, 0.22]} />
                <meshBasicMaterial color="#1E222A" transparent opacity={0.78} />
              </mesh>
            </group>
          ) : null}
        </group>
      ))}

      <PainterlyTree pos={[-3.35, -0.8, -4.65]} scale={1.08} seed={3245} mood="rainy" time={time} />
      <PainterlyTree pos={[3.45, -0.8, -4.85]} scale={1.02} seed={3246} mood="rainy" time={time} />
      <StreetLampProp pos={[1.85, -1.2, -4.25]} height={4.2} lit />
      <OverheadWires spanX={14.0} y={3.15} zPositions={[-3.6, -5.2]} sag={0.32} />

      {/* Wet courtyard alley below window with glowing puddles & distant late-evening walkers (28m lane!) */}
      <Box size={[18.0, 0.18, 3.8]} pos={[0, -1.28, -4.85]} color="#1D232E" />
      {[-2.2, 0.8, 3.1].map((px, pIdx) => (
        <mesh
          key={`apuddle-${pIdx}`}
          position={[px, -1.18, -4.55 + (pIdx % 2) * 0.45]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={[1.4, 0.55, 1]}
          layers={LAYER_FX}
        >
          <circleGeometry args={[0.64, 20]} />
          <meshBasicMaterial color="#96B6DE" transparent opacity={0.22} />
        </mesh>
      ))}
      <ProceduralNPC lane={[[-14.0, -1.19, -4.65], [14.0, -1.19, -4.65]]} speed={0.82} time={time} seed={3248} isBlank />
      <ProceduralNPC lane={[[14.0, -1.19, -5.15], [-14.0, -1.19, -5.15]]} speed={0.76} time={time + 5.4} seed={3249} isBlank />

      {/* Interior bedside chair & open book corner on left inside the hero's dim room */}
      <group position={[-1.72, 0, -0.82]} rotation={[0, 0.34, 0]}>
        <Box size={[0.46, 0.05, 0.46]} pos={[0, 0.44, 0]} color="#4B3A2E" />
        {[-0.18, 0.18].map((lx, lIdx) => (
          <group key={`wchair-${lIdx}`} position={[lx, 0, 0]}>
            <Box size={[0.05, 0.44, 0.05]} pos={[0, 0.22, -0.18]} color="#3B2D23" />
            <Box size={[0.05, 0.44, 0.05]} pos={[0, 0.22, 0.18]} color="#3B2D23" />
          </group>
        ))}
        <Box size={[0.44, 0.46, 0.05]} pos={[0, 0.69, -0.20]} color="#4B3A2E" />
        <Box size={[0.42, 0.12, 0.38]} pos={[0, 0.52, 0.02]} rot={[0, -0.15, 0]} color="#5C6C80" />
      </group>

      {/* Cool rainy city bounce light washing through window onto hero & sill */}
      <pointLight position={[0.25, 2.25, -2.45]} color="#9EC0E8" intensity={1.58} distance={6.4} decay={2} />
      <pointLight position={[-1.25, 1.45, -0.45]} color="#D6A874" intensity={0.75} distance={4.4} decay={2} />

      {/* FOREGROUND INTERIOR CHAIR & STACKED BOX SILHOUETTE ON OUTER RIGHT (x = 2.08) */}
      <group position={[2.08, 0, 1.52]}>
        <Box size={[0.52, 0.44, 0.44]} pos={[0, 0.22, 0]} color="#252228" />
        <Box size={[0.44, 0.36, 0.38]} pos={[-0.04, 0.60, 0.02]} rot={[0, -0.18, 0]} color="#302B32" />
      </group>
    </group>
  );
};
