// EP38 Act III — Auteur Flagship v2.12 (>= 600 Lines of Substantive 3D World-Building, Zero Furniture-Body Clipping)
// Topic: "Đặt cây kim xuống & Khép cánh cửa tự trọng — Phân biệt tha thứ và cho phép tổn thương lặp lại"
// Shots 13, 14, 15, 16, 17, 18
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
  LivedInBed,
  OverheadWires,
  PainterlyTree,
  ProceduralNPC,
  RoomTrim,
  StreetLampProp,
  StuffedBookshelf,
  UrbanApartmentFacade,
} from "../engine/ling/decor3d";

export const dawnClosedSewingTinLook: Look = {
  ...nostalgicDuskLook,
  fog: "#384152",
  fogNear: 6.0,
  fogFar: 25,
  sun: { pos: [2.4, 4.8, -2.2], color: "#F2C992", intensity: 1.24, shadow: 12 },
  hemi: { sky: "#8D9AB2", ground: "#362E28", intensity: 0.66 },
  exposure: 0.96,
  bloom: 0.48,
  aperture: 0.40,
};

export const latchedOakThresholdLook: Look = {
  ...melancholyAlleyLook,
  fog: "#4B443E",
  fogNear: 5.8,
  fogFar: 24,
  sun: { pos: [2.2, 4.6, 2.6], color: "#F4CA8E", intensity: 1.32, shadow: 12 },
  hemi: { sky: "#A89B8C", ground: "#3B3128", intensity: 0.68 },
  exposure: 0.96,
  bloom: 0.48,
  aperture: 0.40,
};

export const sunlitWardrobeWholeCoatLook: Look = {
  ...melancholyAlleyLook,
  fog: "#6A6258",
  fogNear: 6.4,
  fogFar: 26,
  sun: { pos: [3.2, 5.2, 2.4], color: "#FFE0A6", intensity: 1.44, shadow: 13 },
  hemi: { sky: "#C6B8A2", ground: "#463A30", intensity: 0.74 },
  exposure: 0.97,
  bloom: 0.50,
  aperture: 0.38,
};

export const morningSubwayYellowLineLook: Look = {
  ...mutedOfficeLook,
  fog: "#485260",
  fogNear: 6.8,
  fogFar: 28,
  sun: { pos: [2.8, 5.4, 2.6], color: "#F6D9A8", intensity: 1.28, shadow: 14 },
  hemi: { sky: "#9EB0C4", ground: "#363B44", intensity: 0.68 },
  exposure: 0.96,
  bloom: 0.48,
  aperture: 0.36,
};

export const quietTeaHouseWholeCupLook: Look = {
  ...melancholyAlleyLook,
  fog: "#6E655A",
  fogNear: 6.2,
  fogFar: 26,
  sun: { pos: [-2.8, 5.0, 2.4], color: "#FFE1AA", intensity: 1.46, shadow: 12 },
  hemi: { sky: "#C8BA9E", ground: "#483B30", intensity: 0.74 },
  exposure: 0.97,
  bloom: 0.50,
  aperture: 0.42,
};

export const morningCanalStoneBridgeLook: Look = {
  ...nostalgicDuskLook,
  fog: "#74787E",
  fogNear: 7.5,
  fogFar: 31,
  sun: { pos: [3.8, 5.4, -2.8], color: "#FFE2AE", intensity: 1.48, shadow: 15 },
  hemi: { sky: "#C6CCD4", ground: "#4A463E", intensity: 0.76 },
  exposure: 0.97,
  bloom: 0.50,
  aperture: 0.36,
};

