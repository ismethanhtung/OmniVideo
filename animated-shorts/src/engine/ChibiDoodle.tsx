// VIP Pro Pure-2D Hand-Drawn Chibi Doodle Explainer Engine (0% WebGL — ultra-fast & cool on MacBook Air M1 8GB).
// Features:
// - Authentic SVG hand-drawn ink brush filter (stepped feTurbulence line boil)
// - Spring squash-and-stretch motion, natural blinking, talking bounce
// - Rich environmental micro-details (books, mugs, lamps, plants, slippers, light spill, sticky notes)
// - Character accessory system (round glasses, striped sleepcap, artist beret, sweat drops, thinking hand, blanket)
// - Comic callout tags with curved hand-drawn pointer arrows, digital clock HUD, crisp bottom subtitles.
import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont } from "@remotion/google-fonts/Montserrat";

const { fontFamily } = loadFont("normal", {
  weights: ["700", "800", "900"],
  subsets: ["latin", "vietnamese"],
});

export const INK = "#2b1e16";

// Stepped 6fps line-boil index for authentic hand-drawn animation charm
export const useBoil = (stepFrames = 5) => {
  const frame = useCurrentFrame();
  const step = Math.floor(frame / stepFrames);
  const dx = ((step * 17) % 3) - 1;
  const dy = ((step * 31) % 3) - 1;
  const rot = (((step * 13) % 5) - 2) * 0.25;
  return { frame, step, dx, dy, rot };
};

// Lightweight SVG Hand-Drawn Ink Brush Displacement Filter
export const HandDrawnDefs: React.FC<{ id?: string }> = ({ id = "ink-boil" }) => {
  const { step } = useBoil(5);
  return (
    <defs>
      <filter id={id} x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.018"
          numOctaves="1"
          seed={(step % 8) + 1}
          result="noise"
        />
        <feDisplacementMap
          in="SourceGraphic"
          in2="noise"
          scale="2.4"
          xChannelSelector="R"
          yChannelSelector="G"
        />
      </filter>
    </defs>
  );
};

// Main 16:9 Comic Panel Frame with white outer margin + thick hand-drawn dark-brown border
export const ComicFrame: React.FC<{
  bg?: string;
  dim?: number;
  children: React.ReactNode;
}> = ({ bg = "#ffffff", dim = 0, children }) => {
  const { dx, dy } = useBoil(5);
  return (
    <AbsoluteFill style={{ backgroundColor: "#ffffff", padding: "18px 24px" }}>
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          backgroundColor: bg,
          overflow: "hidden",
          border: `6px solid ${INK}`,
          borderRadius: `${6 + dx}px ${8 - dy}px ${7 + dy}px ${5 - dx}px`,
          boxSizing: "border-box",
        }}
      >
        {children}
        {dim > 0 ? (
          <AbsoluteFill
            style={{
              backgroundColor: `rgba(12, 22, 42, ${dim})`,
              pointerEvents: "none",
            }}
          />
        ) : null}
      </div>
    </AbsoluteFill>
  );
};

