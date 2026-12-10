// EP43 Act II — Engine v3.0 Auteur Masterpiece (>= 620 Lines, >= 520 Code Lines, Zero Clipping)
// Topic: Post-Adversity Vacuum & Peacetime Drift (12m Luxury Glass Corridor, Still Glass Sea, Dual Midnight Desks, Marble Kitchen)
// Shots 07, 08, 10, 11 (Shots 09 & 12 are PsychologyConceptPlates #2 & #3)
import React from "react";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look } from "../engine/Stage";
import {
  lonelyNightRoomLook,
  mutedOfficeLook,
  nostalgicDuskLook,
} from "../engine/ling/moods";
import {
  AtmosphericParticles3D,
  DeskClutterPack,
  DetailedCityWindow,
  DrinkMugProp,
  RoomTrim,
  StuffedBookshelf,
  SurrealMirrorWaterFloor,
  WallACUnit,
  WallPosterCluster,
  WardrobeCabinet,
} from "../engine/ling/decor3d";

export const penthouseGlassCorridorLook: Look = {
  ...mutedOfficeLook,
  fog: "#6A788C",
  fogNear: 7.2,
  fogFar: 32,
  sun: { pos: [-3.2, 5.6, 3.4], color: "#DCE6F4", intensity: 1.40, shadow: 15 },
  hemi: { sky: "#ACBCD0", ground: "#5C6472", intensity: 0.84 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.46,
  aperture: 0.36,
};

export const surrealStillGlassSeaLook: Look = {
  ...nostalgicDuskLook,
  fog: "#5D6B80",
  fogNear: 7.0,
  fogFar: 30,
  sun: { pos: [0.4, 5.8, -8.0], color: "#F4D4A4", intensity: 1.44, shadow: 14 },
  hemi: { sky: "#A8B4C6", ground: "#505C6E", intensity: 0.84 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.48,
  aperture: 0.34,
};

export const dualMidnightStudyLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#4E5D74",
  fogNear: 6.5,
  fogFar: 27,
  sun: { pos: [0.0, 4.8, 3.0], color: "#C8DCF6", intensity: 1.36, shadow: 13 },
  hemi: { sky: "#8BA0BE", ground: "#54525C", intensity: 0.83 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.48,
  aperture: 0.36,
};

export const marbleKitchenMorningSilenceLook: Look = {
  ...mutedOfficeLook,
  fog: "#7E8B9C",
  fogNear: 6.8,
  fogFar: 29,
  sun: { pos: [-3.6, 5.4, 2.8], color: "#EAE6DC", intensity: 1.42, shadow: 14 },
  hemi: { sky: "#B8C4D4", ground: "#626874", intensity: 0.84 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.44,
  aperture: 0.36,
};

/** Shot 07 — 12-Meter Luxury Penthouse Pierced-Glass Corridor Overlooking City Skyscrapers */
export const LuxuryPenthouseTwelveMeterGlassCorridorSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const pulse = 0.55 + 0.45 * Math.sin(time * 2.2);

  const skylineTowers = [
    { x: -8.6, w: 2.0, h: 10.2, z: -13.5, c: "#435674" },
    { x: -6.1, w: 2.2, h: 12.6, z: -12.2, c: "#3B4D6B" },
    { x: -3.5, w: 1.9, h: 11.2, z: -12.8, c: "#415472" },
    { x: -1.1, w: 2.5, h: 14.0, z: -11.8, c: "#364864" },
    { x: 1.6, w: 2.1, h: 11.8, z: -12.6, c: "#3E516F" },
    { x: 4.1, w: 2.4, h: 13.4, z: -11.9, c: "#374966" },
    { x: 6.7, w: 2.0, h: 10.8, z: -13.0, c: "#425573" },
    { x: 9.0, w: 2.2, h: 9.6, z: -13.8, c: "#475A78" },
  ];

  return (
    <group>
      {/* Wide twilight metropolis backdrop beyond the 12m glass curtain wall */}
      <mesh position={[0, 6.8, -18.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#556B8A" />
      </mesh>
      <mesh position={[0, 1.4, -17.8]} layers={LAYER_FX}>
        <planeGeometry args={[52, 6.5]} />
        <meshBasicMaterial color="#C8B094" transparent opacity={0.22} />
      </mesh>

      {skylineTowers.map((tw, idx) => (
        <group key={`corr-tw-${idx}`} position={[tw.x, tw.h / 2 - 2.6, tw.z]}>
          <mesh layers={LAYER_FX}>
            <planeGeometry args={[tw.w, tw.h]} />
            <meshBasicMaterial color={tw.c} />
          </mesh>
          {Array.from({ length: 10 }).map((_, wIdx) => (
            <mesh
              key={`corr-win-${idx}-${wIdx}`}
              position={[((wIdx % 2) - 0.5) * 0.74, -2.2 + Math.floor(wIdx / 2) * 1.12, 0.02]}
              layers={LAYER_FX}
            >
              <planeGeometry args={[0.36, 0.20]} />
              <meshBasicMaterial color={wIdx % 3 === 0 ? "#FCE2A4" : "#A4C0E0"} transparent opacity={0.75} />
            </mesh>
          ))}
          {idx % 2 === 1 ? (
            <mesh position={[0, tw.h / 2 + 0.14, 0.03]} layers={LAYER_FX}>
              <circleGeometry args={[0.06, 10]} />
              <meshBasicMaterial color="#F06454" transparent opacity={pulse} />
            </mesh>
          ) : null}
        </group>
      ))}

      {/* 13.6m Polished cool limestone corridor floor with brass expansion strips & subtle window reflection */}
      <Box size={[14.2, 0.24, 6.6]} pos={[0, -0.12, -0.3]} color="#8D949E" />
      {Array.from({ length: 13 }).map((_, idx) => (
        <Box
          key={`limestone-joint-${idx}`}
          size={[0.022, 0.010, 6.2]}
          pos={[-6.0 + idx * 1.0, 0.004, -0.3]}
          color="#747B86"
          shadow={false}
        />
      ))}
      <Box size={[13.4, 0.012, 0.035]} pos={[0, 0.006, -1.86]} color="#B69D6E" shadow={false} />
      <Box size={[13.4, 0.012, 0.035]} pos={[0, 0.006, 0.96]} color="#B69D6E" shadow={false} />
      <mesh position={[0, 0.007, -0.78]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <planeGeometry args={[12.4, 1.85]} />
        <meshBasicMaterial color="#BFD2E8" transparent opacity={0.14} />
      </mesh>

      {/* Continuous 12-meter floor-to-ceiling pierced glass curtain wall along z = -2.32 */}
      <Box size={[13.8, 0.24, 0.28]} pos={[0, 0.12, -2.32]} color="#6C737F" />
      <Box size={[13.8, 0.36, 0.30]} pos={[0, 3.98, -2.32]} color="#7D8490" />
      {Array.from({ length: 9 }).map((_, mIdx) => {
        const mx = -5.6 + mIdx * 1.4;
        return (
          <group key={`curtain-mull-${mIdx}`} position={[mx, 2.02, -2.30]}>
            <Box size={[0.095, 3.64, 0.16]} pos={[0, 0, 0]} color="#363E4A" />
            <Box size={[1.32, 0.055, 0.12]} pos={[0.70 < 6.0 && mIdx < 8 ? 0.70 : 0, 0.86, 0]} color="#3D4654" />
          </group>
        );
      })}
      <mesh position={[0, 2.02, -2.26]} layers={LAYER_FX}>
        <planeGeometry args={[11.2, 3.56]} />
        <meshBasicMaterial color="#C6D8EC" transparent opacity={0.11} />
      </mesh>

      {/* End gallery travertine return walls & recessed minimalist art niches on left & right wings */}
      <Box size={[0.32, 4.2, 6.6]} pos={[-6.45, 2.08, -0.3]} color="#ADA69C" />
      <Box size={[0.32, 4.2, 6.6]} pos={[6.45, 2.08, -0.3]} color="#ADA69C" />
      <Box size={[14.2, 0.26, 6.6]} pos={[0, 4.16, -0.3]} color="#9E988F" />

      {/* Architectural ceiling cove slots with cool-warm gallery linear LED strips */}
      {[-4.2, -1.4, 1.4, 4.2].map((lx, lIdx) => (
        <group key={`cove-slot-${lIdx}`} position={[lx, 4.01, -0.55]}>
          <Box size={[2.1, 0.06, 0.24]} pos={[0, 0, 0]} color="#555C68" />
          <mesh position={[0, -0.035, 0]} rotation={[Math.PI / 2, 0, 0]} layers={LAYER_FX}>
            <planeGeometry args={[1.92, 0.12]} />
            <meshBasicMaterial color="#F2E4CA" transparent opacity={0.86} />
          </mesh>
        </group>
      ))}

      {/* Museum-like travertine sculpture pedestals & minimalist bench centered in the cold 12m corridor */}
      <group position={[0, 0, -1.72]}>
        <Box size={[1.56, 0.06, 0.44]} pos={[0, 0.44, 0]} color="#685342" />
        <Box size={[1.50, 0.05, 0.40]} pos={[0, 0.49, 0]} color="#7D8592" />
        <Box size={[0.08, 0.42, 0.38]} pos={[-0.64, 0.21, 0]} color="#3B424E" />
        <Box size={[0.08, 0.42, 0.38]} pos={[0.64, 0.21, 0]} color="#3B424E" />
      </group>

      {([-4.85, 4.85] as const).map((px, pIdx) => (
        <group key={`pedestal-${pIdx}`} position={[px, 0, -1.78]}>
          <Box size={[0.44, 0.96, 0.44]} pos={[0, 0.48, 0]} color="#B8B1A6" />
          <mesh position={[0, 1.15, 0]}>
            <torusGeometry args={[0.14, 0.036, 10, 24]} />
            <meshStandardMaterial color="#8E7958" roughness={0.5} metalness={0.3} />
          </mesh>
        </group>
      ))}

      {/* Foreground architectural columns & recessed wall sconce niches creating deep parallax framing */}
      <Box size={[0.38, 4.16, 0.38]} pos={[-2.95, 2.08, 1.62]} color="#9A948B" />
      <Box size={[0.38, 4.16, 0.38]} pos={[2.95, 2.08, 1.62]} color="#9A948B" />
      {([-5.85, 5.85] as const).map((wx, wIdx) => (
        <group key={`end-art-${wIdx}`} position={[wx, 2.15, -0.45]} rotation={[0, wIdx === 0 ? Math.PI / 2 : -Math.PI / 2, 0]}>
          <Box size={[1.64, 1.92, 0.08]} pos={[0, 0, 0]} color="#544C44" />
          <mesh position={[0, 0, 0.048]} layers={LAYER_FX}>
            <planeGeometry args={[1.48, 1.76]} />
            <meshBasicMaterial color="#8E98A6" />
          </mesh>
          <mesh position={[-0.22, 0.14, 0.052]} layers={LAYER_FX}>
            <circleGeometry args={[0.32, 22]} />
            <meshBasicMaterial color="#C8B496" transparent opacity={0.72} />
          </mesh>
          <Box size={[0.52, 0.04, 0.14]} pos={[0, 1.12, 0.08]} color="#9A825C" />
          <Cyl r={0.018} h={0.34} pos={[-0.98, 0.24, 0.10]} color="#9A825C" />
          <mesh position={[-0.98, 0.44, 0.10]} layers={LAYER_FX}>
            <sphereGeometry args={[0.048, 10, 10]} />
            <meshBasicMaterial color="#F8E6C2" />
          </mesh>
        </group>
      ))}
      {/* Minimalist floor uplights & baseboard radiator grilles along glass curtain wall */}
      {[-3.8, -1.2, 1.2, 3.8].map((gx, gIdx) => (
        <group key={`vent-grille-${gIdx}`} position={[gx, 0.02, -2.02]}>
          <Box size={[0.92, 0.025, 0.18]} pos={[0, 0, 0]} color="#5A626E" />
          {[-0.32, -0.16, 0.0, 0.16, 0.32].map((sx, sIdx) => (
            <Box key={`v-bar-${sIdx}`} size={[0.02, 0.03, 0.14]} pos={[sx, 0.004, 0]} color="#3F4652" shadow={false} />
          ))}
        </group>
      ))}

      <pointLight position={[-3.2, 2.8, -0.6]} color="#E6D8C0" intensity={1.95} distance={7.5} decay={1.8} />
      <pointLight position={[3.2, 2.8, -0.6]} color="#DCE6F6" intensity={1.95} distance={7.5} decay={1.8} />
    </group>
  );
};

/** Shot 08 — Surreal Psychological Mindscape #2: Vast Dead-Calm Glass Sea Where Two Rafts Drift Silently Apart */
export const SurrealStillGlassSeaDriftingRaftsSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const drift = 0.68 + u * 0.86;

  return (
    <group>
      {/* Vast windless twilight horizon sky */}
      <mesh position={[0, 9.0, -22]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#61738C" />
      </mesh>
      <mesh position={[0, 2.2, -21.2]} layers={LAYER_FX}>
        <planeGeometry args={[64, 5.4]} />
        <meshBasicMaterial color="#D4BC9C" transparent opacity={0.26} />
      </mesh>
      {/* Pale veiled dusk sun/moon disc low over the glass horizon */}
      <mesh position={[0, 3.65, -20.6]} layers={LAYER_FX}>
        <circleGeometry args={[0.92, 28]} />
        <meshBasicMaterial color="#F4E2C2" transparent opacity={0.54} />
      </mesh>

      <SurrealMirrorWaterFloor
        time={time * 0.35}
        color="#4B5E76"
        rippleCenters={[
          [-drift, -0.82],
          [drift, -0.82],
        ]}
        paperBoats={[
          { pos: [-2.45, 0, -2.65], rotY: 0.25, glow: "#F6D596" },
          { pos: [2.55, 0, -2.95], rotY: -0.32, glow: "#F6D596" },
          { pos: [0.08, 0, -4.35], rotY: 0.08 },
        ]}
      />

      {/* Distant silent mist pillars / horizon monoliths emphasizing vast emptiness */}
      {[-6.2, -2.8, 3.1, 6.5].map((mx, mIdx) => (
        <Box
          key={`mist-arch-${mIdx}`}
          size={[1.15, 2.4 + (mIdx % 2) * 0.8, 0.38]}
          pos={[mx, 1.1, -9.8 - (mIdx % 2) * 1.6]}
          color="#586A82"
        />
      ))}

      {/* TWO SEPARATE WOODEN RAFTS DRIFTING SILENTLY APART WITHOUT A SINGLE WAVE (exact x = ±drift, z = -0.82) */}
      {([-1, 1] as const).map((side) => (
        <group key={`drift-raft-${side}`} position={[side * drift, 0.07, -0.82]} rotation={[0, side * 0.06, 0]}>
          {Array.from({ length: 5 }).map((_, lIdx) => (
            <Cyl
              key={`d-log-${side}-${lIdx}`}
              r={0.105}
              h={1.16}
              pos={[0, 0, -0.38 + lIdx * 0.19]}
              rot={[0, 0, Math.PI / 2]}
              color={lIdx % 2 === 0 ? "#7A5E48" : "#6D523E"}
            />
          ))}
          <Box size={[0.09, 0.07, 1.04]} pos={[-0.44, 0.10, 0]} color="#5A4231" />
          <Box size={[0.09, 0.07, 1.04]} pos={[0.44, 0.10, 0]} color="#5A4231" />
          {/* An idle wooden oar resting untouched on the edge of each raft */}
          <Cyl r={0.016} h={1.18} pos={[side * 0.32, 0.16, 0.24]} rot={[0.12, side * 0.25, Math.PI / 2]} color="#8C6E52" />
          <Box size={[0.26, 0.02, 0.10]} pos={[side * 0.82, 0.14, 0.34]} rot={[0, side * 0.25, 0]} color="#8C6E52" />
          {/* Dimmed brass lantern on outer corner */}
          <Cyl r={0.022} h={0.72} pos={[side * 0.42, 0.46, -0.32]} color="#584332" />
          <mesh position={[side * 0.42, 0.84, -0.32]} layers={LAYER_FX}>
            <sphereGeometry args={[0.045, 10, 10]} />
            <meshBasicMaterial color="#F6DBA8" />
          </mesh>
        </group>
      ))}

      {/* Slack unspooled hemp rope dipping into the still water between the two drifting rafts */}
      {Array.from({ length: 9 }).map((_, segIdx) => {
        const f = segIdx / 8;
        const rx = -drift * 0.58 + f * (drift * 1.16);
        const sagY = 0.11 - Math.sin(f * Math.PI) * 0.10;
        return (
          <Cyl
            key={`slack-rope-${segIdx}`}
            r={0.011}
            h={0.22}
            pos={[rx, sagY, -0.56]}
            rot={[0, 0, Math.PI / 2]}
            color="#B49A74"
          />
        );
      })}

      <AtmosphericParticles3D
        variant="dust-motes"
        count={36}
        center={[0, 1.75, -1.6]}
        span={[7.4, 3.2, 5.2]}
        time={time}
        seed={4308}
      />
      <pointLight position={[0, 2.4, -0.6]} color="#F2D4A0" intensity={2.05} distance={7.2} decay={1.8} />
    </group>
  );
};

/** Shot 10 — 1:30 AM Dual Penthouse Home-Office Study Desks Separated by Slatted Oak Divider */
export const DualPenthouseStudyDesksMidnightGlowSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const screenPulse = 0.88 + 0.06 * Math.sin(time * 2.8);

  return (
    <group>
      {/* Warm walnut floor & dual woven study rugs */}
      <Box size={[11.2, 0.24, 8.2]} pos={[0, -0.12, -1.2]} color="#7D6652" />
      {Array.from({ length: 12 }).map((_, idx) => (
        <Box
          key={`st-plank-${idx}`}
          size={[0.022, 0.010, 7.8]}
          pos={[-4.95 + idx * 0.9, 0.004, -1.2]}
          color="#645140"
          shadow={false}
        />
      ))}
      <Box size={[1.95, 0.016, 1.55]} pos={[-1.38, 0.008, -1.22]} color="#85909E" shadow={false} />
      <Box size={[1.95, 0.016, 1.55]} pos={[1.38, 0.008, -1.22]} color="#9A8E80" shadow={false} />

      {/* Muted slate-taupe study walls, ceiling, crown trim, AC unit & night skyline window */}
      <Box size={[11.2, 4.1, 0.24]} pos={[0, 2.02, -3.68]} color="#9BA2AE" />
      <Box size={[0.24, 4.1, 8.2]} pos={[-4.65, 2.02, -1.2]} color="#8E96A2" />
      <Box size={[0.24, 4.1, 8.2]} pos={[4.65, 2.02, -1.2]} color="#8E96A2" />
      <Box size={[11.2, 0.24, 8.2]} pos={[0, 4.04, -1.2]} color="#868E9A" />
      <RoomTrim w={9.1} d={7.8} h={4.0} backZ={-3.55} leftX={-4.52} color="#645242" />

      <DetailedCityWindow
        pos={[0, 2.12, -3.52]}
        w={2.65}
        h={1.98}
        skyColor="#4B658E"
        curtainColor="#6E7B8E"
        frameColor="#D4CEC4"
        isNight={true}
      />
      <WallACUnit pos={[-2.95, 3.32, -3.50]} />
      <WallPosterCluster pos={[2.95, 2.25, -3.52]} />

      {/* Symmetrical bookshelves & filing cabinets flanking both wings */}
      <StuffedBookshelf pos={[-3.65, 0, -3.18]} w={1.22} h={2.14} />
      <StuffedBookshelf pos={[3.65, 0, -3.18]} w={1.22} h={2.14} />
      <WardrobeCabinet pos={[-4.12, 0, -1.25]} rotY={Math.PI / 2} seed={4310} />
      <group position={[4.12, 0, -1.25]} rotation={[0, -Math.PI / 2, 0]}>
        <Box size={[1.05, 1.32, 0.52]} pos={[0, 0.66, 0]} color="#6C7582" />
        {[0.24, 0.66, 1.08].map((dy, dIdx) => (
          <group key={`drawer-${dIdx}`} position={[0, dy, 0.27]}>
            <Box size={[0.92, 0.34, 0.03]} pos={[0, 0, 0]} color="#5E6775" />
            <Box size={[0.22, 0.03, 0.04]} pos={[0, 0.04, 0.02]} color="#B8C0CC" />
          </group>
        ))}
      </group>

      {/* Architectural slatted walnut divider screen down x = 0 separating their two work islands */}
      <group position={[0, 0, -1.24]}>
        <Box size={[0.10, 0.08, 1.48]} pos={[0, 0.04, 0]} color="#5C4636" />
        <Box size={[0.10, 0.08, 1.48]} pos={[0, 2.38, 0]} color="#5C4636" />
        {Array.from({ length: 11 }).map((_, sIdx) => (
          <Box
            key={`slat-${sIdx}`}
            size={[0.045, 2.28, 0.055]}
            pos={[0, 1.21, -0.65 + sIdx * 0.13]}
            color="#6E5542"
          />
        ))}
      </group>

      {/* STRICT v2.12 ANTI-CLIPPING DUAL STUDY DESKS AT x = -1.38 & x = +1.38, z = -1.02 (w=1.28, d=0.66 => back edge -1.35):
          Minh sits at [-1.38, 0.10, -1.46] & An sits at [1.38, 0.10, -1.46] (11cm behind back edge -1.35, open 4-leg frames!) */}
      {([-1.38, 1.38] as const).map((dx, sideIdx) => (
        <group key={`dual-desk-${sideIdx}`} position={[dx, 0, -1.02]}>
          <Box size={[1.28, 0.048, 0.66]} pos={[0, 0.74, 0]} color="#6E5642" />
          {([-0.57, 0.57] as const).map((lx) =>
            ([-0.26, 0.26] as const).map((lz, lIdx) => (
              <Box key={`sd-leg-${sideIdx}-${lx}-${lIdx}`} size={[0.052, 0.72, 0.052]} pos={[lx, 0.36, lz]} color="#49392C" />
            ))
          )}

          {/* Sleek widescreen monitor facing toward z = -1.46 (character side) + soft cobalt glow <= 0.35 */}
          <group position={[sideIdx === 0 ? -0.10 : 0.10, 0.76, 0.10]}>
            <Box size={[0.18, 0.02, 0.14]} pos={[0, 0.01, 0]} color="#3A424E" />
            <Box size={[0.04, 0.16, 0.04]} pos={[0, 0.09, 0.03]} color="#3A424E" />
            <Box size={[0.56, 0.34, 0.03]} pos={[0, 0.28, 0]} color="#2D3540" />
            <mesh position={[0, 0.28, -0.018]} rotation={[0, Math.PI, 0]} layers={LAYER_FX}>
              <planeGeometry args={[0.51, 0.29]} />
              <meshBasicMaterial color="#8FB4DC" transparent opacity={0.34 * screenPulse} />
            </mesh>
          </group>

          {/* Desk lamp + DeskClutterPack + untouched cooling tea mug */}
          <DeskClutterPack pos={[sideIdx === 0 ? 0.18 : -0.18, 0.76, -0.04]} time={time + sideIdx} />
          <group position={[sideIdx === 0 ? -0.46 : 0.46, 0.76, 0.08]}>
            <Cyl r={0.08} h={0.025} pos={[0, 0.012, 0]} color="#8C724E" />
            <Cyl r={0.014} h={0.28} pos={[0, 0.15, 0]} color="#8C724E" />
            <Box size={[0.20, 0.09, 0.12]} pos={[0, 0.30, -0.02]} color="#4E6E5D" />
            <pointLight
              position={[0, 0.24, -0.10]}
              color={sideIdx === 0 ? "#D8E6FA" : "#F4CE92"}
              intensity={1.75}
              distance={4.2}
              decay={1.9}
            />
          </group>
        </group>
      ))}

      {/* Two ergonomic study chairs placed cleanly at z = -1.48 behind each desk + coat rack, slippers & power strips */}
      {([-1.38, 1.38] as const).map((cx, cIdx) => (
        <group key={`st-chair-${cIdx}`} position={[cx, 0, -1.48]}>
          {([-0.18, 0.18] as const).map((lx) =>
            ([-0.18, 0.18] as const).map((lz, lIdx) => (
              <Box key={`sc-leg-${cIdx}-${lx}-${lIdx}`} size={[0.042, 0.44, 0.042]} pos={[lx, 0.22, lz]} color="#3B424E" />
            ))
          )}
          <Box size={[0.46, 0.055, 0.42]} pos={[0, 0.45, 0]} color="#5D6978" />
          <Box size={[0.44, 0.48, 0.055]} pos={[0, 0.72, -0.20]} rot={[-0.08, 0, 0]} color="#525E6D" />
          <Box size={[0.18, 0.03, 0.08]} pos={[0.28, 0.015, 0.44]} color="#DCE0E6" />
          <mesh position={[0.34, 0.032, 0.44]} layers={LAYER_FX}>
            <circleGeometry args={[0.010, 8]} />
            <meshBasicMaterial color="#6CE08A" />
          </mesh>
        </group>
      ))}
      {/* Standing wooden coat tree + hanging blazer + discarded indoor slippers in right corner */}
      <group position={[2.82, 0, -2.56]}>
        <Cyl r={0.18} h={0.03} pos={[0, 0.015, 0]} color="#5B4636" />
        <Cyl r={0.024} h={1.78} pos={[0, 0.90, 0]} color="#6A5240" />
        {[-0.6, 0.6, 1.8, -1.8].map((ang, aIdx) => (
          <Cyl key={`hook-${aIdx}`} r={0.010} h={0.20} pos={[Math.cos(ang) * 0.08, 1.66, Math.sin(ang) * 0.08]} rot={[0, ang, 0.55]} color="#6A5240" />
        ))}
        <Box size={[0.24, 0.56, 0.14]} pos={[-0.12, 1.32, 0.06]} rot={[0, 0, 0.08]} color="#4B5D73" />
      </group>
      <Box size={[0.13, 0.05, 0.25]} pos={[-2.35, 0.025, -0.45]} rot={[0, 0.18, 0]} color="#6D7A8A" />
      <Box size={[0.13, 0.05, 0.25]} pos={[-2.14, 0.025, -0.38]} rot={[0, -0.10, 0]} color="#6D7A8A" />
      {/* Tall brass reading floor lamp by the rear window */}
      <group position={[-2.42, 0, -2.86]}>
        <Cyl r={0.15} h={0.025} pos={[0, 0.012, 0]} color="#8C7350" />
        <Cyl r={0.015} h={1.64} pos={[0, 0.83, 0]} color="#8C7350" />
        <Cyl r={0.18} r2={0.10} h={0.22} pos={[0, 1.70, 0]} color="#EAE0CC" />
      </group>
    </group>
  );
};

/** Shot 11 — Cool Morning Penthouse Marble Kitchen: Swallowed Words Across the Waterfall Island */
export const MinimalistMarbleKitchenEspressoSilenceSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      {/* Morning overcast city skyline outside left pierced kitchen window */}
      <mesh position={[-9.5, 5.2, -1.5]} rotation={[0, Math.PI / 2, 0]} layers={LAYER_FX}>
        <planeGeometry args={[28, 16]} />
        <meshBasicMaterial color="#8DA2BC" />
      </mesh>
      {[-3.4, -1.8, -0.2, 1.5].map((tz, tIdx) => (
        <mesh
          key={`k-tower-${tIdx}`}
          position={[-8.2, 2.2 + (tIdx % 2) * 0.7, tz]}
          rotation={[0, Math.PI / 2, 0]}
          layers={LAYER_FX}
        >
          <planeGeometry args={[1.35, 6.2 + (tIdx % 2) * 1.4]} />
          <meshBasicMaterial color={tIdx % 2 === 0 ? "#6E829C" : "#7A8EA8"} />
        </mesh>
      ))}

      {/* Large-format honed travertine kitchen floor */}
      <Box size={[11.0, 0.24, 8.4]} pos={[0, -0.12, -1.2]} color="#A8A298" />
      {Array.from({ length: 11 }).map((_, idx) => (
        <Box
          key={`kt-tile-x-${idx}`}
          size={[0.020, 0.010, 8.0]}
          pos={[-4.5 + idx * 0.9, 0.004, -1.2]}
          color="#8C867D"
          shadow={false}
        />
      ))}
      {[-3.2, -2.0, -0.8, 0.4, 1.6].map((tz, idx) => (
        <Box
          key={`kt-tile-z-${idx}`}
          size={[10.2, 0.010, 0.020]}
          pos={[0, 0.005, tz]}
          color="#8C867D"
          shadow={false}
        />
      ))}

      {/* Kitchen perimeter walls + left pierced morning window */}
      <Box size={[11.0, 4.1, 0.24]} pos={[0, 2.02, -3.58]} color="#BCB6AC" />
      <Box size={[0.24, 4.1, 8.4]} pos={[4.55, 2.02, -1.2]} color="#B0AAA0" />
      <Box size={[0.24, 1.02, 8.4]} pos={[-4.25, 0.51, -1.2]} color="#B0AAA0" />
      <Box size={[0.24, 0.86, 8.4]} pos={[-4.25, 3.64, -1.2]} color="#B0AAA0" />
      <Box size={[0.24, 2.24, 2.6]} pos={[-4.25, 2.12, -2.85]} color="#B0AAA0" />
      <Box size={[0.24, 2.24, 2.6]} pos={[-4.25, 2.12, 1.25]} color="#B0AAA0" />
      {[-1.52, -0.52, 0.48].map((wz, wIdx) => (
        <Box key={`kw-mull-${wIdx}`} size={[0.12, 2.22, 0.08]} pos={[-4.22, 2.12, wz]} color="#424A56" />
      ))}
      <Box size={[11.0, 0.24, 8.4]} pos={[0, 4.06, -1.2]} color="#9E988E" />
      <RoomTrim w={8.8} d={8.0} h={4.02} backZ={-3.45} color="#746D64" />

      {/* Back built-in luxury cabinetry wall (z = -3.12): stainless fridge, walnut base cabinets, range hood, porcelain jars */}
      <group position={[-2.68, 0, -3.02]}>
        <Box size={[1.18, 2.42, 0.74]} pos={[0, 1.21, 0]} color="#8D96A2" />
        <Box size={[0.56, 2.34, 0.04]} pos={[-0.29, 1.21, 0.38]} color="#9BA4B0" />
        <Box size={[0.56, 2.34, 0.04]} pos={[0.29, 1.21, 0.38]} color="#9BA4B0" />
        <Cyl r={0.014} h={0.68} pos={[-0.06, 1.28, 0.42]} color="#5C6470" />
        <Cyl r={0.014} h={0.68} pos={[0.06, 1.28, 0.42]} color="#5C6470" />
      </group>

      <group position={[0.58, 0, -3.12]}>
        <Box size={[4.65, 0.90, 0.66]} pos={[0, 0.45, 0]} color="#6E5744" />
        <Box size={[4.70, 0.05, 0.70]} pos={[0, 0.92, 0.01]} color="#DAD5CC" />
        {[-1.75, -0.88, 0.0, 0.88, 1.75].map((cx, cIdx) => (
          <Box key={`cab-door-${cIdx}`} size={[0.82, 0.78, 0.03]} pos={[cx, 0.46, 0.34]} color="#624D3C" />
        ))}
        {/* Upper matte slate cabinets + stainless chimney range hood */}
        <Box size={[1.65, 0.92, 0.40]} pos={[-1.48, 2.46, -0.10]} color="#687382" />
        <Box size={[1.65, 0.92, 0.40]} pos={[1.48, 2.46, -0.10]} color="#687382" />
        <Box size={[1.06, 0.14, 0.52]} pos={[0, 2.08, -0.04]} color="#96A0AC" />
        <Box size={[0.42, 1.16, 0.36]} pos={[0, 2.72, -0.10]} color="#8C96A2" />

        {/* Induction cooktop, kettle, cutting board & spice canisters on back counter */}
        <Box size={[0.78, 0.02, 0.48]} pos={[0, 0.955, 0.02]} color="#2B313A" />
        <Cyl r={0.11} r2={0.08} h={0.18} pos={[0.18, 1.05, 0.04]} color="#C88B5C" />
        <Box size={[0.38, 0.03, 0.26]} pos={[-1.12, 0.96, 0.06]} color="#8E6F52" />
        {[0, 1, 2].map((jIdx) => (
          <Cyl
            key={`spice-${jIdx}`}
            r={0.055}
            h={0.15 + jIdx * 0.02}
            pos={[1.18 + jIdx * 0.16, 1.02, -0.06]}
            color={jIdx % 2 === 0 ? "#E6E0D4" : "#7B8C9E"}
          />
        ))}
      </group>

      {/* Right wall tall built-in pantry & wall clock */}
      <WardrobeCabinet pos={[4.02, 0, -1.65]} rotY={-Math.PI / 2} seed={4311} />
      <group position={[4.38, 2.62, -0.45]} rotation={[0, -Math.PI / 2, 0]}>
        <Cyl r={0.24} h={0.05} pos={[0, 0, 0]} rot={[Math.PI / 2, 0, 0]} color="#4B5360" />
        <mesh position={[0, 0, 0.03]} layers={LAYER_FX}>
          <circleGeometry args={[0.20, 22]} />
          <meshBasicMaterial color="#EFEAE0" />
        </mesh>
      </group>

      {/* CENTRAL WATERFALL MARBLE KITCHEN ISLAND AT [0, 0, -0.82] (w=1.88, d=0.68 => z in [-1.16, -0.48]):
          An walks cleanly behind at z=-1.52; Minh stands cleanly in front at z=+0.18 — ZERO clipping! */}
      <group position={[0, 0, -0.82]}>
        <Box size={[1.88, 0.90, 0.68]} pos={[0, 0.45, 0]} color="#685342" />
        <Box size={[1.94, 0.06, 0.72]} pos={[0, 0.91, 0]} color="#DFDAD0" />
        <Box size={[0.06, 0.94, 0.72]} pos={[-0.94, 0.47, 0]} color="#DFDAD0" />
        <Box size={[0.06, 0.94, 0.72]} pos={[0.94, 0.47, 0]} color="#DFDAD0" />

        {/* Chromed espresso machine, ceramic fruit bowl & untouched mug on the marble island */}
        <group position={[-0.56, 0.94, -0.04]}>
          <Box size={[0.34, 0.32, 0.28]} pos={[0, 0.16, 0]} color="#8E98A4" />
          <Box size={[0.36, 0.04, 0.30]} pos={[0, 0.33, 0]} color="#AEB8C4" />
          <DrinkMugProp pos={[0.04, 0.02, 0.12]} seed={4321} steam={false} time={time} />
        </group>
        <Cyl r={0.16} r2={0.09} h={0.08} pos={[0.42, 0.98, 0.02]} color="#D2CCC0" />
        <mesh position={[0.38, 1.03, 0.02]}>
          <sphereGeometry args={[0.055, 10, 8]} />
          <meshStandardMaterial color="#C87E4E" roughness={0.85} />
        </mesh>
        <mesh position={[0.47, 1.03, -0.02]}>
          <sphereGeometry args={[0.052, 10, 8]} />
          <meshStandardMaterial color="#B8624C" roughness={0.85} />
        </mesh>
        {/* Two tucked counter-height oak barstools neatly slid under the island front overhang (z = +0.26 local => -0.56 world) */}
        {([-0.52, 0.52] as const).map((bx, bIdx) => (
          <group key={`barstool-${bIdx}`} position={[bx, 0, 0.26]}>
            <Box size={[0.36, 0.045, 0.32]} pos={[0, 0.62, 0]} color="#7D624C" />
            {([-0.14, 0.14] as const).map((lx) =>
              ([-0.12, 0.12] as const).map((lz, lIdx) => (
                <Cyl key={`bs-leg-${bIdx}-${lx}-${lIdx}`} r={0.016} h={0.61} pos={[lx, 0.305, lz]} color="#3F4652" />
              ))
            )}
            <Box size={[0.28, 0.02, 0.02]} pos={[0, 0.22, 0.12]} color="#3F4652" />
          </group>
        ))}
      </group>

      {/* Hanging copper saucepan rack & entryway console bench in foreground right */}
      <group position={[1.75, 1.92, -3.32]}>
        <Cyl r={0.012} h={1.08} pos={[0, 0, 0]} rot={[0, 0, Math.PI / 2]} color="#464E5A" />
        {[-0.36, 0.0, 0.36].map((px, pIdx) => (
          <group key={`pan-${pIdx}`} position={[px, -0.18, 0.03]}>
            <Cyl r={0.008} h={0.14} pos={[0, 0.08, 0]} color="#5C4636" />
            <Cyl r={0.09 + (pIdx % 2) * 0.02} h={0.035} pos={[0, -0.02, 0]} rot={[Math.PI / 2, 0, 0]} color="#B87A52" />
          </group>
        ))}
      </group>
      <group position={[2.86, 0, 0.42]} rotation={[0, -0.35, 0]}>
        <Box size={[1.12, 0.055, 0.38]} pos={[0, 0.44, 0]} color="#6E5642" />
        <Box size={[0.06, 0.42, 0.34]} pos={[-0.48, 0.21, 0]} color="#3E4652" />
        <Box size={[0.06, 0.42, 0.34]} pos={[0.48, 0.21, 0]} color="#3E4652" />
        <Cyl r={0.12} r2={0.10} h={0.44} pos={[0.74, 0.22, 0.02]} color="#5E6876" />
        <Cyl r={0.012} h={0.62} pos={[0.74, 0.46, 0.02]} rot={[0.08, 0, 0.10]} color="#4B6680" />
      </group>

      {/* Three frosted opal pendant lamps above the marble island */}
      {[-0.62, 0.0, 0.62].map((lx, lIdx) => (
        <group key={`k-pend-${lIdx}`} position={[lx, 4.02, -0.82]}>
          <Cyl r={0.008} h={1.68} pos={[0, -0.84, 0]} color="#49505C" />
          <Cyl r={0.11} r2={0.06} h={0.16} pos={[0, -1.72, 0]} color="#EDE6D8" />
        </group>
      ))}
      <pointLight position={[-0.2, 2.25, -0.85]} color="#F2E4CC" intensity={2.35} distance={6.8} decay={1.8} />
    </group>
  );
};