export const SewingDeskClosingTinBoxDawnSet: React.FC<{ time: number }> = ({ time }) => {
  const dawnBeam = 0.10 + 0.02 * Math.sin(time * 1.8);

  return (
    <group>
      <Box size={[8.6, 0.14, 7.2]} pos={[0, -0.07, -1.2]} color="#524033" />
      {Array.from({ length: 12 }).map((_, idx) => (
        <Box
          key={`dplank-${idx}`}
          size={[0.022, 0.008, 6.9]}
          pos={[-3.85 + idx * 0.7, 0.004, -1.2]}
          color="#3E3026"
          shadow={false}
        />
      ))}
      <Box size={[8.6, 4.2, 0.18]} pos={[0, 2.05, -3.55]} color="#5E636E" />
      <Box size={[0.18, 4.2, 7.2]} pos={[-3.75, 2.05, -1.2]} color="#555A65" />
      <Box size={[0.18, 4.2, 7.2]} pos={[3.85, 2.05, -1.2]} color="#515660" />
      <RoomTrim w={8.2} d={6.8} h={4.05} backZ={-3.55} leftX={-3.75} color="#3D2F25" />

      <DetailedCityWindow
        pos={[0.42, 2.14, -3.38]}
        w={2.58}
        h={1.98}
        isNight={false}
        skyColor="#7A8CA8"
        curtainColor="#7A8498"
        sunMoonX={0.68}
        sunMoonY={0.42}
      />
      <mesh position={[0.35, 1.38, -1.75]} rotation={[0.48, -0.16, 0]} layers={LAYER_FX}>
        <planeGeometry args={[1.95, 2.85]} />
        <meshBasicMaterial color="#FFE4B4" transparent opacity={dawnBeam} />
      </mesh>

      <LivedInBed pos={[-2.18, 0, -2.32]} rotY={Math.PI / 2} seed={3801} />
      <StuffedBookshelf pos={[-3.18, 0, -0.65]} rotY={Math.PI / 2} w={1.18} h={2.06} />

      <group position={[2.55, 0, -2.48]}>
        <Box size={[1.18, 1.86, 0.56]} pos={[0, 0.93, 0]} color="#68513F" />
        <Box size={[0.54, 1.72, 0.04]} pos={[-0.28, 0.93, 0.29]} color="#5A4535" />
        <Box size={[0.54, 1.72, 0.04]} pos={[0.28, 0.93, 0.29]} color="#5A4535" />
        <Cyl r={0.014} h={0.18} pos={[-0.05, 0.96, 0.32]} color="#C8AC72" />
        <Cyl r={0.014} h={0.18} pos={[0.05, 0.96, 0.32]} color="#C8AC72" />
      </group>

      <Box size={[2.25, 0.016, 1.52]} pos={[0.18, 0.008, -1.05]} color="#68584E" shadow={false} />

      <group position={[0.18, 0, -0.92]}>
        <Box size={[1.52, 0.055, 0.66]} pos={[0, 0.74, 0]} color="#6E533E" />
        {[
          [-0.68, -0.27],
          [0.68, -0.27],
          [-0.68, 0.27],
          [0.68, 0.27],
        ].map(([lx, lz], idx) => (
          <Box key={`dsleg-${idx}`} size={[0.06, 0.74, 0.06]} pos={[lx, 0.37, lz]} color="#523C2C" />
        ))}
        <Box size={[0.05, 0.05, 0.54]} pos={[-0.68, 0.18, 0]} color="#493527" />
        <Box size={[0.05, 0.05, 0.54]} pos={[0.68, 0.18, 0]} color="#493527" />

        <group position={[0, 0, -0.47]}>
          <Box size={[0.46, 0.05, 0.44]} pos={[0, 0.45, 0]} color="#5C4432" />
          <Box size={[0.05, 0.45, 0.05]} pos={[-0.18, 0.225, -0.18]} color="#483526" />
          <Box size={[0.05, 0.45, 0.05]} pos={[0.18, 0.225, -0.18]} color="#483526" />
          <Box size={[0.05, 0.45, 0.05]} pos={[-0.18, 0.225, 0.18]} color="#483526" />
          <Box size={[0.05, 0.45, 0.05]} pos={[0.18, 0.225, 0.18]} color="#483526" />
          <Box size={[0.44, 0.44, 0.045]} pos={[0, 0.69, -0.20]} color="#5C4432" />
        </group>

        <group position={[-0.44, 0.772, 0.04]}>
          <Box size={[0.38, 0.055, 0.28]} pos={[0, 0.028, 0]} color="#4B5668" />
          <Box size={[0.36, 0.045, 0.26]} pos={[0, 0.078, 0]} color="#434D5E" />
          <Box size={[0.38, 0.012, 0.032]} pos={[0, 0.104, 0]} color="#A89A84" />
        </group>

        <group position={[0.12, 0.77, 0.08]}>
          <Box size={[0.25, 0.085, 0.19]} pos={[0, 0.042, 0]} color="#6E8294" />
          <Box size={[0.256, 0.020, 0.196]} pos={[0, 0.092, 0]} color="#7D92A4" />
          <Cyl r={0.016} h={0.02} pos={[0, 0.105, 0]} color="#C8AC72" />
        </group>

        <group position={[0.36, 0.775, 0.08]}>
          <Box size={[0.18, 0.012, 0.020]} pos={[0, 0, 0.006]} color="#8C94A0" />
          <Box size={[0.18, 0.012, 0.020]} pos={[0, 0.003, -0.006]} color="#7D8592" />
          <Cyl r={0.022} h={0.012} pos={[-0.10, 0.004, 0.02]} color="#5C636E" />
          <Cyl r={0.022} h={0.012} pos={[-0.10, 0.004, -0.02]} color="#5C636E" />
        </group>

        <DrinkMugProp pos={[-0.08, 0.77, -0.14]} seed={3813} steam time={time} />

        <group position={[0.68, 0.77, -0.16]}>
          <Cyl r={0.085} h={0.03} pos={[0, 0.015, 0]} color="#3B3530" />
          <Cyl r={0.014} h={0.38} pos={[0.02, 0.20, 0]} rot={[0, 0, 0.16]} color="#453E38" />
          <Cyl r={0.012} h={0.32} pos={[-0.06, 0.46, 0.06]} rot={[0.18, 0, 0.68]} color="#453E38" />
          <Cyl r={0.09} r2={0.14} h={0.15} pos={[-0.18, 0.52, 0.10]} rot={[0.24, 0, 0.36]} color="#B68B56" />
        </group>
      </group>

      <pointLight position={[0.36, 2.25, -1.65]} color="#FFE0AA" intensity={1.58} distance={6.2} decay={2} />

      <group position={[-2.08, 0, 1.58]}>
        <Cyl r={0.20} h={0.05} pos={[0, 0.025, 0]} color="#2F2620" />
        <Cyl r={0.03} h={1.82} pos={[0, 0.92, 0]} color="#3A2F27" />
      </group>
    </group>
  );
};

