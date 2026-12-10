// EP40 Act II — Auteur Flagship v2.12 (>= 600 Lines of Substantive 3D World-Building)
// Topic: "Vui một mình mà không cô độc, ở giữa đám đông mà không đánh mất mình" (Donald Winnicott)
// Shots 07, 08, 10, 11 (Shot 09 is motif="anchored-crowd", Shot 12 is motif="inner-hearth")
import React from "react";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look } from "../engine/Stage";
import {
  chiaroscuroWallLook,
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
  ParkBenchProp,
  ProceduralNPC,
  RoomTrim,
  StreetLampProp,
  StuffedBookshelf,
  UrbanApartmentFacade,
} from "../engine/ling/decor3d";

export const roundtableEchoOfficeLook: Look = {
  ...mutedOfficeLook,
  fog: "#222A36",
  fogNear: 6.0,
  fogFar: 25,
  sun: { pos: [-2.8, 4.8, 2.5], color: "#B8CCE2", intensity: 0.96, shadow: 12 },
  hemi: { sky: "#687A92", ground: "#282D35", intensity: 0.56 },
  exposure: 0.94,
  bloom: 0.44,
  aperture: 0.42,
};

export const rainyAwningUmbrellasLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#212938",
  fogNear: 6.5,
  fogFar: 27,
  sun: { pos: [2.6, 5.2, 2.8], color: "#C6B498", intensity: 0.98, shadow: 14 },
  hemi: { sky: "#63728A", ground: "#272A32", intensity: 0.56 },
  exposure: 0.93,
  bloom: 0.50,
  aperture: 0.38,
};

export const secondhandRecordShopLook: Look = {
  ...nostalgicDuskLook,
  fog: "#29211D",
  fogNear: 5.8,
  fogFar: 23,
  sun: { pos: [2.4, 4.6, 2.6], color: "#F0C07C", intensity: 1.16, shadow: 11 },
  hemi: { sky: "#8E7A6A", ground: "#2F241D", intensity: 0.60 },
  exposure: 0.96,
  bloom: 0.50,
  aperture: 0.40,
};

export const autumnParkDryTwigsLook: Look = {
  ...melancholyAlleyLook,
  fog: "#2E2722",
  fogNear: 7.0,
  fogFar: 28,
  sun: { pos: [-3.6, 5.0, 2.6], color: "#EEBE78", intensity: 1.18, shadow: 14 },
  hemi: { sky: "#94826E", ground: "#352A22", intensity: 0.62 },
  exposure: 0.96,
  bloom: 0.48,
  aperture: 0.36,
};

export const extraChiaroscuroReserveLook: Look = {
  ...chiaroscuroWallLook,
};

/**
 * Shot 07 — Corporate Glass Conference Room & Unanimous Nodding Echo:
 * Open-4-leg walnut conference table at tableZ = -0.92, tableD = 0.66 (back edge -1.25;
 * seated characters placed cleanly behind at z = -1.37 and off left end at x = -1.26!),
 * frosted glass mullion wall, abstract chart board, coffee credenza, foreground mullion frame.
 */
