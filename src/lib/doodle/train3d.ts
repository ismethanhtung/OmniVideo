import {
    BoxFaceColors,
    Camera3D,
    ProjectedFace,
    Vec3,
    add3,
    cross3,
    isFaceVisible,
    lerp,
    norm3,
    projectQuad,
    scale3,
    sub3,
} from "./classroom3d";

export interface TrainFrame {
    fwd: Vec3;   // +localZ (direction of travel)
    right: Vec3; // +localX (starboard / right side of train)
    up: Vec3;    // +localY (roof direction)
}

export interface TrainTrackSample extends TrainFrame {
    pos: Vec3;
    dist: number;
    inTunnel: boolean;
    onBridge: boolean;
}

export const TRAIN_SPEED = 7.4; // world units / second (endless simTime)
export const TRAIN_CAR_COUNT = 4; // 1 Vintage Locomotive + 3 Passenger Carriages
export const TRAIN_CAR_SPACING = 5.05;

/**
 * Closed 3D Catmull-Rom spline control points looping cleanly around the entire ±105 continent:
 * 1. South Coastal Beachfront straight (Z ≈ 36.2, Y = 0.22) past Vintage Train Station
 * 2. East Pine Hill scenic climb (X ≈ 58..62, Y = 0.7 -> 2.6)
 * 3. Northeast Mountain Tunnel (X: 52 -> 37, Z ≈ -26.5, Y = 2.6)
 * 4. 3D Steel Truss Railway Bridge across the Winding River (X: 34 -> 19, Z = -26, Y = 2.6)
 * 5. Northern Foothills descent (Z: -31..-34)
 * 6. West Meadow straightaway behind Sunset Alleyway (X = -46) back to Coast
 */
const CONTROL_POINTS: Vec3[] = [
    { x: -34, y: 0.22, z: 36.2 }, // 0: West coast entry
    { x: -12, y: 0.22, z: 36.2 }, // 1: Approaching station
    { x: 10, y: 0.22, z: 36.2 },  // 2: Past coastal station
    { x: 34, y: 0.22, z: 36.2 },  // 3: East beach straight
    { x: 52, y: 0.45, z: 31.0 },  // 4: Turning north near pine foothills
    { x: 61, y: 1.15, z: 16.0 },  // 5: Climbing east pine ridge
    { x: 61, y: 2.05, z: -4.0 },  // 6: High pine hill ridge
    { x: 56, y: 2.6, z: -22.0 },  // 7: Approaching mountain tunnel portal
    { x: 48, y: 2.6, z: -26.6 },  // 8: Inside mountain tunnel (east half)
    { x: 39, y: 2.6, z: -26.2 },  // 9: Inside mountain tunnel (west exit)
    { x: 30, y: 2.6, z: -26.0 },  // 10: Steel truss bridge east span over river
    { x: 21, y: 2.6, z: -26.0 },  // 11: Steel truss bridge west span over river
    { x: 9, y: 2.1, z: -29.0 },   // 12: Descending northern foothills
    { x: -12, y: 0.95, z: -34.0 }, // 13: North valley meadow
    { x: -34, y: 0.28, z: -31.0 }, // 14: Northwest curve
    { x: -46, y: 0.22, z: -15.0 }, // 15: West return behind Sunset Alleyway
    { x: -46, y: 0.22, z: 8.0 },   // 16: West meadow straight
    { x: -44, y: 0.22, z: 27.5 },  // 17: Southwest curve back to beach
];

function catmullRom(p0: Vec3, p1: Vec3, p2: Vec3, p3: Vec3, t: number): Vec3 {
    const t2 = t * t;
    const t3 = t2 * t;
    const calc = (a: number, b: number, c: number, d: number) =>
        0.5 *
        (2 * b +
            (-a + c) * t +
            (2 * a - 5 * b + 4 * c - d) * t2 +
            (-a + 3 * b - 3 * c + d) * t3);
    return {
        x: calc(p0.x, p1.x, p2.x, p3.x),
        y: Math.max(0.22, calc(p0.y, p1.y, p2.y, p3.y)),
        z: calc(p0.z, p1.z, p2.z, p3.z),
    };
}

