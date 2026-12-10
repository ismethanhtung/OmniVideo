// EP46 Act III — Auteur Engine v3.1 (Empty Witness Courtroom, Split-Self Tug-of-War, Grandfather's Watch Desk, 02:30 AM Candle Desk, Subterranean Lantern Vault & Pre-Dawn Stairwell)
// Topic: "Chiếc nhẫn tàng hình của Plato: Nếu ngày mai mọi camera tắt hết và không ai biết bạn là ai, bạn có chắc mình vẫn là người tốt?"
// Shots 13, 14, 15, 16, 17, 18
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
  DetailedCityWindow,
  DrinkMugProp,
  LivedInBed,
  PainterlyTree,
  RoomTrim,
  StuffedBookshelf,
  SurrealClockworkGears,
  SurrealFloatingFrames,
  SurrealMirrorWaterFloor,
  SurveillanceCameraProp,
  UrbanApartmentFacade,
  VintageBicycleProp,
  WallPosterCluster,
  WardrobeCabinet,
} from "../engine/ling/decor3d";

export const surrealEmptyCourtroomLook: Look = {
  ...mutedOfficeLook,
  fog: "#526480",
  fogNear: 7.2,
  fogFar: 32,
  sun: { pos: [-2.4, 5.8, 3.4], color: "#DFCEB4", intensity: 1.42, shadow: 14 },
  hemi: { sky: "#94A8C4", ground: "#4C5668", intensity: 0.84 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.48,
  aperture: 0.38,
};

export const surrealSplitSelfCausewayLook: Look = {
  ...chiaroscuroWallLook,
  fog: "#4E5C74",
  fogNear: 7.0,
  fogFar: 31,
  sun: { pos: [-3.0, 5.2, 3.2], color: "#FFD69C", intensity: 1.42, shadow: 14 },
  hemi: { sky: "#8CA0BE", ground: "#4E5260", intensity: 0.83 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.36,
};

export const childhoodGrandfatherWorkbenchLook: Look = {
  ...nostalgicDuskLook,
  fog: "#62564E",
  fogNear: 6.4,
  fogFar: 26,
  sun: { pos: [-2.2, 4.6, 2.8], color: "#FFD494", intensity: 1.46, shadow: 12 },
  hemi: { sky: "#C2AA90", ground: "#5A4E46", intensity: 0.84 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.42,
};

export const blackoutCandleStudyDeskLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#4B5970",
  fogNear: 6.2,
  fogFar: 26,
  sun: { pos: [-2.4, 4.5, 2.6], color: "#BFD4F2", intensity: 1.32, shadow: 12 },
  hemi: { sky: "#7E94B6", ground: "#504A48", intensity: 0.81 },
  ambient: 0.18,
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.40,
};

export const surrealSubterraneanLanternVaultLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#4A5B74",
  fogNear: 6.8,
  fogFar: 30,
  sun: { pos: [0.4, 4.8, 3.2], color: "#F6CE8E", intensity: 1.38, shadow: 14 },
  hemi: { sky: "#7C92B4", ground: "#48505E", intensity: 0.82 },
  ambient: 0.18,
  exposure: 0.99,
  bloom: 0.52,
  aperture: 0.38,
};

export const preDawnBlackoutStairwellLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#586C88",
  fogNear: 6.8,
  fogFar: 30,
  sun: { pos: [0.8, 5.0, -4.6], color: "#C8DCF8", intensity: 1.40, shadow: 14 },
  hemi: { sky: "#8CA4C4", ground: "#545A66", intensity: 0.84 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.46,
  aperture: 0.38,
};

/** Shot 13 — Surreal Mindscape #3: Courtroom of Empty Witness Benches, Empty Judge's Dais & Floating Mirrors */
export const SurrealEmptyWitnessCourtroomFloatingMirrorsSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      {/* 68x24 surreal slate-twilight sky plane */}
      <mesh position={[0, 9.6, -22]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#516788" />
      </mesh>

      <SurrealMirrorWaterFloor
        time={time}
        color="#384A62"
        rippleCenters={[
          [0, -0.92],
          [-2.4, -2.4],
          [2.4, -2.4],
        ]}
      />

      {/* Circular stepped stone witness platform at center [0, 0, -0.92] with carved wooden balustrade ring */}
      <Cyl r={1.26} r2={1.38} h={0.08} pos={[0, 0.04, -0.92]} color="#848E9E" />
      <Cyl r={1.08} r2={1.14} h={0.05} pos={[0, 0.09, -0.92]} color="#98A2B0" />
      {[-0.95, -0.55, 0.55, 0.95].map((ba, bIdx) => (
        <Cyl
          key={`wpost-${bIdx}`}
          r={0.028}
          h={0.76}
          pos={[Math.sin(ba) * 1.04, 0.48, -0.92 - Math.cos(ba) * 1.04]}
          color="#6A5240"
        />
      ))}
      <mesh position={[0, 0.86, -0.92]} rotation={[Math.PI / 2, 0, Math.PI * 1.18]}>
        <torusGeometry args={[1.04, 0.026, 8, 24, Math.PI * 0.64]} />
        <meshStandardMaterial color="#7A5E48" roughness={0.8} />
      </mesh>

      {/* ELEVATED EMPTY JUDGE'S TRIBUNAL BENCH AT [0, 0, -4.25] (zero judge — only conscience remains!) */}
      <group position={[0, 0, -4.25]}>
        <Box size={[3.4, 0.36, 1.56]} pos={[0, 0.18, 0]} color="#6E7888" />
        <Box size={[2.8, 0.34, 1.24]} pos={[0, 0.52, -0.08]} color="#7D8796" />
        <Box size={[2.36, 1.18, 0.68]} pos={[0, 1.28, 0.14]} color="#684E3C" />
        <Box size={[2.46, 0.07, 0.76]} pos={[0, 1.90, 0.14]} color="#7E604A" />
        {[-0.82, 0, 0.82].map((px, pIdx) => (
          <Box key={`jpanel-${pIdx}`} size={[0.64, 0.94, 0.04]} pos={[px, 1.28, 0.50]} color="#563F30" />
        ))}
        {/* Untouched wooden gavel & sound block resting on bench top */}
        <Cyl r={0.075} h={0.03} pos={[0.38, 1.95, 0.24]} color="#523C2C" />
        <Cyl r={0.024} h={0.09} pos={[0.24, 1.96, 0.26]} rot={[0, 0, Math.PI / 2]} color="#8C6A4E" />
        <Cyl r={0.009} h={0.18} pos={[0.16, 1.95, 0.32]} rot={[Math.PI / 2, 0.3, 0]} color="#7A5A42" />
        {/* Empty high-backed magistrate chair behind the tribunal bench */}
        <Box size={[0.64, 1.48, 0.08]} pos={[0, 2.02, -0.38]} color="#584233" />
        <Box size={[0.52, 1.24, 0.05]} pos={[0, 2.02, -0.34]} color="#7E4842" />
      </group>

      {/* 3 TIERS OF COMPLETELY EMPTY WOODEN WITNESS & JURY BENCHES ON LEFT & RIGHT FLANKS (wide center corridor!) */}
      {([-1, 1] as const).map((side) =>
        [0, 1, 2].map((tier) => {
          const bx = side * (2.35 + tier * 0.62);
          const bz = -1.45 - tier * 0.82;
          const by = 0.08 + tier * 0.22;
          return (
            <group key={`pew-${side}-${tier}`} position={[bx, by, bz]} rotation={[0, -side * 0.46, 0]}>
              <Box size={[1.96, 0.14, 0.62]} pos={[0, 0.07, 0]} color="#6E7888" />
              <Box size={[1.82, 0.06, 0.44]} pos={[0, 0.52, 0.04]} color="#745844" />
              <Box size={[1.82, 0.46, 0.06]} pos={[0, 0.78, -0.16]} rot={[-0.10, 0, 0]} color="#664C3A" />
              <Box size={[0.08, 0.44, 0.40]} pos={[-0.78, 0.29, 0.02]} color="#543F30" />
              <Box size={[0.08, 0.44, 0.40]} pos={[0.78, 0.29, 0.02]} color="#543F30" />
            </group>
          );
        })
      )}

      {/* Open stone colonnade arches on flanks (x = ±1.95, ±3.65 — NO center column at x=0!) + Clockwork & Floating Mirrors */}
      {[-3.65, -1.95, 1.95, 3.65].map((cx, cIdx) => (
        <group key={`tcol-${cIdx}`} position={[cx, 0, -5.15]}>
          <Box size={[0.52, 0.24, 0.52]} pos={[0, 0.12, 0]} color="#747E8E" />
          <Cyl r={0.18} r2={0.21} h={3.85} pos={[0, 2.16, 0]} color="#8A94A4" />
          <Box size={[0.48, 0.22, 0.48]} pos={[0, 4.18, 0]} color="#747E8E" />
        </group>
      ))}
      <SurrealFloatingFrames time={time} seed={4613} count={8} warmColor="#F6CF8E" />
      <SurrealClockworkGears pos={[0, 3.25, -6.65]} scale={1.08} time={time} tint="#B8945C" />
      <AtmosphericParticles3D variant="dust-motes" count={26} span={[6.8, 3.4, 5.6]} center={[0, 1.8, -2.0]} time={time} seed={4613} />
    </group>
  );
};

