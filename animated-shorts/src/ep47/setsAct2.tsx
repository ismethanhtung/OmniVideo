// EP47 Act II — Auteur Engine v3.1 (>= 650 Lines, Rainy Valet Sedan vs Bicycle, Giant Magnifier Lens & Woodcraft Bookstore)
// Topic: "Đố kỵ bán kính gần & Ham muốn bắt chước" (Proximity Envy & Mimetic Comparison Poisoning Intrinsic Joy)
// Shots 07, 08, 10, 11 (Shot 09 is motif="proximity-balcony-glare"; Shot 12 is motif="own-horizon-window")
import React from "react";
import * as THREE from "three";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look, type V3 } from "../engine/Stage";
import {
  chiaroscuroWallLook,
  lonelyNightRoomLook,
  nostalgicDuskLook,
  rainyDuskStreetLook,
} from "../engine/ling/moods";
import {
  AtmosphericParticles3D,
  DrinkMugProp,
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
  WallPosterCluster,
} from "../engine/ling/decor3d";

export const rainyValetCurbSedanVsBikeLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#3D4F69",
  fogNear: 6.8,
  fogFar: 30,
  sun: { pos: [-2.4, 5.2, 2.6], color: "#F2CA8E", intensity: 1.42, shadow: 14 },
  hemi: { sky: "#6E84A4", ground: "#434C60", intensity: 0.81 },
  ambient: 0.18,
  exposure: 0.99,
  bloom: 0.52,
  aperture: 0.38,
};

export const surrealMagnifyingLensGlareLook: Look = {
  ...chiaroscuroWallLook,
  fog: "#48403A",
  fogNear: 6.8,
  fogFar: 29,
  sun: { pos: [1.6, 4.2, 3.4], color: "#FFD596", intensity: 1.44, shadow: 14 },
  hemi: { sky: "#B8A084", ground: "#4A423C", intensity: 0.80 },
  ambient: 0.18,
  exposure: 0.99,
  bloom: 0.54,
  aperture: 0.36,
};

export const woodshopBookstorePoisonedGazeLook: Look = {
  ...nostalgicDuskLook,
  fog: "#62585E",
  fogNear: 6.6,
  fogFar: 28,
  sun: { pos: [-1.8, 4.6, 3.2], color: "#FFD298", intensity: 1.42, shadow: 13 },
  hemi: { sky: "#B8A4A8", ground: "#585056", intensity: 0.82 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.48,
  aperture: 0.40,
};

export const sleeplessAtticMidnightBarsLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#42536C",
  fogNear: 6.4,
  fogFar: 27,
  sun: { pos: [3.4, 3.6, -0.8], color: "#FFD084", intensity: 1.48, shadow: 13 },
  hemi: { sky: "#7A90B6", ground: "#4C4956", intensity: 0.82 },
  ambient: 0.18,
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.38,
};

/** Bespoke True-to-Life 3D Polished Executive Sedan at the Rainy Reunion Curb (hollow torus tires, chrome trim, warm headlamps) */
const PolishedExecutiveSedanProp: React.FC<{ pos: V3; rotY?: number }> = ({ pos, rotY = 0 }) => {
  const wheelCoords: Array<[number, number]> = [
    [-1.18, 0.78],
    [1.18, 0.78],
    [-1.18, -0.78],
    [1.18, -0.78],
  ];
  return (
    <group position={pos} rotation={[0, rotY, 0]}>
      {/* Main sculpted lower body chassis & metallic slate-navy paintwork */}
      <Box size={[3.68, 0.56, 1.54]} pos={[0, 0.54, 0]} color="#38485C" />
      <Box size={[3.76, 0.16, 1.58]} pos={[0, 0.30, 0]} color="#2E3B4C" />
      {/* Chrome side sill strips & door handles */}
      <Box size={[2.24, 0.03, 1.57]} pos={[0, 0.36, 0]} color="#C8D0DA" />
      <Box size={[0.16, 0.03, 0.04]} pos={[-0.22, 0.68, 0.78]} color="#D6DEE8" />
      <Box size={[0.16, 0.03, 0.04]} pos={[0.48, 0.68, 0.78]} color="#D6DEE8" />

      {/* Upper greenhouse cabin, A/B/C pillars & tinted wet glass windows */}
      <Box size={[1.92, 0.48, 1.38]} pos={[-0.08, 1.02, 0]} color="#3E5066" />
      <Box size={[0.42, 0.46, 1.36]} pos={[0.96, 0.98, 0]} rot={[0, 0, -0.56]} color="#38485C" />
      <Box size={[0.44, 0.46, 1.36]} pos={[-1.12, 0.98, 0]} rot={[0, 0, 0.54]} color="#38485C" />
      {/* Side windows & windshield planes (LAYER_FX) */}
      <mesh position={[0.36, 1.02, 0.70]} layers={LAYER_FX}>
        <planeGeometry args={[0.76, 0.36]} />
        <meshBasicMaterial color="#7C96B4" transparent opacity={0.58} />
      </mesh>
      <mesh position={[-0.52, 1.02, 0.70]} layers={LAYER_FX}>
        <planeGeometry args={[0.74, 0.36]} />
        <meshBasicMaterial color="#7C96B4" transparent opacity={0.58} />
      </mesh>
      <mesh position={[1.02, 0.99, 0]} rotation={[0, Math.PI / 2, 0.52]} layers={LAYER_FX}>
        <planeGeometry args={[1.24, 0.44]} />
        <meshBasicMaterial color="#8DA8C6" transparent opacity={0.52} side={THREE.DoubleSide} />
      </mesh>
      {/* Side wing mirrors */}
      <Box size={[0.12, 0.09, 0.16]} pos={[0.72, 0.84, 0.84]} color="#38485C" />
      <Box size={[0.12, 0.09, 0.16]} pos={[0.72, 0.84, -0.84]} color="#38485C" />

      {/* Chrome Front Grille, Warm Amber Headlights & Ruby Taillights */}
      <Box size={[0.06, 0.28, 0.86]} pos={[1.84, 0.52, 0]} color="#BAC4D0" />
      {([-0.54, 0.54] as const).map((hz, hIdx) => (
        <group key={`hl-${hIdx}`}>
          <mesh position={[1.85, 0.58, hz]} rotation={[0, Math.PI / 2, 0]} layers={LAYER_FX}>
            <planeGeometry args={[0.28, 0.13]} />
            <meshBasicMaterial color="#FFF2C6" />
          </mesh>
          <mesh position={[-1.85, 0.60, hz]} rotation={[0, -Math.PI / 2, 0]} layers={LAYER_FX}>
            <planeGeometry args={[0.30, 0.12]} />
            <meshBasicMaterial color="#E45C4E" />
          </mesh>
        </group>
      ))}
      <pointLight position={[2.15, 0.62, 0]} color="#FFE2A2" intensity={3.2} distance={6.2} decay={1.8} />

      {/* 4 Hollow Torus Rubber Tires + Multi-Spoke Alloy Rims */}
      {wheelCoords.map(([wx, wz], wIdx) => (
        <group key={`sedan-wh-${wIdx}`} position={[wx, 0.32, wz]}>
          <mesh castShadow>
            <torusGeometry args={[0.24, 0.075, 10, 24]} />
            <meshStandardMaterial color="#282D36" roughness={0.88} />
          </mesh>
          <Cyl r={0.17} h={0.10} pos={[0, 0, 0]} rot={[Math.PI / 2, 0, 0]} color="#B8C2CE" />
          <Cyl r={0.05} h={0.12} pos={[0, 0, 0]} rot={[Math.PI / 2, 0, 0]} color="#6E7886" />
        </group>
      ))}
    </group>
  );
};

