// EP25 ACT I — "Sự im lặng đáng sợ hơn thất bại" (Engine v2.6 — 100% NEW SETS, NO indoor potted plants)
// NightMarketStallSet (crowd), ZeroViewsDeskSet, StationConcourseCrowdSet (crowd),
// EmptyTheaterRehearsalSet, MarathonCrowdRoadSet (crowd).
import React, { useEffect, useMemo } from "react";
import * as THREE from "three";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look } from "../engine/Stage";
import {
  GOUACHE,
  nostalgicDuskLook,
  lonelyNightRoomLook,
  mutedOfficeLook,
  chiaroscuroWallLook,
  melancholyAlleyLook,
} from "../engine/ling/moods";
import {
  RoomTrim,
  StuffedBookshelf,
  DrinkMugProp,
  UrbanApartmentFacade,
  OverheadWires,
  PainterlyTree,
  ProceduralNPC,
} from "../engine/ling/decor3d";

export const nightMarketLook: Look = {
  ...nostalgicDuskLook,
  fog: "#2C2630",
  fogNear: 7,
  fogFar: 30,
  sun: { pos: [-3, 6, 4], color: "#F6C88C", intensity: 1.35, shadow: 18 },
  hemi: { sky: "#7C6E84", ground: "#2E2A2E", intensity: 0.5 },
  ambient: 0.13,
  exposure: 0.95,
  bloom: 0.56,
  aperture: 0.3,
};
export const zeroViewsLook: Look = { ...lonelyNightRoomLook, exposure: 0.95, aperture: 0.3, bloom: 0.46 };
export const concourseLook: Look = {
  ...mutedOfficeLook,
  fog: "#5E646E",
  sun: { pos: [4, 9, 2], color: "#E8DCC8", intensity: 1.4, shadow: 24 },
  hemi: { sky: "#9AA2AE", ground: "#3E4248", intensity: 0.56 },
  exposure: 0.93,
  aperture: 0.26,
  bloom: 0.42,
};
export const theaterLook: Look = { ...chiaroscuroWallLook, exposure: 0.96, aperture: 0.26, bloom: 0.5 };
export const marathonLook: Look = { ...melancholyAlleyLook, exposure: 0.96, aperture: 0.24, vignette: 0.5 };

