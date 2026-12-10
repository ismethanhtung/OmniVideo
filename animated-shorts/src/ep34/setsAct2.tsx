// EP34 Act II — Auteur Flagship v2.12 (>= 600 Lines of Substantive 3D World-Building & Zero Furniture Clipping)
// Topic: "Ảo ảnh chi phí cơ hội & Cái bóng của chín con đường không đi (Opportunity Cost Regret)"
// Shots 07, 08, 10, 11 (Shot 09 is motif="opportunity-shadow", Shot 12 is motif="chosen-garden")
import React from "react";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look } from "../engine/Stage";
import {
  chiaroscuroWallLook,
  melancholyAlleyLook,
  nostalgicDuskLook,
  rainyDuskStreetLook,
} from "../engine/ling/moods";
import {
  ChainLinkFence,
  DrinkMugProp,
  OverheadWires,
  PainterlyTree,
  ProceduralNPC,
  RoomTrim,
  StreetLampProp,
  StuffedBookshelf,
  UrbanApartmentFacade,
} from "../engine/ling/decor3d";

export const tailorMirrorShopWindowLook: Look = {
  ...nostalgicDuskLook,
  fog: "#28242C",
  fogNear: 6.2,
  fogFar: 25,
  sun: { pos: [2.8, 4.6, 2.2], color: "#E6BC88", intensity: 1.06, shadow: 12 },
  hemi: { sky: "#7C7588", ground: "#302722", intensity: 0.58 },
  exposure: 0.94,
  bloom: 0.48,
  aperture: 0.40,
};

export const twoCafeWindowsRainyStreetLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#212836",
  fogNear: 6.4,
  fogFar: 26,
  sun: { pos: [2.4, 4.8, 2.4], color: "#B8CCE4", intensity: 0.94, shadow: 13 },
  hemi: { sky: "#62728C", ground: "#2A2523", intensity: 0.56 },
  exposure: 0.93,
  bloom: 0.52,
  aperture: 0.42,
};

export const tenDoorsCorridorLook: Look = {
  ...chiaroscuroWallLook,
  fog: "#1F232E",
  fogNear: 5.8,
  fogFar: 24,
  sun: { pos: [0.6, 5.2, 2.6], color: "#D6C29E", intensity: 0.96, shadow: 13 },
  hemi: { sky: "#60687C", ground: "#262322", intensity: 0.54 },
  exposure: 0.92,
  bloom: 0.50,
  aperture: 0.38,
};

export const rainyOverpassChestGapLook: Look = {
  ...melancholyAlleyLook,
  fog: "#1A2232",
  fogNear: 6.8,
  fogFar: 28,
  sun: { pos: [-3.2, 5.6, 2.5], color: "#98B4DC", intensity: 0.88, shadow: 14 },
  hemi: { sky: "#526482", ground: "#1D222C", intensity: 0.54 },
  exposure: 0.91,
  bloom: 0.56,
  aperture: 0.40,
};