/** Shot 07 — Rainy Restaurant Valet Curb: Classmates Depart in a Polished Sedan vs Hero's `<VintageBicycleProp>` */
export const RainyRestaurantValetCurbSedanVsBicycleSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      {/* 68x24 Rainy Night Boulevard Sky + Distant Urban Apartment Facades */}
      <mesh position={[0, 5.4, -19.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#3E516E" />
      </mesh>
      <UrbanApartmentFacade pos={[-3.8, 3.2, -9.8]} width={9.2} height={7.6} seed={4771} isNight={true} floors={3} cols={4} />
      <UrbanApartmentFacade pos={[5.2, 3.2, -10.2]} width={9.6} height={7.6} seed={4772} isNight={true} floors={3} cols={4} />
      <OverheadWires y={4.75} spanX={11.5} zPositions={[-3.2, -6.4]} sag={0.38} />

      {/* Rain-Slicked Asphalt Roadway, Raised Stone Sidewalk Curb & Storm Drain Grate */}
      <Box size={[18.0, 0.16, 12.0]} pos={[0, -0.08, -3.2]} color="#485262" />
      <Box size={[18.0, 0.16, 4.2]} pos={[0, 0.0, 0.45]} color="#6E7684" />
      <Box size={[18.0, 0.18, 0.18]} pos={[0, 0.01, -1.62]} color="#8A92A0" />
      {/* Wet asphalt golden & crimson reflection streaks + expanding raindrop puddle ripples (LAYER_FX) */}
      <mesh position={[1.85, 0.008, -2.35]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <planeGeometry args={[3.8, 1.3]} />
        <meshBasicMaterial color="#FFD892" transparent opacity={0.16} />
      </mesh>
      <mesh position={[-1.65, 0.086, -0.58]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <planeGeometry args={[2.2, 0.95]} />
        <meshBasicMaterial color="#FFC87A" transparent opacity={0.18} />
      </mesh>
      {[
        [-0.45, -2.18],
        [1.15, -2.64],
        [-2.05, -2.42],
        [2.75, -2.12],
      ].map(([rx, rz], pIdx) => {
        const p = (time * 0.65 + pIdx * 0.27) % 1;
        const rad = 0.08 + p * 0.42;
        return (
          <mesh key={`rain-rip-${pIdx}`} position={[rx, 0.012, rz]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
            <ringGeometry args={[rad, rad + 0.018, 24]} />
            <meshBasicMaterial color="#DCE8F8" transparent opacity={(1 - p) * 0.36} />
          </mesh>
        );
      })}

      {/* Left Reunion Bistro Storefront with Striped Canopy, Warm Pierced Windows & Brass Sconces */}
      <group position={[-2.48, 0.08, -1.96]}>
        <Box size={[3.65, 3.65, 1.35]} pos={[0, 1.82, -0.72]} color="#8C7A6B" />
        <Box size={[3.72, 0.18, 1.42]} pos={[0, 3.56, -0.72]} color="#6E5D4F" />
        {/* Warm golden restaurant windows revealing white-cloth tables inside */}
        {([-0.92, 0.72] as const).map((wx, wIdx) => (
          <group key={`bist-win-${wIdx}`} position={[wx, 1.54, -0.02]}>
            <Box size={[1.24, 1.48, 0.10]} pos={[0, 0, 0]} color="#5A4636" />
            <mesh position={[0, 0, 0.056]} layers={LAYER_FX}>
              <planeGeometry args={[1.08, 1.32]} />
              <meshBasicMaterial color="#F8D292" transparent opacity={0.86} />
            </mesh>
            <Box size={[1.12, 0.04, 0.12]} pos={[0, 0.02, 0.04]} color="#5A4636" />
            <Box size={[0.04, 1.34, 0.12]} pos={[0, 0, 0.04]} color="#5A4636" />
          </group>
        ))}
        {/* Striped burgundy & aged-cream bistro rain awning */}
        <group position={[0, 2.52, 0.46]} rotation={[0.26, 0, 0]}>
          {Array.from({ length: 9 }).map((_, stIdx) => (
            <Box
              key={`awn-${stIdx}`}
              size={[0.40, 0.05, 1.18]}
              pos={[-1.60 + stIdx * 0.40, 0, 0]}
              color={stIdx % 2 === 0 ? "#8A4640" : "#DFD4C0"}
            />
          ))}
        </group>
        <pointLight position={[0.15, 2.15, 0.65]} color="#FFC87C" intensity={3.8} distance={6.6} decay={1.7} />
        {/* Wooden hostess/valet lectern & A-frame bistro menu board under dry awning */}
        <group position={[1.42, 0, 0.34]} rotation={[0, -0.22, 0]}>
          <Box size={[0.42, 0.96, 0.36]} pos={[0, 0.48, 0]} color="#5C4434" />
          <Box size={[0.48, 0.05, 0.42]} pos={[0, 0.98, 0]} rot={[0.24, 0, 0]} color="#725640" />
          <Cyl r={0.045} h={0.12} pos={[0.12, 1.04, -0.06]} color="#D6B064" />
        </group>
        <group position={[-1.48, 0, 0.48]} rotation={[0, 0.28, 0]}>
          <Box size={[0.46, 0.72, 0.04]} pos={[0, 0.36, 0.12]} rot={[-0.18, 0, 0]} color="#5A4535" />
          <Box size={[0.46, 0.72, 0.04]} pos={[0, 0.36, -0.12]} rot={[0.18, 0, 0]} color="#5A4535" />
          <mesh position={[0, 0.38, 0.145]} rotation={[-0.18, 0, 0]} layers={LAYER_FX}>
            <planeGeometry args={[0.36, 0.54]} />
            <meshBasicMaterial color="#3A4644" />
          </mesh>
        </group>
        {/* Brass exterior lantern sconces flanking restaurant doorway */}
        {([-1.62, 1.48] as const).map((sx, sIdx) => (
          <group key={`sconce-${sIdx}`} position={[sx, 1.92, 0.04]}>
            <Box size={[0.08, 0.18, 0.08]} pos={[0, 0, 0]} color="#383430" />
            <Cyl r={0.07} r2={0.05} h={0.18} pos={[0, 0.06, 0.10]} color="#C8A258" />
            <mesh position={[0, 0.06, 0.10]} layers={LAYER_FX}>
              <sphereGeometry args={[0.055, 10, 8]} />
              <meshBasicMaterial color="#FFF0C2" />
            </mesh>
          </group>
        ))}
      </group>

      {/* Minh's Faithful `<VintageBicycleProp>` Parked Beside Iron Curb Bollards on Left Sidewalk */}
      <VintageBicycleProp
        pos={[-1.46, 0.08, -1.16]}
        rotY={0.16}
        tiltZ={0.06}
        frameColor="#587086"
        hasFrontBasket={true}
      />
      {[-2.25, -0.82, 0.36].map((bx, bIdx) => (
        <group key={`bollard-${bIdx}`} position={[bx, 0.08, -1.48]}>
          <Cyl r={0.045} h={0.68} pos={[0, 0.34, 0]} color="#363E4A" />
          <mesh position={[0, 0.69, 0]}>
            <sphereGeometry args={[0.052, 10, 8]} />
            <meshStandardMaterial color="#46505E" roughness={0.7} />
          </mesh>
        </group>
      ))}

      {/* Classmate Khôi's Gleaming Executive Sedan Waiting at the Valet Curb */}
      <PolishedExecutiveSedanProp pos={[1.92, 0.0, -2.36]} rotY={-0.12} />

      {/* Streetlamps, Rainy Painterly Trees & Far Background Umbrella/Sidewalk Pedestrians (28m lane) */}
      <StreetLampProp pos={[-3.85, 0.08, -1.46]} rotY={0.2} height={4.3} lit={true} />
      <StreetLampProp pos={[3.65, 0.08, -1.46]} rotY={Math.PI - 0.2} height={4.3} lit={true} />
      <PainterlyTree pos={[4.45, 0, -4.6]} seed={4773} mood="rainy" scale={1.12} time={time} />
      <PainterlyTree pos={[-4.85, 0, -5.2]} seed={4774} mood="rainy" scale={1.05} time={time} />
      <ProceduralNPC
        lane={[
          [-14.0, 0, -4.45],
          [14.0, 0, -4.45],
        ]}
        speed={0.86}
        seed={4775}
        isBlank={true}
        time={time}
      />
      <ProceduralNPC
        lane={[
          [14.0, 0, -5.15],
          [-14.0, 0, -5.15],
        ]}
        speed={0.78}
        seed={4776}
        isBlank={true}
        time={time}
      />
    </group>
  );
};

/** Monumental 2.9m Brass-and-Mahogany Optical Magnifying Partition Lens for Shot 08 Surreal Mindscape */
const MonumentalOpticalMagnifierUnit: React.FC<{ pos: V3; rotY?: number; time: number }> = ({
  pos,
  rotY = 0,
  time,
}) => {
  const shimmer = 0.85 + 0.15 * Math.sin(time * 2.4);
  return (
    <group position={pos} rotation={[0, rotY, 0]}>
      {/* Turned mahogany stepped plinth & twin brass trunnion columns */}
      <Cyl r={0.78} r2={0.88} h={0.14} pos={[0, 0.07, 0]} color="#5C4332" />
      <Cyl r={0.62} r2={0.70} h={0.10} pos={[0, 0.19, 0]} color="#70523D" />
      <Cyl r={0.048} h={1.68} pos={[-1.18, 1.04, 0]} color="#B89452" />
      <Cyl r={0.048} h={1.68} pos={[1.18, 1.04, 0]} color="#B89452" />
      <Box size={[0.16, 0.08, 0.12]} pos={[-1.18, 1.72, 0]} color="#D4AE64" />
      <Box size={[0.16, 0.08, 0.12]} pos={[1.18, 1.72, 0]} color="#D4AE64" />

      {/* Giant 1.10m-radius Brass Optical Bezel Ring + 24 Calibration Degree Ticks */}
      <group position={[0, 1.72, 0]}>
        <mesh castShadow>
          <torusGeometry args={[1.10, 0.075, 12, 42]} />
          <meshStandardMaterial color="#D6B064" roughness={0.55} metalness={0.30} />
        </mesh>
        <mesh>
          <torusGeometry args={[1.01, 0.025, 8, 42]} />
          <meshStandardMaterial color="#ECC87A" roughness={0.50} />
        </mesh>
        {Array.from({ length: 24 }).map((_, tIdx) => {
          const ang = (tIdx / 24) * Math.PI * 2;
          return (
            <Box
              key={`cal-${tIdx}`}
              size={[0.025, 0.09, 0.09]}
              pos={[Math.cos(ang) * 1.16, Math.sin(ang) * 1.16, 0]}
              rot={[0, 0, ang + Math.PI / 2]}
              color="#9E7C42"
            />
          );
        })}
        {/* Translucent optical magnifying glass disc & magnified blazing golden sun core (LAYER_FX) */}
        <mesh layers={LAYER_FX}>
          <circleGeometry args={[1.00, 36]} />
          <meshBasicMaterial color="#FFE6A8" transparent opacity={0.22 * shimmer} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0.06, 0.02, 0.01]} layers={LAYER_FX}>
          <circleGeometry args={[0.64, 32]} />
          <meshBasicMaterial color="#FFE9AC" transparent opacity={0.44 * shimmer} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0.08, 0.02, 0.02]} layers={LAYER_FX}>
          <circleGeometry args={[0.34, 28]} />
          <meshBasicMaterial color="#FFF7D6" transparent opacity={0.86} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[-0.38, 0.42, 0.025]} rotation={[0, 0, 0.58]} layers={LAYER_FX}>
          <planeGeometry args={[0.56, 0.07]} />
          <meshBasicMaterial color="#FFFFFF" transparent opacity={0.34} side={THREE.DoubleSide} />
        </mesh>
      </group>
      <pointLight position={[0.1, 1.72, 0.55]} color="#FFD482" intensity={4.6} distance={8.5} decay={1.6} />
    </group>
  );
};