/** Night market lane: rows of glowing stalls, string bulbs, a dense flowing crowd — and hero's tiny empty stall */
export const NightMarketStallSet: React.FC<{ time: number }> = ({ time }) => {
  const crowd = useMemo(
    () =>
      Array.from({ length: 16 }).map((_, i) => ({
        x: -2.6 + (i % 4) * 1.35 + ((i * 37) % 10) * 0.05,
        z0: -9 + Math.floor(i / 4) * 2.3,
        dir: i % 2 === 0 ? 1 : -1,
        speed: 0.55 + (i % 3) * 0.12,
        blank: i % 3 !== 0,
      })),
    [],
  );
  return (
    <group>
      <Box size={[12, 0.2, 26]} pos={[0, -0.1, -6]} color="#3C3836" />
      <UrbanApartmentFacade pos={[-5.6, 3.6, -6]} rotY={Math.PI / 2} width={22} height={7.4} seed={2501} isNight floors={3} cols={7} />
      <UrbanApartmentFacade pos={[5.6, 3.6, -6]} rotY={-Math.PI / 2} width={22} height={7.4} seed={2502} isNight floors={3} cols={7} />
      {/* Glowing neighbour stalls (awning + lit counter + goods) on both sides */}
      {[-14, -10, -6, -2].map((z, i) =>
        [-3.9, 3.9].map((x, k) => (
          <group key={`${i}-${k}`} position={[x, 0, z]}>
            <Box size={[1.5, 0.9, 1.1]} pos={[0, 0.45, 0]} color="#4A3A30" />
            <Box size={[1.7, 0.06, 1.4]} pos={[0, 2.15, 0]} rot={[0, 0, k === 0 ? -0.16 : 0.16]} color={[GOUACHE.fadedBrick, GOUACHE.slateBlue, GOUACHE.mutedOchre, GOUACHE.dustySage][(i + k) % 4]} />
            <mesh position={[0, 1.25, 0.56 * (k === 0 ? 1 : 1)]} layers={LAYER_FX}>
              <planeGeometry args={[1.3, 0.55]} />
              <meshBasicMaterial color="#F2C484" toneMapped={false} />
            </mesh>
            {[-0.45, 0, 0.45].map((gx, g) => (
              <Box key={g} size={[0.28, 0.2, 0.28]} pos={[gx, 0.98, 0.1]} color={[GOUACHE.agedCream, GOUACHE.fadedBrick, GOUACHE.mutedOchre][g]} />
            ))}
          </group>
        )),
      )}
      {/* Zig-zag string bulbs over the lane */}
      {Array.from({ length: 22 }).map((_, i) => (
        <mesh key={i} position={[(i % 2 === 0 ? -1 : 1) * (1.4 + (i % 5) * 0.4), 3.3 - Math.sin(i) * 0.15, 1 - i * 0.75]} layers={LAYER_FX}>
          <sphereGeometry args={[0.06, 8, 6]} />
          <meshBasicMaterial color="#FFDDA0" toneMapped={false} />
        </mesh>
      ))}
      <OverheadWires y={3.45} spanX={8} zPositions={[0, -4, -8, -12]} sag={0.35} />
      {/* Hero's small, unlit folding table stall in foreground right — hand-made goods nobody stops for */}
      <group position={[2.35, 0, 1.0]}>
        <Box size={[1.25, 0.06, 0.72]} pos={[0, 0.74, 0]} color="#6A5242" />
        {[[-0.55, -0.3], [0.55, -0.3], [-0.55, 0.3], [0.55, 0.3]].map(([lx, lz], i) => (
          <Cyl key={i} r={0.02} r2={0.02} h={0.74} pos={[lx, 0.37, lz]} color="#2A2826" />
        ))}
        {[-0.38, -0.08, 0.24, 0.48].map((x, i) => (
          <Box key={i} size={[0.22, 0.28 + (i % 2) * 0.08, 0.04]} pos={[x, 0.92, -0.18]} rot={[-0.25, 0, 0]} color={[GOUACHE.agedCream, GOUACHE.dustySage, GOUACHE.warmPlaster, GOUACHE.slateBlue][i]} />
        ))}
        <Box size={[0.42, 0.18, 0.02]} pos={[0, 0.84, 0.37]} color="#D8CCB4" />
      </group>
      {/* Dense flowing crowd walking up and down the lane */}
      {crowd.map((c, i) => {
        const z = c.z0 + ((((time * c.speed + i * 0.7) % 6) * c.dir + 6) % 6) - 1.5;
        return <ProceduralNPC key={i} pos={[c.x, 0, z]} rotY={c.dir > 0 ? 0 : Math.PI} seed={2510 + i} mode="walk" isBlank={c.blank} time={time + i * 0.3} />;
      })}
    </group>
  );
};

