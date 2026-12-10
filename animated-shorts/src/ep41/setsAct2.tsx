// EP41 Act II — Engine v3.0 Surreal Psychological Mindscapes & Transit World-Building (>= 620 Lines)
// Topic: "Nghịch lý của ‘chiếc vỏ gai’" (Preemptive Rejection & Fearful-Avoidant Armor)
// Shots 07, 08, 10, 11 (Shots 09 & 12 are <PsychologyConceptPlate />)
import React from "react";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look } from "../engine/Stage";
import {
  chiaroscuroWallLook,
  lonelyNightRoomLook,
  mutedOfficeLook,
  nostalgicDuskLook,
} from "../engine/ling/moods";
import {
  AtmosphericParticles3D,
  PainterlyTree,
  ProceduralNPC,
  StreetLampProp,
  SurrealClockworkGears,
  SurrealFloatingFrames,
  SurrealMirrorWaterFloor,
  TransitHandStrap,
  UrbanApartmentFacade,
} from "../engine/ling/decor3d";

export const thornyIronRibcageLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#445872",
  fogNear: 7.0,
  fogFar: 29,
  sun: { pos: [-2.6, 5.2, 3.2], color: "#F6CE92", intensity: 1.42, shadow: 14 },
  hemi: { sky: "#8298B8", ground: "#4A566A", intensity: 0.83 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.36,
};

