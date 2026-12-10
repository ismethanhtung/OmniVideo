// EP30 Act II — Auteur Flagship v2.11 (>= 600 Lines of Substantive 3D World-Building)
// Topic: "Hội chứng ‘tiếc công’ (Sunk Cost Fallacy & Escalation of Commitment)"
// Shots 07, 08, 10, 11 (Shots 09 & 12 are <PsychologyConceptPlate /> book-plates)
// Real-World Director Cinematography: High-angle courtyard well diagonal, garage tool-rack frame-within-a-frame,
// claustrophobic 1-point corridor of taped memory boxes, rain-streaked sidewalk noodle-stall parallax.
import React from "react";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look } from "../engine/Stage";
import {
  lonelyNightRoomLook,
  melancholyAlleyLook,
  nostalgicDuskLook,
  rainyDuskStreetLook,
} from "../engine/ling/moods";
import {
  OverheadWires,
  PainterlyTree,
  ProceduralNPC,
  RoomTrim,
  StreetLampProp,
  UrbanApartmentFacade,
} from "../engine/ling/decor3d";
import { OrganicStickman3D } from "../engine/ling/OrganicStickman3D";
import { FACES } from "../engine/ling/faceRig";
import { POSES } from "../engine/ling/poseRig";

export const dryCourtyardWellLook: Look = {
  ...nostalgicDuskLook,
  fog: "#4B4540",
  fogNear: 7,
  fogFar: 28,
  sun: { pos: [-3.4, 5.2, 2.6], color: "#E6B982", intensity: 1.24, shadow: 14 },
  hemi: { sky: "#9E8D7C", ground: "#38312B", intensity: 0.64 },
  exposure: 0.95,
  bloom: 0.48,
  aperture: 0.36,
};

export const rainyAutoGarageLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#252D3B",
  fogNear: 6.5,
  fogFar: 26,
  sun: { pos: [2.8, 4.8, 2.4], color: "#B8CCE4", intensity: 1.02, shadow: 13 },
  hemi: { sky: "#687A94", ground: "#282C34", intensity: 0.58 },
  exposure: 0.95,
  bloom: 0.52,
  aperture: 0.40,
};

export const memoryBoxCorridorLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#272220",
  fogNear: 5.0,
  fogFar: 20,
  sun: { pos: [0.0, 3.8, -4.5], color: "#F2C684", intensity: 1.32, shadow: 12 },
  hemi: { sky: "#827264", ground: "#2A231E", intensity: 0.56 },
  exposure: 0.95,
  bloom: 0.54,
  aperture: 0.42,
};

export const rainyNoodleStallLook: Look = {
  ...melancholyAlleyLook,
  fog: "#202838",
  fogNear: 6.2,
  fogFar: 25,
  sun: { pos: [-2.6, 5.0, 2.8], color: "#E8BE84", intensity: 1.15, shadow: 13 },
  hemi: { sky: "#65758E", ground: "#292726", intensity: 0.60 },
  exposure: 0.96,
  bloom: 0.54,
  aperture: 0.40,
};

/**
 * Shot 07 — Old Collective Apartment Courtyard & Bone-Dry Stone Well at Dusk:
 * Mossy brick pavers, weathered brick wall with galvanized water pipe & dripping brass tap,
 * circular stone-masonry well with wooden A-frame winch, iron crank & frayed rope over dry cracked sand,
 * 8 dented tin buckets scattered empty on the ground, swaying laundry line overhead, and apartment facade behind.
 */
