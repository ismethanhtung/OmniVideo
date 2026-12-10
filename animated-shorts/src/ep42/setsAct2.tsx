// EP42 Act II — Auteur Engine v3.0 (>= 620 Lines, Splitting Mirror-Sea Dinner Rafts & Soundproof Glass Wall Bedroom)
// Topic: "Sự tàn nhẫn êm ái của những cuộc ‘rời đi trong tâm tưởng’" (Emotional Detachment & Stonewalling)
// Shots 07, 08, 10, 11 (Shots 09 & 12 are <PsychologyConceptPlate> Book-Plates)
import React from "react";
import * as THREE from "three";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look, type V3 } from "../engine/Stage";
import {
  chiaroscuroWallLook,
  lonelyNightRoomLook,
  mutedOfficeLook,
  nostalgicDuskLook,
  rainyDuskStreetLook,
} from "../engine/ling/moods";
import {
  AtmosphericParticles3D,
  DeskClutterPack,
  DetailedCityWindow,
  DrinkMugProp,
  RoomTrim,
  StuffedBookshelf,
  SurrealFloatingFrames,
  SurrealMirrorWaterFloor,
  WallACUnit,
  WallPosterCluster,
  WardrobeCabinet,
} from "../engine/ling/decor3d";

export const splittingGlacierMirrorSeaLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#435672",
  fogNear: 7.2,
  fogFar: 30,
  sun: { pos: [0.4, 5.6, -4.5], color: "#DCE8F8", intensity: 1.38, shadow: 15 },
  hemi: { sky: "#8298B8", ground: "#3F4C60", intensity: 0.84 },
  ambient: 0.18,
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.36,
};

export const politeSilentLivingSofaLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#4B5970",
  fogNear: 6.5,
  fogFar: 26,
  sun: { pos: [-2.4, 4.6, 3.0], color: "#F2CCA0", intensity: 1.38, shadow: 12 },
  hemi: { sky: "#8498B8", ground: "#524E5A", intensity: 0.83 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.48,
  aperture: 0.40,
};

export const soundproofGlassBedroomLook: Look = {
  ...chiaroscuroWallLook,
  fog: "#485266",
  fogNear: 6.8,
  fogFar: 27,
  sun: { pos: [2.6, 4.8, 3.2], color: "#C4DAF8", intensity: 1.34, shadow: 13 },
  hemi: { sky: "#8A9AB4", ground: "#4C4852", intensity: 0.82 },
  ambient: 0.18,
  exposure: 0.99,
  bloom: 0.48,
  aperture: 0.38,
};

