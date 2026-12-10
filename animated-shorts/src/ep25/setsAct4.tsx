// EP25 ACT IV — "Rồi một ngày, có người dừng lại" (Engine v2.6 — 100% NEW SETS)
// WorkshopBokehMacroSet, OpenMicCafeSmallCrowdSet (crowd), DawnCommuterTramStreetSet (crowd),
// ThousandWindowsRooftopSet (crane finale — hundreds of lit windows with tiny workers).
import React, { useMemo } from "react";
import * as THREE from "three";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look } from "../engine/Stage";
import { GOUACHE, chiaroscuroWallLook, nostalgicDuskLook, melancholyAlleyLook, lonelyNightRoomLook } from "../engine/ling/moods";
import { UrbanApartmentFacade, OverheadWires, PainterlyTree, ProceduralNPC, DrinkMugProp } from "../engine/ling/decor3d";

export const workshopLook: Look = { ...chiaroscuroWallLook, sun: { pos: [-3, 5, 4], color: "#FFD49A", intensity: 1.3, shadow: 12 }, ambient: 0.13, exposure: 0.96, aperture: 0.46, bloom: 0.54 };
export const openMicLook: Look = { ...nostalgicDuskLook, fog: "#2A2226", ambient: 0.13, exposure: 0.95, bloom: 0.56, aperture: 0.32 };
export const dawnTramLook: Look = {
  ...melancholyAlleyLook,
  fog: "#B8A88E",
  sun: { pos: [0, 4, -16], color: "#FFDCA4", intensity: 1.9, shadow: 22 },
  exposure: 0.95,
  aperture: 0.26,
};
export const windowsCraneLook: Look = { ...lonelyNightRoomLook, fog: "#1A2234", fogNear: 14, fogFar: 60, exposure: 0.95, bloom: 0.6, aperture: 0.14 };

/** Woodworking workshop: pegboard of tools, half-carved figure on bench, warm lamp bokeh behind macro */
export const WorkshopBokehMacroSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    <Box size={[10, 0.2, 8]} pos={[0, -0.1, -1]} color="#4A3A2E" />
    <Box size={[10, 5, 0.2]} pos={[0, 2.4, -3]} color="#6A5444" />
    {/* Pegboard with hanging tools */}
    <Box size={[4.4, 2.2, 0.06]} pos={[0, 2.2, -2.88]} color="#8A7458" />
    {Array.from({ length: 12 }).map((_, i) => (
      <Box key={i} size={[0.06, 0.4 + (i % 3) * 0.15, 0.04]} pos={[-1.9 + i * 0.35, 2.2 + (i % 2) * 0.3, -2.82]} rot={[0, 0, (i % 3 - 1) * 0.3]} color={i % 2 ? "#3A3A3E" : "#6A4E36"} />
    ))}
    {/* Warm lamp bokeh */}
    {[[-1.6, 2.4], [1.4, 2.0], [0.2, 3.0], [-0.6, 1.6], [2.1, 2.9]].map(([x, y], i) => (
      <mesh key={i} position={[x, y + Math.sin(time * 0.7 + i) * 0.05, -2.6]} layers={LAYER_FX}>
        <circleGeometry args={[0.2 + (i % 2) * 0.1, 18]} />
        <meshBasicMaterial color="#FFDCA0" transparent opacity={0.32} depthWrite={false} toneMapped={false} />
      </mesh>
    ))}
    {/* Workbench with wood shavings */}
    <Box size={[3.4, 0.1, 1.0]} pos={[0, 0.85, -1.9]} color="#7A5C40" />
    {Array.from({ length: 10 }).map((_, i) => (
      <mesh key={i} position={[-1 + i * 0.22, 0.92, -1.8 + (i % 2) * 0.15]} rotation={[0, i, 0]}>
        <torusGeometry args={[0.04, 0.01, 4, 8, Math.PI]} />
        <meshStandardMaterial color="#D8B888" />
      </mesh>
    ))}
  </group>
);

