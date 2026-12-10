// EP42 Act IV — Auteur Engine v3.0 (>= 620 Lines, Half-Empty Genkan, Autumn Noodle Cart, Mirror-Sea Train & Sunset Boulevard Finale)
// Topic: "Sự tàn nhẫn êm ái của những cuộc ‘rời đi trong tâm tưởng’" (Presence Before It Is Too Late)
// Shots 19, 20, 21, 22, 23, 24
import React from "react";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look } from "../engine/Stage";
import { POSES } from "../engine/ling/poseRig";
import {
  lonelyNightRoomLook,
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
  UrbanApartmentFacade,
  VintageBicycleProp,
  WallACUnit,
} from "../engine/ling/decor3d";

export const halfEmptyGenkanAfternoonLook: Look = {
  ...mutedOfficeLook,
  fog: "#7D8592",
  fogNear: 6.6,
  fogFar: 27,
  sun: { pos: [2.4, 4.8, 3.0], color: "#E8D4B4", intensity: 1.38, shadow: 13 },
  hemi: { sky: "#B2BCC8", ground: "#5C606C", intensity: 0.83 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.44,
  aperture: 0.38,
};

export const autumnNightNoodleStallLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#485972",
  fogNear: 6.8,
  fogFar: 29,
  sun: { pos: [-2.4, 5.0, 2.8], color: "#F2C88C", intensity: 1.42, shadow: 14 },
  hemi: { sky: "#788EAE", ground: "#4A5264", intensity: 0.83 },
  ambient: 0.18,
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.38,
};

export const surrealMirrorSeaTrainLook: Look = {
  ...nostalgicDuskLook,
  fog: "#5D566C",
  fogNear: 7.6,
  fogFar: 32,
  sun: { pos: [-3.2, 5.6, -8.0], color: "#FFD098", intensity: 1.52, shadow: 16 },
  hemi: { sky: "#C6A8B8", ground: "#4A546E", intensity: 0.84 },
  ambient: 0.18,
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.36,
};

