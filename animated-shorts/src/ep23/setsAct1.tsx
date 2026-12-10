// EP23 ACT I — "Cái bẫy Người Tốt Dễ Tính" (Engine v2.5)
// 100% bespoke museum-grade 3D mini-dioramas: OverloadedDeskSet, GroupBanquetTableSet (5.mp4 @3:00!),
// RainyConveniencePorchSet, LateNightChatDeskSet, MidnightBalconyCitySet.
import React, { useEffect, useMemo } from "react";
import * as THREE from "three";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look } from "../engine/Stage";
import {
  LING_CINEMA,
  GOUACHE,
  mutedOfficeLook,
  lonelyNightRoomLook,
  rainyDuskStreetLook,
  nostalgicDuskLook,
} from "../engine/ling/moods";
import {
  RoomTrim,
  DetailedCityWindow,
  StuffedBookshelf,
  WallPosterCluster,
  WallACUnit,
  DeskClutterPack,
  LushPottedPlant,
  DrinkMugProp,
  PainterlyTree,
  UrbanApartmentFacade,
  OverheadWires,
  StreetLampProp,
  ProceduralNPC,
} from "../engine/ling/decor3d";
import { OrganicStickman3D } from "../engine/ling/OrganicStickman3D";
import { FACES } from "../engine/ling/faceRig";
import { POSES } from "../engine/ling/poseRig";

export const officeDuskLook: Look = {
  ...mutedOfficeLook,
  fog: "#4B5662",
  sun: { pos: [-5, 7, 4], color: "#F6D6A4", intensity: 1.65, shadow: 16 },
  hemi: { sky: "#A2B0C0", ground: "#3E3C38", intensity: 0.54 },
  ambient: 0.14,
  exposure: 0.94,
  vignette: 0.52,
  bloom: 0.42,
  aperture: 0.30,
};

export const banquetWarmLook: Look = {
  ...nostalgicDuskLook,
  fog: "#382A26",
  sun: { pos: [0, 8, 3], color: "#FFD696", intensity: 1.65, shadow: 18 },
  hemi: { sky: "#A88874", ground: "#382822", intensity: 0.48 },
  ambient: 0.13,
  exposure: 0.94,
  vignette: 0.56,
  bloom: 0.48,
  aperture: 0.28,
};

export const rainyPorchLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#182232",
  sun: { pos: [2, 6, 3], color: "#9CBCE0", intensity: 1.25, shadow: 16 },
  hemi: { sky: "#6882A8", ground: "#222A36", intensity: 0.48 },
  ambient: 0.13,
  exposure: 0.90,
  vignette: 0.58,
  bloom: 0.52,
  aperture: 0.34,
};

export const lateChatDeskLook: Look = {
  ...lonelyNightRoomLook,
  ambient: 0.14,
  exposure: 0.96,
  vignette: 0.54,
  bloom: 0.42,
  aperture: 0.28,
};

export const midnightBalconyLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#141D2D",
  sun: { pos: [-3, 5, 4], color: "#F2C480", intensity: 1.25, shadow: 16 },
  hemi: { sky: "#56709C", ground: "#1F2632", intensity: 0.46 },
  ambient: 0.12,
  exposure: 0.92,
  vignette: 0.60,
  bloom: 0.54,
  aperture: 0.34,
};

