// EP46 Act I — Auteur Engine v3.1 (Watched Model Citizen, Subway Concourse, Brass Ring of Gyges, Blackout & Detaching Shadow)
// Topic: "Chiếc nhẫn tàng hình của Plato: Nếu ngày mai mọi camera tắt hết và không ai biết bạn là ai, bạn có chắc mình vẫn là người tốt?"
// Shots 01, 02, 04, 05, 06 (Shot 03 is <PsychologyConceptPlate index="01" motif="gyges-invisible-ring" />)
import React from "react";
import * as THREE from "three";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look, type V3 } from "../engine/Stage";
import {
  chiaroscuroWallLook,
  lonelyNightRoomLook,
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
  ProceduralNPC,
  RoomTrim,
  StreetLampProp,
  StuffedBookshelf,
  SurveillanceCameraProp,
  UrbanApartmentFacade,
  VintageBicycleProp,
  WallACUnit,
  WallPosterCluster,
} from "../engine/ling/decor3d";

export const daylightWatchedCrosswalkLook: Look = {
  ...nostalgicDuskLook,
  fog: "#7D8898",
  fogNear: 7.4,
  fogFar: 32,
  sun: { pos: [-3.2, 5.8, 3.6], color: "#FFE0AE", intensity: 1.48, shadow: 14 },
  hemi: { sky: "#BCC8D8", ground: "#5C626E", intensity: 0.86 },
  ambient: 0.20,
  exposure: 0.99,
  bloom: 0.44,
  aperture: 0.38,
};

export const subwayTurnstileConcourseLook: Look = {
  ...mutedOfficeLook,
  fog: "#727E8E",
  fogNear: 6.8,
  fogFar: 29,
  sun: { pos: [2.4, 5.2, 3.2], color: "#DCE8F6", intensity: 1.40, shadow: 13 },
  hemi: { sky: "#AEBCCB", ground: "#545C68", intensity: 0.84 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.44,
  aperture: 0.40,
};

export const antiqueCuriosityRingLook: Look = {
  ...chiaroscuroWallLook,
  fog: "#5A524C",
  fogNear: 6.4,
  fogFar: 26,
  sun: { pos: [-2.6, 4.6, 2.8], color: "#BFD4F2", intensity: 1.36, shadow: 12 },
  hemi: { sky: "#94A4BE", ground: "#564A40", intensity: 0.82 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.42,
};

export const midnightBlackoutBoulevardLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#4B5D78",
  fogNear: 6.8,
  fogFar: 30,
  sun: { pos: [-2.8, 5.4, 3.0], color: "#B8CEEC", intensity: 1.38, shadow: 14 },
  hemi: { sky: "#768CAE", ground: "#4A5466", intensity: 0.82 },
  ambient: 0.18,
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.38,
};

export const dimHallwayDetachingShadowLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#4E586C",
  fogNear: 6.2,
  fogFar: 26,
  sun: { pos: [0.4, 3.9, -4.8], color: "#C6D8F4", intensity: 1.34, shadow: 13 },
  hemi: { sky: "#8294B2", ground: "#524C48", intensity: 0.81 },
  ambient: 0.18,
  exposure: 0.99,
  bloom: 0.46,
  aperture: 0.38,
};

/** Reusable Brass Ring of Gyges Artifact with carved Greek key bezel & warm moonlit glint */
const GygesBrassRingArtifact: React.FC<{ pos: V3; scale?: number; time: number }> = ({
  pos,
  scale = 1,
  time,
}) => {
  const spin = time * 0.55;
  const pulse = 0.20 + 0.12 * Math.sin(time * 2.8);
  return (
    <group position={pos} scale={[scale, scale, scale]}>
      {/* Crimson velvet display pillow */}
      <Box size={[0.24, 0.045, 0.22]} pos={[0, 0.022, 0]} color="#7D3B3B" />
      <Box size={[0.20, 0.026, 0.18]} pos={[0, 0.052, 0]} color="#924646" />
      <Box size={[0.25, 0.014, 0.23]} pos={[0, 0.007, 0]} color="#C6A264" />
      {/* Rotating upright engraved brass ring */}
      <group position={[0, 0.115, 0]} rotation={[0.24, spin, 0.12]}>
        <mesh castShadow>
          <torusGeometry args={[0.048, 0.011, 12, 28]} />
          <meshStandardMaterial color="#D8AE5E" roughness={0.38} metalness={0.62} />
        </mesh>
        <Box size={[0.028, 0.022, 0.024]} pos={[0, 0.052, 0]} color="#E6C274" />
        <Box size={[0.018, 0.014, 0.028]} pos={[0, 0.058, 0]} color="#3A4A5E" />
      </group>
      {/* Subtle golden aura halo */}
      <mesh position={[0, 0.115, 0]} layers={LAYER_FX}>
        <sphereGeometry args={[0.13, 14, 12]} />
        <meshBasicMaterial color="#FFE29E" transparent opacity={pulse} depthWrite={false} />
      </mesh>
    </group>
  );
};

