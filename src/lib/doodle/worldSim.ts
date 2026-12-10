import { Vec3, lerp } from "./classroom3d";

export type ExpressiveMood =
    | "sad"
    | "crying"
    | "tired"
    | "happy"
    | "laugh"
    | "wow"
    | "anxious"
    | "smirk"
    | "angry"
    | "calm"
    | "back";

export interface CelestialState {
    dayHour: number; // 0..24
    isNight: boolean;
    orbPos: Vec3;
    orbColor: string;
    orbGlow: string;
    sunDir: Vec3; // unit vector pointing toward Sun/Moon
    shadowSkew: { x: number; z: number; opacity: number };
    lampGlow: number; // 0..1
    skyTop: string;
    skyMid: string;
    skyHorizon: string;
    nightOverlayOpacity: number;
}

function lerpHex(a: string, b: string, t: number): string {
    const c = Math.max(0, Math.min(1, t));
    const ar = parseInt(a.slice(1, 3), 16);
    const ag = parseInt(a.slice(3, 5), 16);
    const ab = parseInt(a.slice(5, 7), 16);
    const br = parseInt(b.slice(1, 3), 16);
    const bg = parseInt(b.slice(3, 5), 16);
    const bb = parseInt(b.slice(5, 7), 16);
    const r = Math.round(lerp(ar, br, c)).toString(16).padStart(2, "0");
    const g = Math.round(lerp(ag, bg, c)).toString(16).padStart(2, "0");
    const bl = Math.round(lerp(ab, bb, c)).toString(16).padStart(2, "0");
    return `#${r}${g}${bl}`;
}

/**
 * Computes full 24-hour Sun & Moon celestial lighting, dynamic ground shadow skew,
 * automatic night streetlamp glow, and rain atmospheric tint.
 */
export function computeCelestialState(
    rawHour: number,
    isRaining = false,
): CelestialState {
    const dayHour = ((rawHour % 24) + 24) % 24;
    const isNight = dayHour < 6 || dayHour >= 19.2;

    // Solar/Lunar arc across the sky (East +X -> Zenith +Y -> West -X)
    const sunAngle = ((dayHour - 6) / 12) * Math.PI; // 0 at 6am, PI/2 at noon, PI at 6pm
    const moonAngle = (((dayHour + 12) % 24 - 6) / 12) * Math.PI;
    const activeAngle = isNight ? moonAngle : sunAngle;

    const elev = Math.max(0.22, Math.sin(activeAngle));
    const horiz = Math.cos(activeAngle);

    const orbPos: Vec3 = {
        x: horiz * 52,
        y: Math.max(8, elev * 46),
        z: -34,
    };

    const len = Math.hypot(orbPos.x, orbPos.y, orbPos.z) || 1;
    const sunDir: Vec3 = {
        x: orbPos.x / len,
        y: orbPos.y / len,
        z: orbPos.z / len,
    };

    // Exact ray-plane shadow slope per unit height along -sunDir onto horizontal ground:
    // shadowX = x - (y / sunDir.y) * sunDir.x, shadowZ = z - (y / sunDir.y) * sunDir.z
    const effY = Math.max(0.32, sunDir.y);
    const invY = Math.min(2.6, 1 / effY);
    const baseShadowOpacity = isRaining ? 0.14 : isNight ? 0.24 : 0.30;
    const shadowSkew = {
        x: -sunDir.x * invY,
        z: -sunDir.z * invY,
        opacity: baseShadowOpacity,
    };

    // Streetlamp glow ramps smoothly on during dusk/night or heavy rain
    let lampGlow = 0;
    if (dayHour >= 17.5 && dayHour < 19.5) {
        lampGlow = (dayHour - 17.5) / 2.0;
    } else if (dayHour >= 19.5 || dayHour < 5.5) {
        lampGlow = 1;
    } else if (dayHour >= 5.5 && dayHour < 7.0) {
        lampGlow = 1 - (dayHour - 5.5) / 1.5;
    }
    if (isRaining) lampGlow = Math.max(lampGlow, 0.55);

    // Sky palette keyframes: Night -> Dawn -> Day -> Sunset -> Night
    let skyTop = "#8AC7E8";
    let skyMid = "#D5EEF8";
    let skyHorizon = "#F3F8EC";
    let nightOverlayOpacity = 0;

    if (dayHour >= 5 && dayHour < 8) {
        const u = (dayHour - 5) / 3;
        skyTop = lerpHex("#18233A", "#7ABCE0", u);
        skyMid = lerpHex("#46425C", "#E8BFA0", u);
        skyHorizon = lerpHex("#8C6258", "#FFF2CF", u);
        nightOverlayOpacity = lerp(0.32, 0.0, u);
    } else if (dayHour >= 8 && dayHour < 15.5) {
        skyTop = "#7ABCE0";
        skyMid = "#CBE8F6";
        skyHorizon = "#EFF7EC";
        nightOverlayOpacity = 0;
    } else if (dayHour >= 15.5 && dayHour < 18.8) {
        const u = (dayHour - 15.5) / 3.3;
        skyTop = lerpHex("#7ABCE0", "#5F5560", u);
        skyMid = lerpHex("#CBE8F6", "#C89674", u);
        skyHorizon = lerpHex("#EFF7EC", "#FFECC4", u);
        nightOverlayOpacity = lerp(0, 0.1, u);
    } else if (dayHour >= 18.8 && dayHour < 20.5) {
        const u = (dayHour - 18.8) / 1.7;
        skyTop = lerpHex("#5F5560", "#131C30", u);
        skyMid = lerpHex("#C89674", "#22314F", u);
        skyHorizon = lerpHex("#FFECC4", "#364463", u);
        nightOverlayOpacity = lerp(0.1, 0.36, u);
    } else {
        skyTop = "#11192C";
        skyMid = "#1D2A45";
        skyHorizon = "#2C3B59";
        nightOverlayOpacity = 0.38;
    }

    if (isRaining) {
        skyTop = lerpHex(skyTop, "#475569", 0.55);
        skyMid = lerpHex(skyMid, "#64748B", 0.52);
        skyHorizon = lerpHex(skyHorizon, "#94A3B8", 0.45);
    }

    return {
        dayHour,
        isNight,
        orbPos,
        orbColor: isNight ? "#F4F6FA" : dayHour >= 16 ? "#FFBD69" : "#FFF3B0",
        orbGlow: isNight ? "#93C5FD" : "#FDE68A",
        sunDir,
        shadowSkew,
        lampGlow,
        skyTop,
        skyMid,
        skyHorizon,
        nightOverlayOpacity,
    };
}

