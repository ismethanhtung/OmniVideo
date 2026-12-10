// EP27 ACT IV — "Ít đi không có nghĩa là cô độc hơn" (Engine v2.7 — 100% NEW SETS)
// MacroWarmGazeAcrossTableSet, OldPhotoStripFridgeKitchenSet,
// AutumnRiversideTwoFriendsWalkSet (crowd), CampfireTwoChairsNightHillSet,
// DuskAlleyWarmNoodleShopCraneSet. ZERO indoor potted plants, 100% distance-locked crowd lanes!
import React, { useEffect, useMemo } from "react";
import * as THREE from "three";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look } from "../engine/Stage";
import {
  GOUACHE,
  chiaroscuroWallLook,
  lonelyNightRoomLook,
  melancholyAlleyLook,
} from "../engine/ling/moods";
import {
  RoomTrim,
  DrinkMugProp,
  UrbanApartmentFacade,
  OverheadWires,
  PainterlyTree,
  ProceduralNPC,
} from "../engine/ling/decor3d";
import { OrganicStickman3D } from "../engine/ling/OrganicStickman3D";
import { FACES } from "../engine/ling/faceRig";
import { POSES, addTalkGesture } from "../engine/ling/poseRig";

export const macroAcrossTableLook: Look = {
  ...chiaroscuroWallLook,
  sun: { pos: [-3, 5, 4], color: "#FFD69A", intensity: 1.32, shadow: 12 },
  ambient: 0.13,
  exposure: 0.95,
  aperture: 0.46,
  bloom: 0.54,
};

export const fridgeKitchenLook: Look = {
  ...lonelyNightRoomLook,
  sun: { pos: [-2, 6, 3], color: "#F4CE92", intensity: 1.28, shadow: 14 },
  ambient: 0.13,
  exposure: 0.95,
  bloom: 0.48,
  aperture: 0.30,
};

export const riversideAutumnLook: Look = {
  ...melancholyAlleyLook,
  fog: "#5A524C",
  fogNear: 8,
  fogFar: 36,
  sun: { pos: [-5, 5, -14], color: "#F6C888", intensity: 1.68, shadow: 22 },
  hemi: { sky: "#A69686", ground: "#38322E", intensity: 0.54 },
  ambient: 0.13,
  exposure: 0.95,
  bloom: 0.56,
  aperture: 0.26,
};

export const nightHillTwoChairsLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#1A2232",
  fogNear: 8,
  fogFar: 42,
  sun: { pos: [0, 6, 4], color: "#F6CA88", intensity: 1.18, shadow: 16 },
  hemi: { sky: "#4E5E7A", ground: "#1E2026", intensity: 0.44 },
  ambient: 0.12,
  exposure: 0.95,
  bloom: 0.56,
  aperture: 0.24,
};

export const noodleShopCraneLook: Look = {
  ...melancholyAlleyLook,
  fog: "#383C4A",
  fogNear: 9,
  fogFar: 46,
  sun: { pos: [-4, 6, -12], color: "#F6C88A", intensity: 1.52, shadow: 22 },
  hemi: { sky: "#7C8498", ground: "#2E2C30", intensity: 0.52 },
  ambient: 0.13,
  exposure: 0.95,
  bloom: 0.58,
  aperture: 0.18,
};

/** Intimate OTS Macro Across Warm Eatery Bokeh — Friend's Blurred Shoulder on Left Framing Hero */
export const MacroWarmGazeAcrossTableSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    <Box size={[10, 0.2, 8]} pos={[0, -0.1, -1]} color="#382C24" />
    <Box size={[10, 5, 0.2]} pos={[0, 2.4, -3.2]} color="#4E3E34" />
    {/* Warm lantern bokeh behind hero */}
    {[[-1.4, 2.25], [1.45, 2.1], [-0.45, 2.75], [0.72, 2.6], [1.85, 1.55]].map(([x, y], i) => (
      <mesh key={i} position={[x, y + Math.sin(time * 0.6 + i) * 0.04, -2.7]} layers={LAYER_FX}>
        <circleGeometry args={[0.22 + (i % 2) * 0.08, 20]} />
        <meshBasicMaterial color="#FFDCA0" transparent opacity={0.30} depthWrite={false} toneMapped={false} />
      </mesh>
    ))}
    {/* Subtle out-of-focus OTS friend silhouette on far lower-left */}
    <OrganicStickman3D pos={[-0.64, -0.16, 0.68]} rotY={Math.PI - 0.25} isBack pose={POSES.sitTable} time={time} headColor="#CFC8BA" />
  </group>
);

