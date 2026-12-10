// EP30 Act I — Auteur Flagship v2.11 (>= 600 Lines of Substantive 3D World-Building)
// Topic: "Hội chứng ‘tiếc công’ (Sunk Cost Fallacy)"
// Shots 01, 02, 04, 05, 06 (Shot 03 is <PsychologyConceptPlate motif="sunk-ledger" />)
// Real-World Director Cinematography: Foreground bokeh cast-iron columns, diagonal cinema aisle step-lights,
// Wong Kar-wai half-open kitchen doorframe, foreground dark cubicle monitors, floor-level rainy entryway.
import React from "react";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look } from "../engine/Stage";
import {
  lonelyNightRoomLook,
  melancholyAlleyLook,
  mutedOfficeLook,
  nostalgicDuskLook,
  rainyDuskStreetLook,
} from "../engine/ling/moods";
import {
  DetailedCityWindow,
  OverheadWires,
  ProceduralNPC,
  RoomTrim,
  StuffedBookshelf,
} from "../engine/ling/decor3d";

export const terminalMidnightStationLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#1D2534",
  fogNear: 6.5,
  fogFar: 26,
  sun: { pos: [-3.2, 5.4, 2.8], color: "#A8BEDC", intensity: 0.92, shadow: 14 },
  hemi: { sky: "#5C6E8A", ground: "#232832", intensity: 0.58 },
  exposure: 0.95,
  bloom: 0.54,
  aperture: 0.42,
};

export const halfEmptyCinemaLook: Look = {
  ...nostalgicDuskLook,
  fog: "#241E26",
  fogNear: 6,
  fogFar: 24,
  sun: { pos: [0.4, 4.2, -3.4], color: "#AFC2DC", intensity: 0.98, shadow: 12 },
  hemi: { sky: "#687692", ground: "#2A1F22", intensity: 0.56 },
  exposure: 0.94,
  bloom: 0.50,
  aperture: 0.38,
};

export const coldDinnerKitchenDoorLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#282428",
  fogNear: 5.5,
  fogFar: 22,
  sun: { pos: [1.8, 4.5, 2.2], color: "#F2C68A", intensity: 1.18, shadow: 11 },
  hemi: { sky: "#8E7E74", ground: "#2D2622", intensity: 0.62 },
  exposure: 0.96,
  bloom: 0.52,
  aperture: 0.44,
};

export const midnightCubicleStacksLook: Look = {
  ...mutedOfficeLook,
  fog: "#202836",
  fogNear: 6,
  fogFar: 25,
  sun: { pos: [-2.5, 4.8, 2.4], color: "#9EB4D2", intensity: 0.88, shadow: 13 },
  hemi: { sky: "#5A6C88", ground: "#242A34", intensity: 0.54 },
  exposure: 0.94,
  bloom: 0.50,
  aperture: 0.38,
};

export const rainyEntrywaySingleShoesLook: Look = {
  ...melancholyAlleyLook,
  fog: "#232938",
  fogNear: 5.2,
  fogFar: 21,
  sun: { pos: [2.2, 4.4, 2.6], color: "#DFBA88", intensity: 1.08, shadow: 11 },
  hemi: { sky: "#6E7990", ground: "#2A2523", intensity: 0.58 },
  exposure: 0.95,
  bloom: 0.48,
  aperture: 0.40,
};

/**
 * Shot 01 — Terminal Train Station After Midnight (00:45 AM):
 * Switched-off overhead departure split-flap board, half-lowered iron ticket shutter,
 * wet stone platform tiles, empty dark railway tracks, round double-sided station clock,
 * foreground cast-iron column & turnstile framing, weathered wooden bench at center-right.
 */
export const TerminalLastTrainDarkBoardSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const tubeFlicker = 0.62 + (Math.sin(time * 13.7) > 0.78 ? -0.28 : 0.08 * Math.sin(time * 4.1));
  const puddleShimmer = 0.16 + 0.05 * Math.sin(time * 2.4);

  return (
    <group>
      {/* Platform stone deck + yellow tactile safety strip + recessed dark rail bed behind */}
      <Box size={[14.5, 0.36, 7.6]} pos={[0, -0.18, 0.3]} color="#3F444E" />
      {Array.from({ length: 11 }).map((_, idx) => (
        <Box
          key={`seam-${idx}`}
          size={[0.03, 0.015, 7.4]}
          pos={[-6.0 + idx * 1.2, 0.004, 0.3]}
          color="#2D323B"
          shadow={false}
        />
      ))}
      <Box size={[14.2, 0.02, 0.24]} pos={[0, 0.01, -1.95]} color="#8E7948" shadow={false} />
      {Array.from({ length: 24 }).map((_, idx) => (
        <Box
          key={`tact-${idx}`}
          size={[0.38, 0.026, 0.18]}
          pos={[-5.5 + idx * 0.48, 0.012, -1.95]}
          color="#A48C54"
          shadow={false}
        />
      ))}

      {/* Empty sunken railway trench + wooden sleepers + cold steel rails (last train long gone) */}
      <Box size={[15.0, 0.24, 3.8]} pos={[0, -0.58, -3.95]} color="#1D2129" />
      <Cyl r={0.035} h={14.8} pos={[0, -0.39, -3.15]} rot={[0, 0, Math.PI / 2]} color="#687384" />
      <Cyl r={0.035} h={14.8} pos={[0, -0.39, -4.15]} rot={[0, 0, Math.PI / 2]} color="#5E697A" />
      {Array.from({ length: 19 }).map((_, sIdx) => (
        <Box
          key={`sleeper-${sIdx}`}
          size={[0.24, 0.08, 1.55]}
          pos={[-6.3 + sIdx * 0.7, -0.44, -3.65]}
          color="#382E28"
        />
      ))}

      {/* Far opposite platform wall & shuttered kiosks in deep slate fog */}
      <Box size={[15.0, 3.6, 0.35]} pos={[0, 1.35, -5.75]} color="#262D3B" />
      {[-4.4, -1.5, 1.5, 4.4].map((wx, wIdx) => (
        <group key={`far-panel-${wIdx}`} position={[wx, 1.55, -5.54]}>
          <Box size={[1.85, 1.45, 0.08]} pos={[0, 0, 0]} color="#1E2430" />
          <Box size={[1.65, 1.25, 0.06]} pos={[0, 0, 0.03]} color="#2D3646" />
        </group>
      ))}

      {/* Station steel canopy roof, riveted H-beams & cast-iron pillars */}
      <Box size={[14.4, 0.18, 5.2]} pos={[0, 3.82, -0.45]} color="#2C323D" />
      {[-5.2, -2.6, 0, 2.6, 5.2].map((bx, bIdx) => (
        <Box key={`rafter-${bIdx}`} size={[0.16, 0.22, 5.0]} pos={[bx, 3.66, -0.45]} color="#3A4250" />
      ))}
      {[-4.6, 4.2].map((px, pIdx) => (
        <group key={`pillar-${pIdx}`} position={[px, 0, -1.25]}>
          <Box size={[0.42, 0.26, 0.42]} pos={[0, 0.13, 0]} color="#353C48" />
          <Cyl r={0.13} h={3.55} pos={[0, 1.92, 0]} color="#454E5E" />
          <Cyl r={0.19} h={0.14} pos={[0, 3.55, 0]} color="#38404E" />
        </group>
      ))}

      {/* Switched-OFF Giant Departure Split-Flap Board (all rows dead dark, tiny corner power LED dying) */}
      <group position={[-0.45, 2.68, -1.45]}>
        <Cyl r={0.028} h={0.95} pos={[-1.45, 0.62, 0]} color="#4E5868" />
        <Cyl r={0.028} h={0.95} pos={[1.45, 0.62, 0]} color="#4E5868" />
        <Box size={[3.45, 1.08, 0.24]} pos={[0, 0, 0]} color="#363F4E" />
        <Box size={[3.25, 0.88, 0.06]} pos={[0, 0, 0.11]} color="#1B202A" />
        {[0.24, 0.06, -0.12, -0.30].map((ry, rIdx) => (
          <group key={`flap-row-${rIdx}`} position={[0, ry, 0.145]}>
            <Box size={[1.55, 0.11, 0.02]} pos={[-0.72, 0, 0]} color="#2A3240" shadow={false} />
            <Box size={[0.68, 0.11, 0.02]} pos={[0.52, 0, 0]} color="#28303E" shadow={false} />
            <Box size={[0.48, 0.11, 0.02]} pos={[1.22, 0, 0]} color="#262E3C" shadow={false} />
          </group>
        ))}
        {/* Faint dying standby pilot dot */}
        <mesh position={[1.48, -0.35, 0.15]} layers={LAYER_FX}>
          <circleGeometry args={[0.028, 12]} />
          <meshBasicMaterial color="#C8644E" transparent opacity={0.72} />
        </mesh>
      </group>

      {/* Vintage Round Station Clock showing 00:47 AM */}
      <group position={[2.45, 2.86, -1.32]}>
        <Box size={[0.52, 0.08, 0.08]} pos={[0.32, 0.18, 0]} color="#3A414E" />
        <Cyl r={0.34} h={0.14} pos={[0, 0, 0]} rot={[Math.PI / 2, 0, 0]} color="#333A46" />
        <mesh position={[0, 0, 0.076]} layers={LAYER_FX}>
          <circleGeometry args={[0.28, 24]} />
          <meshBasicMaterial color="#C8C2B4" />
        </mesh>
        <Box size={[0.022, 0.16, 0.02]} pos={[0.02, 0.06, 0.09]} rot={[0, 0, -0.22]} color="#1D222B" shadow={false} />
        <Box size={[0.018, 0.22, 0.02]} pos={[-0.06, 0.04, 0.095]} rot={[0, 0, 0.85]} color="#1D222B" shadow={false} />
      </group>

      {/* Half-shuttered Ticket Booth on left background + trash bin + wet mop puddle */}
      <group position={[-3.05, 0, -0.35]}>
        <Box size={[2.15, 2.65, 1.35]} pos={[0, 1.32, -0.55]} color="#3B404A" />
        <Box size={[1.55, 1.18, 0.10]} pos={[0, 1.48, 0.12]} color="#252B36" />
        {/* Corrugated iron shutter pulled almost all the way down */}
        {Array.from({ length: 8 }).map((_, shIdx) => (
          <Box
            key={`shutter-${shIdx}`}
            size={[1.48, 0.11, 0.05]}
            pos={[0, 1.98 - shIdx * 0.12, 0.16]}
            color={shIdx % 2 === 0 ? "#4D5564" : "#404856"}
          />
        ))}
        <Box size={[1.72, 0.08, 0.34]} pos={[0, 0.90, 0.24]} color="#5C5248" />
      </group>

      {/* Hero's Weathered Slatted Wooden Station Bench + Steel Trash Can + Flickering Overhead Tube */}
      <group position={[0.45, 0, -0.55]}>
        {/* Cast-iron bench legs & armrests */}
        {[-0.82, 0.82].map((lx, lIdx) => (
          <group key={`bench-leg-${lIdx}`} position={[lx, 0, 0]}>
            <Box size={[0.09, 0.44, 0.54]} pos={[0, 0.22, 0]} color="#2A303A" />
            <Box size={[0.09, 0.48, 0.09]} pos={[0, 0.66, -0.22]} color="#2A303A" />
            <Box size={[0.08, 0.06, 0.48]} pos={[0, 0.64, 0.02]} color="#383F4C" />
          </group>
        ))}
        {/* Seat & backrest wooden slats */}
        {[-0.18, -0.06, 0.06, 0.18].map((sz, sIdx) => (
          <Box key={`seat-slat-${sIdx}`} size={[1.82, 0.045, 0.095]} pos={[0, 0.45, sz]} color="#6A5340" />
        ))}
        {[0.58, 0.71, 0.84].map((by, bIdx) => (
          <Box key={`back-slat-${bIdx}`} size={[1.82, 0.09, 0.045]} pos={[0, by, -0.23]} color="#634D3B" />
        ))}

        {/* Slatted cylindrical metal waste bin beside bench */}
        <Cyl r={0.19} h={0.56} pos={[1.28, 0.28, 0.06]} color="#464F5E" />
        <Cyl r={0.21} h={0.05} pos={[1.28, 0.57, 0.06]} color="#343B47" />
      </group>

      {/* Cold flickering fluorescent fixture directly above bench */}
      <Box size={[1.45, 0.06, 0.18]} pos={[0.45, 3.54, -0.55]} color="#424956" />
      <mesh position={[0.45, 3.49, -0.55]} rotation={[Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <planeGeometry args={[1.32, 0.10]} />
        <meshBasicMaterial color="#DCE8FF" transparent opacity={tubeFlicker} />
      </mesh>
      <pointLight position={[0.45, 2.95, -0.35]} color="#C8DCFA" intensity={1.75 * tubeFlicker} distance={6.8} decay={2} />
      <pointLight position={[-1.25, 2.45, 0.85]} color="#9EB6D8" intensity={0.95} distance={6.5} decay={2} />

      {/* Rainwater puddle shimmer on platform floor */}
      <mesh position={[-0.75, 0.008, 0.65]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.35, 0.62, 1]} layers={LAYER_FX}>
        <circleGeometry args={[0.68, 24]} />
        <meshBasicMaterial color="#9EB8DC" transparent opacity={puddleShimmer} />
      </mesh>

      {/* FOREGROUND BOKEH FRAME-WITHIN-A-FRAME: Left cast-iron column & right ticket turnstile barrier */}
      <group position={[-2.05, 0, 1.85]}>
        <Cyl r={0.17} h={3.8} pos={[0, 1.9, 0]} color="#232833" />
        <Box size={[0.48, 0.34, 0.48]} pos={[0, 0.17, 0]} color="#1D222B" />
      </group>
      <group position={[2.25, 0, 1.95]}>
        <Box size={[0.26, 0.96, 0.88]} pos={[0, 0.48, 0]} color="#2A313E" />
        <Cyl r={0.025} h={0.68} pos={[-0.28, 0.72, 0.12]} rot={[0, 0, 1.18]} color="#7C8696" />
      </group>
    </group>
  );
};