export const ApartmentThresholdLatchingOakDoorCalmlySet: React.FC<{ time: number }> = ({ time }) => {
  const rainSlide = (time * 0.9) % 1;

  return (
    <group>
      <Box size={[8.2, 0.14, 6.8]} pos={[0, -0.07, -1.15]} color="#554132" />
      {Array.from({ length: 11 }).map((_, idx) => (
        <Box
          key={`fplank-${idx}`}
          size={[0.02, 0.008, 6.4]}
          pos={[-3.5 + idx * 0.7, 0.004, -1.15]}
          color="#403025"
          shadow={false}
        />
      ))}
      <Box size={[2.25, 0.04, 1.65]} pos={[-1.65, 0.01, -1.45]} color="#42454C" />
      <Box size={[8.2, 4.1, 0.18]} pos={[0, 2.02, -3.38]} color="#685E54" />
      <Box size={[0.18, 4.1, 6.8]} pos={[-2.85, 2.02, -1.15]} color="#5D534A" />
      <Box size={[0.18, 4.1, 6.8]} pos={[3.55, 2.02, -1.15]} color="#594F46" />
      <RoomTrim w={7.8} d={6.5} h={4.0} backZ={-3.38} leftX={-2.85} color="#3E2F24" />

      <group position={[-2.72, 0, -1.42]} rotation={[0, Math.PI / 2, 0]}>
        <Box size={[1.42, 2.74, 0.12]} pos={[0, 1.37, 0]} color="#5A4231" />
        <Box size={[1.56, 0.12, 0.16]} pos={[0, 2.76, 0.02]} color="#473426" />
        <Box size={[1.14, 1.06, 0.04]} pos={[0, 1.92, 0.05]} color="#684D39" />
        <Box size={[1.14, 0.96, 0.04]} pos={[0, 0.72, 0.05]} color="#684D39" />
        <Cyl r={0.034} h={0.11} pos={[0.50, 1.16, 0.08]} rot={[Math.PI / 2, 0, 0]} color="#C8A86C" />
        <Box size={[0.16, 0.08, 0.06]} pos={[0.54, 1.34, 0.07]} color="#B8965A" />
        <Box size={[0.14, 0.036, 0.04]} pos={[0.62, 1.34, 0.09]} color="#DFBE7E" />

        <group position={[-1.02, 1.48, 0]}>
          <Box size={[0.46, 2.18, 0.12]} pos={[0, 0, 0]} color="#473426" />
          <mesh position={[0, 0, 0.065]} layers={LAYER_FX}>
            <planeGeometry args={[0.34, 2.02]} />
            <meshBasicMaterial color="#485B72" transparent opacity={0.78} />
          </mesh>
          {[-0.08, 0.06].map((rx, rIdx) => (
            <mesh
              key={`fdrop-${rIdx}`}
              position={[rx, 0.72 - ((rainSlide + rIdx * 0.45) % 1) * 1.44, 0.07]}
              layers={LAYER_FX}
            >
              <planeGeometry args={[0.012, 0.14]} />
              <meshBasicMaterial color="#A8C4E0" transparent opacity={0.46} />
            </mesh>
          ))}
        </group>
      </group>

      <group position={[-1.32, 0, -2.84]}>
        <Box size={[1.54, 0.92, 0.46]} pos={[0, 0.46, 0]} color="#624A38" />
        <Box size={[1.60, 0.05, 0.50]} pos={[0, 0.94, 0.02]} color="#745843" />
        {[-0.38, 0.38].map((dx, dIdx) => (
          <Box key={`sdoor-${dIdx}`} size={[0.68, 0.76, 0.03]} pos={[dx, 0.46, 0.24]} color="#543F2F" />
        ))}
        <Cyl r={0.12} h={0.04} pos={[-0.34, 0.98, 0.04]} color="#DFD6C6" />
        <Cyl r={0.032} h={0.014} pos={[-0.34, 1.01, 0.04]} color="#C8A868" />
        <DrinkMugProp pos={[0.36, 0.97, 0.04]} seed={3814} steam time={time} />
      </group>

      <group position={[-1.48, 0, -1.42]}>
        <Box size={[0.82, 0.02, 0.52]} pos={[0, 0.02, 0]} color="#6A5E52" />
        {[-0.12, 0.12].map((sx, sIdx) => (
          <Box
            key={`clean-shoe-${sIdx}`}
            size={[0.12, 0.08, 0.28]}
            pos={[sx, 0.06, 0]}
            color="#6B4F3B"
          />
        ))}
      </group>

      <StuffedBookshelf pos={[0.85, 0, -2.92]} w={1.26} h={2.15} />

      <group position={[2.24, 0, -2.25]}>
        <Cyl r={0.20} h={0.04} pos={[0, 0.02, 0]} color="#3F3228" />
        <Cyl r={0.024} h={1.72} pos={[0, 0.88, 0]} color="#4D3D31" />
        <Cyl r={0.22} r2={0.30} h={0.32} pos={[0, 1.82, 0]} color="#E2C89E" />
        <mesh position={[0, 1.76, 0]} layers={LAYER_FX}>
          <circleGeometry args={[0.15, 16]} />
          <meshBasicMaterial color="#FFE6B2" />
        </mesh>
        <pointLight position={[-0.35, 1.75, 0.35]} color="#FFD696" intensity={1.82} distance={6.2} decay={2} />
      </group>

      <group position={[1.78, 0, -1.25]} rotation={[0, -0.42, 0]}>
        <Box size={[0.84, 0.42, 0.76]} pos={[0, 0.24, 0]} color="#6E5D50" />
        <Box size={[0.84, 0.56, 0.16]} pos={[0, 0.68, -0.30]} color="#625246" />
        <Box size={[0.14, 0.32, 0.72]} pos={[-0.38, 0.48, 0]} color="#5A4B40" />
        <Box size={[0.14, 0.32, 0.72]} pos={[0.38, 0.48, 0]} color="#5A4B40" />
      </group>

      <group position={[2.22, 0, 1.56]}>
        <Box size={[0.64, 1.28, 0.28]} pos={[0, 0.64, 0]} color="#352920" />
      </group>
    </group>
  );
};

