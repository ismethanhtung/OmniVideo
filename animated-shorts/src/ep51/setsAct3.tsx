// EP51 Act III — Auteur Engine v3.1 (Inside Shuttered Kiosk, Phone Put-Down & Lantern Lift, Counter-Crowd Bridge, Stairwell Descent & Shared Umbrella)
// Topic: "Sự trả thù ngọt ngào của ‘Tâm lý đám đông vô tội’" (Deindividuation Reversal & Moral Agency)
// Shots 13, 14, 15, 16, 17, 18 (All 6 shots are bespoke 3D cinema & surreal mindscape sets)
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
  DeskClutterPack,
  DetailedCityWindow,
  DomeUmbrellaProp,
  LivedInBed,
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
import { POSES } from "../engine/ling/poseRig";

export const shutteredKioskDuskWorkbenchLook: Look = {
  ...chiaroscuroWallLook,
  fog: "#4B4A54",
  fogNear: 6.2,
  fogFar: 25,
  sun: { pos: [-1.6, 4.2, 3.8], color: "#C8DAF2", intensity: 1.28, shadow: 12 },
  hemi: { sky: "#8FA2BC", ground: "#524A48", intensity: 0.80 },
  ambient: 0.18,
  exposure: 0.99,
  bloom: 0.46,
  aperture: 0.42,
};

export const thirdFloorPhonePutDownLanternLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#485872",
  fogNear: 6.5,
  fogFar: 27,
  sun: { pos: [-2.4, 4.8, 3.2], color: "#F2CCA0", intensity: 1.38, shadow: 13 },
  hemi: { sky: "#8298BE", ground: "#544E58", intensity: 0.82 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.48,
  aperture: 0.38,
};

export const surrealMirrorBridgeCounterWalkLook: Look = {
  ...nostalgicDuskLook,
  fog: "#485870",
  fogNear: 7.0,
  fogFar: 30,
  sun: { pos: [-1.8, 5.4, 3.8], color: "#F6CE94", intensity: 1.38, shadow: 14 },
  hemi: { sky: "#8A9EB8", ground: "#485264", intensity: 0.81 },
  ambient: 0.18,
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.36,
};

export const rainyStairwellUmbrellaDescentLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#42546E",
  fogNear: 6.8,
  fogFar: 29,
  sun: { pos: [-2.6, 5.4, 3.0], color: "#EAC692", intensity: 1.38, shadow: 14 },
  hemi: { sky: "#748BAE", ground: "#485062", intensity: 0.81 },
  ambient: 0.18,
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.36,
};

export const rainyCourtyardSharedUmbrellaLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#40526C",
  fogNear: 6.6,
  fogFar: 28,
  sun: { pos: [1.8, 5.0, 3.2], color: "#F4CA8E", intensity: 1.40, shadow: 14 },
  hemi: { sky: "#748AAE", ground: "#464F62", intensity: 0.82 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.38,
};

export const surrealUmbrellaShieldEmberHailLook: Look = {
  ...chiaroscuroWallLook,
  fog: "#3E4D66",
  fogNear: 7.2,
  fogFar: 30,
  sun: { pos: [0.4, 5.2, 4.2], color: "#FFD294", intensity: 1.42, shadow: 14 },
  hemi: { sky: "#8298BC", ground: "#444C5E", intensity: 0.81 },
  ambient: 0.18,
  exposure: 0.99,
  bloom: 0.52,
  aperture: 0.36,
};

/** Hand-crafted Brass Storm Lantern Prop (reusable stationary or floor-placed warm beacon) */
export const BrassStormLanternUnit: React.FC<{ pos?: V3; scale?: number; lit?: boolean; intensity?: number }> = ({
  pos = [0, 0, 0],
  scale = 1,
  lit = true,
  intensity = 2.6,
}) => (
  <group position={pos} scale={[scale, scale, scale]}>
    <Cyl r={0.072} r2={0.082} h={0.045} pos={[0, 0.022, 0]} color="#8C6E46" />
    <Cyl r={0.068} r2={0.056} h={0.036} pos={[0, 0.195, 0]} color="#8C6E46" />
    <Cyl r={0.032} r2={0.016} h={0.032} pos={[0, 0.228, 0]} color="#765B38" />
    {/* Wire guard cages */}
    {[-0.062, 0.062].map((gx, gIdx) => (
      <Cyl key={`g-${gIdx}`} r={0.005} h={0.15} pos={[gx, 0.115, 0]} color="#624C30" />
    ))}
    {/* Wire bail carry ring */}
    <mesh position={[0, 0.24, 0]}>
      <torusGeometry args={[0.046, 0.005, 6, 16, Math.PI]} />
      <meshStandardMaterial color="#624C30" roughness={0.7} />
    </mesh>
    {/* Glowing glass chimney */}
    <mesh position={[0, 0.115, 0]} layers={LAYER_FX}>
      <cylinderGeometry args={[0.052, 0.056, 0.135, 14]} />
      <meshBasicMaterial color={lit ? "#FFF0C0" : "#7E8896"} transparent opacity={lit ? 0.92 : 0.45} />
    </mesh>
    {lit ? (
      <>
        <mesh position={[0, 0.115, 0]} layers={LAYER_FX}>
          <sphereGeometry args={[0.20, 14, 10]} />
          <meshBasicMaterial color="#FFD68A" transparent opacity={0.24} depthWrite={false} />
        </mesh>
        <pointLight position={[0, 0.14, 0.06]} color="#F8C87A" intensity={intensity} distance={5.2} decay={1.8} />
      </>
    ) : null}
  </group>
);