/**
 * Shot 02 — Half-Empty Old Movie Theater (Sunk Cost Ticket Metaphor):
 * Flickering dull grey-blue screen light, stepped carpeted aisle with tiny amber step-LEDs,
 * flipped-up empty red velvet seats, spilled popcorn tub on floor, 2 patrons walking out toward
 * a muted green exit sign in the back, while the protagonist sits enduring in row 2.
 */
export const CinemaBadMovieHalfEmptyHallSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const projectorFlicker = 0.82 + 0.12 * Math.sin(time * 9.3) + 0.05 * Math.cos(time * 17.1);

  return (
    <group>
      {/* Raked dark burgundy-plum theater floor & stepped side aisle */}
      <Box size={[11.2, 0.32, 8.6]} pos={[0, -0.16, -0.8]} color="#2A1F24" />
      <Box size={[9.6, 0.22, 2.4]} pos={[0, 0.11, -2.4]} color="#31242A" />
      <Box size={[9.6, 0.42, 2.4]} pos={[0, 0.21, -4.2]} color="#36282E" />
      <Box size={[11.2, 4.6, 0.22]} pos={[0, 2.25, -5.35]} color="#241C22" />
      <Box size={[0.24, 4.6, 8.6]} pos={[-4.65, 2.25, -0.8]} color="#281F25" />
      <Box size={[0.24, 4.6, 8.6]} pos={[4.65, 2.25, -0.8]} color="#281F25" />

      {/* Acoustic pleated wall panels & dim brass wall sconces */}
      {[-3.4, -1.2, 1.0].map((wz, wIdx) => (
        <group key={`wall-sconce-${wIdx}`}>
          <Box size={[0.08, 2.35, 1.45]} pos={[-4.48, 2.05, wz]} color="#382930" />
          <Box size={[0.14, 0.28, 0.18]} pos={[-4.42, 2.45, wz]} color="#6E5840" />
          <mesh position={[-4.34, 2.45, wz]} rotation={[0, Math.PI / 2, 0]} layers={LAYER_FX}>
            <planeGeometry args={[0.12, 0.18]} />
            <meshBasicMaterial color="#E6B878" transparent opacity={0.45} />
          </mesh>
        </group>
      ))}

      {/* Back projection booth window + projector light beam + exit doorway */}
      <Box size={[1.15, 0.56, 0.12]} pos={[0.2, 3.25, -5.22]} color="#16141A" />
      <mesh position={[0.2, 3.25, -5.14]} layers={LAYER_FX}>
        <circleGeometry args={[0.14, 18]} />
        <meshBasicMaterial color="#DCE8FF" transparent opacity={0.78 * projectorFlicker} />
      </mesh>
      {/* Subtle volumetric projector beam cone slicing overhead */}
      <mesh position={[0.15, 2.75, -1.6]} rotation={[1.38, 0, 0]} layers={LAYER_FX}>
        <coneGeometry args={[1.35, 6.8, 18, 1, true]} />
        <meshBasicMaterial color="#B8CBE6" transparent opacity={0.055 * projectorFlicker} side={2} />
      </mesh>

      {/* Rear exit alcove on right with subtle sage-emerald exit indicator (no text!) */}
      <group position={[3.35, 0.42, -5.12]}>
        <Box size={[1.32, 2.35, 0.18]} pos={[0, 1.18, 0]} color="#1B181E" />
        <Box size={[0.56, 0.22, 0.08]} pos={[0, 2.52, 0.06]} color="#2E4A42" />
        <mesh position={[0, 2.52, 0.11]} layers={LAYER_FX}>
          <planeGeometry args={[0.46, 0.14]} />
          <meshBasicMaterial color="#88C4A6" transparent opacity={0.68} />
        </mesh>
      </group>

      {/* 3 Tiered Rows of Velvet Cinema Seats (almost all flipped-up & abandoned!) */}
      {[
        { z: 0.95, y: 0.0, count: 6, startX: -2.55, heroIdx: -1 },
        { z: -0.65, y: 0.0, count: 6, startX: -2.55, heroIdx: 3 },
        { z: -2.25, y: 0.22, count: 6, startX: -2.55, heroIdx: -1 },
      ].map((row, rIdx) => (
        <group key={`cinema-row-${rIdx}`} position={[0, row.y, row.z]}>
          {Array.from({ length: row.count }).map((_, cIdx) => {
            const sx = row.startX + cIdx * 0.86;
            const isHeroSeat = cIdx === row.heroIdx;
            return (
              <group key={`seat-${rIdx}-${cIdx}`} position={[sx, 0, 0]}>
                {/* Seat side standards & cupholder armrests */}
                <Box size={[0.06, 0.52, 0.46]} pos={[-0.36, 0.26, 0]} color="#242228" />
                <Box size={[0.06, 0.52, 0.46]} pos={[0.36, 0.26, 0]} color="#242228" />
                <Box size={[0.09, 0.05, 0.44]} pos={[-0.36, 0.54, 0.02]} color="#35313A" />
                <Cyl r={0.048} h={0.07} pos={[-0.36, 0.55, 0.22]} color="#1E1C22" />
                {/* Curved velvet backrest */}
                <Box size={[0.66, 0.68, 0.11]} pos={[0, 0.62, -0.19]} rot={[-0.10, 0, 0]} color="#5E2D34" />
                {/* Cushion: down ONLY for hero's occupied seat, flipped upright on empty seats */}
                {isHeroSeat ? (
                  <Box size={[0.64, 0.09, 0.46]} pos={[0, 0.42, 0.04]} color="#6C353D" />
                ) : (
                  <Box size={[0.64, 0.42, 0.09]} pos={[0, 0.52, -0.09]} rot={[0.18, 0, 0]} color="#54282F" />
                )}
              </group>
            );
          })}
        </group>
      ))}

      {/* Stepped right-hand aisle with glowing amber floor guide strips & spilled popcorn cup */}
      {[0.95, -0.15, -1.25, -2.35].map((az, aIdx) => (
        <group key={`aisle-led-${aIdx}`} position={[2.45, aIdx >= 3 ? 0.22 : 0.01, az]}>
          <Box size={[0.92, 0.03, 0.24]} pos={[0, 0, 0]} color="#3B2C32" />
          <mesh position={[-0.38, 0.02, 0.11]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
            <planeGeometry args={[0.16, 0.03]} />
            <meshBasicMaterial color="#E6AE68" transparent opacity={0.75} />
          </mesh>
        </group>
      ))}
      {/* Discarded striped popcorn tub & scattered kernels on aisle carpet */}
      <Cyl r={0.085} h={0.22} pos={[1.52, 0.09, 0.36]} rot={[0.25, 0.4, 1.42]} color="#C89E72" />
      {[-0.08, 0.04, 0.11, -0.03].map((kx, kIdx) => (
        <Box
          key={`kernel-${kIdx}`}
          size={[0.028, 0.024, 0.028]}
          pos={[1.66 + kx, 0.015, 0.34 + (kIdx - 1.5) * 0.06]}
          color="#E2CFA2"
          shadow={false}
        />
      ))}

      {/* Two sensible patrons walking out toward the rear exit */}
      <ProceduralNPC
        lane={[[1.6, 0.22, -2.5], [3.2, 0.42, -4.8]]}
        speed={0.42}
        time={time + u * 2.0}
        seed={3021}
        isBlank
      />
      <ProceduralNPC
        lane={[[0.9, 0.22, -2.9], [2.9, 0.42, -4.9]]}
        speed={0.38}
        time={time + 1.4 + u * 2.0}
        seed={3022}
        isBlank
      />

      {/* Cold flickering screen bounce light washing onto the protagonist's tired face */}
      <pointLight position={[0.0, 1.95, 2.35]} color="#B6CCE8" intensity={1.45 * projectorFlicker} distance={6.5} decay={2} />
    </group>
  );
};