export const sunsetParkBridgeCatharsisLook: Look = {
  ...melancholyAlleyLook,
  fog: "#C4A484",
  fogNear: 7.4,
  fogFar: 32,
  sun: { pos: [-3.6, 6.2, -12.0], color: "#FFD298", intensity: 1.68, shadow: 16 },
  hemi: { sky: "#DEC2A4", ground: "#5E687C", intensity: 0.86 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.36,
};

export const macroGoldenWindowPresenceLook: Look = {
  ...nostalgicDuskLook,
  fog: "#7C6E6A",
  fogNear: 6.0,
  fogFar: 25,
  sun: { pos: [-2.2, 4.4, -2.4], color: "#FFD498", intensity: 1.56, shadow: 11 },
  hemi: { sky: "#D2B8A6", ground: "#5C545C", intensity: 0.85 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.48,
  aperture: 0.46,
};

export const duskWarmWindowsBoulevardFinaleLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#54627A",
  fogNear: 7.8,
  fogFar: 33,
  sun: { pos: [-2.8, 6.0, -10.0], color: "#FFD096", intensity: 1.54, shadow: 16 },
  hemi: { sky: "#9CAEC8", ground: "#525A6C", intensity: 0.85 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.36,
};

/** Shot 19 — The Empty Half of the Apartment: One Coat on the Rack, One Pair of Slippers & Rectangular Dust Gaps on the Bookshelf */
export const HalfEmptyGenkanSingleSlipperBookshelfSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      <Box size={[11.2, 0.20, 7.8]} pos={[0, -0.10, -0.6]} color="#836C58" />
      {Array.from({ length: 15 }).map((_, idx) => (
        <Box
          key={`gplank-${idx}`}
          size={[0.018, 0.006, 7.4]}
          pos={[-4.5 + idx * 0.64, 0.003, -0.6]}
          color="#5D4B3C"
          shadow={false}
        />
      ))}
      <Box size={[11.2, 3.8, 0.22]} pos={[0, 1.9, -2.52]} color="#A49D95" />
      <Box size={[0.22, 3.8, 7.8]} pos={[-4.35, 1.9, -0.6]} color="#928B83" />
      <Box size={[0.22, 3.8, 7.8]} pos={[4.35, 1.9, -0.6]} color="#928B83" />
      <RoomTrim w={8.7} d={7.4} h={3.65} backZ={-2.52} leftX={-4.35} color="#625042" />

      {/* Closed Apartment Front Door (`x = -2.15, z = -2.38`) with brass deadbolt, security chain & mail slot */}
      <group position={[-2.15, 0, -2.38]}>
        <Box size={[1.18, 2.38, 0.10]} pos={[0, 1.19, 0]} color="#5C4738" />
        <Box size={[1.02, 2.24, 0.06]} pos={[0, 1.12, 0.03]} color="#6C5442" />
        <Box size={[0.42, 0.06, 0.04]} pos={[0, 0.94, 0.07]} color="#9BA4B0" />
        <Cyl r={0.026} h={0.08} pos={[0.38, 1.06, 0.07]} rot={[Math.PI / 2, 0, 0]} color="#C8A66A" />
        <Box size={[0.08, 0.12, 0.03]} pos={[0.38, 1.24, 0.07]} color="#B49660" />
        {/* Lowered stone genkan threshold mat directly in front of door — ONLY ONE PAIR OF SLIPPERS remains! */}
        <Box size={[1.48, 0.025, 0.96]} pos={[0, 0.012, 0.56]} color="#6C7480" />
        <group position={[-0.36, 0.03, 0.62]} rotation={[0, 0.14, 0]}>
          <Box size={[0.11, 0.04, 0.24]} pos={[-0.07, 0, 0]} color="#586E84" />
          <Box size={[0.11, 0.04, 0.24]} pos={[0.07, 0, 0.02]} color="#586E84" />
        </group>
        {/* Subtle pale dust outline where her terracotta slippers used to sit on the right */}
        <Box size={[0.26, 0.004, 0.26]} pos={[0.36, 0.026, 0.62]} color="#7D8592" shadow={false} />
      </group>

      {/* Wall Coat Rack (`x = -0.58, z = -2.38`): 5 brass pegs, ONLY ONE navy coat on far left peg, 4 empty pegs! */}
      <group position={[-0.58, 0, -2.38]}>
        <Box size={[1.38, 0.11, 0.05]} pos={[0, 1.68, 0]} color="#624C3B" />
        {[-0.52, -0.26, 0, 0.26, 0.52].map((px, pIdx) => (
          <Cyl
            key={`epeg-${pIdx}`}
            r={0.014}
            h={0.09}
            pos={[px, 1.68, 0.06]}
            rot={[Math.PI / 2, 0, 0]}
            color="#C8A86C"
          />
        ))}
        <Box size={[0.26, 0.72, 0.09]} pos={[-0.52, 1.28, 0.08]} rot={[0, 0, 0.03]} color="#4B5F78" />
        {/* Low genkan shoe cabinet with ceramic key bowl holding the returned brass house key */}
        <Box size={[1.18, 0.76, 0.36]} pos={[0, 0.38, 0.14]} color="#6A5240" />
        <Box size={[0.54, 0.64, 0.03]} pos={[-0.28, 0.38, 0.33]} color="#5A4535" />
        <Box size={[0.54, 0.64, 0.03]} pos={[0.28, 0.38, 0.33]} color="#5A4535" />
        <Cyl r={0.10} r2={0.07} h={0.03} pos={[0.24, 0.78, 0.14]} color="#DFD8CA" />
        <Cyl r={0.024} h={0.01} pos={[0.24, 0.80, 0.14]} color="#D6B268" />
        {/* Umbrella stand cylinder in corner with ONLY ONE dark umbrella */}
        <Cyl r={0.11} r2={0.095} h={0.46} pos={[-0.76, 0.23, 0.16]} color="#586472" />
        <Cyl r={0.014} h={0.72} pos={[-0.77, 0.44, 0.16]} rot={[0.08, 0, -0.10]} color="#3B4F66" />
      </group>

      {/* HALF-EMPTIED WOODEN BOOKCASE (`x = 1.48, z = -2.14`): Left half of every shelf has books; Right half is empty dust gaps! */}
      <group position={[1.48, 0, -2.14]}>
        <Box size={[1.46, 2.08, 0.38]} pos={[0, 1.04, 0]} color="#5E4635" />
        <Box size={[1.36, 1.96, 0.32]} pos={[0, 1.04, 0.04]} color="#483628" />
        {[0.20, 0.66, 1.12, 1.58].map((sy, row) => (
          <group key={`hrow-${row}`}>
            <Box size={[1.38, 0.045, 0.36]} pos={[0, sy, 0.02]} color="#6E533E" />
            {/* Left half books (leaning slightly where neighbor books were removed) */}
            {[0, 1, 2, 3].map((bIdx) => {
              const lean = bIdx === 3 ? -0.26 : 0;
              return (
                <Box
                  key={`b-${bIdx}`}
                  size={[0.08, 0.26 + (bIdx % 2) * 0.04, 0.24]}
                  pos={[-0.54 + bIdx * 0.11, sy + 0.15, 0.05]}
                  rot={[0, 0, lean]}
                  color={bIdx % 2 === 0 ? "#54728E" : "#B88462"}
                />
              );
            })}
            {/* Pale rectangular dust patches on the bare right half of each shelf */}
            <Box size={[0.52, 0.004, 0.22]} pos={[0.28, sy + 0.025, 0.05]} color="#8C7E70" shadow={false} />
          </group>
        ))}
      </group>

      <DetailedCityWindow
        pos={[3.15, 1.88, -2.38]}
        w={1.48}
        h={1.74}
        skyColor="#B2BCC8"
        curtainColor="#788290"
        isNight={false}
      />
      <WallACUnit pos={[1.48, 2.94, -2.28]} />
      <AtmosphericParticles3D variant="dust-motes" count={22} span={[5.0, 2.6, 3.2]} center={[0.5, 1.4, -1.2]} time={time} seed={4219} />
    </group>
  );
};

