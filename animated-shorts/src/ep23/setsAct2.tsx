// EP23 ACT II — "Nghịch lý tàn nhẫn: Càng nhường, càng bị xem nhẹ" (Engine v2.5)
// Bespoke surreal & cinematic 3D dioramas: GiantSeesawRoomSet, GlassConferenceCorridorSet,
// LowAngleDemandingAlleySet (5.mp4 @1:57!), ChameleonMaskWallSet.
import React, { useEffect, useMemo } from "react";
import * as THREE from "three";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look } from "../engine/Stage";
import {
  LING_CINEMA,
  GOUACHE,
  chiaroscuroWallLook,
  mutedOfficeLook,
  melancholyAlleyLook,
} from "../engine/ling/moods";
import {
  PainterlyTree,
  UrbanApartmentFacade,
  OverheadWires,
  LushPottedPlant,
} from "../engine/ling/decor3d";
import { OrganicStickman3D } from "../engine/ling/OrganicStickman3D";
import { FACES } from "../engine/ling/faceRig";
import { POSES } from "../engine/ling/poseRig";

export const seesawLook: Look = {
  ...chiaroscuroWallLook,
  fog: "#3C3836",
  sun: { pos: [-4, 8, 5], color: "#F2D2A0", intensity: 1.7, shadow: 18 },
  hemi: { sky: "#949098", ground: "#343030", intensity: 0.50 },
  ambient: 0.14,
  exposure: 0.94,
  vignette: 0.54,
  bloom: 0.42,
  aperture: 0.24,
};

export const glassCorridorLook: Look = {
  ...mutedOfficeLook,
  fog: "#26303E",
  sun: { pos: [3, 6, 3], color: "#B8CCE2", intensity: 1.35, shadow: 16 },
  hemi: { sky: "#7C92AE", ground: "#2A323E", intensity: 0.48 },
  ambient: 0.13,
  exposure: 0.92,
  vignette: 0.56,
  bloom: 0.46,
  aperture: 0.44,
};

export const lowAngleAlley23Look: Look = {
  ...melancholyAlleyLook,
  fog: "#D8C29C",
  fogNear: 9,
  fogFar: 32,
  sun: { pos: [0.5, 9.5, -14.0], color: "#FFE0AC", intensity: 2.0, shadow: 24 },
  hemi: { sky: "#DFC8A0", ground: "#4E4A44", intensity: 0.62 },
  ambient: 0.15,
  exposure: 0.98,
  aperture: 0.22,
  vignette: 0.48,
  bloom: 0.50,
};

export const maskWallLook: Look = {
  ...chiaroscuroWallLook,
  sun: { pos: [3.2, 4.5, 3.8], color: "#FFE2B0", intensity: 1.95, shadow: 16 },
  hemi: { sky: "#C2B29C", ground: "#444854", intensity: 0.54 },
  ambient: 0.15,
  exposure: 0.96,
  vignette: 0.54,
  bloom: 0.42,
  aperture: 0.30,
};

/** Shot 7 — Surreal Giant Tilted Seesaw Room: 1 strained hero lifting 4 relaxed matte-grey figures */
export const GiantSeesawRoomSet: React.FC<{ time: number }> = ({ time }) => {
  const wobble = Math.sin(time * 2.2) * 0.015;
  return (
    <group>
      <Box size={[14, 0.2, 12]} pos={[0, -0.1, 0]} color="#4B443E" />
      <Box size={[14, 5.8, 0.2]} pos={[0, 2.8, -3.5]} color="#7D7266" />
      {/* Dramatic diagonal window shadow slice on back wall */}
      <mesh position={[-2.2, 2.6, -3.34]} rotation={[0, 0, -0.45]} layers={LAYER_FX}>
        <planeGeometry args={[5.8, 8.2]} />
        <meshBasicMaterial color="#1E222E" transparent opacity={0.52} depthWrite={false} />
      </mesh>
      {/* Heavy iron pyramid fulcrum in center */}
      <Box size={[0.85, 0.95, 0.78]} pos={[0, 0.48, 0]} color="#343840" />
      {/* Tilted massive wooden seesaw plank */}
      <group position={[0, 1.0, 0]} rotation={[0, 0, 0.22 + wobble]}>
        <Box size={[5.8, 0.14, 0.72]} pos={[0, 0, 0]} color="#7D5A3E" />
        {/* 4 Relaxed Matte-Grey Figures lounging comfortably on the high right end */}
        {[0.85, 1.48, 2.08, 2.62].map((rx, i) => (
          <OrganicStickman3D
            key={i}
            pos={[rx, 0.08, 0]}
            rotY={-Math.PI * 0.42 + (i % 2) * 0.2}
            isBlank
            scale={0.86}
            headColor="#7E848E"
            pose={i % 2 === 0 ? POSES.sitBench : POSES.sitSlumpHandsDown}
            time={time}
          />
        ))}
      </group>
    </group>
  );
};

