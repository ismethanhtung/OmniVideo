// EP26 ACT IV — "Vẻ đẹp của nét vẽ thật sự đầu tiên" (Engine v2.7 — 100% NEW SETS)
// MacroFirstStrokeAtelierSet, TwilightRiverBridgePromenadeSet (crowd),
// HundredSketchesWallRevealSet, DawnBalconyOpenNotebookCraneSet.
// ZERO indoor potted plants, 100% distance-locked crowd lanes.
import React, { useEffect, useMemo } from "react";
import * as THREE from "three";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look } from "../engine/Stage";
import {
  GOUACHE,
  chiaroscuroWallLook,
  melancholyAlleyLook,
  nostalgicDuskLook,
} from "../engine/ling/moods";
import {
  RoomTrim,
  DrinkMugProp,
  UrbanApartmentFacade,
  OverheadWires,
  PainterlyTree,
  ProceduralNPC,
} from "../engine/ling/decor3d";

export const macroStrokeLook: Look = {
  ...chiaroscuroWallLook,
  sun: { pos: [-3, 5, 4], color: "#FFD69C", intensity: 1.32, shadow: 12 },
  ambient: 0.13,
  exposure: 0.95,
  aperture: 0.46,
  bloom: 0.54,
};

export const bridgeTwilightLook: Look = {
  ...melancholyAlleyLook,
  fog: "#4A4E5C",
  fogNear: 8,
  fogFar: 36,
  sun: { pos: [-4, 5, -16], color: "#F4C88C", intensity: 1.68, shadow: 22 },
  hemi: { sky: "#8E94A6", ground: "#343238", intensity: 0.54 },
  ambient: 0.13,
  exposure: 0.95,
  bloom: 0.56,
  aperture: 0.26,
};

export const sketchesWallLook: Look = {
  ...nostalgicDuskLook,
  fog: "#38322E",
  sun: { pos: [2, 6, 4], color: "#F6D298", intensity: 1.40, shadow: 18 },
  ambient: 0.13,
  exposure: 0.95,
  bloom: 0.50,
  aperture: 0.24,
};

export const dawnBalconyCraneLook: Look = {
  ...melancholyAlleyLook,
  fog: "#9E9486",
  fogNear: 10,
  fogFar: 48,
  sun: { pos: [4, 7, -18], color: "#FFD89E", intensity: 1.78, shadow: 24 },
  hemi: { sky: "#C2B8A6", ground: "#46403A", intensity: 0.58 },
  ambient: 0.14,
  exposure: 0.96,
  bloom: 0.56,
  aperture: 0.18,
};

/** Intimate Macro Bokeh Studio + Foreground First Charcoal Brushstroke Sweeping Across Frame */
export const MacroFirstStrokeAtelierSet: React.FC<{ time: number; strokeU?: number }> = ({ time, strokeU = 0.8 }) => {
  const strokeTex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 256;
    const ctx = c.getContext("2d");
    if (ctx) {
      ctx.clearRect(0, 0, 512, 256);
      const endX = 48 + Math.max(0, Math.min(1, strokeU)) * 416;
      if (strokeU > 0.05) {
        ctx.strokeStyle = "rgba(28, 25, 22, 0.86)";
        ctx.lineWidth = 11;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(48, 178);
        ctx.quadraticCurveTo(220, 118, endX, 152);
        ctx.stroke();
      }
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.needsUpdate = true;
    return t;
  }, [strokeU]);
  useEffect(() => () => strokeTex.dispose(), [strokeTex]);

  return (
    <group>
      <Box size={[10, 0.2, 8]} pos={[0, -0.1, -1]} color="#3E3228" />
      <Box size={[10, 5, 0.2]} pos={[0, 2.4, -3.2]} color="#54483E" />
      {/* Blurred studio shelves & pigment jars behind hero */}
      {[-1.8, 1.8].map((sx, i) => (
        <group key={i} position={[sx, 1.85, -2.95]}>
          <Box size={[1.6, 0.06, 0.26]} pos={[0, 0, 0]} color="#4A382A" />
          {[-0.5, -0.15, 0.2, 0.52].map((jx, k) => (
            <Cyl key={k} r={0.07} r2={0.07} h={0.22 + (k % 2) * 0.06} pos={[jx, 0.14, 0]} color={[GOUACHE.mutedOchre, GOUACHE.slateBlue, GOUACHE.fadedBrick, GOUACHE.agedCream][k]} />
          ))}
        </group>
      ))}
      {/* Soft warm studio bokeh circles */}
      {[[-1.55, 2.25], [1.48, 2.05], [-0.55, 2.75], [0.68, 2.62], [-2.05, 1.45], [1.95, 1.42]].map(([x, y], i) => (
        <mesh key={i} position={[x, y + Math.sin(time * 0.6 + i) * 0.04, -2.65]} layers={LAYER_FX}>
          <circleGeometry args={[0.22 + (i % 2) * 0.09, 20]} />
          <meshBasicMaterial color="#FFDCA2" transparent opacity={0.30} depthWrite={false} toneMapped={false} />
        </mesh>
      ))}
      {/* Subtle lower-frame first brushstroke on glass plane */}
      <mesh position={[0, 0.96, 0.52]} layers={LAYER_FX}>
        <planeGeometry args={[1.15, 0.55]} />
        <meshBasicMaterial map={strokeTex} transparent depthWrite={false} />
      </mesh>
    </group>
  );
};

