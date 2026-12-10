// EP39 Act I — Auteur Flagship v2.12 (>= 600 Lines, Zero Furniture/Bus-Seat Clipping)
// Topic: "Sức mạnh của ‘sự tử tế vô danh’" (Ripple Effect of Micro-Kindness)
// Shots 01, 02, 04, 05, 06 (Shot 03 is <PsychologyConceptPlate motif="invisible-burden" />)
import React from "react";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look } from "../engine/Stage";
import {
  lonelyNightRoomLook,
  melancholyAlleyLook,
  mutedOfficeLook,
  rainyDuskStreetLook,
} from "../engine/ling/moods";
import {
  DetailedCityWindow,
  DomeUmbrellaProp,
  OverheadWires,
  PainterlyTree,
  ProceduralNPC,
  RoomTrim,
  StreetLampProp,
  StuffedBookshelf,
  TransitHandStrap,
  UrbanApartmentFacade,
  WallACUnit,
} from "../engine/ling/decor3d";

export const rainyLastBusStopLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#4B5D78",
  fogNear: 7.0,
  fogFar: 30,
  sun: { pos: [-2.8, 5.4, 3.0], color: "#F2CA90", intensity: 1.44, shadow: 14 },
  hemi: { sky: "#8096B8", ground: "#4E586B", intensity: 0.84 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.38,
};

export const nightBusCabinWarmLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#54657E",
  fogNear: 6.5,
  fogFar: 26,
  sun: { pos: [1.4, 4.6, 2.8], color: "#F6D49B", intensity: 1.46, shadow: 11 },
  hemi: { sky: "#8FA2BE", ground: "#58545E", intensity: 0.85 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.48,
  aperture: 0.40,
};