interface LutEntry {
    pos: Vec3;
    cumDist: number;
}

const SUBDIVISIONS_PER_SEG = 14;
const RAW_LUT: LutEntry[] = [];

(function buildTrackLut() {
    const n = CONTROL_POINTS.length;
    let total = 0;
    let prev: Vec3 | null = null;
    for (let i = 0; i < n; i++) {
        const p0 = CONTROL_POINTS[(i - 1 + n) % n];
        const p1 = CONTROL_POINTS[i];
        const p2 = CONTROL_POINTS[(i + 1) % n];
        const p3 = CONTROL_POINTS[(i + 2) % n];
        for (let s = 0; s < SUBDIVISIONS_PER_SEG; s++) {
            const u = s / SUBDIVISIONS_PER_SEG;
            const pt = catmullRom(p0, p1, p2, p3, u);
            if (prev) {
                total += Math.hypot(pt.x - prev.x, pt.y - prev.y, pt.z - prev.z);
            }
            RAW_LUT.push({ pos: pt, cumDist: total });
            prev = pt;
        }
    }
    // Close loop distance cleanly
    const first = RAW_LUT[0].pos;
    if (prev) {
        total += Math.hypot(first.x - prev.x, first.y - prev.y, first.z - prev.z);
    }
    RAW_LUT.push({ pos: first, cumDist: total });
})();

export const TRAIN_TRACK_LENGTH = RAW_LUT[RAW_LUT.length - 1].cumDist;

/**
 * Spatial bounds for key railway landmarks:
 * - Tunnel: inside the Northeast stone mountain (X: 37.5 .. 51.8, Z < -20)
 * - Bridge: 3D steel truss bridge crossing the winding river (X: 19.2 .. 34.2, Z < -20)
 */
export function isPointInTunnel(p: Vec3): boolean {
    return p.z < -20 && p.x >= 37.5 && p.x <= 51.8;
}

export function isPointOnBridge(p: Vec3): boolean {
    return p.z < -20 && p.x >= 19.2 && p.x <= 34.2;
}

function samplePosAtDist(distRaw: number): Vec3 {
    const d = ((distRaw % TRAIN_TRACK_LENGTH) + TRAIN_TRACK_LENGTH) % TRAIN_TRACK_LENGTH;
    // Binary search in RAW_LUT
    let lo = 0;
    let hi = RAW_LUT.length - 1;
    while (lo < hi - 1) {
        const mid = (lo + hi) >> 1;
        if (RAW_LUT[mid].cumDist <= d) lo = mid;
        else hi = mid;
    }
    const a = RAW_LUT[lo];
    const b = RAW_LUT[hi];
    const span = Math.max(0.0001, b.cumDist - a.cumDist);
    const u = (d - a.cumDist) / span;
    return {
        x: lerp(a.pos.x, b.pos.x, u),
        y: lerp(a.pos.y, b.pos.y, u),
        z: lerp(a.pos.z, b.pos.z, u),
    };
}

/**
 * Samples the closed 3D railway track at uniform arc-length `distMeters`,
 * returning position, smooth orthonormal frame `(fwd, right, up)`, and tunnel/bridge flags.
 */
export function sampleTrainTrack(distRaw: number): TrainTrackSample {
    const dist = ((distRaw % TRAIN_TRACK_LENGTH) + TRAIN_TRACK_LENGTH) % TRAIN_TRACK_LENGTH;
    const pos = samplePosAtDist(dist);
    const ahead = samplePosAtDist(dist + 0.65);
    const behind = samplePosAtDist(dist - 0.65);

    const fwd = norm3(sub3(ahead, behind));
    const worldUp: Vec3 = { x: 0, y: 1, z: 0 };
    const right = norm3(cross3(worldUp, fwd));
    const up = norm3(cross3(fwd, right));

    return {
        pos,
        fwd,
        right,
        up,
        dist,
        inTunnel: isPointInTunnel(pos),
        onBridge: isPointOnBridge(pos),
    };
}