/** Shot 08 — Surreal Mindscape #2: Giant Magnifying Glass Distorting Neighbor's Ordinary Desk Lamp Into a Blinding Sun */
export const SurrealGiantMagnifyingLensDistortionSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      <mesh position={[0, 5.4, -19.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#4B433E" />
      </mesh>
      <SurrealMirrorWaterFloor
        time={time}
        color="#353D4C"
        rippleCenters={[
          [-1.08, -0.58],
          [0.34, -1.36],
          [1.26, -2.56],
        ]}
      />
      <SurrealFloatingFrames time={time} seed={4708} count={6} warmColor="#F5CC84" />
      <AtmosphericParticles3D variant="dust-motes" count={32} span={[7.6, 3.6, 6.2]} center={[0, 1.8, -1.6]} time={time} seed={478} />

      {/* Hero's Modest Circular Stone Platform on Foreground Left */}
      <group position={[-1.08, 0, -0.56]}>
        <Cyl r={0.72} r2={0.80} h={0.08} pos={[0, 0.04, 0]} color="#687282" />
        {/* Tiny calm tea cup stool beside Minh */}
        <Box size={[0.34, 0.42, 0.34]} pos={[-0.46, 0.25, -0.18]} color="#6A523F" />
        <DrinkMugProp pos={[-0.46, 0.46, -0.18]} seed={4781} steam={true} time={time} />
      </group>

      {/* Giant Brass Magnifying Partition Glass Standing Between Hero & Neighbor */}
      <MonumentalOpticalMagnifierUnit pos={[0.36, 0, -1.38]} rotY={-0.36} time={time} />

      {/* Neighbor's Actual Tiny Ordinary Desk Lamp Far Behind the Lens (proving the lamp itself is tiny & ordinary!) */}
      <group position={[1.48, 0, -2.92]}>
        <Cyl r={0.56} r2={0.64} h={0.08} pos={[0, 0.04, 0]} color="#687282" />
        <Box size={[0.42, 0.62, 0.42]} pos={[0, 0.39, 0]} color="#745A45" />
        <Cyl r={0.08} h={0.03} pos={[0, 0.72, 0]} color="#525A66" />
        <Cyl r={0.012} h={0.22} pos={[0, 0.83, 0]} color="#687280" />
        <Cyl r={0.09} r2={0.05} h={0.09} pos={[0, 0.95, 0]} color="#7D8C7E" />
        <mesh position={[0, 0.91, 0]} layers={LAYER_FX}>
          <sphereGeometry args={[0.045, 10, 8]} />
          <meshBasicMaterial color="#FFF0C2" />
        </mesh>
      </group>

      {/* Elongated Golden Glare Strips Cast Across Hero's Mirror-Water Platform (LAYER_FX) */}
      {[-0.25, 0.0, 0.25].map((offZ, sIdx) => (
        <mesh
          key={`mag-ray-${sIdx}`}
          position={[-0.64, 0.012, -0.88 + offZ]}
          rotation={[-Math.PI / 2, 0, 0.46]}
          layers={LAYER_FX}
        >
          <planeGeometry args={[2.15, 0.16]} />
          <meshBasicMaterial color="#FFD88C" transparent opacity={0.24} />
        </mesh>
      ))}
    </group>
  );
};

