// EP50 Act I — Auteur Engine v3.1 (Sub-Basement Boiler & Archive Vault, Service Pantry, Surreal Padlock Iron Cage & 60-Story Glass Elevator Ascent)
// Topic: "Tại sao quyền lực không làm tha hóa con người — nó chỉ tháo chiếc khóa cuối cùng để lộ ra con người thật?"
// Shots 01, 02, 04, 05, 06 (Shot 03 is <PsychologyConceptPlate motif="glass-elevator-unmasking" />)
import React from "react";
import * as THREE from "three";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look, type V3 } from "../engine/Stage";
import {
  chiaroscuroWallLook,
  lonelyNightRoomLook,
  mutedOfficeLook,
  rainyDuskStreetLook,
} from "../engine/ling/moods";
import {
  AtmosphericParticles3D,
  DrinkMugProp,
  GlassElevatorCar3D,
  OverheadWires,
  PainterlyTree,
  RoomTrim,
  StreetLampProp,
  SurrealFloatingFrames,
  SurrealMirrorWaterFloor,
  UrbanApartmentFacade,
  WallPosterCluster,
} from "../engine/ling/decor3d";

export const subBasementBoilerArchiveLook: Look = {
  ...mutedOfficeLook,
  fog: "#6A7382",
  fogNear: 6.4,
  fogFar: 26,
  sun: { pos: [-1.8, 4.6, 3.2], color: "#F4CE96", intensity: 1.42, shadow: 13 },
  hemi: { sky: "#A6B2C2", ground: "#545C6A", intensity: 0.82 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.46,
  aperture: 0.40,
};

export const subBasementTeaPantryLook: Look = {
  ...mutedOfficeLook,
  fog: "#747C88",
  fogNear: 6.2,
  fogFar: 25,
  sun: { pos: [2.0, 4.8, 2.8], color: "#F6D49E", intensity: 1.44, shadow: 12 },
  hemi: { sky: "#B0BAC6", ground: "#585E6A", intensity: 0.83 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.45,
  aperture: 0.38,
};

export const surrealIronCagePadlockLook: Look = {
  ...chiaroscuroWallLook,
  fog: "#465268",
  fogNear: 6.8,
  fogFar: 29,
  sun: { pos: [0.4, 5.2, 3.8], color: "#FFD292", intensity: 1.46, shadow: 14 },
  hemi: { sky: "#94A4BE", ground: "#464E5E", intensity: 0.80 },
  ambient: 0.18,
  exposure: 0.99,
  bloom: 0.52,
  aperture: 0.36,
};

export const subBasementWashroomMirrorLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#52627A",
  fogNear: 6.2,
  fogFar: 25,
  sun: { pos: [-2.2, 4.4, 3.0], color: "#CFE0F8", intensity: 1.36, shadow: 12 },
  hemi: { sky: "#8BA0C0", ground: "#525866", intensity: 0.82 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.46,
  aperture: 0.38,
};

export const nocturnalGlassElevatorAscentLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#485C7A",
  fogNear: 7.2,
  fogFar: 32,
  sun: { pos: [-2.6, 5.6, 3.4], color: "#F6CE92", intensity: 1.46, shadow: 14 },
  hemi: { sky: "#7890B4", ground: "#48546A", intensity: 0.83 },
  ambient: 0.19,
  exposure: 1.00,
  bloom: 0.52,
  aperture: 0.36,
};

/** Wire-caged sub-basement industrial ceiling lamp with rounded dome reflector (zero cone geometry!) */
const BasementCagedUtilityLamp: React.FC<{ pos: V3; cordLen?: number; intensity?: number }> = ({
  pos,
  cordLen = 0.42,
  intensity = 2.6,
}) => (
  <group position={pos}>
    <Cyl r={0.07} h={0.04} pos={[0, cordLen, 0]} color="#48505C" />
    <Cyl r={0.014} h={cordLen} pos={[0, cordLen / 2, 0]} color="#3A424E" />
    <mesh position={[0, 0.04, 0]} castShadow>
      <sphereGeometry args={[0.22, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.52]} />
      <meshStandardMaterial color="#687482" roughness={0.82} side={THREE.DoubleSide} />
    </mesh>
    <mesh position={[0, -0.02, 0]} layers={LAYER_FX}>
      <sphereGeometry args={[0.064, 12, 10]} />
      <meshBasicMaterial color="#FFF1C4" />
    </mesh>
    <mesh position={[0, -0.04, 0]} layers={LAYER_FX}>
      <sphereGeometry args={[0.26, 14, 10]} />
      <meshBasicMaterial color="#FFD692" transparent opacity={0.22} depthWrite={false} />
    </mesh>
    <mesh position={[0, -0.04, 0]} rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry args={[0.095, 0.007, 6, 18]} />
      <meshStandardMaterial color="#424A56" roughness={0.75} />
    </mesh>
    <pointLight position={[0, -0.14, 0]} color="#F6C87E" intensity={intensity} distance={5.8} decay={1.8} />
  </group>
);

/** Overhead & wall-mounted insulated steam pipe manifold with brass pressure gauges, red valve wheels & steam wisps */
const SubBasementSteamPipeManifold: React.FC<{ pos: V3; lengthZ: number; time: number }> = ({
  pos,
  lengthZ,
  time,
}) => {
  return (
    <group position={pos}>
      {/* Twin horizontal insulated steam mains */}
      <Cyl r={0.085} h={lengthZ} pos={[0, 0.36, 0]} rot={[Math.PI / 2, 0, 0]} color="#9AA4B0" />
      <Cyl r={0.062} h={lengthZ} pos={[-0.18, 0.14, 0]} rot={[Math.PI / 2, 0, 0]} color="#7D8794" />
      <Cyl r={0.044} h={lengthZ} pos={[0.12, -0.08, 0]} rot={[Math.PI / 2, 0, 0]} color="#A6825C" />

      {/* Brass flange collars & wall brackets spaced along pipe run */}
      {[-2.2, -1.1, 0.0, 1.1, 2.2].map((fz, fIdx) => (
        <group key={`flange-${fIdx}`} position={[0, 0, fz]}>
          <Cyl r={0.112} h={0.04} pos={[0, 0.36, 0]} rot={[Math.PI / 2, 0, 0]} color="#626C7A" />
          <Cyl r={0.084} h={0.035} pos={[-0.18, 0.14, 0]} rot={[Math.PI / 2, 0, 0]} color="#545E6C" />
          <Box size={[0.42, 0.045, 0.05]} pos={[-0.02, 0.24, 0]} color="#4B5462" />
          {/* Vertical drop feeder pipe with red cast-iron handwheel valve & pressure dial */}
          {fIdx % 2 === 1 ? (
            <group position={[-0.22, -0.46, 0]}>
              <Cyl r={0.036} h={1.22} pos={[0, 0, 0]} color="#788290" />
              {/* Red valve wheel */}
              <mesh position={[-0.08, -0.14, 0]} rotation={[0, Math.PI / 2, 0]}>
                <torusGeometry args={[0.095, 0.014, 8, 20]} />
                <meshStandardMaterial color="#B65448" roughness={0.78} />
              </mesh>
              <Box size={[0.016, 0.18, 0.016]} pos={[-0.08, -0.14, 0]} color="#B65448" />
              <Box size={[0.016, 0.016, 0.18]} pos={[-0.08, -0.14, 0]} color="#B65448" />
              {/* Brass circular pressure gauge dial (zero text!) */}
              <Cyl r={0.072} h={0.032} pos={[-0.08, 0.22, 0]} rot={[0, 0, Math.PI / 2]} color="#C29C60" />
              <Cyl r={0.058} h={0.036} pos={[-0.084, 0.22, 0]} rot={[0, 0, Math.PI / 2]} color="#EFE9DC" />
              <Box
                size={[0.008, 0.048, 0.008]}
                pos={[-0.104, 0.23, 0.01]}
                rot={[0.5 + Math.sin(time * 3.4 + fIdx) * 0.08, 0, 0]}
                color="#2E2C2A"
                shadow={false}
              />
            </group>
          ) : null}
        </group>
      ))}

      {/* Gentle escaping steam wisps from valve joints */}
      {[0, 1, 2].map((sIdx) => {
        const p = (time * 0.36 + sIdx * 0.33) % 1;
        return (
          <mesh
            key={`pipe-steam-${sIdx}`}
            position={[-0.28 - p * 0.18, -0.48 + p * 0.38, -1.1 + (sIdx % 2) * 2.2]}
            layers={LAYER_FX}
          >
            <sphereGeometry args={[0.035 + p * 0.055, 8, 8]} />
            <meshBasicMaterial color="#F6F2EA" transparent opacity={(1 - p) * 0.24} depthWrite={false} />
          </mesh>
        );
      })}
    </group>
  );
};

/** Rolling steel archive rack with crank hand-wheel, track rail & 4 shelves of archival boxes/binders */
const RollingSteelArchiveRack: React.FC<{ pos: V3; rotY?: number; seed: number }> = ({
  pos,
  rotY = 0,
  seed,
}) => {
  const boxCols = ["#C2AE8E", "#627A92", "#9A745A", "#728A7A", "#B49B78", "#5B6E84"];
  return (
    <group position={pos} rotation={[0, rotY, 0]}>
      {/* Base steel carriage + floor guide track */}
      <Box size={[1.48, 0.09, 0.56]} pos={[0, 0.045, 0]} color="#4A5462" />
      <Box size={[1.44, 2.24, 0.52]} pos={[0, 1.18, 0]} color="#687484" />
      <Box size={[1.34, 2.12, 0.48]} pos={[0, 1.18, 0.03]} color="#525C6A" />
      {/* 4 archive shelves packed with labeled-strip cardboard file boxes (abstract color strips, zero text!) */}
      {[0.24, 0.74, 1.24, 1.74].map((sy, row) => (
        <group key={`arow-${row}`}>
          <Box size={[1.38, 0.036, 0.50]} pos={[0, sy, 0.02]} color="#7D8896" />
          {[0, 1, 2, 3, 4].map((col) => {
            const idx = seed + row * 5 + col;
            const bh = 0.32 + (idx % 3) * 0.04;
            const bw = 0.21 + (idx % 2) * 0.02;
            const c = boxCols[idx % boxCols.length];
            return (
              <group key={`abox-${col}`} position={[-0.50 + col * 0.25, sy + bh / 2 + 0.02, 0.04]}>
                <Box size={[bw, bh, 0.36]} pos={[0, 0, 0]} color={c} />
                <Box size={[bw + 0.015, 0.04, 0.38]} pos={[0, bh / 2 - 0.02, 0]} color="#9E8C74" />
                <mesh position={[0, 0.03, 0.184]} layers={LAYER_FX}>
                  <planeGeometry args={[bw * 0.62, 0.07]} />
                  <meshBasicMaterial color="#EFE9DC" />
                </mesh>
              </group>
            );
          })}
        </group>
      ))}
      {/* Front mechanical 3-spoke rolling vault crank wheel */}
      <group position={[0, 1.12, 0.29]}>
        <Cyl r={0.055} h={0.06} pos={[0, 0, 0]} rot={[Math.PI / 2, 0, 0]} color="#444E5C" />
        <mesh>
          <torusGeometry args={[0.16, 0.016, 8, 22]} />
          <meshStandardMaterial color="#38404C" roughness={0.7} />
        </mesh>
        {[0, 2.094, 4.188].map((ang, sIdx) => (
          <Box
            key={`spoke-${sIdx}`}
            size={[0.30, 0.022, 0.018]}
            pos={[0, 0, 0]}
            rot={[0, 0, ang]}
            color="#46505E"
          />
        ))}
      </group>
    </group>
  );
};

/** Shot 01 — Sub-Basement B2 Boiler & Rolling Archive Vault Corridor */
export const SubBasementBoilerArchiveCorridorSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      {/* Muted slate-concrete sub-basement floor with expansion joints & yellow safety hazard border */}
      <Box size={[10.4, 0.22, 11.2]} pos={[0, -0.11, -1.6]} color="#707A88" />
      {[-4.2, -2.6, -1.0, 0.6, 2.2].map((jz, jIdx) => (
        <Box key={`joint-${jIdx}`} size={[8.8, 0.006, 0.025]} pos={[0, 0.003, jz]} color="#525B68" shadow={false} />
      ))}
      {/* Yellow-ochre painted industrial walkway border stripes */}
      <Box size={[0.09, 0.006, 10.4]} pos={[-1.42, 0.004, -1.6]} color="#C8A258" shadow={false} />
      <Box size={[0.09, 0.006, 10.4]} pos={[1.42, 0.004, -1.6]} color="#C8A258" shadow={false} />

      {/* Floor brass drainage grate + damp condensation puddle reflection */}
      <Box size={[0.52, 0.012, 0.34]} pos={[1.08, 0.006, -0.42]} color="#485260" shadow={false} />
      <mesh position={[0.92, 0.005, -0.36]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <circleGeometry args={[0.38, 20]} />
        <meshBasicMaterial color="#9CB4CC" transparent opacity={0.22} />
      </mesh>

      {/* Sub-basement corridor walls & ceiling concrete beams */}
      <Box size={[10.4, 3.9, 0.24]} pos={[0, 1.95, -6.2]} color="#8892A0" />
      <Box size={[0.24, 3.9, 11.2]} pos={[-3.35, 1.95, -1.6]} color="#828C9A" />
      <Box size={[0.24, 3.9, 11.2]} pos={[3.35, 1.95, -1.6]} color="#7D8796" />
      <RoomTrim w={6.7} d={10.8} h={3.76} backZ={-6.2} leftX={-3.35} color="#586270" />
      {[-4.6, -2.4, -0.2, 1.8].map((bz, bIdx) => (
        <Box key={`beam-${bIdx}`} size={[6.7, 0.24, 0.28]} pos={[0, 3.64, bz]} color="#687280" />
      ))}

      {/* LEFT SIDE: Row of 3 Heavy Rolling Steel Archive Vault Racks + hand-truck dolly & overflow file crates */}
      <RollingSteelArchiveRack pos={[-2.35, 0, -4.25]} rotY={Math.PI / 2} seed={501} />
      <RollingSteelArchiveRack pos={[-2.35, 0, -2.35]} rotY={Math.PI / 2} seed={507} />
      <RollingSteelArchiveRack pos={[-2.35, 0, -0.45]} rotY={Math.PI / 2} seed={513} />

      {/* Steel hand-truck dolly & stacked overflow brown archive boxes at foreground left */}
      <group position={[-1.92, 0, 1.12]} rotation={[0, 0.26, 0]}>
        <Box size={[0.48, 0.03, 0.42]} pos={[0, 0.06, 0.14]} color="#4E5868" />
        <Cyl r={0.016} h={1.08} pos={[-0.20, 0.58, -0.06]} color="#566272" />
        <Cyl r={0.016} h={1.08} pos={[0.20, 0.58, -0.06]} color="#566272" />
        <Cyl r={0.016} h={0.42} pos={[0, 1.10, -0.06]} rot={[0, 0, Math.PI / 2]} color="#566272" />
        <Cyl r={0.09} h={0.05} pos={[-0.24, 0.09, -0.08]} rot={[0, 0, Math.PI / 2]} color="#323842" />
        <Cyl r={0.09} h={0.05} pos={[0.24, 0.09, -0.08]} rot={[0, 0, Math.PI / 2]} color="#323842" />
        <Box size={[0.38, 0.24, 0.32]} pos={[0, 0.20, 0.12]} color="#B8A080" />
        <Box size={[0.36, 0.22, 0.30]} pos={[0.02, 0.43, 0.11]} rot={[0, -0.08, 0]} color="#A89070" />
      </group>

      {/* RIGHT SIDE: Boiler tank, insulated steam pipe manifold, electrical breaker cabinet & drip bucket */}
      <SubBasementSteamPipeManifold pos={[2.92, 2.18, -1.6]} lengthZ={9.4} time={time} />
      <group position={[2.58, 0, -3.55]}>
        <Cyl r={0.52} h={2.18} pos={[0, 1.16, 0]} color="#687482" />
        <mesh position={[0, 2.25, 0]}>
          <sphereGeometry args={[0.52, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.5]} />
          <meshStandardMaterial color="#687482" roughness={0.85} />
        </mesh>
        <Box size={[0.14, 0.24, 0.14]} pos={[-0.32, 0.12, 0.32]} color="#4A5260" />
        <Box size={[0.14, 0.24, 0.14]} pos={[-0.32, 0.12, -0.32]} color="#4A5260" />
      </group>
      {/* Wall electrical breaker boxes with green/amber indicator lights + galvanized drip bucket */}
      <group position={[3.18, 1.48, -0.95]}>
        <Box size={[0.14, 0.68, 0.52]} pos={[0, 0, 0]} color="#7D8794" />
        <mesh position={[-0.075, 0.18, -0.12]} rotation={[0, -Math.PI / 2, 0]} layers={LAYER_FX}>
          <circleGeometry args={[0.018, 10]} />
          <meshBasicMaterial color="#72DC96" />
        </mesh>
        <mesh position={[-0.075, 0.18, 0.02]} rotation={[0, -Math.PI / 2, 0]} layers={LAYER_FX}>
          <circleGeometry args={[0.018, 10]} />
          <meshBasicMaterial color="#F6C26B" />
        </mesh>
      </group>
      <Cyl r={0.14} r2={0.17} h={0.28} pos={[2.68, 0.14, 0.28]} color="#8C96A4" />

      {/* FOREGROUND WIDE PORTAL COLUMNS (x = ±2.35, 4.7m open span so center hero is NEVER occluded!) */}
      <Box size={[0.48, 3.76, 0.38]} pos={[-2.58, 1.88, 1.95]} color="#646E7C" />
      <Box size={[0.48, 3.76, 0.38]} pos={[2.58, 1.88, 1.95]} color="#646E7C" />

      {/* Back double fire-doors with small wired-glass vision panels */}
      <group position={[0, 0, -6.04]}>
        <Box size={[1.86, 2.38, 0.10]} pos={[0, 1.19, 0]} color="#566272" />
        <Box size={[0.84, 2.26, 0.06]} pos={[-0.44, 1.14, 0.04]} color="#627082" />
        <Box size={[0.84, 2.26, 0.06]} pos={[0.44, 1.14, 0.04]} color="#627082" />
        <mesh position={[-0.44, 1.56, 0.076]} layers={LAYER_FX}>
          <planeGeometry args={[0.24, 0.42]} />
          <meshBasicMaterial color="#FFE2A8" transparent opacity={0.55} />
        </mesh>
        <mesh position={[0.44, 1.56, 0.076]} layers={LAYER_FX}>
          <planeGeometry args={[0.24, 0.42]} />
          <meshBasicMaterial color="#FFE2A8" transparent opacity={0.55} />
        </mesh>
      </group>

      <BasementCagedUtilityLamp pos={[0, 3.12, -3.6]} cordLen={0.48} intensity={2.7} />
      <BasementCagedUtilityLamp pos={[0, 3.12, -0.6]} cordLen={0.48} intensity={2.8} />
      <AtmosphericParticles3D variant="dust-motes" count={18} span={[4.6, 2.6, 5.4]} center={[0, 1.5, -1.8]} time={time} seed={5001} />
    </group>
  );
};

