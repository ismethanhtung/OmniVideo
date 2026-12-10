// Scientifically Calibrated Melancholic Gouache Cinema Mood Presets (Engine v2.13.1 Sweet-Spot)
// Calibrated to the 4.mp4 (meanL=0.279) & 5.mp4 (meanL=0.319) sweet spot: target meanL = 0.285–0.310
// Clearly readable painterly gouache midtones (never dark charcoal mud like 0.178),
// yet softly dimmed with rich filmic shadow anchoring & vignette so it NEVER feels overly bright!
import type { Look } from "../Stage";

/** Shared Authentic 灵魂手术刀Ling Post-Processing Base ("màu gouache dịu mắt, rõ nét mà trầm buồn") */
export const LING_CINEMA = {
  boil: 1.7,
  boilFps: 10,
  paper: 1.26,
  grain: 0.045,
  bloom: 0.46,
  shadowDepth: 0.095,
  saturation: 0.82,
  ink: 0.96,
} as const;

/** Balanced Muted Gouache Palette — soft midtones, zero neon plastic, zero charcoal mud, zero harsh glare */
export const GOUACHE = {
  warmPlaster: "#C0B09A",
  agedCream: "#EAE2D4",
  dustyTaupe: "#8E8074",
  weatheredWood: "#7A614E",
  darkWalnut: "#5B4738",
  fadedBrick: "#9A6254",
  mutedOchre: "#B49060",
  dustySage: "#6B8070",
  slateBlue: "#607490",
  nightIndigo: "#465C82",
  warmAmberLamp: "#F6CA84",
  softSkyNight: "#54749E",
} as const;

/** 1. Wistful Backlit Sunset Alley / Street */
export const melancholyAlleyLook: Look = {
  ...LING_CINEMA,
  fog: "#D8B68C", fogNear: 7, fogFar: 33,
  sun: { pos: [0, 7.5, -20], color: "#FFD8A2", intensity: 1.85, shadow: 16 },
  hemi: { sky: "#E2C8A8", ground: "#5E6B82", intensity: 0.86 },
  ambient: 0.19, exposure: 1.00, focus: 4.3, aperture: 0.34,
  warm: "#FFC27C", cool: "#4E648A", vignette: 0.46, bloom: 0.50,
};

/** 2. Intimate Lonely Night Room w/ Warm Lamp + Cobalt Window */
export const lonelyNightRoomLook: Look = {
  ...LING_CINEMA,
  fog: "#3D4E68", fogNear: 6.5, fogFar: 26,
  sun: { pos: [-3.0, 4.4, 3.0], color: "#C2D8F6", intensity: 1.32, shadow: 12 },
  hemi: { sky: "#7C94BC", ground: "#544E5A", intensity: 0.82 },
  ambient: 0.19, exposure: 1.00, focus: 3.0, aperture: 0.32,
  warm: "#F6C480", cool: "#465E88", vignette: 0.48, bloom: 0.48,
};

/** 3. Melancholic Rainy Evening Street / Bus Stop / Overpass */
export const rainyDuskStreetLook: Look = {
  ...LING_CINEMA,
  fog: "#394A63", fogNear: 6.5, fogFar: 28,
  sun: { pos: [-2.5, 5.0, 2.5], color: "#ECC68E", intensity: 1.38, shadow: 14 },
  hemi: { sky: "#687E9E", ground: "#3F485C", intensity: 0.80 },
  ambient: 0.18, exposure: 0.99, focus: 4.0, aperture: 0.36,
  warm: "#FFC27C", cool: "#425B84", vignette: 0.48, bloom: 0.52,
};

/** 4. Desaturated Office / Subway / Laundromat */
export const mutedOfficeLook: Look = {
  ...LING_CINEMA,
  fog: "#8E97A4", fogNear: 6.5, fogFar: 28,
  sun: { pos: [1.5, 5.5, 3.5], color: "#ECE8DF", intensity: 1.38, shadow: 14 },
  hemi: { sky: "#B8C2CE", ground: "#5E6776", intensity: 0.82 },
  ambient: 0.19, exposure: 0.99, focus: 3.1, aperture: 0.36,
  warm: "#E8CA9E", cool: "#506380", vignette: 0.46, bloom: 0.38,
};

/** 5. Nostalgic Warm Dusk Fair / Park / Courtyard */
export const nostalgicDuskLook: Look = {
  ...LING_CINEMA,
  fog: "#6C6070", fogNear: 7.5, fogFar: 30,
  sun: { pos: [-2.0, 5.2, 3.5], color: "#FFD49E", intensity: 1.52, shadow: 14 },
  hemi: { sky: "#BFA6B4", ground: "#525E76", intensity: 0.82 },
  ambient: 0.18, exposure: 0.99, focus: 4.5, aperture: 0.36,
  warm: "#FFC27E", cool: "#506488", vignette: 0.48, bloom: 0.48,
};

/** 6. Poetic Chiaroscuro Spotlight / Symbolic Hall */
export const chiaroscuroWallLook: Look = {
  ...LING_CINEMA,
  fog: "#3F3835", fogNear: 7.5, fogFar: 28,
  sun: { pos: [0.8, 3.2, 4.6], color: "#FFD49E", intensity: 1.18, shadow: 12 },
  hemi: { sky: "#B69C80", ground: "#48403A", intensity: 0.76 },
  ambient: 0.17, exposure: 0.98, focus: 3.0, aperture: 0.32,
  warm: "#FFC280", cool: "#504C66", vignette: 0.50, bloom: 0.48,
};

/**
 * Balanced Wistful Gouache Grade (v2.13.1 Sweet-Spot, target meanL ≈ 0.285–0.310):
 * Keeps gouache colors readable and clean while gently dimming glare, deepening filmic shadow
 * anchoring, and wrapping edges in a soft melancholic vignette.
 */
export function withGloom(look: Look, amount = 1): Look {
  const a = Math.max(0, Math.min(1.3, amount));
  const baseHemi = look.hemi ?? { sky: "#AAB8CE", ground: "#566074", intensity: 0.82 };
  return {
    ...look,
    exposure: (look.exposure ?? 0.99) - 0.025 * a,
    saturation: Math.max(0.74, (look.saturation ?? 0.82) - 0.04 * a),
    vignette: Math.min(0.54, (look.vignette ?? 0.46) + 0.04 * a),
    shadowDepth: Math.min(0.12, (look.shadowDepth ?? 0.095) + 0.02 * a),
    ambient: Math.max(0.16, (look.ambient ?? 0.19) - 0.008 * a),
    hemi: {
      ...baseHemi,
      intensity: Math.max(0.74, baseHemi.intensity - 0.02 * a),
    },
    cool: look.cool ?? "#52698C",
    warm: look.warm ?? "#FFC47E",
    bloom: (look.bloom ?? 0.46) + 0.015 * a,
  };
}