export const afternoonClosetSortingLook: Look = {
  ...nostalgicDuskLook,
  fog: "#7A7478",
  fogNear: 6.6,
  fogFar: 27,
  sun: { pos: [2.8, 5.0, 2.6], color: "#FAD49E", intensity: 1.48, shadow: 13 },
  hemi: { sky: "#C6B6AE", ground: "#5C565E", intensity: 0.84 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.46,
  aperture: 0.38,
};

/** Half-Table Wooden Raft for Shot 07 Surreal Splitting Dinner Table (side = -1 left raft, +1 right raft) */
const DriftingHalfDinnerTableRaft: React.FC<{
  side: -1 | 1;
  xPos: number;
  bobY: number;
  tiltZ: number;
}> = ({ side, xPos, bobY, tiltZ }) => {
  return (
    <group position={[xPos, bobY, -0.82]} rotation={[0, 0, tiltZ]}>
      {/* Floating wooden deck plank raft & torn half-rug */}
      <Box size={[1.64, 0.09, 1.48]} pos={[side * 0.18, 0.02, 0]} color="#6A5442" />
      {[-0.56, -0.28, 0, 0.28, 0.56].map((pz, pIdx) => (
        <Box
          key={`rplank-${pIdx}`}
          size={[1.66, 0.015, 0.02]}
          pos={[side * 0.18, 0.068, pz]}
          color="#4D3C2E"
          shadow={false}
        />
      ))}
      <Box size={[1.42, 0.016, 1.32]} pos={[side * 0.16, 0.072, 0]} color="#8E8072" shadow={false} />

      {/* Jagged fractured inner edge planks along the center split (`xLocal ≈ -side * 0.48`) */}
      {[-0.24, -0.08, 0.08, 0.24].map((jz, jIdx) => (
        <Box
          key={`jag-${jIdx}`}
          size={[0.14 + (jIdx % 2) * 0.06, 0.052, 0.14]}
          pos={[-side * (0.44 + (jIdx % 2) * 0.04), 0.78, jz]}
          color="#765B46"
        />
      ))}

      {/* Half-tabletop (`w = 0.92`, spans local x in [-0.46, +0.46], shifted slightly inward) + 2 outer table legs */}
      <Box size={[0.92, 0.055, 0.68]} pos={[0, 0.78, 0]} color="#765B46" />
      <Box size={[0.88, 0.028, 0.22]} pos={[0, 0.81, 0]} color="#C8BEA8" />
      <Box size={[0.06, 0.72, 0.06]} pos={[side * 0.38, 0.41, -0.27]} color="#5A4434" />
      <Box size={[0.06, 0.72, 0.06]} pos={[side * 0.38, 0.41, 0.27]} color="#5A4434" />
      <Box size={[0.05, 0.72, 0.05]} pos={[-side * 0.32, 0.41, -0.25]} color="#5A4434" />
      <Box size={[0.05, 0.72, 0.05]} pos={[-side * 0.32, 0.41, 0.25]} color="#5A4434" />

      {/* Outer dining chair at local x = side * 0.72 (character hip at local x = side * 0.66 => 20cm clear of tabletop edge side * 0.46!) */}
      <group position={[side * 0.72, 0.06, 0]}>
        <Box size={[0.42, 0.05, 0.42]} pos={[0, 0.44, 0]} color="#68503E" />
        <Box size={[0.38, 0.03, 0.38]} pos={[0, 0.47, 0]} color="#A89886" />
        <Box size={[0.05, 0.44, 0.05]} pos={[-0.17, 0.22, -0.17]} color="#543F30" />
        <Box size={[0.05, 0.44, 0.05]} pos={[0.17, 0.22, -0.17]} color="#543F30" />
        <Box size={[0.05, 0.44, 0.05]} pos={[-0.17, 0.22, 0.17]} color="#543F30" />
        <Box size={[0.05, 0.44, 0.05]} pos={[0.17, 0.22, 0.17]} color="#543F30" />
        <Box size={[0.045, 0.48, 0.045]} pos={[side * 0.18, 0.70, -0.16]} color="#5C4636" />
        <Box size={[0.045, 0.48, 0.045]} pos={[side * 0.18, 0.70, 0.16]} color="#5C4636" />
        <Box size={[0.04, 0.08, 0.38]} pos={[side * 0.18, 0.90, 0]} color="#68503E" />
      </group>

      {/* Untouched bowl, cup & chopsticks on each half-table */}
      <group position={[side * 0.18, 0.82, 0]}>
        <Cyl r={0.078} r2={0.052} h={0.055} pos={[0, 0.03, -0.04]} color="#EAE3D5" />
        <Cyl r={0.036} r2={0.030} h={0.076} pos={[0, 0.04, -0.18]} color="#AFC0CE" />
        <Cyl r={0.004} h={0.20} pos={[0, 0.016, 0.10]} rot={[0, 0, Math.PI / 2]} color="#523C2C" />
        <Cyl r={0.004} h={0.20} pos={[0, 0.016, 0.12]} rot={[0, 0, Math.PI / 2]} color="#523C2C" />
      </group>

      {/* Suspended warm pendant dome lamp drifting with each raft */}
      <group position={[side * 0.08, 2.08, 0]}>
        <Cyl r={0.007} h={1.45} pos={[0, 0.72, 0]} color="#485262" />
        <mesh>
          <sphereGeometry args={[0.22, 18, 10, 0, Math.PI * 2, 0, Math.PI * 0.52]} />
          <meshStandardMaterial color={side < 0 ? "#C89E68" : "#7D90A6"} roughness={0.85} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0, -0.03, 0]} layers={LAYER_FX}>
          <sphereGeometry args={[0.058, 10, 8]} />
          <meshBasicMaterial color={side < 0 ? "#FFF2C8" : "#DCEAF8"} />
        </mesh>
        <pointLight
          position={[0, -0.12, 0]}
          color={side < 0 ? "#F8CA82" : "#B8D2F0"}
          intensity={2.2}
          distance={4.8}
          decay={1.8}
        />
      </group>
    </group>
  );
};