/** Shot 02 — Sub-Basement Tea-Service Pantry & Cast-Iron Steam Radiator Doorway */
export const SubBasementTeaPantrySteamRadiatorSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const secHandRot = -time * 1.05;
  return (
    <group>
      {/* Two-tone basement pantry tiles in back & service corridor concrete in front */}
      <Box size={[9.8, 0.22, 4.4]} pos={[0, -0.11, -2.3]} color="#7D8692" />
      <Box size={[9.8, 0.22, 4.4]} pos={[0, -0.11, 1.1]} color="#727A86" />
      <Box size={[9.8, 0.03, 0.08]} pos={[0, 0.015, -0.95]} color="#545C68" />

      <Box size={[9.8, 3.8, 0.22]} pos={[0, 1.9, -3.75]} color="#A2AAB4" />
      <Box size={[0.22, 3.8, 7.6]} pos={[-3.85, 1.9, -1.1]} color="#949CA8" />
      <Box size={[0.22, 3.8, 7.6]} pos={[3.85, 1.9, -1.1]} color="#949CA8" />
      <RoomTrim w={7.7} d={7.4} h={3.66} backZ={-3.75} leftX={-3.85} color="#5E6672" />

      {/* Back basement pantry counter (`z = -3.18`, wide clear of Khải's walk path!) */}
      <group position={[-0.25, 0, -3.18]}>
        <Box size={[4.4, 0.86, 0.62]} pos={[0, 0.43, 0]} color="#627080" />
        <Box size={[4.48, 0.05, 0.66]} pos={[0, 0.88, 0.01]} color="#CFCAC0" />
        {[-1.62, -0.81, 0, 0.81, 1.62].map((cx, cIdx) => (
          <Box key={`pcab-${cIdx}`} size={[0.74, 0.72, 0.03]} pos={[cx, 0.42, 0.32]} color="#556272" />
        ))}
        {/* Simmering stainless electric kettle + rising steam plumes */}
        <Cyl r={0.11} r2={0.13} h={0.22} pos={[-1.08, 1.01, 0.04]} color="#B6C0CC" />
        {[0, 1, 2].map((sIdx) => {
          const p = (time * 0.44 + sIdx * 0.33) % 1;
          return (
            <mesh
              key={`kettle-st-${sIdx}`}
              position={[-1.08 + Math.sin(p * 4 + sIdx) * 0.04, 1.18 + p * 0.36, 0.04]}
              layers={LAYER_FX}
            >
              <sphereGeometry args={[0.026 + p * 0.038, 8, 8]} />
              <meshBasicMaterial color="#FFFDF8" transparent opacity={(1 - p) * 0.32} depthWrite={false} />
            </mesh>
          );
        })}
        {/* Tea canisters, thermos flasks, sink basin & stacked saucers */}
        <Cyl r={0.065} h={0.16} pos={[-0.68, 0.98, -0.08]} color="#768E7E" />
        <Cyl r={0.065} h={0.16} pos={[-0.50, 0.98, -0.10]} color="#B87E5C" />
        <Cyl r={0.075} h={0.28} pos={[-0.24, 1.04, -0.12]} color="#5C7088" />
        <Box size={[0.72, 0.02, 0.44]} pos={[0.56, 0.908, 0]} color="#949EA8" />
        <Cyl r={0.016} h={0.26} pos={[0.56, 1.04, -0.16]} color="#B8C2CE" />
        <DrinkMugProp pos={[1.24, 0.90, 0.06]} seed={5021} steam={false} time={time} />
        <DrinkMugProp pos={[1.46, 0.90, -0.04]} seed={5022} steam={false} time={time} />
      </group>

      {/* Wall cubby rack holding 8 executive porcelain tea cups + ticking clock */}
      <group position={[-0.55, 2.08, -3.52]}>
        <Box size={[1.64, 0.72, 0.24]} pos={[0, 0, 0]} color="#6E5846" />
        <Box size={[1.56, 0.03, 0.22]} pos={[0, 0, 0.02]} color="#5C4838" />
        {[-0.54, -0.18, 0.18, 0.54].map((qx, qIdx) => (
          <group key={`cubby-${qIdx}`}>
            <Cyl r={0.045} r2={0.036} h={0.09} pos={[qx, 0.08, 0.04]} color="#EFE9DC" />
            <Cyl r={0.045} r2={0.036} h={0.09} pos={[qx, -0.26, 0.04]} color="#DCE6EE" />
          </group>
        ))}
      </group>
      <group position={[1.38, 2.32, -3.60]}>
        <Cyl r={0.20} h={0.05} pos={[0, 0, 0]} rot={[Math.PI / 2, 0, 0]} color="#4B5462" />
        <Cyl r={0.17} h={0.055} pos={[0, 0, 0.004]} rot={[Math.PI / 2, 0, 0]} color="#F2ECE0" />
        <Box size={[0.012, 0.11, 0.01]} pos={[0, 0.03, 0.04]} color="#2A2826" shadow={false} />
        <Box size={[0.008, 0.13, 0.01]} pos={[0, 0, 0.045]} rot={[0, 0, secHandRot]} color="#B65044" shadow={false} />
      </group>

      {/* Wide open steel-framed service doorway (`z = -0.95`, opening width 3.4m from x=-1.70 to x=+1.70 -> ZERO center occlusion!) */}
      <Box size={[2.15, 3.66, 0.24]} pos={[-2.78, 1.83, -0.95]} color="#8C94A0" />
      <Box size={[2.15, 3.66, 0.24]} pos={[2.78, 1.83, -0.95]} color="#8C94A0" />
      <Box size={[3.44, 0.58, 0.24]} pos={[0, 3.37, -0.95]} color="#8C94A0" />
      <Box size={[0.09, 3.08, 0.28]} pos={[-1.70, 1.54, -0.95]} color="#525C6A" />
      <Box size={[0.09, 3.08, 0.28]} pos={[1.70, 1.54, -0.95]} color="#525C6A" />
      <Box size={[3.48, 0.09, 0.28]} pos={[0, 3.06, -0.95]} color="#525C6A" />

      <WallPosterCluster pos={[-2.62, 1.68, -0.80]} />

      {/* Right foreground cast-iron ribbed steam radiator + stacked ledger crates */}
      <group position={[1.95, 0, -0.34]}>
        {Array.from({ length: 8 }).map((_, rIdx) => (
          <Box key={`fin-${rIdx}`} size={[0.08, 0.68, 0.24]} pos={[-0.38 + rIdx * 0.11, 0.38, 0]} color="#7C8592" />
        ))}
        <Cyl r={0.03} h={0.92} pos={[0, 0.62, 0]} rot={[0, 0, Math.PI / 2]} color="#66707E" />
        <Cyl r={0.03} h={0.92} pos={[0, 0.14, 0]} rot={[0, 0, Math.PI / 2]} color="#66707E" />
      </group>
      <group position={[-2.08, 0, 0.18]}>
        <Box size={[0.46, 0.28, 0.36]} pos={[0, 0.14, 0]} color="#5E738A" />
        <Box size={[0.44, 0.26, 0.34]} pos={[0.03, 0.41, -0.02]} rot={[0, 0.09, 0]} color="#B8A082" />
      </group>

      <BasementCagedUtilityLamp pos={[-0.15, 2.98, -2.2]} cordLen={0.54} intensity={2.4} />
      <BasementCagedUtilityLamp pos={[0.18, 2.92, 0.35]} cordLen={0.60} intensity={2.5} />
    </group>
  );
};