/** Stone Arch River Bridge at Golden Twilight (CROWD #7 — 16 pedestrians on 32m off-screen-wrapped lanes) */
export const TwilightRiverBridgePromenadeSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    {/* Stone bridge deck + carved parapets & balusters */}
    <Box size={[6.8, 0.35, 36]} pos={[0, -0.18, -6]} color="#5C564E" />
    {[-3.25, 3.25].map((bx, side) => (
      <group key={side}>
        <Box size={[0.32, 0.22, 36]} pos={[bx, 0.92, -6]} color="#6E675E" />
        <Box size={[0.36, 0.24, 36]} pos={[bx, 0.12, -6]} color="#5E5850" />
        {Array.from({ length: 28 }).map((_, k) => (
          <Cyl key={k} r={0.055} r2={0.065} h={0.62} pos={[bx, 0.52, 8 - k * 1.15]} color="#686158" />
        ))}
        {/* Vintage iron bridge streetlamps */}
        {[-14, -8, -2, 4].map((lz, l) => (
          <group key={l} position={[bx, 1.02, lz]}>
            <Cyl r={0.04} r2={0.055} h={1.85} pos={[0, 0.92, 0]} color="#26282E" />
            <mesh position={[0, 1.96, 0]} layers={LAYER_FX}>
              <sphereGeometry args={[0.14, 12, 10]} />
              <meshBasicMaterial color="#FFE0A6" toneMapped={false} />
            </mesh>
          </group>
        ))}
      </group>
    ))}

    {/* Calm twilight river water below + distant apartment skyline & painterly trees */}
    <mesh position={[0, -1.85, -8]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
      <planeGeometry args={[60, 44]} />
      <meshBasicMaterial color="#2A3546" />
    </mesh>
    {[-8, -2, 6, 12].map((rx, i) => (
      <mesh key={i} position={[rx, -1.82, -12 - (i % 2) * 4]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <planeGeometry args={[0.45, 5.5]} />
        <meshBasicMaterial color="#F2C888" transparent opacity={0.22} />
      </mesh>
    ))}
    <UrbanApartmentFacade pos={[-14, 2.2, -22]} rotY={0.25} width={22} height={8.2} seed={2801} isNight floors={4} cols={7} />
    <UrbanApartmentFacade pos={[14, 2.2, -22]} rotY={-0.25} width={22} height={8.2} seed={2802} isNight floors={4} cols={7} />
    <PainterlyTree pos={[-7.5, -1.6, -12]} seed={2803} mood="dusk" scale={1.35} time={time} />
    <PainterlyTree pos={[7.8, -1.6, -14]} seed={2804} mood="autumn" scale={1.30} time={time} />

    {/* 14 pedestrians strolling naturally in both directions along 32m off-screen-wrapped bridge lanes */}
    {Array.from({ length: 14 }).map((_, i) => {
      const towardCam = i % 2 === 0;
      const laneX = towardCam ? -2.1 + (i % 3) * 0.42 : 1.75 + (i % 3) * 0.38;
      const lane: [[number, number, number], [number, number, number]] = towardCam
        ? [[laneX, 0, -19], [laneX, 0, 13]]
        : [[laneX, 0, 13], [laneX, 0, -19]];
      return (
        <ProceduralNPC
          key={`bw-${i}`}
          lane={lane}
          speed={0.70}
          seed={2810 + i}
          isBlank={i % 3 !== 0}
          time={time}
        />
      );
    })}
  </group>
);

/** Studio Wall of 45 Pinned Sketches Evolving From Crooked #001 (Left) → Luminous Framed #100 (Right) */
export const HundredSketchesWallRevealSet: React.FC<{ time: number }> = ({ time }) => {
  const sketch100Tex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 384;
    c.height = 480;
    const ctx = c.getContext("2d");
    if (ctx) {
      ctx.fillStyle = "#F4ECDA";
      ctx.fillRect(0, 0, 384, 480);
      const g = ctx.createLinearGradient(0, 40, 0, 380);
      g.addColorStop(0, "#DDA86B");
      g.addColorStop(1, "#587088");
      ctx.fillStyle = g;
      ctx.fillRect(36, 42, 312, 330);
      ctx.fillStyle = "#FFF0C2";
      ctx.beginPath();
      ctx.arc(235, 130, 36, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#1E1B18";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(36, 310);
      ctx.quadraticCurveTo(160, 185, 348, 285);
      ctx.stroke();
      ctx.fillStyle = "#2A2420";
      ctx.font = "bold 34px 'SF Pro Display', 'Helvetica Neue', Arial, sans-serif";
      ctx.fillText("#100", 148, 434);
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.needsUpdate = true;
    return t;
  }, []);
  useEffect(() => () => sketch100Tex.dispose(), [sketch100Tex]);

  return (
    <group>
      <Box size={[14, 0.2, 10]} pos={[0, -0.1, 0]} color="#3C322A" />
      <Box size={[14, 5.4, 0.24]} pos={[0, 2.6, -2.8]} color="#4C4842" />
      <RoomTrim w={13.6} d={9.6} h={5.1} backZ={-2.8} color="#282420" />

      {/* 8 columns x 4 rows of pinned progressive draft sheets (#001 -> #099) */}
      {Array.from({ length: 8 }).map((_, col) =>
        Array.from({ length: 4 }).map((__, row) => {
          const idx = col * 4 + row;
          const x = -3.85 + col * 0.78;
          const y = 1.25 + row * 0.68;
          const tilt = (1 - col / 8) * ((idx % 3 - 1) * 0.09);
          const colHex = col < 3 ? "#C4BBA8" : col < 6 ? "#D6CCB8" : "#E6DEC8";
          return (
            <group key={`${col}-${row}`} position={[x, y, -2.65]} rotation={[0, 0, tilt]}>
              <mesh layers={LAYER_FX}>
                <planeGeometry args={[0.56, 0.48]} />
                <meshBasicMaterial color={colHex} />
              </mesh>
              <mesh position={[0, 0.02, 0.004]} layers={LAYER_FX}>
                <planeGeometry args={[0.38, 0.26]} />
                <meshBasicMaterial color={[GOUACHE.slateBlue, GOUACHE.mutedOchre, GOUACHE.dustySage, GOUACHE.fadedBrick][(col + row) % 4]} transparent opacity={0.35 + col * 0.06} />
              </mesh>
            </group>
          );
        }),
      )}

      {/* Featured #100 Framed Sketch on right under warm brass gallery lamp */}
      <group position={[2.65, 2.15, -2.62]}>
        <Box size={[1.18, 1.48, 0.07]} pos={[0, 0, 0]} color="#8E7042" />
        <mesh position={[0, 0, 0.045]} layers={LAYER_FX}>
          <planeGeometry args={[1.02, 1.32]} />
          <meshBasicMaterial map={sketch100Tex} toneMapped={false} />
        </mesh>
        <Box size={[0.55, 0.05, 0.18]} pos={[0, 0.88, 0.08]} color="#7C623A" />
      </group>
      <pointLight position={[2.65, 3.05, -1.85 + Math.sin(time) * 0.03]} color="#FFE0A4" intensity={2.8} distance={6.5} decay={1.7} />

      {/* Low studio bench with portfolio folders on left */}
      <Box size={[1.8, 0.42, 0.58]} pos={[-3.2, 0.21, -1.9]} color="#564232" />
    </group>
  );
};

/** Dawn Apartment Balcony Overlooking Waking Sketched City — Open Notebook With Page 1 Begun */
export const DawnBalconyOpenNotebookCraneSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    {/* Terracotta-tiled balcony deck + wrought-iron railing (song sắt!) */}
    <Box size={[6.4, 0.28, 4.2]} pos={[0, -0.14, -0.6]} color="#68564A" />
    <Box size={[6.4, 0.06, 0.08]} pos={[0, 0.98, -2.55]} color="#26282E" />
    <Box size={[6.4, 0.05, 0.06]} pos={[0, 0.14, -2.55]} color="#26282E" />
    {Array.from({ length: 27 }).map((_, i) => (
      <Cyl key={i} r={0.014} r2={0.014} h={0.86} pos={[-3.0 + i * 0.23, 0.56, -2.55]} color="#26282E" />
    ))}

    {/* Small round iron balcony table (r=0.38 so hero at [0.42, 0.11, -1.18] has 27cm clearance!) + open notebook + mug + stool */}
    <Cyl r={0.38} r2={0.38} h={0.04} pos={[1.05, 0.74, -1.35]} color="#3A3E46" />
    <Cyl r={0.035} r2={0.045} h={0.74} pos={[1.05, 0.37, -1.35]} color="#26282E" />
    <Cyl r={0.20} r2={0.20} h={0.04} pos={[1.05, 0.02, -1.35]} color="#26282E" />
    <mesh position={[1.00, 0.768, -1.32]} rotation={[-Math.PI / 2, 0, 0.12]} layers={LAYER_FX}>
      <planeGeometry args={[0.40, 0.30]} />
      <meshBasicMaterial color="#F4ECDA" />
    </mesh>
    <DrinkMugProp pos={[1.26, 0.76, -1.42]} seed={2841} steam time={time} />
    <Cyl r={0.21} r2={0.21} h={0.05} pos={[0.42, 0.45, -1.18]} color="#4E3C2E" />
    <Cyl r={0.035} r2={0.045} h={0.45} pos={[0.42, 0.225, -1.18]} color="#26282E" />

    {/* Neighboring hand-sketched urban apartment blocks across the morning street + wires + painterly trees */}
    <UrbanApartmentFacade pos={[-9.5, 1.8, -13]} rotY={0.18} width={16} height={9.6} seed={2851} floors={5} cols={6} />
    <UrbanApartmentFacade pos={[0, 1.8, -15.5]} rotY={0} width={18} height={10.2} seed={2852} floors={5} cols={7} />
    <UrbanApartmentFacade pos={[10.2, 1.8, -13.2]} rotY={-0.18} width={16} height={9.6} seed={2853} floors={5} cols={6} />
    <OverheadWires y={2.8} spanX={16} zPositions={[-5.5, -9.5, -13.5]} sag={0.38} />
    <PainterlyTree pos={[-5.2, -2.2, -7.5]} seed={2854} mood="sunny" scale={1.45} time={time} />
    <PainterlyTree pos={[5.6, -2.2, -8.2]} seed={2855} mood="dusk" scale={1.40} time={time} />

    {/* Warm amber dawn horizon glow */}
    <mesh position={[0, 4.5, -26]} layers={LAYER_FX}>
      <planeGeometry args={[64, 22]} />
      <meshBasicMaterial color="#EED09E" toneMapped={false} />
    </mesh>
  </group>
);