/** Shot 13 — Frame-Within-a-Frame Inside Bác Tâm's Shuttered Wooden Kiosk at Dusk (ZERO Workbench Clipping!) */
export const InsideShutteredKioskBrokenLanternSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      {/* Weathered wooden plank floor & timber kiosk walls */}
      <Box size={[6.8, 0.18, 5.4]} pos={[0, -0.09, -0.8]} color="#6E5642" />
      {Array.from({ length: 12 }).map((_, idx) => (
        <Box
          key={`kf-${idx}`}
          size={[0.016, 0.006, 5.0]}
          pos={[-2.8 + idx * 0.52, 0.003, -0.8]}
          color="#503D2E"
          shadow={false}
        />
      ))}
      <Box size={[6.8, 3.4, 0.16]} pos={[0, 1.7, -2.28]} color="#7D6450" />
      <Box size={[0.16, 3.4, 5.4]} pos={[-2.95, 1.7, -0.8]} color="#6E5744" />
      <Box size={[0.16, 3.4, 5.4]} pos={[2.95, 1.7, -0.8]} color="#705946" />
      {/* Exposed timber ceiling rafters */}
      {[-1.8, -0.6, 0.6, 1.8].map((rx, rIdx) => (
        <Box key={`raf-${rIdx}`} size={[0.12, 0.16, 5.2]} pos={[rx, 3.12, -0.8]} color="#5A4434" />
      ))}

      {/* FOREGROUND FRAME-WITHIN-A-FRAME SHUTTER SLATS (Strictly at |x| >= 1.58 so center lens view is 100% clear!) */}
      <group position={[0, 0, 0.76]}>
        <Box size={[0.92, 3.1, 0.08]} pos={[-2.04, 1.55, 0]} rot={[0, 0.12, 0]} color="#564232" />
        <Box size={[0.18, 2.8, 0.06]} pos={[-1.56, 1.42, 0.04]} rot={[0, 0.08, 0.03]} color="#68503E" />
        <Box size={[0.92, 3.1, 0.08]} pos={[2.08, 1.55, 0]} rot={[0, -0.12, 0]} color="#564232" />
        <Box size={[0.18, 2.8, 0.06]} pos={[1.60, 1.42, 0.04]} rot={[0, -0.08, -0.03]} color="#68503E" />
      </group>

      {/* STRICT ANTI-CLIPPING 4-LEGGED REPAIR WORKBENCH at [0.16, 0, -0.92], w = 1.36, d = 0.64 (back edge z = -1.24!) */}
      <group position={[0.16, 0, -0.92]}>
        <Box size={[1.36, 0.055, 0.64]} pos={[0, 0.73, 0]} color="#866A52" />
        <Box size={[0.58, 0.012, 0.38]} pos={[0, 0.762, 0.04]} color="#5E6E64" shadow={false} />
        {([-0.62, 0.62] as const).map((lx) =>
          ([-0.26, 0.26] as const).map((lz, zIdx) => (
            <Box key={`wb-leg-${lx}-${zIdx}`} size={[0.055, 0.71, 0.055]} pos={[lx, 0.355, lz]} color="#584333" />
          ))
        )}
        {/* Craftsman wooden stool at local z = -0.48 -> world z = -1.40 (Bác Tâm sits at [0.16, 0.10, -1.38], 14cm clear!) */}
        <Box size={[0.40, 0.045, 0.38]} pos={[0, 0.44, -0.48]} color="#68503E" />
        <Box size={[0.045, 0.42, 0.045]} pos={[-0.15, 0.22, -0.61]} color="#503C2E" />
        <Box size={[0.045, 0.42, 0.045]} pos={[0.15, 0.22, -0.61]} color="#503C2E" />
        <Box size={[0.045, 0.42, 0.045]} pos={[-0.15, 0.22, -0.35]} color="#503C2E" />
        <Box size={[0.045, 0.42, 0.045]} pos={[0.15, 0.22, -0.35]} color="#503C2E" />

        {/* Cracked brass storm lantern lying in two pieces on the green work mat + glue bottle + small pliers */}
        <Cyl r={0.055} h={0.11} pos={[-0.08, 0.81, 0.06]} rot={[0, 0.3, Math.PI * 0.46]} color="#8C6E46" />
        <Cyl r={0.046} h={0.09} pos={[0.08, 0.79, 0.08]} rot={[0.2, -0.4, Math.PI * 0.5]} color="#B8D0E4" />
        <Cyl r={0.024} r2={0.012} h={0.085} pos={[0.24, 0.80, 0.04]} color="#EAE2D2" />
        <Box size={[0.14, 0.016, 0.04]} pos={[-0.26, 0.77, 0.10]} rot={[0, 0.42, 0]} color="#687280" />
        {/* Articulated brass desk work-lamp casting warm pool on his hands */}
        <Cyl r={0.07} h={0.025} pos={[-0.48, 0.77, -0.14]} color="#4A4540" />
        <Cyl r={0.012} h={0.38} pos={[-0.44, 0.95, -0.10]} rot={[0, 0, -0.24]} color="#7A6244" />
        <mesh position={[-0.32, 1.12, -0.04]} rotation={[0.3, 0, -0.5]} castShadow>
          <sphereGeometry args={[0.11, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
          <meshStandardMaterial color="#6A7E72" roughness={0.85} side={THREE.DoubleSide} />
        </mesh>
        <pointLight position={[-0.26, 1.02, 0.02]} color="#F8CA80" intensity={2.7} distance={4.4} decay={1.8} />
      </group>

      {/* Back wall craftsman pegboard: tagged customer umbrellas, brass clock gears, wooden drawers & dried flowers */}
      <Box size={[2.36, 1.18, 0.04]} pos={[0.12, 1.72, -2.18]} color="#68503E" />
      {[-0.78, -0.42, 0.64, 0.96].map((ux, uIdx) => (
        <group key={`cust-umb-${uIdx}`} position={[ux, 1.98, -2.12]}>
          <DomeUmbrellaProp
            pos={[0, -0.68, 0]}
            folded={true}
            shaftLen={0.68}
            color={uIdx % 2 === 0 ? "#526C86" : "#8E5A4E"}
          />
          {/* Tiny cream paper customer tag tied to handle (no text!) */}
          <Box size={[0.045, 0.075, 0.008]} pos={[0.03, -0.62, 0.03]} rot={[0, 0, 0.18]} color="#EFE8DA" />
        </group>
      ))}
      {[-0.08, 0.22].map((gx, gIdx) => (
        <mesh key={`peg-gear-${gIdx}`} position={[gx, 1.82 - gIdx * 0.16, -2.14]}>
          <torusGeometry args={[0.09 - gIdx * 0.02, 0.014, 8, 18]} />
          <meshStandardMaterial color="#B8965C" roughness={0.65} />
        </mesh>
      ))}

      {/* Side wooden apothecary drawer chest, dented tin kettle & bundles of dried herbs hanging from rafters */}
      <group position={[-1.56, 0, -1.76]}>
        <Box size={[0.92, 1.12, 0.48]} pos={[0, 0.56, 0]} color="#6A523E" />
        {[0.24, 0.56, 0.88].map((dy, dIdx) => (
          <Box key={`drw-${dIdx}`} size={[0.80, 0.24, 0.04]} pos={[0, dy, 0.25]} color="#7D624C" />
        ))}
        <Cyl r={0.10} r2={0.08} h={0.16} pos={[0.12, 1.20, 0]} color="#9AA4AE" />
      </group>
      {[-0.95, -0.35, 0.85].map((hx, hIdx) => (
        <group key={`herb-${hIdx}`} position={[hx, 2.86, -1.52]}>
          <Cyl r={0.006} h={0.28} pos={[0, 0.14, 0]} color="#4E4236" />
          <Cyl r={0.045} r2={0.085} h={0.26} pos={[0, -0.10, 0]} color={hIdx === 1 ? "#C88264" : "#D6AE6C"} />
        </group>
      ))}

      <AtmosphericParticles3D
        variant="dust-motes"
        count={24}
        span={[3.8, 2.4, 2.8]}
        center={[0.1, 1.3, -1.0]}
        time={time}
        seed={5113}
      />
    </group>
  );
};

