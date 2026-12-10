// EP37 Act I — Auteur Flagship v2.12 (>= 600 Lines of Substantive 3D World-Building, Zero Table Clipping)
// Topic: "Tại sao ta ngưỡng mộ sự tự do của người lạ, nhưng lại ngầm phán xét khi người thân bước ra khỏi khuôn mẫu?"
// Shots 01, 02, 04, 05, 06 (Shot 03 is <PsychologyConceptPlate motif="distant-bird-cage" />)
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
  DetailedCityWindow,
  DrinkMugProp,
  RoomTrim,
  StuffedBookshelf,
  WallACUnit,
} from "../engine/ling/decor3d";

export const lateNightDocumentarySofaLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#20293B",
  fogNear: 6.0,
  fogFar: 25,
  sun: { pos: [-2.8, 4.4, 2.6], color: "#B8CEF0", intensity: 1.04, shadow: 12 },
  hemi: { sky: "#647AA6", ground: "#3A333C", intensity: 0.68 },
  exposure: 0.95,
  bloom: 0.50,
  aperture: 0.40,
};

export const sundayFamilyDinnerSilenceLook: Look = {
  ...nostalgicDuskLook,
  fog: "#2D2624",
  fogNear: 5.8,
  fogFar: 24,
  sun: { pos: [2.2, 4.6, 2.8], color: "#F0C488", intensity: 1.22, shadow: 12 },
  hemi: { sky: "#948276", ground: "#362C28", intensity: 0.64 },
  exposure: 0.95,
  bloom: 0.48,
  aperture: 0.42,
};

export const corporateResignationRowLook: Look = {
  ...mutedOfficeLook,
  fog: "#252E3C",
  fogNear: 6.2,
  fogFar: 26,
  sun: { pos: [1.6, 5.2, 3.2], color: "#DCE4EE", intensity: 1.16, shadow: 14 },
  hemi: { sky: "#8D9BAE", ground: "#39414E", intensity: 0.64 },
  exposure: 0.93,
  bloom: 0.38,
  aperture: 0.42,
};

export const rainyKitchenTeaWorryLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#242B38",
  fogNear: 5.5,
  fogFar: 22,
  sun: { pos: [-2.2, 4.4, 2.5], color: "#E6BC84", intensity: 1.12, shadow: 12 },
  hemi: { sky: "#5C6E8A", ground: "#2F2A28", intensity: 0.62 },
  exposure: 0.95,
  bloom: 0.52,
  aperture: 0.42,
};

export const ancestralPortraitCorridorLook: Look = {
  ...melancholyAlleyLook,
  fog: "#2B2623",
  fogNear: 5.6,
  fogFar: 24,
  sun: { pos: [2.8, 4.8, -2.4], color: "#F5CE94", intensity: 1.38, shadow: 13 },
  hemi: { sky: "#A89480", ground: "#382E28", intensity: 0.64 },
  exposure: 0.95,
  bloom: 0.50,
  aperture: 0.38,
};

const OpenFourLegChair: React.FC<{
  pos: [number, number, number];
  rotY?: number;
  wood?: string;
  legColor?: string;
}> = ({ pos, rotY = 0, wood = "#5E4634", legColor = "#473426" }) => (
  <group position={pos} rotation={[0, rotY, 0]}>
    <Box size={[0.45, 0.045, 0.44]} pos={[0, 0.45, 0]} color={wood} />
    <Box size={[0.048, 0.45, 0.048]} pos={[-0.18, 0.225, -0.18]} color={legColor} />
    <Box size={[0.048, 0.45, 0.048]} pos={[0.18, 0.225, -0.18]} color={legColor} />
    <Box size={[0.048, 0.45, 0.048]} pos={[-0.18, 0.225, 0.18]} color={legColor} />
    <Box size={[0.048, 0.45, 0.048]} pos={[0.18, 0.225, 0.18]} color={legColor} />
    <Box size={[0.045, 0.44, 0.045]} pos={[-0.18, 0.67, -0.19]} color={legColor} />
    <Box size={[0.045, 0.44, 0.045]} pos={[0.18, 0.67, -0.19]} color={legColor} />
    <Box size={[0.42, 0.14, 0.038]} pos={[0, 0.81, -0.19]} color={wood} />
    <Box size={[0.38, 0.07, 0.032]} pos={[0, 0.63, -0.19]} color={wood} />
  </group>
);