/** Shot 07 — Surreal Mindscape #2: Dining Table Splitting Silently Into Two Drifting Rafts Across Dark Mirror Ocean Under Snow */
export const SurrealSplittingGlacierDinnerTableSet: React.FC<{
  time: number;
  u: number;
  leftRaftX: number;
  rightRaftX: number;
}> = ({ time, leftRaftX, rightRaftX }) => {
  const bobL = Math.sin(time * 1.5) * 0.018;
  const bobR = Math.sin(time * 1.4 + 1.4) * 0.018;
  return (
    <group>
      {/* 68x24 surreal twilight indigo sky backdrop + distant floating memory window frames & ice monoliths */}
      <mesh position={[0, 9.5, -21]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#495E7E" />
      </mesh>
      <mesh position={[0, 3.2, -19.5]} layers={LAYER_FX}>
        <planeGeometry args={[48, 8.5]} />
        <meshBasicMaterial color="#6C84A6" transparent opacity={0.22} />
      </mesh>

      {/* Pale distant full moon reflecting onto mirror sea */}
      <mesh position={[0, 6.2, -18.5]} layers={LAYER_FX}>
        <circleGeometry args={[0.92, 28]} />
        <meshBasicMaterial color="#EEF3FC" transparent opacity={0.86} />
      </mesh>
      <mesh position={[0, 6.2, -18.6]} layers={LAYER_FX}>
        <circleGeometry args={[1.65, 28]} />
        <meshBasicMaterial color="#BDD0EA" transparent opacity={0.18} />
      </mesh>

      {/* Distant glacial stone pillars, broken bridge piers & floating empty doorframes receding into mist */}
      {[
        { x: -6.4, z: -11.5, w: 1.8, h: 3.4, c: "#586C88" },
        { x: -3.8, z: -14.2, w: 2.2, h: 4.2, c: "#4F627C" },
        { x: 4.1, z: -13.8, w: 2.4, h: 3.9, c: "#4F627C" },
        { x: 6.8, z: -11.2, w: 1.9, h: 3.2, c: "#586C88" },
      ].map((ice, idx) => (
        <Box key={`ice-${idx}`} size={[ice.w, ice.h, 1.4]} pos={[ice.x, ice.h / 2 - 0.1, ice.z]} color={ice.c} />
      ))}
      {/* Broken stone bridge span in far background symbolizing an uncrossed divide */}
      {([-2.8, 2.8] as const).map((bx, bIdx) => (
        <group key={`pier-${bIdx}`} position={[bx, 0, -9.6]}>
          <Box size={[0.68, 1.48, 0.72]} pos={[0, 0.74, 0]} color="#546680" />
          <Box
            size={[1.65, 0.22, 0.64]}
            pos={[bx < 0 ? 0.52 : -0.52, 1.52, 0]}
            rot={[0, 0, bx < 0 ? -0.08 : 0.08]}
            color="#627692"
          />
          {[-0.45, 0, 0.45].map((px, pIdx) => (
            <Cyl
              key={`post-${pIdx}`}
              r={0.025}
              h={0.34}
              pos={[(bx < 0 ? 0.52 : -0.52) + px, 1.76, 0.26]}
              color="#7A8EA8"
            />
          ))}
        </group>
      ))}
      {/* Submerged half-sunken wooden chair backs & drifting extinguished glass lanterns in the abyss */}
      {[
        { x: -2.45, z: -2.65, ry: 0.42 },
        { x: 2.62, z: -2.95, ry: -0.55 },
      ].map((sc, sIdx) => (
        <group key={`sunk-${sIdx}`} position={[sc.x, -0.14 + Math.sin(time + sIdx) * 0.02, sc.z]} rotation={[0.24, sc.ry, 0.18]}>
          <Box size={[0.04, 0.52, 0.04]} pos={[-0.16, 0.26, 0]} color="#544234" />
          <Box size={[0.04, 0.52, 0.04]} pos={[0.16, 0.26, 0]} color="#544234" />
          <Box size={[0.36, 0.07, 0.04]} pos={[0, 0.46, 0]} color="#624D3C" />
          <Box size={[0.34, 0.05, 0.04]} pos={[0, 0.28, 0]} color="#624D3C" />
        </group>
      ))}

      <SurrealFloatingFrames time={time} seed={4207} count={6} warmColor="#D8C49E" />

      {/* Mirror-Water Abyss Floor with widening ripples & two paper boats drifting between the separating table halves */}
      <SurrealMirrorWaterFloor
        time={time}
        color="#384B64"
        rippleCenters={[
          [leftRaftX, -0.82],
          [rightRaftX, -0.82],
          [0, -0.6],
        ]}
        paperBoats={[
          { pos: [-0.24, 0, -0.32], rotY: -0.45, glow: "#FFE4AC" },
          { pos: [0.28, 0, -1.24], rotY: 0.52, glow: "#CFE2F8" },
        ]}
      />

      {/* Two drifting half-table rafts */}
      <DriftingHalfDinnerTableRaft side={-1} xPos={leftRaftX} bobY={bobL} tiltZ={Math.sin(time * 1.1) * 0.012} />
      <DriftingHalfDinnerTableRaft side={1} xPos={rightRaftX} bobY={bobR} tiltZ={-Math.sin(time * 1.1 + 0.8) * 0.012} />

      {/* Gently falling snow / cold ash + drifting translucent ice-floe slabs across 3D depth */}
      {[
        { x: -2.15, z: -0.12, w: 0.72, d: 0.56, r: 0.24 },
        { x: 2.28, z: -0.24, w: 0.78, d: 0.62, r: -0.32 },
        { x: -1.68, z: -2.36, w: 0.94, d: 0.74, r: -0.18 },
        { x: 1.84, z: -2.42, w: 0.88, d: 0.68, r: 0.28 },
      ].map((floe, fIdx) => (
        <Box
          key={`floe-${fIdx}`}
          size={[floe.w, 0.055, floe.d]}
          pos={[floe.x, 0.012 + Math.sin(time * 1.2 + fIdx) * 0.012, floe.z]}
          rot={[0, floe.r, 0]}
          color="#9DB2CA"
        />
      ))}

      <AtmosphericParticles3D variant="snow" count={42} span={[10.5, 4.6, 8.2]} center={[0, 2.2, -1.5]} time={time} seed={427} />
    </group>
  );
};

/** Shot 08 — Polite Silent Evening Living Room: Couple on Far Opposite Ends of Long Sofa Under Warm Floor Lamp & Cool TV Glow */
export const PoliteSilentEveningLivingRoomSofaSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const tvFlicker = 1.6 + Math.sin(time * 5.2) * 0.18;
  return (
    <group>
      <Box size={[11.6, 0.20, 8.2]} pos={[0, -0.10, -0.5]} color="#826B58" />
      {Array.from({ length: 15 }).map((_, idx) => (
        <Box
          key={`lplank-${idx}`}
          size={[0.018, 0.006, 7.8]}
          pos={[-4.5 + idx * 0.64, 0.003, -0.5]}
          color="#5D4A3B"
          shadow={false}
        />
      ))}
      <Box size={[11.6, 3.8, 0.22]} pos={[0, 1.9, -2.52]} color="#9E968E" />
      <Box size={[0.22, 3.8, 8.2]} pos={[-4.45, 1.9, -0.5]} color="#8E8780" />
      <Box size={[0.22, 3.8, 8.2]} pos={[4.45, 1.9, -0.5]} color="#8E8780" />
      <RoomTrim w={8.9} d={7.8} h={3.65} backZ={-2.52} leftX={-4.45} color="#635142" />

      {/* Left window with evening skyline + right WallACUnit + 3 framed botanical/abstract gouache prints */}
      <DetailedCityWindow
        pos={[-2.62, 1.88, -2.38]}
        w={1.96}
        h={1.76}
        skyColor="#4B6286"
        curtainColor="#687288"
        isNight={true}
      />
      <WallACUnit pos={[2.58, 2.88, -2.28]} />
      {[-0.68, 0, 0.68].map((fx, fIdx) => (
        <group key={`art-${fIdx}`} position={[fx, 2.12, -2.38]}>
          <Box size={[0.48, 0.62, 0.03]} pos={[0, 0, 0]} color="#5C4838" />
          <mesh position={[0, 0, 0.02]} layers={LAYER_FX}>
            <planeGeometry args={[0.40, 0.54]} />
            <meshBasicMaterial color={fIdx === 1 ? "#D8CFC0" : "#C8BEB0"} />
          </mesh>
          <mesh position={[0, -0.04, 0.024]} layers={LAYER_FX}>
            <circleGeometry args={[0.11, 16]} />
            <meshBasicMaterial color={fIdx === 0 ? "#7E8E84" : fIdx === 1 ? "#B88C68" : "#6E8298"} />
          </mesh>
        </group>
      ))}

      {/* LONG 3-SEAT FABRIC SOFA at z = -1.26 (seat surface y = 0.45; wide empty center cushion between x = -0.78 and +0.78!) */}
      <group position={[0, 0, -1.32]}>
        <Box size={[2.46, 0.28, 0.82]} pos={[0, 0.18, 0]} color="#5E6B7C" />
        {/* 3 distinct seat cushions so the empty middle cushion visually emphasizes their distance */}
        {[-0.78, 0, 0.78].map((cx, cIdx) => (
          <Box
            key={`cush-${cIdx}`}
            size={[0.76, 0.14, 0.74]}
            pos={[cx, 0.39, 0.03]}
            color={cIdx === 1 ? "#687688" : "#627082"}
          />
        ))}
        {/* Sofa backrest & left/right armrests */}
        <Box size={[2.46, 0.56, 0.18]} pos={[0, 0.68, -0.32]} rot={[-0.08, 0, 0]} color="#566374" />
        <Box size={[0.16, 0.46, 0.82]} pos={[-1.24, 0.42, 0]} color="#546070" />
        <Box size={[0.16, 0.46, 0.82]} pos={[1.24, 0.42, 0]} color="#546070" />
        {/* Folded throw blanket & solitary throw pillow sitting untouched in the middle cushion */}
        <Box size={[0.38, 0.07, 0.58]} pos={[0.02, 0.48, 0.04]} color="#B69878" />
        <Box size={[0.28, 0.26, 0.12]} pos={[-0.14, 0.58, -0.14]} rot={[0, 0.16, 0.14]} color="#C8B49A" />
      </group>

      {/* Woven area rug + LOW COFFEE TABLE well forward at z = -0.26 (tableD = 0.48 => back edge -0.50, 76cm clear of sofa!) */}
      <Box size={[2.86, 0.016, 1.72]} pos={[0, 0.008, -0.56]} color="#9B8E80" shadow={false} />
      <group position={[0, 0, -0.26]}>
        <Box size={[1.24, 0.045, 0.48]} pos={[0, 0.38, 0]} color="#6E5542" />
        {([-0.54, 0.54] as const).map((lx) =>
          ([-0.18, 0.18] as const).map((lz, zIdx) => (
            <Cyl key={`ctleg-${lx}-${zIdx}`} r={0.022} h={0.36} pos={[lx, 0.18, lz]} color="#4E3C2E" />
          ))
        )}
        {/* Untouched TV remote in exact center, two cold coasters on far opposite corners */}
        <Box size={[0.055, 0.018, 0.17]} pos={[0, 0.412, 0.02]} rot={[0, 0.06, 0]} color="#323842" />
        <DrinkMugProp pos={[-0.44, 0.402, -0.04]} seed={4208} steam={false} time={time} />
        <DrinkMugProp pos={[0.44, 0.402, 0.04]} seed={4209} steam={false} time={time} />
        <Box size={[0.24, 0.04, 0.18]} pos={[-0.22, 0.422, 0.08]} rot={[0, -0.14, 0]} color="#62788E" />
      </group>

      {/* Right warm linen floor lamp + Left StuffedBookshelf + Power outlet & Wi-Fi router */}
      <StuffedBookshelf pos={[-2.48, 0, -1.62]} rotY={0.32} w={1.06} h={1.96} />
      <group position={[1.88, 0, -1.42]}>
        <Cyl r={0.16} h={0.03} pos={[0, 0.015, 0]} color="#4A423A" />
        <Cyl r={0.018} h={1.62} pos={[0, 0.82, 0]} color="#5C5044" />
        <Cyl r={0.18} r2={0.24} h={0.32} pos={[0, 1.66, 0]} color="#E6D8BE" />
        <mesh position={[0, 1.64, 0]} layers={LAYER_FX}>
          <sphereGeometry args={[0.22, 12, 10]} />
          <meshBasicMaterial color="#FFE2A8" transparent opacity={0.24} depthWrite={false} />
        </mesh>
        <pointLight position={[0, 1.56, 0.12]} color="#F8C882" intensity={2.6} distance={5.4} decay={1.8} />
      </group>

      {/* Foreground muted television silhouette casting cool blue screen glow onto their faces */}
      <group position={[0.12, 0, 1.02]}>
        <Box size={[1.56, 0.42, 0.36]} pos={[0, 0.21, 0]} color="#544438" />
        <Box size={[1.12, 0.66, 0.045]} pos={[0, 0.78, -0.04]} color="#2E343E" />
        {/* Router box with tiny blinking status LEDs + stacked magazines under TV console */}
        <Box size={[0.24, 0.045, 0.16]} pos={[0.56, 0.445, 0.02]} color="#383F4B" />
        <Cyl r={0.006} h={0.14} pos={[0.50, 0.52, -0.04]} rot={[0, 0, 0.14]} color="#383F4B" />
        <Cyl r={0.006} h={0.14} pos={[0.62, 0.52, -0.04]} rot={[0, 0, -0.14]} color="#383F4B" />
        <mesh position={[0.54, 0.448, 0.105]} layers={LAYER_FX}>
          <circleGeometry args={[0.009, 8]} />
          <meshBasicMaterial color="#7AE2A0" />
        </mesh>
        <pointLight position={[0, 0.86, -0.25]} color="#9EC4F2" intensity={tvFlicker} distance={3.8} decay={2.0} />
      </group>

      {/* Under-window slatted radiator + Right vinyl record cabinet with closed dust-cover turntable */}
      <group position={[-2.62, 0, -2.28]}>
        <Box size={[1.42, 0.58, 0.14]} pos={[0, 0.34, 0]} color="#C8C4BC" />
        {Array.from({ length: 11 }).map((_, rIdx) => (
          <Box
            key={`rad-${rIdx}`}
            size={[0.04, 0.48, 0.16]}
            pos={[-0.60 + rIdx * 0.12, 0.34, 0.01]}
            color="#B4B0A8"
          />
        ))}
      </group>
      <group position={[2.76, 0, -1.78]} rotation={[0, -0.28, 0]}>
        <Box size={[0.88, 0.72, 0.42]} pos={[0, 0.36, 0]} color="#685240" />
        <Box size={[0.44, 0.07, 0.34]} pos={[0, 0.755, 0]} color="#483A30" />
        <Box size={[0.42, 0.08, 0.32]} pos={[0, 0.82, 0]} color="#9EB0C4" />
        {Array.from({ length: 9 }).map((_, vIdx) => (
          <Box
            key={`vinyl-${vIdx}`}
            size={[0.024, 0.30, 0.31]}
            pos={[-0.28 + vIdx * 0.068, 0.24, 0.02]}
            color={vIdx % 2 === 0 ? "#5A7088" : "#B68866"}
          />
        ))}
      </group>
    </group>
  );
};