/** Dim attic desk: monitor showing a published post with "0 lượt thích · 0 bình luận", 3 empty coffee cups */
export const ZeroViewsDeskSet: React.FC<{ time: number }> = ({ time }) => {
  const tex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 640;
    c.height = 400;
    const ctx = c.getContext("2d");
    if (ctx) {
      ctx.fillStyle = "#1A212E";
      ctx.fillRect(0, 0, 640, 400);
      ctx.fillStyle = "#C9B79A";
      ctx.fillRect(40, 34, 300, 220);
      ctx.strokeStyle = "#2A2420";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(60, 230);
      ctx.quadraticCurveTo(150, 90, 230, 170);
      ctx.quadraticCurveTo(280, 120, 320, 200);
      ctx.stroke();
      ctx.fillStyle = "#E6E0D4";
      ctx.font = "bold 26px 'Helvetica Neue', Arial, sans-serif";
      ctx.fillText("Bản vẽ #47 — 3 đêm", 368, 70);
      ctx.font = "20px 'Helvetica Neue', Arial, sans-serif";
      ctx.fillStyle = "#9AA6B8";
      ctx.fillText("Đã đăng 1 giờ trước", 368, 108);
      ctx.fillStyle = "#E6E0D4";
      ctx.font = "bold 44px 'Helvetica Neue', Arial, sans-serif";
      ctx.fillText("♡ 0", 368, 200);
      ctx.fillText("💬 0", 368, 260);
      ctx.fillStyle = "#6E7A8C";
      ctx.font = "18px 'Helvetica Neue', Arial, sans-serif";
      ctx.fillText("Chưa có bình luận nào.", 40, 320);
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.needsUpdate = true;
    return t;
  }, []);
  useEffect(() => () => tex.dispose(), [tex]);
  return (
    <group>
      <Box size={[9, 0.2, 8]} pos={[0, -0.1, 0]} color="#3A322C" />
      <Box size={[9, 4.6, 0.2]} pos={[0, 2.2, -2.2]} color="#454C5A" />
      {/* Sloped attic ceiling beam */}
      <Box size={[9, 0.18, 3.2]} pos={[0, 3.9, -0.9]} rot={[0.5, 0, 0]} color="#3A3430" />
      <Box size={[0.2, 4.6, 8]} pos={[-3.4, 2.2, 0]} color="#3E4552" />
      <RoomTrim w={8.8} d={7.8} h={4.2} backZ={-2.2} leftX={-3.4} color="#2A2622" />
      <StuffedBookshelf pos={[-2.4, 0, -1.85]} />
      {/* Corkboard of rejected sketches on wall */}
      {Array.from({ length: 9 }).map((_, i) => (
        <mesh key={i} position={[1.2 + (i % 3) * 0.55, 2.2 + Math.floor(i / 3) * 0.46, -2.08]} rotation={[0, 0, (i - 4) * 0.05]} layers={LAYER_FX}>
          <planeGeometry args={[0.42, 0.34]} />
          <meshBasicMaterial color={i % 2 ? "#CFC4AE" : "#B8AC96"} />
        </mesh>
      ))}
      {/* Desk (compact d=0.68 at z=-0.78 -> minZ=-1.12) + 4-legged chair behind left side (hero at [-0.48, 0.10, -1.26] = 14cm clear!) + monitor on right */}
      <Box size={[2.15, 0.07, 0.68]} pos={[0.10, 0.74, -0.78]} color="#5A4434" />
      {[[-0.88, -1.06], [1.08, -1.06], [-0.88, -0.50], [1.08, -0.50]].map(([lx, lz], i) => (
        <Box key={i} size={[0.07, 0.74, 0.07]} pos={[lx, 0.37, lz]} color="#3A2B20" />
      ))}
      <Box size={[0.48, 0.06, 0.44]} pos={[-0.48, 0.44, -1.28]} color="#4B382A" />
      {[[-0.67, -1.45], [-0.29, -1.45], [-0.67, -1.11], [-0.29, -1.11]].map(([cx, cz], i) => (
        <Box key={i} size={[0.05, 0.42, 0.05]} pos={[cx, 0.21, cz]} color="#35271D" />
      ))}
      <group position={[0.46, 1.24, -0.88]} rotation={[0, -0.18, 0]}>
        <Box size={[1.16, 0.74, 0.06]} pos={[0, 0, 0]} color="#1C2028" />
        <Box size={[0.10, 0.20, 0.08]} pos={[0, -0.43, -0.02]} color="#252A34" />
        <Box size={[0.34, 0.03, 0.22]} pos={[0, -0.45, 0]} color="#252A34" />
        <mesh position={[0, 0, 0.036]} layers={LAYER_FX}>
          <planeGeometry args={[1.06, 0.66]} />
          <meshBasicMaterial map={tex} toneMapped={false} />
        </mesh>
      </group>
      <Box size={[0.52, 0.02, 0.34]} pos={[-0.42, 0.785, -0.68]} color="#2A2E36" />
      <DrinkMugProp pos={[0.98, 0.78, -0.58]} seed={2521} time={time} />
      <DrinkMugProp pos={[1.06, 0.78, -0.86]} seed={2522} time={time} />
      <DrinkMugProp pos={[-0.82, 0.78, -0.88]} seed={2523} time={time} />
      {/* Hanging coat & box on floor to fill corner (no plants!) */}
      <Box size={[0.7, 0.5, 0.5]} pos={[2.6, 0.25, -1.6]} color="#7A6248" />
      <Box size={[0.6, 0.4, 0.45]} pos={[2.55, 0.7, -1.6]} rot={[0, 0.2, 0]} color="#6A5440" />
      <pointLight position={[0.1, 1.5, -0.3]} color="#8FB0D8" intensity={1.2} distance={3.6} decay={2} />
    </group>
  );
};