export const LateNightDocumentarySofaSet: React.FC<{ time: number }> = ({ time }) => {
  const tvPulse = 0.88 + 0.08 * Math.sin(time * 3.1);
  const cloudDrift = Math.sin(time * 0.45) * 0.08;

  return (
    <group>
      <Box size={[9.6, 0.16, 7.6]} pos={[0, -0.08, -1.0]} color="#42362D" />
      {Array.from({ length: 12 }).map((_, idx) => (
        <Box
          key={`plank-${idx}`}
          size={[0.02, 0.008, 7.2]}
          pos={[-4.2 + idx * 0.76, 0.004, -1.0]}
          color="#312720"
          shadow={false}
        />
      ))}
      <Box size={[9.6, 4.2, 0.18]} pos={[0, 2.05, -3.55]} color="#4C4A50" />
      <Box size={[0.18, 4.2, 7.6]} pos={[-3.95, 2.05, -1.0]} color="#434148" />
      <Box size={[0.18, 4.2, 7.6]} pos={[3.95, 2.05, -1.0]} color="#403E45" />
      <RoomTrim w={9.2} d={7.2} h={4.1} backZ={-3.55} leftX={-3.95} color="#342920" />

      <DetailedCityWindow
        pos={[1.65, 2.18, -3.38]}
        w={2.45}
        h={1.95}
        isNight
        skyColor="#263754"
        curtainColor="#586173"
      />
      <WallACUnit pos={[-2.45, 3.32, -3.38]} />
      <StuffedBookshelf pos={[-3.22, 0, -2.85]} w={1.18} h={2.08} />

      <Box size={[2.75, 0.018, 1.72]} pos={[0.18, 0.01, -0.18]} color="#5A534C" shadow={false} />
      <Box size={[2.55, 0.014, 1.52]} pos={[0.18, 0.016, -0.18]} color="#6D6358" shadow={false} />

      <group position={[-1.12, 0, -2.52]} rotation={[0, 0.24, 0]}>
        <Box size={[1.88, 0.56, 0.52]} pos={[0, 0.34, 0]} color="#584333" />
        <Box size={[1.94, 0.045, 0.56]} pos={[0, 0.64, 0.01]} color="#6B523F" />
        {[-0.78, 0.78].map((lx, lIdx) => (
          <group key={`cred-leg-${lIdx}`}>
            <Box size={[0.06, 0.14, 0.06]} pos={[lx, 0.07, -0.19]} color="#3E2E22" />
            <Box size={[0.06, 0.14, 0.06]} pos={[lx, 0.07, 0.19]} color="#3E2E22" />
          </group>
        ))}
        {[-0.58, 0, 0.58].map((dx, dIdx) => (
          <group key={`cred-door-${dIdx}`} position={[dx, 0.34, 0.27]}>
            <Box size={[0.54, 0.44, 0.025]} pos={[0, 0, 0]} color="#4D3A2C" />
            <Cyl r={0.014} h={0.08} pos={[0.18, 0.06, 0.025]} color="#A88E62" />
          </group>
        ))}
        <Box size={[0.34, 0.06, 0.24]} pos={[-0.64, 0.69, 0.04]} color="#282D36" />
        <mesh position={[-0.52, 0.69, 0.165]} layers={LAYER_FX}>
          <circleGeometry args={[0.014, 10]} />
          <meshBasicMaterial color="#78C896" />
        </mesh>

        <Box size={[0.42, 0.04, 0.26]} pos={[0.04, 0.68, 0]} color="#262A32" />
        <Box size={[0.10, 0.18, 0.08]} pos={[0.04, 0.76, -0.04]} color="#2E333D" />
        <Box size={[1.48, 0.88, 0.06]} pos={[0.04, 1.22, 0]} color="#1E222A" />

        <group position={[0.04, 1.22, 0.036]}>
          <mesh layers={LAYER_FX}>
            <planeGeometry args={[1.38, 0.78]} />
            <meshBasicMaterial color="#D8BC8E" transparent opacity={0.92 * tvPulse} />
          </mesh>
          <mesh position={[0.36 + cloudDrift, 0.22, 0.003]} layers={LAYER_FX}>
            <circleGeometry args={[0.095, 18]} />
            <meshBasicMaterial color="#FFF1C8" />
          </mesh>
          <mesh position={[-0.24, -0.10, 0.004]} rotation={[0, 0, 0.28]} layers={LAYER_FX}>
            <planeGeometry args={[0.92, 0.34]} />
            <meshBasicMaterial color="#7A8C6E" />
          </mesh>
          <mesh position={[0.22, -0.16, 0.005]} rotation={[0, 0, -0.18]} layers={LAYER_FX}>
            <planeGeometry args={[1.06, 0.32]} />
            <meshBasicMaterial color="#5A6C56" />
          </mesh>
          <mesh position={[0.06, -0.24, 0.006]} rotation={[0, 0, 0.14]} layers={LAYER_FX}>
            <planeGeometry args={[0.74, 0.06]} />
            <meshBasicMaterial color="#E6D2AC" />
          </mesh>
          <mesh position={[-0.18, -0.06, 0.007]} layers={LAYER_FX}>
            <circleGeometry args={[0.038, 12]} />
            <meshBasicMaterial color="#23262E" />
          </mesh>
          <mesh position={[-0.18, -0.16, 0.007]} layers={LAYER_FX}>
            <planeGeometry args={[0.045, 0.12]} />
            <meshBasicMaterial color="#23262E" />
          </mesh>
        </group>
        <pointLight position={[0.08, 1.24, 0.65]} color="#F2CE96" intensity={1.15 * tvPulse} distance={4.8} decay={2} />
      </group>

      <group position={[0.18, 0, -0.58]}>
        <Box size={[1.98, 0.26, 0.72]} pos={[0, 0.21, 0]} color="#4E5868" />
        <Box size={[0.90, 0.13, 0.64]} pos={[-0.46, 0.40, 0.02]} color="#5C677A" />
        <Box size={[0.90, 0.13, 0.64]} pos={[0.46, 0.40, 0.02]} color="#596477" />
        <Box size={[1.98, 0.54, 0.18]} pos={[0, 0.66, -0.28]} rot={[-0.08, 0, 0]} color="#495363" />
        <Box size={[0.18, 0.46, 0.72]} pos={[-0.96, 0.42, 0]} color="#465060" />
        <Box size={[0.18, 0.46, 0.72]} pos={[0.96, 0.42, 0]} color="#465060" />
        <Box size={[0.34, 0.28, 0.14]} pos={[-0.68, 0.58, -0.12]} rot={[0.12, 0.18, -0.16]} color="#B88E5E" />
        <Box size={[0.44, 0.08, 0.58]} pos={[0.76, 0.50, 0.04]} color="#8C6E58" />
      </group>

      <group position={[0.18, 0, 0.34]}>
        <Box size={[1.18, 0.045, 0.46]} pos={[0, 0.42, 0]} color="#68503D" />
        {[
          [-0.50, -0.18],
          [0.50, -0.18],
          [-0.50, 0.18],
          [0.50, 0.18],
        ].map(([lx, lz], idx) => (
          <Box key={`ct-leg-${idx}`} size={[0.048, 0.42, 0.048]} pos={[lx, 0.21, lz]} color="#4A382A" />
        ))}
        <Box size={[0.34, 0.03, 0.24]} pos={[-0.24, 0.455, -0.02]} rot={[0, 0.14, 0]} color="#E6DEC8" />
        <Box size={[0.15, 0.008, 0.20]} pos={[-0.31, 0.474, -0.02]} rot={[0, 0.14, 0]} color="#7A9284" shadow={false} />
        <DrinkMugProp pos={[0.24, 0.44, 0.04]} seed={3701} steam={false} />
        <Box size={[0.18, 0.025, 0.055]} pos={[0.42, 0.455, -0.08]} rot={[0, -0.28, 0]} color="#2B303A" />
      </group>

      <group position={[1.76, 0, -0.92]} rotation={[0, -0.45, 0]}>
        <OpenFourLegChair pos={[0, 0, 0]} wood="#5C4534" />
        <Box size={[0.46, 0.42, 0.07]} pos={[0, 0.74, -0.22]} color="#394250" />
        <Box size={[0.34, 0.05, 0.26]} pos={[0, 0.49, 0.02]} color="#2F3744" />
      </group>

      <group position={[1.48, 0, -2.05]}>
        <Cyl r={0.18} h={0.04} pos={[0, 0.02, 0]} color="#3D352E" />
        <Cyl r={0.018} h={1.58} pos={[0, 0.81, 0]} color="#4B4036" />
        <Cyl r={0.20} r2={0.26} h={0.28} pos={[0, 1.64, 0]} color="#C8A878" />
        <pointLight position={[-0.08, 1.52, 0.18]} color="#FFD496" intensity={1.38} distance={5.2} decay={2} />
      </group>

      <Box size={[0.13, 0.05, 0.26]} pos={[-0.42, 0.025, -0.08]} rot={[0, 0.18, 0]} color="#7D6B5D" />
      <Box size={[0.13, 0.05, 0.26]} pos={[-0.24, 0.025, -0.05]} rot={[0, -0.10, 0]} color="#7D6B5D" />

      <group position={[1.95, 0, 1.56]}>
        <Box size={[0.72, 2.55, 0.36]} pos={[0, 1.28, 0]} color="#2B221B" />
        {[0.56, 1.12, 1.68].map((sy, sIdx) => (
          <Box key={`fg-shelf-${sIdx}`} size={[0.66, 0.04, 0.34]} pos={[0, sy, 0]} color="#3A2E25" />
        ))}
      </group>
    </group>
  );
};