/** Shot 10 — Surreal Mindscape #3: Shared Bedroom Split Into Warm Amber vs Cold Moonlight Zones by a Rising Soundproof Glass Wall */
export const SurrealSoundproofGlassWallBedroomSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const glassH = 1.15 + Math.min(1, u * 1.35) * 2.15;
  return (
    <group>
      {/* Split floor tone: warm walnut left (`x < 0`), cool weathered ash right (`x > 0`) */}
      <Box size={[5.8, 0.20, 7.8]} pos={[-2.9, -0.10, -0.6]} color="#846B57" />
      <Box size={[5.8, 0.20, 7.8]} pos={[2.9, -0.10, -0.6]} color="#687484" />
      {/* Split back wall: warm plaster left vs cool slate plaster right */}
      <Box size={[5.8, 3.8, 0.22]} pos={[-2.9, 1.9, -2.58]} color="#AC9E8E" />
      <Box size={[5.8, 3.8, 0.22]} pos={[2.9, 1.9, -2.58]} color="#7D8898" />
      <Box size={[0.22, 3.8, 7.8]} pos={[-4.55, 1.9, -0.6]} color="#9A8D80" />
      <Box size={[0.22, 3.8, 7.8]} pos={[4.55, 1.9, -0.6]} color="#707B8B" />
      <RoomTrim w={9.1} d={7.4} h={3.65} backZ={-2.58} leftX={-4.55} color="#5C5048" />

      {/* LEFT HALF (WARM AMBER ZONE): Twin bed `x in [-1.88, -0.78], z in [-1.82, -0.28]` + glowing bedside lamp */}
      <group position={[-1.33, 0, -1.05]}>
        <Box size={[1.10, 0.34, 1.54]} pos={[0, 0.17, 0]} color="#6A5342" />
        <Box size={[1.04, 0.16, 1.46]} pos={[0, 0.41, 0]} color="#EAE2D4" />
        <Box size={[1.06, 0.14, 1.04]} pos={[0, 0.45, 0.20]} color="#B88962" />
        <Box size={[0.64, 0.14, 0.36]} pos={[0, 0.54, -0.50]} color="#F4EFE6" />
        <Box size={[1.14, 0.96, 0.10]} pos={[0, 0.54, -0.78]} color="#5C4636" />
      </group>
      {/* Left warm nightstand + glowing bedside lamp + stacked books */}
      <group position={[-2.38, 0, -1.62]}>
        <Box size={[0.52, 0.54, 0.44]} pos={[0, 0.27, 0]} color="#685140" />
        <Box size={[0.44, 0.18, 0.03]} pos={[0, 0.38, 0.23]} color="#584434" />
        <Cyl r={0.07} r2={0.09} h={0.18} pos={[0, 0.63, 0]} color="#B8926A" />
        <Cyl r={0.12} r2={0.16} h={0.20} pos={[0, 0.82, 0]} color="#F2E4C8" />
        <mesh position={[0, 0.80, 0]} layers={LAYER_FX}>
          <sphereGeometry args={[0.18, 12, 10]} />
          <meshBasicMaterial color="#FFE2A4" transparent opacity={0.28} depthWrite={false} />
        </mesh>
        <pointLight position={[0.15, 0.84, 0.22]} color="#F8C67C" intensity={2.8} distance={4.8} decay={1.8} />
      </group>
      <WallPosterCluster pos={[-2.52, 1.92, -2.44]} />

      {/* RIGHT HALF (COOL MOONLIGHT ZONE): Twin bed `x in [0.78, 1.88], z in [-1.82, -0.28]` + unlit lamp & moon window */}
      <group position={[1.33, 0, -1.05]}>
        <Box size={[1.10, 0.34, 1.54]} pos={[0, 0.17, 0]} color="#525E6E" />
        <Box size={[1.04, 0.16, 1.46]} pos={[0, 0.41, 0]} color="#D6DEE8" />
        <Box size={[1.06, 0.14, 1.04]} pos={[0, 0.45, 0.20]} color="#566C86" />
        <Box size={[0.64, 0.14, 0.36]} pos={[0, 0.54, -0.50]} color="#E2E8F0" />
        <Box size={[1.14, 0.96, 0.10]} pos={[0, 0.54, -0.78]} color="#485464" />
      </group>
      <group position={[2.38, 0, -1.62]}>
        <Box size={[0.52, 0.54, 0.44]} pos={[0, 0.27, 0]} color="#505C6C" />
        <Cyl r={0.07} r2={0.09} h={0.18} pos={[0, 0.63, 0]} color="#687688" />
        <Cyl r={0.12} r2={0.16} h={0.20} pos={[0, 0.82, 0]} color="#9BA8B8" />
      </group>
      <DetailedCityWindow
        pos={[2.15, 1.94, -2.44]}
        w={1.92}
        h={1.68}
        skyColor="#486088"
        curtainColor="#58667E"
        isNight={true}
      />
      <WardrobeCabinet pos={[3.42, 0, -1.48]} rotY={-0.46} seed={4210} />

      {/* SURREAL SOUNDPROOF GLASS WALL RISING RIGHT DOWN CENTER (`x = 0, z in [-2.35, +0.45]`) */}
      <group position={[0, 0, -0.95]}>
        <Box size={[0.09, 0.05, 2.86]} pos={[0, 0.025, 0]} color="#4A5566" />
        <Box size={[0.07, 0.06, 2.86]} pos={[0, glassH, 0]} color="#5A687C" />
        <Box size={[0.07, glassH, 0.07]} pos={[0, glassH / 2, -1.40]} color="#4E5B6E" />
        <Box size={[0.07, glassH, 0.07]} pos={[0, glassH / 2, 0]} color="#4E5B6E" />
        <Box size={[0.07, glassH, 0.07]} pos={[0, glassH / 2, 1.40]} color="#4E5B6E" />
        {/* Shimmering translucent acoustic glass panes + diagonal frost glint lines on LAYER_FX */}
        <mesh position={[-0.018, glassH / 2, 0]} rotation={[0, Math.PI / 2, 0]} layers={LAYER_FX}>
          <planeGeometry args={[2.76, glassH - 0.08]} />
          <meshBasicMaterial color="#CFE2F6" transparent opacity={0.24} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0.018, glassH / 2, 0]} rotation={[0, Math.PI / 2, 0]} layers={LAYER_FX}>
          <planeGeometry args={[2.76, glassH - 0.08]} />
          <meshBasicMaterial color="#FFE6BA" transparent opacity={0.12} side={THREE.DoubleSide} />
        </mesh>
        {[-0.82, 0.12, 0.88].map((gz, gIdx) => (
          <mesh
            key={`glint-${gIdx}`}
            position={[0.024, glassH * 0.52, gz]}
            rotation={[0.42, Math.PI / 2, 0]}
            layers={LAYER_FX}
          >
            <planeGeometry args={[0.14, glassH * 0.72]} />
            <meshBasicMaterial color="#F2F7FF" transparent opacity={0.18} side={THREE.DoubleSide} />
          </mesh>
        ))}
      </group>

      {/* Independent warm vs cool dust motes trapped on opposite sides of the glass partition! */}
      {/* Under-window cold slate radiator on right + warm linen laundry basket & wall shelf on left */}
      <group position={[2.15, 0, -2.34]}>
        <Box size={[1.34, 0.56, 0.14]} pos={[0, 0.32, 0]} color="#9AA6B6" />
        {Array.from({ length: 10 }).map((_, rIdx) => (
          <Box
            key={`brad-${rIdx}`}
            size={[0.04, 0.46, 0.16]}
            pos={[-0.54 + rIdx * 0.12, 0.32, 0.01]}
            color="#8490A2"
          />
        ))}
      </group>
      <group position={[-3.12, 0, -1.18]}>
        <Cyl r={0.22} r2={0.18} h={0.48} pos={[0, 0.24, 0]} color="#A89278" />
        <Box size={[0.28, 0.08, 0.24]} pos={[0, 0.48, 0]} rot={[0, 0.22, 0.08]} color="#DFD6C6" />
      </group>

      <AtmosphericParticles3D variant="dust-motes" count={16} span={[2.2, 2.4, 2.6]} center={[-1.4, 1.4, -1.0]} time={time} seed={4210} />
      <AtmosphericParticles3D variant="snow" count={14} span={[2.2, 2.4, 2.6]} center={[1.4, 1.4, -1.0]} time={time} seed={4211} />

      {/* Split wall frame directly at x = 0 on back wall + separated slippers on warm vs cold floor halves */}
      <group position={[-0.30, 2.16, -2.44]} rotation={[0, 0, 0.04]}>
        <Box size={[0.42, 0.54, 0.04]} pos={[0, 0, 0]} color="#685140" />
        <mesh position={[0, 0, 0.024]} layers={LAYER_FX}>
          <planeGeometry args={[0.34, 0.46]} />
          <meshBasicMaterial color="#E6D2B2" />
        </mesh>
      </group>
      <group position={[0.30, 2.12, -2.44]} rotation={[0, 0, -0.05]}>
        <Box size={[0.42, 0.54, 0.04]} pos={[0, 0, 0]} color="#4E5A6A" />
        <mesh position={[0, 0, 0.024]} layers={LAYER_FX}>
          <planeGeometry args={[0.34, 0.46]} />
          <meshBasicMaterial color="#9FB2C8" />
        </mesh>
      </group>
      <group position={[-0.96, 0.025, 0.08]} rotation={[0, 0.24, 0]}>
        <Box size={[0.11, 0.04, 0.24]} pos={[-0.07, 0, 0]} color="#B48262" />
        <Box size={[0.11, 0.04, 0.24]} pos={[0.07, 0, 0.02]} color="#B48262" />
      </group>
      <group position={[1.08, 0.025, 0.14]} rotation={[0, -0.36, 0]}>
        <Box size={[0.10, 0.04, 0.23]} pos={[-0.07, 0, 0]} color="#5A6E86" />
        <Box size={[0.10, 0.04, 0.23]} pos={[0.07, 0, 0.02]} color="#5A6E86" />
      </group>
    </group>
  );
};

