// EP39 Act IV — Auteur Flagship v2.12 (>= 600 Lines, Zero Furniture Clipping)
// Topic: "Sức mạnh của ‘sự tử tế vô danh’" (Ripple Effect of Micro-Kindness)
// Shots 19, 20, 21, 22, 23, 24 — Warmth Returning Full Circle & Sweeping Morning Boulevard Crane Finale
import React from "react";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look } from "../engine/Stage";
import {
  melancholyAlleyLook,
  mutedOfficeLook,
  nostalgicDuskLook,
} from "../engine/ling/moods";
import {
  DetailedCityWindow,
  DrinkMugProp,
  OverheadWires,
  PainterlyTree,
  ParkBenchProp,
  ProceduralNPC,
  RoomTrim,
  StreetLampProp,
  StuffedBookshelf,
  TransitHandStrap,
  UrbanApartmentFacade,
  VintageBicycleProp,
  WallPosterCluster,
} from "../engine/ling/decor3d";

export const macroBusSunriseWindowLook: Look = {
  ...melancholyAlleyLook,
  fog: "#C8AA86",
  fogNear: 6.5,
  fogFar: 28,
  sun: { pos: [-2.8, 4.6, 2.4], color: "#FFD496", intensity: 1.50, shadow: 12 },
  hemi: { sky: "#D8BE9C", ground: "#50586C", intensity: 0.82 },
  ambient: 0.18,
  exposure: 0.98,
  bloom: 0.50,
  aperture: 0.44,
};

