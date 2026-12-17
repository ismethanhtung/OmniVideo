// EP51 Act I — Auteur Engine v3.1 (Midnight Four-Sided Courtyard Well, Cozy Kettle Room Pebble Flick & Meteor Funnel)
// Topic: "Sự trả thù ngọt ngào của ‘Tâm lý đám đông vô tội’: Khi 100 người cùng ném một viên sỏi nhỏ"
// Shots 01, 02, 04, 05, 06 (Shot 03 is <PsychologyConceptPlate motif="hundred-innocent-pebbles" />)
import React from "react";
import * as THREE from "three";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look, type V3 } from "../engine/Stage";
import {
  chiaroscuroWallLook,
  lonelyNightRoomLook,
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
  SurrealMirrorWaterFloor,
  UrbanApartmentFacade,
  VintageBicycleProp,
  WallACUnit,
  WallPosterCluster,
} from "../engine/ling/decor3d";

export const midnightCourtyardWellCraneLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#435570",
  fogNear: 7.5,
  fogFar: 32,
  sun: { pos: [-2.8, 6.4, 3.6], color: "#C6DCF8", intensity: 1.34, shadow: 15 },
  hemi: { sky: "#7C94BC", ground: "#4C5262", intensity: 0.82 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.48,
  aperture: 0.36,
};

export const cozyKettleRoomCobaltWindowLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#4B5B74",
  fogNear: 6.4,
  fogFar: 26,
  sun: { pos: [-2.4, 4.6, 3.0], color: "#F2CFA0", intensity: 1.38, shadow: 12 },
  hemi: { sky: "#8A9EC0", ground: "#58505A", intensity: 0.83 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.46,
  aperture: 0.40,
};

export const splitBalconyGridPebbleLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#465874",
  fogNear: 7.0,
  fogFar: 30,
  sun: { pos: [1.8, 5.4, 3.8], color: "#C8DEF8", intensity: 1.36, shadow: 14 },
  hemi: { sky: "#8098BE", ground: "#505464", intensity: 0.82 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.48,
  aperture: 0.36,
};

export const surrealMeteorFunnelWaterLook: Look = {
  ...chiaroscuroWallLook,
  fog: "#3D4B63",
  fogNear: 7.2,
  fogFar: 30,
  sun: { pos: [0.6, 5.2, 4.2], color: "#F4CA92", intensity: 1.32, shadow: 14 },
  hemi: { sky: "#7B90B4", ground: "#444C5E", intensity: 0.80 },
  ambient: 0.18,
  exposure: 0.99,
  bloom: 0.52,
  aperture: 0.35,
};

export const courtyardAwningShatterRainLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#40526C",
  fogNear: 6.6,
  fogFar: 28,
  sun: { pos: [-2.2, 5.2, 2.8], color: "#E6C490", intensity: 1.36, shadow: 14 },
  hemi: { sky: "#7288AA", ground: "#464F62", intensity: 0.81 },
  ambient: 0.18,
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.38,
};

/** Soft rounded enamel dome lamp with warm bulb & gentle halo (zero cone triangles) */
const EnamelDomeLampUnit: React.FC<{ pos: V3; cordLen?: number; lightIntensity?: number }> = ({
  pos,
  cordLen = 0.64,
  lightIntensity = 2.6,
}) => (
  <group position={pos}>
    <Cyl r={0.048} h={0.028} pos={[0, cordLen, 0]} color="#4A4540" />
    <Cyl r={0.008} h={cordLen} pos={[0, cordLen / 2, 0]} color="#363432" />
    <mesh position={[0, 0, 0]} castShadow>
      <sphereGeometry args={[0.21, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.52]} />
      <meshStandardMaterial color="#6A7C70" roughness={0.86} side={THREE.DoubleSide} />
    </mesh>
    <mesh position={[0, -0.025, 0]} layers={LAYER_FX}>
      <sphereGeometry args={[0.056, 12, 10]} />
      <meshBasicMaterial color="#FFF2C8" />
    </mesh>
    <mesh position={[0, -0.05, 0]} layers={LAYER_FX}>
      <sphereGeometry args={[0.24, 14, 10]} />
      <meshBasicMaterial color="#FFD894" transparent opacity={0.22} depthWrite={false} />
    </mesh>
    <pointLight position={[0, -0.12, 0]} color="#F8C87E" intensity={lightIntensity} distance={5.6} decay={1.8} />
  </group>
);

/** Reusable cobalt screen-lit apartment window bay with iron security grille, AC condenser & drying towels (`phoneGlow <= 0.32`) */
const CourtyardCobaltWindowBay: React.FC<{
  pos: V3;
  rotY?: number;
  litMode: "cobalt" | "warm" | "dim";
  hasLaundry?: boolean;
  hasAC?: boolean;
  seed: number;
  time: number;
}> = ({ pos, rotY = 0, litMode, hasLaundry = false, hasAC = false, seed, time }) => {
  const screenPulse = 0.84 + 0.14 * Math.sin(time * 2.6 + seed * 1.7);
  const paneColor = litMode === "cobalt" ? "#7EA8DA" : litMode === "warm" ? "#E8BE7A" : "#3E4B5E";
  const sway = Math.sin(time * 1.5 + seed) * 0.05;
  return (
    <group position={pos} rotation={[0, rotY, 0]}>
      <Box size={[1.18, 1.34, 0.14]} pos={[0, 0, 0]} color="#5E6A7C" />
      <Box size={[1.30, 0.10, 0.24]} pos={[0, -0.70, 0.07]} color="#768294" />
      <Box size={[1.26, 0.09, 0.18]} pos={[0, 0.70, 0.04]} color="#6C788A" />
      <mesh position={[0, 0, 0.08]} layers={LAYER_FX}>
        <planeGeometry args={[1.02, 1.18]} />
        <meshBasicMaterial
          color={paneColor}
          transparent
          opacity={litMode === "dim" ? 0.45 : 0.78 * screenPulse}
        />
      </mesh>
      {/* Iron security cage bars (song sắt chung cư) */}
      {[-0.38, -0.19, 0, 0.19, 0.38].map((bx, bIdx) => (
        <Cyl key={`bar-${bIdx}`} r={0.010} h={1.24} pos={[bx, 0, 0.15]} color="#343C48" />
      ))}
      <Box size={[1.10, 0.024, 0.024]} pos={[0, 0.18, 0.15]} color="#343C48" />
      <Box size={[1.10, 0.024, 0.024]} pos={[0, -0.24, 0.15]} color="#343C48" />
      {litMode === "cobalt" ? (
        <pointLight position={[0, 0, 0.28]} color="#88B6EC" intensity={0.30} distance={2.6} decay={2.0} />
      ) : null}
      {hasLaundry ? (
        <group position={[0, -0.18, 0.22]} rotation={[sway, 0, 0]}>
          <Cyl r={0.008} h={1.06} pos={[0, 0.22, 0]} rot={[0, 0, Math.PI / 2]} color="#464E5A" />
          <Box size={[0.24, 0.38, 0.024]} pos={[-0.28, 0.02, 0]} color="#5C7894" />
          <Box size={[0.22, 0.32, 0.024]} pos={[0.04, 0.05, 0]} color="#C8B89E" />
          <Box size={[0.24, 0.36, 0.024]} pos={[0.32, 0.03, 0]} color="#A8685A" />
        </group>
      ) : null}
      {hasAC ? (
        <group position={[0.84, -0.16, 0.16]}>
          <Box size={[0.46, 0.34, 0.24]} pos={[0, 0, 0]} color="#AFB6C0" />
          <Cyl r={0.11} h={0.03} pos={[-0.06, 0, 0.12]} rot={[Math.PI / 2, 0, 0]} color="#48505E" />
          <Box size={[0.48, 0.03, 0.26]} pos={[0, -0.19, 0]} color="#525A68" />
        </group>
      ) : null}
    </group>
  );
};