/** Shot 01 — Daylight Empty Crosswalk Under Triple Blinking Surveillance Cameras & Corner Coffee Kiosk */
export const DaylightWatchedCrosswalkAndCornerKioskSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const redPulse = 0.72 + 0.26 * Math.sin(time * 4.2);
  return (
    <group>
      {/* 68x24 crisp overcast-amber city sky backdrop */}
      <mesh position={[0, 9.6, -22]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#8E9EB4" />
      </mesh>
      <mesh position={[0, 3.2, -21.8]} layers={LAYER_FX}>
        <planeGeometry args={[68, 9.5]} />
        <meshBasicMaterial color="#DFC8A6" transparent opacity={0.32} />
      </mesh>

      {/* Foreground tiled pedestrian sidewalk (z in [-0.82, +3.6]) + empty asphalt roadway (z in [-5.4, -0.82]) */}
      <Box size={[16.8, 0.24, 4.6]} pos={[0, -0.12, 1.48]} color="#9AA2AE" />
      <Box size={[16.8, 0.22, 0.18]} pos={[0, -0.09, -0.82]} color="#7D8694" />
      <Box size={[16.8, 0.24, 5.2]} pos={[0, -0.20, -3.42]} color="#5A6372" />
      <Box size={[16.8, 0.24, 6.4]} pos={[0, -0.12, -9.1]} color="#8C94A2" />

      {/* Sidewalk paving slab seam lines & yellow tactile curb warning strip */}
      {Array.from({ length: 19 }).map((_, idx) => (
        <Box
          key={`pave-${idx}`}
          size={[0.02, 0.006, 4.4]}
          pos={[-6.3 + idx * 0.70, 0.004, 1.42]}
          color="#767F8C"
          shadow={false}
        />
      ))}
      {Array.from({ length: 16 }).map((_, tIdx) => (
        <Box
          key={`tactile-${tIdx}`}
          size={[0.32, 0.012, 0.26]}
          pos={[-2.8 + tIdx * 0.36, 0.008, -0.62]}
          color="#CFA654"
          shadow={false}
        />
      ))}

      {/* Painted white zebra crosswalk bars across the completely empty roadway + stop line */}
      {Array.from({ length: 7 }).map((_, zIdx) => (
        <Box
          key={`zebra-${zIdx}`}
          size={[1.64, 0.008, 0.42]}
          pos={[-0.18, -0.075, -1.24 - zIdx * 0.66]}
          color="#E6E2D8"
          shadow={false}
        />
      ))}
      <Box size={[0.16, 0.008, 4.8]} pos={[-2.15, -0.075, -3.3]} color="#DFDBD0" shadow={false} />
      {/* Iron storm drain grate set into curb gutter */}
      <group position={[0.92, -0.075, -0.96]}>
        <Box size={[0.62, 0.016, 0.34]} pos={[0, 0, 0]} color="#3A424E" />
        {[-0.22, -0.11, 0, 0.11, 0.22].map((gx, gIdx) => (
          <Box key={`grate-${gIdx}`} size={[0.035, 0.02, 0.28]} pos={[gx, 0.004, 0]} color="#262C34" />
        ))}
      </group>

      {/* RIGHT TRAFFIC SIGNAL & TRIPLE SURVEILLANCE CAMERA GANTRY MAST (x=1.48, clear of camera path!) */}
      <group position={[1.48, 0, -0.68]}>
        <Cyl r={0.14} r2={0.18} h={0.22} pos={[0, 0.11, 0]} color="#485260" />
        <Cyl r={0.075} r2={0.062} h={4.35} pos={[0, 2.24, 0]} color="#3C4552" />
        <Box size={[1.68, 0.09, 0.09]} pos={[-0.78, 3.92, 0]} color="#3C4552" />
        {/* Pedestrian WAIT signal housing with glowing crimson standing silhouette lens */}
        <Box size={[0.28, 0.56, 0.24]} pos={[-0.26, 2.46, 0.06]} color="#2D3440" />
        <mesh position={[-0.26, 2.58, 0.185]} layers={LAYER_FX}>
          <circleGeometry args={[0.085, 16]} />
          <meshBasicMaterial color="#F25648" transparent opacity={redPulse} />
        </mesh>
        <mesh position={[-0.26, 2.34, 0.185]} layers={LAYER_FX}>
          <circleGeometry args={[0.085, 16]} />
          <meshBasicMaterial color="#364842" />
        </mesh>
        {/* Crosswalk push-button control box at waist height */}
        <Box size={[0.14, 0.24, 0.12]} pos={[-0.10, 1.12, 0.08]} color="#CFA856" />
        <Cyl r={0.024} h={0.03} pos={[-0.10, 1.10, 0.15]} rot={[Math.PI / 2, 0, 0]} color="#9EA8B6" />

        {/* 3 Active Blinking CCTV Cameras aimed directly down at the pedestrian stop line */}
        <SurveillanceCameraProp pos={[-0.18, 3.22, 0.14]} rotY={-0.54} tilt={0.42} active={true} time={time} scale={1.08} />
        <SurveillanceCameraProp pos={[-0.96, 3.86, 0.12]} rotY={-0.22} tilt={0.48} active={true} time={time + 0.8} scale={1.05} />
        <SurveillanceCameraProp pos={[0.18, 3.54, 0.10]} rotY={-0.78} tilt={0.36} active={true} time={time + 1.7} scale={0.96} />
      </group>

      {/* LEFT FOREGROUND/MIDGROUND SIDEWALK LIFE: Bicycle rack, vintage bike & newspaper stand */}
      <group position={[-2.42, 0, 0.18]}>
        {[-0.45, 0, 0.45].map((rx, rIdx) => (
          <mesh key={`rack-${rIdx}`} position={[rx, 0.38, 0]} rotation={[0, Math.PI / 2, 0]}>
            <torusGeometry args={[0.34, 0.022, 8, 20, Math.PI]} />
            <meshStandardMaterial color="#525C6A" roughness={0.7} />
          </mesh>
        ))}
        <VintageBicycleProp pos={[0.12, 0, -0.44]} rotY={0.22} frameColor="#58748C" hasFrontBasket={true} />
      </group>

      {/* Corner wooden newspaper & magazine kiosk stand (abstract colored print covers, zero text!) */}
      <group position={[-3.38, 0, 1.16]} rotation={[0, 0.32, 0]}>
        <Box size={[1.38, 1.96, 0.78]} pos={[0, 0.98, 0]} color="#6E5644" />
        <Box size={[1.54, 0.14, 0.98]} pos={[0, 2.02, 0.08]} color="#4E667E" />
        {[0.48, 0.86, 1.24].map((sy, sIdx) => (
          <group key={`mag-row-${sIdx}`}>
            <Box size={[1.24, 0.04, 0.28]} pos={[0, sy, 0.36]} rot={[0.25, 0, 0]} color="#584334" />
            {[-0.44, -0.15, 0.15, 0.44].map((mx, mIdx) => (
              <Box
                key={`mag-${mIdx}`}
                size={[0.22, 0.28, 0.03]}
                pos={[mx, sy + 0.14, 0.36]}
                rot={[-0.22, 0, 0]}
                color={(sIdx + mIdx) % 2 === 0 ? "#D4B88C" : "#7B92A8"}
              />
            ))}
          </group>
        ))}
      </group>

      {/* RIGHT SIDEWALK CORNER COFFEE & PASTRY WINDOW KIOSK (x=3.25, z=0.88) */}
      <group position={[3.25, 0, 0.88]} rotation={[0, -0.24, 0]}>
        <Box size={[2.10, 2.75, 1.45]} pos={[0, 1.375, 0]} color="#A89C8E" />
        <Box size={[1.52, 1.18, 0.10]} pos={[0, 1.48, 0.70]} color="#5A4636" />
        <mesh position={[0, 1.48, 0.76]} layers={LAYER_FX}>
          <planeGeometry args={[1.36, 1.02]} />
          <meshBasicMaterial color="#FFE3AC" transparent opacity={0.46} />
        </mesh>
        <Box size={[1.68, 0.08, 0.36]} pos={[0, 0.88, 0.84]} color="#745946" />
        <DrinkMugProp pos={[-0.38, 0.92, 0.84]} seed={4601} steam={true} time={time} />
        {/* Striped canvas awning */}
        <group position={[0, 2.28, 0.92]} rotation={[0.32, 0, 0]}>
          {[-0.75, -0.45, -0.15, 0.15, 0.45, 0.75].map((ax, aIdx) => (
            <Box
              key={`awn-${aIdx}`}
              size={[0.30, 0.04, 0.78]}
              pos={[ax, 0, 0]}
              color={aIdx % 2 === 0 ? "#8E4E42" : "#E6DEC8"}
            />
          ))}
        </group>
        <SurveillanceCameraProp pos={[-0.96, 2.52, 0.78]} rotY={-0.62} tilt={0.34} active={true} time={time + 2.1} scale={0.92} />
      </group>

      {/* Across-the-street apartment facades, painterly trees, streetlamps & distant sidewalk pedestrians */}
      <UrbanApartmentFacade pos={[-5.4, 4.1, -11.4]} width={10.2} height={8.4} seed={4601} isNight={false} floors={5} cols={4} />
      <UrbanApartmentFacade pos={[5.4, 4.1, -11.8]} width={10.6} height={8.4} seed={4602} isNight={false} floors={5} cols={5} />
      <OverheadWires y={5.1} spanX={16.5} zPositions={[-2.2, -6.4, -9.8]} sag={0.38} />
      <PainterlyTree pos={[-5.2, 0, -6.8]} seed={4611} mood="dusk" scale={1.16} time={time} />
      <PainterlyTree pos={[4.8, 0, -7.2]} seed={4612} mood="dusk" scale={1.22} time={time} />
      <StreetLampProp pos={[-3.4, 0, -6.2]} height={4.5} lit={false} />
      <StreetLampProp pos={[3.6, 0, -6.2]} rotY={Math.PI} height={4.5} lit={false} />

      <ProceduralNPC lane={[[-15, 0, -6.4], [15, 0, -6.4]]} speed={0.82} seed={4621} isBlank={true} time={time} />
      <ProceduralNPC lane={[[15, 0, -6.9], [-15, 0, -6.9]]} speed={0.76} seed={4622} isBlank={true} time={time} />
      <ProceduralNPC lane={[[-14, 0, -7.3], [14, 0, -7.3]]} speed={0.68} seed={4623} isBlank={false} time={time} />
    </group>
  );
};