/** Shot 14 — Surreal Mindscape #4: Split-Stone Causeway Tug-of-War Under Giant Brass Ring of Gyges Arch */
export const SurrealSplitSelfTugOfWarMirrorCausewaySet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const ringSpin = Math.sin(time * 0.7) * 0.08;
  return (
    <group>
      {/* 68x24 dual-mood twilight sky */}
      <mesh position={[0, 9.5, -22]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#4D6282" />
      </mesh>
      <mesh position={[-14, 5.5, -21.6]} layers={LAYER_FX}>
        <planeGeometry args={[32, 12]} />
        <meshBasicMaterial color="#DFBA86" transparent opacity={0.24} />
      </mesh>

      <SurrealMirrorWaterFloor
        time={time}
        color="#34465E"
        rippleCenters={[
          [-0.65, -0.86],
          [0.65, -0.86],
        ]}
      />

      {/* SPLIT CAUSEWAY: Warm Ochre Sandstone on Left (Paper-Ivory Khải) vs Cool Slate Stone on Right (Ink-Black Shadow Self) */}
      <Box size={[1.72, 0.20, 2.45]} pos={[-0.92, 0.02, -0.86]} color="#A8947C" />
      <Box size={[1.64, 0.04, 2.36]} pos={[-0.92, 0.12, -0.86]} color="#BAA68E" />
      <Box size={[1.72, 0.20, 2.45]} pos={[0.92, 0.02, -0.86]} color="#5A6474" />
      <Box size={[1.64, 0.04, 2.36]} pos={[0.92, 0.12, -0.86]} color="#687282" />

      {/* Center narrow fracture chasm & stone altar plinth holding the wallet + brass ring between the two selves */}
      <group position={[0, 0.08, -0.86]}>
        <Box size={[0.32, 0.76, 0.32]} pos={[0, 0.38, 0]} color="#768090" />
        <Box size={[0.40, 0.06, 0.40]} pos={[0, 0.78, 0]} color="#8C96A6" />
        <Box size={[0.18, 0.03, 0.13]} pos={[-0.04, 0.825, 0.02]} rot={[0, 0.22, 0]} color="#6E4B34" />
        <mesh position={[0.08, 0.85, -0.02]} rotation={[0.3, time * 0.9, 0]}>
          <torusGeometry args={[0.042, 0.010, 10, 24]} />
          <meshStandardMaterial color="#DFB864" roughness={0.38} metalness={0.62} />
        </mesh>
        <pointLight position={[0, 1.08, 0.18]} color="#FFD892" intensity={2.4} distance={4.4} decay={1.8} />
      </group>

      {/* MONUMENTAL SUSPENDED BRASS RING OF GYGES ARCH FRAMING THE HORIZON AT [0, 2.05, -3.65] */}
      <group position={[0, 2.05, -3.65]} rotation={[0.06, ringSpin, 0]}>
        <mesh castShadow>
          <torusGeometry args={[1.94, 0.16, 16, 48]} />
          <meshStandardMaterial color="#C8A056" roughness={0.44} metalness={0.55} />
        </mesh>
        <mesh>
          <torusGeometry args={[1.72, 0.035, 10, 44]} />
          <meshStandardMaterial color="#E6C47A" roughness={0.40} metalness={0.60} />
        </mesh>
        {/* Carved bezel keystone crown at apex of giant ring */}
        <Box size={[0.56, 0.42, 0.38]} pos={[0, 1.98, 0]} color="#B8904A" />
        <Box size={[0.36, 0.24, 0.42]} pos={[0, 2.04, 0]} color="#485B74" />
        {/* 12 engraved radial brass notches around outer circumference */}
        {Array.from({ length: 12 }).map((_, nIdx) => {
          const a = (nIdx / 12) * Math.PI * 2;
          return (
            <Box
              key={`rnotch-${nIdx}`}
              size={[0.10, 0.22, 0.24]}
              pos={[Math.cos(a) * 2.06, Math.sin(a) * 2.06, 0]}
              rot={[0, 0, a + Math.PI / 2]}
              color="#A68042"
            />
          );
        })}
      </group>

      {/* Sunken broken CCTV camera poles half-drowned in the mirror sea */}
      {([-2.95, 2.95] as const).map((cx, cIdx) => (
        <group
          key={`drowned-cam-${cIdx}`}
          position={[cx, -0.08, -2.35]}
          rotation={[0.24, cIdx === 0 ? 0.5 : -0.5, cIdx === 0 ? -0.32 : 0.32]}
        >
          <Cyl r={0.048} h={1.85} pos={[0, 0.92, 0]} color="#4A5464" />
          <SurveillanceCameraProp pos={[0, 1.82, 0.12]} rotY={0} tilt={0.62} active={false} time={time} scale={1.08} />
        </group>
      ))}

      <AtmosphericParticles3D variant="embers" count={28} span={[7.2, 3.6, 5.4]} center={[0, 1.6, -1.8]} time={time} seed={4614} />
    </group>
  );
};

