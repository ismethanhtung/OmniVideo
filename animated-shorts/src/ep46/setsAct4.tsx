// EP46 Act IV — Auteur Engine v3.1 (Pre-Dawn Stoop Return Before Camera Reboot, Dawn Noodle Cart Power Flicker, Reunited Shadow Train, Riverbank Parapet, Macro Clear Conscience & Morning Boulevard Crane Finale)
// Topic: "Chiếc nhẫn tàng hình của Plato: Nếu ngày mai mọi camera tắt hết và không ai biết bạn là ai, bạn có chắc mình vẫn là người tốt?"
// Shots 19, 20, 21, 22, 23, 24
import React from "react";
import * as THREE from "three";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look, type V3 } from "../engine/Stage";
import {
  melancholyAlleyLook,
  mutedOfficeLook,
  nostalgicDuskLook,
  rainyDuskStreetLook,
} from "../engine/ling/moods";
import {
  AtmosphericParticles3D,
  CommuterTrainCar3D,
  DetailedCityWindow,
  DrinkMugProp,
  OverheadWires,
  PainterlyTree,
  ParkBenchProp,
  ProceduralNPC,
  RoomTrim,
  StreetLampProp,
  StreetNoodleCartProp,
  StuffedBookshelf,
  SurrealMirrorWaterFloor,
  SurveillanceCameraProp,
  UrbanApartmentFacade,
  VintageBicycleProp,
  WallPosterCluster,
} from "../engine/ling/decor3d";

export const preDawnStoopWalletReturnLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#5A6F8E",
  fogNear: 7.0,
  fogFar: 31,
  sun: { pos: [-2.8, 5.2, 3.2], color: "#D4E2F6", intensity: 1.42, shadow: 14 },
  hemi: { sky: "#94AAC8", ground: "#525A68", intensity: 0.85 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.48,
  aperture: 0.42,
};

export const dawnNoodleCartPowerReturnLook: Look = {
  ...nostalgicDuskLook,
  fog: "#6A788E",
  fogNear: 7.0,
  fogFar: 31,
  sun: { pos: [2.6, 5.4, 3.2], color: "#FFD69C", intensity: 1.46, shadow: 14 },
  hemi: { sky: "#A8B8CE", ground: "#5A565E", intensity: 0.85 },
  ambient: 0.20,
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.38,
};

export const surrealDawnReunitedShadowLook: Look = {
  ...nostalgicDuskLook,
  fog: "#6C7E98",
  fogNear: 7.6,
  fogFar: 34,
  sun: { pos: [-3.4, 5.6, 3.6], color: "#FFE0AC", intensity: 1.48, shadow: 15 },
  hemi: { sky: "#B4C4D8", ground: "#566274", intensity: 0.86 },
  ambient: 0.20,
  exposure: 1.00,
  bloom: 0.50,
  aperture: 0.36,
};

export const morningRiverbankParapetLook: Look = {
  ...melancholyAlleyLook,
  fog: "#7A8CA2",
  fogNear: 7.6,
  fogFar: 34,
  sun: { pos: [-3.2, 6.0, 3.4], color: "#FFE2B0", intensity: 1.50, shadow: 14 },
  hemi: { sky: "#BCCBE0", ground: "#62605C", intensity: 0.86 },
  ambient: 0.20,
  exposure: 1.00,
  bloom: 0.48,
  aperture: 0.38,
};

export const macroMorningClearConscienceLook: Look = {
  ...mutedOfficeLook,
  fog: "#8A8680",
  fogNear: 5.8,
  fogFar: 24,
  sun: { pos: [-2.4, 4.8, 2.4], color: "#FFE2AC", intensity: 1.50, shadow: 11 },
  hemi: { sky: "#C8D2E0", ground: "#6A6056", intensity: 0.87 },
  ambient: 0.20,
  exposure: 1.00,
  bloom: 0.48,
  aperture: 0.46,
};

export const morningBoulevardCraneFinaleLook: Look = {
  ...nostalgicDuskLook,
  fog: "#7E90A6",
  fogNear: 8.2,
  fogFar: 36,
  sun: { pos: [-3.8, 6.4, 3.8], color: "#FFE4B4", intensity: 1.52, shadow: 16 },
  hemi: { sky: "#C2D0E2", ground: "#64625E", intensity: 0.87 },
  ambient: 0.20,
  exposure: 1.00,
  bloom: 0.48,
  aperture: 0.36,
};