export const sunlitOfficePantryTeaLook: Look = {
  ...mutedOfficeLook,
  fog: "#B0A696",
  fogNear: 6.5,
  fogFar: 27,
  sun: { pos: [-2.4, 5.2, 3.0], color: "#FFDAA2", intensity: 1.44, shadow: 13 },
  hemi: { sky: "#CFC4B4", ground: "#585452", intensity: 0.82 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.46,
  aperture: 0.36,
};

export const parkFootbridgeLostScarfLook: Look = {
  ...melancholyAlleyLook,
  fog: "#BFA88A",
  fogNear: 7.5,
  fogFar: 32,
  sun: { pos: [3.4, 6.8, 2.8], color: "#FFD8A0", intensity: 1.48, shadow: 15 },
  hemi: { sky: "#D2C0A4", ground: "#505B58", intensity: 0.82 },
  ambient: 0.18,
  exposure: 0.98,
  bloom: 0.46,
  aperture: 0.36,
};

export const duskAlleyBookBoxLook: Look = {
  ...nostalgicDuskLook,
  fog: "#82727C",
  fogNear: 7.2,
  fogFar: 30,
  sun: { pos: [-3.2, 5.0, 2.8], color: "#F6CE92", intensity: 1.46, shadow: 14 },
  hemi: { sky: "#C6AEAA", ground: "#5A5F70", intensity: 0.84 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.48,
  aperture: 0.36,
};

export const hillsideThousandWindowsLook: Look = {
  ...nostalgicDuskLook,
  fog: "#505C78",
  fogNear: 8.0,
  fogFar: 34,
  sun: { pos: [-3.6, 5.4, 3.2], color: "#F2C68A", intensity: 1.42, shadow: 15 },
  hemi: { sky: "#949CB4", ground: "#505668", intensity: 0.84 },
  ambient: 0.18,
  exposure: 0.98,
  bloom: 0.50,
  aperture: 0.34,
};

export const morningBoulevardCraneFinaleLook: Look = {
  ...melancholyAlleyLook,
  fog: "#C8B292",
  fogNear: 8.5,
  fogFar: 36,
  sun: { pos: [3.8, 7.6, 3.2], color: "#FFDCA6", intensity: 1.52, shadow: 16 },
  hemi: { sky: "#D8C4A6", ground: "#545C6C", intensity: 0.84 },
  ambient: 0.18,
  exposure: 0.98,
  bloom: 0.48,
  aperture: 0.34,
};

export const MacroBusWindowSunriseShineSmileSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const treeDriftZ = -3.8 + ((time * 1.35) % 6.2);
  const strapGentle = Math.sin(time * 2.2) * 0.045;

  return (
    <group>
      <mesh position={[-12, 6.5, -14]} rotation={[0, 0.45, 0]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#D9B78E" />
      </mesh>
      <mesh position={[-6.8, 2.6, -4.5]} rotation={[0, Math.PI / 2, 0]} layers={LAYER_FX}>
        <circleGeometry args={[1.15, 24]} />
        <meshBasicMaterial color="#FFF0C8" transparent opacity={0.52} />
      </mesh>
      <PainterlyTree pos={[-4.2, -0.6, treeDriftZ]} seed={3981} mood="sunny" scale={1.12} time={time} />
      <PainterlyTree pos={[-4.6, -0.6, treeDriftZ - 3.4]} seed={3982} mood="autumn" scale={1.04} time={time} />

      {/* Sunrise city bus cabin window wall (pierced panoramic glass y=0.92..2.18 showing real golden morning trees & buildings outside!) */}
      <UrbanApartmentFacade pos={[-7.8, 2.8, -5.2]} width={11.0} height={7.4} seed={3980} isNight={false} floors={4} cols={5} />
      <Box size={[3.4, 0.18, 5.4]} pos={[0.3, -0.09, -0.6]} color="#5A6372" />
      <Box size={[1.56, 0.05, 5.2]} pos={[-0.18, 0.025, -0.6]} color="#6E798A" />
      <Box size={[3.4, 0.16, 5.4]} pos={[0.3, 2.58, -0.6]} color="#9BA5B4" />
      <Box size={[3.4, 2.68, 0.18]} pos={[0.3, 1.28, -3.15]} color="#788394" />

      <Box size={[0.14, 0.92, 5.4]} pos={[-0.98, 0.46, -0.6]} color="#7D889A" />
      <Box size={[0.14, 0.44, 5.4]} pos={[-0.98, 2.38, -0.6]} rot={[0, 0, -0.10]} color="#8E99AA" />
      {[-2.2, -0.92, 0.42].map((pz, pIdx) => (
        <Box key={`win-pillar-${pIdx}`} size={[0.15, 1.26, 0.12]} pos={[-0.97, 1.54, pz]} color="#384250" />
      ))}
      <Box size={[0.18, 0.05, 5.2]} pos={[-0.93, 0.92, -0.6]} color="#38414E" />
      <mesh position={[-0.94, 1.54, -0.6]} rotation={[0, Math.PI / 2, 0]} layers={LAYER_FX}>
        <planeGeometry args={[4.8, 1.22]} />
        <meshBasicMaterial color="#FFEAC2" transparent opacity={0.14} />
      </mesh>

      {/* Authentic divided 2-seat city transit bench with ergonomic headrests & top grab loops */}
      <group position={[-0.18, 0.05, -0.48]}>
        <Box size={[0.10, 0.36, 0.34]} pos={[-0.46, 0.18, -0.04]} color="#353E4C" />
        <Box size={[0.10, 0.36, 0.34]} pos={[0.48, 0.18, -0.04]} color="#353E4C" />
        {([-0.32, 0.34] as const).map((cx, cIdx) => (
          <group key={`morn-cush-${cIdx}`} position={[cx, 0, 0]}>
            <Box size={[0.62, 0.09, 0.43]} pos={[0, 0.40, 0.02]} color="#536C8A" />
            <Box size={[0.60, 0.56, 0.085]} pos={[0, 0.70, -0.19]} rot={[-0.08, 0, 0]} color="#4A617C" />
            <Box size={[0.50, 0.13, 0.075]} pos={[0, 1.02, -0.22]} rot={[-0.06, 0, 0]} color="#5E7898" />
            <Cyl r={0.014} h={0.48} pos={[0, 1.11, -0.23]} rot={[0, 0, Math.PI / 2]} color="#B2BCC8" />
          </group>
        ))}
        <Box size={[0.06, 0.20, 0.40]} pos={[0.66, 0.52, 0.02]} color="#363F4E" />
      </group>

      <group position={[-0.18, 0.05, -1.78]}>
        {([-0.32, 0.34] as const).map((cx, cIdx) => (
          <group key={`morn-back-cush-${cIdx}`} position={[cx, 0, 0]}>
            <Box size={[0.62, 0.09, 0.43]} pos={[0, 0.40, 0.02]} color="#4B627E" />
            <Box size={[0.60, 0.56, 0.085]} pos={[0, 0.70, -0.19]} rot={[-0.08, 0, 0]} color="#435872" />
            <Box size={[0.50, 0.13, 0.075]} pos={[0, 1.02, -0.22]} rot={[-0.06, 0, 0]} color="#56708E" />
          </group>
        ))}
      </group>

      <Cyl r={0.022} h={2.36} pos={[0.54, 1.18, -1.52]} color="#B8C2CE" />
      <Cyl r={0.020} h={4.8} pos={[0.36, 2.30, -0.6]} rot={[Math.PI / 2, 0, 0]} color="#B4BECB" />
      {[-1.35, -0.35].map((sz, sIdx) => (
        <TransitHandStrap key={`morn-strap-${sIdx}`} pos={[0.36, 2.29, sz]} sway={strapGentle} />
      ))}

      <pointLight position={[-0.85, 1.68, -0.15]} color="#FFE0A6" intensity={2.65} distance={5.6} decay={1.8} />
    </group>
  );
};

export const SunlitOfficePantryBrewingTwoMugsSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const slideMug = Math.min(1, Math.max(0, (u - 0.30) / 0.34));

  return (
    <group>
      <Box size={[9.6, 0.24, 7.6]} pos={[0, -0.12, -1.1]} color="#7D654E" />
      {Array.from({ length: 10 }).map((_, idx) => (
        <Box
          key={`pantry-plank-${idx}`}
          size={[0.022, 0.012, 7.2]}
          pos={[-4.0 + idx * 0.88, 0.004, -1.1]}
          color="#634E3B"
          shadow={false}
        />
      ))}
      <Box size={[9.6, 4.1, 0.22]} pos={[0, 2.0, -3.45]} color="#C8BCAA" />
      <Box size={[0.22, 4.1, 7.6]} pos={[-4.15, 2.0, -1.1]} color="#B8AC9A" />
      <Box size={[0.22, 4.1, 7.6]} pos={[4.15, 2.0, -1.1]} color="#B8AC9A" />
      <Box size={[9.6, 0.20, 7.6]} pos={[0, 3.94, -1.1]} color="#9E9384" />
      <RoomTrim w={8.2} d={7.2} h={3.94} backZ={-3.34} leftX={-4.04} color="#6D5744" />

      <DetailedCityWindow
        pos={[-2.18, 2.05, -3.30]}
        w={2.55}
        h={1.98}
        skyColor="#9AB4CE"
        curtainColor="#8E8374"
        frameColor="#DED6C8"
        isNight={false}
      />
      <WallPosterCluster pos={[1.95, 2.18, -3.30]} />
      <StuffedBookshelf pos={[3.15, 0, -2.96]} w={1.18} h={2.08} />

      <group position={[0.12, 0, -1.42]}>
        <Box size={[2.56, 0.88, 0.56]} pos={[0, 0.44, 0]} color="#6E5541" />
        <Box size={[2.66, 0.055, 0.62]} pos={[0, 0.90, 0]} color="#8C7158" />
        {[-0.84, 0, 0.84].map((dx, dIdx) => (
          <group key={`cab-door-${dIdx}`} position={[dx, 0.44, 0.29]}>
            <Box size={[0.76, 0.72, 0.03]} pos={[0, 0, 0]} color="#5F4837" />
            <Cyl r={0.016} h={0.14} pos={[0.28, 0.06, 0.03]} color="#C8A86C" />
          </group>
        ))}

        <Cyl r={0.12} r2={0.09} h={0.24} pos={[-0.78, 1.04, -0.06]} color="#DED8CC" />
        <Box size={[0.04, 0.16, 0.08]} pos={[-0.91, 1.05, -0.06]} color="#3C3632" />
        {[-0.42, -0.22].map((tx, tIdx) => (
          <Cyl
            key={`tea-tin-${tIdx}`}
            r={0.065}
            h={0.17}
            pos={[tx, 1.01, -0.10]}
            color={tIdx === 0 ? "#5B7A68" : "#B86E52"}
          />
        ))}

        <Box size={[0.56, 0.025, 0.34]} pos={[0.04, 0.94, 0.04]} color="#5C4534" />
        <DrinkMugProp pos={[-0.14, 0.955, 0.06]} seed={3984} steam={true} time={time} />
        <DrinkMugProp pos={[0.12 + slideMug * 0.24, 0.955, 0.08]} seed={3985} steam={true} time={time} />
      </group>

      <group position={[0.12, 2.15, -3.14]}>
        <Box size={[1.86, 0.045, 0.28]} pos={[0, 0, 0]} color="#6E5541" />
        {[-0.64, -0.32, 0.02, 0.36, 0.66].map((cx, cIdx) => (
          <Cyl
            key={`shelf-jar-${cIdx}`}
            r={0.055}
            h={0.15 + (cIdx % 2) * 0.04}
            pos={[cx, 0.10, 0.02]}
            color={cIdx % 2 === 0 ? "#D8D0C0" : "#6B869E"}
          />
        ))}
      </group>

      <group position={[2.02, 0, -1.62]}>
        <Box size={[0.78, 1.82, 0.66]} pos={[0, 0.91, 0]} color="#D6D2C8" />
        <Box size={[0.76, 0.025, 0.03]} pos={[0, 1.18, 0.34]} color="#9B968C" />
        <Cyl r={0.014} h={0.28} pos={[-0.30, 1.44, 0.36]} color="#8C867C" />
        <Cyl r={0.014} h={0.34} pos={[-0.30, 0.84, 0.36]} color="#8C867C" />
        {[
          { x: -0.08, y: 1.52, c: "#E8C674" },
          { x: 0.14, y: 1.46, c: "#88B4C8" },
          { x: 0.04, y: 1.32, c: "#DF9A86" },
        ].map((note, nIdx) => (
          <mesh key={`fridge-note-${nIdx}`} position={[note.x, note.y, 0.338]} layers={LAYER_FX}>
            <planeGeometry args={[0.12, 0.12]} />
            <meshBasicMaterial color={note.c} />
          </mesh>
        ))}
      </group>

      <group position={[-2.48, 0, -1.56]}>
        <Box size={[0.92, 0.86, 0.54]} pos={[0, 0.43, 0]} color="#6A5240" />
        <Box size={[0.56, 0.34, 0.40]} pos={[0, 1.03, 0.02]} color="#3C424C" />
        <mesh position={[-0.06, 1.03, 0.225]} layers={LAYER_FX}>
          <planeGeometry args={[0.34, 0.22]} />
          <meshBasicMaterial color="#8BA4BE" transparent opacity={0.44} />
        </mesh>
      </group>

      <pointLight position={[-1.4, 2.6, -1.2]} color="#FFE2AE" intensity={2.25} distance={6.8} decay={1.9} />
      <Box size={[0.32, 3.8, 0.26]} pos={[-2.05, 1.9, 1.62]} color="#3C332B" />
      <Box size={[0.32, 3.8, 0.26]} pos={[2.08, 1.9, 1.62]} color="#3C332B" />
    </group>
  );
};

export const ParkFootbridgeReturningLostScarfOnPostSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const scarfPlaced = u >= 0.44;
  const waterGlint = 0.24 + 0.08 * Math.sin(time * 2.6);

  return (
    <group>
      <mesh position={[0, 9.8, -23]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#A4BACF" />
      </mesh>
      <PainterlyTree pos={[-4.45, 0.15, -5.85]} seed={3986} mood="sunny" scale={1.22} time={time} />
      <PainterlyTree pos={[0.65, 0.15, -6.45]} seed={3987} mood="autumn" scale={1.14} time={time} />
      <PainterlyTree pos={[4.85, 0.15, -5.65]} seed={3988} mood="sunny" scale={1.18} time={time} />
      <ParkBenchProp pos={[-2.15, 0.15, -5.15]} rotY={0.12} seed={3989} />

      <Box size={[18.5, 0.36, 5.2]} pos={[0, -0.03, -6.6]} color="#6C7A62" />
      <Box size={[18.5, 0.56, 0.42]} pos={[0, -0.24, -4.05]} color="#6A655C" />
      <Box size={[18.5, 0.12, 3.8]} pos={[0, -0.52, -2.15]} color="#4B687C" />
      {[-3.2, -1.1, 0.9, 2.8].map((gx, gIdx) => (
        <mesh
          key={`canal-glint-${gIdx}`}
          position={[gx + Math.sin(time * 1.4 + gIdx) * 0.18, -0.45, -2.2 - (gIdx % 2) * 0.65]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={[1.8, 0.35, 1]}
          layers={LAYER_FX}
        >
          <circleGeometry args={[0.42, 18]} />
          <meshBasicMaterial color="#FCE8BA" transparent opacity={waterGlint} />
        </mesh>
      ))}

      <group position={[0, 0, -0.55]}>
        <Box size={[7.6, 0.16, 2.15]} pos={[0, -0.08, 0]} color="#6A523E" />
        {Array.from({ length: 18 }).map((_, pIdx) => (
          <Box
            key={`bridge-plank-${pIdx}`}
            size={[0.38, 0.035, 2.08]}
            pos={[-3.42 + pIdx * 0.40, 0.015, 0]}
            color={pIdx % 2 === 0 ? "#7B6048" : "#715742"}
          />
        ))}
        {[-2.8, -1.4, 0, 1.4, 2.8].map((px, pIdx) => (
          <group key={`bridge-post-${pIdx}`} position={[px, 0, -0.96]}>
            <Box size={[0.14, 1.04, 0.14]} pos={[0, 0.52, 0]} color="#594333" />
            <Box size={[0.18, 0.06, 0.18]} pos={[0, 1.06, 0]} color="#4B382A" />
          </group>
        ))}
        <Box size={[7.4, 0.07, 0.09]} pos={[0, 0.92, -0.96]} color="#664E3B" />
        <Box size={[7.4, 0.06, 0.08]} pos={[0, 0.54, -0.96]} color="#664E3B" />
      </group>

      {scarfPlaced ? (
        <group position={[0, 1.08, -1.51]}>
          <Box size={[0.26, 0.08, 0.22]} pos={[0, 0.02, 0]} rot={[0, 0.14, 0]} color="#C46B4E" />
          <Box size={[0.14, 0.34, 0.05]} pos={[0.06, -0.14, 0.11]} rot={[0.08, 0, -0.08]} color="#B85F44" />
          <Box size={[0.12, 0.26, 0.05]} pos={[-0.05, -0.11, 0.11]} rot={[0.06, 0, 0.10]} color="#CE7658" />
        </group>
      ) : (
        <Box size={[0.30, 0.04, 0.18]} pos={[-0.18, 0.04, -0.78]} rot={[0, 0.42, 0]} color="#C46B4E" />
      )}

      <ProceduralNPC lane={[[-14.5, 0.15, -5.45], [14.5, 0.15, -5.45]]} speed={0.76} seed={3990} isBlank={false} time={time} />
      <StreetLampProp pos={[3.15, 0.15, -4.55]} rotY={-0.35} height={4.1} lit={false} />

      <group position={[-2.95, -0.36, -3.72]}>
        {[0, 1, 2].map((stIdx) => (
          <Box
            key={`canal-step-${stIdx}`}
            size={[1.18, 0.14, 0.30]}
            pos={[0, 0.28 - stIdx * 0.12, stIdx * 0.28]}
            color={stIdx % 2 === 0 ? "#686258" : "#5D574E"}
          />
        ))}
        <Cyl r={0.07} h={0.58} pos={[0.76, 0.34, -0.14]} color="#534030" />
        <Cyl r={0.11} h={0.08} pos={[0.76, 0.38, -0.14]} color="#8C7452" />
      </group>

      <group position={[1.95, 0, 1.48]}>
        <Box size={[0.18, 1.08, 0.18]} pos={[0, 0.54, 0]} color="#423226" />
        <Box size={[1.45, 0.08, 0.10]} pos={[0.68, 0.94, 0]} color="#4E3B2D" />
      </group>
    </group>
  );
};

export const DuskAlleyBookExchangeBoxLeavingWarmNoteSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const placed = u >= 0.46;

  return (
    <group>
      <mesh position={[0, 9.8, -22]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#96848E" />
      </mesh>
      <UrbanApartmentFacade pos={[-4.6, 3.8, -9.8]} width={9.8} height={7.6} seed={3991} isNight={false} floors={3} cols={4} />
      <UrbanApartmentFacade pos={[5.2, 3.8, -10.4]} width={10.2} height={7.6} seed={3992} isNight={false} floors={4} cols={4} />
      <OverheadWires y={5.1} spanX={14.5} zPositions={[-4.2, -7.8]} sag={0.40} />
      <PainterlyTree pos={[-3.35, 0, -2.95]} seed={3993} mood="dusk" scale={1.16} time={time} />
      <PainterlyTree pos={[3.85, 0, -4.15]} seed={3994} mood="autumn" scale={1.10} time={time} />
      <StreetLampProp pos={[2.92, 0, -1.35]} rotY={-0.35} height={4.2} lit={true} />

      <Box size={[15.5, 0.26, 7.6]} pos={[0, -0.13, -0.8]} color="#8C827A" />
      {Array.from({ length: 12 }).map((_, idx) => (
        <Box
          key={`cobble-line-${idx}`}
          size={[0.025, 0.012, 7.0]}
          pos={[-5.0 + idx * 0.9, 0.004, -0.8]}
          color="#524A44"
          shadow={false}
        />
      ))}

      <Box size={[11.2, 1.58, 0.28]} pos={[-0.6, 0.79, -2.25]} color="#7E584A" />
      <Box size={[11.4, 0.10, 0.36]} pos={[-0.6, 1.62, -2.25]} color="#685E56" />

      {/* TRUE HOLLOW 5-PANEL WOODEN LITTLE FREE LIBRARY CABINET (books 100% visible inside + pierced glazed frame door swung wide open!) */}
      <group position={[0.48, 0, -1.12]}>
        <Box size={[0.14, 1.12, 0.14]} pos={[0, 0.56, 0]} color="#5A4332" />
        <Box size={[0.38, 0.08, 0.38]} pos={[0, 0.04, 0]} color="#4A382A" />
        {/* Hollow cabinet back, floor, ceiling, left/right side walls & middle shelf */}
        <Box size={[0.74, 0.68, 0.04]} pos={[0, 1.44, -0.19]} color="#5A4231" />
        <Box size={[0.74, 0.04, 0.42]} pos={[0, 1.12, 0]} color="#745842" />
        <Box size={[0.74, 0.04, 0.42]} pos={[0, 1.76, 0]} color="#745842" />
        <Box size={[0.04, 0.64, 0.42]} pos={[-0.35, 1.44, 0]} color="#745842" />
        <Box size={[0.04, 0.64, 0.42]} pos={[0.35, 1.44, 0]} color="#745842" />
        <Box size={[0.66, 0.032, 0.36]} pos={[0, 1.42, -0.01]} color="#6A503C" />

        {/* Pitched shingled gable roof */}
        <Box size={[0.54, 0.07, 0.54]} pos={[-0.20, 1.90, 0.02]} rot={[0, 0, 0.46]} color="#5E4334" />
        <Box size={[0.54, 0.07, 0.54]} pos={[0.20, 1.90, 0.02]} rot={[0, 0, -0.46]} color="#5E4334" />

        {/* Upper-shelf colorful books */}
        {[-0.24, -0.15, -0.06, 0.03].map((bx, bIdx) => (
          <Box
            key={`share-book-top-${bIdx}`}
            size={[0.065, 0.22 + (bIdx % 2) * 0.03, 0.24]}
            pos={[bx, 1.55, 0.01]}
            color={["#4E7292", "#B85C4A", "#5B8468", "#C89B52"][bIdx]}
          />
        ))}
        {/* Lower-shelf paperbacks */}
        {[-0.23, -0.14, -0.05].map((bx, bIdx) => (
          <Box
            key={`share-book-bot-${bIdx}`}
            size={[0.062, 0.20 + (bIdx % 2) * 0.02, 0.23]}
            pos={[bx, 1.24, 0.01]}
            color={["#8E6452", "#527874", "#9A8256"][bIdx]}
          />
        ))}
        {placed ? (
          <group>
            <Box size={[0.07, 0.24, 0.25]} pos={[0.16, 1.56, 0.03]} rot={[0, 0, -0.08]} color="#D49B54" />
            <Box size={[0.13, 0.035, 0.11]} pos={[0.14, 1.16, 0.06]} rot={[0, -0.15, 0]} color="#748FA8" />
            <Box size={[0.10, 0.018, 0.08]} pos={[0.14, 1.185, 0.06]} color="#F5F1E8" />
          </group>
        ) : null}

        {/* Pierced 4-rail wooden glass door hinged on the RIGHT (+0.35) swinging wide open AWAY from Hero's face! */}
        <group position={[0.35, 1.44, 0.21]} rotation={[0, 2.05, 0]}>
          <Box size={[0.68, 0.055, 0.035]} pos={[-0.34, 0.29, 0]} color="#684E3A" />
          <Box size={[0.68, 0.055, 0.035]} pos={[-0.34, -0.29, 0]} color="#684E3A" />
          <Box size={[0.055, 0.54, 0.035]} pos={[-0.028, 0, 0]} color="#684E3A" />
          <Box size={[0.055, 0.54, 0.035]} pos={[-0.652, 0, 0]} color="#684E3A" />
          <Cyl r={0.016} h={0.03} pos={[-0.63, 0, 0.025]} rot={[Math.PI / 2, 0, 0]} color="#C8A668" />
          <mesh position={[-0.34, 0, 0.005]} layers={LAYER_FX}>
            <planeGeometry args={[0.56, 0.52]} />
            <meshBasicMaterial color="#E6D5B8" transparent opacity={0.18} />
          </mesh>
        </group>
      </group>

      <ParkBenchProp pos={[-2.05, 0, -1.62]} rotY={0.08} seed={3995} />

      <group position={[-3.38, 0, -1.96]}>
        <Box size={[0.42, 0.56, 0.24]} pos={[0, 1.32, 0]} color="#536A5E" />
        <Box size={[0.46, 0.06, 0.28]} pos={[0, 1.62, 0.02]} color="#3F5248" />
        <Box size={[0.26, 0.03, 0.04]} pos={[0, 1.46, 0.13]} color="#28342E" />
      </group>

      <VintageBicycleProp pos={[2.22, 0, -1.74]} rotY={-0.18} tiltZ={0.05} frameColor="#7D5E4A" hasCrate={true} />

      <group position={[-2.18, 0, 1.72]}>
        <Box size={[0.44, 3.6, 0.44]} pos={[0, 1.8, 0]} color="#382E2A" />
      </group>
    </group>
  );
};

export const HillsideTerraceOverlookingThousandWarmWindowsSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      <mesh position={[0, 9.5, -24]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#627092" />
      </mesh>
      <mesh position={[0, -0.4, -23.5]} scale={[2.4, 0.55, 1]} layers={LAYER_FX}>
        <circleGeometry args={[12.0, 28]} />
        <meshBasicMaterial color="#E6B684" transparent opacity={0.22} />
      </mesh>

      <UrbanApartmentFacade pos={[-7.2, 0.2, -14.5]} width={9.4} height={7.6} seed={3996} isNight={true} floors={4} cols={4} />
      <UrbanApartmentFacade pos={[0.4, -0.3, -15.6]} width={10.8} height={7.6} seed={3997} isNight={true} floors={4} cols={5} />
      <UrbanApartmentFacade pos={[8.1, 0.1, -14.8]} width={9.6} height={7.6} seed={3998} isNight={true} floors={4} cols={4} />

      {[
        { x: -9.5, h: 4.8, z: -18.5, w: 3.4 },
        { x: -4.8, h: 6.2, z: -19.2, w: 3.8 },
        { x: -0.6, h: 5.6, z: -19.8, w: 4.2 },
        { x: 4.2, h: 6.5, z: -19.0, w: 3.6 },
        { x: 8.8, h: 5.1, z: -18.4, w: 3.5 },
      ].map((tower, tIdx) => (
        <group key={`valley-tower-${tIdx}`} position={[tower.x, tower.h / 2 - 2.2, tower.z]}>
          <Box size={[tower.w, tower.h, 1.8]} pos={[0, 0, 0]} color="#4B5872" />
          {[0, 1, 2, 3].map((rIdx) =>
            [0, 1, 2].map((cIdx) => {
              const lit = (tIdx + rIdx + cIdx) % 2 === 0;
              if (!lit) return null;
              return (
                <mesh
                  key={`tw-${tIdx}-${rIdx}-${cIdx}`}
                  position={[-tower.w * 0.28 + cIdx * (tower.w * 0.28), -tower.h * 0.30 + rIdx * 0.88, 0.92]}
                  layers={LAYER_FX}
                >
                  <planeGeometry args={[0.34, 0.42]} />
                  <meshBasicMaterial color={(rIdx + cIdx) % 3 === 0 ? "#FCE0A2" : "#F0BA72"} />
                </mesh>
              );
            })
          )}
        </group>
      ))}

      <Box size={[13.6, 0.36, 5.4]} pos={[0, -0.18, 0.2]} color="#857F78" />
      {Array.from({ length: 11 }).map((_, idx) => (
        <Box
          key={`terrace-flag-${idx}`}
          size={[0.025, 0.012, 4.8]}
          pos={[-5.0 + idx * 1.0, 0.004, 0.2]}
          color="#6C6762"
          shadow={false}
        />
      ))}

      <group position={[0, 0, -1.48]}>
        <Box size={[13.2, 0.24, 0.32]} pos={[0, 0.12, 0]} color="#6D6760" />
        <Box size={[13.0, 0.07, 0.12]} pos={[0, 1.02, 0]} color="#2E3440" />
        {Array.from({ length: 25 }).map((_, bIdx) => (
          <Cyl key={`baluster-${bIdx}`} r={0.018} h={0.78} pos={[-5.4 + bIdx * 0.45, 0.62, 0]} color="#343B48" />
        ))}
      </group>

      <PainterlyTree pos={[-4.25, 0, -0.85]} seed={3999} mood="dusk" scale={1.18} time={time} />
      <PainterlyTree pos={[4.45, 0, -1.05]} seed={4000} mood="dusk" scale={1.14} time={time} />
      <ParkBenchProp pos={[2.25, 0, -0.62]} rotY={-0.18} seed={4001} />
      <StreetLampProp pos={[-2.95, 0, -1.25]} rotY={0.25} height={4.2} lit={true} />
    </group>
  );
};

export const CranePullbackMorningBusStopBoulevardFinaleSet: React.FC<{ time: number; u?: number }> = ({ time, u = 0.5 }) => {
  const busDepartX = -2.2 + u * 6.4;

  return (
    <group>
      <mesh position={[0, 10.2, -24]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#A2BAD0" />
      </mesh>
      <UrbanApartmentFacade pos={[-6.2, 3.8, -11.6]} width={10.8} height={7.6} seed={4002} isNight={false} floors={4} cols={5} />
      <UrbanApartmentFacade pos={[5.8, 3.8, -11.8]} width={11.0} height={7.6} seed={4003} isNight={false} floors={4} cols={5} />
      <OverheadWires y={5.4} spanX={18.5} zPositions={[-4.6, -8.4, -11.0]} sag={0.40} />

      <PainterlyTree pos={[-5.15, 0, -3.25]} seed={4004} mood="sunny" scale={1.22} time={time} />
      <PainterlyTree pos={[-0.85, 0, -3.65]} seed={4005} mood="sunny" scale={1.14} time={time} />
      <PainterlyTree pos={[3.95, 0, -3.35]} seed={4006} mood="sunny" scale={1.20} time={time} />
      <PainterlyTree pos={[7.65, 0, -8.85]} seed={4007} mood="autumn" scale={1.16} time={time} />

      <Box size={[24.0, 0.28, 6.6]} pos={[0, -0.14, 0.6]} color="#A69886" />
      <Box size={[24.0, 0.22, 7.2]} pos={[0, -0.21, -5.8]} color="#59606C" />
      <Box size={[24.0, 0.18, 0.26]} pos={[0, -0.04, -2.32]} color="#7D766C" />
      {Array.from({ length: 17 }).map((_, idx) => (
        <Box
          key={`boul-seam-${idx}`}
          size={[0.025, 0.012, 6.2]}
          pos={[-7.2 + idx * 0.9, 0.004, 0.6]}
          color="#8A7E6E"
          shadow={false}
        />
      ))}

      <group position={[-2.35, 0, -1.45]}>
        <Cyl r={0.06} h={2.62} pos={[-1.25, 1.31, -0.45]} color="#424D5C" />
        <Cyl r={0.06} h={2.62} pos={[1.25, 1.31, -0.45]} color="#424D5C" />
        <Box size={[2.86, 0.10, 1.32]} pos={[0, 2.64, 0]} rot={[0.08, 0, 0]} color="#53657A" />
        <Box size={[1.56, 0.07, 0.42]} pos={[-0.24, 0.45, -0.18]} color="#7B5F48" />
        <Cyl r={0.05} h={2.85} pos={[1.72, 1.42, 0.18]} color="#3B4656" />
        <Cyl r={0.24} h={0.06} pos={[1.72, 2.56, 0.18]} rot={[Math.PI / 2, 0, 0]} color="#4E6A85" />
      </group>

      {/* Authentic departing morning city transit bus (pierced side windows showing interior seats, raked front windshield + route headsign, hollow torus tires) */}
      <group position={[busDepartX, 0, -4.45]}>
        <Box size={[6.0, 0.16, 2.24]} pos={[0, 0.44, 0]} color="#3C485A" />
        <Box size={[5.92, 0.22, 2.18]} pos={[-0.04, 2.66, 0]} color="#DCE2EA" />
        <Box size={[3.6, 0.16, 1.40]} pos={[-0.35, 2.82, 0]} color="#C8D2DE" />
        <Box size={[5.88, 2.20, 0.10]} pos={[0, 1.54, -1.08]} color="#94A0B0" />
        <Box size={[0.14, 2.22, 2.22]} pos={[-2.94, 1.54, 0]} color="#536882" />
        {[-1.9, -0.9, 0.1, 1.1].map((sx, sIdx) => (
          <Box key={`dep-in-seat-${sIdx}`} size={[0.12, 0.58, 0.72]} pos={[sx, 1.16, -0.32]} rot={[0, 0, 0.10]} color="#4C6480" />
        ))}
        {/* Curb-side lower waist split around wheel arches + livery stripe + upper cant rail + slim mullions */}
        <Box size={[0.56, 0.84, 0.10]} pos={[-2.68, 0.88, 1.08]} color="#5D748E" />
        <Box size={[1.10, 0.34, 0.10]} pos={[-1.85, 1.13, 1.08]} color="#5D748E" />
        <Box size={[2.54, 0.84, 0.10]} pos={[-0.03, 0.88, 1.08]} color="#5D748E" />
        <Box size={[1.10, 0.34, 0.10]} pos={[1.78, 1.13, 1.08]} color="#5D748E" />
        <Box size={[0.64, 0.84, 0.10]} pos={[2.65, 0.88, 1.08]} color="#5D748E" />
        <Box size={[5.76, 0.12, 0.04]} pos={[0, 1.15, 1.13]} color="#D4A662" />
        <Box size={[5.92, 0.28, 0.12]} pos={[-0.02, 2.42, 1.07]} color="#687F99" />
        {[-2.86, -1.82, -0.78, 0.26, 1.30, 2.34, 2.90].map((mx, mIdx) => (
          <Box key={`dep-mull-${mIdx}`} size={[0.09, 1.04, 0.09]} pos={[mx, 1.80, 1.07]} color="#323C4A" />
        ))}
        {[-2.34, -1.30, -0.26, 0.78, 1.82].map((winX, winIdx) => (
          <mesh key={`dep-win-${winIdx}`} position={[winX, 1.80, 1.11]} layers={LAYER_FX}>
            <planeGeometry args={[0.92, 0.92]} />
            <meshBasicMaterial color="#E6F2FC" transparent opacity={0.22} />
          </mesh>
        ))}
        {/* Raked front windshield & LED headsign on +X leading end */}
        <Box size={[0.24, 0.82, 2.22]} pos={[2.92, 0.82, 0]} color="#556B84" />
        <Box size={[0.22, 0.28, 1.76]} pos={[2.84, 2.44, 0]} color="#242B36" />
        <mesh position={[2.96, 2.44, 0]} rotation={[0, Math.PI / 2, 0]} layers={LAYER_FX}>
          <planeGeometry args={[1.46, 0.16]} />
          <meshBasicMaterial color="#FFD27A" />
        </mesh>
        {([-1.85, 1.78] as const).map((wx, wIdx) => (
          <group key={`dep-wheel-${wIdx}`} position={[wx, 0.44, 1.02]}>
            <mesh rotation={[0, 0, Math.PI * 0.08]}>
              <torusGeometry args={[0.45, 0.04, 8, 18, Math.PI * 0.84]} />
              <meshStandardMaterial color="#2D3542" roughness={0.85} />
            </mesh>
            <mesh>
              <torusGeometry args={[0.31, 0.10, 10, 22]} />
              <meshStandardMaterial color="#252A34" roughness={0.92} />
            </mesh>
            <Cyl r={0.21} h={0.22} pos={[0, 0, 0]} rot={[Math.PI / 2, 0, 0]} color="#8C96A4" />
          </group>
        ))}
      </group>

      <StreetLampProp pos={[2.45, 0, -2.05]} rotY={-0.25} height={4.4} lit={false} />
      <ParkBenchProp pos={[3.55, 0, -1.15]} rotY={-0.08} seed={4008} />

      {Array.from({ length: 7 }).map((_, zIdx) => (
        <Box
          key={`fin-zebra-${zIdx}`}
          size={[2.15, 0.014, 0.40]}
          pos={[-5.45, -0.095, -2.85 - zIdx * 0.76]}
          color="#C8C2B6"
          shadow={false}
        />
      ))}

      <group position={[6.15, 0, -1.35]}>
        <Box size={[2.15, 2.38, 1.48]} pos={[0, 1.19, 0]} color="#C2AD90" />
        <Box size={[2.36, 0.14, 1.72]} pos={[0, 2.44, 0.08]} rot={[0.10, 0, 0]} color="#8C5648" />
        <mesh position={[0, 1.42, 0.76]} layers={LAYER_FX}>
          <planeGeometry args={[1.56, 0.94]} />
          <meshBasicMaterial color="#F8DDA4" transparent opacity={0.76} />
        </mesh>
        <Box size={[1.76, 0.08, 0.28]} pos={[0, 0.92, 0.84]} color="#6E543E" />
        <DrinkMugProp pos={[-0.36, 0.96, 0.84]} seed={4021} steam={true} time={time} />
        <DrinkMugProp pos={[0.24, 0.96, 0.84]} seed={4022} steam={true} time={time} />
      </group>

      <group position={[1.05, 0, -1.62]}>
        {[0, 1, 2, 3].map((rIdx) => (
          <Cyl
            key={`bike-rack-loop-${rIdx}`}
            r={0.020}
            h={0.62}
            pos={[rIdx * 0.34, 0.31, 0]}
            color="#485260"
          />
        ))}
        <Box size={[1.28, 0.04, 0.14]} pos={[0.51, 0.02, 0]} color="#39414E" />
      </group>
      <VintageBicycleProp pos={[1.28, 0, -1.46]} rotY={0.14} tiltZ={0.04} frameColor="#5C7A8E" hasFrontBasket={true} />

      <ProceduralNPC lane={[[-15.5, 0, -0.85], [15.5, 0, -0.85]]} speed={0.82} seed={4011} isBlank={false} time={time} />
      <ProceduralNPC lane={[[15.5, 0, -1.65], [-15.5, 0, -1.65]]} speed={0.76} seed={4012} isBlank={false} time={time} />
      <ProceduralNPC lane={[[-15.5, 0, -8.45], [15.5, 0, -8.45]]} speed={0.88} seed={4013} isBlank={false} time={time} />
      <ProceduralNPC lane={[[15.5, 0, -8.95], [-15.5, 0, -8.95]]} speed={0.74} seed={4014} isBlank={false} time={time} />
    </group>
  );
};
