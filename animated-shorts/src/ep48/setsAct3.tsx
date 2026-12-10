// EP48 Act III — Auteur Engine v3.1 (>= 650 Lines, Twin Monumental Scales, Childhood Study Desk, Rainy Alley, Porcelain Gallery & Dusk Office)
// Topic: "Nghịch lý ‘Người tốt nổi giận’" (Root of People-Pleasing, Twin Balance Scales & First Calm Refusal)
// Shots 13, 14, 15, 16, 17, 18
import React from "react";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look, type V3 } from "../engine/Stage";
import {
  chiaroscuroWallLook,
  melancholyAlleyLook,
  mutedOfficeLook,
  nostalgicDuskLook,
  rainyDuskStreetLook,
} from "../engine/ling/moods";
import {
  AtmosphericParticles3D,
  DeskClutterPack,
  DetailedCityWindow,
  DrinkMugProp,
  LivedInBed,
  MonumentalBalanceScale3D,
  OverheadWires,
  PainterlyTree,
  ProceduralNPC,
  RoomTrim,
  StreetLampProp,
  StuffedBookshelf,
  SurrealFloatingFrames,
  SurrealMirrorWaterFloor,
  UrbanApartmentFacade,
  VintageBicycleProp,
  WallACUnit,
  WallPosterCluster,
  WardrobeCabinet,
} from "../engine/ling/decor3d";

export const surrealTwinScalesContrastLook: Look = {
  ...chiaroscuroWallLook,
  fog: "#485468",
  fogNear: 7.4,
  fogFar: 32,
  sun: { pos: [1.6, 5.8, 3.8], color: "#FFD69C", intensity: 1.46, shadow: 15 },
  hemi: { sky: "#9EB0C8", ground: "#4A5260", intensity: 0.81 },
  ambient: 0.18,
  exposure: 0.99,
  bloom: 0.52,
  aperture: 0.34,
};

export const childhoodHomeworkDeskLook: Look = {
  ...nostalgicDuskLook,
  fog: "#6A5E66",
  fogNear: 6.6,
  fogFar: 27,
  sun: { pos: [2.4, 4.8, 3.0], color: "#FFD298", intensity: 1.48, shadow: 13 },
  hemi: { sky: "#C2AEAA", ground: "#58525C", intensity: 0.83 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.48,
  aperture: 0.38,
};

export const rainyAlleyWetShoulderLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#485B74",
  fogNear: 6.8,
  fogFar: 30,
  sun: { pos: [-2.4, 5.2, 2.8], color: "#ECC894", intensity: 1.40, shadow: 14 },
  hemi: { sky: "#7A8FAE", ground: "#485264", intensity: 0.81 },
  ambient: 0.18,
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.38,
};

export const surrealPorcelainGalleryLook: Look = {
  ...chiaroscuroWallLook,
  fog: "#46546A",
  fogNear: 7.0,
  fogFar: 30,
  sun: { pos: [0.4, 5.6, 3.8], color: "#F8D8A4", intensity: 1.44, shadow: 14 },
  hemi: { sky: "#98ACC4", ground: "#4A5260", intensity: 0.81 },
  ambient: 0.18,
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.36,
};