/** Shot 14 — Khánh's 3rd-Floor Room at Rainy Dusk: Putting Down the Glowing Phone & Lifting the Real Brass Lantern */
export const ThirdFloorStudyDeskPhonePutDownSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const phoneDim = Math.max(0.06, 0.30 * (1 - Math.min(1, u * 1.8)));
  return (
    <group>
      <Box size={[11.2, 0.20, 8.2]} pos={[0, -0.10, -0.5]} color="#846C58" />
      {Array.from({ length: 15 }).map((_, idx) => (
        <Box
          key={`k3-pl-${idx}`}
          size={[0.016, 0.005, 7.8]}
          pos={[-4.5 + idx * 0.64, 0.003, -0.5]}
          color="#5E4A3A"
          shadow={false}
        />
      ))}
      <Box size={[11.2, 3.75, 0.22]} pos={[0, 1.88, -2.48]} color="#A89D90" />
      <Box size={[0.22, 3.75, 8.2]} pos={[-4.65, 1.88, -0.5]} color="#9A8F82" />
      <Box size={[0.22, 3.75, 8.2]} pos={[4.65, 1.88, -0.5]} color="#9C9184" />
      <RoomTrim w={9.3} d={7.8} h={3.6} backZ={-2.48} leftX={-4.65} color="#6C5846" />

      {/* Courtyard-facing rainy evening window */}
      <DetailedCityWindow
        pos={[-0.35, 1.86, -2.34]}
        w={2.56}
        h={2.04}
        skyColor="#4E668A"
        curtainColor="#68768C"
        frameColor="#CFC8BC"
        isNight={true}
        sunMoonX={-0.64}
        sunMoonY={0.56}
      />

      {/* Left-center wooden study desk at [-0.88, 0, -1.34] (Khánh walks in front z = -0.46..-0.78 -> 100% clear!) */}
      <group position={[-0.88, 0, -1.34]}>
        <Box size={[1.38, 0.055, 0.64]} pos={[0, 0.74, 0]} color="#785E48" />
        {([-0.63, 0.63] as const).map((lx) =>
          ([-0.26, 0.26] as const).map((lz, zIdx) => (
            <Box key={`kd-leg-${lx}-${zIdx}`} size={[0.055, 0.72, 0.055]} pos={[lx, 0.36, lz]} color="#564232" />
          ))
        )}
        {/* Tucked desk chair behind desk */}
        <Box size={[0.42, 0.045, 0.40]} pos={[-0.12, 0.44, -0.44]} color="#644C3A" />
        <Box size={[0.38, 0.38, 0.04]} pos={[-0.12, 0.68, -0.62]} color="#644C3A" />
        <DeskClutterPack pos={[0.04, 0.77, -0.04]} time={time} />
        {/* Smartphone placed face-down on right corner of desk as cobalt glow fades out (`phoneGlow <= 0.30`) */}
        <Box size={[0.11, 0.018, 0.18]} pos={[0.48, 0.776, 0.14]} rot={[0, -0.18, 0]} color="#363E4A" />
        <pointLight position={[0.48, 0.88, 0.16]} color="#86B4EC" intensity={phoneDim} distance={1.9} decay={2.0} />
      </group>

      {/* Right-side entryway peg console at [1.24, 0, -1.56] with folded rain umbrella, coat hooks & warm doorway */}
      <group position={[1.24, 0, -1.56]}>
        <Box size={[0.96, 0.76, 0.44]} pos={[0, 0.38, 0]} color="#745A46" />
        <Box size={[1.02, 0.045, 0.48]} pos={[0, 0.78, 0.02]} color="#B6AA9A" />
        <DomeUmbrellaProp pos={[-0.32, 0.10, 0.26]} rot={[0.12, 0, -0.16]} folded={true} shaftLen={0.76} color="#4A627A" />
        {/* Wooden wall peg rail above console with woven scarf & jacket */}
        <Box size={[1.08, 0.09, 0.04]} pos={[0, 1.68, -0.78]} color="#6A523E" />
        <Box size={[0.26, 0.58, 0.12]} pos={[-0.28, 1.34, -0.72]} rot={[0, 0, 0.05]} color="#5C7086" />
        <Box size={[0.12, 0.48, 0.08]} pos={[0.24, 1.38, -0.72]} rot={[0, 0, -0.06]} color="#566D84" />
      </group>

      {/* Room perimeter richness: LivedInBed on far left, StuffedBookshelf, WardrobeCabinet on far right, AC, posters, slippers */}
      <LivedInBed pos={[-3.05, 0, -1.18]} rotY={0} seed={514} />
      <StuffedBookshelf pos={[-2.28, 0, -2.12]} w={1.08} h={2.04} />
      <WardrobeCabinet pos={[3.08, 0, -1.82]} rotY={-0.18} seed={514} />
      <WallPosterCluster pos={[1.26, 2.28, -2.35]} />
      <WallACUnit pos={[-2.42, 2.94, -2.32]} />
      <Box size={[2.24, 0.016, 1.44]} pos={[0.12, 0.008, -0.68]} color="#8E8072" shadow={false} />
      <group position={[1.88, 0.025, -1.24]} rotation={[0, -0.24, 0]}>
        <Box size={[0.11, 0.04, 0.24]} pos={[-0.075, 0, 0]} color="#586E84" />
        <Box size={[0.11, 0.04, 0.24]} pos={[0.075, 0, 0]} color="#586E84" />
      </group>
    </group>
  );
};

