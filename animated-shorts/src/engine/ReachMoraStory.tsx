import React from "react";
import { useCurrentFrame } from "remotion";
import { M, clamp, lerp } from "./MotionKit";
import {
  ChapterCard,
  LocationTag,
  LowerThird,
  PolaroidFreeze,
  PopLabel,
  RMCamera,
  RMNightLighting,
  RM_COLORS,
  RM_INK,
  RM_LW,
  ReachMoraPuppet,
  RedMarkerRing,
  RubberStamp,
  type RMEmotion,
  type RMPose,
  rmColor,
} from "./ReachMora2D";

const SKIN_MAP: Record<string, string> = {
  light: "#FADAC1",
  fair: "#F6CEB0",
  tan: "#DFA97B",
  olive: "#C89B6E",
  brown: "#9A6744",
  dark: "#6B4229",
};

const mapEmotion = (e?: string): RMEmotion => {
  switch (e) {
    case "happy":
    case "smile":
      return "happy";
    case "smug":
    case "confident":
      return "smug";
    case "shocked":
      return "shocked";
    case "nervous":
    case "worried":
    case "embarrassed":
      return "nervous";
    case "sad":
    case "tired":
      return "sad";
    case "angry":
      return "angry";
    case "thinking":
      return "thinking";
    case "excited":
      return "excited";
    case "greedy":
      return "greedy";
    default:
      return "neutral";
  }
};

const mapPose = (p?: string): RMPose => {
  switch (p) {
    case "present":
    case "present_left":
    case "hold":
      return "present";
    case "explain":
      return "explain";
    case "think":
      return "think";
    case "celebrate":
    case "wave":
      return "celebrate";
    case "shrug":
      return "shrug";
    case "point":
      return "point";
    case "facepalm":
      return "facepalm";
    case "stressed":
      return "stressed";
    case "arms_crossed":
      return "arms_crossed";
    default:
      return "idle";
  }
};

export interface CastDef {
  skin?: string;
  outfit?: "suit" | "hoodie" | "sweater" | "dress" | "tshirt";
  color?: string;
  tie?: string;
  hair?: "short" | "slick" | "bun" | "long" | "curly" | "bald";
  hair_col?: string;
  hat?: "none" | "fedora" | "cap";
  hat_col?: string;
  glasses?: boolean;
  moustache?: boolean;
  beard?: boolean;
}

export interface StoryJson {
  title: string;
  mood?: string;
  cast: Record<string, CastDef>;
  shots: Array<Record<string, any>>;
}

