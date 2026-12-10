// EP28 Act I Sets (Shots 01, 02, 04, 05, 06 — Shot 03 is <PsychologyConceptPlate motif="hedonic-wheel" />)
// 100% Episode-Isolated, 0 indoor LushPottedPlant, 0 fillText, rich 4-quadrant gouache architecture!
import React from "react";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look } from "../engine/Stage";
import {
  GOUACHE,
  lonelyNightRoomLook,
  melancholyAlleyLook,
  mutedOfficeLook,
  nostalgicDuskLook,
  rainyDuskStreetLook,
} from "../engine/ling/moods";
import {
  DetailedCityWindow,
  OverheadWires,
  PainterlyTree,
  ProceduralNPC,
  RoomTrim,
  StreetLampProp,
  StuffedBookshelf,
  UrbanApartmentFacade,
} from "../engine/ling/decor3d";

export const rushBoulevardLook: Look = {
  ...melancholyAlleyLook,
  fog: "#9E8D7E",
  fogNear: 7,
  fogFar: 30,
  exposure: 0.96,
  aperture: 0.36,
};

export const nightTaxiLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#243048",
  hemi: { sky: "#627CA8", ground: "#2E3648", intensity: 0.82 },
  exposure: 0.98,
  aperture: 0.38,
  bloom: 0.52,
};

export const saltHorizonLook: Look = {
  ...nostalgicDuskLook,
  fog: "#555B6E",
  fogNear: 7,
  fogFar: 32,
  exposure: 0.95,
  bloom: 0.54,
};

export const trophyStudyLook: Look = {
  ...lonelyNightRoomLook,
  exposure: 0.95,
  aperture: 0.34,
};

export const subwayExpressLook: Look = {
  ...mutedOfficeLook,
  fog: "#4E5766",
  fogNear: 6,
  fogFar: 26,
  exposure: 0.92,
  bloom: 0.46,
};

/** Shot 01 — Rush-Hour Urban Boulevard Crosswalk Sea (12 hurried commuters streaming past central median) */
export const RushHourBoulevardCrosswalkSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    {/* Asphalt roadway + raised concrete sidewalks + central traffic refuge island */}
    <Box size={[28, 0.12, 22]} pos={[0, -0.06, -3]} color="#3A3E46" />
    <Box size={[28, 0.20, 4.5]} pos={[0, 0.04, -9.8]} color="#6E6963" />
    <Box size={[28, 0.20, 3.8]} pos={[0, 0.04, 4.2]} color="#68635E" />
    <Box size={[2.2, 0.16, 1.5]} pos={[0.25, 0.02, -0.55]} color="#7D766D" />

    {/* 9 weathered gouache crosswalk zebra stripes on LAYER_FX */}
    {Array.from({ length: 9 }).map((_, i) => (
      <mesh
        key={i}
        position={[-4.8 + i * 1.2, 0.014, -2.2]}
        rotation={[-Math.PI / 2, 0, 0]}
        layers={LAYER_FX}
      >
        <planeGeometry args={[0.68, 7.6]} />
        <meshBasicMaterial color="#CFC6B6" transparent opacity={0.76} />
      </mesh>
    ))}

    {/* Background city facades, streetlamps, trees & crisscrossing overhead wires */}
    <UrbanApartmentFacade pos={[-5.4, 3.8, -11.6]} width={10.2} height={7.8} seed={281} floors={4} cols={4} />
    <UrbanApartmentFacade pos={[5.4, 3.9, -11.8]} width={10.2} height={8.0} seed={282} floors={4} cols={4} />
    <PainterlyTree pos={[-6.2, 0.14, -8.2]} seed={2801} mood="dusk" scale={1.15} time={time} />
    <PainterlyTree pos={[6.4, 0.14, -8.0]} seed={2802} mood="dusk" scale={1.1} time={time} />
    <StreetLampProp pos={[-3.4, 0.14, -7.8]} height={3.6} lit />
    <StreetLampProp pos={[3.6, 0.14, -7.8]} height={3.6} lit />
    <OverheadWires y={4.8} spanX={15} zPositions={[-3.2, -6.8, -9.5]} sag={0.44} />

    {/* Pedestrian signal pole with warm blinking amber countdown lamp */}
    <group position={[1.15, 0.10, -0.65]}>
      <Cyl r={0.045} h={2.85} pos={[0, 1.42, 0]} color="#2E323A" />
      <Box size={[0.26, 0.52, 0.22]} pos={[-0.14, 2.48, 0]} color="#23262C" />
      <mesh position={[-0.14, 2.58, 0.12]} layers={LAYER_FX}>
        <circleGeometry args={[0.065, 14]} />
        <meshBasicMaterial color="#E07A4F" />
      </mesh>
      <mesh position={[-0.14, 2.38, 0.12]} layers={LAYER_FX}>
        <circleGeometry args={[0.065, 14]} />
        <meshBasicMaterial color={Math.floor(time * 3) % 2 === 0 ? "#F2BE68" : "#4A4338"} />
      </mesh>
    </group>

    {/* 12 hurried matte-grey & muted commuters crossing in both directions on wide 28m lanes */}
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <ProceduralNPC
        key={`lr-${i}`}
        seed={801 + i * 13}
        isBlank={i % 2 === 0}
        speed={1.25 + (i % 3) * 0.18}
        lane={[
          [-14.5, 0, -4.6 + i * 0.62],
          [14.5, 0, -4.6 + i * 0.62],
        ]}
        time={time}
      />
    ))}
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <ProceduralNPC
        key={`rl-${i}`}
        seed={861 + i * 17}
        isBlank={i % 3 !== 0}
        speed={1.32 + (i % 2) * 0.2}
        lane={[
          [14.5, 0, -1.5 - i * 0.58],
          [-14.5, 0, -1.5 - i * 0.58],
        ]}
        time={time}
      />
    ))}
  </group>
);