/** Shot 15 — Surreal Mindscape #4: Walking Counter-Current With a Warm Lantern Past Grey Screen-Bearing Crowd on Mirror Bridge */
export const SurrealPaperMaskShatterMirrorBridgeSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      <mesh position={[0, 7.4, -18.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#465876" />
      </mesh>
      <SurrealMirrorWaterFloor
        time={time}
        color="#364860"
        rippleCenters={[
          [-0.6, -0.6],
          [1.4, -1.8],
          [-2.2, -2.4],
        ]}
        paperBoats={[
          { pos: [-1.85, 0, 0.42], rotY: 0.35, glow: "#FFD894" },
          { pos: [1.95, 0, 0.56], rotY: -0.25, glow: "#FFD894" },
        ]}
      />
      <SurrealFloatingFrames time={time} seed={5115} count={7} warmColor="#F2CA8C" />

      {/* Elevated weathered stone-and-timber causeway bridge (y = 0.08, z in [-1.68, -0.18]) */}
      <Box size={[13.6, 0.14, 1.54]} pos={[0, 0.02, -0.92]} color="#6A7688" />
      {Array.from({ length: 24 }).map((_, pIdx) => (
        <Box
          key={`br-pl-${pIdx}`}
          size={[0.48, 0.03, 1.44]}
          pos={[-6.2 + pIdx * 0.54, 0.095, -0.92]}
          color={pIdx % 2 === 0 ? "#78624E" : "#6C5644"}
        />
      ))}
      {/* Low stone bridge posts along the back edge ONLY (z = -1.64 -> ZERO front occlusion!) */}
      {Array.from({ length: 9 }).map((_, bIdx) => (
        <group key={`bpost-${bIdx}`} position={[-5.6 + bIdx * 1.4, 0.08, -1.64]}>
          <Box size={[0.16, 0.54, 0.16]} pos={[0, 0.27, 0]} color="#5E6A7C" />
          <Box size={[0.20, 0.06, 0.20]} pos={[0, 0.56, 0]} color="#727E90" />
        </group>
      ))}

      {/* Rear lane (z = -1.28) of 9 uniform matte-grey blank figures all facing right (+X) holding cold blue screen tablets */}
      {Array.from({ length: 9 }).map((_, nIdx) => {
        const nx = -4.2 + nIdx * 1.06;
        return (
          <group key={`crowd-mask-${nIdx}`}>
            <ProceduralNPC
              pos={[nx, 0.08, -1.28]}
              rotY={Math.PI / 2}
              seed={710 + nIdx * 9}
              poseOverride={POSES.holdBoulder}
              isBlank={true}
              time={time}
            />
            <group position={[nx + 0.30, 0.90, -1.28]} rotation={[0, Math.PI / 2, -0.18]}>
              <Box size={[0.14, 0.22, 0.02]} pos={[0, 0, 0]} color="#48566A" />
              <mesh position={[0, 0, 0.014]} layers={LAYER_FX}>
                <planeGeometry args={[0.11, 0.18]} />
                <meshBasicMaterial color="#8AB8EE" transparent opacity={0.72} />
              </mesh>
            </group>
          </group>
        );
      })}

      <AtmosphericParticles3D
        variant="snow"
        count={32}
        span={[9.2, 4.2, 6.4]}
        center={[0, 2.3, -1.2]}
        time={time}
        seed={5116}
      />
    </group>
  );
};