/** Shot 20 — Late-Night Autumn Sidewalk `<StreetNoodleCartProp>`: Solitary Steaming Bowl & Quiet Realization */
export const AutumnNightStreetNoodleCartReflectionSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      <mesh position={[0, 9.5, -21]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#4A5D7C" />
      </mesh>
      <UrbanApartmentFacade pos={[-5.3, 3.8, -11.6]} width={10.2} height={7.6} seed={4220} isNight={true} floors={4} cols={4} />
      <UrbanApartmentFacade pos={[5.5, 3.8, -12.4]} width={10.6} height={7.6} seed={4221} isNight={true} floors={4} cols={5} />
      <OverheadWires y={5.1} spanX={15.2} zPositions={[-4.6, -8.2, -11.0]} sag={0.44} />
      <PainterlyTree pos={[-4.6, 0, -4.4]} seed={4230} mood="autumn" scale={1.16} time={time} />
      <PainterlyTree pos={[5.2, 0, -5.2]} seed={4231} mood="autumn" scale={1.12} time={time} />

      {/* Autumn sidewalk & roadway + pavement joints, storm drain grate & warm corner shop window */}
      <Box size={[18.0, 0.26, 5.2]} pos={[0, -0.13, 0.6]} color="#767F8E" />
      <Box size={[18.0, 0.22, 6.8]} pos={[0, -0.23, -5.2]} color="#525C6D" />
      <Box size={[18.0, 0.18, 0.24]} pos={[0, -0.04, -1.92]} color="#8C96A6" />
      {Array.from({ length: 13 }).map((_, idx) => (
        <Box
          key={`nseam-${idx}`}
          size={[0.022, 0.008, 4.8]}
          pos={[-6.0 + idx * 1.0, 0.004, 0.6]}
          color="#4E5664"
          shadow={false}
        />
      ))}
      <Box size={[0.58, 0.025, 0.38]} pos={[0.18, -0.10, -2.22]} color="#2A303A" />
      {Array.from({ length: 5 }).map((_, gIdx) => (
        <Box
          key={`ngrate-${gIdx}`}
          size={[0.50, 0.018, 0.028]}
          pos={[0.18, -0.088, -2.34 + gIdx * 0.06]}
          color="#485260"
          shadow={false}
        />
      ))}
      {/* Stacked supply crates & cylindrical propane tank neatly tucked beside the noodle cart */}
      <group position={[2.46, 0, -1.72]} rotation={[0, -0.22, 0]}>
        <Box size={[0.42, 0.28, 0.34]} pos={[0, 0.14, 0]} color="#62788E" />
        <Box size={[0.40, 0.26, 0.32]} pos={[0.02, 0.41, -0.01]} rot={[0, 0.12, 0]} color="#8C6B4E" />
        <Cyl r={0.14} h={0.48} pos={[-0.38, 0.24, 0.08]} color="#6B7886" />
        <Cyl r={0.07} h={0.08} pos={[-0.38, 0.51, 0.08]} color="#4A5462" />
      </group>

      {/* Authentic Engine v3.0 StreetNoodleCartProp on right (`pos={[1.28, 0, -1.42]}`) + older vendor NPC */}
      <StreetNoodleCartProp pos={[1.28, 0, -1.42]} rotY={-0.30} time={time} />
      <ProceduralNPC
        pos={[1.42, 0, -2.06]}
        rotY={-0.25}
        seed={4260}
        mode="stand"
        poseOverride={POSES.standElbowsOut}
        isBlank={false}
        time={time}
      />

      {/* Open-Underneath 4-Legged Folding Diner Table at [-0.68, 0, -0.68], w=0.86, d=0.66 (back edge -1.01 -> An at z=-1.13, 12cm clear!) */}
      <group position={[-0.68, 0, -0.68]}>
        <Box size={[0.86, 0.04, 0.66]} pos={[0, 0.71, 0]} color="#7C5E46" />
        {([-0.37, 0.37] as const).map((lx) =>
          ([-0.27, 0.27] as const).map((lz, zIdx) => (
            <Cyl key={`ntleg-${lx}-${zIdx}`} r={0.022} h={0.70} pos={[lx, 0.35, lz]} color="#48505C" />
          ))
        )}
        {/* Low wooden stool behind table at zLocal = -0.48 (`world z = -1.16`) */}
        <group position={[0, 0, -0.48]}>
          <Cyl r={0.18} h={0.04} pos={[0, 0.44, 0]} color="#6E523E" />
          <Cyl r={0.02} h={0.44} pos={[-0.12, 0.22, -0.10]} color="#4D3A2C" />
          <Cyl r={0.02} h={0.44} pos={[0.12, 0.22, -0.10]} color="#4D3A2C" />
          <Cyl r={0.02} h={0.44} pos={[-0.12, 0.22, 0.10]} color="#4D3A2C" />
          <Cyl r={0.02} h={0.44} pos={[0.12, 0.22, 0.10]} color="#4D3A2C" />
        </group>
        {/* Empty opposite wooden stool pushed neatly under front side — emphasizing eating alone now */}
        <group position={[0, 0, 0.48]}>
          <Cyl r={0.17} h={0.04} pos={[0, 0.44, 0]} color="#6E523E" />
          <Cyl r={0.02} h={0.44} pos={[-0.11, 0.22, -0.10]} color="#4D3A2C" />
          <Cyl r={0.02} h={0.44} pos={[0.11, 0.22, -0.10]} color="#4D3A2C" />
          <Cyl r={0.02} h={0.44} pos={[-0.11, 0.22, 0.10]} color="#4D3A2C" />
          <Cyl r={0.02} h={0.44} pos={[0.11, 0.22, 0.10]} color="#4D3A2C" />
        </group>
        {/* Steaming ceramic noodle bowl, chopstick tube & tissue box on diner table */}
        <Cyl r={0.11} r2={0.07} h={0.075} pos={[0, 0.768, -0.08]} color="#EFE9DC" />
        <Cyl r={0.095} r2={0.095} h={0.015} pos={[0, 0.796, -0.08]} color="#D6A266" />
        {[0, 1, 2].map((sIdx) => {
          const p = (time * 0.42 + sIdx * 0.33) % 1;
          return (
            <mesh
              key={`bsteam-${sIdx}`}
              position={[Math.sin(p * 5 + sIdx) * 0.04, 0.84 + p * 0.34, -0.08]}
              layers={LAYER_FX}
            >
              <sphereGeometry args={[0.026 + p * 0.036, 8, 8]} />
              <meshBasicMaterial color="#FFFDF6" transparent opacity={(1 - p) * 0.32} depthWrite={false} />
            </mesh>
          );
        })}
        <Cyl r={0.042} h={0.13} pos={[0.26, 0.795, 0.10]} color="#5C4838" />
        <Box size={[0.16, 0.07, 0.11]} pos={[-0.26, 0.765, 0.12]} color="#9FB4C8" />
      </group>

      <StreetLampProp pos={[-2.65, 0, -1.65]} height={4.3} lit={true} />
      <VintageBicycleProp pos={[-2.15, 0, -1.42]} rotY={0.34} frameColor="#5E7488" />
      <ProceduralNPC lane={[[-14, 0, -3.2], [14, 0, -3.2]]} speed={0.74} seed={4261} isBlank={true} time={time} />
      <AtmosphericParticles3D variant="autumn-leaves" count={24} span={[9.2, 4.0, 6.4]} center={[0, 2.0, -1.5]} time={time} seed={4220} />
    </group>
  );
};