/** Shot 02 — Subway Turnstile Concourse, Convex Security Mirror & Active Ceiling Camera Array */
export const SubwayTurnstileConcourseAndConvexCamerasSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const gateOpen = u > 0.24 && u < 0.72;
  return (
    <group>
      {/* Terrazzo underground concourse floor + coffered acoustic ceiling + tiled side walls */}
      <Box size={[13.6, 0.24, 9.6]} pos={[0, -0.12, -0.6]} color="#8C95A2" />
      <Box size={[13.6, 0.26, 9.6]} pos={[0, 3.82, -0.6]} color="#7D8694" />
      <Box size={[0.26, 3.9, 9.6]} pos={[-5.2, 1.9, -0.6]} color="#9BA3AE" />
      <Box size={[0.26, 3.9, 9.6]} pos={[5.2, 1.9, -0.6]} color="#9BA3AE" />

      {/* Concourse tile grid seams & yellow tactile guidance path leading through center gate x=0 */}
      {Array.from({ length: 15 }).map((_, idx) => (
        <Box
          key={`ctile-${idx}`}
          size={[0.018, 0.006, 9.2]}
          pos={[-4.9 + idx * 0.70, 0.004, -0.6]}
          color="#6C7582"
          shadow={false}
        />
      ))}
      <Box size={[0.28, 0.009, 6.4]} pos={[0.0, 0.006, 0.4]} color="#CFA856" shadow={false} />

      {/* Ceiling recessed linear fluorescent coffers */}
      {[-2.4, 0.0, 2.4].map((lx, lIdx) => (
        <group key={`coffer-${lIdx}`} position={[lx, 3.66, -0.6]}>
          <Box size={[0.52, 0.06, 6.8]} pos={[0, 0.02, 0]} color="#5C6572" />
          <mesh position={[0, -0.02, 0]} rotation={[Math.PI / 2, 0, 0]} layers={LAYER_FX}>
            <planeGeometry args={[0.36, 6.4]} />
            <meshBasicMaterial color="#EAF2FC" transparent opacity={0.86} />
          </mesh>
        </group>
      ))}
      <pointLight position={[0, 3.2, 0.4]} color="#E6F0FC" intensity={2.4} distance={7.5} decay={1.8} />

      {/* ROW OF 4 BRUSHED-STEEL SUBWAY FARE TURNSTILE HOUSINGS (z=-0.92; center aisle x in [-0.38, +0.38] wide open!) */}
      {[-1.32, -0.46, 0.46, 1.32].map((gx, gIdx) => (
        <group key={`turnstile-${gIdx}`} position={[gx, 0, -0.92]}>
          <Box size={[0.22, 0.96, 1.24]} pos={[0, 0.48, 0]} color="#AEB6C2" />
          <Box size={[0.24, 0.06, 1.28]} pos={[0, 0.98, 0]} color="#6C7684" />
          <Box size={[0.23, 0.14, 1.26]} pos={[0, 0.07, 0]} color="#48515E" />
          {/* Slanted smart-card reader pad + glowing emerald/amber LED status ring */}
          <Box size={[0.16, 0.04, 0.22]} pos={[0, 1.02, 0.48]} rot={[0.28, 0, 0]} color="#2E3642" />
          <mesh position={[0, 1.05, 0.49]} rotation={[-1.28, 0, 0]} layers={LAYER_FX}>
            <ringGeometry args={[0.036, 0.052, 18]} />
            <meshBasicMaterial color={gIdx === 1 && gateOpen ? "#6CE29B" : "#E8B45A"} />
          </mesh>
          {/* Retractable glass/steel flap barriers on side lanes; center lane x=0 retracts open as Khải taps! */}
          {gIdx === 0 || gIdx === 2 ? (
            <Box
              size={[0.24, 0.56, 0.03]}
              pos={[0.31, 0.54, 0.06]}
              color="#C46A5A"
            />
          ) : null}
          {gIdx === 1 ? (
            <Box
              size={[gateOpen ? 0.04 : 0.28, 0.56, 0.03]}
              pos={[gateOpen ? 0.13 : 0.28, 0.54, 0.06]}
              color="#5E9484"
            />
          ) : null}
        </group>
      ))}

      {/* Stainless steel crowd guide railings flanking the turnstile array */}
      {([-2.25, 2.25] as const).map((rx, rIdx) => (
        <group key={`rail-${rIdx}`} position={[rx, 0, -0.92]}>
          <Cyl r={0.025} h={0.96} pos={[-0.65, 0.48, 0]} color="#9BA4B2" />
          <Cyl r={0.025} h={0.96} pos={[0.65, 0.48, 0]} color="#9BA4B2" />
          <Box size={[1.36, 0.045, 0.045]} pos={[0, 0.94, 0]} color="#B4BCC8" />
          <Box size={[1.30, 0.44, 0.025]} pos={[0, 0.54, 0]} color="#7A8696" />
        </group>
      ))}

      {/* LEFT GLAZED STATION ATTENDANT BOOTH & TICKET POSTERS */}
      <group position={[-3.68, 0, -1.45]}>
        <Box size={[1.56, 1.06, 1.88]} pos={[0, 0.53, 0]} color="#667282" />
        <Box size={[1.56, 0.36, 1.88]} pos={[0, 2.48, 0]} color="#5A6574" />
        <Box size={[0.08, 1.24, 0.08]} pos={[0.72, 1.68, 0.88]} color="#485260" />
        <Box size={[0.08, 1.24, 0.08]} pos={[0.72, 1.68, -0.88]} color="#485260" />
        <mesh position={[0.74, 1.68, 0]} rotation={[0, Math.PI / 2, 0]} layers={LAYER_FX}>
          <planeGeometry args={[1.68, 1.18]} />
          <meshBasicMaterial color="#FFE6B4" transparent opacity={0.34} />
        </mesh>
        <WallPosterCluster pos={[0.78, 1.64, 1.48]} rotY={Math.PI / 2} />
      </group>

      {/* RIGHT CONVEX SECURITY MIRROR DOME, TICKET VENDING MACHINES & TRIPLE CCTV ARRAY */}
      <group position={[3.62, 0, -1.62]} rotation={[0, -Math.PI / 2, 0]}>
        {[-0.58, 0.58].map((mx, mIdx) => (
          <group key={`tvm-${mIdx}`} position={[mx, 0, 0]}>
            <Box size={[0.88, 1.92, 0.54]} pos={[0, 0.96, 0]} color="#5C6C80" />
            <mesh position={[0, 1.24, 0.275]} layers={LAYER_FX}>
              <planeGeometry args={[0.56, 0.42]} />
              <meshBasicMaterial color="#9CC4E4" />
            </mesh>
            <Box size={[0.62, 0.06, 0.08]} pos={[0, 0.88, 0.29]} color="#38424E" />
          </group>
        ))}
      </group>

      {/* Convex panoramic security mirror mounted on right structural column (x=2.46, z=-1.18) */}
      <group position={[2.46, 0, -1.18]}>
        <Box size={[0.48, 3.8, 0.48]} pos={[0, 1.9, 0]} color="#828C9A" />
        <Box size={[0.52, 0.22, 0.52]} pos={[0, 1.32, 0]} color="#4E667E" />
        <group position={[-0.28, 2.74, 0.24]} rotation={[0.32, -0.54, 0]}>
          <Cyl r={0.28} h={0.04} pos={[0, 0, 0]} rot={[Math.PI / 2, 0, 0]} color="#343C48" />
          <mesh position={[0, 0, 0.03]}>
            <sphereGeometry args={[0.25, 18, 14, 0, Math.PI * 2, 0, Math.PI * 0.42]} />
            <meshStandardMaterial color="#AFC2D6" roughness={0.18} metalness={0.78} />
          </mesh>
        </group>
        <SurveillanceCameraProp pos={[-0.26, 3.18, 0.18]} rotY={-0.68} tilt={0.38} active={true} time={time} scale={1.04} />
      </group>
      <SurveillanceCameraProp pos={[-1.92, 3.42, -0.46]} rotY={0.48} tilt={0.42} active={true} time={time + 1.1} scale={1.02} />
      <SurveillanceCameraProp pos={[0.12, 3.48, -2.35]} rotY={0.04} tilt={0.36} active={true} time={time + 2.2} scale={1.0} />

      {/* DEEP BACKGROUND LOWER PLATFORM WITH COMMUTER TRAIN CAR VISIBLE BEHIND BALUSTRADE */}
      <Box size={[12.8, 0.08, 0.12]} pos={[0, 1.02, -3.45]} color="#646E7C" />
      {Array.from({ length: 13 }).map((_, pIdx) => (
        <Cyl key={`bpost-${pIdx}`} r={0.022} h={1.02} pos={[-4.8 + pIdx * 0.80, 0.51, -3.45]} color="#646E7C" />
      ))}
      <CommuterTrainCar3D pos={[0.4, -0.52, -5.35]} bodyColor="#587088" stripeColor="#D4A45A" doorOpen={0.2} />

      {/* Orderly background commuters */}
      <ProceduralNPC pos={[-0.88, 0, -2.05]} rotY={0.06} seed={4624} mode="stand" isBlank={true} time={time} />
      <ProceduralNPC pos={[0.88, 0, -1.82]} rotY={-0.08} seed={4625} mode="stand" isBlank={false} time={time} />
      <ProceduralNPC lane={[[-12, 0, -2.85], [12, 0, -2.85]]} speed={0.78} seed={4626} isBlank={true} time={time} />
    </group>
  );
};

