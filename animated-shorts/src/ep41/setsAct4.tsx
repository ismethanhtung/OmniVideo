// EP41 Act IV — Engine v3.0 Kintsugi Dawn Unarmoring, Sunlit Watch-Shop Doorstep & Crane Finale (>= 620 Lines)
// Topic: "Nghịch lý của ‘chiếc vỏ gai’" (Vulnerability Courage & Sunlit Kintsugi Resolution)
// Shots 19, 20, 21, 22, 23, 24
import React from "react";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look } from "../engine/Stage";
import {
  melancholyAlleyLook,
  mutedOfficeLook,
  nostalgicDuskLook,
} from "../engine/ling/moods";
import {
  AtmosphericParticles3D,
  CommuterTrainCar3D,
  DetailedCityWindow,
  DrinkMugProp,
  LivedInBed,
  OverheadWires,
  PainterlyTree,
  ParkBenchProp,
  ProceduralNPC,
  RoomTrim,
  StreetLampProp,
  StuffedBookshelf,
  SurrealMirrorWaterFloor,
  UrbanApartmentFacade,
  VintageBicycleProp,
} from "../engine/ling/decor3d";

export const dawnMirrorKintsugiArmorLook: Look = {
  ...nostalgicDuskLook,
  fog: "#7B788E",
  fogNear: 7.5,
  fogFar: 32,
  sun: { pos: [2.6, 5.4, -6.0], color: "#FFD8A0", intensity: 1.54, shadow: 14 },
  hemi: { sky: "#C8B8C6", ground: "#5B687E", intensity: 0.85 },
  ambient: 0.19,
  exposure: 1.00,
  bloom: 0.50,
  aperture: 0.36,
};

export const dawnAtticMusicBoxSunLook: Look = {
  ...melancholyAlleyLook,
  fog: "#9E9488",
  fogNear: 7.0,
  fogFar: 28,
  sun: { pos: [-3.2, 5.2, 2.4], color: "#FFE0AC", intensity: 1.52, shadow: 12 },
  hemi: { sky: "#D8C8B2", ground: "#685E58", intensity: 0.86 },
  ambient: 0.19,
  exposure: 1.00,
  bloom: 0.48,
  aperture: 0.38,
};

export const morningWatchShopDoorstepLook: Look = {
  ...melancholyAlleyLook,
  fog: "#B8A68E",
  fogNear: 7.5,
  fogFar: 32,
  sun: { pos: [3.2, 6.2, 3.8], color: "#FFE2B0", intensity: 1.56, shadow: 14 },
  hemi: { sky: "#DFCEB6", ground: "#646E80", intensity: 0.86 },
  ambient: 0.19,
  exposure: 1.00,
  bloom: 0.48,
  aperture: 0.36,
};

export const sunlitOfficeCourtyardCoffeeLook: Look = {
  ...mutedOfficeLook,
  fog: "#A8AEB6",
  fogNear: 7.8,
  fogFar: 32,
  sun: { pos: [-2.8, 6.4, 3.6], color: "#FFE4B4", intensity: 1.54, shadow: 14 },
  hemi: { sky: "#D4DCE6", ground: "#68727E", intensity: 0.86 },
  ambient: 0.19,
  exposure: 1.00,
  bloom: 0.44,
  aperture: 0.38,
};

export const macroSunlitShopWindowLook: Look = {
  ...melancholyAlleyLook,
  fog: "#B4A28A",
  fogNear: 6.8,
  fogFar: 28,
  sun: { pos: [2.4, 5.2, 3.4], color: "#FFE2B2", intensity: 1.52, shadow: 11 },
  hemi: { sky: "#DECDB4", ground: "#665E58", intensity: 0.86 },
  ambient: 0.19,
  exposure: 1.00,
  bloom: 0.48,
  aperture: 0.44,
};

export const craneMorningWatchmakerLaneLook: Look = {
  ...melancholyAlleyLook,
  fog: "#C4B096",
  fogNear: 8.5,
  fogFar: 36,
  sun: { pos: [3.8, 7.2, -8.0], color: "#FFE2AE", intensity: 1.62, shadow: 16 },
  hemi: { sky: "#E4D2BA", ground: "#646E82", intensity: 0.87 },
  ambient: 0.19,
  exposure: 1.00,
  bloom: 0.50,
  aperture: 0.34,
};

/**
 * SHOT 19 SET — SURREAL MINDSCAPE #6: Dawn Mirror-Lake Where Dark Iron Armor Plates Fall Open Into Golden Kintsugi
 * Over `<SurrealMirrorWaterFloor>`, 6 unbuckled dark wrought-iron armor segments & dulled thorns rest harmlessly
 * on the water around a stone plinth glowing with radiant golden kintsugi veins, fireflies, and drifting memory petals.
 */
