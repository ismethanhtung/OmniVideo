// EP41 Act III — Engine v3.0 Midnight Unarmoring, Porcelain Music-Box Craft & Surreal Shadow Sets (>= 620 Lines)
// Topic: "Nghịch lý của ‘chiếc vỏ gai’" (Midnight Unarmoring & Vulnerability Under the Desk Lamp)
// Shots 13, 14, 15, 16, 17, 18
import React from "react";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look } from "../engine/Stage";
import {
  chiaroscuroWallLook,
  lonelyNightRoomLook,
  nostalgicDuskLook,
  rainyDuskStreetLook,
} from "../engine/ling/moods";
import {
  AtmosphericParticles3D,
  DetailedCityWindow,
  DomeUmbrellaProp,
  DrinkMugProp,
  LivedInBed,
  OverheadWires,
  PainterlyTree,
  RoomTrim,
  StreetLampProp,
  StreetNoodleCartProp,
  StuffedBookshelf,
  SurrealClockworkGears,
  SurrealFloatingFrames,
  SurrealMirrorWaterFloor,
  UrbanApartmentFacade,
  WallACUnit,
  WardrobeCabinet,
} from "../engine/ling/decor3d";

export const tenementTripleBoltEntryLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#525E72",
  fogNear: 6.2,
  fogFar: 25,
  sun: { pos: [1.8, 4.4, 2.8], color: "#F2CA90", intensity: 1.38, shadow: 12 },
  hemi: { sky: "#889AB4", ground: "#58504A", intensity: 0.83 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.46,
  aperture: 0.36,
};

export const midnightAtticAmberDeskLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#495B76",
  fogNear: 6.5,
  fogFar: 26,
  sun: { pos: [-2.6, 4.6, 3.0], color: "#F6CE92", intensity: 1.42, shadow: 12 },
  hemi: { sky: "#8498B8", ground: "#5A524C", intensity: 0.84 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.48,
  aperture: 0.36,
};

export const macroJewelerLoupeGlueLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#4B5C76",
  fogNear: 6.0,
  fogFar: 24,
  sun: { pos: [-1.8, 4.2, 2.6], color: "#FFD49A", intensity: 1.46, shadow: 10 },
  hemi: { sky: "#8A9EBC", ground: "#5C534C", intensity: 0.85 },
  ambient: 0.19,
  exposure: 1.00,
  bloom: 0.50,
  aperture: 0.42,
};