/** Shot 15 — Nostalgic Flashback 20 Years Ago: Grandfather's Country Watchmaker Workbench by Oil Lamp (Zero Cameras!) */
export const ChildhoodGrandfatherWatchWorkbenchNoCamerasSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const flameFlicker = 0.92 + 0.08 * Math.sin(time * 9.5);
  const pend = Math.sin(time * 2.3) * 0.15;
  return (
    <group>
      {/* Warm aged cedar plank floor & country timber workshop walls */}
      <Box size={[10.8, 0.22, 7.8]} pos={[0, -0.11, -0.8]} color="#7D624C" />
      {Array.from({ length: 14 }).map((_, idx) => (
        <Box
          key={`cplank-${idx}`}
          size={[0.018, 0.006, 7.4]}
          pos={[-4.2 + idx * 0.64, 0.004, -0.8]}
          color="#584333"
          shadow={false}
        />
      ))}
      <Box size={[10.8, 3.7, 0.24]} pos={[0, 1.85, -2.68]} color="#A89682" />
      <Box size={[10.8, 1.08, 0.05]} pos={[0, 0.54, -2.54]} color="#6E5540" />
      <Box size={[0.24, 3.7, 7.8]} pos={[-4.25, 1.85, -0.8]} color="#968472" />
      <Box size={[0.24, 3.7, 7.8]} pos={[4.25, 1.85, -0.8]} color="#968472" />
      <RoomTrim w={8.5} d={7.4} h={3.58} backZ={-2.68} leftX={-4.25} color="#5A4434" />

      {/* Exposed timber ceiling rafters */}
      {[-2.4, -0.8, 0.8, 2.4].map((rx, rIdx) => (
        <Box key={`rafter-${rIdx}`} size={[0.16, 0.18, 7.6]} pos={[rx, 3.48, -0.8]} color="#5C4636" />
      ))}

      {/* Left country garden window open to fireflies & summer night sky (zero modern towers/cameras!) */}
      <DetailedCityWindow
        pos={[-2.15, 1.92, -2.54]}
        w={1.92}
        h={1.74}
        skyColor="#4A6284"
        curtainColor="#8A7662"
        isNight={true}
      />

      {/* Back wall shelves of lovingly repaired mantle clocks, pendulum wall clocks & apothecary parts drawers */}
      <group position={[0.42, 1.98, -2.48]}>
        <Box size={[1.86, 0.05, 0.26]} pos={[0, -0.28, 0]} color="#664E3C" />
        <Box size={[1.86, 0.05, 0.26]} pos={[0, 0.28, 0]} color="#664E3C" />
        {[-0.64, -0.12, 0.42].map((cx, cIdx) => (
          <group key={`mclock-${cIdx}`} position={[cx, -0.10, 0.02]}>
            <Box size={[0.26, 0.32, 0.14]} pos={[0, 0, 0]} color={cIdx === 1 ? "#5C4434" : "#765A44"} />
            <Cyl r={0.085} h={0.02} pos={[0, 0.02, 0.075]} rot={[Math.PI / 2, 0, 0]} color="#EFE6D4" />
          </group>
        ))}
        {/* Hanging cuckoo/pendulum wall clock */}
        <group position={[0.56, 0.62, 0.04]}>
          <Box size={[0.28, 0.36, 0.14]} pos={[0, 0, 0]} color="#5A4332" />
          <Cyl r={0.09} h={0.02} pos={[0, 0.02, 0.075]} rot={[Math.PI / 2, 0, 0]} color="#EFE6D4" />
          <group position={[0, -0.18, 0.02]} rotation={[0, 0, pend]}>
            <Box size={[0.012, 0.24, 0.01]} pos={[0, -0.12, 0]} color="#B89458" />
            <Cyl r={0.036} h={0.014} pos={[0, -0.24, 0]} rot={[Math.PI / 2, 0, 0]} color="#D6B266" />
          </group>
        </group>
      </group>

      {/* Wooden 16-drawer watch-parts apothecary chest + bookshelf on right */}
      <group position={[2.28, 0, -2.28]}>
        <Box size={[1.18, 1.38, 0.44]} pos={[0, 0.69, 0]} color="#68503E" />
        {[0.24, 0.54, 0.84, 1.14].map((dy, rIdx) =>
          [-0.38, -0.13, 0.13, 0.38].map((dx, dIdx) => (
            <group key={`pdrw-${rIdx}-${dIdx}`} position={[dx, dy, 0.225]}>
              <Box size={[0.22, 0.24, 0.025]} pos={[0, 0, 0]} color="#5A4434" />
              <Cyl r={0.012} h={0.025} pos={[0, 0, 0.02]} rot={[Math.PI / 2, 0, 0]} color="#C8A462" />
            </group>
          ))
        )}
      </group>
      <StuffedBookshelf pos={[-3.38, 0, -1.65]} rotY={Math.PI / 2} w={1.12} h={2.02} />

      {/* GRANDFATHER'S OPEN-LEGGED TIMBER WORKBENCH AT [0, 0, -0.92] (w=1.68, d=0.66 -> back edge -1.25!) */}
      {/* Grandfather sits at [-0.36, 0.10, -1.38] & Young Khải sits at [0.42, 0.08, -1.38] (13cm clear -> ZERO clipping!) */}
      <group position={[0, 0, -0.92]}>
        <Box size={[2.32, 0.016, 1.48]} pos={[0, 0.008, -0.16]} color="#8C7462" shadow={false} />
        <Box size={[1.68, 0.055, 0.66]} pos={[0, 0.725, 0]} color="#765A44" />
        {/* 4 corner legs ONLY — open legroom underneath for both grandfather and grandson! */}
        {([-0.78, 0.78] as const).map((lx) =>
          ([-0.28, 0.28] as const).map((lz, zIdx) => (
            <Box key={`gleg-${lx}-${zIdx}`} size={[0.06, 0.70, 0.06]} pos={[lx, 0.35, lz]} color="#564030" />
          ))
        )}

        {/* Two wooden stools/chairs behind back edge at local z=-0.48 (world z=-1.40) */}
        <group position={[-0.36, 0, -0.48]}>
          <Box size={[0.42, 0.05, 0.40]} pos={[0, 0.44, 0]} color="#624A38" />
          <Box size={[0.05, 0.44, 0.05]} pos={[-0.17, 0.22, -0.16]} color="#4E3A2C" />
          <Box size={[0.05, 0.44, 0.05]} pos={[0.17, 0.22, -0.16]} color="#4E3A2C" />
          <Box size={[0.05, 0.44, 0.05]} pos={[-0.17, 0.22, 0.16]} color="#4E3A2C" />
          <Box size={[0.05, 0.44, 0.05]} pos={[0.17, 0.22, 0.16]} color="#4E3A2C" />
          <Box size={[0.40, 0.34, 0.04]} pos={[0, 0.66, -0.18]} color="#624A38" />
        </group>
        <group position={[0.42, 0, -0.48]}>
          <Cyl r={0.18} h={0.045} pos={[0, 0.42, 0]} color="#6C523E" />
          <Cyl r={0.024} h={0.42} pos={[-0.11, 0.21, -0.10]} color="#4E3A2C" />
          <Cyl r={0.024} h={0.42} pos={[0.11, 0.21, -0.10]} color="#4E3A2C" />
          <Cyl r={0.024} h={0.42} pos={[-0.11, 0.21, 0.10]} color="#4E3A2C" />
          <Cyl r={0.024} h={0.42} pos={[0.11, 0.21, 0.10]} color="#4E3A2C" />
        </group>

        {/* Warm kerosene glass-chimney oil lamp + open brass pocket watch + porcelain gear tray + tea mug */}
        <group position={[-0.64, 0.755, 0.08]}>
          <Cyl r={0.078} r2={0.095} h={0.08} pos={[0, 0.04, 0]} color="#B89252" />
          <Cyl r={0.042} r2={0.055} h={0.16} pos={[0, 0.16, 0]} color="#FFE8B8" />
          <mesh position={[0, 0.14, 0]} layers={LAYER_FX}>
            <sphereGeometry args={[0.032 * flameFlicker, 10, 10]} />
            <meshBasicMaterial color="#FFF4C8" />
          </mesh>
          <mesh position={[0, 0.15, 0]} layers={LAYER_FX}>
            <sphereGeometry args={[0.22, 12, 10]} />
            <meshBasicMaterial color="#FFD68A" transparent opacity={0.26 * flameFlicker} depthWrite={false} />
          </mesh>
          <pointLight position={[0.10, 0.24, 0.12]} color="#F8C87A" intensity={3.1 * flameFlicker} distance={5.4} decay={1.8} />
        </group>

        {/* White porcelain parts dish holding tiny golden watch gears & brass pocket watch case */}
        <Box size={[0.28, 0.016, 0.20]} pos={[-0.28, 0.762, 0.04]} color="#EFEAE0" />
        <Cyl r={0.052} h={0.018} pos={[-0.32, 0.776, 0.04]} color="#D6B062" />
        <Cyl r={0.018} h={0.012} pos={[-0.20, 0.774, 0.02]} color="#C89E54" />
        <Cyl r={0.014} h={0.012} pos={[-0.23, 0.774, 0.08]} color="#C89E54" />
        {/* Precision brass screwdrivers & steaming herbal tea cup */}
        <Cyl r={0.006} h={0.16} pos={[0.02, 0.762, 0.10]} rot={[Math.PI / 2, 0, 0.35]} color="#8C96A4" />
        <Cyl r={0.006} h={0.16} pos={[0.08, 0.762, 0.08]} rot={[Math.PI / 2, 0, -0.22]} color="#B89458" />
        <DrinkMugProp pos={[0.64, 0.755, 0.08]} seed={4615} steam={true} time={time} />
      </group>

      <AtmosphericParticles3D variant="fireflies" count={20} span={[4.6, 2.4, 3.4]} center={[-1.2, 1.4, -1.6]} time={time} seed={4615} />
    </group>
  );
};