export const SurrealDawnMirrorLakeFallenArmorKintsugiSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const goldGlow = 0.55 + 0.45 * Math.min(1, u * 1.35);
  const fallenAngles = [-2.45, -1.62, -0.82, 0.84, 1.68, 2.48];

  return (
    <group>
      {/* Wide 68x24 Luminous Dawn Rose-Slate Gouache Sky Backdrop */}
      <mesh position={[0, 8.8, -22]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#6C7E9C" />
      </mesh>
      <mesh position={[0, 2.6, -21.4]} layers={LAYER_FX}>
        <planeGeometry args={[68, 7.8]} />
        <meshBasicMaterial color="#F2C89E" transparent opacity={0.34} />
      </mesh>
      <mesh position={[2.8, 4.2, -20.8]} layers={LAYER_FX}>
        <circleGeometry args={[1.15, 28]} />
        <meshBasicMaterial color="#FFF4D2" transparent opacity={0.56} />
      </mesh>

      <PainterlyTree pos={[-5.8, 0, -7.2]} seed={4161} mood="sunny" scale={1.16} time={time} />
      <PainterlyTree pos={[5.9, 0, -7.8]} seed={4162} mood="sunny" scale={1.12} time={time} />

      {/* Dawn Mirror-Water Floor + Fireflies + Drifting Memory Petals */}
      <SurrealMirrorWaterFloor
        time={time}
        color="#4B627C"
        rippleCenters={[
          [0, -0.35],
          [-1.45, 0.35],
          [1.52, 0.28],
        ]}
      />
      <AtmosphericParticles3D
        variant="fireflies"
        count={24}
        span={[8.4, 3.6, 7.2]}
        center={[0, 1.7, -1.0]}
        time={time}
        seed={4119}
      />
      <AtmosphericParticles3D
        variant="memory-petals"
        count={26}
        span={[8.8, 4.0, 7.4]}
        center={[0, 2.1, -1.2]}
        time={time}
        seed={4129}
      />

      {/* Circular Stone Sanctuary Plinth Traced With Glowing Golden Kintsugi Fracture Seams */}
      <group position={[0, 0, -0.35]}>
        <Cyl r={1.85} h={0.08} pos={[0, 0.04, 0]} color="#828E9E" />
        <Cyl r={1.45} h={0.08} pos={[0, 0.10, 0]} color="#96A0AE" />
        {/* Radiant Golden Kintsugi Veins Radiating Across the Healed Stone Cracks (LAYER_FX) */}
        {[0.25, 1.18, 2.15, 3.08, 4.12, 5.18].map((ka, kIdx) => (
          <group key={`kintsugi-vein-${kIdx}`} position={[0, 0.144, 0]} rotation={[0, ka, 0]}>
            <mesh position={[0, 0, 0.68]} rotation={[-Math.PI / 2, 0, 0.14]} layers={LAYER_FX}>
              <planeGeometry args={[0.026, 1.28]} />
              <meshBasicMaterial color="#FFE28A" transparent opacity={goldGlow} />
            </mesh>
            <mesh position={[0.14, 0, 0.92]} rotation={[-Math.PI / 2, 0, -0.48]} layers={LAYER_FX}>
              <planeGeometry args={[0.018, 0.56]} />
              <meshBasicMaterial color="#FFE8A6" transparent opacity={goldGlow * 0.88} />
            </mesh>
          </group>
        ))}

        {/* 6 Unbuckled Dark Wrought-Iron Armor Plates & Fallen Rib Segments Lying Harmlessly Open on the Water */}
        {fallenAngles.map((ang, fIdx) => {
          const dist = 1.62 + (fIdx % 2) * 0.24;
          return (
            <group
              key={`fallen-armor-${fIdx}`}
              position={[Math.sin(ang) * dist, 0.05, Math.cos(ang) * dist]}
              rotation={[1.38, ang, (fIdx % 2 === 0 ? 1 : -1) * 0.18]}
            >
              <Box size={[0.42, 0.72, 0.055]} pos={[0, 0, 0]} color="#465162" />
              <Box size={[0.46, 0.06, 0.075]} pos={[0, 0.22, 0.01]} color="#3A4352" />
              <Box size={[0.46, 0.06, 0.075]} pos={[0, -0.22, 0.01]} color="#3A4352" />
              <Cyl r={0.018} r2={0.005} h={0.20} pos={[-0.10, 0.06, 0.11]} rot={[Math.PI / 2, 0, 0]} color="#384150" />
              <Cyl r={0.018} r2={0.005} h={0.18} pos={[0.10, -0.06, 0.10]} rot={[Math.PI / 2, 0, 0]} color="#384150" />
            </group>
          );
        })}
        <pointLight position={[0, 0.55, 0.25]} color="#FFD488" intensity={3.2} distance={5.6} decay={1.8} />
      </group>
    </group>
  );
};

/**
 * SHOT 20 SET — Golden Dawn Attic Bedroom Desk With Healed Kintsugi Porcelain Music-Box & Morning Dust Motes
 * Desk at z = -1.04, w = 1.48, d = 0.66 -> back edge -1.37; Hero seated at [-0.08, 0.10, -1.50] (ZERO clipping!).
 */