export const RoundtableNoddingEchoOfficeSet: React.FC<{ time: number }> = ({ time }) => {
  const ledPulse = 0.84 + 0.05 * Math.sin(time * 3.1);
  return (
    <group>
      <Box size={[8.6, 0.24, 6.6]} pos={[0, -0.12, -0.25]} color="#3F444E" />
      <Box size={[4.2, 0.015, 2.55]} pos={[0, 0.008, -0.92]} color="#4D5564" shadow={false} />
      <Box size={[8.6, 3.85, 0.22]} pos={[0, 1.92, -2.75]} color="#424B58" />
      <Box size={[0.22, 3.85, 6.6]} pos={[-3.85, 1.92, -0.25]} color="#39414E" />
      <Box size={[0.22, 3.85, 6.6]} pos={[3.85, 1.92, -0.25]} color="#373F4C" />
      <RoomTrim w={7.7} d={6.2} h={3.8} backZ={-2.75} leftX={-3.85} color="#303640" />

      <DetailedCityWindow
        pos={[2.05, 1.92, -2.61]}
        w={2.35}
        h={1.88}
        skyColor="#5D6F86"
        curtainColor="#4A5464"
        frameColor="#8A929E"
        isNight={false}
      />

      <group position={[-1.18, 1.88, -2.60]}>
        <Box size={[2.24, 1.32, 0.06]} pos={[0, 0, 0]} color="#68717E" />
        <mesh position={[0, 0, 0.036]} layers={LAYER_FX}>
          <planeGeometry args={[2.10, 1.18]} />
          <meshBasicMaterial color="#D5DCE4" />
        </mesh>
        {[-0.68, -0.36, -0.04, 0.28, 0.60].map((bx, bIdx) => {
          const bh = 0.26 + ((bIdx * 3 + 1) % 4) * 0.14;
          return (
            <mesh key={`bar-${bIdx}`} position={[bx, -0.34 + bh / 2, 0.042]} layers={LAYER_FX}>
              <planeGeometry args={[0.18, bh]} />
              <meshBasicMaterial color={bIdx === 3 ? "#5A7D9E" : "#7B8898"} />
            </mesh>
          );
        })}
        <Box size={[1.85, 0.04, 0.09]} pos={[0, -0.66, 0.06]} color="#5A626E" />
        <Cyl r={0.014} h={0.14} pos={[-0.35, -0.63, 0.07]} rot={[0, 0, Math.PI / 2]} color="#2D3540" />
        <Cyl r={0.014} h={0.14} pos={[0.12, -0.63, 0.07]} rot={[0, 0, Math.PI / 2]} color="#A85848" />
      </group>

      <group position={[-3.28, 0, -1.65]} rotation={[0, Math.PI / 2, 0]}>
        <Box size={[1.56, 0.78, 0.44]} pos={[0, 0.39, 0]} color="#4E4238" />
        <Box size={[0.72, 0.64, 0.03]} pos={[-0.38, 0.39, 0.22]} color="#42372E" />
        <Box size={[0.72, 0.64, 0.03]} pos={[0.38, 0.39, 0.22]} color="#42372E" />
        <Cyl r={0.09} r2={0.075} h={0.28} pos={[-0.42, 0.92, 0]} color="#8C95A0" />
        <Box size={[0.12, 0.08, 0.04]} pos={[-0.42, 1.07, 0]} color="#2B3038" />
        {[-0.12, 0.04, 0.20].map((cx, cIdx) => (
          <Cyl key={`cup-${cIdx}`} r={0.038} r2={0.032} h={0.075} pos={[cx, 0.82, 0.04]} color="#E4DFD4" />
        ))}
        <Box size={[0.36, 0.14, 0.26]} pos={[0.48, 0.85, -0.02]} color="#627284" />
      </group>

      <group position={[0, 3.36, -0.92]}>
        <Cyl r={0.012} h={0.48} pos={[-0.95, 0.24, 0]} color="#5C6470" />
        <Cyl r={0.012} h={0.48} pos={[0.95, 0.24, 0]} color="#5C6470" />
        <Box size={[2.32, 0.07, 0.22]} pos={[0, 0, 0]} color="#353C47" />
        <mesh position={[0, -0.038, 0]} rotation={[Math.PI / 2, 0, 0]} layers={LAYER_FX}>
          <planeGeometry args={[2.16, 0.15]} />
          <meshBasicMaterial color="#DCE8F8" transparent opacity={ledPulse} />
        </mesh>
      </group>

      <group position={[0, 0, -0.92]}>
        <Box size={[2.20, 0.055, 0.66]} pos={[0, 0.74, 0]} color="#5D4636" />
        {[-0.98, 0.98].map((lx, lIdx) =>
          [-0.26, 0.26].map((lz, zIdx) => (
            <Box key={`conf-leg-${lIdx}-${zIdx}`} size={[0.065, 0.72, 0.065]} pos={[lx, 0.36, lz]} color="#353B45" />
          ))
        )}
        <Box size={[0.32, 0.018, 0.24]} pos={[0.44, 0.778, -0.06]} rot={[0, -0.05, 0]} color="#EAE3D4" />
        <Cyl r={0.008} h={0.15} pos={[0.62, 0.778, -0.04]} rot={[0, 0.22, Math.PI / 2]} color="#B89458" />
        <Box size={[0.30, 0.018, 0.22]} pos={[-0.52, 0.778, -0.05]} rot={[0, 0.08, 0]} color="#D6DCE4" />
        <Box size={[0.28, 0.018, 0.22]} pos={[-0.92, 0.778, 0.02]} rot={[0, 0.42, 0]} color="#C8D0DC" />
        <Cyl r={0.058} r2={0.044} h={0.20} pos={[-0.04, 0.86, 0.06]} color="#A8C0D4" />
        {[-0.26, 0.20, 0.74].map((gx, gIdx) => (
          <Cyl key={`wglass-${gIdx}`} r={0.028} h={0.085} pos={[gx, 0.81, 0.12]} color="#B8CEE0" />
        ))}
      </group>

      {[-0.52, 0.44].map((cx, cIdx) => (
        <group key={`office-chair-${cIdx}`} position={[cx, 0, -1.39]}>
          <Box size={[0.44, 0.05, 0.42]} pos={[0, 0.45, 0]} color="#2F3540" />
          <Box size={[0.42, 0.46, 0.05]} pos={[0, 0.70, -0.19]} color="#2A303A" />
          <Cyl r={0.03} h={0.42} pos={[0, 0.21, 0]} color="#48505E" />
          <Box size={[0.46, 0.03, 0.05]} pos={[0, 0.03, 0]} color="#3A414E" />
          <Box size={[0.05, 0.03, 0.46]} pos={[0, 0.03, 0]} color="#3A414E" />
        </group>
      ))}
      <group position={[-1.28, 0, -0.92]} rotation={[0, Math.PI / 2, 0]}>
        <Box size={[0.44, 0.05, 0.42]} pos={[0, 0.45, 0]} color="#2F3540" />
        <Box size={[0.42, 0.46, 0.05]} pos={[0, 0.70, -0.19]} color="#2A303A" />
        <Cyl r={0.03} h={0.42} pos={[0, 0.21, 0]} color="#48505E" />
        <Box size={[0.46, 0.03, 0.05]} pos={[0, 0.03, 0]} color="#3A414E" />
      </group>

      <pointLight position={[0, 2.75, -0.85]} color="#D4E4F8" intensity={1.85} distance={7.4} decay={2} />

      <group position={[2.82, 0, -1.78]}>
        <Cyl r={0.16} h={0.04} pos={[0, 0.02, 0]} color="#323842" />
        <Cyl r={0.022} h={1.74} pos={[0, 0.88, 0]} color="#454E5C" />
        {[0, 1, 2].map((hIdx) => (
          <Cyl
            key={`coat-peg-${hIdx}`}
            r={0.012}
            h={0.18}
            pos={[Math.cos(hIdx * 2.1) * 0.08, 1.66, Math.sin(hIdx * 2.1) * 0.08]}
            rot={[0.45, hIdx * 2.1, 0]}
            color="#5C6574"
          />
        ))}
        <Box size={[0.26, 0.78, 0.14]} pos={[-0.08, 1.24, 0.04]} rot={[0, 0.18, 0.05]} color="#3C4656" />
      </group>

      <group position={[0.48, 2.78, -2.62]}>
        <Cyl r={0.21} h={0.06} pos={[0, 0, 0]} rot={[Math.PI / 2, 0, 0]} color="#363D48" />
        <mesh position={[0, 0, 0.036]} layers={LAYER_FX}>
          <circleGeometry args={[0.17, 20]} />
          <meshBasicMaterial color="#DFE4EC" />
        </mesh>
        <Box size={[0.014, 0.10, 0.01]} pos={[0.03, 0.03, 0.042]} rot={[0, 0, -0.65]} color="#1D222B" shadow={false} />
        <Box size={[0.012, 0.13, 0.01]} pos={[-0.02, 0.04, 0.044]} rot={[0, 0, 0.35]} color="#1D222B" shadow={false} />
      </group>

      <group position={[-2.12, 0, 1.62]}>
        <Box size={[0.12, 3.6, 0.12]} pos={[0, 1.8, 0]} color="#262C36" />
        <mesh position={[0.44, 1.6, 0]} layers={LAYER_FX}>
          <planeGeometry args={[0.76, 3.2]} />
          <meshBasicMaterial color="#8BA0B8" transparent opacity={0.14} />
        </mesh>
      </group>
      <group position={[2.18, 0, 1.68]}>
        <Box size={[0.14, 3.6, 0.14]} pos={[0, 1.8, 0]} color="#262C36" />
      </group>
    </group>
  );
};