/** Shot 04 — Moonlit Antique Curiosity & Horology Shop Displaying the Brass Ring of Gyges */
export const AntiqueCuriosityCabinetBrassRingMoonlightSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const pendSwing = Math.sin(time * 1.9) * 0.16;
  return (
    <group>
      {/* Warm aged oak floor planks + wood-paneled curiosity shop walls */}
      <Box size={[11.2, 0.22, 8.2]} pos={[0, -0.11, -0.6]} color="#765E4B" />
      {Array.from({ length: 15 }).map((_, idx) => (
        <Box
          key={`aplank-${idx}`}
          size={[0.018, 0.006, 7.8]}
          pos={[-4.55 + idx * 0.65, 0.004, -0.6]}
          color="#544132"
          shadow={false}
        />
      ))}
      <Box size={[11.2, 3.9, 0.24]} pos={[0, 1.95, -2.68]} color="#9C8C7C" />
      <Box size={[11.2, 1.18, 0.06]} pos={[0, 0.59, -2.54]} color="#6A5240" />
      <Box size={[0.24, 3.9, 8.2]} pos={[-4.45, 1.95, -0.6]} color="#8E7E6E" />
      <Box size={[0.24, 3.9, 8.2]} pos={[4.45, 1.95, -0.6]} color="#8E7E6E" />
      <RoomTrim w={8.9} d={7.8} h={3.76} backZ={-2.68} leftX={-4.45} color="#584333" />

      {/* Left tall moonlit shop window casting silver-blue moonbeam onto the center glass vitrine */}
      <DetailedCityWindow
        pos={[-2.25, 1.96, -2.54]}
        w={2.05}
        h={1.88}
        skyColor="#4B6388"
        curtainColor="#5C6478"
        isNight={true}
      />

      {/* Back wall antique shelves of brass astrolabes, hourglasses, pendulums & books */}
      <StuffedBookshelf pos={[0.22, 0, -2.32]} w={1.18} h={2.12} />
      <StuffedBookshelf pos={[1.56, 0, -2.32]} w={1.14} h={2.12} />

      {/* Antique grandfather clock case on right back wall */}
      <group position={[2.86, 0, -2.24]}>
        <Box size={[0.62, 2.34, 0.44]} pos={[0, 1.17, 0]} color="#5C4433" />
        <Box size={[0.46, 0.92, 0.04]} pos={[0, 1.02, 0.22]} color="#4A3628" />
        <Cyl r={0.18} h={0.05} pos={[0, 1.88, 0.21]} rot={[Math.PI / 2, 0, 0]} color="#EAE0CE" />
        <group position={[0, 1.38, 0.16]} rotation={[0, 0, pendSwing]}>
          <Box size={[0.014, 0.52, 0.01]} pos={[0, -0.26, 0]} color="#B89456" />
          <Cyl r={0.058} h={0.02} pos={[0, -0.54, 0]} rot={[Math.PI / 2, 0, 0]} color="#D6AE62" />
        </group>
      </group>

      {/* Active corner shop CCTV camera quietly watching the curiosity room before the blackout */}
      <SurveillanceCameraProp pos={[2.52, 3.16, -2.36]} rotY={-0.58} tilt={0.42} active={true} time={time} scale={0.98} />
      <WallACUnit pos={[-2.25, 3.22, -2.42]} />

      {/* CENTER OPEN-LEGGED MAHOGANY & GLASS HOROLOGY VITRINE DESK (pos=[0,0,-0.78], w=1.68, d=0.66 -> back edge -1.11!) */}
      {/* Character Khải sits cleanly behind at z=-1.24 (13cm clear of -1.11, ZERO furniture clipping!) */}
      <group position={[0, 0, -0.78]}>
        <Box size={[2.36, 0.016, 1.48]} pos={[0, 0.008, -0.14]} color="#7E6254" shadow={false} />
        {/* 4 slender corner legs ONLY — completely open legroom underneath */}
        {([-0.78, 0.78] as const).map((lx) =>
          ([-0.28, 0.28] as const).map((lz, zIdx) => (
            <Box key={`vleg-${lx}-${zIdx}`} size={[0.06, 0.72, 0.06]} pos={[lx, 0.36, lz]} color="#563F30" />
          ))
        )}
        {/* Vitrine display frame & glazed tabletop at y=0.74 */}
        <Box size={[1.68, 0.05, 0.66]} pos={[0, 0.725, 0]} color="#684E3C" />
        <mesh position={[0, 0.753, 0]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
          <planeGeometry args={[1.52, 0.52]} />
          <meshBasicMaterial color="#CFE0F0" transparent opacity={0.22} />
        </mesh>

        {/* Horologist chair placed behind back edge at local z=-0.48 (world z=-1.26) */}
        <group position={[0, 0, -0.48]}>
          <Box size={[0.44, 0.05, 0.42]} pos={[0, 0.44, 0]} color="#5E4636" />
          <Box size={[0.05, 0.44, 0.05]} pos={[-0.18, 0.22, -0.17]} color="#4B372A" />
          <Box size={[0.05, 0.44, 0.05]} pos={[0.18, 0.22, -0.17]} color="#4B372A" />
          <Box size={[0.05, 0.44, 0.05]} pos={[-0.18, 0.22, 0.17]} color="#4B372A" />
          <Box size={[0.05, 0.44, 0.05]} pos={[0.18, 0.22, 0.17]} color="#4B372A" />
          <Box size={[0.42, 0.36, 0.04]} pos={[0, 0.68, -0.19]} color="#5E4636" />
        </group>

        {/* THE BRASS RING OF GYGES at center of vitrine + magnifying loupe, hourglass & brass gears */}
        <GygesBrassRingArtifact pos={[0.0, 0.752, 0.04]} scale={1.12} time={time} />

        {/* Articulated brass magnifying lens stand & watchmaker tools on tabletop */}
        <Cyl r={0.07} h={0.025} pos={[-0.44, 0.765, -0.06]} color="#8C7048" />
        <Cyl r={0.010} h={0.28} pos={[-0.42, 0.89, -0.04]} rot={[0, 0, -0.32]} color="#B89658" />
        <mesh position={[-0.28, 0.99, 0.02]} rotation={[Math.PI / 2, 0.2, 0]}>
          <torusGeometry args={[0.065, 0.009, 8, 20]} />
          <meshStandardMaterial color="#C8A25C" roughness={0.45} />
        </mesh>
        {/* Antique sand hourglass + disassembled pocket watch brass trays */}
        <group position={[0.48, 0.755, -0.04]}>
          <Box size={[0.12, 0.018, 0.12]} pos={[0, 0.009, 0]} color="#5C4434" />
          <Box size={[0.12, 0.018, 0.12]} pos={[0, 0.19, 0]} color="#5C4434" />
          <Cyl r={0.042} r2={0.008} h={0.08} pos={[0, 0.058, 0]} color="#D6E4F0" />
          <Cyl r={0.008} r2={0.042} h={0.08} pos={[0, 0.138, 0]} color="#D6E4F0" />
        </group>
        <Cyl r={0.085} h={0.016} pos={[0.32, 0.76, 0.14]} color="#B8AE9E" />
        {/* Green-shaded banker's desk lamp casting soft warm pool */}
        <group position={[-0.64, 0.755, -0.14]}>
          <Cyl r={0.075} h={0.03} pos={[0, 0.015, 0]} color="#A8884E" />
          <Cyl r={0.012} h={0.34} pos={[0, 0.18, 0]} color="#A8884E" />
          <Box size={[0.24, 0.09, 0.14]} pos={[0.04, 0.35, 0.03]} rot={[0.18, 0, -0.12]} color="#4B7862" />
          <pointLight position={[0.08, 0.28, 0.08]} color="#FFD894" intensity={2.3} distance={4.2} decay={1.9} />
        </group>
      </group>

      {/* Foreground right curiosity pedestal with glass bell-jar & brass armillary sphere (clear of camera x!) */}
      <group position={[1.64, 0, 0.64]}>
        <Box size={[0.48, 0.92, 0.48]} pos={[0, 0.46, 0]} color="#644C3A" />
        <mesh position={[0, 1.12, 0]}>
          <torusGeometry args={[0.14, 0.012, 8, 22]} />
          <meshStandardMaterial color="#C8A25C" roughness={0.5} />
        </mesh>
        <mesh position={[0, 1.12, 0]} rotation={[0, Math.PI / 2, 0.4]}>
          <torusGeometry args={[0.12, 0.010, 8, 22]} />
          <meshStandardMaterial color="#B6904E" roughness={0.5} />
        </mesh>
      </group>

      <AtmosphericParticles3D variant="dust-motes" count={22} span={[4.8, 2.5, 3.4]} center={[0, 1.3, -0.8]} time={time} seed={4604} />
    </group>
  );
};

