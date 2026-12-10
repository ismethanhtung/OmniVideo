// EP40 Act I — Auteur Flagship v2.12 (>= 600 Lines of Substantive 3D World-Building)
// Topic: "Vui một mình mà không cô độc, ở giữa đám đông mà không đánh mất mình" (Donald Winnicott)
// Shots 01, 02, 04, 05, 06 (Shot 03 is <PsychologyConceptPlate motif="vinyl-window" />)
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
  WallACUnit,
} from "../engine/ling/decor3d";

export const fridayLobbyExitLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#1F2635",
  fogNear: 7.0,
  fogFar: 28,
  sun: { pos: [-3.4, 5.6, 3.0], color: "#DFBA86", intensity: 1.04, shadow: 14 },
  hemi: { sky: "#60708C", ground: "#252932", intensity: 0.58 },
  exposure: 0.94,
  bloom: 0.52,
  aperture: 0.40,
};

export const silentApartmentTVNoiseLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#1B2130",
  fogNear: 5.5,
  fogFar: 22,
  sun: { pos: [-2.2, 4.2, 2.4], color: "#8EB0DC", intensity: 0.86, shadow: 11 },
  hemi: { sky: "#51627E", ground: "#20232C", intensity: 0.52 },
  exposure: 0.92,
  bloom: 0.46,
  aperture: 0.42,
};

export const rooftopPartyMaskLook: Look = {
  ...nostalgicDuskLook,
  fog: "#26202C",
  fogNear: 6.2,
  fogFar: 25,
  sun: { pos: [2.6, 5.0, 2.5], color: "#F2C484", intensity: 1.12, shadow: 12 },
  hemi: { sky: "#6E6A86", ground: "#2E2524", intensity: 0.58 },
  exposure: 0.95,
  bloom: 0.54,
  aperture: 0.42,
};

export const nightSubwayChameleonLook: Look = {
  ...mutedOfficeLook,
  fog: "#1E2632",
  fogNear: 6.0,
  fogFar: 24,
  sun: { pos: [0.4, 4.4, 2.2], color: "#A8C2DC", intensity: 0.92, shadow: 12 },
  hemi: { sky: "#5C6F88", ground: "#232932", intensity: 0.55 },
  exposure: 0.93,
  bloom: 0.46,
  aperture: 0.38,
};

export const balconyHundredWindowsLook: Look = {
  ...melancholyAlleyLook,
  fog: "#1B2231",
  fogNear: 7.5,
  fogFar: 30,
  sun: { pos: [-3.0, 5.8, 2.6], color: "#9CB4D6", intensity: 0.90, shadow: 14 },
  hemi: { sky: "#556784", ground: "#21252E", intensity: 0.54 },
  exposure: 0.93,
  bloom: 0.50,
  aperture: 0.36,
};

/**
 * Shot 01 — Friday Evening Office Tower Lobby Plaza:
 * Warm revolving glass lobby doors behind, wet granite steps, brass handrails,
 * evening coworkers streaming out toward nightlife while hero slows beside stone colonnade.
 */
