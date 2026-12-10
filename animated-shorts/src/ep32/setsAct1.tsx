// EP32 Act I — Externalized Mental Entropy (>= 600 Lines of Substantive 3D World-Building)
// Shots 01, 02, 04, 05, 06 (Shot 03 is <PsychologyConceptPlate motif="mental-entropy" />)
import React from "react";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look } from "../engine/Stage";
import {
  chiaroscuroWallLook,
  lonelyNightRoomLook,
  melancholyAlleyLook,
  mutedOfficeLook,
  rainyDuskStreetLook,
} from "../engine/ling/moods";
import {
  OverheadWires,
  PainterlyTree,
  ProceduralNPC,
  RoomTrim,
  StreetLampProp,
  StuffedBookshelf,
  UrbanApartmentFacade,
  WallACUnit,
  WallPosterCluster,
} from "../engine/ling/decor3d";

export const dimDoorframeMessyRoomLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#20242E",
  fogNear: 5.8,
  fogFar: 23,
  sun: { pos: [-1.8, 4.4, 2.5], color: "#D6AE7C", intensity: 0.98, shadow: 12 },
  hemi: { sky: "#66738A", ground: "#272322", intensity: 0.56 },
  exposure: 0.93,
  bloom: 0.48,
  aperture: 0.42,
};

export const eveningSubwayExitExhaustionLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#212938",
  fogNear: 6.4,
  fogFar: 26,
  sun: { pos: [-3.4, 5.2, 2.6], color: "#A4B8D8", intensity: 0.94, shadow: 14 },
  hemi: { sky: "#5E708C", ground: "#232830", intensity: 0.56 },
  exposure: 0.92,
  bloom: 0.52,
  aperture: 0.40,
};

export const coldFridgeSinkKitchenLook: Look = {
  ...mutedOfficeLook,
  fog: "#1E2632",
  fogNear: 5.5,
  fogFar: 22,
  sun: { pos: [2.1, 4.2, 2.0], color: "#A2C2E4", intensity: 0.90, shadow: 11 },
  hemi: { sky: "#627A96", ground: "#242830", intensity: 0.54 },
  exposure: 0.93,
  bloom: 0.48,
  aperture: 0.42,
};

export const entrywayParcelsShoesLook: Look = {
  ...melancholyAlleyLook,
  fog: "#25262E",
  fogNear: 5.2,
  fogFar: 21,
  sun: { pos: [1.9, 4.3, 2.4], color: "#DFB884", intensity: 1.04, shadow: 11 },
  hemi: { sky: "#6E7688", ground: "#2B2522", intensity: 0.58 },
  exposure: 0.94,
  bloom: 0.46,
  aperture: 0.40,
};

export const closedShuttersNightCornerLook: Look = {
  ...chiaroscuroWallLook,
  fog: "#222128",
  fogNear: 5.4,
  fogFar: 22,
  sun: { pos: [-2.4, 4.1, 1.8], color: "#CFA472", intensity: 1.02, shadow: 11 },
  hemi: { sky: "#6A6E82", ground: "#282320", intensity: 0.55 },
  exposure: 0.92,
  bloom: 0.46,
  aperture: 0.40,
};

/**
 * Shot 01 — Dim Bedroom Seen Through Half-Open Wooden Doorframe:
 * 4 cold half-drunk mugs scattered on desk, tangled power-strip charging cables,
 * iconic "chairdrobe" wooden chair buried under 5 layers of coats, unmade rumpled bed,
 * tightly closed wooden louver shutters, and foreground doorframe on outer left.
 */