export const surrealClocktowerLanternLook: Look = {
  ...nostalgicDuskLook,
  fog: "#4E5C78",
  fogNear: 7.2,
  fogFar: 30,
  sun: { pos: [-2.4, 5.2, 3.2], color: "#FFD296", intensity: 1.48, shadow: 14 },
  hemi: { sky: "#A29CB8", ground: "#4C586E", intensity: 0.83 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.52,
  aperture: 0.36,
};

export const chiaroscuroKneelingShadowLook: Look = {
  ...chiaroscuroWallLook,
  fog: "#5A524E",
  fogNear: 7.0,
  fogFar: 28,
  sun: { pos: [2.2, 4.6, 4.2], color: "#FFD6A0", intensity: 1.38, shadow: 13 },
  hemi: { sky: "#B8A692", ground: "#58504A", intensity: 0.81 },
  ambient: 0.18,
  exposure: 0.99,
  bloom: 0.48,
  aperture: 0.34,
};

export const lateAlleyNoodleStallWarmLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#465872",
  fogNear: 6.8,
  fogFar: 28,
  sun: { pos: [-2.4, 5.0, 2.8], color: "#F4CA8E", intensity: 1.42, shadow: 14 },
  hemi: { sky: "#7C92B2", ground: "#4E5668", intensity: 0.83 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.38,
};

/**
 * SHOT 13 SET — Midnight Tenement Apartment Entryway (`Genkan`) With Triple Brass Deadbolts
 * Features lowered tiled shoe threshold, timber apartment door with 3 brass bolt locks & security chain,
 * frosted corridor transom window, electric meter box, coat rack, umbrella stand, and crooked slippers.
 */
export const TenementHallwayLockingTripleBoltDoorSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const boltSlide = Math.min(1, Math.max(0, (u - 0.35) / 0.25)) * 0.045;
  const meterSpin = time * 1.8;

  return (
    <group>
      {/* Apartment Timber Floor + Lowered Tile Genkan Entryway Step Near Door (z < -1.15) */}
      <Box size={[6.2, 0.22, 5.6]} pos={[0, -0.11, 0.85]} color="#7D624E" />
      <Box size={[3.6, 0.16, 1.35]} pos={[0, -0.14, -1.52]} color="#727C8C" />
      <Box size={[3.6, 0.06, 0.09]} pos={[0, -0.02, -0.88]} color="#5C4738" />

      {/* Entryway Walls, Ceiling & Baseboard Trim */}
      <Box size={[5.8, 3.6, 0.20]} pos={[0, 1.80, -2.18]} color="#B4A694" />
      <Box size={[0.20, 3.6, 6.2]} pos={[-2.45, 1.80, 0.2]} color="#A89A88" />
      <Box size={[0.20, 3.6, 6.2]} pos={[2.45, 1.80, 0.2]} color="#A89A88" />
      <Box size={[5.8, 0.18, 6.2]} pos={[0, 3.56, 0.2]} color="#9C9082" />
      <RoomTrim w={5.2} d={5.8} h={3.52} backZ={-2.12} leftX={-2.42} color="#5D4838" />

      {/* Heavy Weathered Timber Entrance Door (z = -2.06) + Frosted Transom Glass + 3 Brass Deadbolt Locks */}
      <group position={[0.05, -0.06, -2.06]}>
        <Box size={[1.26, 2.34, 0.14]} pos={[0, 1.17, 0]} color="#4E3B2E" />
        <Box size={[1.08, 2.22, 0.08]} pos={[0, 1.13, 0.04]} color="#6B513E" />
        {/* Recessed wooden door panels & brass peephole */}
        <Box size={[0.78, 0.82, 0.03]} pos={[0, 1.56, 0.08]} color="#5C4535" />
        <Box size={[0.78, 0.78, 0.03]} pos={[0, 0.62, 0.08]} color="#5C4535" />
        <Cyl r={0.018} h={0.03} pos={[0, 1.52, 0.10]} rot={[Math.PI / 2, 0, 0]} color="#C8A25C" />
        {/* Frosted glass transom window above door spilling dim stairwell amber light */}
        <Box size={[1.26, 0.46, 0.14]} pos={[0, 2.58, 0]} color="#4E3B2E" />
        <mesh position={[0, 2.58, 0.04]} layers={LAYER_FX}>
          <planeGeometry args={[1.06, 0.32]} />
          <meshBasicMaterial color="#F2D49E" transparent opacity={0.54} />
        </mesh>

        {/* THREE Heavy Brass Deadbolts & Security Chain on Right Jamb (x = +0.46) */}
        {[1.38, 1.16, 0.94].map((ly, lIdx) => (
          <group key={`bolt-${lIdx}`} position={[0.44, ly, 0.09]}>
            <Box size={[0.11, 0.08, 0.035]} pos={[0, 0, 0]} color="#B89454" />
            <Cyl r={0.020} h={0.035} pos={[-0.01, 0, 0.025]} rot={[Math.PI / 2, 0, 0]} color="#D6B26C" />
            <Box
              size={[0.075, 0.032, 0.024]}
              pos={[0.045 + (lIdx === 0 ? boltSlide : 0.042), 0, 0]}
              color="#C8A460"
            />
            <Box size={[0.045, 0.085, 0.04]} pos={[0.12, 0, 0]} color="#8C7042" />
          </group>
        ))}
      </group>

      {/* Left Wall Fuse Box, Analog Electric Meter, Coat Hook Rack & Ceramic Umbrella Stand */}
      <group position={[-1.25, 1.72, -2.04]}>
        <Box size={[0.42, 0.54, 0.14]} pos={[0, 0, 0]} color="#8C94A0" />
        <Cyl r={0.095} h={0.05} pos={[0, 0.06, 0.07]} rot={[Math.PI / 2, 0, 0]} color="#DCE6F0" />
        <Box size={[0.12, 0.015, 0.02]} pos={[Math.sin(meterSpin) * 0.02, 0.06, 0.098]} color="#464E5C" />
      </group>
      <group position={[-2.30, 1.68, -0.95]} rotation={[0, Math.PI / 2, 0]}>
        <Box size={[0.92, 0.11, 0.04]} pos={[0, 0, 0]} color="#624B3A" />
        {[-0.32, 0, 0.32].map((hx, hIdx) => (
          <Cyl key={`hook-${hIdx}`} r={0.012} h={0.08} pos={[hx, 0, 0.04]} rot={[Math.PI / 2, 0, 0]} color="#B89456" />
        ))}
        {/* Draped dark slate raincoat & warm ochre scarf hanging on hooks */}
        <Box size={[0.28, 0.86, 0.09]} pos={[-0.32, -0.45, 0.06]} rot={[0, 0, 0.04]} color="#536478" />
        <Box size={[0.16, 0.64, 0.07]} pos={[0.02, -0.34, 0.06]} rot={[0, 0, -0.05]} color="#B68A58" />
      </group>
      <group position={[-0.86, -0.06, -1.78]}>
        <Cyl r={0.13} r2={0.11} h={0.46} pos={[0, 0.23, 0]} color="#68788A" />
        <DomeUmbrellaProp pos={[0.02, 0.12, 0]} rot={[0.14, 0, -0.16]} shaftLen={0.62} color="#485E76" folded={true} />
      </group>

      {/* Right Wooden Shoe Cabinet, Bowl of Spare Keys & Pair of Crooked House Slippers */}
      <group position={[1.46, 0, -1.62]}>
        <Box size={[1.04, 0.88, 0.42]} pos={[0, 0.44, 0]} color="#6C5340" />
        <Box size={[1.10, 0.05, 0.46]} pos={[0, 0.90, 0]} color="#7E624C" />
        <Cyl r={0.09} r2={0.06} h={0.045} pos={[-0.22, 0.945, 0.02]} color="#D6CEC0" />
        <Box size={[0.24, 0.16, 0.18]} pos={[0.24, 1.00, -0.04]} color="#8E7258" />
      </group>
      <Box size={[0.13, 0.05, 0.25]} pos={[-0.26, 0.025, -0.68]} rot={[0, 0.22, 0]} color="#9E765C" />
      <Box size={[0.13, 0.05, 0.25]} pos={[-0.08, 0.025, -0.64]} rot={[0, -0.14, 0]} color="#9E765C" />

      {/* Warm Dim Entry Ceiling Bulb */}
      <Cyl r={0.008} h={0.42} pos={[0, 3.34, -0.65]} color="#353236" />
      <mesh position={[0, 3.10, -0.65]} layers={LAYER_FX}>
        <sphereGeometry args={[0.065, 12, 10]} />
        <meshBasicMaterial color="#FFF0C4" />
      </mesh>
      <pointLight position={[0, 2.95, -0.65]} color="#F8C87E" intensity={3.1} distance={6.2} decay={1.8} />
    </group>
  );
};