/** Shot 8 — Shadowed Office Corridor Outside Warm Lit Glass Conference Room (OTS shallow DOF!) */
export const GlassConferenceCorridorSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    <Box size={[14, 0.2, 10]} pos={[0, -0.1, 0]} color="#3C4450" />
    {/* Corridor back glass wall dividing shadowed hallway from warm lit meeting room */}
    <Box size={[14, 0.95, 0.18]} pos={[0, 0.48, -1.35]} color="#4B5564" />
    <Box size={[14, 0.95, 0.18]} pos={[0, 3.85, -1.35]} color="#4B5564" />
    {[-3.6, -1.8, 0, 1.8, 3.6].map((gx, i) => (
      <Box key={i} size={[0.10, 2.6, 0.18]} pos={[gx, 2.2, -1.35]} color="#2E3540" />
    ))}
    {/* Subtle frosted glass pane */}
    <mesh position={[0, 2.2, -1.35]} layers={LAYER_FX}>
      <planeGeometry args={[12, 2.5]} />
      <meshBasicMaterial color="#9CB8D8" transparent opacity={0.12} depthWrite={false} />
    </mesh>

    {/* Warm glowing meeting room behind glass */}
    <Box size={[12, 4.6, 0.2]} pos={[0, 2.2, -4.6]} color="#9E8264" />
    <Box size={[3.6, 0.08, 1.4]} pos={[0.2, 0.78, -2.9]} color="#6E4F3A" />
    <pointLight position={[0.2, 2.65, -2.8]} color="#FFD086" intensity={5.2} distance={7.5} decay={1.6} />
    {/* 4 Happy Colleagues laughing inside the conference room */}
    <OrganicStickman3D pos={[-1.0, 0.04, -3.2]} rotY={0.35} face={FACES.bigLaugh} pose={POSES.sitTable} headColor="#C8C2B8" time={time} blinkSeed={81} />
    <OrganicStickman3D pos={[0.1, 0.04, -3.4]} rotY={0.0} hat="cap" face={FACES.happyArc} pose={POSES.raiseGlass} headColor="#C8C2B8" time={time} blinkSeed={82} />
    <OrganicStickman3D pos={[1.25, 0.04, -3.1]} rotY={-0.4} ponytail face={FACES.bigLaugh} pose={POSES.sitTable} headColor="#C8C2B8" time={time} blinkSeed={83} />

    {/* Potted plant & corridor details */}
    <LushPottedPlant pos={[-2.9, 0, -0.7]} scale={1.0} time={time} />
  </group>
);

/** Shot 10 — Extreme Low-Angle Wide Alley with 3 Towering Grey Figures (ref 5.mp4 @1:57!) */
export const LowAngleDemandingAlleySet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    <Box size={[14, 0.2, 34]} pos={[0, -0.1, -9]} color="#6C645A" />
    <UrbanApartmentFacade pos={[-4.5, 4.1, -4.5]} rotY={Math.PI / 2} width={11} height={8.4} seed={1001} floors={4} cols={4} />
    <UrbanApartmentFacade pos={[-4.5, 4.1, -15.5]} rotY={Math.PI / 2} width={11} height={8.4} seed={1002} floors={4} cols={4} />
    <UrbanApartmentFacade pos={[4.5, 4.1, -4.5]} rotY={-Math.PI / 2} width={11} height={8.4} seed={1003} floors={4} cols={4} />
    <UrbanApartmentFacade pos={[4.5, 4.1, -15.5]} rotY={-Math.PI / 2} width={11} height={8.4} seed={1004} floors={4} cols={4} />
    <mesh position={[0, 5.5, -24]} layers={LAYER_FX}>
      <planeGeometry args={[18, 14]} />
      <meshBasicMaterial color="#F8E2B8" toneMapped={false} />
    </mesh>
    <OverheadWires y={5.6} spanX={9.0} zPositions={[-3.0, -7.2, -11.4, -16.0]} sag={0.44} />
    <PainterlyTree pos={[-2.9, 0, -9.5]} seed={1005} mood="dusk" scale={1.1} time={time} />
    <PainterlyTree pos={[2.9, 0, -13.0]} seed={1006} mood="autumn" scale={0.95} time={time} />

    {/* 3 GIANT LOOMING GREY FIGURES towering over hero */}
    <OrganicStickman3D pos={[-1.65, 0, 1.35]} rotY={0.22} isBlank scale={2.35} headColor="#606672" pose={POSES.idle} time={time} />
    <OrganicStickman3D pos={[0.05, 0, -1.55]} rotY={0} isBlank scale={2.45} headColor="#575D68" pose={POSES.standElbowsOut} time={time} />
    <OrganicStickman3D pos={[1.68, 0, 1.28]} rotY={-0.25} isBlank scale={2.38} headColor="#606672" pose={POSES.idle} time={time} />
  </group>
);

