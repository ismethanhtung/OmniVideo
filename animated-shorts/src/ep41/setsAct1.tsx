// EP41 Act I — Engine v3.0 Auteur World-Building (>= 620 Lines, Zero Furniture Clipping)
// Topic: "Nghịch lý của ‘chiếc vỏ gai’" (Defensive Cynicism & Vulnerability Armor)
// Shots 01, 02, 04, 05, 06 (Shot 03 is <PsychologyConceptPlate motif="hedgehog-armor-heart" />)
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
  OverheadWires,
  PainterlyTree,
  ProceduralNPC,
  RoomTrim,
  StreetLampProp,
  StuffedBookshelf,
  UrbanApartmentFacade,
  VintageBicycleProp,
  WallACUnit,
  WallPosterCluster,
} from "../engine/ling/decor3d";

export const rainyWatchShopAlleyLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#4C5E78",
  fogNear: 7.2,
  fogFar: 30,
  sun: { pos: [-2.8, 5.4, 3.4], color: "#F4CC92", intensity: 1.44, shadow: 14 },
  hemi: { sky: "#8298B8", ground: "#525C6E", intensity: 0.84 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.48,
  aperture: 0.38,
};

export const closedShutterCatAlleyLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#485A74",
  fogNear: 6.8,
  fogFar: 28,
  sun: { pos: [2.4, 5.0, 2.8], color: "#F2C88C", intensity: 1.40, shadow: 13 },
  hemi: { sky: "#7C92B2", ground: "#4E5668", intensity: 0.83 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.38,
};

export const dimWatchWorkshopDaisLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#546278",
  fogNear: 6.5,
  fogFar: 26,
  sun: { pos: [-2.2, 4.6, 2.8], color: "#F6CF96", intensity: 1.44, shadow: 12 },
  hemi: { sky: "#8B9EB8", ground: "#5C544E", intensity: 0.84 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.48,
  aperture: 0.36,
};