/**
 * SHOT 14 SET — Midnight Attic Bedroom With Pierced Foreground Casement Frame & Open 4-Legged Study Desk
 * Camera starts outside the wide pierced casement window frame (z = 1.62, aperture x in [-1.35, 1.35])
 * and glides smoothly IN to the warm amber desk pool!
 * Desk geometry: deskZ = -1.06, w = 1.48, d = 0.66 -> back edge -1.39; Hero sits at [-0.06, 0.10, -1.51] (ZERO clipping!).
 */
export const MidnightAtticDeskPorcelainMusicBoxArrivalSet: React.FC<{ time: number }> = ({ time }) => {
  return (
    <group>
      {/* Warm Wooden Attic Floor, Woven Rug, Sloped Attic Plaster Walls & Timber Rafters */}
      <Box size={[7.8, 0.22, 6.8]} pos={[0, -0.11, -0.8]} color="#765D4A" />
      <Box size={[2.75, 0.016, 1.95]} pos={[0.12, 0.008, -0.58]} color="#8C6E5E" />
      <Box size={[7.8, 3.6, 0.20]} pos={[0, 1.80, -3.18]} color="#AE9F8E" />
      <Box size={[0.20, 3.6, 6.8]} pos={[-3.42, 1.80, -0.8]} color="#A29382" />
      <Box size={[0.20, 3.6, 6.8]} pos={[3.42, 1.80, -0.8]} color="#A29382" />
      <RoomTrim w={7.2} d={6.4} h={3.52} backZ={-3.12} leftX={-3.38} color="#5B4636" />
      <WallACUnit pos={[2.05, 2.95, -3.02]} />

      {/* TRUE PIERCED FOREGROUND ATTIC DORMER WINDOW FRAME AT z = 1.68 (wide clear center aperture x in [-1.36, 1.36]) */}
      <group position={[0, 0, 1.68]}>
        <Box size={[2.02, 3.55, 0.18]} pos={[-2.42, 1.77, 0]} color="#5C4A3D" />
        <Box size={[2.02, 3.55, 0.18]} pos={[2.42, 1.77, 0]} color="#5C4A3D" />
        <Box size={[2.84, 0.64, 0.18]} pos={[0, 0.32, 0]} color="#685343" />
        <Box size={[2.84, 0.68, 0.18]} pos={[0, 3.21, 0]} color="#5C4A3D" />
        <Box size={[3.04, 0.08, 0.28]} pos={[0, 0.66, -0.04]} color="#8A6E56" />
        {/* Outward-swung wooden casement shutters framing left & right edges without blocking camera glide */}
        <group position={[-1.38, 1.76, 0.08]} rotation={[0, -0.62, 0]}>
          <Box size={[0.68, 2.12, 0.06]} pos={[0.34, 0, 0]} color="#5A4638" />
          <mesh position={[0.34, 0, 0.035]} layers={LAYER_FX}>
            <planeGeometry args={[0.52, 1.88]} />
            <meshBasicMaterial color="#CFE0F4" transparent opacity={0.22} />
          </mesh>
        </group>
        <group position={[1.38, 1.76, 0.08]} rotation={[0, 0.62, 0]}>
          <Box size={[0.68, 2.12, 0.06]} pos={[-0.34, 0, 0]} color="#5A4638" />
          <mesh position={[-0.34, 0, 0.035]} layers={LAYER_FX}>
            <planeGeometry args={[0.52, 1.88]} />
            <meshBasicMaterial color="#CFE0F4" transparent opacity={0.22} />
          </mesh>
        </group>
      </group>

      {/* OPEN 4-LEGGED STUDY & REPAIR DESK (center x = -0.06, z = -1.06, w = 1.48, d = 0.66 -> back edge -1.39) */}
      <group position={[-0.06, 0, -1.06]}>
        <Box size={[1.48, 0.055, 0.66]} pos={[0, 0.74, 0]} color="#886A52" />
        {([-0.68, 0.68] as const).map((lx) =>
          ([-0.27, 0.27] as const).map((lz, kIdx) => (
            <Box key={`ad-leg-${lx}-${kIdx}`} size={[0.06, 0.72, 0.06]} pos={[lx, 0.36, lz]} color="#5C4535" />
          ))
        )}
        {/* Green craft mat, warm amber brass desk lamp, glue bottle, tweezers & stacked watch books */}
        <Box size={[0.58, 0.012, 0.38]} pos={[0.02, 0.774, 0.02]} color="#4E6D5D" />
        <group position={[-0.48, 0.77, -0.10]}>
          <Cyl r={0.08} h={0.03} pos={[0, 0.015, 0]} color="#524438" />
          <Cyl r={0.012} h={0.36} pos={[0.04, 0.19, 0.02]} rot={[0.10, 0, -0.24]} color="#B89254" />
          <Cyl r={0.11} r2={0.055} h={0.10} pos={[0.15, 0.35, 0.04]} rot={[0.20, 0, -0.62]} color="#587062" />
          <mesh position={[0.16, 0.31, 0.04]} layers={LAYER_FX}>
            <sphereGeometry args={[0.042, 10, 8]} />
            <meshBasicMaterial color="#FFF3C8" />
          </mesh>
          <pointLight position={[0.16, 0.28, 0.06]} color="#F8CA7E" intensity={3.6} distance={4.8} decay={1.8} />
        </group>
        <DrinkMugProp pos={[0.46, 0.77, 0.10]} seed={4141} steam={true} time={time} />
        <Box size={[0.24, 0.05, 0.30]} pos={[0.52, 0.79, -0.14]} rot={[0, 0.12, 0]} color="#58728C" />
        <Box size={[0.22, 0.045, 0.28]} pos={[0.51, 0.84, -0.13]} rot={[0, -0.08, 0]} color="#A86856" />
      </group>

      {/* Wooden Desk Chair at z = -1.53 (matches Hero seated at [-0.06, 0.10, -1.51], 12cm behind desk!) */}
      <group position={[-0.06, 0, -1.53]}>
        <Box size={[0.44, 0.05, 0.42]} pos={[0, 0.45, 0]} color="#6A503E" />
        <Box size={[0.42, 0.38, 0.05]} pos={[0, 0.70, -0.19]} rot={[-0.08, 0, 0]} color="#6A503E" />
        {([-0.17, 0.17] as const).map((cx) =>
          ([-0.16, 0.16] as const).map((cz, kIdx) => (
            <Cyl key={`ac-leg-${cx}-${kIdx}`} r={0.022} h={0.44} pos={[cx, 0.22, cz]} color="#4E3B2D" />
          ))
        )}
      </group>

      {/* Surrounding Lived-In Bedroom Furniture: Bed, Wardrobe, Stuffed Bookshelf & Back Rainy Window */}
      <LivedInBed pos={[2.05, 0, -1.65]} rotY={-Math.PI / 2} seed={4142} />
      <WardrobeCabinet pos={[-2.38, 0, -2.55]} seed={4143} />
      <StuffedBookshelf pos={[-3.12, 0, -0.85]} rotY={Math.PI / 2} w={1.22} h={2.08} />
      <DetailedCityWindow pos={[-0.18, 2.02, -3.04]} w={2.15} h={1.65} isNight={true} skyColor="#4E668A" />
    </group>
  );
};