function convexHullXZ(points: Array<{ x: number; z: number }>): Array<{ x: number; z: number }> {
    const pts = [...points].sort((a, b) => (a.x !== b.x ? a.x - b.x : a.z - b.z));
    if (pts.length <= 2) return pts;

    const cross = (o: { x: number; z: number }, a: { x: number; z: number }, b: { x: number; z: number }) =>
        (a.x - o.x) * (b.z - o.z) - (a.z - o.z) * (b.x - o.x);

    const lower: Array<{ x: number; z: number }> = [];
    for (const p of pts) {
        while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], p) <= 0) {
            lower.pop();
        }
        lower.push(p);
    }
    const upper: Array<{ x: number; z: number }> = [];
    for (let i = pts.length - 1; i >= 0; i--) {
        const p = pts[i];
        while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], p) <= 0) {
            upper.pop();
        }
        upper.push(p);
    }
    lower.pop();
    upper.pop();
    return [...lower, ...upper];
}

/**
 * Physically accurate 3D directional shadow projection:
 * Projects ALL 8 corners of a 3D box `[x0..x1] x [0..h] x [z0..z1]` along `-sunDir`
 * onto `y = groundY` and computes their exact 2D Convex Hull.
 * Guarantees the shadow is ALWAYS anchored flush to the object's base and stretches
 * in the exact opposite direction of the Sun/Moon!
 */
export function buildCastShadowQuad(
    x0: number,
    x1: number,
    h: number,
    z0: number,
    z1: number,
    shadowSkew: { x: number; z: number },
    groundY = 0.015,
): Vec3[] {
    const sx = h * shadowSkew.x;
    const sz = h * shadowSkew.z;
    const projected8 = [
        // 4 base corners anchored at ground
        { x: x0, z: z0 },
        { x: x1, z: z0 },
        { x: x1, z: z1 },
        { x: x0, z: z1 },
        // 4 roof corners cast along -sunDir
        { x: x0 + sx, z: z0 + sz },
        { x: x1 + sx, z: z0 + sz },
        { x: x1 + sx, z: z1 + sz },
        { x: x0 + sx, z: z1 + sz },
    ];
    return convexHullXZ(projected8).map((p) => ({ x: p.x, y: groundY, z: p.z }));
}

