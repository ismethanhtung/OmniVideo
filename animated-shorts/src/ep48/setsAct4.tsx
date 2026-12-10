// EP48 Act IV — Auteur Engine v3.1 (>= 650 Lines, Equilibrium Scale, Autumn Noodle Stall, Morning Carpenter Brass-Latch Threshold & Crane Finale)
// Topic: "Nghịch lý ‘Người tốt nổi giận’" (Stepping Off the Rigged Scale, Filtering True Friends & Installing a Warm Brass Door Latch)
// Shots 19, 20, 21, 22, 23, 24
import React from "react";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look, type V3 } from "../engine/Stage";
import {
  chiaroscuroWallLook,
  melancholyAlleyLook,
  nostalgicDuskLook,
  rainyDuskStreetLook,
} from "../engine/ling/moods";
import {
  AtmosphericParticles3D,
  CommuterTrainCar3D,
  DrinkMugProp,
  MonumentalBalanceScale3D,
  OverheadWires,
  PainterlyTree,
  ParkBenchProp,
  ProceduralNPC,
  RoomTrim,
  StreetLampProp,
  StreetNoodleCartProp,
  StuffedBookshelf,
  SurrealClockworkGears,
  SurrealFloatingFrames,
  SurrealMirrorWaterFloor,
  UrbanApartmentFacade,
  VintageBicycleProp,
  WallPosterCluster,
} from "../engine/ling/decor3d";