export const FridayLobbyCrowdDrainExitSet: React.FC<{ time: number }> = ({ time }) => {
  const doorAngle = time * 0.65;
  const puddleGlow = 0.17 + 0.04 * Math.sin(time * 2.2);
  return (
    <group>
      <mesh position={[0, 7.5, -18.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#1B2333" />
      </mesh>
      <mesh position={[0, 2.2, -18.2]} layers={LAYER_FX}>
        <planeGeometry args={[68, 8.5]} />
        <meshBasicMaterial color="#3B384A" transparent opacity={0.38} />
      </mesh>

      <Box size={[18.0, 0.36, 9.4]} pos={[0, -0.18, 0.2]} color="#393F4A" />
      <Box size={[18.0, 0.24, 4.6]} pos={[0, -0.26, 3.4]} color="#2A2F38" />
      {Array.from({ length: 13 }).map((_, idx) => (
        <Box
          key={`plaza-seam-${idx}`}
          size={[0.03, 0.012, 7.6]}
          pos={[-6.6 + idx * 1.1, 0.004, -0.2]}
          color="#2B303A"
          shadow={false}
        />
      ))}

      <Box size={[9.8, 0.16, 2.8]} pos={[-0.4, 0.08, -2.55]} color="#4B515E" />
      <Box size={[9.2, 0.16, 2.2]} pos={[-0.4, 0.24, -2.85]} color="#555C6A" />
      {[-3.4, 2.6].map((hx, hIdx) => (
        <group key={`handrail-${hIdx}`} position={[hx, 0.16, -2.15]}>
          <Cyl r={0.026} h={0.78} pos={[0, 0.39, 0]} color="#8C7A5B" />
          <Cyl r={0.026} h={0.78} pos={[0, 0.55, -0.76]} color="#8C7A5B" />
          <Box size={[0.045, 0.045, 0.92]} pos={[0, 0.84, -0.38]} rot={[0.20, 0, 0]} color="#A6906A" />
        </group>
      ))}

      <group position={[-0.4, 0.32, -3.55]}>
        <Box size={[9.6, 4.8, 0.42]} pos={[0, 2.4, -0.55]} color="#313744" />
        <mesh position={[0, 2.05, -0.30]} layers={LAYER_FX}>
          <planeGeometry args={[7.8, 3.7]} />
          <meshBasicMaterial color="#D8AD72" transparent opacity={0.44} />
        </mesh>
        {[-3.9, -1.75, 1.75, 3.9].map((cx, cIdx) => (
          <group key={`lobby-col-${cIdx}`} position={[cx, 0, 0]}>
            <Box size={[0.56, 4.75, 0.58]} pos={[0, 2.38, 0]} color="#464D5A" />
            <Box size={[0.66, 0.28, 0.68]} pos={[0, 0.14, 0]} color="#353B46" />
            <Box size={[0.64, 0.22, 0.66]} pos={[0, 4.65, 0]} color="#3A414E" />
          </group>
        ))}

        <group position={[0, 0, 0.06]}>
          <Cyl r={1.18} h={0.08} pos={[0, 2.74, 0]} color="#3B352E" />
          <Cyl r={0.05} h={2.72} pos={[0, 1.36, 0]} color="#8A7656" />
          {[0, 1, 2, 3].map((wing) => (
            <group key={`door-wing-${wing}`} rotation={[0, doorAngle + (wing * Math.PI) / 2, 0]}>
              <Box size={[1.08, 2.56, 0.04]} pos={[0.56, 1.32, 0]} color="#7C6A4E" />
              <mesh position={[0.56, 1.32, 0.025]} layers={LAYER_FX}>
                <planeGeometry args={[0.92, 2.32]} />
                <meshBasicMaterial color="#F2CFA0" transparent opacity={0.28} />
              </mesh>
            </group>
          ))}
        </group>

        <Box size={[10.4, 0.22, 1.65]} pos={[0, 3.12, 0.58]} color="#2A303B" />
        {[-2.8, -1.4, 0, 1.4, 2.8].map((lx, lIdx) => (
          <mesh key={`canopy-spot-${lIdx}`} position={[lx, 3.00, 0.72]} rotation={[Math.PI / 2, 0, 0]} layers={LAYER_FX}>
            <circleGeometry args={[0.11, 14]} />
            <meshBasicMaterial color="#FFE5B4" />
          </mesh>
        ))}
      </group>

      <UrbanApartmentFacade pos={[6.6, 3.8, -9.2]} rotY={-0.22} width={9.6} height={7.6} seed={401} isNight floors={4} cols={4} />
      <PainterlyTree pos={[-5.4, 0, -3.2]} seed={402} mood="night" scale={1.04} time={time} />
      <PainterlyTree pos={[4.9, 0, -2.8]} seed={403} mood="night" scale={0.96} time={time} />
      <StreetLampProp pos={[-4.2, 0, -0.6]} rotY={0.25} height={4.3} lit />
      <StreetLampProp pos={[3.9, 0, -0.4]} rotY={-2.8} height={4.3} lit />

      <ProceduralNPC lane={[[-14.0, 0, -1.25], [14.0, 0, -1.25]]} speed={0.86} seed={4011} time={time} />
      <ProceduralNPC lane={[[-13.5, 0, -1.48], [14.5, 0, -1.48]]} speed={0.84} seed={4012} time={time} />
      <ProceduralNPC lane={[[14.0, 0, 0.55], [-14.0, 0, 0.55]]} speed={0.74} seed={4013} isBlank time={time} />
      <ProceduralNPC pos={[-2.35, 0, -1.55]} rotY={0.52} seed={4014} mode="stand" time={time} />
      <ProceduralNPC pos={[-1.82, 0, -1.62]} rotY={-0.64} seed={4015} mode="stand" time={time} />

      <mesh position={[0.85, 0.008, 0.35]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.45, 0.66, 1]} layers={LAYER_FX}>
        <circleGeometry args={[0.76, 24]} />
        <meshBasicMaterial color="#E6C28E" transparent opacity={puddleGlow} />
      </mesh>
      <mesh position={[-1.95, 0.008, 0.72]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.15, 0.54, 1]} layers={LAYER_FX}>
        <circleGeometry args={[0.58, 20]} />
        <meshBasicMaterial color="#9BB6DC" transparent opacity={puddleGlow * 0.85} />
      </mesh>

      <pointLight position={[-0.4, 2.85, -2.4]} color="#F5C784" intensity={2.4} distance={8.5} decay={2} />

      <group position={[-2.18, 0, 1.88]}>
        <Cyl r={0.09} h={0.92} pos={[0, 0.46, 0]} color="#252B35" />
        <Cyl r={0.11} h={0.06} pos={[0, 0.92, 0]} color="#3C4452" />
      </group>
      <group position={[2.32, 0, 1.96]}>
        <Box size={[0.18, 3.4, 0.42]} pos={[0, 1.7, 0]} color="#202630" />
      </group>
    </group>
  );
};