/** Small café open-mic night: low stage stool + guitar, string lights, a handful of listeners turning to watch */
export const OpenMicCafeSmallCrowdSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    <Box size={[12, 0.2, 10]} pos={[0, -0.1, -1]} color="#3E302A" />
    <Box size={[12, 5, 0.2]} pos={[0, 2.4, -4]} color="#5A4438" />
    <Box size={[0.2, 5, 10]} pos={[-5, 2.4, -1]} color="#4E3C32" />
    {/* Exposed brick texture strips */}
    {Array.from({ length: 10 }).map((_, i) => (
      <mesh key={i} position={[0, 0.6 + i * 0.42, -3.88]} layers={LAYER_FX}>
        <planeGeometry args={[12, 0.03]} />
        <meshBasicMaterial color="#3A2C24" transparent opacity={0.5} />
      </mesh>
    ))}
    {/* Low wooden stage platform (top=0.25) + stool (seat top=0.69 -> hero at pos[1]=0.35!) + mic stand */}
    <Box size={[3.4, 0.25, 2]} pos={[0, 0.125, -3]} color="#5C4432" />
    <Cyl r={0.2} r2={0.2} h={0.05} pos={[0, 0.67, -3.02]} color="#3A2A20" />
    <Cyl r={0.025} r2={0.03} h={0.42} pos={[0, 0.46, -3.02]} color="#2A2A2C" />
    <Cyl r={0.015} r2={0.015} h={1.4} pos={[0.6, 0.95, -2.7]} color="#1E1E20" />
    {/* Warm string lights */}
    {Array.from({ length: 16 }).map((_, i) => (
      <mesh key={i} position={[-4 + i * 0.55, 3.3 - Math.sin(i * 0.4) * 0.25, -3.6]} layers={LAYER_FX}>
        <sphereGeometry args={[0.06, 8, 6]} />
        <meshBasicMaterial color="#FFDCA0" toneMapped={false} />
      </mesh>
    ))}
    <pointLight position={[0, 3, -2.2]} color="#FFCF8E" intensity={3.6} distance={8} decay={1.6} />
    {/* Café tables with mugs */}
    {[[-2.4, 0.2], [2.4, 0.4], [-0.6, 1.4], [1.3, 1.8]].map(([x, z], i) => (
      <group key={i} position={[x, 0, z]}>
        <Cyl r={0.35} r2={0.35} h={0.05} pos={[0, 0.72, 0]} color="#6A4E3A" />
        <Cyl r={0.04} r2={0.04} h={0.72} pos={[0, 0.36, 0]} color="#2A2624" />
        <DrinkMugProp pos={[0.1, 0.75, 0]} seed={2801 + i} steam time={time} />
      </group>
    ))}
    {/* A handful of listeners (seated on wooden café stools, facing stage) */}
    {[[-2.8, 0.7], [-2.0, 0.6], [2.0, 0.9], [2.8, 0.8], [-0.9, 1.9], [1.0, 2.3]].map(([x, z], i) => (
      <group key={i}>
        <Cyl r={0.18} r2={0.18} h={0.05} pos={[x, 0.44, z]} color="#4B3729" />
        <Cyl r={0.035} r2={0.04} h={0.42} pos={[x, 0.21, z]} color="#2A221C" />
        <ProceduralNPC pos={[x, 0.10, z]} rotY={Math.PI + Math.atan2(x, z + 3) * 0.6} seed={2810 + i} mode="sit" isBlank={i % 3 === 2} time={time + i * 0.5} />
      </group>
    ))}
  </group>
);