/** Shot 21 — Surreal Mindscape #6: Twilight `<CommuterTrainCar3D>` Gliding Across Starlit Mirror Sea Amid Drifting Memory Petals */
export const SurrealTwilightTrainAcrossMirrorSeaSet: React.FC<{
  time: number;
  u: number;
  trainX: number;
}> = ({ time, trainX }) => {
  return (
    <group>
      <mesh position={[0, 9.5, -21]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#585272" />
      </mesh>
      {/* Warm rose-gold sunset band along low horizon */}
      <mesh position={[0, 2.8, -19.8]} layers={LAYER_FX}>
        <planeGeometry args={[56, 6.8]} />
        <meshBasicMaterial color="#D89E82" transparent opacity={0.30} />
      </mesh>
      <mesh position={[-3.8, 6.6, -18.5]} layers={LAYER_FX}>
        <circleGeometry args={[0.78, 26]} />
        <meshBasicMaterial color="#FFF3DC" />
      </mesh>

      <SurrealMirrorWaterFloor
        time={time}
        color="#3D4C66"
        rippleCenters={[
          [-2.2, -1.2],
          [0.4, -0.9],
          [2.4, -1.3],
        ]}
        paperBoats={[
          { pos: [-1.45, 0, 0.35], rotY: 0.22, glow: "#FFE4AC" },
          { pos: [1.65, 0, 0.52], rotY: -0.34, glow: "#F4C6C2" },
        ]}
      />

      {/* Shallow submerged wooden railway sleepers & steel rails just kissing the mirror water surface (`z = -2.35`) */}
      <group position={[0, 0.015, -2.35]}>
        <Box size={[28.0, 0.04, 0.06]} pos={[0, 0.03, -0.68]} color="#8C98A8" />
        <Box size={[28.0, 0.04, 0.06]} pos={[0, 0.03, 0.68]} color="#8C98A8" />
        {Array.from({ length: 32 }).map((_, sIdx) => (
          <Box
            key={`sleeper-${sIdx}`}
            size={[0.24, 0.03, 1.82]}
            pos={[-12.4 + sIdx * 0.80, 0.005, 0]}
            color="#5C4A3C"
          />
        ))}
      </group>

      {/* Submerged vintage railway signal posts & warm platform lanterns rising from the shallow mirror sea */}
      {[-4.2, 4.2].map((lx, lIdx) => (
        <group key={`sig-${lIdx}`} position={[lx, 0, -0.82]}>
          <Cyl r={0.045} h={2.85} pos={[0, 1.42, 0]} color="#424C5C" />
          <Box size={[0.32, 0.08, 0.14]} pos={[0, 2.74, 0]} color="#424C5C" />
          <mesh position={[0, 2.58, 0]} layers={LAYER_FX}>
            <sphereGeometry args={[0.085, 12, 10]} />
            <meshBasicMaterial color="#FFE2A2" />
          </mesh>
          <mesh position={[0, 2.58, 0]} layers={LAYER_FX}>
            <sphereGeometry args={[0.28, 12, 10]} />
            <meshBasicMaterial color="#FFD088" transparent opacity={0.22} depthWrite={false} />
          </mesh>
        </group>
      ))}

      {/* Engine v3.0 Pierced-Window Commuter Train Car gliding across the mirror sea + solitary silhouettes inside */}
      <group position={[trainX, 0.02, -2.35]}>
        <CommuterTrainCar3D pos={[0, 0, 0]} bodyColor="#5A718A" stripeColor="#DCA862" doorOpen={0} />
        <ProceduralNPC pos={[-2.45, 0.64, -0.62]} rotY={0.12} seed={4264} mode="sit" isBlank={false} time={time} />
        <ProceduralNPC pos={[2.35, 0.64, -0.62]} rotY={-0.14} seed={4265} mode="sit" isBlank={false} time={time} />
      </group>

      <AtmosphericParticles3D
        variant="memory-petals"
        count={40}
        span={[11.2, 4.4, 8.0]}
        center={[0, 2.1, -1.4]}
        time={time}
        seed={4221}
      />
    </group>
  );
};

/** Shot 22 — Autumn Sunset Park Wooden Footbridge: Hugging the Memory Box & Letting Go Without Blame */
export const AutumnSunsetParkFootbridgeLettingGoSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      <mesh position={[0, 9.5, -21]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#C89E7E" />
      </mesh>
      <mesh position={[-3.4, 5.4, -18.8]} layers={LAYER_FX}>
        <circleGeometry args={[1.15, 28]} />
        <meshBasicMaterial color="#FFF0CA" transparent opacity={0.85} />
      </mesh>

      {/* Distant soft skyline + lush painterly autumn ginkgo & maple grove on both riverbanks */}
      <UrbanApartmentFacade pos={[-6.4, 3.6, -15.2]} width={9.6} height={7.2} seed={4222} isNight={false} floors={4} cols={4} />
      <UrbanApartmentFacade pos={[6.6, 3.6, -15.8]} width={10.0} height={7.2} seed={4223} isNight={false} floors={4} cols={5} />
      <PainterlyTree pos={[-4.6, 0, -4.6]} seed={4232} mood="autumn" scale={1.24} time={time} />
      <PainterlyTree pos={[-2.1, 0, -6.8]} seed={4233} mood="autumn" scale={1.12} time={time} />
      <PainterlyTree pos={[2.6, 0, -6.4]} seed={4234} mood="autumn" scale={1.18} time={time} />
      <PainterlyTree pos={[5.1, 0, -4.2]} seed={4235} mood="autumn" scale={1.22} time={time} />

      {/* Shimmering autumn canal water below (`y = -0.46`) + grassy stone embankment walls */}
      <Box size={[22.0, 0.16, 14.0]} pos={[0, -0.54, -4.5]} color="#5C748C" />
      {Array.from({ length: 8 }).map((_, wIdx) => (
        <mesh
          key={`shimmer-${wIdx}`}
          position={[-3.2 + wIdx * 0.95 + Math.sin(time * 1.4 + wIdx) * 0.12, -0.45, -2.4 - (wIdx % 3) * 1.4]}
          rotation={[-Math.PI / 2, 0, 0]}
          layers={LAYER_FX}
        >
          <planeGeometry args={[0.68, 0.08]} />
          <meshBasicMaterial color="#FFE2A8" transparent opacity={0.44} />
        </mesh>
      ))}
      <Box size={[7.2, 0.56, 12.0]} pos={[-7.2, -0.24, -3.5]} color="#7D8672" />
      <Box size={[7.2, 0.56, 12.0]} pos={[7.2, -0.24, -3.5]} color="#7D8672" />

      {/* TIMBER PARK FOOTBRIDGE spanning left-to-right across `x in [-4.8, +4.8], z in [-1.65, +0.45]`, deck surface at `y = 0` */}
      <group position={[0, 0, -0.60]}>
        <Box size={[9.8, 0.14, 2.12]} pos={[0, -0.07, 0]} color="#725844" />
        {Array.from({ length: 24 }).map((_, pIdx) => (
          <Box
            key={`bdeck-${pIdx}`}
            size={[0.36, 0.035, 2.06]}
            pos={[-4.5 + pIdx * 0.39, 0.005, 0]}
            color={pIdx % 2 === 0 ? "#846750" : "#7A5E48"}
          />
        ))}
        {/* Timber bridge support pilings into the canal */}
        {[-3.2, -1.1, 1.1, 3.2].map((px, pIdx) => (
          <group key={`bpile-${pIdx}`}>
            <Cyl r={0.09} h={0.72} pos={[px, -0.36, -0.88]} color="#544030" />
            <Cyl r={0.09} h={0.72} pos={[px, -0.36, 0.88]} color="#544030" />
          </group>
        ))}
        {/* Back wooden balustrade (`zLocal = -0.98`, height `0.96m`) + low front curb rail so camera view is 100% unobstructed */}
        <Box size={[9.8, 0.065, 0.08]} pos={[0, 0.96, -0.98]} color="#624B3A" />
        <Box size={[9.8, 0.05, 0.06]} pos={[0, 0.52, -0.98]} color="#6E5442" />
        {Array.from({ length: 13 }).map((_, rIdx) => (
          <Box key={`bpost-${rIdx}`} size={[0.08, 1.02, 0.08]} pos={[-4.5 + rIdx * 0.75, 0.50, -0.98]} color="#5A4434" />
        ))}
        <Box size={[9.8, 0.08, 0.10]} pos={[0, 0.04, 0.98]} color="#624B3A" />
      </group>

      <ParkBenchProp pos={[-3.35, 0, -2.55]} rotY={0.22} seed={4222} />
      <VintageBicycleProp pos={[3.15, 0, -1.28]} rotY={-0.42} frameColor="#6B8274" hasFrontBasket={true} />
      <StreetLampProp pos={[3.75, 0, -2.35]} height={4.2} lit={true} />
      {/* Fallen golden ginkgo & maple leaf patches resting across the timber bridge planks + stone approach bollards */}
      {Array.from({ length: 14 }).map((_, lIdx) => (
        <mesh
          key={`fleaf-${lIdx}`}
          position={[-3.1 + lIdx * 0.48, 0.026, -1.15 + ((lIdx * 7) % 5) * 0.28]}
          rotation={[-Math.PI / 2, 0, lIdx * 0.7]}
          layers={LAYER_FX}
        >
          <planeGeometry args={[0.075, 0.052]} />
          <meshBasicMaterial color={lIdx % 2 === 0 ? "#D89448" : "#C46E3C"} transparent opacity={0.82} />
        </mesh>
      ))}
      {([-4.65, 4.65] as const).map((bx, bIdx) => (
        <group key={`bollard-${bIdx}`} position={[bx, 0, -0.60]}>
          <Box size={[0.24, 0.68, 0.24]} pos={[0, 0.34, -0.96]} color="#8C847A" />
          <Box size={[0.28, 0.08, 0.28]} pos={[0, 0.70, -0.96]} color="#9E958A" />
        </group>
      ))}
      <ProceduralNPC lane={[[-14, 0, -4.6], [14, 0, -4.6]]} speed={0.68} seed={4266} isBlank={true} time={time} />
      <AtmosphericParticles3D variant="autumn-leaves" count={32} span={[9.6, 4.2, 6.8]} center={[0, 1.9, -1.4]} time={time} seed={4222} />
    </group>
  );
};