/** Shot 19 — Pre-Dawn Shuttered Shopfront Stoop: Returning Lost Wallet & Key Before Any Camera Reboots */
export const PreDawnShopfrontStoopWalletReturnBeforeRebootSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      {/* 68x24 misty blue-grey pre-dawn sky backdrop */}
      <mesh position={[0, 9.5, -22]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#5C7394" />
      </mesh>
      <mesh position={[0, 2.9, -21.6]} layers={LAYER_FX}>
        <planeGeometry args={[68, 8.6]} />
        <meshBasicMaterial color="#C8C4BC" transparent opacity={0.22} />
      </mesh>

      {/* Damp neighborhood stone sidewalk & cobblestone lane */}
      <Box size={[16.8, 0.24, 4.4]} pos={[0, -0.12, 0.65]} color="#7D8694" />
      <Box size={[16.8, 0.22, 0.18]} pos={[0, -0.09, -1.56]} color="#66707E" />
      <Box size={[16.8, 0.24, 7.2]} pos={[0, -0.18, -5.2]} color="#555E6E" />
      {Array.from({ length: 18 }).map((_, idx) => (
        <Box
          key={`spave-${idx}`}
          size={[0.018, 0.006, 4.2]}
          pos={[-5.95 + idx * 0.70, 0.004, 0.65]}
          color="#5E6774"
          shadow={false}
        />
      ))}

      {/* ELDER'S SHUTTERED NEIGHBORHOOD WATCH & PASTRY SHOPFRONT AT z=-2.18 */}
      <group position={[-0.45, 0, -2.18]}>
        <Box size={[6.4, 3.85, 0.36]} pos={[0, 1.925, 0]} color="#948B80" />
        <Box size={[6.5, 0.22, 0.44]} pos={[0, 3.74, 0.04]} color="#74685C" />
        {/* Stone stoop step + ribbed steel rolling shutter still locked for the night */}
        <Box size={[2.36, 0.14, 0.48]} pos={[-0.35, 0.07, 0.36]} color="#7A8290" />
        <Box size={[2.16, 2.44, 0.08]} pos={[-0.35, 1.34, 0.20]} color="#566070" />
        <Box size={[2.28, 0.26, 0.20]} pos={[-0.35, 2.64, 0.26]} color="#46505E" />
        {Array.from({ length: 10 }).map((_, rIdx) => (
          <Box
            key={`frib-${rIdx}`}
            size={[2.12, 0.026, 0.10]}
            pos={[-0.35, 0.32 + rIdx * 0.22, 0.21]}
            color="#404956"
          />
        ))}
        {/* Brass padlock hasp at bottom of shutter (what the Elder needed his lost brass key to open!) */}
        <Box size={[0.10, 0.08, 0.04]} pos={[0.52, 0.36, 0.25]} color="#D6B064" />

        {/* Right glass curiosity window bay + canvas awning + STILL-DEAD corner CCTV camera! */}
        <Box size={[1.82, 1.56, 0.10]} pos={[1.86, 1.52, 0.20]} color="#5C4838" />
        <mesh position={[1.86, 1.52, 0.255]} layers={LAYER_FX}>
          <planeGeometry args={[1.64, 1.38]} />
          <meshBasicMaterial color="#8BA2BC" transparent opacity={0.24} />
        </mesh>
        <group position={[1.86, 2.48, 0.48]} rotation={[0.28, 0, 0]}>
          {[-0.75, -0.45, -0.15, 0.15, 0.45, 0.75].map((ax, aIdx) => (
            <Box
              key={`sawn-${aIdx}`}
              size={[0.30, 0.04, 0.68]}
              pos={[ax, 0, 0]}
              color={aIdx % 2 === 0 ? "#6A7E94" : "#E4DDD0"}
            />
          ))}
        </group>

        {/* STILL-DEAD CCTV CAMERA ON THE SHOP EAVE (active={false} — zero camera witnesses this return!) */}
        <SurveillanceCameraProp pos={[2.08, 3.12, 0.34]} rotY={-0.62} tilt={0.42} active={false} time={time} scale={1.10} />

        {/* Hanging wrought-iron & brass pocket-watch trade emblem sign (pure sculptural watch silhouette, zero text!) */}
        <group position={[-1.78, 2.74, 0.42]}>
          <Box size={[0.06, 0.06, 0.56]} pos={[0, 0.18, -0.10]} color="#38404C" />
          <Cyl r={0.008} h={0.14} pos={[0, 0.10, 0.12]} color="#38404C" />
          <mesh position={[0, -0.06, 0.12]}>
            <torusGeometry args={[0.16, 0.022, 10, 24]} />
            <meshStandardMaterial color="#C8A25C" roughness={0.45} metalness={0.55} />
          </mesh>
          <Cyl r={0.14} h={0.022} pos={[0, -0.06, 0.12]} rot={[0, 0, Math.PI / 2]} color="#EAE2D2" />
          <Box size={[0.016, 0.09, 0.012]} pos={[0.02, -0.03, 0.12]} rot={[0.4, 0, 0]} color="#2E3440" />
        </group>

        {/* Early-morning wooden delivery crate & glass milk bottles stacked beside the shuttered stoop */}
        <group position={[-1.96, 0, 0.44]}>
          <Box size={[0.48, 0.28, 0.36]} pos={[0, 0.14, 0]} color="#866A50" />
          {[-0.12, 0.0, 0.12].map((mx, mIdx) => (
            <Cyl key={`milk-${mIdx}`} r={0.042} r2={0.026} h={0.22} pos={[mx, 0.38, 0.02]} color="#DCE8F4" />
          ))}
        </group>
      </group>

      {/* Wooden stoop bench, milk crate, elder's small hand-flashlight beam glow & unlit streetlamp */}
      <ParkBenchProp pos={[-2.95, 0, -1.45]} rotY={0.14} seed={4619} />
      <StreetLampProp pos={[2.65, 0, -1.48]} rotY={Math.PI} height={4.4} lit={false} />
      <VintageBicycleProp pos={[2.15, 0, -1.12]} rotY={-0.32} frameColor="#627A92" hasCrate={true} />

      {/* Warm early-morning noodle cart already simmering softly across the cobblestone lane + apartments */}
      <StreetNoodleCartProp pos={[3.85, 0, -4.15]} rotY={-0.38} time={time} />
      <UrbanApartmentFacade pos={[-5.2, 4.1, -12.0]} width={10.2} height={8.4} seed={4619} isNight={false} floors={5} cols={4} />
      <UrbanApartmentFacade pos={[5.2, 4.1, -12.4]} width={10.6} height={8.4} seed={4620} isNight={false} floors={5} cols={5} />
      <OverheadWires y={4.85} spanX={16.2} zPositions={[-2.1, -5.8, -9.6]} sag={0.40} />
      <PainterlyTree pos={[-4.6, 0, -6.6]} seed={4621} mood="dusk" scale={1.16} time={time} />
      <pointLight position={[-0.6, 1.35, -0.2]} color="#FFE2AE" intensity={2.1} distance={4.8} decay={1.8} />
    </group>
  );
};