/** Grand train station concourse: split-flap board, arched windows, ~22 commuters criss-crossing */
export const StationConcourseCrowdSet: React.FC<{ time: number }> = ({ time }) => {
  const board = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 1024;
    c.height = 320;
    const ctx = c.getContext("2d");
    if (ctx) {
      ctx.fillStyle = "#14161A";
      ctx.fillRect(0, 0, 1024, 320);
      ctx.font = "bold 34px monospace";
      const rows = [["06:42", "HÀ NỘI", "ĐÚNG GIỜ"], ["06:55", "HẢI PHÒNG", "TRỄ 10'"], ["07:10", "ĐÀ NẴNG", "ĐÚNG GIỜ"], ["07:25", "HUẾ", "ĐANG LÊN"]];
      rows.forEach((r, i) => {
        ctx.fillStyle = "#E8C870";
        ctx.fillText(r[0], 40, 70 + i * 66);
        ctx.fillStyle = "#E6E2D8";
        ctx.fillText(r[1], 260, 70 + i * 66);
        ctx.fillStyle = i === 1 ? "#E07060" : "#8EC0A0";
        ctx.fillText(r[2], 720, 70 + i * 66);
      });
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.needsUpdate = true;
    return t;
  }, []);
  useEffect(() => () => board.dispose(), [board]);
  const crowd = useMemo(
    () =>
      Array.from({ length: 22 }).map((_, i) => ({
        lane: -6 + (i % 11) * 1.1,
        z: -5.5 + Math.floor(i / 11) * 3.2 + (i % 3) * 0.4,
        dir: i % 2 ? 1 : -1,
        sp: 0.5 + (i % 4) * 0.1,
        blank: i % 4 !== 0,
      })),
    [],
  );
  return (
    <group>
      <Box size={[20, 0.2, 18]} pos={[0, -0.1, -4]} color="#6E685E" />
      {/* Polished floor tile seams */}
      {Array.from({ length: 9 }).map((_, i) => (
        <mesh key={i} position={[-8 + i * 2, 0.012, -4]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
          <planeGeometry args={[0.03, 18]} />
          <meshBasicMaterial color="#4E4A44" transparent opacity={0.5} />
        </mesh>
      ))}
      <Box size={[20, 8, 0.3]} pos={[0, 4, -10]} color="#8A7E6C" />
      {/* Tall arched windows */}
      {[-6, -2, 2, 6].map((x, i) => (
        <group key={i}>
          <mesh position={[x, 4.4, -9.82]} layers={LAYER_FX}>
            <planeGeometry args={[2.2, 4.6]} />
            <meshBasicMaterial color="#D6CBB2" toneMapped={false} />
          </mesh>
          <Box size={[0.08, 4.6, 0.1]} pos={[x, 4.4, -9.78]} color="#3E3832" />
          <Box size={[2.2, 0.08, 0.1]} pos={[x, 4.4, -9.78]} color="#3E3832" />
        </group>
      ))}
      {/* Split-flap departure board hanging above */}
      <Box size={[5.6, 1.9, 0.3]} pos={[0, 5.4, -6]} color="#22252A" />
      <mesh position={[0, 5.4, -5.84]} layers={LAYER_FX}>
        <planeGeometry args={[5.3, 1.65]} />
        <meshBasicMaterial map={board} toneMapped={false} />
      </mesh>
      <Cyl r={0.02} r2={0.02} h={2} pos={[-2.4, 7.3, -6]} color="#1E1E20" />
      <Cyl r={0.02} r2={0.02} h={2} pos={[2.4, 7.3, -6]} color="#1E1E20" />
      {/* Station clock */}
      <Cyl r={0.5} r2={0.5} h={0.1} pos={[-6.5, 6.6, -9.7]} rot={[Math.PI / 2, 0, 0]} color="#E6DFD0" />
      {/* Benches */}
      {[-5, 5].map((x, i) => (
        <Box key={i} size={[2.2, 0.45, 0.5]} pos={[x, 0.23, -7.6]} color="#4E3C30" />
      ))}
      {crowd.map((c, i) => {
        const x = ((((c.lane + time * c.sp * c.dir) % 14) + 21) % 14) - 7;
        return <ProceduralNPC key={i} pos={[x, 0, c.z]} rotY={c.dir > 0 ? Math.PI / 2 : -Math.PI / 2} seed={2530 + i} mode="walk" isBlank={c.blank} time={time + i * 0.21} />;
      })}
    </group>
  );
};