export const DimDoorframeFourColdMugsChairdrobeRoomSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const lampHum = 0.92 + 0.05 * Math.sin(time * 5.2);
  const ledBlink = 0.45 + 0.35 * Math.sin(time * 2.8);

  return (
    <group>
      {/* Worn oak bedroom plank floor + seams + baseboards + plaster walls */}
      <Box size={[8.6, 0.16, 7.2]} pos={[0, -0.08, -1.1]} color="#4A3A2E" />
      {Array.from({ length: 11 }).map((_, idx) => (
        <Box
          key={`bplank-${idx}`}
          size={[0.02, 0.01, 6.8]}
          pos={[-3.6 + idx * 0.72, 0.004, -1.1]}
          color="#35281F"
          shadow={false}
        />
      ))}
      <Box size={[8.6, 4.2, 0.18]} pos={[0, 2.05, -3.45]} color="#4E4A48" />
      <Box size={[0.18, 4.2, 7.2]} pos={[-3.55, 2.05, -1.1]} color="#454140" />
      <Box size={[0.18, 4.2, 7.2]} pos={[3.65, 2.05, -1.1]} color="#433F3E" />
      <RoomTrim w={8.2} d={6.9} h={4.05} backZ={-3.45} leftX={-3.55} color="#362A21" />
      <WallACUnit pos={[-2.15, 3.25, -3.30]} />

      {/* Tightly Closed Heavy Wooden Louver Window Shutters on back wall (blocking fresh air) */}
      <group position={[0.45, 2.08, -3.32]}>
        <Box size={[2.36, 1.88, 0.12]} pos={[0, 0, 0]} color="#3D3128" />
        <Box size={[2.52, 0.10, 0.22]} pos={[0, -0.96, 0.06]} color="#544234" />
        {[-0.56, 0.56].map((sx, sIdx) => (
          <group key={`shutter-wing-${sIdx}`} position={[sx, 0, 0.05]}>
            <Box size={[1.08, 1.74, 0.06]} pos={[0, 0, 0]} color="#4A3B30" />
            {Array.from({ length: 11 }).map((_, lIdx) => (
              <Box
                key={`slat-${sIdx}-${lIdx}`}
                size={[0.94, 0.055, 0.04]}
                pos={[0, 0.72 - lIdx * 0.144, 0.03]}
                rot={[0.32, 0, 0]}
                color="#3C2F26"
              />
            ))}
            {/* Faint cold cobalt streetlight slit leaking between closed slats */}
            <mesh position={[0, 0.15, 0.045]} layers={LAYER_FX}>
              <planeGeometry args={[0.88, 0.018]} />
              <meshBasicMaterial color="#8BA6CC" transparent opacity={0.34} />
            </mesh>
          </group>
        ))}
        {/* Brass shutter latch locked shut */}
        <Box size={[0.14, 0.05, 0.04]} pos={[0, -0.04, 0.10]} color="#9A8258" />
      </group>

      {/* Unmade Rumpled Wooden Bed on Left-Midground + Crooked Pillows + Twisted Duvet */}
      <group position={[-1.92, 0, -2.05]}>
        <Box size={[1.88, 0.36, 2.38]} pos={[0, 0.18, 0]} color="#5A4536" />
        <Box size={[1.86, 0.96, 0.12]} pos={[0, 0.56, -1.14]} color="#4E3B2E" />
        <Box size={[1.76, 0.20, 2.24]} pos={[0, 0.44, 0.02]} color="#CFC7B8" />
        {/* Tangled slate-indigo blanket bunched diagonally & spilling off the side */}
        <Box size={[1.48, 0.22, 1.45]} pos={[0.12, 0.56, 0.24]} rot={[0.04, 0.14, -0.06]} color="#4C5D76" />
        <Box size={[0.68, 0.34, 0.92]} pos={[0.74, 0.36, 0.36]} rot={[0.08, 0.06, -0.48]} color="#44546B" />
        <Box size={[0.92, 0.18, 0.64]} pos={[-0.24, 0.62, -0.35]} rot={[0.10, -0.22, 0.08]} color="#7D6A5C" />
        {/* Two askew pillows */}
        <Box size={[0.64, 0.16, 0.42]} pos={[-0.38, 0.60, -0.84]} rot={[0.14, 0.18, 0.06]} color="#DFD8CA" />
        <Box size={[0.58, 0.15, 0.40]} pos={[0.34, 0.58, -0.78]} rot={[0.08, -0.26, -0.10]} color="#C8C2B6" />
        {/* Kicked-off mismatched bedroom slippers & crumpled tissues on rug */}
        <Box size={[1.55, 0.02, 1.85]} pos={[1.18, 0.01, 0.35]} color="#5C534C" />
        <Box size={[0.13, 0.05, 0.26]} pos={[0.88, 0.035, 0.85]} rot={[0, 0.42, 0]} color="#8C6D54" />
        <Box size={[0.13, 0.05, 0.26]} pos={[1.22, 0.035, 1.06]} rot={[0, -0.65, 0]} color="#8C6D54" />
      </group>

      {/* Overloaded Wooden Desk on Right with 4 Cold Half-Drunk Mugs & Tangled Cables */}
      <group position={[1.42, 0, -2.28]}>
        <Box size={[1.82, 0.06, 0.82]} pos={[0, 0.74, 0]} color="#68503D" />
        {[-0.82, 0.82].map((lx, lIdx) => (
          <group key={`dleg-${lIdx}`} position={[lx, 0, 0]}>
            <Box size={[0.07, 0.74, 0.07]} pos={[0, 0.37, -0.34]} color="#4D3A2B" />
            <Box size={[0.07, 0.74, 0.07]} pos={[0, 0.37, 0.34]} color="#4D3A2B" />
          </group>
        ))}
        {/* Dark sleeping laptop + scattered paper stacks */}
        <Box size={[0.46, 0.02, 0.32]} pos={[-0.18, 0.78, 0.04]} rot={[0, 0.08, 0]} color="#2D333E" />
        <Box size={[0.46, 0.28, 0.018]} pos={[-0.18, 0.91, -0.11]} rot={[-0.24, 0.08, 0]} color="#232832" />
        <Box size={[0.32, 0.07, 0.24]} pos={[-0.64, 0.80, -0.08]} rot={[0, -0.18, 0]} color="#D6CEC0" />
        <Box size={[0.28, 0.05, 0.22]} pos={[-0.60, 0.86, -0.05]} rot={[0, 0.22, 0]} color="#BFB6A6" />

        {/* FOUR Half-Drunk Cold Mugs left from Monday to Thursday (zero steam!) */}
        {[
          { x: -0.54, z: 0.24, col: "#DDD5C7", r: 0.2 },
          { x: 0.26, z: 0.22, col: "#6D849A", r: -0.4 },
          { x: 0.48, z: 0.08, col: "#B66A56", r: 0.7 },
          { x: 0.66, z: 0.26, col: "#85947E", r: -0.1 },
        ].map((mug, mIdx) => (
          <group key={`cold-mug-${mIdx}`} position={[mug.x, 0.77, mug.z]} rotation={[0, mug.r, 0]}>
            <Cyl r={0.052} r2={0.058} h={0.115} pos={[0, 0.058, 0]} color={mug.col} />
            <Cyl r={0.046} h={0.01} pos={[0, 0.095, 0]} color="#3D2C22" />
            <Box size={[0.025, 0.07, 0.016]} pos={[0.062, 0.058, 0]} color={mug.col} />
          </group>
        ))}

        {/* Tangled Power Strip & Multi-Adapter Charging Cables spilling off desk onto floor */}
        <Box size={[0.34, 0.04, 0.09]} pos={[0.58, 0.79, -0.24]} rot={[0, -0.28, 0]} color="#DEDAD0" />
        <mesh position={[0.45, 0.815, -0.21]} layers={LAYER_FX}>
          <circleGeometry args={[0.012, 8]} />
          <meshBasicMaterial color="#D85C4A" transparent opacity={ledBlink} />
        </mesh>
        {[0, 1, 2, 3, 4].map((cIdx) => (
          <Cyl
            key={`cable-seg-${cIdx}`}
            r={0.008}
            h={0.42}
            pos={[0.52 + (cIdx - 2) * 0.07, 0.56 - (cIdx % 2) * 0.18, 0.22 + (cIdx % 3) * 0.08]}
            rot={[0.45 - cIdx * 0.16, 0.2 * cIdx, 0.35 - cIdx * 0.22]}
            color={cIdx % 2 === 0 ? "#242830" : "#C8C2B8"}
          />
        ))}
        {/* Floor power brick & knotted cord nest */}
        <Box size={[0.28, 0.045, 0.10]} pos={[0.48, 0.024, 0.48]} rot={[0, 0.36, 0]} color="#D6D0C4" />
        <Box size={[0.09, 0.05, 0.06]} pos={[0.54, 0.065, 0.48]} rot={[0, 0.36, 0]} color="#262A32" />

        {/* Low warm-amber desk lamp (kept gentle so head ink never blows out) */}
        <Cyl r={0.08} h={0.03} pos={[0.72, 0.785, -0.22]} color="#3A3530" />
        <Cyl r={0.014} h={0.38} pos={[0.70, 0.96, -0.20]} rot={[0, 0, 0.18]} color="#4A433C" />
        <Cyl r={0.11} r2={0.07} h={0.14} pos={[0.62, 1.12, -0.16]} rot={[0.2, 0, 0.42]} color="#B68B56" />
        <pointLight position={[0.48, 1.04, 0.08]} color="#FFD194" intensity={1.38 * lampHum} distance={4.8} decay={2} />
      </group>

      {/* THE "CHAIRDROBE": Wooden Chair Buried Under 5 Layers of Unfolded Coats & Clothes */}
      <group position={[0.92, 0, -0.96]} rotation={[0, -0.44, 0]}>
        <Box size={[0.48, 0.05, 0.48]} pos={[0, 0.45, 0]} color="#5C4433" />
        {[
          [-0.20, -0.20],
          [0.20, -0.20],
          [-0.20, 0.20],
          [0.20, 0.20],
        ].map(([cx, cz], idx) => (
          <Box key={`cleg-${idx}`} size={[0.05, 0.45, 0.05]} pos={[cx, 0.225, cz]} color="#483527" />
        ))}
        <Box size={[0.46, 0.52, 0.05]} pos={[0, 0.73, -0.21]} color="#5C4433" />
        {/* Stacked mountain of coats, hoodie, knit sweater & dangling sleeve */}
        <Box size={[0.54, 0.11, 0.50]} pos={[0.02, 0.53, 0.02]} rot={[0.04, 0.12, -0.05]} color="#4B5B6E" />
        <Box size={[0.50, 0.12, 0.46]} pos={[-0.03, 0.63, 0.00]} rot={[-0.05, -0.18, 0.06]} color="#7D5E4E" />
        <Box size={[0.48, 0.11, 0.44]} pos={[0.04, 0.73, -0.02]} rot={[0.06, 0.24, -0.04]} color="#687464" />
        <Box size={[0.44, 0.10, 0.38]} pos={[-0.02, 0.82, -0.04]} rot={[0.02, -0.14, 0.08]} color="#9E8B72" />
        <Box size={[0.42, 0.28, 0.14]} pos={[0, 0.90, -0.20]} rot={[0.12, 0.05, 0]} color="#3F4B5C" />
        {/* Dangling coat sleeve brushing the floor */}
        <Box size={[0.14, 0.36, 0.14]} pos={[0.26, 0.38, 0.14]} rot={[0.12, 0, -0.28]} color="#4B5B6E" />
      </group>

      {/* Stuffed bookshelf & stacked cardboard archive boxes in right background */}
      <StuffedBookshelf pos={[2.86, 0, -2.75]} rotY={-0.35} w={1.12} h={2.02} />

      {/* Overhead switched-off ceiling pendant (y = 2.65, high & clear of faces) */}
      <Cyl r={0.012} h={0.95} pos={[0, 3.35, -1.35]} color="#2A2623" />
      <Cyl r={0.22} r2={0.12} h={0.16} pos={[0, 2.82, -1.35]} color="#544C44" />

      {/* FOREGROUND HALF-OPEN WOODEN DOORFRAME (Outer left x = -2.12 so hero & room stay 100% unobstructed!) */}
      <group position={[-2.12, 0, 1.62]}>
        <Box size={[1.25, 3.85, 0.18]} pos={[-0.56, 1.92, 0]} color="#2F2823" />
        <Box size={[0.12, 3.85, 0.24]} pos={[0.10, 1.92, 0]} color="#46362A" />
        <Box size={[0.09, 0.14, 0.03]} pos={[-0.16, 1.24, 0.10]} color="#BFB7A8" />
        <group position={[0.10, 0, -0.04]} rotation={[0, -1.02, 0]}>
          <Box size={[0.82, 3.52, 0.06]} pos={[0.41, 1.76, 0]} color="#4E3B2D" />
          <Cyl r={0.028} h={0.10} pos={[0.70, 1.02, 0.05]} rot={[Math.PI / 2, 0, 0]} color="#9E865C" />
        </group>
      </group>
    </group>
  );
};