/**
 * Shot 02 — Silent Dark Apartment & Reflexive TV Static Glow:
 * Wong Kar-wai half-open entryway doorframe in right foreground, kicked-off leather shoes,
 * umbrella bucket, flickering cold cobalt TV on left side console, hero seated on low sofa
 * at [0.42, 0.10, -0.88] with open floor in front (ZERO table clipping).
 */
export const SilentApartmentTVStaticNoiseSet: React.FC<{ time: number }> = ({ time }) => {
  const tvFlicker = 0.76 + 0.18 * Math.sin(time * 11.4) + 0.06 * Math.cos(time * 19.2);
  return (
    <group>
      <Box size={[7.6, 0.24, 6.4]} pos={[0, -0.12, -0.2]} color="#493B31" />
      <Box size={[7.6, 3.8, 0.22]} pos={[0, 1.9, -2.55]} color="#353C4A" />
      <Box size={[0.22, 3.8, 6.4]} pos={[-3.25, 1.9, -0.2]} color="#2E3542" />
      <Box size={[0.22, 3.8, 6.4]} pos={[3.25, 1.9, -0.2]} color="#2B313E" />
      <RoomTrim w={6.5} d={6.0} h={3.75} backZ={-2.55} leftX={-3.25} color="#4B3D34" />

      <Box size={[2.55, 0.018, 1.65]} pos={[0.18, 0.01, -0.45]} color="#4F5868" shadow={false} />
      <Box size={[2.35, 0.02, 1.45]} pos={[0.18, 0.014, -0.45]} color="#5C6678" shadow={false} />

      <DetailedCityWindow
        pos={[0.82, 1.96, -2.41]}
        w={2.25}
        h={1.78}
        skyColor="#1D2940"
        curtainColor="#4A5368"
        frameColor="#7C8390"
        isNight
      />
      <WallACUnit pos={[-1.55, 3.06, -2.38]} />
      <StuffedBookshelf pos={[-2.18, 0, -2.18]} w={1.12} h={2.02} />

      <group position={[0.42, 0, -0.94]}>
        <Box size={[1.76, 0.36, 0.72]} pos={[0, 0.24, 0]} color="#4E5869" />
        <Box size={[1.76, 0.56, 0.18]} pos={[0, 0.66, -0.27]} rot={[-0.08, 0, 0]} color="#465060" />
        <Box size={[0.18, 0.52, 0.72]} pos={[-0.84, 0.42, 0]} color="#424B5A" />
        <Box size={[0.18, 0.52, 0.72]} pos={[0.84, 0.42, 0]} color="#424B5A" />
        {[-0.74, 0.74].map((lx, lIdx) => (
          <group key={`sofa-leg-${lIdx}`}>
            <Cyl r={0.03} h={0.10} pos={[lx, 0.05, 0.26]} color="#352920" />
            <Cyl r={0.03} h={0.10} pos={[lx, 0.05, -0.26]} color="#352920" />
          </group>
        ))}
        <Box size={[0.38, 0.28, 0.14]} pos={[-0.54, 0.54, -0.10]} rot={[0.12, 0.22, 0.18]} color="#8C745C" />
        <Box size={[0.46, 0.08, 0.54]} pos={[0.58, 0.45, 0.02]} rot={[0, 0.12, 0]} color="#6A5A4E" />
      </group>

      <group position={[1.64, 0, -0.92]}>
        <Cyl r={0.22} h={0.04} pos={[0, 0.48, 0]} color="#68503E" />
        {[-0.12, 0.12].map((sx, sIdx) => (
          <Cyl key={`stool-leg-${sIdx}`} r={0.022} h={0.48} pos={[sx, 0.24, 0.08]} color="#4A382B" />
        ))}
        <Cyl r={0.022} h={0.48} pos={[0, 0.24, -0.13]} color="#4A382B" />
        <Box size={[0.14, 0.02, 0.09]} pos={[-0.04, 0.51, 0.04]} rot={[0, 0.24, 0]} color="#2A303A" />
        <DrinkMugProp pos={[0.08, 0.50, -0.04]} seed={402} steam={false} time={time} />
      </group>

      <group position={[-1.36, 0, -0.18]} rotation={[0, 0.62, 0]}>
        <Box size={[1.18, 0.46, 0.44]} pos={[0, 0.23, 0]} color="#5A4535" />
        <Box size={[0.50, 0.30, 0.03]} pos={[-0.28, 0.23, 0.22]} color="#4A382B" />
        <Box size={[0.50, 0.30, 0.03]} pos={[0.28, 0.23, 0.22]} color="#4A382B" />
        <Box size={[0.38, 0.08, 0.28]} pos={[-0.28, 0.50, 0]} color="#2B303A" />
        <Box size={[0.96, 0.58, 0.07]} pos={[0.04, 0.84, 0]} color="#1E232C" />
        <Box size={[0.32, 0.04, 0.20]} pos={[0.04, 0.48, 0]} color="#2A303A" />
        <Cyl r={0.03} h={0.12} pos={[0.04, 0.52, 0]} color="#262B34" />
        <mesh position={[0.04, 0.84, 0.042]} layers={LAYER_FX}>
          <planeGeometry args={[0.88, 0.50]} />
          <meshBasicMaterial color="#9CC4F6" transparent opacity={0.78 * tvFlicker} />
        </mesh>
        {[-0.14, -0.02, 0.10].map((sy, sIdx) => (
          <mesh key={`tv-bar-${sIdx}`} position={[0.04, 0.84 + sy, 0.046]} layers={LAYER_FX}>
            <planeGeometry args={[0.82, 0.045]} />
            <meshBasicMaterial color="#D8ECFF" transparent opacity={0.34 * tvFlicker} />
          </mesh>
        ))}
      </group>
      <pointLight position={[-0.92, 0.96, -0.32]} color="#8AB8F0" intensity={1.65 * tvFlicker} distance={4.8} decay={2} />

      <group position={[1.95, 0, 0.42]}>
        <Box size={[0.76, 0.015, 0.48]} pos={[0, 0.008, 0]} color="#5C4E42" shadow={false} />
        <Box size={[0.13, 0.08, 0.28]} pos={[-0.18, 0.04, -0.04]} rot={[0, 0.34, 0]} color="#2C2420" />
        <Box size={[0.13, 0.08, 0.28]} pos={[0.05, 0.04, 0.08]} rot={[0, -0.42, 0]} color="#2C2420" />
        <Cyl r={0.13} h={0.44} pos={[0.42, 0.22, -0.18]} color="#3E4654" />
        <Cyl r={0.016} h={0.72} pos={[0.40, 0.44, -0.18]} rot={[0.12, 0, -0.14]} color="#222834" />
        <Box size={[0.36, 0.26, 0.10]} pos={[-0.32, 0.13, -0.22]} rot={[0.16, 0.25, 0]} color="#3A332D" />
      </group>

      <group position={[2.86, 1.56, -1.25]}>
        <Box size={[0.04, 0.14, 0.10]} pos={[0, 0, 0]} color="#C8C2B8" />
        <Box size={[0.02, 0.04, 0.03]} pos={[-0.02, 0.02, 0]} color="#8C867C" />
        <Box size={[0.24, 0.92, 0.14]} pos={[0.05, 0.12, 0.56]} color="#4D443C" />
      </group>

      <group position={[2.08, 0, 1.78]}>
        <Box size={[1.15, 3.6, 0.22]} pos={[0.45, 1.8, 0]} color="#1D222C" />
        <Box size={[0.12, 3.5, 0.26]} pos={[-0.14, 1.75, 0]} color="#2A303C" />
      </group>
      <group position={[-2.24, 0, 1.84]}>
        <Box size={[0.82, 3.6, 0.22]} pos={[0, 1.8, 0]} color="#1B202A" />
      </group>
    </group>
  );
};