/** Shot 20 — Dawn `<StreetNoodleCartProp>` Shared Hot Tea: Streetlamp & CCTV Flicker Back On AFTER the Good Deed Is Done */
export const DawnStreetNoodleCartPowerFlickerReturnSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  // Power & CCTV only reboot AFTER u > 0.56 while Khải and the Elder are already peacefully sharing hot tea!
  const gridRestored = u > 0.56;
  const camRestored = u > 0.62;
  return (
    <group>
      {/* 68x24 warming rose-amber dawn sky backdrop */}
      <mesh position={[0, 9.5, -22]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#6A80A0" />
      </mesh>
      <mesh position={[0, 3.0, -21.6]} layers={LAYER_FX}>
        <planeGeometry args={[68, 8.8]} />
        <meshBasicMaterial color="#F2C692" transparent opacity={0.30} />
      </mesh>

      {/* Cobblestone corner sidewalk & quiet dawn street */}
      <Box size={[16.4, 0.24, 5.2]} pos={[0, -0.12, 0.4]} color="#808896" />
      <Box size={[16.4, 0.22, 0.18]} pos={[0, -0.09, -2.18]} color="#687280" />
      <Box size={[16.4, 0.24, 7.4]} pos={[0, -0.18, -5.8]} color="#586170" />

      {/* Right simmering StreetNoodleCartProp casting cozy amber glow over the corner */}
      <StreetNoodleCartProp pos={[1.48, 0, -1.16]} rotY={-0.36} time={time} />

      {/* OPEN-LEGGED FOLDING STREET DINER TABLE AT [-0.56, 0, -0.72] (w=1.28, d=0.66 -> back edge -1.05!) */}
      {/* Khải sits at [-0.86, 0.10, -1.18] & Elder sits at [-0.24, 0.10, -1.18] (13cm clear of -1.05 -> ZERO clipping!) */}
      <group position={[-0.56, 0, -0.72]}>
        <Box size={[1.28, 0.048, 0.66]} pos={[0, 0.725, 0]} color="#7D5E46" />
        {/* 4 corner legs ONLY — open legroom underneath! */}
        {([-0.58, 0.58] as const).map((lx) =>
          ([-0.28, 0.28] as const).map((lz, zIdx) => (
            <Cyl key={`ntleg-${lx}-${zIdx}`} r={0.024} h={0.71} pos={[lx, 0.355, lz]} color="#4C5460" />
          ))
        )}

        {/* Two low wooden diner stools behind table back edge at local z=-0.48 (world z=-1.20) */}
        {([-0.30, 0.32] as const).map((sx, sIdx) => (
          <group key={`nstool-${sIdx}`} position={[sx, 0, -0.48]}>
            <Box size={[0.38, 0.045, 0.36]} pos={[0, 0.44, 0]} color="#6C503C" />
            <Box size={[0.045, 0.44, 0.045]} pos={[-0.15, 0.22, -0.14]} color="#4E3A2C" />
            <Box size={[0.045, 0.44, 0.045]} pos={[0.15, 0.22, -0.14]} color="#4E3A2C" />
            <Box size={[0.045, 0.44, 0.045]} pos={[-0.15, 0.22, 0.14]} color="#4E3A2C" />
            <Box size={[0.045, 0.44, 0.045]} pos={[0.15, 0.22, 0.14]} color="#4E3A2C" />
          </group>
        ))}

        {/* Two steaming noodle bowls, clay teapot, twin teacups & the safely returned leather wallet + brass key! */}
        <Cyl r={0.095} r2={0.065} h={0.06} pos={[-0.30, 0.78, -0.04]} color="#EFE8DA" />
        <Cyl r={0.095} r2={0.065} h={0.06} pos={[0.30, 0.78, -0.04]} color="#EFE8DA" />
        <Cyl r={0.062} r2={0.052} h={0.09} pos={[0.0, 0.795, 0.08]} color="#9E624C" />
        <DrinkMugProp pos={[-0.12, 0.75, -0.14]} seed={4620} steam={true} time={time} />
        <DrinkMugProp pos={[0.14, 0.75, -0.14]} seed={4621} steam={true} time={time} />
        {/* Returned wallet & brass key resting safely beside the Elder's right hand */}
        <Box size={[0.16, 0.028, 0.11]} pos={[0.46, 0.764, -0.12]} rot={[0, -0.18, 0]} color="#6E4A34" />
        <Box size={[0.055, 0.006, 0.014]} pos={[0.46, 0.782, -0.10]} rot={[0, 0.35, 0]} color="#DFBA6A" />
        {/* Chopstick cylinder & chili jar + gentle rising 3D steam from both hot bowls */}
        <Cyl r={0.036} h={0.12} pos={[-0.48, 0.81, 0.14]} color="#62788E" />
        <Cyl r={0.030} h={0.09} pos={[0.46, 0.795, 0.14]} color="#B85A48" />
        {([-0.30, 0.30] as const).map((bx, bIdx) =>
          [0, 1].map((sIdx) => {
            const p = (time * 0.42 + sIdx * 0.5 + bIdx * 0.25) % 1;
            return (
              <mesh
                key={`bsteam-${bIdx}-${sIdx}`}
                position={[bx + Math.sin(p * 4 + bIdx) * 0.03, 0.84 + p * 0.28, -0.04]}
                layers={LAYER_FX}
              >
                <sphereGeometry args={[0.024 + p * 0.030, 8, 8]} />
                <meshBasicMaterial color="#FFFDF6" transparent opacity={(1 - p) * 0.30} depthWrite={false} />
              </mesh>
            );
          })
        )}
      </group>

      {/* Stacked spare wooden stools & bamboo supply crate beside the noodle cart */}
      <group position={[2.68, 0, -1.32]}>
        {[0, 1, 2].map((stIdx) => (
          <Box
            key={`spstool-${stIdx}`}
            size={[0.32, 0.36, 0.32]}
            pos={[0, 0.18 + stIdx * 0.12, 0]}
            rot={[0, stIdx * 0.12, 0]}
            color={stIdx % 2 === 0 ? "#8C5448" : "#526E86"}
          />
        ))}
        <Box size={[0.52, 0.34, 0.40]} pos={[0.54, 0.17, 0.08]} rot={[0, -0.18, 0]} color="#9A7E5C" />
      </group>

      {/* BACKGROUND POLE WHERE STREETLAMP & CCTV BLINK BACK TO LIFE ONLY AFTER u > 0.56! */}
      <StreetLampProp pos={[-2.35, 0, -2.05]} height={4.4} lit={gridRestored} />
      <group position={[-1.85, 0, -2.12]}>
        <Cyl r={0.062} r2={0.052} h={3.85} pos={[0, 1.925, 0]} color="#3C4552" />
        <SurveillanceCameraProp pos={[0.18, 3.32, 0.14]} rotY={0.44} tilt={0.40} active={camRestored} time={time} scale={1.08} />
      </group>

      <UrbanApartmentFacade pos={[-5.2, 4.1, -11.8]} width={10.2} height={8.4} seed={4622} isNight={gridRestored} floors={5} cols={4} />
      <UrbanApartmentFacade pos={[5.2, 4.1, -12.2]} width={10.6} height={8.4} seed={4623} isNight={gridRestored} floors={5} cols={5} />
      <OverheadWires y={4.85} spanX={16.4} zPositions={[-2.2, -6.0, -9.8]} sag={0.40} />
      <PainterlyTree pos={[-3.9, 0, -6.2]} seed={4624} mood="dusk" scale={1.18} time={time} />
      <PainterlyTree pos={[4.4, 0, -6.6]} seed={4625} mood="dusk" scale={1.14} time={time} />
    </group>
  );
};