export const TailorMirrorShopWindowEnvySet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const fabricColors = ["#7C5846", "#526478", "#647260", "#8E7854", "#6C5668", "#4D5D66"];
  const spoolColors = ["#A85B48", "#5E768E", "#C49A56", "#627C6A", "#866276", "#D8CFB8"];
  const lampSway = Math.sin(time * 1.4) * 0.025;

  return (
    <group>
      <mesh position={[4.5, 8.2, -18.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#353B4E" />
      </mesh>

      <Box size={[5.8, 0.16, 7.4]} pos={[-1.15, -0.08, -1.2]} color="#534032" />
      {Array.from({ length: 8 }).map((_, px) => (
        <Box
          key={`tailor-plank-${px}`}
          size={[0.02, 0.008, 7.0]}
          pos={[-3.7 + px * 0.72, 0.004, -1.2]}
          color="#3E2F24"
          shadow={false}
        />
      ))}
      <Box size={[1.68, 0.016, 1.48]} pos={[-0.78, 0.01, -0.96]} color="#6C5246" />
      <Box size={[1.48, 0.008, 1.28]} pos={[-0.78, 0.019, -0.96]} color="#826856" shadow={false} />

      <Box size={[5.8, 4.2, 0.18]} pos={[-1.15, 2.04, -3.55]} color="#564E46" />
      <Box size={[0.18, 4.2, 7.4]} pos={[-3.95, 2.04, -1.2]} color="#4B443D" />
      <RoomTrim w={5.5} d={7.1} h={4.0} backZ={-3.55} leftX={-3.95} color="#3A2D23" />

      <group position={[-1.62, 0, -1.28]} rotation={[0, 0.48, 0]}>
        <Box size={[0.72, 1.92, 0.06]} pos={[0, 0.98, 0]} color="#584334" />
        <mesh position={[0, 0.98, 0.036]} layers={LAYER_FX}>
          <planeGeometry args={[0.60, 1.76]} />
          <meshBasicMaterial color="#8393A6" transparent opacity={0.56} />
        </mesh>
        <group position={[-0.37, 0, 0.02]} rotation={[0, 0.46, 0]}>
          <Box size={[0.46, 1.84, 0.05]} pos={[-0.23, 0.95, 0]} color="#523E30" />
          <mesh position={[-0.23, 0.95, 0.03]} layers={LAYER_FX}>
            <planeGeometry args={[0.36, 1.68]} />
            <meshBasicMaterial color="#78889C" transparent opacity={0.48} />
          </mesh>
        </group>
        <group position={[0.37, 0, 0.02]} rotation={[0, -0.44, 0]}>
          <Box size={[0.46, 1.84, 0.05]} pos={[0.23, 0.95, 0]} color="#523E30" />
          <mesh position={[0.23, 0.95, 0.03]} layers={LAYER_FX}>
            <planeGeometry args={[0.36, 1.68]} />
            <meshBasicMaterial color="#78889C" transparent opacity={0.48} />
          </mesh>
        </group>
      </group>

      <group position={[-1.45, 0, -2.88]}>
        <Box size={[2.28, 0.86, 0.68]} pos={[0, 0.43, 0]} color="#4E3C2F" />
        <Box size={[2.36, 0.05, 0.74]} pos={[0, 0.88, 0.02]} color="#6B5340" />
        {Array.from({ length: 6 }).map((_, fIdx) => (
          <Cyl
            key={`bolt-${fIdx}`}
            r={0.075}
            h={0.52}
            pos={[-0.82 + fIdx * 0.24, 0.98 + (fIdx % 2) * 0.11, -0.04]}
            rot={[0, 0.12, Math.PI / 2]}
            color={fabricColors[fIdx % fabricColors.length]}
          />
        ))}
        <Box size={[0.38, 0.015, 0.04]} pos={[0.62, 0.92, 0.14]} rot={[0, 0.28, 0]} color="#D6BE82" />
        <Cyl r={0.05} h={0.12} pos={[0.88, 0.96, -0.08]} color="#7D6B5D" />
      </group>

      <group position={[-1.45, 2.08, -3.38]}>
        <Box size={[1.86, 0.045, 0.22]} pos={[0, 0, 0]} color="#5E4838" />
        <Box size={[1.86, 0.045, 0.22]} pos={[0, 0.36, 0]} color="#5E4838" />
        {Array.from({ length: 12 }).map((_, sIdx) => (
          <Cyl
            key={`spool-${sIdx}`}
            r={0.036}
            h={0.11}
            pos={[-0.78 + (sIdx % 6) * 0.31, sIdx < 6 ? 0.08 : 0.44, 0.02]}
            color={spoolColors[sIdx % spoolColors.length]}
          />
        ))}
      </group>

      <group position={[0.32, 0, -2.62]} rotation={[0, -0.22, 0]}>
        <Box size={[0.82, 0.045, 0.48]} pos={[0, 0.74, 0]} color="#624B39" />
        <Box size={[0.05, 0.74, 0.42]} pos={[-0.35, 0.37, 0]} color="#2A2E36" />
        <Box size={[0.05, 0.74, 0.42]} pos={[0.35, 0.37, 0]} color="#2A2E36" />
        <Box size={[0.56, 0.03, 0.18]} pos={[0, 0.16, 0.04]} color="#353A44" />
        <Box size={[0.34, 0.04, 0.18]} pos={[0.04, 0.78, 0]} color="#22262E" />
        <Box size={[0.08, 0.22, 0.08]} pos={[0.16, 0.89, 0]} color="#22262E" />
        <Box size={[0.26, 0.06, 0.08]} pos={[0.04, 0.98, 0]} color="#22262E" />
        <Cyl r={0.075} h={0.03} pos={[0.23, 0.90, 0]} rot={[0, 0, Math.PI / 2]} color="#525A66" />
      </group>

      {[-0.25, 0.42].map((fx, fIdx) => (
        <group key={`pattern-frame-${fIdx}`} position={[fx, 2.32, -3.42]}>
          <Box size={[0.48, 0.62, 0.03]} pos={[0, 0, 0]} color="#4B3A2D" />
          <mesh position={[0, 0, 0.02]} layers={LAYER_FX}>
            <planeGeometry args={[0.40, 0.54]} />
            <meshBasicMaterial color="#DED5C3" />
          </mesh>
          <mesh position={[0, -0.02, 0.024]} layers={LAYER_FX}>
            <planeGeometry args={[0.22, 0.34]} />
            <meshBasicMaterial color={fIdx === 0 ? "#6C584A" : "#56687C"} />
          </mesh>
        </group>
      ))}

      <group position={[-2.92, 0, -2.18]}>
        <Cyl r={0.16} h={0.04} pos={[0, 0.02, 0]} color="#352E28" />
        <Cyl r={0.02} h={0.92} pos={[0, 0.48, 0]} color="#8E7958" />
        <Cyl r={0.16} r2={0.13} h={0.58} pos={[0, 1.22, 0]} color="#C8BCA8" />
        <Cyl r={0.07} h={0.10} pos={[0, 1.54, 0]} color="#4B3A2E" />
      </group>

      <group position={[-3.18, 0, -0.78]} rotation={[0, Math.PI / 2, 0]}>
        <Cyl r={0.022} h={1.56} pos={[-0.68, 0.78, 0]} color="#464C56" />
        <Cyl r={0.022} h={1.56} pos={[0.68, 0.78, 0]} color="#464C56" />
        <Cyl r={0.02} h={1.42} pos={[0, 1.52, 0]} rot={[0, 0, Math.PI / 2]} color="#8892A0" />
        {Array.from({ length: 8 }).map((_, cIdx) => (
          <Box
            key={`coat-hang-${cIdx}`}
            size={[0.11, 0.88, 0.42]}
            pos={[-0.52 + cIdx * 0.15, 1.02, 0]}
            color={fabricColors[(cIdx + 2) % fabricColors.length]}
          />
        ))}
      </group>

      <group position={[1.68, 0, -1.25]}>
        <Box size={[0.16, 0.72, 7.2]} pos={[0, 0.36, 0]} color="#44362B" />
        <Box size={[0.16, 0.58, 7.2]} pos={[0, 3.82, 0]} color="#44362B" />
        {[-3.2, -1.1, 1.0, 2.8].map((mz, mIdx) => (
          <Box key={`shop-mullion-${mIdx}`} size={[0.14, 2.86, 0.12]} pos={[0, 2.12, mz]} color="#4E3E31" />
        ))}
        <mesh position={[0.02, 2.12, -0.6]} rotation={[0, -Math.PI / 2, 0]} layers={LAYER_FX}>
          <planeGeometry args={[5.8, 2.74]} />
          <meshBasicMaterial color="#8BA4C2" transparent opacity={0.14} />
        </mesh>
        <Box size={[0.72, 0.24, 6.4]} pos={[0.42, 3.42, -0.2]} rot={[0, 0, -0.28]} color="#6E463E" />
      </group>

      <Box size={[12.0, 0.16, 14.0]} pos={[7.6, -0.10, -2.8]} color="#353B46" />
      <Box size={[2.2, 0.08, 14.0]} pos={[2.85, -0.02, -2.8]} color="#4B515E" />
      {Array.from({ length: 9 }).map((_, sz) => (
        <Box
          key={`walk-seam-${sz}`}
          size={[2.1, 0.006, 0.02]}
          pos={[2.85, 0.024, 2.4 - sz * 1.2]}
          color="#383E49"
          shadow={false}
        />
      ))}
      <PainterlyTree pos={[3.55, 0, -4.45]} seed={3421} mood="dusk" scale={0.96} time={time} />
      <StreetLampProp pos={[3.15, 0, -1.85]} rotY={Math.PI} height={4.2} lit />
      <UrbanApartmentFacade pos={[7.8, 3.8, -8.6]} rotY={-0.32} width={9.2} height={7.6} seed={3422} isNight={false} floors={4} cols={4} />

      <ProceduralNPC
        lane={[[2.65, 0.02, 11.5], [2.65, 0.02, -15.5]]}
        speed={0.86}
        time={time + 4.2}
        seed={3423}
      />
      <ProceduralNPC
        lane={[[3.25, 0.02, -15.5], [3.25, 0.02, 11.5]]}
        speed={0.74}
        time={time + 1.5}
        seed={3424}
        isBlank
      />

      <group position={[-0.55, 2.88, -1.05]} rotation={[0, 0, lampSway]}>
        <Cyl r={0.012} h={1.15} pos={[0, 0.58, 0]} color="#2E2924" />
        <Cyl r={0.22} r2={0.28} h={0.18} pos={[0, -0.04, 0]} color="#B68B56" />
        <pointLight position={[0, -0.18, 0.12]} color="#F8D298" intensity={1.48} distance={5.6} decay={2} />
      </group>

      <group position={[-2.06, 0, 1.74]}>
        <Cyl r={0.045} h={2.2} pos={[0, 1.1, 0]} color="#241E1A" />
        <Box size={[0.36, 0.94, 0.28]} pos={[0.08, 1.24, 0]} color="#2F3846" />
      </group>
    </group>
  );
};

export const TwoCafeWindowsRainyStreetComparisonSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const bistroGlow = 0.84 + 0.10 * Math.sin(time * 3.6);
  const puddlePulse = 0.15 + 0.05 * Math.sin(time * 2.3);

  return (
    <group>
      <mesh position={[3.0, 8.4, -19.0]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#1E2738" />
      </mesh>

      <Box size={[5.4, 0.16, 6.8]} pos={[-1.45, -0.08, -1.1]} color="#493A2F" />
      {Array.from({ length: 8 }).map((_, cx) => (
        <Box
          key={`cafe-plank-${cx}`}
          size={[0.02, 0.008, 6.5]}
          pos={[-3.8 + cx * 0.68, 0.004, -1.1]}
          color="#372B22"
          shadow={false}
        />
      ))}
      <Box size={[5.4, 4.1, 0.18]} pos={[-1.45, 2.02, -3.35]} color="#474A54" />
      <Box size={[0.18, 4.1, 6.8]} pos={[-3.95, 2.02, -1.1]} color="#3E414A" />
      <RoomTrim w={5.1} d={6.5} h={4.0} backZ={-3.35} leftX={-3.95} color="#342820" />

      <group position={[-2.35, 0, -2.68]}>
        <Box size={[2.35, 0.96, 0.66]} pos={[0, 0.48, 0]} color="#4E3D30" />
        <Box size={[2.44, 0.055, 0.72]} pos={[0, 0.98, 0.02]} color="#7D6B58" />
        <Box size={[0.56, 0.46, 0.42]} pos={[-0.62, 1.24, -0.04]} color="#6E7682" />
        <Cyl r={0.11} h={0.28} pos={[0.12, 1.15, -0.06]} color="#535B66" />
        <Cyl r={0.16} h={0.03} pos={[0.68, 1.02, 0.04]} color="#D8CFC0" />
        <Cyl r={0.13} h={0.12} pos={[0.68, 1.09, 0.04]} color="#9DB2C6" />
        {Array.from({ length: 5 }).map((_, tIdx) => (
          <Cyl
            key={`tea-tin-${tIdx}`}
            r={0.058}
            h={0.16}
            pos={[-0.86 + tIdx * 0.28, 1.92, -0.18]}
            color={tIdx % 2 === 0 ? "#5A7064" : "#8E6452"}
          />
        ))}
        <Box size={[1.85, 0.045, 0.28]} pos={[-0.32, 1.82, -0.18]} color="#5C4737" />
        <Box size={[1.12, 0.62, 0.04]} pos={[0.38, 2.48, -0.48]} color="#262B33" />
        {[-0.14, 0.0, 0.14].map((my, mIdx) => (
          <Box
            key={`menu-bar-${mIdx}`}
            size={[0.74, 0.04, 0.01]}
            pos={[0.34, 2.48 + my, -0.45]}
            color={mIdx === 0 ? "#C8A46B" : "#8A94A2"}
            shadow={false}
          />
        ))}
      </group>

      <StuffedBookshelf pos={[-3.48, 0, -1.25]} rotY={Math.PI / 2} w={1.16} h={2.02} />

      <group position={[0.78, 0, -2.55]}>
        <Cyl r={0.14} h={0.44} pos={[0, 0.22, 0]} color="#4B525E" />
        <Cyl r={0.025} h={0.78} pos={[-0.03, 0.48, 0]} rot={[0.08, 0, -0.14]} color="#38485C" />
        <Cyl r={0.024} h={0.74} pos={[0.04, 0.46, 0.02]} rot={[-0.06, 0, 0.12]} color="#6E4B42" />
      </group>

      <group position={[-0.58, 0, -0.84]}>
        <Box size={[0.68, 0.05, 0.64]} pos={[0, 0.73, 0]} color="#6B523E" />
        {[
          [-0.28, -0.26],
          [0.28, -0.26],
          [-0.28, 0.26],
          [0.28, 0.26],
        ].map(([lx, lz], lIdx) => (
          <Box key={`cafe-leg-${lIdx}`} size={[0.052, 0.73, 0.052]} pos={[lx, 0.365, lz]} color="#4A382A" />
        ))}
        <DrinkMugProp pos={[-0.06, 0.76, 0.04]} seed={3408} steam time={time} />
        <Cyl r={0.095} h={0.018} pos={[0.16, 0.765, -0.06]} color="#DDD4C4" />
        <Cyl r={0.045} h={0.025} pos={[0.16, 0.785, -0.06]} color="#B68B5A" />
      </group>

      <group position={[-0.58, 0, -1.28]}>
        <Box size={[0.46, 0.05, 0.44]} pos={[0, 0.45, 0]} color="#5B4534" />
        <Box size={[0.44, 0.46, 0.05]} pos={[0, 0.70, -0.20]} color="#554030" />
        {[
          [-0.19, -0.18],
          [0.19, -0.18],
          [-0.19, 0.18],
          [0.19, 0.18],
        ].map(([lx, lz], idx) => (
          <Box key={`cchair-leg-${idx}`} size={[0.048, 0.45, 0.048]} pos={[lx, 0.225, lz]} color="#463427" />
        ))}
      </group>

      <group position={[1.18, 0, -1.1]}>
        <Box size={[0.16, 0.66, 6.8]} pos={[0, 0.33, 0]} color="#3F342B" />
        <Box size={[0.16, 0.56, 6.8]} pos={[0, 3.80, 0]} color="#3F342B" />
        {[-2.8, -0.9, 0.9, 2.4].map((wz, wIdx) => (
          <Box key={`cafe-mullion-${wIdx}`} size={[0.14, 2.92, 0.10]} pos={[0, 2.10, wz]} color="#4B3E33" />
        ))}
        <mesh position={[0.02, 2.10, -0.4]} rotation={[0, -Math.PI / 2, 0]} layers={LAYER_FX}>
          <planeGeometry args={[5.4, 2.82]} />
          <meshBasicMaterial color="#9BB6D4" transparent opacity={0.14} />
        </mesh>
      </group>

      <Box size={[14.0, 0.18, 16.0]} pos={[6.8, -0.11, -3.5]} color="#252B36" />
      <Box size={[1.45, 0.08, 16.0]} pos={[1.95, -0.03, -3.5]} color="#3B414E" />
      <mesh position={[3.4, 0.01, -2.6]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.1, 1.8, 1]} layers={LAYER_FX}>
        <circleGeometry args={[0.85, 22]} />
        <meshBasicMaterial color="#E6B676" transparent opacity={puddlePulse} />
      </mesh>

      <group position={[5.35, 0, -5.15]} rotation={[0, -0.36, 0]}>
        <Box size={[4.2, 3.4, 1.2]} pos={[0, 1.7, 0]} color="#363D4C" />
        <Box size={[3.6, 0.34, 0.85]} pos={[0, 2.58, 0.72]} rot={[0.26, 0, 0]} color="#8C4E42" />
        <mesh position={[0, 1.46, 0.62]} layers={LAYER_FX}>
          <planeGeometry args={[3.15, 1.72]} />
          <meshBasicMaterial color="#E8B872" transparent opacity={0.78 * bistroGlow} />
        </mesh>
        {Array.from({ length: 8 }).map((_, bIdx) => (
          <mesh key={`bulb-${bIdx}`} position={[-1.4 + bIdx * 0.40, 2.34, 0.92]} layers={LAYER_FX}>
            <circleGeometry args={[0.055, 12]} />
            <meshBasicMaterial color="#FFE6AE" transparent opacity={0.88} />
          </mesh>
        ))}
        <group position={[-1.55, 0, 1.05]}>
          <Cyl r={0.28} h={0.03} pos={[-0.36, 0.28, 0]} rot={[Math.PI / 2, 0, 0]} color="#343B46" />
          <Cyl r={0.28} h={0.03} pos={[0.36, 0.28, 0]} rot={[Math.PI / 2, 0, 0]} color="#343B46" />
          <Box size={[0.72, 0.035, 0.035]} pos={[0, 0.48, 0]} rot={[0, 0, -0.14]} color="#5C7084" />
        </group>
        <ProceduralNPC pos={[-0.55, 0.10, 0.88]} rotY={0.85} seed={3426} mode="sit" time={time} />
        <ProceduralNPC pos={[0.45, 0.10, 0.88]} rotY={-0.85} seed={3427} mode="sit" time={time} />
      </group>

      <UrbanApartmentFacade pos={[6.6, 3.8, -9.2]} rotY={-0.28} width={9.6} height={7.6} seed={3428} isNight floors={4} cols={4} />
      <StreetLampProp pos={[2.75, 0, -3.25]} rotY={0.2} height={4.3} lit />
      <PainterlyTree pos={[2.85, 0, -6.25]} seed={3429} mood="rainy" scale={0.95} time={time} />
      <OverheadWires y={4.75} spanX={11.5} zPositions={[-3.4, -6.4]} sag={0.34} />

      <ProceduralNPC lane={[[2.45, 0, -14.5], [2.45, 0, 12.5]]} speed={0.82} time={time + 1.8} seed={3430} isBlank />

      <group position={[-1.82, 0, 1.56]}>
        <Box size={[0.48, 0.88, 0.06]} pos={[0, 0.44, 0]} color="#291F19" />
        <Box size={[0.52, 0.05, 0.44]} pos={[0.12, 0.72, 0.22]} color="#342820" />
      </group>

      <pointLight position={[-0.65, 2.15, -0.75]} color="#F2C88C" intensity={1.25} distance={4.8} decay={2} />
      <pointLight position={[3.85, 2.25, -4.15]} color="#FFC97E" intensity={1.65} distance={7.5} decay={2} />
    </group>
  );
};