export const SundayFamilyDinnerSilenceSet: React.FC<{ time: number }> = ({ time }) => {
  const pendulumAngle = Math.sin(time * 2.1) * 0.14;

  return (
    <group>
      <Box size={[9.8, 0.16, 7.8]} pos={[0, -0.08, -1.1]} color="#534236" />
      {Array.from({ length: 11 }).map((_, tx) => (
        <Box
          key={`dtile-${tx}`}
          size={[0.02, 0.008, 7.4]}
          pos={[-4.0 + tx * 0.8, 0.004, -1.1]}
          color="#3E3027"
          shadow={false}
        />
      ))}
      <Box size={[9.8, 4.2, 0.18]} pos={[0, 2.05, -3.55]} color="#685E54" />
      <Box size={[0.18, 4.2, 7.8]} pos={[-3.95, 2.05, -1.1]} color="#5C5249" />
      <Box size={[0.18, 4.2, 7.8]} pos={[3.95, 2.05, -1.1]} color="#584E45" />
      <RoomTrim w={9.4} d={7.4} h={4.1} backZ={-3.55} leftX={-3.95} color="#3E2F23" />

      <Box size={[9.4, 1.08, 0.04]} pos={[0, 0.56, -3.44]} color="#544234" />

      <DetailedCityWindow
        pos={[2.18, 2.22, -3.38]}
        w={2.05}
        h={1.85}
        isNight={false}
        skyColor="#8FA4BE"
        curtainColor="#7A6858"
      />

      <group position={[-2.25, 0, -2.95]}>
        <Box size={[1.76, 0.96, 0.54]} pos={[0, 0.48, 0]} color="#584131" />
        <Box size={[1.84, 0.05, 0.58]} pos={[0, 0.98, 0.02]} color="#6E533F" />
        {[-0.56, 0, 0.56].map((cx, cIdx) => (
          <group key={`sb-door-${cIdx}`} position={[cx, 0.46, 0.28]}>
            <Box size={[0.50, 0.74, 0.03]} pos={[0, 0, 0]} color="#4B3729" />
            <Cyl r={0.016} h={0.09} pos={[0.18, 0.12, 0.025]} color="#B09464" />
          </group>
        ))}
        <Cyl r={0.14} h={0.34} pos={[-0.54, 1.18, 0.02]} color="#9A584C" />
        <Cyl r={0.11} h={0.06} pos={[-0.54, 1.37, 0.02]} color="#D6CEC0" />
        {[-0.08, 0.16].map((bx, bIdx) => (
          <group key={`stack-bowl-${bIdx}`} position={[bx, 1.01, 0.04]}>
            {[0, 1, 2].map((lv) => (
              <Cyl key={lv} r={0.095} h={0.045} pos={[0, lv * 0.042 + 0.02, 0]} color="#EAE2D3" />
            ))}
          </group>
        ))}
        <Box size={[0.38, 0.28, 0.04]} pos={[0.56, 1.15, -0.06]} rot={[-0.14, -0.18, 0]} color="#4A382B" />
        <mesh position={[0.56, 1.15, -0.034]} rotation={[-0.14, -0.18, 0]} layers={LAYER_FX}>
          <planeGeometry args={[0.30, 0.20]} />
          <meshBasicMaterial color="#D8CEBC" />
        </mesh>
      </group>

      <group position={[-0.25, 2.38, -3.38]}>
        <Box size={[0.44, 0.78, 0.14]} pos={[0, 0, 0]} color="#4E392B" />
        <Box size={[0.50, 0.07, 0.16]} pos={[0, 0.41, 0.01]} color="#5E4635" />
        <mesh position={[0, 0.14, 0.076]} layers={LAYER_FX}>
          <circleGeometry args={[0.14, 20]} />
          <meshBasicMaterial color="#E6DEC8" />
        </mesh>
        <Box size={[0.016, 0.09, 0.01]} pos={[0.03, 0.16, 0.082]} rot={[0, 0, -0.8]} color="#241E1A" shadow={false} />
        <group position={[0, -0.04, 0.075]} rotation={[0, 0, pendulumAngle]}>
          <Box size={[0.014, 0.24, 0.01]} pos={[0, -0.12, 0]} color="#B8965E" shadow={false} />
          <mesh position={[0, -0.24, 0.004]} layers={LAYER_FX}>
            <circleGeometry args={[0.042, 14]} />
            <meshBasicMaterial color="#D6B272" />
          </mesh>
        </group>
      </group>

      <group position={[-0.12, 0, -0.96]}>
        <Box size={[1.94, 0.055, 0.66]} pos={[0, 0.74, 0]} color="#6E523D" />
        {[
          [-0.88, -0.27],
          [0.88, -0.27],
          [-0.88, 0.27],
          [0.88, 0.27],
        ].map(([lx, lz], idx) => (
          <Box key={`ft-leg-${idx}`} size={[0.062, 0.74, 0.062]} pos={[lx, 0.37, lz]} color="#4F3A2A" />
        ))}

        <Cyl r={0.16} h={0.11} pos={[-0.08, 0.82, -0.02]} color="#D8D0C0" />
        <Cyl r={0.17} h={0.03} pos={[-0.08, 0.89, -0.02]} color="#C8BEB0" />
        <Cyl r={0.14} h={0.035} pos={[-0.48, 0.785, 0.04]} color="#B8C4CC" />
        <Box size={[0.18, 0.04, 0.12]} pos={[-0.48, 0.81, 0.04]} color="#8C6B4E" />
        <Cyl r={0.14} h={0.035} pos={[0.36, 0.785, -0.04]} color="#C8BFA8" />
        <Box size={[0.16, 0.035, 0.12]} pos={[0.36, 0.81, -0.04]} color="#6C8464" />

        {[-0.62, 0.0, 0.62].map((bx, bIdx) => (
          <group key={`rel-place-${bIdx}`} position={[bx, 0.77, -0.18]}>
            <Cyl r={0.085} h={0.055} pos={[0, 0.028, 0]} color="#EFE8DA" />
            <Box size={[0.20, 0.01, 0.01]} pos={[0.11, 0.01, 0.02]} rot={[0, 0.05, 0]} color="#523826" />
          </group>
        ))}

        <group position={[0.78, 0.77, 0.0]}>
          <Cyl r={0.085} h={0.055} pos={[0, 0.028, 0]} color="#EFE8DA" />
          <Box size={[0.20, 0.01, 0.01]} pos={[-0.02, 0.062, 0.03]} rot={[0, 0.12, 0]} color="#523826" />
          <Box size={[0.20, 0.01, 0.01]} pos={[-0.02, 0.062, 0.05]} rot={[0, -0.08, 0]} color="#523826" />
        </group>

        <Cyl r={0.014} h={1.18} pos={[0, 2.34, 0]} color="#332B24" />
        <Cyl r={0.28} r2={0.34} h={0.18} pos={[0, 1.72, 0]} color="#B88E58" />
        <mesh position={[0, 1.62, 0]} rotation={[Math.PI / 2, 0, 0]} layers={LAYER_FX}>
          <circleGeometry args={[0.24, 18]} />
          <meshBasicMaterial color="#FFE4B2" />
        </mesh>
        <pointLight position={[0, 1.54, 0.16]} color="#FFD698" intensity={1.72} distance={5.6} decay={2} />
      </group>

      {[-0.74, -0.12, 0.50].map((cx, cIdx) => (
        <OpenFourLegChair key={`rel-chair-${cIdx}`} pos={[cx, 0, -1.42]} rotY={0} />
      ))}
      <OpenFourLegChair pos={[1.04, 0, -0.96]} rotY={-1.35} />

      <group position={[-2.02, 0, 1.62]}>
        <Box size={[1.18, 3.8, 0.18]} pos={[-0.48, 1.9, 0]} color="#332820" />
        <Box size={[0.12, 3.8, 0.24]} pos={[0.14, 1.9, 0]} color="#4A382B" />
      </group>
    </group>
  );
};