/**
 * SHOT 15 SET — Medium-Macro Horology & Kintsugi Porcelain Music-Box Repair Bench
 * Desk at z = -0.92, d = 0.64 -> back edge -1.24; Hero seated at [0, 0.10, -1.38] (14cm clear behind desk!).
 * Rich macro details: magnifying loupe stand, fractured porcelain music-box with brass comb/drum & gold seams,
 * amber glue bottle, fine brush, watch tweezers, brass winding key, and warm lamp pool.
 */
export const MacroJewelerLoupeGluingPorcelainShardsSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const joinProgress = Math.min(1, Math.max(0, (u - 0.18) / 0.58));
  const drumTurn = time * 0.65;

  return (
    <group>
      <Box size={[6.8, 0.22, 5.8]} pos={[0, -0.11, -1.0]} color="#755C49" />
      <Box size={[6.8, 3.5, 0.20]} pos={[0, 1.75, -2.95]} color="#AD9E8C" />
      <RoomTrim w={6.4} d={5.4} h={3.45} backZ={-2.88} color="#5B4636" />
      <DetailedCityWindow pos={[-1.55, 1.98, -2.82]} w={1.95} h={1.62} isNight={true} skyColor="#4C6488" />
      <StuffedBookshelf pos={[1.85, 0, -2.58]} w={1.18} h={2.05} />

      {/* OPEN 4-LEGGED REPAIR DESK AT z = -0.92 (w = 1.54, d = 0.64 -> back edge -1.24) */}
      <group position={[0, 0, -0.92]}>
        <Box size={[1.54, 0.055, 0.64]} pos={[0, 0.74, 0]} color="#8A6B52" />
        {([-0.71, 0.71] as const).map((lx) =>
          ([-0.26, 0.26] as const).map((lz, kIdx) => (
            <Box key={`md-leg-${lx}-${kIdx}`} size={[0.06, 0.72, 0.06]} pos={[lx, 0.36, lz]} color="#5A4333" />
          ))
        )}

        {/* Green Ruled Jeweler's Cutting Mat + Velvet Keepsake Box Base */}
        <Box size={[0.76, 0.012, 0.44]} pos={[0, 0.774, 0.04]} color="#4D6C5C" />
        <Box size={[0.26, 0.07, 0.20]} pos={[-0.44, 0.805, 0.08]} rot={[0, 0.24, 0]} color="#6E4E3C" />
        <Box size={[0.23, 0.02, 0.17]} pos={[-0.44, 0.84, 0.08]} rot={[0, 0.24, 0]} color="#7D4644" />

        {/* THE CRACKED PORCELAIN BIRD/CAROUSEL MUSIC-BOX ON WOODEN TURNTABLE (center [0.02, 0.78, 0.08]) */}
        <group position={[0.02, 0.78, 0.08]}>
          <Cyl r={0.115} h={0.022} pos={[0, 0.011, 0]} color="#68503E" />
          {/* Cream porcelain cylinder base with exposed brass pinned musical drum & comb */}
          <Cyl r={0.095} h={0.075} pos={[0, 0.06, 0]} color="#EFE8DC" />
          <mesh position={[0, 0.098, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.096, 0.006, 6, 24]} />
            <meshStandardMaterial color="#C8A25A" roughness={0.5} />
          </mesh>
          <group position={[0, 0.06, 0.065]} rotation={[0, 0, drumTurn]}>
            <Cyl r={0.018} h={0.048} pos={[0, 0, 0]} rot={[0, 0, Math.PI / 2]} color="#D6B066" />
          </group>
          {/* Brass T-shaped winding key on side */}
          <Cyl r={0.004} h={0.04} pos={[0.11, 0.06, 0]} rot={[0, 0, Math.PI / 2]} color="#C8A25A" />
          <mesh position={[0.132, 0.06, 0]} rotation={[0, Math.PI / 2, 0]}>
            <torusGeometry args={[0.016, 0.004, 6, 14]} />
            <meshStandardMaterial color="#C8A25A" roughness={0.5} />
          </mesh>
          {/* Delicate Porcelain Figurine Shards Closing Together Along Glowing Gold Kintsugi Seams! */}
          <group position={[-0.022 * (1 - joinProgress), 0.135, 0]} rotation={[0, 0, 0.16 * (1 - joinProgress)]}>
            <Cyl r={0.036} r2={0.052} h={0.075} pos={[-0.012, 0, 0]} color="#F4EEE2" />
            <Box size={[0.055, 0.035, 0.014]} pos={[-0.042, 0.02, -0.01]} rot={[0, 0.2, 0.35]} color="#F4EEE2" />
          </group>
          <group position={[0.026 * (1 - joinProgress), 0.138, 0]} rotation={[0, 0, -0.18 * (1 - joinProgress)]}>
            <mesh position={[0.006, 0.038, 0.01]} castShadow>
              <sphereGeometry args={[0.026, 12, 10]} />
              <meshStandardMaterial color="#F4EEE2" roughness={0.75} />
            </mesh>
            <Box size={[0.055, 0.035, 0.014]} pos={[0.040, 0.02, -0.01]} rot={[0, -0.2, -0.35]} color="#F4EEE2" />
          </group>
          {/* Glowing Golden Kintsugi Lacquer Seam Pulsing Softly as Pieces Join */}
          <mesh position={[0, 0.135, 0.046]} rotation={[0, 0, 0.22]} layers={LAYER_FX}>
            <planeGeometry args={[0.009, 0.092]} />
            <meshBasicMaterial color="#FFE28C" transparent opacity={0.45 + 0.50 * joinProgress} />
          </mesh>
        </group>

        {/* Articulated Magnifying Loupe Stand, Amber Glue Bottle, Tweezers & Warm Brass Gooseneck Lamp */}
        <group position={[0.24, 0.78, 0.16]}>
          <Cyl r={0.045} h={0.018} pos={[0, 0.009, 0]} color="#4B525E" />
          <Cyl r={0.006} h={0.18} pos={[0, 0.10, 0]} rot={[0, 0, 0.32]} color="#9BA4B2" />
          <mesh position={[-0.08, 0.18, -0.04]} rotation={[0.42, 0.25, 0]}>
            <torusGeometry args={[0.052, 0.006, 8, 22]} />
            <meshStandardMaterial color="#B89456" roughness={0.5} />
          </mesh>
          <mesh position={[-0.08, 0.18, -0.04]} rotation={[0.42, 0.25, 0]} layers={LAYER_FX}>
            <circleGeometry args={[0.048, 18]} />
            <meshBasicMaterial color="#E4F2FF" transparent opacity={0.20} />
          </mesh>
        </group>
        <Cyl r={0.024} h={0.055} pos={[0.28, 0.808, -0.06]} color="#B87A44" />
        <Cyl r={0.012} h={0.02} pos={[0.28, 0.845, -0.06]} color="#3A3430" />
        <Box size={[0.13, 0.005, 0.012]} pos={[-0.18, 0.783, 0.16]} rot={[0, 0.42, 0]} color="#A8B2BE" />

        <group position={[-0.54, 0.77, -0.08]}>
          <Cyl r={0.085} h={0.03} pos={[0, 0.015, 0]} color="#524438" />
          <Cyl r={0.013} h={0.38} pos={[0.05, 0.20, 0.02]} rot={[0.12, 0, -0.26]} color="#B89254" />
          <Cyl r={0.115} r2={0.055} h={0.11} pos={[0.18, 0.36, 0.05]} rot={[0.22, 0, -0.64]} color="#566E60" />
          <mesh position={[0.19, 0.32, 0.05]} layers={LAYER_FX}>
            <sphereGeometry args={[0.045, 10, 8]} />
            <meshBasicMaterial color="#FFF4CC" />
          </mesh>
          <pointLight position={[0.20, 0.30, 0.08]} color="#F8CA7E" intensity={3.8} distance={4.4} decay={1.8} />
        </group>
        <DrinkMugProp pos={[0.52, 0.77, 0.06]} seed={4145} steam={true} time={time} />
      </group>

      {/* Wooden Desk Chair at z = -1.40 (Hero at [0, 0.10, -1.38]) */}
      <group position={[0, 0, -1.40]}>
        <Box size={[0.44, 0.05, 0.42]} pos={[0, 0.45, 0]} color="#6A503E" />
        <Box size={[0.42, 0.38, 0.05]} pos={[0, 0.70, -0.19]} rot={[-0.08, 0, 0]} color="#6A503E" />
        {([-0.17, 0.17] as const).map((cx) =>
          ([-0.16, 0.16] as const).map((cz, kIdx) => (
            <Cyl key={`mc-leg-${cx}-${kIdx}`} r={0.022} h={0.44} pos={[cx, 0.22, cz]} color="#4E3B2D" />
          ))
        )}
      </group>
    </group>
  );
};