/**
 * Shot 08 — Rainy Afternoon Corner-Store Awning & Rushing Sidewalk Crowd:
 * Striped canvas awning, warm shop window mullions, stacked wooden crates, vintage clock,
 * wet asphalt street with puddles & crosswalk, rushing commuters along 28m sidewalk lanes
 * while hero stands sheltered and unhurried beneath the timber awning.
 */
export const RainyAwningChasingUmbrellasSet: React.FC<{ time: number }> = ({ time }) => {
  const ripple = 0.18 + 0.05 * Math.sin(time * 3.4);
  const valanceSway = Math.sin(time * 1.9) * 0.025;
  return (
    <group>
      <mesh position={[0, 7.4, -18.0]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#202838" />
      </mesh>
      <mesh position={[0, 2.0, -17.6]} layers={LAYER_FX}>
        <planeGeometry args={[68, 8.0]} />
        <meshBasicMaterial color="#424D60" transparent opacity={0.35} />
      </mesh>

      <Box size={[18.0, 0.32, 4.4]} pos={[0, -0.10, -1.35]} color="#484D58" />
      <Box size={[18.0, 0.18, 0.22]} pos={[0, -0.02, 0.76]} color="#5B616E" />
      <Box size={[18.0, 0.30, 5.4]} pos={[0, -0.22, 3.45]} color="#2D323C" />
      {Array.from({ length: 6 }).map((_, cIdx) => (
        <Box
          key={`xwalk-${cIdx}`}
          size={[1.45, 0.012, 0.34]}
          pos={[2.8, -0.065, 1.15 + cIdx * 0.58]}
          color="#8C9098"
          shadow={false}
        />
      ))}

      <group position={[-1.35, 0.06, -2.78]}>
        <Box size={[5.8, 4.2, 0.48]} pos={[0, 2.1, -0.24]} color="#4B433C" />
        <Box size={[5.8, 0.92, 0.54]} pos={[0, 0.46, -0.22]} color="#3C352F" />

        <group position={[-0.55, 1.72, 0.04]}>
          <Box size={[2.45, 1.54, 0.10]} pos={[0, 0, 0]} color="#352B23" />
          <mesh position={[0, 0, 0.056]} layers={LAYER_FX}>
            <planeGeometry args={[2.26, 1.36]} />
            <meshBasicMaterial color="#DFB478" transparent opacity={0.76} />
          </mesh>
          {[-0.56, 0.0, 0.56].map((mx, mIdx) => (
            <Box key={`shop-mul-${mIdx}`} size={[0.045, 1.42, 0.12]} pos={[mx, 0, 0.02]} color="#42342A" />
          ))}
          <Box size={[2.56, 0.09, 0.22]} pos={[0, -0.80, 0.08]} color="#564538" />
        </group>

        <group position={[1.55, 1.32, 0.04]}>
          <Box size={[1.14, 2.46, 0.10]} pos={[0, 0, 0]} color="#3B2E25" />
          <mesh position={[0, 0.32, 0.058]} layers={LAYER_FX}>
            <planeGeometry args={[0.88, 1.36]} />
            <meshBasicMaterial color="#CFA66E" transparent opacity={0.68} />
          </mesh>
          <Cyl r={0.02} h={0.22} pos={[-0.36, -0.05, 0.09]} color="#9E8864" />
        </group>

        <group position={[0, 2.86, 0.68]} rotation={[0.30, 0, 0]}>
          {Array.from({ length: 11 }).map((_, sIdx) => (
            <Box
              key={`awn-stripe-${sIdx}`}
              size={[0.50, 0.05, 1.58]}
              pos={[-2.50 + sIdx * 0.50, 0, 0]}
              color={sIdx % 2 === 0 ? "#6C4A3E" : "#C4B49C"}
            />
          ))}
          <Box size={[5.55, 0.16, 0.04]} pos={[0, -0.10, 0.79]} rot={[valanceSway, 0, 0]} color="#5E4036" />
        </group>
        <Cyl r={0.022} h={1.55} pos={[-2.68, 2.38, 0.64]} rot={[0.82, 0, 0]} color="#2F343E" />
        <Cyl r={0.022} h={1.55} pos={[2.68, 2.38, 0.64]} rot={[0.82, 0, 0]} color="#2F343E" />

        <group position={[2.32, 2.28, 0.08]}>
          <Cyl r={0.22} h={0.08} pos={[0, 0, 0]} rot={[Math.PI / 2, 0, 0]} color="#323842" />
          <mesh position={[0, 0, 0.046]} layers={LAYER_FX}>
            <circleGeometry args={[0.18, 20]} />
            <meshBasicMaterial color="#D6CEC0" />
          </mesh>
          <Box size={[0.016, 0.11, 0.01]} pos={[0.02, 0.04, 0.052]} rot={[0, 0, -0.4]} color="#1E232B" shadow={false} />
          <Box size={[0.014, 0.14, 0.01]} pos={[-0.04, 0.02, 0.054]} rot={[0, 0, 1.1]} color="#1E232B" shadow={false} />
        </group>

        <group position={[-2.22, 0, 0.42]}>
          <Box size={[0.56, 0.34, 0.42]} pos={[0, 0.17, 0]} color="#6E543E" />
          <Box size={[0.54, 0.32, 0.40]} pos={[0.04, 0.50, -0.02]} rot={[0, 0.12, 0]} color="#7A5E46" />
          <Cyl r={0.14} h={0.42} pos={[0.52, 0.21, 0.06]} color="#434C5A" />
        </group>
      </group>

      <UrbanApartmentFacade pos={[5.6, 3.8, -6.8]} rotY={-0.15} width={9.4} height={7.6} seed={4081} isNight floors={4} cols={4} />
      <PainterlyTree pos={[3.9, 0.06, -2.4]} seed={4082} mood="rainy" scale={1.06} time={time} />
      <StreetLampProp pos={[2.25, 0.06, 0.52]} rotY={-1.57} height={4.3} lit />
      <OverheadWires y={4.6} spanX={13.0} zPositions={[-2.2, -5.0]} sag={0.44} />

      <ProceduralNPC lane={[[-14.5, 0.06, -0.15], [14.5, 0.06, -0.15]]} speed={1.05} seed={4083} isBlank time={time} />
      <ProceduralNPC lane={[[-13.8, 0.06, 0.24], [14.8, 0.06, 0.24]]} speed={1.12} seed={4084} time={time} />
      <ProceduralNPC lane={[[14.5, 0.06, -0.45], [-14.5, 0.06, -0.45]]} speed={0.98} seed={4085} isBlank time={time} />
      <ProceduralNPC lane={[[-14.2, 0.06, 0.48], [14.2, 0.06, 0.48]]} speed={1.08} seed={4086} isBlank time={time} />

      <mesh position={[0.45, 0.068, 0.36]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.4, 0.58, 1]} layers={LAYER_FX}>
        <circleGeometry args={[0.68, 24]} />
        <meshBasicMaterial color="#D8B688" transparent opacity={ripple} />
      </mesh>
      <mesh position={[-1.85, -0.062, 1.35]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.6, 0.65, 1]} layers={LAYER_FX}>
        <circleGeometry args={[0.84, 24]} />
        <meshBasicMaterial color="#8FA8CA" transparent opacity={ripple * 0.9} />
      </mesh>

      <pointLight position={[-1.4, 2.35, -1.8]} color="#F2C07C" intensity={1.95} distance={6.8} decay={2} />

      <group position={[1.45, 0.06, -1.92]} rotation={[0, -0.18, 0]}>
        <Cyl r={0.28} h={0.04} pos={[-0.44, 0.28, 0]} rot={[Math.PI / 2, 0, 0]} color="#2B303A" />
        <Cyl r={0.28} h={0.04} pos={[0.44, 0.28, 0]} rot={[Math.PI / 2, 0, 0]} color="#2B303A" />
        <Cyl r={0.02} h={0.56} pos={[-0.12, 0.44, 0]} rot={[0, 0, -0.78]} color="#5C6C7E" />
        <Cyl r={0.02} h={0.54} pos={[0.20, 0.44, 0]} rot={[0, 0, 0.62]} color="#5C6C7E" />
        <Cyl r={0.02} h={0.48} pos={[0.38, 0.56, 0]} rot={[0, 0, -0.18]} color="#485464" />
        <Box size={[0.18, 0.05, 0.10]} pos={[-0.18, 0.68, 0]} color="#3A2D24" />
        <Box size={[0.24, 0.18, 0.22]} pos={[0.50, 0.66, 0]} color="#6E5640" />
      </group>

      <group position={[-0.65, -0.055, 0.96]}>
        <Box size={[0.58, 0.015, 0.34]} pos={[0, 0, 0]} color="#232830" shadow={false} />
        {[-0.20, -0.10, 0.0, 0.10, 0.20].map((gx, gIdx) => (
          <Box key={`grate-${gIdx}`} size={[0.025, 0.02, 0.28]} pos={[gx, 0.005, 0]} color="#464E5C" shadow={false} />
        ))}
      </group>

      <group position={[-2.36, 0, 1.56]}>
        <Cyl r={0.13} r2={0.11} h={3.8} pos={[0, 1.9, 0]} color="#242932" />
        <Box size={[0.34, 0.46, 0.18]} pos={[0.14, 1.55, 0]} color="#353C48" />
      </group>
    </group>
  );
};