export const CorporateOfficeResignationRowSet: React.FC<{ time: number }> = ({ time }) => {
  const ledBlink = Math.sin(time * 5.2) > 0.2 ? 0.85 : 0.25;

  return (
    <group>
      <Box size={[11.6, 0.16, 8.2]} pos={[0, -0.08, -1.2]} color="#323946" />
      {Array.from({ length: 12 }).map((_, gx) => (
        <Box
          key={`cgrid-${gx}`}
          size={[0.02, 0.008, 7.8]}
          pos={[-4.6 + gx * 0.84, 0.004, -1.2]}
          color="#262C37"
          shadow={false}
        />
      ))}
      <Box size={[11.6, 4.2, 0.18]} pos={[0, 2.05, -4.15]} color="#404958" />
      <Box size={[0.36, 4.2, 0.36]} pos={[-3.55, 2.05, -3.72]} color="#4D5768" />
      <Box size={[0.36, 4.2, 0.36]} pos={[3.55, 2.05, -3.72]} color="#4D5768" />

      {[-2.2, 0, 2.2].map((bx, bIdx) => (
        <group key={`baffle-${bIdx}`} position={[bx, 3.62, -1.25]}>
          <Box size={[1.65, 0.08, 0.22]} pos={[0, 0, 0]} color="#505A6A" />
          <mesh position={[0, -0.045, 0]} rotation={[Math.PI / 2, 0, 0]} layers={LAYER_FX}>
            <planeGeometry args={[1.52, 0.12]} />
            <meshBasicMaterial color="#E4EEFC" transparent opacity={0.76} />
          </mesh>
        </group>
      ))}
      <pointLight position={[-0.4, 3.1, -0.4]} color="#DCE8F8" intensity={1.45} distance={7.2} decay={2} />

      <DetailedCityWindow
        pos={[-1.45, 2.22, -3.96]}
        w={2.55}
        h={1.98}
        isNight={false}
        skyColor="#8399B4"
        curtainColor="#525C6E"
      />
      <DetailedCityWindow
        pos={[1.75, 2.22, -3.96]}
        w={2.55}
        h={1.98}
        isNight={false}
        skyColor="#7E94B0"
        curtainColor="#525C6E"
      />

      <group position={[-3.68, 0, -2.55]}>
        <Box size={[0.88, 0.96, 0.64]} pos={[0, 0.48, 0]} color="#6E7682" />
        <Box size={[0.84, 0.07, 0.60]} pos={[0, 1.00, 0]} color="#4E5560" />
        <mesh position={[0.32, 0.94, 0.33]} layers={LAYER_FX}>
          <circleGeometry args={[0.016, 10]} />
          <meshBasicMaterial color="#76C894" transparent opacity={ledBlink} />
        </mesh>
        <Box size={[0.40, 0.94, 0.40]} pos={[0.82, 0.47, -0.06]} color="#B8B4AA" />
        <Cyl r={0.16} h={0.44} pos={[0.82, 1.16, -0.06]} color="#688EB2" />
      </group>

      {[-1.56, -0.32, 0.92].map((dx, dIdx) => {
        const isCleared = dIdx === 2;
        return (
          <group key={`odesk-${dIdx}`} position={[dx, 0, -1.06]}>
            <Box size={[1.12, 0.05, 0.66]} pos={[0, 0.74, 0]} color="#756352" />
            {[
              [-0.50, -0.27],
              [0.50, -0.27],
              [-0.50, 0.27],
              [0.50, 0.27],
            ].map(([lx, lz], lIdx) => (
              <Box key={`oleg-${lIdx}`} size={[0.048, 0.74, 0.048]} pos={[lx, 0.37, lz]} color="#39404C" />
            ))}
            <Box size={[1.10, 0.32, 0.04]} pos={[0, 0.92, 0.31]} color="#4E5868" />

            <Box size={[0.52, 0.34, 0.035]} pos={[0, 1.04, 0.14]} color="#222730" />
            <Box size={[0.10, 0.14, 0.08]} pos={[0, 0.82, 0.16]} color="#343B46" />
            {!isCleared ? (
              <>
                <mesh position={[0, 1.04, 0.118]} rotation={[0, Math.PI, 0]} layers={LAYER_FX}>
                  <planeGeometry args={[0.46, 0.28]} />
                  <meshBasicMaterial color="#9BB6D4" transparent opacity={0.55} />
                </mesh>
                <Box size={[0.24, 0.18, 0.28]} pos={[-0.38, 0.85, 0.02]} color="#647488" />
                <Cyl r={0.045} h={0.11} pos={[0.38, 0.82, -0.06]} color="#D8D0C2" />
              </>
            ) : (
              <Box size={[0.42, 0.012, 0.28]} pos={[0, 0.772, -0.06]} color="#3D4552" />
            )}
          </group>
        );
      })}

      {[-1.56, -0.32].map((cx, cIdx) => (
        <group key={`swivel-${cIdx}`} position={[cx, 0, -1.51]}>
          <Cyl r={0.038} h={0.42} pos={[0, 0.21, 0]} color="#262B34" />
          <Box size={[0.46, 0.055, 0.44]} pos={[0, 0.45, 0]} color="#323844" />
          <Box size={[0.44, 0.46, 0.055]} pos={[0, 0.71, -0.19]} color="#2D333E" />
        </group>
      ))}

      <group position={[0.92, 0, -1.58]} rotation={[0, 0.46, 0]}>
        <Cyl r={0.038} h={0.42} pos={[0, 0.21, 0]} color="#262B34" />
        <Box size={[0.46, 0.055, 0.44]} pos={[0, 0.45, 0]} color="#3A4250" />
        <Box size={[0.44, 0.46, 0.055]} pos={[0, 0.71, -0.19]} color="#343B48" />
      </group>

      <group position={[-2.05, 0, 1.68]}>
        <Box size={[1.12, 0.88, 0.06]} pos={[0, 0.44, 0]} color="#1F2530" />
        <Box size={[0.56, 0.36, 0.04]} pos={[0.14, 1.04, 0.06]} rot={[0, 0.20, 0]} color="#171B24" />
      </group>
    </group>
  );
};