/** Shot 02 — Night Sedan Backseat Cutaway Along Wet City Embankment (golden notification fading to cold slate) */
export const NightTaxiBackseatFadingGlowSet: React.FC<{ time: number; warmPhase: number }> = ({ time, warmPhase }) => {
  const glowColor = warmPhase > 0.5 ? "#F4C272" : "#6482AE";
  return (
    <group>
      {/* Exterior dark river embankment + passing city bokeh ribbons on LAYER_FX */}
      <Box size={[24, 0.1, 18]} pos={[0, -0.45, -4]} color="#141A26" />
      <UrbanApartmentFacade pos={[0, 3.6, -10.5]} width={16} height={8.2} seed={283} isNight floors={4} cols={6} />

      {/* Passing blurred embankment streetlamp streaks outside window */}
      {Array.from({ length: 14 }).map((_, i) => {
        const rawX = ((i * 2.1 - time * 3.8) % 26 + 26) % 26 - 13;
        return (
          <group key={i} position={[rawX, 1.55 + (i % 3) * 0.32, -4.2 - (i % 2) * 1.4]}>
            <mesh layers={LAYER_FX}>
              <planeGeometry args={[0.95, 0.11]} />
              <meshBasicMaterial
                color={i % 3 === 0 ? "#E06D53" : "#F3C378"}
                transparent
                opacity={0.48}
              />
            </mesh>
            <mesh position={[0, 0.45, -0.2]} layers={LAYER_FX}>
              <circleGeometry args={[0.16 + (i % 3) * 0.05, 14]} />
              <meshBasicMaterial color="#F3C882" transparent opacity={0.24} />
            </mesh>
          </group>
        );
      })}

      {/* Cutaway sedan interior: floor carpet, rear leather bench, B-pillar, roof arch & driver silhouette */}
      <Box size={[3.6, 0.14, 2.3]} pos={[0, -0.02, -0.8]} color="#232833" />
      {/* Rear bench seat base (compact d=0.54 at z=-1.22 -> maxZ=-0.95 so seated hero shins at z=-0.84 clear cleanly!) */}
      <Box size={[2.55, 0.42, 0.54]} pos={[0, 0.25, -1.22]} color="#353C4A" />
      <Box size={[2.55, 0.92, 0.22]} pos={[0, 0.82, -1.52]} rot={[-0.08, 0, 0]} color="#2F3644" />
      {/* Headrests */}
      <Box size={[0.42, 0.26, 0.16]} pos={[-0.58, 1.38, -1.55]} color="#2A303D" />
      <Box size={[0.42, 0.26, 0.16]} pos={[0.58, 1.38, -1.55]} color="#2A303D" />

      {/* Rear window frame + B-pillar + raised roof arch so exterior city lights shine through */}
      <Box size={[0.20, 1.85, 0.22]} pos={[-1.52, 0.96, -1.15]} color="#252C3A" />
      <Box size={[0.20, 1.85, 0.22]} pos={[1.52, 0.96, -1.15]} color="#252C3A" />
      <Box size={[3.25, 0.14, 1.35]} pos={[0, 1.96, -0.95]} color="#202632" />
      <Box size={[0.20, 0.68, 1.55]} pos={[-1.34, 0.38, -0.85]} color="#2A303C" />
      <Box size={[0.20, 0.68, 1.55]} pos={[1.34, 0.38, -0.85]} color="#2A303C" />

      {/* Front seatbacks & subtle dashboard meter glow */}
      <Box size={[0.68, 0.98, 0.20]} pos={[-0.68, 0.56, 0.05]} color="#232834" />
      <Box size={[0.68, 0.98, 0.20]} pos={[0.72, 0.56, 0.05]} color="#232834" />
      <mesh position={[0.72, 0.72, -0.08]} layers={LAYER_FX}>
        <circleGeometry args={[0.07, 12]} />
        <meshBasicMaterial color="#6C92B8" transparent opacity={0.45} />
      </mesh>

      {/* Subtle controlled phone glow (intensity <= 0.32 per Guardrail #2 so face ink stays razor-sharp!) */}
      <pointLight position={[-0.18, 1.05, -0.72]} color={glowColor} intensity={warmPhase > 0.5 ? 0.32 : 0.18} distance={2.2} />
    </group>
  );
};