/**
 * Shot 02 — Evening Subway Exit & Drained Commuter Sidewalk:
 * Tiled subway stairwell portal emerging onto damp dusk sidewalk, continuous rushing grey commuters
 * (28m lane spans so zero pops), glowing streetlamp, apartment facade with iron grilles & AC units,
 * painterly dusk tree, overhead wires, and foreground iron subway railing on outer right.
 */
export const EveningSubwayExitDrainedCommuterWalkSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const puddleGlow = 0.18 + 0.04 * Math.sin(time * 2.3);

  return (
    <group>
      {/* Asphalt roadway + raised concrete sidewalk curb + damp slate paving slabs */}
      <Box size={[28.0, 0.24, 11.5]} pos={[0, -0.22, -1.5]} color="#232832" />
      <Box size={[28.0, 0.14, 5.4]} pos={[0, -0.07, -1.15]} color="#3C424E" />
      <Box size={[28.0, 0.16, 0.18]} pos={[0, -0.06, 1.52]} color="#525A68" />
      {Array.from({ length: 15 }).map((_, idx) => (
        <Box
          key={`pave-${idx}`}
          size={[0.025, 0.01, 5.2]}
          pos={[-8.4 + idx * 1.2, 0.004, -1.15]}
          color="#2C313B"
          shadow={false}
        />
      ))}

      {/* Subway Underground Stairwell Portal on Left-Midground */}
      <group position={[-2.55, 0, -1.65]}>
        {/* Concrete parapet walls & steel canopy hood over descending stairs */}
        <Box size={[2.65, 1.04, 0.18]} pos={[0, 0.52, -0.78]} color="#464E5C" />
        <Box size={[2.65, 1.04, 0.18]} pos={[0, 0.52, 0.78]} color="#4A5260" />
        <Box size={[0.18, 2.38, 1.74]} pos={[-1.26, 1.19, 0]} color="#39414E" />
        <Box size={[2.78, 0.14, 1.84]} pos={[-0.04, 2.42, 0]} rot={[0, 0, -0.06]} color="#313844" />
        {/* Descending steps glowing softly from underground fluorescent tunnel */}
        {Array.from({ length: 6 }).map((_, stIdx) => (
          <Box
            key={`sub-step-${stIdx}`}
            size={[0.36, 0.12, 1.38]}
            pos={[0.92 - stIdx * 0.34, -0.04 - stIdx * 0.12, 0]}
            color="#555E6E"
          />
        ))}
        {/* Handrail tube */}
        <Cyl r={0.022} h={2.25} pos={[0.05, 0.92, 0.68]} rot={[0, 0, -0.34]} color="#8892A2" />
        {/* Circular transit emblem lantern (pure geometric circle, zero text!) */}
        <Cyl r={0.22} h={0.08} pos={[1.22, 2.12, 0.78]} rot={[Math.PI / 2, 0, 0]} color="#2D3542" />
        <mesh position={[1.22, 2.12, 0.83]} layers={LAYER_FX}>
          <circleGeometry args={[0.17, 18]} />
          <meshBasicMaterial color="#7FA8D4" />
        </mesh>
        <pointLight position={[-0.35, 1.35, 0]} color="#B6D0F2" intensity={1.45} distance={5.2} decay={2} />
      </group>

      {/* Background Urban Apartment Facades + Painterly Dusk Trees + Streetlamp + Wires */}
      <UrbanApartmentFacade pos={[-3.8, 3.8, -5.65]} width={8.8} height={7.6} floors={3} cols={4} isNight seed={3202} />
      <UrbanApartmentFacade pos={[5.2, 3.8, -5.85]} width={9.2} height={7.6} floors={4} cols={4} isNight seed={3203} />
      <PainterlyTree pos={[2.35, 0, -3.55]} scale={1.05} seed={3211} mood="dusk" time={time} />
      <PainterlyTree pos={[-6.15, 0, -3.85]} scale={0.96} seed={3212} mood="dusk" time={time} />
      <StreetLampProp pos={[3.45, 0, -2.25]} height={4.3} lit />
      <OverheadWires spanX={16.0} y={4.55} zPositions={[-3.2, -4.8]} sag={0.34} />

      {/* Parked commuter bicycles along iron guardrail in background */}
      {[-0.25, 0.85, 1.75].map((bx, bIdx) => (
        <group key={`bike-${bIdx}`} position={[bx, 0, -2.95]} rotation={[0, 0.14 * (bIdx - 1), 0]}>
          <Cyl r={0.26} h={0.03} pos={[-0.34, 0.27, 0]} rot={[Math.PI / 2, 0, 0]} color="#323844" />
          <Cyl r={0.26} h={0.03} pos={[0.34, 0.27, 0]} rot={[Math.PI / 2, 0, 0]} color="#323844" />
          <Cyl r={0.018} h={0.68} pos={[0, 0.42, 0]} rot={[0, 0, 1.15]} color="#5C6A7E" />
          <Cyl r={0.018} h={0.48} pos={[-0.18, 0.48, 0]} rot={[0, 0, -0.25]} color="#5C6A7E" />
        </group>
      ))}

      {/* 5 Continuous Rushing Grey Commuter NPCs (>= 28m lane span so zero teleporting!) */}
      <ProceduralNPC lane={[[-14.0, 0, -2.15], [14.0, 0, -2.15]]} speed={1.18} time={time} seed={3221} isBlank />
      <ProceduralNPC lane={[[14.0, 0, -2.55], [-14.0, 0, -2.55]]} speed={1.06} time={time + 4.2} seed={3222} isBlank />
      <ProceduralNPC lane={[[-14.0, 0, -1.85], [14.0, 0, -1.85]]} speed={1.26} time={time + 9.1} seed={3223} isBlank />
      <ProceduralNPC lane={[[14.0, 0, -0.35], [-14.0, 0, -0.35]]} speed={1.12} time={time + 6.7} seed={3224} isBlank />
      <ProceduralNPC lane={[[-14.0, 0, -2.75], [14.0, 0, -2.75]]} speed={0.98} time={time + 12.5} seed={3225} isBlank />

      {/* Damp sidewalk reflection puddle */}
      <mesh position={[0.65, 0.008, -0.28]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.45, 0.58, 1]} layers={LAYER_FX}>
        <circleGeometry args={[0.72, 22]} />
        <meshBasicMaterial color="#9BB6DA" transparent opacity={puddleGlow} />
      </mesh>

      {/* FOREGROUND BOKEH TRANSIT BOLLARD & RAILING ON OUTER RIGHT (x = 2.18) */}
      <group position={[2.18, 0, 1.78]}>
        <Cyl r={0.075} h={0.98} pos={[0, 0.49, 0]} color="#232934" />
        <Cyl r={0.085} h={0.08} pos={[0, 0.96, 0]} color="#3A4352" />
        <Box size={[0.95, 0.05, 0.05]} pos={[0.48, 0.86, 0]} color="#2A313E" />
      </group>
    </group>
  );
};