/** Shot 16 — 02:30 AM Blackout Apartment Study Desk: Single Beeswax Candle, Untouched Banknotes & Brass Ring Laid Aside */
export const BlackoutCandlelitStudyDeskFoundWalletSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const candlePulse = 0.93 + 0.07 * Math.sin(time * 10.2);
  return (
    <group>
      {/* Modest lived-in apartment room oak floor & muted slate-plaster walls during city blackout */}
      <Box size={[10.6, 0.22, 7.8]} pos={[0, -0.11, -0.8]} color="#75604E" />
      {Array.from({ length: 14 }).map((_, idx) => (
        <Box
          key={`bplank-${idx}`}
          size={[0.018, 0.006, 7.4]}
          pos={[-4.1 + idx * 0.64, 0.004, -0.8]}
          color="#544334"
          shadow={false}
        />
      ))}
      <Box size={[10.6, 3.75, 0.24]} pos={[0, 1.875, -2.75]} color="#828C9C" />
      <Box size={[0.24, 3.75, 7.8]} pos={[-4.2, 1.875, -0.8]} color="#768090" />
      <Box size={[0.24, 3.75, 7.8]} pos={[4.2, 1.875, -0.8]} color="#768090" />
      <RoomTrim w={8.4} d={7.4} h={3.62} backZ={-2.75} leftX={-4.2} color="#54463C" />

      {/* Moonlit city window overlooking darkened blackout apartment towers */}
      <DetailedCityWindow
        pos={[-0.35, 1.94, -2.61]}
        w={2.15}
        h={1.82}
        skyColor="#485E82"
        curtainColor="#58647A"
        isNight={true}
      />

      {/* Lived-in apartment bedroom furnishings: unmade bed on left, wardrobe & bookshelf on right, dead router */}
      <LivedInBed pos={[-2.62, 0, -1.78]} rotY={Math.PI / 2} seed={4616} />
      <WardrobeCabinet pos={[2.68, 0, -2.18]} rotY={-0.12} seed={4616} />
      <StuffedBookshelf pos={[1.38, 0, -2.42]} w={1.06} h={1.98} />
      <WallPosterCluster pos={[-2.35, 1.86, -2.59]} />

      {/* Wall shelf with dark dead Wi-Fi router (antennas up, zero blinking LEDs during blackout!) */}
      <group position={[1.38, 2.26, -2.46]}>
        <Box size={[0.68, 0.04, 0.24]} pos={[0, 0, 0]} color="#5E4A3A" />
        <Box size={[0.24, 0.045, 0.16]} pos={[0, 0.042, 0.02]} color="#343C48" />
        <Cyl r={0.005} h={0.14} pos={[-0.08, 0.12, -0.04]} rot={[0, 0, 0.12]} color="#2A303A" />
        <Cyl r={0.005} h={0.14} pos={[0.08, 0.12, -0.04]} rot={[0, 0, -0.12]} color="#2A303A" />
      </group>

      {/* OPEN-LEGGED WOODEN STUDY DESK AT [0.18, 0, -0.88] (w=1.48, d=0.66 -> back edge -1.21!) */}
      {/* Khải sits cleanly behind at [0.18, 0.10, -1.34] (13cm clear of -1.21 -> ZERO furniture clipping!) */}
      <group position={[0.18, 0, -0.88]}>
        <Box size={[2.06, 0.015, 1.42]} pos={[0, 0.008, -0.16]} color="#6E7886" shadow={false} />
        <Box size={[1.48, 0.05, 0.66]} pos={[0, 0.725, 0]} color="#745A44" />
        {([-0.68, 0.68] as const).map((lx) =>
          ([-0.28, 0.28] as const).map((lz, zIdx) => (
            <Box key={`sleg-${lx}-${zIdx}`} size={[0.055, 0.70, 0.055]} pos={[lx, 0.35, lz]} color="#543F30" />
          ))
        )}

        {/* Desk chair behind desk at local z=-0.48 (world z=-1.36) */}
        <group position={[0, 0, -0.48]}>
          <Box size={[0.44, 0.05, 0.42]} pos={[0, 0.44, 0]} color="#525C6A" />
          <Box size={[0.05, 0.44, 0.05]} pos={[-0.18, 0.22, -0.17]} color="#3A424E" />
          <Box size={[0.05, 0.44, 0.05]} pos={[0.18, 0.22, -0.17]} color="#3A424E" />
          <Box size={[0.05, 0.44, 0.05]} pos={[-0.18, 0.22, 0.17]} color="#3A424E" />
          <Box size={[0.05, 0.44, 0.05]} pos={[0.18, 0.22, 0.17]} color="#3A424E" />
          <Box size={[0.42, 0.36, 0.04]} pos={[0, 0.68, -0.19]} color="#525C6A" />
        </group>

        {/* Closed dark laptop pushed neatly to far left edge (x=-0.48, flat height 0.025m -> NEVER blocks face!) */}
        <Box size={[0.34, 0.022, 0.24]} pos={[-0.48, 0.761, 0.02]} rot={[0, 0.16, 0]} color="#4E5866" />

        {/* Ceramic saucer with flickering beeswax candle illuminating the untouched wallet & removed brass ring */}
        <group position={[0.42, 0.752, 0.08]}>
          <Cyl r={0.075} r2={0.055} h={0.018} pos={[0, 0.009, 0]} color="#EAE2D2" />
          <Cyl r={0.026} r2={0.028} h={0.14} pos={[0, 0.085, 0]} color="#F0DFB8" />
          <mesh position={[0, 0.175, 0]} layers={LAYER_FX}>
            <sphereGeometry args={[0.022 * candlePulse, 10, 10]} />
            <meshBasicMaterial color="#FFF4C4" />
          </mesh>
          <mesh position={[0, 0.18, 0]} layers={LAYER_FX}>
            <sphereGeometry args={[0.18, 12, 10]} />
            <meshBasicMaterial color="#FFD688" transparent opacity={0.25 * candlePulse} depthWrite={false} />
          </mesh>
          <pointLight position={[-0.08, 0.26, 0.06]} color="#F8C87A" intensity={2.85 * candlePulse} distance={4.8} decay={1.8} />
        </group>

        {/* White folded handkerchief holding the smoothed banknotes, closed leather wallet, brass key & removed Ring of Gyges */}
        <Box size={[0.44, 0.008, 0.30]} pos={[0.0, 0.754, 0.04]} color="#EAE4D8" shadow={false} />
        <Box size={[0.19, 0.032, 0.13]} pos={[-0.08, 0.772, 0.04]} rot={[0, 0.06, 0]} color="#6E4A34" />
        <Box size={[0.14, 0.016, 0.085]} pos={[0.10, 0.766, 0.02]} color="#88A68C" />
        <Box size={[0.07, 0.006, 0.016]} pos={[0.10, 0.762, 0.11]} rot={[0, -0.3, 0]} color="#DFBA6A" />
        <mesh position={[-0.16, 0.768, 0.14]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.030, 0.007, 10, 22]} />
          <meshStandardMaterial color="#D8AE5E" roughness={0.4} metalness={0.6} />
        </mesh>
      </group>

      <AtmosphericParticles3D variant="dust-motes" count={18} span={[4.4, 2.4, 3.2]} center={[0.2, 1.3, -0.9]} time={time} seed={4616} />
    </group>
  );
};