/** Shot 05 — Midnight City-Wide Transformer Blackout: Streetlamps, Traffic Lights & CCTV Red LEDs Die Simultaneously */
export const MidnightBoulevardTransformerBlackoutCascadeSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const powerOn = u < 0.38;
  const sparking = u >= 0.31 && u <= 0.43;
  const sparkPulse = sparking ? Math.abs(Math.sin(time * 28)) : 0;
  return (
    <group>
      {/* 68x24 deep midnight-indigo gouache sky plane */}
      <mesh position={[0, 9.5, -22]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color={powerOn ? "#4E6588" : "#445878"} />
      </mesh>

      {/* Wet sidewalk & cobblestone boulevard with shimmering dark rainwater puddles */}
      <Box size={[18.2, 0.24, 4.4]} pos={[0, -0.12, 1.25]} color="#6C7686" />
      <Box size={[18.2, 0.22, 0.18]} pos={[0, -0.09, -0.96]} color="#5C6574" />
      <Box size={[18.2, 0.24, 6.6]} pos={[0, -0.18, -4.3]} color="#4F5868" />

      {[-1.65, 0.48, 2.35].map((px, pIdx) => (
        <mesh
          key={`puddle-${pIdx}`}
          position={[px, 0.006, -0.28 + (pIdx % 2) * 0.44]}
          rotation={[-Math.PI / 2, 0, 0]}
          layers={LAYER_FX}
        >
          <circleGeometry args={[0.52 + pIdx * 0.12, 22]} />
          <meshBasicMaterial color={powerOn ? "#92AED0" : "#5E7492"} transparent opacity={0.32} />
        </mesh>
      ))}

      {/* UTILITY POLE WITH TWIN OIL TRANSFORMERS SPARKING & TRIPPING AT u=0.38 (x=2.38, z=-2.45) */}
      <group position={[2.38, 0, -2.45]}>
        <Cyl r={0.13} r2={0.10} h={5.8} pos={[0, 2.9, 0]} color="#5A534C" />
        <Box size={[1.85, 0.10, 0.10]} pos={[0, 5.15, 0]} color="#4C443C" />
        <Box size={[1.55, 0.09, 0.09]} pos={[0, 4.62, 0]} color="#4C443C" />
        {/* Twin cylindrical pole-mounted power transformers + ceramic bushings */}
        {[-0.36, 0.36].map((tx, tIdx) => (
          <group key={`xfmr-${tIdx}`} position={[tx, 3.88, 0.22]}>
            <Cyl r={0.22} h={0.68} pos={[0, 0, 0]} color="#586270" />
            <Cyl r={0.035} h={0.18} pos={[-0.08, 0.42, 0]} color="#8C6E58" />
            <Cyl r={0.035} h={0.18} pos={[0.08, 0.42, 0]} color="#8C6E58" />
          </group>
        ))}
        {/* Electric arc flash spheres right when the grid trips! */}
        {sparking ? (
          <group position={[0, 4.25, 0.28]}>
            <mesh layers={LAYER_FX}>
              <sphereGeometry args={[0.46 + sparkPulse * 0.32, 14, 12]} />
              <meshBasicMaterial color="#CFE8FF" transparent opacity={0.68 * sparkPulse} depthWrite={false} />
            </mesh>
            <mesh layers={LAYER_FX}>
              <sphereGeometry args={[0.92, 14, 12]} />
              <meshBasicMaterial color="#96C6FF" transparent opacity={0.26 * sparkPulse} depthWrite={false} />
            </mesh>
            <pointLight position={[0, 0, 0.4]} color="#B8DCFF" intensity={6.5 * sparkPulse} distance={11} decay={1.6} />
          </group>
        ) : null}
      </group>

      {/* FOREGROUND/MIDGROUND CCTV & TRAFFIC POLE WHOSE RED LEDS EXTINGUISH SIMULTANEOUSLY */}
      <group position={[1.52, 0, -0.84]}>
        <Cyl r={0.068} r2={0.056} h={4.1} pos={[0, 2.05, 0]} color="#38414E" />
        <Box size={[0.28, 0.68, 0.24]} pos={[-0.24, 2.74, 0.08]} color="#2A313C" />
        {[2.92, 2.74, 2.56].map((ly, lIdx) => (
          <mesh key={`tl-${lIdx}`} position={[-0.24, ly, 0.205]} layers={LAYER_FX}>
            <circleGeometry args={[0.068, 14]} />
            <meshBasicMaterial
              color={!powerOn ? "#2E3642" : lIdx === 0 ? "#F05848" : "#343E4A"}
            />
          </mesh>
        ))}
        <SurveillanceCameraProp pos={[-0.18, 3.38, 0.14]} rotY={-0.48} tilt={0.42} active={powerOn} time={time} scale={1.08} />
        <SurveillanceCameraProp pos={[0.20, 3.62, 0.12]} rotY={-0.84} tilt={0.36} active={powerOn} time={time + 1.2} scale={1.02} />
      </group>

      {/* Left eave wall & second pair of CCTV cameras dying in unison */}
      <group position={[-2.95, 0, -0.65]}>
        <Box size={[1.48, 3.8, 1.85]} pos={[0, 1.9, 0]} color="#788292" />
        <Box size={[1.18, 2.15, 0.08]} pos={[0.06, 1.08, 0.94]} color="#545E6E" />
        <SurveillanceCameraProp pos={[0.78, 2.94, 0.88]} rotY={0.62} tilt={0.38} active={powerOn} time={time + 0.6} scale={1.04} />
        <VintageBicycleProp pos={[1.05, 0, 0.52]} rotY={0.44} frameColor="#647B92" />
      </group>

      {/* Boulevard streetlamps + apartment facades transitioning from lit night to blackout */}
      <StreetLampProp pos={[-2.2, 0, -2.1]} height={4.4} lit={powerOn} />
      <StreetLampProp pos={[3.4, 0, -4.8]} rotY={Math.PI} height={4.5} lit={powerOn} />
      <StreetLampProp pos={[-4.6, 0, -5.2]} height={4.5} lit={powerOn} />
      <UrbanApartmentFacade pos={[-5.2, 4.1, -11.6]} width={10.2} height={8.4} seed={4605} isNight={powerOn} floors={5} cols={4} />
      <UrbanApartmentFacade pos={[5.2, 4.1, -12.0]} width={10.6} height={8.4} seed={4606} isNight={powerOn} floors={5} cols={5} />
      <OverheadWires y={4.85} spanX={16.8} zPositions={[-2.45, -6.2, -9.8]} sag={0.44} />
      <PainterlyTree pos={[-4.4, 0, -6.4]} seed={4615} mood="rainy" scale={1.18} time={time} />
      <PainterlyTree pos={[4.6, 0, -6.8]} seed={4616} mood="rainy" scale={1.14} time={time} />
    </group>
  );
};