export const DryBrickWellPouringBucketsCourtyardSet: React.FC<{ time: number }> = ({ time }) => {
  const laundrySway = Math.sin(time * 1.9) * 0.07;

  return (
    <group>
      {/* Worn mossy courtyard brick pavement + stone drainage channel */}
      <Box size={[13.6, 0.22, 9.2]} pos={[0, -0.11, -1.2]} color="#473E37" />
      {Array.from({ length: 12 }).map((_, rx) => (
        <Box
          key={`cy-seam-${rx}`}
          size={[0.025, 0.012, 8.8]}
          pos={[-5.2 + rx * 0.95, 0.004, -1.2]}
          color="#352E28"
          shadow={false}
        />
      ))}
      <Box size={[13.2, 0.03, 0.28]} pos={[0, 0.005, -2.85]} color="#2F3338" />

      {/* Aged collective apartment facade & courtyard brick boundary wall */}
      <UrbanApartmentFacade pos={[0, 3.8, -5.85]} width={12.8} floors={3} seed={3007} />
      <Box size={[12.8, 1.95, 0.24]} pos={[0, 0.97, -3.35]} color="#5A4A3F" />
      <Box size={[12.9, 0.09, 0.30]} pos={[0, 1.98, -3.35]} color="#483B32" />
      {[-4.2, -1.4, 1.4, 4.2].map((px, pIdx) => (
        <Box key={`wall-pier-${pIdx}`} size={[0.34, 2.08, 0.32]} pos={[px, 1.04, -3.35]} color="#4E4036" />
      ))}

      {/* Galvanized exterior water pipe + slow-dripping outdoor standpipe tap on left */}
      <group position={[-2.85, 0, -3.12]}>
        <Cyl r={0.026} h={1.85} pos={[0, 0.92, 0]} color="#6E7680" />
        <Cyl r={0.024} h={0.32} pos={[0, 0.86, 0.16]} rot={[Math.PI / 2, 0, 0]} color="#6E7680" />
        <Box size={[0.08, 0.04, 0.04]} pos={[0, 0.92, 0.28]} color="#9A8258" />
        <Box size={[0.62, 0.09, 0.52]} pos={[0, 0.045, 0.24]} color="#3A3F45" />
      </group>

      {/* Painterly dusk tree beside courtyard wall */}
      <PainterlyTree pos={[3.85, 0, -3.75]} scale={1.18} seed={3071} mood="autumn" time={time} />

      {/* CENTERPIECE: Bone-Dry Circular Brick & Stone Well + Wooden Winch Frame */}
      <group position={[0.35, 0, -0.78]}>
        {/* Stepped stone plinth & layered brick well ring */}
        <Cyl r={0.84} h={0.12} pos={[0, 0.06, 0]} color="#534C46" />
        <Cyl r={0.78} h={0.68} pos={[0, 0.40, 0]} color="#645144" />
        <Cyl r={0.83} h={0.09} pos={[0, 0.76, 0]} color="#76685C" />
        {/* Dark dry interior shaft + parched cracked clay/sand disc visible inside */}
        <Cyl r={0.64} h={0.06} pos={[0, 0.77, 0]} color="#1D1916" />
        <Cyl r={0.58} h={0.02} pos={[0, 0.79, 0]} color="#4A3E33" />
        <Box size={[0.68, 0.008, 0.02]} pos={[0, 0.802, 0.04]} rot={[0, 0.42, 0]} color="#241D18" shadow={false} />
        <Box size={[0.54, 0.008, 0.02]} pos={[0.05, 0.802, -0.06]} rot={[0, -0.68, 0]} color="#241D18" shadow={false} />

        {/* Wooden upright posts, pitched shingle hood, windlass drum & iron hand-crank */}
        {[-0.72, 0.72].map((wx, wIdx) => (
          <Box key={`well-post-${wIdx}`} size={[0.11, 1.56, 0.11]} pos={[wx, 1.48, 0]} color="#4D3A2B" />
        ))}
        <Box size={[1.76, 0.10, 0.78]} pos={[0, 2.28, -0.16]} rot={[0.34, 0, 0]} color="#433428" />
        <Box size={[1.76, 0.10, 0.78]} pos={[0, 2.28, 0.16]} rot={[-0.34, 0, 0]} color="#3C2E23" />
        <Cyl r={0.10} h={1.36} pos={[0, 1.82, 0]} rot={[0, 0, Math.PI / 2]} color="#6B523D" />
        {/* Coiled hemp rope + iron crank handle on right */}
        {[-0.22, -0.14, -0.06, 0.02, 0.10].map((rx, rIdx) => (
          <Cyl key={`rope-${rIdx}`} r={0.118} h={0.055} pos={[rx, 1.82, 0]} rot={[0, 0, Math.PI / 2]} color="#9C8768" />
        ))}
        <Cyl r={0.018} h={0.98} pos={[0.02, 1.32, 0.04]} color="#9C8768" />
        <Box size={[0.04, 0.34, 0.04]} pos={[0.82, 1.68, 0]} rot={[0.38, 0, 0]} color="#353B44" />
        <Cyl r={0.024} h={0.18} pos={[0.91, 1.54, 0.12]} rot={[0, 0, Math.PI / 2]} color="#4D3A2B" />
      </group>

      {/* 7 Empty Dented Tin & Enamel Buckets Scattered Around the Well (Visual proof of futile effort) */}
      {[
        { x: -1.42, z: -0.25, tilt: 0.0, rotY: 0.3, c: "#6E7884" },
        { x: -1.08, z: 0.36, tilt: 1.42, rotY: 0.85, c: "#7C8590" },
        { x: 1.48, z: -0.32, tilt: 0.0, rotY: -0.4, c: "#65707C" },
        { x: 1.82, z: 0.22, tilt: 1.46, rotY: -1.15, c: "#887A68" },
        { x: 1.24, z: 0.62, tilt: 0.0, rotY: 0.2, c: "#5D6773" },
        { x: -1.78, z: -1.12, tilt: 0.0, rotY: 0.5, c: "#737D88" },
        { x: 2.15, z: -1.05, tilt: 1.40, rotY: 0.4, c: "#6B7480" },
      ].map((b, bIdx) => (
        <group key={`bucket-${bIdx}`} position={[b.x, b.tilt > 0.5 ? 0.15 : 0.18, b.z]} rotation={[0, b.rotY, b.tilt]}>
          <Cyl r={0.155} h={0.34} pos={[0, 0, 0]} color={b.c} />
          <Cyl r={0.165} h={0.03} pos={[0, 0.16, 0]} color="#48505A" />
          <Cyl r={0.012} h={0.32} pos={[0, 0.22, 0.08]} rot={[0, 0, Math.PI / 2]} color="#3C424B" />
        </group>
      ))}

      {/* Overhead Courtyard Clothesline with Gently Swaying Tunics & Towels */}
      <Cyl r={0.01} h={8.6} pos={[0, 2.92, -1.95]} rot={[0, 0, Math.PI / 2]} color="#4B515B" />
      {[
        { x: -2.65, w: 0.54, h: 0.68, c: "#8C96A4" },
        { x: -1.85, w: 0.42, h: 0.52, c: "#B8AEA0" },
        { x: 2.05, w: 0.58, h: 0.72, c: "#6E7D8E" },
        { x: 2.88, w: 0.38, h: 0.48, c: "#A88E76" },
      ].map((cl, cIdx) => (
        <Box
          key={`cloth-${cIdx}`}
          size={[cl.w, cl.h, 0.03]}
          pos={[cl.x, 2.92 - cl.h / 2, -1.95 + laundrySway * (cIdx % 2 === 0 ? 1 : -0.8)]}
          rot={[laundrySway, 0, 0]}
          color={cl.c}
        />
      ))}

      {/* Warm low dusk lantern glow on courtyard brick wall */}
      <pointLight position={[-0.6, 2.35, -0.25]} color="#F2C488" intensity={1.48} distance={6.2} decay={2} />

      {/* FOREGROUND BRICK COURTYARD GATEWAY PIER on Far Left (Auteur Depth Frame) */}
      <group position={[-2.35, 0, 1.85]}>
        <Box size={[0.58, 3.6, 0.58]} pos={[0, 1.8, 0]} color="#352B25" />
        <Box size={[0.68, 0.14, 0.68]} pos={[0, 3.55, 0]} color="#2A221D" />
      </group>
    </group>
  );
};