export const MorningWardrobeHangingWarmWholeCoatSet: React.FC<{ time: number }> = ({ time }) => {
  const dustFloat = Math.sin(time * 1.6) * 0.04;

  return (
    <group>
      <Box size={[8.6, 0.14, 6.8]} pos={[0, -0.07, -1.15]} color="#5B4635" />
      {Array.from({ length: 12 }).map((_, idx) => (
        <Box
          key={`wplank-${idx}`}
          size={[0.02, 0.008, 6.5]}
          pos={[-3.85 + idx * 0.7, 0.004, -1.15]}
          color="#453427"
          shadow={false}
        />
      ))}
      <Box size={[8.6, 4.15, 0.18]} pos={[0, 2.04, -3.42]} color="#70665B" />
      <Box size={[0.18, 4.15, 6.8]} pos={[-3.75, 2.04, -1.15]} color="#645A50" />
      <Box size={[0.18, 4.15, 6.8]} pos={[3.75, 2.04, -1.15]} color="#5F564C" />
      <RoomTrim w={8.2} d={6.5} h={4.05} backZ={-3.42} leftX={-3.75} color="#443326" />

      <DetailedCityWindow
        pos={[2.12, 2.16, -3.26]}
        w={2.28}
        h={1.96}
        isNight={false}
        skyColor="#9AB4CC"
        curtainColor="#B8AB98"
        sunMoonX={0.52}
        sunMoonY={0.54}
      />
      <mesh position={[0.92, 1.36 + dustFloat, -1.55]} rotation={[0.44, -0.28, 0]} layers={LAYER_FX}>
        <planeGeometry args={[2.15, 3.05]} />
        <meshBasicMaterial color="#FFE6B4" transparent opacity={0.12} />
      </mesh>

      <group position={[-0.92, 0, -2.28]}>
        <Box size={[1.64, 2.34, 0.68]} pos={[0, 1.17, 0]} color="#6E543F" />
        <Box size={[1.52, 2.18, 0.58]} pos={[0, 1.17, 0.04]} color="#4B382A" />
        <Cyl r={0.018} h={1.46} pos={[0, 1.94, 0.08]} rot={[0, 0, Math.PI / 2]} color="#B89B64" />

        <group position={[0.18, 1.42, 0.12]}>
          <Box size={[0.26, 0.04, 0.03]} pos={[0, 0.44, 0]} color="#5C4330" />
          <Box size={[0.48, 0.88, 0.16]} pos={[0, -0.02, 0]} color="#8C5A42" />
          <Box size={[0.14, 0.78, 0.15]} pos={[-0.26, -0.05, 0.02]} rot={[0, 0, 0.08]} color="#7E503A" />
          <Box size={[0.14, 0.78, 0.15]} pos={[0.26, -0.05, 0.02]} rot={[0, 0, -0.08]} color="#7E503A" />
          {[-0.12, 0.04, 0.20].map((by, bIdx) => (
            <Cyl key={`coatbtn-${bIdx}`} r={0.016} h={0.02} pos={[0.02, by, 0.085]} rot={[Math.PI / 2, 0, 0]} color="#3F2D20" />
          ))}
        </group>

        {[-0.44, -0.24].map((sx, sIdx) => (
          <Box
            key={`shirt-${sIdx}`}
            size={[0.14, 0.76, 0.34]}
            pos={[sx, 1.46, 0.08]}
            color={sIdx === 0 ? "#D8D0C2" : "#7D90A2"}
          />
        ))}

        <Box size={[1.48, 0.04, 0.54]} pos={[0, 0.58, 0.06]} color="#644C39" />
        <Box size={[0.42, 0.18, 0.36]} pos={[-0.36, 0.69, 0.08]} color="#BFB4A2" />
        <Box size={[0.42, 0.16, 0.36]} pos={[0.28, 0.68, 0.08]} color="#7A887C" />

        <group position={[-0.80, 1.17, 0.34]} rotation={[0, -1.92, 0]}>
          <Box size={[0.76, 2.18, 0.04]} pos={[0.38, 0, 0]} color="#664D3A" />
          <Cyl r={0.016} h={0.18} pos={[0.68, 0.02, 0.04]} color="#C8AC72" />
        </group>
        <group position={[0.80, 1.17, 0.34]} rotation={[0, 1.84, 0]}>
          <Box size={[0.76, 2.18, 0.04]} pos={[-0.38, 0, 0]} color="#664D3A" />
          <Cyl r={0.016} h={0.18} pos={[-0.68, 0.02, 0.04]} color="#C8AC72" />
        </group>
      </group>

      <group position={[-2.35, 0, -1.78]} rotation={[0, 0.18, 0]}>
        <Box size={[0.56, 0.38, 0.44]} pos={[0, 0.19, 0]} color="#A89274" />
        <Box size={[0.57, 0.016, 0.08]} pos={[0, 0.384, 0]} color="#C8B494" shadow={false} />
      </group>

      <group position={[1.56, 0, -1.62]} rotation={[0, -0.44, 0]}>
        <Box size={[0.74, 1.78, 0.06]} pos={[0, 0.96, 0]} rot={[-0.08, 0, 0]} color="#5C4634" />
        <mesh position={[0, 0.96, 0.036]} rotation={[-0.08, 0, 0]} layers={LAYER_FX}>
          <planeGeometry args={[0.62, 1.64]} />
          <meshBasicMaterial color="#9BB0C2" transparent opacity={0.48} />
        </mesh>
        <Box size={[0.06, 0.92, 0.06]} pos={[0, 0.46, -0.24]} rot={[0.28, 0, 0]} color="#4B3829" />
      </group>

      <StuffedBookshelf pos={[-3.22, 0, -0.58]} rotY={Math.PI / 2} w={1.16} h={2.04} />
      <Box size={[2.15, 0.016, 1.48]} pos={[-0.18, 0.008, -0.95]} color="#766454" shadow={false} />
      <pointLight position={[1.25, 2.38, -0.85]} color="#FFE2AA" intensity={1.72} distance={6.4} decay={2} />

      <group position={[-2.14, 0, 1.56]}>
        <Box size={[0.58, 1.18, 0.36]} pos={[0, 0.59, 0]} color="#3A2C22" />
      </group>
    </group>
  );
};