/** Uncle Tâm's small wooden flower & umbrella-repair kiosk at the courtyard bottom (open 4-post counter -> ZERO clipping!) */
const WoodenFlowerUmbrellaKioskUnit: React.FC<{
  pos: V3;
  time: number;
  shattered?: boolean;
  u?: number;
}> = ({ pos, time, shattered = false, u = 0 }) => {
  const collapse = shattered ? 0.65 + 0.35 * Math.min(1, u * 1.4) : 0;
  const lanternFlicker = shattered ? 0.45 + 0.25 * Math.sin(time * 9.0) : 1.0;
  return (
    <group position={pos}>
      {/* Raised wooden duckboard floor platform */}
      <Box size={[2.36, 0.06, 1.72]} pos={[0, 0.03, -0.22]} color="#6E5542" />
      {/* 4 corner timber posts holding high pitched awning at y = 2.34 (well above sightlines!) */}
      <Box size={[0.09, 2.32, 0.09]} pos={[-1.08, 1.18, 0.46]} color="#5C4534" />
      <Box size={[0.09, 2.32, 0.09]} pos={[1.08, 1.18, 0.46]} color="#5C4534" />
      <Box size={[0.09, 2.54, 0.09]} pos={[-1.08, 1.29, -0.96]} color="#5C4534" />
      <Box size={[0.09, 2.54, 0.09]} pos={[1.08, 1.29, -0.96]} color="#5C4534" />
      {/* Back wooden slat wall at z = -0.98 (well behind seated character at local z = -0.41 -> world z = -2.26!) */}
      <Box size={[2.24, 2.18, 0.07]} pos={[0, 1.14, -0.98]} color="#785E4A" />
      {Array.from({ length: 7 }).map((_, sIdx) => (
        <Box
          key={`back-slat-${sIdx}`}
          size={[0.025, 2.14, 0.02]}
          pos={[-0.96 + sIdx * 0.32, 1.14, -0.93]}
          color="#584333"
          shadow={false}
        />
      ))}
      {/* Wall shelf on back slat wall with customer umbrellas & dried flower jars */}
      <Box size={[1.88, 0.045, 0.22]} pos={[0, 1.62, -0.84]} color="#664E3C" />
      {[-0.68, -0.36, 0.38, 0.72].map((jx, jIdx) => (
        <group key={`jar-${jIdx}`} position={[jx, 1.66, -0.84]}>
          <Cyl r={0.055} r2={0.048} h={0.16} pos={[0, 0.08, 0]} color={jIdx % 2 === 0 ? "#B89A78" : "#7E9488"} />
          <Cyl r={0.012} h={0.22} pos={[-0.01, 0.20, 0]} rot={[0, 0, 0.14]} color="#D6AF6E" />
          <Cyl r={0.012} h={0.20} pos={[0.02, 0.19, 0]} rot={[0, 0, -0.16]} color="#C2785C" />
        </group>
      ))}
      {/* Hanging folded customer umbrellas waiting for repair */}
      {[-0.82, 0.84].map((ux, uIdx) => (
        <group key={`umb-hang-${uIdx}`} position={[ux, 1.48, -0.88]}>
          <Cyl r={0.032} r2={0.012} h={0.56} pos={[0, -0.28, 0]} color={uIdx === 0 ? "#4E6882" : "#8E584E"} />
          <Cyl r={0.008} h={0.12} pos={[0, 0.04, 0]} color="#5A4232" />
        </group>
      ))}

      {/* Open 4-post wooden repair counter at local z = 0 (world z = -1.85), w = 1.48, d = 0.54 (back edge local -0.27 = world -2.12!) */}
      <Box size={[1.48, 0.055, 0.54]} pos={[0, 0.73, 0]} color="#856852" />
      {([-0.68, 0.68] as const).map((lx) =>
        ([-0.22, 0.22] as const).map((lz, zIdx) => (
          <Box key={`cleg-${lx}-${zIdx}`} size={[0.055, 0.71, 0.055]} pos={[lx, 0.36, lz]} color="#5C4636" />
        ))
      )}
      {/* Low wooden stool behind counter at local z = -0.43 (world z = -2.28; hero sits at world z = -2.26 -> 14cm clear!) */}
      <Box size={[0.38, 0.045, 0.36]} pos={[0, 0.44, -0.43]} color="#6A503E" />
      <Box size={[0.045, 0.42, 0.045]} pos={[-0.14, 0.22, -0.56]} color="#523E30" />
      <Box size={[0.045, 0.42, 0.045]} pos={[0.14, 0.22, -0.56]} color="#523E30" />
      <Box size={[0.045, 0.42, 0.045]} pos={[-0.14, 0.22, -0.30]} color="#523E30" />
      <Box size={[0.045, 0.42, 0.045]} pos={[0.14, 0.22, -0.30]} color="#523E30" />

      {/* Countertop tools: brass magnifying stand, spool of thread, small tin oil can & flower vase */}
      <Box size={[0.22, 0.016, 0.16]} pos={[-0.18, 0.766, 0.02]} color="#B6A894" />
      <Cyl r={0.036} h={0.09} pos={[0.32, 0.80, -0.06]} color="#8C6E52" />
      <Cyl r={0.048} r2={0.036} h={0.14} pos={[-0.52, 0.82, 0.08]} color="#94A89E" />
      <mesh position={[-0.52, 0.94, 0.08]}>
        <sphereGeometry args={[0.075, 10, 8]} />
        <meshStandardMaterial color="#DFB874" roughness={0.92} />
      </mesh>

      {/* Side wooden flower buckets along front-right of kiosk */}
      {!shattered ? (
        <group position={[0.92, 0.06, 0.28]}>
          <Cyl r={0.14} r2={0.11} h={0.28} pos={[0, 0.14, 0]} color="#7D6450" />
          <mesh position={[-0.04, 0.34, 0.02]}>
            <sphereGeometry args={[0.11, 10, 8]} />
            <meshStandardMaterial color="#E0B670" roughness={0.94} />
          </mesh>
          <mesh position={[0.06, 0.32, -0.04]}>
            <sphereGeometry args={[0.09, 10, 8]} />
            <meshStandardMaterial color="#C87A62" roughness={0.94} />
          </mesh>
        </group>
      ) : null}

      {/* Pitched striped wooden-slat awning (intact at y=2.42 OR splintered & sagging when shattered) */}
      <group
        position={[0, 2.42 - collapse * 0.62, -0.20 + collapse * 0.18]}
        rotation={[0.18 + collapse * 0.38, 0, -collapse * 0.26]}
      >
        {Array.from({ length: 8 }).map((_, aIdx) => {
          const brokenDrop = shattered && (aIdx === 3 || aIdx === 4) ? -0.34 : 0;
          const brokenTilt = shattered && aIdx >= 3 && aIdx <= 5 ? (aIdx - 3.5) * 0.24 : 0;
          return (
            <Box
              key={`awn-${aIdx}`}
              size={[0.29, 0.045, 1.66]}
              pos={[-1.02 + aIdx * 0.29, brokenDrop, 0]}
              rot={[brokenTilt, 0, brokenTilt * 0.6]}
              color={aIdx % 2 === 0 ? "#8C584A" : "#C8B89E"}
            />
          );
        })}
      </group>

      {/* Warm brass kiosk lantern hanging from front-right beam */}
      <group position={[0.78, 1.98 - collapse * 0.38, 0.38]}>
        <Cyl r={0.008} h={0.24} pos={[0, 0.12, 0]} color="#3A3632" />
        <Cyl r={0.075} r2={0.062} h={0.16} pos={[0, -0.02, 0]} color="#8C6E48" />
        <mesh position={[0, -0.02, 0]} layers={LAYER_FX}>
          <sphereGeometry args={[0.052, 12, 10]} />
          <meshBasicMaterial color="#FFF1C4" />
        </mesh>
        <mesh position={[0, -0.02, 0]} layers={LAYER_FX}>
          <sphereGeometry args={[0.24, 14, 10]} />
          <meshBasicMaterial color="#FFD68E" transparent opacity={0.22 * lanternFlicker} depthWrite={false} />
        </mesh>
        <pointLight
          position={[0, -0.08, 0.08]}
          color="#F8C87A"
          intensity={2.8 * lanternFlicker}
          distance={5.8}
          decay={1.8}
        />
      </group>
    </group>
  );
};