export const afterHoursFluorescentDeskLook: Look = {
  ...mutedOfficeLook,
  fog: "#6A788B",
  fogNear: 6.5,
  fogFar: 26,
  sun: { pos: [-2.2, 5.2, 3.0], color: "#D2E0F4", intensity: 1.38, shadow: 13 },
  hemi: { sky: "#A0B0C6", ground: "#586272", intensity: 0.84 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.44,
  aperture: 0.38,
};

export const tenementStairwellRainLook: Look = {
  ...melancholyAlleyLook,
  fog: "#707582",
  fogNear: 6.0,
  fogFar: 25,
  sun: { pos: [-2.6, 4.6, 2.8], color: "#EECF9E", intensity: 1.42, shadow: 11 },
  hemi: { sky: "#9CAABF", ground: "#5B5654", intensity: 0.84 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.46,
  aperture: 0.40,
};

export const stormyCrosswalkSplashLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#465975",
  fogNear: 6.8,
  fogFar: 29,
  sun: { pos: [2.6, 5.6, 2.8], color: "#EEC890", intensity: 1.42, shadow: 15 },
  hemi: { sky: "#7C92B4", ground: "#4A5466", intensity: 0.82 },
  ambient: 0.18,
  exposure: 0.98,
  bloom: 0.50,
  aperture: 0.36,
};

export const LateNightLastBusRainyBoardingSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const doorOpen = Math.min(1, u * 2.4);
  const engineIdle = Math.sin(time * 16.0) * 0.006;
  const rippleA = 0.24 + ((time * 0.65) % 1) * 0.48;
  const rippleB = 0.20 + (((time * 0.65) + 0.5) % 1) * 0.52;

  return (
    <group>
      <mesh position={[0, 9.5, -21]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#4E6486" />
      </mesh>
      <UrbanApartmentFacade pos={[-5.4, 3.8, -11.5]} width={10.2} height={7.6} seed={3901} isNight={true} floors={4} cols={4} />
      <UrbanApartmentFacade pos={[5.6, 3.8, -12.2]} width={10.6} height={7.6} seed={3902} isNight={true} floors={4} cols={5} />
      <OverheadWires y={5.2} spanX={15.0} zPositions={[-4.2, -7.8, -10.8]} sag={0.44} />
      <PainterlyTree pos={[-5.2, 0, -4.6]} seed={3911} mood="rainy" scale={1.12} time={time} />
      <PainterlyTree pos={[5.8, 0, -6.2]} seed={3912} mood="rainy" scale={1.04} time={time} />

      <Box size={[18.0, 0.28, 6.4]} pos={[0, -0.14, 0.8]} color="#76808F" />
      <Box size={[18.0, 0.22, 6.8]} pos={[0, -0.22, -4.6]} color="#545F70" />
      <Box size={[18.0, 0.18, 0.26]} pos={[0, -0.04, -1.28]} color="#8E98A8" />
      {Array.from({ length: 14 }).map((_, idx) => (
        <Box
          key={`curb-joint-${idx}`}
          size={[0.03, 0.19, 0.28]}
          pos={[-6.5 + idx * 1.0, -0.035, -1.28]}
          color="#3A414E"
          shadow={false}
        />
      ))}
      {Array.from({ length: 12 }).map((_, idx) => (
        <Box
          key={`pave-seam-${idx}`}
          size={[0.025, 0.012, 3.8]}
          pos={[-5.5 + idx * 1.0, 0.004, 0.7]}
          color="#2B313C"
          shadow={false}
        />
      ))}
      <Box size={[0.64, 0.03, 0.42]} pos={[-1.45, -0.09, -1.58]} color="#1B2029" />
      {Array.from({ length: 6 }).map((_, gIdx) => (
        <Box
          key={`grate-${gIdx}`}
          size={[0.56, 0.02, 0.03]}
          pos={[-1.45, -0.072, -1.73 + gIdx * 0.06]}
          color="#3F4756"
          shadow={false}
        />
      ))}

      {/* Bus shelter shifted left to x=-3.45 so the bus front windshield, LED headsign, headlights & boarding Hero are 100% unobstructed */}
      <group position={[-3.45, 0, -0.15]}>
        <Cyl r={0.065} h={2.72} pos={[-1.28, 1.36, -0.58]} color="#353E4D" />
        <Cyl r={0.065} h={2.72} pos={[1.28, 1.36, -0.58]} color="#353E4D" />
        <Cyl r={0.055} h={2.58} pos={[-1.28, 1.29, 0.48]} color="#3D4758" />
        <Cyl r={0.055} h={2.58} pos={[1.28, 1.29, 0.48]} color="#3D4758" />
        <Box size={[2.92, 0.10, 1.44]} pos={[0, 2.70, -0.04]} rot={[0.08, 0, 0]} color="#425064" />
        <Box size={[2.96, 0.06, 0.10]} pos={[0, 2.64, 0.68]} color="#536278" />
        {/* Pierced glass back frame of bus shelter */}
        <Box size={[2.56, 0.10, 0.06]} pos={[0, 2.34, -0.58]} color="#323C4C" />
        <Box size={[2.56, 0.10, 0.06]} pos={[0, 0.48, -0.58]} color="#323C4C" />
        <mesh position={[-0.58, 1.42, -0.58]} layers={LAYER_FX}>
          <planeGeometry args={[1.24, 1.76]} />
          <meshBasicMaterial color="#9BB2CC" transparent opacity={0.18} />
        </mesh>
        <Box size={[0.92, 1.38, 0.09]} pos={[0.66, 1.42, -0.54]} color="#3D4858" />
        <mesh position={[0.66, 1.42, -0.48]} layers={LAYER_FX}>
          <planeGeometry args={[0.76, 1.18]} />
          <meshBasicMaterial color="#E6CCA0" transparent opacity={0.72} />
        </mesh>
        {[0.32, 0.12, -0.08, -0.28].map((ry, rIdx) => (
          <Box
            key={`sched-bar-${rIdx}`}
            size={[0.56, 0.07, 0.02]}
            pos={[0.66, 1.42 + ry, -0.46]}
            color={rIdx === 0 ? "#7A5848" : "#566478"}
            shadow={false}
          />
        ))}
        <Box size={[1.56, 0.07, 0.42]} pos={[-0.32, 0.45, -0.26]} color="#765C48" />
        <Box size={[0.08, 0.44, 0.36]} pos={[-0.96, 0.22, -0.26]} color="#2F3744" />
        <Box size={[0.08, 0.44, 0.36]} pos={[0.32, 0.22, -0.26]} color="#2F3744" />
      </group>

      {/* AUTHENTIC CITY TRANSIT BUS EXTERIOR (pierced side windows showing interior seats, raked front windshield, LED headsign, real torus tires & wheel arches, glazed bi-fold front boarding doors) */}
      <group position={[1.72, engineIdle, -2.52]}>
        {/* Bus chassis floor, roof cap & rear bulkhead */}
        <Box size={[6.86, 0.16, 2.34]} pos={[0, 0.44, 0]} color="#3A4759" />
        <Box size={[6.76, 0.24, 2.28]} pos={[0.04, 2.74, 0]} color="#7A8A9E" />
        <Box size={[4.20, 0.18, 1.48]} pos={[0.45, 2.92, 0]} color="#8C9BAE" />
        <Box size={[0.14, 2.36, 2.32]} pos={[3.38, 1.58, 0]} color="#556880" />
        {/* Far-side interior wall + warm ceiling light strip visible THROUGH the pierced side windows */}
        <Box size={[6.68, 2.28, 0.10]} pos={[0.04, 1.58, -1.12]} color="#8E9AA8" />
        <mesh position={[0.20, 2.54, -0.15]} rotation={[Math.PI / 2, 0, 0]} layers={LAYER_FX}>
          <planeGeometry args={[5.4, 0.52]} />
          <meshBasicMaterial color="#FFE4AC" transparent opacity={0.88} />
        </mesh>
        {/* Interior transit seats & stainless stanchion poles visible inside through the glass! */}
        {[-0.35, 0.65, 1.65, 2.55].map((sx, sIdx) => (
          <group key={`in-bus-seat-${sIdx}`} position={[sx, 0.52, -0.35]}>
            <Box size={[0.42, 0.10, 0.76]} pos={[0, 0.36, 0]} color="#4B6480" />
            <Box size={[0.10, 0.62, 0.74]} pos={[0.18, 0.70, 0]} rot={[0, 0, -0.10]} color="#55708E" />
            <Cyl r={0.018} h={2.05} pos={[-0.18, 1.02, 0.52]} color="#B0BAC6" />
          </group>
        ))}

        {/* Curb-side lower body panels (split around wheel arches & front boarding doorway!) */}
        <Box size={[0.52, 0.86, 0.10]} pos={[-3.12, 0.88, 1.14]} color="#536882" />
        {/* Front wheel-arch header & rear body waist */}
        <Box size={[1.18, 0.36, 0.10]} pos={[-2.28, 1.13, 1.14]} color="#536882" />
        {/* Glazed front boarding doorway sits at x = -1.18 (width 1.04m); waist panel runs from x = -0.64 to +3.38 */}
        <Box size={[1.92, 0.86, 0.10]} pos={[0.32, 0.88, 1.14]} color="#536882" />
        <Box size={[1.18, 0.36, 0.10]} pos={[1.86, 1.13, 1.14]} color="#536882" />
        <Box size={[0.96, 0.86, 0.10]} pos={[2.92, 0.88, 1.14]} color="#536882" />
        {/* Cream-ochre city transit livery stripe along waist */}
        <Box size={[1.94, 0.13, 0.04]} pos={[0.32, 1.16, 1.19]} color="#D6AD6A" />
        <Box size={[2.12, 0.13, 0.04]} pos={[2.34, 1.16, 1.19]} color="#D6AD6A" />

        {/* Upper cant-rail header & slim window mullions framing TRUE PIERCED PASSENGER WINDOWS (y = 1.32..2.36) */}
        <Box size={[6.78, 0.30, 0.12]} pos={[0.04, 2.50, 1.13]} color="#687C94" />
        {[-2.82, -1.72, -0.64, 0.44, 1.52, 2.60, 3.36].map((mx, mIdx) => (
          <Box key={`bus-mull-${mIdx}`} size={[0.10, 1.10, 0.10]} pos={[mx, 1.84, 1.13]} color="#323C4A" />
        ))}
        {/* Subtle translucent glass reflection across pierced passenger windows */}
        {[-2.27, -0.10, 0.98, 2.06, 2.98].map((gx, gIdx) => (
          <mesh key={`bus-glass-${gIdx}`} position={[gx, 1.84, 1.17]} layers={LAYER_FX}>
            <planeGeometry args={[gIdx === 4 ? 0.68 : 0.98, 0.98]} />
            <meshBasicMaterial color="#FFE6B4" transparent opacity={0.18} />
          </mesh>
        ))}

        {/* Raked aerodynamic front fascia, panoramic windshield, wipers, LED route headsign & twin mirror arms */}
        <group position={[-3.38, 0, 0]}>
          <Box size={[0.24, 0.82, 2.32]} pos={[0.04, 0.82, 0]} color="#4B5F78" />
          <Box size={[0.28, 0.24, 2.38]} pos={[-0.02, 0.44, 0]} color="#2B3340" />
          {/* Slanted front windshield frame + translucent glass */}
          <group position={[0.08, 1.78, 0]} rotation={[0, 0, -0.11]}>
            <Box size={[0.08, 1.16, 0.12]} pos={[0, 0, 1.10]} color="#2B3340" />
            <Box size={[0.08, 1.16, 0.12]} pos={[0, 0, -1.10]} color="#2B3340" />
            <mesh rotation={[0, -Math.PI / 2, 0]} layers={LAYER_FX}>
              <planeGeometry args={[2.08, 1.08]} />
              <meshBasicMaterial color="#CFE0F2" transparent opacity={0.32} />
            </mesh>
          </group>
          {/* Glowing amber destination LED headsign box above windshield */}
          <Box size={[0.22, 0.30, 1.86]} pos={[0.14, 2.52, 0]} color="#232A34" />
          <mesh position={[0.02, 2.52, 0]} rotation={[0, -Math.PI / 2, 0]} layers={LAYER_FX}>
            <planeGeometry args={[1.56, 0.18]} />
            <meshBasicMaterial color="#FFD27A" />
          </mesh>
          {/* Twin round headlights + warm turn indicators */}
          {([-0.82, 0.82] as const).map((hz, hIdx) => (
            <group key={`headlight-${hIdx}`} position={[-0.08, 0.72, hz]}>
              <mesh rotation={[0, -Math.PI / 2, 0]} layers={LAYER_FX}>
                <circleGeometry args={[0.13, 16]} />
                <meshBasicMaterial color="#FFF2C6" />
              </mesh>
              <mesh position={[0, -0.18, hz > 0 ? 0.10 : -0.10]} rotation={[0, -Math.PI / 2, 0]} layers={LAYER_FX}>
                <circleGeometry args={[0.06, 12]} />
                <meshBasicMaterial color="#F29E4C" />
              </mesh>
            </group>
          ))}
          {/* Extended twin transit side-view mirror arms */}
          <Cyl r={0.016} h={0.52} pos={[-0.14, 2.18, 1.28]} rot={[0.35, 0, Math.PI / 2]} color="#262D38" />
          <Box size={[0.10, 0.30, 0.16]} pos={[-0.32, 1.98, 1.40]} color="#262D38" />
        </group>

        {/* REAL HOLLOW TORUS TRANSIT TIRES + STEEL HUBS & ARCH MUDGUARDS */}
        {([-2.28, 1.86] as const).map((wx, wIdx) => (
          <group key={`bus-axle-${wIdx}`} position={[wx, 0.45, 1.06]}>
            <mesh rotation={[0, 0, Math.PI * 0.08]}>
              <torusGeometry args={[0.48, 0.045, 8, 18, Math.PI * 0.84]} />
              <meshStandardMaterial color="#2D3542" roughness={0.85} />
            </mesh>
            <mesh>
              <torusGeometry args={[0.33, 0.11, 12, 24]} />
              <meshStandardMaterial color="#252A34" roughness={0.92} />
            </mesh>
            <Cyl r={0.23} h={0.24} pos={[0, 0, 0]} rot={[Math.PI / 2, 0, 0]} color="#8C96A4" />
            <Cyl r={0.11} h={0.27} pos={[0, 0, 0.01]} rot={[Math.PI / 2, 0, 0]} color="#4B5462" />
          </group>
        ))}

        {/* Wide-open glazed bi-fold front boarding doors with illuminated yellow-edged transit steps */}
        <group position={[-1.18, 1.34, 1.12]}>
          <Box size={[0.98, 0.08, 0.44]} pos={[0, -0.94, -0.10]} color="#46505E" />
          <Box size={[0.98, 0.03, 0.05]} pos={[0, -0.90, 0.11]} color="#E2B85C" shadow={false} />
          <Box size={[0.98, 0.08, 0.36]} pos={[0, -0.72, -0.24]} color="#535F70" />
          <Cyl r={0.018} h={1.52} pos={[-0.42, -0.10, 0.02]} color="#C8D0DC" />
          {/* Folding glazed door leaves swung open cleanly to each side */}
          {([-1, 1] as const).map((side) => (
            <group
              key={`bifold-${side}`}
              position={[side * (0.30 + doorOpen * 0.15), 0.04, 0.05]}
              rotation={[0, side * doorOpen * 1.05, 0]}
            >
              <Box size={[0.36, 1.92, 0.05]} pos={[0, 0, 0]} color="#343F4E" />
              <mesh position={[0, 0.10, 0.032]} layers={LAYER_FX}>
                <planeGeometry args={[0.24, 1.54]} />
                <meshBasicMaterial color="#DFECFA" transparent opacity={0.36} />
              </mesh>
            </group>
          ))}
        </group>

        <pointLight position={[-0.85, 1.95, -0.25]} color="#FAD08C" intensity={3.6} distance={7.2} decay={1.7} />
        <pointLight position={[1.45, 1.95, -0.25]} color="#F6C87E" intensity={2.4} distance={6.2} decay={1.8} />
      </group>

      <StreetLampProp pos={[-4.25, 0, -1.05]} rotY={0.25} height={4.3} lit={true} />

      <mesh position={[-0.10, 0.008, 0.42]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.45, 0.68, 1]} layers={LAYER_FX}>
        <circleGeometry args={[0.76, 24]} />
        <meshBasicMaterial color="#E6BE82" transparent opacity={0.20} />
      </mesh>
      <mesh position={[-0.10, 0.011, 0.42]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <ringGeometry args={[rippleA * 0.72, rippleA * 0.72 + 0.025, 24]} />
        <meshBasicMaterial color="#DCE8FA" transparent opacity={0.32 * (1 - (time * 0.65) % 1)} />
      </mesh>
      <mesh position={[-0.92, 0.011, 0.96]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <ringGeometry args={[rippleB * 0.56, rippleB * 0.56 + 0.022, 24]} />
        <meshBasicMaterial color="#DCE8FA" transparent opacity={0.28} />
      </mesh>

      {/* Municipal round bus-stop route pole placed to the right of boarding path (x=2.25) so Hero is never blocked */}
      <group position={[-1.42, 0, -0.82]}>
        <Cyl r={0.16} h={0.54} pos={[0, 0.27, 0]} color="#556070" />
        <Cyl r={0.18} h={0.05} pos={[0, 0.55, 0]} color="#3C4554" />
      </group>
    </group>
  );
};

export const RainyNightBusCabinDryTissueOfferSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const strapSway = Math.sin(time * 2.4) * 0.065 + Math.cos(time * 4.9) * 0.018;
  const streetDriftZ = -2.5 + ((time * 1.35) % 5.6);
  const tissueSlide = Math.min(1, Math.max(0, (u - 0.34) / 0.26));

  return (
    <group>
      {/* REAL 3D RAINY NIGHT CITY OUTSIDE THE PIERCED BUS WINDOWS (buildings, trees & passing streetlamps in DOF!) */}
      <mesh position={[-9.5, 4.5, -2.5]} rotation={[0, Math.PI / 2, 0]} layers={LAYER_FX}>
        <planeGeometry args={[28, 16]} />
        <meshBasicMaterial color="#465A7A" />
      </mesh>
      <mesh position={[9.5, 4.5, -2.5]} rotation={[0, -Math.PI / 2, 0]} layers={LAYER_FX}>
        <planeGeometry args={[28, 16]} />
        <meshBasicMaterial color="#465A7A" />
      </mesh>
      <group position={[-6.4, 2.8, streetDriftZ - 1.5]} rotation={[0, Math.PI / 2, 0]}>
        <UrbanApartmentFacade pos={[0, 0, 0]} width={11.2} height={7.4} seed={3903} isNight={true} floors={4} cols={5} />
      </group>
      <group position={[6.8, 2.8, -streetDriftZ - 2.0]} rotation={[0, -Math.PI / 2, 0]}>
        <UrbanApartmentFacade pos={[0, 0, 0]} width={11.2} height={7.4} seed={3904} isNight={true} floors={4} cols={5} />
      </group>
      <PainterlyTree pos={[-3.8, -0.5, streetDriftZ + 0.6]} seed={3913} mood="rainy" scale={1.08} time={time} />
      <PainterlyTree pos={[4.1, -0.5, -streetDriftZ - 0.8]} seed={3914} mood="rainy" scale={1.04} time={time} />

      {/* AUTHENTIC CITY BUS CABIN SHELL (width=3.20m, x in [-1.60, +1.60], TRUE PIERCED CONTINUOUS PANORAMIC WINDOWS y=0.90..2.18!) */}
      <Box size={[3.24, 0.16, 9.2]} pos={[0, -0.08, -1.6]} color="#5C6676" />
      {/* Raised seat platforms along left & right walls + wide-open center aisle (x in [-0.02, +0.84]) */}
      <Box size={[1.56, 0.05, 8.8]} pos={[-0.80, 0.025, -1.6]} color="#6E798A" />
      <Box size={[0.74, 0.05, 8.8]} pos={[1.21, 0.025, -1.6]} color="#6E798A" />
      <Box size={[0.04, 0.055, 8.8]} pos={[-0.02, 0.028, -1.6]} color="#D6AD5C" shadow={false} />
      {Array.from({ length: 15 }).map((_, rIdx) => (
        <Box
          key={`aisle-rib-${rIdx}`}
          size={[0.78, 0.010, 0.035]}
          pos={[0.41, 0.005, 2.2 - rIdx * 0.52]}
          color="#4A5362"
          shadow={false}
        />
      ))}

      {/* Lower waist walls ONLY (y=0..0.90) + dark rubber window sills + upper curved cove headers (y=2.18..2.64) */}
      {([-1.58, 1.58] as const).map((wx, sideIdx) => (
        <group key={`bus-side-wall-${sideIdx}`}>
          <Box size={[0.12, 0.90, 9.2]} pos={[wx, 0.45, -1.6]} color="#8893A4" />
          <Box size={[0.16, 0.05, 9.2]} pos={[wx * 0.98, 0.91, -1.6]} color="#38414E" />
          <Box size={[0.14, 0.44, 9.2]} pos={[wx * 0.99, 2.40, -1.6]} rot={[0, 0, sideIdx === 0 ? -0.12 : 0.12]} color="#9BA6B6" />
          {/* Slim vertical window mullions every 1.40m — OPEN AIR BETWEEN THEM! */}
          {[-4.6, -3.2, -1.8, -0.4, 1.0, 2.4].map((mz, mIdx) => (
            <Box key={`mull-${sideIdx}-${mIdx}`} size={[0.13, 1.28, 0.11]} pos={[wx, 1.55, mz]} color="#384250" />
          ))}
          {/* Translucent misted glass + diagonal rain streaks on the glass (ref 2.mp4 @1:38!) */}
          <mesh position={[wx * 0.97, 1.55, -1.6]} rotation={[0, sideIdx === 0 ? Math.PI / 2 : -Math.PI / 2, 0]} layers={LAYER_FX}>
            <planeGeometry args={[8.6, 1.24]} />
            <meshBasicMaterial color="#AFC2D8" transparent opacity={0.14} />
          </mesh>
          {[-3.8, -2.5, -1.1, 0.2].map((rz, rIdx) => (
            <mesh
              key={`glass-rain-${sideIdx}-${rIdx}`}
              position={[wx * 0.965, 1.62 + (rIdx % 2) * 0.16, rz]}
              rotation={[0.38, sideIdx === 0 ? Math.PI / 2 : -Math.PI / 2, 0]}
              layers={LAYER_FX}
            >
              <planeGeometry args={[0.016, 0.46]} />
              <meshBasicMaterial color="#E6F0FC" transparent opacity={0.32} />
            </mesh>
          ))}
        </group>
      ))}

      {/* Bus ceiling, transverse roof ribs, warm cove LED light strips & rear bulkhead with rear glass window */}
      <Box size={[3.24, 0.14, 9.2]} pos={[0, 2.66, -1.6]} color="#AAB4C4" />
      {[-4.4, -3.0, -1.6, -0.2, 1.2].map((archZ, aIdx) => (
        <group key={`roof-arch-${aIdx}`} position={[0, 2.57, archZ]}>
          <Box size={[3.04, 0.055, 0.09]} pos={[0, 0, 0]} color="#687384" />
          <mesh position={[-0.96, -0.035, 0]} rotation={[Math.PI / 2, 0, 0]} layers={LAYER_FX}>
            <planeGeometry args={[0.52, 0.08]} />
            <meshBasicMaterial color="#FCE2AE" transparent opacity={0.88} />
          </mesh>
          <mesh position={[0.96, -0.035, 0]} rotation={[Math.PI / 2, 0, 0]} layers={LAYER_FX}>
            <planeGeometry args={[0.52, 0.08]} />
            <meshBasicMaterial color="#FCE2AE" transparent opacity={0.88} />
          </mesh>
        </group>
      ))}
      {/* Rear bulkhead with pierced rear window */}
      <Box size={[3.20, 1.04, 0.16]} pos={[0, 0.52, -5.85]} color="#7D889A" />
      <Box size={[3.20, 0.44, 0.16]} pos={[0, 2.44, -5.85]} color="#8C97A8" />
      <Box size={[0.52, 1.20, 0.16]} pos={[-1.34, 1.62, -5.85]} color="#7D889A" />
      <Box size={[0.52, 1.20, 0.16]} pos={[1.34, 1.62, -5.85]} color="#7D889A" />
      <mesh position={[0, 1.62, -5.76]} layers={LAYER_FX}>
        <planeGeometry args={[2.12, 1.14]} />
        <meshBasicMaterial color="#587092" transparent opacity={0.45} />
      </mesh>

      {/* Overhead stainless grab rails + AUTHENTIC HOLLOW TRIANGULAR TransitHandStrap LOOPS (ref 2.mp4 @1:38!) */}
      <Cyl r={0.020} h={8.2} pos={[-0.22, 2.34, -1.6]} rot={[Math.PI / 2, 0, 0]} color="#B4BECB" />
      <Cyl r={0.020} h={8.2} pos={[0.76, 2.34, -1.6]} rot={[Math.PI / 2, 0, 0]} color="#B4BECB" />
      {[-3.4, -2.3, -1.2, -0.1, 0.9].map((sz, sIdx) => (
        <group key={`strap-row-${sIdx}`}>
          <TransitHandStrap pos={[-0.22, 2.33, sz]} sway={strapSway} />
          <TransitHandStrap pos={[0.76, 2.33, sz]} sway={-strapSway * 0.9} />
        </group>
      ))}

      {/* LEFT-WALL 2-SEAT TRANSIT BENCHES (x in [-1.50, -0.06]) + OPEN CENTER AISLE + RIGHT-WALL SINGLE SEATS (x in [+0.88, +1.50]) */}
      {[-3.50, -2.14, -0.76].map((rz, rIdx) => (
        <group key={`bus-row-${rIdx}`} position={[0, 0, rz]}>
          {/* Left 2-seat divided transit bench (Hero sits on window cushion x=-1.12, Stranger on aisle cushion x=-0.38 at rz=-0.76!) */}
          <group position={[-0.78, 0.05, 0]}>
            <Box size={[0.10, 0.36, 0.34]} pos={[-0.48, 0.18, -0.04]} color="#353E4C" />
            <Box size={[0.10, 0.36, 0.34]} pos={[0.52, 0.18, -0.04]} color="#353E4C" />
            {/* Divided individual blue transit seat cushions & ergonomic backrests */}
            {([-0.35, 0.37] as const).map((cx, cIdx) => (
              <group key={`l-cush-${cIdx}`} position={[cx, 0, 0]}>
                <Box size={[0.66, 0.09, 0.43]} pos={[0, 0.40, 0.02]} color="#4E6785" />
                <Box size={[0.65, 0.56, 0.085]} pos={[0, 0.70, -0.19]} rot={[-0.08, 0, 0]} color="#465D78" />
                <Box size={[0.54, 0.13, 0.075]} pos={[0, 1.02, -0.22]} rot={[-0.06, 0, 0]} color="#5A7494" />
                <Cyl r={0.014} h={0.52} pos={[0, 1.11, -0.23]} rot={[0, 0, Math.PI / 2]} color="#AEB8C6" />
              </group>
            ))}
            <Box size={[0.06, 0.20, 0.40]} pos={[0.69, 0.52, 0.02]} color="#363F4E" />
          </group>

          {/* Right-wall single transit seat leaving the 90cm center aisle 100% WIDE OPEN! */}
          <group position={[1.19, 0.05, 0]}>
            <Box size={[0.10, 0.36, 0.34]} pos={[0, 0.18, -0.04]} color="#353E4C" />
            <Box size={[0.60, 0.09, 0.43]} pos={[0, 0.40, 0.02]} color="#4E6785" />
            <Box size={[0.58, 0.56, 0.085]} pos={[0, 0.70, -0.19]} rot={[-0.08, 0, 0]} color="#465D78" />
            <Box size={[0.48, 0.13, 0.075]} pos={[0, 1.02, -0.22]} rot={[-0.06, 0, 0]} color="#5A7494" />
            <Box size={[0.055, 0.20, 0.40]} pos={[-0.31, 0.52, 0.02]} color="#363F4E" />
          </group>
        </group>
      ))}

      {/* Vertical stainless-steel stanchion poles + red STOP bell request boxes clamped at aisle corners! */}
      <Cyl r={0.026} h={2.36} pos={[-0.05, 1.18, -2.36]} color="#B8C2CE" />
      <Cyl r={0.026} h={2.36} pos={[0.84, 1.18, -0.98]} color="#B8C2CE" />
      <Box size={[0.09, 0.18, 0.07]} pos={[0.82, 1.36, -0.95]} color="#C86048" />
      <mesh position={[0.82, 1.36, -0.91]} layers={LAYER_FX}>
        <circleGeometry args={[0.024, 12]} />
        <meshBasicMaterial color="#FFE29A" />
      </mesh>
      {/* Foreground right-aisle stanchion pole framing the right edge with depth without crossing either character */}
      <Cyl r={0.028} h={2.64} pos={[0.84, 1.32, 0.68]} color="#AEB8C6" />
      <Box size={[0.10, 0.20, 0.08]} pos={[0.82, 1.42, 0.71]} color="#C86048" />

      {/* Soaked folded umbrella leaning by Hero's window wall + wet drip puddle */}
      <DomeUmbrellaProp pos={[-1.44, 0.08, -0.46]} rot={[0.12, 0, -0.14]} shaftLen={0.58} color="#3B4F66" folded={true} />
      <mesh position={[-1.36, 0.056, -0.44]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.2, 0.85, 1]} layers={LAYER_FX}>
        <circleGeometry args={[0.15, 18]} />
        <meshBasicMaterial color="#8BA6C8" transparent opacity={0.28} />
      </mesh>

      {/* Stranger's leather satchel + crisp dry white tissue packet offered across between the two left cushions */}
      <Box size={[0.26, 0.22, 0.14]} pos={[-0.14, 0.58, -0.68]} rot={[0, -0.22, 0]} color="#8C6E52" />
      <group position={[-0.56 - tissueSlide * 0.22, 0.77 + Math.sin(tissueSlide * Math.PI) * 0.04, -0.45]}>
        <Box size={[0.13, 0.042, 0.095]} pos={[0, 0, 0]} rot={[0.06, -0.18, 0]} color="#748EA8" />
        <Box size={[0.10, 0.045, 0.075]} pos={[0, 0.032, 0.01]} rot={[0.12, 0.15, 0.08]} color="#F6F2EA" />
      </group>

      <pointLight position={[-0.25, 2.28, -0.42]} color="#FAD498" intensity={2.15} distance={6.4} decay={1.9} />
      <pointLight position={[0.25, 2.15, -3.10]} color="#DFBE8E" intensity={1.25} distance={6.0} decay={2} />
    </group>
  );
};

export const FluorescentOfficeDeskReprimandAftermathSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const tubeHum = 0.78 + 0.08 * Math.sin(time * 11.4);

  return (
    <group>
      <Box size={[10.8, 0.24, 8.2]} pos={[0, -0.12, -1.1]} color="#76808F" />
      <Box size={[10.8, 4.2, 0.22]} pos={[0, 2.05, -4.45]} color="#9BA5B4" />
      <Box size={[0.22, 4.2, 8.2]} pos={[-4.65, 2.05, -1.1]} color="#8E98A8" />
      <Box size={[0.22, 4.2, 8.2]} pos={[4.65, 2.05, -1.1]} color="#8E98A8" />
      <Box size={[10.8, 0.18, 8.2]} pos={[0, 3.86, -1.1]} color="#A8B2C0" />
      <RoomTrim w={9.2} d={7.8} h={3.85} backZ={-4.35} leftX={-4.55} color="#687282" />

      {Array.from({ length: 7 }).map((_, gIdx) => (
        <Box
          key={`ceil-beam-${gIdx}`}
          size={[9.2, 0.04, 0.06]}
          pos={[0, 3.75, -3.8 + gIdx * 0.95]}
          color="#858F9E"
          shadow={false}
        />
      ))}

      <DetailedCityWindow
        pos={[-2.25, 1.98, -4.30]}
        w={2.75}
        h={2.05}
        skyColor="#536E96"
        curtainColor="#7A889E"
        frameColor="#C8CFD8"
        isNight={true}
      />
      <WallACUnit pos={[2.35, 3.16, -4.22]} />
      <StuffedBookshelf pos={[3.25, 0, -3.95]} w={1.24} h={2.12} />

      {[1.15, 2.08].map((cx, cIdx) => (
        <group key={`file-cab-${cIdx}`} position={[cx, 0, -3.92]}>
          <Box size={[0.78, 1.48, 0.56]} pos={[0, 0.74, 0]} color="#4B5564" />
          {[0.28, 0.64, 1.00, 1.32].map((dy, dIdx) => (
            <group key={`drawer-${cIdx}-${dIdx}`} position={[0, dy, 0.29]}>
              <Box size={[0.68, 0.28, 0.03]} pos={[0, 0, 0]} color="#576273" />
              <Box size={[0.18, 0.03, 0.04]} pos={[0, 0.03, 0.02]} color="#9BA5B4" />
            </group>
          ))}
        </group>
      ))}

      <group position={[-2.45, 0, -2.55]}>
        <Box size={[1.36, 0.045, 0.64]} pos={[0, 0.74, 0]} color="#5A4B3E" />
        {([-0.62, 0.62] as const).map((lx) =>
          ([-0.26, 0.26] as const).map((lz, lIdx) => (
            <Box key={`bg-leg-${lx}-${lIdx}`} size={[0.05, 0.72, 0.05]} pos={[lx, 0.36, lz]} color="#2A303A" />
          ))
        )}
        <Box size={[0.52, 0.34, 0.04]} pos={[0, 1.02, -0.14]} color="#20252E" />
        <Box size={[0.08, 0.14, 0.08]} pos={[0, 0.81, -0.14]} color="#2D333E" />
      </group>

      <group position={[0, 0, -0.96]}>
        <Box size={[1.48, 0.045, 0.66]} pos={[0, 0.74, 0]} color="#6E5846" />
        {([-0.68, 0.68] as const).map((lx) =>
          ([-0.28, 0.28] as const).map((lz, lIdx) => (
            <Box key={`hero-desk-leg-${lx}-${lIdx}`} size={[0.055, 0.72, 0.055]} pos={[lx, 0.36, lz]} color="#2C333E" />
          ))
        )}
        <Box size={[1.32, 0.04, 0.04]} pos={[0, 0.69, 0.26]} color="#3A424F" />

        <group position={[-0.48, 0.76, -0.06]} rotation={[0, 0.28, 0]}>
          <Box size={[0.52, 0.33, 0.04]} pos={[0, 0.24, 0]} color="#232933" />
          <mesh position={[0, 0.24, 0.024]} layers={LAYER_FX}>
            <planeGeometry args={[0.46, 0.27]} />
            <meshBasicMaterial color="#384C68" transparent opacity={0.48} />
          </mesh>
          <Box size={[0.07, 0.12, 0.07]} pos={[0, 0.05, 0]} color="#313844" />
          <Box size={[0.20, 0.02, 0.14]} pos={[0, 0.01, 0.02]} color="#2A303B" />
        </group>

        <group position={[0.06, 0.77, 0.06]}>
          <Box size={[0.38, 0.022, 0.28]} pos={[0, 0, 0]} rot={[0, -0.08, 0]} color="#D6CCB8" />
          <Box size={[0.34, 0.016, 0.24]} pos={[0.02, 0.018, 0.01]} rot={[0, 0.06, 0]} color="#EAE2D2" />
          <Box size={[0.18, 0.008, 0.022]} pos={[-0.02, 0.029, 0.02]} rot={[0, 0.32, 0]} color="#B84C3E" shadow={false} />
          <Box size={[0.15, 0.008, 0.020]} pos={[0.04, 0.029, -0.03]} rot={[0, -0.26, 0]} color="#B84C3E" shadow={false} />
        </group>

        <Cyl r={0.052} r2={0.058} h={0.12} pos={[0.46, 0.82, 0.10]} color="#C8BFA8" />
        <Cyl r={0.044} h={0.11} pos={[0.56, 0.815, -0.14]} color="#4B627A" />
        <Cyl r={0.008} h={0.17} pos={[0.55, 0.88, -0.14]} rot={[0.12, 0, 0.18]} color="#C4644E" />
        <Box size={[0.26, 0.18, 0.22]} pos={[0.54, 0.85, -0.02]} rot={[0, -0.14, 0]} color="#8C7860" />
      </group>

      <group position={[0, 0, -1.42]}>
        <Cyl r={0.04} h={0.40} pos={[0, 0.22, 0]} color="#282E38" />
        {[0, 1, 2, 3, 4].map((legIdx) => {
          const ang = (legIdx / 5) * Math.PI * 2;
          return (
            <Box
              key={`chair-star-${legIdx}`}
              size={[0.045, 0.035, 0.28]}
              pos={[Math.sin(ang) * 0.14, 0.04, Math.cos(ang) * 0.14]}
              rot={[0, ang, 0]}
              color="#232830"
            />
          );
        })}
        <Box size={[0.48, 0.07, 0.44]} pos={[0, 0.45, 0]} color="#3D4858" />
        <Box size={[0.46, 0.52, 0.07]} pos={[0, 0.75, -0.22]} rot={[-0.08, 0, 0]} color="#374252" />
      </group>

      <group position={[-1.48, 0, -1.62]}>
        <Cyl r={0.16} h={0.04} pos={[0, 0.02, 0]} color="#2B313C" />
        <Cyl r={0.024} h={1.72} pos={[0, 0.86, 0]} color="#3D4552" />
        <Box size={[0.24, 0.56, 0.16]} pos={[0.06, 1.32, 0.04]} rot={[0, 0, -0.10]} color="#4C5B6E" />
      </group>

      <Box size={[1.42, 0.06, 0.20]} pos={[0, 3.68, -1.05]} color="#424A58" />
      <mesh position={[0, 3.63, -1.05]} rotation={[Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <planeGeometry args={[1.28, 0.12]} />
        <meshBasicMaterial color="#DCE8FA" transparent opacity={tubeHum} />
      </mesh>
      <pointLight position={[0, 3.05, -0.85]} color="#C8DCF8" intensity={2.15 * tubeHum} distance={6.6} decay={1.9} />
      <pointLight position={[-1.8, 2.2, -3.2]} color="#7D98C2" intensity={0.85} distance={6.0} decay={2} />

      <group position={[-1.78, 0, 1.32]}>
        <Box size={[1.15, 1.24, 0.08]} pos={[0, 0.62, 0]} color="#262D38" />
        <mesh position={[0, 0.94, 0.045]} layers={LAYER_FX}>
          <planeGeometry args={[0.98, 0.46]} />
          <meshBasicMaterial color="#4A5B72" transparent opacity={0.28} />
        </mesh>
      </group>
      <group position={[1.82, 0, 1.42]}>
        <Box size={[0.92, 0.74, 0.56]} pos={[0, 0.37, 0]} color="#232933" />
        <Box size={[0.56, 0.36, 0.05]} pos={[-0.08, 0.94, -0.06]} rot={[0, -0.35, 0]} color="#1B2028" />
      </group>
    </group>
  );
};

export const ApartmentCorridorMissedPhoneCallRainWindowSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const bulbGlow = 0.78 + 0.08 * Math.sin(time * 7.8);

  return (
    <group>
      {/* REAL NIGHT SKY & LIT APARTMENT TOWERS OUTSIDE THE PIERCED STAIRWELL WINDOW + STAIRWELL SHAFT */}
      <mesh position={[-1.2, 3.2, -9.5]} layers={LAYER_FX}>
        <planeGeometry args={[24, 14]} />
        <meshBasicMaterial color="#4A6082" />
      </mesh>
      <UrbanApartmentFacade pos={[-1.2, 2.8, -7.8]} width={8.6} height={7.2} seed={3909} isNight={true} floors={4} cols={4} />
      <PainterlyTree pos={[-0.2, 0.2, -5.2]} seed={3910} mood="rainy" scale={0.96} time={time} />

      <Box size={[8.8, 0.24, 7.2]} pos={[0, -0.12, -1.0]} color="#7D7870" />
      {/* Stairwell shaft recessed alcove on the left (x < -1.15 extends back to z = -4.35 so stairs climb to a REAL mid-landing & upper return flight!) */}
      <Box size={[2.75, 4.6, 0.22]} pos={[-2.48, 2.2, -4.35]} color="#A89F92" />
      <Box size={[0.22, 4.6, 2.0]} pos={[-1.18, 2.2, -3.45]} color="#9E9588" />

      {/* Right corridor back wall (x >= -1.18, z = -2.55) PIERCED AROUND THE STAIRWELL WINDOW (x in [-0.98, +0.22], y in [1.76, 2.94])! */}
      <Box size={[5.15, 1.76, 0.22]} pos={[1.38, 0.88, -2.55]} color="#B6ADA0" />
      <Box size={[5.15, 1.38, 0.22]} pos={[1.38, 3.63, -2.55]} color="#B6ADA0" />
      <Box size={[0.24, 1.18, 0.22]} pos={[-1.08, 2.35, -2.55]} color="#B6ADA0" />
      <Box size={[3.74, 1.18, 0.22]} pos={[2.09, 2.35, -2.55]} color="#B6ADA0" />
      {/* Sage green stairwell dado wainscot along corridor & shaft */}
      <Box size={[5.05, 1.28, 0.05]} pos={[1.38, 0.64, -2.42]} color="#7B8A85" />
      <Box size={[5.05, 0.06, 0.07]} pos={[1.38, 1.29, -2.40]} color="#5E6B67" />
      <Box size={[0.24, 4.6, 7.2]} pos={[-3.75, 2.2, -1.0]} color="#A89F92" />
      <Box size={[0.24, 4.6, 7.2]} pos={[3.75, 2.2, -1.0]} color="#9E9588" />
      <Box size={[8.8, 0.22, 7.2]} pos={[0, 4.32, -1.0]} color="#968E82" />

      {/* REAL DOG-LEG SPLIT-LANDING STAIRCASE (6 lower steps -> mid-landing platform -> 6 upper return steps!) */}
      <group position={[-2.45, 0, -0.95]}>
        {/* Lower flight rising into the stairwell alcove (x = +0.58) */}
        {Array.from({ length: 6 }).map((_, sIdx) => (
          <Box
            key={`up-step-${sIdx}`}
            size={[1.16, 0.18, 0.32]}
            pos={[0.58, 0.09 + sIdx * 0.18, -sIdx * 0.30]}
            color={sIdx % 2 === 0 ? "#8E887F" : "#807A72"}
          />
        ))}
        {/* Mid-landing platform at y = 1.08 spanning full stairwell width */}
        <Box size={[2.46, 0.18, 1.18]} pos={[0.0, 0.99, -2.28]} color="#888279" />
        {/* Upper return flight turning 180 deg back upward on the far-left side (x = -0.58, y = 1.26..2.34) */}
        {Array.from({ length: 6 }).map((_, uIdx) => (
          <Box
            key={`ret-step-${uIdx}`}
            size={[1.14, 0.18, 0.30]}
            pos={[-0.58, 1.17 + uIdx * 0.18, -1.62 + uIdx * 0.28]}
            color={uIdx % 2 === 0 ? "#868077" : "#7A746C"}
          />
        ))}
        {/* Continuous dark steel stair handrail & vertical balusters */}
        <Cyl r={0.024} h={2.05} pos={[1.12, 1.08, -0.78]} rot={[0.98, 0, 0]} color="#343A44" />
        {[0, 2, 4, 5].map((pIdx) => (
          <Cyl key={`up-bal-${pIdx}`} r={0.015} h={0.82} pos={[1.12, 0.50 + pIdx * 0.18, -pIdx * 0.30]} color="#3E4550" />
        ))}
        <Box size={[1.18, 0.045, 0.045]} pos={[0.54, 1.92, -1.72]} color="#343A44" />
        <Cyl r={0.024} h={1.96} pos={[-0.02, 2.16, -0.92]} rot={[-0.96, 0, 0]} color="#343A44" />
      </group>

      {/* TRUE PIERCED RECESSED STAIRWELL WINDOW (real wooden frame, mullion crossbars, iron bars & misty glass showing night buildings outside!) */}
      <group position={[-0.38, 2.35, -2.52]}>
        <Box size={[1.26, 0.08, 0.26]} pos={[0, 0.58, 0]} color="#5C534A" />
        <Box size={[1.34, 0.08, 0.30]} pos={[0, -0.58, 0.04]} color="#6E655B" />
        <Box size={[0.08, 1.18, 0.26]} pos={[-0.59, 0, 0]} color="#5C534A" />
        <Box size={[0.08, 1.18, 0.26]} pos={[0.59, 0, 0]} color="#5C534A" />
        <Box size={[0.045, 1.12, 0.08]} pos={[0, 0, 0.02]} color="#4B443D" />
        <Box size={[1.12, 0.045, 0.08]} pos={[0, 0.06, 0.02]} color="#4B443D" />
        {[-0.38, -0.19, 0.19, 0.38].map((bx, bIdx) => (
          <Cyl key={`win-bar-${bIdx}`} r={0.011} h={1.10} pos={[bx, 0, 0.08]} color="#323842" />
        ))}
        <mesh position={[0, 0, 0.03]} layers={LAYER_FX}>
          <planeGeometry args={[1.12, 1.08]} />
          <meshBasicMaterial color="#ADC4E0" transparent opacity={0.16} />
        </mesh>
      </group>

      {/* Wall-mounted apartment utility electric meters & steel conduit pipes */}
      <group position={[1.18, 2.02, -2.36]}>
        {[0, 1, 2].map((col) =>
          [0, 1].map((row) => {
            const mx = (col - 1) * 0.44;
            const my = (row - 0.5) * 0.54;
            return (
              <group key={`meter-${col}-${row}`} position={[mx, my, 0]}>
                <Box size={[0.36, 0.46, 0.14]} pos={[0, 0, 0]} color="#66707C" />
                <Box size={[0.24, 0.14, 0.03]} pos={[0, 0.08, 0.07]} color="#2A323C" />
                <mesh position={[0, 0.08, 0.09]} layers={LAYER_FX}>
                  <planeGeometry args={[0.20, 0.10]} />
                  <meshBasicMaterial color="#B8CCE2" transparent opacity={0.52} />
                </mesh>
                <mesh position={[0.11, -0.12, 0.08]} layers={LAYER_FX}>
                  <circleGeometry args={[0.016, 10]} />
                  <meshBasicMaterial color={col === 1 && row === 0 ? "#E06450" : "#7CC092"} />
                </mesh>
              </group>
            );
          })
        )}
        {[-0.44, 0, 0.44].map((px, pIdx) => (
          <Cyl key={`conduit-${pIdx}`} r={0.016} h={1.85} pos={[px, 1.38, -0.02]} color="#555E6A" />
        ))}
      </group>

      <group position={[2.56, 0, -1.88]}>
        <Box size={[1.06, 2.18, 0.10]} pos={[0, 1.09, 0]} color="#6E5645" />
        <Box size={[1.16, 0.08, 0.14]} pos={[0, 2.21, 0.02]} color="#584537" />
        <Cyl r={0.028} h={0.06} pos={[-0.38, 1.04, 0.07]} rot={[Math.PI / 2, 0, 0]} color="#C6A86E" />
        <Box size={[0.74, 0.02, 0.44]} pos={[0, 0.01, 0.36]} color="#7D6750" />
        <Box size={[0.13, 0.07, 0.26]} pos={[-0.58, 0.035, 0.24]} rot={[0, 0.22, 0]} color="#4B5564" />
        <Box size={[0.13, 0.07, 0.26]} pos={[-0.38, 0.035, 0.28]} rot={[0, -0.12, 0]} color="#4B5564" />
      </group>

      <Cyl r={0.010} h={0.74} pos={[0.18, 3.88, -0.95]} color="#343842" />
      <Cyl r={0.15} r2={0.05} h={0.11} pos={[0.18, 3.50, -0.95]} color="#4A515E" />
      <mesh position={[0.18, 3.41, -0.95]} layers={LAYER_FX}>
        <sphereGeometry args={[0.068, 12, 10]} />
        <meshBasicMaterial color="#FCE0A6" transparent opacity={bulbGlow} />
      </mesh>
      <pointLight position={[0.18, 3.16, -0.85]} color="#F6C882" intensity={2.25 * bulbGlow} distance={6.6} decay={1.9} />
      <pointLight position={[-0.38, 2.35, -2.05]} color="#8EB2E2" intensity={1.25} distance={5.6} decay={2} />
    </group>
  );
};