/** Midnight Apartment Kitchen: Simmering Kettle, 2 Mugs, Aged Photobooth Strips Magneted to Fridge */
export const OldPhotoStripFridgeKitchenSet: React.FC<{ time: number }> = ({ time }) => {
  const stripTex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 180;
    c.height = 420;
    const ctx = c.getContext("2d");
    if (ctx) {
      ctx.fillStyle = "#EAE0CC";
      ctx.fillRect(0, 0, 180, 420);
      for (let f = 0; f < 3; f++) {
        const y = 18 + f * 132;
        ctx.fillStyle = "#6E7E8E";
        ctx.fillRect(16, y, 148, 112);
        // Two smiling stickman heads side by side in each photobooth frame!
        [62, 118].forEach((hx) => {
          ctx.fillStyle = "#F2EBDD";
          ctx.beginPath();
          ctx.arc(hx, y + 54, 24, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = "#1E1C1A";
          ctx.lineWidth = 3;
          ctx.stroke();
        });
      }
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.needsUpdate = true;
    return t;
  }, []);
  useEffect(() => () => stripTex.dispose(), [stripTex]);

  return (
    <group>
      <Box size={[10, 0.2, 8]} pos={[0, -0.1, 0]} color="#362E28" />
      <Box size={[10, 4.6, 0.2]} pos={[0, 2.2, -2.2]} color="#464E5C" />
      <RoomTrim w={9.8} d={7.8} h={4.3} backZ={-2.2} color="#26221E" />

      {/* Kitchen counter + simmering kettle + 2 mugs + overhead spice shelf */}
      <Box size={[2.35, 0.88, 0.82]} pos={[-1.05, 0.44, -1.62]} color="#5A4636" />
      <Box size={[2.45, 0.06, 0.88]} pos={[-1.05, 0.90, -1.60]} color="#CFC6B4" />
      <Cyl r={0.14} r2={0.17} h={0.20} pos={[-1.35, 1.03, -1.55]} color="#7C8894" />
      <DrinkMugProp pos={[-0.78, 0.93, -1.48]} seed={2901} steam time={time} />
      <DrinkMugProp pos={[-0.48, 0.93, -1.52]} seed={2902} steam time={time} />
      <Box size={[1.8, 0.05, 0.26]} pos={[-1.1, 2.18, -1.95]} color="#544030" />
      {[-1.65, -1.3, -0.95, -0.6].map((jx, i) => (
        <Cyl key={i} r={0.055} r2={0.055} h={0.18} pos={[jx, 2.29, -1.95]} color={[GOUACHE.mutedOchre, GOUACHE.fadedBrick, GOUACHE.dustySage, GOUACHE.slateBlue][i]} />
      ))}

      {/* Cream-slate refrigerator on right displaying 2 photobooth strips & sticky note + colored magnets */}
      <group position={[0.92, 0, -1.45]}>
        <Box size={[1.18, 2.28, 0.86]} pos={[0, 1.14, 0]} color="#D6CFC0" />
        <Box size={[1.19, 0.03, 0.87]} pos={[0, 1.48, 0]} color="#8C867C" />
        <Box size={[0.04, 0.48, 0.05]} pos={[-0.48, 1.82, 0.45]} color="#6E747C" />
        <Box size={[0.04, 0.56, 0.05]} pos={[-0.48, 1.05, 0.45]} color="#6E747C" />
        {/* Photobooth strip 1 & 2 */}
        <mesh position={[-0.08, 1.78, 0.44]} rotation={[0, 0, -0.05]} layers={LAYER_FX}>
          <planeGeometry args={[0.24, 0.56]} />
          <meshBasicMaterial map={stripTex} />
        </mesh>
        <mesh position={[0.26, 1.72, 0.44]} rotation={[0, 0, 0.07]} layers={LAYER_FX}>
          <planeGeometry args={[0.22, 0.52]} />
          <meshBasicMaterial map={stripTex} />
        </mesh>
        {/* Warm yellow note */}
        <mesh position={[0.10, 1.16, 0.44]} rotation={[0, 0, -0.04]} layers={LAYER_FX}>
          <planeGeometry args={[0.28, 0.24]} />
          <meshBasicMaterial color="#E6CA84" />
        </mesh>
        {/* Red/slate circular magnets */}
        {[[-0.08, 2.03], [0.26, 1.96], [0.10, 1.26]].map(([mx, my], i) => (
          <mesh key={i} position={[mx, my, 0.446]} layers={LAYER_FX}>
            <circleGeometry args={[0.028, 12]} />
            <meshBasicMaterial color={i === 0 ? GOUACHE.fadedBrick : GOUACHE.slateBlue} />
          </mesh>
        ))}
      </group>
      <pointLight position={[-0.3, 2.45, -0.55]} color="#FFD89A" intensity={1.55} distance={5.2} decay={1.8} />
    </group>
  );
};