/** Shot 23 — Macro Golden-Hour Window Alcove: Watery `shine` Eyes & Choosing Presence While Someone Is Still Here */
export const MacroGoldenWindowPresenceAwakeningSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const curtainSway = Math.sin(time * 1.4) * 0.035;
  return (
    <group>
      <Box size={[9.4, 0.20, 6.8]} pos={[0, -0.10, -0.6]} color="#866E5A" />
      <Box size={[9.4, 3.8, 0.22]} pos={[0, 1.9, -2.35]} color="#B6A694" />
      <Box size={[0.22, 3.8, 6.8]} pos={[-3.85, 1.9, -0.6]} color="#A29484" />
      <Box size={[0.22, 3.8, 6.8]} pos={[3.85, 1.9, -0.6]} color="#A29484" />
      <RoomTrim w={7.7} d={6.4} h={3.65} backZ={-2.35} leftX={-3.85} color="#685444" />

      {/* Golden-hour window behind left shoulder (`pos={[-0.96, 1.78, -2.18]}`) + gently breathing linen curtain */}
      <DetailedCityWindow
        pos={[-0.96, 1.78, -2.18]}
        w={2.35}
        h={1.92}
        skyColor="#E0B284"
        curtainColor="#C6B49E"
        isNight={false}
        sunMoonX={-0.42}
        sunMoonY={0.38}
      />
      <group position={[0.36, 1.72, -1.96]} rotation={[0, 0, curtainSway]}>
        <Box size={[0.26, 2.42, 0.06]} pos={[0, 0, 0]} color="#DFD4C2" />
      </group>

      {/* Low wooden window console behind/beside An (`z = -1.98`) with a fresh steaming tea mug & open handwritten journal */}
      <group position={[1.18, 0, -1.92]}>
        <Box size={[1.28, 0.74, 0.44]} pos={[0, 0.37, 0]} color="#6E5642" />
        <DrinkMugProp pos={[-0.28, 0.74, 0.04]} seed={4223} steam={true} time={time} />
        <Box size={[0.34, 0.025, 0.24]} pos={[0.22, 0.755, 0.02]} rot={[0, -0.14, 0]} color="#F4EFE4" />
        <Cyl r={0.007} h={0.16} pos={[0.36, 0.77, 0.04]} rot={[0.2, 0.4, Math.PI / 2]} color="#544234" />
      </group>
      <StuffedBookshelf pos={[2.45, 0, -1.85]} rotY={-0.24} w={1.04} h={1.96} />
      {/* Under-window slatted radiator + framed warm gouache landscape print + golden sunbeam floor patch */}
      <group position={[-0.96, 0, -2.14]}>
        <Box size={[1.48, 0.54, 0.14]} pos={[0, 0.30, 0]} color="#CFC6B8" />
        {Array.from({ length: 11 }).map((_, rIdx) => (
          <Box
            key={`mrad-${rIdx}`}
            size={[0.04, 0.44, 0.16]}
            pos={[-0.60 + rIdx * 0.12, 0.30, 0.01]}
            color="#BCB2A4"
          />
        ))}
      </group>
      <group position={[1.18, 1.94, -2.21]}>
        <Box size={[0.56, 0.70, 0.035]} pos={[0, 0, 0]} color="#624C3B" />
        <mesh position={[0, 0, 0.022]} layers={LAYER_FX}>
          <planeGeometry args={[0.46, 0.60]} />
          <meshBasicMaterial color="#E6D2B4" />
        </mesh>
        <mesh position={[0, -0.06, 0.026]} layers={LAYER_FX}>
          <circleGeometry args={[0.13, 18]} />
          <meshBasicMaterial color="#C88A5E" />
        </mesh>
      </group>
      <mesh position={[-0.36, 0.008, -0.78]} rotation={[-Math.PI / 2, 0, -0.24]} layers={LAYER_FX}>
        <planeGeometry args={[1.65, 2.35]} />
        <meshBasicMaterial color="#FFE2A4" transparent opacity={0.22} />
      </mesh>
      <pointLight position={[-0.85, 1.68, -0.65]} color="#FFD08E" intensity={2.4} distance={4.6} decay={1.8} />

      <AtmosphericParticles3D variant="fireflies" count={22} span={[3.8, 2.4, 2.8]} center={[-0.2, 1.4, -0.9]} time={time} seed={4223} />
    </group>
  );
};