// Two Side-by-Side Comic Panels with spring pop-in for the right panel!
export const SplitComicFrame: React.FC<{
  leftBg?: string;
  rightBg?: string;
  left: React.ReactNode;
  right: React.ReactNode;
  rightDelay?: number;
}> = ({ leftBg = "#5b3b49", rightBg = "#4f5246", left, right, rightDelay = 34 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { dx, dy } = useBoil(5);
  const showRight = frame >= rightDelay;
  const rightScale = showRight
    ? spring({ frame: frame - rightDelay, fps, config: { damping: 12, stiffness: 200 } })
    : 0;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#ffffff",
        padding: "28px 54px 72px",
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 34,
      }}
    >
      <div
        style={{
          position: "relative",
          width: showRight ? "45%" : "48%",
          height: "88%",
          backgroundColor: leftBg,
          border: `6px solid ${INK}`,
          borderRadius: `${7 + dx}px ${5 - dy}px`,
          overflow: "hidden",
        }}
      >
        {left}
      </div>
      {showRight ? (
        <div
          style={{
            position: "relative",
            width: "45%",
            height: "88%",
            backgroundColor: rightBg,
            border: `6px solid ${INK}`,
            borderRadius: `${5 - dx}px ${8 + dy}px`,
            overflow: "hidden",
            transform: `scale(${rightScale})`,
          }}
        >
          {right}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// VIP Pro Cozy Room Background (wallpaper stripes, chest, books, succulent, framed art, slippers, light spill)
export const RoomBg: React.FC<{ doorOpen?: boolean; darkRoom?: boolean }> = ({
  doorOpen = true,
  darkRoom = false,
}) => (
  <svg
    viewBox="0 0 1232 684"
    preserveAspectRatio="none"
    style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
  >
    <HandDrawnDefs id="room-boil" />
    <g filter="url(#room-boil)">
      {/* Wall + subtle hand-drawn vertical wallpaper texture */}
      <rect x="0" y="0" width="1232" height="456" fill={darkRoom ? "#3b2c25" : "#624030"} />
      {Array.from({ length: 14 }).map((_, i) => (
        <line
          key={i}
          x1={i * 92 + 24}
          y1="0"
          x2={i * 92 + 24}
          y2="438"
          stroke={darkRoom ? "#33251f" : "#583829"}
          strokeWidth="12"
          opacity="0.45"
        />
      ))}

      {/* Baseboard + floor */}
      <rect x="0" y="438" width="1232" height="22" fill={darkRoom ? "#46515a" : "#788c99"} stroke={INK} strokeWidth="4" />
      <rect x="0" y="460" width="1232" height="224" fill={darkRoom ? "#4a555e" : "#71808a"} />
      {/* Subtle floorboard lines */}
      <line x1="0" y1="530" x2="1232" y2="530" stroke={darkRoom ? "#3d474f" : "#63727c"} strokeWidth="3" />
      <line x1="0" y1="605" x2="1232" y2="605" stroke={darkRoom ? "#3d474f" : "#63727c"} strokeWidth="3" />

      {/* Warm light spill across floor when door is open */}
      {doorOpen ? (
        <polygon points="847,460 1038,460 1165,684 710,684" fill="#fff5cc" opacity="0.22" />
      ) : null}

      {/* Left Wooden 8-Drawer Chest + rich tabletop props */}
      <g transform="translate(82, 255)">
        {/* Floor contact shadow */}
        <ellipse cx="122" cy="208" rx="134" ry="14" fill="rgba(20,14,10,0.32)" />
        {/* Stack of 2 books on far left */}
        <rect x="6" y="-22" width="52" height="12" rx="2" fill="#dc2626" stroke={INK} strokeWidth="4" />
        <rect x="10" y="-34" width="46" height="12" rx="2" fill="#eab308" stroke={INK} strokeWidth="4" />
        {/* Ceramic vase + multi-leaf succulent */}
        <ellipse cx="104" cy="-42" rx="34" ry="42" fill={darkRoom ? "#5a7284" : "#89aec7"} stroke={INK} strokeWidth="5" />
        <path d="M88,-62 Q92,-38 90,-22" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" opacity="0.45" fill="none" />
        <path
          d="M104,-82 Q76,-122 58,-128 M104,-82 Q90,-130 86,-148 M104,-82 Q112,-136 120,-150 M104,-82 Q132,-122 148,-126"
          stroke={darkRoom ? "#2f5732" : "#4b8b4b"}
          strokeWidth="12"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M104,-82 Q96,-116 98,-132 M104,-82 Q118,-112 130,-118"
          stroke={darkRoom ? "#3f6e42" : "#6db865"}
          strokeWidth="7"
          strokeLinecap="round"
          fill="none"
        />
        {/* Framed portrait photo */}
        <rect x="166" y="-84" width="68" height="82" fill="#a8a196" stroke={INK} strokeWidth="5" />
        <rect x="177" y="-73" width="46" height="60" fill="#d8d6b8" stroke={INK} strokeWidth="3" />
        <circle cx="200" cy="-48" r="10" fill="#8fa7b8" stroke={INK} strokeWidth="3" />
        <path d="M188,-16 Q200,-36 212,-16" fill="#8fa7b8" stroke={INK} strokeWidth="3" />

        {/* Chest body + beveled top */}
        <rect x="-8" y="-4" width="256" height="14" rx="4" fill={darkRoom ? "#4f3c29" : "#82623e"} stroke={INK} strokeWidth="5" />
        <rect x="0" y="8" width="240" height="198" rx="5" fill={darkRoom ? "#423222" : "#6d5234"} stroke={INK} strokeWidth="6" />
        <line x1="120" y1="8" x2="120" y2="206" stroke={INK} strokeWidth="5" />
        {[56, 106, 156].map((y) => (
          <line key={y} x1="0" y1={y} x2="240" y2={y} stroke={INK} strokeWidth="5" />
        ))}
        {[32, 81, 131, 181].map((y) => (
          <React.Fragment key={y}>
            <circle cx="60" cy={y} r="6" fill="#d4a76a" stroke={INK} strokeWidth="3" />
            <circle cx="180" cy={y} r="6" fill="#d4a76a" stroke={INK} strokeWidth="3" />
          </React.Fragment>
        ))}
      </g>

      {/* Cute house slippers sitting on the floor beside the chest */}
      <g transform="translate(342, 488)">
        <ellipse cx="0" cy="0" rx="22" ry="10" fill="#f7a8b8" stroke={INK} strokeWidth="4" />
        <ellipse cx="36" cy="10" rx="22" ry="10" fill="#f7a8b8" stroke={INK} strokeWidth="4" />
      </g>

      {/* Wall Light Switch near door */}
      <rect x="782" y="292" width="24" height="34" rx="4" fill="#e5e7eb" stroke={INK} strokeWidth="4" />
      <rect x="790" y="302" width="8" height="14" rx="2" fill="#9ca3af" stroke={INK} strokeWidth="2" />

      {/* Right Doorway */}
      <g transform="translate(825, 168)">
        <rect x="0" y="0" width="235" height="292" fill={darkRoom ? "#465564" : "#7e9eb8"} stroke={INK} strokeWidth="6" />
        <rect
          x="22"
          y="22"
          width="191"
          height="270"
          fill={doorOpen ? "#fff6d6" : "#3a4552"}
          stroke={INK}
          strokeWidth="5"
        />
        {doorOpen ? (
          <path d="M213,292 L248,292 L213,232 Z" fill="#c9744d" opacity="0.72" />
        ) : (
          <>
            <rect x="40" y="44" width="155" height="96" fill="none" stroke="#2c3540" strokeWidth="4" />
            <rect x="40" y="162" width="155" height="106" fill="none" stroke="#2c3540" strokeWidth="4" />
            <circle cx="182" cy="154" r="9" fill="#eab308" stroke={INK} strokeWidth="4" />
          </>
        )}
      </g>
    </g>
  </svg>
);

export type ChibiEyes = "lookUp" | "wide" | "happy" | "sleepy" | "bags" | "closed" | "shock";
export type ChibiMouth = "flat" | "open" | "grin" | "o" | "frown" | "drool" | "talk";
export type ChibiProp = "none" | "switch" | "pillow" | "both";
export type ChibiHat = "none" | "sleepcap" | "beret";
export type ChibiArmPose = "down" | "think" | "wave" | "cheer";

// VIP Pro Hand-Drawn Chibi Girl Narrator (blinking, squash-and-stretch, glasses, hats, arm poses, sweat!)
export const ChibiGirl: React.FC<{
  x?: number;
  y?: number;
  scale?: number;
  eyes?: ChibiEyes;
  mouth?: ChibiMouth;
  prop?: ChibiProp;
  hat?: ChibiHat;
  glasses?: boolean;
  armPose?: ChibiArmPose;
  sweat?: boolean;
  blanket?: boolean;
  darkTint?: boolean;
  shockBurst?: boolean;
}> = ({
  x = 616,
  y = 408,
  scale = 1,
  eyes = "lookUp",
  mouth = "flat",
  prop = "none",
  hat = "none",
  glasses = false,
  armPose = "down",
  sweat = false,
  blanket = false,
  darkTint = false,
  shockBurst = false,
}) => {
  const { frame, dx, dy, rot } = useBoil(4);
  const LINE = "#45240b"; // warm dark-chocolate outline matching reference
  const HAIR = darkTint ? "#543214" : "#6a4019";
  const HAIR_HI = darkTint ? "#73471f" : "#9c6428";
  const SWEATER = darkTint ? "#2466b0" : "#2b7cd3";
  const SKIRT = darkTint ? "#d6a042" : "#f4b856";
  const skin = darkTint ? "#c4dcf2" : "#ffffff";
  const isBlinking = frame % 96 < 4 && eyes !== "closed" && eyes !== "happy" && eyes !== "shock";
  const activeEyes: ChibiEyes = isBlinking ? "closed" : eyes;
  const talkOpen = mouth === "talk" ? Math.floor(frame / 4) % 2 === 0 : false;
  const activeMouth = mouth === "talk" ? (talkOpen ? "open" : "flat") : mouth;
  const talkBounce =
    mouth === "talk" || mouth === "grin"
      ? Math.sin(frame * 0.45) * 0.022
      : Math.sin(frame * 0.14) * 0.01;
  const sweatY = (frame * 2.4) % 36;
  const propWave = Math.sin(frame * 0.35) * 7;

  return (
    <svg
      viewBox="0 0 1232 684"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}
    >
      <HandDrawnDefs id="chibi-boil" />
      <g
        filter="url(#chibi-boil)"
        transform={`translate(${x + dx}, ${y + dy}) rotate(${rot}) scale(${scale * (1 - talkBounce * 0.45)}, ${scale * (1 + talkBounce)})`}
      >
        {/* 1. Back A-line Fluffy Bell Hair with scalloped curls (pixel-faithful silhouette!) */}
        <path
          d="M-112,-196 C-168,-168 -196,-88 -216,-4 C-238,68 -282,118 -260,174 C-244,212 -198,216 -170,196 C-152,226 -112,232 -86,204 L86,204 C112,232 152,226 170,196 C198,216 244,212 260,174 C282,118 238,68 216,-4 C196,-88 168,-168 112,-196 C58,-228 -58,-228 -112,-196 Z"
          fill={HAIR}
          stroke={LINE}
          strokeWidth="9"
          strokeLinejoin="round"
        />

        {/* Cute 2-leaf top-left cowlick */}
        <path
          d="M-68,-204 C-102,-232 -128,-216 -108,-196 C-92,-182 -68,-190 -62,-200 C-74,-236 -48,-248 -36,-218 C-30,-204 -46,-196 -62,-200 Z"
          fill={HAIR}
          stroke={LINE}
          strokeWidth="8"
          strokeLinejoin="round"
        />

        {/* Two warm amber curved hair highlight pills on upper-right slope */}
        <path
          d="M92,-172 Q132,-142 156,-92"
          stroke={HAIR_HI}
          strokeWidth="14"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M170,-56 Q178,-36 182,-18"
          stroke={HAIR_HI}
          strokeWidth="12"
          strokeLinecap="round"
          fill="none"
        />

        {/* 2. Petite Chibi Body (narrow ~0.55x head width, ribbed double-V-neck cobalt sweater + pleated mustard skirt) */}
        <g transform="translate(0, 114)">
          {blanket ? (
            <path
              d="M-132,-8 Q-158,82 -136,195 L136,195 Q158,82 132,-8 Q0,20 -132,-8 Z"
              fill="#7eb6d9"
              stroke={LINE}
              strokeWidth="8"
              strokeLinejoin="round"
            />
          ) : (
            <>
              {/* Mustard pleated skirt */}
              <path
                d="M-76,128 L76,128 L88,198 L-88,198 Z"
                fill={SKIRT}
                stroke={LINE}
                strokeWidth="8"
                strokeLinejoin="round"
              />
              {[-46, -16, 16, 46].map((px) => (
                <line key={px} x1={px} y1="132" x2={px * 1.12} y2="195" stroke={LINE} strokeWidth="6" strokeLinecap="round" />
              ))}

              {/* Cute white mitten hands peeking below sleeves */}
              {armPose === "down" ? (
                <>
                  <path
                    d="M-98,128 C-112,152 -102,174 -80,174 C-66,174 -60,156 -66,134 Z"
                    fill={skin}
                    stroke={LINE}
                    strokeWidth="7"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M98,128 C112,152 102,174 80,174 C66,174 60,156 66,134 Z"
                    fill={skin}
                    stroke={LINE}
                    strokeWidth="7"
                    strokeLinejoin="round"
                  />
                </>
              ) : null}

              {/* Cobalt blue sweater torso + slim hanging sleeves */}
              <path
                d="M-56,2 C-82,16 -98,74 -106,132 L-72,136 L-64,90 L-72,132 L72,132 L64,90 L72,136 L106,132 C98,74 82,16 56,2 Z"
                fill={SWEATER}
                stroke={LINE}
                strokeWidth="8"
                strokeLinejoin="round"
              />
              {/* Inner sleeve crease lines */}
              <path d="M-64,46 L-72,128" stroke={LINE} strokeWidth="6" strokeLinecap="round" />
              <path d="M64,46 L72,128" stroke={LINE} strokeWidth="6" strokeLinecap="round" />

              {/* Double-line ribbed V-neck collar */}
              <path d="M-28,2 L0,42 L28,2" fill={skin} stroke={LINE} strokeWidth="7" strokeLinejoin="round" />
              <path d="M-38,2 L0,56 L38,2" fill="none" stroke={LINE} strokeWidth="6" strokeLinejoin="round" />

              {/* Expressive raised arm poses */}
              {armPose === "think" ? (
                <>
                  <path d="M72,58 Q106,18 48,-24" fill="none" stroke={SWEATER} strokeWidth="28" strokeLinecap="round" />
                  <path d="M72,58 Q106,18 48,-24" fill="none" stroke={LINE} strokeWidth="8" strokeLinecap="round" />
                  <ellipse cx="42" cy="-28" rx="20" ry="16" fill={skin} stroke={LINE} strokeWidth="7" />
                </>
              ) : armPose === "cheer" ? (
                <>
                  <ellipse cx="-116" cy="-16" rx="20" ry="17" fill={skin} stroke={LINE} strokeWidth="7" />
                  <ellipse cx="116" cy="-16" rx="20" ry="17" fill={skin} stroke={LINE} strokeWidth="7" />
                </>
              ) : null}
            </>
          )}
        </g>

        {/* 3. Plump Mochi-Cheek Face (narrower temples, wide chubby cheeks, soft gentle chin!) */}
        <path
          d="M-118,-108 C-146,-42 -164,28 -148,74 C-132,118 -62,128 0,128 C62,128 132,118 148,74 C164,28 146,-42 118,-108 C88,-168 -88,-168 -118,-108 Z"
          fill={skin}
          stroke={LINE}
          strokeWidth="8"
          strokeLinejoin="round"
        />

        {/* Soft Pastel Pink Horizontal Oval Cheeks */}
        <ellipse cx="-108" cy="42" rx="25" ry="12" fill="#f9b4be" opacity="0.9" />
        <ellipse cx="108" cy="42" rx="25" ry="12" fill="#f9b4be" opacity="0.9" />

        {/* 4. HUGE Expressive Eyes (tucked right under the curved bangs!) */}
        {activeEyes === "happy" ? (
          <>
            <path d="M-96,-14 Q-62,-48 -28,-14" fill="none" stroke={LINE} strokeWidth="9" strokeLinecap="round" />
            <path d="M28,-14 Q62,-48 96,-14" fill="none" stroke={LINE} strokeWidth="9" strokeLinecap="round" />
          </>
        ) : activeEyes === "closed" ? (
          <>
            <path d="M-94,-10 Q-62,6 -30,-10" fill="none" stroke={LINE} strokeWidth="8" strokeLinecap="round" />
            <path d="M30,-10 Q62,6 94,-10" fill="none" stroke={LINE} strokeWidth="8" strokeLinecap="round" />
          </>
        ) : (
          <>
            {activeEyes === "bags" ? (
              <>
                <ellipse cx="-62" cy="22" rx="46" ry="20" fill="#475569" opacity="0.48" />
                <ellipse cx="62" cy="22" rx="46" ry="20" fill="#475569" opacity="0.48" />
              </>
            ) : null}
            {/* Big slightly-oval round eyes with thick warm-brown ink */}
            <ellipse cx="-62" cy="-16" rx={activeEyes === "shock" ? 48 : 45} ry={activeEyes === "shock" ? 46 : 43} fill="#ffffff" stroke={LINE} strokeWidth="10" />
            <ellipse cx="62" cy="-16" rx={activeEyes === "shock" ? 48 : 45} ry={activeEyes === "shock" ? 46 : 43} fill="#ffffff" stroke={LINE} strokeWidth="10" />
            {/* Small vertical-oval dark-brown pupils (exact cute clueless expression!) */}
            <ellipse
              cx={activeEyes === "lookUp" ? -56 : -62}
              cy={activeEyes === "lookUp" ? -28 : -16}
              rx={activeEyes === "shock" ? 7 : 8}
              ry={activeEyes === "shock" ? 9 : 11}
              fill={LINE}
            />
            <ellipse
              cx={activeEyes === "lookUp" ? 56 : 62}
              cy={activeEyes === "lookUp" ? -28 : -16}
              rx={activeEyes === "shock" ? 7 : 8}
              ry={activeEyes === "shock" ? 9 : 11}
              fill={LINE}
            />
            {activeEyes === "sleepy" || activeEyes === "bags" ? (
              <>
                <path d="M-110,-24 L-16,-18 L-16,-64 L-110,-64 Z" fill={skin} />
                <path d="M16,-18 L110,-24 L110,-64 L16,-64 Z" fill={skin} />
                <line x1="-108" y1="-24" x2="-18" y2="-18" stroke={LINE} strokeWidth="8" strokeLinecap="round" />
                <line x1="18" y1="-18" x2="108" y2="-24" stroke={LINE} strokeWidth="8" strokeLinecap="round" />
              </>
            ) : null}
          </>
        )}

        {/* Short soft curved eyebrows peeking just above eyes */}
        <path d="M-86,-72 Q-70,-82 -56,-76" fill="none" stroke={LINE} strokeWidth="7" strokeLinecap="round" />
        <path d="M56,-76 Q70,-82 86,-72" fill="none" stroke={LINE} strokeWidth="7" strokeLinecap="round" />

        {/* 5. Soft Chunky Curved Front Bangs overlapping forehead & cheek sides */}
        <path
          d="M-164,-12 C-152,-84 -116,-142 -78,-172 C-86,-134 -88,-102 -80,-86 C-52,-68 -18,-62 12,-70 C28,-60 56,-62 72,-78 C86,-116 96,-142 104,-162 C136,-116 156,-42 164,12 C164,-122 106,-210 0,-210 C-106,-210 -164,-122 -164,-12 Z"
          fill={HAIR}
          stroke={LINE}
          strokeWidth="8"
          strokeLinejoin="round"
        />
        {/* Inner side hair strands gently framing cheeks */}
        <path d="M-156,12 Q-166,58 -148,96" fill="none" stroke={LINE} strokeWidth="8" strokeLinecap="round" />
        <path d="M156,12 Q166,58 148,96" fill="none" stroke={LINE} strokeWidth="8" strokeLinecap="round" />

        {/* Optional Round Glasses with lens glint */}
        {glasses ? (
          <g stroke={LINE} strokeWidth="6" fill="rgba(255,255,255,0.16)">
            <circle cx="-62" cy="-16" r="52" />
            <circle cx="62" cy="-16" r="52" />
            <line x1="-10" y1="-18" x2="10" y2="-18" />
            <line x1="-114" y1="-22" x2="-148" y2="-30" />
            <line x1="114" y1="-22" x2="148" y2="-30" />
            <line x1="-84" y1="-42" x2="-70" y2="-28" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" opacity="0.7" />
            <line x1="40" y1="-42" x2="54" y2="-28" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" opacity="0.7" />
          </g>
        ) : null}

        {/* Optional Hats (sleepcap / beret) */}
        {hat === "sleepcap" ? (
          <g transform="translate(0, -198)">
            <path d="M-112,14 Q-42,-115 122,-62 Q82,-8 108,16 Z" fill="#60a5fa" stroke={LINE} strokeWidth="8" strokeLinejoin="round" />
            <path d="M-120,16 Q0,-6 116,16 L110,40 Q0,18 -114,40 Z" fill="#ffffff" stroke={LINE} strokeWidth="7" />
            <circle cx="128" cy="-60" r="24" fill="#ffffff" stroke={LINE} strokeWidth="7" />
          </g>
        ) : hat === "beret" ? (
          <g transform="translate(-12, -206) rotate(-8)">
            <ellipse cx="0" cy="0" rx="122" ry="42" fill="#b91c1c" stroke={LINE} strokeWidth="8" />
            <line x1="0" y1="-42" x2="6" y2="-64" stroke={LINE} strokeWidth="8" strokeLinecap="round" />
          </g>
        ) : null}

        {/* Cute Small Warm-Brown Mouth */}
        {activeMouth === "grin" ? (
          <path d="M-34,48 Q0,104 34,48 Z" fill="#c94a4a" stroke={LINE} strokeWidth="7" strokeLinejoin="round" />
        ) : activeMouth === "open" ? (
          <ellipse cx="0" cy="64" rx="20" ry="15" fill="#c94a4a" stroke={LINE} strokeWidth="7" />
        ) : activeMouth === "o" ? (
          <circle cx="0" cy="64" r="14" fill="#c94a4a" stroke={LINE} strokeWidth="7" />
        ) : activeMouth === "frown" ? (
          <path d="M-20,72 Q0,58 20,72" fill="none" stroke={LINE} strokeWidth="7" strokeLinecap="round" />
        ) : activeMouth === "drool" ? (
          <>
            <path d="M-20,52 Q0,84 20,52 Z" fill="#c94a4a" stroke={LINE} strokeWidth="7" />
            <path d="M12,68 Q22,102 10,114 Q0,102 8,72" fill="#93c5fd" stroke={LINE} strokeWidth="4" />
          </>
        ) : (
          <path d="M-18,66 Q0,62 18,66" fill="none" stroke={LINE} strokeWidth="7" strokeLinecap="round" />
        )}

        {/* Animated Sweat Drop */}
        {sweat ? (
          <path
            d={`M148,${-102 + sweatY} Q164,${-72 + sweatY} 148,${-58 + sweatY} Q132,${-72 + sweatY} 148,${-102 + sweatY} Z`}
            fill="#93c5fd"
            stroke={LINE}
            strokeWidth="5"
          />
        ) : null}

        {/* Props: Nintendo Switch & Fluffy Yellow Pillow */}
        {prop === "switch" || prop === "both" ? (
          <g transform={`translate(-186, ${142 + propWave}) rotate(${-24 + propWave * 0.5})`}>
            <rect x="-56" y="-34" width="24" height="68" rx="10" fill="#ef4444" stroke={LINE} strokeWidth="6" />
            <rect x="32" y="-34" width="24" height="68" rx="10" fill="#38bdf8" stroke={LINE} strokeWidth="6" />
            <rect x="-32" y="-34" width="64" height="68" fill="#1e293b" stroke={LINE} strokeWidth="6" />
            <rect x="-24" y="-24" width="48" height="48" fill="#38bdf8" opacity="0.45" />
            <circle cx="-44" cy="-12" r="5" fill={LINE} />
            <circle cx="44" cy="12" r="5" fill={LINE} />
          </g>
        ) : null}

        {prop === "pillow" || prop === "both" ? (
          <g transform={`translate(192, ${118 - propWave}) rotate(${12 - propWave * 0.4})`}>
            <path
              d="M-76,-94 Q0,-72 76,-94 Q94,0 84,94 Q0,76 -84,94 Q-94,0 -76,-94 Z"
              fill="#e8c342"
              stroke={LINE}
              strokeWidth="7"
              strokeLinejoin="round"
            />
            <path d="M-40,-38 Q0,-24 40,-38" stroke="#c89e28" strokeWidth="5" fill="none" strokeLinecap="round" />
          </g>
        ) : null}

        {/* Yellow Comic Shock Burst */}
        {shockBurst ? (
          <g transform="translate(232, -168)">
            <polygon
              points="0,-58 24,-10 74,-30 36,16 64,58 8,28 -20,60 -10,8 -56,-18 -6,-18"
              fill="#fde047"
              stroke={LINE}
              strokeWidth="6"
              strokeLinejoin="round"
            />
          </g>
        ) : null}
      </g>
    </svg>
  );
};

// VIP Pro White Blob Clock-Man (spring bounce, expressive brows, sweat, working belly clock!)
export const BlobClockMan: React.FC<{
  x?: number;
  y?: number;
  scale?: number;
  clockColor?: string;
  eyes?: "happy" | "tired" | "shock";
  spinSpeed?: number;
  popIn?: boolean;
}> = ({
  x = 616,
  y = 430,
  scale = 1,
  clockColor = "#ea7b28",
  eyes = "happy",
  spinSpeed = 1,
  popIn = false,
}) => {
  const { frame, dx, dy } = useBoil(5);
  const { fps } = useVideoConfig();
  const pop = popIn
    ? spring({ frame, fps, config: { damping: 11, stiffness: 180 } })
    : 1;
  const minuteDeg = (frame * 7 * spinSpeed) % 360;
  const hourDeg = (frame * 1.4 * spinSpeed) % 360;
  const bounce = Math.sin(frame * 0.22) * 0.02;

  return (
    <svg
      viewBox="0 0 1232 684"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}
    >
      <HandDrawnDefs id="blob-boil" />
      <g
        filter="url(#blob-boil)"
        transform={`translate(${x + dx}, ${y + dy}) scale(${scale * pop * (1 - bounce * 0.4)}, ${scale * pop * (1 + bounce)})`}
      >
        {/* Arms */}
        <path d="M-85,40 Q-148,105 -122,165" fill="none" stroke="#ffffff" strokeWidth="36" strokeLinecap="round" />
        <path d="M-85,40 Q-148,105 -122,165" fill="none" stroke={INK} strokeWidth="9" strokeLinecap="round" />
        <path d="M85,40 Q148,105 122,165" fill="none" stroke="#ffffff" strokeWidth="36" strokeLinecap="round" />
        <path d="M85,40 Q148,105 122,165" fill="none" stroke={INK} strokeWidth="9" strokeLinecap="round" />

        {/* Torso */}
        <path
          d="M-92,18 C-110,120 -95,250 -85,265 L85,265 C95,250 110,120 92,18 Z"
          fill="#ffffff"
          stroke={INK}
          strokeWidth="9"
          strokeLinejoin="round"
        />

        {/* Head */}
        <ellipse cx="0" cy="-120" rx="115" ry="125" fill="#ffffff" stroke={INK} strokeWidth="9" />

        {/* Red tick blush /// */}
        <g stroke="#e05252" strokeWidth="4" strokeLinecap="round">
          <line x1="-82" y1="-98" x2="-76" y2="-86" />
          <line x1="-72" y1="-98" x2="-66" y2="-86" />
          <line x1="66" y1="-98" x2="72" y2="-86" />
          <line x1="76" y1="-98" x2="82" y2="-86" />
        </g>

        {/* Eyes & Shock Lines */}
        {eyes === "shock" ? (
          <>
            <circle cx="-42" cy="-130" r="24" fill="#ffffff" stroke={INK} strokeWidth="7" />
            <circle cx="42" cy="-130" r="24" fill="#ffffff" stroke={INK} strokeWidth="7" />
            <circle cx="-42" cy="-130" r="6" fill={INK} />
            <circle cx="42" cy="-130" r="6" fill={INK} />
            <ellipse cx="0" cy="-76" rx="22" ry="26" fill="#c94a4a" stroke={INK} strokeWidth="7" />
            {/* Orange shock ticks near head */}
            <line x1="125" y1="-195" x2="158" y2="-218" stroke="#f97316" strokeWidth="10" strokeLinecap="round" />
            <line x1="138" y1="-156" x2="176" y2="-160" stroke="#f97316" strokeWidth="10" strokeLinecap="round" />
          </>
        ) : eyes === "tired" ? (
          <>
            <path d="M-64,-128 Q-42,-142 -20,-128" fill="none" stroke={INK} strokeWidth="7" strokeLinecap="round" />
            <path d="M20,-128 Q42,-142 64,-128" fill="none" stroke={INK} strokeWidth="7" strokeLinecap="round" />
            <line x1="-18" y1="-78" x2="18" y2="-78" stroke={INK} strokeWidth="7" strokeLinecap="round" />
            <path d="M-92,-76 Q-84,-52 -92,-46 Q-100,-52 -92,-76 Z" fill="#93c5fd" stroke={INK} strokeWidth="3" />
          </>
        ) : (
          <>
            <circle cx="-44" cy="-128" r="8" fill={INK} />
            <circle cx="44" cy="-128" r="8" fill={INK} />
            <path d="M-14,-82 Q0,-68 14,-82" fill="none" stroke={INK} strokeWidth="6" strokeLinecap="round" />
          </>
        )}

        {/* Working Belly Clock */}
        <g transform="translate(0, 118)">
          <circle cx="0" cy="0" r="68" fill={clockColor} stroke={INK} strokeWidth="8" />
          <circle cx="0" cy="0" r="50" fill="#ffffff" stroke={INK} strokeWidth="6" />
          {[0, 90, 180, 270].map((deg) => (
            <line key={deg} x1="0" y1="-42" x2="0" y2="-34" stroke={INK} strokeWidth="5" transform={`rotate(${deg})`} />
          ))}
          <line x1="0" y1="0" x2="0" y2="-24" stroke={INK} strokeWidth="7" strokeLinecap="round" transform={`rotate(${hourDeg})`} />
          <line x1="0" y1="0" x2="0" y2="-36" stroke="#dc2626" strokeWidth="5" strokeLinecap="round" transform={`rotate(${minuteDeg})`} />
          <circle cx="0" cy="0" r="6" fill={INK} />
        </g>
      </g>
    </svg>
  );
};