// ─── AUTONOMOUS FREE-ROAMING NPCs (No 24s time limit!) ───────────────────────

export interface WorldNpcConfig {
    id: string;
    waypoints: Vec3[]; // closed loop of 3D positions (supports elevated skybridges & park terraces!)
    speed: number;
    moods: ExpressiveMood[];
    moodPeriod: number;
    phaseOffset: number;
    hasGlasses?: boolean;
    emote?: string;
}

export interface WorldNpcState {
    config: WorldNpcConfig;
    pos: Vec3;
    facingXZ: { x: number; z: number };
    mood: ExpressiveMood;
    isWalking: boolean;
    emote: string | null;
}

export const WORLD_NPCS: WorldNpcConfig[] = [
    // Walking along West Avenue sidewalk
    {
        id: "npc-west-1",
        waypoints: [
            { x: -17.4, y: 0, z: -12 },
            { x: -17.4, y: 0, z: 9.5 },
            { x: -17.4, y: 0, z: -12 },
        ],
        speed: 1.55,
        moods: ["calm", "happy", "wow", "tired"],
        moodPeriod: 5.5,
        phaseOffset: 0.4,
        emote: "Chiều mát quá!",
    },
    // Strolling on the ELEVATED SKYBRIDGE OVERPASS (Y = 4.6!)
    {
        id: "npc-bridge-1",
        waypoints: [
            { x: -21.0, y: 4.6, z: 7.8 },
            { x: -7.5, y: 4.6, z: 7.8 },
            { x: -21.0, y: 4.6, z: 7.8 },
        ],
        speed: 1.3,
        moods: ["wow", "happy", "calm"],
        moodPeriod: 4.8,
        phaseOffset: 1.2,
        hasGlasses: true,
        emote: "Nhìn từ cầu đẹp ghê!",
    },
    {
        id: "npc-bridge-2",
        waypoints: [
            { x: -8.0, y: 4.6, z: 8.6 },
            { x: -20.5, y: 4.6, z: 8.6 },
            { x: -8.0, y: 4.6, z: 8.6 },
        ],
        speed: 1.15,
        moods: ["tired", "sad", "calm"],
        moodPeriod: 6.0,
        phaseOffset: 3.1,
    },
    // Walking along South Boulevard sidewalk
    {
        id: "npc-south-1",
        waypoints: [
            { x: -22, y: 0, z: 17.6 },
            { x: 18, y: 0, z: 17.6 },
            { x: -22, y: 0, z: 17.6 },
        ],
        speed: 1.75,
        moods: ["happy", "laugh", "calm"],
        moodPeriod: 5.2,
        phaseOffset: 2.0,
    },
    {
        id: "npc-south-2",
        waypoints: [
            { x: 16, y: 0, z: 9.8 },
            { x: -8.5, y: 0, z: 9.8 },
            { x: 16, y: 0, z: 9.8 },
        ],
        speed: 1.4,
        moods: ["sad", "tired", "wow"],
        moodPeriod: 6.4,
        phaseOffset: 5.0,
        hasGlasses: true,
    },
    // Strolling around the City Park Pond & Raised Terrace (Y = 1.4!)
    {
        id: "npc-park-1",
        waypoints: [
            { x: 11.2, y: 0, z: -5.5 },
            { x: 20.0, y: 0, z: -5.5 },
            { x: 20.0, y: 0, z: 5.5 },
            { x: 11.2, y: 0, z: 5.5 },
        ],
        speed: 1.25,
        moods: ["happy", "calm", "wow"],
        moodPeriod: 5.0,
        phaseOffset: 1.7,
    },
    {
        id: "npc-terrace-1",
        waypoints: [
            { x: 14.2, y: 1.4, z: -7.5 },
            { x: 18.8, y: 1.4, z: -7.5 },
            { x: 14.2, y: 1.4, z: -7.5 },
        ],
        speed: 0.9,
        moods: ["calm", "laugh", "happy"],
        moodPeriod: 4.5,
        phaseOffset: 0.8,
        emote: "Gió công viên mát quá!",
    },
    // Strolling through Sunset Alleyway (X = -25.5!)
    {
        id: "npc-alley-stroll",
        waypoints: [
            { x: -26.4, y: 0, z: -13.0 },
            { x: -26.4, y: 0, z: 6.5 },
            { x: -24.4, y: 0, z: 6.5 },
            { x: -24.4, y: 0, z: -13.0 },
        ],
        speed: 1.2,
        moods: ["tired", "sad", "calm", "wow"],
        moodPeriod: 5.8,
        phaseOffset: 2.6,
    },
];