/** Shot 01 — Towering Four-Sided Residential Courtyard Well at 00:18 AM (Open front center air-shaft -> ZERO crane occlusion!) */
export const MidnightFourSidedCourtyardWellCraneDiveSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  return (
    <group>
      {/* Night indigo gouache sky backdrop */}
      <mesh position={[0, 8.5, -18.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#4A5F82" />
      </mesh>

      {/* Wet cobblestone courtyard floor + stone drain grates & puddle sheen */}
      <Box size={[14.8, 0.24, 14.0]} pos={[0, -0.12, -1.6]} color="#606C7E" />
      {Array.from({ length: 10 }).map((_, rIdx) =>
        Array.from({ length: 8 }).map((__, cIdx) => (
          <Box
            key={`cob-${rIdx}-${cIdx}`}
            size={[1.08, 0.014, 0.86]}
            pos={[-3.8 + cIdx * 1.12 + (rIdx % 2) * 0.24, 0.007, -4.6 + rIdx * 0.94]}
            color={(rIdx + cIdx) % 2 === 0 ? "#6B778A" : "#586476"}
            shadow={false}
          />
        ))
      )}
      {/* Wet courtyard puddles reflecting cobalt windows & warm kiosk bulb */}
      {[
        { x: -1.45, z: -0.45, r: 0.74, col: "#7CA4D4" },
        { x: 1.32, z: -0.62, r: 0.64, col: "#E8BE7A" },
        { x: 0.16, z: 0.58, r: 0.82, col: "#749CCC" },
      ].map((pd, pIdx) => (
        <mesh key={`pud-${pIdx}`} position={[pd.x, 0.012, pd.z]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
          <circleGeometry args={[pd.r, 24]} />
          <meshBasicMaterial color={pd.col} transparent opacity={0.22} />
        </mesh>
      ))}

      {/* NORTH (Back) 4-story apartment wing at z = -5.6 */}
      <Box size={[11.2, 9.6, 0.48]} pos={[0, 4.8, -5.6]} color="#687488" />
      <UrbanApartmentFacade pos={[0, 4.8, -5.34]} width={10.8} height={9.4} seed={5101} isNight={true} floors={4} cols={5} />
      {[0, 1, 2].map((fl) =>
        [-3.4, -1.7, 0.0, 1.7, 3.4].map((wx, cIdx) => (
          <CourtyardCobaltWindowBay
            key={`nw-${fl}-${cIdx}`}
            pos={[wx, 2.55 + fl * 2.15, -5.28]}
            litMode={(fl + cIdx) % 4 === 0 ? "dim" : "cobalt"}
            hasLaundry={(fl + cIdx) % 3 === 0}
            hasAC={cIdx % 2 === 1}
            seed={100 + fl * 7 + cIdx}
            time={time}
          />
        ))
      )}

      {/* WEST (Left) 4-story apartment wing at x = -5.4 */}
      <Box size={[0.48, 9.6, 9.6]} pos={[-5.4, 4.8, -1.2]} color="#5E6A7E" />
      {[0, 1, 2].map((fl) =>
        [-3.6, -1.6, 0.4].map((wz, cIdx) => (
          <CourtyardCobaltWindowBay
            key={`ww-${fl}-${cIdx}`}
            pos={[-5.12, 2.55 + fl * 2.15, wz]}
            rotY={Math.PI / 2}
            litMode={cIdx === 2 && fl === 0 ? "dim" : "cobalt"}
            hasLaundry={fl === 1}
            hasAC={cIdx === 0}
            seed={200 + fl * 5 + cIdx}
            time={time}
          />
        ))
      )}

      {/* EAST (Right) 4-story apartment wing at x = +5.4 */}
      <Box size={[0.48, 9.6, 9.6]} pos={[5.4, 4.8, -1.2]} color="#626E82" />
      {[0, 1, 2].map((fl) =>
        [-3.6, -1.6, 0.4].map((wz, cIdx) => (
          <CourtyardCobaltWindowBay
            key={`ew-${fl}-${cIdx}`}
            pos={[5.12, 2.55 + fl * 2.15, wz]}
            rotY={-Math.PI / 2}
            litMode={fl === 2 && cIdx === 1 ? "dim" : "cobalt"}
            hasLaundry={cIdx === 1}
            hasAC={fl === 0}
            seed={300 + fl * 5 + cIdx}
            time={time}
          />
        ))
      )}

      {/* Foreground side-return masonry piers at x = ±4.95, z = 3.1 (leaves center [-4.3, +4.3] 100% unobstructed for crane!) */}
      <Box size={[1.1, 9.6, 0.85]} pos={[-4.95, 4.8, 3.1]} color="#556072" />
      <Box size={[1.1, 9.6, 0.85]} pos={[4.95, 4.8, 3.1]} color="#556072" />

      {/* High catenary overhead wires at y = 8.6 (far above camera start y = 6.35) */}
      <OverheadWires y={8.6} spanX={10.2} zPositions={[-2.4, -4.1]} sag={0.38} />

      {/* Courtyard lived-in ground props: parked bicycle, stacked wooden crates, drain pipe, dim alley lamp */}
      <VintageBicycleProp pos={[-2.85, 0, -2.45]} rotY={0.42} frameColor="#5A7288" hasFrontBasket={true} />
      <StreetLampProp pos={[3.45, 0, -3.65]} rotY={-2.4} height={4.1} lit={false} />
      <PainterlyTree pos={[-3.75, 0, -4.05]} seed={511} mood="night" scale={0.92} time={time} />
      <Box size={[0.52, 0.38, 0.44]} pos={[2.42, 0.19, -2.18]} rot={[0, -0.24, 0]} color="#78604C" />
      <Box size={[0.44, 0.30, 0.38]} pos={[2.48, 0.53, -2.16]} rot={[0, 0.16, 0]} color="#8A705A" />

      {/* Uncle Tâm's small warm-lit wooden kiosk centered at [0, 0, -1.85] */}
      <WoodenFlowerUmbrellaKioskUnit pos={[0.0, 0, -1.85]} time={time} shattered={false} />

      {/* Dozens of tiny glowing cobalt-amber pebble-sparks drifting out of upper windows toward the courtyard center */}
      {Array.from({ length: 18 }).map((_, pIdx) => {
        const prog = ((u * 0.85 + pIdx * 0.09) % 1);
        const startAngle = (pIdx / 18) * Math.PI * 1.4 - Math.PI * 0.7;
        const sx = Math.sin(startAngle) * 4.4;
        const sz = -1.8 - Math.cos(startAngle) * 2.8;
        const sy = 3.2 + (pIdx % 3) * 1.9;
        const px = sx * (1 - prog * 0.72);
        const py = sy - prog * 2.4;
        const pz = sz + (-1.85 - sz) * prog * 0.68;
        return (
          <mesh key={`peb-spark-${pIdx}`} position={[px, py, pz]} layers={LAYER_FX}>
            <sphereGeometry args={[0.032, 8, 8]} />
            <meshBasicMaterial
              color={pIdx % 2 === 0 ? "#9CC6F8" : "#F6C27E"}
              transparent
              opacity={0.78 * (1 - prog * 0.4)}
              depthWrite={false}
            />
          </mesh>
        );
      })}
    </group>
  );
};

/** Shot 02 — Cozy 2nd-Floor Apartment Kitchen-Living Room: Kettle Steaming, Aligned Slippers & Single Glowing Pebble Flicked Out Sill */
export const CozyKettleRoomWindowPebbleFlickSet: React.FC<{ time: number; u: number; releaseAt: number }> = ({ time, u, releaseAt }) => {
  const pebbleU = Math.max(0, Math.min(1, (u - releaseAt) / Math.max(0.01, 0.98 - releaseAt)));
  const pebX = 0.28 + pebbleU * 0.64;
  const pebY = 1.18 + Math.sin(pebbleU * Math.PI) * 0.24 - pebbleU * 0.78;
  const pebZ = -1.96 - pebbleU * 2.45;
  return (
    <group>
      {/* Muted warm gouache hardwood floor & plaster walls */}
      <Box size={[10.4, 0.20, 7.6]} pos={[0, -0.10, -0.4]} color="#866E5A" />
      {Array.from({ length: 14 }).map((_, idx) => (
        <Box
          key={`fl-pl-${idx}`}
          size={[0.016, 0.005, 7.2]}
          pos={[-4.2 + idx * 0.64, 0.003, -0.4]}
          color="#624D3C"
          shadow={false}
        />
      ))}
      {/* Back wall split around wide open courtyard casement window (x in [-0.56, +1.24], y in [0.96, 2.52]) */}
      <Box size={[3.92, 3.7, 0.22]} pos={[-2.52, 1.85, -2.18]} color="#ACA092" />
      <Box size={[3.26, 3.7, 0.22]} pos={[2.87, 1.85, -2.18]} color="#ACA092" />
      <Box size={[1.80, 0.96, 0.22]} pos={[0.34, 0.48, -2.18]} color="#A4988A" />
      <Box size={[1.80, 1.18, 0.22]} pos={[0.34, 3.11, -2.18]} color="#ACA092" />
      <Box size={[0.22, 3.7, 7.6]} pos={[-4.35, 1.85, -0.4]} color="#9E9284" />
      <Box size={[0.22, 3.7, 7.6]} pos={[4.35, 1.85, -0.4]} color="#9E9284" />
      <RoomTrim w={8.7} d={7.2} h={3.55} backZ={-2.18} leftX={-4.35} color="#6C5846" />

      {/* Outside the open window: opposite courtyard facade with cobalt screen-lit windows */}
      <mesh position={[0.34, 2.2, -9.2]} layers={LAYER_FX}>
        <planeGeometry args={[18, 12]} />
        <meshBasicMaterial color="#485C7E" />
      </mesh>
      <UrbanApartmentFacade pos={[0.4, 1.9, -6.8]} width={9.6} height={7.8} seed={5102} isNight={true} floors={3} cols={4} />
      <OverheadWires y={2.95} spanX={7.8} zPositions={[-4.2, -5.6]} sag={0.28} />

      {/* Open wooden casement window frame, deep sill, curtains & smartphone resting on sill (`phoneGlow = 0.28`) */}
      <Box size={[1.98, 0.09, 0.30]} pos={[0.34, 0.96, -2.12]} color="#785E4A" />
      <Box size={[1.94, 0.09, 0.20]} pos={[0.34, 2.52, -2.14]} color="#785E4A" />
      <Box size={[0.09, 1.62, 0.20]} pos={[-0.58, 1.74, -2.14]} color="#785E4A" />
      <Box size={[0.09, 1.62, 0.20]} pos={[1.26, 1.74, -2.14]} color="#785E4A" />
      {/* Outward-swung casement sashes */}
      <group position={[-0.56, 1.74, -2.18]} rotation={[0, -0.78, 0]}>
        <Box size={[0.74, 1.48, 0.05]} pos={[0.37, 0, 0]} color="#6E5642" />
      </group>
      <group position={[1.24, 1.74, -2.18]} rotation={[0, 0.78, 0]}>
        <Box size={[0.74, 1.48, 0.05]} pos={[-0.37, 0, 0]} color="#6E5642" />
      </group>
      {/* Draped linen curtains flanking window */}
      {[-0.82, 1.50].map((cx, cIdx) => (
        <Box key={`curt-${cIdx}`} size={[0.32, 2.18, 0.12]} pos={[cx, 1.68, -2.02]} color="#728094" />
      ))}
      {/* Glowing cobalt smartphone resting on the wooden window sill (`intensity = 0.28 <= 0.35`) */}
      <Box size={[0.11, 0.018, 0.19]} pos={[0.26, 1.015, -2.06]} rot={[0, -0.22, 0]} color="#343C48" />
      <mesh position={[0.26, 1.026, -2.06]} rotation={[-Math.PI / 2, 0, -0.22]} layers={LAYER_FX}>
        <planeGeometry args={[0.09, 0.16]} />
        <meshBasicMaterial color="#8EC0F6" />
      </mesh>
      <pointLight position={[0.26, 1.12, -1.98]} color="#88B8F0" intensity={0.28} distance={1.8} decay={2.0} />

      {/* Tiny glowing pebble-ember drifting out the window sill into the courtyard dark */}
      {u > 0.36 ? (
        <group position={[pebX, pebY, pebZ]}>
          <mesh layers={LAYER_FX}>
            <sphereGeometry args={[0.036, 10, 10]} />
            <meshBasicMaterial color="#FFD08A" />
          </mesh>
          <mesh layers={LAYER_FX}>
            <sphereGeometry args={[0.11, 10, 10]} />
            <meshBasicMaterial color="#96C2F6" transparent opacity={0.32} depthWrite={false} />
          </mesh>
        </group>
      ) : null}

      {/* LEFT KITCHEN COUNTER: Steaming copper kettle on stove, dish drying rack, ceramic spice jars & tea tin */}
      <group position={[-2.18, 0, -1.62]}>
        <Box size={[2.16, 0.86, 0.64]} pos={[0, 0.43, 0]} color="#7D6654" />
        <Box size={[2.24, 0.05, 0.68]} pos={[0, 0.88, 0.02]} color="#C8BFB2" />
        {/* Induction burner + steaming copper kettle */}
        <Box size={[0.38, 0.03, 0.36]} pos={[0.48, 0.915, 0.02]} color="#3A404A" />
        <Cyl r={0.12} r2={0.085} h={0.18} pos={[0.48, 1.02, 0.02]} color="#C28458" />
        <Cyl r={0.08} h={0.025} pos={[0.48, 1.12, 0.02]} color="#9E6842" />
        {[0, 1, 2].map((sIdx) => {
          const p = (time * 0.52 + sIdx * 0.33) % 1;
          return (
            <mesh
              key={`kettle-st-${sIdx}`}
              position={[0.56 + Math.sin(p * 5) * 0.04, 1.16 + p * 0.36, 0.02]}
              layers={LAYER_FX}
            >
              <sphereGeometry args={[0.028 + p * 0.034, 8, 8]} />
              <meshBasicMaterial color="#FFFDF6" transparent opacity={(1 - p) * 0.30} depthWrite={false} />
            </mesh>
          );
        })}
        {/* Wooden dish drying rack with upright white plates & tea canisters */}
        <Box size={[0.64, 0.04, 0.36]} pos={[-0.46, 0.92, -0.02]} color="#8C6E54" />
        {[0, 1, 2, 3, 4].map((pIdx) => (
          <Cyl
            key={`plate-${pIdx}`}
            r={0.11}
            h={0.018}
            pos={[-0.64 + pIdx * 0.09, 1.04, -0.02]}
            rot={[0, 0, Math.PI / 2 - 0.12]}
            color="#EFE9DC"
          />
        ))}
        <Cyl r={0.055} h={0.15} pos={[0.04, 0.98, -0.10]} color="#6E8A78" />
        <Cyl r={0.048} h={0.13} pos={[0.18, 0.97, -0.12]} color="#B8765E" />
      </group>

      {/* Neatly aligned pair of spare slippers by the right baseboard + bookshelf + warm rug + AC + corkboard */}
      <Box size={[2.36, 0.016, 1.54]} pos={[0.16, 0.008, -0.86]} color="#948474" shadow={false} />
      <group position={[1.76, 0.025, -1.68]} rotation={[0, -0.08, 0]}>
        <Box size={[0.11, 0.04, 0.24]} pos={[-0.075, 0, 0]} color="#B6826C" />
        <Box size={[0.11, 0.04, 0.24]} pos={[0.075, 0, 0]} color="#B6826C" />
      </group>
      <StuffedBookshelf pos={[2.65, 0, -1.86]} w={1.18} h={2.06} />
      <WallPosterCluster pos={[-2.28, 2.02, -2.05]} />
      <WallACUnit pos={[2.62, 2.86, -2.02]} />
      <EnamelDomeLampUnit pos={[-0.24, 2.58, -0.96]} cordLen={0.86} lightIntensity={2.5} />

      {/* Foreground left wooden side-counter edge for subtle parallax framing (x = -1.95 -> clear of center!) */}
      <Box size={[0.78, 0.84, 0.56]} pos={[-2.15, 0.42, 0.82]} color="#6E5644" />
      <DrinkMugProp pos={[-1.98, 0.84, 0.78]} seed={512} steam={false} time={time} />
    </group>
  );
};

/** Shot 04 — Split Architectural Dollhouse Grid of 6 Cozy Neighbor Rooms Flicking Tiny Pebbles Out Balconies */
export const SplitBalconyGridPebbleShowerSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const bayCentersX = [-2.55, 0.0, 2.55];
  return (
    <group>
      <mesh position={[0, 4.0, -14.0]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#485D80" />
      </mesh>
      {/* Two-story concrete slab structure: floor 1 at y = 0, floor 2 at y = 2.48, roof slab at y = 4.96 */}
      <Box size={[8.6, 0.22, 3.2]} pos={[0, -0.11, -1.65]} color="#6E7A8C" />
      <Box size={[8.6, 0.20, 3.2]} pos={[0, 2.48, -1.65]} color="#748092" />
      <Box size={[8.6, 0.22, 3.3]} pos={[0, 4.96, -1.65]} color="#6A7688" />
      {/* Back wall across all 6 bays at z = -2.85 */}
      <Box size={[8.6, 5.1, 0.22]} pos={[0, 2.45, -2.85]} color="#9E968C" />
      {/* Dividing party walls between the 3 columns at x = -3.95, -1.28, +1.28, +3.95 */}
      {[-3.95, -1.28, 1.28, 3.95].map((wx, wIdx) => (
        <Box key={`party-${wIdx}`} size={[0.18, 5.1, 2.45]} pos={[wx, 2.45, -1.72]} color="#7D8696" />
      ))}

      {/* Low waist-height iron balcony railings at z = -0.58 (top rail y = 0.72 & y = 3.20 -> NEVER blocks seated faces!) */}
      {[0, 2.48].map((fy, fIdx) =>
        bayCentersX.map((bx, bIdx) => (
          <group key={`rail-${fIdx}-${bIdx}`} position={[bx, fy, -0.58]}>
            <Box size={[2.32, 0.04, 0.05]} pos={[0, 0.72, 0]} color="#3E4654" />
            <Box size={[2.32, 0.04, 0.05]} pos={[0, 0.12, 0]} color="#3E4654" />
            {Array.from({ length: 9 }).map((_, rIdx) => (
              <Cyl key={`rb-${rIdx}`} r={0.011} h={0.60} pos={[-1.04 + rIdx * 0.26, 0.42, 0]} color="#464F5E" />
            ))}
          </group>
        ))
      )}

      {/* BAY 1 (Lower-Left, x = -2.55 -> shifted desk at [-1.95, 0, -1.42] or [-2.55, 0, -1.42]): Anh Lâm's tidy tea & phone desk */}
      {/* STRICT ANTI-CLIPPING: Desk at [-2.55, 0, -1.42], w = 1.16, d = 0.64 (back edge -1.74); Lâm sits at [-2.55, 0.10, -1.88]! */}
      <group position={[-2.55, 0, -1.42]}>
        <Box size={[1.16, 0.05, 0.64]} pos={[0, 0.73, 0]} color="#7E624C" />
        {([-0.52, 0.52] as const).map((lx) =>
          ([-0.26, 0.26] as const).map((lz, zIdx) => (
            <Box key={`d1-${lx}-${zIdx}`} size={[0.05, 0.71, 0.05]} pos={[lx, 0.355, lz]} color="#5A4434" />
          ))
        )}
        <Box size={[0.40, 0.045, 0.38]} pos={[0, 0.44, -0.48]} color="#68503E" />
        <DrinkMugProp pos={[0.32, 0.76, 0.08]} seed={514} steam={true} time={time} />
        <Box size={[0.11, 0.018, 0.18]} pos={[-0.14, 0.765, 0.10]} color="#343C48" />
        <pointLight position={[-0.14, 0.92, 0.14]} color="#88B8F0" intensity={0.30} distance={2.2} decay={2.0} />
      </group>
      <StuffedBookshelf pos={[-3.46, 0, -2.42]} w={0.76} h={1.88} />

      {/* BAY 2 (Lower-Center, x = 0.0): Cozy living room with floor lamp, kettle stand & laundry rack */}
      <EnamelDomeLampUnit pos={[-0.38, 2.02, -1.88]} cordLen={0.44} lightIntensity={2.0} />
      <Box size={[0.88, 0.68, 0.46]} pos={[0.52, 0.34, -2.32]} color="#745C48" />
      <DrinkMugProp pos={[0.44, 0.68, -2.26]} seed={515} steam={true} time={time} />
      <pointLight position={[0.0, 1.15, -1.15]} color="#88B6EE" intensity={0.28} distance={2.2} decay={2.0} />

      {/* BAY 3 (Lower-Right, x = +2.55): Bookshelf, warm kettle side-table & AC condenser outside */}
      <Box size={[0.92, 0.72, 0.48]} pos={[2.98, 0.36, -2.28]} color="#7C6450" />
      <WallPosterCluster pos={[2.55, 1.56, -2.72]} />
      <pointLight position={[2.35, 1.15, -1.18]} color="#88B6EE" intensity={0.28} distance={2.2} decay={2.0} />

      {/* UPPER FLOOR BAYS (y = 2.48): 3 ordinary neighbors seated on open benches holding phones (`phoneGlow <= 0.30`) */}
      {bayCentersX.map((bx, idx) => (
        <group key={`up-bay-${idx}`} position={[bx, 2.48, 0]}>
          <Box size={[0.92, 0.05, 0.42]} pos={[0, 0.44, -1.68]} color="#6E5644" />
          <Box size={[0.05, 0.42, 0.38]} pos={[-0.40, 0.21, -1.68]} color="#544032" />
          <Box size={[0.05, 0.42, 0.38]} pos={[0.40, 0.21, -1.68]} color="#544032" />
          <ProceduralNPC
            pos={[0, 0.10, -1.68]}
            rotY={0.05}
            seed={540 + idx}
            mode="sit"
            isBlank={false}
            time={time}
          />
          <pointLight position={[0, 1.05, -1.32]} color="#88B6EE" intensity={0.28} distance={2.2} decay={2.0} />
          <WallACUnit pos={[0.62, 1.88, -2.68]} />
        </group>
      ))}

      {/* Gentle shower of tiny harmless-looking glowing pebbles drifting outward & downward from all 6 bays */}
      {Array.from({ length: 16 }).map((_, k) => {
        const bayX = bayCentersX[k % 3];
        const bayY = k < 8 ? 1.15 : 3.55;
        const p = ((u * 0.9 + k * 0.13) % 1);
        return (
          <mesh
            key={`grid-peb-${k}`}
            position={[bayX + Math.sin(k * 2.1) * 0.35, bayY - p * 2.15, -0.52 + p * 1.35]}
            layers={LAYER_FX}
          >
            <sphereGeometry args={[0.032, 8, 8]} />
            <meshBasicMaterial color={k % 2 === 0 ? "#9CC6F8" : "#F8C882"} transparent opacity={0.82 * (1 - p * 0.4)} />
          </mesh>
        );
      })}
    </group>
  );
};

/** Shot 05 — Surreal Mindscape #1: Inverted Funnel of 100 Tiny Sparks Fusing Into a Heavy Obsidian-Slate Meteor Over Mirror Sea */
export const SurrealInvertedMeteorFunnelMindscapeSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const monolithY = 2.68 - u * 0.56;
  const monolithScale = 0.76 + u * 0.34;
  return (
    <group>
      <mesh position={[0, 7.0, -18.0]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#3F5272" />
      </mesh>
      <SurrealMirrorWaterFloor
        time={time}
        color="#364860"
        rippleCenters={[
          [0, -0.95],
          [-2.1, -2.4],
          [2.2, -2.1],
        ]}
      />
      <AtmosphericParticles3D
        variant="embers"
        count={42}
        span={[7.4, 4.6, 6.2]}
        center={[0, 2.6, -1.2]}
        time={time}
        seed={5105}
      />

      {/* Distant shadowy ring of floating cobalt screen rectangles surrounding the mirror sea */}
      {Array.from({ length: 16 }).map((_, wIdx) => {
        const ang = (wIdx / 16) * Math.PI * 1.26 - Math.PI * 0.63;
        const rad = 5.6 + (wIdx % 2) * 0.8;
        const wx = Math.sin(ang) * rad;
        const wz = -1.2 - Math.cos(ang) * rad;
        const wy = 3.2 + (wIdx % 3) * 0.95 + Math.sin(time * 0.9 + wIdx) * 0.10;
        return (
          <group key={`scr-${wIdx}`} position={[wx, wy, wz]} rotation={[0, -ang, 0]}>
            <Box size={[0.56, 0.82, 0.04]} pos={[0, 0, 0]} color="#4D5C72" />
            <mesh position={[0, 0, 0.026]} layers={LAYER_FX}>
              <planeGeometry args={[0.46, 0.70]} />
              <meshBasicMaterial color="#88B6EC" transparent opacity={0.48} />
            </mesh>
          </group>
        );
      })}

      {/* Spiraling funnel of 36 tiny glowing pebbles converging from high outer ring into the central monolith */}
      {Array.from({ length: 36 }).map((_, sIdx) => {
        const p = ((time * 0.24 + sIdx / 36) % 1);
        const radius = (1 - p) * 3.8 + 0.28;
        const ang = sIdx * 0.85 + time * 1.4 + p * 4.2;
        const sx = Math.cos(ang) * radius;
        const sz = -0.95 + Math.sin(ang) * radius * 0.72;
        const sy = 4.85 - p * (4.85 - monolithY);
        return (
          <mesh key={`vortex-${sIdx}`} position={[sx, sy, sz]} layers={LAYER_FX}>
            <sphereGeometry args={[0.030 + p * 0.022, 8, 8]} />
            <meshBasicMaterial
              color={sIdx % 3 === 0 ? "#9CC6F8" : "#F6BE76"}
              transparent
              opacity={0.42 + p * 0.46}
              depthWrite={false}
            />
          </mesh>
        );
      })}

      {/* Massive faceted stone meteor monolith suspended above the tiny raft (midtone slate-basalt #465062, zero mud!) */}
      <group position={[0, monolithY, -0.95]} scale={[monolithScale, monolithScale, monolithScale]} rotation={[0.14, time * 0.18, -0.10]}>
        <Box size={[1.46, 1.24, 1.32]} pos={[0, 0, 0]} rot={[0.22, 0.36, 0.12]} color="#485264" />
        <Box size={[1.18, 1.48, 1.12]} pos={[0.12, 0.06, -0.08]} rot={[-0.28, 0.64, 0.24]} color="#546074" />
        <Box size={[1.52, 0.88, 1.04]} pos={[-0.10, -0.12, 0.06]} rot={[0.18, -0.42, -0.22]} color="#3F495B" />
        {/* Warm ember fissures showing the 100 fused pebbles locked inside the boulder */}
        <mesh position={[0, -0.42, 0.56]} layers={LAYER_FX}>
          <sphereGeometry args={[0.48, 14, 10]} />
          <meshBasicMaterial color="#F4AC64" transparent opacity={0.22} depthWrite={false} />
        </mesh>
        <pointLight position={[0, -0.68, 0.2]} color="#F2AE66" intensity={2.4} distance={4.8} decay={1.8} />
      </group>

      {/* Solitary tiny weathered wooden raft floating on the mirror sea at [0, 0.06, -0.95] */}
      <group position={[0, 0.06, -0.95]}>
        {Array.from({ length: 6 }).map((_, rIdx) => (
          <Box
            key={`raft-pl-${rIdx}`}
            size={[0.24, 0.06, 1.28]}
            pos={[-0.62 + rIdx * 0.25, 0, 0]}
            color={rIdx % 2 === 0 ? "#785E48" : "#6A523E"}
          />
        ))}
        {/* Tiny warm brass lantern trembling at corner of raft */}
        <Cyl r={0.052} h={0.13} pos={[0.48, 0.10, 0.36]} color="#8C6E48" />
        <mesh position={[0.48, 0.11, 0.36]} layers={LAYER_FX}>
          <sphereGeometry args={[0.042, 10, 8]} />
          <meshBasicMaterial color="#FFF1C2" />
        </mesh>
        <pointLight position={[0.48, 0.22, 0.36]} color="#F8C87A" intensity={1.8} distance={3.6} decay={1.8} />
      </group>
    </group>
  );
};

/** Shot 06 — Wet Courtyard Bottom Aftermath: Shattered Kiosk Awning, Scattered Flowers & Indifferent High Windows */
export const CourtyardWellAwningShatterImpactSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  return (
    <group>
      <mesh position={[0, 7.5, -17.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#445878" />
      </mesh>
      <Box size={[13.6, 0.24, 11.4]} pos={[0, -0.12, -1.6]} color="#5C687A" />
      {Array.from({ length: 8 }).map((_, rIdx) =>
        Array.from({ length: 7 }).map((__, cIdx) => (
          <Box
            key={`imp-cob-${rIdx}-${cIdx}`}
            size={[1.12, 0.014, 0.88]}
            pos={[-3.4 + cIdx * 1.14, 0.007, -4.2 + rIdx * 0.96]}
            color={(rIdx + cIdx) % 2 === 0 ? "#687488" : "#566274"}
            shadow={false}
          />
        ))
      )}

      {/* High surrounding courtyard walls with cobalt windows above */}
      <Box size={[10.8, 8.6, 0.44]} pos={[0, 4.3, -4.95]} color="#647084" />
      <UrbanApartmentFacade pos={[0, 4.4, -4.70]} width={10.4} height={8.4} seed={5106} isNight={true} floors={3} cols={5} />
      <Box size={[0.44, 8.6, 8.8]} pos={[-4.85, 4.3, -1.4]} color="#5A667A" />
      <Box size={[0.44, 8.6, 8.8]} pos={[4.85, 4.3, -1.4]} color="#5E6A7E" />
      {[0, 1].map((fl) =>
        [-2.8, -0.9, 0.9, 2.8].map((wx, idx) => (
          <CourtyardCobaltWindowBay
            key={`af-w-${fl}-${idx}`}
            pos={[wx, 3.1 + fl * 2.1, -4.64]}
            litMode="cobalt"
            hasLaundry={idx % 2 === 0}
            hasAC={idx === 1}
            seed={600 + fl * 7 + idx}
            time={time}
          />
        ))
      )}

      {/* Shattered wooden flower & umbrella kiosk at [0.16, 0, -2.05] */}
      <WoodenFlowerUmbrellaKioskUnit pos={[0.16, 0, -2.05]} time={time} shattered={true} u={u} />

      {/* Scattered splintered wooden slats, overturned flower bucket & crushed golden blossoms on wet cobbles */}
      <Box size={[0.78, 0.04, 0.14]} pos={[-0.92, 0.025, -0.78]} rot={[0, 0.48, 0.04]} color="#8C584A" />
      <Box size={[0.64, 0.04, 0.13]} pos={[0.76, 0.025, -0.62]} rot={[0, -0.62, -0.03]} color="#C4B49A" />
      <Cyl r={0.13} r2={0.10} h={0.26} pos={[0.98, 0.12, -0.96]} rot={[0.3, 0.4, Math.PI * 0.48]} color="#7A604C" />
      {[
        [-0.74, -0.52, "#DFB670"],
        [0.48, -0.74, "#C87860"],
        [0.86, -0.48, "#DFB670"],
        [-0.12, -0.44, "#C87860"],
      ].map(([fx, fz, fc], fIdx) => (
        <mesh key={`flw-${fIdx}`} position={[fx as number, 0.035, fz as number]}>
          <sphereGeometry args={[0.055, 8, 8]} />
          <meshStandardMaterial color={fc as string} roughness={0.95} />
        </mesh>
      ))}

      {/* Rain puddles with expanding concentric raindrop ripples */}
      {[
        [-1.08, -0.46],
        [0.64, -0.38],
      ].map(([rx, rz], rIdx) => {
        const p = ((time * 0.65 + rIdx * 0.5) % 1);
        return (
          <group key={`rain-rip-${rIdx}`} position={[rx, 0.012, rz]}>
            <mesh rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
              <circleGeometry args={[0.58, 22]} />
              <meshBasicMaterial color="#769ECA" transparent opacity={0.22} />
            </mesh>
            <mesh position={[0, 0.003, 0]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
              <ringGeometry args={[0.08 + p * 0.44, 0.105 + p * 0.44, 24]} />
              <meshBasicMaterial color="#DCEAF8" transparent opacity={(1 - p) * 0.42} />
            </mesh>
          </group>
        );
      })}
      <OverheadWires y={6.8} spanX={9.2} zPositions={[-2.2, -3.8]} sag={0.34} />
    </group>
  );
};