/** Shot 04 — Surreal Mindscape #1: Colossal Iron Cage Portal & Falling Brass Padlock Chain on Infinite Mirror Water */
export const SurrealPadlockChainIronCageMirrorSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const openAngle = 0.22 + u * 0.96;
  const dropP = Math.min(1, Math.max(0, (u - 0.12) / 0.52));
  const padlockY = 1.24 - dropP * dropP * 1.14;
  return (
    <group>
      {/* 68x24 surreal twilight indigo-ochre backdrop */}
      <mesh position={[0, 9.2, -21]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#4C5E7E" />
      </mesh>
      <SurrealMirrorWaterFloor
        time={time}
        color="#445670"
        rippleCenters={[
          [0, -0.95],
          [0.34, -0.46],
        ]}
      />

      {/* Distant shadowy stone colonnade arches rising out of the mirror sea */}
      {[-4.4, -2.4, 2.4, 4.4].map((ax, aIdx) => (
        <group key={`arch-${aIdx}`} position={[ax, 0, -6.8 - (aIdx % 2) * 1.4]}>
          <Box size={[0.38, 4.2, 0.38]} pos={[-0.68, 2.1, 0]} color="#56667E" />
          <Box size={[0.38, 4.2, 0.38]} pos={[0.68, 2.1, 0]} color="#56667E" />
          <Box size={[1.76, 0.42, 0.42]} pos={[0, 4.28, 0]} color="#5E6E86" />
        </group>
      ))}

      {/* Monumental freestanding Wrought-Iron Cage Portal (`z = -1.28`) with twin outward-swinging barred doors! */}
      <group position={[0, 0, -1.28]}>
        {/* Outer cage frame posts at x = ±1.48 (2.96m clear wide portal!) */}
        <Box size={[0.18, 3.36, 0.18]} pos={[-1.48, 1.68, 0]} color="#424B58" />
        <Box size={[0.18, 3.36, 0.18]} pos={[1.48, 1.68, 0]} color="#424B58" />
        <Box size={[3.24, 0.20, 0.22]} pos={[0, 3.38, 0]} color="#4A5464" />
        {/* Side cage wing bars */}
        {[-2.36, -2.06, -1.76, 1.76, 2.06, 2.36].map((wx, wIdx) => (
          <Cyl key={`wing-bar-${wIdx}`} r={0.022} h={3.24} pos={[wx, 1.62, 0]} color="#46505E" />
        ))}
        <Box size={[1.12, 0.08, 0.10]} pos={[-1.98, 3.24, 0]} color="#4A5464" />
        <Box size={[1.12, 0.08, 0.10]} pos={[1.98, 3.24, 0]} color="#4A5464" />

        {/* Left swinging iron-bar cage door hinged at x = -1.40 */}
        <group position={[-1.40, 0, 0]} rotation={[0, -openAngle, 0]}>
          <Box size={[1.36, 0.08, 0.08]} pos={[0.68, 0.18, 0]} color="#4C5666" />
          <Box size={[1.36, 0.08, 0.08]} pos={[0.68, 1.56, 0]} color="#4C5666" />
          <Box size={[1.36, 0.08, 0.08]} pos={[0.68, 3.06, 0]} color="#4C5666" />
          {[0.14, 0.42, 0.70, 0.98, 1.28].map((bx, bIdx) => (
            <Cyl key={`lbar-${bIdx}`} r={0.020} h={2.94} pos={[bx, 1.62, 0]} color="#485260" />
          ))}
        </group>

        {/* Right swinging iron-bar cage door hinged at x = +1.40 */}
        <group position={[1.40, 0, 0]} rotation={[0, openAngle, 0]}>
          <Box size={[1.36, 0.08, 0.08]} pos={[-0.68, 0.18, 0]} color="#4C5666" />
          <Box size={[1.36, 0.08, 0.08]} pos={[-0.68, 1.56, 0]} color="#4C5666" />
          <Box size={[1.36, 0.08, 0.08]} pos={[-0.68, 3.06, 0]} color="#4C5666" />
          {[-0.14, -0.42, -0.70, -0.98, -1.28].map((bx, bIdx) => (
            <Cyl key={`rbar-${bIdx}`} r={0.020} h={2.94} pos={[bx, 1.62, 0]} color="#485260" />
          ))}
        </group>
      </group>

      {/* Colossal Unlatched Brass Padlock & Broken Heavy Chain Links dropping to the mirror water (`x = 0.56, z = -0.52`) */}
      <group position={[0.56, padlockY, -0.52]} rotation={[dropP * 0.55, 0.35, -dropP * 0.42]}>
        <Box size={[0.38, 0.42, 0.14]} pos={[0, 0, 0]} color="#C89E58" />
        <Box size={[0.32, 0.06, 0.15]} pos={[0, -0.14, 0]} color="#A88042" />
        {/* Keyhole slot silhouette */}
        <Cyl r={0.036} h={0.15} pos={[0, 0.03, 0]} rot={[Math.PI / 2, 0, 0]} color="#3A3024" />
        <Box size={[0.028, 0.10, 0.15]} pos={[0, -0.04, 0]} color="#3A3024" />
        {/* Sprung-open steel shackle swung aside */}
        <group position={[0.12, 0.21, 0]} rotation={[0, 0.65, 0]}>
          <mesh position={[-0.12, 0.12, 0]}>
            <torusGeometry args={[0.13, 0.026, 8, 18, Math.PI]} />
            <meshStandardMaterial color="#9AA4B2" roughness={0.6} />
          </mesh>
          <Cyl r={0.026} h={0.14} pos={[0.01, 0.06, 0]} color="#9AA4B2" />
        </group>
        {/* Trailing broken chain torus links */}
        {[-0.28, -0.14, 0.16, 0.30].map((cx, cIdx) => (
          <mesh key={`chain-${cIdx}`} position={[cx, 0.28 + (cIdx % 2) * 0.08, 0.04]} rotation={[cIdx * 0.8, 0.4, 0.3]}>
            <torusGeometry args={[0.075, 0.018, 8, 16]} />
            <meshStandardMaterial color="#687282" roughness={0.75} />
          </mesh>
        ))}
      </group>

      {/* Warm golden spotlight behind portal + rising embers */}
      <pointLight position={[0, 2.4, -2.4]} color="#FFD28A" intensity={3.4} distance={7.5} decay={1.7} />
      <AtmosphericParticles3D variant="embers" count={26} span={[6.4, 3.4, 5.2]} center={[0, 1.6, -1.8]} time={time} seed={5004} />
    </group>
  );
};