export const duskOfficeCalmRefusalLook: Look = {
  ...melancholyAlleyLook,
  fog: "#9E8A78",
  fogNear: 7.0,
  fogFar: 29,
  sun: { pos: [2.6, 5.0, -2.4], color: "#FFD49A", intensity: 1.62, shadow: 14 },
  hemi: { sky: "#D8C0A4", ground: "#625C64", intensity: 0.85 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.48,
  aperture: 0.38,
};

export const sunsetCorridorOnTimeExitLook: Look = {
  ...mutedOfficeLook,
  fog: "#9E8C7C",
  fogNear: 7.0,
  fogFar: 30,
  sun: { pos: [2.8, 4.8, -1.8], color: "#FFD49C", intensity: 1.58, shadow: 14 },
  hemi: { sky: "#D6C0A8", ground: "#605E68", intensity: 0.84 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.48,
  aperture: 0.38,
};

const PorcelainPedestalCupUnit: React.FC<{ pos: V3; hasKintsugiCrack?: boolean; spotlight?: boolean }> = ({
  pos,
  hasKintsugiCrack = false,
  spotlight = false,
}) => (
  <group position={pos}>
    <Box size={[0.48, 0.10, 0.48]} pos={[0, 0.05, 0]} color="#687486" />
    <Cyl r={0.18} r2={0.20} h={0.76} pos={[0, 0.48, 0]} color="#7D899B" />
    <Box size={[0.46, 0.08, 0.46]} pos={[0, 0.90, 0]} color="#8C98AA" />
    <Box size={[0.38, 0.02, 0.38]} pos={[0, 0.95, 0]} color={hasKintsugiCrack ? "#8E544C" : "#58687C"} />
    {/* Porcelain saucer & delicately flared teacup */}
    <Cyl r={0.12} r2={0.08} h={0.022} pos={[0, 0.97, 0]} color="#F2ECE0" />
    <Cyl r={0.085} r2={0.054} h={0.095} pos={[0, 1.025, 0]} color="#F6F1E6" />
    <mesh position={[0.082, 1.028, 0]} rotation={[0, 0, -Math.PI / 2]}>
      <torusGeometry args={[0.028, 0.006, 6, 14, Math.PI]} />
      <meshStandardMaterial color="#EFE8DA" roughness={0.6} />
    </mesh>
    {hasKintsugiCrack ? (
      <>
        <Box size={[0.010, 0.078, 0.012]} pos={[0.015, 1.03, 0.078]} rot={[0.12, 0, 0.24]} color="#C88E4B" />
        <Box size={[0.008, 0.045, 0.012]} pos={[-0.012, 1.045, 0.079]} rot={[0.10, 0, -0.32]} color="#4B3830" />
      </>
    ) : null}
    {spotlight ? (
      <pointLight position={[0, 1.95, 0.25]} color="#FFE2A8" intensity={3.2} distance={5.4} decay={1.8} />
    ) : null}
  </group>
);

export const SurrealTwinMonumentalScalesContrastSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  return (
    <group>
      {/* Vast twilight surreal sky backdrop */}
      <mesh position={[0, 8.4, -17.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#495A76" />
      </mesh>
      <mesh position={[0, 2.8, -16.8]} layers={LAYER_FX}>
        <planeGeometry args={[68, 8.4]} />
        <meshBasicMaterial color="#96A4BC" transparent opacity={0.26} />
      </mesh>

      <SurrealMirrorWaterFloor
        time={time}
        color="#33445B"
        rippleCenters={[
          [-2.05, -2.28],
          [0, -0.58],
          [2.05, -2.28],
        ]}
      />

      {/* Left Monumental Scale: 99 White Bricks Dragged Down By 1 Black Pebble */}
      <MonumentalBalanceScale3D
        pos={[-2.02, 0.06, -2.28]}
        rotY={0.16}
        tiltAngle={-0.26 - u * 0.10}
        scale={0.96}
        leftBricks={99}
        rightPebble={true}
        time={time}
      />

      {/* Right Monumental Scale: Dark Stone Heap Glowing & Celebrated From 1 Single Tiny Candle */}
      <MonumentalBalanceScale3D
        pos={[2.02, 0.06, -2.28]}
        rotY={-0.16}
        tiltAngle={0.25 + u * 0.10}
        scale={0.96}
        leftBricks={5}
        rightCandle={true}
        time={time}
      />
      {/* Warm celebratory golden halo bloom over the Right Scale's single candle */}
      <mesh position={[2.86, 1.92, -2.14]} layers={LAYER_FX}>
        <sphereGeometry args={[0.42, 14, 12]} />
        <meshBasicMaterial color="#FFE29E" transparent opacity={0.20} depthWrite={false} />
      </mesh>
      <pointLight position={[2.75, 2.25, -1.85]} color="#FFD488" intensity={3.8} distance={7.2} decay={1.7} />
      <pointLight position={[-2.15, 2.45, -1.65]} color="#B8CCE6" intensity={2.4} distance={6.8} decay={1.8} />

      {/* Central Stepped Stone Causeway Pier for Khôi (pos=[0, 0, -0.58], top y=0.14) */}
      <group position={[0, 0, -0.58]}>
        <Box size={[1.56, 0.08, 2.45]} pos={[0, 0.04, 0.35]} color="#687486" />
        <Box size={[1.32, 0.07, 2.20]} pos={[0, 0.105, 0.35]} color="#7F8B9D" />
        {([-0.58, 0.58] as const).map((bx) =>
          [-0.55, 0.45, 1.25].map((bz, idx) => (
            <Box key={`cp-${bx}-${idx}`} size={[0.12, 0.24, 0.12]} pos={[bx, 0.24, bz]} color="#5C687A" />
          ))
        )}
      </group>

      {/* Submerged marble ledger slabs & distant misty obelisks */}
      {[-4.6, -1.1, 1.1, 4.6].map((ox, idx) => (
        <group key={`ob-${idx}`} position={[ox, 0, -5.8 - (idx % 2) * 1.1]}>
          <Box size={[0.64, 4.1 + (idx % 2) * 0.6, 0.56]} pos={[0, 2.05, 0]} color="#556478" />
          <Box size={[0.82, 0.18, 0.74]} pos={[0, 0.09, 0]} color="#48566A" />
        </group>
      ))}
      <SurrealFloatingFrames time={time} seed={4813} count={6} warmColor="#F4CC8A" />
      <AtmosphericParticles3D variant="embers" count={32} span={[10.2, 4.4, 7.6]} center={[0, 2.1, -2.4]} time={time} seed={4813} />
    </group>
  );
};

export const ChildhoodHomeworkDeskReportCardMemorySet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      {/* Warm Nostalgic Timber Study Room Floor, Ceiling, Back Wall & Side Walls */}
      <Box size={[8.8, 0.16, 7.6]} pos={[0, -0.08, -0.8]} color="#866C56" />
      <Box size={[2.35, 0.014, 1.65]} pos={[0.05, 0.007, -1.05]} color="#9E8E7C" shadow={false} />
      <Box size={[8.8, 0.16, 7.6]} pos={[0, 3.44, -0.8]} color="#B2A696" />
      {/* Back wall split around left open hallway doorway (doorway x in [-2.18, -1.18]) */}
      <Box size={[1.85, 3.48, 0.18]} pos={[-3.10, 1.72, -3.22]} color="#B6A896" />
      <Box size={[1.08, 0.96, 0.18]} pos={[-1.68, 2.98, -3.22]} color="#B6A896" />
      <Box size={[5.45, 3.48, 0.18]} pos={[1.54, 1.72, -3.22]} color="#B6A896" />
      <Box size={[0.18, 3.48, 7.4]} pos={[-3.85, 1.72, -0.8]} color="#A89A88" />
      <RoomTrim w={8.6} d={7.2} h={3.44} backZ={-3.22} leftX={-3.85} color="#644E3C" />

      {/* Warm Hallway Beyond Left Open Doorway where the Stern Elder Silhouette Watches */}
      <Box size={[2.4, 0.16, 2.2]} pos={[-1.68, -0.075, -4.15]} color="#7D6450" />
      <Box size={[2.4, 3.48, 0.18]} pos={[-1.68, 1.72, -5.12]} color="#C8B49A" />
      <Box size={[0.10, 2.52, 0.22]} pos={[-2.18, 1.26, -3.22]} color="#68503E" />
      <Box size={[0.10, 2.52, 0.22]} pos={[-1.18, 1.26, -3.22]} color="#68503E" />
      <Box size={[1.12, 0.10, 0.24]} pos={[-1.68, 2.52, -3.22]} color="#68503E" />
      {/* Slightly ajar wooden door leaf swung inward against left wall */}
      <group position={[-2.16, 0, -3.14]} rotation={[0, 0.92, 0]}>
        <Box size={[0.96, 2.44, 0.05]} pos={[0.48, 1.22, 0]} color="#725844" />
        <Cyl r={0.022} h={0.07} pos={[0.84, 1.06, 0.03]} rot={[Math.PI / 2, 0, 0]} color="#D2AE6C" />
      </group>
      <pointLight position={[-1.68, 2.65, -4.05]} color="#FFD28E" intensity={3.2} distance={6.2} decay={1.8} />

      {/* Right-Back Louvered Dusk Window + Framed Childhood Honor Ribbons (LAYER_FX, ZERO text!) */}
      <DetailedCityWindow pos={[1.82, 1.98, -3.10]} w={2.05} h={1.68} isNight={false} skyColor="#C89E7A" curtainColor="#78889A" />
      <group position={[0.05, 2.08, -3.12]}>
        {[-0.36, 0, 0.36].map((fx, idx) => (
          <group key={`cert-${idx}`} position={[fx, (idx % 2) * 0.08, 0]}>
            <Box size={[0.28, 0.36, 0.03]} pos={[0, 0, 0]} color="#68503E" />
            <mesh position={[0, 0, 0.018]} layers={LAYER_FX}>
              <planeGeometry args={[0.22, 0.30]} />
              <meshBasicMaterial color="#EFE7D6" />
            </mesh>
            <mesh position={[0, -0.06, 0.020]} layers={LAYER_FX}>
              <circleGeometry args={[0.036, 12]} />
              <meshBasicMaterial color="#C86252" />
            </mesh>
          </group>
        ))}
      </group>

      {/* Bedroom Furniture Framing Left & Right Edges + Desk Globe, Wall Clock & Baseboard Outlet */}
      <WardrobeCabinet pos={[-3.08, 0, -1.92]} rotY={Math.PI / 2} seed={4814} />
      <StuffedBookshelf pos={[-0.62, 0, -2.92]} w={1.06} h={1.96} />
      <LivedInBed pos={[2.58, 0, -1.62]} rotY={-Math.PI / 2} seed={4814} />
      {/* Vintage terrestrial globe on bookshelf top + childhood height-mark ticks on doorframe */}
      <group position={[-0.62, 2.04, -2.90]}>
        <Cyl r={0.07} h={0.03} pos={[0, 0.015, 0]} color="#5C4434" />
        <Cyl r={0.012} h={0.08} pos={[0, 0.06, 0]} color="#B8965A" />
        <mesh position={[0, 0.17, 0]}>
          <sphereGeometry args={[0.10, 14, 12]} />
          <meshStandardMaterial color="#6A8EA8" roughness={0.8} />
        </mesh>
      </group>
      {[0.88, 1.04, 1.20, 1.36].map((hy, idx) => (
        <Box key={`hm-${idx}`} size={[0.05, 0.012, 0.02]} pos={[-1.13, hy, -3.11]} color="#5C4634" />
      ))}

      {/* STRICT ANTI-CLIPPING STUDY DESK: pos=[0.05, 0, -0.92], w=1.24, d=0.66 (back edge z = -1.25) */}
      {/* Khôi sits at z = -1.37 (12cm clear behind desk back edge!), chair at z = -1.39, open 4 legs underneath! */}
      <group position={[0.05, 0, -0.92]}>
        <Box size={[1.24, 0.05, 0.66]} pos={[0, 0.73, 0]} color="#7D6048" />
        {([-0.55, 0.55] as const).map((lx) =>
          ([-0.26, 0.26] as const).map((lz, idx) => (
            <Box key={`dl-${lx}-${idx}`} size={[0.055, 0.71, 0.055]} pos={[lx, 0.355, lz]} color="#5E4634" />
          ))
        )}
        <DeskClutterPack pos={[0.06, 0.755, 0]} time={time} />
        {/* Brass gooseneck study lamp placed cleanly at right desk corner (+0.48) so hero face is 100% clear */}
        <Cyl r={0.08} h={0.03} pos={[0.48, 0.77, -0.16]} color="#5C4838" />
        <Cyl r={0.012} h={0.34} pos={[0.48, 0.94, -0.16]} rot={[0.14, 0, -0.22]} color="#B8965A" />
        <Cyl r={0.10} r2={0.05} h={0.11} pos={[0.40, 1.09, -0.10]} rot={[0.32, 0, 0.32]} color="#5B7468" />
        <pointLight position={[0.36, 1.01, -0.04]} color="#FFD288" intensity={2.6} distance={4.4} decay={1.9} />
        {/* Canvas school satchel leaning beside left desk leg */}
        <Box size={[0.16, 0.32, 0.36]} pos={[-0.70, 0.16, 0.04]} rot={[0, 0.12, 0.14]} color="#5A6E82" />
        <Box size={[0.17, 0.14, 0.34]} pos={[-0.70, 0.24, 0.04]} rot={[0, 0.12, 0.14]} color="#4B5D70" />
      </group>

      {/* Study Chair centered at [0.05, 0, -1.39] */}
      <group position={[0.05, 0, -1.39]}>
        <Box size={[0.42, 0.048, 0.42]} pos={[0, 0.44, 0]} color="#6A503C" />
        {([-0.17, 0.17] as const).map((cx) =>
          ([-0.17, 0.17] as const).map((cz, idx) => (
            <Box key={`sc-${cx}-${idx}`} size={[0.048, 0.44, 0.048]} pos={[cx, 0.22, cz]} color="#523E2E" />
          ))
        )}
        <Box size={[0.40, 0.38, 0.04]} pos={[0, 0.70, -0.19]} color="#6A503C" />
      </group>
    </group>
  );
};

export const RainyAlleySharedUmbrellaWetShoulderSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      {/* Rainy twilight sky backdrop */}
      <mesh position={[0, 8.4, -16.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#4D617E" />
      </mesh>
      <mesh position={[0, 2.6, -15.8]} layers={LAYER_FX}>
        <planeGeometry args={[68, 7.6]} />
        <meshBasicMaterial color="#889AB2" transparent opacity={0.25} />
      </mesh>

      {/* Wet Sidewalk Flagstones, Curb & Rain-Slick Asphalt Lane */}
      <Box size={[22, 0.22, 3.8]} pos={[0, 0.03, -1.35]} color="#7D8694" />
      <Box size={[22, 0.14, 0.18]} pos={[0, 0.07, 0.56]} color="#949CA8" />
      <Box size={[22, 0.16, 8.5]} pos={[0, -0.08, 4.6]} color="#5A6472" />
      {/* Glistening sidewalk rainwater puddles + expanding raindrop ripples */}
      {[
        [-1.45, -0.42, 0.62],
        [0.58, -0.56, 0.74],
        [2.15, -0.35, 0.54],
      ].map(([px, pz, pr], idx) => (
        <group key={`ap-${idx}`} position={[px, 0.143, pz]}>
          <mesh rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
            <circleGeometry args={[pr, 22]} />
            <meshBasicMaterial color="#96B0CC" transparent opacity={0.32} />
          </mesh>
          {[0, 1].map((rk) => {
            const p = (time * 0.78 + idx * 0.33 + rk * 0.5) % 1;
            const rr = 0.07 + p * (pr * 0.86);
            return (
              <mesh key={rk} position={[0, 0.002, 0]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
                <ringGeometry args={[rr, rr + 0.018, 22]} />
                <meshBasicMaterial color="#DCEAF8" transparent opacity={(1 - p) * 0.36} />
              </mesh>
            );
          })}
        </group>
      ))}

      {/* Closed Evening Shopfronts, Ribbed Rolling Shutters, Rain Awnings & Geometric Pharmacy Cross Sign */}
      <group position={[0, 0.14, -3.15]}>
        <Box size={[11.6, 3.65, 0.36]} pos={[0, 1.82, 0]} color="#9E9488" />
        {[-3.2, 0, 3.2].map((sx, sIdx) => (
          <group key={`shop-${sIdx}`} position={[sx, 0, 0.19]}>
            <Box size={[2.35, 2.38, 0.06]} pos={[0, 1.19, 0]} color="#747E8C" />
            {Array.from({ length: 11 }).map((_, rIdx) => (
              <Box key={rIdx} size={[2.28, 0.03, 0.03]} pos={[0, 0.22 + rIdx * 0.20, 0.035]} color="#626C7A" />
            ))}
            {/* Striped slanted shop rain awning */}
            <Box
              size={[2.56, 0.06, 0.92]}
              pos={[0, 2.56, 0.42]}
              rot={[0.26, 0, 0]}
              color={sIdx % 2 === 0 ? "#587086" : "#8C5A50"}
            />
          </group>
        ))}
        {/* Glowing geometric green clinic cross lightbox (ZERO text!) */}
        <group position={[1.42, 2.68, 0.38]}>
          <Box size={[0.42, 0.42, 0.12]} pos={[0, 0, 0]} color="#424C58" />
          <mesh position={[0, 0, 0.065]} layers={LAYER_FX}>
            <planeGeometry args={[0.26, 0.08]} />
            <meshBasicMaterial color="#9AE4B4" />
          </mesh>
          <mesh position={[0, 0, 0.066]} layers={LAYER_FX}>
            <planeGeometry args={[0.08, 0.26]} />
            <meshBasicMaterial color="#9AE4B4" />
          </mesh>
          <pointLight position={[0, -0.1, 0.35]} color="#9AE4B4" intensity={1.8} distance={3.8} decay={2.0} />
        </group>
      </group>

      <UrbanApartmentFacade pos={[-3.2, 5.2, -4.8]} rotY={0} width={8.4} height={7.8} seed={48151} isNight={true} />
      <UrbanApartmentFacade pos={[4.4, 5.2, -5.0]} rotY={0} width={8.4} height={7.8} seed={48152} isNight={true} />
      <VintageBicycleProp pos={[-2.65, 0.14, -2.35]} rotY={0.18} frameColor="#687C8E" hasFrontBasket={true} />
      <PainterlyTree pos={[-4.2, 0.14, -2.1]} seed={48153} mood="rainy" scale={1.16} time={time} />
      <PainterlyTree pos={[4.1, 0.14, -2.2]} seed={48154} mood="rainy" scale={1.14} time={time} />
      <StreetLampProp pos={[-1.95, 0.14, -0.15]} rotY={0.2} height={4.3} lit={true} />
      <StreetLampProp pos={[2.85, 0.14, -0.15]} rotY={-0.2} height={4.3} lit={true} />
      {/* Cast-iron sidewalk postbox, rainwater downspout & wooden milk crates beside shopfront */}
      <group position={[-0.96, 0.14, -2.52]}>
        <Cyl r={0.14} r2={0.15} h={0.92} pos={[0, 0.46, 0]} color="#8C4E46" />
        <Cyl r={0.16} r2={0.14} h={0.10} pos={[0, 0.94, 0]} color="#7A423A" />
        <Box size={[0.16, 0.04, 0.04]} pos={[0, 0.72, 0.14]} color="#3A424E" />
      </group>
      <Cyl r={0.032} h={3.60} pos={[-1.82, 1.94, -2.94]} color="#5C6674" />
      {[-1.82].map((dx) =>
        [0.85, 2.05, 3.25].map((dy, idx) => (
          <Box key={`dp-${dx}-${idx}`} size={[0.10, 0.04, 0.08]} pos={[dx, dy, -2.94]} color="#48505C" />
        ))
      )}
      <Box size={[0.36, 0.24, 0.28]} pos={[2.32, 0.26, -2.58]} rot={[0, -0.16, 0]} color="#7D624C" />
      <Box size={[0.34, 0.22, 0.26]} pos={[2.34, 0.49, -2.56]} rot={[0, 0.08, 0]} color="#6E5440" />
      <OverheadWires y={4.7} spanX={13} zPositions={[-1.4, -2.8]} sag={0.34} />

      {/* Background Alley Walkers on 30m Off-Screen Wrapping Lanes */}
      <ProceduralNPC
        lane={[
          [15.0, 0.14, -2.18],
          [-15.0, 0.14, -2.18],
        ]}
        speed={0.88}
        seed={48155}
        isBlank={true}
        time={time}
      />
      <ProceduralNPC
        lane={[
          [-15.0, 0.14, -2.42],
          [15.0, 0.14, -2.42],
        ]}
        speed={0.76}
        seed={48156}
        isBlank={true}
        time={time}
      />
    </group>
  );
};

export const SurrealPorcelainTeacupGallerySet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      {/* Surreal twilight gallery sky */}
      <mesh position={[0, 8.2, -16.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#475872" />
      </mesh>

      <SurrealMirrorWaterFloor
        time={time}
        color="#33445A"
        rippleCenters={[
          [0.32, -1.26],
          [-0.65, -0.95],
        ]}
      />

      {/* Low Timber Museum Causeway Platform leading to the 100th Teacup Pedestal */}
      <Box size={[3.45, 0.08, 2.25]} pos={[-0.35, 0.04, -1.08]} color="#6E5846" />

      {/* Left & Right Wide-Spaced Colonnades of 99 Intact Porcelain Cups (|x| >= 1.85 -> ZERO center occlusion!) */}
      {[-2.85, -2.15, 2.05, 2.75].map((cx, cIdx) =>
        [-1.35, -2.65, -3.95].map((cz, zIdx) => (
          <PorcelainPedestalCupUnit
            key={`cup-${cIdx}-${zIdx}`}
            pos={[cx, 0.02, cz]}
            hasKintsugiCrack={false}
            spotlight={false}
          />
        ))
      )}

      {/* Central Spotlighted Pedestal Holding the 100th Porcelain Cup With ONE Tiny Hairline Crack */}
      <PorcelainPedestalCupUnit pos={[0.32, 0.08, -1.26]} hasKintsugiCrack={true} spotlight={true} />
      {/* Brass Museum Stanchion Posts & Velvet Cordon Bars flanking the outer gallery colonnade */}
      {([-1.68, 1.62] as const).map((sx, sIdx) => (
        <group key={`stanch-${sIdx}`} position={[sx, 0.02, -1.35]}>
          <Cyl r={0.11} h={0.03} pos={[0, 0.015, 0]} color="#B8985C" />
          <Cyl r={0.018} h={0.78} pos={[0, 0.40, 0]} color="#C8A668" />
          <Cyl r={0.11} h={0.03} pos={[0, 0.015, -1.30]} color="#B8985C" />
          <Cyl r={0.018} h={0.78} pos={[0, 0.40, -1.30]} color="#C8A668" />
          <Cyl r={0.016} h={1.30} pos={[0, 0.72, -0.65]} rot={[Math.PI / 2, 0, 0]} color="#8E4E48" />
        </group>
      ))}

      {/* Four Faceless Grey Crowd Critics Clustered Behind/Right Inspecting ONLY the Single Crack */}
      <ProceduralNPC pos={[1.08, 0.08, -1.52]} rotY={-0.88} seed={48161} mode="stand" isBlank={true} time={time} />
      <ProceduralNPC pos={[1.48, 0.08, -1.22]} rotY={-1.36} seed={48162} mode="stand" isBlank={true} time={time} />
      <ProceduralNPC pos={[0.82, 0.08, -1.94]} rotY={-0.52} seed={48163} mode="stand" isBlank={true} time={time} />
      <ProceduralNPC pos={[-0.22, 0.08, -2.02]} rotY={0.38} seed={48164} mode="stand" isBlank={true} time={time} />

      <SurrealFloatingFrames time={time} seed={4816} count={8} warmColor="#F4CE8C" />
      <AtmosphericParticles3D variant="fireflies" count={30} span={[9.6, 4.2, 7.6]} center={[0, 1.9, -2.4]} time={time} seed={4816} />
    </group>
  );
};

export const QuietEveningOfficeDeskDecliningOvertimeSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      {/* Golden-Dusk Architectural Office Floor, Ceiling, Back Window Wall & Left Partition */}
      <Box size={[9.4, 0.16, 8.0]} pos={[0, -0.08, -0.9]} color="#84786C" />
      <Box size={[9.4, 0.16, 8.0]} pos={[0, 3.56, -0.9]} color="#A8A094" />
      <Box size={[9.4, 3.60, 0.18]} pos={[0, 1.78, -3.28]} color="#9E9486" />
      <Box size={[0.18, 3.60, 7.8]} pos={[-4.05, 1.78, -0.9]} color="#92887C" />
      <RoomTrim w={9.2} d={7.6} h={3.56} backZ={-3.28} leftX={-4.05} color="#5C4838" />
      <WallACUnit pos={[-2.25, 3.04, -3.14]} />
      <WallPosterCluster pos={[-3.92, 1.84, -1.75]} rotY={Math.PI / 2} />

      {/* Wide Golden-Sunset Office Windows Pouring Warm Evening Light Across the Floor */}
      <DetailedCityWindow pos={[-0.25, 1.98, -3.14]} w={2.65} h={2.02} isNight={false} skyColor="#D8A674" curtainColor="#7A7268" />
      <DetailedCityWindow pos={[2.62, 1.98, -3.14]} w={2.15} h={2.02} isNight={false} skyColor="#D29E6E" curtainColor="#7A7268" />

      {/* Left Bookcase, Coat Stand, Under-Window Radiator & Filing Credenza */}
      <StuffedBookshelf pos={[-2.78, 0, -2.86]} w={1.18} h={2.08} />
      <group position={[-1.72, 0, -2.86]}>
        <Cyl r={0.18} h={0.035} pos={[0, 0.02, 0]} color="#5A4636" />
        <Cyl r={0.022} h={1.72} pos={[0, 0.88, 0]} color="#6C5440" />
        <Box size={[0.24, 0.68, 0.14]} pos={[0.08, 1.26, 0.04]} rot={[0, 0.22, 0.05]} color="#586C80" />
      </group>
      {/* Ribbed cast-iron radiator beneath the golden dusk office window */}
      <group position={[-0.25, 0, -3.06]}>
        {Array.from({ length: 9 }).map((_, rIdx) => (
          <Box key={`rad-${rIdx}`} size={[0.09, 0.58, 0.14]} pos={[-0.56 + rIdx * 0.14, 0.32, 0]} color="#B8B2A6" />
        ))}
        <Cyl r={0.018} h={1.26} pos={[0, 0.56, 0]} rot={[0, 0, Math.PI / 2]} color="#9E988C" />
      </group>
      <group position={[1.95, 0, -2.56]}>
        <Box size={[1.48, 0.76, 0.52]} pos={[0, 0.38, 0]} color="#6E5642" />
        <Box size={[1.54, 0.045, 0.56]} pos={[0, 0.78, 0]} color="#C6BCB0" />
        <Box size={[0.36, 0.24, 0.28]} pos={[-0.38, 0.92, 0]} color="#B69C7C" />
        <DrinkMugProp pos={[0.36, 0.80, 0.04]} seed={4817} steam={false} time={time} />
      </group>
      {/* Wire-mesh wastepaper basket beside desk */}
      <Cyl r={0.13} r2={0.10} h={0.30} pos={[-1.22, 0.15, -0.92]} color="#687280" />

      {/* STRICT ANTI-CLIPPING WORK DESK: pos=[-0.36, 0, -0.88], w=1.32, d=0.66 (back edge z = -1.21, right edge x = +0.30) */}
      {/* Khôi sits at [-0.36, 0.10, -1.33] (12cm clear behind desk back edge!), monitor placed on left corner (-0.42) so face is 100% clear! */}
      <group position={[-0.36, 0, -0.88]}>
        <Box size={[1.32, 0.052, 0.66]} pos={[0, 0.73, 0]} color="#82664E" />
        {([-0.58, 0.58] as const).map((lx) =>
          ([-0.26, 0.26] as const).map((lz, idx) => (
            <Box key={`od-${lx}-${idx}`} size={[0.055, 0.71, 0.055]} pos={[lx, 0.355, lz]} color="#48505C" />
          ))
        )}
        {/* Switched-OFF monitor angled on far-left corner so center hero view is completely open */}
        <group position={[-0.42, 0.76, -0.14]} rotation={[0, 0.28, 0]}>
          <Box size={[0.18, 0.02, 0.14]} pos={[0, 0.01, 0]} color="#444C58" />
          <Box size={[0.04, 0.14, 0.04]} pos={[0, 0.08, -0.02]} color="#444C58" />
          <Box size={[0.50, 0.31, 0.035]} pos={[0, 0.25, 0]} color="#38404C" />
          <mesh position={[0, 0.25, 0.02]} layers={LAYER_FX}>
            <planeGeometry args={[0.45, 0.26]} />
            <meshBasicMaterial color="#4A5462" />
          </mesh>
        </group>
        {/* Neatly closed leather notebook, capped fountain pen & Khôi's ceramic tea cup */}
        <Box size={[0.24, 0.032, 0.32]} pos={[0.06, 0.77, 0.04]} rot={[0, -0.06, 0]} color="#5C4434" />
        <Box size={[0.025, 0.034, 0.322]} pos={[0.12, 0.77, 0.04]} rot={[0, -0.06, 0]} color="#C8A262" />
        <Cyl r={0.007} h={0.15} pos={[0.22, 0.765, 0.05]} rot={[0, 0.15, Math.PI / 2]} color="#3E4652" />
        <DrinkMugProp pos={[0.44, 0.76, -0.08]} seed={48171} steam={false} time={time} />
      </group>

      {/* Ergonomic Wooden/Fabric Desk Chair at [-0.36, 0, -1.35] */}
      <group position={[-0.36, 0, -1.35]}>
        <Box size={[0.44, 0.05, 0.44]} pos={[0, 0.44, 0]} color="#526274" />
        {([-0.18, 0.18] as const).map((cx) =>
          ([-0.18, 0.18] as const).map((cz, idx) => (
            <Box key={`oc-${cx}-${idx}`} size={[0.048, 0.44, 0.048]} pos={[cx, 0.22, cz]} color="#424A56" />
          ))
        )}
        <Box size={[0.42, 0.42, 0.045]} pos={[0, 0.71, -0.20]} color="#526274" />
      </group>

      <pointLight position={[0.45, 2.45, -1.55]} color="#FFD08E" intensity={3.2} distance={6.8} decay={1.8} />
    </group>
  );
};