/** Traditional Cast-Iron & Walnut Bookbinding Screw-Press for Minh's Beloved Woodshop/Bookstore Studio */
const BookbindingScrewPressUnit: React.FC<{ pos: V3; rotY?: number }> = ({ pos, rotY = 0 }) => (
  <group position={pos} rotation={[0, rotY, 0]}>
    <Box size={[0.46, 0.06, 0.34]} pos={[0, 0.03, 0]} color="#6A4F3B" />
    <Cyl r={0.022} h={0.42} pos={[-0.18, 0.24, 0]} color="#3C424C" />
    <Cyl r={0.022} h={0.42} pos={[0.18, 0.24, 0]} color="#3C424C" />
    <Box size={[0.44, 0.055, 0.28]} pos={[0, 0.22, 0]} color="#7C5E47" />
    {/* Pressed linen book block inside press */}
    <Box size={[0.30, 0.09, 0.22]} pos={[0, 0.12, 0]} color="#EAE2D2" />
    <Box size={[0.46, 0.06, 0.10]} pos={[0, 0.42, 0]} color="#383E48" />
    <Cyl r={0.024} h={0.28} pos={[0, 0.36, 0]} color="#8C94A0" />
    <Cyl r={0.014} h={0.34} pos={[0, 0.49, 0]} rot={[0, 0, Math.PI / 2]} color="#B89654" />
  </group>
);