// ── Reusable Hand-Drawn ReachMora Icons ──────────────────────────────────────
const RMIcon: React.FC<{
  name: string;
  x: number;
  y: number;
  scale?: number;
  top?: string;
  text?: string;
  n?: number;
}> = ({ name, x, y, scale = 1, top, text, n = 1 }) => {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {name === "marshmallow" && (
        <g>
          {/* Ceramic Plate */}
          <ellipse cx={0} cy={44} rx={118} ry={30} fill="#E2E8F0" stroke={RM_INK} strokeWidth={7} />
          <ellipse cx={0} cy={38} rx={92} ry={20} fill="#FFFFFF" stroke={RM_INK} strokeWidth={4} />
          {/* 1 or 2 Fluffy White Marshmallows */}
          {(n >= 2 ? [-42, 42] : [0]).map((mx, i) => (
            <g key={i} transform={`translate(${mx}, -12)`}>
              <rect x={-42} y={-44} width={84} height={78} rx={22} fill="#FFFDF7" stroke={RM_INK} strokeWidth={7} />
              <ellipse cx={0} cy={-38} rx={38} ry={14} fill="#FFFFFF" stroke={RM_INK} strokeWidth={5} />
              <path d="M 18 -26 Q 36 -26 36 24" fill="none" stroke="#E2E8F0" strokeWidth={10} strokeLinecap="round" />
            </g>
          ))}
        </g>
      )}
      {name === "brain" && (
        <g>
          <path
            d="M -70 30 C -115 20, -118 -55, -72 -75 C -58 -118, 12 -118, 22 -84 C 78 -110, 125 -50, 96 15 C 115 58, 55 85, 8 68 C -30 92, -88 70, -70 30 Z"
            fill="#FF9EB5"
            stroke={RM_INK}
            strokeWidth={8}
            strokeLinejoin="round"
          />
          <path d="M -52 -35 Q -15 -55 5 -25 M -40 15 Q -5 -5 30 18 M 35 -45 Q 65 -20 55 15" fill="none" stroke={RM_INK} strokeWidth={6} strokeLinecap="round" />
        </g>
      )}
      {name === "money" && (
        <g>
          <rect x={-115} y={-62} width={230} height={124} rx={14} fill="#5FCB72" stroke={RM_INK} strokeWidth={8} />
          <rect x={-95} y={-44} width={190} height={88} rx={8} fill="#86EFAC" stroke={RM_INK} strokeWidth={5} />
          <circle cx={0} cy={0} r={34} fill="#5FCB72" stroke={RM_INK} strokeWidth={5} />
          <text x={0} y={16} textAnchor="middle" fontFamily="'Montserrat', sans-serif" fontWeight={900} fontSize={48} fill={RM_INK}>$</text>
        </g>
      )}
      {name === "coins" && (
        <g>
          {[42, 14, -14, -42].map((cy, i) => (
            <g key={i} transform={`translate(${(i % 2) * 8 - 4}, ${cy})`}>
              <ellipse cx={0} cy={0} rx={78} ry={24} fill={RM_COLORS.gold} stroke={RM_INK} strokeWidth={7} />
            </g>
          ))}
        </g>
      )}
      {name === "calendar" && (
        <g>
          <rect x={-110} y={-105} width={220} height={220} rx={18} fill="#FFFFFF" stroke={RM_INK} strokeWidth={8} />
          <rect x={-110} y={-105} width={220} height={68} rx={14} fill={RM_COLORS.red} stroke={RM_INK} strokeWidth={8} />
          <text x={0} y={-60} textAnchor="middle" fontFamily="'Montserrat', sans-serif" fontWeight={900} fontSize={26} fill="#FFFFFF">
            {top || "MONTH"}
          </text>
          <text x={0} y={56} textAnchor="middle" fontFamily="'Montserrat', sans-serif" fontWeight={900} fontSize={78} fill={RM_INK}>
            {text || "$200"}
          </text>
        </g>
      )}
      {name === "lock" && (
        <g>
          <path d="M -52 -25 L -52 -72 C -52 -122, 52 -122, 52 -72 L 52 -25" fill="none" stroke="#94A3B8" strokeWidth={24} strokeLinecap="round" />
          <path d="M -52 -25 L -52 -72 C -52 -122, 52 -122, 52 -72 L 52 -25" fill="none" stroke={RM_INK} strokeWidth={7} />
          <rect x={-88} y={-30} width={176} height={140} rx={22} fill={RM_COLORS.gold} stroke={RM_INK} strokeWidth={8} />
          <circle cx={0} cy={30} r={18} fill={RM_INK} />
          <rect x={-8} y={36} width={16} height={36} rx={4} fill={RM_INK} />
        </g>
      )}
    </g>
  );
};