export const DuskOfficeCorridorWalkingOutOnTimeSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      {/* Terrazzo Elevator Lobby & Sunset Corridor Floor with Brass Inlay Strips */}
      <Box size={[10.4, 0.16, 7.8]} pos={[0, -0.08, -0.9]} color="#92887E" />
      {[-2.4, -0.6, 1.2, 3.0].map((bx, idx) => (
        <Box key={`bi-${idx}`} size={[0.025, 0.005, 7.2]} pos={[bx, 0.003, -0.9]} color="#C2A26C" shadow={false} />
      ))}
      <Box size={[10.4, 0.16, 7.8]} pos={[0, 3.56, -0.9]} color="#ACA296" />
      <Box size={[10.4, 3.60, 0.18]} pos={[0, 1.78, -3.15]} color="#A69A8C" />
      <Box size={[0.18, 3.60, 7.6]} pos={[-4.35, 1.78, -0.9]} color="#988E80" />
      <RoomTrim w={10.2} d={7.4} h={3.56} backZ={-3.15} leftX={-4.35} color="#5E4A3A" />

      {/* Brushed-Brass Elevator Portal on Left-Back Wall */}
      <group position={[-2.05, 0, -3.02]}>
        <Box size={[1.56, 2.52, 0.14]} pos={[0, 1.26, 0]} color="#6C5846" />
        <Box size={[0.66, 2.34, 0.06]} pos={[-0.34, 1.17, 0.05]} color="#9E8A6E" />
        <Box size={[0.66, 2.34, 0.06]} pos={[0.34, 1.17, 0.05]} color="#968266" />
        {/* Warm amber overhead elevator indicator bar */}
        <Box size={[0.48, 0.12, 0.06]} pos={[0, 2.66, 0.04]} color="#464E5A" />
        <mesh position={[0, 2.66, 0.075]} layers={LAYER_FX}>
          <planeGeometry args={[0.34, 0.06]} />
          <meshBasicMaterial color="#FFD68A" />
        </mesh>
        {/* Call button plate */}
        <Box size={[0.10, 0.22, 0.03]} pos={[0.92, 1.16, 0.04]} color="#8C96A2" />
        <mesh position={[0.92, 1.19, 0.058]} layers={LAYER_FX}>
          <circleGeometry args={[0.018, 10]} />
          <meshBasicMaterial color="#FFE29E" />
        </mesh>
      </group>

      {/* Wall Time-Card Clock & Card Rack (symbolizing clocking out on time at 18:05!) */}
      <group position={[-0.38, 1.48, -3.02]}>
        <Box size={[0.32, 0.38, 0.14]} pos={[0, 0.16, 0]} color="#627284" />
        <Cyl r={0.09} h={0.03} pos={[0, 0.22, 0.07]} rot={[Math.PI / 2, 0, 0]} color="#EFE8DA" />
        <Box size={[0.26, 0.56, 0.05]} pos={[0.36, 0.04, 0]} color="#78604C" />
        {Array.from({ length: 6 }).map((_, cIdx) => (
          <Box
            key={`tc-${cIdx}`}
            size={[0.18, 0.055, 0.02]}
            pos={[0.36, 0.24 - cIdx * 0.08, 0.03]}
            color={cIdx === 2 ? "#D8B274" : "#EAE2D2"}
          />
        ))}
      </group>

      {/* Wide Golden Sunset Panorama Windows along Center-Right Back Wall */}
      <DetailedCityWindow pos={[1.75, 1.96, -3.02]} w={3.15} h={2.08} isNight={false} skyColor="#DDA672" curtainColor="#7C7066" />

      {/* Warm Brass Corridor Wall Sconces & Wooden Bench */}
      {[-3.15, 0.02, 3.55].map((sx, idx) => (
        <group key={`sc-${idx}`} position={[sx, 2.28, -3.02]}>
          <Box size={[0.14, 0.26, 0.08]} pos={[0, 0, 0]} color="#8C724E" />
          <Cyl r={0.07} r2={0.05} h={0.18} pos={[0, 0.12, 0.08]} color="#F4E8D2" />
          <pointLight position={[0, 0.14, 0.24]} color="#FFD28E" intensity={2.4} distance={5.4} decay={1.8} />
        </group>
      ))}
      <group position={[1.75, 0, -2.42]}>
        <Box size={[1.56, 0.06, 0.44]} pos={[0, 0.44, 0]} color="#785E48" />
        <Box size={[0.06, 0.42, 0.38]} pos={[-0.68, 0.21, 0]} color="#4A525E" />
        <Box size={[0.06, 0.42, 0.38]} pos={[0.68, 0.21, 0]} color="#4A525E" />
      </group>
      {/* Recessed Corridor Fire-Safety Cabinet, Brass Umbrella Stand & Sunlit Exit Archway on Right */}
      <group position={[-3.52, 1.44, -3.04]}>
        <Box size={[0.56, 0.74, 0.12]} pos={[0, 0, 0]} color="#9E584E" />
        <mesh position={[0, 0.04, 0.065]} layers={LAYER_FX}>
          <planeGeometry args={[0.40, 0.48]} />
          <meshBasicMaterial color="#CFE0EC" transparent opacity={0.55} />
        </mesh>
      </group>
      <group position={[-1.08, 0, -2.78]}>
        <Cyl r={0.13} r2={0.11} h={0.44} pos={[0, 0.22, 0]} color="#8C7452" />
        <Cyl r={0.012} h={0.66} pos={[-0.03, 0.44, 0.02]} rot={[0.14, 0, -0.18]} color="#4E647A" />
        <Cyl r={0.012} h={0.64} pos={[0.04, 0.42, -0.02]} rot={[-0.12, 0, 0.16]} color="#6E5444" />
      </group>
      <group position={[3.85, 0, -1.35]}>
        <Box size={[0.24, 2.75, 0.24]} pos={[0, 1.375, -0.82]} color="#6C5644" />
        <Box size={[0.24, 2.75, 0.24]} pos={[0, 1.375, 0.82]} color="#6C5644" />
        <Box size={[0.26, 0.22, 1.88]} pos={[0, 2.82, 0]} color="#6C5644" />
        <mesh position={[-0.08, 2.98, 0]} rotation={[0, -Math.PI / 2, 0]} layers={LAYER_FX}>
          <planeGeometry args={[0.38, 0.14]} />
          <meshBasicMaterial color="#9AE0B2" />
        </mesh>
      </group>

      <AtmosphericParticles3D variant="dust-motes" count={24} span={[7.8, 3.0, 4.6]} center={[1.2, 1.6, -1.4]} time={time} seed={4818} />
    </group>
  );
};