export const RainyKitchenTeaTableWorrySet: React.FC<{ time: number }> = ({ time }) => {
  const steamPhase = (time * 0.55) % 1;

  return (
    <group>
      <Box size={[8.2, 0.16, 6.8]} pos={[0, -0.08, -1.0]} color="#4A3C32" />
      {Array.from({ length: 10 }).map((_, idx) => (
        <Box
          key={`kseam-${idx}`}
          size={[0.02, 0.008, 6.4]}
          pos={[-3.4 + idx * 0.76, 0.004, -1.0]}
          color="#382C24"
          shadow={false}
        />
      ))}
      <Box size={[8.2, 4.1, 0.18]} pos={[0, 2.02, -3.35]} color="#5C554E" />
      <Box size={[0.18, 4.1, 6.8]} pos={[-3.45, 2.02, -1.0]} color="#524B45" />
      <Box size={[0.18, 4.1, 6.8]} pos={[3.45, 2.02, -1.0]} color="#4E4842" />
      <RoomTrim w={7.8} d={6.4} h={4.0} backZ={-3.35} leftX={-3.45} color="#3A2D23" />

      <DetailedCityWindow
        pos={[-1.48, 2.15, -3.18]}
        w={2.15}
        h={1.82}
        isNight
        skyColor="#2A3C5A"
        curtainColor="#5A6474"
      />

      <group position={[1.55, 0, -2.78]}>
        <Box size={[2.45, 0.90, 0.68]} pos={[0, 0.45, 0]} color="#534032" />
        <Box size={[2.52, 0.05, 0.74]} pos={[0, 0.92, 0.02]} color="#B6AEA0" />
        {[-0.82, 0, 0.82].map((cx, cIdx) => (
          <group key={`kdoor-${cIdx}`} position={[cx, 0.44, 0.35]}>
            <Box size={[0.74, 0.74, 0.03]} pos={[0, 0, 0]} color="#483629" />
            <Cyl r={0.015} h={0.10} pos={[0.26, 0.14, 0.025]} color="#9E845E" />
          </group>
        ))}
        <Box size={[0.68, 0.04, 0.48]} pos={[-0.58, 0.97, 0.02]} color="#252930" />
        <Cyl r={0.14} r2={0.17} h={0.22} pos={[-0.58, 1.10, 0.02]} color="#8E96A0" />
        <Cyl r={0.09} h={0.03} pos={[-0.58, 1.22, 0.02]} color="#4C525C" />
        <mesh
          position={[-0.46 + Math.sin(steamPhase * 5) * 0.03, 1.28 + steamPhase * 0.34, 0.02]}
          layers={LAYER_FX}
        >
          <sphereGeometry args={[0.03 + steamPhase * 0.03, 8, 8]} />
          <meshBasicMaterial color="#FFFDF6" transparent opacity={(1 - steamPhase) * 0.28} />
        </mesh>

        {[0.25, 0.45, 0.65].map((jx, jIdx) => (
          <Cyl
            key={`spice-${jIdx}`}
            r={0.05}
            h={0.15}
            pos={[jx, 1.02, -0.10]}
            color={jIdx === 0 ? "#B87252" : "#C8BEAA"}
          />
        ))}
        <Box size={[1.85, 0.74, 0.36]} pos={[0.25, 2.28, -0.14]} color="#513E30" />
      </group>

      <group position={[-0.10, 0, -0.96]}>
        <Box size={[0.88, 0.05, 0.66]} pos={[0, 0.74, 0]} color="#6B503C" />
        {[
          [-0.38, -0.27],
          [0.38, -0.27],
          [-0.38, 0.27],
          [0.38, 0.27],
        ].map(([lx, lz], idx) => (
          <Box key={`tea-leg-${idx}`} size={[0.055, 0.74, 0.055]} pos={[lx, 0.37, lz]} color="#4C3829" />
        ))}

        <Cyl r={0.10} h={0.13} pos={[-0.14, 0.83, -0.02]} color="#8C5A48" />
        <Cyl r={0.07} h={0.03} pos={[-0.14, 0.905, -0.02]} color="#6E4436" />
        <DrinkMugProp pos={[-0.26, 0.765, 0.14]} seed={3705} steam time={time} />
        <DrinkMugProp pos={[0.16, 0.765, -0.10]} seed={3706} steam time={time} />
        <Box size={[0.26, 0.018, 0.19]} pos={[0.18, 0.775, 0.12]} rot={[0, -0.18, 0]} color="#D6C6A5" />
        <Box size={[0.22, 0.008, 0.15]} pos={[0.18, 0.788, 0.12]} rot={[0, -0.14, 0]} color="#EFECE2" shadow={false} />

        <Cyl r={0.012} h={1.22} pos={[0, 2.34, 0]} color="#2E2823" />
        <Cyl r={0.22} r2={0.28} h={0.16} pos={[0, 1.68, 0]} color="#B68B56" />
        <pointLight position={[0, 1.50, 0.15]} color="#FFD394" intensity={1.58} distance={5.2} decay={2} />
      </group>

      <OpenFourLegChair pos={[-0.72, 0, -1.01]} rotY={0.88} />
      <OpenFourLegChair pos={[0.23, 0, -1.42]} rotY={-0.46} />

      <group position={[1.95, 0, 1.58]}>
        <Box size={[0.92, 3.6, 0.10]} pos={[0.38, 1.8, 0]} color="#352B23" />
        <Box size={[0.08, 3.6, 0.14]} pos={[-0.08, 1.8, 0]} color="#4B3A2D" />
      </group>
    </group>
  );
};