/** Shot 16 — Open-Air Rainy Apartment Concrete Stairwell Descent (Back-side handrail ONLY -> ZERO Camera Occlusion!) */
export const RainyExteriorStairwellUmbrellaDescentSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      <mesh position={[0, 7.6, -18.0]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#445878" />
      </mesh>
      {/* Wet courtyard ground & stone tiles */}
      <Box size={[14.2, 0.24, 10.6]} pos={[0, -0.12, -1.6]} color="#5E6A7C" />
      {Array.from({ length: 9 }).map((_, idx) => (
        <Box
          key={`st-tile-${idx}`}
          size={[1.24, 0.014, 2.8]}
          pos={[-4.2 + idx * 1.18, 0.007, -0.4]}
          color={idx % 2 === 0 ? "#687488" : "#586476"}
          shadow={false}
        />
      ))}

      {/* Back apartment stairwell wall at z = -2.35 + background courtyard wing at z = -5.4 */}
      <Box size={[6.8, 6.4, 0.36]} pos={[-1.05, 3.2, -2.35]} color="#768294" />
      <UrbanApartmentFacade pos={[2.6, 4.4, -5.2]} width={9.2} height={8.4} seed={5116} isNight={true} floors={3} cols={4} />
      <OverheadWires y={6.2} spanX={9.8} zPositions={[-3.2, -4.5]} sag={0.34} />

      {/* Upper concrete landing on left (x in [-3.4, -1.08], y = 0.84, z in [-2.18, -1.04]) */}
      <Box size={[2.36, 0.84, 1.14]} pos={[-2.26, 0.42, -1.61]} color="#6E7A8C" />
      {/* 7 stepped terrazzo concrete treads descending from x = -1.08 (y = 0.78) to x = +0.18 (y = 0.08) */}
      {Array.from({ length: 7 }).map((_, sIdx) => {
        const sh = 0.78 - sIdx * 0.11;
        const sx = -0.98 + sIdx * 0.19;
        return (
          <Box
            key={`step-${sIdx}`}
            size={[0.21, sh, 1.12]}
            pos={[sx, sh / 2, -1.60]}
            color={sIdx % 2 === 0 ? "#7C889A" : "#707C8E"}
          />
        );
      })}
      {/* Back-side wrought-iron balustrade at z = -2.12 (NEVER between camera and descending hero!) */}
      <Cyl r={0.020} h={1.56} pos={[-1.48, 1.62, -2.12]} rot={[0, 0, -Math.PI / 2 + 0.52]} color="#3E4654" />
      <Cyl r={0.020} h={2.28} pos={[-2.32, 1.66, -2.12]} rot={[0, 0, Math.PI / 2]} color="#3E4654" />
      {[-3.1, -2.3, -1.5, -0.7, 0.1].map((px, pIdx) => {
        const baseH = px < -1.1 ? 0.84 : Math.max(0.08, 0.78 - ((px + 1.0) / 1.2) * 0.70);
        return (
          <Cyl key={`bal-${pIdx}`} r={0.014} h={0.82} pos={[px, baseH + 0.41, -2.12]} color="#464F5E" />
        );
      })}

      {/* Warm bulkhead wall sconce above stairwell landing + row of metal apartment mailboxes & electric meters */}
      <group position={[-2.18, 2.24, -2.14]}>
        <Box size={[0.18, 0.26, 0.12]} pos={[0, 0, 0]} color="#4E5664" />
        <mesh position={[0, 0, 0.07]} layers={LAYER_FX}>
          <sphereGeometry args={[0.065, 10, 8]} />
          <meshBasicMaterial color="#FFF0C2" />
        </mesh>
        <pointLight position={[0, -0.06, 0.22]} color="#F8C87C" intensity={2.4} distance={5.2} decay={1.8} />
      </group>
      <group position={[-3.08, 1.48, -2.15]}>
        {[0, 1, 2, 3].map((mIdx) => (
          <Box
            key={`mbox-${mIdx}`}
            size={[0.20, 0.28, 0.10]}
            pos={[mIdx * 0.22, 0, 0]}
            color={mIdx % 2 === 0 ? "#68788A" : "#7A8898"}
          />
        ))}
      </group>
      {/* Galvanized vertical rain downspout pipe, mounting brackets & cast-iron courtyard drain grate */}
      <group position={[1.42, 0, -2.14]}>
        <Cyl r={0.042} h={5.8} pos={[0, 2.9, 0]} color="#687484" />
        {[0.8, 2.2, 3.6, 5.0].map((by, bIdx) => (
          <Box key={`pipe-br-${bIdx}`} size={[0.14, 0.04, 0.10]} pos={[0, by, -0.02]} color="#485260" />
        ))}
        <Box size={[0.36, 0.02, 0.36]} pos={[0, 0.01, 0.22]} color="#444E5C" shadow={false} />
      </group>

      {/* Parked bicycle tucked dry under the stairwell overhang + rain puddle ripples in courtyard */}
      <VintageBicycleProp pos={[-2.24, 0, -0.68]} rotY={0.18} frameColor="#587086" hasCrate={true} />
      <PainterlyTree pos={[3.65, 0, -3.45]} seed={516} mood="rainy" scale={0.96} time={time} />
      {[
        [0.62, -0.46],
        [1.54, -0.92],
      ].map(([rx, rz], rIdx) => {
        const p = ((time * 0.7 + rIdx * 0.5) % 1);
        return (
          <group key={`st-pud-${rIdx}`} position={[rx, 0.012, rz]}>
            <mesh rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
              <circleGeometry args={[0.56, 22]} />
              <meshBasicMaterial color="#78A0CC" transparent opacity={0.22} />
            </mesh>
            <mesh position={[0, 0.003, 0]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
              <ringGeometry args={[0.08 + p * 0.42, 0.105 + p * 0.42, 24]} />
              <meshBasicMaterial color="#DCEAF8" transparent opacity={(1 - p) * 0.42} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
};

/** Shot 17 — Rainy Courtyard Outside Shattered Kiosk: Shared Umbrella Shelter & High Cobalt Windows Dimming in Shame */
export const RainyCourtyardSharedUmbrellaShelterSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  return (
    <group>
      <mesh position={[0, 7.6, -17.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#435776" />
      </mesh>
      <Box size={[13.6, 0.24, 10.8]} pos={[0, -0.12, -1.6]} color="#5C687A" />
      {Array.from({ length: 8 }).map((_, rIdx) =>
        Array.from({ length: 7 }).map((__, cIdx) => (
          <Box
            key={`sh-cob-${rIdx}-${cIdx}`}
            size={[1.10, 0.014, 0.88]}
            pos={[-3.3 + cIdx * 1.12, 0.007, -4.1 + rIdx * 0.94]}
            color={(rIdx + cIdx) % 2 === 0 ? "#687488" : "#566274"}
            shadow={false}
          />
        ))
      )}

      {/* High courtyard apartment wall behind kiosk: several cobalt windows turn dark once Khánh shelters Bác Tâm (u > 0.48)! */}
      <Box size={[10.6, 8.4, 0.44]} pos={[0, 4.2, -4.85]} color="#647084" />
      {[0, 1].map((fl) =>
        [-3.0, -1.0, 1.0, 3.0].map((wx, idx) => {
          const turnsOff = (idx === 1 || idx === 2) && u > 0.48 + fl * 0.10;
          return (
            <group key={`sh-win-${fl}-${idx}`} position={[wx, 3.15 + fl * 2.05, -4.58]}>
              <Box size={[1.16, 1.30, 0.14]} pos={[0, 0, 0]} color="#5A6678" />
              <mesh position={[0, 0, 0.08]} layers={LAYER_FX}>
                <planeGeometry args={[1.0, 1.14]} />
                <meshBasicMaterial
                  color={turnsOff ? "#3A4658" : "#7EA8DA"}
                  transparent
                  opacity={turnsOff ? 0.42 : 0.78}
                />
              </mesh>
              {!turnsOff ? (
                <pointLight position={[0, 0, 0.26]} color="#86B4EC" intensity={0.26} distance={2.4} decay={2.0} />
              ) : null}
            </group>
          );
        })
      )}

      {/* Damaged wooden kiosk frame in background at [0.32, 0, -2.18] */}
      <group position={[0.32, 0, -2.18]}>
        <Box size={[2.28, 0.06, 1.54]} pos={[0, 0.03, -0.16]} color="#6C5442" />
        <Box size={[0.09, 2.26, 0.09]} pos={[-1.04, 1.15, 0.44]} color="#564232" />
        <Box size={[0.09, 2.26, 0.09]} pos={[1.04, 1.15, 0.44]} color="#564232" />
        <Box size={[2.16, 2.16, 0.10]} pos={[0, 1.13, -0.82]} color="#745C48" />
        <Box size={[1.46, 0.055, 0.54]} pos={[0, 0.73, 0]} color="#826650" />
        <Box size={[0.055, 0.71, 0.055]} pos={[-0.66, 0.36, 0.22]} color="#564232" />
        <Box size={[0.055, 0.71, 0.055]} pos={[0.66, 0.36, 0.22]} color="#564232" />
      </group>

      {/* Warm brass storm lantern resting on wooden crate at [-0.72, 0, -1.48], illuminating the two figures in the rain */}
      <Box size={[0.44, 0.34, 0.38]} pos={[-0.72, 0.17, -1.48]} rot={[0, 0.18, 0]} color="#7A604A" />
      <BrassStormLanternUnit pos={[-0.72, 0.34, -1.48]} lit={true} intensity={3.1} />

      {/* Wet scattered wooden slats & dried flower stems on cobblestones in front of kneeling Bác Tâm */}
      <Box size={[0.62, 0.035, 0.12]} pos={[0.58, 0.02, -0.78]} rot={[0, -0.34, 0]} color="#8C5A4C" />
      <Box size={[0.54, 0.035, 0.11]} pos={[0.24, 0.02, -0.72]} rot={[0, 0.42, 0]} color="#B8A890" />
      <mesh position={[0.48, 0.035, -0.66]}>
        <sphereGeometry args={[0.052, 8, 8]} />
        <meshStandardMaterial color="#DFB670" roughness={0.94} />
      </mesh>
      <StreetLampProp pos={[-3.35, 0, -3.15]} rotY={0.7} height={4.1} lit={false} />
      <OverheadWires y={6.4} spanX={9.6} zPositions={[-2.6, -4.0]} sag={0.34} />
      {/* Side courtyard wing walls, stacked repair crates & rain-rippled puddles around the shared umbrella */}
      <Box size={[0.42, 8.2, 7.6]} pos={[-4.75, 4.1, -1.6]} color="#5A667A" />
      <Box size={[0.42, 8.2, 7.6]} pos={[4.75, 4.1, -1.6]} color="#5E6A7E" />
      <PainterlyTree pos={[3.55, 0, -3.35]} seed={517} mood="rainy" scale={0.94} time={time} />
      {[
        [-0.96, -0.52],
        [1.12, -0.58],
      ].map(([rx, rz], rIdx) => {
        const p = ((time * 0.68 + rIdx * 0.5) % 1);
        return (
          <group key={`umb-pud-${rIdx}`} position={[rx, 0.012, rz]}>
            <mesh rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
              <circleGeometry args={[0.54, 22]} />
              <meshBasicMaterial color="#7AA2CE" transparent opacity={0.22} />
            </mesh>
            <mesh position={[0, 0.003, 0]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
              <ringGeometry args={[0.08 + p * 0.42, 0.105 + p * 0.42, 24]} />
              <meshBasicMaterial color="#E6CFA8" transparent opacity={(1 - p) * 0.42} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
};

/** Shot 18 — Surreal Mindscape #5: Single Warm Umbrella Shield Dissolving Cold Stone Hail Into Golden Fireflies Over Mirror Sea */
export const SurrealSingleUmbrellaDeflectingEmberHailSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  return (
    <group>
      <mesh position={[0, 7.4, -18.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#415372" />
      </mesh>
      <SurrealMirrorWaterFloor
        time={time}
        color="#354760"
        rippleCenters={[
          [0.08, -1.02],
          [-1.9, -2.2],
          [2.1, -2.0],
        ]}
        paperBoats={[
          { pos: [-1.45, 0, -0.45], rotY: 0.4, glow: "#FFD894" },
          { pos: [1.58, 0, -0.52], rotY: -0.35, glow: "#FFD894" },
        ]}
      />
      <SurrealFloatingFrames time={time} seed={5118} count={8} warmColor="#F4CE90" />

      {/* Circular shallow wooden sanctuary platform at [0.10, 0.04, -1.02] */}
      <Cyl r={1.26} r2={1.34} h={0.08} pos={[0.10, 0.04, -1.02]} color="#765E4A" />
      <BrassStormLanternUnit pos={[-0.58, 0.08, -1.16]} lit={true} intensity={2.9} />

      {/* Soft translucent golden sanctuary dome halo around the shared umbrella (LAYER_FX -> zero hard edges!) */}
      <mesh position={[0.14, 1.15, -1.02]} layers={LAYER_FX}>
        <sphereGeometry args={[1.38 + u * 0.14, 22, 16, 0, Math.PI * 2, 0, Math.PI * 0.56]} />
        <meshBasicMaterial color="#FFD892" transparent opacity={0.13} depthWrite={false} side={THREE.DoubleSide} />
      </mesh>

      {/* Cold blue-slate pebble hail above y = 2.4 dissolving into warm golden fireflies around the umbrella! */}
      {Array.from({ length: 24 }).map((_, hIdx) => {
        const p = ((time * 0.38 + hIdx / 24) % 1);
        const hx = -2.8 + (hIdx % 8) * 0.78 + Math.sin(hIdx * 1.9) * 0.22;
        const hz = -1.02 + ((Math.floor(hIdx / 8) - 1) * 0.95);
        const hy = 4.6 - p * 2.55;
        const nearShield = Math.hypot(hx - 0.14, hz + 1.02) < 1.45 && hy < 2.65;
        return (
          <mesh key={`hail-${hIdx}`} position={[hx, hy, hz]} layers={LAYER_FX}>
            <sphereGeometry args={[nearShield ? 0.032 : 0.038, 8, 8]} />
            <meshBasicMaterial
              color={nearShield ? "#FFE296" : "#8AB4E6"}
              transparent
              opacity={nearShield ? 0.82 : 0.64}
              depthWrite={false}
            />
          </mesh>
        );
      })}

      <AtmosphericParticles3D
        variant="fireflies"
        count={34}
        span={[5.8, 3.2, 4.8]}
        center={[0.1, 1.4, -1.0]}
        time={time}
        seed={5119}
      />
    </group>
  );
};