export const SubwayPlatformSteppingBackBehindYellowLineSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const trainGlide = -6.5 + ((time * 4.8 + u * 4.0) % 15.0);

  return (
    <group>
      <Box size={[18.0, 0.34, 6.8]} pos={[0, -0.17, 0.45]} color="#4A4F58" />
      {Array.from({ length: 13 }).map((_, idx) => (
        <Box
          key={`ptile-${idx}`}
          size={[0.026, 0.01, 6.5]}
          pos={[-7.2 + idx * 1.2, 0.004, 0.45]}
          color="#383D45"
          shadow={false}
        />
      ))}

      <Box size={[17.8, 0.022, 0.26]} pos={[0, 0.011, -1.62]} color="#C8A24A" shadow={false} />
      {Array.from({ length: 28 }).map((_, tIdx) => (
        <Box
          key={`ytact-${tIdx}`}
          size={[0.42, 0.028, 0.19]}
          pos={[-6.75 + tIdx * 0.50, 0.014, -1.62]}
          color="#DFB858"
          shadow={false}
        />
      ))}

      <Box size={[18.5, 0.24, 3.6]} pos={[0, -0.58, -3.75]} color="#232830" />
      <Cyl r={0.035} h={18.2} pos={[0, -0.38, -2.95]} rot={[0, 0, Math.PI / 2]} color="#768292" />
      <Cyl r={0.035} h={18.2} pos={[0, -0.38, -3.95]} rot={[0, 0, Math.PI / 2]} color="#687484" />

      <group position={[trainGlide, -0.26, -3.45]}>
        {[-2.85, 0.0, 2.85].map((cx, cIdx) => (
          <group key={`mcar-${cIdx}`} position={[cx, 0, 0]}>
            <Box size={[2.68, 1.88, 1.24]} pos={[0, 0.94, 0]} color="#68788A" />
            <Box size={[2.70, 0.14, 1.26]} pos={[0, 0.62, 0]} color="#C89E5C" />
            {[-0.84, 0.0, 0.84].map((wx, wIdx) => (
              <mesh key={`mwin-${wIdx}`} position={[wx, 1.18, 0.63]} layers={LAYER_FX}>
                <planeGeometry args={[0.56, 0.54]} />
                <meshBasicMaterial color="#FFE6B4" />
              </mesh>
            ))}
          </group>
        ))}
      </group>

      <Box size={[18.5, 3.8, 0.32]} pos={[0, 1.45, -5.45]} color="#353D4A" />
      <Box size={[18.0, 0.18, 5.6]} pos={[0, 3.84, -0.35]} color="#38404C" />
      {[-4.2, 4.2].map((px, pIdx) => (
        <group key={`spillar-${pIdx}`} position={[px, 0, -0.95]}>
          <Box size={[0.42, 0.24, 0.42]} pos={[0, 0.12, 0]} color="#3D4552" />
          <Cyl r={0.14} h={3.58} pos={[0, 1.91, 0]} color="#525C6C" />
        </group>
      ))}

      <group position={[1.45, 2.86, -1.12]}>
        <Cyl r={0.025} h={0.86} pos={[-1.05, 0.56, 0]} color="#525C6C" />
        <Cyl r={0.025} h={0.86} pos={[1.05, 0.56, 0]} color="#525C6C" />
        <Box size={[2.46, 0.62, 0.18]} pos={[0, 0, 0]} color="#2D3542" />
        <mesh position={[0, 0, 0.10]} layers={LAYER_FX}>
          <planeGeometry args={[2.28, 0.46]} />
          <meshBasicMaterial color="#232B36" />
        </mesh>
        <mesh position={[-0.45, 0.08, 0.11]} layers={LAYER_FX}>
          <planeGeometry args={[1.06, 0.07]} />
          <meshBasicMaterial color="#E6BA6C" />
        </mesh>
        <mesh position={[-0.25, -0.10, 0.11]} layers={LAYER_FX}>
          <planeGeometry args={[1.46, 0.06]} />
          <meshBasicMaterial color="#88B49E" />
        </mesh>
      </group>

      <group position={[2.68, 0, 0.18]}>
        {[-0.68, 0.68].map((lx, lIdx) => (
          <Box key={`pbleg-${lIdx}`} size={[0.08, 0.44, 0.46]} pos={[lx, 0.22, 0]} color="#323944" />
        ))}
        <Box size={[1.58, 0.05, 0.48]} pos={[0, 0.45, 0]} color="#6E5540" />
      </group>

      <ProceduralNPC lane={[[-15.0, 0, 0.28], [15.0, 0, 0.28]]} speed={0.82} time={time + 1.8} seed={3861} />
      <ProceduralNPC lane={[[15.0, 0, 0.88], [-15.0, 0, 0.88]]} speed={0.76} time={time + 6.4} seed={3862} isBlank />
      <ProceduralNPC lane={[[-15.0, 0, -0.92], [15.0, 0, -0.92]]} speed={0.88} time={time + 11.2} seed={3863} isBlank />

      <pointLight position={[-0.45, 3.18, -0.25]} color="#FFE3B0" intensity={1.74} distance={7.2} decay={2} />
      <pointLight position={[2.25, 3.05, 0.65]} color="#DCE8F8" intensity={1.18} distance={6.5} decay={2} />

      <group position={[-2.24, 0, 1.78]}>
        <Cyl r={0.16} h={3.8} pos={[0, 1.9, 0]} color="#2A313C" />
      </group>
    </group>
  );
};