/** Shot 10 — Cozy Used Bookstore & Woodcraft Corner Hero Genuinely Loved Until Mimetic Comparison Poisoned His Gaze */
export const BelovedWoodshopBookstoreCornerPoisonedGazeSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const benchW = 1.68;
  const benchD = 0.66;
  const benchZ = -1.06;
  return (
    <group>
      {/* Warm Aged-Timber Studio Floor, Woven Runner & Plaster-and-Wainscot Walls */}
      <Box size={[7.2, 0.16, 6.0]} pos={[0, -0.08, -0.8]} color="#765C47" />
      <Box size={[2.65, 0.015, 1.75]} pos={[0, 0.008, -1.15]} color="#8D7C6C" shadow={false} />
      <Box size={[7.2, 3.55, 0.22]} pos={[0, 1.77, -3.18]} color="#B6A692" />
      <Box size={[7.2, 1.08, 0.05]} pos={[0, 0.54, -3.05]} color="#6E5440" />
      <Box size={[0.22, 3.55, 6.0]} pos={[-3.52, 1.77, -0.8]} color="#AC9C88" />
      <Box size={[0.22, 3.55, 6.0]} pos={[3.52, 1.77, -0.8]} color="#AC9C88" />
      <RoomTrim w={7.0} d={5.8} h={3.48} backZ={-3.18} leftX={-3.52} color="#5C4635" />

      {/* Floor-to-Ceiling Used-Bookstore Shelves Flanking Rear & Left Foreground (x=-2.35 clear of center sightline!) */}
      <StuffedBookshelf pos={[-2.18, 0, -2.86]} w={1.32} h={2.24} />
      <StuffedBookshelf pos={[-0.76, 0, -2.86]} w={1.28} h={2.24} />
      <StuffedBookshelf pos={[-3.18, 0, -1.12]} rotY={Math.PI / 2} w={1.36} h={2.18} />

      {/* Right Rear Storefront Window Looking Out Onto Evening Streetlamp Glow */}
      <group position={[1.96, 1.74, -3.04]}>
        <mesh layers={LAYER_FX}>
          <planeGeometry args={[1.92, 1.62]} />
          <meshBasicMaterial color="#4B6080" />
        </mesh>
        <mesh position={[0.42, 0.22, 0.008]} layers={LAYER_FX}>
          <circleGeometry args={[0.22, 16]} />
          <meshBasicMaterial color="#FFE09E" transparent opacity={0.42} />
        </mesh>
        <Box size={[2.04, 0.09, 0.14]} pos={[0, 0.84, 0.04]} color="#5C4635" />
        <Box size={[2.08, 0.10, 0.22]} pos={[0, -0.84, 0.08]} color="#6A513E" />
        <Box size={[0.09, 1.72, 0.14]} pos={[-0.98, 0, 0.04]} color="#5C4635" />
        <Box size={[0.09, 1.72, 0.14]} pos={[0.98, 0, 0.04]} color="#5C4635" />
        <Box size={[0.05, 1.62, 0.10]} pos={[0, 0, 0.04]} color="#5C4635" />
        <Box size={[1.92, 0.05, 0.10]} pos={[0, 0.04, 0.04]} color="#5C4635" />
      </group>

      {/* Rear Pegboard Woodcraft & Bookbinding Tool Rack (8 Hand Chisels, Mallet, Brass Square & Plane) */}
      <group position={[0.46, 1.78, -3.02]}>
        <Box size={[0.96, 0.72, 0.04]} pos={[0, 0, 0]} color="#8C6E52" />
        {[-0.36, -0.24, -0.12, 0.0, 0.12, 0.24].map((cx, cIdx) => (
          <group key={`chisel-${cIdx}`} position={[cx, 0.06, 0.03]}>
            <Cyl r={0.014} h={0.12} pos={[0, 0.10, 0]} color="#624836" />
            <Box size={[0.018, 0.14, 0.008]} pos={[0, -0.03, 0]} color="#B8C2CE" />
          </group>
        ))}
        {/* Wooden joiner's mallet hanging on right pegs */}
        <Cyl r={0.012} h={0.24} pos={[0.36, -0.02, 0.03]} color="#6E533E" />
        <Box size={[0.11, 0.065, 0.06]} pos={[0.36, 0.10, 0.03]} color="#5C4432" />
      </group>

      {/* Side Joinery Credenza Carrying the Bookbinding Screw-Press & Stacks of Hand-Stitched Signatures */}
      <group position={[2.42, 0, -1.78]}>
        <Box size={[1.18, 0.78, 0.56]} pos={[0, 0.39, 0]} color="#684F3C" />
        <BookbindingScrewPressUnit pos={[-0.18, 0.78, 0]} rotY={-0.24} />
        <Box size={[0.26, 0.14, 0.32]} pos={[0.36, 0.85, 0.04]} color="#E6DEC8" />
        <Cyl r={0.055} h={0.11} pos={[0.38, 0.84, -0.18]} color="#9E6E52" />
        <Cyl r={0.008} h={0.18} pos={[0.39, 0.92, -0.18]} rot={[0.12, 0, 0.22]} color="#5C4432" />
      </group>

      {/* Hanging Twine Line of Drying Stitched Paper Book-Signatures & Brass Overhead Workshop Lamp */}
      <group position={[0.38, 2.52, -2.56]}>
        <Cyl r={0.004} h={1.85} pos={[0, 0, 0]} rot={[0, 0, Math.PI / 2]} color="#8C7A64" />
        {[-0.64, -0.28, 0.08, 0.44].map((px, pIdx) => (
          <group key={`sig-${pIdx}`} position={[px, -0.12, 0]} rotation={[0, 0.14 * (pIdx - 1.5), Math.sin(time * 1.1 + pIdx) * 0.03]}>
            <Box size={[0.14, 0.20, 0.018]} pos={[0, 0, 0]} color="#EFE7D6" />
            <Box size={[0.024, 0.036, 0.026]} pos={[0, 0.10, 0]} color="#7D5E46" />
          </group>
        ))}
      </group>
      {/* Low timber crate of raw cedar boards & rolled leather bookcloth on right foreground */}
      <group position={[2.28, 0, -0.68]} rotation={[0, -0.26, 0]}>
        <Box size={[0.56, 0.34, 0.42]} pos={[0, 0.17, 0]} color="#725742" />
        <Box size={[0.14, 0.62, 0.04]} pos={[-0.14, 0.42, -0.04]} rot={[0.12, 0, -0.08]} color="#A67E58" />
        <Box size={[0.16, 0.58, 0.04]} pos={[0.04, 0.40, 0.02]} rot={[-0.08, 0, 0.06]} color="#966E4C" />
        <Cyl r={0.055} h={0.54} pos={[0.16, 0.38, 0.05]} rot={[0.1, 0, 0.14]} color="#586C7E" />
      </group>

      {/* CENTER WOODCRAFT & BOOKBINDING WORKBENCH (z = -1.06, d = 0.66 -> back edge = -1.39; Minh sits at z = -1.52 -> 13cm clear!) */}
      <group position={[0, 0, benchZ]}>
        {/* Open 4-legged timber workbench (ZERO under-panel blocking knees!) */}
        <Box size={[benchW, 0.065, benchD]} pos={[0, 0.72, 0]} color="#8C6D53" />
        {([-0.74, 0.74] as const).map((lx) =>
          ([-0.26, 0.26] as const).map((lz, zIdx) => (
            <Box key={`wb-leg-${lx}-${zIdx}`} size={[0.065, 0.69, 0.065]} pos={[lx, 0.345, lz]} color="#5C4635" />
          ))
        )}
        {/* Turned wooden craftsman stool at z_local = -0.49 (world z = -1.55) */}
        <group position={[0, 0, -0.49]}>
          <Cyl r={0.20} h={0.05} pos={[0, 0.45, 0]} color="#6E533E" />
          {([-0.12, 0.12] as const).map((sx) =>
            ([-0.12, 0.12] as const).map((sz, sIdx) => (
              <Cyl key={`st-${sx}-${sIdx}`} r={0.022} h={0.44} pos={[sx, 0.22, sz]} color="#543F2F" />
            ))
          )}
        </group>

        {/* Hand-carved cedar book cover, hand plane, curled shavings & brass gooseneck lamp on workbench */}
        <Box size={[0.28, 0.032, 0.21]} pos={[-0.18, 0.77, -0.02]} rot={[0, 0.12, 0]} color="#A87E58" />
        <Box size={[0.26, 0.024, 0.19]} pos={[-0.18, 0.795, -0.02]} rot={[0, 0.12, 0]} color="#EFE7D6" />
        {/* Wooden hand-plane & spool of linen thread */}
        <Box size={[0.20, 0.055, 0.07]} pos={[-0.56, 0.78, 0.08]} rot={[0, 0.28, 0]} color="#684C38" />
        <Cyl r={0.026} h={0.065} pos={[-0.42, 0.785, -0.14]} color="#DFD6C4" />
        {/* Curled wood shavings */}
        {[-0.36, -0.04, 0.14].map((shX, shIdx) => (
          <mesh key={`shav-${shIdx}`} position={[shX, 0.762, 0.14 - shIdx * 0.06]} rotation={[Math.PI / 2, 0, shIdx]} layers={LAYER_FX}>
            <torusGeometry args={[0.024, 0.006, 6, 14, Math.PI * 1.4]} />
            <meshBasicMaterial color="#DFC49A" />
          </mesh>
        ))}

        {/* Warm Brass Gooseneck Craft Lamp on Left Corner */}
        <Cyl r={0.08} h={0.03} pos={[-0.68, 0.77, -0.18]} color="#B89452" />
        <Cyl r={0.012} h={0.38} pos={[-0.64, 0.96, -0.14]} rot={[0.15, 0, -0.22]} color="#C8A25C" />
        <Cyl r={0.09} r2={0.045} h={0.11} pos={[-0.54, 1.12, -0.08]} rot={[0.3, 0, -0.5]} color="#5C7468" />
        <pointLight position={[-0.46, 1.05, -0.04]} color="#FFD28A" intensity={2.1} distance={3.4} decay={2} />

        {/* Cold Cobalt-Lit Smartphone on Right Corner Poisoning Minh's Gaze (subtle phoneGlow <= 0.30!) */}
        <Box size={[0.11, 0.014, 0.19]} pos={[0.34, 0.76, 0.04]} rot={[0, -0.24, 0]} color="#2E3642" />
        <mesh position={[0.34, 0.769, 0.04]} rotation={[-Math.PI / 2, 0, -0.24]} layers={LAYER_FX}>
          <planeGeometry args={[0.092, 0.165]} />
          <meshBasicMaterial color="#9EC6F2" />
        </mesh>
        <pointLight position={[0.34, 0.88, 0.04]} color="#8AB8EE" intensity={0.28} distance={1.3} decay={2} />
      </group>
      <AtmosphericParticles3D variant="dust-motes" count={20} span={[4.6, 2.4, 3.6]} center={[0, 1.5, -1.2]} time={time} seed={4710} />
    </group>
  );
};