/**
 * Shot 08 — Roadside Auto Repair Garage in Afternoon Rain:
 * Oil-stained concrete bay, open corrugated shutter looking onto rainy asphalt highway where working cars pass,
 * rusted old sedan on wheel chocks with propped-open hood & grey engine steam wisps, hanging trouble light,
 * red rolling tool chest, pegboard of wrenches, tire stack, clipboard wall of repair invoices, and foreground rack post.
 */
export const AutoRepairGarageBrokenOldCarRainSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const smokeRise = (time * 0.55) % 1;
  const passingCarX = -7.5 + ((time * 3.6 + u * 4.0) % 15.0);

  return (
    <group>
      {/* Garage concrete floor + dark wet asphalt highway behind open bay */}
      <Box size={[11.4, 0.18, 6.6]} pos={[0, -0.09, -0.4]} color="#3D4148" />
      <Box size={[16.0, 0.16, 4.8]} pos={[0, -0.10, -5.8]} color="#232832" />
      {/* Oil stain puddle under car engine */}
      <mesh position={[0.42, 0.008, -0.75]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.4, 0.85, 1]} layers={LAYER_FX}>
        <circleGeometry args={[0.58, 20]} />
        <meshBasicMaterial color="#181B20" transparent opacity={0.72} />
      </mesh>

      {/* Garage Left & Right Masonry Walls + Steel Roof Trusses + Half-Raised Roll Shutter */}
      <Box size={[0.24, 4.1, 6.6]} pos={[-4.35, 2.02, -0.4]} color="#4B4F58" />
      <Box size={[0.24, 4.1, 6.6]} pos={[4.35, 2.02, -0.4]} color="#464A52" />
      <Box size={[9.2, 0.16, 6.6]} pos={[0, 3.96, -0.4]} color="#323740" />
      {/* Raised corrugated bay shutter header facing rainy road at z = -3.45 */}
      <Box size={[8.6, 0.92, 0.16]} pos={[0, 3.48, -3.45]} color="#434B58" />
      {Array.from({ length: 6 }).map((_, rIdx) => (
        <Box
          key={`bay-slat-${rIdx}`}
          size={[8.4, 0.11, 0.06]}
          pos={[0, 3.85 - rIdx * 0.14, -3.36]}
          color={rIdx % 2 === 0 ? "#525B6A" : "#3E4654"}
        />
      ))}

      {/* Rainy Highway Outside Bay: Guardrail, utility poles, wires & smooth-running car gliding past */}
      <Box size={[15.5, 0.18, 0.08]} pos={[0, 0.48, -4.35]} color="#6C7582" />
      {[-5.0, -2.5, 0, 2.5, 5.0].map((gx, gIdx) => (
        <Box key={`guard-post-${gIdx}`} size={[0.08, 0.56, 0.08]} pos={[gx, 0.28, -4.38]} color="#555D68" />
      ))}
      <OverheadWires spanX={13.0} y={3.72} zPositions={[-5.4, -6.2, -7.0]} sag={0.22} />
      {/* Smooth passing car silhouette on wet road with warm headlights */}
      <group position={[passingCarX, 0.02, -5.45]}>
        <Box size={[1.95, 0.46, 0.88]} pos={[0, 0.36, 0]} color="#4C5868" />
        <Box size={[1.08, 0.38, 0.80]} pos={[-0.12, 0.76, 0]} color="#3F4A58" />
        <Cyl r={0.22} h={0.14} pos={[-0.58, 0.22, 0.42]} rot={[Math.PI / 2, 0, 0]} color="#1D2026" />
        <Cyl r={0.22} h={0.14} pos={[0.58, 0.22, 0.42]} rot={[Math.PI / 2, 0, 0]} color="#1D2026" />
        <mesh position={[0.99, 0.38, 0.28]} rotation={[0, Math.PI / 2, 0]} layers={LAYER_FX}>
          <circleGeometry args={[0.09, 12]} />
          <meshBasicMaterial color="#FFE5A8" />
        </mesh>
      </group>

      {/* Left Garage Wall: Rolling Red Tool Cabinet, Wrench Pegboard, Tire Stack & Thick Invoice Board */}
      <group position={[-3.55, 0, -1.25]}>
        <Box size={[0.78, 1.04, 1.48]} pos={[0, 0.52, 0]} color="#7D3B36" />
        {[0.22, 0.44, 0.66, 0.88].map((dy, dIdx) => (
          <Box key={`tdrawer-${dIdx}`} size={[0.04, 0.16, 1.32]} pos={[0.40, dy, 0]} color="#68302C" />
        ))}
        {/* Pegboard with hanging steel wrenches */}
        <Box size={[0.06, 1.18, 1.52]} pos={[-0.32, 1.82, 0]} color="#5C5348" />
        {[-0.52, -0.26, 0.0, 0.26, 0.52].map((wz, wIdx) => (
          <Box key={`wrench-${wIdx}`} size={[0.03, 0.36 - (wIdx % 2) * 0.08, 0.05]} pos={[-0.27, 1.84, wz]} color="#9BA4B0" />
        ))}
        {/* Wall board crammed with 9 overlapping paper repair bills (zero text!) */}
        <Box size={[0.05, 0.86, 1.08]} pos={[-0.32, 1.78, 1.48]} color="#4D3E30" />
        {Array.from({ length: 9 }).map((_, iIdx) => (
          <Box
            key={`bill-${iIdx}`}
            size={[0.015, 0.22, 0.16]}
            pos={[-0.28, 2.02 - Math.floor(iIdx / 3) * 0.24, 1.16 + (iIdx % 3) * 0.30]}
            rot={[((iIdx % 3) - 1) * 0.08, 0, 0]}
            color={iIdx % 2 === 0 ? "#DFD7C6" : "#C8C0B0"}
          />
        ))}
      </group>

      {/* Stacked Spare Tires + Steel Oil Drum + Hydraulic Floor Jack on Right Side of Bay */}
      <group position={[3.28, 0, -1.65]}>
        {[0, 1, 2, 3].map((tIdx) => (
          <Cyl
            key={`tire-${tIdx}`}
            r={0.36}
            h={0.22}
            pos={[(tIdx % 2) * 0.03, 0.11 + tIdx * 0.225, 0]}
            color="#262A30"
          />
        ))}
        <Cyl r={0.34} h={0.22} pos={[-0.54, 0.34, 0.28]} rot={[0.25, 0.4, 1.28]} color="#2A2E35" />
        {/* Ribbed steel oil barrel + funnel */}
        <Cyl r={0.27} h={0.86} pos={[0.18, 0.43, 0.92]} color="#3F505E" />
        <Cyl r={0.28} h={0.03} pos={[0.18, 0.58, 0.92]} color="#2D3B46" />
        <Cyl r={0.28} h={0.03} pos={[0.18, 0.28, 0.92]} color="#2D3B46" />
        {/* Low hydraulic floor jack beside car */}
        <Box size={[0.56, 0.11, 0.24]} pos={[-1.08, 0.055, 1.12]} color="#7D3B36" />
        <Cyl r={0.016} h={0.78} pos={[-1.34, 0.42, 1.12]} rot={[0, 0, -0.32]} color="#6E7580" />
      </group>

      {/* CENTERPIECE: Rusted Worn-Out Sedan with Propped-Open Hood & Smoking Engine Block */}
      <group position={[0.78, 0, -0.95]} rotation={[0, -0.24, 0]}>
        {/* Four wheels + wooden wheel chocks */}
        {[
          [-0.92, 0.56],
          [0.92, 0.56],
          [-0.92, -0.56],
          [0.92, -0.56],
        ].map(([wx, wz], wIdx) => (
          <group key={`cwheel-${wIdx}`} position={[wx, 0.30, wz]}>
            <Cyl r={0.30} h={0.18} pos={[0, 0, 0]} rot={[Math.PI / 2, 0, 0]} color="#22252B" />
            <Cyl r={0.16} h={0.19} pos={[0, 0, 0]} rot={[Math.PI / 2, 0, 0]} color="#7D848E" />
          </group>
        ))}
        {/* Faded olive-slate sedan body + rusted fender patches + cabin */}
        <Box size={[2.78, 0.54, 1.18]} pos={[0, 0.54, 0]} color="#5A666E" />
        <Box size={[0.42, 0.18, 1.20]} pos={[-0.78, 0.42, 0]} color="#6E4E3E" />
        <Box size={[1.42, 0.52, 1.06]} pos={[0.26, 1.04, 0]} color="#4E5962" />
        <Box size={[1.26, 0.38, 1.08]} pos={[0.26, 1.04, 0]} color="#2B3440" />

        {/* Open dark engine bay + battery + radiator + thin grey smoke puffs */}
        <Box size={[0.82, 0.26, 0.96]} pos={[-0.92, 0.72, 0]} color="#23272E" />
        <Box size={[0.38, 0.22, 0.46]} pos={[-0.86, 0.84, 0]} color="#3B4048" />
        <Box size={[0.22, 0.18, 0.26]} pos={[-1.08, 0.84, 0.28]} color="#68463C" />
        {/* Propped-up hood leaf + prop rod */}
        <Box size={[0.92, 0.05, 1.14]} pos={[-0.86, 1.18, 0]} rot={[0, 0, 0.68]} color="#55616A" />
        <Cyl r={0.012} h={0.62} pos={[-1.12, 1.02, 0.44]} rot={[0, 0, -0.18]} color="#7C848E" />

        {/* Rising engine steam/smoke wisps */}
        {[0, 1, 2].map((sIdx) => {
          const prog = (smokeRise + sIdx * 0.33) % 1;
          return (
            <mesh
              key={`smoke-${sIdx}`}
              position={[-0.95 + Math.sin(prog * 5 + sIdx) * 0.08, 0.96 + prog * 0.75, 0.06]}
              layers={LAYER_FX}
            >
              <circleGeometry args={[0.07 + prog * 0.09, 14]} />
              <meshBasicMaterial color="#BAC2CC" transparent opacity={(1 - prog) * 0.32} />
            </mesh>
          );
        })}

        {/* Hanging amber garage trouble-lamp hooked above open engine */}
        <Cyl r={0.01} h={1.55} pos={[-0.98, 2.42, 0.18]} color="#25282E" />
        <Cyl r={0.08} h={0.16} pos={[-0.98, 1.62, 0.18]} color="#C89654" />
        <pointLight position={[-1.05, 1.56, 0.36]} color="#FFD696" intensity={1.78} distance={5.6} decay={2} />
      </group>

      {/* FOREGROUND WORKSHOP STEEL RACK POST on Far Right (Bokeh Frame-within-a-Frame) */}
      <group position={[2.18, 0, 1.72]}>
        <Box size={[0.08, 3.6, 0.56]} pos={[0, 1.8, 0]} color="#242932" />
        <Box size={[0.48, 0.05, 0.56]} pos={[-0.18, 1.12, 0]} color="#2D333E" />
        <Cyl r={0.09} h={0.22} pos={[-0.22, 1.24, 0.08]} color="#5C4A3C" />
      </group>
    </group>
  );
};