/**
 * Shot 04 — Kitchen Sink Piled with Unwashed Bowls & Takeout Boxes Under Cold Fridge Light:
 * Half-open refrigerator on right spilling cool pale-blue light across stacked shelves,
 * stainless sink choked with 7 unwashed bowls/plates/pan, 3 empty takeout containers on counter,
 * dark switched-off stove, hanging utensils, and foreground kitchen doorframe on outer left.
 */
export const ColdFridgeLightUnwashedSinkTakeoutKitchenSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const fridgeHum = 0.94 + 0.04 * Math.sin(time * 7.5);
  const tapDropY = 1.06 - ((time * 0.55) % 0.24);

  return (
    <group>
      {/* Cool dark ceramic kitchen floor tiles + walls + baseboards */}
      <Box size={[8.2, 0.16, 6.8]} pos={[0, -0.08, -1.1]} color="#333842" />
      {Array.from({ length: 10 }).map((_, tx) => (
        <Box
          key={`kfloor-${tx}`}
          size={[0.02, 0.01, 6.4]}
          pos={[-3.4 + tx * 0.76, 0.004, -1.1]}
          color="#242830"
          shadow={false}
        />
      ))}
      <Box size={[8.2, 4.1, 0.18]} pos={[0, 2.02, -3.25]} color="#424956" />
      <Box size={[0.18, 4.1, 6.8]} pos={[-3.45, 2.02, -1.1]} color="#39404C" />
      <Box size={[0.18, 4.1, 6.8]} pos={[3.55, 2.02, -1.1]} color="#373E4A" />
      <RoomTrim w={7.9} d={6.5} h={4.0} backZ={-3.25} leftX={-3.45} color="#282E38" />

      {/* Long Kitchen Counter & Overflowing Stainless Sink on Back-Left */}
      <group position={[-0.65, 0, -2.68]}>
        <Box size={[4.35, 0.90, 0.74]} pos={[0, 0.45, 0]} color="#3E444F" />
        <Box size={[4.45, 0.06, 0.78]} pos={[0, 0.92, 0.02]} color="#9AA2AE" />
        {[-1.58, -0.79, 0.0, 0.79, 1.58].map((cx, cIdx) => (
          <group key={`scab-${cIdx}`} position={[cx, 0.44, 0.38]}>
            <Box size={[0.74, 0.76, 0.03]} pos={[0, 0, 0]} color="#49505D" />
            <Box size={[0.14, 0.024, 0.03]} pos={[0, 0.28, 0.025]} color="#7D8592" />
          </group>
        ))}

        {/* Backsplash tile seams + hanging ladle/spatula rail */}
        <Box size={[4.35, 0.88, 0.04]} pos={[0, 1.38, -0.34]} color="#566070" />
        {Array.from({ length: 13 }).map((_, bIdx) => (
          <Box
            key={`kbs-${bIdx}`}
            size={[0.015, 0.86, 0.045]}
            pos={[-1.95 + bIdx * 0.32, 1.38, -0.335]}
            color="#3F4754"
            shadow={false}
          />
        ))}
        <Cyl r={0.012} h={1.55} pos={[-1.15, 1.56, -0.29]} rot={[0, 0, Math.PI / 2]} color="#858E9C" />
        {[-1.55, -1.25, -0.95, -0.65].map((ux, uIdx) => (
          <Box key={`utensil-${uIdx}`} size={[0.04, 0.26, 0.02]} pos={[ux, 1.40, -0.28]} color="#2B303A" />
        ))}

        {/* Recessed Sink Basin + Gooseneck Faucet + Slow Leaking Water Droplet */}
        <Box size={[1.18, 0.05, 0.56]} pos={[0.25, 0.935, 0.02]} color="#687280" />
        <Cyl r={0.018} h={0.34} pos={[0.25, 1.12, -0.20]} color="#9BA4B2" />
        <Cyl r={0.016} h={0.18} pos={[0.25, 1.26, -0.12]} rot={[1.15, 0, 0]} color="#9BA4B2" />
        <mesh position={[0.25, tapDropY, -0.03]} layers={LAYER_FX}>
          <circleGeometry args={[0.014, 10]} />
          <meshBasicMaterial color="#C8E0FA" transparent opacity={0.78} />
        </mesh>

        {/* PILE OF UNWASHED BOWLS, CROOKED PLATES, FRYING PAN & CHOPSTICKS IN SINK */}
        {[
          { x: 0.02, y: 0.98, z: 0.04, r: 0.12, tilt: 0.14, col: "#D8D2C6" },
          { x: 0.05, y: 1.04, z: 0.02, r: 0.12, tilt: -0.22, col: "#CBC4B6" },
          { x: 0.01, y: 1.10, z: 0.05, r: 0.11, tilt: 0.28, col: "#E2DDD2" },
          { x: 0.36, y: 0.99, z: -0.02, r: 0.13, tilt: -0.18, col: "#BFC8D2" },
          { x: 0.39, y: 1.06, z: 0.01, r: 0.12, tilt: 0.24, col: "#D6D0C4" },
          { x: 0.56, y: 1.02, z: 0.06, r: 0.15, tilt: 0.62, col: "#CCC6BA" },
          { x: -0.18, y: 0.99, z: 0.08, r: 0.16, tilt: -0.08, col: "#323740" },
        ].map((d, dIdx) => (
          <Cyl
            key={`dirty-dish-${dIdx}`}
            r={d.r}
            h={0.06}
            pos={[d.x, d.y, d.z]}
            rot={[d.tilt * 0.4, 0, d.tilt]}
            color={d.col}
          />
        ))}
        {/* Frying pan handle & sticking-up chopsticks */}
        <Box size={[0.26, 0.025, 0.035]} pos={[-0.38, 1.03, 0.14]} rot={[0, 0.3, 0.12]} color="#23272E" />
        <Box size={[0.014, 0.24, 0.014]} pos={[0.08, 1.18, 0.06]} rot={[0.2, 0, 0.36]} color="#6E523C" />
        <Box size={[0.014, 0.24, 0.014]} pos={[0.42, 1.16, 0.02]} rot={[-0.18, 0, -0.32]} color="#6E523C" />

        {/* 3 Stacked Disposable Takeout Containers & Cold Cups on Counter */}
        <group position={[1.28, 0.95, 0.06]}>
          <Box size={[0.32, 0.08, 0.24]} pos={[0, 0.04, 0]} rot={[0, 0.12, 0]} color="#C8B69A" />
          <Box size={[0.30, 0.07, 0.22]} pos={[0.03, 0.115, -0.02]} rot={[0, -0.22, 0]} color="#DDD6C8" />
          <Box size={[0.28, 0.03, 0.20]} pos={[0.08, 0.17, 0.03]} rot={[0.14, 0.34, -0.18]} color="#E6E0D4" />
          <Cyl r={0.055} r2={0.042} h={0.16} pos={[0.34, 0.08, 0.08]} color="#D6D2CA" />
          <Cyl r={0.006} h={0.22} pos={[0.34, 0.14, 0.08]} rot={[0, 0, 0.18]} color="#8C6254" />
        </group>

        {/* Upper cabinets & dark range hood */}
        <Box size={[1.15, 0.42, 0.48]} pos={[-1.25, 2.18, -0.12]} color="#4A5260" />
        <Box size={[2.35, 0.78, 0.38]} pos={[0.72, 2.34, -0.16]} color="#3F4652" />
      </group>

      {/* HALF-OPEN REFRIGERATOR ON RIGHT CASTING COLD PALE-BLUE LIGHT ACROSS HERO & SINK */}
      <group position={[2.12, 0, -1.92]} rotation={[0, -0.32, 0]}>
        <Box size={[0.94, 2.02, 0.78]} pos={[0, 1.01, 0]} color="#6E7784" />
        {/* Glowing cold interior cavity */}
        <Box size={[0.82, 1.18, 0.66]} pos={[0, 1.32, 0.06]} color="#DCEBFA" emissive="#9EC4EC" emissiveIntensity={0.55 * fridgeHum} />
        {[0.96, 1.28, 1.60].map((sy, sIdx) => (
          <group key={`fshelf-${sIdx}`} position={[0, sy, 0.14]}>
            <Box size={[0.78, 0.02, 0.54]} pos={[0, 0, 0]} color="#96B2CC" />
            <Box size={[0.16, 0.22, 0.14]} pos={[-0.22, 0.12, 0.04]} color={sIdx === 0 ? "#6C8BA8" : "#C8A878"} />
            <Cyl r={0.065} h={0.18} pos={[0.16, 0.10, 0.06]} color="#8DA294" />
          </group>
        ))}
        {/* Open upper fridge door swung outward toward camera-right */}
        <group position={[0.45, 1.32, 0.39]} rotation={[0, 1.18, 0]}>
          <Box size={[0.90, 1.22, 0.07]} pos={[-0.45, 0, 0]} color="#788290" />
          <Box size={[0.76, 0.08, 0.10]} pos={[-0.45, -0.25, -0.06]} color="#9BA8B8" />
          <Cyl r={0.05} h={0.22} pos={[-0.32, -0.14, -0.07]} color="#5C7690" />
        </group>
        {/* Closed bottom freezer drawer */}
        <Box size={[0.92, 0.68, 0.06]} pos={[0, 0.36, 0.40]} color="#68717E" />
        <pointLight position={[-0.25, 1.34, 0.68]} color="#B8DAFF" intensity={1.85 * fridgeHum} distance={5.8} decay={2} />
      </group>

      {/* Overflowing small pedal waste bin beside counter */}
      <Cyl r={0.18} h={0.46} pos={[1.38, 0.23, -2.35]} color="#4E5562" />
      <Box size={[0.20, 0.12, 0.18]} pos={[1.38, 0.49, -2.34]} rot={[0.2, 0.4, -0.18]} color="#CFC7B8" />

      {/* FOREGROUND PARTITION JAMB ON OUTER LEFT (x = -2.18) */}
      <group position={[-2.18, 0, 1.58]}>
        <Box size={[1.18, 3.85, 0.20]} pos={[-0.48, 1.92, 0]} color="#222730" />
        <Box size={[0.10, 3.85, 0.24]} pos={[0.12, 1.92, 0]} color="#303642" />
      </group>
    </group>
  );
};

