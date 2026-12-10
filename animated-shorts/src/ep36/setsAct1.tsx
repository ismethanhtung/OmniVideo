// EP36 Act I — Auteur Flagship v2.12 (>= 600 Lines of Substantive 3D World-Building, Zero Furniture Clipping)
// Topic: "Sự kiệt sức của việc ‘tự giám sát bản thân’" (Hyper-Reflexivity & 2 AM Rumination Loop)
// Shots 01, 02, 04, 05, 06 (Shot 03 is <PsychologyConceptPlate motif="midnight-tribunal" />)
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
  DrinkMugProp,
  OverheadWires,
  ProceduralNPC,
  RoomTrim,
  StuffedBookshelf,
  UrbanApartmentFacade,
  WallACUnit,
  WallPosterCluster,
} from "../engine/ling/decor3d";

export const twoAmBedroomCobaltLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#1B2232",
  fogNear: 6.2,
  fogFar: 25,
  sun: { pos: [-2.8, 4.8, 2.4], color: "#9CB4D8", intensity: 0.88, shadow: 12 },
  hemi: { sky: "#566A8C", ground: "#20242E", intensity: 0.54 },
  exposure: 0.92,
  bloom: 0.46,
  aperture: 0.42,
};

export const afternoonCafeFlashbackLook: Look = {
  ...nostalgicDuskLook,
  fog: "#2E2726",
  fogNear: 6.0,
  fogFar: 24,
  sun: { pos: [2.6, 4.6, 2.5], color: "#EABFA0", intensity: 1.14, shadow: 12 },
  hemi: { sky: "#8E7E78", ground: "#302622", intensity: 0.60 },
  exposure: 0.95,
  bloom: 0.50,
  aperture: 0.44,
};

export const backstageVanityTribunalLook: Look = {
  ...melancholyAlleyLook,
  fog: "#261E22",
  fogNear: 5.8,
  fogFar: 23,
  sun: { pos: [-1.8, 4.6, 2.6], color: "#F0C48C", intensity: 1.08, shadow: 12 },
  hemi: { sky: "#7E6C6A", ground: "#281F20", intensity: 0.56 },
  exposure: 0.94,
  bloom: 0.52,
  aperture: 0.44,
};

export const officeElevatorLobbyDuskLook: Look = {
  ...mutedOfficeLook,
  fog: "#202834",
  fogNear: 6.4,
  fogFar: 26,
  sun: { pos: [2.4, 5.0, 2.8], color: "#B2C4DC", intensity: 0.94, shadow: 13 },
  hemi: { sky: "#62748E", ground: "#242A33", intensity: 0.58 },
  exposure: 0.94,
  bloom: 0.48,
  aperture: 0.38,
};

export const bathroomColdSinkTwoAmLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#1D2632",
  fogNear: 5.4,
  fogFar: 21,
  sun: { pos: [-1.4, 4.2, 2.4], color: "#B6CCE4", intensity: 0.92, shadow: 11 },
  hemi: { sky: "#5C708A", ground: "#20262E", intensity: 0.55 },
  exposure: 0.92,
  bloom: 0.48,
  aperture: 0.44,
};

/**
 * Shot 01 — 02:14 AM Cobalt Bedroom Overlooking a Sleeping Dark City:
 * Low wooden platform bed (mattressTopY = 0.44, bedZ = -1.26, depth = 1.48 => frontEdgeZ = -0.52)
 * so hero seated at z = -0.58, y = 0.10 sits cleanly on front edge with zero mattress clipping.
 */
export const TwoAmBedroomSleepingCityWindowSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const curtainSway = Math.sin(time * 1.15) * 0.03;
  const clockColonBlink = Math.sin(time * Math.PI * 2) > 0 ? 0.82 : 0.24;

  return (
    <group>
      {/* Distant midnight indigo sky backdrop + sleeping apartment blocks outside casement window */}
      <mesh position={[0, 4.2, -14.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#141C2B" />
      </mesh>
      <mesh position={[-2.1, 4.6, -13.8]} layers={LAYER_FX}>
        <circleGeometry args={[0.38, 24]} />
        <meshBasicMaterial color="#DCE6F8" transparent opacity={0.78} />
      </mesh>
      <UrbanApartmentFacade pos={[-1.4, 3.8, -8.8]} width={10.2} height={7.6} seed={3601} isNight floors={4} cols={5} />
      <OverheadWires y={4.25} spanX={10.5} zPositions={[-5.6, -6.8]} sag={0.28} />

      {/* Warm worn oak bedroom floorboards + plank seams + walls + ceiling trim */}
      <Box size={[8.6, 0.16, 7.2]} pos={[0, -0.08, -1.0]} color="#3A2F2A" />
      {Array.from({ length: 12 }).map((_, pIdx) => (
        <Box
          key={`bplank-${pIdx}`}
          size={[0.02, 0.008, 6.8]}
          pos={[-3.85 + pIdx * 0.7, 0.004, -1.0]}
          color="#28201C"
          shadow={false}
        />
      ))}
      <Box size={[3.15, 4.2, 0.18]} pos={[-2.72, 2.05, -3.35]} color="#353E4E" />
      <Box size={[2.75, 4.2, 0.18]} pos={[2.92, 2.05, -3.35]} color="#353E4E" />
      <Box size={[3.2, 1.05, 0.18]} pos={[0.20, 0.52, -3.35]} color="#323B4A" />
      <Box size={[3.2, 0.95, 0.18]} pos={[0.20, 3.68, -3.35]} color="#323B4A" />
      <Box size={[0.18, 4.2, 7.2]} pos={[-3.95, 2.05, -1.0]} color="#303847" />
      <Box size={[0.18, 4.2, 7.2]} pos={[4.05, 2.05, -1.0]} color="#2E3645" />
      <RoomTrim w={8.0} d={6.8} h={4.1} backZ={-3.35} leftX={-3.95} color="#26201D" />

      {/* Open Casement Bedroom Window Looking Out at Dark Sleeping Towers */}
      <group position={[0.20, 2.12, -3.26]}>
        <Box size={[3.04, 0.10, 0.22]} pos={[0, 1.10, 0.04]} color="#5A4B3E" />
        <Box size={[3.14, 0.10, 0.28]} pos={[0, -1.10, 0.08]} color="#685646" />
        <Box size={[0.10, 2.28, 0.20]} pos={[-1.48, 0, 0.04]} color="#5A4B3E" />
        <Box size={[0.10, 2.28, 0.20]} pos={[1.48, 0, 0.04]} color="#5A4B3E" />
        <Box size={[0.07, 2.16, 0.12]} pos={[0, 0, 0.02]} color="#4E4035" />
        {/* Left & right casement sashes swung slightly inward */}
        <group position={[-1.44, 0, 0.08]} rotation={[0, 0.34, 0]}>
          <Box size={[0.68, 2.08, 0.05]} pos={[0.34, 0, 0]} color="#524438" />
          <mesh position={[0.34, 0, 0.03]} layers={LAYER_FX}>
            <planeGeometry args={[0.54, 1.88]} />
            <meshBasicMaterial color="#6D8CB8" transparent opacity={0.14} />
          </mesh>
        </group>
        <group position={[1.44, 0, 0.08]} rotation={[0, -0.28, 0]}>
          <Box size={[0.68, 2.08, 0.05]} pos={[-0.34, 0, 0]} color="#524438" />
          <mesh position={[-0.34, 0, 0.03]} layers={LAYER_FX}>
            <planeGeometry args={[0.54, 1.88]} />
            <meshBasicMaterial color="#6D8CB8" transparent opacity={0.14} />
          </mesh>
        </group>
        {/* Curtain rod & gently breathing linen drapes */}
        <Cyl r={0.022} h={3.85} pos={[0, 1.28, 0.18]} rot={[0, 0, Math.PI / 2]} color="#2A2624" />
        {([-1, 1] as const).map((side) => (
          <group key={`drape-${side}`} position={[side * 1.56, -0.16, 0.18]} rotation={[0, 0, curtainSway * side]}>
            {[0, 1, 2, 3].map((fIdx) => (
              <Box
                key={`fold-${side}-${fIdx}`}
                size={[0.14, 2.68, 0.09 + (fIdx % 2) * 0.03]}
                pos={[(fIdx - 1.5) * 0.12, 0, (fIdx % 2) * 0.025]}
                color={fIdx % 2 === 0 ? "#4D5A70" : "#3E4A5E"}
              />
            ))}
          </group>
        ))}
      </group>

      {/* Low Platform Wooden Bed (mattress top strictly at y = 0.44, front edge at z = -0.52!) */}
      <group position={[0.42, 0, -1.26]}>
        {/* Solid oak bed platform & recessed legs */}
        <Box size={[2.48, 0.26, 1.48]} pos={[0, 0.13, 0]} color="#544032" />
        <Box size={[0.12, 1.08, 1.50]} pos={[-1.22, 0.54, 0]} color="#4A382B" />
        {[0.74, 0.88, 1.02].map((hy, hIdx) => (
          <Box key={`hbar-${hIdx}`} size={[0.06, 0.06, 1.36]} pos={[-1.18, hy, 0]} color="#5E4838" />
        ))}
        {/* Mattress (top = 0.26 + 0.18 = 0.44) + rumpled slate-blue sheet + kicked-back blanket */}
        <Box size={[2.36, 0.18, 1.40]} pos={[0, 0.35, 0]} color="#53657E" />
        <Box size={[0.96, 0.08, 1.34]} pos={[0.62, 0.46, -0.02]} rot={[0, 0.05, 0]} color="#7D6B5D" />
        <Box size={[0.58, 0.07, 0.86]} pos={[0.24, 0.46, -0.22]} rot={[0, -0.18, 0.04]} color="#8C7766" />
        {/* Two dented pillows on left headboard side */}
        <Box size={[0.54, 0.13, 0.62]} pos={[-0.86, 0.49, -0.32]} rot={[0, 0.08, 0.08]} color="#D6D2C8" />
        <Box size={[0.52, 0.12, 0.58]} pos={[-0.82, 0.48, 0.28]} rot={[0, -0.12, 0.06]} color="#C8C4BA" />
      </group>

      {/* Woven bedside rug + pair of worn indoor slippers waiting beside hero's feet */}
      <Box size={[2.15, 0.016, 1.08]} pos={[0.38, 0.008, -0.02]} color="#4C4644" shadow={false} />
      <Box size={[1.95, 0.006, 0.88]} pos={[0.38, 0.018, -0.02]} color="#5C534E" shadow={false} />
      <Box size={[0.13, 0.045, 0.26]} pos={[-0.14, 0.024, -0.22]} rot={[0, 0.22, 0]} color="#7C6452" />
      <Box size={[0.13, 0.045, 0.26]} pos={[0.04, 0.024, -0.18]} rot={[0, -0.14, 0]} color="#7C6452" />

      {/* Nightstand on Left of Bed: Digital geometric LED clock (02:14 feel, ZERO text!), water glass, lamp off */}
      <group position={[-1.24, 0, -1.58]}>
        <Box size={[0.62, 0.56, 0.48]} pos={[0, 0.28, 0]} color="#4E3B2E" />
        <Box size={[0.52, 0.18, 0.03]} pos={[0, 0.38, 0.245]} color="#423126" />
        <Cyl r={0.016} h={0.08} pos={[0, 0.38, 0.27]} rot={[0, 0, Math.PI / 2]} color="#A89068" />
        {/* Half-drunk glass of cold water */}
        <Cyl r={0.046} h={0.13} pos={[0.16, 0.625, 0.08]} color="#8CA4BE" />
        <Cyl r={0.041} h={0.07} pos={[0.16, 0.595, 0.08]} color="#6B89AC" />
        {/* Small digital clock block with abstract amber segment bars */}
        <Box size={[0.18, 0.09, 0.08]} pos={[-0.12, 0.605, 0.06]} rot={[0, 0.24, 0]} color="#1D222B" />
        <mesh position={[-0.14, 0.608, 0.102]} rotation={[0, 0.24, 0]} layers={LAYER_FX}>
          <planeGeometry args={[0.035, 0.032]} />
          <meshBasicMaterial color="#E69A58" transparent opacity={0.86} />
        </mesh>
        <mesh position={[-0.115, 0.608, 0.096]} rotation={[0, 0.24, 0]} layers={LAYER_FX}>
          <circleGeometry args={[0.007, 8]} />
          <meshBasicMaterial color="#E69A58" transparent opacity={clockColonBlink} />
        </mesh>
        <mesh position={[-0.09, 0.608, 0.090]} rotation={[0, 0.24, 0]} layers={LAYER_FX}>
          <planeGeometry args={[0.038, 0.032]} />
          <meshBasicMaterial color="#E69A58" transparent opacity={0.86} />
        </mesh>
        {/* Switched-off ceramic bedside lamp */}
        <Cyl r={0.08} h={0.18} pos={[-0.04, 0.65, -0.10]} color="#687280" />
        <Cyl r={0.14} r2={0.18} h={0.20} pos={[-0.04, 0.86, -0.10]} color="#B8B0A2" />
      </group>

      {/* Bookshelf, AC unit, corkboard & discarded clothes chair filling left and right bedroom corners */}
      <StuffedBookshelf pos={[-3.12, 0, -2.72]} rotY={0.18} w={1.18} h={2.08} />
      <WallACUnit pos={[-2.62, 3.22, -3.20]} />
      <WallPosterCluster pos={[2.76, 2.08, -3.22]} />
      <group position={[2.46, 0, -1.42]} rotation={[0, -0.46, 0]}>
        <Box size={[0.46, 0.05, 0.46]} pos={[0, 0.45, 0]} color="#544032" />
        <Box size={[0.44, 0.48, 0.05]} pos={[0, 0.71, -0.20]} color="#544032" />
        {[
          [-0.19, -0.19],
          [0.19, -0.19],
          [-0.19, 0.19],
          [0.19, 0.19],
        ].map(([lx, lz], lIdx) => (
          <Box key={`cleg-${lIdx}`} size={[0.05, 0.45, 0.05]} pos={[lx, 0.225, lz]} color="#423126" />
        ))}
        {/* Draped afternoon cardigan & shoulder bag */}
        <Box size={[0.48, 0.34, 0.14]} pos={[0.02, 0.76, -0.18]} rot={[0.12, 0, 0.08]} color="#6E5A52" />
        <Box size={[0.30, 0.24, 0.14]} pos={[0, 0.58, 0.06]} rot={[0, 0.2, 0]} color="#485260" />
      </group>

      {/* Wall power socket & coiled white phone charger cable near baseboard */}
      <Box size={[0.14, 0.09, 0.03]} pos={[-1.88, 0.28, -3.24]} color="#BEB8AC" />
      <Box size={[0.42, 0.035, 0.11]} pos={[-1.65, 0.02, -2.85]} rot={[0, 0.28, 0]} color="#C8C2B6" />

      {/* Cool moonlight spill from window + very gentle phone-level ambient fill (phoneGlow <= 0.30!) */}
      <pointLight position={[0.20, 2.35, -1.95]} color="#8EB0DC" intensity={1.45} distance={6.2} decay={2} />
      <pointLight position={[0.36, 0.96, -0.20]} color="#94B8E6" intensity={0.28} distance={2.6} decay={2} />

      {/* FOREGROUND PARALLAX FRAME: Left wooden doorway jamb & draped linen curtain edge */}
      <group position={[-2.08, 0, 1.78]}>
        <Box size={[0.32, 3.9, 0.28]} pos={[0, 1.95, 0]} color="#211C19" />
        <Box size={[0.22, 3.6, 0.14]} pos={[0.22, 1.80, -0.06]} color="#2F3848" />
      </group>
    </group>
  );
};

/**
 * Shot 02 — 4:30 PM Neighborhood Coffeehouse Flashback (The Half-Second Awkward Joke):
 * Hero sits behind oak cafe table (tableX = 0.16, tableZ = -0.84, w = 1.08, d = 0.66 => backEdge = -1.17).
 * Hero placed at [0.16, 0.10, -1.27] (10cm BEHIND back edge), chair at [0.16, 0, -1.29], open 4-leg legroom.
 */
export const AfternoonCafeHalfEmptyCupFlashbackSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const bulbGlow = 0.86 + 0.06 * Math.sin(time * 2.8);

  return (
    <group>
      {/* Street dusk sky + facade across street visible through cafe front glass */}
      <mesh position={[0, 4.0, -14.2]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#4A4248" />
      </mesh>
      <UrbanApartmentFacade pos={[0.6, 3.8, -9.2]} width={11.0} height={7.6} seed={3602} isNight={false} floors={3} cols={5} />

      {/* Checkered warm walnut & slate cafe floor + brick back wall + timber mullion storefront */}
      <Box size={[10.4, 0.16, 7.8]} pos={[0, -0.08, -1.1]} color="#4A392E" />
      {Array.from({ length: 11 }).map((_, idx) => (
        <Box
          key={`cstrip-${idx}`}
          size={[0.025, 0.008, 7.4]}
          pos={[-4.5 + idx * 0.9, 0.004, -1.1]}
          color="#372920"
          shadow={false}
        />
      ))}
      <Box size={[6.4, 4.3, 0.20]} pos={[-1.85, 2.12, -3.75]} color="#5E4A40" />
      <Box size={[0.20, 4.3, 7.8]} pos={[-4.55, 2.12, -1.1]} color="#544238" />
      <RoomTrim w={9.6} d={7.4} h={4.2} backZ={-3.75} leftX={-4.55} color="#3B2B22" />

      {/* Right-back Timber & Glass Storefront Wall Looking Out onto Dusk Sidewalk */}
      <group position={[2.55, 2.05, -3.66]}>
        <Box size={[3.4, 0.14, 0.18]} pos={[0, 1.95, 0]} color="#423127" />
        <Box size={[3.4, 0.72, 0.18]} pos={[0, -1.68, 0]} color="#423127" />
        {[-1.62, -0.54, 0.54, 1.62].map((mx, mIdx) => (
          <Box key={`cmul-${mIdx}`} size={[0.10, 3.9, 0.18]} pos={[mx, 0.12, 0]} color="#423127" />
        ))}
        <mesh position={[0, 0.32, 0.02]} layers={LAYER_FX}>
          <planeGeometry args={[3.16, 3.12]} />
          <meshBasicMaterial color="#D8B694" transparent opacity={0.12} />
        </mesh>
      </group>

      {/* Espresso Bar Counter, Brass Grinder, Pastry Glass Case & Abstract Menu Slat Board */}
      <group position={[-2.15, 0, -2.75]}>
        <Box size={[3.35, 1.04, 0.74]} pos={[0, 0.52, 0]} color="#4D3A2D" />
        <Box size={[3.45, 0.06, 0.80]} pos={[0, 1.07, 0.02]} color="#9E8B76" />
        {[-1.2, -0.4, 0.4, 1.2].map((px, pIdx) => (
          <Box key={`bpan-${pIdx}`} size={[0.68, 0.82, 0.04]} pos={[px, 0.50, 0.38]} color="#3E2E23" />
        ))}
        {/* Chrome & brass 2-group espresso machine + stacked saucers */}
        <Box size={[0.76, 0.46, 0.44]} pos={[-0.86, 1.33, -0.04]} color="#8C9096" />
        <Box size={[0.68, 0.08, 0.16]} pos={[-0.86, 1.44, 0.18]} color="#686D74" />
        <Cyl r={0.08} h={0.38} pos={[-0.24, 1.29, -0.06]} color="#453E3A" />
        <Cyl r={0.10} h={0.22} pos={[-0.24, 1.56, -0.06]} color="#A8967A" />
        {/* Glass pastry case with warm cake slices */}
        <Box size={[1.06, 0.54, 0.48]} pos={[0.88, 1.37, 0.02]} color="#5C483A" />
        <mesh position={[0.88, 1.40, 0.265]} layers={LAYER_FX}>
          <planeGeometry args={[0.96, 0.42]} />
          <meshBasicMaterial color="#FFE8C2" transparent opacity={0.24} />
        </mesh>
        {[0.58, 0.88, 1.18].map((cx, cIdx) => (
          <Box
            key={`cake-${cIdx}`}
            size={[0.18, 0.11, 0.18]}
            pos={[cx, 1.26, 0.04]}
            color={cIdx === 1 ? "#C67B5C" : "#DFC396"}
          />
        ))}
        {/* Abstract wooden menu slat board on brick wall behind counter (ZERO text!) */}
        <Box size={[1.85, 0.92, 0.06]} pos={[-0.25, 2.52, -0.88]} color="#282422" />
        {[0.24, 0.08, -0.08, -0.24].map((ry, rIdx) => (
          <Box
            key={`mslat-${rIdx}`}
            size={[1.42 - (rIdx % 2) * 0.25, 0.05, 0.02]}
            pos={[-0.32, 2.52 + ry, -0.84]}
            color="#B8AA96"
            shadow={false}
          />
        ))}
      </group>

      {/* Departing Friend NPC Walking Away Toward Storefront Door (already moved on & forgotten the slip!) */}
      <ProceduralNPC
        lane={[
          [0.95, 0, -1.55],
          [2.55, 0, -3.15],
        ]}
        speed={0.44}
        time={time + u * 1.8}
        seed={3621}
      />

      {/* HERO'S OAK CAFE TABLE (tableX = 0.16, tableZ = -0.84, width = 1.08, depth = 0.66 => backEdge = -1.17) */}
      <group position={[0.16, 0, -0.84]}>
        <Box size={[1.08, 0.055, 0.66]} pos={[0, 0.74, 0]} color="#6E523D" />
        {/* Open 4-leg under-table legroom so knees slide cleanly underneath */}
        {[
          [-0.46, -0.26],
          [0.46, -0.26],
          [-0.46, 0.26],
          [0.46, 0.26],
        ].map(([lx, lz], lIdx) => (
          <Box key={`ctleg-${lIdx}`} size={[0.06, 0.74, 0.06]} pos={[lx, 0.37, lz]} color="#4B3728" />
        ))}

        {/* Hero's occupied chair centered at world z = -1.29 (heroZ = -1.27, 10cm behind table backEdge -1.17!) */}
        <group position={[0, 0, -0.45]}>
          <Box size={[0.46, 0.05, 0.44]} pos={[0, 0.45, 0]} color="#584130" />
          <Box size={[0.44, 0.44, 0.045]} pos={[0, 0.70, -0.20]} color="#584130" />
          {[
            [-0.19, -0.18],
            [0.19, -0.18],
            [-0.19, 0.18],
            [0.19, 0.18],
          ].map(([cx, cz], cIdx) => (
            <Box key={`hcleg-${cIdx}`} size={[0.048, 0.45, 0.048]} pos={[cx, 0.225, cz]} color="#423023" />
          ))}
        </group>

        {/* Empty friend's chair pushed slightly back on left side (does not block camera sightline!) */}
        <group position={[-0.78, 0, 0.06]} rotation={[0, 1.32, 0]}>
          <Box size={[0.45, 0.05, 0.44]} pos={[0, 0.45, 0]} color="#584130" />
          <Box size={[0.43, 0.44, 0.045]} pos={[0, 0.70, -0.20]} color="#584130" />
          {[
            [-0.18, -0.18],
            [0.18, -0.18],
            [-0.18, 0.18],
            [0.18, 0.18],
          ].map(([cx, cz], cIdx) => (
            <Box key={`fcleg-${cIdx}`} size={[0.048, 0.45, 0.048]} pos={[cx, 0.225, cz]} color="#423023" />
          ))}
        </group>

        {/* Two half-drunk coffee cups, ceramic saucers, small spoon & crumpled napkin */}
        <Cyl r={0.085} h={0.016} pos={[0.14, 0.775, -0.10]} color="#DFD8CA" />
        <DrinkMugProp pos={[0.14, 0.78, -0.10]} seed={3602} steam={false} />
        <Cyl r={0.085} h={0.016} pos={[-0.28, 0.775, 0.06]} color="#DFD8CA" />
        <Cyl r={0.052} h={0.11} pos={[-0.28, 0.835, 0.06]} color="#C6785E" />
        <Box size={[0.12, 0.008, 0.018]} pos={[-0.18, 0.782, 0.10]} rot={[0, 0.42, 0]} color="#A8AEB6" />
        <Box size={[0.11, 0.035, 0.09]} pos={[-0.12, 0.785, -0.04]} rot={[0, -0.28, 0.08]} color="#ECE6DA" />
        {/* Tiny bill tray with folded paper receipt */}
        <Box size={[0.16, 0.018, 0.11]} pos={[0.34, 0.778, 0.14]} rot={[0, -0.18, 0]} color="#3A2D24" />
        <Box size={[0.11, 0.008, 0.075]} pos={[0.34, 0.790, 0.14]} rot={[0, -0.12, 0]} color="#EAE3D4" />
      </group>

      {/* Warm Hanging Brass Edison Pendant Bulbs Over Cafe Tables */}
      {[-0.65, 0.35].map((lx, lIdx) => (
        <group key={`edison-${lIdx}`} position={[lx, 2.38, -0.88]}>
          <Cyl r={0.010} h={1.65} pos={[0, 0.82, 0]} color="#2A2522" />
          <Cyl r={0.14} r2={0.22} h={0.14} pos={[0, 0.06, 0]} color="#8C6E46" />
          <mesh position={[0, -0.02, 0]} layers={LAYER_FX}>
            <sphereGeometry args={[0.055, 12, 10]} />
            <meshBasicMaterial color="#FFE0A6" transparent opacity={bulbGlow} />
          </mesh>
        </group>
      ))}
      <pointLight position={[0.16, 2.05, -0.72]} color="#FFD396" intensity={1.68 * bulbGlow} distance={5.8} decay={2} />

      {/* FOREGROUND FRAME-WITHIN-A-FRAME: Right cafe timber divider screen & coat rack */}
      <group position={[2.02, 0, 1.72]}>
        <Box size={[0.14, 3.8, 0.16]} pos={[0, 1.9, 0]} color="#2C211B" />
        <Box size={[0.78, 1.15, 0.08]} pos={[0.42, 0.58, 0]} color="#382A22" />
        <Cyl r={0.03} h={1.68} pos={[-3.95, 0.84, -0.12]} color="#33261E" />
        <Box size={[0.28, 0.62, 0.16]} pos={[-3.92, 1.24, -0.08]} rot={[0, 0, 0.08]} color="#525E6E" />
      </group>
    </group>
  );
};

/**
 * Shot 04 — Backstage Theatrical Dressing Room (Actor & Harshest Front-Row Judge Metaphor):
 * Console table at deskX = 0.18, deskZ = -0.86, width = 1.38, depth = 0.66 => backEdge = -1.19.
 * Hero seated cleanly behind at [0.18, 0.10, -1.29], chair at [0.18, 0, -1.31], open 4-leg legroom.
 */
export const BackstageDressingRoomVanityBulbsSet: React.FC<{ time: number }> = ({ time }) => {
  const tungstenPulse = 0.88 + 0.05 * Math.sin(time * 3.4);

  return (
    <group>
      {/* Worn dark backstage timber stage deck + brick wall + crimson velvet wing curtains */}
      <Box size={[10.2, 0.16, 7.8]} pos={[0, -0.08, -1.2]} color="#2F2522" />
      {Array.from({ length: 12 }).map((_, sIdx) => (
        <Box
          key={`splank-${sIdx}`}
          size={[9.8, 0.008, 0.02]}
          pos={[0, 0.004, -4.1 + sIdx * 0.55]}
          color="#211A18"
          shadow={false}
        />
      ))}
      <Box size={[10.2, 4.4, 0.20]} pos={[0, 2.15, -3.85]} color="#3B302E" />
      <Box size={[0.20, 4.4, 7.8]} pos={[-4.55, 2.15, -1.2]} color="#342A28" />
      <RoomTrim w={9.6} d={7.4} h={4.3} backZ={-3.85} leftX={-4.55} color="#241C1A" />

      {/* Heavy Crimson Velvet Stage Wing Drapes Hanging Along Back-Right */}
      {Array.from({ length: 9 }).map((_, dIdx) => (
        <Box
          key={`velvet-${dIdx}`}
          size={[0.26, 3.95, 0.16 + (dIdx % 2) * 0.06]}
          pos={[1.05 + dIdx * 0.28, 1.98, -3.52 + (dIdx % 2) * 0.04]}
          color={dIdx % 2 === 0 ? "#5C282C" : "#4A1F23"}
        />
      ))}

      {/* Angled Standing Hollywood Bulb-Framed Vanity Mirror on Left (clear of hero face!) */}
      <group position={[-1.68, 0, -1.35]} rotation={[0, 0.54, 0]}>
        <Box size={[0.10, 1.95, 0.52]} pos={[-0.64, 0.98, 0]} color="#46352A" />
        <Box size={[0.10, 1.95, 0.52]} pos={[0.64, 0.98, 0]} color="#46352A" />
        <Box size={[1.24, 1.38, 0.09]} pos={[0, 1.32, 0]} color="#543F32" />
        <mesh position={[0, 1.32, 0.052]} layers={LAYER_FX}>
          <planeGeometry args={[1.02, 1.16]} />
          <meshBasicMaterial color="#353E4E" />
        </mesh>
        {/* 10 warm tungsten vanity bulbs bordering mirror frame */}
        {[-0.46, -0.23, 0, 0.23, 0.46].map((by, bIdx) => (
          <React.Fragment key={`vbulb-${bIdx}`}>
            <mesh position={[-0.55, 1.32 + by, 0.07]} layers={LAYER_FX}>
              <sphereGeometry args={[0.042, 10, 8]} />
              <meshBasicMaterial color="#FFE2A8" transparent opacity={tungstenPulse} />
            </mesh>
            <mesh position={[0.55, 1.32 + by, 0.07]} layers={LAYER_FX}>
              <sphereGeometry args={[0.042, 10, 8]} />
              <meshBasicMaterial color="#FFE2A8" transparent opacity={tungstenPulse} />
            </mesh>
          </React.Fragment>
        ))}
      </group>

      {/* Rolling Costume Garment Rack & Vintage Brass-Bound Wardrobe Trunk in Back-Left */}
      <group position={[-2.45, 0, -2.85]} rotation={[0, 0.18, 0]}>
        <Cyl r={0.022} h={1.72} pos={[-0.72, 0.86, 0]} color="#68707A" />
        <Cyl r={0.022} h={1.72} pos={[0.72, 0.86, 0]} color="#68707A" />
        <Cyl r={0.022} h={1.52} pos={[0, 1.68, 0]} rot={[0, 0, Math.PI / 2]} color="#7D8692" />
        {[-0.48, -0.24, 0.0, 0.24, 0.48].map((gx, gIdx) => (
          <Box
            key={`costume-${gIdx}`}
            size={[0.16, 1.02 + (gIdx % 2) * 0.14, 0.36]}
            pos={[gx, 1.08, 0]}
            rot={[0, 0, ((gIdx % 3) - 1) * 0.04]}
            color={gIdx % 2 === 0 ? "#5E6D80" : gIdx === 1 ? "#8A564A" : "#7C7262"}
          />
        ))}
      </group>
      <group position={[-0.42, 0, -3.12]}>
        <Box size={[1.08, 0.64, 0.58]} pos={[0, 0.32, 0]} color="#4A3A2E" />
        <Box size={[1.10, 0.04, 0.60]} pos={[0, 0.46, 0]} color="#8E7550" />
        <Cyl r={0.18} h={0.22} pos={[0.24, 0.75, -0.02]} color="#9E7B5E" />
      </group>

      {/* HERO'S BACKSTAGE SCRIPT & SCORING CONSOLE (deskX = 0.18, deskZ = -0.86, w = 1.38, d = 0.66 => backEdge = -1.19) */}
      <group position={[0.18, 0, -0.86]}>
        <Box size={[1.38, 0.055, 0.66]} pos={[0, 0.74, 0]} color="#624938" />
        {/* Open 4-leg under-desk legroom */}
        {[
          [-0.60, -0.26],
          [0.60, -0.26],
          [-0.60, 0.26],
          [0.60, 0.26],
        ].map(([lx, lz], lIdx) => (
          <Box key={`dleg-${lIdx}`} size={[0.06, 0.74, 0.06]} pos={[lx, 0.37, lz]} color="#463326" />
        ))}

        {/* Hero's backstage wooden chair at local z = -0.45 => world z = -1.31 (hero at -1.29, 10cm behind -1.19!) */}
        <group position={[0, 0, -0.45]}>
          <Box size={[0.46, 0.05, 0.44]} pos={[0, 0.45, 0]} color="#4F3A2C" />
          <Box size={[0.44, 0.44, 0.045]} pos={[0, 0.70, -0.20]} color="#4F3A2C" />
          {[
            [-0.19, -0.18],
            [0.19, -0.18],
            [-0.19, 0.18],
            [0.19, 0.18],
          ].map(([cx, cz], cIdx) => (
            <Box key={`bcleg-${cIdx}`} size={[0.048, 0.45, 0.048]} pos={[cx, 0.225, cz]} color="#3B2B20" />
          ))}
        </group>

        {/* Open script pages marked with abstract red ink slashes, jar of red pencils, brass call-bell & clamp lamp */}
        <Box size={[0.42, 0.025, 0.28]} pos={[-0.06, 0.78, 0.06]} rot={[0, 0.06, 0]} color="#ECE4D4" />
        {[-0.12, -0.04, 0.04].map((rx, rIdx) => (
          <Box
            key={`redmark-${rIdx}`}
            size={[0.11, 0.004, 0.018]}
            pos={[rx, 0.796, 0.04 + (rIdx - 1) * 0.05]}
            rot={[0, 0.12, 0]}
            color="#B84C42"
            shadow={false}
          />
        ))}
        <Cyl r={0.048} h={0.12} pos={[0.38, 0.83, -0.08]} color="#5C6876" />
        <Cyl r={0.009} h={0.19} pos={[0.37, 0.90, -0.08]} rot={[0.1, 0, 0.18]} color="#C24E42" />
        <Cyl r={0.009} h={0.18} pos={[0.40, 0.89, -0.07]} rot={[-0.08, 0, -0.16]} color="#C24E42" />
        <Box size={[0.26, 0.08, 0.32]} pos={[-0.46, 0.81, -0.04]} rot={[0, -0.14, 0]} color="#7A6252" />

        {/* Brass task lamp illuminating the script table */}
        <Cyl r={0.08} h={0.03} pos={[0.50, 0.78, -0.16]} color="#8E734E" />
        <Cyl r={0.014} h={0.42} pos={[0.50, 0.99, -0.16]} rot={[0, 0, 0.22]} color="#8E734E" />
        <Cyl r={0.11} r2={0.15} h={0.13} pos={[0.40, 1.18, -0.10]} rot={[0.2, 0, 0.48]} color="#9E7E52" />
        <pointLight position={[0.26, 1.14, 0.06]} color="#FFD69C" intensity={1.62 * tungstenPulse} distance={5.4} decay={2} />
      </group>

      <pointLight position={[-1.18, 1.65, -1.05]} color="#FFCF92" intensity={1.15 * tungstenPulse} distance={5.2} decay={2} />

      {/* FOREGROUND PARALLAX BOKEH: Right velvet curtain fold & coiled stage cable */}
      <group position={[2.12, 0, 1.68]}>
        <Box size={[0.44, 3.8, 0.22]} pos={[0, 1.9, 0]} color="#2E1619" />
      </group>
    </group>
  );
};

/**
 * Shot 05 — 6:15 PM Office Elevator Lobby After a Meeting:
 * Brushed-steel elevator doors, marble pilasters, dusk city outside lobby glass,
 * 4 relaxed colleagues oblivious to the afternoon meeting while the hero stands tense & self-monitoring.
 */
export const OfficeLobbyElevatorReflectiveHallSet: React.FC<{ time: number }> = ({ time }) => {
  const arrowPulse = 0.72 + 0.22 * Math.sin(time * 3.6);

  return (
    <group>
      {/* Dusk sky + wet city apartment blocks visible through left lobby glass wall */}
      <mesh position={[0, 4.2, -14.8]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#212B3D" />
      </mesh>
      <UrbanApartmentFacade pos={[-3.4, 3.8, -9.6]} width={9.8} height={7.6} seed={3605} isNight floors={4} cols={4} />

      {/* Polished slate-terrazzo lobby floor + grid seams + coffered ceiling */}
      <Box size={[12.4, 0.18, 8.6]} pos={[0, -0.09, -1.2]} color="#343B46" />
      {Array.from({ length: 11 }).map((_, tx) => (
        <Box
          key={`ltile-${tx}`}
          size={[0.025, 0.008, 8.2]}
          pos={[-5.0 + tx * 1.0, 0.004, -1.2]}
          color="#272D36"
          shadow={false}
        />
      ))}
      <Box size={[12.4, 0.22, 8.2]} pos={[0, 4.18, -1.2]} color="#2A303A" />
      <Box size={[9.2, 4.3, 0.24]} pos={[1.25, 2.12, -3.85]} color="#434B58" />

      {/* Two Brushed-Steel & Brass Elevator Bays Along Back Wall */}
      {[-0.65, 2.05].map((ex, eIdx) => (
        <group key={`elev-${eIdx}`} position={[ex, 0, -3.68]}>
          {/* Stone portal surround */}
          <Box size={[1.82, 3.12, 0.18]} pos={[0, 1.56, 0]} color="#38404C" />
          {/* Split brushed-steel elevator doors */}
          <Box size={[0.68, 2.66, 0.08]} pos={[-0.35, 1.33, 0.08]} color="#687280" />
          <Box size={[0.68, 2.66, 0.08]} pos={[0.35, 1.33, 0.08]} color="#626C7A" />
          <Box size={[0.02, 2.66, 0.10]} pos={[0, 1.33, 0.085]} color="#232830" shadow={false} />
          {/* Overhead geometric indicator bar (ZERO text!) */}
          <Box size={[0.64, 0.18, 0.08]} pos={[0, 2.86, 0.10]} color="#1F242C" />
          <mesh position={[-0.12 + eIdx * 0.22, 2.86, 0.146]} layers={LAYER_FX}>
            <circleGeometry args={[0.042, 3]} />
            <meshBasicMaterial color="#E6AE68" transparent opacity={eIdx === 0 ? arrowPulse : 0.35} />
          </mesh>
        </group>
      ))}

      {/* Central Call-Button Pedestal Panel + Stainless Umbrella Stand + Wall Directory Block */}
      <Box size={[0.14, 0.42, 0.05]} pos={[0.70, 1.22, -3.56]} color="#8C7E66" />
      <mesh position={[0.70, 1.26, -3.528]} layers={LAYER_FX}>
        <circleGeometry args={[0.022, 12]} />
        <meshBasicMaterial color="#F2BE78" />
      </mesh>
      <Cyl r={0.16} h={0.58} pos={[3.28, 0.29, -3.28]} color="#5C6470" />
      <Cyl r={0.024} h={0.78} pos={[3.24, 0.48, -3.28]} rot={[0.12, 0, 0.18]} color="#3A485C" />
      <Cyl r={0.024} h={0.74} pos={[3.32, 0.46, -3.26]} rot={[-0.1, 0, -0.15]} color="#6E4A44" />

      {/* Left Glass Curtain-Wall Looking Out to Wet Dusk Street */}
      <group position={[-3.65, 2.05, -1.65]}>
        {[-1.8, -0.2, 1.4].map((mz, mIdx) => (
          <Box key={`lmul-${mIdx}`} size={[0.14, 4.1, 0.14]} pos={[0, 0, mz]} color="#313844" />
        ))}
        <Box size={[0.14, 0.14, 4.6]} pos={[0, 1.85, -0.2]} color="#313844" />
      </group>

      {/* Oblivious Matte-Grey Colleagues Chatting / Scrolling / Walking Across Lobby (>= 24m lane!) */}
      <ProceduralNPC pos={[-0.92, 0, -2.55]} rotY={0.48} seed={3651} isBlank mode="stand" time={time} />
      <ProceduralNPC pos={[-0.24, 0, -2.68]} rotY={-0.62} seed={3652} isBlank mode="stand" time={time} />
      <ProceduralNPC pos={[1.88, 0, -2.52]} rotY={-0.18} seed={3653} isBlank mode="stand" time={time} />
      <ProceduralNPC
        lane={[
          [-13.5, 0, -1.85],
          [13.5, 0, -1.85],
        ]}
        speed={0.82}
        seed={3654}
        isBlank
        time={time}
      />

      {/* Recessed Lobby Ceiling Cove Lights */}
      {[-1.5, 1.2].map((cx, cIdx) => (
        <React.Fragment key={`cove-${cIdx}`}>
          <mesh position={[cx, 4.05, -2.1]} rotation={[Math.PI / 2, 0, 0]} layers={LAYER_FX}>
            <planeGeometry args={[1.45, 0.18]} />
            <meshBasicMaterial color="#DCE6F6" transparent opacity={0.78} />
          </mesh>
        </React.Fragment>
      ))}
      <pointLight position={[0.65, 3.25, -1.45]} color="#C8D8F0" intensity={1.65} distance={7.2} decay={2} />
      <pointLight position={[0.85, 1.95, 0.65]} color="#E6C496" intensity={0.78} distance={5.2} decay={2} />

      {/* FOREGROUND PARALLAX FRAME: Left security turnstile gate & right marble pilaster */}
      <group position={[-2.05, 0, 1.82]}>
        <Box size={[0.24, 1.02, 0.96]} pos={[0, 0.51, 0]} color="#252B34" />
        <mesh position={[0.13, 0.52, 0]} rotation={[0, Math.PI / 2, 0]} layers={LAYER_FX}>
          <planeGeometry args={[0.56, 0.44]} />
          <meshBasicMaterial color="#7FA4CC" transparent opacity={0.18} />
        </mesh>
      </group>
      <Box size={[0.46, 4.1, 0.46]} pos={[2.48, 2.05, 1.88]} color="#222730" />
    </group>
  );
};

/**
 * Shot 06 — 02:30 AM Narrow Apartment Washroom Doorframe (24-Hour Self-Watch Exhaustion):
 * Framed through a half-open frosted-glass bathroom door on left foreground;
 * ceramic sink & mirror cabinet angled on left-back wall, dripping water bead, hero standing cleanly on dry mat.
 */
export const NarrowBathroomDoorwayColdWaterTwoAmSet: React.FC<{ time: number }> = ({ time }) => {
  const dropProgress = (time * 0.85) % 1;
  const dropY = 0.94 - dropProgress * 0.22;
  const tubeHum = 0.86 + 0.05 * Math.sin(time * 7.4);

  return (
    <group>
      {/* Sleeping indigo night sky glimpsed through high frosted bathroom vent window */}
      <mesh position={[0, 4.0, -12.0]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#131B2A" />
      </mesh>

      {/* Slate-grey bathroom floor tiles + mint-slate ceramic wainscot walls + grout lines */}
      <Box size={[6.8, 0.16, 6.2]} pos={[0, -0.08, -1.0]} color="#2E3640" />
      {Array.from({ length: 9 }).map((_, gx) => (
        <Box
          key={`bfloor-${gx}`}
          size={[0.02, 0.008, 5.8]}
          pos={[-2.6 + gx * 0.65, 0.004, -1.0]}
          color="#222830"
          shadow={false}
        />
      ))}
      <Box size={[6.8, 4.0, 0.18]} pos={[0, 1.95, -3.05]} color="#3C4854" />
      <Box size={[0.18, 4.0, 6.2]} pos={[-2.55, 1.95, -1.0]} color="#36424E" />
      <Box size={[0.18, 4.0, 6.2]} pos={[2.75, 1.95, -1.0]} color="#34404C" />
      {/* Ceramic tile wainscot border & horizontal tile seams */}
      <Box size={[6.5, 0.05, 0.04]} pos={[0, 1.62, -2.95]} color="#5C6C7A" />
      {[0.40, 0.80, 1.20].map((ty, tIdx) => (
        <Box key={`wseam-${tIdx}`} size={[6.5, 0.015, 0.02]} pos={[0, ty, -2.95]} color="#2D3742" shadow={false} />
      ))}
      <RoomTrim w={6.5} d={5.9} h={3.95} backZ={-3.05} leftX={-2.55} color="#252D36" />

      {/* High Frosted Louvered Vent Window on Back Wall */}
      <group position={[0.92, 2.78, -2.96]}>
        <Box size={[1.18, 0.68, 0.14]} pos={[0, 0, 0]} color="#4E5864" />
        <mesh position={[0, 0, 0.06]} layers={LAYER_FX}>
          <planeGeometry args={[1.02, 0.52]} />
          <meshBasicMaterial color="#58749A" transparent opacity={0.42} />
        </mesh>
        <Box size={[1.04, 0.04, 0.12]} pos={[0, 0.08, 0.04]} rot={[0.38, 0, 0]} color="#687686" />
        <Box size={[1.04, 0.04, 0.12]} pos={[0, -0.10, 0.04]} rot={[0.38, 0, 0]} color="#687686" />
      </group>

      {/* Ceramic Pedestal Washbasin, Mirror Cabinet & Dripping Faucet on Left-Back (hero stands clear on right!) */}
      <group position={[-0.98, 0, -1.68]} rotation={[0, 0.36, 0]}>
        <Cyl r={0.14} r2={0.18} h={0.76} pos={[0, 0.38, 0]} color="#CBD2DA" />
        <Box size={[0.68, 0.16, 0.50]} pos={[0, 0.82, 0.04]} color="#DCE2E8" />
        <Box size={[0.52, 0.06, 0.34]} pos={[0, 0.88, 0.06]} color="#9BA8B6" />
        {/* Chrome faucet + falling water droplet */}
        <Cyl r={0.022} h={0.16} pos={[0, 0.96, -0.10]} color="#8C96A2" />
        <Box size={[0.03, 0.03, 0.14]} pos={[0, 1.03, -0.04]} color="#8C96A2" />
        <mesh position={[0, dropY, 0.02]} layers={LAYER_FX}>
          <circleGeometry args={[0.015, 10]} />
          <meshBasicMaterial color="#CFE4FA" transparent opacity={0.85} />
        </mesh>
        {/* Toothbrush mug + soap bar */}
        <Cyl r={0.042} h={0.11} pos={[0.24, 0.95, -0.06]} color="#6E8296" />
        <Cyl r={0.008} h={0.16} pos={[0.23, 1.02, -0.06]} rot={[0.1, 0, 0.18]} color="#D69A6E" />
        <Cyl r={0.008} h={0.15} pos={[0.25, 1.01, -0.05]} rot={[-0.1, 0, -0.14]} color="#7CA89E" />
        <Box size={[0.10, 0.035, 0.07]} pos={[-0.24, 0.915, -0.04]} color="#DFC9A6" />

        {/* Wall mirror cabinet & cool-warm vanity bar light above */}
        <Box size={[0.74, 0.94, 0.14]} pos={[0, 1.66, -0.18]} color="#54606C" />
        <mesh position={[0, 1.66, -0.104]} layers={LAYER_FX}>
          <planeGeometry args={[0.62, 0.82]} />
          <meshBasicMaterial color="#344456" />
        </mesh>
        <Box size={[0.68, 0.06, 0.10]} pos={[0, 2.22, -0.12]} color="#687482" />
        <mesh position={[0, 2.18, -0.10]} rotation={[Math.PI / 2, 0, 0]} layers={LAYER_FX}>
          <planeGeometry args={[0.60, 0.06]} />
          <meshBasicMaterial color="#DCEBFF" transparent opacity={tubeHum} />
        </mesh>
      </group>

      {/* Towel Rack, Striped Cotton Towel, Wicker Laundry Basket & Woven Bathmat Under Hero */}
      <group position={[1.45, 1.38, -2.92]}>
        <Cyl r={0.016} h={0.78} pos={[0, 0, 0.06]} rot={[0, 0, Math.PI / 2]} color="#7D8794" />
        <Box size={[0.48, 0.68, 0.04]} pos={[-0.06, -0.34, 0.08]} color="#8FA2B4" />
        <Box size={[0.48, 0.06, 0.045]} pos={[-0.06, -0.56, 0.082]} color="#C89E74" shadow={false} />
      </group>
      <group position={[1.76, 0, -2.28]}>
        <Cyl r={0.24} r2={0.20} h={0.62} pos={[0, 0.31, 0]} color="#7A644E" />
        <Box size={[0.32, 0.14, 0.26]} pos={[-0.04, 0.64, 0.02]} rot={[0.12, 0.2, 0.14]} color="#5C6C80" />
      </group>
      <Box size={[0.96, 0.02, 0.62]} pos={[0.18, 0.01, -1.24]} color="#5A6672" shadow={false} />
      {/* Bathroom floor scale tucked near right wall */}
      <Box size={[0.34, 0.04, 0.32]} pos={[1.18, 0.02, -1.48]} rot={[0, -0.18, 0]} color="#7D8690" />

      <pointLight position={[-0.55, 2.15, -1.18]} color="#C2DCF8" intensity={1.58 * tubeHum} distance={5.6} decay={2} />
      <pointLight position={[0.75, 1.85, 0.45]} color="#E2BA8A" intensity={0.62} distance={4.8} decay={2} />

      {/* FOREGROUND WONG KAR-WAI FROSTED BATHROOM DOORFRAME (Left 24% of frame, hero 100% unobstructed!) */}
      <group position={[-1.88, 0, 1.56]}>
        <Box size={[1.28, 3.8, 0.20]} pos={[-0.56, 1.9, 0]} color="#232830" />
        <Box size={[0.12, 3.8, 0.24]} pos={[0.10, 1.9, 0]} color="#38404C" />
        <Box size={[0.09, 0.14, 0.03]} pos={[-0.16, 1.26, 0.11]} color="#B8B4AA" />
        <group position={[0.10, 0, -0.04]} rotation={[0, -0.96, 0]}>
          <Box size={[0.76, 3.45, 0.06]} pos={[0.38, 1.72, 0]} color="#3E4754" />
          <mesh position={[0.38, 2.08, 0.036]} layers={LAYER_FX}>
            <planeGeometry args={[0.48, 1.24]} />
            <meshBasicMaterial color="#7C96B4" transparent opacity={0.22} />
          </mesh>
          <Cyl r={0.026} h={0.09} pos={[0.66, 1.04, 0.05]} rot={[Math.PI / 2, 0, 0]} color="#9EA6B0" />
        </group>
      </group>
    </group>
  );
};