export const eveningCommuterCabinLook: Look = {
  ...mutedOfficeLook,
  fog: "#6A788C",
  fogNear: 7.0,
  fogFar: 28,
  sun: { pos: [1.8, 4.8, 3.0], color: "#F4D49E", intensity: 1.42, shadow: 12 },
  hemi: { sky: "#9EB0C6", ground: "#586272", intensity: 0.84 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.46,
  aperture: 0.38,
};

export const clockworkMemoryAbyssLook: Look = {
  ...nostalgicDuskLook,
  fog: "#585A74",
  fogNear: 7.2,
  fogFar: 30,
  sun: { pos: [-2.4, 5.4, 3.4], color: "#FFD298", intensity: 1.48, shadow: 14 },
  hemi: { sky: "#B4A4BE", ground: "#505A72", intensity: 0.83 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.36,
};

export const ironPierMirrorWaterLook: Look = {
  ...chiaroscuroWallLook,
  fog: "#465872",
  fogNear: 7.0,
  fogFar: 29,
  sun: { pos: [2.8, 4.8, 2.6], color: "#FFD094", intensity: 1.44, shadow: 14 },
  hemi: { sky: "#889CB8", ground: "#4A5466", intensity: 0.82 },
  ambient: 0.18,
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.36,
};

/**
 * SHOT 07 SET — SURREAL MINDSCAPE #1: Thorny Wrought-Iron Ribcage Sanctuary Floating on Mirror Water
 * Giant curved dark wrought-iron ribs & dynamic defensive spikes bristle outward around a circular stone plinth
 * whenever footsteps approach, guarding a pulsing golden glass hearth-lantern suspended at chest height.
 */
export const SurrealThornyIronRibcageMirrorSanctuarySet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const spikeBristle = 0.25 + 0.75 * Math.min(1, Math.max(0, (u - 0.15) / 0.55));
  const lanternPulse = 0.82 + 0.18 * Math.sin(time * 3.4);
  const ribAngles = [-2.55, -2.05, -1.55, -1.05, 1.05, 1.55, 2.05, 2.55, -0.52, 0.52];

  return (
    <group>
      {/* Wide 68x24 Twilight Slate-Indigo Gouache Mindscape Sky */}
      <mesh position={[0, 8.8, -22]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#4C6284" />
      </mesh>
      <mesh position={[0, 2.4, -21.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 7.2]} />
        <meshBasicMaterial color="#7C8FA8" transparent opacity={0.24} />
      </mesh>

      {/* Surreal Mirror-Water Abyss Floor + Rising Warm Embers */}
      <SurrealMirrorWaterFloor
        time={time}
        color="#3A4E66"
        rippleCenters={[
          [0, -0.25],
          [1.85, 0.55],
          [-2.10, -1.15],
        ]}
      />
      <AtmosphericParticles3D
        variant="embers"
        count={34}
        span={[8.8, 4.0, 7.6]}
        center={[0, 1.9, -0.8]}
        time={time}
        seed={4107}
      />

      {/* Stepped Circular Stone Sanctuary Plinth Rising From the Mirror Water */}
      <group position={[0, 0, -0.25]}>
        <Cyl r={2.08} h={0.07} pos={[0, 0.035, 0]} color="#687688" />
        <Cyl r={1.74} h={0.09} pos={[0, 0.09, 0]} color="#7A8698" />
        <Cyl r={1.42} h={0.08} pos={[0, 0.14, 0]} color="#8C96A6" />
        {Array.from({ length: 12 }).map((_, sIdx) => {
          const ang = (sIdx / 12) * Math.PI * 2;
          return (
            <Box
              key={`stone-seam-${sIdx}`}
              size={[0.025, 0.02, 1.36]}
              pos={[Math.sin(ang) * 0.68, 0.182, Math.cos(ang) * 0.68]}
              rot={[0, ang, 0]}
              color="#525E6E"
              shadow={false}
            />
          );
        })}

        {/* Monumental Curved Wrought-Iron Ribcage Pavilion & Bristling Defensive Thorns */}
        {ribAngles.map((ang, rIdx) => {
          const isFront = Math.abs(ang) < 0.75;
          const rad = isFront ? 1.36 : 1.30;
          return (
            <group key={`iron-rib-${rIdx}`} rotation={[0, ang, 0]}>
              {/* Lower vertical iron pillar */}
              <Box size={[0.075, 1.26, 0.095]} pos={[0, 0.78, rad]} color="#3A4352" />
              {/* Mid inward-curving iron rib segment */}
              <Box
                size={[0.068, 1.18, 0.085]}
                pos={[0, 1.88, rad - 0.24]}
                rot={[-0.42, 0, 0]}
                color="#434D5E"
              />
              {/* Upper crown rib segment arching toward the oculus ring */}
              {!isFront ? (
                <Box
                  size={[0.058, 0.96, 0.075]}
                  pos={[0, 2.68, rad - 0.76]}
                  rot={[-0.96, 0, 0]}
                  color="#4B5668"
                />
              ) : null}

              {/* Dynamic Articulated Iron Thorns Bristling Outward as `u` Advances! */}
              {[0.58, 1.08, 1.58, 2.06].map((ty, tIdx) => {
                const ext = 0.18 + spikeBristle * (0.24 + (tIdx % 2) * 0.08);
                const zBase = ty > 1.4 ? rad - 0.16 : rad + 0.02;
                return (
                  <group
                    key={`thorn-${rIdx}-${tIdx}`}
                    position={[0, ty, zBase]}
                    rotation={[-0.32 - spikeBristle * 0.26, 0, (tIdx % 2 === 0 ? 1 : -1) * 0.14]}
                  >
                    <Cyl r={0.024} r2={0.004} h={ext} pos={[0, 0, ext / 2]} rot={[Math.PI / 2, 0, 0]} color="#2F3744" />
                    <Box size={[0.09, 0.045, 0.045]} pos={[0, 0, 0.01]} color="#4B5566" />
                  </group>
                );
              })}
            </group>
          );
        })}

        {/* Upper Wrought-Iron Oculus Ring & Mid Hoop Band Binding the Ribcage */}
        <mesh position={[0, 1.32, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.31, 0.026, 8, 36, Math.PI * 1.56]} />
          <meshStandardMaterial color="#3E4858" roughness={0.75} />
        </mesh>
        <mesh position={[0, 2.94, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.48, 0.032, 8, 28]} />
          <meshStandardMaterial color="#465162" roughness={0.72} />
        </mesh>

        {/* Warm Pulsing Brass & Glass Heart-Lantern Hovering Safely Inside the Ribcage */}
        <group position={[0.18, 0.96 + Math.sin(time * 2.1) * 0.035, 0.24]}>
          <Cyl r={0.075} h={0.025} pos={[0, -0.09, 0]} color="#B89254" />
          <Cyl r={0.075} h={0.025} pos={[0, 0.09, 0]} color="#B89254" />
          {[0, 1.57, 3.14, 4.71].map((la, lIdx) => (
            <Cyl
              key={`lant-bar-${lIdx}`}
              r={0.006}
              h={0.18}
              pos={[Math.cos(la) * 0.062, 0, Math.sin(la) * 0.062]}
              color="#9E7C48"
            />
          ))}
          <mesh layers={LAYER_FX}>
            <sphereGeometry args={[0.052 * lanternPulse, 12, 10]} />
            <meshBasicMaterial color="#FFF4CC" />
          </mesh>
          <mesh layers={LAYER_FX}>
            <sphereGeometry args={[0.22 * lanternPulse, 14, 12]} />
            <meshBasicMaterial color="#FFD484" transparent opacity={0.26} depthWrite={false} />
          </mesh>
          <pointLight position={[0, 0, 0.08]} color="#FFC876" intensity={3.8 * lanternPulse} distance={5.6} decay={1.7} />
        </group>
      </group>

      {/* Stepping-Stone Causeway Blocks & Distant Ruined Iron Arch Silhouettes in the Mist */}
      {[
        [1.55, 0.42],
        [2.32, 0.78],
        [3.12, 1.12],
        [-2.45, -1.65],
        [-3.35, -2.35],
      ].map(([sx, sz], stIdx) => (
        <Box
          key={`step-stone-${stIdx}`}
          size={[0.56, 0.12, 0.44]}
          pos={[sx, 0.06, sz]}
          rot={[0, stIdx * 0.28, 0]}
          color="#6E7C8E"
        />
      ))}
      {[-4.6, 4.8].map((ax, aIdx) => (
        <group key={`dist-arch-${aIdx}`} position={[ax, 0, -6.8]} rotation={[0, aIdx === 0 ? 0.32 : -0.28, 0]}>
          <Box size={[0.24, 3.4, 0.24]} pos={[-0.95, 1.7, 0]} color="#4B5B72" />
          <Box size={[0.24, 3.4, 0.24]} pos={[0.95, 1.7, 0]} color="#4B5B72" />
          <Box size={[2.24, 0.26, 0.28]} pos={[0, 3.45, 0]} color="#53647C" />
        </group>
      ))}
    </group>
  );
};

/**
 * SHOT 08 SET — Evening Commuter Metro Train Cabin With Pierced Windows & Passing Twilight Cityscape
 * Detailed transit interior: ribbed floor, yellow door threshold strips, longitudinal blue transit benches,
 * stainless stanchions, 10 swaying `<TransitHandStrap>` grips, luggage racks, and moving buildings outside!
 */
export const EveningCommuterTrainWindowReflectionArmorSet: React.FC<{ time: number }> = ({ time }) => {
  const passShift = ((time * 2.6) % 22) - 11;
  const strapSway = Math.sin(time * 2.8) * 0.065;

  return (
    <group>
      {/* Twilight Sky & Passing Exterior City Blocks Visible THROUGH the Pierced Train Windows */}
      <mesh position={[0, 7.5, -19]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#4D6384" />
      </mesh>
      <UrbanApartmentFacade
        pos={[-6.5 - passShift * 0.45, 2.8, -8.8]}
        width={10.5}
        height={7.8}
        seed={4108}
        isNight={true}
        floors={4}
        cols={4}
      />
      <UrbanApartmentFacade
        pos={[6.5 - passShift * 0.45, 2.8, -9.2]}
        width={10.8}
        height={7.8}
        seed={4109}
        isNight={true}
        floors={4}
        cols={5}
      />
      {/* Passing Viaduct Catenary Poles & Warm Trackside Lamps Outside Window */}
      {[-8, -2, 4, 10].map((px, pIdx) => {
        const wx = ((px - time * 3.4 + 14) % 24) - 12;
        return (
          <group key={`cat-pole-${pIdx}`} position={[wx, 0, -4.2]}>
            <Box size={[0.16, 4.8, 0.16]} pos={[0, 2.0, 0]} color="#465468" />
            <mesh position={[0, 2.45, 0.14]} layers={LAYER_FX}>
              <sphereGeometry args={[0.09, 10, 8]} />
              <meshBasicMaterial color="#FFD68A" />
            </mesh>
          </group>
        );
      })}

      {/* Metro Carriage Floor, Ribbed Anti-Slip Strips, Cove Ceiling & Left Inter-Car Vestibule Bulkhead */}
      <Box size={[9.6, 0.20, 3.4]} pos={[0, -0.10, -0.1]} color="#747E8C" />
      {Array.from({ length: 14 }).map((_, fIdx) => (
        <Box
          key={`tr-rib-${fIdx}`}
          size={[0.03, 0.01, 3.1]}
          pos={[-4.2 + fIdx * 0.64, 0.004, -0.1]}
          color="#5C6572"
          shadow={false}
        />
      ))}
      <Box size={[1.36, 0.012, 0.14]} pos={[0, 0.006, -1.24]} color="#D8B05C" shadow={false} />
      <Box size={[9.6, 0.22, 3.4]} pos={[0, 2.74, -0.1]} color="#C8C4BA" />
      <mesh position={[0, 2.61, -0.15]} rotation={[Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <planeGeometry args={[8.6, 0.44]} />
        <meshBasicMaterial color="#FFF0CA" transparent opacity={0.86} />
      </mesh>
      <Box size={[0.18, 2.75, 3.4]} pos={[-4.65, 1.38, -0.1]} color="#9EA6B2" />
      <Box size={[0.08, 2.05, 0.96]} pos={[-4.54, 1.04, -0.1]} color="#627082" />

      {/* TRUE PIERCED FAR CARRIAGE WALL & SLIDING DOUBLE DOORS AT z = -1.42 */}
      <group position={[0, 0, -1.42]}>
        {/* Lower waist walls left & right of center sliding doors (x in [-0.72, 0.72]) */}
        <Box size={[3.88, 0.92, 0.12]} pos={[-2.68, 0.46, 0]} color="#9BA4B0" />
        <Box size={[3.88, 0.92, 0.12]} pos={[2.68, 0.46, 0]} color="#9BA4B0" />
        <Box size={[9.4, 0.42, 0.14]} pos={[0, 2.48, 0]} color="#929CA8" />
        {[-4.55, -3.15, -1.85, -0.74, 0.74, 1.85, 3.15, 4.55].map((mx, mIdx) => (
          <Box key={`cab-mull-${mIdx}`} size={[0.11, 1.42, 0.12]} pos={[mx, 1.60, 0]} color="#56606E" />
        ))}
        {/* Translucent night-reflection glass across pierced passenger windows */}
        {[-3.85, -2.50, -1.29, 1.29, 2.50, 3.85].map((gx, gIdx) => (
          <mesh key={`cab-win-${gIdx}`} position={[gx, 1.60, 0.04]} layers={LAYER_FX}>
            <planeGeometry args={[1.18, 1.28]} />
            <meshBasicMaterial color="#CFE0F4" transparent opacity={0.18} />
          </mesh>
        ))}
        {/* Closed Glazed Center Metro Doors */}
        {([-0.36, 0.36] as const).map((dx, dIdx) => (
          <group key={`cab-door-${dIdx}`} position={[dx, 1.14, 0.02]}>
            <Box size={[0.68, 2.26, 0.06]} pos={[0, 0, 0]} color="#6E7B8C" />
            <mesh position={[0, 0.34, 0.035]} layers={LAYER_FX}>
              <planeGeometry args={[0.46, 1.06]} />
              <meshBasicMaterial color="#DCEAF8" transparent opacity={0.24} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Longitudinal Blue Upholstered Passenger Benches (left & right of center doorway) + Overhead Luggage Racks */}
      {[-2.62, 2.62].map((bx, bIdx) => (
        <group key={`bench-${bIdx}`} position={[bx, 0, -1.06]}>
          <Box size={[3.28, 0.10, 0.48]} pos={[0, 0.44, 0]} color="#4E6884" />
          <Box size={[3.28, 0.46, 0.09]} pos={[0, 0.70, -0.22]} rot={[-0.08, 0, 0]} color="#587492" />
          <Box size={[3.16, 0.24, 0.36]} pos={[0, 0.22, -0.04]} color="#5E6876" />
          {/* Stainless armrest dividers */}
          {[-1.60, 0, 1.60].map((ax, aIdx) => (
            <Cyl key={`arm-${aIdx}`} r={0.016} h={0.44} pos={[ax, 0.62, 0.10]} rot={[Math.PI / 2, 0, 0]} color="#B6C0CC" />
          ))}
          {/* Overhead tubular luggage rack */}
          <Box size={[3.24, 0.03, 0.34]} pos={[0, 2.16, -0.06]} color="#9DA8B6" />
        </group>
      ))}

      {/* Brushed Stainless Stanchion Poles, Overhead Handrail Bars & 10 Swaying Hollow Triangular Hand-Straps */}
      {[-1.95, -0.78, 0.78, 1.95].map((px, pIdx) => (
        <Cyl key={`pole-${pIdx}`} r={0.022} h={2.66} pos={[px, 1.33, -0.48]} color="#BCC6D2" />
      ))}
      <Cyl r={0.018} h={8.6} pos={[0, 2.28, -0.56]} rot={[0, 0, Math.PI / 2]} color="#B4BECB" />
      {[-3.4, -2.65, -1.9, -1.25, -0.45, 0.45, 1.25, 1.9, 2.65, 3.4].map((sx, sIdx) => (
        <TransitHandStrap
          key={`strap-${sIdx}`}
          pos={[sx, 2.26, -0.56]}
          sway={strapSway * (sIdx % 2 === 0 ? 1 : -0.82)}
          strapLen={0.21}
        />
      ))}

      {/* Matte-Grey Seated & Standing Commuter NPCs Creating Urban Isolation Around the Hero */}
      <ProceduralNPC pos={[-3.25, 0.08, -1.02]} rotY={0} seed={4135} mode="sit" isBlank={true} time={time} />
      <ProceduralNPC pos={[-2.05, 0.08, -1.02]} rotY={0} seed={4136} mode="sit" isBlank={true} time={time} />
      <ProceduralNPC pos={[2.85, 0.08, -1.02]} rotY={0} seed={4137} mode="sit" isBlank={true} time={time} />
      <ProceduralNPC pos={[-1.42, 0, -0.32]} rotY={0.42} seed={4138} mode="stand" isBlank={true} time={time} />
    </group>
  );
};

/**
 * SHOT 10 SET — SURREAL MINDSCAPE #2: Astronomical Clockwork Abyss & Childhood Rainy Porch Doorway
 * Counter-rotating giant brass gears wind time backward behind a suspended wooden childhood veranda,
 * floating picture frames, and drifting golden fireflies as an adult suitcase-shadow recedes along stone slabs.
 */
export const SurrealAstronomicalClockworkChildhoodDoorSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const doorAjar = Math.max(0.14, 0.62 - u * 0.44);

  return (
    <group>
      {/* Wide 68x24 Nostalgic Twilight Plum-Slate Gouache Sky */}
      <mesh position={[0, 8.8, -22]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#525B7A" />
      </mesh>
      <mesh position={[0, 2.6, -21.2]} layers={LAYER_FX}>
        <planeGeometry args={[68, 7.5]} />
        <meshBasicMaterial color="#C89E82" transparent opacity={0.25} />
      </mesh>

      {/* Counter-Rotating Astronomical Clockwork Gears (Time Winding Backward!) + Floating Memory Frames + Fireflies */}
      <SurrealClockworkGears pos={[-0.35, 2.75, -5.4]} scale={1.18} time={-time * 1.2} tint="#C29A5C" />
      <SurrealClockworkGears pos={[3.25, 1.95, -6.8]} scale={0.82} time={-time * 0.92} tint="#7E8A9C" />
      <SurrealFloatingFrames time={time} seed={4110} count={6} warmColor="#F6CF8E" />
      <AtmosphericParticles3D
        variant="fireflies"
        count={34}
        span={[9.4, 4.2, 8.0]}
        center={[0, 1.9, -1.6]}
        time={time}
        seed={4120}
      />

      {/* Suspended Childhood Wooden Porch Island (x around -0.95, y = 0) */}
      <group position={[-0.95, 0, -0.55]}>
        {/* Timber deck substructure & individual porch floorboards */}
        <Box size={[3.45, 0.24, 2.65]} pos={[0, -0.14, -0.35]} color="#5E4838" />
        {Array.from({ length: 11 }).map((_, pIdx) => (
          <Box
            key={`porch-plank-${pIdx}`}
            size={[0.30, 0.04, 2.58]}
            pos={[-1.50 + pIdx * 0.30, 0.0, -0.35]}
            color={pIdx % 2 === 0 ? "#7D614C" : "#735844"}
          />
        ))}
        {/* Two wooden porch steps leading down toward the receding stone-slab causeway on the right */}
        <Box size={[0.52, 0.12, 1.32]} pos={[1.88, -0.08, 0.12]} color="#6E5440" />
        <Box size={[0.52, 0.12, 1.32]} pos={[2.32, -0.18, 0.12]} color="#654C3A" />

        {/* Weathered House Wall Fragment, Half-Closing Timber Front Door & Warm Interior Nostalgia Glow */}
        <Box size={[3.36, 3.05, 0.18]} pos={[0, 1.52, -1.56]} color="#B6A692" />
        <Box size={[3.52, 0.16, 0.98]} pos={[0, 2.98, -1.16]} rot={[0.14, 0, 0]} color="#5C483A" />
        {/* Timber veranda posts & carved side balustrade */}
        <Box size={[0.13, 2.92, 0.13]} pos={[-1.56, 1.46, 0.82]} color="#5E4736" />
        <Box size={[0.13, 2.92, 0.13]} pos={[1.56, 1.46, 0.82]} color="#5E4736" />
        <Box size={[0.08, 0.07, 2.32]} pos={[-1.56, 0.78, -0.36]} color="#6D5340" />
        {Array.from({ length: 9 }).map((_, bIdx) => (
          <Box
            key={`baluster-${bIdx}`}
            size={[0.045, 0.74, 0.045]}
            pos={[-1.56, 0.38, -1.32 + bIdx * 0.24]}
            color="#684F3D"
          />
        ))}

        {/* Tall Wooden Front Doorway Frame + Pivoting Door Leaf Closing Slowly */}
        <group position={[-0.18, 0, -1.46]}>
          <Box size={[1.18, 2.28, 0.14]} pos={[0, 1.14, 0]} color="#4E3B2D" />
          <mesh position={[0, 1.12, -0.06]} layers={LAYER_FX}>
            <planeGeometry args={[0.98, 2.12]} />
            <meshBasicMaterial color="#FFE2A6" transparent opacity={0.78} />
          </mesh>
          <group position={[-0.49, 1.12, 0.04]} rotation={[0, -doorAjar, 0]}>
            <Box size={[0.98, 2.12, 0.06]} pos={[0.49, 0, 0]} color="#6E533F" />
            <Box size={[0.68, 0.76, 0.08]} pos={[0.49, 0.46, 0]} color="#5E4635" />
            <Box size={[0.68, 0.72, 0.08]} pos={[0.49, -0.48, 0]} color="#5E4635" />
            <Cyl r={0.024} h={0.06} pos={[0.84, -0.04, 0.05]} rot={[Math.PI / 2, 0, 0]} color="#C8A25C" />
          </group>
          <pointLight position={[0, 1.35, 0.35]} color="#F8CA7E" intensity={3.2} distance={5.4} decay={1.8} />
        </group>

        {/* Lived-In Childhood Porch Micro-Details: Pair of Tiny Shoes, Brass Porch Lantern, Mailbox & Toy Train */}
        <Box size={[0.09, 0.05, 0.17]} pos={[-0.88, 0.045, -1.18]} rot={[0, 0.16, 0]} color="#8E5448" />
        <Box size={[0.09, 0.05, 0.17]} pos={[-0.75, 0.045, -1.15]} rot={[0, -0.08, 0]} color="#8E5448" />
        <group position={[0.72, 1.82, -1.38]}>
          <Box size={[0.06, 0.06, 0.18]} pos={[0, 0.12, -0.06]} color="#4B3B2F" />
          <Cyl r={0.075} r2={0.055} h={0.18} pos={[0, -0.02, 0.02]} color="#B89254" />
          <mesh position={[0, -0.02, 0.02]} layers={LAYER_FX}>
            <sphereGeometry args={[0.048, 10, 8]} />
            <meshBasicMaterial color="#FFF2C6" />
          </mesh>
        </group>
        <group position={[1.08, 1.24, -1.40]}>
          <Box size={[0.28, 0.36, 0.12]} pos={[0, 0, 0]} color="#5C7268" />
          <Box size={[0.30, 0.04, 0.14]} pos={[0, 0.19, 0.01]} rot={[0.18, 0, 0]} color="#4B5F56" />
          <Box size={[0.18, 0.025, 0.02]} pos={[0, 0.08, 0.065]} color="#35443E" />
        </group>
        <group position={[-1.12, 0.02, -0.42]} rotation={[0, 0.38, 0]}>
          <Box size={[0.12, 0.09, 0.22]} pos={[0, 0.06, 0]} color="#5B768E" />
          <Cyl r={0.04} h={0.12} pos={[0, 0.09, 0.04]} rot={[Math.PI / 2, 0, 0]} color="#B86B58" />
          <Cyl r={0.022} h={0.06} pos={[0, 0.15, 0.08]} color="#464E5A" />
          {([-0.065, 0.065] as const).map((wx) =>
            ([-0.06, 0.06] as const).map((wz, kIdx) => (
              <Cyl
                key={`tw-${wx}-${kIdx}`}
                r={0.024}
                h={0.015}
                pos={[wx, 0.025, wz]}
                rot={[0, 0, Math.PI / 2]}
                color="#4E3B2D"
              />
            ))
          )}
        </group>
      </group>

      {/* Floating Stone Causeway Slabs Leading Away Into the Twilight Clockwork Fog (Right Side) */}
      {[
        [1.75, -0.20, -0.42],
        [2.58, -0.22, -0.78],
        [3.42, -0.24, -1.18],
        [4.28, -0.26, -1.62],
        [5.15, -0.28, -2.10],
      ].map(([cx, cy, cz], cIdx) => (
        <Box
          key={`causeway-${cIdx}`}
          size={[0.68, 0.14, 0.88]}
          pos={[cx, cy, cz]}
          rot={[0, -0.36, 0]}
          color={cIdx % 2 === 0 ? "#768294" : "#687486"}
        />
      ))}
    </group>
  );
};

/**
 * SHOT 11 SET — SURREAL MINDSCAPE #3: Shattered Iron-Wall Harbor Pier & Glowing Paper Boats on Mirror Water
 * An old stone pier divided by a tall riveted rusted-iron defensive wall: on the right, warm glowing paper boats
 * drift gently against the stone steps; on the left behind the iron wall, the hero curls his knees in silent grief.
 */
export const SurrealIronWallPierPaperBoatRejectionSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const boatDrift = u * 0.48;

  return (
    <group>
      {/* Wide 68x24 Deep Slate-Blue Gouache Twilight Sky */}
      <mesh position={[0, 8.8, -22]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#485E80" />
      </mesh>
      <PainterlyTree pos={[-5.6, 0, -4.8]} seed={4116} mood="autumn" scale={1.12} time={time} />

      {/* Mirror-Water Harbor Floor With 3 Glowing Paper Boats Drifting Gently Toward the Pier Steps */}
      <SurrealMirrorWaterFloor
        time={time}
        color="#364A62"
        rippleCenters={[
          [1.22 - boatDrift * 0.6, -0.68],
          [2.05 - boatDrift * 0.5, -1.32],
          [-1.35, 0.65],
        ]}
        paperBoats={[
          { pos: [1.34 - boatDrift, 0, -0.66], rotY: -0.28, glow: "#FFD484" },
          { pos: [2.18 - boatDrift * 0.85, 0, -1.32], rotY: -0.18, glow: "#FFE2A6" },
          { pos: [2.94 - boatDrift * 0.70, 0, -0.88], rotY: -0.38, glow: "#FFD892" },
        ]}
      />
      <AtmosphericParticles3D
        variant="autumn-leaves"
        count={28}
        span={[9.2, 3.8, 7.6]}
        center={[0.2, 1.9, -1.2]}
        time={time}
        seed={4111}
      />

      {/* Stone Harbor Pier & Stepped Water Landing (x from -4.2 to +0.72, top surface y = 0.24) */}
      <group position={[-1.65, 0, -0.78]}>
        <Box size={[4.6, 0.28, 3.2]} pos={[0, 0.10, 0]} color="#768292" />
        {/* Individual weathered ashlar stone blocks along pier edge */}
        {Array.from({ length: 8 }).map((_, bIdx) => (
          <Box
            key={`pier-block-${bIdx}`}
            size={[0.54, 0.06, 0.36]}
            pos={[-1.92 + bIdx * 0.55, 0.25, 1.40]}
            color={bIdx % 2 === 0 ? "#8591A2" : "#7B8798"}
          />
        ))}
        {/* 2 wet stone steps descending on the right end toward the drifting paper boats */}
        <Box size={[0.38, 0.16, 2.85]} pos={[2.46, 0.08, 0]} color="#6B7788" />
        <Box size={[0.38, 0.09, 2.85]} pos={[2.82, 0.045, 0]} color="#5F6B7C" />

        {/* Cast-Iron Mooring Bollards, Chain Posts & Coiled Harbor Rope */}
        {[-1.75, -0.35, 1.15].map((px, pIdx) => (
          <group key={`bollard-${pIdx}`} position={[px, 0.24, 1.24]}>
            <Cyl r={0.075} r2={0.095} h={0.26} pos={[0, 0.13, 0]} color="#3D4654" />
            <Cyl r={0.095} h={0.04} pos={[0, 0.26, 0]} color="#485262" />
            <Cyl r={0.022} h={0.24} pos={[0, 0.18, 0]} rot={[0, 0, Math.PI / 2]} color="#3D4654" />
          </group>
        ))}
        <mesh position={[-1.55, 0.26, 0.88]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.16, 0.032, 8, 20]} />
          <meshStandardMaterial color="#9C8262" roughness={0.92} />
        </mesh>
      </group>

      {/* TALL RIVETED RUSTED-IRON DEFENSIVE WALL DIVIDING THE PIER AT x = 0.18 */}
      {/* Features a narrow 10cm vertical seam through which warm amber light from the paper boats slices across! */}
      <group position={[0.18, 0.24, -0.78]}>
        <Box size={[0.16, 2.56, 1.42]} pos={[0, 1.28, 0.78]} color="#555E6E" />
        <Box size={[0.16, 2.56, 1.42]} pos={[0, 1.28, -0.76]} color="#555E6E" />
        {/* Horizontal steel angle-iron ribs & rivet studs */}
        {[0.38, 1.08, 1.78, 2.38].map((ry, rIdx) => (
          <group key={`wall-rib-${rIdx}`}>
            <Box size={[0.22, 0.07, 1.38]} pos={[0, ry, 0.78]} color="#444D5C" />
            <Box size={[0.22, 0.07, 1.38]} pos={[0, ry, -0.76]} color="#444D5C" />
            {[0.24, 0.58, 0.92, 1.26].map((rz, vIdx) => (
              <Cyl
                key={`rivet-${rIdx}-${vIdx}`}
                r={0.016}
                h={0.24}
                pos={[0, ry, rz]}
                rot={[0, 0, Math.PI / 2]}
                color="#363E4A"
              />
            ))}
          </group>
        ))}
        {/* Warm golden slit glow filtering through the narrow crack at z = 0.01 */}
        <mesh position={[-0.02, 1.18, 0.01]} rotation={[0, Math.PI / 2, 0]} layers={LAYER_FX}>
          <planeGeometry args={[0.10, 2.28]} />
          <meshBasicMaterial color="#FFE2A2" transparent opacity={0.62} />
        </mesh>
        <pointLight position={[0.62, 0.52, -0.10]} color="#FFC878" intensity={3.2} distance={5.2} decay={1.8} />
      </group>

      {/* Back Pier Wrought-Iron Guardrail Along Left Sanctuary Edge & Distant Misty Harbor Beacon Tower */}
      <group position={[-1.85, 0.24, -2.28]}>
        <Cyl r={0.018} h={4.1} pos={[0, 0.88, 0]} rot={[0, 0, Math.PI / 2]} color="#424C5C" />
        <Cyl r={0.014} h={4.1} pos={[0, 0.46, 0]} rot={[0, 0, Math.PI / 2]} color="#424C5C" />
        {Array.from({ length: 8 }).map((_, gIdx) => (
          <Cyl
            key={`pier-rail-${gIdx}`}
            r={0.020}
            h={0.92}
            pos={[-1.88 + gIdx * 0.54, 0.46, 0]}
            color="#3B4452"
          />
        ))}
      </group>
      <group position={[4.85, 0, -9.6]}>
        <Cyl r={0.42} r2={0.62} h={4.2} pos={[0, 2.1, 0]} color="#5C6C82" />
        <Cyl r={0.48} h={0.14} pos={[0, 4.24, 0]} color="#4A586C" />
        <Cyl r={0.32} h={0.54} pos={[0, 4.56, 0]} color="#788AA2" />
        <mesh position={[0, 4.56, 0.28]} layers={LAYER_FX}>
          <sphereGeometry args={[0.14, 12, 10]} />
          <meshBasicMaterial color="#FFE4A4" />
        </mesh>
        <mesh position={[0, 4.56, 0.28]} layers={LAYER_FX}>
          <sphereGeometry args={[0.52, 14, 10]} />
          <meshBasicMaterial color="#FFD68A" transparent opacity={0.18} depthWrite={false} />
        </mesh>
      </group>

      <StreetLampProp pos={[-3.25, 0.24, -1.92]} rotY={0} height={3.9} lit={true} />
    </group>
  );
};