/** Shot 17 — Surreal Mindscape #5: Subterranean Stone Vault Arches Lit Only by Khải's Carried Inner-Compass Lantern & Fireflies */
export const SurrealSubterraneanVaultInnerLanternSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      {/* 68x24 deep subterranean vault backdrop */}
      <mesh position={[0, 9.2, -22]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#445672" />
      </mesh>

      {/* Dark reflective underground water flanking a wide stone vault bridge (z in [-9.5, +2.5]) */}
      <SurrealMirrorWaterFloor
        time={time}
        color="#2E3F54"
        rippleCenters={[
          [-1.8, -1.5],
          [1.8, -2.8],
        ]}
      />

      {/* Center raised stone vault walkway (w=1.86, y=0.06 — completely open center corridor!) */}
      <Box size={[1.86, 0.22, 12.6]} pos={[0, -0.05, -3.4]} color="#6E7888" />
      <Box size={[1.98, 0.05, 12.6]} pos={[0, 0.045, -3.4]} color="#828C9C" />
      {([-0.94, 0.94] as const).map((kx, kIdx) => (
        <Box key={`kerb-${kIdx}`} size={[0.12, 0.12, 12.6]} pos={[kx, 0.10, -3.4]} color="#5E6878" />
      ))}
      {Array.from({ length: 16 }).map((_, sIdx) => (
        <Box
          key={`vslab-${sIdx}`}
          size={[1.76, 0.008, 0.035]}
          pos={[0, 0.074, 2.1 - sIdx * 0.72]}
          color="#566070"
          shadow={false}
        />
      ))}

      {/* 4 RECEDING RIBBED MASONRY VAULT ARCHES (Side piers at x = ±2.65 -> 5.3m clear span, ZERO center occlusion!) */}
      {[-0.6, -3.0, -5.4, -7.8].map((az, aIdx) => (
        <group key={`vault-arch-${aIdx}`} position={[0, 0, az]}>
          {/* Left & Right massive masonry piers rising out of the subterranean water */}
          {([-2.65, 2.65] as const).map((px, pIdx) => (
            <group key={`vpier-${pIdx}`} position={[px, 0, 0]}>
              <Box size={[0.78, 0.34, 0.78]} pos={[0, 0.12, 0]} color="#586272" />
              <Box size={[0.62, 2.65, 0.62]} pos={[0, 1.56, 0]} color="#6C7686" />
              <Box size={[0.72, 0.20, 0.72]} pos={[0, 2.94, 0]} color="#7D8796" />
              {/* Recessed stone niche with ancient bound ledgers & unlit iron sconce */}
              <Box size={[0.12, 0.68, 0.38]} pos={[px < 0 ? 0.28 : -0.28, 1.54, 0]} color="#4A5362" />
              <Cyl r={0.035} h={0.18} pos={[px < 0 ? 0.34 : -0.34, 1.98, 0]} color="#3A424E" />
            </group>
          ))}
          {/* Vaulted stone rib arch spanning overhead at y=3.0..4.3 */}
          <mesh position={[0, 2.86, 0]}>
            <torusGeometry args={[2.65, 0.24, 10, 28, Math.PI]} />
            <meshStandardMaterial color="#687282" roughness={0.88} />
          </mesh>
          {/* Dead rusted surveillance camera brackets on the first two arches (powerless in the inner vault!) */}
          {aIdx < 2 ? (
            <SurveillanceCameraProp
              pos={[aIdx % 2 === 0 ? -2.22 : 2.22, 2.74, 0.22]}
              rotY={aIdx % 2 === 0 ? 0.56 : -0.56}
              tilt={0.44}
              active={false}
              time={time}
              scale={1.04}
            />
          ) : null}
        </group>
      ))}

      {/* Warm ambient bounce following Khải's inner lantern path + awakening golden fireflies */}
      <pointLight position={[0.18, 1.25, -1.1]} color="#FFD286" intensity={3.2} distance={6.8} decay={1.7} />
      <AtmosphericParticles3D variant="fireflies" count={36} span={[6.4, 3.4, 7.6]} center={[0, 1.5, -2.4]} time={time} seed={4617} />
    </group>
  );
};