/**
 * Shot 10 — Vintage Secondhand Vinyl Record Shop Tucked in a Brick Alley:
 * Timber shop interior filled with wooden LP browsing crates, multi-colored gouache vinyl sleeves,
 * wall display grid of classic round record discs (LAYER_FX, zero text), brass horn gramophone,
 * warm Edison pendant lamps, woven runner rug, and foreground timber shelf framing.
 */
export const SecondhandRecordAlleyShopCrateSet: React.FC<{ time: number }> = ({ time }) => {
  const lampWarmth = 0.90 + 0.06 * Math.sin(time * 2.5);
  const sleevePalette = ["#B8624C", "#56748E", "#C89E56", "#5E7C66", "#7D6484", "#C8B698", "#8A544A", "#4C6A72"];
  return (
    <group>
      <Box size={[8.2, 0.24, 6.4]} pos={[0, -0.12, -0.25]} color="#4E3A2C" />
      <Box size={[3.6, 0.016, 1.55]} pos={[0.05, 0.008, -0.68]} color="#7A4C3E" shadow={false} />
      <Box size={[3.35, 0.018, 1.32]} pos={[0.05, 0.011, -0.68]} color="#966A4E" shadow={false} />

      <Box size={[8.2, 3.85, 0.22]} pos={[0, 1.92, -2.65]} color="#5C493C" />
      <Box size={[0.22, 3.85, 6.4]} pos={[-3.65, 1.92, -0.25]} color="#514034" />
      <Box size={[0.22, 3.85, 6.4]} pos={[3.65, 1.92, -0.25]} color="#4D3C31" />
      <RoomTrim w={7.3} d={6.0} h={3.8} backZ={-2.65} leftX={-3.65} color="#3E2E23" />

      <StuffedBookshelf pos={[-2.62, 0, -2.26]} w={1.18} h={2.12} />
      <DetailedCityWindow
        pos={[2.18, 1.88, -2.51]}
        w={1.92}
        h={1.74}
        skyColor="#D8A872"
        curtainColor="#6E5848"
        frameColor="#523E30"
        isNight={false}
      />

      <group position={[-0.38, 2.02, -2.52]}>
        {[0, 1].map((row) =>
          [0, 1, 2, 3].map((col) => {
            const idx = row * 4 + col;
            const sx = -0.84 + col * 0.56;
            const sy = 0.28 - row * 0.56;
            return (
              <group key={`wall-lp-${idx}`} position={[sx, sy, 0]}>
                <Box size={[0.44, 0.03, 0.06]} pos={[0, -0.22, 0.03]} color="#423024" />
                <mesh position={[0, 0, 0.024]} layers={LAYER_FX}>
                  <planeGeometry args={[0.42, 0.42]} />
                  <meshBasicMaterial color={sleevePalette[idx % sleevePalette.length]} />
                </mesh>
                <mesh position={[0.04, 0, 0.028]} layers={LAYER_FX}>
                  <circleGeometry args={[0.13, 18]} />
                  <meshBasicMaterial color="#1B1A1E" />
                </mesh>
                <mesh position={[0.04, 0, 0.031]} layers={LAYER_FX}>
                  <circleGeometry args={[0.042, 12]} />
                  <meshBasicMaterial color="#DFBA78" />
                </mesh>
              </group>
            );
          })
        )}
      </group>

      {[-0.64, 0.36].map((cx, cIdx) => (
        <group key={`record-bin-${cIdx}`} position={[cx, 0, -0.98]}>
          <Box size={[0.84, 0.05, 0.56]} pos={[0, 0.72, 0]} color="#684E3A" />
          <Box size={[0.84, 0.28, 0.04]} pos={[0, 0.88, -0.26]} color="#5C4432" />
          <Box size={[0.84, 0.24, 0.04]} pos={[0, 0.86, 0.26]} color="#6E533E" />
          <Box size={[0.04, 0.28, 0.52]} pos={[-0.40, 0.88, 0]} color="#5C4432" />
          <Box size={[0.04, 0.28, 0.52]} pos={[0.40, 0.88, 0]} color="#5C4432" />
          {[-0.36, 0.36].map((lx, i) =>
            [-0.22, 0.22].map((lz, j) => (
              <Box key={`bin-leg-${i}-${j}`} size={[0.055, 0.72, 0.055]} pos={[lx, 0.36, lz]} color="#453326" />
            ))
          )}
          {Array.from({ length: 10 }).map((_, rIdx) => (
            <Box
              key={`lp-sleeve-${rIdx}`}
              size={[0.34, 0.34, 0.016]}
              pos={[-0.18 + (rIdx % 2) * 0.36, 0.94, -0.18 + Math.floor(rIdx / 2) * 0.085]}
              rot={[-0.18 + (rIdx === 7 ? -0.14 : 0), 0, 0]}
              color={sleevePalette[(rIdx + cIdx * 3) % sleevePalette.length]}
            />
          ))}
        </group>
      ))}

      <group position={[1.92, 0, -1.58]} rotation={[0, -0.26, 0]}>
        <Box size={[1.18, 0.86, 0.50]} pos={[0, 0.43, 0]} color="#543E2E" />
        <Box size={[0.44, 0.14, 0.38]} pos={[-0.28, 0.93, 0]} color="#353942" />
        <mesh position={[-0.36, 0.94, 0.20]} layers={LAYER_FX}>
          <planeGeometry args={[0.18, 0.06]} />
          <meshBasicMaterial color="#F2C87E" />
        </mesh>
        <group position={[0.32, 0.86, 0]}>
          <Box size={[0.32, 0.12, 0.32]} pos={[0, 0.06, 0]} color="#6A4D38" />
          <Cyl r={0.12} h={0.015} pos={[0, 0.13, 0]} color="#1A1A1E" />
          <Cyl r={0.016} h={0.22} pos={[0.10, 0.22, -0.08]} rot={[0.4, 0, -0.4]} color="#B89452" />
          <Cyl r={0.04} r2={0.15} h={0.28} pos={[0.02, 0.34, 0.04]} rot={[0.72, 0.2, -0.35]} color="#C8A25A" />
        </group>
      </group>

      {[-0.55, 0.85].map((lx, lIdx) => (
        <group key={`edison-${lIdx}`} position={[lx, 2.86, -1.02]}>
          <Cyl r={0.01} h={0.78} pos={[0, 0.39, 0]} color="#26211D" />
          <Cyl r={0.15} r2={0.05} h={0.12} pos={[0, 0.04, 0]} color="#3B312A" />
          <mesh position={[0, -0.04, 0]} layers={LAYER_FX}>
            <sphereGeometry args={[0.052, 10, 8]} />
            <meshBasicMaterial color="#FFE2A4" transparent opacity={lampWarmth} />
          </mesh>
        </group>
      ))}
      <pointLight position={[0.12, 2.45, -0.95]} color="#F4C27A" intensity={2.15} distance={7.0} decay={2} />

      <group position={[-1.92, 0, -1.42]} rotation={[0, 0.35, 0]}>
        <Box size={[0.54, 0.96, 0.44]} pos={[0, 0.48, 0]} color="#3A2B20" />
        <Cyl r={0.15} h={0.04} pos={[0, 0.64, 0.23]} rot={[Math.PI / 2, 0, 0]} color="#22242A" />
        <Cyl r={0.06} h={0.05} pos={[0, 0.64, 0.24]} rot={[Math.PI / 2, 0, 0]} color="#8C7452" />
        <Cyl r={0.09} h={0.04} pos={[0, 0.26, 0.23]} rot={[Math.PI / 2, 0, 0]} color="#22242A" />
        <Box size={[0.42, 0.28, 0.34]} pos={[0, 1.10, 0]} color="#483628" />
        <DrinkMugProp pos={[0.14, 1.24, 0.06]} seed={4101} steam={false} time={time} />
      </group>

      <group position={[2.76, 0, -0.95]} rotation={[0, -0.45, 0]}>
        <Cyl r={0.18} h={0.05} pos={[0, 0.56, 0]} color="#5C4432" />
        {[-0.11, 0.11].map((sx, sIdx) => (
          <Cyl key={`shop-stool-${sIdx}`} r={0.022} h={0.56} pos={[sx, 0.28, 0.08]} color="#3D2D21" />
        ))}
        <Cyl r={0.022} h={0.56} pos={[0, 0.28, -0.12]} color="#3D2D21" />
      </group>

      <group position={[-2.08, 0, 1.54]}>
        <Box size={[0.56, 2.4, 0.38]} pos={[0, 1.2, 0]} color="#2D221B" />
      </group>
      <group position={[2.16, 0, 1.58]}>
        <Box size={[0.48, 1.45, 0.42]} pos={[0, 0.72, 0]} color="#33261E" />
      </group>
    </group>
  );
};

