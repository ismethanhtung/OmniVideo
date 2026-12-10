// EP36 Act IV — Auteur Flagship v2.12 (>= 600 Lines of Substantive 3D World-Building, Zero Furniture Clipping)
// Topic: "Sự kiệt sức của việc ‘tự giám sát bản thân’" (Stepping Out of the Role into Unscripted Morning Life)
// Shots 19, 20, 21, 22, 23, 24
import React from "react";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look } from "../engine/Stage";
import {
  melancholyAlleyLook,
  mutedOfficeLook,
  nostalgicDuskLook,
} from "../engine/ling/moods";
import { OrganicStickman3D } from "../engine/ling/OrganicStickman3D";
import { FACES } from "../engine/ling/faceRig";
import { POSES, addTalkGesture } from "../engine/ling/poseRig";
import {
  DrinkMugProp,
  OverheadWires,
  PainterlyTree,
  ParkBenchProp,
  ProceduralNPC,
  RoomTrim,
  SpeechRibbon3D,
  StreetLampProp,
  UrbanApartmentFacade,
} from "../engine/ling/decor3d";

export const macroMorningWindowExhaleLook: Look = {
  ...nostalgicDuskLook,
  fog: "#3C3632",
  fogNear: 5.5,
  fogFar: 22,
  sun: { pos: [-2.2, 4.4, 2.2], color: "#FFE0AC", intensity: 1.24, shadow: 10 },
  hemi: { sky: "#A69B8E", ground: "#3A312B", intensity: 0.66 },
  exposure: 0.98,
  bloom: 0.50,
  aperture: 0.44,
};

export const morningBakeryUnscriptedLook: Look = {
  ...melancholyAlleyLook,
  fog: "#3B3734",
  fogNear: 7.2,
  fogFar: 28,
  sun: { pos: [3.2, 5.6, 2.6], color: "#FFE0B2", intensity: 1.26, shadow: 14 },
  hemi: { sky: "#9E988E", ground: "#3A322C", intensity: 0.66 },
  exposure: 0.98,
  bloom: 0.48,
  aperture: 0.36,
};

export const sunlitCourtyardBistroFriendLook: Look = {
  ...nostalgicDuskLook,
  fog: "#3A3632",
  fogNear: 6.8,
  fogFar: 27,
  sun: { pos: [-2.6, 5.4, 2.8], color: "#FFE2B4", intensity: 1.25, shadow: 13 },
  hemi: { sky: "#9C968A", ground: "#38302A", intensity: 0.66 },
  exposure: 0.98,
  bloom: 0.48,
  aperture: 0.38,
};

export const sunlitCanalPromenadeLook: Look = {
  ...mutedOfficeLook,
  fog: "#373E44",
  fogNear: 7.5,
  fogFar: 30,
  sun: { pos: [2.8, 5.6, 2.4], color: "#FFE0B0", intensity: 1.22, shadow: 14 },
  hemi: { sky: "#98A4AE", ground: "#36332F", intensity: 0.66 },
  exposure: 0.98,
  bloom: 0.48,
  aperture: 0.38,
};

export const parkHillMorningOverlookLook: Look = {
  ...nostalgicDuskLook,
  fog: "#3B3A38",
  fogNear: 7.8,
  fogFar: 32,
  sun: { pos: [3.4, 5.4, -1.6], color: "#FFE0AE", intensity: 1.26, shadow: 14 },
  hemi: { sky: "#A29C92", ground: "#38342E", intensity: 0.68 },
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.36,
};

export const craneMorningBoulevardFinaleLook: Look = {
  ...melancholyAlleyLook,
  fog: "#3E3A36",
  fogNear: 8.5,
  fogFar: 34,
  sun: { pos: [3.6, 6.0, 2.4], color: "#FFE2B4", intensity: 1.28, shadow: 16 },
  hemi: { sky: "#A8A094", ground: "#3B342E", intensity: 0.68 },
  exposure: 0.99,
  bloom: 0.52,
  aperture: 0.34,
};

/**
 * Shot 19 — Intimate 85mm Close-Up Beside Morning Casement Window:
 * Hero sits on an open wooden stool at [-0.12, 0.10, -0.42] (NO table in front — zero clipping!),
 * golden sunbeams & dust motes drifting across sheer linen curtains while teacup steams on side sill.
 */