/**
 * Precomputed uniform samples around the track for crisp track/sleeper rendering.
 */
let CACHED_TRACK_SAMPLES: TrainTrackSample[] | null = null;
export function getTrainTrackSamples(stepMeters = 2.1): TrainTrackSample[] {
    if (stepMeters === 2.1 && CACHED_TRACK_SAMPLES) return CACHED_TRACK_SAMPLES;
    const count = Math.max(24, Math.round(TRAIN_TRACK_LENGTH / stepMeters));
    const list: TrainTrackSample[] = [];
    for (let i = 0; i < count; i++) {
        list.push(sampleTrainTrack((i / count) * TRAIN_TRACK_LENGTH));
    }
    if (stepMeters === 2.1) CACHED_TRACK_SAMPLES = list;
    return list;
}

/**
 * Finds the exact entry and exit portal frames along the mountain tunnel.
 */
export function getTrainTunnelPortals(): { entry: TrainTrackSample; exit: TrainTrackSample } {
    const samples = getTrainTrackSamples(1.0);
    let entry = samples[0];
    let exit = samples[0];
    for (let i = 0; i < samples.length; i++) {
        const prev = samples[(i - 1 + samples.length) % samples.length];
        const curr = samples[i];
        if (!prev.inTunnel && curr.inTunnel) entry = curr;
        if (prev.inTunnel && !curr.inTunnel) exit = prev;
    }
    return { entry, exit };
}

/**
 * Converts a carriage-local coordinate `(lx: right, ly: up, lz: fwd)` to 3D world space.
 */
export function orientedToWorld(
    center: Vec3,
    frame: TrainFrame,
    lx: number,
    ly: number,
    lz: number,
): Vec3 {
    return add3(
        center,
        add3(
            add3(scale3(frame.right, lx), scale3(frame.up, ly)),
            scale3(frame.fwd, lz),
        ),
    );
}

/**
 * Projects a true 3D **oriented** box (rotated arbitrarily to follow the curved 3D spline)
 * into backface-culled, depth-sorted SVG quad faces.
 *
 * Half-extents:
 * - `hx`: half-width along `frame.right`
 * - `hy`: half-height along `frame.up`
 * - `hz`: half-length along `frame.fwd`
 */