/**
 * Shot 11 — Golden Autumn Park Stone-Wall Path & Gathering Rustic Dry Twigs:
 * Flagstone park lane bordered by a mossy dry-stone retaining wall, 4 layered autumn
 * PainterlyTrees, fallen amber leaves (LAYER_FX), distant park bench & strolling passersby,
 * and natural bare brown dry twigs lying along the stone curb for hero to gather calmly.
 */
export const AutumnParkPathGatheringDryTwigsSet: React.FC<{ time: number }> = ({ time }) => {
  const leafPalette = ["#C88442", "#D6A254", "#A85E3A", "#B87844"];
  return (
    <group>
      <mesh position={[0, 7.6, -18.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#4A4246" />
      </mesh>
      <mesh position={[0, 2.3, -18.1]} layers={LAYER_FX}>
        <planeGeometry args={[68, 8.6]} />
        <meshBasicMaterial color="#C69462" transparent opacity={0.34} />
      </mesh>

      <Box size={[18.0, 0.28, 9.2]} pos={[0, -0.14, -0.4]} color="#4E463B" />
      <Box size={[18.0, 0.06, 3.2]} pos={[0, -0.01, -0.55]} color="#686158" />
      {Array.from({ length: 15 }).map((_, fIdx) => (
        <Box
          key={`flagstone-${fIdx}`}
          size={[0.88, 0.016, 1.32]}
          pos={[-5.6 + fIdx * 0.82, 0.022, -0.55 + ((fIdx % 2) - 0.5) * 0.62]}
          rot={[0, ((fIdx % 3) - 1) * 0.04, 0]}
          color={fIdx % 2 === 0 ? "#746C62" : "#6A6258"}
          shadow={false}
        />
      ))}

      <group position={[0, 0, -2.28]}>
        <Box size={[16.4, 0.76, 0.42]} pos={[0, 0.38, 0]} color="#5C554C" />
        <Box size={[16.6, 0.09, 0.48]} pos={[0, 0.79, 0]} color="#6E665C" />
        {Array.from({ length: 18 }).map((_, sIdx) => (
          <Box
            key={`stone-blk-${sIdx}`}
            size={[0.68, 0.24, 0.44]}
            pos={[-6.8 + sIdx * 0.80, 0.24 + (sIdx % 2) * 0.26, 0.01]}
            color={sIdx % 3 === 0 ? "#524C44" : "#655E54"}
          />
        ))}
        {[-3.4, -1.1, 1.4, 3.8].map((mx, mIdx) => (
          <mesh key={`moss-${mIdx}`} position={[mx, 0.64, 0.225]} layers={LAYER_FX}>
            <planeGeometry args={[0.52, 0.16]} />
            <meshBasicMaterial color="#58684C" transparent opacity={0.62} />
          </mesh>
        ))}
      </group>

      <PainterlyTree pos={[-3.8, 0, -3.15]} seed={4111} mood="autumn" scale={1.14} time={time} />
      <PainterlyTree pos={[-0.45, 0, -3.55]} seed={4112} mood="autumn" scale={1.22} time={time} />
      <PainterlyTree pos={[3.15, 0, -3.05]} seed={4113} mood="autumn" scale={1.08} time={time} />
      <PainterlyTree pos={[6.25, 0, -4.25]} seed={4114} mood="dusk" scale={1.16} time={time} />

      <ParkBenchProp pos={[-2.95, 0.02, -1.68]} rotY={0.08} seed={4115} />
      <StreetLampProp pos={[2.65, 0.02, -1.82]} rotY={-1.57} height={4.2} lit />

      <group position={[0.42, 0.04, -1.36]}>
        <Cyl r={0.013} r2={0.008} h={0.48} pos={[0, 0.015, 0]} rot={[0.12, 0.42, 1.48]} color="#6A4E38" />
        <Cyl r={0.009} r2={0.005} h={0.26} pos={[0.12, 0.045, 0.04]} rot={[0.25, -0.35, 1.12]} color="#785840" />
        <Cyl r={0.012} r2={0.007} h={0.42} pos={[-0.22, 0.014, 0.12]} rot={[-0.15, 0.85, 1.52]} color="#5E4430" />
        <Cyl r={0.008} r2={0.005} h={0.22} pos={[-0.14, 0.038, 0.16]} rot={[0.3, 0.6, 1.18]} color="#74563E" />
        <Cyl r={0.011} r2={0.007} h={0.38} pos={[0.28, 0.014, -0.08]} rot={[0.08, -0.52, 1.50]} color="#644934" />
      </group>

      {Array.from({ length: 22 }).map((_, lIdx) => {
        const lx = -3.8 + ((lIdx * 1.37) % 7.6);
        const lz = -1.85 + ((lIdx * 0.73) % 2.45);
        return (
          <mesh
            key={`leaf-${lIdx}`}
            position={[lx, 0.032, lz]}
            rotation={[-Math.PI / 2, 0, lIdx * 0.7]}
            scale={[1.35, 0.72, 1]}
            layers={LAYER_FX}
          >
            <circleGeometry args={[0.048, 8]} />
            <meshBasicMaterial color={leafPalette[lIdx % leafPalette.length]} transparent opacity={0.86} />
          </mesh>
        );
      })}

      <ProceduralNPC lane={[[-14.5, 0.02, -3.25], [14.5, 0.02, -3.25]]} speed={0.68} seed={4116} time={time} />
      <ProceduralNPC lane={[[14.5, 0.02, -3.65], [-14.5, 0.02, -3.65]]} speed={0.62} seed={4117} isBlank time={time} />

      <pointLight position={[-0.8, 2.8, -0.8]} color="#F2C078" intensity={1.55} distance={7.5} decay={2} />

      <group position={[-4.55, 0.02, -1.72]}>
        <Cyl r={0.18} h={0.54} pos={[0, 0.27, 0]} color="#4A443C" />
        <Cyl r={0.20} h={0.05} pos={[0, 0.55, 0]} color="#38342E" />
      </group>

      <group position={[0.25, 0, -5.85]}>
        <Box size={[5.4, 0.88, 0.56]} pos={[0, 0.44, 0]} color="#565048" />
        <Box size={[5.6, 0.12, 0.66]} pos={[0, 0.92, 0]} color="#686056" />
        {[-1.6, 0.0, 1.6].map((ax, aIdx) => (
          <Box key={`bridge-pier-${aIdx}`} size={[0.58, 0.88, 0.64]} pos={[ax, 0.44, 0.04]} color="#4B463F" />
        ))}
        {Array.from({ length: 13 }).map((_, rIdx) => (
          <Cyl key={`bridge-bal-${rIdx}`} r={0.024} h={0.42} pos={[-2.4 + rIdx * 0.40, 1.18, 0.22]} color="#5E574E" />
        ))}
        <Box size={[5.4, 0.06, 0.10]} pos={[0, 1.39, 0.22]} color="#6A6258" />
      </group>

      <group position={[-2.28, 0, 1.62]}>
        <Cyl r={0.11} r2={0.09} h={3.2} pos={[0, 1.6, 0]} color="#2E251E" />
      </group>
      <group position={[2.34, 0, 1.68]}>
        <Box size={[0.38, 0.94, 0.38]} pos={[0, 0.47, 0]} color="#423C35" />
        <Box size={[0.44, 0.08, 0.44]} pos={[0, 0.96, 0]} color="#524B42" />
      </group>
    </group>
  );
};