/** Golden-Autumn Riverside Promenade (CROWD #8 — 10 strollers on 32m lanes + Autumn PainterlyTrees) */
export const AutumnRiversideTwoFriendsWalkSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    {/* Wide stone riverside walkway + river water on left */}
    <Box size={[7.6, 0.35, 36]} pos={[1.2, -0.18, -6]} color="#5A534A" />
    <mesh position={[-12, -0.55, -8]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
      <planeGeometry args={[20, 42]} />
      <meshBasicMaterial color="#2C3848" />
    </mesh>
    {/* Shimmering sunset reflections on water */}
    {[-6, -12, -18].map((rz, i) => (
      <mesh key={i} position={[-5.2 - i * 0.6, -0.52, rz]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <planeGeometry args={[1.2, 4.5]} />
        <meshBasicMaterial color="#F2C886" transparent opacity={0.26} />
      </mesh>
    ))}

    {/* Iron river balustrade along x=-2.45 + vintage lamps */}
    <Box size={[0.08, 0.06, 36]} pos={[-2.45, 0.96, -6]} color="#26282E" />
    {Array.from({ length: 28 }).map((_, i) => (
      <Cyl key={i} r={0.016} r2={0.016} h={0.96} pos={[-2.45, 0.48, 8 - i * 1.15]} color="#26282E" />
    ))}
    {[-14, -7, 0].map((lz, i) => (
      <group key={i} position={[-2.42, 0.98, lz]}>
        <Cyl r={0.035} r2={0.05} h={1.85} pos={[0, 0.92, 0]} color="#26282E" />
        <mesh position={[0, 1.94, 0]} layers={LAYER_FX}>
          <sphereGeometry args={[0.13, 12, 10]} />
          <meshBasicMaterial color="#FFE0A4" toneMapped={false} />
        </mesh>
      </group>
    ))}

    {/* Sketched apartments on right & autumn PainterlyTrees */}
    <UrbanApartmentFacade pos={[5.4, 3.8, -8]} rotY={-Math.PI / 2} width={32} height={8.0} seed={2911} floors={4} cols={9} />
    <PainterlyTree pos={[3.5, 0, -4.5]} seed={2912} mood="autumn" scale={1.18} time={time} />
    <PainterlyTree pos={[3.6, 0, -11.5]} seed={2913} mood="autumn" scale={1.22} time={time} />
    <PainterlyTree pos={[-14.5, -0.4, -18]} seed={2914} mood="dusk" scale={1.5} time={time} />

    {/* 10 background strollers on 32m off-screen-wrapped promenade lanes */}
    {Array.from({ length: 10 }).map((_, i) => {
      const towardCam = i % 2 === 0;
      const laneX = towardCam ? 2.15 + (i % 2) * 0.48 : -1.75 + (i % 2) * 0.35;
      const lane: [[number, number, number], [number, number, number]] = towardCam
        ? [[laneX, 0, -19], [laneX, 0, 13]]
        : [[laneX, 0, 13], [laneX, 0, -19]];
      return <ProceduralNPC key={`rw-${i}`} lane={lane} speed={0.68} seed={2920 + i} isBlank={i % 3 !== 0} time={time} />;
    })}
  </group>
);

/** Quiet Night Hilltop Overlook: Warm Brazier Lantern, Two Folding Chairs & Twinkling City Valley */
export const CampfireTwoChairsNightHillSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    <Box size={[18, 0.3, 14]} pos={[0, -0.15, -1]} color="#2C322E" />
    <PainterlyTree pos={[-3.8, 0, -2.6]} seed={2931} mood="night" scale={1.25} time={time} />

    {/* Distant dark apartment valley + twinkling window lights */}
    <mesh position={[0, 3.5, -22]} layers={LAYER_FX}>
      <planeGeometry args={[56, 20]} />
      <meshBasicMaterial color="#1C2638" />
    </mesh>
    {Array.from({ length: 42 }).map((_, i) => (
      <mesh
        key={i}
        position={[-14 + (i % 14) * 2.1 + ((i * 7) % 3) * 0.3, -0.2 + Math.floor(i / 14) * 0.75, -15 - (i % 2) * 2]}
        layers={LAYER_FX}
      >
        <planeGeometry args={[0.22, 0.26]} />
        <meshBasicMaterial color={i % 4 === 0 ? "#A8C0DC" : "#F2C47E"} toneMapped={false} />
      </mesh>
    ))}

    {/* Warm glowing iron brazier / camp lantern in center */}
    <Cyl r={0.24} r2={0.18} h={0.28} pos={[0, 0.18, -1.15]} color="#2E2A28" />
    <mesh position={[0, 0.38, -1.15]} layers={LAYER_FX}>
      <sphereGeometry args={[0.15 + Math.sin(time * 5) * 0.015, 12, 10]} />
      <meshBasicMaterial color="#FFB866" toneMapped={false} />
    </mesh>
    <pointLight position={[0, 0.85, -1.0]} color="#FFC87A" intensity={2.4} distance={6} decay={1.8} />

    {/* Two Folding Wood-and-Canvas Chairs (seat y=0.45) + Friend seated on right chair */}
    {[-0.92, 0.92].map((cx, i) => (
      <group key={i} position={[cx, 0, -1.05]} rotation={[0, i === 0 ? 0.32 : -0.32, 0]}>
        <Box size={[0.56, 0.05, 0.52]} pos={[0, 0.44, 0]} color={GOUACHE.agedCream} />
        <Box size={[0.05, 0.45, 0.52]} pos={[-0.26, 0.22, 0]} color="#5A4432" />
        <Box size={[0.05, 0.45, 0.52]} pos={[0.26, 0.22, 0]} color="#5A4432" />
      </group>
    ))}
    <OrganicStickman3D
      pos={[0.92, 0.11, -1.05]}
      rotY={-0.38}
      hasGlasses
      face={FACES.gentleClosed}
      pose={addTalkGesture(POSES.sitBench, time * 0.9, 0.45)}
      time={time + 0.5}
      headColor="#EFE8DA"
      blinkSeed={2935}
    />
  </group>
);