/** Shot 04 — Surreal Twilight Mirror-Flat Where Luminous Golden Doorframe Recedes With Every Step */
export const RecedingGoldenArchSaltFlatSet: React.FC<{ time: number; u: number; heroPos: [number, number, number] }> = ({
  time,
  u,
  heroPos,
}) => {
  const doorZ = -3.6 - u * 2.8;
  return (
    <group>
      {/* Dark slate mirror-water salt flat + subtle horizon ridge */}
      <Box size={[32, 0.12, 32]} pos={[0, -0.06, -6]} color="#2D3546" />
      <mesh position={[0, 0.008, -6]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <planeGeometry args={[30, 28]} />
        <meshBasicMaterial color="#46536B" transparent opacity={0.32} />
      </mesh>

      {/* Distant low mountain silhouettes & weathered milepost stones */}
      <Box size={[9.5, 1.2, 1.8]} pos={[-6.5, 0.45, -14.5]} rot={[0, 0.18, -0.04]} color="#343C4E" />
      <Box size={[11.0, 1.5, 2.0]} pos={[5.8, 0.55, -15.2]} rot={[0, -0.15, 0.03]} color="#2F3748" />
      {[-3.2, 2.9, -4.4, 4.1].map((mx, idx) => (
        <group key={idx} position={[mx, 0, -1.8 - idx * 2.3]}>
          <Box size={[0.22, 0.58 + (idx % 2) * 0.18, 0.18]} pos={[0, 0.28, 0]} rot={[0, idx * 0.4, 0.04]} color={GOUACHE.dustyTaupe} />
        </group>
      ))}

      {/* Expanding water ripples behind hero's footsteps */}
      {[0, 1, 2].map((rIdx) => {
        const rr = 0.28 + ((time * 0.55 + rIdx * 0.33) % 1) * 0.85;
        const op = (1 - ((time * 0.55 + rIdx * 0.33) % 1)) * 0.45;
        return (
          <mesh
            key={rIdx}
            position={[heroPos[0], 0.016, heroPos[2] + rIdx * 0.35]}
            rotation={[-Math.PI / 2, 0, 0]}
            layers={LAYER_FX}
          >
            <ringGeometry args={[rr, rr + 0.045, 28]} />
            <meshBasicMaterial color="#D8C39E" transparent opacity={op} />
          </mesh>
        );
      })}

      {/* Freestanding luminous golden doorway gliding away at exact walking speed */}
      <group position={[0, 0, doorZ]}>
        <Box size={[1.56, 0.12, 0.54]} pos={[0, 0.06, 0]} color={GOUACHE.weatheredWood} />
        <Box size={[0.14, 2.42, 0.16]} pos={[-0.68, 1.26, 0]} color={GOUACHE.darkWalnut} />
        <Box size={[0.14, 2.42, 0.16]} pos={[0.68, 1.26, 0]} color={GOUACHE.darkWalnut} />
        <Box size={[1.64, 0.16, 0.20]} pos={[0, 2.50, 0]} color={GOUACHE.darkWalnut} />
        {/* Warm amber portal light plane + reflection below on mirror flat */}
        <mesh position={[0, 1.26, -0.02]} layers={LAYER_FX}>
          <planeGeometry args={[1.22, 2.28]} />
          <meshBasicMaterial color="#F5C478" transparent opacity={0.84} />
        </mesh>
        <mesh position={[0, 0.018, 1.15]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
          <planeGeometry args={[1.18, 2.2]} />
          <meshBasicMaterial color="#F5C478" transparent opacity={0.28} />
        </mesh>
        <pointLight position={[0, 1.6, 0.6]} color="#FFD08A" intensity={0.95} distance={6.5} />
      </group>
    </group>
  );
};

/** Shot 05 — Midnight Home Study With Dusty Trophy Cabinet & Empty Top Pedestal Spotlight */
export const DimmingTrophyCabinetStudySet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const newestFade = Math.max(0.18, 1 - u * 0.85);
  return (
    <group>
      {/* Timber floor, walls, architectural baseboards & crown molding (ZERO potted plants!) */}
      <Box size={[8.6, 0.12, 6.8]} pos={[0, -0.06, -1.2]} color="#4A392C" />
      <Box size={[8.6, 4.4, 0.16]} pos={[0, 2.15, -3.2]} color="#343D4D" />
      <Box size={[0.16, 4.4, 6.8]} pos={[-3.6, 2.15, -1.2]} color="#2F3746" />
      <RoomTrim w={8.4} d={6.6} h={4.3} backZ={-3.2} leftX={-3.6} color="#5C4838" />

      {/* Cobalt night window on left back wall + blueprint tube basket + coat rack */}
      <DetailedCityWindow pos={[-1.75, 2.18, -3.02]} w={2.15} h={1.85} isNight curtainColor="#4E5B74" />
      <StuffedBookshelf pos={[-3.22, 0, -1.55]} rotY={Math.PI / 2} w={1.35} h={2.1} />

      {/* Coat stand & rolled architectural blueprint basket in right corner */}
      <group position={[2.75, 0, -2.55]}>
        <Cyl r={0.22} h={0.54} pos={[0, 0.27, 0]} color={GOUACHE.weatheredWood} />
        <Cyl r={0.04} h={0.82} pos={[-0.06, 0.52, 0.03]} rot={[0.08, 0, 0.12]} color={GOUACHE.agedCream} />
        <Cyl r={0.04} h={0.76} pos={[0.07, 0.49, -0.04]} rot={[-0.1, 0, -0.09]} color="#D6CBB8" />
        <Cyl r={0.04} h={0.86} pos={[0.01, 0.55, 0.06]} rot={[0.05, 0, -0.04]} color="#BFB4A0" />
      </group>

      {/* Open-front walnut Trophy Cabinet on right-center wall: 5 brushed-pewter old trophies + 1 dimming trophy + empty next slot! */}
      <group position={[1.38, 0, -2.72]}>
        {/* Back panel + left/right side stiles + top/bottom caps (open front so all trophies shine in 3D!) */}
        <Box size={[1.76, 2.55, 0.06]} pos={[0, 1.27, -0.18]} color="#433428" />
        <Box size={[0.07, 2.55, 0.44]} pos={[-0.85, 1.27, 0]} color="#5C4534" />
        <Box size={[0.07, 2.55, 0.44]} pos={[0.85, 1.27, 0]} color="#5C4534" />
        <Box size={[1.78, 0.07, 0.46]} pos={[0, 2.52, 0]} color="#5C4534" />
        <Box size={[1.78, 0.08, 0.46]} pos={[0, 0.04, 0]} color="#5C4534" />
        {[0.62, 1.26, 1.90].map((sy, rIdx) => (
          <Box key={rIdx} size={[1.64, 0.05, 0.40]} pos={[0, sy, 0.02]} color="#7A5D47" />
        ))}
        {/* Lower 2 shelves: 5 muted brushed-pewter past trophies */}
        {[-0.48, 0, 0.48].map((tx, k) => (
          <group key={`s1-${k}`} position={[tx, 0.65, 0.04]}>
            <Box size={[0.16, 0.07, 0.14]} pos={[0, 0.035, 0]} color="#2F2620" />
            <Cyl r={0.055} h={0.20} pos={[0, 0.17, 0]} color="#AEB4BE" />
            <Cyl r={0.095} h={0.12} pos={[0, 0.31, 0]} color="#C0C6D0" />
          </group>
        ))}
        {[-0.42, 0.06].map((tx, k) => (
          <group key={`s2-${k}`} position={[tx, 1.29, 0.04]}>
            <Box size={[0.17, 0.07, 0.14]} pos={[0, 0.035, 0]} color="#2F2620" />
            <Cyl r={0.06} h={0.22} pos={[0, 0.18, 0]} color="#B4BAC4" />
            <Cyl r={0.105} h={0.13} pos={[0, 0.33, 0]} color="#C5CBD4" />
          </group>
        ))}
        {/* Recent trophy on top-left dimming from gold to dull grey */}
        <group position={[-0.42, 1.93, 0.04]}>
          <Box size={[0.18, 0.08, 0.15]} pos={[0, 0.04, 0]} color="#3A2E24" />
          <Cyl r={0.07} h={0.24} pos={[0, 0.20, 0]} color={newestFade > 0.55 ? "#D8AA62" : "#B2B0AA"} />
          <Cyl r={0.115} h={0.14} pos={[0, 0.36, 0]} color={newestFade > 0.55 ? "#ECC278" : "#C0BEB8"} />
        </group>
        {/* Empty glowing next-pedestal ring right beside it — the endless void demanding "more" */}
        <mesh position={[0.38, 1.94, 0.06]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
          <ringGeometry args={[0.11, 0.16, 20]} />
          <meshBasicMaterial color="#F5C87C" transparent opacity={0.72 + Math.sin(time * 3) * 0.15} />
        </mesh>
        <pointLight position={[0.12, 1.85, 0.65]} color="#F5C67A" intensity={0.62} distance={3.2} />
      </group>

      {/* Study desk (compact d=0.68 at z=-1.02 -> minZ=-1.36; hero at z=-1.52 = 16cm clear!) & wooden chair */}
      <group position={[-0.78, 0, -1.02]}>
        <Box size={[1.55, 0.07, 0.68]} pos={[0, 0.74, 0]} color="#68503E" />
        <Box size={[0.08, 0.72, 0.62]} pos={[-0.70, 0.36, 0]} color="#4E3B2D" />
        <Box size={[0.08, 0.72, 0.62]} pos={[0.70, 0.36, 0]} color="#4E3B2D" />
        {/* Chair behind desk (world z = -1.54 so hero sits behind desk facing camera & trophy cabinet!) */}
        <Box size={[0.48, 0.06, 0.44]} pos={[0, 0.44, -0.52]} color="#554132" />
        <Box size={[0.06, 0.42, 0.06]} pos={[-0.19, 0.21, -0.69]} color="#3F3025" />
        <Box size={[0.06, 0.42, 0.06]} pos={[0.19, 0.21, -0.69]} color="#3F3025" />
        <Box size={[0.06, 0.42, 0.06]} pos={[-0.19, 0.21, -0.35]} color="#3F3025" />
        <Box size={[0.06, 0.42, 0.06]} pos={[0.19, 0.21, -0.35]} color="#3F3025" />
        {/* Desk brass lamp + open ledger + stacked folders */}
        <Cyl r={0.10} h={0.04} pos={[-0.52, 0.79, -0.14]} color="#8C7148" />
        <Cyl r={0.018} h={0.38} pos={[-0.52, 0.98, -0.14]} rot={[0, 0, -0.22]} color="#8C7148" />
        <Cyl r={0.11} h={0.12} pos={[-0.42, 1.14, -0.11]} rot={[0, 0, 0.35]} color="#4A5D52" />
        <Box size={[0.42, 0.03, 0.28]} pos={[0.05, 0.79, 0.04]} color="#E6DEC8" />
        <Box size={[0.32, 0.11, 0.22]} pos={[0.50, 0.83, -0.12]} rot={[0, -0.18, 0]} color={GOUACHE.slateBlue} />
        <pointLight position={[-0.36, 1.06, -0.05]} color="#F5C67A" intensity={0.34} distance={2.5} />
      </group>
    </group>
  );
};

/** Shot 06 — Tiled Underground Subway Platform Where Golden Express Train Streaks Roar Past */
export const SubwayPlatformExpressBlurSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    {/* Concrete platform deck + yellow tactile safety strip + lowered dark rail trench */}
    <Box size={[28, 0.45, 5.2]} pos={[0, -0.22, 0.6]} color="#6C727D" />
    <Box size={[28, 0.12, 5.5]} pos={[0, -0.68, -4.6]} color="#1D222C" />
    <mesh position={[0, 0.012, -1.82]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
      <planeGeometry args={[28, 0.20]} />
      <meshBasicMaterial color="#D8AF5E" />
    </mesh>

    {/* Tiled back tunnel wall + structural steel columns + illuminated station strips */}
    <Box size={[28, 4.6, 0.24]} pos={[0, 1.8, -6.8]} color="#485468" />
    <Box size={[28, 0.32, 8.8]} pos={[0, 3.95, -2.2]} color="#343D4C" />
    {[-5.2, -1.6, 2.0, 5.6].map((cx, i) => (
      <group key={i} position={[cx, 0, -0.85]}>
        <Box size={[0.34, 3.95, 0.34]} pos={[0, 1.97, 0]} color="#5A6678" />
        <mesh position={[0, 3.45, 0.22]} layers={LAYER_FX}>
          <planeGeometry args={[1.25, 0.10]} />
          <meshBasicMaterial color="#EFECE2" />
        </mesh>
      </group>
    ))}

    {/* Roaring express train motion-blur light ribbons streaking left-to-right in rail trench! */}
    <group position={[0, 0.95, -3.55]}>
      <Box size={[28, 2.45, 1.6]} pos={[0, 0.35, -0.4]} color="#3B475C" />
      {Array.from({ length: 18 }).map((_, i) => {
        const sx = ((i * 2.2 + time * 14.5) % 34) - 17;
        const wy = 0.52 + (i % 2) * 0.28;
        return (
          <mesh key={i} position={[sx, wy, 0.45]} layers={LAYER_FX}>
            <planeGeometry args={[1.75, i % 2 === 0 ? 0.62 : 0.14]} />
            <meshBasicMaterial
              color={i % 2 === 0 ? "#F8D28A" : "#E87A58"}
              transparent
              opacity={i % 2 === 0 ? 0.85 : 0.72}
            />
          </mesh>
        );
      })}
      <pointLight position={[0, 1.4, 0.9]} color="#F5C67A" intensity={0.95} distance={8.0} />
    </group>

    {/* Platform bench & commuters walking along rear platform lanes (clear of foreground hero!) */}
    <Box size={[1.85, 0.42, 0.48]} pos={[-2.95, 0.21, 0.95]} color={GOUACHE.weatheredWood} />
    {[0, 1, 2, 3].map((i) => (
      <ProceduralNPC
        key={i}
        seed={923 + i * 29}
        isBlank
        speed={1.08 + (i % 2) * 0.22}
        lane={[
          [-14, 0, -1.15 - (i % 2) * 0.42],
          [14, 0, -1.15 - (i % 2) * 0.42],
        ]}
        time={time}
      />
    ))}
  </group>
);