/**
 * Shot 10 — Claustrophobic Apartment Corridor Choked by Towering Walls of Past Memory Boxes:
 * Both sides of the narrow wooden hallway are stacked nearly to the ceiling with taped cardboard boxes,
 * bundled notebooks, face-to-wall picture frames, a cloth-draped guitar case & dusty luggage,
 * nearly blocking the tall window at the end while the protagonist walks slowly down the narrow canyon.
 */
export const CorridorOfHeavyMemoryBoxesWallSet: React.FC<{ time: number }> = ({ time }) => {
  const lampSwing = Math.sin(time * 1.4) * 0.04;

  const leftStacks = [
    { z: 1.15, x: -1.28, heights: [0.46, 0.42, 0.38, 0.36] },
    { z: 0.25, x: -1.24, heights: [0.48, 0.44, 0.40, 0.38, 0.34] },
    { z: -0.68, x: -1.26, heights: [0.44, 0.42, 0.38, 0.36] },
    { z: -1.62, x: -1.22, heights: [0.48, 0.44, 0.42, 0.38, 0.36] },
    { z: -2.55, x: -1.25, heights: [0.46, 0.44, 0.40, 0.36] },
  ];

  const rightStacks = [
    { z: 1.05, x: 1.28, heights: [0.46, 0.42, 0.40, 0.36] },
    { z: 0.12, x: 1.24, heights: [0.48, 0.44, 0.40, 0.36] },
    { z: -0.82, x: 1.26, heights: [0.46, 0.44, 0.42, 0.38, 0.34] },
    { z: -1.75, x: 1.22, heights: [0.48, 0.42, 0.38, 0.36] },
    { z: -2.68, x: 1.24, heights: [0.46, 0.44, 0.40, 0.38] },
  ];

  return (
    <group>
      {/* Narrow dark oak hallway floorboards + plaster corridor walls + ceiling */}
      <Box size={[4.2, 0.14, 9.6]} pos={[0, -0.07, -1.2]} color="#473528" />
      {[-1.2, -0.8, -0.4, 0.0, 0.4, 0.8, 1.2].map((fx, fIdx) => (
        <Box
          key={`plank-${fIdx}`}
          size={[0.018, 0.008, 9.2]}
          pos={[fx, 0.004, -1.2]}
          color="#33251B"
          shadow={false}
        />
      ))}
      <Box size={[0.18, 4.1, 9.6]} pos={[-1.88, 2.02, -1.2]} color="#534942" />
      <Box size={[0.18, 4.1, 9.6]} pos={[1.88, 2.02, -1.2]} color="#4E443E" />
      <Box size={[4.2, 0.18, 9.6]} pos={[0, 4.02, -1.2]} color="#3D3530" />
      <Box size={[4.2, 4.1, 0.22]} pos={[0, 2.02, -4.55]} color="#463D37" />
      <RoomTrim w={3.8} d={9.2} h={3.95} backZ={-4.55} leftX={-1.88} color="#36281E" />

      {/* Tall End-of-Hallway Window Partially Walled Off by Old Boxes (Leaving a Thin Slit of Dusk Light) */}
      <group position={[0, 2.12, -4.40]}>
        <mesh layers={LAYER_FX}>
          <planeGeometry args={[1.38, 2.15]} />
          <meshBasicMaterial color="#D8AE78" />
        </mesh>
        <Box size={[1.52, 0.10, 0.14]} pos={[0, 1.12, 0.04]} color="#5A4636" />
        <Box size={[1.52, 0.10, 0.14]} pos={[0, -1.12, 0.04]} color="#5A4636" />
        <Box size={[0.10, 2.34, 0.14]} pos={[-0.72, 0, 0.04]} color="#5A4636" />
        <Box size={[0.10, 2.34, 0.14]} pos={[0.72, 0, 0.04]} color="#5A4636" />
        {/* Stacked boxes right against the lower two-thirds of the window! */}
        <Box size={[0.68, 0.52, 0.48]} pos={[-0.32, -0.78, 0.26]} color="#745C46" />
        <Box size={[0.64, 0.48, 0.46]} pos={[0.34, -0.80, 0.26]} color="#68523E" />
        <Box size={[0.62, 0.46, 0.44]} pos={[-0.26, -0.29, 0.26]} rot={[0, 0.08, 0]} color="#7D644C" />
      </group>

      {/* Left & Right Towering Columns of Taped Cardboard Memory Boxes */}
      {[...leftStacks, ...rightStacks].map((col, cIdx) => {
        let curY = 0;
        return (
          <group key={`box-col-${cIdx}`} position={[col.x, 0, col.z]}>
            {col.heights.map((bh, bIdx) => {
              const centerY = curY + bh / 2;
              curY += bh;
              const bw = 0.68 - (bIdx % 2) * 0.06;
              const bd = 0.64 - (bIdx % 3) * 0.04;
              const yaw = (((cIdx * 7 + bIdx * 3) % 5) - 2) * 0.045;
              const boxColor = bIdx % 3 === 0 ? "#7E654E" : bIdx % 3 === 1 ? "#6E5742" : "#8A7158";
              return (
                <group key={`box-${cIdx}-${bIdx}`} position={[0, centerY, 0]} rotation={[0, yaw, 0]}>
                  <Box size={[bw, bh, bd]} pos={[0, 0, 0]} color={boxColor} />
                  {/* Packing tape strip across top & down side */}
                  <Box size={[bw + 0.01, 0.015, 0.075]} pos={[0, bh / 2 + 0.004, 0]} color="#A88E68" shadow={false} />
                  <Box size={[0.015, 0.12, 0.075]} pos={[bw / 2 + 0.004, bh / 2 - 0.06, 0]} color="#A88E68" shadow={false} />
                </group>
              );
            })}
          </group>
        );
      })}

      {/* Relics of Old Promises Tucked Beside Boxes: Face-to-wall picture frames, tied notebooks & draped guitar */}
      <Box size={[0.06, 0.68, 0.52]} pos={[-0.86, 0.34, -0.18]} rot={[0, 0.08, -0.14]} color="#5C4432" />
      <Box size={[0.04, 0.58, 0.44]} pos={[-0.83, 0.34, -0.18]} rot={[0, 0.08, -0.14]} color="#B8AEA0" />
      <group position={[0.84, 0, -1.25]} rotation={[0, -0.22, 0.16]}>
        <Cyl r={0.22} h={0.14} pos={[0, 0.32, 0]} rot={[0, 0, Math.PI / 2]} color="#5E4B3C" />
        <Box size={[0.10, 0.62, 0.12]} pos={[0, 0.78, 0]} color="#4B3A2E" />
      </group>

      {/* Gently Swaying Glass-Shade Hallway Pendant Bulb */}
      <group position={[0, 3.92, -1.05]} rotation={[0, 0, lampSwing]}>
        <Cyl r={0.01} h={0.82} pos={[0, -0.41, 0]} color="#2B2520" />
        <Cyl r={0.16} h={0.14} pos={[0, -0.84, 0]} color="#B89562" />
        <mesh position={[0, -0.92, 0]} layers={LAYER_FX}>
          <circleGeometry args={[0.07, 14]} />
          <meshBasicMaterial color="#FFE3AA" />
        </mesh>
        <pointLight position={[0, -1.05, 0.1]} color="#FFD494" intensity={1.58} distance={5.6} decay={2} />
      </group>
    </group>
  );
};

