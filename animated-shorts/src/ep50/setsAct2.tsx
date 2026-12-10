// EP50 Act II — Auteur Engine v3.1 (Penthouse 60F Glass Elevator Unmasking, Mahogany Boardroom, Surreal Magnifying Optical Lens & Mezzanine Overlook)
// Topic: "Thấu kính khuếch đại của quyền lực" (Power Amplification & Disinhibition — Dacher Keltner)
// Shots 07, 08, 10, 11 (Shot 09 is <PsychologyConceptPlate motif="magnifying-crown-core" />, Shot 12 is motif="unguarded-steward-key")
import React from "react";
import * as THREE from "three";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look, type V3 } from "../engine/Stage";
import {
  chiaroscuroWallLook,
  lonelyNightRoomLook,
  mutedOfficeLook,
  nostalgicDuskLook,
} from "../engine/ling/moods";
import {
  AtmosphericParticles3D,
  DeskClutterPack,
  DetailedCityWindow,
  DrinkMugProp,
  GlassElevatorCar3D,
  RoomTrim,
  StuffedBookshelf,
  SurrealClockworkGears,
  WallACUnit,
} from "../engine/ling/decor3d";

export const penthouseElevatorVestibuleLook: Look = {
  ...nostalgicDuskLook,
  fog: "#586276",
  fogNear: 7.0,
  fogFar: 30,
  sun: { pos: [-2.2, 5.2, 3.6], color: "#FFD69C", intensity: 1.48, shadow: 14 },
  hemi: { sky: "#A8B2C4", ground: "#545866", intensity: 0.83 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.38,
};

export const penthouseMahoganyBoardroomLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#4C5C74",
  fogNear: 6.8,
  fogFar: 29,
  sun: { pos: [2.0, 5.0, 3.4], color: "#F8D298", intensity: 1.44, shadow: 13 },
  hemi: { sky: "#8CA0BE", ground: "#564E56", intensity: 0.82 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.48,
  aperture: 0.40,
};

export const surrealOpticalLensThornLook: Look = {
  ...chiaroscuroWallLook,
  fog: "#4A433E",
  fogNear: 6.8,
  fogFar: 28,
  sun: { pos: [0.2, 5.6, 3.8], color: "#FFD08E", intensity: 1.46, shadow: 14 },
  hemi: { sky: "#B89E82", ground: "#4C4540", intensity: 0.79 },
  ambient: 0.18,
  exposure: 0.99,
  bloom: 0.52,
  aperture: 0.35,
};

export const executiveGlassMezzanineLook: Look = {
  ...mutedOfficeLook,
  fog: "#6C788A",
  fogNear: 6.6,
  fogFar: 28,
  sun: { pos: [-2.4, 5.2, 3.2], color: "#E6D4B2", intensity: 1.40, shadow: 14 },
  hemi: { sky: "#A6B4C6", ground: "#545E6E", intensity: 0.82 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.44,
  aperture: 0.38,
};

/** Brushed-brass linear architectural chandelier with frosted warm glass globes (zero cone triangles!) */
const PenthouseLinearBrassChandelier: React.FC<{ pos: V3; span?: number; intensity?: number }> = ({
  pos,
  span = 1.96,
  intensity = 2.9,
}) => (
  <group position={pos}>
    <Cyl r={0.010} h={0.86} pos={[-span * 0.36, 0.43, 0]} color="#8C7248" />
    <Cyl r={0.010} h={0.86} pos={[span * 0.36, 0.43, 0]} color="#8C7248" />
    <Box size={[span, 0.045, 0.055]} pos={[0, 0, 0]} color="#C49E5C" />
    {[-0.72, -0.24, 0.24, 0.72].map((gx, gIdx) => (
      <group key={`globe-${gIdx}`} position={[gx * (span / 1.96), -0.06, 0]}>
        <Cyl r={0.028} h={0.04} pos={[0, 0.03, 0]} color="#A68448" />
        <mesh layers={LAYER_FX}>
          <sphereGeometry args={[0.082, 14, 12]} />
          <meshBasicMaterial color="#FFF2CA" />
        </mesh>
        <mesh layers={LAYER_FX}>
          <sphereGeometry args={[0.24, 14, 10]} />
          <meshBasicMaterial color="#FFD894" transparent opacity={0.18} depthWrite={false} />
        </mesh>
      </group>
    ))}
    <pointLight position={[0, -0.18, 0.08]} color="#F8CA82" intensity={intensity} distance={6.4} decay={1.8} />
  </group>
);

/** Floor-to-ceiling Penthouse 60F panoramic nocturnal curtain wall (mullions strictly away from x=0!) */
const PanoramicPenthouseSkylineWall: React.FC<{ z: number; time: number }> = ({ z, time }) => {
  const towers = [
    { x: -3.2, w: 0.95, h: 2.35, c: "#3B4E70" },
    { x: -2.1, w: 1.08, h: 2.85, c: "#334666" },
    { x: -0.9, w: 1.16, h: 3.18, c: "#2E405E" },
    { x: 0.4, w: 1.12, h: 2.74, c: "#354868" },
    { x: 1.7, w: 1.04, h: 3.05, c: "#314362" },
    { x: 2.9, w: 0.96, h: 2.42, c: "#3D5174" },
  ];
  const beaconPulse = 0.5 + 0.5 * Math.sin(time * 3.2);
  return (
    <group position={[0, 0, z]}>
      {/* 68x24 nocturnal penthouse horizon sky plane */}
      <mesh position={[0, 8.6, -16]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#4C6388" />
      </mesh>
      <mesh position={[0, 1.4, -15.8]} layers={LAYER_FX}>
        <planeGeometry args={[36, 4.2]} />
        <meshBasicMaterial color="#7C98C4" transparent opacity={0.22} />
      </mesh>

      {/* Distant glowing high-rise silhouettes viewed from the 60th floor */}
      {towers.map((tw, tIdx) => (
        <group key={`ptower-${tIdx}`} position={[tw.x * 1.45, tw.h * 0.5 - 0.35, -7.2 - (tIdx % 2) * 1.6]}>
          <mesh layers={LAYER_FX}>
            <planeGeometry args={[tw.w * 1.25, tw.h * 1.35]} />
            <meshBasicMaterial color={tw.c} />
          </mesh>
          {[0, 1, 2, 3].map((row) =>
            [-0.28, 0.04, 0.30].map((wx, cIdx) => (
              <mesh
                key={`win-${row}-${cIdx}`}
                position={[wx, -0.55 + row * 0.42, 0.02]}
                layers={LAYER_FX}
              >
                <planeGeometry args={[0.14, 0.11]} />
                <meshBasicMaterial
                  color={(tIdx + row + cIdx) % 2 === 0 ? "#FFE296" : "#A6C6E4"}
                  transparent
                  opacity={0.78}
                />
              </mesh>
            ))
          )}
          {tIdx % 2 === 1 ? (
            <mesh position={[0, tw.h * 0.68 + 0.08, 0.03]} layers={LAYER_FX}>
              <circleGeometry args={[0.045, 10]} />
              <meshBasicMaterial color="#F25C4C" transparent opacity={0.45 + beaconPulse * 0.5} />
            </mesh>
          ) : null}
        </group>
      ))}

      {/* Architectural curtain-wall framing: low stone sill + mullions at x = ±3.6, ±1.82 (ZERO center mullion!) */}
      <Box size={[9.6, 0.28, 0.24]} pos={[0, 0.14, 0]} color="#5C6676" />
      <Box size={[9.6, 0.26, 0.24]} pos={[0, 3.64, 0]} color="#4A5362" />
      {[-3.64, -1.82, 1.82, 3.64].map((mx, mIdx) => (
        <Box key={`mull-${mIdx}`} size={[0.11, 3.42, 0.16]} pos={[mx, 1.86, 0]} color="#3E4756" />
      ))}
      <Box size={[7.4, 0.07, 0.12]} pos={[0, 2.76, 0]} color="#465060" />
      <mesh position={[0, 1.86, 0.04]} layers={LAYER_FX}>
        <planeGeometry args={[7.2, 3.24]} />
        <meshBasicMaterial color="#B8D0EA" transparent opacity={0.11} depthWrite={false} />
      </mesh>
    </group>
  );
};

/** Suspended Colossal Brass & Crystal Convex Magnifying-Lens Dome for Surreal Amplification Mindscapes */
const ColossalOpticalMagnifyingLensDome: React.FC<{
  pos: V3;
  time: number;
  beamColor?: string;
}> = ({ pos, time, beamColor = "#FFD48C" }) => {
  const slowSpin = time * 0.18;
  return (
    <group position={pos}>
      {/* Suspension iron chains & gimbal fork from ceiling */}
      <Cyl r={0.022} h={1.65} pos={[-1.42, 0.86, 0]} color="#525A68" />
      <Cyl r={0.022} h={1.65} pos={[1.42, 0.86, 0]} color="#525A68" />
      <Cyl r={0.045} h={0.16} pos={[-1.36, 0, 0]} rot={[0, 0, Math.PI / 2]} color="#C49C58" />
      <Cyl r={0.045} h={0.16} pos={[1.36, 0, 0]} rot={[0, 0, Math.PI / 2]} color="#C49C58" />

      {/* Outer calibrated brass vernier bezel ring (radius 1.28m, tilted slightly toward camera for clear readability) */}
      <group rotation={[1.28, 0, 0]}>
        <mesh castShadow>
          <torusGeometry args={[1.28, 0.075, 12, 40]} />
          <meshStandardMaterial color="#C89E58" roughness={0.56} metalness={0.22} />
        </mesh>
        <mesh rotation={[0, 0, slowSpin]}>
          <torusGeometry args={[1.14, 0.032, 10, 36]} />
          <meshStandardMaterial color="#9E7B42" roughness={0.62} />
        </mesh>
        {/* 12 optical degree calibration ticks around brass lens rim */}
        {Array.from({ length: 12 }).map((_, tIdx) => {
          const ang = (tIdx / 12) * Math.PI * 2 + slowSpin;
          return (
            <Box
              key={`ltick-${tIdx}`}
              size={[0.036, 0.12, 0.04]}
              pos={[Math.cos(ang) * 1.21, Math.sin(ang) * 1.21, 0.03]}
              rot={[0, 0, ang + Math.PI / 2]}
              color="#EAD096"
            />
          );
        })}
        {/* Curved convex optical glass dome cap on LAYER_FX */}
        <mesh position={[0, 0, -0.26]} rotation={[Math.PI / 2, 0, 0]} layers={LAYER_FX}>
          <sphereGeometry args={[1.24, 24, 16, 0, Math.PI * 2, 0, 0.72]} />
          <meshBasicMaterial color="#CBE4F8" transparent opacity={0.26} side={THREE.DoubleSide} depthWrite={false} />
        </mesh>
        <mesh position={[-0.36, 0.34, 0.08]} layers={LAYER_FX}>
          <circleGeometry args={[0.22, 18]} />
          <meshBasicMaterial color="#FFF8E8" transparent opacity={0.32} side={THREE.DoubleSide} />
        </mesh>
      </group>

      {/* Soft layered volumetric focus glow spheres beneath lens (ZERO hard coneGeometry!) */}
      {[0.45, 0.95, 1.48].map((dy, gIdx) => (
        <mesh key={`focus-orb-${gIdx}`} position={[0, -dy, 0]} layers={LAYER_FX}>
          <sphereGeometry args={[0.42 + gIdx * 0.16, 16, 12]} />
          <meshBasicMaterial color={beamColor} transparent opacity={0.11 - gIdx * 0.025} depthWrite={false} />
        </mesh>
      ))}
      <pointLight position={[0, -0.35, 0.15]} color={beamColor} intensity={3.8} distance={7.2} decay={1.7} />
    </group>
  );
};

/** Shot 07 — Penthouse 60F Marble Vestibule & Brass-Framed `<GlassElevatorCar3D>` Doors Sliding Open */
export const PenthouseElevatorBoardroomUnmaskingSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const doorOpen = Math.min(1, u * 1.55);
  return (
    <group>
      {/* Travertine stone penthouse lobby floor with inlaid brass compass border */}
      <Box size={[11.6, 0.22, 9.2]} pos={[0, -0.11, -1.2]} color="#9A9288" />
      <Box size={[3.6, 0.012, 4.4]} pos={[0, 0.006, -0.5]} color="#857B70" shadow={false} />
      <mesh position={[0, 0.012, -0.25]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <ringGeometry args={[0.92, 0.97, 36]} />
        <meshBasicMaterial color="#C8A25E" />
      </mesh>
      <mesh position={[0, 0.012, -0.25]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <ringGeometry args={[0.52, 0.55, 32]} />
        <meshBasicMaterial color="#C8A25E" />
      </mesh>

      {/* Panoramic night skyline behind the glass elevator shaft */}
      <PanoramicPenthouseSkylineWall z={-4.15} time={time} />

      {/* Flanking Penthouse Walnut Acoustic Slat Piers (left x in [-4.8, -1.65], right x in [+1.65, +4.8]) */}
      {([-1, 1] as const).map((side) => (
        <group key={`pier-${side}`} position={[side * 3.18, 0, -2.15]}>
          <Box size={[2.95, 3.76, 0.34]} pos={[0, 1.88, 0]} color="#68503E" />
          {Array.from({ length: 14 }).map((_, sIdx) => (
            <Box
              key={`slat-${sIdx}`}
              size={[0.06, 3.48, 0.05]}
              pos={[-1.24 + sIdx * 0.19, 1.84, 0.19]}
              color="#7E624C"
            />
          ))}
          {/* Warm architectural brass wall sconce */}
          <Box size={[0.12, 0.46, 0.08]} pos={[-side * 0.96, 2.04, 0.22]} color="#C8A25E" />
          <mesh position={[-side * 0.96, 2.04, 0.27]} layers={LAYER_FX}>
            <planeGeometry args={[0.07, 0.38]} />
            <meshBasicMaterial color="#FFF0C4" />
          </mesh>
        </group>
      ))}

      {/* Center Penthouse `<GlassElevatorCar3D>` docked flush at Floor 60 (`z = -2.15`, doors at `z = -1.20`) */}
      <GlassElevatorCar3D pos={[0, 0, -2.15]} doorOpen={doorOpen} floorProgress={1.0} />

      {/* Left & Right Executive Console Credenzas with Architectural Tower Scale-Models */}
      <group position={[-2.95, 0, -0.65]} rotation={[0, 0.36, 0]}>
        <Box size={[1.38, 0.82, 0.46]} pos={[0, 0.41, 0]} color="#5C4636" />
        <Box size={[1.42, 0.045, 0.50]} pos={[0, 0.84, 0]} color="#C6BCAE" />
        {[-0.44, 0.44].map((dx, dIdx) => (
          <Box key={`ldoor-${dIdx}`} size={[0.62, 0.68, 0.03]} pos={[dx, 0.41, 0.24]} color="#4E3B2D" />
        ))}
        {/* Acrylic & wood architectural tower maquette */}
        <Box size={[0.42, 0.04, 0.32]} pos={[0, 0.88, 0]} color="#485260" />
        <Box size={[0.14, 0.46, 0.14]} pos={[-0.06, 1.13, 0]} color="#DCE6F0" />
        <Box size={[0.11, 0.32, 0.11]} pos={[0.10, 1.06, 0.04]} color="#B8C8DA" />
        <Box size={[0.08, 0.22, 0.09]} pos={[-0.14, 1.01, 0.08]} color="#9FB4CA" />
      </group>
      <group position={[2.95, 0, -0.65]} rotation={[0, -0.36, 0]}>
        <Box size={[1.38, 0.82, 0.46]} pos={[0, 0.41, 0]} color="#5C4636" />
        <Box size={[1.42, 0.045, 0.50]} pos={[0, 0.84, 0]} color="#C6BCAE" />
        {[-0.44, 0.44].map((dx, dIdx) => (
          <Box key={`rdoor-${dIdx}`} size={[0.62, 0.68, 0.03]} pos={[dx, 0.41, 0.24]} color="#4E3B2D" />
        ))}
        <Cyl r={0.09} r2={0.06} h={0.28} pos={[-0.24, 1.00, 0]} color="#C4A060" />
        <Box size={[0.34, 0.06, 0.24]} pos={[0.22, 0.89, 0]} color="#4B5F76" />
        <Box size={[0.30, 0.05, 0.21]} pos={[0.22, 0.945, 0]} rot={[0, 0.08, 0]} color="#8C6252" />
      </group>

      {/* Travertine side walls, coffered Penthouse ceiling soffit & framed abstract gouache diptychs */}
      <Box size={[0.24, 3.84, 9.2]} pos={[-4.75, 1.92, -1.2]} color="#8E857A" />
      <Box size={[0.24, 3.84, 9.2]} pos={[4.75, 1.92, -1.2]} color="#8E857A" />
      <Box size={[9.4, 0.22, 5.6]} pos={[0, 3.74, -0.8]} color="#7D746A" />
      <Box size={[6.2, 0.10, 3.4]} pos={[0, 3.62, -0.8]} color="#685F56" />
      <mesh position={[0, 3.56, -0.8]} rotation={[Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <planeGeometry args={[5.8, 3.0]} />
        <meshBasicMaterial color="#FFE5B2" transparent opacity={0.18} />
      </mesh>

      {/* Flanking brass reception stanchions wide on left & right (x = ±2.18 -> 4.36m open center carpet!) */}
      {([-1, 1] as const).map((side) => (
        <group key={`stanchion-${side}`}>
          {[-1.35, -0.25].map((sz, sIdx) => (
            <group key={`post-${sIdx}`} position={[side * 2.18, 0, sz]}>
              <Cyl r={0.13} h={0.035} pos={[0, 0.018, 0]} color="#B89252" />
              <Cyl r={0.022} h={0.88} pos={[0, 0.46, 0]} color="#CFA864" />
              <mesh position={[0, 0.92, 0]}>
                <sphereGeometry args={[0.042, 12, 10]} />
                <meshStandardMaterial color="#DFBA76" roughness={0.5} />
              </mesh>
            </group>
          ))}
          <Cyl
            r={0.016}
            h={1.12}
            pos={[side * 2.18, 0.78, -0.80]}
            rot={[Math.PI / 2, 0, 0]}
            color="#8A4842"
          />
          {/* Framed abstract gouache artwork on side travertine walls (zero text!) */}
          <group position={[side * 4.58, 1.88, -0.65]} rotation={[0, -side * (Math.PI / 2), 0]}>
            <Box size={[1.42, 0.98, 0.05]} pos={[0, 0, 0]} color="#5A4535" />
            <mesh position={[0, 0, 0.03]} layers={LAYER_FX}>
              <planeGeometry args={[1.28, 0.84]} />
              <meshBasicMaterial color="#D8CFC0" />
            </mesh>
            <mesh position={[-0.24, 0.08, 0.034]} layers={LAYER_FX}>
              <planeGeometry args={[0.48, 0.46]} />
              <meshBasicMaterial color="#586E86" />
            </mesh>
            <mesh position={[0.26, -0.06, 0.036]} layers={LAYER_FX}>
              <circleGeometry args={[0.22, 20]} />
              <meshBasicMaterial color="#C68E58" />
            </mesh>
          </group>
        </group>
      ))}

      <PenthouseLinearBrassChandelier pos={[0, 2.94, -0.35]} span={2.15} intensity={3.0} />
      <AtmosphericParticles3D variant="dust-motes" count={18} span={[5.2, 2.6, 4.0]} center={[0, 1.5, -1.0]} time={time} seed={5007} />
    </group>
  );
};

/** Shot 08 — Penthouse 60F Long Mahogany Boardroom Table (Zero Table-Body Clipping!) */
export const PenthouseMahoganyBoardroomDismissalSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const tableW = 2.04;
  const tableD = 0.68;
  return (
    <group>
      {/* Herringbone walnut floor + woven wool boardroom carpet */}
      <Box size={[12.2, 0.22, 8.6]} pos={[0, -0.11, -0.8]} color="#7A604C" />
      <Box size={[3.65, 0.016, 2.15]} pos={[0, 0.008, -0.82]} color="#687282" shadow={false} />
      <Box size={[3.48, 0.018, 1.98]} pos={[0, 0.010, -0.82]} color="#7D8898" shadow={false} />

      <PanoramicPenthouseSkylineWall z={-2.75} time={time} />
      <Box size={[0.24, 3.8, 8.6]} pos={[-4.55, 1.9, -0.8]} color="#6D5542" />
      <Box size={[0.24, 3.8, 8.6]} pos={[4.55, 1.9, -0.8]} color="#6D5542" />
      <RoomTrim w={9.1} d={8.4} h={3.72} backZ={-2.75} leftX={-4.55} color="#544032" />

      {/* Left & Right executive furniture: tall mahogany bookcase, AC unit & refreshment credenza */}
      <StuffedBookshelf pos={[-3.68, 0, -1.92]} rotY={0.34} w={1.18} h={2.12} />
      <WallACUnit pos={[3.95, 2.96, -1.65]} rotY={-Math.PI / 2} />
      <group position={[3.52, 0, -1.86]} rotation={[0, -0.32, 0]}>
        <Box size={[1.46, 0.84, 0.46]} pos={[0, 0.42, 0]} color="#624B3A" />
        <Box size={[1.50, 0.04, 0.50]} pos={[0, 0.86, 0]} color="#CFC6B8" />
        <Cyl r={0.075} r2={0.045} h={0.26} pos={[-0.36, 1.01, 0]} color="#C8E0F2" />
        <Cyl r={0.036} h={0.09} pos={[-0.14, 0.925, 0.06]} color="#DCEAF6" />
        <Cyl r={0.036} h={0.09} pos={[0.02, 0.925, -0.04]} color="#DCEAF6" />
        <DrinkMugProp pos={[0.38, 0.88, 0.02]} seed={5008} steam={true} time={time} />
      </group>

      {/* OPEN-UNDERNEATH 4-LEGGED MAHOGANY BOARDROOM TABLE at [0, 0, -0.82] (tableW=2.04 -> ±1.02, tableD=0.68 -> z in [-1.16, -0.48]) */}
      <group position={[0, 0, -0.82]}>
        <Box size={[tableW, 0.06, tableD]} pos={[0, 0.725, 0]} color="#684836" />
        <Box size={[tableW - 0.14, 0.025, 0.24]} pos={[0, 0.76, 0]} color="#4A362A" />
        {([-0.94, 0.94] as const).map((lx) =>
          ([-0.27, 0.27] as const).map((lz, zIdx) => (
            <Box key={`bleg-${lx}-${zIdx}`} size={[0.065, 0.70, 0.065]} pos={[lx, 0.35, lz]} color="#4E3628" />
          ))
        )}

        {/* Head Executive Leather Chair at x = -1.24 & Subordinate Right-End Chair at x = +1.24 (hips at ±1.18, 16cm outside ±1.02!) */}
        <group position={[-1.24, 0, 0]}>
          <Box size={[0.44, 0.06, 0.44]} pos={[0, 0.44, 0]} color="#3E4654" />
          <Box size={[0.07, 0.64, 0.44]} pos={[-0.20, 0.76, 0]} rot={[0, 0, 0.08]} color="#3E4654" />
          <Cyl r={0.035} h={0.36} pos={[0, 0.22, 0]} color="#7D8694" />
          <Box size={[0.46, 0.04, 0.06]} pos={[0, 0.04, 0]} color="#687280" />
          <Box size={[0.06, 0.04, 0.46]} pos={[0, 0.04, 0]} color="#687280" />
        </group>
        <group position={[1.24, 0, 0]}>
          <Box size={[0.42, 0.055, 0.42]} pos={[0, 0.44, 0]} color="#4B5666" />
          <Box size={[0.06, 0.48, 0.42]} pos={[0.19, 0.70, 0]} rot={[0, 0, -0.06]} color="#4B5666" />
          <Cyl r={0.032} h={0.36} pos={[0, 0.22, 0]} color="#788290" />
          <Box size={[0.44, 0.04, 0.06]} pos={[0, 0.04, 0]} color="#646E7C" />
          <Box size={[0.06, 0.04, 0.44]} pos={[0, 0.04, 0]} color="#646E7C" />
        </group>

        {/* Two Rear Board Chairs at z = -0.52 relative (-1.34 world; characters sit at z = -1.28 world, 12cm behind -1.16!) */}
        {([-0.38, 0.38] as const).map((cx, cIdx) => (
          <group key={`rchair-${cIdx}`} position={[cx, 0, -0.52]}>
            <Box size={[0.42, 0.055, 0.42]} pos={[0, 0.44, 0]} color="#465060" />
            <Box size={[0.42, 0.54, 0.06]} pos={[0, 0.72, -0.19]} color="#465060" />
            <Cyl r={0.032} h={0.36} pos={[0, 0.22, 0]} color="#788290" />
            <Box size={[0.42, 0.04, 0.06]} pos={[0, 0.04, 0]} color="#646E7C" />
          </group>
        ))}

        {/* Leather blotters, brass microphone pods, crystal water glasses & rejected report pages scattered at right end */}
        <Box size={[0.32, 0.012, 0.40]} pos={[-0.74, 0.762, 0]} color="#363E4A" shadow={false} />
        <Cyl r={0.034} h={0.085} pos={[-0.64, 0.80, -0.18]} color="#CFE4F4" />
        <Box size={[0.28, 0.012, 0.34]} pos={[-0.38, 0.762, -0.12]} color="#363E4A" shadow={false} />
        <Box size={[0.28, 0.012, 0.34]} pos={[0.38, 0.762, -0.12]} color="#363E4A" shadow={false} />
        {/* Rejected paper report sheets pushed dismissively across right table edge */}
        <Box size={[0.24, 0.014, 0.30]} pos={[0.74, 0.764, 0.06]} rot={[0, 0.24, 0]} color="#F2ECE0" shadow={false} />
        <Box size={[0.22, 0.010, 0.28]} pos={[0.84, 0.772, -0.05]} rot={[0, -0.32, 0]} color="#EAE3D5" shadow={false} />
        {/* Brass conference speakerphone pod & twin fountain pens in center */}
        <Box size={[0.20, 0.024, 0.16]} pos={[0.02, 0.768, 0.02]} color="#424B58" />
        <Cyl r={0.006} h={0.14} pos={[-0.62, 0.772, 0.14]} rot={[0, 0.32, Math.PI / 2]} color="#C8A25E" />
      </group>

      {/* Left wall architectural presentation board (abstract gouache bar chart blocks, ZERO pasted text!) */}
      <group position={[-4.36, 1.78, -0.75]} rotation={[0, Math.PI / 2, 0]}>
        <Box size={[1.82, 1.14, 0.06]} pos={[0, 0, 0]} color="#544032" />
        <mesh position={[0, 0, 0.035]} layers={LAYER_FX}>
          <planeGeometry args={[1.68, 1.00]} />
          <meshBasicMaterial color="#EAE3D6" />
        </mesh>
        {[-0.54, -0.26, 0.02, 0.30, 0.56].map((bx, bIdx) => {
          const bh = 0.22 + ((bIdx * 3 + 1) % 4) * 0.14;
          return (
            <mesh key={`bar-${bIdx}`} position={[bx, -0.32 + bh / 2, 0.04]} layers={LAYER_FX}>
              <planeGeometry args={[0.16, bh]} />
              <meshBasicMaterial color={bIdx === 4 ? "#B85C4E" : "#5B7490"} />
            </mesh>
          );
        })}
        <Box size={[1.52, 0.04, 0.09]} pos={[0, -0.54, 0.06]} color="#8C6E4E" />
      </group>

      {/* Foreground right brass tea-service trolley & pleated curtain stacks flanking window */}
      <group position={[2.68, 0, 0.42]} rotation={[0, -0.45, 0]}>
        <Box size={[0.68, 0.035, 0.44]} pos={[0, 0.68, 0]} color="#684E3C" />
        <Box size={[0.68, 0.035, 0.44]} pos={[0, 0.26, 0]} color="#684E3C" />
        {([-0.30, 0.30] as const).map((tx) =>
          ([-0.18, 0.18] as const).map((tz, zIdx) => (
            <group key={`tleg-${tx}-${zIdx}`} position={[tx, 0, tz]}>
              <Cyl r={0.014} h={0.68} pos={[0, 0.36, 0]} color="#C49E5A" />
              <Cyl r={0.036} h={0.025} pos={[0, 0.036, 0]} rot={[0, 0, Math.PI / 2]} color="#38404C" />
            </group>
          ))
        )}
        <Cyl r={0.08} r2={0.06} h={0.18} pos={[-0.14, 0.79, 0]} color="#D6CEC0" />
        <Box size={[0.26, 0.06, 0.20]} pos={[0.16, 0.32, 0]} color="#52667C" />
      </group>
      {([-3.98, 3.98] as const).map((cx, cIdx) => (
        <group key={`bdrape-${cIdx}`} position={[cx, 1.84, -2.54]}>
          {[0, 1, 2, 3].map((fIdx) => (
            <Box
              key={fIdx}
              size={[0.14, 3.38, 0.10 + (fIdx % 2) * 0.04]}
              pos={[(fIdx - 1.5) * 0.12, 0, (fIdx % 2) * 0.03]}
              color={fIdx % 2 === 0 ? "#5C687C" : "#4E586A"}
            />
          ))}
        </group>
      ))}

      <PenthouseLinearBrassChandelier pos={[0, 2.78, -0.82]} span={2.10} intensity={3.1} />
    </group>
  );
};

/** Shot 10 — Surreal Mindscape #2: Colossal Optical Magnifying-Lens Dome & `<SurrealClockworkGears>` Amplifying a Jagged Black Thorn */
export const SurrealOpticalLensThornCoreSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const thornScale = 1.08 + u * 0.52;
  return (
    <group>
      {/* 68x24 warm chiaroscuro ochre-umber mindscape backdrop */}
      <mesh position={[0, 9.0, -21]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#584E48" />
      </mesh>

      {/* Circular stone & inlaid brass astrolabe floor */}
      <Box size={[24, 0.20, 22]} pos={[0, -0.10, -3]} color="#685E56" />
      <Cyl r={3.2} h={0.04} pos={[0, 0.02, -0.85]} color="#7D7064" />
      {[1.15, 2.05, 2.95].map((rad, rIdx) => (
        <mesh key={`aring-${rIdx}`} position={[0, 0.045, -0.85]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
          <ringGeometry args={[rad, rad + 0.035, 44]} />
          <meshBasicMaterial color="#C8A05E" transparent opacity={0.72} />
        </mesh>
      ))}
      {/* Radial brass compass spokes inlaid on astrolabe platform */}
      {[0, 1, 2, 3, 4, 5].map((spIdx) => (
        <Box
          key={`spoke-${spIdx}`}
          size={[5.9, 0.008, 0.028]}
          pos={[0, 0.043, -0.85]}
          rot={[0, (spIdx * Math.PI) / 6, 0]}
          color="#B69052"
          shadow={false}
        />
      ))}

      {/* Perimeter semicircle of 4 weathered stone pedestals holding unlatched iron shackles (wide clear of center!) */}
      {[
        [-2.75, -0.55],
        [-2.35, -2.15],
        [2.35, -2.15],
        [2.75, -0.55],
      ].map(([px, pz], pIdx) => (
        <group key={`ped-${pIdx}`} position={[px, 0, pz]}>
          <Box size={[0.54, 0.14, 0.54]} pos={[0, 0.07, 0]} color="#5C524A" />
          <Cyl r={0.18} r2={0.21} h={0.96} pos={[0, 0.62, 0]} color="#74685E" />
          <Box size={[0.48, 0.08, 0.48]} pos={[0, 1.14, 0]} color="#685C52" />
          <mesh position={[0, 1.28, 0]} rotation={[0.4, pIdx * 0.8, 0.3]}>
            <torusGeometry args={[0.11, 0.022, 8, 18, Math.PI * 1.35]} />
            <meshStandardMaterial color="#4A525E" roughness={0.78} />
          </mesh>
        </group>
      ))}

      {/* Towering background chiaroscuro shadow-screen arch + `<SurrealClockworkGears>` */}
      <Box size={[7.6, 4.8, 0.24]} pos={[0, 2.4, -3.45]} color="#A8947E" />
      <Box size={[0.36, 4.8, 0.42]} pos={[-3.68, 2.4, -3.32]} color="#7A6858" />
      <Box size={[0.36, 4.8, 0.42]} pos={[3.68, 2.4, -3.32]} color="#7A6858" />
      <SurrealClockworkGears pos={[0, 2.85, -4.55]} scale={1.12} time={time} tint="#B68E54" />

      {/* Suspended Colossal Convex Magnifying-Lens Crown directly above hero (`[0, 2.86, -0.85]`) */}
      <ColossalOpticalMagnifyingLensDome pos={[0, 2.86, -0.85]} time={time} beamColor="#FFD086" />

      {/* MAGNIFIED JAGGED DARK THORN MONUMENT & CAST WALL SHADOW projected behind Khải (`z = -2.55`)! */}
      <group position={[0, 0.04, -2.55]} scale={[thornScale, thornScale, thornScale]}>
        <Cyl r={0.26} r2={0.035} h={2.28} pos={[0, 1.14, 0]} rot={[0, 0, -0.06]} color="#2A282E" />
        <Cyl r={0.16} r2={0.024} h={1.48} pos={[-0.38, 0.86, 0.06]} rot={[0, 0, 0.56]} color="#322F36" />
        <Cyl r={0.15} r2={0.022} h={1.42} pos={[0.42, 0.94, -0.04]} rot={[0, 0, -0.52]} color="#322F36" />
        <Cyl r={0.11} r2={0.018} h={0.96} pos={[-0.26, 1.54, 0.04]} rot={[0, 0, 0.72]} color="#2A282E" />
        <Cyl r={0.11} r2={0.018} h={0.92} pos={[0.28, 1.62, -0.02]} rot={[0, 0, -0.68]} color="#2A282E" />
        <Cyl r={0.09} r2={0.016} h={0.84} pos={[-0.52, 0.48, 0.08]} rot={[0, 0, 0.88]} color="#343038" />
        <Cyl r={0.09} r2={0.016} h={0.84} pos={[0.54, 0.52, -0.06]} rot={[0, 0, -0.86]} color="#343038" />
      </group>

      <AtmosphericParticles3D variant="dust-motes" count={26} span={[5.6, 3.4, 4.2]} center={[0, 1.7, -1.4]} time={time} seed={5010} />
    </group>
  );
};

/** Shot 11 — Executive Corner Glass Mezzanine Overlooking Late-Night Junior Cubicles */
export const ExecutiveGlassMezzanineOverlookSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      {/* LOWER OPEN-PLAN OFFICE PIT (`y = 0.0, z in [-4.8, -1.0]`) */}
      <Box size={[11.4, 0.22, 5.2]} pos={[0, -0.11, -3.1]} color="#76808E" />
      <Box size={[11.4, 4.2, 0.24]} pos={[0, 2.1, -5.35]} color="#8C96A4" />
      <Box size={[0.24, 4.2, 8.8]} pos={[-4.65, 2.1, -1.8]} color="#828C9A" />
      <Box size={[0.24, 4.2, 8.8]} pos={[4.65, 2.1, -1.8]} color="#828C9A" />

      <DetailedCityWindow pos={[-2.35, 2.15, -5.20]} w={2.4} h={1.95} skyColor="#4B6286" curtainColor="#5E6A80" isNight={true} />
      <DetailedCityWindow pos={[2.35, 2.15, -5.20]} w={2.4} h={1.95} skyColor="#4B6286" curtainColor="#5E6A80" isNight={true} />

      {/* Lower-pit 4-drawer steel filing cabinets, shared office copier & water cooler */}
      <group position={[-3.95, 0, -3.65]} rotation={[0, Math.PI / 2, 0]}>
        {[-0.36, 0.36].map((fx, fIdx) => (
          <group key={`fcab-${fIdx}`} position={[fx, 0, 0]}>
            <Box size={[0.64, 1.44, 0.56]} pos={[0, 0.72, 0]} color="#647080" />
            {[0.24, 0.58, 0.92, 1.26].map((dy, dIdx) => (
              <Box key={dIdx} size={[0.56, 0.28, 0.03]} pos={[0, dy, 0.29]} color="#586474" />
            ))}
          </group>
        ))}
      </group>
      <group position={[3.72, 0, -3.85]} rotation={[0, -0.45, 0]}>
        <Box size={[0.78, 0.88, 0.62]} pos={[0, 0.44, 0]} color="#C8C4BA" />
        <Box size={[0.82, 0.10, 0.64]} pos={[0, 0.93, 0]} color="#545E6C" />
        <mesh position={[0.28, 0.99, 0.24]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
          <circleGeometry args={[0.022, 10]} />
          <meshBasicMaterial color="#72DC96" />
        </mesh>
        {/* Office water cooler beside copier */}
        <Box size={[0.34, 0.92, 0.34]} pos={[-0.72, 0.46, 0.08]} color="#D8D4CA" />
        <Cyl r={0.13} h={0.38} pos={[-0.72, 1.11, 0.08]} color="#88B6DC" />
      </group>

      {/* Suspended fluorescent troffers over lower cubicle pit */}
      {[-2.05, 0.0, 2.05].map((tx, tIdx) => (
        <group key={`trof-${tIdx}`} position={[tx, 3.46, -2.55]}>
          <Box size={[1.28, 0.06, 0.34]} pos={[0, 0, 0]} color="#5A6472" />
          <mesh position={[0, -0.035, 0]} rotation={[Math.PI / 2, 0, 0]} layers={LAYER_FX}>
            <planeGeometry args={[1.18, 0.24]} />
            <meshBasicMaterial color="#E6F0FC" transparent opacity={0.82} />
          </mesh>
        </group>
      ))}

      {/* 3 Late-Night Junior Desks below (`z = -2.45`, d = 0.64 -> back edge -2.77; NPCs sit at z = -2.89, 12cm clear!) */}
      {([-2.05, 0.0, 2.05] as const).map((dx, dIdx) => (
        <group key={`jdesk-${dIdx}`} position={[dx, 0, -2.45]}>
          <Box size={[1.34, 0.05, 0.64]} pos={[0, 0.72, 0]} color="#8A7662" />
          {([-0.60, 0.60] as const).map((lx) =>
            ([-0.26, 0.26] as const).map((lz, zIdx) => (
              <Box key={`jleg-${lx}-${zIdx}`} size={[0.05, 0.70, 0.05]} pos={[lx, 0.35, lz]} color="#545E6C" />
            ))
          )}
          {/* Office chair behind desk at relative z = -0.46 (world -2.91) */}
          <Box size={[0.40, 0.05, 0.40]} pos={[0, 0.44, -0.46]} color="#4B5666" />
          <Box size={[0.40, 0.46, 0.05]} pos={[0, 0.69, -0.64]} color="#4B5666" />
          <Cyl r={0.03} h={0.36} pos={[0, 0.22, -0.46]} color="#687280" />
          {/* Monitor facing back toward clerk + soft blue-amber screen light + desk clutter */}
          <Box size={[0.52, 0.34, 0.035]} pos={[0, 0.96, 0.10]} color="#38404C" />
          <Cyl r={0.022} h={0.14} pos={[0, 0.79, 0.10]} color="#4A5462" />
          <mesh position={[0, 0.96, 0.08]} rotation={[0, Math.PI, 0]} layers={LAYER_FX}>
            <planeGeometry args={[0.46, 0.28]} />
            <meshBasicMaterial color="#BFD8F2" />
          </mesh>
          <DeskClutterPack pos={[0.08, 0.745, -0.04]} time={time + dIdx} />
        </group>
      ))}
      <pointLight position={[0, 2.6, -2.6]} color="#DCE6F4" intensity={2.2} distance={6.8} decay={1.8} />

      {/* UPPER EXECUTIVE MEZZANINE GALLERY (`y = 0.64, z in [-0.95, +2.4]`) */}
      <Box size={[11.4, 0.64, 3.4]} pos={[0, 0.32, 0.75]} color="#6E5642" />
      <Box size={[11.4, 0.06, 0.12]} pos={[0, 0.64, -0.94]} color="#C49E5C" />

      {/* Connecting architectural walnut-tread stairs on far right (`x = 3.15`, descending z=-0.95 -> -1.95) */}
      <group position={[3.15, 0, -0.95]}>
        {[0, 1, 2, 3].map((stIdx) => (
          <Box
            key={`step-${stIdx}`}
            size={[1.06, 0.055, 0.28]}
            pos={[0, 0.52 - stIdx * 0.15, -0.16 - stIdx * 0.25]}
            color="#7C604A"
          />
        ))}
        <Cyl r={0.018} h={1.24} pos={[-0.50, 0.88, -0.52]} rot={[-0.96, 0, 0]} color="#C49E5C" />
      </group>

      {/* Frameless-center Glass Mezzanine Balustrade (`z = -0.92`, posts at x = ±2.15 ONLY so center hero is 100% clear!) */}
      <Box size={[0.08, 0.98, 0.08]} pos={[-2.15, 1.13, -0.92]} color="#424C5A" />
      <Box size={[0.08, 0.98, 0.08]} pos={[2.15, 1.13, -0.92]} color="#424C5A" />
      <Box size={[4.38, 0.05, 0.07]} pos={[0, 1.60, -0.92]} color="#C49E5C" />
      <mesh position={[0, 1.12, -0.92]} layers={LAYER_FX}>
        <planeGeometry args={[4.22, 0.90]} />
        <meshBasicMaterial color="#C8DEF2" transparent opacity={0.18} depthWrite={false} />
      </mesh>

      {/* Upper mezzanine side decor: leather lounge chair, brass standing floor lamp, side table & bookcase */}
      <group position={[-2.55, 0.64, 0.15]} rotation={[0, 0.42, 0]}>
        <Box size={[0.76, 0.36, 0.72]} pos={[0, 0.24, 0]} color="#5A4638" />
        <Box size={[0.76, 0.56, 0.14]} pos={[0, 0.64, -0.29]} color="#5A4638" />
        <Box size={[0.12, 0.42, 0.68]} pos={[-0.36, 0.44, 0]} color="#4E3C30" />
        <Box size={[0.12, 0.42, 0.68]} pos={[0.36, 0.44, 0]} color="#4E3C30" />
        <Cyl r={0.22} h={0.04} pos={[0.68, 0.52, 0.08]} color="#C8A260" />
        <Cyl r={0.025} h={0.50} pos={[0.68, 0.26, 0.08]} color="#48505C" />
        {/* Warm dome brass standing floor lamp */}
        <Cyl r={0.14} h={0.03} pos={[-0.64, 0.015, -0.18]} color="#B89252" />
        <Cyl r={0.016} h={1.58} pos={[-0.64, 0.80, -0.18]} color="#B89252" />
        <mesh position={[-0.64, 1.60, -0.18]}>
          <sphereGeometry args={[0.20, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.52]} />
          <meshStandardMaterial color="#CFA864" roughness={0.7} side={THREE.DoubleSide} />
        </mesh>
      </group>
      <StuffedBookshelf pos={[2.88, 0.64, 0.36]} rotY={-0.38} w={1.12} h={2.02} />
      <PenthouseLinearBrassChandelier pos={[0, 3.24, 0.15]} span={1.86} intensity={2.7} />
    </group>
  );
};