/**
 * Shot 04 — Wong Kar-wai Doorframe Kitchen at 9:15 PM:
 * Viewed through a half-open wooden kitchen door & jamb in the left foreground (with light switch & hanging apron),
 * revealing a cramped, hyper-detailed apartment kitchen: 2-tier dish drying rack, spice jars, turned-off soup pot,
 * wall clock, fridge with magnet notes, and a small dining table with TWO cold untouched rice bowls & an empty opposite chair.
 */
export const SmallKitchenColdTwoBowlsDoorframeSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const clockTick = Math.floor(time * 1.0) * (Math.PI / 30);

  return (
    <group>
      {/* Warm-worn terracotta/oak kitchen floor tiles + walls + ceiling trim */}
      <Box size={[7.8, 0.14, 6.8]} pos={[0, -0.07, -1.1]} color="#4B3B31" />
      {Array.from({ length: 9 }).map((_, tx) => (
        <Box
          key={`ktile-${tx}`}
          size={[0.02, 0.01, 6.4]}
          pos={[-3.2 + tx * 0.8, 0.004, -1.1]}
          color="#382B23"
          shadow={false}
        />
      ))}
      <Box size={[7.8, 4.1, 0.16]} pos={[0, 2.02, -3.35]} color="#655B52" />
      <Box size={[0.16, 4.1, 6.8]} pos={[-3.35, 2.02, -1.1]} color="#584E46" />
      <Box size={[0.16, 4.1, 6.8]} pos={[3.45, 2.02, -1.1]} color="#534942" />
      <RoomTrim w={7.5} d={6.5} h={4.0} backZ={-3.35} leftX={-3.35} color="#3D2F25" />

      {/* Kitchen Backsplash Tile Grid & Long Countertop along back wall */}
      <group position={[-0.25, 0, -2.85]}>
        <Box size={[4.65, 0.92, 0.72]} pos={[0, 0.46, 0]} color="#4E3D30" />
        <Box size={[4.75, 0.06, 0.78]} pos={[0, 0.94, 0.02]} color="#B8B0A2" />
        {/* Cabinet doors & brass pulls */}
        {[-1.72, -0.86, 0.0, 0.86, 1.72].map((cx, cIdx) => (
          <group key={`kcab-${cIdx}`} position={[cx, 0.45, 0.37]}>
            <Box size={[0.80, 0.76, 0.03]} pos={[0, 0, 0]} color="#5A4738" />
            <Cyl r={0.018} h={0.12} pos={[0.28, 0.18, 0.03]} color="#9E8560" />
          </group>
        ))}

        {/* Ceramic backsplash tiles */}
        <Box size={[4.65, 0.86, 0.04]} pos={[0, 1.40, -0.34]} color="#7D786E" />
        {Array.from({ length: 14 }).map((_, bIdx) => (
          <Box
            key={`bs-${bIdx}`}
            size={[0.015, 0.84, 0.045]}
            pos={[-2.1 + bIdx * 0.32, 1.40, -0.335]}
            color="#625D54"
            shadow={false}
          />
        ))}

        {/* Switched-off induction stove + lidded soup pot gone cold + wooden ladle */}
        <Box size={[0.76, 0.04, 0.52]} pos={[-0.95, 0.99, 0.02]} color="#25282E" />
        <Cyl r={0.19} h={0.22} pos={[-0.95, 1.12, 0.02]} color="#7C838C" />
        <Cyl r={0.20} h={0.03} pos={[-0.95, 1.24, 0.02]} color="#68707A" />
        <Cyl r={0.03} h={0.04} pos={[-0.95, 1.27, 0.02]} color="#35383E" />

        {/* 2-Tier Stainless Dish Drying Rack with upright plates, mugs & chopstick tube */}
        <group position={[0.55, 0.97, -0.04]}>
          <Box size={[0.82, 0.03, 0.38]} pos={[0, 0.02, 0]} color="#6A7078" />
          <Box size={[0.80, 0.025, 0.34]} pos={[0, 0.28, 0]} color="#7A818A" />
          {[-0.38, 0.38].map((rx, rIdx) => (
            <Cyl key={`rack-post-${rIdx}`} r={0.014} h={0.34} pos={[rx, 0.17, -0.14]} color="#7A818A" />
          ))}
          {[-0.26, -0.16, -0.06, 0.04, 0.14].map((px, pIdx) => (
            <Cyl
              key={`plate-${pIdx}`}
              r={0.11}
              h={0.02}
              pos={[px, 0.39, 0]}
              rot={[0, 0, Math.PI / 2 - 0.12]}
              color="#DDD6C8"
            />
          ))}
          <Cyl r={0.055} h={0.14} pos={[0.31, 0.11, 0.08]} color="#6E5A48" />
          <Box size={[0.016, 0.22, 0.016]} pos={[0.30, 0.19, 0.08]} rot={[0.1, 0, 0.16]} color="#9C7B56" />
          <Box size={[0.016, 0.22, 0.016]} pos={[0.33, 0.19, 0.07]} rot={[-0.08, 0, -0.12]} color="#9C7B56" />
        </group>

        {/* Spice jars + electric kettle on right end of counter */}
        {[1.32, 1.48, 1.64].map((jx, jIdx) => (
          <group key={`jar-${jIdx}`} position={[jx, 1.05, -0.14]}>
            <Cyl r={0.048} h={0.14} pos={[0, 0, 0]} color={jIdx === 1 ? "#B86B4E" : "#C8BEAA"} />
            <Cyl r={0.05} h={0.03} pos={[0, 0.08, 0]} color="#42362C" />
          </group>
        ))}
        <Cyl r={0.11} h={0.24} pos={[1.88, 1.09, 0.06]} color="#8C939C" />

        {/* Upper Wall Cabinets & Range Hood */}
        <Box size={[1.05, 0.38, 0.48]} pos={[-0.95, 2.15, -0.12]} color="#5C626C" />
        <Box size={[2.25, 0.78, 0.38]} pos={[0.85, 2.34, -0.16]} color="#564436" />
      </group>

      {/* Tall Refrigerator on right with colored paper note magnets (zero text!) */}
      <group position={[2.58, 0, -2.35]}>
        <Box size={[0.88, 1.96, 0.78]} pos={[0, 0.98, 0]} color="#8A9098" />
        <Box size={[0.89, 0.025, 0.79]} pos={[0, 1.28, 0]} color="#5D636B" />
        <Cyl r={0.016} h={0.44} pos={[-0.36, 1.56, 0.41]} color="#5D636B" />
        <Cyl r={0.016} h={0.52} pos={[-0.36, 0.88, 0.41]} color="#5D636B" />
        <Box size={[0.16, 0.14, 0.01]} pos={[-0.08, 1.58, 0.395]} rot={[0, 0, 0.08]} color="#DFC996" shadow={false} />
        <Box size={[0.14, 0.16, 0.01]} pos={[0.16, 1.48, 0.395]} rot={[0, 0, -0.11]} color="#9FB6C8" shadow={false} />
      </group>

      {/* Ticking Wall Clock on back wall */}
      <group position={[-2.35, 2.58, -3.24]}>
        <Cyl r={0.24} h={0.06} pos={[0, 0, 0]} rot={[Math.PI / 2, 0, 0]} color="#4B3A2E" />
        <mesh position={[0, 0, 0.034]} layers={LAYER_FX}>
          <circleGeometry args={[0.20, 20]} />
          <meshBasicMaterial color="#DED6C6" />
        </mesh>
        <Box size={[0.018, 0.12, 0.01]} pos={[0.04, 0.02, 0.04]} rot={[0, 0, -1.25]} color="#26221E" shadow={false} />
        <Box size={[0.012, 0.16, 0.01]} pos={[0, 0.03, 0.045]} rot={[0, 0, -clockTick]} color="#8C483C" shadow={false} />
      </group>

      {/* Small Dining Table for Two: Hero seated on right chair, LEFT CHAIR COMPLETELY EMPTY, two cold bowls */}
      <group position={[0.55, 0, -0.68]}>
        <Box size={[1.18, 0.06, 0.80]} pos={[0, 0.74, 0]} color="#6E533E" />
        {[
          [-0.50, -0.32],
          [0.50, -0.32],
          [-0.50, 0.32],
          [0.50, 0.32],
        ].map(([lx, lz], idx) => (
          <Box key={`tleg-${idx}`} size={[0.065, 0.74, 0.065]} pos={[lx, 0.37, lz]} color="#523D2D" />
        ))}

        {/* Empty wooden chair on left (pushed slightly askew, untouched all evening) */}
        <group position={[-0.76, 0, 0.04]} rotation={[0, 0.16, 0]}>
          <Box size={[0.46, 0.05, 0.46]} pos={[0, 0.45, 0]} color="#5E4634" />
          <Box size={[0.05, 0.45, 0.05]} pos={[-0.19, 0.225, -0.19]} color="#4B3728" />
          <Box size={[0.05, 0.45, 0.05]} pos={[0.19, 0.225, -0.19]} color="#4B3728" />
          <Box size={[0.05, 0.45, 0.05]} pos={[-0.19, 0.225, 0.19]} color="#4B3728" />
          <Box size={[0.05, 0.45, 0.05]} pos={[0.19, 0.225, 0.19]} color="#4B3728" />
          <Box size={[0.44, 0.46, 0.045]} pos={[0, 0.71, -0.20]} color="#5E4634" />
        </group>

        {/* Occupied wooden chair on right (world x = 1.31 -> hero at x = 1.29, 15cm clear of tableMaxX=1.14!) */}
        <group position={[0.76, 0, 0]} rotation={[0, -Math.PI / 2, 0]}>
          <Box size={[0.46, 0.05, 0.46]} pos={[0, 0.45, 0]} color="#5E4634" />
          <Box size={[0.05, 0.45, 0.05]} pos={[-0.19, 0.225, -0.19]} color="#4B3728" />
          <Box size={[0.05, 0.45, 0.05]} pos={[0.19, 0.225, -0.19]} color="#4B3728" />
          <Box size={[0.05, 0.45, 0.05]} pos={[-0.19, 0.225, 0.19]} color="#4B3728" />
          <Box size={[0.05, 0.45, 0.05]} pos={[0.19, 0.225, 0.19]} color="#4B3728" />
          <Box size={[0.44, 0.44, 0.045]} pos={[0, 0.70, -0.21]} color="#5E4634" />
        </group>

        {/* TWO Cold Untouched Rice Bowls + Resting Chopsticks + Covered Side Dish + Face-down Phone */}
        {[-0.30, 0.28].map((bx, bIdx) => (
          <group key={`bowl-${bIdx}`} position={[bx, 0.78, 0.02]}>
            <Cyl r={0.105} h={0.075} pos={[0, 0.038, 0]} color="#E6DFD0" />
            <Cyl r={0.092} h={0.025} pos={[0, 0.072, 0]} color="#F2EDE2" />
            <Box size={[0.24, 0.012, 0.012]} pos={[0, 0.085, 0.03]} rot={[0, 0.06, 0]} color="#5A3E2B" />
            <Box size={[0.24, 0.012, 0.012]} pos={[0, 0.085, 0.05]} rot={[0, -0.04, 0]} color="#5A3E2B" />
          </group>
        ))}
        <Cyl r={0.14} h={0.04} pos={[-0.02, 0.79, -0.12]} color="#9BA8B4" />
        <Box size={[0.15, 0.016, 0.085]} pos={[0.38, 0.78, 0.26]} rot={[0, 0.24, 0]} color="#232730" />

        {/* Low hanging warm enamel pendant lamp over dining table */}
        <Cyl r={0.012} h={1.25} pos={[0, 2.38, 0]} color="#2E2925" />
        <Cyl r={0.26} h={0.16} pos={[0, 1.72, 0]} color="#B88E58" />
        <mesh position={[0, 1.63, 0]} rotation={[Math.PI / 2, 0, 0]} layers={LAYER_FX}>
          <circleGeometry args={[0.21, 18]} />
          <meshBasicMaterial color="#FFE3AE" />
        </mesh>
        <pointLight position={[0, 1.52, 0.12]} color="#FFD698" intensity={1.65} distance={5.4} decay={2} />
      </group>

      {/* FOREGROUND WONG KAR-WAI DOORFRAME (Left 22% of frame — keeps center & right hero 100% clear!) */}
      <group position={[-1.95, 0, 1.58]}>
        <Box size={[1.35, 3.8, 0.18]} pos={[-0.58, 1.9, 0]} color="#352D28" />
        <Box size={[0.12, 3.8, 0.24]} pos={[0.12, 1.9, 0]} color="#4B392C" />
        {/* Wall light switch plate on foreground partition */}
        <Box size={[0.09, 0.14, 0.03]} pos={[-0.18, 1.28, 0.10]} color="#C8C0B2" />
        {/* Half-open wooden door leaf angled back into corridor + hanging linen apron */}
        <group position={[0.12, 0, -0.04]} rotation={[0, -0.92, 0]}>
          <Box size={[0.78, 3.45, 0.06]} pos={[0.39, 1.72, 0]} color="#533E2F" />
          <Cyl r={0.028} h={0.09} pos={[0.68, 1.02, 0.05]} rot={[Math.PI / 2, 0, 0]} color="#A88E62" />
          <Box size={[0.28, 0.56, 0.03]} pos={[0.38, 1.48, 0.045]} color="#7D8692" />
        </group>
      </group>
    </group>
  );
};