/** Shot 21 — Surreal Mindscape #6: Dawn `<CommuterTrainCar3D>` Across Mirror Sea Where Khải's Shadow Walks Reunited Beneath His Feet */
export const SurrealDawnMirrorWaterReunitedShadowSet: React.FC<{
  time: number;
  u: number;
  trainX: number;
  heroX: number;
}> = ({ time, trainX, heroX }) => {
  return (
    <group>
      {/* 68x24 luminous dawn-amber & dusty-slate sky backdrop */}
      <mesh position={[0, 9.6, -22]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#6D85A8" />
      </mesh>
      <mesh position={[0, 3.4, -21.6]} layers={LAYER_FX}>
        <planeGeometry args={[68, 9.6]} />
        <meshBasicMaterial color="#F6CFA0" transparent opacity={0.38} />
      </mesh>
      <mesh position={[-6.4, 5.2, -21.2]} layers={LAYER_FX}>
        <circleGeometry args={[1.35, 28]} />
        <meshBasicMaterial color="#FFF2CE" transparent opacity={0.74} />
      </mesh>

      <SurrealMirrorWaterFloor
        time={time}
        color="#445A76"
        rippleCenters={[
          [heroX, -0.58],
          [-2.4, -2.4],
          [2.6, -2.2],
        ]}
        paperBoats={[
          { pos: [-2.15, 0, -1.65], rotY: 0.28, glow: "#FFE4AC" },
          { pos: [1.95, 0, -1.95], rotY: -0.22, glow: "#FFE4AC" },
          { pos: [0.35, 0, -2.85], rotY: 0.16, glow: "#FFE4AC" },
        ]}
      />

      {/* Foreground sunlit limestone causeway pier (`z = -0.58, y = 0.08`) */}
      <Box size={[9.6, 0.16, 1.32]} pos={[0, 0.0, -0.58]} color="#98A0AE" />
      <Box size={[9.8, 0.04, 1.42]} pos={[0, 0.07, -0.58]} color="#B0B8C4" />
      {Array.from({ length: 13 }).map((_, pIdx) => (
        <Box
          key={`pjoint-${pIdx}`}
          size={[0.024, 0.008, 1.36]}
          pos={[-4.2 + pIdx * 0.70, 0.094, -0.58]}
          color="#7A8290"
          shadow={false}
        />
      ))}
      {/* Low carved stone bollards along rear edge of pier */}
      {[-3.6, -1.8, 0.0, 1.8, 3.6].map((bx, bIdx) => (
        <group key={`bollard-${bIdx}`} position={[bx, 0.09, -1.16]}>
          <Box size={[0.18, 0.32, 0.18]} pos={[0, 0.16, 0]} color="#86909E" />
          <Box size={[0.22, 0.05, 0.22]} pos={[0, 0.34, 0]} color="#9EA6B4" />
        </group>
      ))}

      {/* REUNITED PEACEFUL GROUNDED SHADOW SILHOUETTE ANCHORED DIRECTLY BENEATH KHẢI'S FEET! */}
      <group position={[heroX - 0.14, 0.096, -0.66]} rotation={[-Math.PI / 2, 0, -0.18]}>
        <mesh layers={LAYER_FX}>
          <circleGeometry args={[0.26, 20]} />
          <meshBasicMaterial color="#3A4658" transparent opacity={0.46} />
        </mesh>
        <mesh position={[-0.36, 0, 0]} layers={LAYER_FX}>
          <planeGeometry args={[0.52, 0.18]} />
          <meshBasicMaterial color="#3A4658" transparent opacity={0.38} />
        </mesh>
      </group>

      {/* Background raised stone viaduct & gliding dawn CommuterTrainCar3D (`z = -5.15`) */}
      <group position={[0, 0, -5.15]}>
        <Box size={[24.0, 0.26, 1.85]} pos={[0, 0.24, 0]} color="#6E7A8C" />
        {[-7.2, -3.6, 0.0, 3.6, 7.2].map((vx, vIdx) => (
          <Box key={`vpier-${vIdx}`} size={[0.58, 0.56, 1.45]} pos={[vx, -0.04, 0]} color="#5C687A" />
        ))}
        <CommuterTrainCar3D pos={[trainX, 0.36, 0]} bodyColor="#5E7892" stripeColor="#E2B46A" doorOpen={0} />
        {/* Overhead railway catenary gantry frames along the dawn viaduct */}
        {[-5.4, 0.0, 5.4].map((gx, gIdx) => (
          <group key={`catenary-${gIdx}`} position={[gx, 0.36, 0]}>
            <Cyl r={0.035} h={3.6} pos={[0, 1.8, -1.28]} color="#525E70" />
            <Cyl r={0.035} h={3.6} pos={[0, 1.8, 1.28]} color="#525E70" />
            <Box size={[0.07, 0.08, 2.72]} pos={[0, 3.56, 0]} color="#525E70" />
          </group>
        ))}
      </group>

      {/* Vintage cast-iron pier lantern posts flanking the far ends of the limestone causeway */}
      {([-3.6, 3.6] as const).map((lx, lIdx) => (
        <group key={`pier-lamp-${lIdx}`} position={[lx, 0.09, -1.16]}>
          <Cyl r={0.032} h={2.05} pos={[0, 1.38, 0]} color="#424C5A" />
          <Box size={[0.20, 0.26, 0.20]} pos={[0, 2.48, 0]} color="#4E5868" />
          <mesh position={[0, 2.48, 0]} layers={LAYER_FX}>
            <sphereGeometry args={[0.075, 10, 10]} />
            <meshBasicMaterial color="#FFE8B6" />
          </mesh>
        </group>
      ))}

      <AtmosphericParticles3D variant="memory-petals" count={34} span={[9.2, 4.0, 6.8]} center={[0, 2.0, -2.2]} time={time} seed={4621} />
    </group>
  );
};

/** Shot 22 — Crisp Autumn-Morning Riverbank Stone Parapet & Golden Ginkgo Promenade */
export const MorningRiverbankStoneParapetAndGinkgoWalkSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      {/* 68x24 airy morning slate-sky + golden dawn horizon wash */}
      <mesh position={[0, 9.6, -22]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#7E96B4" />
      </mesh>
      <mesh position={[0, 3.2, -21.6]} layers={LAYER_FX}>
        <planeGeometry args={[68, 9.0]} />
        <meshBasicMaterial color="#F2D4A6" transparent opacity={0.32} />
      </mesh>

      {/* Upper stone promenade deck (`z in [-1.42, +3.2]`) + lower river water (`z in [-13.5, -1.42], y = -0.75`) */}
      <Box size={[17.2, 0.26, 4.8]} pos={[0, -0.13, 0.96]} color="#9BA2AE" />
      <Box size={[17.2, 0.92, 0.34]} pos={[0, -0.42, -1.36]} color="#7D8694" />
      <Box size={[24.0, 0.20, 12.6]} pos={[0, -0.85, -7.8]} color="#526C8A" />

      {/* Shimmering morning sun ripples across the river surface */}
      {[-3.2, -0.8, 1.6, 4.0].map((rx, rIdx) => (
        <mesh
          key={`riv-glint-${rIdx}`}
          position={[rx + Math.sin(time * 0.9 + rIdx) * 0.18, -0.73, -3.6 - (rIdx % 2) * 1.4]}
          rotation={[-Math.PI / 2, 0, 0]}
          layers={LAYER_FX}
        >
          <planeGeometry args={[1.45, 0.08]} />
          <meshBasicMaterial color="#FFEAB8" transparent opacity={0.42} />
        </mesh>
      ))}

      {/* CARVED STONE RIVER PARAPET BALUSTRADE AT z=-1.32 (height 0.92m — frames Khải cleanly from waist up!) */}
      <group position={[0, 0, -1.32]}>
        <Box size={[14.8, 0.14, 0.26]} pos={[0, 0.07, 0]} color="#828A98" />
        <Box size={[14.8, 0.09, 0.28]} pos={[0, 0.90, 0]} color="#A2AAB6" />
        {Array.from({ length: 25 }).map((_, bIdx) => (
          <Cyl
            key={`rbal-${bIdx}`}
            r={0.042}
            r2={0.056}
            h={0.72}
            pos={[-6.0 + bIdx * 0.50, 0.50, 0]}
            color="#8E96A4"
          />
        ))}
        {[-4.5, -1.5, 1.5, 4.5].map((px, pIdx) => (
          <Box key={`rnewel-${pIdx}`} size={[0.28, 0.98, 0.32]} pos={[px, 0.49, 0]} color="#7A8290" />
        ))}
      </group>

      {/* Park bench, vintage bicycle, unlit morning lamp & lush autumn ginkgo PainterlyTrees */}
      <ParkBenchProp pos={[-2.45, 0, -0.46]} rotY={0.04} seed={4622} />
      <VintageBicycleProp pos={[2.68, 0, -0.58]} rotY={-0.28} frameColor="#5A748C" hasFrontBasket={true} />

      {/* Scattered fallen golden ginkgo leaves along the promenade stones + moored wooden punt boat on the river */}
      {[-1.8, -1.1, -0.4, 0.6, 1.4, 2.1].map((gx, gIdx) => (
        <mesh
          key={`gleaf-${gIdx}`}
          position={[gx, 0.008, -0.82 + (gIdx % 3) * 0.28]}
          rotation={[-Math.PI / 2, 0, gIdx * 0.9]}
          layers={LAYER_FX}
        >
          <circleGeometry args={[0.045, 8]} />
          <meshBasicMaterial color={gIdx % 2 === 0 ? "#DFA24E" : "#C8843E"} />
        </mesh>
      ))}
      <group position={[-2.65, -0.74 + Math.sin(time * 1.4) * 0.02, -4.45]} rotation={[0, 0.24, Math.sin(time * 1.4) * 0.02]}>
        <Box size={[1.86, 0.18, 0.56]} pos={[0, 0.08, 0]} color="#6E523E" />
        <Box size={[1.56, 0.06, 0.44]} pos={[0, 0.16, 0]} color="#866850" />
        <Box size={[0.14, 0.04, 0.52]} pos={[-0.36, 0.19, 0]} color="#5C4434" />
        <Box size={[0.14, 0.04, 0.52]} pos={[0.36, 0.19, 0]} color="#5C4434" />
      </group>
      <StreetLampProp pos={[-3.85, 0, -0.98]} height={4.4} lit={false} />
      <StreetLampProp pos={[3.95, 0, -0.98]} rotY={Math.PI} height={4.4} lit={false} />
      <PainterlyTree pos={[-3.35, 0, -0.25]} seed={4626} mood="autumn" scale={1.22} time={time} />
      <PainterlyTree pos={[3.55, 0, -0.35]} seed={4627} mood="autumn" scale={1.18} time={time} />

      {/* Distant stone river bridge & opposite embankment apartment skyline + lower boardwalk morning walkers */}
      <Box size={[24.0, 0.36, 1.4]} pos={[0, 1.15, -10.4]} color="#7D8796" />
      {[-6.4, -2.2, 2.2, 6.4].map((ax, aIdx) => (
        <Box key={`brpier-${aIdx}`} size={[0.85, 1.95, 1.5]} pos={[ax, 0.12, -10.4]} color="#6C7686" />
      ))}
      <UrbanApartmentFacade pos={[-5.6, 3.8, -14.2]} width={10.4} height={8.2} seed={4628} isNight={false} floors={5} cols={4} />
      <UrbanApartmentFacade pos={[5.6, 3.8, -14.6]} width={10.8} height={8.2} seed={4629} isNight={false} floors={5} cols={5} />

      <Box size={[28.0, 0.16, 1.1]} pos={[0, -0.56, -2.35]} color="#76808E" />
      <ProceduralNPC lane={[[-15, -0.48, -2.35], [15, -0.48, -2.35]]} speed={0.78} seed={4634} isBlank={false} time={time} />
      <ProceduralNPC lane={[[15, -0.48, -2.52], [-15, -0.48, -2.52]]} speed={0.72} seed={4635} isBlank={true} time={time} />
      <AtmosphericParticles3D variant="autumn-leaves" count={28} span={[8.4, 3.8, 5.2]} center={[0, 1.9, -1.2]} time={time} seed={4622} />
    </group>
  );
};