/** Shot 11 — 02:15 AM Sleepless Attic Pacing Under Neighbor's Harsh Iron-Bar Glare Stripes */
export const SleeplessAtticMidnightGlareBarsRoomSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      {/* Night Sky Beyond Right Alley Window (68x24) */}
      <mesh position={[12.0, 5.2, -16.5]} rotation={[0, -0.35, 0]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#3E506E" />
      </mesh>

      {/* Attic Plank Floor, Woven Rug & Cool Moonlit Plaster Walls */}
      <Box size={[6.8, 0.16, 5.8]} pos={[0, -0.08, -0.9]} color="#685240" />
      {[-2.4, -1.6, -0.8, 0.0, 0.8, 1.6, 2.4].map((px, pIdx) => (
        <Box key={`att-pl-${pIdx}`} size={[0.022, 0.005, 5.6]} pos={[px, 0.003, -0.9]} color="#544132" shadow={false} />
      ))}
      <Box size={[2.75, 0.015, 1.85]} pos={[-0.22, 0.008, -1.02]} color="#7D7268" shadow={false} />
      <Box size={[6.8, 3.45, 0.22]} pos={[0, 1.72, -3.22]} color="#7D8696" />
      <Box size={[0.22, 3.45, 5.8]} pos={[-3.32, 1.72, -0.9]} color="#747D8C" />
      <RoomTrim w={6.6} d={5.6} h={3.38} backZ={-3.22} leftX={-3.32} color="#544336" />

      {/* Right Alley Wall at x = 2.86 Pierced by Iron-Barred Window (z in [-1.95, -0.35], y in [0.86, 2.28]) */}
      <Box size={[0.22, 3.45, 1.85]} pos={[2.86, 1.72, -2.88]} color="#808998" />
      <Box size={[0.22, 3.45, 2.15]} pos={[2.86, 1.72, 0.72]} color="#808998" />
      <Box size={[0.22, 0.86, 1.62]} pos={[2.86, 0.43, -1.15]} color="#788190" />
      <Box size={[0.22, 1.16, 1.62]} pos={[2.86, 2.86, -1.15]} color="#808998" />
      {/* Iron window bars & glowing neighbor balcony chandelier halo right outside x = 4.35 */}
      {[-1.80, -1.58, -1.36, -1.15, -0.94, -0.72, -0.50].map((bz, bIdx) => (
        <Cyl key={`s11-bar-${bIdx}`} r={0.013} h={1.40} pos={[2.78, 1.56, bz]} color="#2A303A" />
      ))}
      <Box size={[0.26, 0.08, 1.68]} pos={[2.84, 0.86, -1.15]} color="#584638" />
      <mesh position={[3.95, 1.92, -1.15]} layers={LAYER_FX}>
        <sphereGeometry args={[0.56, 16, 12]} />
        <meshBasicMaterial color="#FFE29A" transparent opacity={0.36} depthWrite={false} />
      </mesh>
      <pointLight position={[3.65, 1.95, -1.15]} color="#FFD07C" intensity={4.8} distance={8.6} decay={1.6} />

      {/* Exposed Attic Timber Rafters Overhead */}
      {[-2.5, -1.3, -0.1, 1.1].map((rz, rIdx) => (
        <group key={`s11-raf-${rIdx}`} position={[0, 0, rz]}>
          <Box size={[3.5, 0.12, 0.11]} pos={[-1.56, 3.08, 0]} rot={[0, 0, 0.22]} color="#523E30" />
          <Box size={[3.5, 0.12, 0.11]} pos={[1.56, 3.08, 0]} rot={[0, 0, -0.22]} color="#523E30" />
        </group>
      ))}

      {/* 02:15 AM Ticking Wall Clock on Rear Wall + Corkboard & Bookshelf */}
      <group position={[-0.25, 2.34, -3.08]}>
        <Cyl r={0.21} h={0.045} pos={[0, 0, 0]} rot={[Math.PI / 2, 0, 0]} color="#544234" />
        <mesh position={[0, 0, 0.026]} layers={LAYER_FX}>
          <circleGeometry args={[0.175, 20]} />
          <meshBasicMaterial color="#EAE3D4" />
        </mesh>
        {/* Clock hands pointing to 02:15 AM */}
        <Box size={[0.09, 0.016, 0.01]} pos={[0.04, 0.03, 0.03]} rot={[0, 0, 0.52]} color="#2A3038" />
        <Box size={[0.13, 0.012, 0.01]} pos={[0.06, 0.0, 0.032]} color="#2A3038" />
      </group>
      <WallPosterCluster pos={[1.18, 1.92, -3.08]} />
      <StuffedBookshelf pos={[-1.85, 0, -2.86]} w={1.24} h={2.08} />

      {/* Unmade Restless Single Bed Along Left Wall (x in [-3.1, -2.0], completely clear of center pacing path!) */}
      <group position={[-2.56, 0, -1.28]}>
        <Box size={[1.02, 0.36, 1.92]} pos={[0, 0.18, 0]} color="#5E4838" />
        <Box size={[0.94, 0.18, 1.84]} pos={[0, 0.42, 0]} color="#546882" />
        <Box size={[0.62, 0.13, 0.42]} pos={[0, 0.55, -0.64]} rot={[0, 0.12, 0]} color="#E6DFD0" />
        <Box size={[0.88, 0.12, 1.06]} pos={[0.08, 0.49, 0.32]} rot={[0, -0.14, 0]} color="#8A725E" />
      </group>

      {/* Small Low Tea Credenza on Rear Right (z = -2.62, clear of pacing corridor z = -0.85) */}
      <Box size={[1.12, 0.64, 0.44]} pos={[1.28, 0.32, -2.72]} color="#68503E" />
      <Cyl r={0.09} r2={0.07} h={0.16} pos={[1.12, 0.72, -2.72]} color="#B0BAC6" />
      <Box size={[0.26, 0.04, 0.32]} pos={[1.54, 0.66, -2.70]} color="#8C745C" />
      {/* Wall light switch, baseboard outlet, discarded slippers & coat hook on left wall */}
      <Box size={[0.03, 0.12, 0.08]} pos={[-3.18, 1.26, 0.18]} color="#DFD8CA" />
      <Box size={[0.03, 0.08, 0.12]} pos={[-3.18, 0.32, -0.24]} color="#D6CFC0" />
      <Box size={[0.06, 0.08, 0.62]} pos={[-3.18, 1.72, -2.18]} color="#5C4635" />
      <Box size={[0.14, 0.64, 0.28]} pos={[-3.10, 1.36, -2.12]} rot={[0.05, 0, 0]} color="#56687E" />
      <Box size={[0.12, 0.045, 0.25]} pos={[-1.82, 0.025, -0.36]} rot={[0, 0.32, 0]} color="#7E6450" />
      <Box size={[0.12, 0.045, 0.25]} pos={[-1.60, 0.025, -0.28]} rot={[0, -0.18, 0]} color="#7E6450" />

      {/* 6 Diagonal Golden Glare Stripes Projected Across the Attic Floor & Rear Wall (LAYER_FX) */}
      {[-1.75, -1.42, -1.08, -0.74, -0.40].map((gz, gIdx) => (
        <group key={`s11-glare-${gIdx}`}>
          <mesh position={[0.45, 0.012, gz]} rotation={[-Math.PI / 2, 0, 0.14]} layers={LAYER_FX}>
            <planeGeometry args={[3.85, 0.15]} />
            <meshBasicMaterial color="#FFD68A" transparent opacity={0.25} />
          </mesh>
          <mesh position={[-0.35 + gIdx * 0.42, 1.18, -3.09]} rotation={[0, 0, 0.18]} layers={LAYER_FX}>
            <planeGeometry args={[0.16, 1.65]} />
            <meshBasicMaterial color="#FFE09C" transparent opacity={0.16} />
          </mesh>
        </group>
      ))}
      <AtmosphericParticles3D variant="dust-motes" count={24} span={[5.0, 2.5, 3.8]} center={[0.6, 1.5, -1.1]} time={time} seed={4711} />
    </group>
  );
};