/** Shot 1 — Overloaded Office Workstation buried under 3 precarious towering stacks of coworkers' folders */
export const OverloadedDeskSet: React.FC<{ time: number; u?: number; cleanMode?: boolean }> = ({
  time,
  cleanMode = false,
}) => {
  const folderCols = [
    GOUACHE.fadedBrick,
    GOUACHE.slateBlue,
    GOUACHE.mutedOchre,
    GOUACHE.dustySage,
    GOUACHE.agedCream,
    "#7E6874",
  ];
  return (
    <group>
      <Box size={[12, 0.2, 10]} pos={[0, -0.1, 0]} color="#54565B" />
      <Box size={[12, 5.2, 0.2]} pos={[0, 2.5, -2.8]} color="#7D807E" />
      <Box size={[0.2, 5.2, 10]} pos={[-4.2, 2.5, 0]} color="#6E7274" />
      <Box size={[0.2, 5.2, 10]} pos={[4.4, 2.5, 0]} color="#6C7072" />
      <RoomTrim w={11.8} d={9.8} h={4.6} backZ={-2.8} leftX={-4.2} color="#44484E" />

      {/* Full architectural density across all 4 quadrants */}
      <DetailedCityWindow pos={[1.85, 2.35, -2.66]} w={2.8} h={1.95} skyColor="#C69D76" curtainColor="#545D68" isNight={false} />
      <StuffedBookshelf pos={[-2.95, 0, -2.42]} />
      <WallPosterCluster pos={[-0.75, 2.35, -2.66]} />
      <WallACUnit pos={[-0.95, 3.85, -2.55]} />
      <LushPottedPlant pos={[3.55, 0, -2.1]} scale={1.08} time={time} />

      {/* Partition cubicles in mid-background */}
      <Box size={[2.2, 1.35, 0.08]} pos={[-2.2, 0.68, -0.7]} color="#5A636C" />
      <Box size={[2.2, 1.35, 0.08]} pos={[2.5, 0.68, -0.8]} color="#5A636C" />

      {/* Main wooden office desk */}
      <Box size={[2.75, 0.08, 1.28]} pos={[0, 0.78, 0.0]} color="#765B46" />
      {[[-1.25, -0.52], [1.25, -0.52], [-1.25, 0.52], [1.25, 0.52]].map(([lx, lz], i) => (
        <Box key={i} size={[0.08, 0.78, 0.08]} pos={[lx, 0.39, lz]} color="#34383E" />
      ))}
      {/* Dual monitors + keyboard + mug */}
      <Box size={[0.88, 0.54, 0.05]} pos={[0.58, 1.18, -0.28]} rot={[0, -0.18, 0]} color="#2A2E36" />
      <mesh position={[0.56, 1.18, -0.24]} rotation={[0, -0.18, 0]} layers={LAYER_FX}>
        <planeGeometry args={[0.80, 0.46]} />
        <meshBasicMaterial color="#D4D8DC" />
      </mesh>
      <Box size={[0.10, 0.16, 0.08]} pos={[0.58, 0.88, -0.3]} color="#2A2E36" />
      <Box size={[0.62, 0.03, 0.22]} pos={[0.25, 0.835, 0.16]} color="#363B42" />
      <DrinkMugProp pos={[1.05, 0.82, 0.15]} seed={3} steam time={time} />

      {/* 3 TOWERING PRECARIOUS STACKS OF OTHER PEOPLE'S FOLDERS (removed in cleanMode Shot 20!) */}
      {!cleanMode ? (
        <group>
          {/* Left tower (8 folders) */}
          {Array.from({ length: 8 }).map((_, i) => (
            <Box
              key={`l-${i}`}
              size={[0.48, 0.068, 0.36]}
              pos={[-0.95 + Math.sin(i * 1.4) * 0.03, 0.855 + i * 0.072, -0.05]}
              rot={[0, (i - 3.5) * 0.08, 0]}
              color={folderCols[i % folderCols.length]}
            />
          ))}
          {/* Center-left tower (6 folders) */}
          {Array.from({ length: 6 }).map((_, i) => (
            <Box
              key={`m-${i}`}
              size={[0.46, 0.068, 0.34]}
              pos={[-0.45 + Math.cos(i * 1.8) * 0.025, 0.855 + i * 0.072, 0.18]}
              rot={[0, (i - 2) * 0.11, 0]}
              color={folderCols[(i + 2) % folderCols.length]}
            />
          ))}
          {/* Far-right extra inbox stack (5 folders) */}
          {Array.from({ length: 5 }).map((_, i) => (
            <Box
              key={`r-${i}`}
              size={[0.44, 0.065, 0.34]}
              pos={[1.08, 0.855 + i * 0.068, -0.22]}
              rot={[0, (i - 2) * 0.07, 0]}
              color={folderCols[(i + 4) % folderCols.length]}
            />
          ))}
        </group>
      ) : (
        /* Clean orderly single notebook + neat 2-folder tray in Shot 20 callback! */
        <group>
          <Box size={[0.44, 0.05, 0.32]} pos={[-0.95, 0.85, -0.15]} color={GOUACHE.dustySage} />
          <Box size={[0.44, 0.05, 0.32]} pos={[-0.95, 0.905, -0.15]} rot={[0, 0.04, 0]} color={GOUACHE.agedCream} />
        </group>
      )}

      {/* Swivel chair positioned BEHIND desk so backrest NEVER blocks hero's chin/face! */}
      <Box size={[0.56, 0.07, 0.56]} pos={[0.05, 0.46, -0.58]} color="#343A42" />
      <Box size={[0.56, 0.54, 0.07]} pos={[0.05, 0.78, -0.86]} color="#2C323A" />
      <Cyl r={0.04} r2={0.04} h={0.44} pos={[0.05, 0.22, -0.58]} color="#22252A" />
    </group>
  );
};