/** Full-Screen Evening Corner Noodle/Tea Shop Crane Set (Centered naturally with zero side-card clutter!) */
export const DuskAlleyWarmNoodleShopCraneSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    <Box size={[28, 0.25, 28]} pos={[0, -0.12, -8]} color="#3C3A3C" />
    {/* Sketched apartment blocks framing the evening street */}
    <UrbanApartmentFacade pos={[0, 4.0, -5.2]} rotY={0} width={15} height={8.4} seed={2941} isNight floors={4} cols={5} />
    <UrbanApartmentFacade pos={[-10.5, 4.0, -10.5]} rotY={0.22} width={16} height={8.8} seed={2942} isNight floors={5} cols={6} />
    <UrbanApartmentFacade pos={[10.5, 4.0, -10.0]} rotY={-0.22} width={16} height={8.8} seed={2943} isNight floors={5} cols={6} />
    <OverheadWires y={4.8} spanX={16} zPositions={[-2.5, -6.5, -10.5]} sag={0.36} />
    <PainterlyTree pos={[-4.8, 0, -3.8]} seed={2944} mood="dusk" scale={1.25} time={time} />
    <PainterlyTree pos={[5.2, 0, -3.8]} seed={2945} mood="autumn" scale={1.2} time={time} />

    {/* Warm glowing open corner shop awning + outdoor wooden table centered at x=0 */}
    <group position={[0, 0, -2.35]}>
      <Box size={[2.9, 0.08, 1.5]} pos={[0, 2.45, -0.4]} rot={[0.26, 0, 0]} color={GOUACHE.fadedBrick} />
      <mesh position={[0, 1.45, -1.1]} layers={LAYER_FX}>
        <planeGeometry args={[2.4, 1.65]} />
        <meshBasicMaterial color="#F4CA86" toneMapped={false} />
      </mesh>
      <mesh position={[-1.12, 2.08, 0.15]} scale={[1, 1.2, 1]} layers={LAYER_FX}>
        <sphereGeometry args={[0.16, 12, 10]} />
        <meshBasicMaterial color="#FFDA98" toneMapped={false} />
      </mesh>
      <Box size={[1.05, 0.06, 0.72]} pos={[0, 0.74, 0]} color="#644A36" />
      {[[-0.46, -0.30], [0.46, -0.30], [-0.46, 0.30], [0.46, 0.30]].map(([lx, lz], i) => (
        <Box key={i} size={[0.06, 0.74, 0.06]} pos={[lx, 0.37, lz]} color="#382A20" />
      ))}
      <DrinkMugProp pos={[-0.18, 0.77, 0]} seed={2951} steam time={time} />
      <DrinkMugProp pos={[0.18, 0.77, 0]} seed={2952} steam time={time} />
      <Cyl r={0.19} r2={0.19} h={0.05} pos={[-0.68, 0.45, 0]} color="#4E3A2C" />
      <Cyl r={0.04} r2={0.045} h={0.44} pos={[-0.68, 0.22, 0]} color="#2A201A" />
      <Cyl r={0.19} r2={0.19} h={0.05} pos={[0.68, 0.45, 0]} color="#4E3A2C" />
      <Cyl r={0.04} r2={0.045} h={0.44} pos={[0.68, 0.22, 0]} color="#2A201A" />
      <OrganicStickman3D
        pos={[0.68, 0.11, 0]}
        rotY={-0.65}
        hasGlasses
        face={FACES.warmSmile}
        pose={addTalkGesture(POSES.raiseGlass, time * 1.1, 0.65)}
        time={time + 0.4}
        headColor="#EFE8DA"
        blinkSeed={2955}
      />
    </group>
    <pointLight position={[0, 2.35, -1.65]} color="#FFD696" intensity={2.8} distance={8} decay={1.6} />
  </group>
);