export function projectOrientedBox(
    center: Vec3,
    halfExtents: { hx: number; hy: number; hz: number },
    frame: TrainFrame,
    cam: Camera3D,
    colors: BoxFaceColors,
): ProjectedFace[] {
    const { hx, hy, hz } = halfExtents;
    const p = (sx: number, sy: number, sz: number) =>
        orientedToWorld(center, frame, sx * hx, sy * hy, sz * hz);

    const negRight = scale3(frame.right, -1);
    const negUp = scale3(frame.up, -1);
    const negFwd = scale3(frame.fwd, -1);

    const specs: Array<{
        id: string;
        normal: Vec3;
        fc: Vec3;
        fill: string;
        pts: Vec3[];
    }> = [
        {
            id: "top",
            normal: frame.up,
            fc: p(0, 1, 0),
            fill: colors.top,
            pts: [p(-1, 1, -1), p(1, 1, -1), p(1, 1, 1), p(-1, 1, 1)],
        },
        {
            id: "front", // +fwd (nose of carriage)
            normal: frame.fwd,
            fc: p(0, 0, 1),
            fill: colors.front,
            pts: [p(-1, 1, 1), p(1, 1, 1), p(1, -1, 1), p(-1, -1, 1)],
        },
        {
            id: "back", // -fwd (tail of carriage)
            normal: negFwd,
            fc: p(0, 0, -1),
            fill: colors.back,
            pts: [p(1, 1, -1), p(-1, 1, -1), p(-1, -1, -1), p(1, -1, -1)],
        },
        {
            id: "right", // +right side
            normal: frame.right,
            fc: p(1, 0, 0),
            fill: colors.right,
            pts: [p(1, 1, 1), p(1, 1, -1), p(1, -1, -1), p(1, -1, 1)],
        },
        {
            id: "left", // -right side
            normal: negRight,
            fc: p(-1, 0, 0),
            fill: colors.left,
            pts: [p(-1, 1, -1), p(-1, 1, 1), p(-1, -1, 1), p(-1, -1, -1)],
        },
    ];

    if (colors.bottom) {
        specs.push({
            id: "bottom",
            normal: negUp,
            fc: p(0, -1, 0),
            fill: colors.bottom,
            pts: [p(-1, -1, 1), p(1, -1, 1), p(1, -1, -1), p(-1, -1, -1)],
        });
    }

    const faces: ProjectedFace[] = [];
    for (const f of specs) {
        if (!isFaceVisible(f.fc, f.normal, cam)) continue;
        const q = projectQuad(f.pts, cam);
        if (!q.visible) continue;
        faces.push({
            id: f.id,
            pointsStr: q.pointsStr,
            pts2D: q.pts2D,
            avgDepth: q.avgDepth,
            fill: f.fill,
        });
    }

    // Painter's order within the oriented box
    faces.sort((a, b) => b.avgDepth - a.avgDepth);
    return faces;
}

/**
 * Computes the convex-hull Sun/Moon shadow polygon for an oriented 3D train carriage
 * projected onto `groundY` along `shadowSkew`.
 */
export function buildOrientedShadowPoly(
    center: Vec3,
    halfExtents: { hx: number; hy: number; hz: number },
    frame: TrainFrame,
    shadowSkew: { x: number; z: number },
    groundY: number,
): Vec3[] {
    const { hx, hy, hz } = halfExtents;
    const raw: Array<{ x: number; z: number }> = [];
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const w = orientedToWorld(center, frame, sx * hx, sy * hy, sz * hz);
                const hAbove = Math.max(0, w.y - groundY);
                raw.push({
                    x: w.x + shadowSkew.x * hAbove,
                    z: w.z + shadowSkew.z * hAbove,
                });
            }
        }
    }

    // Monotone chain convex hull on XZ
    raw.sort((a, b) => (a.x !== b.x ? a.x - b.x : a.z - b.z));
    const cross2 = (o: { x: number; z: number }, a: { x: number; z: number }, b: { x: number; z: number }) =>
        (a.x - o.x) * (b.z - o.z) - (a.z - o.z) * (b.x - o.x);
    const lower: Array<{ x: number; z: number }> = [];
    for (const pt of raw) {
        while (lower.length >= 2 && cross2(lower[lower.length - 2], lower[lower.length - 1], pt) <= 0) {
            lower.pop();
        }
        lower.push(pt);
    }
    const upper: Array<{ x: number; z: number }> = [];
    for (let i = raw.length - 1; i >= 0; i--) {
        const pt = raw[i];
        while (upper.length >= 2 && cross2(upper[upper.length - 2], upper[upper.length - 1], pt) <= 0) {
            upper.pop();
        }
        upper.push(pt);
    }
    lower.pop();
    upper.pop();
    return [...lower, ...upper].map((pt) => ({ x: pt.x, y: groundY + 0.02, z: pt.z }));
}

/**
 * Convenience helper returning the live locomotive sample at `simTime` (no 24s reset!).
 */
export function getLocomotiveStateAtTime(simTime: number): TrainTrackSample {
    return sampleTrainTrack(simTime * TRAIN_SPEED + 18);
}