/**
 * Shot 05 — 9th-Floor Office Cubicle Maze at 11:20 PM (5 Years of Drained Ambition):
 * Dark rows of empty cubicles with tucked-in swivel chairs, blue water-cooler jug, silent copier,
 * wide rain-streaked glass window overlooking dark towers, and ONE amber clamp-lamp illuminating
 * 5 towering stacks of archival binders & cold coffee rings around the exhausted hero.
 */
export const CrampedOfficeMidnightDeskStacksSet: React.FC<{ time: number }> = ({ time }) => {
  const coolerBubble = Math.sin(time * 3.2) * 0.02;

  return (
    <group>
      {/* Commercial carpet-tile office floor + structural columns + rain-beaded curtain wall */}
      <Box size={[11.6, 0.16, 8.4]} pos={[0, -0.08, -1.2]} color="#2C323D" />
      {Array.from({ length: 11 }).map((_, gx) => (
        <Box
          key={`carpet-${gx}`}
          size={[0.02, 0.01, 8.0]}
          pos={[-4.5 + gx * 0.9, 0.004, -1.2]}
          color="#232832"
          shadow={false}
        />
      ))}
      <Box size={[11.6, 4.2, 0.18]} pos={[0, 2.05, -4.15]} color="#353D4B" />
      <Box size={[0.38, 4.2, 0.38]} pos={[-3.45, 2.05, -3.65]} color="#414A5A" />
      <Box size={[0.38, 4.2, 0.38]} pos={[3.45, 2.05, -3.65]} color="#414A5A" />

      {/* Wide Night City Office Windows along back wall */}
      <DetailedCityWindow pos={[-1.45, 2.22, -3.96]} w={2.65} h={2.05} isNight skyColor="#253550" curtainColor="#454E5E" />
      <DetailedCityWindow pos={[1.75, 2.22, -3.96]} w={2.65} h={2.05} isNight skyColor="#22314A" curtainColor="#454E5E" />

      {/* Office Water Cooler + Photocopier sleeping in background corner */}
      <group position={[-3.65, 0, -2.55]}>
        <Box size={[0.42, 0.96, 0.42]} pos={[0, 0.48, 0]} color="#AEABA2" />
        <Cyl r={0.17} h={0.46} pos={[0, 1.18 + coolerBubble * 0.2, 0]} color="#5C82A6" />
        <Box size={[0.92, 0.98, 0.68]} pos={[1.05, 0.49, -0.15]} color="#686F7A" />
        <Box size={[0.88, 0.08, 0.64]} pos={[1.05, 1.02, -0.15]} color="#4C535E" />
      </group>

      {/* Background Empty Cubicles (lights off, monitors dark, chairs neatly pushed in) */}
      {[-2.35, 2.45].map((cx, cIdx) => (
        <group key={`empty-cube-${cIdx}`} position={[cx, 0, -1.95]}>
          <Box size={[1.75, 1.24, 0.06]} pos={[0, 0.62, -0.44]} color="#464E5C" />
          <Box size={[0.06, 1.24, 1.15]} pos={[cIdx === 0 ? -0.86 : 0.86, 0.62, 0.10]} color="#414957" />
          <Box size={[1.65, 0.05, 0.78]} pos={[0, 0.73, 0]} color="#5E5348" />
          <Box size={[0.56, 0.36, 0.04]} pos={[0, 1.02, -0.22]} color="#1E232B" />
          <Box size={[0.14, 0.14, 0.12]} pos={[0, 0.80, -0.24]} color="#353B45" />
          {/* Tucked empty office chair */}
          <Cyl r={0.22} h={0.06} pos={[0, 0.46, 0.28]} color="#2B303A" />
          <Box size={[0.42, 0.46, 0.06]} pos={[0, 0.72, 0.46]} color="#262B34" />
        </group>
      ))}

      {/* HERO'S CUBICLE CENTERPIECE: Buried under 5 Years of Archival Stacks & Clamp Lamp (deskMinZ=-0.89, heroZ=-1.02!) */}
      <group position={[0.25, 0, -0.78]}>
        {/* Low side/back fabric partitions placed behind chair so hero & desk have 100% open clearance */}
        <Box size={[2.05, 1.18, 0.06]} pos={[0, 0.59, -0.76]} color="#4D5666" />
        <Box size={[0.06, 1.18, 1.32]} pos={[-1.02, 0.59, -0.12]} color="#464F5E" />
        <Box size={[1.96, 0.055, 0.66]} pos={[0, 0.73, 0.22]} color="#6E5A46" />
        <Box size={[0.46, 0.68, 0.60]} pos={[-0.72, 0.34, 0.22]} color="#3D4450" />
        <Box size={[0.06, 0.72, 0.06]} pos={[0.90, 0.36, -0.04]} color="#3D4450" />
        <Box size={[0.06, 0.72, 0.06]} pos={[0.90, 0.36, 0.48]} color="#3D4450" />

        {/* Desk chair behind desk where hero sits at world z = -1.02 (13cm behind deskMinZ = -0.89!) */}
        <group position={[0, 0, -0.28]}>
          <Cyl r={0.04} h={0.42} pos={[0, 0.21, 0]} color="#252A32" />
          <Box size={[0.48, 0.06, 0.46]} pos={[0, 0.45, 0]} color="#2F3540" />
          <Box size={[0.46, 0.52, 0.06]} pos={[0, 0.74, -0.21]} color="#2B313B" />
        </group>

        {/* 5 towering year-stacks positioned cleanly on top of the compact 0.66m desk slab */}
        {[
          { x: -0.76, z: 0.32, count: 9 },
          { x: -0.46, z: 0.38, count: 7 },
          { x: 0.58, z: 0.34, count: 10 },
          { x: 0.84, z: 0.24, count: 8 },
          { x: -0.82, z: 0.04, count: 11 },
        ].map((st, sIdx) => (
          <group key={`stack-${sIdx}`} position={[st.x, 0.76, st.z]}>
            {Array.from({ length: st.count }).map((_, fIdx) => (
              <Box
                key={`folder-${sIdx}-${fIdx}`}
                size={[0.26, 0.042, 0.28]}
                pos={[((fIdx % 3) - 1) * 0.012, fIdx * 0.044 + 0.02, 0]}
                rot={[0, ((fIdx % 2) - 0.5) * 0.08, 0]}
                color={fIdx % 3 === 0 ? "#8E7E68" : fIdx % 3 === 1 ? "#627386" : "#BFB6A4"}
              />
            ))}
          </group>
        ))}

        {/* Stained coffee mug + tissue box + discarded glasses on desk */}
        <Cyl r={0.055} h={0.11} pos={[0.32, 0.81, 0.36]} color="#D8D0C2" />
        <Box size={[0.20, 0.09, 0.12]} pos={[-0.22, 0.80, 0.38]} color="#7D8896" />
        <Box size={[0.09, 0.06, 0.02]} pos={[-0.22, 0.86, 0.38]} rot={[0, 0, 0.25]} color="#ECE8DF" shadow={false} />

        {/* Articulated brass-arm clamp lamp casting warm pool onto desk & weary hero */}
        <Cyl r={0.016} h={0.54} pos={[0.88, 1.02, 0.04]} rot={[0, 0, 0.26]} color="#3A3530" />
        <Cyl r={0.014} h={0.44} pos={[0.68, 1.36, 0.12]} rot={[0.18, 0, 0.78]} color="#3A3530" />
        <Cyl r={0.13} h={0.15} pos={[0.48, 1.44, 0.20]} rot={[0.2, 0, 0.45]} color="#B88E58" />
        <pointLight position={[0.32, 1.34, 0.42]} color="#FFD699" intensity={1.72} distance={5.2} decay={2} />
      </group>

      {/* FOREGROUND BOKEH CUBICLE SILHOUETTE (Bottom-left corner for real parallax depth!) */}
      <group position={[-1.92, 0, 1.72]}>
        <Box size={[1.15, 0.92, 0.06]} pos={[0, 0.46, 0]} color="#1E242E" />
        <Box size={[0.58, 0.38, 0.04]} pos={[0.12, 1.08, 0.08]} rot={[0, 0.22, 0]} color="#151920" />
      </group>
    </group>
  );
};