/** Shot 24 Pure-Visual Finale:Vast Dark Apartment Facade With ONE Warm Lit Window Holding Two Friends Talking */
export const LoneWarmFriendshipWindowFinaleSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    {/* Dark apartment facade wall with recessed warm glowing room at (0, 2.2, -3.2) */}
    <Box size={[18, 3.2, 0.35]} pos={[0, 5.2, -3.0]} color="#222834" />
    <Box size={[18, 1.35, 0.35]} pos={[0, 0.68, -3.0]} color="#222834" />
    <Box size={[7.6, 2.25, 0.35]} pos={[-5.2, 2.48, -3.0]} color="#222834" />
    <Box size={[7.6, 2.25, 0.35]} pos={[5.2, 2.48, -3.0]} color="#222834" />

    {/* Surrounding dark/unlit apartment windows with subtle iron grille lines */}
    {[-5.6, -3.2, 3.2, 5.6].map((wx, c) =>
      [2.45, 4.65].map((wy, r) => (
        <group key={`${c}-${r}`} position={[wx, wy, -2.80]}>
          <mesh layers={LAYER_FX}>
            <planeGeometry args={[1.35, 1.45]} />
            <meshBasicMaterial color="#181E28" />
          </mesh>
          <Box size={[1.42, 0.05, 0.06]} pos={[0, -0.74, 0.02]} color="#343C48" />
        </group>
      )),
    )}

    {/* ONE Warm Golden Lit Apartment Room Inside the Window Opening */}
    <group position={[0, 1.38, -3.85]}>
      <Box size={[3.1, 2.35, 0.14]} pos={[0, 1.12, -0.85]} color="#C89E68" shadow={false} />
      <Box size={[3.1, 0.12, 1.85]} pos={[0, 0, 0]} color="#5C4432" />
      {/* Hanging warm ceiling lamp inside the room */}
      <mesh position={[0, 1.95, -0.25]} layers={LAYER_FX}>
        <sphereGeometry args={[0.14, 12, 10]} />
        <meshBasicMaterial color="#FFE6AA" toneMapped={false} />
      </mesh>
      <pointLight position={[0, 1.75, 0.25]} color="#FFD692" intensity={3.2} distance={7.5} decay={1.7} />
      {/* Small dining table (4 corner legs) + 2 stools + 2 friends sitting across from each other in quiet warmth */}
      <Box size={[0.92, 0.06, 0.62]} pos={[0, 0.72, -0.25]} color="#5A402E" />
      {[[-0.40, -0.25], [0.40, -0.25], [-0.40, 0.25], [0.40, 0.25]].map(([lx, lz], i) => (
        <Box key={i} size={[0.05, 0.66, 0.05]} pos={[lx, 0.39, -0.25 + lz]} color="#3B2A1E" />
      ))}
      <Cyl r={0.17} r2={0.17} h={0.05} pos={[-0.62, 0.45, -0.25]} color="#4A3526" />
      <Cyl r={0.035} r2={0.04} h={0.39} pos={[-0.62, 0.25, -0.25]} color="#2E2118" />
      <Cyl r={0.17} r2={0.17} h={0.05} pos={[0.62, 0.45, -0.25]} color="#4A3526" />
      <Cyl r={0.035} r2={0.04} h={0.39} pos={[0.62, 0.25, -0.25]} color="#2E2118" />
      <DrinkMugProp pos={[-0.18, 0.75, -0.25]} seed={2961} steam time={time} />
      <DrinkMugProp pos={[0.18, 0.75, -0.25]} seed={2962} steam time={time} />
      <OrganicStickman3D
        pos={[-0.62, 0.15, -0.25]}
        rotY={0.72}
        scale={0.88}
        face={FACES.warmSmile}
        pose={addTalkGesture(POSES.sitTable, time * 0.9, 0.55)}
        time={time}
        headColor="#F4EFE6"
        blinkSeed={2965}
      />
      <OrganicStickman3D
        pos={[0.62, 0.15, -0.25]}
        rotY={-0.72}
        scale={0.88}
        hasGlasses
        face={FACES.gentleClosed}
        pose={addTalkGesture(POSES.sitTable, time * 0.85 + 0.6, 0.5)}
        time={time + 0.4}
        headColor="#EFE8DA"
        blinkSeed={2966}
      />
    </group>
    {/* Window frame mullion */}
    <Box size={[2.86, 0.07, 0.12]} pos={[0, 1.38, -2.82]} color="#38404C" />
    <Box size={[0.05, 2.22, 0.08]} pos={[0, 2.48, -2.82]} color="#38404C" />

    {/* Foreground painterly tree branches & overhead wires */}
    <PainterlyTree pos={[-3.6, -0.8, -0.8]} seed={2971} mood="night" scale={1.15} time={time} />
    <OverheadWires y={3.85} spanX={12} zPositions={[-1.2, -2.2]} sag={0.28} />
  </group>
);