/**
 * Shot 05 — Low-Angle Apartment Entryway Stacked with Unopened Cardboard Parcels & Scattered Shoes:
 * 5 sealed kraft delivery boxes stacked untouched by the wall, 4 pairs of crooked shoes kicked off on
 * stone genkan floor, coat rack weighed down with heavy jackets & tote bags, key bowl & utility bills.
 */
export const EntrywayUnopenedParcelsScatteredShoesSet: React.FC<{ time: number }> = ({ time }) => {
  const hallSconce = 0.95 + 0.03 * Math.sin(time * 3.6);

  return (
    <group>
      {/* Sunken slate genkan entryway tiles + raised wooden corridor platform (y = 0.14) */}
      <Box size={[7.6, 0.14, 6.6]} pos={[0, -0.07, -0.9]} color="#363940" />
      <Box size={[5.6, 0.14, 4.4]} pos={[0.82, 0.07, -1.65]} color="#523F31" />
      <Box size={[7.6, 4.1, 0.18]} pos={[0, 2.02, -3.25]} color="#524C46" />
      <Box size={[0.18, 4.1, 6.6]} pos={[-2.75, 2.02, -0.9]} color="#48423D" />
      <Box size={[0.18, 4.1, 6.6]} pos={[3.35, 2.02, -0.9]} color="#453F3A" />
      <RoomTrim w={7.3} d={6.3} h={4.0} backZ={-3.25} leftX={-2.75} color="#382B22" />

      {/* Heavy Apartment Front Door on Left with Brass Deadbolt, Chain & Mail Slot */}
      <group position={[-2.62, 0, -0.75]} rotation={[0, Math.PI / 2, 0]}>
        <Box size={[1.42, 2.72, 0.10]} pos={[0, 1.36, 0]} color="#3D3128" />
        <Box size={[1.14, 1.06, 0.04]} pos={[0, 1.90, 0.04]} color="#493B30" />
        <Box size={[1.14, 0.94, 0.04]} pos={[0, 0.68, 0.04]} color="#493B30" />
        <Cyl r={0.032} h={0.11} pos={[0.48, 1.18, 0.07]} rot={[Math.PI / 2, 0, 0]} color="#A68E62" />
        <Box size={[0.34, 0.07, 0.04]} pos={[0, 1.12, 0.06]} color="#7D6C52" />
      </group>

      {/* STACK OF 5 UNOPENED CARDBOARD DELIVERY PARCELS (Still sealed with packing tape!) */}
      <group position={[-1.62, 0, -2.28]}>
        {[
          { x: 0.0, y: 0.19, z: 0.0, w: 0.58, h: 0.38, d: 0.46, r: 0.06, col: "#9E7E5B" },
          { x: 0.03, y: 0.54, z: -0.02, w: 0.50, h: 0.32, d: 0.40, r: -0.14, col: "#AC8B66" },
          { x: -0.02, y: 0.83, z: 0.01, w: 0.42, h: 0.26, d: 0.34, r: 0.18, col: "#947553" },
          { x: 0.56, y: 0.15, z: 0.14, w: 0.46, h: 0.30, d: 0.38, r: 0.24, col: "#A68560" },
          { x: 0.54, y: 0.41, z: 0.12, w: 0.36, h: 0.22, d: 0.30, r: -0.08, col: "#B59570" },
        ].map((bx, pIdx) => (
          <group key={`parcel-${pIdx}`} position={[bx.x, bx.y, bx.z]} rotation={[0, bx.r, 0]}>
            <Box size={[bx.w, bx.h, bx.d]} pos={[0, 0, 0]} color={bx.col} />
            {/* Sealed brown packing tape strip across top seam & blank white shipping sticker */}
            <Box size={[bx.w + 0.01, 0.012, 0.06]} pos={[0, bx.h / 2 + 0.004, 0]} color="#7A5D3E" shadow={false} />
            <Box size={[0.14, 0.09, 0.008]} pos={[0.08, 0.02, bx.d / 2 + 0.005]} color="#E4DDD0" shadow={false} />
          </group>
        ))}
      </group>

      {/* Low Wooden Shoe Cabinet Overloaded with Unopened Envelopes, Keys & Tangled Earbuds */}
      <group position={[-0.25, 0.14, -2.72]}>
        <Box size={[1.48, 0.88, 0.46]} pos={[0, 0.44, 0]} color="#594334" />
        <Box size={[1.54, 0.05, 0.50]} pos={[0, 0.90, 0.02]} color="#6C5340" />
        <Cyl r={0.12} h={0.04} pos={[-0.42, 0.94, 0.04]} color="#C8C0B0" />
        <Box size={[0.28, 0.08, 0.18]} pos={[0.18, 0.96, 0.02]} rot={[0, -0.18, 0]} color="#DCD4C4" />
        <Box size={[0.26, 0.06, 0.17]} pos={[0.22, 1.03, 0.04]} rot={[0, 0.22, 0]} color="#C6BEB0" />
      </group>

      {/* Wall Coat Hook Rail Heavy with 3 Bulky Coats & Hanging Canvas Tote */}
      <group position={[1.65, 1.88, -3.08]}>
        <Box size={[1.45, 0.10, 0.05]} pos={[0, 0, 0]} color="#4D3A2C" />
        {[-0.48, 0.0, 0.48].map((hx, hIdx) => (
          <group key={`coat-${hIdx}`} position={[hx, -0.44, 0.10]}>
            <Cyl r={0.018} h={0.08} pos={[0, 0.44, -0.05]} rot={[Math.PI / 2, 0, 0]} color="#8C7858" />
            <Box
              size={[0.36, 0.86, 0.16]}
              pos={[0, 0, 0]}
              rot={[0, 0, (hIdx - 1) * 0.05]}
              color={hIdx === 0 ? "#465568" : hIdx === 1 ? "#6E5A4B" : "#5A6658"}
            />
          </group>
        ))}
      </group>

      {/* SCATTERED CROOKED SHOES ACROSS GENKAN ENTRY MAT (Kicked off in sheer exhaustion) */}
      <Box size={[1.45, 0.02, 0.78]} pos={[-0.65, 0.01, -1.05]} color="#554E47" />
      {[
        { x: -1.02, z: -1.12, r: 0.48, col: "#5E4536" },
        { x: -0.74, z: -0.94, r: -0.32, col: "#5E4536" },
        { x: -0.42, z: -1.24, r: 1.12, col: "#445162" },
        { x: -0.18, z: -0.88, r: -0.84, col: "#445162" },
        { x: -1.28, z: -0.76, r: 0.18, col: "#7A7266" },
      ].map((sh, sIdx) => (
        <group key={`mess-shoe-${sIdx}`} position={[sh.x, 0.02, sh.z]} rotation={[0, sh.r, 0]}>
          <Box size={[0.125, 0.075, 0.28]} pos={[0, 0.038, 0]} color={sh.col} />
          <Box size={[0.115, 0.055, 0.12]} pos={[0, 0.08, -0.06]} color="#362E2A" />
        </group>
      ))}

      {/* Warm muted hallway sconce high on wall (y = 2.52) */}
      <Box size={[0.16, 0.26, 0.14]} pos={[0.62, 2.52, -3.10]} color="#9E8256" />
      <mesh position={[0.62, 2.52, -3.01]} layers={LAYER_FX}>
        <planeGeometry args={[0.12, 0.18]} />
        <meshBasicMaterial color="#FFE0AA" transparent opacity={hallSconce} />
      </mesh>
      <pointLight position={[0.48, 2.24, -1.92]} color="#FFD294" intensity={1.48 * hallSconce} distance={5.6} decay={2} />

      {/* FOREGROUND UMBRELLA STAND & CORRIDOR EDGE ON OUTER RIGHT (x = 2.04) */}
      <group position={[2.04, 0, 1.56]}>
        <Cyl r={0.16} h={0.56} pos={[0, 0.28, 0]} color="#2A2D34" />
        <Cyl r={0.03} h={0.86} pos={[-0.04, 0.52, 0.02]} rot={[0.14, 0, -0.16]} color="#3F4D5E" />
      </group>
    </group>
  );
};