/** Shot 18 — 04:00 AM Pre-Dawn Blackout Apartment Stairwell & Vestibule: Descending Into Quiet Fog With the Found Wallet */
export const PreDawnBlackoutStairwellHonestErrandSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      {/* 68x24 pale pre-dawn misty slate-blue sky visible beyond the open courtyard archway */}
      <mesh position={[0, 9.4, -22]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#586F92" />
      </mesh>
      <mesh position={[0, 2.8, -21.6]} layers={LAYER_FX}>
        <planeGeometry args={[68, 8.2]} />
        <meshBasicMaterial color="#AEBFD4" transparent opacity={0.24} />
      </mesh>

      {/* Terrazzo apartment lobby floor + exterior wet courtyard flagstones */}
      <Box size={[8.8, 0.22, 5.4]} pos={[0, -0.11, -0.9]} color="#7D8694" />
      <Box size={[14.4, 0.22, 8.6]} pos={[0, -0.13, -7.8]} color="#6A7484" />

      {/* Left & Right stairwell enclosure walls */}
      <Box size={[0.26, 4.2, 5.4]} pos={[-3.25, 2.1, -0.9]} color="#8E96A4" />
      <Box size={[0.26, 4.2, 5.4]} pos={[3.25, 2.1, -0.9]} color="#8E96A4" />
      <Box size={[6.8, 0.24, 5.4]} pos={[0, 4.15, -0.9]} color="#788290" />

      {/* PIERCED COURTYARD ENTRANCE ARCHWAY AT z=-3.45 (Wide 2.3m opening x in [-1.15, +1.15]!) */}
      <Box size={[2.15, 4.2, 0.34]} pos={[-2.22, 2.1, -3.45]} color="#868E9C" />
      <Box size={[2.15, 4.2, 0.34]} pos={[2.22, 2.1, -3.45]} color="#868E9C" />
      <Box size={[2.40, 1.18, 0.34]} pos={[0, 3.61, -3.45]} color="#868E9C" />
      {/* Dead lobby surveillance camera & unlit wire-cage ceiling bulb */}
      <SurveillanceCameraProp pos={[1.38, 2.94, -3.18]} rotY={-0.46} tilt={0.38} active={false} time={time} scale={1.04} />
      <group position={[0, 3.88, -1.65]}>
        <Cyl r={0.07} h={0.05} pos={[0, 0.08, 0]} color="#485260" />
        <mesh>
          <sphereGeometry args={[0.075, 10, 10]} />
          <meshStandardMaterial color="#8A94A2" roughness={0.6} />
        </mesh>
      </group>

      {/* STEPPED TERRAZZO STAIR FLIGHT DESCENDING FROM LEFT LANDING ([-0.65, 0.64, -1.36]) TO LOBBY FLOOR ([0.55, 0, -1.36]) */}
      <group position={[0, 0, -1.36]}>
        <Box size={[1.24, 0.64, 1.12]} pos={[-1.08, 0.32, 0]} color="#88909E" />
        {[0, 1, 2, 3].map((stIdx) => (
          <Box
            key={`tstep-${stIdx}`}
            size={[0.30, 0.16 * (4 - stIdx), 1.08]}
            pos={[-0.32 + stIdx * 0.28, 0.08 * (4 - stIdx), 0]}
            color={stIdx % 2 === 0 ? "#969EAC" : "#868E9C"}
          />
        ))}
        {/* Wrought-iron stair balustrade & wooden top handrail on near edge (z = -0.82, below waist height so hero is crisp!) */}
        {[-1.35, -0.95, -0.55, -0.15, 0.25, 0.55].map((bx, bIdx) => {
          const baseH = bx < -0.45 ? 0.64 : Math.max(0, (0.55 - bx) * 0.58);
          return (
            <Cyl key={`sbal-${bIdx}`} r={0.013} h={0.78} pos={[bx, baseH + 0.39, 0.50]} color="#3A4350" />
          );
        })}
        <Box size={[1.15, 0.045, 0.055]} pos={[-0.98, 1.44, 0.50]} color="#664E3C" />
        <Box size={[1.16, 0.045, 0.055]} pos={[0.06, 1.12, 0.50]} rot={[0, 0, -0.52]} color="#664E3C" />
      </group>

      {/* Wall-mounted metal apartment mailbox grid & notice board on left vestibule wall */}
      <group position={[-3.06, 1.48, -2.35]} rotation={[0, Math.PI / 2, 0]}>
        <Box size={[1.18, 0.76, 0.14]} pos={[0, 0, 0]} color="#687484" />
        {[-0.22, 0.04, 0.28].map((my, rIdx) =>
          [-0.38, -0.13, 0.13, 0.38].map((mx, cIdx) => (
            <Box key={`mbox-${rIdx}-${cIdx}`} size={[0.21, 0.20, 0.025]} pos={[mx, my, 0.075]} color="#7D8896" />
          ))
        )}
      </group>
      <WallPosterCluster pos={[3.06, 1.62, -2.15]} rotY={-Math.PI / 2} />

      {/* Exterior misty pre-dawn courtyard beyond the archway: parked bicycle, painterly tree & silent apartment facade */}
      <VintageBicycleProp pos={[-1.48, 0, -4.65]} rotY={0.34} frameColor="#5C748C" hasFrontBasket={true} />
      <PainterlyTree pos={[2.65, 0, -6.2]} seed={4618} mood="dusk" scale={1.16} time={time} />
      <UrbanApartmentFacade pos={[0, 4.1, -12.8]} width={11.4} height={8.4} seed={4618} isNight={false} floors={5} cols={5} />
    </group>
  );
};