/** Shot 2 — Crowded Round-Table Restaurant Banquet (direct homage to 5.mp4 @3:00!) */
export const GroupBanquetTableSet: React.FC<{ time: number }> = ({ time }) => {
  const guests = [
    { ang: -2.4, cap: false, pony: false, face: FACES.bigLaugh },
    { ang: -1.75, cap: true, pony: false, face: FACES.happyArc },
    { ang: -1.1, cap: false, pony: true, face: FACES.bigLaugh },
    { ang: -0.45, cap: false, pony: false, face: FACES.warmSmile },
    { ang: 0.25, cap: false, pony: false, face: FACES.happyArc },
    { ang: 2.35, cap: false, pony: true, face: FACES.warmSmile },
  ];
  return (
    <group>
      {/* Warm wooden dining hall floor & rich paneled walls */}
      <Box size={[14, 0.2, 14]} pos={[0, -0.1, 0]} color="#4B362A" />
      <Box size={[14, 5.4, 0.2]} pos={[0, 2.6, -4.5]} color="#6E4F3D" />
      <Box size={[0.2, 5.4, 14]} pos={[-5.2, 2.6, 0]} color="#5E4232" />
      <Box size={[0.2, 5.4, 14]} pos={[5.2, 2.6, 0]} color="#5E4232" />
      {/* Decorative vertical calligraphy scroll & lantern sconces on back wall */}
      <mesh position={[0, 2.55, -4.34]} layers={LAYER_FX}>
        <planeGeometry args={[1.65, 2.35]} />
        <meshBasicMaterial color="#C8B492" />
      </mesh>
      <mesh position={[0, 2.55, -4.32]} layers={LAYER_FX}>
        <planeGeometry args={[1.35, 1.95]} />
        <meshBasicMaterial color="#8B483C" />
      </mesh>
      {[-3.0, 3.0].map((lx, i) => (
        <mesh key={i} position={[lx, 2.75, -4.25]} layers={LAYER_FX}>
          <sphereGeometry args={[0.22, 12, 10]} />
          <meshBasicMaterial color="#F2A45A" toneMapped={false} />
        </mesh>
      ))}

      {/* Large Round Banquet Table with crisp white tablecloth & lazy Susan */}
      <Cyl r={1.85} r2={1.85} h={0.09} pos={[0, 0.78, -0.3]} color="#E6DFD2" />
      <Cyl r={1.82} r2={1.65} h={0.45} pos={[0, 0.54, -0.3]} color="#D6CEC0" />
      <Cyl r={0.55} r2={0.62} h={0.55} pos={[0, 0.28, -0.3]} color="#3F2D22" />
      {/* Lazy Susan dishes, teapot, cups & bottles */}
      <Cyl r={0.98} r2={0.98} h={0.04} pos={[0, 0.85, -0.3]} color="#D8C8AE" />
      {[0, 1, 2, 3, 4, 5].map((d) => {
        const a = (d / 6) * Math.PI * 2 + 0.3;
        return (
          <group key={d} position={[Math.cos(a) * 0.62, 0.89, -0.3 + Math.sin(a) * 0.62]}>
            <Cyl r={0.22} r2={0.18} h={0.04} pos={[0, 0, 0]} color="#EDE7DC" />
            <Cyl r={0.16} r2={0.13} h={0.05} pos={[0, 0.03, 0]} color={[GOUACHE.fadedBrick, GOUACHE.dustySage, GOUACHE.mutedOchre][d % 3]} />
          </group>
        );
      })}
      {/* Center hotpot / soup bowl */}
      <Cyl r={0.26} r2={0.22} h={0.12} pos={[0, 0.92, -0.3]} color="#C89E54" />
      {/* Green bottles & ceramic tea cups around outer rim */}
      {[-0.9, -0.2, 0.65, 1.35].map((x, i) => (
        <Cyl key={i} r={0.06} r2={0.035} h={0.34} pos={[x, 0.99, -0.3 + (i % 2 === 0 ? -1.2 : 1.05)]} color="#4A6B52" />
      ))}

      {/* 6 Laughing/Chatting Guests around the table ignoring the hero */}
      {guests.map((g, i) => {
        const gx = Math.cos(g.ang) * 2.18;
        const gz = -0.3 + Math.sin(g.ang) * 2.18;
        return (
          <group key={i}>
            <Box size={[0.52, 0.48, 0.52]} pos={[gx, 0.24, gz]} color="#7C4436" />
            <OrganicStickman3D
              pos={[gx, 0.04, gz]}
              rotY={Math.atan2(-gx, -0.3 - gz)}
              face={g.face}
              pose={i % 2 === 0 ? POSES.raiseGlass : POSES.sitTable}
              hat={g.cap ? "cap" : "none"}
              ponytail={g.pony}
              headColor="#B8BCC4"
              time={time}
              blinkSeed={200 + i}
            />
          </group>
        );
      })}

      {/* Warm overhead chandelier glow */}
      <pointLight position={[0, 3.2, -0.2]} color="#FFD086" intensity={4.6} distance={10} decay={1.6} />
    </group>
  );
};