// ── Reusable Set Backdrops (Home / Office / Street) ──────────────────────────
const RMSetBackdrop: React.FC<{
  set?: string;
  time?: string;
  shop?: string;
  calendar?: string;
}> = ({ set = "home", time = "night", shop, calendar }) => {
  const isDay = time === "day";
  const isDusk = time === "dusk";

  if (set === "street") {
    return (
      <g>
        <rect
          width={1920}
          height={1080}
          fill={isDay ? "#9FD4FA" : isDusk ? "#6B456F" : "#182040"}
        />
        {/* Shopfront */}
        <rect x={280} y={240} width={760} height={540} fill={isDay ? "#F5ECD7" : "#3A344F"} stroke={RM_INK} strokeWidth={7} />
        <rect x={260} y={220} width={800} height={110} rx={10} fill={RM_COLORS.red} stroke={RM_INK} strokeWidth={7} />
        <text x={660} y={295} textAnchor="middle" fontFamily="'Montserrat', sans-serif" fontWeight={900} fontSize={58} fill="#FFF6DC">
          {shop || "MARKET"}
        </text>
        <rect x={360} y={380} width={280} height={260} rx={8} fill="#BAE6FD" stroke={RM_INK} strokeWidth={6} />
        <rect x={710} y={420} width={190} height={360} rx={8} fill="#78350F" stroke={RM_INK} strokeWidth={6} />
        {/* Sidewalk & Road */}
        <rect x={0} y={780} width={1920} height={140} fill="#CBD5E1" stroke={RM_INK} strokeWidth={6} />
        <rect x={0} y={920} width={1920} height={160} fill="#475569" stroke={RM_INK} strokeWidth={6} />
      </g>
    );
  }

  if (set === "office") {
    return (
      <g>
        <rect width={1920} height={1080} fill={isDay ? "#E2E8F0" : "#384E63"} />
        <rect x={0} y={780} width={1920} height={300} fill="#5C4433" stroke={RM_INK} strokeWidth={6} />
        <rect x={1280} y={140} width={440} height={460} rx={10} fill={isDay ? "#BAE6FD" : "#1D2645"} stroke={RM_INK} strokeWidth={8} />
        <line x1={1500} y1={140} x2={1500} y2={600} stroke={RM_INK} strokeWidth={7} />
        {calendar && (
          <g transform="translate(210, 175)">
            <rect x={0} y={0} width={260} height={210} rx={10} fill="#FFFFFF" stroke={RM_INK} strokeWidth={6} />
            <rect x={0} y={0} width={260} height={64} rx={8} fill={RM_COLORS.red} stroke={RM_INK} strokeWidth={6} />
            <text x={130} y={44} textAnchor="middle" fontFamily="'Montserrat', sans-serif" fontWeight={900} fontSize={26} fill="#FFFFFF">
              {calendar}
            </text>
            <line x1={40} y1={115} x2={220} y2={115} stroke="#94A3B8" strokeWidth={8} />
            <line x1={40} y1={155} x2={180} y2={155} stroke="#94A3B8" strokeWidth={8} />
          </g>
        )}
      </g>
    );
  }

  // Default: Home Room
  return (
    <g>
      <rect width={1920} height={1080} fill={isDay ? "#FAF0D7" : "#4E4566"} />
      <rect x={0} y={780} width={1920} height={300} fill="#78492A" stroke={RM_INK} strokeWidth={6} />
      {/* Simple Wooden Table */}
      <rect x={960} y={695} width={460} height={28} rx={6} fill="#A46B3F" stroke={RM_INK} strokeWidth={6} />
      <rect x={1010} y={723} width={28} height={180} fill="#7C4A26" stroke={RM_INK} strokeWidth={6} />
      <rect x={1340} y={723} width={28} height={180} fill="#7C4A26" stroke={RM_INK} strokeWidth={6} />
    </g>
  );
};