/** Shot 05 — Sub-Basement Staff Locker & Washbasin Mirror Room at 21:45 PM */
export const SubBasementLockerMirrorBriefcaseSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      <Box size={[10.2, 0.22, 7.8]} pos={[0, -0.11, -1.0]} color="#6E7886" />
      {Array.from({ length: 13 }).map((_, idx) => (
        <Box
          key={`wtile-${idx}`}
          size={[0.018, 0.006, 7.4]}
          pos={[-3.9 + idx * 0.65, 0.004, -1.0]}
          color="#505866"
          shadow={false}
        />
      ))}
      <Box size={[10.2, 3.8, 0.22]} pos={[0, 1.9, -3.15]} color="#8A94A2" />
      <Box size={[0.22, 3.8, 7.8]} pos={[-4.05, 1.9, -1.0]} color="#7E8896" />
      <Box size={[0.22, 3.8, 7.8]} pos={[4.05, 1.9, -1.0]} color="#7E8896" />
      <RoomTrim w={8.1} d={7.6} h={3.66} backZ={-3.15} leftX={-4.05} color="#586270" />

      {/* LEFT BACK: Row of 5 Steel Staff Lockers (locker #3 ajar showing discarded humble clerk coat!) */}
      <group position={[-1.78, 0, -2.68]}>
        {[-0.96, -0.48, 0, 0.48, 0.96].map((lx, lIdx) => (
          <group key={`locker-${lIdx}`} position={[lx, 0, 0]}>
            <Box size={[0.46, 2.06, 0.54]} pos={[0, 1.03, 0]} color="#627080" />
            {lIdx === 2 ? (
              <>
                <Box size={[0.40, 1.92, 0.46]} pos={[0, 1.03, 0.02]} color="#485260" />
                {/* Discarded humble beige clerk work-jacket left hanging inside locker */}
                <Box size={[0.24, 0.72, 0.10]} pos={[0, 1.18, 0.08]} rot={[0, 0, 0.05]} color="#A89A86" />
                <group position={[-0.21, 1.03, 0.27]} rotation={[0, -0.72, 0]}>
                  <Box size={[0.42, 1.94, 0.03]} pos={[0.21, 0, 0]} color="#6B7A8C" />
                </group>
              </>
            ) : (
              <>
                <Box size={[0.42, 1.94, 0.03]} pos={[0, 1.03, 0.28]} color="#6B7A8C" />
                {[1.72, 1.66, 1.60].map((vy, vIdx) => (
                  <Box key={vIdx} size={[0.24, 0.018, 0.01]} pos={[0, vy, 0.30]} color="#485260" shadow={false} />
                ))}
              </>
            )}
          </group>
        ))}
      </group>

      {/* RIGHT BACK: Twin Ceramic Washbasins, Brass-Trimmed Vanity Mirror & Warm Fluorescent Tube (`x = 1.15, z = -2.72`) */}
      <group position={[1.15, 0, -2.72]}>
        <Box size={[1.76, 0.84, 0.56]} pos={[0, 0.42, 0]} color="#646E7C" />
        <Box size={[1.82, 0.06, 0.60]} pos={[0, 0.86, 0.01]} color="#DAD6CC" />
        {[-0.46, 0.46].map((bx, bIdx) => (
          <group key={`sink-${bIdx}`} position={[bx, 0.90, 0.04]}>
            <Cyl r={0.20} r2={0.15} h={0.08} pos={[0, 0.02, 0]} color="#EFECE4" />
            <Cyl r={0.016} h={0.18} pos={[0, 0.11, -0.14]} color="#B6C0CC" />
            <Box size={[0.11, 0.05, 0.07]} pos={[0.24, 0.02, -0.08]} color="#D6B87A" />
          </group>
        ))}
        {/* Large framed washroom mirror + diagonal reflection streaks on LAYER_FX */}
        <Box size={[1.68, 1.16, 0.05]} pos={[0, 1.64, -0.26]} color="#7D644C" />
        <mesh position={[0, 1.64, -0.228]} layers={LAYER_FX}>
          <planeGeometry args={[1.54, 1.02]} />
          <meshBasicMaterial color="#9BB2C8" transparent opacity={0.58} />
        </mesh>
        <mesh position={[-0.32, 1.66, -0.224]} rotation={[0, 0, -0.35]} layers={LAYER_FX}>
          <planeGeometry args={[0.14, 0.92]} />
          <meshBasicMaterial color="#E6F0FA" transparent opacity={0.28} />
        </mesh>
        {/* Overhead vanity tube lamp */}
        <Box size={[1.44, 0.07, 0.10]} pos={[0, 2.34, -0.20]} color="#5A6472" />
        <mesh position={[0, 2.29, -0.18]} rotation={[Math.PI / 2, 0, 0]} layers={LAYER_FX}>
          <planeGeometry args={[1.34, 0.08]} />
          <meshBasicMaterial color="#FFF0C8" />
        </mesh>
        <pointLight position={[0, 2.12, 0.25]} color="#FFE2AE" intensity={2.7} distance={5.4} decay={1.8} />
      </group>

      {/* Low wooden changing bench at left wall (`x = -2.85, z = -0.85`, completely clear of walking lane!) + umbrella rack */}
      <Box size={[0.44, 0.44, 1.68]} pos={[-2.95, 0.22, -0.85]} color="#765C46" />
      <group position={[2.86, 0, -1.62]}>
        <Cyl r={0.14} r2={0.16} h={0.48} pos={[0, 0.24, 0]} color="#545E6C" />
        <Cyl r={0.014} h={0.76} pos={[-0.04, 0.44, 0.02]} rot={[0.12, 0, -0.10]} color="#4B6680" />
        <Cyl r={0.014} h={0.74} pos={[0.05, 0.43, -0.03]} rot={[-0.10, 0, 0.14]} color="#8C6254" />
      </group>

      {/* Foreground wide doorway framing (x = ±2.82 -> 5.64m clear center!) */}
      <Box size={[2.2, 3.66, 0.26]} pos={[-3.35, 1.83, 1.25]} color="#606A78" />
      <Box size={[2.2, 3.66, 0.26]} pos={[3.35, 1.83, 1.25]} color="#606A78" />
    </group>
  );
};