/** 3D Articulated Ink-Black Detaching Shadow Figure for Surreal Mindscape #1 (Shot 06) */
const DetachingCorridorShadowFigure: React.FC<{ u: number; time: number }> = ({ u, time }) => {
  // u=0..0.22: lies flat behind Khải's heels at [-0.36, 0.02, -0.62]; u=0.22..1.0: peels upright & creeps to ajar door [0.88, 0, -1.72]!
  const peel = Math.min(1, Math.max(0, (u - 0.14) / 0.28));
  const creep = Math.min(1, Math.max(0, (u - 0.34) / 0.62));
  const sx = -0.34 + creep * 1.20;
  const sz = -0.64 - creep * 1.06;
  const pitchUp = (1 - peel) * 1.38;
  const stepSw = creep > 0.02 && creep < 0.98 ? Math.sin(creep * 14) * 0.24 : 0;
  const reachArm = Math.min(1, Math.max(0, (u - 0.68) / 0.28));
  const col = "#242832";
  return (
    <group position={[sx, 0.02, sz]} rotation={[-pitchUp, 0.72, 0]}>
      {/* Dark shadow puddle ribbon still stretching faintly back toward Khải's heels */}
      <mesh position={[-0.18, 0.01, 0.22]} rotation={[-Math.PI / 2, 0, 0.4]} layers={LAYER_FX}>
        <circleGeometry args={[0.32, 18]} />
        <meshBasicMaterial color="#1F232C" transparent opacity={0.48} />
      </mesh>
      {/* 3D dark silhouette head + glowing pinpoint Pale-Amber temptation eyes */}
      <mesh position={[0, 1.24, 0]} castShadow={false}>
        <sphereGeometry args={[0.31, 18, 14]} />
        <meshStandardMaterial color={col} roughness={0.95} />
      </mesh>
      {peel > 0.55 ? (
        <>
          <mesh position={[0.09, 1.26, 0.28]} layers={LAYER_FX}>
            <circleGeometry args={[0.022, 10]} />
            <meshBasicMaterial color="#F2C878" transparent opacity={0.76} />
          </mesh>
          <mesh position={[-0.05, 1.26, 0.29]} layers={LAYER_FX}>
            <circleGeometry args={[0.022, 10]} />
            <meshBasicMaterial color="#F2C878" transparent opacity={0.76} />
          </mesh>
        </>
      ) : null}
      {/* Slender ink torso & creeping legs */}
      <Cyl r={0.022} h={0.86} pos={[0, 0.56, 0]} color={col} />
      <Cyl r={0.018} h={0.44} pos={[-0.07, 0.22, stepSw * 0.25]} rot={[stepSw, 0, 0]} color={col} />
      <Cyl r={0.018} h={0.44} pos={[0.07, 0.22, -stepSw * 0.25]} rot={[-stepSw, 0, 0]} color={col} />
      {/* Right shadow arm stretching forward toward the unlatched brass doorknob! */}
      <Cyl
        r={0.016}
        h={0.46}
        pos={[0.14, 0.84 + reachArm * 0.12, 0.14 + reachArm * 0.22]}
        rot={[0.55 + reachArm * 0.78, 0, -0.22]}
        color={col}
      />
      <Cyl r={0.016} h={0.40} pos={[-0.14, 0.72, 0.04]} rot={[0.18, 0, 0.18]} color={col} />
      {
        /* Subtle pulsing ring around the brass doorknob target when shadow hand nears it */
        reachArm > 0.35 ? (
          <mesh position={[0.22, 0.98, 0.42]} layers={LAYER_FX}>
            <sphereGeometry args={[0.09 + Math.sin(time * 5) * 0.02, 10, 10]} />
            <meshBasicMaterial color="#F8CF80" transparent opacity={0.26 * reachArm} depthWrite={false} />
          </mesh>
        ) : null
      }
    </group>
  );
};