/** Empty theatre: single spotlight on stage, 60 empty red seats, ghost light on stand */
export const EmptyTheaterRehearsalSet: React.FC<{ time: number }> = () => (
  <group>
    <Box size={[14, 0.2, 16]} pos={[0, -0.1, 0]} color="#2A2220" />
    {/* Stage platform */}
    <Box size={[9, 0.7, 4]} pos={[0, 0.35, -4.5]} color="#4A3628" />
    <Box size={[12, 7, 0.2]} pos={[0, 3.5, -6.6]} color="#1E1A1C" />
    {/* Heavy red velvet curtains */}
    {[-4.4, 4.4].map((x, i) => (
      <Box key={i} size={[2.2, 6.4, 0.4]} pos={[x, 3.5, -6.0]} color="#6E2A28" />
    ))}
    <Box size={[11, 1.0, 0.4]} pos={[0, 6.4, -6.0]} color="#5E2422" />
    {/* Ghost light (single bare bulb on stand) */}
    <Cyl r={0.025} r2={0.025} h={1.6} pos={[2.2, 1.5, -4.2]} color="#1E1E20" />
    <mesh position={[2.2, 2.35, -4.2]} layers={LAYER_FX}>
      <sphereGeometry args={[0.1, 10, 8]} />
      <meshBasicMaterial color="#FFE6B0" toneMapped={false} />
    </mesh>
    {/* Spotlight cone onto centre stage */}
    <mesh position={[0, 3.6, -4.4]} layers={LAYER_FX}>
      <coneGeometry args={[1.25, 5.2, 20, 1, true]} />
      <meshBasicMaterial color="#FFE2A8" transparent opacity={0.08} side={THREE.DoubleSide} depthWrite={false} />
    </mesh>
    <mesh position={[0, 0.72, -4.4]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
      <circleGeometry args={[1.2, 24]} />
      <meshBasicMaterial color="#F6D8A0" transparent opacity={0.3} depthWrite={false} />
    </mesh>
    <pointLight position={[0, 3.8, -3.6]} color="#FFD898" intensity={3.6} distance={7} decay={1.7} />
    {/* Rows of empty seats rising toward camera */}
    {Array.from({ length: 5 }).map((_, r) =>
      Array.from({ length: 12 }).map((_, s) => (
        <group key={`${r}-${s}`} position={[-5.5 + s * 1.0, r * 0.25, -0.6 + r * 1.1]}>
          <Box size={[0.75, 0.12, 0.6]} pos={[0, 0.45, 0]} color="#5E2624" />
          <Box size={[0.75, 0.6, 0.1]} pos={[0, 0.78, 0.28]} color="#6A2C2A" />
        </group>
      )),
    )}
  </group>
);

/** City marathon road: finish arch, barricades lined with cheering crowd; runners ahead, hero far behind */
export const MarathonCrowdRoadSet: React.FC<{ time: number }> = ({ time }) => {
  const spectators = useMemo(
    () =>
      Array.from({ length: 24 }).map((_, i) => ({
        x: i % 2 === 0 ? -3.5 - (i % 4) * 0.25 : 3.5 + (i % 4) * 0.25,
        z: -14 + Math.floor(i / 2) * 1.3,
        blank: i % 3 !== 0,
      })),
    [],
  );
  return (
    <group>
      <Box size={[30, 0.2, 40]} pos={[0, -0.1, -8]} color="#4E4C48" />
      <Box size={[5.4, 0.02, 40]} pos={[0, 0.01, -8]} color="#5A5650" />
      {/* Barricades */}
      {[-2.9, 2.9].map((x, i) =>
        Array.from({ length: 14 }).map((_, k) => <Box key={`${i}-${k}`} size={[0.06, 0.9, 1.1]} pos={[x, 0.45, -16 + k * 1.3]} color="#A8A196" />),
      )}
      {/* Finish arch far ahead */}
      <group position={[0, 0, -16]}>
        <Box size={[0.35, 4.2, 0.35]} pos={[-2.8, 2.1, 0]} color="#8B4E44" />
        <Box size={[0.35, 4.2, 0.35]} pos={[2.8, 2.1, 0]} color="#8B4E44" />
        <Box size={[6, 0.8, 0.35]} pos={[0, 4.0, 0]} color="#8B4E44" />
        <mesh position={[0, 4.0, 0.2]} layers={LAYER_FX}>
          <planeGeometry args={[5.4, 0.6]} />
          <meshBasicMaterial color="#E6D8B8" />
        </mesh>
      </group>
      <UrbanApartmentFacade pos={[-7, 3.6, -8]} rotY={Math.PI / 2} width={30} height={7.4} seed={2551} floors={3} cols={9} />
      <UrbanApartmentFacade pos={[7, 3.6, -8]} rotY={-Math.PI / 2} width={30} height={7.4} seed={2552} floors={3} cols={9} />
      <PainterlyTree pos={[-5, 0, -4]} seed={2553} mood="dusk" scale={1.1} time={time} />
      <PainterlyTree pos={[5, 0, -9]} seed={2554} mood="autumn" scale={1.05} time={time} />
      {/* Cheering spectators along barricades */}
      {spectators.map((s, i) => (
        <ProceduralNPC key={i} pos={[s.x, 0, s.z]} rotY={s.x < 0 ? Math.PI / 2 : -Math.PI / 2} seed={2560 + i} mode="stand" isBlank={s.blank} time={time + i * 0.4} />
      ))}
      {/* Lead runners crossing the line far ahead */}
      {[-0.8, 0.4, 1.1].map((x, i) => (
        <ProceduralNPC key={`r${i}`} pos={[x, 0, -14.5 + ((time * 0.6 + i) % 1.5)]} rotY={Math.PI} seed={2590 + i} mode="walk" time={time * 1.6 + i} />
      ))}
    </group>
  );
};