/**
 * Shot 11 — Rainy Sidewalk Noodle Stall at Night (Habitual "Two Portions" Reflex):
 * Patched slate-blue tarp awning on steel poles, steaming stainless noodle cart with glass sneeze-guard,
 * two simmering broth cauldrons, stacked ceramic bowls, chili jar, warm hanging bulb string,
 * 2 quiet diners hunched on low plastic stools, wet asphalt puddle reflections & umbrella passersby.
 */
export const RainyNoodleShopBuyingTwoPortionsHabitSet: React.FC<{ time: number }> = ({ time }) => {
  const steamPulse = Math.sin(time * 2.8) * 0.04;

  return (
    <group>
      {/* Raised concrete sidewalk + stone curb + wet night asphalt road in foreground/side */}
      <Box size={[13.8, 0.22, 5.4]} pos={[0, 0.02, -2.1]} color="#444850" />
      <Box size={[13.8, 0.18, 0.22]} pos={[0, 0.04, 0.62]} color="#5A606A" />
      <Box size={[14.4, 0.16, 4.4]} pos={[0, -0.12, 2.82]} color="#222730" />

      {/* Ground wet reflection pools from warm noodle cart light */}
      <mesh position={[-0.35, -0.032, 1.25]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.6, 0.65, 1]} layers={LAYER_FX}>
        <circleGeometry args={[0.78, 22]} />
        <meshBasicMaterial color="#E6BA78" transparent opacity={0.22} />
      </mesh>

      {/* Old Street Shophouse Facade Behind Sidewalk + Streetlamp */}
      <UrbanApartmentFacade pos={[0, 3.85, -4.65]} width={12.6} floors={3} isNight seed={3011} />
      <StreetLampProp pos={[3.95, 0.12, -0.25]} height={3.55} lit />
      <OverheadWires spanX={12.0} y={3.85} zPositions={[-3.2, -3.9, -4.5]} sag={0.2} />

      {/* NOODLE STALL TARP CANOPY + WARM BULB STRING + STEAMING STAINLESS CART */}
      <group position={[-0.55, 0.13, -1.35]}>
        {/* 4 galvanized steel awning poles + pitched weathered slate-blue tarp roof */}
        {[
          [-2.05, -1.15],
          [2.05, -1.15],
          [-2.05, 1.15],
          [2.05, 1.15],
        ].map(([px, pz], pIdx) => (
          <Cyl key={`tarp-pole-${pIdx}`} r={0.028} h={2.58} pos={[px, 1.29, pz]} color="#68727E" />
        ))}
        <Box size={[4.45, 0.07, 2.68]} pos={[0, 2.58, 0]} rot={[0.08, 0, 0]} color="#3F5064" />
        <Box size={[4.45, 0.22, 0.04]} pos={[0, 2.38, 1.34]} color="#364658" />

        {/* Hanging warm filament bulbs under tarp */}
        {[-1.25, 0.0, 1.25].map((bx, bIdx) => (
          <group key={`bulb-${bIdx}`} position={[bx, 2.36, 0.42]}>
            <Cyl r={0.008} h={0.18} pos={[0, 0.09, 0]} color="#25282E" />
            <mesh position={[0, -0.02, 0]} layers={LAYER_FX}>
              <circleGeometry args={[0.055, 12]} />
              <meshBasicMaterial color="#FFE4AC" />
            </mesh>
          </group>
        ))}
        <pointLight position={[-0.25, 2.15, 0.55]} color="#FFD694" intensity={1.82} distance={6.4} decay={2} />

        {/* Stainless Noodle Cart on Spoked Wheels + Glass Display Case + Broth Cauldrons */}
        <group position={[-0.78, 0, -0.18]}>
          <Box size={[1.68, 0.88, 0.78]} pos={[0, 0.52, 0]} color="#7D858E" />
          <Cyl r={0.22} h={0.06} pos={[-0.56, 0.22, 0.42]} rot={[Math.PI / 2, 0, 0]} color="#333840" />
          <Cyl r={0.22} h={0.06} pos={[0.56, 0.22, 0.42]} rot={[Math.PI / 2, 0, 0]} color="#333840" />
          {/* Upper glass sneeze-guard frame */}
          <Box size={[0.86, 0.62, 0.72]} pos={[-0.36, 1.26, 0]} color="#5C6672" />
          <mesh position={[-0.36, 1.26, 0.37]} layers={LAYER_FX}>
            <planeGeometry args={[0.78, 0.54]} />
            <meshBasicMaterial color="#DCE6F2" transparent opacity={0.24} />
          </mesh>
          {/* Stacked ceramic bowls + chili jar inside counter */}
          {[0, 1, 2, 3].map((sIdx) => (
            <Cyl key={`nbowl-${sIdx}`} r={0.10} h={0.05} pos={[-0.52, 1.00 + sIdx * 0.048, 0.12]} color="#EAE3D4" />
          ))}
          <Cyl r={0.06} h={0.14} pos={[-0.18, 1.04, 0.16]} color="#B85642" />

          {/* Two simmering broth pots + rising white steam puffs */}
          {[0.24, 0.58].map((px, pIdx) => (
            <group key={`pot-${pIdx}`} position={[px, 0.98, 0]}>
              <Cyl r={0.16} h={0.22} pos={[0, 0.08, 0]} color="#68707A" />
              {[0, 1, 2].map((stIdx) => {
                const lift = ((time * 0.65 + stIdx * 0.33 + pIdx * 0.2) % 1);
                return (
                  <mesh
                    key={`steam-${pIdx}-${stIdx}`}
                    position={[Math.sin(lift * 6 + pIdx) * 0.05, 0.24 + lift * 0.56 + steamPulse, 0.04]}
                    layers={LAYER_FX}
                  >
                    <circleGeometry args={[0.065 + lift * 0.075, 12]} />
                    <meshBasicMaterial color="#F2EDE4" transparent opacity={(1 - lift) * 0.34} />
                  </mesh>
                );
              })}
            </group>
          ))}

          {/* Noodle vendor behind cart quietly ladling broth (cleanly separated on left!) */}
          <OrganicStickman3D
            pos={[-0.42, 0.0, -0.58]}
            rotY={0.28}
            headColor="#CFC7BA"
            face={FACES.calm}
            pose={POSES.paintStroke}
            time={time}
            blinkSeed={3110}
          />
        </group>

        {/* Low Folding Table & 2 Red/Blue Muted Stools Under Right Half of Tarp with Solo Diner */}
        <group position={[1.48, 0, -0.32]}>
          <Box size={[0.88, 0.04, 0.66]} pos={[0, 0.58, 0]} color="#7D848C" />
          <Cyl r={0.018} h={0.58} pos={[-0.36, 0.29, -0.26]} color="#525860" />
          <Cyl r={0.018} h={0.58} pos={[0.36, 0.29, -0.26]} color="#525860" />
          <Cyl r={0.018} h={0.58} pos={[-0.36, 0.29, 0.26]} color="#525860" />
          <Cyl r={0.018} h={0.58} pos={[0.36, 0.29, 0.26]} color="#525860" />
          <Box size={[0.28, 0.36, 0.28]} pos={[-0.58, 0.18, 0]} color="#4B5D72" />
          <Box size={[0.28, 0.36, 0.28]} pos={[0.58, 0.18, 0]} color="#7A4842" />
          <Cyl r={0.095} h={0.06} pos={[-0.18, 0.63, 0]} color="#EAE2D2" />
          <Cyl r={0.05} h={0.12} pos={[0.16, 0.66, -0.14]} color="#5A4638" />
          <OrganicStickman3D
            pos={[-0.58, -0.06, 0]}
            rotY={Math.PI / 2}
            headColor="#C2BBB0"
            face={FACES.deadpan}
            pose={POSES.sitTable}
            time={time}
            blinkSeed={3112}
          />
        </group>
      </group>

      {/* Stacked Beverage Crates, Gas Cylinder & Parked Commuter Scooter Beside Noodle Stall */}
      <group position={[-3.25, 0.13, -1.55]}>
        {[0, 1, 2].map((crIdx) => (
          <group key={`crate-${crIdx}`} position={[0, 0.14 + crIdx * 0.28, 0]}>
            <Box size={[0.46, 0.26, 0.36]} pos={[0, 0, 0]} color={crIdx % 2 === 0 ? "#3E586E" : "#6E4A3E"} />
            {[-0.12, 0.0, 0.12].map((bx, bIdx) => (
              <Cyl key={`btl-${bIdx}`} r={0.032} h={0.22} pos={[bx, 0.06, 0]} color="#8AA496" />
            ))}
          </group>
        ))}
        {/* Steel cooking gas cylinder with brass valve */}
        <Cyl r={0.17} h={0.64} pos={[0.56, 0.32, -0.08]} color="#54626E" />
        <Cyl r={0.08} h={0.10} pos={[0.56, 0.68, -0.08]} color="#3F4B55" />
      </group>

      {/* Parked Wet Scooter at Curb Edge + Foreground Umbrella Pole Silhouette on Far Right */}
      <group position={[2.68, 0.13, -0.35]} rotation={[0, -0.48, 0]}>
        <Cyl r={0.21} h={0.10} pos={[-0.42, 0.21, 0]} rot={[Math.PI / 2, 0, 0]} color="#23272E" />
        <Cyl r={0.21} h={0.10} pos={[0.42, 0.21, 0]} rot={[Math.PI / 2, 0, 0]} color="#23272E" />
        <Box size={[0.92, 0.36, 0.34]} pos={[-0.08, 0.42, 0]} color="#4B5664" />
        <Box size={[0.48, 0.10, 0.32]} pos={[-0.14, 0.64, 0]} color="#2E2926" />
        <Box size={[0.14, 0.56, 0.32]} pos={[0.34, 0.66, 0]} rot={[0, 0, 0.22]} color="#4B5664" />
        <Cyl r={0.016} h={0.54} pos={[0.28, 0.96, 0]} rot={[Math.PI / 2, 0, 0]} color="#252830" />
      </group>

      {/* Natural Commuter Crowd Walking Past Along Rainy Sidewalk Background (`lane >= 26m`) */}
      <ProceduralNPC
        lane={[[-13.0, 0.13, -3.15], [13.0, 0.13, -3.15]]}
        speed={0.85}
        time={time + 3.2}
        seed={3115}
        isBlank
      />
      <ProceduralNPC
        lane={[[13.0, 0.13, -2.75], [-13.0, 0.13, -2.75]]}
        speed={0.78}
        time={time + 8.6}
        seed={3116}
        isBlank
      />
    </group>
  );
};