export const surrealEquilibriumBoardwalkLook: Look = {
  ...chiaroscuroWallLook,
  fog: "#546072",
  fogNear: 7.4,
  fogFar: 32,
  sun: { pos: [-2.2, 5.6, 3.6], color: "#FFD89E", intensity: 1.50, shadow: 14 },
  hemi: { sky: "#B2BED0", ground: "#505866", intensity: 0.83 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.35,
};

export const autumnNoodleStallHonestFriendLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#4B5A70",
  fogNear: 6.8,
  fogFar: 29,
  sun: { pos: [2.0, 5.0, 2.8], color: "#FFD092", intensity: 1.44, shadow: 14 },
  hemi: { sky: "#8294AE", ground: "#4C5464", intensity: 0.82 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.38,
};

export const morningCarpenterThresholdLook: Look = {
  ...melancholyAlleyLook,
  fog: "#C4B29A",
  fogNear: 7.5,
  fogFar: 32,
  sun: { pos: [1.8, 6.2, -5.5], color: "#FFE0AA", intensity: 1.72, shadow: 15 },
  hemi: { sky: "#DCE4EC", ground: "#6A625C", intensity: 0.86 },
  ambient: 0.20,
  exposure: 1.00,
  bloom: 0.48,
  aperture: 0.38,
};

export const surrealDawnMirrorTrainLook: Look = {
  ...nostalgicDuskLook,
  fog: "#6A768C",
  fogNear: 7.5,
  fogFar: 33,
  sun: { pos: [2.4, 5.8, -4.2], color: "#FFDCA4", intensity: 1.56, shadow: 15 },
  hemi: { sky: "#C6B8C4", ground: "#526076", intensity: 0.84 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.36,
};

export const macroMorningBrassLatchLook: Look = {
  ...melancholyAlleyLook,
  fog: "#CCB89E",
  fogNear: 6.5,
  fogFar: 28,
  sun: { pos: [1.6, 4.8, -2.6], color: "#FFE2AE", intensity: 1.66, shadow: 12 },
  hemi: { sky: "#E0E6EC", ground: "#6E645C", intensity: 0.86 },
  ambient: 0.20,
  exposure: 1.00,
  bloom: 0.48,
  aperture: 0.44,
};

export const morningThresholdBoulevardFinaleLook: Look = {
  ...melancholyAlleyLook,
  fog: "#CBB89E",
  fogNear: 8.0,
  fogFar: 36,
  sun: { pos: [-2.4, 7.2, -10.5], color: "#FFE2AE", intensity: 1.74, shadow: 18 },
  hemi: { sky: "#DCE6F0", ground: "#646C7A", intensity: 0.86 },
  ambient: 0.20,
  exposure: 1.00,
  bloom: 0.48,
  aperture: 0.34,
};

const BrassDoorLatchAssembly: React.FC<{ pos: V3; scale?: number; latched?: boolean }> = ({
  pos,
  scale = 1,
  latched = true,
}) => (
  <group position={pos} scale={[scale, scale, scale]}>
    {/* Chamfered warm brass backplate & 4 corner screw heads */}
    <Box size={[0.14, 0.22, 0.018]} pos={[0, 0, 0]} color="#C8A25C" />
    {([-0.048, 0.048] as const).map((sx) =>
      ([-0.082, 0.082] as const).map((sy, idx) => (
        <Cyl
          key={`scr-${sx}-${idx}`}
          r={0.007}
          h={0.012}
          pos={[sx, sy, 0.012]}
          rot={[Math.PI / 2, 0, 0]}
          color="#9E7C3E"
        />
      ))
    )}
    {/* Brass keeper loops & horizontal sliding bolt + turned thumb knob */}
    <Box size={[0.024, 0.056, 0.036]} pos={[-0.036, 0.02, 0.022]} color="#B6904C" />
    <Box size={[0.024, 0.056, 0.036]} pos={[0.038, 0.02, 0.022]} color="#B6904C" />
    <Cyl
      r={0.013}
      h={0.16}
      pos={[latched ? -0.02 : 0.02, 0.02, 0.024]}
      rot={[0, 0, Math.PI / 2]}
      color="#DFBA72"
    />
    <Cyl r={0.010} h={0.042} pos={[latched ? 0.01 : 0.04, 0.00, 0.042]} rot={[0.6, 0, 0]} color="#DFBA72" />
    <mesh position={[latched ? 0.01 : 0.04, -0.015, 0.055]}>
      <sphereGeometry args={[0.016, 10, 8]} />
      <meshStandardMaterial color="#E6C47E" roughness={0.45} metalness={0.35} />
    </mesh>
    {/* Matching brass strike keeper on adjacent jamb */}
    <Box size={[0.045, 0.12, 0.022]} pos={[-0.11, 0.02, 0.004]} color="#C09A54" />
  </group>
);

export const SurrealUnlatchedBalanceScaleEquilibriumSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const gentleBreath = Math.sin(time * 0.9) * 0.018;
  return (
    <group>
      {/* Serene twilight-amber surreal sky backdrop */}
      <mesh position={[0, 8.4, -17.0]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#556680" />
      </mesh>
      <mesh position={[0, 2.8, -16.2]} layers={LAYER_FX}>
        <planeGeometry args={[68, 8.2]} />
        <meshBasicMaterial color="#C8A888" transparent opacity={0.28} />
      </mesh>

      <SurrealMirrorWaterFloor
        time={time}
        color="#38495E"
        rippleCenters={[
          [1.18, -2.38],
          [-0.45, -0.72],
        ]}
        paperBoats={[
          { pos: [-1.85, 0, -1.95], rotY: 0.42, glow: "#FFE29E" },
          { pos: [0.15, 0, -1.85], rotY: -0.28, glow: "#FFE29E" },
          { pos: [2.45, 0, -1.35], rotY: 0.65 },
        ]}
      />

      {/* Monumental Scale Returning Calmly to Horizontal Equilibrium Once Khôi Steps Off */}
      <MonumentalBalanceScale3D
        pos={[1.18, 0.06, -2.38]}
        rotY={-0.24}
        tiltAngle={gentleBreath}
        scale={1.04}
        leftBricks={12}
        rightPebble={false}
        time={time}
      />

      {/* Timber Boardwalk Pier Leading Away From the Scale (deck top y = 0.08) */}
      <group position={[-0.35, 0, -0.78]}>
        <Box size={[4.25, 0.05, 1.32]} pos={[0, 0.055, 0]} color="#765C46" />
        {Array.from({ length: 18 }).map((_, pIdx) => (
          <Box
            key={`bp-${pIdx}`}
            size={[0.21, 0.026, 1.36]}
            pos={[-1.96 + pIdx * 0.23, 0.082, 0]}
            color={pIdx % 2 === 0 ? "#866A52" : "#7A5E48"}
          />
        ))}
        {[-1.8, -0.6, 0.6, 1.8].map((px, idx) => (
          <group key={`post-${idx}`} position={[px, 0, -0.62]}>
            <Cyl r={0.045} h={0.58} pos={[0, 0.29, 0]} color="#5A4636" />
            <Cyl r={0.055} h={0.03} pos={[0, 0.59, 0]} color="#6E5642" />
          </group>
        ))}
        {/* The Unfair Heavy Crate Set Down Calmly Behind on the Right Pier End */}
        <group position={[1.38, 0.09, -0.18]} rotation={[0, 0.24, 0]}>
          <Box size={[0.48, 0.32, 0.36]} pos={[0, 0.16, 0]} color="#A88E6E" />
          <Box size={[0.50, 0.04, 0.38]} pos={[0, 0.31, 0]} color="#8E7456" />
          <Box size={[0.24, 0.11, 0.16]} pos={[-0.38, 0.055, 0.10]} rot={[0, -0.28, 0]} color="#EAE3D4" />
        </group>
      </group>

      <SurrealClockworkGears pos={[-2.25, 2.75, -5.25]} scale={0.96} time={time} tint="#C29C60" />
      <AtmosphericParticles3D
        variant="memory-petals"
        count={32}
        span={[9.8, 4.2, 7.6]}
        center={[0, 2.0, -2.2]}
        time={time}
        seed={4819}
      />
      <pointLight position={[0.65, 3.1, -1.35]} color="#FFD898" intensity={3.6} distance={8.0} decay={1.7} />
    </group>
  );
};

export const AutumnEveningNoodleCartHonestFriendSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      {/* Autumn evening twilight sky */}
      <mesh position={[0, 8.4, -16.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#4D5F7B" />
      </mesh>
      <mesh position={[0, 2.6, -15.8]} layers={LAYER_FX}>
        <planeGeometry args={[68, 7.6]} />
        <meshBasicMaterial color="#B89274" transparent opacity={0.24} />
      </mesh>

      {/* Sidewalk Flagstones, Curb & Quiet Evening Street */}
      <Box size={[20, 0.20, 4.4]} pos={[0, 0.0, -1.45]} color="#7D8592" />
      <Box size={[20, 0.14, 0.18]} pos={[0, 0.05, 0.78]} color="#949CA8" />
      <Box size={[20, 0.16, 8.2]} pos={[0, -0.09, 4.85]} color="#5C6574" />

      {/* Late-Night Steaming Street Noodle Cart on Right */}
      <StreetNoodleCartProp pos={[1.56, 0.10, -1.96]} rotY={-0.28} time={time} />

      {/* STRICT ANTI-CLIPPING FOLDING NOODLE TABLE: pos=[-0.42, 0.10, -0.78], w=1.18, d=0.64 */}
      {/* Table left/right edges at -1.01 & +0.17 -> Khôi sits at x=-1.16 (rotY=PI/2), Mai sits at x=+0.32 (rotY=-PI/2): 15cm clear! */}
      <group position={[-0.42, 0.10, -0.78]}>
        <Box size={[1.18, 0.045, 0.64]} pos={[0, 0.66, 0]} color="#8C6A4E" />
        {([-0.52, 0.52] as const).map((lx) =>
          ([-0.26, 0.26] as const).map((lz, idx) => (
            <Cyl key={`nt-${lx}-${idx}`} r={0.020} h={0.65} pos={[lx, 0.325, lz]} color="#4A525E" />
          ))
        )}
        {/* Two low wooden dining stools placed cleanly at local x = ±0.76 (world x = -1.18 & +0.34) */}
        {([-0.76, 0.76] as const).map((sx, sIdx) => (
          <group key={`stool-${sIdx}`} position={[sx, 0, 0]}>
            <Cyl r={0.18} r2={0.18} h={0.04} pos={[0, 0.42, 0]} color={sIdx === 0 ? "#785C44" : "#64788C"} />
            {([-0.11, 0.11] as const).map((lx) =>
              ([-0.11, 0.11] as const).map((lz, k) => (
                <Cyl key={`sl-${lx}-${k}`} r={0.016} h={0.41} pos={[lx, 0.205, lz]} color="#4E3C2E" />
              ))
            )}
          </group>
        ))}
        {/* Two steaming ceramic noodle bowls, chopsticks, condiment tray & tissue box */}
        {([-0.34, 0.34] as const).map((bx, bIdx) => (
          <group key={`nb-${bIdx}`} position={[bx, 0.685, 0]}>
            <Cyl r={0.105} r2={0.068} h={0.065} pos={[0, 0.032, 0]} color="#EFE9DC" />
            <Cyl r={0.090} r2={0.090} h={0.012} pos={[0, 0.056, 0]} color="#C89458" />
            {[0, 1].map((sk) => {
              const p = (time * 0.48 + sk * 0.5 + bIdx * 0.3) % 1;
              return (
                <mesh
                  key={sk}
                  position={[Math.sin(p * 4 + bIdx) * 0.025, 0.09 + p * 0.24, 0]}
                  layers={LAYER_FX}
                >
                  <sphereGeometry args={[0.024 + p * 0.028, 8, 8]} />
                  <meshBasicMaterial color="#FFFDF8" transparent opacity={(1 - p) * 0.30} depthWrite={false} />
                </mesh>
              );
            })}
          </group>
        ))}
        <Cyl r={0.042} h={0.12} pos={[0, 0.74, -0.14]} color="#6E5440" />
        <Cyl r={0.005} h={0.18} pos={[-0.01, 0.80, -0.14]} rot={[0.1, 0, 0.14]} color="#C8A878" />
        <Cyl r={0.005} h={0.18} pos={[0.015, 0.80, -0.13]} rot={[-0.1, 0, -0.12]} color="#C8A878" />
        <Cyl r={0.034} h={0.09} pos={[-0.08, 0.73, 0.14]} color="#9E5244" />
        <Box size={[0.16, 0.07, 0.11]} pos={[0.10, 0.72, 0.14]} color="#74889C" />
      </group>

      <VintageBicycleProp pos={[-2.48, 0.10, -2.18]} rotY={0.24} frameColor="#5E7488" hasCrate={true} />
      <ParkBenchProp pos={[-2.95, 0.10, -1.25]} rotY={0.42} seed={4820} />
      {/* Spare stacked noodle-stall supply crates, water jug & street curb drainage grate */}
      <group position={[2.86, 0.10, -1.78]} rotation={[0, -0.22, 0]}>
        <Box size={[0.42, 0.24, 0.34]} pos={[0, 0.12, 0]} color="#687C90" />
        <Box size={[0.42, 0.24, 0.34]} pos={[0.02, 0.36, -0.02]} rot={[0, 0.08, 0]} color="#8C5A50" />
        <Cyl r={0.14} h={0.34} pos={[-0.42, 0.17, 0.08]} color="#8AB0CA" />
      </group>
      {[-1.2, -0.8, -0.4].map((gx, idx) => (
        <Box key={`ndg-${idx}`} size={[0.26, 0.02, 0.16]} pos={[gx, 0.01, 0.96]} color="#48505C" shadow={false} />
      ))}
      <PainterlyTree pos={[-3.65, 0.10, -2.65]} seed={48201} mood="autumn" scale={1.18} time={time} />
      <PainterlyTree pos={[3.85, 0.10, -2.85]} seed={48202} mood="autumn" scale={1.16} time={time} />
      <UrbanApartmentFacade pos={[-0.4, 4.8, -5.8]} rotY={0} width={11.8} height={8.4} seed={48203} isNight={true} />
      <StreetLampProp pos={[-2.15, 0.10, 0.35]} rotY={0.25} height={4.3} lit={true} />
      <OverheadWires y={4.7} spanX={13} zPositions={[-1.6, -3.4]} sag={0.34} />
      <AtmosphericParticles3D
        variant="autumn-leaves"
        count={24}
        span={[9.5, 3.8, 6.4]}
        center={[0, 2.0, -1.8]}
        time={time}
        seed={4820}
      />
    </group>
  );
};

export const MorningCarpenterWorkshopThresholdDoorwaySet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      {/* Crisp Sunlit Morning Sky & Garden Courtyard Visible Through the Open Oak Doorway */}
      <mesh position={[0, 8.2, -16.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#9BB6D0" />
      </mesh>
      <mesh position={[0, 2.6, -15.8]} layers={LAYER_FX}>
        <planeGeometry args={[68, 7.6]} />
        <meshBasicMaterial color="#F6DEB4" transparent opacity={0.36} />
      </mesh>
      {/* Exterior sunlit flagstone garden beyond open workshop doorway */}
      <Box size={[14, 0.14, 8.0]} pos={[0, -0.09, -6.8]} color="#9E9486" />
      <PainterlyTree pos={[-1.95, 0, -5.8]} seed={48211} mood="sunny" scale={1.22} time={time} />
      <PainterlyTree pos={[2.05, 0, -6.2]} seed={48212} mood="sunny" scale={1.18} time={time} />

      {/* Warm Planked Timber Carpenter Studio Floor, Ceiling & Pierced Doorway Back Wall */}
      <Box size={[9.6, 0.16, 7.4]} pos={[0, -0.08, -0.6]} color="#8A6E56" />
      {[-2.4, -1.2, 0, 1.2, 2.4].map((fx, idx) => (
        <Box key={`pl-${idx}`} size={[0.02, 0.004, 7.0]} pos={[fx, 0.002, -0.6]} color="#6E5440" shadow={false} />
      ))}
      <Box size={[9.6, 0.16, 7.4]} pos={[0, 3.56, -0.6]} color="#B6AA9A" />
      <Box size={[0.18, 3.60, 7.2]} pos={[-4.15, 1.78, -0.6]} color="#B2A492" />
      <Box size={[0.18, 3.60, 7.2]} pos={[4.15, 1.78, -0.6]} color="#B2A492" />
      {/* Back wall split cleanly around the central wide open Oak Threshold Doorway (x in [-0.74, +0.74], y in [0, 2.48]) */}
      <Box size={[3.76, 3.60, 0.22]} pos={[-2.62, 1.78, -2.92]} color="#BCAD9A" />
      <Box size={[3.76, 3.60, 0.22]} pos={[2.62, 1.78, -2.92]} color="#BCAD9A" />
      <Box size={[1.56, 1.12, 0.22]} pos={[0, 3.04, -2.92]} color="#BCAD9A" />
      <RoomTrim w={9.4} d={7.0} h={3.56} backZ={-2.92} leftX={-4.15} color="#68503E" />

      {/* Crafted Solid-Oak Doorframe, Warm Cedar Threshold Sill, Swung-Open Door Leaf & Gleaming Brass Latch */}
      <group position={[0, 0, -2.90]}>
        {/* Raised planed cedar threshold boundary bar */}
        <Box size={[1.64, 0.055, 0.28]} pos={[0, 0.028, 0]} color="#9E7650" />
        <Box size={[1.52, 0.018, 0.06]} pos={[0, 0.06, 0.04]} color="#C8A25C" />
        {/* Heavy solid-oak door jambs & lintel */}
        <Box size={[0.14, 2.52, 0.26]} pos={[-0.76, 1.26, 0]} color="#6E523C" />
        <Box size={[0.14, 2.52, 0.26]} pos={[0.76, 1.26, 0]} color="#6E523C" />
        <Box size={[1.76, 0.16, 0.28]} pos={[0, 2.54, 0]} color="#6E523C" />
        {/* Transom glass pane above doorway */}
        <mesh position={[0, 2.78, 0]} layers={LAYER_FX}>
          <planeGeometry args={[1.38, 0.34]} />
          <meshBasicMaterial color="#FFEAB8" transparent opacity={0.55} />
        </mesh>
        {/* Solid oak paneled door swung open inward-left (rotY = 0.88) */}
        <group position={[-0.69, 0.05, 0.08]} rotation={[0, 0.88, 0]}>
          <Box size={[1.36, 2.40, 0.06]} pos={[0.68, 1.20, 0]} color="#7D5E46" />
          <Box size={[1.04, 0.88, 0.08]} pos={[0.68, 1.72, 0]} color="#6E523C" />
          <Box size={[1.04, 0.88, 0.08]} pos={[0.68, 0.66, 0]} color="#6E523C" />
          <BrassDoorLatchAssembly pos={[1.22, 1.06, 0.04]} scale={1.0} latched={false} />
        </group>
        {/* Warm Brass Keeper Strike Plate on Right Oak Jamb */}
        <BrassDoorLatchAssembly pos={[0.69, 1.11, 0.12]} scale={1.0} latched={true} />
      </group>

      {/* Left Carpenter Joinery Workbench (x = -2.38, clear of center!), Hand Plane, Chisels, Wood Shavings & Pegboard */}
      <group position={[-2.38, 0, -1.62]} rotation={[0, 0.22, 0]}>
        <Box size={[1.68, 0.08, 0.72]} pos={[0, 0.82, 0]} color="#8C6C50" />
        {([-0.72, 0.72] as const).map((lx) =>
          ([-0.28, 0.28] as const).map((lz, idx) => (
            <Box key={`wb-${lx}-${idx}`} size={[0.08, 0.80, 0.08]} pos={[lx, 0.40, lz]} color="#684E3A" />
          ))
        )}
        <Box size={[1.52, 0.04, 0.56]} pos={[0, 0.22, 0]} color="#785A42" />
        {/* Wooden front vise screw, hand plane, brass chisels, mallet & curled wood shavings */}
        <Box size={[0.32, 0.14, 0.08]} pos={[-0.46, 0.79, 0.40]} color="#6E523C" />
        <Cyl r={0.014} h={0.24} pos={[-0.46, 0.79, 0.46]} rot={[0, 0, Math.PI / 2]} color="#5C4432" />
        <Box size={[0.26, 0.09, 0.08]} pos={[-0.18, 0.90, 0.06]} rot={[0, 0.18, 0]} color="#644A36" />
        {[-0.02, 0.06, 0.14].map((cx, idx) => (
          <group key={`ch-${idx}`} position={[0.26 + cx, 0.87, -0.06]} rotation={[0, 0.12, 0]}>
            <Cyl r={0.012} h={0.12} pos={[0, 0, 0.08]} rot={[Math.PI / 2, 0, 0]} color="#7A5A42" />
            <Box size={[0.018, 0.006, 0.12]} pos={[0, 0, -0.04]} color="#B6C0CC" />
          </group>
        ))}
        {/* Curled cedar wood shavings scattered on bench */}
        {[-0.36, -0.08, 0.12, 0.44].map((sx, idx) => (
          <mesh key={`shv-${idx}`} position={[sx, 0.87, 0.16 - (idx % 2) * 0.18]} rotation={[Math.PI / 2, 0, idx]}>
            <torusGeometry args={[0.024, 0.006, 6, 12, Math.PI * 1.4]} />
            <meshStandardMaterial color="#DFC49A" roughness={0.85} />
          </mesh>
        ))}
        <DrinkMugProp pos={[0.62, 0.86, -0.18]} seed={4821} steam={true} time={time} />
      </group>
      <WallPosterCluster pos={[-4.02, 1.88, -1.65]} rotY={Math.PI / 2} />
      {/* Wall-Mounted Joinery Tool Rack with Hand-Saw, Wooden Bar Clamps & Brass Hardware Tray */}
      <group position={[-2.25, 1.88, -2.78]}>
        <Box size={[1.38, 0.68, 0.04]} pos={[0, 0, 0]} color="#7D624C" />
        {/* Hanging carpenter hand-saw */}
        <Box size={[0.14, 0.16, 0.03]} pos={[-0.44, 0.16, 0.03]} color="#644A36" />
        <Box size={[0.11, 0.42, 0.01]} pos={[-0.44, -0.10, 0.03]} color="#AEB8C4" />
        {/* 3 hanging F-clamps & carpenter's L-square */}
        {[-0.12, 0.08, 0.28].map((cx, idx) => (
          <group key={`clm-${idx}`} position={[cx, 0.02, 0.03]}>
            <Box size={[0.022, 0.46, 0.018]} pos={[0, 0, 0]} color="#545E6C" />
            <Box size={[0.12, 0.028, 0.024]} pos={[0.05, 0.20, 0]} color="#8C544A" />
            <Box size={[0.12, 0.028, 0.024]} pos={[0.05, -0.12, 0]} color="#8C544A" />
          </group>
        ))}
        <Box size={[0.24, 0.028, 0.015]} pos={[0.50, 0.16, 0.03]} color="#C8A45E" />
        <Box size={[0.028, 0.34, 0.015]} pos={[0.40, 0.0, 0.03]} color="#C8A45E" />
      </group>

      {/* Right Architect & Timber Rack: Seasoned Oak Planks, Sawhorse & Shelving */}
      <StuffedBookshelf pos={[2.75, 0, -2.58]} w={1.18} h={2.06} />
      <group position={[2.28, 0, -1.28]} rotation={[0, -0.26, 0]}>
        <Box size={[0.92, 0.06, 0.12]} pos={[0, 0.64, 0]} color="#765A44" />
        <Box size={[0.06, 0.66, 0.06]} pos={[-0.38, 0.32, 0.14]} rot={[-0.22, 0, 0]} color="#644C38" />
        <Box size={[0.06, 0.66, 0.06]} pos={[-0.38, 0.32, -0.14]} rot={[0.22, 0, 0]} color="#644C38" />
        <Box size={[0.06, 0.66, 0.06]} pos={[0.38, 0.32, 0.14]} rot={[-0.22, 0, 0]} color="#644C38" />
        <Box size={[0.06, 0.66, 0.06]} pos={[0.38, 0.32, -0.14]} rot={[0.22, 0, 0]} color="#644C38" />
        <Box size={[1.28, 0.04, 0.24]} pos={[0, 0.69, 0]} color="#A88660" />
      </group>

      <AtmosphericParticles3D
        variant="dust-motes"
        count={32}
        span={[6.8, 3.2, 5.4]}
        center={[0, 1.65, -1.6]}
        time={time}
        seed={4821}
      />
      <pointLight position={[0, 2.45, -2.2]} color="#FFE2A8" intensity={3.8} distance={7.8} decay={1.7} />
    </group>
  );
};

export const SurrealMirrorDawnTrainHonestPassengersSet: React.FC<{ time: number; u: number; trainX: number }> = ({
  time,
  trainX,
}) => {
  return (
    <group>
      {/* Golden-rose dawn surreal sky backdrop */}
      <mesh position={[0, 8.4, -17.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#5E708E" />
      </mesh>
      <mesh position={[0, 2.8, -16.8]} layers={LAYER_FX}>
        <planeGeometry args={[68, 8.4]} />
        <meshBasicMaterial color="#E6BE94" transparent opacity={0.34} />
      </mesh>

      <SurrealMirrorWaterFloor
        time={time}
        color="#3D5068"
        rippleCenters={[
          [-0.74, 0.16],
          [0.85, -1.85],
        ]}
        paperBoats={[{ pos: [1.45, 0, -0.65], rotY: -0.35, glow: "#FFE4A6" }]}
      />

      {/* Submerged Railway Sleepers & Rails Skimming the Mirror Water */}
      <Box size={[24, 0.04, 0.06]} pos={[0, 0.03, -2.15]} color="#6E7A8A" />
      <Box size={[24, 0.04, 0.06]} pos={[0, 0.03, -3.35]} color="#6E7A8A" />
      {Array.from({ length: 22 }).map((_, tIdx) => (
        <Box key={`slp-${tIdx}`} size={[0.18, 0.03, 1.56]} pos={[-8.4 + tIdx * 0.8, 0.015, -2.75]} color="#5C4A3C" />
      ))}

      {/* Gliding Dawn Commuter Train Car */}
      <CommuterTrainCar3D pos={[trainX, 0.04, -2.75]} bodyColor="#5D748C" stripeColor="#DFAF64" />

      {/* Foreground Timber Quay Platform where Khôi Stands Tall & Unhurried */}
      <group position={[-0.74, 0, 0.16]}>
        <Box size={[1.96, 0.08, 1.38]} pos={[0, 0.04, 0]} color="#785E48" />
        <Box size={[0.10, 0.82, 0.10]} pos={[-0.86, 0.44, -0.56]} color="#5E4836" />
        <Box size={[0.16, 0.22, 0.16]} pos={[-0.86, 0.92, -0.56]} color="#4A5462" />
        <mesh position={[-0.86, 0.92, -0.56]} layers={LAYER_FX}>
          <sphereGeometry args={[0.055, 10, 8]} />
          <meshBasicMaterial color="#FFE6AE" />
        </mesh>
      </group>

      <SurrealFloatingFrames time={time} seed={4822} count={6} warmColor="#FFE09E" />
      <AtmosphericParticles3D variant="fireflies" count={28} span={[10.0, 4.2, 7.6]} center={[0, 2.0, -2.2]} time={time} seed={4822} />
    </group>
  );
};

export const MacroMorningDoorwayBrassLatchSmileSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      {/* Sunlit morning garden sky & soft out-of-focus courtyard trees behind hero */}
      <mesh position={[0, 6.8, -14.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#A6C0D8" />
      </mesh>
      <mesh position={[0, 2.2, -13.8]} layers={LAYER_FX}>
        <planeGeometry args={[68, 7.2]} />
        <meshBasicMaterial color="#F8E2B8" transparent opacity={0.40} />
      </mesh>

      <Box size={[10, 0.16, 8.0]} pos={[0, -0.08, -2.0]} color="#8C7058" />
      {/* Warm Solid-Oak Doorframe Post & Gleaming Brass Latch on Right Third (x = 0.56, z = -0.66 -> zero face occlusion!) */}
      <Box size={[0.18, 2.65, 0.28]} pos={[0.58, 1.32, -0.66]} color="#6E523C" />
      <Box size={[2.20, 2.65, 0.24]} pos={[1.74, 1.32, -0.68]} color="#BBAE9C" />
      <Box size={[0.18, 2.65, 0.28]} pos={[-0.96, 1.32, -0.66]} color="#6E523C" />
      <BrassDoorLatchAssembly pos={[0.50, 1.24, -0.51]} scale={1.15} latched={true} />
      {/* Brass Hinge Barrels on Left Jamb & Raised Cedar Threshold Trim */}
      {[0.68, 1.78].map((hy, idx) => (
        <group key={`hng-${idx}`} position={[-0.88, hy, -0.52]}>
          <Cyl r={0.016} h={0.11} pos={[0, 0, 0]} color="#C8A25C" />
          <Box size={[0.04, 0.09, 0.012]} pos={[-0.025, 0, -0.01]} color="#B8924E" />
        </group>
      ))}
      <Box size={[1.72, 0.05, 0.28]} pos={[-0.19, 0.025, -0.66]} color="#9C744E" />

      {/* Soft DOF Courtyard Garden Backdrop */}
      <Box size={[9.5, 1.35, 0.24]} pos={[-0.4, 0.67, -4.6]} color="#9E8E7E" />
      <PainterlyTree pos={[-1.45, 0, -3.9]} seed={48231} mood="sunny" scale={1.18} time={time} />
      <PainterlyTree pos={[1.35, 0, -4.2]} seed={48232} mood="sunny" scale={1.14} time={time} />

      <AtmosphericParticles3D
        variant="dust-motes"
        count={24}
        span={[3.2, 2.2, 2.8]}
        center={[0, 1.28, -1.1]}
        time={time}
        seed={4823}
      />
      <pointLight position={[0.45, 1.65, 0.25]} color="#FFE2AA" intensity={2.4} distance={4.5} decay={1.9} />
    </group>
  );
};

export const CraneFinaleMorningCourtyardBoulevardSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      {/* Crisp Sunlit Morning Sky Backdrop */}
      <mesh position={[0, 8.8, -18.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#9AB6D2" />
      </mesh>
      <mesh position={[0, 2.8, -17.8]} layers={LAYER_FX}>
        <planeGeometry args={[68, 8.6]} />
        <meshBasicMaterial color="#F6DFB6" transparent opacity={0.38} />
      </mesh>

      {/* Courtyard Paving, Wide Sunlit Boulevard Sidewalk, Crosswalk Stripes & Morning Street */}
      <Box size={[26, 0.20, 6.2]} pos={[0, 0.0, -0.9]} color="#9C9286" />
      <Box size={[26, 0.14, 0.20]} pos={[0, 0.05, 2.25]} color="#B2AAA0" />
      <Box size={[26, 0.16, 10.0]} pos={[0, -0.09, 7.2]} color="#6E7886" />
      {Array.from({ length: 7 }).map((_, cwIdx) => (
        <Box
          key={`cw-${cwIdx}`}
          size={[0.46, 0.008, 2.2]}
          pos={[-1.8 + cwIdx * 0.62, 0.004, 3.85]}
          color="#DFD8CA"
          shadow={false}
        />
      ))}
      {/* Stone-bordered tree planter wells along the sunlit avenue */}
      {[-4.8, 5.2].map((tx, idx) => (
        <group key={`tw-${idx}`} position={[tx, 0.10, -2.6]}>
          <Box size={[1.36, 0.18, 0.12]} pos={[0, 0.09, 0.62]} color="#8A8278" />
          <Box size={[1.36, 0.18, 0.12]} pos={[0, 0.09, -0.62]} color="#8A8278" />
          <Box size={[0.12, 0.18, 1.36]} pos={[-0.62, 0.09, 0]} color="#8A8278" />
          <Box size={[0.12, 0.18, 1.36]} pos={[0.62, 0.09, 0]} color="#8A8278" />
        </group>
      ))}

      {/* Open Brick & Oak Courtyard Threshold Gate With Brass Latch (Gateposts at x = -2.05 & x = +1.35 -> 3.4m wide clear center!) */}
      <group position={[-0.35, 0.10, -1.55]}>
        <Box size={[0.46, 1.68, 0.46]} pos={[-1.72, 0.84, 0]} color="#8C6E5E" />
        <Box size={[0.54, 0.10, 0.54]} pos={[-1.72, 1.72, 0]} color="#A69A8C" />
        <Box size={[0.46, 1.68, 0.46]} pos={[1.72, 0.84, 0]} color="#8C6E5E" />
        <Box size={[0.54, 0.10, 0.54]} pos={[1.72, 1.72, 0]} color="#A69A8C" />
        {/* Low brick courtyard perimeter walls flanking the wide open gate */}
        <Box size={[4.6, 1.16, 0.28]} pos={[-4.22, 0.58, 0]} color="#967868" />
        <Box size={[4.6, 1.16, 0.28]} pos={[4.22, 0.58, 0]} color="#967868" />
        {/* Swung-open oak gate wing with warm brass latch */}
        <group position={[-1.48, 0.08, 0.06]} rotation={[0, 0.82, 0]}>
          <Box size={[1.18, 1.24, 0.06]} pos={[0.59, 0.62, 0]} color="#765A42" />
          <BrassDoorLatchAssembly pos={[1.08, 0.76, 0.04]} scale={0.85} latched={false} />
        </group>
      </group>

      {/* Sunlit Morning Apartment Elevations, Avenue Trees, Benches, Bicycle & Lively Pedestrians */}
      <UrbanApartmentFacade pos={[-4.4, 4.4, -7.2]} rotY={0.08} width={9.6} height={8.8} seed={48241} isNight={false} />
      <UrbanApartmentFacade pos={[4.8, 4.4, -7.4]} rotY={-0.08} width={9.6} height={8.8} seed={48242} isNight={false} />
      <PainterlyTree pos={[-4.8, 0.10, -2.8]} seed={48243} mood="sunny" scale={1.26} time={time} />
      <PainterlyTree pos={[-1.8, 0.10, -4.2]} seed={48244} mood="sunny" scale={1.18} time={time} />
      <PainterlyTree pos={[2.6, 0.10, -4.0]} seed={48245} mood="sunny" scale={1.22} time={time} />
      <PainterlyTree pos={[5.2, 0.10, -2.4]} seed={48246} mood="sunny" scale={1.24} time={time} />

      <ParkBenchProp pos={[-3.35, 0.10, 0.45]} rotY={0.12} seed={4824} />
      <VintageBicycleProp pos={[2.65, 0.10, -0.85]} rotY={-0.28} frameColor="#58748A" hasFrontBasket={true} />
      <StreetLampProp pos={[-3.95, 0.10, 1.85]} rotY={0.2} height={4.4} lit={false} />
      <StreetLampProp pos={[3.85, 0.10, 1.85]} rotY={-0.2} height={4.4} lit={false} />
      <OverheadWires y={5.0} spanX={15} zPositions={[-2.2, -4.6]} sag={0.36} />

      {/* Four Morning Avenue Pedestrians on Wide 32m Off-Screen Wrapping Lanes */}
      <ProceduralNPC
        lane={[
          [-16.0, 0.10, 1.25],
          [16.0, 0.10, 1.25],
        ]}
        speed={0.86}
        seed={48247}
        isBlank={false}
        time={time}
      />
      <ProceduralNPC
        lane={[
          [16.0, 0.10, 1.62],
          [-16.0, 0.10, 1.62],
        ]}
        speed={0.78}
        seed={48248}
        isBlank={false}
        time={time}
      />
      <ProceduralNPC
        lane={[
          [-16.0, 0.10, -2.85],
          [16.0, 0.10, -2.85],
        ]}
        speed={0.74}
        seed={48249}
        isBlank={false}
        time={time}
      />
      <ProceduralNPC pos={[-3.35, 0.20, 0.52]} rotY={0.12} seed={48250} mode="sit" isBlank={false} time={time} />

      <AtmosphericParticles3D
        variant="dust-motes"
        count={28}
        span={[11.0, 4.2, 8.0]}
        center={[0, 2.2, -1.6]}
        time={time}
        seed={4824}
      />
    </group>
  );
};