export const MacroMorningWindowExhaleReliefSet: React.FC<{ time: number }> = ({ time }) => {
  const curtainBreath = Math.sin(time * 1.1) * 0.025;

  return (
    <group>
      {/* Warm sunlit morning sky + painterly foliage outside window */}
      <mesh position={[0, 3.8, -11.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#C8BC9E" />
      </mesh>
      <PainterlyTree pos={[-1.4, -0.4, -4.6]} seed={3619} mood="sunny" scale={1.12} time={time} />
      <UrbanApartmentFacade pos={[2.2, 3.8, -8.4]} width={9.4} height={7.6} seed={3629} isNight={false} floors={3} cols={4} />

      {/* Warm oak room floor + plaster walls + left casement window frame */}
      <Box size={[6.4, 0.14, 5.4]} pos={[0, -0.07, -0.8]} color="#4E3D30" />
      <Box size={[6.4, 3.8, 0.16]} pos={[0, 1.85, -2.35]} color="#685E54" />
      <Box size={[0.16, 3.8, 5.4]} pos={[-1.55, 1.85, -0.8]} color="#5E544A" />
      <RoomTrim w={6.0} d={5.0} h={3.75} backZ={-2.35} leftX={-1.55} color="#3E3025" />

      {/* Sunlit Left Window Ledge with Steaming Porcelain Teacup & Closed Calm Phone */}
      <group position={[-1.38, 1.32, -0.62]} rotation={[0, Math.PI / 2, 0]}>
        <Box size={[1.85, 0.08, 0.28]} pos={[0, -0.68, 0.08]} color="#7A624E" />
        <Box size={[1.78, 0.08, 0.18]} pos={[0, 0.78, 0]} color="#685240" />
        <Box size={[0.08, 1.52, 0.18]} pos={[-0.86, 0.05, 0]} color="#685240" />
        <Box size={[0.08, 1.52, 0.18]} pos={[0.86, 0.05, 0]} color="#685240" />
        <DrinkMugProp pos={[0.24, -0.64, 0.12]} seed={3619} steam time={time} />
        <Box size={[0.09, 0.014, 0.16]} pos={[-0.22, -0.633, 0.12]} rot={[0, 0.24, 0]} color="#2B303A" />
        {/* Gently breathing sheer cream curtain */}
        <group position={[0.92, 0.02, 0.14]} rotation={[0, 0, curtainBreath]}>
          {[0, 1, 2].map((fIdx) => (
            <Box
              key={`mcurt-${fIdx}`}
              size={[0.11, 1.85, 0.08]}
              pos={[fIdx * 0.10, 0, (fIdx % 2) * 0.02]}
              color={fIdx % 2 === 0 ? "#E2D8C4" : "#CFC4B0"}
            />
          ))}
        </group>
      </group>

      {/* Open Wooden Stool Under Hero at [-0.12, 0, -0.44] (seat top y = 0.45) */}
      <group position={[-0.12, 0, -0.44]}>
        <Cyl r={0.21} h={0.05} pos={[0, 0.45, 0]} color="#6A513E" />
        {[
          [-0.13, -0.13],
          [0.13, -0.13],
          [-0.13, 0.13],
          [0.13, 0.13],
        ].map(([sx, sz], sIdx) => (
          <Cyl key={`msleg-${sIdx}`} r={0.024} h={0.45} pos={[sx, 0.225, sz]} color="#4E3B2C" />
        ))}
      </group>

      {/* Framed botanical sketch & bookshelf softness in background */}
      <group position={[0.72, 1.62, -2.24]}>
        <Box size={[0.52, 0.66, 0.04]} pos={[0, 0, 0]} color="#5C4738" />
        <mesh position={[0, 0, 0.024]} layers={LAYER_FX}>
          <planeGeometry args={[0.42, 0.56]} />
          <meshBasicMaterial color="#E6DEC8" />
        </mesh>
      </group>

      {/* Volumetric Diagonal Morning Sunbeam & Floating Golden Dust Motes */}
      <mesh position={[-0.48, 1.48, -0.52]} rotation={[0, 0, -0.46]} layers={LAYER_FX}>
        <planeGeometry args={[0.92, 2.35]} />
        <meshBasicMaterial color="#FFE8B6" transparent opacity={0.09} side={2} depthWrite={false} />
      </mesh>
      {[0, 1, 2, 3, 4].map((mIdx) => {
        const my = 1.05 + ((time * 0.08 + mIdx * 0.21) % 0.65);
        const mx = -0.52 + mIdx * 0.18 + Math.sin(time * 0.9 + mIdx) * 0.04;
        return (
          <mesh key={`mote-${mIdx}`} position={[mx, my, -0.22 - (mIdx % 2) * 0.18]} layers={LAYER_FX}>
            <circleGeometry args={[0.011, 8]} />
            <meshBasicMaterial color="#FFF0C8" transparent opacity={0.48} />
          </mesh>
        );
      })}

      <pointLight position={[-0.85, 1.65, 0.25]} color="#FFE2B0" intensity={1.58} distance={4.8} decay={2} />
    </group>
  );
};

/**
 * Shot 20 — Sunlit Neighborhood Sidewalk Bakery Corner (Forgetting How You Look to Truly Listen):
 * Bakery counter at z = -1.68 (depth 0.54 => back = -1.95, front = -1.41);
 * Baker stands cleanly behind at [-0.82, 0.12, -2.14], hero stands cleanly in front at [-0.12, 0.12, -0.82],
 * warm SpeechRibbon3D flowing between them + strolling morning neighbors!
 */
export const MorningBakeryCornerUnscriptedChatSet: React.FC<{ time: number }> = ({ time }) => {
  const bakerPose = addTalkGesture(POSES.idle, time, 0.45);

  return (
    <group>
      {/* Morning cream-gold sky backdrop + UrbanApartmentFacade at y = 3.8 + PainterlyTree + OverheadWires */}
      <mesh position={[0, 4.4, -15.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#C8BEA4" />
      </mesh>
      <UrbanApartmentFacade pos={[-3.2, 3.8, -5.8]} width={9.4} height={7.6} seed={3620} isNight={false} floors={3} cols={4} />
      <UrbanApartmentFacade pos={[5.2, 3.8, -6.4]} width={9.2} height={7.6} seed={3630} isNight={false} floors={3} cols={4} />
      <PainterlyTree pos={[3.6, 0.12, -3.2]} seed={3622} mood="sunny" scale={1.12} time={time} />
      <OverheadWires y={4.7} spanX={13.0} zPositions={[-3.0, -4.8]} sag={0.30} />
      <StreetLampProp pos={[2.65, 0.12, -1.05]} rotY={-0.35} height={4.3} lit={false} />

      {/* Street Asphalt (y = 0) + Raised Stone Sidewalk (top y = 0.12) + Curb Stones */}
      <Box size={[18.0, 0.18, 4.2]} pos={[0, -0.09, 1.55]} color="#42454C" />
      <Box size={[18.0, 0.24, 6.2]} pos={[0, 0.0, -3.2]} color="#68625A" />
      {Array.from({ length: 16 }).map((_, cIdx) => (
        <Box
          key={`bcurb-${cIdx}`}
          size={[0.92, 0.14, 0.18]}
          pos={[-7.2 + cIdx * 0.98, 0.06, -0.14]}
          color={cIdx % 2 === 0 ? "#7E786E" : "#706A60"}
        />
      ))}

      {/* Warm Timber Corner Bakery Kiosk, Striped Awning & Wicker Bread Baskets (counterZ = -1.68, d = 0.54) */}
      <group position={[-0.86, 0.12, -1.68]}>
        <Box size={[2.56, 0.96, 0.54]} pos={[0, 0.48, 0]} color="#6A4F3B" />
        <Box size={[2.66, 0.06, 0.60]} pos={[0, 0.99, 0.02]} color="#B8A286" />
        {[-0.82, 0.0, 0.82].map((px, pIdx) => (
          <Box key={`bkpan-${pIdx}`} size={[0.72, 0.74, 0.04]} pos={[px, 0.46, 0.28]} color="#58402F" />
        ))}
        {/* Wicker baskets overflowing with golden baguettes & crusty morning loaves */}
        {[-0.78, -0.18, 0.46].map((bx, bIdx) => (
          <group key={`basket-${bIdx}`} position={[bx, 1.05, 0.04]}>
            <Box size={[0.46, 0.12, 0.34]} pos={[0, 0.03, 0]} color="#8E6E4A" />
            <Cyl r={0.048} h={0.34} pos={[-0.08, 0.13, 0]} rot={[0.25, 0.15, 0.95]} color="#D6A462" />
            <Cyl r={0.048} h={0.32} pos={[0.08, 0.13, 0.04]} rot={[-0.2, -0.1, 1.05]} color="#C89452" />
          </group>
        ))}
        {/* Striped terracotta-and-cream canvas awning overhead */}
        {Array.from({ length: 8 }).map((_, aIdx) => (
          <Box
            key={`awn-${aIdx}`}
            size={[0.34, 0.05, 1.28]}
            pos={[-1.19 + aIdx * 0.34, 2.38, -0.12]}
            rot={[0.26, 0, 0]}
            color={aIdx % 2 === 0 ? "#B85C48" : "#EAE0CC"}
          />
        ))}
        {/* Stacked blue/wooden milk crates beside counter */}
        <Box size={[0.38, 0.32, 0.36]} pos={[1.56, 0.16, 0.04]} color="#546E84" />
        <Box size={[0.38, 0.32, 0.36]} pos={[1.54, 0.48, 0.02]} rot={[0, 0.12, 0]} color="#8C6E4E" />
      </group>

      {/* Friendly Morning Baker Behind Counter (pos z = -2.14, well behind counter back edge -1.95!) */}
      <OrganicStickman3D
        pos={[-0.82, 0.12, -2.14]}
        rotY={0.36}
        headColor="#EFE6D6"
        hat="cap"
        face={FACES.happyArc}
        pose={bakerPose}
        time={time}
        blinkSeed={3670}
      />
      {/* Warm flowing conversation wave between baker & hero */}
      <SpeechRibbon3D from={[-0.72, 1.44, -1.88]} to={[-0.20, 1.42, -1.04]} time={time} amp={0.065} />

      {/* Parked Vintage Neighborhood Bicycle Leaning Near Right Sidewalk */}
      <group position={[1.82, 0.12, -0.78]} rotation={[0, -0.42, 0.08]}>
        <Cyl r={0.28} h={0.03} pos={[-0.44, 0.28, 0]} rot={[Math.PI / 2, 0, 0]} color="#2F343C" />
        <Cyl r={0.28} h={0.03} pos={[0.44, 0.28, 0]} rot={[Math.PI / 2, 0, 0]} color="#2F343C" />
        <Cyl r={0.018} h={0.86} pos={[0, 0.50, 0]} rot={[0, 0, Math.PI / 2 - 0.12]} color="#526C64" />
        <Cyl r={0.018} h={0.56} pos={[-0.36, 0.56, 0]} rot={[0, 0, -0.22]} color="#526C64" />
        <Box size={[0.24, 0.18, 0.22]} pos={[0.48, 0.66, 0]} color="#8C6B4A" />
      </group>

      {/* Morning Pedestrians Strolling Naturally Along 28m Lanes */}
      <ProceduralNPC
        lane={[
          [-14.0, 0.12, -2.55],
          [14.0, 0.12, -2.55],
        ]}
        speed={0.84}
        seed={3671}
        time={time}
      />
      <ProceduralNPC
        lane={[
          [14.0, 0.12, -2.95],
          [-14.0, 0.12, -2.95],
        ]}
        speed={0.76}
        seed={3672}
        time={time}
      />

      <pointLight position={[0.4, 2.8, -0.6]} color="#FFE2B2" intensity={1.48} distance={7.2} decay={2} />
    </group>
  );
};

/**
 * Shot 21 — Sunlit Courtyard Coffee Patio Laughing Unselfconsciously With a Close Friend:
 * Bistro table at tableX = 0.0, tableZ = -0.94, tableWidth = 0.76, tableDepth = 0.66 (edges at x = +-0.38).
 * Hero sits on left at heroX = -0.54 (16cm outside left edge!), Friend sits on right at x = +0.54 (16cm outside right edge!).
 */
export const SunlitCourtyardBistroLaughingWithFriendSet: React.FC<{ time: number }> = ({ time }) => {
  const friendPose = addTalkGesture(POSES.sitTable, time + 0.8, 0.46);

  return (
    <group>
      {/* Sunlit courtyard morning sky + UrbanApartmentFacade at y = 3.8 + dappled PainterlyTree canopy */}
      <mesh position={[0, 4.3, -15.0]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#CCC0A4" />
      </mesh>
      <UrbanApartmentFacade pos={[0.4, 3.8, -8.4]} width={11.0} height={7.6} seed={3621} isNight={false} floors={3} cols={5} />
      <PainterlyTree pos={[-2.6, 0, -2.8]} seed={3623} mood="sunny" scale={1.22} time={time} />
      <PainterlyTree pos={[2.9, 0, -3.4]} seed={3624} mood="sunny" scale={1.14} time={time} />

      {/* Warm herringbone brick courtyard floor + low brick garden wall + wrought-iron archway */}
      <Box size={[11.6, 0.16, 7.6]} pos={[0, -0.08, -1.2]} color="#685446" />
      {Array.from({ length: 11 }).map((_, bx) => (
        <Box
          key={`cbrick-${bx}`}
          size={[0.025, 0.008, 7.2]}
          pos={[-4.5 + bx * 0.9, 0.004, -1.2]}
          color="#524034"
          shadow={false}
        />
      ))}
      <Box size={[11.2, 0.96, 0.24]} pos={[0, 0.48, -4.15]} color="#6E5244" />
      <Box size={[11.3, 0.07, 0.30]} pos={[0, 0.99, -4.15]} color="#8C8072" />
      {Array.from({ length: 13 }).map((_, iIdx) => (
        <Cyl key={`crail-${iIdx}`} r={0.016} h={0.62} pos={[-4.8 + iIdx * 0.8, 1.32, -4.15]} color="#2E333C" />
      ))}
      <Cyl r={0.022} h={10.4} pos={[0, 1.62, -4.15]} rot={[0, 0, Math.PI / 2]} color="#2E333C" />

      {/* Overhead Festoon String Wire Across Courtyard */}
      <OverheadWires y={3.35} spanX={8.6} zPositions={[-1.0, -2.6]} sag={0.26} />

      {/* Background Courtyard Bistro Table & Relaxed Strolling Patrons */}
      <group position={[-2.35, 0, -2.45]}>
        <Cyl r={0.36} h={0.05} pos={[0, 0.73, 0]} color="#6A503C" />
        <Cyl r={0.04} h={0.73} pos={[0, 0.365, 0]} color="#323740" />
      </group>
      <ProceduralNPC
        lane={[
          [-13.5, 0, -3.45],
          [13.5, 0, -3.45],
        ]}
        speed={0.74}
        seed={3681}
        time={time}
      />

      {/* CENTER COURTYARD OAK BISTRO TABLE (tableX = 0, tableZ = -0.94, w = 0.76, d = 0.66 => edges x = +-0.38) */}
      <group position={[0, 0, -0.94]}>
        <Box size={[0.76, 0.055, 0.66]} pos={[0, 0.74, 0]} color="#6E523D" />
        {/* Open 4-leg under-table legroom */}
        {[
          [-0.31, -0.26],
          [0.31, -0.26],
          [-0.31, 0.26],
          [0.31, 0.26],
        ].map(([lx, lz], lIdx) => (
          <Box key={`btleg-${lIdx}`} size={[0.055, 0.74, 0.055]} pos={[lx, 0.37, lz]} color="#363B44" />
        ))}

        {/* Hero's Left Bistro Chair at world [-0.56, 0, -0.92] (hero at [-0.54, 0.10, -0.92], 16cm outside table!) */}
        <group position={[-0.56, 0, 0.02]} rotation={[0, 0.58, 0]}>
          <Box size={[0.44, 0.05, 0.44]} pos={[0, 0.45, 0]} color="#5C4432" />
          <Box size={[0.42, 0.44, 0.045]} pos={[0, 0.70, -0.20]} color="#5C4432" />
          {[
            [-0.18, -0.18],
            [0.18, -0.18],
            [-0.18, 0.18],
            [0.18, 0.18],
          ].map(([cx, cz], cIdx) => (
            <Box key={`hlc-${cIdx}`} size={[0.045, 0.45, 0.045]} pos={[cx, 0.225, cz]} color="#343942" />
          ))}
        </group>

        {/* Friend's Right Bistro Chair at world [+0.56, 0, -0.92] (friend at [+0.54, 0.10, -0.92], 16cm outside table!) */}
        <group position={[0.56, 0, 0.02]} rotation={[0, -0.58, 0]}>
          <Box size={[0.44, 0.05, 0.44]} pos={[0, 0.45, 0]} color="#5C4432" />
          <Box size={[0.42, 0.44, 0.045]} pos={[0, 0.70, -0.20]} color="#5C4432" />
          {[
            [-0.18, -0.18],
            [0.18, -0.18],
            [-0.18, 0.18],
            [0.18, 0.18],
          ].map(([cx, cz], cIdx) => (
            <Box key={`frc-${cIdx}`} size={[0.045, 0.45, 0.045]} pos={[cx, 0.225, cz]} color="#343942" />
          ))}
        </group>

        {/* Two Steaming Morning Coffee Mugs & Shared Pastry Plate */}
        <DrinkMugProp pos={[-0.18, 0.77, 0.04]} seed={3621} steam time={time} />
        <DrinkMugProp pos={[0.18, 0.77, -0.02]} seed={3625} steam time={time} />
        <Cyl r={0.11} h={0.018} pos={[0.0, 0.778, -0.14]} color="#EAE3D4" />
        <Box size={[0.12, 0.05, 0.07]} pos={[0.0, 0.805, -0.14]} rot={[0, 0.25, 0]} color="#CF9A5A" />
      </group>

      {/* Laughing Close Friend Seated Across Bistro Table */}
      <OrganicStickman3D
        pos={[0.54, 0.10, -0.92]}
        rotY={-0.58}
        headColor="#EFE7D8"
        hair="tuft"
        face={FACES.bigLaugh}
        pose={friendPose}
        time={time}
        blinkSeed={3682}
      />
      <SpeechRibbon3D from={[-0.30, 1.38, -0.90]} to={[0.30, 1.38, -0.90]} time={time} amp={0.075} />

      {/* Dappled Sunlight Patches on Brick Courtyard Floor (ZERO ellipseGeometry!) */}
      <mesh position={[0.05, 0.006, -0.58]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.4, 0.85, 1]} layers={LAYER_FX}>
        <circleGeometry args={[0.68, 20]} />
        <meshBasicMaterial color="#FFE6B4" transparent opacity={0.16} />
      </mesh>
      <pointLight position={[-0.4, 2.6, 0.4]} color="#FFE2B0" intensity={1.52} distance={6.8} decay={2} />
    </group>
  );
};

/**
 * Shot 22 — Sunlit Tree-Lined Canal Stone Promenade (Letting Yesterday's Wind Carry Yesterday Away):
 * Shimmering morning canal water, arched stone bridge in distance, PainterlyTree promenade,
 * foreground wrought-iron lamp post on left for cinematic parallax dolly.
 */
export const SunlitCanalPromenadeUnburdenedWalkSet: React.FC<{ time: number }> = ({ time }) => {
  const waterGlint = 0.26 + 0.08 * Math.sin(time * 2.6);

  return (
    <group>
      {/* Morning sky + opposite canal bank facades at y = 3.8 + stone arch bridge */}
      <mesh position={[0, 4.5, -16.0]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#C4C8B8" />
      </mesh>
      <UrbanApartmentFacade pos={[-3.8, 3.8, -10.2]} width={9.6} height={7.6} seed={3632} isNight={false} floors={3} cols={4} />
      <UrbanApartmentFacade pos={[4.4, 3.8, -10.6]} width={9.8} height={7.6} seed={3633} isNight={false} floors={3} cols={5} />

      {/* Stone Promenade Walkway (y = 0) + Recessed Shimmering Canal Water Channel + Opposite Stone Quay */}
      <Box size={[18.0, 0.28, 3.6]} pos={[0, -0.14, -0.35]} color="#66625A" />
      {Array.from({ length: 15 }).map((_, sIdx) => (
        <Box
          key={`pseam-${sIdx}`}
          size={[0.025, 0.008, 3.4]}
          pos={[-6.3 + sIdx * 0.9, 0.004, -0.35]}
          color="#4E4A44"
          shadow={false}
        />
      ))}
      <Box size={[18.0, 0.16, 4.8]} pos={[0, -0.62, -4.45]} color="#46626E" />
      <Box size={[18.0, 0.95, 2.8]} pos={[0, -0.18, -7.95]} color="#5A5650" />

      {/* Animated Sunlit Ripples Across Canal Water (LAYER_FX) */}
      {[-3.2, -1.1, 0.9, 2.8].map((rx, rIdx) => (
        <mesh
          key={`ripple-${rIdx}`}
          position={[rx + Math.sin(time * 0.9 + rIdx) * 0.18, -0.53, -3.6 - (rIdx % 2) * 1.1]}
          rotation={[-Math.PI / 2, 0, 0]}
          layers={LAYER_FX}
        >
          <planeGeometry args={[1.15, 0.07]} />
          <meshBasicMaterial color="#FFF0C8" transparent opacity={waterGlint} />
        </mesh>
      ))}

      {/* Canal-Side Low Stone Coping & Wrought-Iron Balustrade Along z = -2.05 */}
      <Box size={[17.6, 0.22, 0.24]} pos={[0, 0.11, -2.05]} color="#7A746A" />
      <Cyl r={0.024} h={17.4} pos={[0, 0.94, -2.05]} rot={[0, 0, Math.PI / 2]} color="#2C323A" />
      {Array.from({ length: 19 }).map((_, bIdx) => (
        <Cyl key={`cbal-${bIdx}`} r={0.016} h={0.72} pos={[-7.2 + bIdx * 0.8, 0.58, -2.05]} color="#2C323A" />
      ))}

      {/* Distant Stone Footbridge Arch Spanning the Canal on Right-Back */}
      <group position={[4.2, -0.2, -5.2]} rotation={[0, 0.22, 0]}>
        <Box size={[2.2, 0.22, 5.4]} pos={[0, 1.48, 0]} color="#746C60" />
        <Box size={[2.2, 0.58, 0.18]} pos={[0, 1.84, 2.55]} color="#686055" />
        <Box size={[2.2, 0.58, 0.18]} pos={[0, 1.84, -2.55]} color="#686055" />
      </group>

      {/* Sunlit Painterly Trees, Park Bench & Morning Walkers */}
      <PainterlyTree pos={[-3.4, 0, -1.72]} seed={3634} mood="sunny" scale={1.16} time={time} />
      <PainterlyTree pos={[1.9, 0, -1.76]} seed={3635} mood="sunny" scale={1.12} time={time} />
      <PainterlyTree pos={[-1.2, 0.3, -7.2]} seed={3636} mood="sunny" scale={1.08} time={time} />
      <ParkBenchProp pos={[-2.25, 0, -1.56]} rotY={0.06} seed={3622} />

      <ProceduralNPC
        lane={[
          [-14.5, 0, -1.52],
          [14.5, 0, -1.52],
        ]}
        speed={0.92}
        seed={3691}
        time={time}
      />
      <ProceduralNPC
        lane={[
          [14.5, 0.3, -7.15],
          [-14.5, 0.3, -7.15],
        ]}
        speed={0.78}
        seed={3692}
        time={time}
      />

      {/* FOREGROUND PARALLAX LAMP POST ON LEFT */}
      <StreetLampProp pos={[-2.05, 0, 1.58]} rotY={0.2} height={4.2} lit={false} />
      <pointLight position={[0.8, 2.9, 0.6]} color="#FFE2B2" intensity={1.48} distance={7.5} decay={2} />
    </group>
  );
};

/**
 * Shot 23 — Golden Morning Park Hill Overlook Above Waking City Rooftops:
 * Grassy hilltop terrace, stone retaining wall & timber rail along z = -2.22, ParkBenchProp on left,
 * sweeping sunlit city rooftops below; hero walks cleanly into open sunlight beside the bench.
 */
export const ParkHillOverlookSunlitCityBenchSet: React.FC<{ time: number }> = ({ time }) => {
  return (
    <group>
      {/* Warm golden-morning sky backdrop + rising sun glow disc + valley of sunlit city rooftops below */}
      <mesh position={[0, 4.6, -16.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#D4C4A2" />
      </mesh>
      <mesh position={[3.2, 4.4, -15.8]} layers={LAYER_FX}>
        <circleGeometry args={[1.15, 28]} />
        <meshBasicMaterial color="#FFF0C4" transparent opacity={0.44} />
      </mesh>

      {/* Miniature Layered City Valley Below the Hilltop Overlook */}
      {[
        { x: -4.2, y: 0.4, z: -8.6, w: 2.2, h: 3.2, c: "#7E786E" },
        { x: -1.8, y: 0.7, z: -9.4, w: 2.4, h: 3.8, c: "#706E6A" },
        { x: 0.8, y: 0.5, z: -8.8, w: 2.1, h: 3.4, c: "#847C70" },
        { x: 3.4, y: 0.8, z: -9.6, w: 2.5, h: 4.0, c: "#76726C" },
        { x: 5.6, y: 0.3, z: -8.4, w: 2.0, h: 2.9, c: "#887E70" },
      ].map((b, bIdx) => (
        <group key={`valley-bldg-${bIdx}`} position={[b.x, b.y, b.z]}>
          <Box size={[b.w, b.h, 1.6]} pos={[0, 0, 0]} color={b.c} />
          <Box size={[b.w + 0.12, 0.14, 1.72]} pos={[0, b.h / 2 + 0.06, 0]} color="#9C6A54" />
        </group>
      ))}
      <PainterlyTree pos={[-2.8, -1.4, -5.8]} seed={3637} mood="sunny" scale={1.18} time={time} />
      <PainterlyTree pos={[2.2, -1.5, -6.2]} seed={3638} mood="sunny" scale={1.12} time={time} />

      {/* Grassy Park Hilltop Terrace + Flagstone Path + Low Stone Retaining Wall & Timber Rail */}
      <Box size={[13.6, 0.28, 6.2]} pos={[0, -0.14, -0.5]} color="#58684C" />
      {[-1.8, -0.9, 0.0, 0.9, 1.8].map((px, pIdx) => (
        <Box
          key={`flagstone-${pIdx}`}
          size={[0.76, 0.025, 0.58]}
          pos={[px, 0.012, -0.86 + (pIdx % 2) * 0.16]}
          rot={[0, (pIdx - 2) * 0.06, 0]}
          color="#7C766C"
        />
      ))}
      <Box size={[13.2, 0.42, 0.32]} pos={[0, 0.21, -2.28]} color="#706A60" />
      <Box size={[12.8, 0.07, 0.12]} pos={[0, 0.96, -2.28]} color="#6A503B" />
      {Array.from({ length: 11 }).map((_, pIdx) => (
        <Box key={`hpost-${pIdx}`} size={[0.09, 0.58, 0.09]} pos={[-5.0 + pIdx * 1.0, 0.68, -2.28]} color="#584230" />
      ))}

      {/* Park Bench on Left + Large Sunlit Canopy Tree + Unlit Morning Park Lamp */}
      <ParkBenchProp pos={[-1.72, 0, -1.44]} rotY={0.28} seed={3623} />
      <PainterlyTree pos={[-3.35, 0, -1.85]} seed={3639} mood="sunny" scale={1.24} time={time} />
      <StreetLampProp pos={[2.65, 0, -1.78]} rotY={-0.38} height={4.1} lit={false} />

      <pointLight position={[1.8, 2.9, -1.2]} color="#FFE2B0" intensity={1.56} distance={7.8} decay={2} />
    </group>
  );
};

/**
 * Shot 24 — Grand Auteur Crane Pull-Back Finale Over Sunlit Tree-Lined Morning Boulevard:
 * Wide stone avenue plaza, 4 sunlit UrbanApartmentFacades at y = 3.8, 5 PainterlyTrees, OverheadWires,
 * flower kiosk, crosswalk stripes, and 6 lively morning pedestrians strolling along 30m lanes!
 */
export const CranePullbackMorningBoulevardOpenLifeFinaleSet: React.FC<{ time: number }> = ({ time }) => {
  return (
    <group>
      {/* Radiant morning sky backdrop + soft golden sun halo */}
      <mesh position={[0, 5.2, -17.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#D6C8A8" />
      </mesh>
      <mesh position={[2.8, 5.6, -16.8]} layers={LAYER_FX}>
        <circleGeometry args={[1.45, 28]} />
        <meshBasicMaterial color="#FFF2CA" transparent opacity={0.48} />
      </mesh>

      {/* Sunlit Urban Apartment Blocks Lining the Morning Boulevard (strictly at y = 3.8!) */}
      <UrbanApartmentFacade pos={[-5.4, 3.8, -8.2]} width={9.6} height={7.6} seed={3641} isNight={false} floors={4} cols={4} />
      <UrbanApartmentFacade pos={[5.4, 3.8, -8.2]} width={9.6} height={7.6} seed={3642} isNight={false} floors={4} cols={5} />
      <UrbanApartmentFacade pos={[-6.2, 3.8, -3.4]} rotY={0.48} width={7.8} height={7.6} seed={3643} isNight={false} floors={3} cols={4} />
      <UrbanApartmentFacade pos={[6.2, 3.8, -3.4]} rotY={-0.48} width={7.8} height={7.6} seed={3644} isNight={false} floors={3} cols={4} />

      {/* Wide Stone Pedestrian Plaza (y = 0) + Crosswalk Avenue + Tree Planters */}
      <Box size={[22.0, 0.22, 14.0]} pos={[0, -0.11, -2.5]} color="#6E685E" />
      <Box size={[22.0, 0.02, 3.2]} pos={[0, 0.01, -4.6]} color="#52545A" />
      {Array.from({ length: 9 }).map((_, zIdx) => (
        <Box
          key={`zebra-${zIdx}`}
          size={[0.68, 0.025, 2.2]}
          pos={[-3.2 + zIdx * 0.8, 0.016, -4.6]}
          color="#DED6C6"
          shadow={false}
        />
      ))}

      {/* Avenue of 5 Sunlit Painterly Trees, Benches, Streetlamps & Overhead Wires */}
      <PainterlyTree pos={[-3.8, 0, -2.2]} seed={3645} mood="sunny" scale={1.18} time={time} />
      <PainterlyTree pos={[3.9, 0, -2.2]} seed={3646} mood="sunny" scale={1.16} time={time} />
      <PainterlyTree pos={[-4.6, 0, -6.6]} seed={3647} mood="sunny" scale={1.22} time={time} />
      <PainterlyTree pos={[4.6, 0, -6.6]} seed={3648} mood="sunny" scale={1.20} time={time} />
      <PainterlyTree pos={[0.2, 0, -7.2]} seed={3649} mood="sunny" scale={1.12} time={time} />
      <OverheadWires y={5.1} spanX={15.0} zPositions={[-3.2, -5.8, -7.6]} sag={0.38} />
      <StreetLampProp pos={[-2.95, 0, -1.15]} rotY={0.32} height={4.4} lit={false} />
      <StreetLampProp pos={[3.05, 0, -1.15]} rotY={-0.32} height={4.4} lit={false} />
      <ParkBenchProp pos={[-2.55, 0, -2.15]} rotY={0.18} seed={3641} />
      <ParkBenchProp pos={[2.65, 0, -2.15]} rotY={-0.18} seed={3642} />

      {/* Corner Morning Flower & Book Stall on Left Plaza */}
      <group position={[-3.35, 0, -0.45]} rotation={[0, 0.35, 0]}>
        <Box size={[1.36, 0.76, 0.58]} pos={[0, 0.38, 0]} color="#6A503C" />
        {[-0.42, 0.0, 0.42].map((fx, fIdx) => (
          <group key={`flbucket-${fIdx}`} position={[fx, 0.88, 0]}>
            <Cyl r={0.11} r2={0.09} h={0.24} pos={[0, 0, 0]} color="#7D8690" />
            <mesh position={[0, 0.16, 0]}>
              <sphereGeometry args={[0.13, 10, 8]} />
              <meshStandardMaterial
                color={fIdx === 0 ? "#D8A458" : fIdx === 1 ? "#C86B5A" : "#E6DEC8"}
                roughness={0.95}
              />
            </mesh>
          </group>
        ))}
      </group>

      {/* 6 Lively Morning Crowd Pedestrians Strolling Across 30m Boulevard Lanes */}
      <ProceduralNPC lane={[[-15.0, 0, -2.85], [15.0, 0, -2.85]]} speed={0.88} seed={3693} time={time} />
      <ProceduralNPC lane={[[15.0, 0, -3.35], [-15.0, 0, -3.35]]} speed={0.80} seed={3694} time={time} />
      <ProceduralNPC lane={[[-15.0, 0, -5.65], [15.0, 0, -5.65]]} speed={0.94} seed={3695} isBlank time={time} />
      <ProceduralNPC lane={[[15.0, 0, -6.15], [-15.0, 0, -6.15]]} speed={0.76} seed={3696} time={time} />
      <ProceduralNPC lane={[[-3.1, 0, -12.0], [-2.6, 0, 12.0]]} speed={0.82} seed={3697} isBlank time={time} />
      <ProceduralNPC lane={[[2.8, 0, 12.0], [2.4, 0, -12.0]]} speed={0.78} seed={3698} time={time} />

      <pointLight position={[1.2, 3.6, 0.8]} color="#FFE4B6" intensity={1.58} distance={9.5} decay={2} />
    </group>
  );
};