/** Shot 4 — Rainy Night 24h Convenience Store Porch (hero soaked after giving away umbrella!) */
export const RainyConveniencePorchSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    <Box size={[18, 0.2, 14]} pos={[0, -0.1, 0]} color="#343B46" />
    {/* Wet sidewalk reflection strips (LAYER_FX) */}
    <mesh position={[-0.6, 0.015, 0.6]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
      <planeGeometry args={[4.4, 2.2]} />
      <meshBasicMaterial color="#9BB6D6" transparent opacity={0.18} depthWrite={false} />
    </mesh>
    {/* Glowing 24h convenience store window behind */}
    <Box size={[7.6, 4.6, 0.25]} pos={[0, 2.2, -2.5]} color="#2A3342" />
    <mesh position={[-0.6, 1.55, -2.35]} layers={LAYER_FX}>
      <planeGeometry args={[4.8, 2.3]} />
      <meshBasicMaterial color="#DFC492" toneMapped={false} />
    </mesh>
    {/* Interior store product shelves + colorful stocked bottles/boxes silhouetted against warm glass */}
    {[0.85, 1.38, 1.92].map((y, i) => (
      <group key={i}>
        <Box size={[4.5, 0.07, 0.16]} pos={[-0.6, y, -2.28]} color="#3D444E" shadow={false} />
        {[-2.4, -1.8, -1.2, -0.6, 0.0, 0.6, 1.1].map((px, j) => (
          <Box
            key={j}
            size={[0.24, 0.28 + ((i + j) % 3) * 0.06, 0.10]}
            pos={[px, y + 0.18, -2.28]}
            color={[GOUACHE.fadedBrick, GOUACHE.slateBlue, GOUACHE.dustySage, GOUACHE.mutedOchre][(i + j) % 4]}
            shadow={false}
          />
        ))}
      </group>
    ))}
    {/* Store header sign & metal rain awning */}
    <Box size={[5.4, 0.56, 0.2]} pos={[-0.6, 2.95, -2.28]} color="#3B6B5C" />
    <Box size={[5.8, 0.10, 1.65]} pos={[-0.6, 2.62, -1.55]} rot={[0.16, 0, 0]} color="#2F3846" />
    {/* Glowing blue-white vending machine on right */}
    <Box size={[1.18, 2.15, 0.82]} pos={[2.75, 1.08, -2.0]} color="#485E78" />
    <mesh position={[2.75, 1.38, -1.56]} layers={LAYER_FX}>
      <planeGeometry args={[0.92, 1.15]} />
      <meshBasicMaterial color="#B8D4F0" toneMapped={false} />
    </mesh>
    <StreetLampProp pos={[-3.6, 0, -0.4]} rotY={0} height={4.4} lit />
    <PainterlyTree pos={[4.4, 0, -1.2]} seed={401} mood="rainy" scale={1.15} time={time} />
    <OverheadWires y={4.2} spanX={12} zPositions={[-1.2, 0.5]} sag={0.36} />
  </group>
);