/** Dawn tram street: tracks, overhead catenary, a tram gliding past, morning commuters flowing both ways */
export const DawnCommuterTramStreetSet: React.FC<{ time: number }> = ({ time }) => {
  const crowd = useMemo(
    () =>
      Array.from({ length: 18 }).map((_, i) => ({
        x: i % 2 ? -3.4 - (i % 3) * 0.4 : 3.4 + (i % 3) * 0.4,
        z0: -14 + i * 0.9,
        dir: i % 3 === 0 ? -1 : 1,
        sp: 0.5 + (i % 4) * 0.08,
        blank: i % 3 !== 1,
      })),
    [],
  );
  const tramZ = -18 + ((time * 2.2) % 30);
  return (
    <group>
      <Box size={[16, 0.2, 40]} pos={[0, -0.1, -8]} color="#5A564E" />
      {/* Tram rails */}
      {[-0.7, 0.7].map((x, i) => (
        <mesh key={i} position={[x, 0.015, -8]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
          <planeGeometry args={[0.08, 40]} />
          <meshBasicMaterial color="#9A948A" />
        </mesh>
      ))}
      {/* Sidewalks */}
      <Box size={[3, 0.14, 40]} pos={[-4, 0.05, -8]} color="#7A746A" />
      <Box size={[3, 0.14, 40]} pos={[4, 0.05, -8]} color="#7A746A" />
      <UrbanApartmentFacade pos={[-6, 3.6, -8]} rotY={Math.PI / 2} width={34} height={7.4} seed={2821} floors={3} cols={10} />
      <UrbanApartmentFacade pos={[6, 3.6, -8]} rotY={-Math.PI / 2} width={34} height={7.4} seed={2822} floors={3} cols={10} />
      <OverheadWires y={4.6} spanX={11} zPositions={[-2, -6, -10, -14, -18]} sag={0.25} />
      {/* Gliding tram */}
      <group position={[0, 0, tramZ]}>
        <Box size={[2.2, 2.4, 6]} pos={[0, 1.4, 0]} color="#8B4E44" />
        <Box size={[2.25, 0.8, 5.6]} pos={[0, 1.9, 0]} color="#2A3240" />
        <Box size={[0.06, 1.0, 0.06]} pos={[0, 3.1, 0]} rot={[0.4, 0, 0]} color="#1E1E20" />
      </group>
      <PainterlyTree pos={[-4.5, 0, -6]} seed={2823} mood="sunny" scale={1.0} time={time} />
      <PainterlyTree pos={[4.5, 0, -12]} seed={2824} mood="dusk" scale={1.05} time={time} />
      {/* Dawn sun glow at street end */}
      <mesh position={[0, 3, -28]} layers={LAYER_FX}>
        <planeGeometry args={[16, 10]} />
        <meshBasicMaterial color="#F2D2A0" toneMapped={false} />
      </mesh>
      {crowd.map((c, i) => {
        const z = ((((c.z0 + time * c.sp * c.dir) % 18) + 18) % 18) - 14;
        return <ProceduralNPC key={i} pos={[c.x, 0.12, z]} rotY={c.dir > 0 ? 0 : Math.PI} seed={2830 + i} mode="walk" isBlank={c.blank} time={time + i * 0.27} />;
      })}
    </group>
  );
};

/** Rooftop at blue hour facing a sweeping wall of apartment blocks with HUNDREDS of lit windows — each one a tiny figure at a desk */
export const ThousandWindowsRooftopSet: React.FC<{ time: number }> = ({ time }) => {
  const blocks = useMemo(
    () =>
      Array.from({ length: 7 }).map((_, b) => ({
        x: -15 + b * 5,
        z: -16 - (b % 2) * 3,
        floors: 8 + (b % 3) * 3,
        cols: 6,
      })),
    [],
  );
  return (
    <group>
      {/* Rooftop deck with parapet, raised wooden lookout bench platform (for hero at [0.3, 0.45, -3.22]!), water tank, AC units */}
      <Box size={[12, 0.25, 8]} pos={[0, -0.12, 0]} color="#3E4248" />
      <Box size={[12, 0.9, 0.25]} pos={[0, 0.45, -3.9]} color="#4A4E56" />
      <Box size={[2.4, 0.35, 1.35]} pos={[0.3, 0.175, -3.18]} color="#4B3B2F" />
      <Box size={[1.35, 0.06, 0.42]} pos={[0.3, 0.78, -3.20]} color="#644A36" />
      {[[-0.26, -3.36], [0.86, -3.36], [-0.26, -3.04], [0.86, -3.04]].map(([lx, lz], i) => (
        <Box key={i} size={[0.06, 0.41, 0.06]} pos={[lx, 0.555, lz]} color="#3B2B20" />
      ))}
      <Cyl r={0.6} r2={0.6} h={1.6} pos={[-4, 0.8, -2]} color="#525A64" />
      {[2.8, 3.8].map((x, i) => (
        <Box key={i} size={[0.8, 0.6, 0.6]} pos={[x, 0.3, -2.6]} color="#5A6068" />
      ))}
      {/* Wall of lit-window apartment blocks across the valley */}
      {blocks.map((bl, b) => (
        <group key={b} position={[bl.x, 0, bl.z]}>
          <Box size={[4.4, bl.floors * 1.0, 2]} pos={[0, bl.floors * 0.5 - 4, 0]} color="#1E2432" shadow={false} />
          {Array.from({ length: bl.floors * bl.cols }).map((_, w) => {
            const col = w % bl.cols;
            const fl = Math.floor(w / bl.cols);
            const lit = Math.sin(w * 12.9898 + b * 78.233) * 43758.5453 % 1;
            const isLit = Math.abs(lit) > 0.35;
            return (
              <group key={w} position={[-1.8 + col * 0.72, fl * 1.0 - 3.6, 1.02]}>
                <mesh layers={LAYER_FX}>
                  <planeGeometry args={[0.46, 0.56]} />
                  <meshBasicMaterial color={isLit ? (w % 5 === 0 ? "#B8CCE6" : "#F2C47E") : "#262E3E"} toneMapped={false} />
                </mesh>
                {isLit && w % 2 === 0 ? (
                  <mesh position={[0.05, -0.12, 0.01]} layers={LAYER_FX}>
                    <circleGeometry args={[0.07, 10]} />
                    <meshBasicMaterial color="#1A1A1E" />
                  </mesh>
                ) : null}
              </group>
            );
          })}
        </group>
      ))}
      {/* Blue-hour sky */}
      <mesh position={[0, 6, -30]} layers={LAYER_FX}>
        <planeGeometry args={[80, 26]} />
        <meshBasicMaterial color="#34466A" />
      </mesh>
      {Array.from({ length: 20 }).map((_, i) => (
        <mesh key={i} position={[-20 + i * 2.1, 9 + Math.sin(i * 3) * 2, -29]} layers={LAYER_FX}>
          <circleGeometry args={[0.04, 6]} />
          <meshBasicMaterial color="#E8E4D8" transparent opacity={0.4 + Math.sin(time + i) * 0.2} />
        </mesh>
      ))}
    </group>
  );
};

export const _ep25Palette = GOUACHE;
export const _ep25Three = THREE;