export const TeaHouseWindowWholeCeladonCupSet: React.FC<{ time: number }> = ({ time }) => {
  const steamRise = (time * 0.55) % 1;

  return (
    <group>
      <Box size={[8.6, 0.14, 6.6]} pos={[0, -0.07, -1.15]} color="#543F2E" />
      {Array.from({ length: 12 }).map((_, idx) => (
        <Box
          key={`tplank-${idx}`}
          size={[0.02, 0.008, 6.3]}
          pos={[-3.85 + idx * 0.7, 0.004, -1.15]}
          color="#3E2E22"
          shadow={false}
        />
      ))}
      <Box size={[8.6, 4.1, 0.18]} pos={[0, 2.02, -3.45]} color="#6E6254" />
      <Box size={[0.18, 4.1, 6.6]} pos={[-3.75, 2.02, -1.15]} color="#62574A" />
      <Box size={[0.18, 4.1, 6.6]} pos={[3.75, 2.02, -1.15]} color="#5D5246" />
      <RoomTrim w={8.2} d={6.3} h={4.0} backZ={-3.45} leftX={-3.75} color="#423124" />

      <group position={[-1.38, 1.98, -3.32]}>
        <mesh position={[0, 0, -0.85]} layers={LAYER_FX}>
          <planeGeometry args={[4.4, 2.6]} />
          <meshBasicMaterial color="#DFC69C" />
        </mesh>
        <PainterlyTree pos={[-0.45, -1.85, -0.58]} scale={1.12} seed={3871} mood="autumn" time={time} />
        <PainterlyTree pos={[0.92, -1.92, -0.68]} scale={0.98} seed={3872} mood="sunny" time={time} />
        <Box size={[2.76, 0.09, 0.18]} pos={[0, 0.94, 0.04]} color="#4D392A" />
        <Box size={[2.84, 0.10, 0.24]} pos={[0, -0.94, 0.06]} color="#5A4332" />
        <Box size={[0.09, 1.96, 0.18]} pos={[-1.34, 0, 0.04]} color="#4D392A" />
        <Box size={[0.09, 1.96, 0.18]} pos={[1.34, 0, 0.04]} color="#4D392A" />
        <Box size={[0.05, 1.88, 0.08]} pos={[0, 0, 0.04]} color="#5A4332" />
      </group>

      <group position={[1.98, 0, -2.85]}>
        <Box size={[1.76, 2.08, 0.42]} pos={[0, 1.04, 0]} color="#4E3A2B" />
        {[0.48, 1.02, 1.56].map((sy, sIdx) => (
          <group key={`tshelf-${sIdx}`} position={[0, sy, 0.02]}>
            <Box size={[1.66, 0.04, 0.38]} pos={[0, 0, 0]} color="#624936" />
            {[-0.52, -0.16, 0.20, 0.54].map((cx, cIdx) => (
              <Cyl
                key={`tcaddy-${cIdx}`}
                r={0.075}
                h={0.18 + ((sIdx + cIdx) % 2) * 0.05}
                pos={[cx, 0.11, 0.02]}
                color={(sIdx + cIdx) % 3 === 0 ? "#7E988C" : (sIdx + cIdx) % 3 === 1 ? "#C4A882" : "#8E624E"}
              />
            ))}
          </group>
        ))}
      </group>

      <group position={[0.16, 0, -0.88]}>
        <Box size={[1.26, 0.055, 0.64]} pos={[0, 0.74, 0]} color="#6E533D" />
        {[
          [-0.55, -0.26],
          [0.55, -0.26],
          [-0.55, 0.26],
          [0.55, 0.26],
        ].map(([lx, lz], idx) => (
          <Box key={`ttle-${idx}`} size={[0.06, 0.74, 0.06]} pos={[lx, 0.37, lz]} color="#523C2B" />
        ))}

        <group position={[0, 0, -0.46]}>
          <Box size={[0.46, 0.05, 0.44]} pos={[0, 0.45, 0]} color="#5C4432" />
          <Box size={[0.05, 0.45, 0.05]} pos={[-0.18, 0.225, -0.18]} color="#473426" />
          <Box size={[0.05, 0.45, 0.05]} pos={[0.18, 0.225, -0.18]} color="#473426" />
          <Box size={[0.05, 0.45, 0.05]} pos={[-0.18, 0.225, 0.18]} color="#473426" />
          <Box size={[0.05, 0.45, 0.05]} pos={[0.18, 0.225, 0.18]} color="#473426" />
          <Box size={[0.44, 0.44, 0.045]} pos={[0, 0.69, -0.20]} color="#5C4432" />
        </group>

        <Box size={[0.56, 0.025, 0.34]} pos={[0.02, 0.78, 0.06]} color="#9E825B" />
        <Cyl r={0.095} r2={0.078} h={0.13} pos={[-0.12, 0.855, 0.05]} color="#88A496" />
        <Cyl r={0.05} h={0.025} pos={[-0.12, 0.93, 0.05]} color="#7A9688" />
        <Cyl r={0.046} r2={0.038} h={0.075} pos={[0.12, 0.83, 0.08]} color="#9BB4A6" />
        <mesh position={[0.12, 0.90 + steamRise * 0.26, 0.08]} layers={LAYER_FX}>
          <circleGeometry args={[0.032 + steamRise * 0.028, 10]} />
          <meshBasicMaterial color="#FFF8E8" transparent opacity={(1 - steamRise) * 0.36} />
        </mesh>

        <Cyl r={0.01} h={1.08} pos={[0, 2.74, 0]} color="#352C24" />
        <Cyl r={0.22} h={0.24} pos={[0, 2.16, 0]} color="#DFCAA2" />
        <pointLight position={[0.18, 1.98, 0.38]} color="#FFDC9E" intensity={1.48} distance={5.6} decay={2} />
      </group>

      <group position={[-1.96, 0, 1.54]}>
        <Box size={[0.72, 2.85, 0.08]} pos={[0, 1.42, 0]} color="#3F2E22" />
        {Array.from({ length: 6 }).map((_, lIdx) => (
          <Box key={`lat-l-${lIdx}`} size={[0.64, 0.03, 0.09]} pos={[0, 0.55 + lIdx * 0.36, 0]} color="#4E3A2B" />
        ))}
      </group>
      <group position={[2.06, 0, 1.54]}>
        <Box size={[0.72, 2.85, 0.08]} pos={[0, 1.42, 0]} color="#3F2E22" />
        {Array.from({ length: 6 }).map((_, lIdx) => (
          <Box key={`lat-r-${lIdx}`} size={[0.64, 0.03, 0.09]} pos={[0, 0.55 + lIdx * 0.36, 0]} color="#4E3A2B" />
        ))}
      </group>
    </group>
  );
};