/**
 * Shot 06 — Chiaroscuro Closed-Shutter Bedroom Corner of Delayed Promises ("Để mai đỡ mệt rồi tính"):
 * Diagonal window-slat shadow bars across the wall, overflowing woven laundry basket, unpacked tote bags,
 * corkboard of postponed sticky notes, floor lamp casting warm low pool, hero seated tiredly on wooden stool.
 */
export const ClosedShuttersDelayedPromisesCornerSet: React.FC<{ time: number }> = ({ time }) => {
  const shadeGlow = 0.93 + 0.04 * Math.sin(time * 2.9);

  return (
    <group>
      {/* Timber bedroom floor + woven corner rug + textured walls */}
      <Box size={[8.2, 0.16, 6.8]} pos={[0, -0.08, -1.0]} color="#46372B" />
      <Box size={[3.2, 0.02, 2.4]} pos={[0.15, 0.01, -0.95]} color="#5E544B" />
      <Box size={[8.2, 4.15, 0.18]} pos={[0, 2.04, -3.18]} color="#534C46" />
      <Box size={[0.18, 4.15, 6.8]} pos={[-3.35, 2.04, -1.0]} color="#49433E" />
      <Box size={[0.18, 4.15, 6.8]} pos={[3.45, 2.04, -1.0]} color="#46403B" />
      <RoomTrim w={7.9} d={6.5} h={4.02} backZ={-3.18} leftX={-3.35} color="#362A21" />

      {/* Diagonal Chiaroscuro Shutter Shadow Slats Cast Across Back Wall (LAYER_FX) */}
      {Array.from({ length: 7 }).map((_, gIdx) => (
        <mesh
          key={`gobo-${gIdx}`}
          position={[-0.85 + gIdx * 0.14, 2.38 - gIdx * 0.19, -3.06]}
          rotation={[0, 0, -0.24]}
          layers={LAYER_FX}
        >
          <planeGeometry args={[1.95, 0.075]} />
          <meshBasicMaterial color="#9EB2CC" transparent opacity={0.14} />
        </mesh>
      ))}

      {/* Wall Corkboard of Postponed Sticky Notes (pure colored rectangles on LAYER_FX, zero text!) */}
      <WallPosterCluster pos={[-0.35, 2.18, -3.06]} />

      {/* Overflowing Woven Laundry Hamper + Spilled Shirts & Canvas Tote Bags on Left */}
      <group position={[-1.58, 0, -1.78]}>
        <Cyl r={0.28} r2={0.33} h={0.64} pos={[0, 0.32, 0]} color="#8C7458" />
        <Box size={[0.38, 0.16, 0.34]} pos={[-0.04, 0.68, 0.02]} rot={[0.12, 0.24, -0.14]} color="#5B6E84" />
        <Box size={[0.34, 0.14, 0.30]} pos={[0.08, 0.74, -0.04]} rot={[-0.1, -0.3, 0.18]} color="#C8BEB0" />
        <Box size={[0.26, 0.24, 0.12]} pos={[0.26, 0.56, 0.18]} rot={[0.2, 0.1, -0.46]} color="#8E5E52" />
        {/* Two slumped canvas tote bags & half-zipped backpack on floor beside hamper */}
        <Box size={[0.36, 0.38, 0.22]} pos={[0.56, 0.19, 0.24]} rot={[0.08, 0.32, -0.14]} color="#B8AE9C" />
        <Box size={[0.38, 0.44, 0.26]} pos={[-0.54, 0.22, 0.32]} rot={[-0.12, -0.24, 0.08]} color="#485260" />
      </group>

      {/* Low Wooden Stool/Chair Where Hero Sits at Center-Right (seat y = 0.45 -> hero pos[1] = 0.10) */}
      <group position={[0.36, 0, -0.92]}>
        <Box size={[0.48, 0.05, 0.46]} pos={[0, 0.45, 0]} color="#5D4634" />
        {[
          [-0.19, -0.18],
          [0.19, -0.18],
          [-0.19, 0.18],
          [0.19, 0.18],
        ].map(([lx, lz], idx) => (
          <Box key={`sleg-${idx}`} size={[0.05, 0.45, 0.05]} pos={[lx, 0.225, lz]} color="#493628" />
        ))}
      </group>

      {/* Nightstand with Faint Standby Phone Glow (<= 0.28) + Half-Empty Water Glass + Pill/Vitamin Bottle */}
      <group position={[1.48, 0, -1.62]}>
        <Box size={[0.62, 0.58, 0.48]} pos={[0, 0.29, 0]} color="#564132" />
        <Box size={[0.52, 0.20, 0.03]} pos={[0, 0.40, 0.24]} color="#483629" />
        <Cyl r={0.016} h={0.03} pos={[0, 0.40, 0.26]} rot={[Math.PI / 2, 0, 0]} color="#9E855C" />
        <Box size={[0.15, 0.016, 0.085]} pos={[-0.12, 0.59, 0.06]} rot={[0, 0.26, 0]} color="#222730" />
        <mesh position={[-0.12, 0.601, 0.06]} rotation={[-Math.PI / 2, 0, 0.26]} layers={LAYER_FX}>
          <planeGeometry args={[0.12, 0.065]} />
          <meshBasicMaterial color="#8AB4E8" transparent opacity={0.28} />
        </mesh>
        <Cyl r={0.044} h={0.12} pos={[0.14, 0.64, -0.04]} color="#B6C8D8" />
        <Cyl r={0.028} h={0.08} pos={[0.22, 0.62, 0.10]} color="#C89E68" />
      </group>

      {/* Warm Standing Linen-Shade Floor Lamp on Right (shade at y = 1.68, away from hero head) */}
      <group position={[2.08, 0, -2.15]}>
        <Cyl r={0.18} h={0.04} pos={[0, 0.02, 0]} color="#3A332D" />
        <Cyl r={0.018} h={1.58} pos={[0, 0.81, 0]} color="#4A4139" />
        <Cyl r={0.24} r2={0.16} h={0.34} pos={[0, 1.68, 0]} color="#D6C29E" emissive="#C89A58" emissiveIntensity={0.32 * shadeGlow} />
        <pointLight position={[-0.25, 1.56, 0.35]} color="#FFD296" intensity={1.55 * shadeGlow} distance={5.4} decay={2} />
      </group>

      {/* Stuffed Bookshelf with Unsorted Paper Piles on Far Right */}
      <StuffedBookshelf pos={[2.75, 0, -1.15]} rotY={-Math.PI / 2} w={1.14} h={2.02} />

      {/* FOREGROUND BOKEH BOOKCASE FRAME ON OUTER LEFT (x = -2.14) */}
      <group position={[-2.14, 0, 1.64]}>
        <Box size={[0.52, 2.45, 0.42]} pos={[0, 1.22, 0]} color="#2B231D" />
        <Box size={[0.42, 0.28, 0.32]} pos={[0.04, 1.48, 0.04]} color="#3D4B5E" />
      </group>
    </group>
  );
};