/** Shot 11 — Surreal Chameleon Wall lined with 4 Hand-Drawn Smiling Masks pinned over Chiaroscuro Ochre */
export const ChameleonMaskWallSet: React.FC<{ time: number }> = ({ time }) => {
  const masksTex = useMemo(() => {
    const makeMask = (kind: number) => {
      const c = document.createElement("canvas");
      c.width = 256; c.height = 256;
      const ctx = c.getContext("2d");
      if (ctx) {
        ctx.clearRect(0, 0, 256, 256);
        // Slightly organic off-white paper mask oval
        ctx.fillStyle = "#EAE4D8";
        ctx.strokeStyle = "#181614";
        ctx.lineWidth = 7;
        ctx.beginPath(); ctx.ellipse(128, 128, 96, 102, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        // Smiling eyes
        ctx.lineWidth = 7; ctx.lineCap = "round";
        for (const sx of [90, 166]) {
          ctx.beginPath();
          if (kind === 0) ctx.arc(sx, 108, 18, Math.PI, Math.PI * 2);
          else if (kind === 1) { ctx.moveTo(sx - 16, 108); ctx.lineTo(sx + 16, 108); }
          else ctx.arc(sx, 106, 16, Math.PI * 1.1, Math.PI * 1.9);
          ctx.stroke();
        }
        // Forced wide smile mouth
        ctx.beginPath();
        if (kind === 0 || kind === 2) {
          ctx.moveTo(80, 152); ctx.quadraticCurveTo(128, 198, 176, 152);
        } else {
          ctx.arc(128, 148, 42, 0.15, Math.PI - 0.15);
        }
        ctx.stroke();
      }
      const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true;
      return t;
    };
    return [makeMask(0), makeMask(1), makeMask(2), makeMask(3)];
  }, []);
  useEffect(() => () => masksTex.forEach((t) => t.dispose()), [masksTex]);

  return (
    <group>
      <Box size={[10, 0.2, 8]} pos={[0, -0.1, 0]} color="#4E453E" />
      <Box size={[10, 5.4, 0.24]} pos={[0, 2.6, -1.25]} color="#A48B70" />
      <mesh position={[-2.1, 2.2, -1.08]} rotation={[0, 0, -0.48]} layers={LAYER_FX}>
        <planeGeometry args={[5.2, 8.0]} />
        <meshBasicMaterial color="#1E2434" transparent opacity={0.52} depthWrite={false} />
      </mesh>
      {/* 4 Forced-Smile Masks pinned on the wall behind the exhausted hero! */}
      {[-1.55, -0.78, 0.78, 1.55].map((mx, i) => (
        <mesh
          key={i}
          position={[mx, 1.75 + (i % 2) * 0.22 + Math.sin(time * 1.4 + i) * 0.015, -1.05]}
          rotation={[0, 0, (i - 1.5) * 0.08]}
          layers={LAYER_FX}
        >
          <planeGeometry args={[0.58, 0.58]} />
          <meshBasicMaterial map={masksTex[i]} transparent />
        </mesh>
      ))}
      <Box size={[10, 0.14, 0.32]} pos={[0, 0.07, -0.98]} color="#645B52" />
    </group>
  );
};