/** Shot 11 — Quiet Late-Afternoon Closet Sorting: Half-Empty Wardrobe Hangers & Archive Keepsake Boxes in Slanted Sunbeam */
export const QuietAfternoonClosetSortingArchiveSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      <Box size={[11.4, 0.20, 7.8]} pos={[0, -0.10, -0.6]} color="#886F5B" />
      {Array.from({ length: 15 }).map((_, idx) => (
        <Box
          key={`cplank-${idx}`}
          size={[0.018, 0.006, 7.4]}
          pos={[-4.5 + idx * 0.64, 0.003, -0.6]}
          color="#624D3D"
          shadow={false}
        />
      ))}
      <Box size={[11.4, 3.8, 0.22]} pos={[0, 1.9, -2.55]} color="#B2A494" />
      <Box size={[0.22, 3.8, 7.8]} pos={[-4.4, 1.9, -0.6]} color="#9E9082" />
      <Box size={[0.22, 3.8, 7.8]} pos={[4.4, 1.9, -0.6]} color="#9E9082" />
      <RoomTrim w={8.8} d={7.4} h={3.65} backZ={-2.55} leftX={-4.4} color="#685444" />

      {/* Right afternoon window pouring golden-ochre dust motes across the bedroom floor */}
      <DetailedCityWindow
        pos={[2.18, 1.92, -2.42]}
        w={2.15}
        h={1.82}
        skyColor="#C8A888"
        curtainColor="#8A7E74"
        isNight={false}
      />

      {/* Custom OPEN DOUBLE-DOOR WOODEN WARDROBE at [-1.48, 0, -2.02]: Left rod still has his shirts; Right rod is bare wire hangers! */}
      <group position={[-1.48, 0, -2.02]}>
        <Box size={[1.68, 2.24, 0.62]} pos={[0, 1.12, 0]} color="#6E5542" />
        <Box size={[1.56, 2.10, 0.54]} pos={[0, 1.12, 0.05]} color="#4E3C2E" />
        <Box size={[0.04, 2.10, 0.54]} pos={[0, 1.12, 0.05]} color="#664E3C" />
        {/* Brass closet rod across both halves */}
        <Cyl r={0.014} h={1.52} pos={[0, 1.88, 0.06]} rot={[0, 0, Math.PI / 2]} color="#C8A86C" />
        {/* Left half: 5 hanging shirts/jackets untouched */}
        {[-0.62, -0.50, -0.38, -0.26, -0.14].map((hx, hIdx) => (
          <group key={`hshirt-${hIdx}`} position={[hx, 1.86, 0.06]}>
            <Cyl r={0.005} h={0.08} pos={[0, -0.04, 0]} color="#B8B0A2" />
            <Box
              size={[0.07, 0.68, 0.36]}
              pos={[0, -0.40, 0]}
              color={hIdx % 2 === 0 ? "#586E86" : "#7A8694"}
            />
          </group>
        ))}
        {/* Right half: 5 EMPTY bare wire hangers dangling quietly (`x > 0`) */}
        {[0.14, 0.28, 0.42, 0.56].map((ehx, eIdx) => (
          <group key={`empty-h-${eIdx}`} position={[ehx, 1.86, 0.06]} rotation={[0, 0.14, 0]}>
            <Cyl r={0.004} h={0.07} pos={[0, -0.035, 0]} color="#C2BCB0" />
            <Cyl r={0.004} h={0.22} pos={[0, -0.11, -0.08]} rot={[0.65, 0, 0]} color="#C2BCB0" />
            <Cyl r={0.004} h={0.22} pos={[0, -0.11, 0.08]} rot={[-0.65, 0, 0]} color="#C2BCB0" />
            <Cyl r={0.004} h={0.30} pos={[0, -0.18, 0]} rot={[Math.PI / 2, 0, 0]} color="#C2BCB0" />
          </group>
        ))}
        {/* Lower wardrobe shelf + hinged open doors swung wide */}
        <Box size={[1.56, 0.04, 0.52]} pos={[0, 0.52, 0.05]} color="#68503E" />
        <Box size={[0.38, 0.22, 0.36]} pos={[-0.42, 0.65, 0.06]} color="#8C7B6B" />
        <group position={[-0.82, 1.12, 0.31]} rotation={[0, -1.92, 0]}>
          <Box size={[0.78, 2.12, 0.04]} pos={[0.39, 0, 0]} color="#644D3C" />
          <Cyl r={0.014} h={0.18} pos={[0.70, 0.04, 0.04]} color="#D6B87A" />
        </group>
        <group position={[0.82, 1.12, 0.31]} rotation={[0, 1.86, 0]}>
          <Box size={[0.78, 2.12, 0.04]} pos={[-0.39, 0, 0]} color="#644D3C" />
          <Cyl r={0.014} h={0.18} pos={[-0.70, 0.04, 0.04]} color="#D6B87A" />
        </group>
      </group>

      {/* Center-right low wooden storage bench (`x = 0.88, z = -1.28`) & neatly taped cardboard boxes ready to go */}
      <group position={[1.18, 0, -1.28]}>
        <Box size={[1.18, 0.44, 0.48]} pos={[0, 0.22, 0]} color="#765C48" />
        <Box size={[0.42, 0.28, 0.34]} pos={[-0.28, 0.58, 0]} rot={[0, 0.06, 0]} color="#C4AE8E" />
        <Box size={[0.43, 0.02, 0.06]} pos={[-0.28, 0.72, 0]} rot={[0, 0.06, 0]} color="#9E8464" />
        <Box size={[0.38, 0.26, 0.32]} pos={[0.26, 0.57, 0.02]} rot={[0, -0.08, 0]} color="#BC9E7C" />
      </group>

      {/* Standing full-length wooden mirror on right + DeskClutterPack console */}
      <group position={[2.68, 0, -1.42]} rotation={[0, -0.42, 0]}>
        <Box size={[0.64, 1.68, 0.06]} pos={[0, 0.86, 0]} rot={[-0.10, 0, 0]} color="#624C3B" />
        <mesh position={[0, 0.86, 0.035]} rotation={[-0.10, 0, 0]} layers={LAYER_FX}>
          <planeGeometry args={[0.52, 1.54]} />
          <meshBasicMaterial color="#C6D4E2" transparent opacity={0.46} />
        </mesh>
      </group>
      <group position={[-2.95, 0, -1.22]} rotation={[0, 0.48, 0]}>
        <Box size={[1.18, 0.74, 0.52]} pos={[0, 0.37, 0]} color="#6A5342" />
        <DeskClutterPack pos={[0.18, 0.74, 0]} time={time} />
      </group>

      {/* Center 4-drawer wooden chest (`x = 0.22, z = -2.18`) with pulled-out emptied upper drawer + tied book bundles */}
      <group position={[0.24, 0, -2.16]}>
        <Box size={[0.96, 1.04, 0.48]} pos={[0, 0.52, 0]} color="#6E5644" />
        {/* Upper drawer pulled open 24cm revealing empty pale wood bottom */}
        <group position={[0, 0.84, 0.22]}>
          <Box size={[0.86, 0.18, 0.42]} pos={[0, 0, 0]} color="#5E4838" />
          <Box size={[0.78, 0.12, 0.36]} pos={[0, 0.04, -0.01]} color="#C8BCAA" />
          <Cyl r={0.014} h={0.14} pos={[0, 0, 0.22]} rot={[0, 0, Math.PI / 2]} color="#C8A86C" />
        </group>
        {[0.58, 0.34, 0.12].map((dy, dIdx) => (
          <group key={`drw-${dIdx}`} position={[0, dy, dIdx === 0 ? 0.09 : 0.02]}>
            <Box size={[0.86, 0.19, 0.42]} pos={[0, 0, 0]} color="#624C3C" />
            <Cyl r={0.014} h={0.14} pos={[0, 0, 0.22]} rot={[0, 0, Math.PI / 2]} color="#C8A86C" />
          </group>
        ))}
        {/* Tied stack of old photo albums & rolled kraft tubes atop the chest */}
        <Box size={[0.32, 0.07, 0.24]} pos={[-0.22, 1.08, 0]} color="#7D6A5A" />
        <Box size={[0.30, 0.06, 0.22]} pos={[-0.21, 1.14, 0.01]} color="#5C7084" />
        <Cyl r={0.036} h={0.46} pos={[0.22, 1.08, -0.04]} rot={[0.12, 0.24, Math.PI / 2]} color="#C6AE8C" />
        <Cyl r={0.032} h={0.42} pos={[0.24, 1.13, 0.03]} rot={[-0.08, -0.18, Math.PI / 2]} color="#B49A78" />
      </group>

      {/* Foreground pierced bedroom doorway trim (`z = 1.18`) for deep multi-plane parallax */}
      <Box size={[2.35, 3.65, 0.24]} pos={[-3.05, 1.82, 1.18]} color="#94877B" />
      <Box size={[2.35, 3.65, 0.24]} pos={[3.05, 1.82, 1.18]} color="#94877B" />
      <Box size={[3.80, 0.56, 0.24]} pos={[0, 3.37, 1.18]} color="#94877B" />

      <AtmosphericParticles3D
        variant="dust-motes"
        count={26}
        span={[4.8, 2.8, 3.4]}
        center={[0.6, 1.5, -1.1]}
        time={time}
        seed={4211}
      />
    </group>
  );
};