/** Shot 06 — Panoramic Exterior `<GlassElevatorCar3D>` Ascending 60 Stories Up a Rainy Nocturnal Metropolis */
export const NocturnalSkyscraperGlassElevatorAscentSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const worldDropY = -u * 5.6;
  return (
    <group>
      {/* 68x24 nocturnal rainy sky backdrop */}
      <mesh position={[0, 8.8, -22]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#4A6084" />
      </mesh>

      {/* Distant descending metropolis skyline, catenary wires, streetlamps & painterly trees far below */}
      <group position={[0, worldDropY, 0]}>
        <UrbanApartmentFacade pos={[-6.4, 2.2, -13.6]} width={10.2} height={9.6} seed={5061} isNight={true} floors={6} cols={4} />
        <UrbanApartmentFacade pos={[6.6, 1.8, -14.2]} width={10.6} height={9.6} seed={5062} isNight={true} floors={6} cols={5} />
        <UrbanApartmentFacade pos={[0.2, -2.4, -16.8]} width={11.4} height={9.2} seed={5063} isNight={true} floors={5} cols={5} />
        <OverheadWires y={0.6} spanX={16.5} zPositions={[-8.5, -11.5]} sag={0.44} />
        <PainterlyTree pos={[-5.4, -5.2, -9.2]} seed={5064} mood="night" scale={1.18} time={time} />
        <PainterlyTree pos={[5.6, -5.2, -9.6]} seed={5065} mood="night" scale={1.15} time={time} />
        <StreetLampProp pos={[-3.8, -5.2, -8.4]} height={4.5} lit={true} />
        <StreetLampProp pos={[4.0, -5.2, -8.8]} rotY={Math.PI} height={4.5} lit={true} />

        {/* Horizontal skyscraper exterior floor-spandrel beams & glowing office floor strips passing downward behind the elevator! */}
        {[-2, -1, 0, 1, 2, 3, 4].map((flIdx) => {
          const fy = flIdx * 2.15;
          return (
            <group key={`spandrel-${flIdx}`} position={[0, fy, -2.65]}>
              <Box size={[7.6, 0.24, 0.36]} pos={[0, 0, 0]} color="#546276" />
              <mesh position={[-2.35, 0, 0.19]} layers={LAYER_FX}>
                <planeGeometry args={[1.65, 0.08]} />
                <meshBasicMaterial color="#FFE0A0" transparent opacity={0.78} />
              </mesh>
              <mesh position={[2.35, 0, 0.19]} layers={LAYER_FX}>
                <planeGeometry args={[1.65, 0.08]} />
                <meshBasicMaterial color="#FFE0A0" transparent opacity={0.78} />
              </mesh>
            </group>
          );
        })}
      </group>

      {/* Exterior elevator shaft structural steel beams at x = ±2.18 (wide outside cabin so zero center occlusion!) */}
      <Box size={[0.18, 14.0, 0.24]} pos={[-2.18, 3.0, -0.85]} color="#485466" />
      <Box size={[0.18, 14.0, 0.24]} pos={[2.18, 3.0, -0.85]} color="#485466" />
      <Cyl r={0.016} h={8.0} pos={[-0.38, 6.85, -0.82]} color="#7A8698" />
      <Cyl r={0.016} h={8.0} pos={[0.38, 6.85, -0.82]} color="#7A8698" />

      {/* Engine v3.1 Panoramic Exterior Glass Elevator Car ascending to Floor 60 */}
      <GlassElevatorCar3D pos={[0, 0, -0.82]} doorOpen={0} floorProgress={0.14 + u * 0.74} />

      {/* SURREAL PEELING HUMBLE COAT-SHELLS & FLOATING FRAMES drifting off behind the rising cabin! */}
      {[0, 1, 2].map((sIdx) => {
        const lag = u * (1.1 + sIdx * 0.65);
        const sy = 0.68 - lag * 0.92 - sIdx * 0.42;
        const sz = -2.05 - sIdx * 0.62;
        const sx = (sIdx === 1 ? -1 : 1) * (0.58 + sIdx * 0.24);
        return (
          <group
            key={`coat-shell-${sIdx}`}
            position={[sx, sy, sz]}
            rotation={[0.18 + u * 0.25, (sIdx - 1) * 0.35, (sIdx % 2 === 0 ? 1 : -1) * 0.18]}
          >
            <mesh layers={LAYER_FX}>
              <boxGeometry args={[0.32, 0.74, 0.08]} />
              <meshBasicMaterial color="#B8AE9E" transparent opacity={Math.max(0.10, 0.38 - sIdx * 0.08)} />
            </mesh>
            <mesh position={[-0.21, 0.08, 0]} rotation={[0, 0, 0.34]} layers={LAYER_FX}>
              <boxGeometry args={[0.11, 0.42, 0.06]} />
              <meshBasicMaterial color="#AEA494" transparent opacity={Math.max(0.08, 0.32 - sIdx * 0.07)} />
            </mesh>
            <mesh position={[0.21, 0.08, 0]} rotation={[0, 0, -0.34]} layers={LAYER_FX}>
              <boxGeometry args={[0.11, 0.42, 0.06]} />
              <meshBasicMaterial color="#AEA494" transparent opacity={Math.max(0.08, 0.32 - sIdx * 0.07)} />
            </mesh>
          </group>
        );
      })}
      <SurrealFloatingFrames time={time} seed={5006} count={6} warmColor="#F6CF8C" />
      <AtmosphericParticles3D variant="fireflies" count={22} span={[6.8, 4.4, 5.6]} center={[0, 1.8, -2.4]} time={time} seed={5066} />
    </group>
  );
};