export const StoneBridgeOverlookUnburdenedBreezeSet: React.FC<{ time: number }> = ({ time }) => {
  const waterShimmer = Math.sin(time * 1.7) * 0.14;

  return (
    <group>
      <mesh position={[0, 6.2, -15.2]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#C8BC9E" />
      </mesh>
      <mesh position={[4.2, 4.4, -14.8]} layers={LAYER_FX}>
        <circleGeometry args={[0.96, 24]} />
        <meshBasicMaterial color="#FFF1C6" transparent opacity={0.88} />
      </mesh>

      <Box size={[22.0, 0.20, 11.5]} pos={[0, -1.25, -4.4]} color="#3E586B" />
      {[-3.2, -0.4, 2.5].map((rx, rIdx) => (
        <mesh
          key={`brip-${rIdx}`}
          position={[rx + waterShimmer, -1.13, -3.6 - rIdx * 0.75]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={[2.0, 0.32, 1]}
          layers={LAYER_FX}
        >
          <circleGeometry args={[0.64, 18]} />
          <meshBasicMaterial color="#FFE5AE" transparent opacity={0.28} />
        </mesh>
      ))}

      <Box size={[22.0, 0.42, 4.2]} pos={[0, -0.42, -8.65]} color="#5E5A52" />
      <UrbanApartmentFacade pos={[-4.2, 3.8, -9.45]} width={9.6} floors={3} cols={4} seed={3818} />
      <PainterlyTree pos={[2.35, -0.22, -7.45]} scale={1.42} seed={3885} mood="sunny" time={time} />
      <PainterlyTree pos={[5.45, -0.22, -7.85]} scale={1.34} seed={3886} mood="autumn" time={time} />
      <PainterlyTree pos={[-6.25, -0.22, -7.25]} scale={1.36} seed={3887} mood="autumn" time={time} />
      <OverheadWires spanX={16.5} y={4.45} zPositions={[-7.2, -8.4]} sag={0.22} />

      <group position={[0, 0, -0.95]}>
        <Box size={[13.6, 0.32, 2.85]} pos={[0, -0.04, 0]} color="#686258" />
        {Array.from({ length: 15 }).map((_, sIdx) => (
          <Box
            key={`bstone-${sIdx}`}
            size={[0.03, 0.012, 2.75]}
            pos={[-6.3 + sIdx * 0.9, 0.125, 0]}
            color="#524D45"
            shadow={false}
          />
        ))}
        {[-3.8, 0.0, 3.8].map((px, pIdx) => (
          <Box key={`bpier-${pIdx}`} size={[0.86, 1.35, 2.95]} pos={[px, -0.68, 0]} color="#57524A" />
        ))}

        <group position={[0, 0.12, -1.32]}>
          <Box size={[13.6, 0.14, 0.22]} pos={[0, 0.86, 0]} color="#746D62" />
          <Box size={[13.6, 0.16, 0.24]} pos={[0, 0.08, 0]} color="#5E584F" />
          {Array.from({ length: 17 }).map((_, bIdx) => (
            <Cyl
              key={`bal-${bIdx}`}
              r={0.048}
              r2={0.062}
              h={0.68}
              pos={[-6.0 + bIdx * 0.75, 0.48, 0]}
              color="#6A645A"
            />
          ))}
          {[-2.4, 2.4].map((nx, nIdx) => (
            <group key={`newel-${nIdx}`} position={[nx, 0, 0]}>
              <Box size={[0.38, 1.06, 0.38]} pos={[0, 0.53, 0]} color="#5C564D" />
              <Cyl r={0.03} h={0.58} pos={[0, 1.34, 0]} color="#2F353E" />
              <Box size={[0.22, 0.28, 0.22]} pos={[0, 1.72, 0]} color="#353C46" />
              <mesh position={[0, 1.72, 0.12]} layers={LAYER_FX}>
                <planeGeometry args={[0.14, 0.18]} />
                <meshBasicMaterial color="#FFE5AF" />
              </mesh>
            </group>
          ))}
        </group>
      </group>

      <group position={[2.15, -1.12, -4.35]} rotation={[0, -0.32, 0]}>
        <Box size={[1.64, 0.24, 0.58]} pos={[0, 0.08, 0]} color="#5C4432" />
        <Box size={[1.36, 0.05, 0.46]} pos={[0, 0.17, 0]} color="#473426" />
        <Box size={[0.14, 0.04, 0.50]} pos={[-0.28, 0.20, 0]} color="#745840" />
        <Box size={[0.14, 0.04, 0.50]} pos={[0.28, 0.20, 0]} color="#745840" />
      </group>

      <StreetLampProp pos={[-3.45, -0.22, -6.95]} height={3.55} lit />
      <ProceduralNPC lane={[[-14.0, -0.21, -7.15], [14.0, -0.21, -7.15]]} speed={0.74} time={time + 4.2} seed={3889} />
    </group>
  );
};