/** Shot 23 — Macro Sunlit Morning Window Alcove: Watery `shine` Eyes & the Quiet Freedom of Having Nothing to Hide */
export const MacroMorningWindowClearConscienceSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      {/* Warm sunlit oak planks & gouache parchment-plaster room walls */}
      <Box size={[8.6, 0.20, 6.4]} pos={[0, -0.10, -0.6]} color="#886F5A" />
      <Box size={[8.6, 3.6, 0.22]} pos={[0, 1.8, -2.15]} color="#B2A698" />
      <Box size={[0.22, 3.6, 6.4]} pos={[-3.2, 1.8, -0.6]} color="#A29688" />
      <Box size={[0.22, 3.6, 6.4]} pos={[3.2, 1.8, -0.6]} color="#A29688" />
      <RoomTrim w={6.4} d={6.0} h={3.48} backZ={-2.15} leftX={-3.2} color="#6C5846" />

      {/* Left bright morning window pouring golden daylight across Khải's face */}
      <DetailedCityWindow
        pos={[-1.22, 1.72, -2.01]}
        w={1.96}
        h={1.82}
        skyColor="#88A4C6"
        curtainColor="#8A94A6"
        isNight={false}
      />

      {/* Diagonal translucent morning sunbeam ribbons streaming from the left window */}
      {[0, 1].map((bIdx) => (
        <mesh
          key={`mbeam-${bIdx}`}
          position={[-0.48 + bIdx * 0.34, 1.44 - bIdx * 0.14, -1.12]}
          rotation={[0, 0.16, -0.46]}
          layers={LAYER_FX}
        >
          <planeGeometry args={[1.56, 0.34]} />
          <meshBasicMaterial color="#FFEAC0" transparent opacity={0.14} side={THREE.DoubleSide} depthWrite={false} />
        </mesh>
      ))}
      <pointLight position={[-0.95, 1.75, -0.35]} color="#FFE0A6" intensity={2.6} distance={4.8} decay={1.8} />

      {/* Softly out-of-focus background right bookshelf, wall art & console shelf with steaming morning tea */}
      <StuffedBookshelf pos={[1.38, 0, -1.86]} rotY={-0.12} w={1.08} h={1.98} />
      <WallPosterCluster pos={[0.22, 1.84, -2.01]} />
      <group position={[-1.18, 0.78, -1.78]}>
        <Box size={[1.12, 0.05, 0.32]} pos={[0, 0, 0]} color="#745A46" />
        <DrinkMugProp pos={[0.28, 0.025, 0.02]} seed={4623} steam={true} time={time} />
        <Box size={[0.24, 0.04, 0.18]} pos={[-0.18, 0.045, 0.02]} rot={[0, 0.14, 0]} color="#5C748C" />
        {/* Antique brass Ring of Gyges left peacefully behind as a harmless paperweight on the book */}
        <mesh position={[-0.16, 0.072, 0.02]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.026, 0.006, 8, 20]} />
          <meshStandardMaterial color="#D8AE5E" roughness={0.45} metalness={0.55} />
        </mesh>
      </group>

      <AtmosphericParticles3D variant="dust-motes" count={20} span={[2.8, 1.8, 2.2]} center={[0, 1.3, -0.9]} time={time} seed={4623} />
    </group>
  );
};