export function solveNpcAtTime(
    cfg: WorldNpcConfig,
    simTime: number,
    isRaining: boolean,
): WorldNpcState {
    const pts = cfg.waypoints;
    const segLengths: number[] = [];
    let totalLen = 0;
    for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        const b = pts[(i + 1) % pts.length];
        const d = Math.hypot(b.x - a.x, b.y - a.y, b.z - a.z);
        segLengths.push(d);
        totalLen += d;
    }

    const dist = (((simTime + cfg.phaseOffset * 3) * cfg.speed) % (totalLen || 1) + (totalLen || 1)) % (totalLen || 1);
    let acc = 0;
    let idx = 0;
    while (idx < segLengths.length - 1 && acc + segLengths[idx] < dist) {
        acc += segLengths[idx];
        idx++;
    }

    const a = pts[idx];
    const b = pts[(idx + 1) % pts.length];
    const segLen = Math.max(0.001, segLengths[idx]);
    const u = (dist - acc) / segLen;

    const pos: Vec3 = {
        x: lerp(a.x, b.x, u),
        y: lerp(a.y, b.y, u),
        z: lerp(a.z, b.z, u),
    };
    const facingXZ = { x: b.x - a.x, z: b.z - a.z };

    // Dynamic expressive mood cycling (and reactive to rain!)
    const moodIdx =
        Math.floor((simTime + cfg.phaseOffset) / cfg.moodPeriod) % cfg.moods.length;
    const baseMood = cfg.moods[moodIdx];
    const mood: ExpressiveMood = isRaining
        ? moodIdx % 2 === 0
            ? "wow"
            : "sad"
        : baseMood;

    const showEmote =
        cfg.emote && Math.sin((simTime + cfg.phaseOffset) * 0.55) > 0.72
            ? isRaining
                ? "Ơ mưa rồi!"
                : cfg.emote
            : null;

    return {
        config: cfg,
        pos,
        facingXZ,
        mood,
        isWalking: true,
        emote: showEmote,
    };
}

// ─── FLYING 3D BIRDS IN THE SKY ──────────────────────────────────────────────

export interface WorldBirdConfig {
    id: string;
    centerX: number;
    centerZ: number;
    radiusX: number;
    radiusZ: number;
    altitude: number;
    speed: number;
    phase: number;
}

export const WORLD_BIRDS: WorldBirdConfig[] = [
    { id: "bird-1", centerX: -12, centerZ: -4, radiusX: 16, radiusZ: 12, altitude: 14.5, speed: 0.42, phase: 0.0 },
    { id: "bird-2", centerX: -10, centerZ: -3, radiusX: 15, radiusZ: 11, altitude: 15.2, speed: 0.42, phase: 0.35 },
    { id: "bird-3", centerX: 14, centerZ: 0, radiusX: 12, radiusZ: 10, altitude: 12.8, speed: 0.5, phase: 1.4 },
    { id: "bird-4", centerX: 16, centerZ: 2, radiusX: 11, radiusZ: 9, altitude: 13.4, speed: 0.5, phase: 1.75 },
    { id: "bird-5", centerX: -24, centerZ: -6, radiusX: 9, radiusZ: 14, altitude: 16.5, speed: 0.36, phase: 2.8 },
    { id: "bird-6", centerX: 0, centerZ: -12, radiusX: 22, radiusZ: 14, altitude: 18.0, speed: 0.3, phase: 4.1 },
];

export function solveBirdAtTime(
    b: WorldBirdConfig,
    simTime: number,
): { pos: Vec3; wingFlap: number } {
    const ang = simTime * b.speed + b.phase;
    return {
        pos: {
            x: b.centerX + Math.cos(ang) * b.radiusX,
            y: b.altitude + Math.sin(ang * 2.3) * 0.85,
            z: b.centerZ + Math.sin(ang) * b.radiusZ,
        },
        wingFlap: Math.sin(simTime * 11 + b.phase * 4),
    };
}