// VIP Pro Cute Anthropomorphic Organ wearing Wristwatch (kicking legs + sparkles + mini bubble!)
export const OrganCharacter: React.FC<{
  kind: "pancreas" | "kidney";
  x: number;
  y: number;
  label: string;
  bubble?: string;
}> = ({ kind, x, y, label, bubble }) => {
  const { dx, dy, frame } = useBoil(4);
  const fill = kind === "pancreas" ? "#f2b5a8" : "#9c4138";
  const bounce = Math.sin(frame * 0.28 + (kind === "kidney" ? 1.5 : 0)) * 7;
  const legSwing = Math.sin(frame * 0.32) * 14;

  return (
    <g transform={`translate(${x + dx}, ${y + dy + bounce})`}>
      {/* Motion lines */}
      <path d="M-138,55 Q-158,15 -132,-25" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      <path d="M138,55 Q158,15 132,-25" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />

      {/* Cute stubby kicking legs */}
      <line x1="-36" y1="126" x2={-42 + legSwing} y2="164" stroke={INK} strokeWidth="9" strokeLinecap="round" />
      <line x1="36" y1="126" x2={42 - legSwing} y2="164" stroke={INK} strokeWidth="9" strokeLinecap="round" />

      {/* Body */}
      <ellipse cx="0" cy="0" rx="108" ry="132" fill={fill} stroke={INK} strokeWidth="8" />
      {/* Subtle sheen highlight */}
      <ellipse cx="-48" cy="-62" rx="18" ry="30" fill="#ffffff" opacity="0.24" transform="rotate(-24 -48 -62)" />

      {/* Head label circle */}
      <circle cx="0" cy="-126" r="34" fill="#ffffff" stroke={INK} strokeWidth="6" />
      <text x="0" y="-116" textAnchor="middle" fontFamily={fontFamily} fontWeight="900" fontSize="24" fill={INK}>
        {label}
      </text>

      {/* Cute eyes & blush & smile */}
      <circle cx="-38" cy="-34" r="21" fill="#ffffff" stroke={INK} strokeWidth="6" />
      <circle cx="38" cy="-34" r="21" fill="#ffffff" stroke={INK} strokeWidth="6" />
      <circle cx="-36" cy="-34" r="8" fill={INK} />
      <circle cx="40" cy="-34" r="8" fill={INK} />
      <circle cx="-40" cy="-38" r="3" fill="#ffffff" />
      <circle cx="36" cy="-38" r="3" fill="#ffffff" />
      <ellipse cx="-66" cy="-4" rx="14" ry="7" fill="#f472b6" opacity="0.55" />
      <ellipse cx="66" cy="-4" rx="14" ry="7" fill="#f472b6" opacity="0.55" />
      <path d="M-16,16 Q0,36 16,16" fill="none" stroke={INK} strokeWidth="6" strokeLinecap="round" />

      {/* Stick arm raising a Wristwatch! */}
      <g transform={kind === "pancreas" ? "translate(98, 20)" : "translate(-98, 20)"}>
        <line x1="0" y1="0" x2={kind === "pancreas" ? 44 : -44} y2="-40" stroke={INK} strokeWidth="8" strokeLinecap="round" />
        <g transform={`translate(${kind === "pancreas" ? 48 : -48}, -44)`}>
          <rect x="-10" y="-36" width="20" height="72" rx="6" fill="#a855f7" stroke={INK} strokeWidth="4" />
          <circle cx="0" cy="0" r="23" fill="#ffffff" stroke={INK} strokeWidth="5" />
          <line x1="0" y1="0" x2="0" y2="-13" stroke={INK} strokeWidth="4" strokeLinecap="round" />
          <line x1="0" y1="0" x2="11" y2="5" stroke="#dc2626" strokeWidth="4" strokeLinecap="round" />
        </g>
      </g>

      {/* Mini speech bubble */}
      {bubble ? (
        <g transform={`translate(${kind === "pancreas" ? -110 : 110}, -155)`}>
          <rect x="-68" y="-26" width="136" height="42" rx="14" fill="#fef3c7" stroke={INK} strokeWidth="5" />
          <text x="0" y="2" textAnchor="middle" fontFamily={fontFamily} fontWeight="800" fontSize="18" fill={INK}>
            {bubble}
          </text>
        </g>
      ) : null}
    </g>
  );
};