export const DawnBedroomWindowsillWindingRepairedMusicBoxSet: React.FC<{ time: number }> = ({ time }) => {
  const birdSpin = time * 0.95;

  return (
    <group>
      <Box size={[7.6, 0.22, 6.4]} pos={[0, -0.11, -0.9]} color="#856A54" />
      <Box size={[2.6, 0.016, 1.85]} pos={[-0.05, 0.008, -0.62]} color="#9A7B68" />
      <Box size={[7.6, 3.6, 0.20]} pos={[0, 1.80, -3.08]} color="#C6B8A4" />
      <Box size={[0.20, 3.6, 6.4]} pos={[-3.32, 1.80, -0.9]} color="#BAA994" />
      <Box size={[0.20, 3.6, 6.4]} pos={[3.32, 1.80, -0.9]} color="#BAA994" />
      <RoomTrim w={7.0} d={6.0} h={3.52} backZ={-3.02} leftX={-3.28} color="#685140" />

      {/* Sunlit Morning Window + Floating Golden Sunbeam Dust Motes */}
      <DetailedCityWindow
        pos={[-1.42, 2.02, -2.94]}
        w={2.25}
        h={1.72}
        isNight={false}
        skyColor="#9EBAD8"
        curtainColor="#8A7E72"
      />
      <AtmosphericParticles3D
        variant="dust-motes"
        count={28}
        span={[3.8, 2.4, 2.8]}
        center={[-0.45, 1.45, -1.25]}
        time={time}
        seed={4120}
      />

      {/* OPEN 4-LEGGED STUDY DESK AT [-0.08, 0, -1.04] (w = 1.48, d = 0.66 -> back edge -1.37) */}
      <group position={[-0.08, 0, -1.04]}>
        <Box size={[1.48, 0.055, 0.66]} pos={[0, 0.74, 0]} color="#927358" />
        {([-0.68, 0.68] as const).map((lx) =>
          ([-0.27, 0.27] as const).map((lz, kIdx) => (
            <Box key={`dd-leg-${lx}-${kIdx}`} size={[0.06, 0.72, 0.06]} pos={[lx, 0.36, lz]} color="#624A39" />
          ))
        )}

        {/* Healed Kintsugi Porcelain Bird Music-Box Gently Revolving in Morning Sunlight! */}
        <Box size={[0.56, 0.012, 0.36]} pos={[0.02, 0.774, 0.04]} color="#537262" />
        <group position={[0.02, 0.78, 0.06]}>
          <Cyl r={0.095} h={0.075} pos={[0, 0.04, 0]} color="#F4EEE2" />
          <mesh position={[0, 0.078, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.096, 0.006, 6, 24]} />
            <meshStandardMaterial color="#D4AE64" roughness={0.48} />
          </mesh>
          <group position={[0, 0.115, 0]} rotation={[0, birdSpin, 0]}>
            <Cyl r={0.036} r2={0.052} h={0.078} pos={[0, 0, 0]} color="#FAF4E8" />
            <mesh position={[0, 0.052, 0.012]}>
              <sphereGeometry args={[0.028, 12, 10]} />
              <meshStandardMaterial color="#FAF4E8" roughness={0.72} />
            </mesh>
            <Box size={[0.062, 0.036, 0.014]} pos={[-0.045, 0.016, 0]} rot={[0, 0.18, 0.32]} color="#FAF4E8" />
            <Box size={[0.062, 0.036, 0.014]} pos={[0.045, 0.016, 0]} rot={[0, -0.18, -0.32]} color="#FAF4E8" />
            {/* Gleaming Gold Kintsugi Seam Across the Healed Porcelain Figure */}
            <mesh position={[0, 0.01, 0.042]} rotation={[0, 0, 0.24]} layers={LAYER_FX}>
              <planeGeometry args={[0.009, 0.088]} />
              <meshBasicMaterial color="#FFE288" />
            </mesh>
          </group>
        </group>

        {/* Turned-off Brass Desk Lamp, Morning Steaming Tea Mug & Neatly Closed Tool Case */}
        <group position={[-0.48, 0.77, -0.10]}>
          <Cyl r={0.08} h={0.03} pos={[0, 0.015, 0]} color="#5A4B3E" />
          <Cyl r={0.012} h={0.36} pos={[0.04, 0.19, 0.02]} rot={[0.10, 0, -0.24]} color="#C29C5C" />
          <Cyl r={0.11} r2={0.055} h={0.10} pos={[0.15, 0.35, 0.04]} rot={[0.20, 0, -0.62]} color="#5C7466" />
        </group>
        <DrinkMugProp pos={[0.44, 0.77, 0.08]} seed={4164} steam={true} time={time} />
        <Box size={[0.26, 0.07, 0.19]} pos={[-0.42, 0.805, 0.14]} rot={[0, 0.16, 0]} color="#745440" />
      </group>

      {/* Wooden Chair at [-0.08, 0, -1.52] (Hero at [-0.08, 0.10, -1.50]) */}
      <group position={[-0.08, 0, -1.52]}>
        <Box size={[0.44, 0.05, 0.42]} pos={[0, 0.45, 0]} color="#6E5440" />
        <Box size={[0.42, 0.38, 0.05]} pos={[0, 0.70, -0.19]} rot={[-0.08, 0, 0]} color="#6E5440" />
        {([-0.17, 0.17] as const).map((cx) =>
          ([-0.16, 0.16] as const).map((cz, kIdx) => (
            <Cyl key={`dc-leg-${cx}-${kIdx}`} r={0.022} h={0.44} pos={[cx, 0.22, cz]} color="#523E2F" />
          ))
        )}
      </group>

      <LivedInBed pos={[2.02, 0, -1.58]} rotY={-Math.PI / 2} seed={4165} />
      <StuffedBookshelf pos={[1.55, 0, -2.72]} w={1.18} h={2.05} />
    </group>
  );
};