/** Shot 24 — Multi-Waypoint Grand Crane Pullback Finale: Sunlit Morning Boulevard Under Rebooted Cameras */
export const CraneFinaleRebootedMorningBoulevardIntegritySet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      {/* 68x24 luminous morning gouache sky + warm amber sunrise glow */}
      <mesh position={[0, 9.8, -22]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#829BB8" />
      </mesh>
      <mesh position={[0, 3.6, -21.6]} layers={LAYER_FX}>
        <planeGeometry args={[68, 10.2]} />
        <meshBasicMaterial color="#F6D4A2" transparent opacity={0.36} />
      </mesh>

      {/* Wide sunlit boulevard sidewalk, curb & zebra crosswalk */}
      <Box size={[20.4, 0.24, 4.8]} pos={[0, -0.12, 0.85]} color="#9EA6B2" />
      <Box size={[20.4, 0.22, 0.18]} pos={[0, -0.09, -1.56]} color="#7D8694" />
      <Box size={[20.4, 0.24, 7.6]} pos={[0, -0.18, -5.4]} color="#606978" />
      <Box size={[20.4, 0.24, 6.2]} pos={[0, -0.12, -12.1]} color="#929AA6" />

      {Array.from({ length: 21 }).map((_, idx) => (
        <Box
          key={`fpave-${idx}`}
          size={[0.02, 0.006, 4.6]}
          pos={[-7.0 + idx * 0.70, 0.004, 0.85]}
          color="#7A8390"
          shadow={false}
        />
      ))}
      {Array.from({ length: 7 }).map((_, zIdx) => (
        <Box
          key={`fzebra-${zIdx}`}
          size={[1.76, 0.008, 0.44]}
          pos={[1.85, -0.055, -2.05 - zIdx * 0.72]}
          color="#EAE6DC"
          shadow={false}
        />
      ))}

      {/* RIGHT REBOOTED TRAFFIC SIGNAL & ACTIVE BLINKING SURVEILLANCE CAMERA GANTRY (x=2.65 -> clear of crane path!) */}
      <group position={[2.65, 0, -1.36]}>
        <Cyl r={0.14} r2={0.18} h={0.22} pos={[0, 0.11, 0]} color="#485260" />
        <Cyl r={0.072} r2={0.060} h={4.4} pos={[0, 2.25, 0]} color="#3C4552" />
        <Box size={[1.56, 0.09, 0.09]} pos={[-0.72, 4.02, 0]} color="#3C4552" />
        {/* Green WALK signal lit brightly in the morning sun */}
        <Box size={[0.28, 0.56, 0.24]} pos={[-0.26, 2.48, 0.06]} color="#2D3440" />
        <mesh position={[-0.26, 2.60, 0.185]} layers={LAYER_FX}>
          <circleGeometry args={[0.082, 14]} />
          <meshBasicMaterial color="#463838" />
        </mesh>
        <mesh position={[-0.26, 2.36, 0.185]} layers={LAYER_FX}>
          <circleGeometry args={[0.085, 16]} />
          <meshBasicMaterial color="#6CE09C" />
        </mesh>
        <SurveillanceCameraProp pos={[-0.18, 3.28, 0.14]} rotY={-0.52} tilt={0.40} active={true} time={time} scale={1.08} />
        <SurveillanceCameraProp pos={[-0.92, 3.96, 0.12]} rotY={-0.24} tilt={0.44} active={true} time={time + 0.9} scale={1.04} />
      </group>

      {/* Left open morning book & coffee corner shopfront (Elder's shop now happily open!) */}
      <group position={[-3.85, 0, -1.28]} rotation={[0, 0.22, 0]}>
        <Box size={[2.35, 3.25, 1.45]} pos={[0, 1.625, 0]} color="#A89C8E" />
        <Box size={[1.64, 1.32, 0.10]} pos={[0, 1.48, 0.70]} color="#5C4838" />
        <mesh position={[0, 1.48, 0.76]} layers={LAYER_FX}>
          <planeGeometry args={[1.48, 1.16]} />
          <meshBasicMaterial color="#FFE6B4" transparent opacity={0.54} />
        </mesh>
        <group position={[0, 2.38, 0.92]} rotation={[0.30, 0, 0]}>
          {[-0.82, -0.49, -0.16, 0.16, 0.49, 0.82].map((ax, aIdx) => (
            <Box
              key={`fawn-${aIdx}`}
              size={[0.33, 0.04, 0.76]}
              pos={[ax, 0, 0]}
              color={aIdx % 2 === 0 ? "#668096" : "#EAE2D4"}
            />
          ))}
        </group>
        {/* Two small morning bistro café tables with steaming coffee mugs outside the reopened corner shop */}
        {[-0.58, 0.58].map((tx, tIdx) => (
          <group key={`bistro-${tIdx}`} position={[tx, 0, 1.18]}>
            <Cyl r={0.28} h={0.035} pos={[0, 0.72, 0]} color="#7D604A" />
            <Cyl r={0.025} h={0.70} pos={[0, 0.35, 0]} color="#3E4652" />
            <Cyl r={0.18} h={0.025} pos={[0, 0.015, 0]} color="#3E4652" />
            <DrinkMugProp pos={[0.06, 0.74, 0.02]} seed={4640 + tIdx} steam={true} time={time} />
          </group>
        ))}
      </group>

      {/* Park bench, vintage bicycle, boulevard streetlamps, morning facades, painterly trees & lively crowd */}
      <ParkBenchProp pos={[-1.85, 0, -1.18]} rotY={0.02} seed={4624} />
      <VintageBicycleProp pos={[3.55, 0, -0.82]} rotY={-0.36} frameColor="#5C768E" hasFrontBasket={true} />
      <StreetLampProp pos={[-3.2, 0, -1.42]} height={4.5} lit={false} />
      <StreetLampProp pos={[4.4, 0, -6.2]} rotY={Math.PI} height={4.5} lit={false} />
      <StreetLampProp pos={[-4.6, 0, -6.2]} height={4.5} lit={false} />
      <UrbanApartmentFacade pos={[-5.6, 4.2, -12.6]} width={10.8} height={8.6} seed={4630} isNight={false} floors={5} cols={4} />
      <UrbanApartmentFacade pos={[5.6, 4.2, -13.0]} width={11.0} height={8.6} seed={4631} isNight={false} floors={5} cols={5} />
      <OverheadWires y={5.1} spanX={18.2} zPositions={[-1.8, -6.2, -10.4]} sag={0.40} />
      <PainterlyTree pos={[-5.2, 0, -7.2]} seed={4632} mood="sunny" scale={1.24} time={time} />
      <PainterlyTree pos={[0.2, 0, -8.4]} seed={4633} mood="sunny" scale={1.18} time={time} />
      <PainterlyTree pos={[5.4, 0, -7.6]} seed={4634} mood="sunny" scale={1.22} time={time} />

      <ProceduralNPC lane={[[-16, 0, -3.6], [16, 0, -3.6]]} speed={0.84} seed={4636} isBlank={false} time={time} />
      <ProceduralNPC lane={[[16, 0, -4.8], [-16, 0, -4.8]]} speed={0.78} seed={4637} isBlank={true} time={time} />
      <ProceduralNPC lane={[[-16, 0, -6.4], [16, 0, -6.4]]} speed={0.80} seed={4638} isBlank={false} time={time} />
      <ProceduralNPC lane={[[16, 0, -7.2], [-16, 0, -7.2]]} speed={0.74} seed={4639} isBlank={true} time={time} />
      <AtmosphericParticles3D variant="dust-motes" count={24} span={[9.6, 3.8, 6.4]} center={[0, 1.8, -2.0]} time={time} seed={4624} />
    </group>
  );
};