/** Shot 5 — Late-Night Bedroom Desk with Stacking Demanding Chat Messages (for PiP Editorial Frame!) */
export const LateNightChatDeskSet: React.FC<{ time: number }> = ({ time }) => {
  const screenTex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 512; c.height = 320;
    const ctx = c.getContext("2d");
    if (ctx) {
      ctx.fillStyle = "#192334";
      ctx.fillRect(0, 0, 512, 320);
      const msgs = [
        { y: 36, who: "Anh K. · 23:12", txt: "Em làm nốt slide giúp anh sáng mai nhé!" },
        { y: 124, who: "Chị M. · 23:31", txt: "Trực hộ chị ca cuối tuần nha, em dễ tính mà" },
        { y: 212, who: "Nhóm dự án · 23:48", txt: "Nhờ bạn tổng hợp hết phần còn lại giúp nhé!" },
      ];
      for (const m of msgs) {
        ctx.fillStyle = "rgba(235,232,224,0.92)";
        ctx.beginPath(); ctx.roundRect(24, m.y, 464, 72, 12); ctx.fill();
        ctx.fillStyle = "#8B4E44";
        ctx.font = "bold 17px 'Helvetica Neue', Arial, sans-serif";
        ctx.fillText(m.who, 42, m.y + 26);
        ctx.fillStyle = "#1C2028";
        ctx.font = "19px 'Helvetica Neue', Arial, sans-serif";
        ctx.fillText(m.txt, 42, m.y + 54);
      }
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true;
    return t;
  }, []);
  useEffect(() => () => screenTex.dispose(), [screenTex]);

  return (
    <group>
      <Box size={[9, 0.2, 8]} pos={[0, -0.1, 0]} color="#3F3630" />
      <Box size={[9, 4.8, 0.2]} pos={[0, 2.3, -2.3]} color="#4B5262" />
      <Box size={[0.2, 4.8, 8]} pos={[-3.4, 2.3, 0]} color="#424958" />
      <RoomTrim w={8.8} d={7.8} h={4.4} backZ={-2.3} leftX={-3.4} color="#2D323E" />
      <DetailedCityWindow pos={[1.5, 2.25, -2.16]} w={2.2} h={1.7} skyColor="#38507A" curtainColor="#343D4E" isNight />
      <StuffedBookshelf pos={[-2.35, 0, -1.92]} />
      {/* Desk + glowing message monitor */}
      <Box size={[2.25, 0.08, 1.05]} pos={[0, 0.78, -0.7]} color="#5C4636" />
      <Box size={[0.08, 0.78, 0.08]} pos={[-1.02, 0.39, -1.1]} color="#3A2B20" />
      <Box size={[0.08, 0.78, 0.08]} pos={[1.02, 0.39, -1.1]} color="#3A2B20" />
      <Box size={[1.15, 0.70, 0.06]} pos={[0.22, 1.24, -0.95]} color="#1E222A" />
      <mesh position={[0.22, 1.24, -0.90]} layers={LAYER_FX}>
        <planeGeometry args={[1.05, 0.62]} />
        <meshBasicMaterial map={screenTex} toneMapped={false} />
      </mesh>
      <DeskClutterPack pos={[-0.68, 0.82, -0.72]} time={time} />
      <pointLight position={[0.22, 1.35, -0.45]} color="#9CBCE0" intensity={1.35} distance={3.5} decay={2} />
    </group>
  );
};

/** Shot 6 — Lonely Midnight High-Rise Balcony overlooking UrbanApartmentFacade & night PainterlyTrees */
export const MidnightBalconyCitySet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    {/* Concrete balcony floor & iron parapet railing */}
    <Box size={[8.0, 0.22, 3.0]} pos={[0, -0.1, 0]} color="#38404C" />
    <Box size={[8.0, 0.07, 0.08]} pos={[0, 1.02, -1.35]} color="#222832" />
    {[-3.2, -2.4, -1.6, -0.8, 0, 0.8, 1.6, 2.4, 3.2].map((bx, i) => (
      <Box key={i} size={[0.045, 1.02, 0.045]} pos={[bx, 0.51, -1.35]} color="#222832" />
    ))}
    {/* Side apartment wall + glowing doorway spill on left */}
    <Box size={[0.22, 4.6, 3.4]} pos={[-3.3, 2.2, 0]} color="#2C3442" />
    <mesh position={[-3.16, 1.5, 0.2]} rotation={[0, Math.PI / 2, 0]} layers={LAYER_FX}>
      <planeGeometry args={[1.6, 2.4]} />
      <meshBasicMaterial color="#E6B974" transparent opacity={0.72} toneMapped={false} />
    </mesh>
    <pointLight position={[-2.4, 1.8, 0.2]} color="#FFCA7E" intensity={3.0} distance={6.5} decay={1.7} />
    <LushPottedPlant pos={[-2.6, 0, -0.85]} scale={0.95} time={time} />
    {/* Distant glowing night apartment facades + wires + misty night painterly trees */}
    <UrbanApartmentFacade pos={[0.2, 2.2, -8.5]} width={16} height={9.2} seed={601} isNight floors={4} cols={5} />
    <PainterlyTree pos={[-3.8, -1.8, -4.6]} seed={602} mood="night" scale={1.35} time={time} />
    <PainterlyTree pos={[4.2, -1.8, -4.8]} seed={603} mood="night" scale={1.25} time={time} />
    <OverheadWires y={2.8} spanX={13} zPositions={[-3.2, -5.8]} sag={0.40} />
  </group>
);