/**
 * SHOT 21 SET — Sunlit Morning Watch & Key Repair Shop Doorstep (Rolling Shutter Raised High!)
 * Built for continuous inside-to-outside `cam.waypoints` & `choreographPath`:
 * Hero steps from inside the shop threshold (y = 0.08, z < -0.15) through the wide open doorway (x in [-0.65, 0.65])
 * onto the sunlit morning cobblestones to hand back the repaired brass pocket-watch in its velvet box!
 */
export const MorningWatchShopDoorstepReturningPocketWatchSet: React.FC<{ time: number }> = ({ time }) => {
  const pendSwing = Math.sin(time * 2.5) * 0.18;

  return (
    <group>
      <mesh position={[0, 9.2, -21]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#9BB6D4" />
      </mesh>
      <mesh position={[0, 3.0, -20.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 8.0]} />
        <meshBasicMaterial color="#FFE6BE" transparent opacity={0.38} />
      </mesh>
      <UrbanApartmentFacade pos={[-6.4, 3.8, -11.5]} width={10.4} height={7.6} seed={4171} isNight={false} floors={4} cols={4} />
      <UrbanApartmentFacade pos={[6.2, 3.8, -12.0]} width={10.6} height={7.6} seed={4172} isNight={false} floors={4} cols={5} />
      <OverheadWires y={5.1} spanX={15.5} zPositions={[2.4, -4.2, -9.4]} sag={0.40} />
      <PainterlyTree pos={[-4.8, 0, 1.4]} seed={4173} mood="sunny" scale={1.12} time={time} />
      <PainterlyTree pos={[5.2, 0, -3.8]} seed={4174} mood="sunny" scale={1.08} time={time} />

      {/* Dry Sunlit Cobblestone Lane Outside (z > -0.15) & Raised Wooden Shop Floor Inside (z <= -0.15, top y = 0.08) */}
      <Box size={[18.0, 0.24, 8.6]} pos={[0, -0.12, 4.15]} color="#8C94A0" />
      <Box size={[6.6, 0.24, 4.4]} pos={[0, -0.04, -2.35]} color="#846852" />
      <Box size={[1.46, 0.08, 0.34]} pos={[0, 0.04, -0.04]} color="#A8A094" />
      {Array.from({ length: 14 }).map((_, cIdx) => (
        <Box
          key={`sun-cobble-${cIdx}`}
          size={[0.66, 0.014, 0.40]}
          pos={[-4.2 + (cIdx % 7) * 1.34 + (cIdx >= 7 ? 0.42 : 0), 0.004, 0.95 + Math.floor(cIdx / 7) * 1.10]}
          color={cIdx % 2 === 0 ? "#9EA4AE" : "#838B98"}
          shadow={false}
        />
      ))}

      {/* Shop Interior Back Wall, Key Board, Swinging Pendulum Clocks & Side Service Counter */}
      <Box size={[6.6, 3.5, 0.18]} pos={[0, 1.80, -3.65]} color="#C8BAA6" />
      <Box size={[0.18, 3.5, 3.6]} pos={[-3.25, 1.80, -1.92]} color="#BCAD98" />
      <Box size={[0.18, 3.5, 3.6]} pos={[3.25, 1.80, -1.92]} color="#BCAD98" />
      {/* Interior Key Rack & Pendulum Clock Visible Behind the Open Doorway */}
      <Box size={[1.36, 0.84, 0.05]} pos={[-1.42, 1.96, -3.52]} color="#68503E" />
      {[-1.85, -1.56, -1.28, -1.00].map((kx, kIdx) => (
        <Cyl key={`m-key-${kIdx}`} r={0.012} h={0.16} pos={[kx, 1.94, -3.46]} color="#C8A25C" />
      ))}
      <group position={[1.18, 2.04, -3.52]}>
        <Box size={[0.38, 0.78, 0.12]} pos={[0, 0, 0]} color="#624938" />
        <Cyl r={0.13} h={0.03} pos={[0, 0.18, 0.06]} rot={[Math.PI / 2, 0, 0]} color="#F4ECE0" />
        <group position={[0, 0.02, 0.04]} rotation={[0, 0, pendSwing]}>
          <Cyl r={0.004} h={0.24} pos={[0, -0.12, 0]} color="#B89456" />
          <Cyl r={0.042} h={0.016} pos={[0, -0.24, 0]} rot={[Math.PI / 2, 0, 0]} color="#D6AF66" />
        </group>
      </group>
      <Box size={[1.65, 0.76, 0.54]} pos={[-1.78, 0.46, -1.45]} color="#6E5440" />

      {/* TRUE PIERCED SUNLIT WOODEN SHOPFRONT AT z = -0.15 (Wide Center Doorway x in [-0.64, +0.64]!) */}
      <Box size={[0.56, 3.45, 0.18]} pos={[-3.02, 1.78, -0.15]} color="#624B3B" />
      <Box size={[0.56, 3.45, 0.18]} pos={[3.02, 1.78, -0.15]} color="#624B3B" />
      <Box size={[2.08, 0.78, 0.18]} pos={[-1.70, 0.46, -0.15]} color="#5E5045" />
      <Box size={[2.08, 0.78, 0.18]} pos={[1.70, 0.46, -0.15]} color="#5E5045" />
      <Box size={[6.60, 0.72, 0.22]} pos={[0, 3.14, -0.15]} color="#584436" />
      {/* Rolled-up Steel Shutter Valance Tucked High Above Doorway (y = 2.68) */}
      <Box size={[1.38, 0.22, 0.22]} pos={[0, 2.68, -0.04]} color="#727E8E" />
      {[-2.72, -1.68, -0.66, 0.66, 1.68, 2.72].map((mx, mIdx) => (
        <Box key={`morn-mull-${mIdx}`} size={[0.10, 1.94, 0.16]} pos={[mx, 1.82, -0.15]} color="#4E3B2E" />
      ))}
      <mesh position={[-1.70, 1.82, -0.12]} layers={LAYER_FX}>
        <planeGeometry args={[1.94, 1.84]} />
        <meshBasicMaterial color="#FFF4D8" transparent opacity={0.16} />
      </mesh>
      <mesh position={[1.70, 1.82, -0.12]} layers={LAYER_FX}>
        <planeGeometry args={[1.94, 1.84]} />
        <meshBasicMaterial color="#FFF4D8" transparent opacity={0.16} />
      </mesh>

      {/* Striped Morning Awning, Brass Pocket-Watch Sign Emblem & Parked Spoked Bicycle */}
      <group position={[0, 2.86, 0.36]} rotation={[0.28, 0, 0]}>
        {Array.from({ length: 11 }).map((_, aIdx) => (
          <Box
            key={`m-awn-${aIdx}`}
            size={[0.48, 0.04, 0.88]}
            pos={[-2.40 + aIdx * 0.48, 0, 0]}
            color={aIdx % 2 === 0 ? "#885248" : "#DFD5C2"}
          />
        ))}
      </group>
      <VintageBicycleProp pos={[2.28, 0, 0.62]} rotY={-0.18} frameColor="#58748A" hasFrontBasket={true} />
    </group>
  );
};

/**
 * SHOT 22 SET — Sunlit Afternoon Wooden Office Courtyard Terrace With Park Bench & Pierced Glass Lobby
 * Colleague sits on `<ParkBenchProp pos={[0.72, 0, -0.92]} />`; Hero walks over carrying a tray of two warm coffees!
 */
export const SunlitOfficeTerraceSharingTwoCoffeesSet: React.FC<{ time: number }> = ({ time }) => {
  return (
    <group>
      <mesh position={[0, 9.0, -21]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#9EB8D4" />
      </mesh>
      <UrbanApartmentFacade pos={[7.2, 4.0, -13.2]} width={10.8} height={8.0} seed={4181} isNight={false} floors={4} cols={5} />
      <PainterlyTree pos={[-3.85, 0, -1.65]} seed={4182} mood="sunny" scale={1.18} time={time} />
      <PainterlyTree pos={[3.65, 0, -2.15]} seed={4183} mood="sunny" scale={1.14} time={time} />
      <AtmosphericParticles3D
        variant="dust-motes"
        count={24}
        span={[6.8, 2.8, 4.8]}
        center={[0.2, 1.6, -0.8]}
        time={time}
        seed={4184}
      />

      {/* Sunlit Cedar Courtyard Deck Planks & Surrounding Stone Garden Path */}
      <Box size={[9.4, 0.18, 5.4]} pos={[0, -0.09, -0.4]} color="#8E725A" />
      <Box size={[16.0, 0.22, 10.0]} pos={[0, -0.16, 0.6]} color="#949BA4" />
      {Array.from({ length: 15 }).map((_, dIdx) => (
        <Box
          key={`deck-seam-${dIdx}`}
          size={[0.025, 0.012, 5.2]}
          pos={[-4.2 + dIdx * 0.60, 0.004, -0.4]}
          color="#6A5340"
          shadow={false}
        />
      ))}

      {/* Pierced Glass Office Ground-Floor Facade Behind the Terrace (z = -2.75) */}
      <group position={[0, 0, -2.75]}>
        <Box size={[9.6, 0.72, 0.18]} pos={[0, 0.36, 0]} color="#8C96A2" />
        <Box size={[9.6, 0.68, 0.22]} pos={[0, 3.28, 0]} color="#7E8896" />
        {[-4.4, -2.6, -0.8, 1.0, 2.8, 4.4].map((mx, mIdx) => (
          <Box key={`ct-mull-${mIdx}`} size={[0.11, 2.34, 0.16]} pos={[mx, 1.84, 0]} color="#56606E" />
        ))}
        <mesh position={[0, 1.84, 0.04]} layers={LAYER_FX}>
          <planeGeometry args={[8.8, 2.24]} />
          <meshBasicMaterial color="#E6F0FA" transparent opacity={0.20} />
        </mesh>
        {/* Warm interior lobby bookshelves & ceiling lamps visible through the glass */}
        <StuffedBookshelf pos={[-1.72, 0, -1.15]} w={1.24} h={2.05} />
        <StuffedBookshelf pos={[1.92, 0, -1.15]} w={1.24} h={2.05} />
      </group>

      {/* Courtyard Wooden Park Bench at [0.72, 0, -0.92] + Low Side Table Crate */}
      <ParkBenchProp pos={[0.72, 0, -0.92]} rotY={-0.10} seed={4185} />
      <group position={[1.88, 0, -0.82]} rotation={[0, 0.18, 0]}>
        <Box size={[0.46, 0.42, 0.38]} pos={[0, 0.21, 0]} color="#7D614B" />
        <Box size={[0.26, 0.04, 0.20]} pos={[0, 0.44, 0]} color="#5C768E" />
      </group>
      <StreetLampProp pos={[-3.05, 0, -2.15]} rotY={0} height={3.8} lit={false} />
    </group>
  );
};

/**
 * SHOT 23 SET — Frame-Within-a-Frame Macro Portrait Through Open Pierced Watch-Shop Timber Window
 * Foreground carved walnut window mullions & hanging brass pocket-watches at z = 0.66 (`aperture: 0.44` soft bokeh)
 * framing the Hero standing bathed in warm morning sunbeams & golden dust motes at z = -0.45!
 */
export const MacroSunlitShopWindowKintsugiSmileSet: React.FC<{ time: number }> = ({ time }) => {
  const pendSwing = Math.sin(time * 2.4) * 0.17;

  return (
    <group>
      <Box size={[6.4, 0.22, 5.2]} pos={[0, -0.11, -1.2]} color="#826650" />
      <Box size={[6.4, 3.5, 0.18]} pos={[0, 1.75, -2.85]} color="#C8BAA4" />
      <RoomTrim w={6.0} d={4.8} h={3.45} backZ={-2.78} color="#644E3D" />

      {/* Warm Interior Watchmaker Backdrop: Key Board, Bookshelf & Swinging Brass Pendulum Clocks */}
      <Box size={[1.42, 0.88, 0.05]} pos={[-1.18, 1.88, -2.72]} color="#68503E" />
      {Array.from({ length: 6 }).map((_, kIdx) => (
        <Cyl key={`p-key-${kIdx}`} r={0.011} h={0.16} pos={[-1.68 + kIdx * 0.20, 1.86, -2.66]} color="#C8A25C" />
      ))}
      <StuffedBookshelf pos={[1.56, 0, -2.48]} w={1.14} h={2.04} />
      {[-0.15, 0.58].map((cx, cIdx) => (
        <group key={`p-clock-${cIdx}`} position={[cx, 2.02 - cIdx * 0.12, -2.72]} scale={[0.92, 0.92, 0.92]}>
          <Box size={[0.36, 0.76, 0.12]} pos={[0, 0, 0]} color="#604736" />
          <Cyl r={0.12} h={0.03} pos={[0, 0.18, 0.06]} rot={[Math.PI / 2, 0, 0]} color="#F4ECE0" />
          <group position={[0, 0.02, 0.04]} rotation={[0, 0, pendSwing * (cIdx === 0 ? 1 : -0.9)]}>
            <Cyl r={0.004} h={0.22} pos={[0, -0.11, 0]} color="#B89456" />
            <Cyl r={0.040} h={0.016} pos={[0, -0.22, 0]} rot={[Math.PI / 2, 0, 0]} color="#D6AF66" />
          </group>
        </group>
      ))}

      {/* FOREGROUND PIERCED TIMBER SHOP WINDOW FRAME AT z = 0.66 (Wide Open Center x in [-0.96, 0.96], y in [0.64, 2.38]!) */}
      <group position={[0, 0, 0.66]}>
        <Box size={[1.42, 3.4, 0.16]} pos={[-1.68, 1.70, 0]} color="#5C4636" />
        <Box size={[1.42, 3.4, 0.16]} pos={[1.68, 1.70, 0]} color="#5C4636" />
        <Box size={[2.04, 0.64, 0.16]} pos={[0, 0.32, 0]} color="#685140" />
        <Box size={[2.04, 0.92, 0.16]} pos={[0, 2.86, 0]} color="#5C4636" />
        <Box size={[2.16, 0.07, 0.24]} pos={[0, 0.66, 0.02]} color="#8C6E56" />
        {/* Soft-Bokeh Hanging Brass Pocket-Watches Along Upper Left & Right Edges (Never Covering Center Face!) */}
        {[-0.78, -0.62, 0.66, 0.82].map((wx, wIdx) => {
          const len = 0.20 + (wIdx % 2) * 0.11;
          return (
            <group key={`fg-watch-${wIdx}`} position={[wx, 2.38, -0.04]}>
              <Cyl r={0.003} h={len} pos={[0, -len / 2, 0]} color="#C29C5A" />
              <Cyl r={0.058} h={0.02} pos={[0, -len - 0.058, 0]} rot={[Math.PI / 2, 0, 0]} color="#F2EAD8" />
              <mesh position={[0, -len - 0.058, 0.012]}>
                <torusGeometry args={[0.062, 0.007, 6, 18]} />
                <meshStandardMaterial color="#D4AE64" roughness={0.5} />
              </mesh>
            </group>
          );
        })}
      </group>

      <AtmosphericParticles3D
        variant="dust-motes"
        count={26}
        span={[2.8, 2.2, 2.4]}
        center={[0.05, 1.45, 0.0]}
        time={time}
        seed={4193}
      />
    </group>
  );
};

/**
 * SHOT 24 SET — Grand Auteur Crane Pull-Back Over Sunlit Cobblestone Watchmaker Boulevard & Elevated Train Viaduct
 * Features open Watch & Key Shop, `<PainterlyTree mood="sunny" />` × 3, `<VintageBicycleProp />`,
 * distant stone-arch railway viaduct with gliding `<CommuterTrainCar3D />`, `<AtmosphericParticles3D variant="memory-petals" />`,
 * and 4 lively `<ProceduralNPC />` neighbors strolling along 30m lanes!
 */
export const GrandCraneSunlitWatchmakerLaneViaductFinaleSet: React.FC<{ time: number }> = ({ time }) => {
  const trainX = -7.5 + ((time * 1.85) % 16.0);

  return (
    <group>
      {/* Wide 68x24 Golden Morning Gouache Sky Backdrop */}
      <mesh position={[0, 9.5, -23]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#9EBAD8" />
      </mesh>
      <mesh position={[0, 3.2, -22.4]} layers={LAYER_FX}>
        <planeGeometry args={[68, 8.8]} />
        <meshBasicMaterial color="#FFE5B8" transparent opacity={0.42} />
      </mesh>
      <mesh position={[4.2, 5.6, -21.8]} layers={LAYER_FX}>
        <circleGeometry args={[1.35, 28]} />
        <meshBasicMaterial color="#FFF6D6" transparent opacity={0.62} />
      </mesh>

      {/* Sunlit Cobblestone Boulevard, Sidewalks & Curb Stones */}
      <Box size={[24.0, 0.26, 16.0]} pos={[0, -0.16, -2.5]} color="#828B98" />
      <Box size={[24.0, 0.14, 4.4]} pos={[0, -0.04, 0.4]} color="#9BA2AC" />
      <Box size={[24.0, 0.14, 3.6]} pos={[0, -0.04, -7.2]} color="#969EA8" />
      {Array.from({ length: 16 }).map((_, sIdx) => (
        <Box
          key={`fin-pave-${sIdx}`}
          size={[0.03, 0.015, 4.2]}
          pos={[-7.5 + sIdx * 1.0, 0.034, 0.4]}
          color="#78808C"
          shadow={false}
        />
      ))}

      {/* Left Foreground/Midground Sunlit Watch & Key Repair Shop Exterior */}
      <group position={[-2.65, 0.03, -0.95]}>
        <Box size={[4.6, 3.5, 2.2]} pos={[0, 1.75, -1.1]} color="#C8B8A2" />
        <Box size={[4.75, 0.58, 0.24]} pos={[0, 3.18, 0.04]} color="#5C4738" />
        <Box size={[2.25, 1.55, 0.08]} pos={[-0.78, 1.62, 0.04]} color="#523F31" />
        <mesh position={[-0.78, 1.62, 0.09]} layers={LAYER_FX}>
          <planeGeometry args={[2.02, 1.36]} />
          <meshBasicMaterial color="#FFE8BA" transparent opacity={0.44} />
        </mesh>
        <Box size={[1.08, 2.24, 0.10]} pos={[1.24, 1.12, 0.04]} color="#4E3B2E" />
        <mesh position={[1.24, 1.12, 0.02]} layers={LAYER_FX}>
          <planeGeometry args={[0.92, 2.12]} />
          <meshBasicMaterial color="#FFE4AC" transparent opacity={0.65} />
        </mesh>
        <group position={[-0.15, 2.78, 0.44]} rotation={[0.28, 0, 0]}>
          {Array.from({ length: 9 }).map((_, aIdx) => (
            <Box
              key={`f-awn-${aIdx}`}
              size={[0.48, 0.04, 0.82]}
              pos={[-1.92 + aIdx * 0.48, 0, 0]}
              color={aIdx % 2 === 0 ? "#8A5248" : "#E0D6C4"}
            />
          ))}
        </group>
      </group>
      <VintageBicycleProp pos={[-0.25, 0.03, -0.58]} rotY={0.22} frameColor="#58748A" hasFrontBasket={true} />

      {/* Sunlit Neighborhood Apartment Blocks, Painterly Trees, Streetlamps & Overhead Wires */}
      <UrbanApartmentFacade pos={[4.85, 3.9, -1.95]} width={7.6} height={7.8} seed={4194} isNight={false} floors={4} cols={3} />
      <UrbanApartmentFacade pos={[-7.85, 3.9, -8.8]} width={9.4} height={7.8} seed={4195} isNight={false} floors={4} cols={4} />
      <PainterlyTree pos={[1.35, 0.03, -0.72]} seed={4196} mood="sunny" scale={1.12} time={time} />
      <PainterlyTree pos={[-5.45, 0.03, -5.85]} seed={4197} mood="sunny" scale={1.18} time={time} />
      <PainterlyTree pos={[5.65, 0.03, -6.15]} seed={4198} mood="sunny" scale={1.16} time={time} />
      <StreetLampProp pos={[-4.85, 0.03, 1.45]} rotY={0} height={4.2} lit={false} />
      <StreetLampProp pos={[3.95, 0.03, -5.65]} rotY={Math.PI} height={4.2} lit={false} />
      <OverheadWires y={5.3} spanX={18.0} zPositions={[1.2, -3.6, -8.2]} sag={0.44} />

      {/* Elevated Stone-Arch Railway Viaduct, Catenary Portals & Gliding Morning `<CommuterTrainCar3D />` (z = -12.6) */}
      <group position={[0, 0, -12.6]}>
        <Box size={[26.0, 0.48, 2.8]} pos={[0, 3.45, 0]} color="#8C847A" />
        <Box size={[26.0, 0.36, 0.18]} pos={[0, 3.84, 1.32]} color="#9E958A" />
        {[-9.6, -4.8, 0, 4.8, 9.6].map((px, pIdx) => (
          <group key={`via-pier-${pIdx}`} position={[px, 0, 0]}>
            <Box size={[1.15, 3.45, 2.6]} pos={[0, 1.72, 0]} color="#7E766C" />
            <Box size={[1.32, 0.22, 2.74]} pos={[0, 3.28, 0]} color="#6E665C" />
            <Cyl r={0.055} h={3.2} pos={[0, 5.25, 1.18]} color="#5C6674" />
            <Cyl r={0.055} h={3.2} pos={[0, 5.25, -1.18]} color="#5C6674" />
            <Box size={[0.08, 0.08, 2.45]} pos={[0, 6.72, 0]} color="#5C6674" />
          </group>
        ))}
        <CommuterTrainCar3D pos={[trainX, 3.16, 0]} bodyColor="#5D768E" stripeColor="#DFB062" />
      </group>

      {/* Sunlit Park Bench & Wooden Newspaper Stand Along the Morning Sidewalk */}
      <ParkBenchProp pos={[2.75, 0.03, 0.58]} rotY={-0.08} seed={4189} />
      <group position={[-4.55, 0.03, 0.48]} rotation={[0, 0.24, 0]}>
        <Box size={[0.62, 0.78, 0.42]} pos={[0, 0.39, 0]} color="#7D624C" />
        <Box size={[0.68, 0.05, 0.48]} pos={[0, 0.80, 0]} rot={[0.22, 0, 0]} color="#68503E" />
        <Box size={[0.24, 0.04, 0.30]} pos={[-0.14, 0.84, 0.02]} rot={[0.22, 0, 0]} color="#ECE4D4" />
        <Box size={[0.24, 0.04, 0.30]} pos={[0.14, 0.84, 0.02]} rot={[0.22, 0, 0]} color="#DCE6F0" />
      </group>

      {/* Poetic Morning Memory Petals & 4 Lively Neighborhood Pedestrians on 30m Lanes */}
      <AtmosphericParticles3D
        variant="memory-petals"
        count={24}
        span={[10.0, 4.2, 8.0]}
        center={[0.2, 2.2, -1.5]}
        time={time}
        seed={4199}
      />
      <ProceduralNPC lane={[[-15.0, 0.03, 1.15], [15.0, 0.03, 1.15]]} speed={0.82} seed={4190} isBlank={false} time={time} />
      <ProceduralNPC lane={[[15.0, 0.03, 1.72], [-15.0, 0.03, 1.72]]} speed={0.76} seed={4191} isBlank={false} time={time} />
      <ProceduralNPC lane={[[-15.5, 0.03, -6.45], [15.5, 0.03, -6.45]]} speed={0.84} seed={4192} isBlank={false} time={time} />
      <ProceduralNPC lane={[[15.5, 0.03, -6.95], [-15.5, 0.03, -6.95]]} speed={0.72} seed={4193} isBlank={false} time={time} />
    </group>
  );
};