export const AncestralPortraitCorridorThresholdSet: React.FC<{ time: number }> = ({ time }) => {
  const clockSwing = Math.sin(time * 1.8) * 0.11;

  return (
    <group>
      <Box size={[6.8, 0.16, 9.4]} pos={[0, -0.08, -2.0]} color="#4B3A2E" />
      {Array.from({ length: 9 }).map((_, px) => (
        <Box
          key={`hplank-${px}`}
          size={[0.02, 0.008, 9.0]}
          pos={[-2.4 + px * 0.6, 0.004, -2.0]}
          color="#362920"
          shadow={false}
        />
      ))}
      <Box size={[1.55, 0.016, 7.6]} pos={[0, 0.01, -2.2]} color="#6E443B" shadow={false} />
      <Box size={[1.35, 0.018, 7.4]} pos={[0, 0.014, -2.2]} color="#825348" shadow={false} />

      <Box size={[0.18, 4.2, 9.4]} pos={[-2.15, 2.05, -2.0]} color="#5C5248" />
      <Box size={[0.18, 4.2, 9.4]} pos={[2.15, 2.05, -2.0]} color="#584E45" />
      <Box size={[4.5, 4.2, 0.18]} pos={[0, 2.05, -6.25]} color="#4C433B" />
      <Box size={[0.05, 1.12, 9.0]} pos={[-2.04, 0.56, -2.0]} color="#473629" />
      <Box size={[0.05, 1.12, 9.0]} pos={[2.04, 0.56, -2.0]} color="#473629" />

      {[-1.55, -2.75, -3.95, -5.15].map((fz, fIdx) => (
        <React.Fragment key={`portrait-pair-${fIdx}`}>
          <group position={[-2.02, 2.12, fz]} rotation={[0, Math.PI / 2, 0]}>
            <Box size={[0.58, 0.74, 0.05]} pos={[0, 0, 0]} color="#3E2D21" />
            <mesh position={[0, 0, 0.028]} layers={LAYER_FX}>
              <planeGeometry args={[0.46, 0.62]} />
              <meshBasicMaterial color="#CFC5B4" />
            </mesh>
            <mesh position={[0, 0.08, 0.032]} layers={LAYER_FX}>
              <circleGeometry args={[0.09, 16]} />
              <meshBasicMaterial color="#4A4540" />
            </mesh>
            <mesh position={[0, -0.14, 0.032]} layers={LAYER_FX}>
              <planeGeometry args={[0.24, 0.24]} />
              <meshBasicMaterial color="#3B3734" />
            </mesh>
          </group>

          <group position={[2.02, 2.12, fz]} rotation={[0, -Math.PI / 2, 0]}>
            <Box size={[0.58, 0.74, 0.05]} pos={[0, 0, 0]} color="#3E2D21" />
            <mesh position={[0, 0, 0.028]} layers={LAYER_FX}>
              <planeGeometry args={[0.46, 0.62]} />
              <meshBasicMaterial color="#CBC1B0" />
            </mesh>
            <mesh position={[0, 0.08, 0.032]} layers={LAYER_FX}>
              <circleGeometry args={[0.09, 16]} />
              <meshBasicMaterial color="#4A4540" />
            </mesh>
            <mesh position={[0, -0.14, 0.032]} layers={LAYER_FX}>
              <planeGeometry args={[0.24, 0.24]} />
              <meshBasicMaterial color="#3B3734" />
            </mesh>
          </group>
        </React.Fragment>
      ))}

      <group position={[-1.48, 0, -5.45]}>
        <Box size={[0.58, 2.28, 0.38]} pos={[0, 1.14, 0]} color="#463325" />
        <Box size={[0.66, 0.12, 0.44]} pos={[0, 2.30, 0]} color="#563F2E" />
        <mesh position={[0, 1.88, 0.195]} layers={LAYER_FX}>
          <circleGeometry args={[0.16, 20]} />
          <meshBasicMaterial color="#E6DEC8" />
        </mesh>
        <group position={[0, 1.38, 0.195]} rotation={[0, 0, clockSwing]}>
          <Box size={[0.016, 0.42, 0.01]} pos={[0, -0.21, 0]} color="#B8965C" shadow={false} />
          <mesh position={[0, -0.42, 0.004]} layers={LAYER_FX}>
            <circleGeometry args={[0.055, 14]} />
            <meshBasicMaterial color="#D6B270" />
          </mesh>
        </group>
      </group>

      <group position={[-1.52, 0, -2.05]}>
        <Box size={[0.46, 0.72, 1.18]} pos={[0, 0.36, 0]} color="#533E2F" />
        {[-0.38, -0.12, 0.14, 0.40].map((sz, sIdx) => (
          <group key={`slipper-${sIdx}`} position={[0.38, 0.025, sz]}>
            <Box size={[0.24, 0.045, 0.10]} pos={[0, 0, -0.055]} color="#6D727A" />
            <Box size={[0.24, 0.045, 0.10]} pos={[0, 0, 0.055]} color="#6D727A" />
          </group>
        ))}
      </group>

      <group position={[-0.38, 0, -1.04]} rotation={[0, 0.32, 0]}>
        <Box size={[0.32, 0.46, 0.24]} pos={[0, 0.23, 0]} color="#6D765C" />
        <Box size={[0.28, 0.14, 0.26]} pos={[0, 0.42, 0.01]} color="#5B634C" />
        <Cyl r={0.075} h={0.34} pos={[0, 0.50, -0.02]} rot={[0, 0, Math.PI / 2]} color="#9E7E56" />
        <Box size={[0.14, 0.11, 0.30]} pos={[0.32, 0.055, 0.06]} rot={[0, 0.12, 0]} color="#6E4E38" />
        <Box size={[0.14, 0.11, 0.30]} pos={[0.50, 0.055, 0.02]} rot={[0, -0.08, 0]} color="#6E4E38" />
      </group>

      <mesh position={[1.45, 0.018, -1.05]} rotation={[-Math.PI / 2, 0, -0.22]} layers={LAYER_FX}>
        <planeGeometry args={[1.65, 0.95]} />
        <meshBasicMaterial color="#FFE2AA" transparent opacity={0.22} />
      </mesh>
      <pointLight position={[1.65, 2.15, -0.85]} color="#FFD696" intensity={1.75} distance={6.2} decay={2} />
      <pointLight position={[0, 2.85, -4.2]} color="#D6B084" intensity={0.95} distance={6.0} decay={2} />
    </group>
  );
};