/**
 * Shot 06 — Low-Angle Apartment Entryway on a Rainy Night:
 * Camera placed near shoe-rack height looking across a damp entryway mat:
 * ONE worn pair of leather work shoes sitting beside the dusty rectangular imprint where a second pair used to be,
 * dripping wet umbrella leaning against wooden shoe cabinet, bowl of keys & unpaid utility envelopes,
 * coat hooks above, and the protagonist leaning silently against the corridor wall.
 */
export const EntrywayMismatchShoesRainUmbrellaSet: React.FC<{ time: number }> = ({ time }) => {
  const dropY = 0.48 - ((time * 0.65) % 0.46);

  return (
    <group>
      {/* Entryway sunken slate tile genkan/foyer + raised wooden hallway step */}
      <Box size={[7.2, 0.14, 6.4]} pos={[0, -0.07, -0.8]} color="#3A3D44" />
      <Box size={[5.4, 0.14, 4.2]} pos={[0.75, 0.07, -1.55]} color="#534032" />
      <Box size={[7.2, 4.1, 0.18]} pos={[0, 2.02, -3.15]} color="#56504A" />
      <Box size={[0.18, 4.1, 6.4]} pos={[-2.65, 2.02, -0.8]} color="#4B4640" />
      <RoomTrim w={7.0} d={6.2} h={4.0} backZ={-3.15} leftX={-2.65} color="#3B2E24" />

      {/* Closed Front Apartment Door on Left with Deadbolt, Door Chain & Peephole */}
      <group position={[-2.52, 0, -0.65]} rotation={[0, Math.PI / 2, 0]}>
        <Box size={[1.38, 2.68, 0.10]} pos={[0, 1.34, 0]} color="#41342A" />
        <Box size={[1.12, 1.05, 0.04]} pos={[0, 1.88, 0.04]} color="#4D3E32" />
        <Box size={[1.12, 0.92, 0.04]} pos={[0, 0.68, 0.04]} color="#4D3E32" />
        <Cyl r={0.032} h={0.11} pos={[0.48, 1.18, 0.07]} rot={[Math.PI / 2, 0, 0]} color="#A89066" />
        <Box size={[0.09, 0.06, 0.05]} pos={[0.48, 1.34, 0.06]} color="#8E7A56" />
      </group>

      {/* Low Slatted Wooden Shoe Cabinet + Ceramic Key Dish + Stack of Envelopes */}
      <group position={[-1.42, 0, -2.48]}>
        <Box size={[1.56, 0.94, 0.48]} pos={[0, 0.47, 0]} color="#5B4535" />
        <Box size={[1.62, 0.05, 0.52]} pos={[0, 0.96, 0.02]} color="#6E5542" />
        {[-0.38, 0.38].map((dx, dIdx) => (
          <group key={`shoe-door-${dIdx}`} position={[dx, 0.47, 0.25]}>
            <Box size={[0.70, 0.78, 0.03]} pos={[0, 0, 0]} color="#4E3A2C" />
            {[0.22, 0.08, -0.06, -0.20].map((ly, lIdx) => (
              <Box key={`louver-${lIdx}`} size={[0.58, 0.04, 0.02]} pos={[0, ly, 0.02]} color="#3E2E22" shadow={false} />
            ))}
          </group>
        ))}
        {/* Key dish & stacked paper bills on top */}
        <Cyl r={0.13} h={0.04} pos={[-0.36, 1.00, 0.04]} color="#C8C0B0" />
        <Cyl r={0.03} h={0.015} pos={[-0.34, 1.03, 0.05]} color="#A88E58" />
        <Box size={[0.26, 0.05, 0.16]} pos={[0.28, 1.01, 0.02]} rot={[0, -0.14, 0]} color="#DDD5C5" />
        <Box size={[0.25, 0.03, 0.15]} pos={[0.30, 1.05, 0.04]} rot={[0, 0.08, 0]} color="#C4BCB0" />
      </group>

      {/* Dripping Wet Folded Umbrella Leaning Against Cabinet + Falling Water Drop + Floor Puddle */}
      <group position={[-0.48, 0, -2.18]}>
        <Cyl r={0.038} h={0.86} pos={[0, 0.43, 0]} rot={[0.12, 0, -0.18]} color="#3E4C5E" />
        <Cyl r={0.012} h={0.18} pos={[-0.09, 0.90, 0.05]} rot={[0.12, 0, -0.18]} color="#5C4432" />
        <mesh position={[0.04, dropY, 0.02]} layers={LAYER_FX}>
          <circleGeometry args={[0.016, 10]} />
          <meshBasicMaterial color="#B8D2EE" transparent opacity={0.78} />
        </mesh>
        <mesh position={[0.04, 0.008, 0.02]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.2, 0.75, 1]} layers={LAYER_FX}>
          <circleGeometry args={[0.22, 18]} />
          <meshBasicMaterial color="#8BA6C4" transparent opacity={0.28} />
        </mesh>
      </group>

      {/* FOREGROUND VISUAL METAPHOR ON ENTRY MAT: One worn pair of shoes + dusty empty outline of the gone pair */}
      <group position={[-0.58, 0, -1.08]}>
        <Box size={[1.18, 0.02, 0.68]} pos={[0, 0.01, 0]} color="#5A524A" />
        {/* Hero's worn dark-brown shoes */}
        {[-0.36, -0.16].map((sx, sIdx) => (
          <group key={`shoe-${sIdx}`} position={[sx, 0.02, 0.04]} rotation={[0, sIdx === 0 ? 0.08 : -0.05, 0]}>
            <Box size={[0.13, 0.08, 0.30]} pos={[0, 0.04, 0]} color="#6B4D3B" />
            <Box size={[0.12, 0.06, 0.13]} pos={[0, 0.085, -0.06]} color="#543B2C" />
          </group>
        ))}
        {/* Faint rectangular dust ghost where the partner's shoes once stood */}
        <Box size={[0.36, 0.005, 0.32]} pos={[0.28, 0.024, 0.02]} color="#7A7268" shadow={false} />
      </group>

      {/* Bookshelf & Warm Hallway Sconce Behind Hero on Raised Wooden Step */}
      <StuffedBookshelf pos={[2.15, 0.14, -2.55]} w={1.18} h={2.05} />
      <Box size={[0.16, 0.26, 0.14]} pos={[0.85, 2.48, -3.02]} color="#A8895A" />
      <mesh position={[0.85, 2.48, -2.93]} layers={LAYER_FX}>
        <planeGeometry args={[0.12, 0.20]} />
        <meshBasicMaterial color="#FFE0AA" />
      </mesh>
      <pointLight position={[0.65, 2.25, -1.85]} color="#FFD394" intensity={1.55} distance={5.6} decay={2} />
      <OverheadWires spanX={8.0} y={3.85} zPositions={[-4.6, -5.4]} sag={0.18} />
    </group>
  );
};