/** Shot 06 — Surreal Mindscape #1: Blackout Apartment Hallway Where Khải's 3D Shadow Detaches & Creeps to Unlatched Brass Doorknobs */
export const DimHallwayDetachingShadowUnlatchedDoorsSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  return (
    <group>
      {/* Long apartment corridor oak floor, woven runner carpet, wainscoted walls & ceiling moldings */}
      <Box size={[4.2, 0.22, 11.6]} pos={[0, -0.11, -1.8]} color="#7A6452" />
      <Box size={[1.48, 0.014, 10.4]} pos={[0, 0.007, -1.8]} color="#6E5A58" shadow={false} />
      <Box size={[1.26, 0.016, 10.2]} pos={[0, 0.009, -1.8]} color="#846D68" shadow={false} />

      {/* Left & right corridor walls with two-tone wood wainscoting */}
      <Box size={[0.24, 3.6, 11.6]} pos={[-1.92, 1.8, -1.8]} color="#948C82" />
      <Box size={[0.05, 1.12, 11.4]} pos={[-1.78, 0.56, -1.8]} color="#685444" />
      <Box size={[0.24, 3.6, 11.6]} pos={[1.92, 1.8, -1.8]} color="#948C82" />
      <Box size={[0.05, 1.12, 11.4]} pos={[1.78, 0.56, -1.8]} color="#685444" />
      <Box size={[4.2, 0.24, 11.6]} pos={[0, 3.62, -1.8]} color="#7D8490" />

      {/* End-of-corridor moonlit frosted window casting long cool beam down the dark hall (z=-6.8) */}
      <Box size={[4.2, 3.6, 0.24]} pos={[0, 1.8, -6.85]} color="#7E8694" />
      <DetailedCityWindow
        pos={[0, 1.92, -6.70]}
        w={1.68}
        h={1.82}
        skyColor="#546E96"
        curtainColor="#5C667A"
        isNight={true}
      />
      <pointLight position={[0, 2.2, -5.4]} color="#B8D2F4" intensity={2.6} distance={8.5} decay={1.7} />

      {/* Dead ceiling dome fixtures + DEAD upper-corner CCTV camera (active={false}, extinguished red eye!) */}
      {[-0.6, -3.6].map((lz, lIdx) => (
        <group key={`dead-dome-${lIdx}`} position={[0, 3.46, lz]}>
          <Cyl r={0.22} h={0.05} pos={[0, 0.02, 0]} color="#4C5460" />
          <mesh position={[0, -0.02, 0]}>
            <sphereGeometry args={[0.16, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.5]} />
            <meshStandardMaterial color="#8E96A4" roughness={0.6} />
          </mesh>
        </group>
      ))}
      <SurveillanceCameraProp pos={[-1.56, 3.16, -1.45]} rotY={0.54} tilt={0.38} active={false} time={time} scale={1.06} />

      {/* 4 RECESSED APARTMENT DOORS WITH GLINTING BRASS DOORKNOBS (Right door at z=-1.92 is AJAR with warm crack!) */}
      {([-1.45, -4.15] as const).map((dz, dIdx) => (
        <group key={`ldoor-${dIdx}`} position={[-1.76, 0, dz]} rotation={[0, Math.PI / 2, 0]}>
          <Box size={[1.08, 2.34, 0.09]} pos={[0, 1.17, 0]} color="#5A4535" />
          <Box size={[0.92, 2.20, 0.05]} pos={[0, 1.10, 0.03]} color="#6E5644" />
          <Cyl r={0.032} h={0.07} pos={[0.34, 1.02, 0.08]} rot={[Math.PI / 2, 0, 0]} color="#D6B066" />
          <Box size={[0.68, 0.018, 0.42]} pos={[0, 0.01, 0.28]} color="#7D6856" shadow={false} />
        </group>
      ))}

      {/* RIGHT NEAR DOOR (z=-1.92): UNLATCHED & SLIGHTLY AJAR — the exact temptation target of the creeping shadow! */}
      <group position={[1.76, 0, -1.92]} rotation={[0, -Math.PI / 2, 0]}>
        <Box size={[1.10, 2.36, 0.10]} pos={[0, 1.18, 0]} color="#584333" />
        {/* Warm interior hallway crack visible behind ajar leaf */}
        <mesh position={[0.36, 1.12, -0.02]} layers={LAYER_FX}>
          <planeGeometry args={[0.16, 2.16]} />
          <meshBasicMaterial color="#FFD896" transparent opacity={0.72} />
        </mesh>
        <pointLight position={[-0.12, 1.15, 0.24]} color="#F8C87C" intensity={1.85} distance={3.8} decay={1.9} />
        {/* Hinged door leaf swung slightly ajar (-0.22 rad) exposing prominent polished brass doorknob */}
        <group position={[-0.46, 0, 0.03]} rotation={[0, 0.22, 0]}>
          <Box size={[0.94, 2.22, 0.05]} pos={[0.47, 1.11, 0]} color="#725A46" />
          <Cyl r={0.038} h={0.08} pos={[0.82, 1.02, 0.06]} rot={[Math.PI / 2, 0, 0]} color="#E8C272" />
          <mesh position={[0.82, 1.02, 0.11]} layers={LAYER_FX}>
            <sphereGeometry args={[0.045, 10, 10]} />
            <meshBasicMaterial color="#FFF0B8" transparent opacity={0.55} />
          </mesh>
        </group>
        {/* Crooked doormat & forgotten brass key ring on small hall console shelf */}
        <Box size={[0.68, 0.018, 0.40]} pos={[0.04, 0.01, 0.30]} rot={[0, 0.09, 0]} color="#846D58" shadow={false} />
      </group>

      {/* Right far closed door (z=-4.45) + hallway lived-in clutter: umbrella stand, electric meter panel, slippers */}
      <group position={[1.76, 0, -4.45]} rotation={[0, -Math.PI / 2, 0]}>
        <Box size={[1.08, 2.34, 0.09]} pos={[0, 1.17, 0]} color="#5A4535" />
        <Box size={[0.92, 2.20, 0.05]} pos={[0, 1.10, 0.03]} color="#6E5644" />
        <Cyl r={0.032} h={0.07} pos={[-0.34, 1.02, 0.08]} rot={[Math.PI / 2, 0, 0]} color="#D6B066" />
      </group>

      {/* Wall-mounted apartment electric meter boxes (all status LEDs dark!) & fire hose cabinet */}
      <group position={[-1.74, 1.62, -2.78]} rotation={[0, Math.PI / 2, 0]}>
        {[-0.26, 0, 0.26].map((mx, mIdx) => (
          <Box key={`meter-${mIdx}`} size={[0.22, 0.34, 0.10]} pos={[mx, 0, 0]} color="#7C8694" />
        ))}
      </group>
      <Cyl r={0.13} r2={0.11} h={0.46} pos={[1.54, 0.23, -0.82]} color="#5E6878" />
      <Cyl r={0.012} h={0.68} pos={[1.52, 0.42, -0.80]} rot={[0.16, 0, -0.14]} color="#4B6680" />

      {/* SURREAL 3D INK-BLACK SHADOW DETACHING FROM KHẢI'S FEET & CREEPING TOWARD THE AJAR BRASS DOORKNOB */}
      <DetachingCorridorShadowFigure u={u} time={time} />
      <AtmosphericParticles3D variant="dust-motes" count={18} span={[3.2, 2.6, 5.4]} center={[0, 1.4, -2.2]} time={time} seed={4606} />
    </group>
  );
};