export const DownpourCrosswalkBrokenUmbrellaSplashSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const carStreakX = -6.5 + ((time * 5.2) % 14.0);

  return (
    <group>
      <mesh position={[0, 9.6, -22]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#4C6284" />
      </mesh>
      <UrbanApartmentFacade pos={[-5.8, 3.8, -11.8]} width={10.8} height={7.6} seed={3905} isNight={true} floors={4} cols={5} />
      <UrbanApartmentFacade pos={[5.6, 3.8, -11.4]} width={10.4} height={7.6} seed={3906} isNight={true} floors={4} cols={4} />
      <OverheadWires y={5.4} spanX={16.0} zPositions={[-4.6, -8.2, -10.9]} sag={0.46} />
      <PainterlyTree pos={[-4.8, 0, -4.4]} seed={3915} mood="rainy" scale={1.15} time={time} />
      <PainterlyTree pos={[4.9, 0, -4.8]} seed={3916} mood="rainy" scale={1.08} time={time} />

      <Box size={[19.0, 0.26, 4.6]} pos={[0, -0.13, 1.0]} color="#758090" />
      <Box size={[19.0, 0.22, 7.6]} pos={[0, -0.21, -4.6]} color="#535E70" />
      <Box size={[19.0, 0.17, 0.24]} pos={[0, -0.04, -1.18]} color="#8C96A6" />

      {Array.from({ length: 7 }).map((_, zIdx) => (
        <Box
          key={`zebra-${zIdx}`}
          size={[2.35, 0.014, 0.42]}
          pos={[-0.25, -0.095, -1.78 - zIdx * 0.78]}
          color="#9CA4B2"
          shadow={false}
        />
      ))}

      <group position={[2.65, 0, -0.95]}>
        <Cyl r={0.075} h={3.85} pos={[0, 1.92, 0]} color="#343C4A" />
        <Box size={[0.34, 0.86, 0.26]} pos={[-0.22, 3.12, 0.08]} color="#282E38" />
        <mesh position={[-0.22, 3.34, 0.22]} layers={LAYER_FX}>
          <circleGeometry args={[0.09, 16]} />
          <meshBasicMaterial color="#E65D4E" />
        </mesh>
        <mesh position={[-0.22, 3.12, 0.22]} layers={LAYER_FX}>
          <circleGeometry args={[0.08, 16]} />
          <meshBasicMaterial color="#584638" />
        </mesh>
        <mesh position={[-0.22, 2.90, 0.22]} layers={LAYER_FX}>
          <circleGeometry args={[0.08, 16]} />
          <meshBasicMaterial color="#344B46" />
        </mesh>
      </group>

      <StreetLampProp pos={[-3.35, 0, -0.92]} rotY={0.2} height={4.4} lit={true} />
      <StreetLampProp pos={[4.45, 0, -6.85]} rotY={-2.8} height={4.4} lit={true} />

      <ProceduralNPC lane={[[-14.5, 0, -0.45], [14.5, 0, -0.45]]} speed={0.86} seed={3921} isBlank={true} time={time} />
      <ProceduralNPC lane={[[14.8, 0, -6.95], [-14.8, 0, -6.95]]} speed={0.92} seed={3922} isBlank={true} time={time} />
      <ProceduralNPC lane={[[-15.2, 0, -7.35], [15.2, 0, -7.35]]} speed={0.78} seed={3923} isBlank={true} time={time} />

      <group position={[carStreakX, 0.42, -3.45]}>
        <mesh layers={LAYER_FX}>
          <planeGeometry args={[2.8, 0.14]} />
          <meshBasicMaterial color="#E85A48" transparent opacity={0.46} />
        </mesh>
        <mesh position={[0, -0.18, 0]} layers={LAYER_FX}>
          <planeGeometry args={[2.2, 0.08]} />
          <meshBasicMaterial color="#F6C87A" transparent opacity={0.32} />
        </mesh>
      </group>

      <mesh position={[0.12, -0.092, -1.62]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.8, 0.72, 1]} layers={LAYER_FX}>
        <circleGeometry args={[0.92, 24]} />
        <meshBasicMaterial color="#D85B4A" transparent opacity={0.18} />
      </mesh>
      <mesh position={[-0.55, 0.008, 0.25]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.35, 0.65, 1]} layers={LAYER_FX}>
        <circleGeometry args={[0.64, 24]} />
        <meshBasicMaterial color="#E6BA78" transparent opacity={0.18} />
      </mesh>

      <group position={[-2.15, 0, 1.98]}>
        <Cyl r={0.14} h={0.68} pos={[0, 0.34, 0]} color="#7D453E" />
        <Cyl r={0.16} h={0.12} pos={[0, 0.70, 0]} color="#683934" />
        <Cyl r={0.06} h={0.10} pos={[0.16, 0.46, 0]} rot={[0, 0, Math.PI / 2]} color="#545C6A" />
      </group>
      <group position={[2.22, 0, 2.08]}>
        <Cyl r={0.09} h={0.86} pos={[0, 0.43, 0]} color="#343C4A" />
        <Box size={[0.19, 0.05, 0.19]} pos={[0, 0.72, 0]} color="#C2A060" />
      </group>
    </group>
  );
};