/**
 * SHOT 16 SET — SURREAL MINDSCAPE #4: Twilight Open-Air Clocktower Belfry & Harmonious Brass Gears
 * Stone clocktower mosaic platform floating over `<SurrealMirrorWaterFloor>` amidst `<SurrealClockworkGears>`
 * and rising warm `<AtmosphericParticles3D variant="embers" />` as the repaired movement unlocks frozen time.
 */
export const SurrealTwilightClocktowerLanternChestSet: React.FC<{ time: number }> = ({ time }) => {
  const bellSwing = Math.sin(time * 1.4) * 0.08;

  return (
    <group>
      <mesh position={[0, 8.8, -22]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#4C5E80" />
      </mesh>
      <mesh position={[0, 2.4, -21.4]} layers={LAYER_FX}>
        <planeGeometry args={[68, 7.0]} />
        <meshBasicMaterial color="#D4A47E" transparent opacity={0.24} />
      </mesh>

      <SurrealMirrorWaterFloor
        time={time}
        color="#384C64"
        rippleCenters={[
          [0, -0.45],
          [-2.1, -1.2],
          [2.2, -0.9],
        ]}
      />
      <SurrealClockworkGears pos={[0, 2.45, -4.6]} scale={1.16} time={time} tint="#C69E5E" />
      <AtmosphericParticles3D
        variant="embers"
        count={32}
        span={[8.8, 4.0, 7.4]}
        center={[0, 1.9, -1.2]}
        time={time}
        seed={4116}
      />

      {/* Circular Stone Clocktower Belfry Dais & 4 Arched Stone Pillars */}
      <group position={[0, 0, -0.55]}>
        <Cyl r={2.15} h={0.10} pos={[0, 0.05, 0]} color="#6E7B8E" />
        <Cyl r={1.82} h={0.10} pos={[0, 0.13, 0]} color="#828E9F" />
        {/* Brass inlaid compass/clock dial lines on the stone belfry floor */}
        <mesh position={[0, 0.184, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.22, 1.28, 36]} />
          <meshBasicMaterial color="#C8A25C" />
        </mesh>
        {Array.from({ length: 12 }).map((_, hIdx) => {
          const ang = (hIdx / 12) * Math.PI * 2;
          return (
            <Box
              key={`dial-mark-${hIdx}`}
              size={[0.04, 0.012, 0.22]}
              pos={[Math.sin(ang) * 1.10, 0.184, Math.cos(ang) * 1.10]}
              rot={[0, ang, 0]}
              color="#C8A25C"
              shadow={false}
            />
          );
        })}

        {/* 4 Rear/Side Stone Belfry Columns & Overhead Timber Bell Beam (keeping front camera view 100% open!) */}
        {[
          [-1.48, -0.82],
          [1.48, -0.82],
          [-1.62, 0.58],
          [1.62, 0.58],
        ].map(([px, pz], pIdx) => (
          <group key={`belfry-col-${pIdx}`} position={[px, 0.18, pz]}>
            <Box size={[0.32, 0.18, 0.32]} pos={[0, 0.09, 0]} color="#687486" />
            <Cyl r={0.12} h={2.78} pos={[0, 1.56, 0]} color="#7D899A" />
            <Box size={[0.34, 0.16, 0.34]} pos={[0, 3.02, 0]} color="#687486" />
          </group>
        ))}
        <Box size={[3.52, 0.20, 0.24]} pos={[0, 3.36, -0.82]} color="#5E4838" />
        {/* Gently Swinging Bronze Belfry Bell */}
        <group position={[0, 3.26, -0.82]} rotation={[0, 0, bellSwing]}>
          <Cyl r={0.04} h={0.16} pos={[0, -0.08, 0]} color="#4A423C" />
          <Cyl r={0.14} r2={0.24} h={0.28} pos={[0, -0.28, 0]} color="#B68E52" />
          <mesh position={[0, -0.44, 0]}>
            <sphereGeometry args={[0.045, 10, 8]} />
            <meshStandardMaterial color="#8E6C3E" roughness={0.6} />
          </mesh>
        </group>
      </group>
    </group>
  );
};

/**
 * SHOT 17 SET — SURREAL MINDSCAPE #5: Chiaroscuro Plaster Gallery With Autonomous Kneeling Wall Shadow
 * Diagonal window-bar light slices across a warm plaster wall amidst `<SurrealFloatingFrames>` & `<AtmosphericParticles3D variant="dust-motes" />`.
 * While the real Hero stands with arms crossed coldly in front, his giant cast shadow on the wall kneels & cradles a glowing golden heart!
 */
export const SurrealChiaroscuroWallKneelingShadowSet: React.FC<{ time: number }> = ({ time }) => {
  const pulse = 0.85 + 0.15 * Math.sin(time * 2.8);

  return (
    <group>
      {/* Warm Ochre-Taupe Plaster Gallery Floor, Tall Chiaroscuro Back Wall & Baseboards */}
      <Box size={[11.0, 0.22, 8.2]} pos={[0, -0.11, -0.6]} color="#7A6552" />
      <Box size={[11.0, 4.4, 0.22]} pos={[0, 2.20, -2.38]} color="#B8A690" />
      <Box size={[0.22, 4.4, 8.2]} pos={[-4.65, 2.20, -0.6]} color="#A89680" />
      <RoomTrim w={10.4} d={7.6} h={4.25} backZ={-2.32} leftX={-4.60} color="#5D4838" />

      {/* Diagonal Chiaroscuro Window-Gobo Light Slabs on the Wall & Floor (LAYER_FX — ZERO cone triangles!) */}
      {[-1.55, -0.35, 0.85, 2.05].map((lx, lIdx) => (
        <group key={`gobo-${lIdx}`}>
          <mesh position={[lx, 1.92, -2.25]} rotation={[0, 0, -0.34]} layers={LAYER_FX}>
            <planeGeometry args={[0.72, 3.15]} />
            <meshBasicMaterial color="#FFE5B4" transparent opacity={0.22} />
          </mesh>
          <mesh position={[lx + 0.35, 0.008, -1.05]} rotation={[-Math.PI / 2, 0, -0.34]} layers={LAYER_FX}>
            <planeGeometry args={[0.72, 2.45]} />
            <meshBasicMaterial color="#FFE2AC" transparent opacity={0.16} />
          </mesh>
        </group>
      ))}

      {/* AUTONOMOUS KNEELING WALL SHADOW SILHOUETTE ON BACK PLASTER WALL (z = -2.23, x = 0.62) */}
      {/* While the real Hero stands coldly with crossed arms, his wall shadow kneels & cradles a glowing golden heart! */}
      <group position={[0.68, 0.08, -2.23]}>
        {/* Bowed shadow head */}
        <mesh position={[0.10, 1.38, 0]} rotation={[0, 0, -0.24]} layers={LAYER_FX}>
          <circleGeometry args={[0.38, 28]} />
          <meshBasicMaterial color="#2E2A2C" transparent opacity={0.76} />
        </mesh>
        {/* Curved kneeling shadow spine & folded lower legs */}
        <mesh position={[-0.04, 0.82, 0]} rotation={[0, 0, -0.28]} layers={LAYER_FX}>
          <planeGeometry args={[0.048, 0.72]} />
          <meshBasicMaterial color="#2E2A2C" transparent opacity={0.76} />
        </mesh>
        <mesh position={[0.08, 0.34, 0]} rotation={[0, 0, 0.56]} layers={LAYER_FX}>
          <planeGeometry args={[0.046, 0.52]} />
          <meshBasicMaterial color="#2E2A2C" transparent opacity={0.76} />
        </mesh>
        <mesh position={[-0.14, 0.14, 0]} rotation={[0, 0, 1.48]} layers={LAYER_FX}>
          <planeGeometry args={[0.044, 0.54]} />
          <meshBasicMaterial color="#2E2A2C" transparent opacity={0.76} />
        </mesh>
        {/* Shadow arms gently cradling a warm golden orb against its chest */}
        <mesh position={[0.16, 0.92, 0]} rotation={[0, 0, 0.62]} layers={LAYER_FX}>
          <planeGeometry args={[0.038, 0.42]} />
          <meshBasicMaterial color="#2E2A2C" transparent opacity={0.76} />
        </mesh>
        <mesh position={[0.26, 0.78, 0]} rotation={[0, 0, -0.82]} layers={LAYER_FX}>
          <planeGeometry args={[0.038, 0.38]} />
          <meshBasicMaterial color="#2E2A2C" transparent opacity={0.76} />
        </mesh>
        <mesh position={[0.32, 0.86, 0.01]} layers={LAYER_FX}>
          <circleGeometry args={[0.095 * pulse, 20]} />
          <meshBasicMaterial color="#FFF0B8" transparent opacity={0.86} />
        </mesh>
        <mesh position={[0.32, 0.86, 0.005]} layers={LAYER_FX}>
          <circleGeometry args={[0.26 * pulse, 22]} />
          <meshBasicMaterial color="#FFD27E" transparent opacity={0.28} />
        </mesh>
      </group>

      {/* Surreal Floating Memory Frames & Drifting Sunbeam Dust Motes */}
      <SurrealFloatingFrames time={time} seed={4117} count={5} warmColor="#F6CF8E" />
      <AtmosphericParticles3D
        variant="dust-motes"
        count={30}
        span={[7.6, 3.4, 4.8]}
        center={[0.2, 1.7, -1.0]}
        time={time}
        seed={4127}
      />
    </group>
  );
};

/**
 * SHOT 18 SET — 01:15 AM Clearing-Drizzle Alley `<StreetNoodleCartProp>` & Open 4-Legged Customer Table
 * Folding customer table at x = 0.52, z = -0.76, w = 0.86, d = 0.64 -> back edge -1.08.
 * Hero sits on wooden stool at [0.52, 0.10, -1.22] (14cm behind table back edge -> ZERO furniture clipping!).
 */
export const LateNightRainyAlleyNoodleStallQuietWarmthSet: React.FC<{ time: number }> = ({ time }) => {
  return (
    <group>
      <mesh position={[0, 9.0, -21]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#4A5F82" />
      </mesh>
      <UrbanApartmentFacade pos={[-5.8, 3.8, -11.2]} width={10.4} height={7.6} seed={4151} isNight={true} floors={4} cols={4} />
      <UrbanApartmentFacade pos={[5.6, 3.8, -11.8]} width={10.6} height={7.6} seed={4152} isNight={true} floors={4} cols={5} />
      <OverheadWires y={5.1} spanX={15.0} zPositions={[-2.4, -6.6, -10.2]} sag={0.44} />
      <PainterlyTree pos={[4.6, 0, -4.4]} seed={4153} mood="night" scale={1.08} time={time} />

      {/* Wet Alley Cobblestones, Sidewalk Curb & Warm Puddle Reflection Pool */}
      <Box size={[17.0, 0.24, 9.4]} pos={[0, -0.12, -0.6]} color="#626E80" />
      <Box size={[17.0, 0.10, 3.4]} pos={[0, -0.02, -3.4]} color="#768292" />
      <mesh position={[-0.45, 0.005, 0.55]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <circleGeometry args={[1.15, 24]} />
        <meshBasicMaterial color="#FFD892" transparent opacity={0.14} />
      </mesh>

      {/* Engine v3.0 Steaming Street Noodle Cart Stall on Left (x = -1.18, z = -1.58) */}
      <StreetNoodleCartProp pos={[-1.18, 0, -1.58]} rotY={0.12} time={time} />

      {/* Stacked Beverage Crates & Blue LPG Gas Cylinder Beside the Noodle Cart */}
      <Cyl r={0.15} h={0.56} pos={[-2.38, 0.28, -1.62]} color="#53728E" />
      <Cyl r={0.07} h={0.09} pos={[-2.38, 0.59, -1.62]} color="#42586E" />
      <Box size={[0.38, 0.28, 0.32]} pos={[-2.32, 0.14, -1.02]} rot={[0, 0.18, 0]} color="#8E5448" />
      <Box size={[0.38, 0.28, 0.32]} pos={[-2.30, 0.42, -1.04]} rot={[0, -0.08, 0]} color="#58768C" />

      {/* OPEN 4-LEGGED FOLDING WOODEN CUSTOMER TABLE AT [0.52, 0, -0.76] (w = 0.86, d = 0.64 -> back edge -1.08) */}
      <group position={[0.52, 0, -0.76]}>
        <Box size={[0.86, 0.045, 0.64]} pos={[0, 0.72, 0]} color="#8A6B52" />
        {([-0.37, 0.37] as const).map((lx) =>
          ([-0.26, 0.26] as const).map((lz, kIdx) => (
            <Box key={`nt-leg-${lx}-${kIdx}`} size={[0.048, 0.70, 0.048]} pos={[lx, 0.35, lz]} color="#584333" />
          ))
        )}
        {/* Steaming Ceramic Noodle Bowl, Chopsticks, condiment jars & napkin holder */}
        <Cyl r={0.095} r2={0.062} h={0.075} pos={[0, 0.78, 0.04]} color="#F0EAE0" />
        <Cyl r={0.082} h={0.012} pos={[0, 0.812, 0.04]} color="#D6A25E" />
        {[0, 1, 2].map((sIdx) => {
          const p = (time * 0.48 + sIdx * 0.33) % 1;
          return (
            <mesh
              key={`bowl-steam-${sIdx}`}
              position={[Math.sin(p * 4 + sIdx) * 0.03, 0.86 + p * 0.30, 0.04]}
              layers={LAYER_FX}
            >
              <sphereGeometry args={[0.028 + p * 0.034, 8, 8]} />
              <meshBasicMaterial color="#FFFDF8" transparent opacity={(1 - p) * 0.32} depthWrite={false} />
            </mesh>
          );
        })}
        <Box size={[0.18, 0.008, 0.016]} pos={[0.14, 0.748, 0.08]} rot={[0, 0.16, 0]} color="#6A4E3A" />
        <Cyl r={0.032} h={0.09} pos={[-0.24, 0.79, -0.12]} color="#9E5242" />
        <Cyl r={0.036} h={0.11} pos={[0.26, 0.80, -0.14]} color="#6E7A88" />
      </group>

      {/* Low Wooden Stool at [0.52, 0, -1.24] (matches Hero seated at [0.52, 0.10, -1.22]) */}
      <group position={[0.52, 0, -1.24]}>
        <Box size={[0.38, 0.045, 0.36]} pos={[0, 0.45, 0]} color="#725743" />
        {([-0.14, 0.14] as const).map((sx) =>
          ([-0.13, 0.13] as const).map((sz, kIdx) => (
            <Cyl key={`st-leg-${sx}-${kIdx}`} r={0.020} h={0.44} pos={[sx, 0.22, sz]} color="#523E2F" />
          ))
        )}
      </group>

      <StreetLampProp pos={[3.15, 0, -2.15]} rotY={Math.PI} height={4.2} lit={true} />
    </group>
  );
};