/** Shot 24 — Sweeping Dusk Boulevard Crane Finale: Hundreds of Warm Dinner-Lit Windows & Walking Into an Honest Tomorrow */
export const CraneFinaleWarmEveningWindowsBoulevardSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      <mesh position={[0, 9.5, -21]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#556B8E" />
      </mesh>
      <mesh position={[0, 3.0, -19.8]} layers={LAYER_FX}>
        <planeGeometry args={[58, 6.4]} />
        <meshBasicMaterial color="#D8A67E" transparent opacity={0.28} />
      </mesh>

      {/* Panoramic neighborhood of warm glowing apartment dinner windows across both sides of the avenue */}
      <UrbanApartmentFacade pos={[-6.2, 4.0, -11.8]} width={10.4} height={8.0} seed={4224} isNight={true} floors={5} cols={4} />
      <UrbanApartmentFacade pos={[0.2, 4.2, -13.6]} width={9.6} height={8.4} seed={4225} isNight={true} floors={5} cols={4} />
      <UrbanApartmentFacade pos={[6.6, 4.0, -12.0]} width={10.4} height={8.0} seed={4226} isNight={true} floors={5} cols={5} />
      <OverheadWires y={5.3} spanX={17.5} zPositions={[-4.8, -8.4, -11.4]} sag={0.44} />

      {/* Lush dusk street trees lining the wide stone promenade */}
      <PainterlyTree pos={[-5.4, 0, -3.8]} seed={4236} mood="dusk" scale={1.20} time={time} />
      <PainterlyTree pos={[-1.8, 0, -6.2]} seed={4237} mood="dusk" scale={1.12} time={time} />
      <PainterlyTree pos={[2.4, 0, -5.8]} seed={4238} mood="dusk" scale={1.16} time={time} />
      <PainterlyTree pos={[5.8, 0, -3.6]} seed={4239} mood="dusk" scale={1.22} time={time} />

      {/* Wide stone boulevard sidewalk (`y = 0, z in [-2.2, +3.6]`) + roadway (`y = -0.14, z < -2.2`) */}
      <Box size={[22.0, 0.28, 6.0]} pos={[0, -0.14, 0.8]} color="#7D8694" />
      <Box size={[22.0, 0.22, 8.2]} pos={[0, -0.24, -6.2]} color="#566173" />
      <Box size={[22.0, 0.18, 0.26]} pos={[0, -0.05, -2.22]} color="#949EAE" />
      {Array.from({ length: 17 }).map((_, idx) => (
        <Box
          key={`bseam-${idx}`}
          size={[0.024, 0.01, 5.6]}
          pos={[-8.0 + idx * 1.0, 0.004, 0.8]}
          color="#565F6E"
          shadow={false}
        />
      ))}

      {/* Warm corner bookshop / cafe timber awning & glowing interior window on left (`x = -3.45, z = 1.15`) */}
      <group position={[-3.65, 0, -0.45]}>
        <Box size={[2.36, 2.86, 0.92]} pos={[0, 1.43, -0.48]} color="#7D6B5D" />
        <mesh position={[0.18, 1.36, 0.005]} layers={LAYER_FX}>
          <planeGeometry args={[1.64, 1.38]} />
          <meshBasicMaterial color="#FFE3A8" transparent opacity={0.82} />
        </mesh>
        <Box size={[2.46, 0.10, 0.72]} pos={[0, 2.34, 0.24]} rot={[0.18, 0, 0]} color="#8E5648" />
        <pointLight position={[0.2, 1.5, 0.65]} color="#F8CA82" intensity={2.4} distance={5.2} decay={1.8} />
      </group>

      <StreetLampProp pos={[-1.45, 0, -1.85]} height={4.4} lit={true} />
      <StreetLampProp pos={[3.35, 0, -1.85]} rotY={Math.PI} height={4.4} lit={true} />
      <ParkBenchProp pos={[2.35, 0, -1.42]} rotY={-0.12} seed={4224} />
      <VintageBicycleProp pos={[-2.12, 0, -0.68]} rotY={0.38} frameColor="#5A7288" hasFrontBasket={true} />

      {/* Crosswalk zebra bars across the dusk avenue + neighborhood mailbox post + passing evening traffic light ribbons */}
      {Array.from({ length: 7 }).map((_, zIdx) => (
        <Box
          key={`zebra-${zIdx}`}
          size={[1.46, 0.012, 0.34]}
          pos={[4.85, -0.125, -2.75 - zIdx * 0.68]}
          color="#CFD6E0"
          shadow={false}
        />
      ))}
      <group position={[0.92, 0, -1.82]}>
        <Cyl r={0.045} h={0.96} pos={[0, 0.48, 0]} color="#3F4B5C" />
        <Box size={[0.34, 0.44, 0.28]} pos={[0, 1.04, 0]} color="#526C86" />
        <Box size={[0.24, 0.04, 0.02]} pos={[0, 1.14, 0.145]} color="#2C3542" />
      </group>
      {[-3.6, 2.8].map((cx, cIdx) => {
        const dx = ((cx + time * (cIdx === 0 ? 3.1 : -2.6) + 14) % 28) - 14;
        return (
          <mesh key={`fcar-${cIdx}`} position={[dx, 0.34, -5.4 - cIdx * 1.2]} layers={LAYER_FX}>
            <planeGeometry args={[1.6, 0.12]} />
            <meshBasicMaterial color={cIdx === 0 ? "#FFE4AA" : "#F08A76"} transparent opacity={0.46} />
          </mesh>
        );
      })}

      {/* Background dusk pedestrians & couples walking home together along >= 28m lanes */}
      <ProceduralNPC lane={[[-15, 0, -3.4], [15, 0, -3.4]]} speed={0.74} seed={4271} isBlank={false} time={time} />
      <ProceduralNPC lane={[[-14.4, 0, -3.7], [15.6, 0, -3.7]]} speed={0.74} seed={4272} isBlank={false} time={time} />
      <ProceduralNPC lane={[[15, 0, -4.6], [-15, 0, -4.6]]} speed={0.70} seed={4273} isBlank={true} time={time} />
      <ProceduralNPC lane={[[-15, 0, 1.95], [15, 0, 1.95]]} speed={0.68} seed={4274} isBlank={true} time={time} />

      <AtmosphericParticles3D variant="fireflies" count={30} span={[11.5, 4.2, 7.6]} center={[0, 1.9, -1.6]} time={time} seed={4224} />
    </group>
  );
};