// Digital Clock Badge (e.g. "00:13", "08:42") with spring entrance
export const DigitalClockBadge: React.FC<{ time: string }> = ({ time }) => {
  const { frame, dx } = useBoil(6);
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14, stiffness: 220 } });
  return (
    <div
      style={{
        position: "absolute",
        left: 34 + dx,
        top: 28,
        backgroundColor: "#f5d24e",
        border: `5px solid ${INK}`,
        borderRadius: 6,
        padding: "6px 18px",
        fontFamily,
        fontWeight: 900,
        fontSize: 38,
        color: INK,
        letterSpacing: 1,
        transform: `scale(${s})`,
      }}
    >
      {time}
    </div>
  );
};

// Spring-Animated Comic Callout Tag with optional hand-drawn curved pointer arrow!
export const ComicTag: React.FC<{
  text: string;
  left?: number;
  right?: number;
  top: number;
  bg?: string;
  delay?: number;
  arrow?: "down-right" | "down-left" | "none";
}> = ({ text, left, right, top, bg = "#f5c249", delay = 0, arrow = "none" }) => {
  const { frame, dy } = useBoil(5);
  const { fps } = useVideoConfig();
  if (frame < delay) return null;
  const s = spring({ frame: frame - delay, fps, config: { damping: 12, stiffness: 240 } });

  return (
    <div
      style={{
        position: "absolute",
        left,
        right,
        top: top + dy,
        transform: `scale(${s})`,
        transformOrigin: "center center",
      }}
    >
      <div
        style={{
          backgroundColor: bg,
          border: `5px solid ${INK}`,
          borderRadius: 12,
          padding: "8px 20px",
          fontFamily,
          fontWeight: 900,
          fontSize: 29,
          color: INK,
          boxShadow: "0 4px 0 rgba(43,30,22,0.28)",
        }}
      >
        {text}
      </div>
      {arrow !== "none" ? (
        <svg
          width="66"
          height="54"
          viewBox="0 0 66 54"
          style={{
            position: "absolute",
            top: "98%",
            left: arrow === "down-right" ? "58%" : "10%",
            overflow: "visible",
          }}
        >
          {arrow === "down-right" ? (
            <path d="M6,4 Q16,34 52,44 M38,34 L54,45 L38,50" fill="none" stroke={bg} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          ) : (
            <path d="M58,4 Q48,34 12,44 M26,34 L10,45 L26,50" fill="none" stroke={bg} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          )}
        </svg>
      ) : null}
    </div>
  );
};

// Crisp Bottom Vietnamese Comic Subtitles
export const ComicSubtitle: React.FC<{ text: string }> = ({ text }) => {
  const { width } = useVideoConfig();
  const scale = width / 1280;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          left: 60 * scale,
          right: 60 * scale,
          bottom: 32 * scale,
          textAlign: "center",
        }}
      >
        <span
          style={{
            fontFamily,
            fontWeight: 800,
            fontSize: 34 * scale,
            lineHeight: 1.25,
            color: "#ffffff",
            WebkitTextStroke: `${7 * scale}px #1a120d`,
            paintOrder: "stroke fill",
            textShadow: `0 ${3 * scale}px ${6 * scale}px rgba(0,0,0,0.45)`,
          }}
        >
          {text}
        </span>
      </div>
    </AbsoluteFill>
  );
};
