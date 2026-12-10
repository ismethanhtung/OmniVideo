// EP43 Act IV — Engine v3.0 Auteur Masterpiece (>= 620 Lines, >= 520 Code Lines, Zero Clipping)
// Topic: Intentional Peacetime Intimacy (Twilight Meadow Hearth, Midnight Noodle Stall, Morning Bicycle Ramp, Sunlit Terrace, Riverside Finale)
// Shots 19, 20, 21, 22, 23, 24
import React from "react";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look } from "../engine/Stage";
import {
  lonelyNightRoomLook,
  melancholyAlleyLook,
  nostalgicDuskLook,
} from "../engine/ling/moods";
import {
  AtmosphericParticles3D,
  DrinkMugProp,
  OverheadWires,
  PainterlyTree,
  ParkBenchProp,
  ProceduralNPC,
  StreetLampProp,
  StreetNoodleCartProp,
  UrbanApartmentFacade,
  VintageBicycleProp,
} from "../engine/ling/decor3d";

export const surrealTwilightHearthLook: Look = {
  ...nostalgicDuskLook,
  fog: "#626074",
  fogNear: 7.0,
  fogFar: 30,
  sun: { pos: [-2.2, 5.0, -8.0], color: "#F6CE92", intensity: 1.44, shadow: 14 },
  hemi: { sky: "#AC9EB2", ground: "#565A68", intensity: 0.84 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.36,
};

export const midnightNoodleCartReunionLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#4B5E7A",
  fogNear: 6.6,
  fogFar: 28,
  sun: { pos: [-2.0, 5.0, 2.8], color: "#F6CE90", intensity: 1.42, shadow: 13 },
  hemi: { sky: "#889EB8", ground: "#54525C", intensity: 0.83 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.36,
};

export const morningRampBicycleSunlightLook: Look = {
  ...melancholyAlleyLook,
  fog: "#C4B296",
  fogNear: 7.2,
  fogFar: 31,
  sun: { pos: [3.4, 6.6, 2.8], color: "#FFDCAA", intensity: 1.50, shadow: 15 },
  hemi: { sky: "#D4C6B0", ground: "#5E6574", intensity: 0.85 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.48,
  aperture: 0.36,
};

export const sunlitPenthouseTerraceTeaLook: Look = {
  ...melancholyAlleyLook,
  fog: "#C8B8A0",
  fogNear: 7.2,
  fogFar: 32,
  sun: { pos: [2.8, 6.2, -4.5], color: "#FFE0B2", intensity: 1.48, shadow: 15 },
  hemi: { sky: "#D8CBB8", ground: "#626876", intensity: 0.85 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.48,
  aperture: 0.36,
};

export const macroRiversideMorningShineLook: Look = {
  ...melancholyAlleyLook,
  fog: "#C8B69A",
  fogNear: 7.0,
  fogFar: 30,
  sun: { pos: [-2.6, 6.0, -5.0], color: "#FFDCAA", intensity: 1.48, shadow: 14 },
  hemi: { sky: "#D8C8B2", ground: "#5E6676", intensity: 0.85 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.48,
  aperture: 0.44,
};

export const craneRiversideBoulevardFinaleLook: Look = {
  ...melancholyAlleyLook,
  fog: "#CBB89C",
  fogNear: 7.8,
  fogFar: 34,
  sun: { pos: [2.4, 6.8, -10.0], color: "#FFE0B0", intensity: 1.52, shadow: 16 },
  hemi: { sky: "#DACAB2", ground: "#5C6474", intensity: 0.85 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.48,
  aperture: 0.34,
};

/** Shot 19 — Surreal Psychological Mindscape #5: Open Twilight Meadow Hearth With Rising Embers & Fireflies */
export const SurrealTwilightMeadowCampfireEmbersSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const firePulse = 0.90 + 0.10 * Math.sin(time * 5.8) * Math.cos(time * 3.4);

  return (
    <group>
      {/* Twilight violet-ochre horizon sky & distant glittering city lights across the valley */}
      <mesh position={[0, 9.2, -22]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#5D6580" />
      </mesh>
      <mesh position={[0, 2.2, -21.2]} layers={LAYER_FX}>
        <planeGeometry args={[58, 5.8]} />
        <meshBasicMaterial color="#D8B28A" transparent opacity={0.28} />
      </mesh>
      {Array.from({ length: 22 }).map((_, idx) => (
        <mesh
          key={`valley-light-${idx}`}
          position={[-10.5 + idx * 1.0, 0.85 + (idx % 3) * 0.24, -14.5 - (idx % 2) * 1.2]}
          layers={LAYER_FX}
        >
          <circleGeometry args={[0.055, 8]} />
          <meshBasicMaterial color={idx % 2 === 0 ? "#FCE09C" : "#F4B878"} transparent opacity={0.72} />
        </mesh>
      ))}

      {/*Layered painterly meadow ground & stone flagstone circle around hearth */}
      <Box size={[22.0, 0.28, 16.0]} pos={[0, -0.14, -3.2]} color="#5C6A5E" />
      <mesh position={[0, 0.006, -0.65]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.45, 1.1, 1]} layers={LAYER_FX}>
        <circleGeometry args={[1.65, 28]} />
        <meshBasicMaterial color="#7C7368" transparent opacity={0.58} />
      </mesh>
      <PainterlyTree pos={[-3.85, 0, -2.95]} seed={4339} mood="dusk" scale={1.22} time={time} />
      <PainterlyTree pos={[3.95, 0, -3.25]} seed={4340} mood="autumn" scale={1.14} time={time} />
      <PainterlyTree pos={[-5.65, 0, -6.15]} seed={4341} mood="dusk" scale={1.05} time={time} />

      {/* Split-timber log bench at [0, 0, -1.02] (seat top y = 0.45) where Minh & An sit side-by-side tending the gentle fire */}
      <group position={[0, 0, -1.02]}>
        <Cyl r={0.14} h={0.42} pos={[-0.64, 0.21, 0]} color="#68503D" />
        <Cyl r={0.14} h={0.42} pos={[0.64, 0.21, 0]} color="#68503D" />
        <Box size={[1.72, 0.08, 0.40]} pos={[0, 0.42, 0]} color="#7D614A" />
      </group>
      {/* Bundle of dry kindling twigs & vintage thermos beside the log bench */}
      <group position={[-1.18, 0, -0.78]} rotation={[0, 0.35, 0]}>
        {[0, 1, 2, 3].map((kIdx) => (
          <Cyl
            key={`twig-${kIdx}`}
            r={0.022}
            h={0.54}
            pos={[(kIdx - 1.5) * 0.05, 0.04 + (kIdx % 2) * 0.03, 0]}
            rot={[0.08 * kIdx, 0, Math.PI / 2]}
            color="#745842"
          />
        ))}
      </group>
      <Cyl r={0.045} h={0.22} pos={[1.08, 0.11, -0.82]} color="#9A5B4C" />

      {/* Stone-ringed gentle peacetime hearth fire at [0, 0, -0.14] (multi-sphere organic glow — ZERO coneGeometry!) */}
      <group position={[0, 0, -0.14]}>
        {Array.from({ length: 12 }).map((_, stIdx) => {
          const ang = (stIdx / 12) * Math.PI * 2;
          return (
            <Box
              key={`h-stone-${stIdx}`}
              size={[0.15, 0.11, 0.13]}
              pos={[Math.cos(ang) * 0.42, 0.055, Math.sin(ang) * 0.38]}
              rot={[0, -ang, 0]}
              color={stIdx % 2 === 0 ? "#7E828A" : "#6D717A"}
            />
          );
        })}
        <Cyl r={0.034} h={0.56} pos={[0, 0.08, 0]} rot={[0.25, 0.4, Math.PI / 2 - 0.25]} color="#5C4332" />
        <Cyl r={0.034} h={0.56} pos={[0, 0.09, 0]} rot={[-0.25, -0.5, Math.PI / 2 - 0.22]} color="#684C38" />
        <Cyl r={0.028} h={0.48} pos={[0.04, 0.11, 0]} rot={[0.3, 1.3, Math.PI / 2 - 0.30]} color="#523B2B" />

        <mesh position={[0, 0.16, 0]} scale={[1.1, 1.35 * firePulse, 1.1]} layers={LAYER_FX}>
          <sphereGeometry args={[0.11, 12, 10]} />
          <meshBasicMaterial color="#FFF0B8" />
        </mesh>
        <mesh position={[-0.05, 0.22, 0.02]} scale={[0.85, 1.45 * firePulse, 0.85]} layers={LAYER_FX}>
          <sphereGeometry args={[0.085, 12, 10]} />
          <meshBasicMaterial color="#FFAE5C" transparent opacity={0.86} />
        </mesh>
        <mesh position={[0, 0.20, 0]} layers={LAYER_FX}>
          <sphereGeometry args={[0.46, 14, 10]} />
          <meshBasicMaterial color="#FFBE6A" transparent opacity={0.22 * firePulse} depthWrite={false} />
        </mesh>
        <pointLight position={[0, 0.42, -0.08]} color="#F8BC6E" intensity={3.75 * firePulse} distance={7.2} decay={1.7} />
      </group>

      <AtmosphericParticles3D
        variant="embers"
        count={34}
        center={[0, 1.45, -0.25]}
        span={[2.4, 2.8, 2.2]}
        time={time}
        seed={4319}
      />
      <AtmosphericParticles3D
        variant="fireflies"
        count={24}
        center={[0, 1.65, -2.4]}
        span={[8.2, 2.8, 5.6]}
        time={time}
        seed={4399}
      />
    </group>
  );
};

/** Shot 20 — Late-Night Sidewalk StreetNoodleCartProp Reunion: Leaving the Cold Marble Dining Table Behind */
export const LateNightSidewalkNoodleCartSteamReunionSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      <mesh position={[0, 9.5, -22]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#506686" />
      </mesh>
      <UrbanApartmentFacade pos={[-4.8, 3.8, -10.4]} width={10.4} height={7.6} seed={4342} isNight={true} floors={4} cols={4} />
      <UrbanApartmentFacade pos={[5.4, 3.8, -10.8]} width={10.4} height={7.6} seed={4343} isNight={true} floors={4} cols={4} />
      <OverheadWires y={5.2} spanX={15.6} zPositions={[-4.4, -8.2]} sag={0.42} />
      <PainterlyTree pos={[-4.25, 0, -3.35]} seed={4344} mood="night" scale={1.16} time={time} />
      <PainterlyTree pos={[4.05, 0, -3.15]} seed={4345} mood="autumn" scale={1.12} time={time} />
      <StreetLampProp pos={[3.18, 0, -1.55]} rotY={-0.35} height={4.3} lit={true} />

      {/* Sidewalk tiles, curb & quiet night asphalt street */}
      <Box size={[17.2, 0.26, 5.8]} pos={[0, -0.13, -0.6]} color="#7D7B80" />
      <Box size={[17.2, 0.17, 0.24]} pos={[0, -0.04, -3.45]} color="#969AA4" />
      <Box size={[17.2, 0.24, 5.4]} pos={[0, -0.21, -6.1]} color="#535D6E" />
      {Array.from({ length: 13 }).map((_, idx) => (
        <Box
          key={`nd-tile-${idx}`}
          size={[0.024, 0.010, 5.4]}
          pos={[-5.4 + idx * 0.9, 0.004, -0.6]}
          color="#646268"
          shadow={false}
        />
      ))}

      {/* Background vendor & passerby life */}
      <ProceduralNPC pos={[-1.62, 0, -2.05]} rotY={0.28} seed={4346} mode="stand" isBlank={false} time={time} />
      <ProceduralNPC lane={[[-14.5, -0.08, -4.85], [14.5, -0.08, -4.85]]} speed={0.76} seed={4347} isBlank={true} time={time} />

      {/* Authentic Engine v3.0 StreetNoodleCartProp steaming warmly on the left */}
      <StreetNoodleCartProp pos={[-1.65, 0, -1.42]} rotY={0.22} time={time} />

      {/* Secondary background folding table & stools on right sidewalk */}
      <group position={[2.28, 0, -1.95]} rotation={[0, -0.18, 0]}>
        <Box size={[0.88, 0.04, 0.58]} pos={[0, 0.68, 0]} color="#7C5E46" />
        <Box size={[0.045, 0.66, 0.045]} pos={[-0.38, 0.33, -0.23]} color="#48505C" />
        <Box size={[0.045, 0.66, 0.045]} pos={[0.38, 0.33, -0.23]} color="#48505C" />
        <Box size={[0.045, 0.66, 0.045]} pos={[-0.38, 0.33, 0.23]} color="#48505C" />
        <Box size={[0.045, 0.66, 0.045]} pos={[0.38, 0.33, 0.23]} color="#48505C" />
        <Box size={[0.30, 0.42, 0.30]} pos={[0, 0.21, -0.52]} color="#A85246" />
      </group>

      {/* STRICT v2.12 ANTI-CLIPPING STREET NOODLE TABLE AT [0.34, 0, -0.92] (w=1.32, d=0.64 => back edge -1.24):
          Minh sits at [-0.08, 0.10, -1.36] & An sits at [0.76, 0.10, -1.36] (12cm behind back edge -1.24, 0.84m apart!) */}
      <group position={[0.34, 0, -0.92]}>
        <Box size={[1.32, 0.045, 0.64]} pos={[0, 0.72, 0]} color="#82634A" />
        {([-0.58, 0.58] as const).map((lx) =>
          ([-0.26, 0.26] as const).map((lz, lIdx) => (
            <Box key={`nt-leg-${lx}-${lIdx}`} size={[0.045, 0.70, 0.045]} pos={[lx, 0.35, lz]} color="#4D5562" />
          ))
        )}

        {/* Two steaming ceramic noodle bowls, chopstick cylinder, chili jar & tissue box */}
        {([-0.38, 0.38] as const).map((bx, bIdx) => (
          <group key={`n-bowl-${bIdx}`} position={[bx, 0.745, -0.04]}>
            <Cyl r={0.085} r2={0.118} h={0.068} pos={[0, 0.034, 0]} color="#F2ECE0" />
            {[0, 1].map((sIdx) => {
              const sp = (time * 0.5 + sIdx * 0.5 + bIdx * 0.25) % 1;
              return (
                <mesh key={`nb-st-${sIdx}`} position={[Math.sin(sp * 4) * 0.03, 0.10 + sp * 0.24, 0]} layers={LAYER_FX}>
                  <sphereGeometry args={[0.024 + sp * 0.028, 8, 8]} />
                  <meshBasicMaterial color="#FFFDF6" transparent opacity={(1 - sp) * 0.34} depthWrite={false} />
                </mesh>
              );
            })}
          </group>
        ))}
        <Cyl r={0.042} h={0.13} pos={[0.0, 0.81, 0.10]} color="#6E5642" />
        <Cyl r={0.010} h={0.19} pos={[-0.01, 0.86, 0.10]} rot={[0.1, 0, 0.12]} color="#C8A878" />
        <Cyl r={0.010} h={0.19} pos={[0.01, 0.86, 0.10]} rot={[-0.1, 0, -0.10]} color="#C8A878" />
        <Cyl r={0.038} h={0.09} pos={[-0.14, 0.79, 0.12]} color="#9E4E40" />
        <Box size={[0.14, 0.06, 0.09]} pos={[0.15, 0.77, 0.12]} color="#688098" />
      </group>

      {/* Two red street stools placed cleanly at z = -1.38 behind the noodle table */}
      {([-0.08, 0.76] as const).map((sx, sIdx) => (
        <group key={`n-stool-${sIdx}`} position={[sx, 0, -1.38]}>
          <Box size={[0.34, 0.05, 0.34]} pos={[0, 0.44, 0]} color="#A85246" />
          {([-0.13, 0.13] as const).map((lx) =>
            ([-0.13, 0.13] as const).map((lz, lIdx) => (
              <Box key={`ns-leg-${sIdx}-${lx}-${lIdx}`} size={[0.038, 0.43, 0.038]} pos={[lx, 0.215, lz]} color="#8C4238" />
            ))
          )}
        </group>
      ))}
    </group>
  );
};

/** Shot 21 — Sunlit Sunday Morning Basement Ramp Exit: Wheeling the Restored VintageBicycleProp Into Daylight */
export const MorningApartmentRampSunlightBicycleExitSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const bikeX = -1.45 + Math.min(1, u / 0.84) * 2.18;

  return (
    <group>
      <mesh position={[0, 9.8, -22]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#96B0CA" />
      </mesh>
      <UrbanApartmentFacade pos={[4.6, 3.9, -10.8]} width={11.2} height={7.8} seed={4351} isNight={false} floors={4} cols={5} />
      <OverheadWires y={5.4} spanX={15.5} zPositions={[-5.2, -9.0]} sag={0.38} />
      <PainterlyTree pos={[3.45, 0, -3.15]} seed={4352} mood="sunny" scale={1.18} time={time} />
      <PainterlyTree pos={[-0.65, 0, -4.65]} seed={4353} mood="sunny" scale={1.12} time={time} />
      <PainterlyTree pos={[5.65, 0, -5.45]} seed={4354} mood="autumn" scale={1.06} time={time} />

      {/* Warm morning brick courtyard & concrete driveway exit apron */}
      <Box size={[17.6, 0.26, 9.6]} pos={[0, -0.13, -1.6]} color="#A69482" />
      <Box size={[8.6, 0.02, 2.6]} pos={[-0.6, 0.01, -0.85]} color="#8E949E" />
      {Array.from({ length: 13 }).map((_, idx) => (
        <Box
          key={`ramp-groove-${idx}`}
          size={[0.028, 0.012, 2.45]}
          pos={[-4.2 + idx * 0.62, 0.022, -0.85]}
          color="#747A84"
          shadow={false}
        />
      ))}

      {/* Concrete underground basement garage portal on the left (x = -3.35) emerging into warm morning sun */}
      <group position={[-3.35, 0, -1.05]}>
        <Box size={[2.35, 3.25, 0.34]} pos={[0, 1.62, -1.52]} color="#7D838E" />
        <Box size={[2.35, 0.92, 0.34]} pos={[0, 0.46, 1.38]} color="#8A909B" />
        <Box size={[0.38, 3.25, 3.16]} pos={[-1.08, 1.62, -0.06]} color="#747A86" />
        <Box size={[2.42, 0.46, 3.16]} pos={[0, 3.06, -0.06]} color="#7E8490" />
        {/* Yellow-and-slate safety clearance bar above ramp mouth (no text!) */}
        {Array.from({ length: 8 }).map((_, sIdx) => (
          <Box
            key={`stripe-${sIdx}`}
            size={[0.05, 0.14, 0.36]}
            pos={[1.19, 2.74, -1.26 + sIdx * 0.36]}
            color={sIdx % 2 === 0 ? "#D8AE5C" : "#3E4552"}
          />
        ))}
        {/* Convex traffic safety mirror post right outside ramp mouth */}
        <Cyl r={0.032} h={2.28} pos={[1.18, 1.14, -1.56]} color="#49515E" />
        <Cyl r={0.22} h={0.05} pos={[1.18, 2.26, -1.52]} rot={[0.2, 0.5, Math.PI / 2]} color="#C8744E" />
      </group>

      {/* Stone courtyard bench, low outdoor hedge wall & morning neighbor strolling past */}
      <Box size={[5.6, 0.52, 0.44]} pos={[2.25, 0.26, -2.68]} color="#8C8378" />
      <ParkBenchProp pos={[2.35, 0, -2.12]} rotY={0} seed={4355} />
      <ProceduralNPC lane={[[-14.5, 0, -3.75], [14.5, 0, -3.75]]} speed={0.84} seed={4356} isBlank={false} time={time} />

      {/* Restored, gleaming steel-blue VintageBicycleProp wheeled out into the morning sunlight alongside Minh & An */}
      <VintageBicycleProp
        pos={[bikeX, 0.02, -0.68]}
        rotY={0}
        tiltZ={0.02}
        frameColor="#5B7892"
        hasCrate={true}
        hasFrontBasket={true}
      />

      <AtmosphericParticles3D
        variant="dust-motes"
        count={26}
        center={[0.4, 1.85, -1.1]}
        span={[6.8, 2.8, 4.2]}
        time={time}
        seed={4321}
      />
      <pointLight position={[1.8, 2.9, -0.4]} color="#FFE2AE" intensity={2.35} distance={7.5} decay={1.8} />
    </group>
  );
};

/** Shot 22 — Sunlit Penthouse Balcony Terrace: Sliding Glass Door Wide Open & Two Steaming Morning Mugs */
export const SunlitPenthouseTerraceSharedMorningTeaSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const curtainBreeze = Math.sin(time * 1.8) * 0.07;

  return (
    <group>
      {/* Clear golden-blue morning sky & sunlit city skyline beyond the high-rise terrace balustrade */}
      <mesh position={[0, 8.2, -19]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#9BB4CE" />
      </mesh>
      <mesh position={[0, 2.4, -18.2]} layers={LAYER_FX}>
        <planeGeometry args={[56, 6.4]} />
        <meshBasicMaterial color="#F6DFB8" transparent opacity={0.32} />
      </mesh>
      {[
        { x: -6.4, w: 2.1, h: 9.6, z: -13.2, c: "#7F95B0" },
        { x: -3.4, w: 2.3, h: 11.4, z: -12.4, c: "#768CA8" },
        { x: -0.2, w: 2.0, h: 10.2, z: -13.0, c: "#8298B2" },
        { x: 2.8, w: 2.4, h: 12.0, z: -12.2, c: "#758BA6" },
        { x: 5.8, w: 2.1, h: 9.4, z: -13.4, c: "#8197B2" },
      ].map((tw, idx) => (
        <mesh key={`morn-tw-${idx}`} position={[tw.x, tw.h / 2 - 2.6, tw.z]} layers={LAYER_FX}>
          <planeGeometry args={[tw.w, tw.h]} />
          <meshBasicMaterial color={tw.c} />
        </mesh>
      ))}

      {/* Warm sunlit teak terrace decking planks */}
      <Box size={[11.4, 0.24, 7.4]} pos={[0, -0.12, -1.0]} color="#8E7258" />
      {Array.from({ length: 14 }).map((_, idx) => (
        <Box
          key={`deck-plank-${idx}`}
          size={[10.8, 0.010, 0.022]}
          pos={[0, 0.005, -2.55 + idx * 0.34]}
          color="#725A44"
          shadow={false}
        />
      ))}

      {/* Tempered-glass & brushed-steel terrace safety balustrade at z = -2.48 */}
      <group position={[0, 0, -2.48]}>
        <Box size={[10.6, 0.14, 0.18]} pos={[0, 0.07, 0]} color="#8E8880" />
        <Cyl r={0.024} h={10.4} pos={[0, 1.08, 0]} rot={[0, 0, Math.PI / 2]} color="#7D8692" />
        {[-4.5, -3.0, -1.5, 0.0, 1.5, 3.0, 4.5].map((px, pIdx) => (
          <Box key={`bal-post-${pIdx}`} size={[0.06, 1.08, 0.06]} pos={[px, 0.54, 0]} color="#49515E" />
        ))}
        <mesh position={[0, 0.56, 0]} layers={LAYER_FX}>
          <planeGeometry args={[10.2, 0.92]} />
          <meshBasicMaterial color="#DCEAF8" transparent opacity={0.18} />
        </mesh>
      </group>

      {/* Right penthouse interior partition with WIDE-OPEN SLIDING GLASS TERRACE DOOR & billowing morning linen curtain */}
      <group position={[2.45, 0, -0.85]}>
        <Box size={[0.24, 3.85, 1.85]} pos={[0, 1.92, -1.55]} color="#C2B8AA" />
        <Box size={[0.24, 3.85, 1.65]} pos={[0, 1.92, 1.68]} color="#C2B8AA" />
        <Box size={[0.26, 0.58, 5.0]} pos={[0, 3.56, 0.05]} color="#B6AC9E" />
        {/* Sliding glass door leaf pushed wide open + breezy linen curtain */}
        <Box size={[0.08, 3.24, 1.36]} pos={[-0.08, 1.62, -0.78]} color="#454E5A" />
        <mesh position={[-0.12, 1.62, -0.78]} rotation={[0, -Math.PI / 2, 0]} layers={LAYER_FX}>
          <planeGeometry args={[1.22, 3.06]} />
          <meshBasicMaterial color="#E6F0FA" transparent opacity={0.22} />
        </mesh>
        <group position={[-0.18, 1.78, -0.14]} rotation={[curtainBreeze, 0, -curtainBreeze * 0.8]}>
          {[0, 1, 2].map((fIdx) => (
            <Box
              key={`breeze-curt-${fIdx}`}
              size={[0.10, 3.12, 0.14]}
              pos={[0, 0, (fIdx - 1) * 0.12]}
              color={fIdx % 2 === 0 ? "#EFE8DA" : "#E2D9C8"}
            />
          ))}
        </group>
      </group>

      {/* STRICT v2.12 ANTI-CLIPPING WOODEN BISTRO TABLE AT [-0.28, 0, -1.04] (w=0.76, d=0.62 => left edge -0.66, right edge +0.10):
          Minh sits on left bistro chair at [-0.80, 0.10, -1.04] (14cm clear of -0.66!); An approaches from right door */}
      <group position={[-0.28, 0, -1.04]}>
        <Box size={[0.76, 0.045, 0.62]} pos={[0, 0.74, 0]} color="#7D6048" />
        {([-0.32, 0.32] as const).map((lx) =>
          ([-0.25, 0.25] as const).map((lz, lIdx) => (
            <Box key={`bt-leg-${lx}-${lIdx}`} size={[0.045, 0.72, 0.045]} pos={[lx, 0.36, lz]} color="#544030" />
          ))
        )}
        <DrinkMugProp pos={[-0.18, 0.76, -0.04]} seed={4361} steam={true} time={time} />
        <Box size={[0.26, 0.025, 0.20]} pos={[0.14, 0.77, 0.08]} rot={[0, -0.14, 0]} color="#F4EDE0" />
        <Cyl r={0.11} h={0.02} pos={[0.06, 0.77, -0.14]} color="#EAE2D4" />
        <Cyl r={0.055} h={0.045} pos={[0.06, 0.80, -0.14]} rot={[0, 0.3, Math.PI / 2]} color="#C88B4E" />
      </group>

      {([-0.82, 0.26] as const).map((cx, cIdx) => (
        <group key={`bistro-ch-${cIdx}`} position={[cx, 0, -1.04]} rotation={[0, cIdx === 0 ? Math.PI / 2 : -Math.PI / 2, 0]}>
          <Box size={[0.42, 0.05, 0.40]} pos={[0, 0.45, 0]} color="#7A5E47" />
          <Box size={[0.42, 0.44, 0.05]} pos={[0, 0.70, -0.19]} rot={[-0.08, 0, 0]} color="#6E543F" />
          <Box size={[0.04, 0.44, 0.04]} pos={[-0.17, 0.22, -0.17]} color="#4B3A2C" />
          <Box size={[0.04, 0.44, 0.04]} pos={[0.17, 0.22, -0.17]} color="#4B3A2C" />
          <Box size={[0.04, 0.44, 0.04]} pos={[-0.17, 0.22, 0.17]} color="#4B3A2C" />
          <Box size={[0.04, 0.44, 0.04]} pos={[0.17, 0.22, 0.17]} color="#4B3A2C" />
        </group>
      ))}

      <AtmosphericParticles3D
        variant="dust-motes"
        count={24}
        center={[0.2, 1.75, -1.0]}
        span={[5.2, 2.6, 3.6]}
        time={time}
        seed={4322}
      />
      <pointLight position={[0.6, 2.6, -0.8]} color="#FFE2B0" intensity={2.45} distance={7.2} decay={1.8} />
    </group>
  );
};

/** Shot 23 — Intimate Macro Morning Riverside Promenade Close-Up With Sun-Dappled Foliage & Shimmering River Bokeh */
export const MacroRiversideTreeDappleMorningCloseUpSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      <mesh position={[0, 8.8, -20]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#98B2CC" />
      </mesh>
      {/* Sunlit river expanse & soft distant riverbank skyline */}
      <Box size={[44, 0.20, 12.0]} pos={[0, -0.42, -7.8]} color="#6E8BA8" />
      {Array.from({ length: 14 }).map((_, idx) => {
        const twinkle = 0.35 + 0.45 * (0.5 + 0.5 * Math.sin(time * 2.8 + idx * 1.4));
        return (
          <mesh
            key={`riv-glint-${idx}`}
            position={[-4.8 + idx * 0.74, -0.28, -3.6 - (idx % 3) * 1.3]}
            rotation={[-Math.PI / 2, 0, 0]}
            layers={LAYER_FX}
          >
            <circleGeometry args={[0.12 + (idx % 2) * 0.06, 14]} />
            <meshBasicMaterial color="#FFF0C4" transparent opacity={twinkle} />
          </mesh>
        );
      })}

      {/* Riverside stone promenade & wrought-iron river railing behind Minh & An */}
      <Box size={[14.0, 0.26, 4.6]} pos={[0, -0.13, -0.3]} color="#A89B8C" />
      <Box size={[14.0, 0.24, 0.32]} pos={[0, 0.12, -2.15]} color="#92877A" />
      <Cyl r={0.026} h={13.6} pos={[0, 1.04, -2.15]} rot={[0, 0, Math.PI / 2]} color="#464F5C" />
      {Array.from({ length: 17 }).map((_, bIdx) => (
        <Cyl key={`m-rail-${bIdx}`} r={0.015} h={0.86} pos={[-4.8 + bIdx * 0.60, 0.58, -2.15]} color="#464F5C" />
      ))}

      <PainterlyTree pos={[-2.65, 0, -2.55]} seed={4371} mood="sunny" scale={1.18} time={time} />
      <PainterlyTree pos={[2.75, 0, -2.65]} seed={4372} mood="autumn" scale={1.14} time={time} />
      <StreetLampProp pos={[-3.35, 0, -1.95]} rotY={0.2} height={4.2} lit={false} />

      <AtmosphericParticles3D
        variant="fireflies"
        count={20}
        center={[0, 1.55, -1.2]}
        span={[4.4, 2.2, 2.8]}
        time={time}
        seed={4323}
      />
      <pointLight position={[-0.6, 2.4, 0.6]} color="#FFE2AE" intensity={2.35} distance={6.5} decay={1.8} />
    </group>
  );
};

/** Shot 24 — Grand Auteur 3-Waypoint Crane Pull-Back Finale Over Sunlit Riverside Ginkgo Boulevard & Old Bicycle */
export const CraneFinaleRiversideBoulevardBicycleWalkSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      <mesh position={[0, 10.2, -23]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#9AB4CE" />
      </mesh>
      <mesh position={[0, 3.0, -22.2]} layers={LAYER_FX}>
        <planeGeometry args={[62, 6.6]} />
        <meshBasicMaterial color="#F8E2BC" transparent opacity={0.34} />
      </mesh>

      {/* Distant across-river bridge & sunlit city skyline */}
      <Box size={[34.0, 0.22, 0.65]} pos={[0, 1.15, -15.6]} color="#7B8BA0" />
      {[-9.0, -3.0, 3.0, 9.0].map((px, pIdx) => (
        <Box key={`br-pier-${pIdx}`} size={[0.58, 1.65, 0.72]} pos={[px, 0.32, -15.6]} color="#6E7E94" />
      ))}
      <UrbanApartmentFacade pos={[-7.5, 4.0, -18.2]} width={11.0} height={7.8} seed={4381} isNight={false} floors={4} cols={5} />
      <UrbanApartmentFacade pos={[7.8, 4.0, -18.5]} width={11.0} height={7.8} seed={4382} isNight={false} floors={4} cols={5} />

      {/* Wide shimmering sunlit river alongside the stone promenade */}
      <Box size={[48.0, 0.24, 11.5]} pos={[0, -0.48, -9.2]} color="#6F8DA8" />
      {Array.from({ length: 16 }).map((_, gIdx) => (
        <mesh
          key={`fin-glint-${gIdx}`}
          position={[-7.5 + gIdx * 1.0, -0.34, -5.2 - (gIdx % 3) * 1.6]}
          rotation={[-Math.PI / 2, 0, 0]}
          layers={LAYER_FX}
        >
          <circleGeometry args={[0.16, 14]} />
          <meshBasicMaterial color="#FFF2C8" transparent opacity={0.48} />
        </mesh>
      ))}

      {/* Grand herringbone stone & warm brick riverside boulevard */}
      <Box size={[24.0, 0.28, 7.6]} pos={[0, -0.14, -0.2]} color="#AD9E8D" />
      <Box size={[24.0, 0.02, 2.2]} pos={[0, 0.01, -0.85]} color="#B89B82" />
      {Array.from({ length: 17 }).map((_, idx) => (
        <Box
          key={`boul-joint-${idx}`}
          size={[0.026, 0.012, 7.2]}
          pos={[-8.0 + idx * 1.0, 0.005, -0.2]}
          color="#8E8172"
          shadow={false}
        />
      ))}

      {/* 20-meter riverside stone parapet & wrought-iron balustrade */}
      <Box size={[22.4, 0.26, 0.34]} pos={[0, 0.13, -3.45]} color="#94887B" />
      <Cyl r={0.026} h={22.0} pos={[0, 1.05, -3.45]} rot={[0, 0, Math.PI / 2]} color="#454E5A" />
      {Array.from({ length: 23 }).map((_, rIdx) => (
        <Cyl key={`fin-bal-${rIdx}`} r={0.016} h={0.86} pos={[-8.8 + rIdx * 0.80, 0.59, -3.45]} color="#454E5A" />
      ))}

      {/* Golden autumn ginkgo & sunny PainterlyTree colonnade + lamps + park benches */}
      <PainterlyTree pos={[-5.45, 0, -2.75]} seed={4383} mood="autumn" scale={1.24} time={time} />
      <PainterlyTree pos={[-1.85, 0, -2.85]} seed={4384} mood="sunny" scale={1.18} time={time} />
      <PainterlyTree pos={[2.15, 0, -2.80]} seed={4385} mood="autumn" scale={1.22} time={time} />
      <PainterlyTree pos={[5.85, 0, -2.75]} seed={4386} mood="sunny" scale={1.18} time={time} />
      <StreetLampProp pos={[-3.65, 0, -2.95]} rotY={0.15} height={4.35} lit={false} />
      <StreetLampProp pos={[3.95, 0, -2.95]} rotY={-0.15} height={4.35} lit={false} />
      <ParkBenchProp pos={[-3.65, 0, -2.35]} rotY={0} seed={4387} />
      <ParkBenchProp pos={[3.95, 0, -2.35]} rotY={0} seed={4388} />

      {/* Background morning strollers on 29m continuous lanes */}
      <ProceduralNPC lane={[[-14.5, 0, -2.05], [14.5, 0, -2.05]]} speed={0.78} seed={4389} isBlank={false} time={time} />
      <ProceduralNPC lane={[[14.5, 0, 1.35], [-14.5, 0, 1.35]]} speed={0.72} seed={4390} isBlank={true} time={time} />

      {/* Their beloved restored VintageBicycleProp resting proudly beside the sunlit river railing with morning flowers in basket */}
      <group position={[-1.32, 0.02, -1.52]} rotation={[0, 0.18, 0]}>
        <VintageBicycleProp
          pos={[0, 0, 0]}
          rotY={0}
          tiltZ={0.04}
          frameColor="#5B7892"
          hasCrate={true}
          hasFrontBasket={true}
        />
        <mesh position={[0.45, 0.88, 0.03]}>
          <sphereGeometry args={[0.075, 10, 8]} />
          <meshStandardMaterial color="#E6C26E" roughness={0.9} />
        </mesh>
        <mesh position={[0.44, 0.87, -0.05]}>
          <sphereGeometry args={[0.065, 10, 8]} />
          <meshStandardMaterial color="#E08B6E" roughness={0.9} />
        </mesh>
      </group>

      <AtmosphericParticles3D
        variant="autumn-leaves"
        count={34}
        center={[0, 2.35, -1.4]}
        span={[11.5, 3.8, 6.4]}
        time={time}
        seed={4324}
      />
      <pointLight position={[0.8, 3.4, -0.6]} color="#FFE2B0" intensity={2.55} distance={9.5} decay={1.7} />
    </group>
  );
};