// ── Main Data-Driven Shot Renderer ───────────────────────────────────────────
export const ReachMoraStoryShot: React.FC<{
  story: StoryJson;
  shotIndex: number;
  dur: number;
}> = ({ story, shotIndex, dur }) => {
  const frame = useCurrentFrame();
  const shot = story.shots[shotIndex] ?? {};
  const kind: string = shot.kind ?? "wide";
  const u = clamp(frame / Math.max(1, dur));
  const midFrame = Math.floor(dur * 0.45);

  const renderPuppet = (
    id: string,
    opts: {
      x: number;
      y: number;
      scale?: number;
      facing?: 1 | -1;
      emotion?: string;
      pose?: string;
      talk?: boolean;
      seed?: number;
    },
  ) => {
    const c = story.cast[id] ?? {};
    return (
      <ReachMoraPuppet
        key={`${id}_${opts.x}`}
        x={opts.x}
        y={opts.y}
        scale={opts.scale ?? 1}
        facing={opts.facing ?? 1}
        skin={SKIN_MAP[c.skin ?? "fair"] ?? c.skin ?? "#F6CEB0"}
        outfit={c.outfit ?? "hoodie"}
        color={c.color ?? "#3B4660"}
        tie={c.tie ?? "#C8242C"}
        hair={c.hair ?? "short"}
        hairColor={c.hair_col ?? "#2B211E"}
        hat={c.hat ?? "none"}
        hatColor={c.hat_col ?? "#2B2D3C"}
        glasses={Boolean(c.glasses)}
        moustache={Boolean(c.moustache)}
        beard={Boolean(c.beard)}
        emotion={mapEmotion(opts.emotion)}
        pose={mapPose(opts.pose)}
        talk={opts.talk}
        seed={opts.seed ?? shotIndex * 10 + 1}
      />
    );
  };

  if (kind === "title") {
    return <ChapterCard title={shot.text ?? ""} sub={shot.sub} dur={dur} />;
  }

  const stampFrame = shot.stamp ? Math.floor(dur * 0.48) : -999;

  const content = (
    <>
      {/* 1. WIDE */}
      {kind === "wide" && (
        <>
          <RMSetBackdrop set={shot.set} time={shot.time} calendar={shot.calendar} />
          {(shot.chars ?? []).map((ch: any, idx: number) => {
            const beat = (ch.beats ?? [])[0];
            const afterBeat = beat && frame >= midFrame;
            const em = afterBeat ? beat.emotion ?? ch.emotion : ch.emotion;
            const po = afterBeat ? beat.pose ?? ch.pose : ch.pose;
            const fc = afterBeat && beat.face != null ? beat.face : ch.face ?? 1;
            return renderPuppet(ch.id, {
              x: ch.x ?? 960,
              y: 915,
              scale: (ch.s ?? 1) * 1.12,
              facing: fc < 0 ? -1 : 1,
              emotion: em,
              pose: po,
              seed: shotIndex * 7 + idx,
            });
          })}
          {(shot.props ?? []).map((pr: any, idx: number) => (
            <RMIcon
              key={idx}
              name={pr.icon}
              x={pr.x ?? 1180}
              y={(pr.y ?? 900) - 245}
              scale={(pr.s ?? 0.6) * 1.35}
              n={pr.n ?? 1}
            />
          ))}
          {(shot.time ?? "night") === "night" && (
            <RMNightLighting pools={[{ x: 960, y: 520, r: 540, warm: true }]} opacity={0.44} />
          )}
        </>
      )}

      {/* 2. CLOSEUP */}
      {kind === "closeup" && (
        <>
          <RMSetBackdrop set={shot.set} time={shot.time} />
          <rect width={1920} height={1080} fill="#14182B" opacity={shot.time === "day" ? 0.12 : 0.42} />
          {renderPuppet(shot.who ?? "mia", {
            x: shot.side === "right" ? 1320 : 620,
            y: 1320,
            scale: 2.08,
            facing: shot.side === "right" ? -1 : 1,
            emotion:
              shot.beats?.[0] && frame >= midFrame
                ? shot.beats[0].emotion ?? shot.emotion
                : shot.emotion,
            pose:
              shot.beats?.[0] && frame >= midFrame
                ? shot.beats[0].pose ?? shot.pose
                : shot.pose,
            talk: true,
            seed: shotIndex * 11,
          })}
          {shot.bubble && frame >= Math.floor(dur * 0.35) && (
            <g transform={`translate(${shot.side === "right" ? 560 : 1340}, 390) scale(${M.back((frame - Math.floor(dur * 0.35)) / 10, 1.4)})`}>
              <ellipse cx={0} cy={0} rx={210} ry={145} fill="#FFFFFF" stroke={RM_INK} strokeWidth={8} />
              <circle cx={shot.side === "right" ? 200 : -200} cy={135} r={24} fill="#FFFFFF" stroke={RM_INK} strokeWidth={6} />
              <RMIcon name={shot.bubble.icon ?? "marshmallow"} x={0} y={8} scale={0.95} />
            </g>
          )}
        </>
      )}

      {/* 3. ICON */}
      {kind === "icon" && (
        <>
          <rect width={1920} height={1080} fill={RM_COLORS.paper} />
          {(shot.icons ?? []).map((ic: any, idx: number) => {
            const count = (shot.icons ?? []).length;
            const ix = count === 1 ? 960 : idx === 0 ? 600 : 1320;
            const atF = idx === 0 ? 4 : Math.floor(dur * 0.42);
            if (frame < atF) return null;
            const sc = M.pop((frame - atF) / 10) * 1.45;
            return (
              <g key={idx}>
                <RMIcon name={ic.name} x={ix} y={460} scale={sc} top={ic.top} text={ic.text} />
                {ic.label && (
                  <PopLabel text={ic.label} x={ix} y={760} atFrame={atF + 4} color="cream" size={62} rot={-2} />
                )}
              </g>
            );
          })}
        </>
      )}

      {/* 4. SKYLINE */}
      {kind === "skyline" && (
        <>
          <rect width={1920} height={1080} fill="#9FD4FA" />
          <circle cx={1520} cy={220} r={88} fill="#FEF08A" stroke={RM_INK} strokeWidth={6} />
          {/* Sunny California Hills & Palm Trees */}
          <path d="M 0 780 Q 480 540 960 720 Q 1440 560 1920 740 L 1920 1080 L 0 1080 Z" fill="#6BBF59" stroke={RM_INK} strokeWidth={7} />
          {[320, 640, 1280, 1580].map((bx, i) => (
            <rect key={i} x={bx} y={490 + (i % 2) * 60} width={160} height={310} fill="#EEDFB9" stroke={RM_INK} strokeWidth={7} />
          ))}
        </>
      )}

      {/* 5. CROWD */}
      {kind === "crowd" && (
        <>
          <rect width={1920} height={1080} fill={RM_COLORS.paper} />
          {Array.from({ length: 18 }).map((_, i) => {
            const col = i % 6;
            const row = Math.floor(i / 6);
            const cx = 260 + col * 280;
            const cy = 400 + row * 280;
            const isHero = i === 8;
            return (
              <g key={i}>
                {renderPuppet(isHero ? shot.highlight ?? "mia" : i % 2 === 0 ? "sam" : "rex", {
                  x: cx,
                  y: cy,
                  scale: 0.44,
                  emotion: isHero ? "thinking" : "excited",
                  pose: isHero ? "think" : "celebrate",
                  seed: 200 + i,
                })}
              </g>
            );
          })}
          <RedMarkerRing cx={820} cy={520} rx={125} ry={145} atFrame={Math.floor(dur * 0.45)} />
        </>
      )}

      {/* 6. CHART (Bar or Line) */}
      {kind === "chart" && (
        <>
          <rect width={1920} height={1080} fill={RM_COLORS.paper} />
          <rect
            x={120}
            y={110}
            width={shot.who ? 1160 : 1680}
            height={760}
            rx={18}
            fill={shot.board === "chalk" ? "#1E3A2F" : "#FFFFFF"}
            stroke="#78350F"
            strokeWidth={20}
          />
          <text
            x={shot.who ? 700 : 960}
            y={205}
            textAnchor="middle"
            fontFamily="'Montserrat', sans-serif"
            fontWeight={900}
            fontSize={48}
            fill={shot.board === "chalk" ? RM_COLORS.cream : RM_INK}
          >
            {shot.chart?.title ?? "CHART"}
          </text>
          {shot.chart?.type === "line" ? (
            <g>
              <line x1={260} y1={740} x2={1640} y2={740} stroke={RM_INK} strokeWidth={7} />
              <path
                d="M 320 700 Q 760 660 1120 480 T 1560 270"
                fill="none"
                stroke={RM_COLORS.green}
                strokeWidth={16}
                strokeLinecap="round"
                strokeDasharray={1600}
                strokeDashoffset={1600 * (1 - M.easeOut(clamp(frame / 42)))}
              />
              <text x={320} y={805} fontFamily="'Montserrat', sans-serif" fontWeight={900} fontSize={32} fill={RM_INK}>YEAR 0</text>
              <text x={1440} y={805} fontFamily="'Montserrat', sans-serif" fontWeight={900} fontSize={32} fill={RM_INK}>YEAR 10</text>
            </g>
          ) : (
            <g>
              {(shot.chart?.values ?? [1, 1.5]).map((v: number, i: number) => {
                const maxV = Math.max(...(shot.chart?.values ?? [1.5]));
                const bh = (v / maxV) * 380 * M.easeOut(clamp((frame - i * 10) / 22));
                const bx = 360 + i * 380;
                return (
                  <g key={i}>
                    <rect x={bx} y={730 - bh} width={190} height={bh} rx={10} fill={i === 1 ? RM_COLORS.lime : RM_COLORS.sky} stroke={RM_INK} strokeWidth={7} />
                    <text x={bx + 95} y={795} textAnchor="middle" fontFamily="'Montserrat', sans-serif" fontWeight={900} fontSize={34} fill={RM_COLORS.cream}>
                      {shot.chart?.labels?.[i] ?? ""}
                    </text>
                  </g>
                );
              })}
            </g>
          )}
          {shot.who && renderPuppet(shot.who, { x: 1550, y: 950, scale: 1.15, facing: -1, pose: "point", emotion: "thinking", seed: shotIndex })}
        </>
      )}

      {/* 7. TABLE (Newspaper / Cash / Phone) */}
      {kind === "table" && (
        <>
          <rect width={1920} height={1080} fill="#78492A" />
          {(shot.items ?? []).map((it: any, idx: number) => {
            const slide = M.back(clamp((frame - idx * 24) / 16), 1.3);
            if (frame < idx * 24) return null;
            if (it.type === "phone") {
              return (
                <g key={idx} transform={`translate(${lerp(2200, 960, slide)}, 540)`}>
                  <rect x={-230} y={-390} width={460} height={780} rx={44} fill="#1E293B" stroke={RM_INK} strokeWidth={10} />
                  <rect x={-198} y={-325} width={396} height={650} rx={18} fill="#F8FAFC" />
                  {(it.messages ?? []).map((m: string, mi: number) => (
                    <g key={mi} transform={`translate(0, ${-160 + mi * 145})`}>
                      <rect x={-168} y={-44} width={336} height={96} rx={20} fill={mi === 0 ? "#DBEAFE" : "#FEF3C7"} stroke={RM_INK} strokeWidth={5} />
                      <text x={0} y={14} textAnchor="middle" fontFamily="'Montserrat', sans-serif" fontWeight={900} fontSize={32} fill={RM_INK}>{m}</text>
                    </g>
                  ))}
                </g>
              );
            }
            if (it.type === "cash") {
              return (
                <g key={idx} transform={`translate(${lerp(2200, 1340, slide)}, 680) rotate(8)`}>
                  <RMIcon name="money" x={0} y={0} scale={1.45} />
                  <text x={0} y={135} textAnchor="middle" fontFamily="'Montserrat', sans-serif" fontWeight={900} fontSize={40} fill={RM_COLORS.cream}>{it.text}</text>
                </g>
              );
            }
            // Newspaper
            return (
              <g key={idx} transform={`translate(${lerp(-600, 740, slide)}, 520) rotate(-3)`}>
                <rect x={-420} y={-330} width={840} height={660} rx={10} fill="#F5ECD7" stroke={RM_INK} strokeWidth={8} />
                <text x={0} y={-235} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={54} fill={RM_INK}>{it.title || "NEWS"}</text>
                <line x1={-360} y1={-205} x2={360} y2={-205} stroke={RM_INK} strokeWidth={5} />
                <text x={0} y={-110} textAnchor="middle" fontFamily="'Montserrat', sans-serif" fontWeight={900} fontSize={46} fill={RM_COLORS.red}>{it.text}</text>
                {[-30, 30, 90, 150, 210].map((ly) => (
                  <rect key={ly} x={-340} y={ly} width={680} height={24} rx={4} fill="#CBD5E1" />
                ))}
                {it.ring_at && <RedMarkerRing cx={0} cy={-125} rx={340} ry={66} atFrame={34} />}
              </g>
            );
          })}
        </>
      )}

      {/* 8. WALK */}
      {kind === "walk" && (
        <>
          <RMSetBackdrop set="street" time={shot.time ?? "day"} shop={shot.shop} />
          {renderPuppet(shot.chars?.[0]?.id ?? "sam", {
            x: lerp(260, 1580, M.smooth(u)),
            y: 905 - Math.abs(Math.sin(frame * 0.35)) * 18,
            scale: 1.08,
            emotion: shot.chars?.[0]?.emotion ?? "happy",
            pose: shot.chars?.[0]?.pose ?? "idle",
            seed: shotIndex * 5,
          })}
        </>
      )}

      {/* 9. COUNTER */}
      {kind === "counter" && (
        <>
          <rect width={1920} height={1080} fill={RM_COLORS.paper} />
          <RMIcon name={shot.icon ?? "coins"} x={340} y={510} scale={1.35} />
          <text
            x={1120}
            y={510}
            textAnchor="middle"
            fontFamily="'Montserrat', sans-serif"
            fontWeight={900}
            fontSize={148}
            fill={RM_COLORS.green}
            stroke={RM_INK}
            strokeWidth={15}
            paintOrder="stroke fill"
          >
            {(shot.value?.prefix ?? "$") +
              Math.round((shot.value?.to ?? 244000) * M.easeOut(clamp(frame / 45))).toLocaleString("en-US")}
          </text>
          <text x={1120} y={600} textAnchor="middle" fontFamily="'Montserrat', sans-serif" fontWeight={800} fontSize={44} fill="#475569">
            {shot.caption ?? ""}
          </text>
          {shot.compare && frame >= 48 && (
            <g transform={`translate(1120, 760) scale(${M.pop((frame - 48) / 10)})`}>
              <rect x={-390} y={-58} width={780} height={116} rx={20} fill={RM_COLORS.gold} stroke={RM_INK} strokeWidth={7} />
              <text x={0} y={18} textAnchor="middle" fontFamily="'Montserrat', sans-serif" fontWeight={900} fontSize={46} fill={RM_INK}>
                {shot.compare.text}
              </text>
            </g>
          )}
        </>
      )}

      {/* 10. LIST */}
      {kind === "list" && (
        <>
          <rect width={1920} height={1080} fill={RM_COLORS.paper} />
          <g transform={`translate(340, 480) scale(${M.back(clamp(frame / 12), 1.6)}) rotate(-6)`}>
            <circle cx={0} cy={0} r={135} fill={RM_COLORS.gold} stroke={RM_INK} strokeWidth={10} />
            <text x={0} y={48} textAnchor="middle" fontFamily="'Montserrat', sans-serif" fontWeight={900} fontSize={132} fill={RM_INK}>
              #{shot.number ?? 1}
            </text>
          </g>
          <text x={550} y={515} fontFamily="'Montserrat', sans-serif" fontWeight={900} fontSize={78} fill={RM_INK}>
            {shot.text ?? ""}
          </text>
          {shot.who && renderPuppet(shot.who, { x: 1560, y: 940, scale: 1.16, facing: -1, emotion: shot.emotion, pose: "present", seed: shotIndex })}
        </>
      )}

      {/* 11. VERSUS */}
      {kind === "versus" && (
        <>
          <rect x={0} y={0} width={960} height={1080} fill="#BFD9F2" />
          <rect x={960} y={0} width={960} height={1080} fill="#F6C7B6" />
          <line x1={960} y1={0} x2={960} y2={1080} stroke={RM_INK} strokeWidth={14} />
          {renderPuppet(shot.left?.who ?? "rex", { x: 480, y: 940, scale: 1.24, emotion: shot.left?.emotion, pose: "celebrate", seed: 1 })}
          {renderPuppet(shot.right?.who ?? "sam", { x: 1440, y: 940, scale: 1.24, facing: -1, emotion: shot.right?.emotion, pose: "arms_crossed", seed: 2 })}
          <PopLabel text={shot.left?.title ?? "A"} x={480} y={200} atFrame={10} color="red" size={78} rot={-4} />
          <PopLabel text={shot.right?.title ?? "B"} x={1440} y={200} atFrame={26} color="lime" size={78} rot={4} />
        </>
      )}

      {/* Shared Overlays: Tag, LowerThird, Labels, Stamp */}
      {shot.tag && <LocationTag text={shot.tag} atFrame={6} />}
      {shot.lower_third && <LowerThird name={shot.lower_third.name} sub={shot.lower_third.sub ?? ""} atFrame={12} />}
      {(shot.labels ?? []).map((lb: any, i: number) => (
        <PopLabel
          key={i}
          text={lb.text}
          x={lb.x ?? (shot.side === "right" ? 560 : 1360)}
          y={lb.y ?? 350 + i * 165}
          atFrame={12 + i * 26}
          color={lb.color ?? "lime"}
          size={lb.size ?? 84}
          rot={i % 2 === 0 ? -5 : 5}
        />
      ))}
      {shot.stamp && (
        <RubberStamp
          text={shot.stamp.text}
          x={shot.stamp.x ?? 1380}
          y={shot.stamp.y ?? 380}
          atFrame={stampFrame}
          color={shot.stamp.color ?? "red"}
          size={shot.stamp.size ?? 116}
        />
      )}
    </>
  );

  return (
    <RMCamera dur={dur} shakeAt={stampFrame} shakeAmp={20}>
      <svg viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%", display: "block" }}>
        {shot.polaroid ? (
          <PolaroidFreeze atFrame={Math.floor(dur * 0.52)} caption={shot.polaroid.caption ?? "DONE."} ringX={760} ringY={520}>
            {content}
          </PolaroidFreeze>
        ) : (
          content
        )}
      </svg>
    </RMCamera>
  );
};