/**
 * Shot 04 — Rooftop String-Light Party Mask:
 * Warm Edison festoon string lights overhead, wooden rooftop deck & brick parapet,
 * open-4-leg timber dining table at tableZ = -0.88, tableD = 0.66 (back edge -1.21;
 * seated characters placed cleanly behind at z = -1.33 and off left end at x = -1.14!),
 * platters, glasses, foreground bokeh cocktail glass & pergola post.
 */
export const RooftopStringLightPartyMaskSet: React.FC<{ time: number }> = ({ time }) => {
  const bulbPulse = 0.88 + 0.08 * Math.sin(time * 2.8);
  return (
    <group>
      <mesh position={[0, 7.2, -17.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#1F1D2E" />
      </mesh>
      <mesh position={[0, 1.8, -17.1]} layers={LAYER_FX}>
        <planeGeometry args={[68, 7.6]} />
        <meshBasicMaterial color="#4D3A46" transparent opacity={0.34} />
      </mesh>
      {[-8.4, -4.6, -1.2, 2.8, 6.5, 10.2].map((tx, tIdx) => (
        <group key={`skyline-twr-${tIdx}`} position={[tx, 1.2, -13.5 - (tIdx % 2) * 1.8]}>
          <Box size={[2.2, 5.4 + (tIdx % 3) * 1.4, 1.4]} pos={[0, 1.5, 0]} color="#25283A" />
          {[0, 1, 2, 3].map((wy) => (
            <mesh key={`twr-win-${wy}`} position={[(wy % 2 === 0 ? -0.42 : 0.38), 0.4 + wy * 0.92, 0.72]} layers={LAYER_FX}>
              <planeGeometry args={[0.28, 0.22]} />
              <meshBasicMaterial color={wy % 2 === 0 ? "#F2C678" : "#9BB8DE"} transparent opacity={0.74} />
            </mesh>
          ))}
        </group>
      ))}

      <Box size={[13.6, 0.28, 8.2]} pos={[0, -0.14, -0.2]} color="#534033" />
      {Array.from({ length: 16 }).map((_, pIdx) => (
        <Box
          key={`deck-plank-${pIdx}`}
          size={[13.4, 0.012, 0.03]}
          pos={[0, 0.005, -3.4 + pIdx * 0.44]}
          color="#3C2D23"
          shadow={false}
        />
      ))}

      <Box size={[13.6, 1.02, 0.32]} pos={[0, 0.51, -3.35]} color="#5E463D" />
      <Box size={[13.8, 0.09, 0.40]} pos={[0, 1.04, -3.35]} color="#76685C" />
      {[-3.2, 3.2].map((px, pIdx) => (
        <group key={`pergola-side-${pIdx}`}>
          <Box size={[0.16, 3.35, 0.16]} pos={[px, 1.67, -2.85]} color="#453328" />
          <Box size={[0.16, 3.35, 0.16]} pos={[px, 1.67, 1.45]} color="#453328" />
          <Box size={[0.14, 0.16, 4.6]} pos={[px, 3.28, -0.70]} color="#4D392D" />
        </group>
      ))}
      {[-2.4, -1.2, 0.0, 1.2].map((rz, rIdx) => (
        <Box key={`rafter-${rIdx}`} size={[6.8, 0.10, 0.10]} pos={[0, 3.36, rz]} color="#564033" />
      ))}

      {Array.from({ length: 9 }).map((_, bIdx) => {
        const bx = -2.8 + bIdx * 0.70;
        const sagY = 3.08 - Math.sin((bIdx / 8) * Math.PI) * 0.26;
        return (
          <group key={`festoon-${bIdx}`} position={[bx, sagY, -1.05]}>
            <Cyl r={0.012} h={0.10} pos={[0, 0.08, 0]} color="#262220" />
            <mesh position={[0, 0, 0]} layers={LAYER_FX}>
              <sphereGeometry args={[0.055, 10, 8]} />
              <meshBasicMaterial color="#FFE2A2" transparent opacity={bulbPulse} />
            </mesh>
          </group>
        );
      })}

      <group position={[0, 0, -0.88]}>
        <Box size={[1.92, 0.055, 0.66]} pos={[0, 0.74, 0]} color="#6E523D" />
        {[-0.86, 0.86].map((lx, lIdx) =>
          [-0.26, 0.26].map((lz, zIdx) => (
            <Box key={`tbl-leg-${lIdx}-${zIdx}`} size={[0.065, 0.72, 0.065]} pos={[lx, 0.36, lz]} color="#473427" />
          ))
        )}
        <Cyl r={0.16} h={0.025} pos={[-0.38, 0.78, 0.02]} color="#DFD6C6" />
        <Cyl r={0.14} h={0.025} pos={[0.16, 0.78, -0.05]} color="#D6CCB8" />
        <Box size={[0.28, 0.03, 0.18]} pos={[-0.08, 0.78, 0.12]} color="#7D5D46" />
        <Cyl r={0.09} r2={0.07} h={0.18} pos={[-0.72, 0.85, -0.10]} color="#8C96A4" />
        <Cyl r={0.032} h={0.24} pos={[-0.72, 0.96, -0.10]} rot={[0.14, 0, 0.18]} color="#384C3E" />
        {[-0.56, -0.18, 0.28, 0.58].map((gx, gIdx) => (
          <group key={`glass-${gIdx}`} position={[gx, 0.77, gIdx % 2 === 0 ? -0.12 : 0.10]}>
            <Cyl r={0.032} r2={0.026} h={0.11} pos={[0, 0.055, 0]} color={gIdx === 3 ? "#A6C2D8" : "#D89B54"} />
          </group>
        ))}
        <Cyl r={0.045} h={0.09} pos={[0.02, 0.81, -0.14]} color="#C87A56" />
        <mesh position={[0.02, 0.88, -0.14]} layers={LAYER_FX}>
          <sphereGeometry args={[0.028, 8, 8]} />
          <meshBasicMaterial color="#FFE6A8" />
        </mesh>
      </group>

      {[-0.58, 0.58].map((cx, cIdx) => (
        <group key={`back-chair-${cIdx}`} position={[cx, 0, -1.35]}>
          <Box size={[0.42, 0.04, 0.40]} pos={[0, 0.45, 0]} color="#564132" />
          <Box size={[0.42, 0.42, 0.04]} pos={[0, 0.68, -0.18]} color="#4E3A2C" />
          {[-0.17, 0.17].map((lx, i) =>
            [-0.16, 0.16].map((lz, j) => (
              <Box key={`cl-${i}-${j}`} size={[0.04, 0.44, 0.04]} pos={[lx, 0.22, lz]} color="#3B2B20" />
            ))
          )}
        </group>
      ))}
      <group position={[-1.16, 0, -0.88]} rotation={[0, Math.PI / 2, 0]}>
        <Box size={[0.42, 0.04, 0.40]} pos={[0, 0.45, 0]} color="#564132" />
        <Box size={[0.42, 0.42, 0.04]} pos={[0, 0.68, -0.18]} color="#4E3A2C" />
        {[-0.17, 0.17].map((lx, i) =>
          [-0.16, 0.16].map((lz, j) => (
            <Box key={`ecl-${i}-${j}`} size={[0.04, 0.44, 0.04]} pos={[lx, 0.22, lz]} color="#3B2B20" />
          ))
        )}
      </group>

      <ProceduralNPC pos={[-2.15, 0, -2.05]} rotY={0.48} seed={4041} mode="stand" time={time} />
      <ProceduralNPC pos={[2.22, 0, -1.95]} rotY={-0.62} seed={4042} mode="stand" time={time} />

      <pointLight position={[0, 2.55, -0.85]} color="#F6C882" intensity={2.35} distance={7.6} decay={2} />

      <group position={[-1.78, 0, 1.56]}>
        <Cyl r={0.26} h={0.04} pos={[0, 0.94, 0]} color="#3B2D24" />
        <Cyl r={0.04} h={0.94} pos={[0, 0.47, 0]} color="#2A211B" />
        <Cyl r={0.042} r2={0.032} h={0.14} pos={[0.06, 1.03, 0.02]} color="#C89454" />
      </group>
    </group>
  );
};

/**
 * Shot 05 — Late-Night Subway Car Interior:
 * Swaying steel subway carriage, ribbed floor strips, brushed steel poles & swaying grab straps,
 * dark reflective windows with streaking tunnel signal lights, 4 blank-grey passengers on phones,
 * hero seated cleanly on longitudinal bench at [0.18, 0.10, -1.16] with wide open aisle in front.
 */
export const NightSubwayCarGreyChameleonSet: React.FC<{ time: number }> = ({ time }) => {
  const strapSwing = Math.sin(time * 2.3) * 0.09;
  const tunnelStreakX = ((((time * 3.8) % 9.0) + 9.0) % 9.0) - 4.5;
  return (
    <group>
      <Box size={[10.4, 0.24, 4.4]} pos={[0, -0.12, -0.15]} color="#3C424D" />
      {Array.from({ length: 18 }).map((_, rIdx) => (
        <Box
          key={`rib-${rIdx}`}
          size={[10.0, 0.008, 0.03]}
          pos={[0, 0.005, -1.35 + rIdx * 0.16]}
          color="#2E333C"
          shadow={false}
        />
      ))}

      <Box size={[10.4, 3.25, 0.18]} pos={[0, 1.62, -1.62]} color="#49515E" />
      <Box size={[10.4, 0.22, 4.2]} pos={[0, 3.16, -0.15]} color="#535C6A" />
      <Box size={[0.20, 3.25, 4.2]} pos={[-4.85, 1.62, -0.15]} color="#3E4652" />
      <Box size={[0.86, 2.24, 0.08]} pos={[-4.72, 1.12, -0.15]} color="#2A313C" />

      {[-3.0, -0.95, 1.10, 3.15].map((wx, wIdx) => (
        <group key={`sub-win-${wIdx}`} position={[wx, 1.72, -1.51]}>
          <Box size={[1.56, 1.14, 0.06]} pos={[0, 0, 0]} color="#2E3540" />
          <mesh position={[0, 0, 0.036]} layers={LAYER_FX}>
            <planeGeometry args={[1.42, 1.00]} />
            <meshBasicMaterial color="#121722" />
          </mesh>
          <mesh position={[0, -0.14, 0.040]} layers={LAYER_FX}>
            <planeGeometry args={[1.40, 0.22]} />
            <meshBasicMaterial color="#273246" transparent opacity={0.38} />
          </mesh>
        </group>
      ))}

      <mesh position={[tunnelStreakX, 1.78, -1.46]} layers={LAYER_FX}>
        <planeGeometry args={[0.62, 0.09]} />
        <meshBasicMaterial color="#E6AE68" transparent opacity={0.55} />
      </mesh>

      {[-2.4, 0.0, 2.4].map((fx, fIdx) => (
        <group key={`sub-tube-${fIdx}`} position={[fx, 3.03, -0.35]}>
          <Box size={[1.75, 0.05, 0.22]} pos={[0, 0, 0]} color="#434B58" />
          <mesh position={[0, -0.03, 0]} rotation={[Math.PI / 2, 0, 0]} layers={LAYER_FX}>
            <planeGeometry args={[1.62, 0.14]} />
            <meshBasicMaterial color="#D6E6FA" transparent opacity={0.82} />
          </mesh>
        </group>
      ))}

      {[-2.6, 0.0, 2.6].map((ax, aIdx) => (
        <Box key={`ad-card-${aIdx}`} size={[1.36, 0.34, 0.04]} pos={[ax, 2.64, -1.48]} rot={[0.22, 0, 0]} color={aIdx === 1 ? "#6B7B8E" : "#8A7C6A"} />
      ))}

      <group position={[0, 0, -1.24]}>
        <Box size={[8.6, 0.08, 0.48]} pos={[0, 0.44, 0]} color="#4B5B70" />
        <Box size={[8.6, 0.44, 0.08]} pos={[0, 0.72, -0.22]} color="#425164" />
        {[-3.6, -1.8, 0.0, 1.8, 3.6].map((sx, sIdx) => (
          <Box key={`bench-sup-${sIdx}`} size={[0.10, 0.42, 0.42]} pos={[sx, 0.21, -0.02]} color="#2F3642" />
        ))}
        {[-2.25, 2.25].map((gx, gIdx) => (
          <group key={`glass-div-${gIdx}`} position={[gx, 0.46, 0.02]}>
            <Cyl r={0.022} h={1.25} pos={[0, 0.62, 0.20]} color="#8E98A6" />
            <Box size={[0.04, 0.66, 0.42]} pos={[0, 0.36, 0]} color="#6E7C8E" />
          </group>
        ))}
      </group>

      <Cyl r={0.024} h={9.2} pos={[0, 2.38, -0.62]} rot={[0, 0, Math.PI / 2]} color="#9AA4B2" />
      <Cyl r={0.028} h={3.06} pos={[-1.42, 1.53, -0.36]} color="#9AA4B2" />
      <Cyl r={0.028} h={3.06} pos={[1.56, 1.53, -0.36]} color="#9AA4B2" />
      {Array.from({ length: 9 }).map((_, hIdx) => (
        <group key={`strap-${hIdx}`} position={[-3.2 + hIdx * 0.80, 2.38, -0.62]} rotation={[0, 0, strapSwing]}>
          <Box size={[0.026, 0.24, 0.015]} pos={[0, -0.12, 0]} color="#38322E" />
          <Box size={[0.11, 0.11, 0.024]} pos={[0, -0.28, 0]} color="#7D8694" />
        </group>
      ))}

      <ProceduralNPC pos={[-1.48, 0.10, -1.16]} rotY={0.06} seed={4051} mode="sit" isBlank time={time} />
      <ProceduralNPC pos={[-0.76, 0.10, -1.16]} rotY={-0.04} seed={4052} mode="sit" isBlank time={time} />
      <ProceduralNPC pos={[1.38, 0.10, -1.16]} rotY={-0.08} seed={4053} mode="sit" isBlank time={time} />
      <ProceduralNPC pos={[-1.62, 0, -0.32]} rotY={0.65} seed={4054} mode="stand" isBlank time={time} />

      <pointLight position={[0, 2.65, -0.25]} color="#C8DCF5" intensity={1.75} distance={7.2} decay={2} />

      <Cyl r={0.036} h={3.1} pos={[-1.18, 1.55, 1.38]} color="#687280" />
      <Box size={[0.52, 3.1, 0.14]} pos={[1.95, 1.55, 1.52]} color="#252B35" />
    </group>
  );
};

/**
 * Shot 06 — Midnight Apartment Balcony & Iron Security Grille Overlooking Hundred Lit Windows:
 * Hero leans on wrought-iron balcony railing looking across the dark courtyard at dozens of
 * warm amber & cool blue apartment windows — solitude vs crowd is an inner state, never headcount.
 */
export const BalconyIronGrilleHundredWindowsSet: React.FC<{ time: number }> = ({ time }) => {
  const towelSway = Math.sin(time * 1.45) * 0.04;
  return (
    <group>
      <mesh position={[0, 7.4, -18.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#151C2B" />
      </mesh>
      <mesh position={[3.8, 9.2, -17.8]} layers={LAYER_FX}>
        <circleGeometry args={[0.42, 24]} />
        <meshBasicMaterial color="#EDE8D8" transparent opacity={0.82} />
      </mesh>

      <Box size={[6.4, 0.26, 3.4]} pos={[0, -0.13, -0.15]} color="#4B4642" />
      {Array.from({ length: 11 }).map((_, tIdx) => (
        <Box
          key={`tile-${tIdx}`}
          size={[0.025, 0.01, 3.2]}
          pos={[-2.75 + tIdx * 0.55, 0.005, -0.15]}
          color="#35312E"
          shadow={false}
        />
      ))}
      <Box size={[6.4, 0.22, 0.18]} pos={[0, 0.11, -1.52]} color="#5A544E" />

      <group position={[0, 0.22, -1.50]}>
        <Box size={[6.2, 0.055, 0.075]} pos={[0, 0.86, 0]} color="#262B34" />
        <Box size={[6.2, 0.04, 0.05]} pos={[0, 0.12, 0]} color="#262B34" />
        {Array.from({ length: 27 }).map((_, bIdx) => (
          <Cyl
            key={`bal-bar-${bIdx}`}
            r={0.013}
            h={0.76}
            pos={[-2.86 + bIdx * 0.22, 0.49, 0]}
            color="#2B313C"
          />
        ))}
      </group>

      <group position={[-2.05, 0, -0.62]} rotation={[0, 0.28, 0]}>
        <Cyl r={0.016} h={1.26} pos={[-0.42, 0.63, 0]} color="#7C8592" />
        <Cyl r={0.016} h={1.26} pos={[0.42, 0.63, 0]} color="#7C8592" />
        <Cyl r={0.015} h={0.92} pos={[0, 1.24, 0]} rot={[0, 0, Math.PI / 2]} color="#8C95A2" />
        <group position={[-0.16, 1.22, 0]} rotation={[towelSway, 0, 0]}>
          <Box size={[0.30, 0.52, 0.035]} pos={[0, -0.26, 0]} color="#687C94" />
        </group>
        <group position={[0.20, 1.22, 0]} rotation={[-towelSway * 0.8, 0, 0]}>
          <Box size={[0.26, 0.42, 0.035]} pos={[0, -0.21, 0]} color="#C2AA8A" />
        </group>
      </group>

      <group position={[2.28, 0, -0.78]}>
        <Box size={[0.78, 0.58, 0.34]} pos={[0, 0.34, 0]} color="#8E8B84" />
        <Cyl r={0.20} h={0.04} pos={[-0.12, 0.34, 0.18]} rot={[Math.PI / 2, 0, 0]} color="#2F3540" />
        <Cyl r={0.018} h={1.15} pos={[0.42, 0.72, -0.06]} color="#6A5A4C" />
        <Box size={[0.14, 0.06, 0.26]} pos={[-0.62, 0.03, 0.38]} rot={[0, 0.18, 0]} color="#5C4E44" />
        <Box size={[0.14, 0.06, 0.26]} pos={[-0.44, 0.03, 0.42]} rot={[0, -0.10, 0]} color="#5C4E44" />
      </group>

      <Box size={[0.26, 3.8, 3.4]} pos={[-3.08, 1.9, -0.15]} color="#353B47" />
      <Box size={[0.26, 3.8, 3.4]} pos={[3.08, 1.9, -0.15]} color="#353B47" />
      <Box size={[6.4, 0.24, 3.4]} pos={[0, 3.55, -0.15]} color="#2D333E" />

      <UrbanApartmentFacade pos={[-5.4, 3.8, -11.4]} width={9.2} height={7.6} seed={4061} isNight floors={4} cols={4} />
      <UrbanApartmentFacade pos={[4.4, 3.8, -11.4]} width={10.2} height={7.6} seed={4062} isNight floors={4} cols={5} />
      <OverheadWires y={4.4} spanX={13.5} zPositions={[-4.2, -7.4]} sag={0.48} />

      <group position={[-0.25, 2.4, -10.85]}>
        <Box size={[4.6, 7.2, 0.55]} pos={[0, 0.6, -0.3]} color="#212836" />
        {[0, 1, 2].map((fl) =>
          [-1.35, 0.0, 1.35].map((wx, cIdx) => {
            const wy = -0.8 + fl * 1.75;
            const warmSingle = fl === 1 && cIdx === 1;
            const crowdedCool = fl === 2 && cIdx === 0;
            const lit = warmSingle || crowdedCool || (fl + cIdx) % 2 === 0;
            return (
              <group key={`opp-niche-${fl}-${cIdx}`} position={[wx, wy, 0]}>
                <Box size={[0.96, 1.12, 0.14]} pos={[0, 0, 0]} color="#171D28" />
                <mesh position={[0, 0, 0.06]} layers={LAYER_FX}>
                  <planeGeometry args={[0.84, 0.98]} />
                  <meshBasicMaterial
                    color={!lit ? "#141A24" : warmSingle ? "#EAB870" : crowdedCool ? "#8EB4DC" : "#D6A86A"}
                    transparent
                    opacity={lit ? 0.86 : 0.95}
                  />
                </mesh>
              </group>
            );
          })
        )}
      </group>

      <pointLight position={[-1.4, 2.4, 0.8]} color="#DFB47C" intensity={1.05} distance={6.2} decay={2} />

      <group position={[-2.15, 0, 1.28]}>
        <Box size={[0.72, 3.5, 0.18]} pos={[0, 1.75, 0]} color="#1C212B" />
      </group>
      <group position={[2.18, 0, 1.32]}>
        <Box size={[0.14, 3.5, 0.44]} pos={[0, 1.75, 0]} color="#232934" />
      </group>
    </group>
  );
};