export const officePantrySarcasmLook: Look = {
  ...mutedOfficeLook,
  fog: "#848F9E",
  fogNear: 7.0,
  fogFar: 28,
  sun: { pos: [2.2, 5.4, 3.4], color: "#EFE6D8", intensity: 1.42, shadow: 13 },
  hemi: { sky: "#B4C0CE", ground: "#626B7A", intensity: 0.84 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.40,
  aperture: 0.44,
};

export const duskRooftopDeletedTextLook: Look = {
  ...nostalgicDuskLook,
  fog: "#666278",
  fogNear: 7.5,
  fogFar: 31,
  sun: { pos: [-3.2, 5.0, -4.5], color: "#F6C892", intensity: 1.46, shadow: 14 },
  hemi: { sky: "#B4A2B6", ground: "#545E74", intensity: 0.83 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.48,
  aperture: 0.36,
};

/** Reusable Hanging Brass Key Rack (24 individually toothed vintage brass & iron keys on a walnut board) */
const BrassKeyWallRack: React.FC<{ pos: [number, number, number]; rotY?: number }> = ({ pos, rotY = 0 }) => (
  <group position={pos} rotation={[0, rotY, 0]}>
    <Box size={[1.48, 0.92, 0.05]} pos={[0, 0, 0]} color="#624B3A" />
    <Box size={[1.54, 0.05, 0.07]} pos={[0, 0.45, 0.01]} color="#4E3B2D" />
    <Box size={[1.54, 0.05, 0.07]} pos={[0, -0.45, 0.01]} color="#4E3B2D" />
    {[0.26, -0.02, -0.30].map((ry, rowIdx) => (
      <group key={`krow-${rowIdx}`}>
        <Box size={[1.38, 0.025, 0.04]} pos={[0, ry + 0.08, 0.03]} color="#4A382B" />
        {Array.from({ length: 8 }).map((_, colIdx) => {
          const kx = -0.58 + colIdx * 0.165;
          const kLen = 0.11 + ((rowIdx * 5 + colIdx * 3) % 4) * 0.022;
          const isBrass = (rowIdx + colIdx) % 3 !== 0;
          const metal = isBrass ? "#C8A25E" : "#8A94A2";
          return (
            <group key={`key-${rowIdx}-${colIdx}`} position={[kx, ry, 0.05]}>
              <Cyl r={0.006} h={0.03} pos={[0, 0.08, -0.01]} rot={[Math.PI / 2, 0, 0]} color="#3B3530" />
              <mesh position={[0, 0.055, 0.005]}>
                <torusGeometry args={[0.022, 0.005, 6, 14]} />
                <meshStandardMaterial color={metal} roughness={0.55} metalness={0.3} />
              </mesh>
              <Cyl r={0.0045} h={kLen} pos={[0, 0.03 - kLen / 2, 0.005]} color={metal} />
              <Box size={[0.018, 0.020, 0.006]} pos={[0.010, 0.04 - kLen, 0.005]} color={metal} />
              <Box size={[0.014, 0.012, 0.006]} pos={[0.008, 0.062 - kLen, 0.005]} color={metal} />
            </group>
          );
        })}
      </group>
    ))}
  </group>
);

/** Reusable Vintage Wall Pendulum Regulator Clock (animated swinging brass bob & Roman dial hands) */
const WallPendulumClock: React.FC<{
  pos: [number, number, number];
  rotY?: number;
  time: number;
  phase?: number;
  scale?: number;
}> = ({ pos, rotY = 0, time, phase = 0, scale = 1 }) => {
  const swing = Math.sin(time * 2.6 + phase) * 0.19;
  return (
    <group position={pos} rotation={[0, rotY, 0]} scale={[scale, scale, scale]}>
      <Box size={[0.36, 0.78, 0.12]} pos={[0, 0, 0]} color="#5E4636" />
      <Box size={[0.42, 0.07, 0.15]} pos={[0, 0.40, 0.01]} color="#4B372A" />
      <Box size={[0.40, 0.06, 0.14]} pos={[0, -0.40, 0.01]} color="#4B372A" />
      <Cyl r={0.13} h={0.03} pos={[0, 0.18, 0.06]} rot={[Math.PI / 2, 0, 0]} color="#EFE8D8" />
      <mesh position={[0, 0.18, 0.078]}>
        <torusGeometry args={[0.132, 0.010, 6, 20]} />
        <meshStandardMaterial color="#B89252" roughness={0.55} />
      </mesh>
      <Box size={[0.012, 0.09, 0.01]} pos={[0.02, 0.21, 0.082]} rot={[0, 0, -0.5]} color="#262428" />
      <Box size={[0.014, 0.065, 0.01]} pos={[-0.025, 0.18, 0.082]} rot={[0, 0, 1.2]} color="#262428" />
      <Box size={[0.24, 0.34, 0.02]} pos={[0, -0.15, 0.055]} color="#3C2D22" />
      <mesh position={[0, -0.15, 0.068]} layers={LAYER_FX}>
        <planeGeometry args={[0.20, 0.30]} />
        <meshBasicMaterial color="#CFE0F0" transparent opacity={0.22} />
      </mesh>
      <group position={[0, 0.02, 0.04]} rotation={[0, 0, swing]}>
        <Cyl r={0.004} h={0.24} pos={[0, -0.12, 0]} color="#B89456" />
        <Cyl r={0.042} h={0.016} pos={[0, -0.24, 0]} rot={[Math.PI / 2, 0, 0]} color="#D6AF66" />
      </group>
    </group>
  );
};

/**
 * SHOT 01 SET — Pierced-Window Watch & Key Repair Shop on Rainy Cobblestone Alley
 * Camera starts outside in the rain at z = 3.55 peering through the pierced shopfront glass (z = 0.08),
 * glides through the open shop doorway (x in [0.74, 1.74]), and frames the craftsman behind his glass counter!
 */
export const WatchmakerShopPiercedWindowRainyAlleySet: React.FC<{ time: number }> = ({ time }) => {
  const rippleA = 0.18 + ((time * 0.55) % 1) * 0.55;
  const rippleB = 0.22 + (((time * 0.55) + 0.5) % 1) * 0.52;

  return (
    <group>
      {/* Wide 68x24 Gouache Rainy Twilight Sky Backdrop */}
      <mesh position={[0, 9.2, -21]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#506688" />
      </mesh>
      <UrbanApartmentFacade pos={[-6.4, 3.8, -11.8]} width={10.4} height={7.6} seed={4101} isNight={true} floors={4} cols={4} />
      <UrbanApartmentFacade pos={[6.2, 3.8, -12.4]} width={10.8} height={7.6} seed={4102} isNight={true} floors={4} cols={5} />
      <OverheadWires y={5.1} spanX={15.5} zPositions={[2.2, -4.4, -9.6]} sag={0.42} />
      <PainterlyTree pos={[-5.4, 0, 1.8]} seed={4111} mood="rainy" scale={1.08} time={time} />
      <PainterlyTree pos={[5.6, 0, -4.8]} seed={4112} mood="rainy" scale={1.04} time={time} />

      {/* Rainy cobblestone alley pavement outside (z > 0.08) + interior warm wooden shop floor (z <= 0.08) */}
      <Box size={[18.0, 0.24, 8.2]} pos={[0, -0.14, 4.18]} color="#687486" />
      <Box size={[6.4, 0.24, 5.2]} pos={[-0.2, -0.12, -2.52]} color="#7D634E" />
      <Box size={[6.5, 0.08, 0.34]} pos={[-0.2, -0.02, 0.12]} color="#8C96A4" />
      {Array.from({ length: 14 }).map((_, cIdx) => (
        <Box
          key={`alley-cobble-${cIdx}`}
          size={[0.64, 0.015, 0.38]}
          pos={[-4.2 + (cIdx % 7) * 1.32 + (cIdx >= 7 ? 0.45 : 0), -0.014, 1.15 + Math.floor(cIdx / 7) * 1.05]}
          color={cIdx % 2 === 0 ? "#5D697A" : "#778394"}
          shadow={false}
        />
      ))}
      {/* Animated rain puddle rings on the wet cobblestones */}
      <mesh position={[-1.05, -0.01, 1.72]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <ringGeometry args={[rippleA, rippleA + 0.028, 28]} />
        <meshBasicMaterial color="#CFDDF0" transparent opacity={0.36} />
      </mesh>
      <mesh position={[1.38, -0.01, 2.08]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <ringGeometry args={[rippleB, rippleB + 0.026, 28]} />
        <meshBasicMaterial color="#CFDDF0" transparent opacity={0.32} />
      </mesh>

      {/* Shop Interior Back Wall, Side Walls, Ceiling Beams & Baseboards */}
      <Box size={[6.4, 3.5, 0.18]} pos={[-0.2, 1.75, -3.45]} color="#B6A894" />
      <Box size={[0.18, 3.5, 3.65]} pos={[-3.32, 1.75, -1.68]} color="#A89A86" />
      <Box size={[0.18, 3.5, 3.65]} pos={[2.92, 1.75, -1.68]} color="#A89A86" />
      <Box size={[6.5, 0.18, 3.7]} pos={[-0.2, 3.48, -1.68]} color="#6E5744" />
      <RoomTrim w={6.2} d={3.5} h={3.42} backZ={-3.42} leftX={-3.30} color="#5D4737" />

      {/* TRUE PIERCED WOODEN SHOPFRONT FACADE AT z = 0.08 */}
      {/* Left pier, below-window wainscotting, upper fascia sign beam, mullion columns & open doorway (x = 0.72..1.84) */}
      <Box size={[0.68, 3.45, 0.18]} pos={[-2.96, 1.72, 0.08]} color="#5C4738" />
      <Box size={[3.34, 0.78, 0.18]} pos={[-0.96, 0.39, 0.08]} color="#55493F" />
      <Box size={[6.44, 0.74, 0.22]} pos={[-0.20, 3.08, 0.08]} color="#524034" />
      <Box size={[1.08, 3.45, 0.18]} pos={[2.38, 1.72, 0.08]} color="#5C4738" />
      {/* Slim vertical timber mullions framing the pierced display window (x = -2.62..0.72, y = 0.78..2.71) */}
      {[-2.60, -1.48, -0.38, 0.70, 1.84].map((mx, mIdx) => (
        <Box key={`shop-mull-${mIdx}`} size={[0.10, 1.96, 0.16]} pos={[mx, 1.75, 0.08]} color="#49382C" />
      ))}
      <Box size={[3.34, 0.07, 0.14]} pos={[-0.95, 2.18, 0.08]} color="#49382C" />
      {/* Translucent rain-beaded shopfront window glass panes (LAYER_FX so camera sees clearly inside!) */}
      <mesh position={[-0.95, 1.48, 0.10]} layers={LAYER_FX}>
        <planeGeometry args={[3.22, 1.34]} />
        <meshBasicMaterial color="#FFE6B8" transparent opacity={0.14} />
      </mesh>
      {/* Hanging pocket watches & brass gears displayed right behind the pierced shopfront glass! */}
      <Cyl r={0.012} h={3.10} pos={[-0.95, 2.08, -0.06]} rot={[0, 0, Math.PI / 2]} color="#8C7355" />
      {[-2.05, -1.62, -1.14, -0.72, -0.18, 0.24].map((wx, wIdx) => {
        const len = 0.24 + (wIdx % 3) * 0.09;
        const r = 0.068 + (wIdx % 2) * 0.018;
        return (
          <group key={`win-watch-${wIdx}`} position={[wx, 2.08, -0.06]}>
            <Cyl r={0.003} h={len} pos={[0, -len / 2, 0]} color="#B89558" />
            <Cyl r={r} h={0.022} pos={[0, -len - r, 0]} rot={[Math.PI / 2, 0, 0]} color="#EFE7D6" />
            <mesh position={[0, -len - r, 0.012]}>
              <torusGeometry args={[r + 0.004, 0.008, 6, 18]} />
              <meshStandardMaterial color="#C8A05A" roughness={0.5} />
            </mesh>
          </group>
        );
      })}

      {/* Striped Canvas Rain Awning + Exterior Brass Clock Emblem (ZERO pasted text!) + Parked Vintage Bicycle */}
      <group position={[-0.92, 2.74, 0.56]} rotation={[0.32, 0, 0]}>
        {Array.from({ length: 9 }).map((_, aIdx) => (
          <Box
            key={`awn-${aIdx}`}
            size={[0.42, 0.04, 0.96]}
            pos={[-1.68 + aIdx * 0.42, 0, 0]}
            color={aIdx % 2 === 0 ? "#7E4B42" : "#CFC4B0"}
          />
        ))}
      </group>
      <group position={[1.28, 3.06, 0.24]}>
        <Cyl r={0.22} h={0.05} pos={[0, 0, 0]} rot={[Math.PI / 2, 0, 0]} color="#D6B26E" />
        <Cyl r={0.18} h={0.055} pos={[0, 0, 0.005]} rot={[Math.PI / 2, 0, 0]} color="#F2EAD8" />
        <Box size={[0.016, 0.11, 0.02]} pos={[0.02, 0.03, 0.035]} rot={[0, 0, -0.45]} color="#2B282A" />
        <Box size={[0.018, 0.08, 0.02]} pos={[-0.03, 0, 0.035]} rot={[0, 0, 1.15]} color="#2B282A" />
      </group>
      <VintageBicycleProp pos={[-2.25, 0, 0.88]} rotY={0.14} frameColor="#587086" hasFrontBasket={true} />
      <StreetLampProp pos={[3.35, 0, 1.45]} rotY={Math.PI} height={4.2} lit={true} />

      {/* Watchmaker Glass Service Counter (z = -0.78, d = 0.56 -> back edge -1.06; Hero stands at z = -1.36!) */}
      <group position={[-0.55, 0, -0.78]}>
        <Box size={[2.28, 0.68, 0.54]} pos={[0, 0.34, 0]} color="#68503E" />
        <Box size={[2.36, 0.05, 0.60]} pos={[0, 0.70, 0]} color="#523E2F" />
        {/* Glazed upper showcase box displaying watch movements & velvet trays */}
        <Box size={[2.24, 0.04, 0.56]} pos={[0, 0.98, 0]} color="#5E4838" />
        {[-1.10, 0, 1.10].map((px, pIdx) => (
          <Box key={`cnt-post-${pIdx}`} size={[0.04, 0.26, 0.04]} pos={[px, 0.85, 0.25]} color="#4B392C" />
        ))}
        <mesh position={[0, 0.85, 0.27]} layers={LAYER_FX}>
          <planeGeometry args={[2.16, 0.22]} />
          <meshBasicMaterial color="#DCEAF8" transparent opacity={0.22} />
        </mesh>
        {[-0.68, -0.18, 0.34, 0.78].map((tx, tIdx) => (
          <group key={`tray-${tIdx}`} position={[tx, 0.74, 0]}>
            <Box size={[0.32, 0.03, 0.26]} pos={[0, 0, 0]} color={tIdx % 2 === 0 ? "#7C4844" : "#4A6078"} />
            <Cyl r={0.05} h={0.018} pos={[-0.06, 0.025, 0]} color="#D6B26C" />
            <Cyl r={0.042} h={0.018} pos={[0.07, 0.025, 0.03]} color="#C2C8D2" />
          </group>
        ))}
      </group>

      {/* Interior Back Wall Details: Brass Key Rack, 3 Swinging Pendulum Clocks, Parts Bookshelf & Pendant Lamps */}
      <BrassKeyWallRack pos={[-0.62, 1.88, -3.32]} />
      <WallPendulumClock pos={[-2.15, 2.02, -3.32]} time={time} phase={0.2} />
      <WallPendulumClock pos={[0.78, 2.06, -3.32]} time={time} phase={1.7} scale={0.92} />
      <WallPendulumClock pos={[1.45, 1.92, -3.32]} time={time} phase={3.1} scale={0.84} />
      <StuffedBookshelf pos={[2.22, 0, -3.08]} w={1.08} h={2.05} />
      {[-0.95, 0.45].map((lx, lIdx) => (
        <group key={`shop-lamp-${lIdx}`} position={[lx, 2.65, -0.82]}>
          <Cyl r={0.008} h={0.82} pos={[0, 0.41, 0]} color="#2E2C30" />
          <Cyl r={0.18} r2={0.07} h={0.14} pos={[0, 0, 0]} color="#536A5E" />
          <mesh position={[0, -0.06, 0]} layers={LAYER_FX}>
            <sphereGeometry args={[0.055, 12, 10]} />
            <meshBasicMaterial color="#FFF2C6" />
          </mesh>
          <pointLight position={[0, -0.18, 0.12]} color="#F8CA82" intensity={3.2} distance={5.8} decay={1.8} />
        </group>
      ))}

      {/* Rainy Alley Background Pedestrians on >= 28m Lanes */}
      <ProceduralNPC lane={[[-14.5, 0, 2.85], [14.5, 0, 2.85]]} speed={0.82} seed={4121} isBlank={true} time={time} />
      <ProceduralNPC lane={[[15.0, 0, 3.65], [-15.0, 0, 3.65]]} speed={0.74} seed={4122} isBlank={true} time={time} />
    </group>
  );
};

/**
 * SHOT 02 SET — Closed Rolling-Shutter Alley Corner at 21:30 With Stray Cat Shelter & Drainpipe
 * Ribbed iron shutter pulled nearly shut (warm golden slit along wet threshold), side wooden service door,
 * outdoor AC condenser with spinning fan, stacked crates, and a tiny 3D stray cat sheltering from drizzle.
 */
export const RollingShutterAlleyStrayCatMilkSet: React.FC<{ time: number }> = ({ time }) => {
  const tailWag = Math.sin(time * 3.4) * 0.22;
  const fanSpin = time * 4.2;

  return (
    <group>
      <mesh position={[0, 9.2, -21]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#4A6082" />
      </mesh>
      <UrbanApartmentFacade pos={[5.8, 3.9, -10.8]} width={11.0} height={7.8} seed={4103} isNight={true} floors={4} cols={4} />
      <OverheadWires y={5.0} spanX={14.5} zPositions={[-1.5, -5.8, -9.4]} sag={0.40} />
      <PainterlyTree pos={[4.8, 0, -4.2]} seed={4113} mood="night" scale={1.06} time={time} />

      {/* Wet flagstone alley ground & raised concrete shop apron */}
      <Box size={[16.0, 0.24, 9.0]} pos={[0, -0.14, 0.8]} color="#647082" />
      <Box size={[7.4, 0.12, 1.35]} pos={[-0.8, -0.02, -1.42]} color="#858F9E" />
      {Array.from({ length: 10 }).map((_, sIdx) => (
        <Box
          key={`apron-seam-${sIdx}`}
          size={[0.025, 0.13, 1.36]}
          pos={[-4.1 + sIdx * 0.74, -0.015, -1.42]}
          color="#464E5C"
          shadow={false}
        />
      ))}

      {/* Watch Shop Exterior Brick & Plaster Wall + Nearly Closed Ribbed Steel Rolling Shutter */}
      <Box size={[7.4, 3.8, 0.26]} pos={[-0.8, 1.90, -2.08]} color="#9E9488" />
      <Box size={[7.5, 0.24, 0.34]} pos={[-0.8, 3.68, -2.04]} color="#5C493A" />
      {/* Ribbed rolling shutter lowered to y = 0.26 (leaving a glowing 26cm warm amber gap at the bottom!) */}
      <group position={[-1.65, 0, -1.94]}>
        <Box size={[2.96, 0.24, 0.22]} pos={[0, 2.74, 0.06]} color="#525C6C" />
        {Array.from({ length: 15 }).map((_, rIdx) => (
          <Box
            key={`shutter-slat-${rIdx}`}
            size={[2.84, 0.15, 0.06]}
            pos={[0, 0.34 + rIdx * 0.16, 0]}
            color={rIdx % 2 === 0 ? "#6E7A8C" : "#606B7C"}
          />
        ))}
        {/* Warm golden shop light spilling from beneath the shutter gap */}
        <mesh position={[0, 0.13, -0.04]} layers={LAYER_FX}>
          <planeGeometry args={[2.76, 0.24]} />
          <meshBasicMaterial color="#FFE2A4" transparent opacity={0.86} />
        </mesh>
        <mesh position={[0, 0.048, 0.42]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
          <planeGeometry args={[2.72, 0.88]} />
          <meshBasicMaterial color="#FFD892" transparent opacity={0.26} />
        </mesh>
        <pointLight position={[0, 0.28, 0.26]} color="#F8C87A" intensity={3.4} distance={4.8} decay={1.8} />
      </group>

      {/* Side Wooden Service Doorway (slightly ajar at x = 0.55) where Hero steps out with the warm milk saucer */}
      <group position={[0.55, 0, -1.94]}>
        <Box size={[1.06, 2.24, 0.14]} pos={[0, 1.12, 0]} color="#4D3B2E" />
        <Box size={[0.92, 2.12, 0.08]} pos={[0, 1.08, -0.06]} color="#2E2622" />
        <group position={[-0.44, 1.08, 0.04]} rotation={[0, -0.48, 0]}>
          <Box size={[0.90, 2.10, 0.07]} pos={[0.45, 0, 0]} color="#6C523E" />
          <Cyl r={0.022} h={0.06} pos={[0.78, -0.05, 0.05]} rot={[Math.PI / 2, 0, 0]} color="#C8A462" />
        </group>
      </group>

      {/* Cast-Iron Rainwater Drainpipe, Gas Meter, Conduit Pipes & Outdoor AC Condenser Unit */}
      <Cyl r={0.048} h={3.75} pos={[1.62, 1.88, -1.90]} color="#4B5564" />
      {[0.65, 1.65, 2.65].map((by, bIdx) => (
        <Box key={`pipe-clamp-${bIdx}`} size={[0.14, 0.05, 0.12]} pos={[1.62, by, -1.90]} color="#353D4A" />
      ))}
      <group position={[2.22, 1.62, -1.80]}>
        <Box size={[0.76, 0.54, 0.28]} pos={[0, 0, 0]} color="#C8C4BA" />
        <Box size={[0.80, 0.04, 0.34]} pos={[0, -0.29, 0]} color="#535D6C" />
        <Cyl r={0.19} h={0.03} pos={[-0.14, 0, 0.14]} rot={[Math.PI / 2, 0, 0]} color="#454E5C" />
        <group position={[-0.14, 0, 0.155]} rotation={[0, 0, fanSpin]}>
          <Box size={[0.32, 0.045, 0.01]} pos={[0, 0, 0]} color="#7D8694" />
          <Box size={[0.045, 0.32, 0.01]} pos={[0, 0, 0]} color="#7D8694" />
        </group>
      </group>

      {/* Wooden Crate Lean-To Shelter + Expressive 3D Stray Cat Waiting for the Milk Saucer (around x = 1.28, z = -1.18) */}
      <group position={[1.38, 0.04, -1.36]}>
        <Box size={[0.54, 0.38, 0.42]} pos={[0.16, 0.19, -0.14]} rot={[0, -0.16, 0]} color="#7E6048" />
        <Box size={[0.64, 0.04, 0.48]} pos={[-0.08, 0.36, 0.02]} rot={[0.12, 0.08, -0.24]} color="#8F7054" />
        {/* Tiny hand-sculpted 3D stray cat (compact body, round head, pointed ears, gently curling tail) */}
        <group position={[-0.14, 0, 0.08]} rotation={[0, -0.65, 0]}>
          <Box size={[0.15, 0.13, 0.24]} pos={[0, 0.09, 0]} color="#4B525E" />
          <mesh position={[0, 0.18, 0.12]} castShadow>
            <sphereGeometry args={[0.075, 12, 10]} />
            <meshStandardMaterial color="#525A68" roughness={0.9} />
          </mesh>
          <Box size={[0.036, 0.055, 0.025]} pos={[-0.042, 0.24, 0.12]} rot={[0, 0, 0.24]} color="#454C58" />
          <Box size={[0.036, 0.055, 0.025]} pos={[0.042, 0.24, 0.12]} rot={[0, 0, -0.24]} color="#454C58" />
          <mesh position={[-0.026, 0.19, 0.19]} layers={LAYER_FX}>
            <sphereGeometry args={[0.011, 8, 8]} />
            <meshBasicMaterial color="#FFE596" />
          </mesh>
          <mesh position={[0.026, 0.19, 0.19]} layers={LAYER_FX}>
            <sphereGeometry args={[0.011, 8, 8]} />
            <meshBasicMaterial color="#FFE596" />
          </mesh>
          <group position={[0, 0.12, -0.12]} rotation={[0.45, tailWag, 0]}>
            <Cyl r={0.014} h={0.18} pos={[0, 0.08, -0.04]} color="#454C58" />
          </group>
        </group>
      </group>

      <StreetLampProp pos={[-3.35, 0, -0.45]} rotY={0} height={4.2} lit={true} />
    </group>
  );
};

/**
 * SHOT 04 SET — Multi-Level Watchmaker Workshop Interior With 2-Step Wooden Dais & Open 4-Legged Repair Workbench
 * Built for continuous multi-waypoint camera & multi-beat `choreographPath`:
 * - Lower floor y = 0 with key-cutting lathe bench (left) & spare-parts apothecary drawers
 * - 2-step wooden dais: step 1 at y = 0.14 (z in [-0.72, -0.32]), platform at y = 0.28 (z in [-2.35, -0.72])
 * - Repair workbench on dais (y_base = 0.28): center x = -0.08, z = -1.08, w = 1.62, d = 0.68 -> back edge z = -1.42!
 * - Hero sits on dais at [-0.08, 0.38, -1.54] (12cm behind back edge -1.42 -> ZERO furniture-body clipping!)
 */
export const WatchmakerWorkshopRaisedDaisWorkbenchSet: React.FC<{ time: number }> = ({ time }) => {
  const latheWheel = time * 0.8;

  return (
    <group>
      {/* Workshop plank floor, warm plaster walls, timber ceiling joists & baseboards */}
      <Box size={[8.6, 0.22, 7.6]} pos={[0, -0.11, -0.8]} color="#785E4B" />
      <Box size={[8.6, 3.8, 0.20]} pos={[0, 1.90, -3.25]} color="#B4A490" />
      <Box size={[0.20, 3.8, 7.6]} pos={[-3.85, 1.90, -0.8]} color="#A89884" />
      <Box size={[0.20, 3.8, 7.6]} pos={[3.85, 1.90, -0.8]} color="#A89884" />
      <RoomTrim w={8.2} d={7.2} h={3.72} backZ={-3.18} leftX={-3.82} color="#5B4636" />
      {[-2.4, -0.8, 0.8, 2.4].map((bx, bIdx) => (
        <Box key={`joist-${bIdx}`} size={[0.18, 0.22, 7.2]} pos={[bx, 3.62, -0.8]} color="#5E4838" />
      ))}

      {/* 2-Step Raised Wooden Watchmaker Dais (step 1 top y = 0.14, dais platform top y = 0.28) */}
      <Box size={[3.45, 0.14, 0.44]} pos={[-0.08, 0.07, -0.50]} color="#6E5440" />
      <Box size={[3.48, 0.025, 0.05]} pos={[-0.08, 0.135, -0.28]} color="#8C6E54" />
      <Box size={[3.65, 0.28, 1.86]} pos={[-0.08, 0.14, -1.64]} color="#69503D" />
      <Box size={[3.68, 0.025, 0.05]} pos={[-0.08, 0.275, -0.71]} color="#8C6E54" />

      {/* OPEN 4-LEGGED WATCHMAKER WORKBENCH ON DAIS (y_base = 0.28, z = -1.08, d = 0.68 -> back edge -1.42) */}
      <group position={[-0.08, 0.28, -1.08]}>
        <Box size={[1.62, 0.06, 0.68]} pos={[0, 0.74, 0]} color="#8A6B52" />
        {/* Raised 3-sided jeweler rim rail so tiny screws never roll off */}
        <Box size={[1.62, 0.035, 0.03]} pos={[0, 0.785, 0.325]} color="#684E3B" />
        <Box size={[0.03, 0.035, 0.66]} pos={[-0.795, 0.785, 0]} color="#684E3B" />
        <Box size={[0.03, 0.035, 0.66]} pos={[0.795, 0.785, 0]} color="#684E3B" />
        {/* 4 slender corner legs keeping center legroom 100% open & unobstructed */}
        {([-0.74, 0.74] as const).map((lx) =>
          ([-0.28, 0.28] as const).map((lz, zIdx) => (
            <Box key={`wb-leg-${lx}-${zIdx}`} size={[0.065, 0.72, 0.065]} pos={[lx, 0.36, lz]} color="#5A4333" />
          ))
        )}
        {/* Green horology cutting mat, brass gooseneck lamp, magnifying loupe arm, screwdriver carousel & bell jar */}
        <Box size={[0.68, 0.012, 0.42]} pos={[0.02, 0.775, -0.02]} color="#4F6E5E" />
        <group position={[-0.56, 0.77, 0.14]}>
          <Cyl r={0.085} h={0.03} pos={[0, 0.015, 0]} color="#53463A" />
          <Cyl r={0.012} h={0.38} pos={[0.04, 0.20, -0.02]} rot={[0.12, 0, -0.22]} color="#B89254" />
          <Cyl r={0.11} r2={0.055} h={0.10} pos={[0.16, 0.36, -0.06]} rot={[0.25, 0, -0.65]} color="#587062" />
          <mesh position={[0.18, 0.32, -0.06]} layers={LAYER_FX}>
            <sphereGeometry args={[0.04, 10, 8]} />
            <meshBasicMaterial color="#FFF3C8" />
          </mesh>
          <pointLight position={[0.18, 0.28, -0.04]} color="#F8CA7E" intensity={3.4} distance={4.5} decay={1.8} />
        </group>
        <Cyl r={0.055} h={0.08} pos={[0.52, 0.81, 0.12]} color="#B5925A" />
        {[0, 1, 2, 3, 4].map((sIdx) => (
          <Cyl
            key={`sdriver-${sIdx}`}
            r={0.005}
            h={0.09}
            pos={[0.52 + Math.cos(sIdx * 1.25) * 0.03, 0.87, 0.12 + Math.sin(sIdx * 1.25) * 0.03]}
            color={sIdx % 2 === 0 ? "#C86452" : "#5B7894"}
          />
        ))}
        <Cyl r={0.08} h={0.02} pos={[0.56, 0.78, -0.14]} color="#68503E" />
        <mesh position={[0.56, 0.87, -0.14]} layers={LAYER_FX}>
          <cylinderGeometry args={[0.068, 0.068, 0.16, 14]} />
          <meshBasicMaterial color="#DCEAF8" transparent opacity={0.24} />
        </mesh>
        <Cyl r={0.035} h={0.08} pos={[0.56, 0.82, -0.14]} color="#C8A25C" />
      </group>

      {/* Watchmaker Wooden Chair on Dais at z = -1.56 (matches Hero seated at [-0.08, 0.38, -1.54]) */}
      <group position={[-0.08, 0.28, -1.56]}>
        <Box size={[0.44, 0.05, 0.42]} pos={[0, 0.45, 0]} color="#6A503E" />
        <Box size={[0.42, 0.38, 0.05]} pos={[0, 0.70, -0.19]} rot={[-0.08, 0, 0]} color="#6A503E" />
        {([-0.17, 0.17] as const).map((cx) =>
          ([-0.16, 0.16] as const).map((cz, kIdx) => (
            <Cyl key={`wc-leg-${cx}-${kIdx}`} r={0.022} h={0.44} pos={[cx, 0.22, cz]} color="#4E3B2D" />
          ))
        )}
      </group>

      {/* Left Foreground/Midground Key-Cutting Lathe Table & Parts Storage Rack */}
      <group position={[-2.45, 0, -0.35]}>
        <Box size={[0.92, 0.76, 1.56]} pos={[0, 0.38, 0]} color="#645040" />
        <Box size={[0.98, 0.05, 1.62]} pos={[0, 0.78, 0]} color="#7A624E" />
        {/* Vintage mechanical key-duplicating lathe */}
        <Box size={[0.46, 0.14, 0.36]} pos={[0.04, 0.87, -0.18]} color="#536274" />
        <Cyl r={0.085} h={0.028} pos={[0.04, 0.99, -0.18]} rot={[0, 0, Math.PI / 2]} color="#9BA6B4" />
        <group position={[0.28, 0.96, -0.18]} rotation={[latheWheel, 0, 0]}>
          <mesh rotation={[0, Math.PI / 2, 0]}>
            <torusGeometry args={[0.09, 0.014, 6, 18]} />
            <meshStandardMaterial color="#46505E" roughness={0.7} />
          </mesh>
        </group>
        <Box size={[0.38, 0.24, 0.32]} pos={[-0.06, 0.92, 0.44]} rot={[0, 0.18, 0]} color="#8C6E52" />
      </group>

      {/* Back Wall Apothecary Spare-Part Drawer Cabinet, Hanging Brass Key Rack & 4 Pendulum Clocks */}
      <group position={[2.35, 0, -2.86]}>
        <Box size={[1.48, 1.86, 0.46]} pos={[0, 0.93, 0]} color="#5E4737" />
        {[0.32, 0.68, 1.04, 1.40, 1.68].map((dy, rIdx) =>
          [-0.48, -0.16, 0.16, 0.48].map((dx, cIdx) => (
            <group key={`apoth-${rIdx}-${cIdx}`} position={[dx, dy, 0.24]}>
              <Box size={[0.28, 0.26, 0.03]} pos={[0, 0, 0]} color="#765A46" />
              <Cyl r={0.016} h={0.03} pos={[0, 0, 0.025]} rot={[Math.PI / 2, 0, 0]} color="#C8A25C" />
            </group>
          ))
        )}
      </group>
      <BrassKeyWallRack pos={[-0.12, 2.08, -3.12]} />
      <WallPendulumClock pos={[-1.58, 2.16, -3.12]} time={time} phase={0.4} />
      <WallPendulumClock pos={[-2.32, 1.98, -3.12]} time={time} phase={1.9} scale={0.86} />
      <WallPendulumClock pos={[1.18, 2.12, -3.12]} time={time} phase={2.8} scale={0.92} />
      <DetailedCityWindow pos={[-3.72, 2.02, -1.65]} w={1.65} h={1.55} isNight={true} skyColor="#4E668A" />
    </group>
  );
};

/**
 * SHOT 05 SET — Sunlit Afternoon Office Pantry & Pierced-Glass Corridor Breakroom
 * Features espresso machine, mug shelf, water cooler with rising air bubble, cork bulletin board,
 * and a true pierced interior glass partition revealing office desks & daylight windows beyond.
 */
export const OfficeBreakroomSarcasticArmorOTSSet: React.FC<{ time: number }> = ({ time }) => {
  const bubbleY = 1.16 + ((time * 0.38) % 1) * 0.28;

  return (
    <group>
      <Box size={[10.4, 0.22, 8.2]} pos={[0, -0.11, -0.8]} color="#949BA6" />
      <Box size={[10.4, 3.7, 0.20]} pos={[0, 1.85, -4.65]} color="#C2BCB2" />
      <Box size={[0.20, 3.7, 8.2]} pos={[-4.45, 1.85, -0.8]} color="#B6AFA4" />
      <Box size={[0.20, 3.7, 8.2]} pos={[4.45, 1.85, -0.8]} color="#B6AFA4" />
      <RoomTrim w={9.8} d={7.8} h={3.62} backZ={-4.58} leftX={-4.42} color="#78726A" />
      <WallACUnit pos={[2.65, 3.05, -4.50]} />
      <DetailedCityWindow pos={[-1.45, 2.05, -4.52]} w={2.5} h={1.95} isNight={false} skyColor="#9AB4D2" curtainColor="#7B889C" />
      <DetailedCityWindow pos={[1.95, 2.05, -4.52]} w={2.2} h={1.95} isNight={false} skyColor="#9AB4D2" curtainColor="#7B889C" />

      {/* Background Office Desks & Monitors Visible BEYOND the Pierced Corridor Glass Partition (z = -3.35) */}
      {[-1.55, 1.25].map((dx, dIdx) => (
        <group key={`bg-desk-${dIdx}`} position={[dx, 0, -3.45]}>
          <Box size={[1.48, 0.05, 0.66]} pos={[0, 0.74, 0]} color="#9A826A" />
          <Box size={[0.06, 0.72, 0.62]} pos={[-0.68, 0.36, 0]} color="#5C6470" />
          <Box size={[0.06, 0.72, 0.62]} pos={[0.68, 0.36, 0]} color="#5C6470" />
          <Box size={[0.54, 0.34, 0.04]} pos={[0, 1.02, -0.10]} color="#3C4450" />
          <Cyl r={0.03} h={0.14} pos={[0, 0.81, -0.10]} color="#68707E" />
        </group>
      ))}

      {/* TRUE PIERCED ALUMINUM-FRAMED GLASS PARTITION AT z = -2.35 */}
      <group position={[0, 0, -2.35]}>
        <Box size={[8.8, 0.82, 0.12]} pos={[0, 0.41, 0]} color="#8C96A4" />
        <Box size={[8.8, 0.48, 0.12]} pos={[0, 3.36, 0]} color="#8C96A4" />
        {[-4.2, -2.6, -1.0, 0.6, 2.2, 3.8].map((mx, mIdx) => (
          <Box key={`off-mull-${mIdx}`} size={[0.09, 2.32, 0.12]} pos={[mx, 1.98, 0]} color="#566070" />
        ))}
        <mesh position={[-0.2, 1.98, 0.01]} layers={LAYER_FX}>
          <planeGeometry args={[7.8, 2.22]} />
          <meshBasicMaterial color="#DCE8F4" transparent opacity={0.16} />
        </mesh>
      </group>

      {/* Left Pantry Countertop, Stainless Espresso Machine, Upper Mug Shelf & Microwave */}
      <group position={[-2.95, 0, -0.85]}>
        <Box size={[1.15, 0.88, 2.65]} pos={[0, 0.44, 0]} color="#7D8896" />
        <Box size={[1.22, 0.06, 2.72]} pos={[0.02, 0.90, 0]} color="#D8D2C6" />
        {/* Commercial Dual-Group Espresso Machine */}
        <group position={[0.08, 0.93, -0.48]}>
          <Box size={[0.48, 0.42, 0.56]} pos={[0, 0.21, 0]} color="#A8B2BE" />
          <Box size={[0.42, 0.04, 0.50]} pos={[0.06, 0.02, 0]} color="#525B68" />
          <Cyl r={0.045} h={0.02} pos={[0.245, 0.28, 0]} rot={[0, 0, Math.PI / 2]} color="#F2ECE0" />
          <Cyl r={0.014} h={0.18} pos={[0.24, 0.16, -0.12]} rot={[0, 0, 1.18]} color="#353B44" />
          <Cyl r={0.014} h={0.18} pos={[0.24, 0.16, 0.12]} rot={[0, 0, 1.18]} color="#353B44" />
        </group>
        {/* Microwave & Tea Canisters */}
        <Box size={[0.44, 0.28, 0.52]} pos={[0.04, 1.07, 0.58]} color="#5C6674" />
        <mesh position={[0.265, 1.07, 0.54]} rotation={[0, Math.PI / 2, 0]} layers={LAYER_FX}>
          <planeGeometry args={[0.32, 0.18]} />
          <meshBasicMaterial color="#FFE0A4" transparent opacity={0.45} />
        </mesh>
        <DrinkMugProp pos={[0.22, 0.93, 0.06]} seed={4131} steam={true} time={time} />
        <DrinkMugProp pos={[0.16, 0.93, 0.22]} seed={4132} steam={false} time={time} />
        {/* Upper wooden floating mug shelf */}
        <Box size={[0.36, 0.05, 2.15]} pos={[-0.36, 1.88, 0.05]} color="#8C7058" />
        {[-0.72, -0.36, 0.02, 0.42, 0.78].map((mz, mIdx) => (
          <Cyl
            key={`shelf-mug-${mIdx}`}
            r={0.048}
            h={0.11}
            pos={[-0.32, 1.96, mz]}
            color={mIdx % 2 === 0 ? "#EAE2D4" : "#6B869E"}
          />
        ))}
      </group>

      {/* Right Water Cooler Dispenser (with animated rising bubble) & Cork Bulletin Board */}
      <group position={[2.68, 0, -1.78]}>
        <Box size={[0.38, 0.98, 0.38]} pos={[0, 0.49, 0]} color="#DFDCD4" />
        <Box size={[0.26, 0.18, 0.04]} pos={[0, 0.72, 0.18]} color="#5E6876" />
        <Cyl r={0.15} h={0.44} pos={[0, 1.22, 0]} color="#8AB4D8" />
        <mesh position={[0.02, bubbleY, 0.06]} layers={LAYER_FX}>
          <sphereGeometry args={[0.022, 8, 8]} />
          <meshBasicMaterial color="#F2F8FF" transparent opacity={0.72} />
        </mesh>
      </group>
      <WallPosterCluster pos={[2.25, 1.85, -2.24]} />

      {/* Side Bistro Round High-Table (pushed to x = 2.15, z = -0.35 completely clear of character paths) */}
      <group position={[2.15, 0, -0.35]}>
        <Cyl r={0.32} h={0.04} pos={[0, 0.98, 0]} color="#8C725A" />
        <Cyl r={0.032} h={0.96} pos={[0, 0.48, 0]} color="#4B5360" />
        <Cyl r={0.22} h={0.025} pos={[0, 0.015, 0]} color="#4B5360" />
      </group>
    </group>
  );
};

/**
 * SHOT 06 SET — Dusk Apartment Rooftop Terrace With Brick Parapet, Swaying Laundry Line & Glowing City Windows
 * Hero stands near the parapet at z = -0.76 typing and deleting a long unsent message while warm apartments glow afar.
 */
export const RainyRooftopParapetDeletedDraftPhoneSet: React.FC<{ time: number }> = ({ time }) => {
  const windSway = Math.sin(time * 1.65) * 0.085;

  return (
    <group>
      {/* Wide 68x24 Dusk Mauve-Indigo Gouache Sky Backdrop */}
      <mesh position={[0, 8.8, -22]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#5A6686" />
      </mesh>
      <mesh position={[0, 2.2, -21.6]} layers={LAYER_FX}>
        <planeGeometry args={[68, 6.4]} />
        <meshBasicMaterial color="#D8A882" transparent opacity={0.28} />
      </mesh>

      {/* Distant Sea of Warm Lit Apartment Windows */}
      <UrbanApartmentFacade pos={[-7.2, 1.8, -12.6]} width={10.2} height={8.4} seed={4104} isNight={true} floors={5} cols={4} />
      <UrbanApartmentFacade pos={[0.4, 1.4, -14.2]} width={11.4} height={8.6} seed={4105} isNight={true} floors={5} cols={5} />
      <UrbanApartmentFacade pos={[8.0, 1.9, -12.2]} width={10.0} height={8.2} seed={4106} isNight={true} floors={5} cols={4} />
      <OverheadWires y={4.4} spanX={16.0} zPositions={[-4.5, -8.8, -11.5]} sag={0.46} />
      <PainterlyTree pos={[-5.8, -2.2, -6.4]} seed={4114} mood="dusk" scale={1.18} time={time} />
      <PainterlyTree pos={[5.6, -2.0, -6.8]} seed={4115} mood="dusk" scale={1.14} time={time} />

      {/* Weathered Concrete Rooftop Deck Tiles & Expansion Seams */}
      <Box size={[14.0, 0.28, 7.6]} pos={[0, -0.14, 1.4]} color="#7D8594" />
      {Array.from({ length: 11 }).map((_, tx) => (
        <Box
          key={`roof-seam-x-${tx}`}
          size={[0.025, 0.015, 6.2]}
          pos={[-5.0 + tx * 1.0, 0.004, 1.1]}
          color="#565E6C"
          shadow={false}
        />
      ))}
      {Array.from({ length: 6 }).map((_, tz) => (
        <Box
          key={`roof-seam-z-${tz}`}
          size={[11.2, 0.015, 0.025]}
          pos={[0, 0.004, -1.2 + tz * 1.05]}
          color="#565E6C"
          shadow={false}
        />
      ))}

      {/* Brick Parapet Wall (z = -1.35) With Concrete Coping Stones & Wrought-Iron Safety Top Rail */}
      <group position={[0, 0, -1.35]}>
        <Box size={[13.6, 0.84, 0.24]} pos={[0, 0.42, 0]} color="#8E6C5E" />
        <Box size={[13.8, 0.08, 0.32]} pos={[0, 0.86, 0]} color="#A8A298" />
        <Cyl r={0.018} h={13.4} pos={[0, 1.12, 0]} rot={[0, 0, Math.PI / 2]} color="#424A56" />
        {Array.from({ length: 14 }).map((_, pIdx) => (
          <Cyl key={`rail-post-${pIdx}`} r={0.016} h={0.24} pos={[-6.2 + pIdx * 0.96, 1.00, 0]} color="#424A56" />
        ))}
      </group>

      {/* Left Rooftop Steel Water Tank Frame & Galvanized HVAC Ducts */}
      <group position={[-3.85, 0, -0.15]}>
        {([-0.48, 0.48] as const).map((lx) =>
          ([-0.48, 0.48] as const).map((lz, kIdx) => (
            <Box key={`wt-leg-${lx}-${kIdx}`} size={[0.08, 1.85, 0.08]} pos={[lx, 0.92, lz]} color="#556070" />
          ))
        )}
        <Cyl r={0.68} h={1.25} pos={[0, 2.42, 0]} color="#8C98A8" />
        <Cyl r={0.72} r2={0.12} h={0.28} pos={[0, 3.16, 0]} color="#768292" />
        <Box size={[1.12, 0.46, 0.62]} pos={[1.25, 0.23, -0.45]} color="#8A94A2" />
      </group>

      {/* Swaying Rooftop Laundry Line (5 gouache shirts/towels gently billowing in dusk wind) */}
      <group position={[-1.95, 0, 0.45]}>
        <Cyl r={0.024} h={2.25} pos={[-1.35, 1.12, 0]} color="#545E6E" />
        <Cyl r={0.024} h={2.25} pos={[1.35, 1.12, 0]} color="#545E6E" />
        <Cyl r={0.006} h={2.72} pos={[0, 2.08, 0]} rot={[0, 0, Math.PI / 2]} color="#363C46" />
        {[
          { x: -0.92, w: 0.36, h: 0.54, col: "#D8D0C2" },
          { x: -0.44, w: 0.42, h: 0.62, col: "#68829C" },
          { x: 0.08, w: 0.34, h: 0.48, col: "#C28674" },
          { x: 0.56, w: 0.40, h: 0.58, col: "#7A9082" },
          { x: 0.98, w: 0.30, h: 0.44, col: "#D4B888" },
        ].map((cl, cIdx) => (
          <group key={`cloth-${cIdx}`} position={[cl.x, 2.06, 0]} rotation={[windSway * (0.8 + (cIdx % 3) * 0.25), 0, windSway * 0.35]}>
            <Box size={[cl.w, cl.h, 0.025]} pos={[0, -cl.h / 2, 0]} color={cl.col} />
            <Box size={[0.025, 0.05, 0.04]} pos={[-cl.w * 0.32, 0.01, 0]} color="#8C6E52" />
            <Box size={[0.025, 0.05, 0.04]} pos={[cl.w * 0.32, 0.01, 0]} color="#8C6E52" />
          </group>
        ))}
      </group>

      {/* Right Stairwell Penthouse Access Hut With Frosted Warm Door Bulb */}
      <group position={[3.35, 0, 0.25]}>
        <Box size={[2.15, 2.55, 2.25]} pos={[0, 1.275, 0]} color="#9B9286" />
        <Box size={[2.32, 0.14, 2.42]} pos={[0, 2.60, 0]} color="#6E7886" />
        <Box size={[0.92, 1.98, 0.08]} pos={[-1.08, 0.99, -0.18]} rot={[0, Math.PI / 2, 0]} color="#5C4A3C" />
        <mesh position={[-1.13, 1.34, -0.18]} rotation={[0, -Math.PI / 2, 0]} layers={LAYER_FX}>
          <planeGeometry args={[0.56, 0.76]} />
          <meshBasicMaterial color="#FFE2A8" transparent opacity={0.62} />
        </mesh>
        <mesh position={[-1.16, 2.18, -0.18]} layers={LAYER_FX}>
          <sphereGeometry args={[0.065, 10, 8]} />
          <meshBasicMaterial color="#FFF0C4" />
        </mesh>
        <pointLight position={[-1.42, 2.12, -0.18]} color="#F8C87E" intensity={2.8} distance={5.2} decay={1.8} />
      </group>
    </group>
  );
};