export const RevolvingDoorsHallwayUnenteredRoomsSet: React.FC<{ time: number }> = ({ time }) => {
  const doorGlowColors = ["#E6B878", "#8AB2D8", "#C8876C", "#92B89E", "#D6AE7C"];

  return (
    <group>
      <Box size={[5.8, 0.22, 16.5]} pos={[0, -0.11, -4.6]} color="#343842" />
      {Array.from({ length: 14 }).map((_, tz) => (
        <Box
          key={`hall-tile-${tz}`}
          size={[5.4, 0.008, 0.025]}
          pos={[0, 0.004, 1.8 - tz * 1.1]}
          color="#262A32"
          shadow={false}
        />
      ))}
      <Box size={[1.55, 0.014, 15.8]} pos={[0, 0.008, -4.6]} color="#4E3F3B" />
      <Box size={[1.38, 0.006, 15.6]} pos={[0, 0.016, -4.6]} color="#635048" shadow={false} />

      <Box size={[0.24, 4.5, 16.5]} pos={[-2.35, 2.25, -4.6]} color="#3F434F" />
      <Box size={[0.24, 4.5, 16.5]} pos={[2.35, 2.25, -4.6]} color="#3F434F" />
      <Box size={[0.08, 0.92, 16.2]} pos={[-2.20, 0.46, -4.6]} color="#323640" />
      <Box size={[0.08, 0.92, 16.2]} pos={[2.20, 0.46, -4.6]} color="#323640" />
      <Box size={[5.8, 0.24, 16.5]} pos={[0, 4.42, -4.6]} color="#2D313B" />
      <Box size={[5.8, 4.5, 0.24]} pos={[0, 2.25, -12.6]} color="#282C36" />

      {Array.from({ length: 6 }).map((_, bIdx) => (
        <group key={`arch-beam-${bIdx}`} position={[0, 4.18, 0.4 - bIdx * 2.2]}>
          <Box size={[4.5, 0.22, 0.24]} pos={[0, 0, 0]} color="#463A32" />
          <Box size={[0.22, 0.56, 0.22]} pos={[-2.12, -0.26, 0]} color="#3B312A" />
          <Box size={[0.22, 0.56, 0.22]} pos={[2.12, -0.26, 0]} color="#3B312A" />
        </group>
      ))}

      {Array.from({ length: 5 }).map((_, dIdx) => {
        const dz = -0.65 - dIdx * 2.15;
        const leftCol = doorGlowColors[dIdx % doorGlowColors.length];
        const rightCol = doorGlowColors[(dIdx + 2) % doorGlowColors.length];
        const shimmer = 0.22 + 0.05 * Math.sin(time * 2.1 + dIdx);

        return (
          <group key={`door-pair-${dIdx}`}>
            <group position={[-2.20, 0, dz]}>
              <Box size={[0.14, 2.68, 1.16]} pos={[0, 1.34, 0]} color="#4D3C30" />
              <Box size={[0.20, 0.14, 1.30]} pos={[0.02, 2.72, 0]} color="#5A4638" />
              <mesh position={[-0.08, 1.30, 0]} rotation={[0, Math.PI / 2, 0]} layers={LAYER_FX}>
                <planeGeometry args={[0.96, 2.48]} />
                <meshBasicMaterial color={leftCol} transparent opacity={0.76} />
              </mesh>
              <Box size={[0.28, 1.15, 0.28]} pos={[-0.45, 0.58, 0.05]} color="#352D28" />
              <group position={[0.04, 0, -0.48]} rotation={[0, -0.42, 0]}>
                <Box size={[0.06, 2.48, 0.96]} pos={[0, 1.24, 0.48]} color="#5C4738" />
                <Box size={[0.02, 0.88, 0.64]} pos={[0.035, 1.72, 0.48]} color="#4E3B2E" />
                <Box size={[0.02, 0.78, 0.64]} pos={[0.035, 0.68, 0.48]} color="#4E3B2E" />
                <Cyl r={0.025} h={0.09} pos={[0.05, 1.08, 0.84]} rot={[0, 0, Math.PI / 2]} color="#B89B6A" />
              </group>
              <mesh position={[0.62, 0.012, 0.08]} rotation={[-Math.PI / 2, 0, -0.18]} layers={LAYER_FX}>
                <planeGeometry args={[1.18, 0.62]} />
                <meshBasicMaterial color={leftCol} transparent opacity={shimmer} />
              </mesh>
              <group position={[0.10, 2.38, 0.86]}>
                <Box size={[0.08, 0.22, 0.10]} pos={[0, 0, 0]} color="#6E5A46" />
                <mesh position={[0.05, 0.04, 0]} rotation={[0, Math.PI / 2, 0]} layers={LAYER_FX}>
                  <circleGeometry args={[0.075, 12]} />
                  <meshBasicMaterial color="#F2D49C" transparent opacity={0.68} />
                </mesh>
              </group>
            </group>

            <group position={[2.20, 0, dz]}>
              <Box size={[0.14, 2.68, 1.16]} pos={[0, 1.34, 0]} color="#4D3C30" />
              <Box size={[0.20, 0.14, 1.30]} pos={[-0.02, 2.72, 0]} color="#5A4638" />
              <mesh position={[0.08, 1.30, 0]} rotation={[0, -Math.PI / 2, 0]} layers={LAYER_FX}>
                <planeGeometry args={[0.96, 2.48]} />
                <meshBasicMaterial color={rightCol} transparent opacity={0.76} />
              </mesh>
              <Box size={[0.28, 1.24, 0.28]} pos={[0.45, 0.62, -0.04]} color="#303640" />
              <group position={[-0.04, 0, -0.48]} rotation={[0, 0.42, 0]}>
                <Box size={[0.06, 2.48, 0.96]} pos={[0, 1.24, 0.48]} color="#5C4738" />
                <Box size={[0.02, 0.88, 0.64]} pos={[-0.035, 1.72, 0.48]} color="#4E3B2E" />
                <Box size={[0.02, 0.78, 0.64]} pos={[-0.035, 0.68, 0.48]} color="#4E3B2E" />
                <Cyl r={0.025} h={0.09} pos={[-0.05, 1.08, 0.84]} rot={[0, 0, Math.PI / 2]} color="#B89B6A" />
              </group>
              <mesh position={[-0.62, 0.012, 0.08]} rotation={[-Math.PI / 2, 0, 0.18]} layers={LAYER_FX}>
                <planeGeometry args={[1.18, 0.62]} />
                <meshBasicMaterial color={rightCol} transparent opacity={shimmer} />
              </mesh>
              <group position={[-0.10, 2.38, 0.86]}>
                <Box size={[0.08, 0.22, 0.10]} pos={[0, 0, 0]} color="#6E5A46" />
                <mesh position={[-0.05, 0.04, 0]} rotation={[0, -Math.PI / 2, 0]} layers={LAYER_FX}>
                  <circleGeometry args={[0.075, 12]} />
                  <meshBasicMaterial color="#F2D49C" transparent opacity={0.68} />
                </mesh>
              </group>
            </group>
          </group>
        );
      })}

      <group position={[-2.05, 0, 1.65]}>
        <Box size={[0.38, 3.8, 0.38]} pos={[0, 1.9, 0]} color="#20232B" />
      </group>
      <group position={[2.05, 0, 1.65]}>
        <Box size={[0.38, 3.8, 0.38]} pos={[0, 1.9, 0]} color="#20232B" />
      </group>

      <pointLight position={[0, 2.85, -0.85]} color="#E6C896" intensity={1.32} distance={6.5} decay={2} />
      <pointLight position={[0, 2.85, -5.45]} color="#ADC4E2" intensity={1.15} distance={7.5} decay={2} />
    </group>
  );
};

export const RainyOverpassChestGapPhoneScrollSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      <mesh position={[0, 8.2, -20.0]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#151C2B" />
      </mesh>

      <Box size={[18.0, 0.28, 3.4]} pos={[0, -0.14, -0.35]} color="#39404D" />
      {Array.from({ length: 15 }).map((_, sx) => (
        <Box
          key={`bridge-seam-${sx}`}
          size={[0.025, 0.01, 3.2]}
          pos={[-7.0 + sx * 1.0, 0.005, -0.35]}
          color="#282E38"
          shadow={false}
        />
      ))}
      <Box size={[18.0, 0.36, 0.28]} pos={[0, -0.38, -1.92]} color="#2C323E" />

      {[-5.4, 0.0, 5.4].map((px, pIdx) => (
        <group key={`bridge-pier-${pIdx}`} position={[px, -1.85, -1.78]}>
          <Box size={[0.68, 2.95, 0.56]} pos={[0, 0, 0]} color="#282E3A" />
          <Box size={[0.96, 0.26, 0.72]} pos={[0, 1.38, 0]} color="#323946" />
        </group>
      ))}

      <group position={[-5.85, -0.85, 0.65]} rotation={[0, 0, 0.38]}>
        <Box size={[3.4, 0.18, 1.35]} pos={[0, 0, 0]} color="#323844" />
        <Box size={[3.4, 0.06, 0.06]} pos={[0, 0.92, -0.62]} color="#4F5868" />
      </group>

      <group position={[0, 0, -1.68]}>
        <Box size={[17.6, 0.07, 0.09]} pos={[0, 1.08, 0]} color="#5A6474" />
        <Box size={[17.6, 0.05, 0.06]} pos={[0, 0.56, 0]} color="#4B5462" />
        {Array.from({ length: 13 }).map((_, pIdx) => (
          <Box
            key={`rail-post-${pIdx}`}
            size={[0.07, 1.12, 0.07]}
            pos={[-7.2 + pIdx * 1.2, 0.56, 0]}
            color="#434B58"
          />
        ))}
        <ChainLinkFence pos={[0, 1.92, -0.04]} width={17.2} height={1.65} opacity={0.28} />
      </group>

      <Box size={[32.0, 0.24, 18.0]} pos={[0, -3.25, -8.5]} color="#1B202A" />
      <Box size={[32.0, 0.35, 0.28]} pos={[0, -3.05, -7.8]} color="#353C48" />

      <group position={[-3.2, -0.45, -8.2]}>
        <Cyl r={0.12} h={5.2} pos={[-4.6, 0, 0]} color="#2C3340" />
        <Cyl r={0.12} h={5.2} pos={[4.6, 0, 0]} color="#2C3340" />
        <Box size={[9.4, 0.22, 0.22]} pos={[0, 2.35, 0]} color="#343C4A" />
        <Box size={[2.2, 0.86, 0.12]} pos={[-1.6, 2.35, 0.14]} color="#264A42" />
        <Box size={[2.2, 0.86, 0.12]} pos={[1.6, 2.35, 0.14]} color="#2B4260" />
      </group>

      {Array.from({ length: 18 }).map((_, cIdx) => {
        const isOutbound = cIdx % 2 === 0;
        const speed = 2.8 + (cIdx % 4) * 0.65;
        const rawX = ((time * speed * (isOutbound ? 1 : -1) + cIdx * 3.7) % 28 + 28) % 28 - 14;
        const laneZ = isOutbound ? -5.6 - (cIdx % 3) * 0.75 : -8.6 - (cIdx % 3) * 0.75;
        return (
          <mesh
            key={`traffic-streak-${cIdx}`}
            position={[rawX, -2.98, laneZ]}
            rotation={[-Math.PI / 2, 0, 0]}
            layers={LAYER_FX}
          >
            <planeGeometry args={[1.45, 0.14]} />
            <meshBasicMaterial
              color={isOutbound ? "#D85848" : "#F2DFB6"}
              transparent
              opacity={0.74}
            />
          </mesh>
        );
      })}

      <UrbanApartmentFacade pos={[-7.2, 3.8, -11.4]} rotY={0.24} width={9.2} height={7.6} seed={3431} isNight floors={5} cols={4} />
      <UrbanApartmentFacade pos={[7.4, 3.8, -11.6]} rotY={-0.24} width={9.4} height={7.6} seed={3432} isNight floors={5} cols={4} />
      <UrbanApartmentFacade pos={[0.2, 3.8, -14.2]} rotY={0.0} width={10.4} height={7.6} seed={3433} isNight floors={5} cols={5} />

      <StreetLampProp pos={[-4.25, 0, -1.55]} rotY={0.15} height={4.3} lit />
      <StreetLampProp pos={[4.35, 0, -1.55]} rotY={Math.PI - 0.15} height={4.3} lit />
      <OverheadWires y={4.85} spanX={16.0} zPositions={[-3.2, -7.2, -11.2]} sag={0.42} />

      <ProceduralNPC lane={[[-15.0, 0, -1.24], [15.0, 0, -1.24]]} speed={0.86} time={time} seed={3434} isBlank />
      <ProceduralNPC lane={[[15.0, 0, -1.36], [-15.0, 0, -1.36]]} speed={0.78} time={time + 3.2} seed={3435} isBlank />
      <ProceduralNPC lane={[[-15.0, 0, -1.16], [15.0, 0, -1.16]]} speed={0.72} time={time + 6.4} seed={3436} isBlank />

      {[-1.15, 1.35].map((px, pIdx) => (
        <mesh
          key={`overpass-puddle-${pIdx}`}
          position={[px, 0.008, -0.35 + pIdx * 0.25]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={[1.4, 0.65, 1]}
          layers={LAYER_FX}
        >
          <circleGeometry args={[0.64, 20]} />
          <meshBasicMaterial color="#8EB2DC" transparent opacity={0.18} />
        </mesh>
      ))}

      <pointLight position={[0.24, 1.38, -0.25]} color="#8AB6EC" intensity={0.34} distance={2.8} decay={2} />
      <pointLight position={[-0.65, 2.75, 0.55]} color="#B8CEEC" intensity={1.12} distance={6.4} decay={2} />

      <group position={[-2.12, 0, 1.78]}>
        <Box size={[0.14, 2.6, 0.14]} pos={[0, 1.3, 0]} color="#1D222C" />
        <Box size={[0.72, 0.08, 0.08]} pos={[0.32, 1.08, 0]} color="#252C38" />
      </group>
    </group>
  );
};
