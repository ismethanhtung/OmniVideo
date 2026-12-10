import {
    BoxFaceColors,
    Camera3D,
    MAX_ORBIT_ZOOM,
    MIN_ORBIT_ZOOM,
    Vec3,
    lerp,
    sub3,
} from "./classroom3d";

export const ALLEY_ORIGIN_X = -25.5;
export const ALLEY_LEFT_WALL_X = ALLEY_ORIGIN_X - 3.3;  // -28.8
export const ALLEY_RIGHT_WALL_X = ALLEY_ORIGIN_X + 3.3; // -22.2

export type AlleyBspZone = "left-buildings" | "alley-interior" | "right-buildings";

/**
 * Exact 2-plane BSP back-to-front draw order for the Sunset Alleyway district.
 * Mathematically guarantees building walls NEVER occlude foreground boxes, vending machine,
 * striped awning, bicycle, or characters inside the alley from ANY 360x360 camera angle!
 */
export function getAlleyBspOrder(camPosX: number): AlleyBspZone[] {
    if (camPosX < ALLEY_LEFT_WALL_X) {
        return ["right-buildings", "alley-interior", "left-buildings"];
    }
    if (camPosX > ALLEY_RIGHT_WALL_X) {
        return ["left-buildings", "alley-interior", "right-buildings"];
    }
    // Inside the alley corridor: both outer building rows are strictly behind all interior props!
    return ["left-buildings", "right-buildings", "alley-interior"];
}

export type AlleyPresetId =
    | "hero-alley"
    | "friends-close"
    | "bike-lanterns"
    | "wires-sky"
    | "alley-aerial";

export interface AlleyPreset {
    id: AlleyPresetId;
    label: string;
    shortDesc: string;
}

export const ALLEY_PRESETS: AlleyPreset[] = [
    {
        id: "hero-alley",
        label: "Mặt tiền Hẻm",
        shortDesc: "Góc máy chuẩn ảnh mẫu nhìn dọc hẻm hoàng hôn & 2 bạn thân",
    },
    {
        id: "friends-close",
        label: "Cận cảnh 2 bạn",
        shortDesc: "Góc gần 2 nhân vật người que cười tít mắt khoác tay nhau",
    },
    {
        id: "bike-lanterns",
        label: "Xe đạp & Đèn lồng",
        shortDesc: "Góc nghiêng ngắm chiếc xe đạp 3D, đèn lồng cam & máy bán nước",
    },
    {
        id: "wires-sky",
        label: "Ngước nhìn Dây điện",
        shortDesc: "Góc thấp ngước lên mạng dây điện 3D & tầng nhà hoàng hôn",
    },
    {
        id: "alley-aerial",
        label: "Bay cao Toàn hẻm",
        shortDesc: "Góc flycam trên cao nhìn xuống toàn bộ khu phố hẻm 3D",
    },
];

export interface AlleyBuilding {
    id: string;
    side: "left" | "right";
    x0: number;
    x1: number;
    z0: number;
    z1: number;
    height: number;
    colors: BoxFaceColors;
    hasShutter?: boolean;
    hasDoorCanopy?: boolean;
    hasWindows?: boolean;
}

export interface AlleyWire {
    id: string;
    a: Vec3;
    b: Vec3;
    sag: number;
    swayPhase: number;
}

export interface AlleyBoxProp {
    id: string;
    x0: number;
    x1: number;
    y0: number;
    y1: number;
    z0: number;
    z1: number;
    colors: BoxFaceColors;
}

export interface AlleyLantern {
    id: string;
    anchor: Vec3;
    pos: Vec3;
    radius: number;
    color: string;
    swayPhase: number;
}

export const ALLEY_BUILDINGS: AlleyBuilding[] = [
    // ── LEFT ROW (Shaded cool-umber side, X: -9.2..-3.3) ──
    {
        id: "al-left-1",
        side: "left",
        x0: -9.2,
        x1: -3.3,
        z0: 0.4,
        z1: 7.4,
        height: 11.2,
        colors: {
            top: "#6B635E",
            front: "#5C5450",
            back: "#544D49",
            left: "#4C4643",
            right: "#7B736E", // Alley-facing shaded facade
        },
        hasWindows: true,
    },
    {
        id: "al-left-2",
        side: "left",
        x0: -9.2,
        x1: -3.3,
        z0: -6.2,
        z1: 0.4,
        height: 13.4,
        colors: {
            top: "#635B56",
            front: "#544C48",
            back: "#4E4743",
            left: "#47413E",
            right: "#6F6763",
        },
        hasWindows: true,
    },
    {
        id: "al-left-3",
        side: "left",
        x0: -9.2,
        x1: -3.3,
        z0: -13.5,
        z1: -6.2,
        height: 14.8,
        colors: {
            top: "#5F5753",
            front: "#514A46",
            back: "#49423F",
            left: "#433D3A",
            right: "#776D66",
        },
        hasWindows: true,
    },
    {
        id: "al-left-4",
        side: "left",
        x0: -9.2,
        x1: -3.3,
        z0: -21.5,
        z1: -13.5,
        height: 12.6,
        colors: {
            top: "#6E635B",
            front: "#61564E",
            back: "#574D46",
            left: "#4F4640",
            right: "#8A7B70",
        },
        hasWindows: true,
    },

    // ── RIGHT ROW (Warm sunlit peach-apricot side, X: +3.3..+9.2) ──
    {
        id: "al-right-1",
        side: "right",
        x0: 3.3,
        x1: 9.2,
        z0: 1.2,
        z1: 7.4,
        height: 11.4,
        colors: {
            top: "#D8AE88",
            front: "#CFA27C",
            back: "#C49771",
            left: "#E8C39E", // Alley-facing warm sunlit facade!
            right: "#BA8E6A",
        },
        hasDoorCanopy: true,
        hasWindows: true,
    },
    {
        id: "al-right-2",
        side: "right",
        x0: 3.3,
        x1: 9.2,
        z0: -5.4,
        z1: 1.2,
        height: 13.6,
        colors: {
            top: "#D3A781",
            front: "#C89A74",
            back: "#BE916B",
            left: "#E2B892",
            right: "#B48966",
        },
        hasShutter: true,
        hasWindows: true,
    },
    {
        id: "al-right-3",
        side: "right",
        x0: 3.3,
        x1: 9.2,
        z0: -13.0,
        z1: -5.4,
        height: 15.0,
        colors: {
            top: "#CE9F79",
            front: "#C2946E",
            back: "#B78A65",
            left: "#DCAD85",
            right: "#AC8260",
        },
        hasShutter: true,
        hasWindows: true,
    },
    {
        id: "al-right-4",
        side: "right",
        x0: 3.3,
        x1: 9.2,
        z0: -21.5,
        z1: -13.0,
        height: 12.8,
        colors: {
            top: "#D9B18D",
            front: "#CE9F79",
            back: "#C2946E",
            left: "#E6BF99",
            right: "#B68C69",
        },
        hasWindows: true,
    },
];

// Cardboard boxes, trash bin, concrete planter, and wall-mounted AC condenser units
export const ALLEY_PROPS: AlleyBoxProp[] = [
    // Foreground stacked cardboard boxes (bottom-left of reference!)
    {
        id: "box-fg-1",
        x0: -3.25,
        x1: -2.42,
        y0: 0,
        y1: 0.78,
        z0: 3.25,
        z1: 4.15,
        colors: {
            top: "#B58D65",
            front: "#9E7650",
            back: "#8A6542",
            left: "#8A6542",
            right: "#A98058",
        },
    },
    {
        id: "box-fg-2",
        x0: -3.22,
        x1: -2.55,
        y0: 0.78,
        y1: 1.42,
        z0: 3.32,
        z1: 4.02,
        colors: {
            top: "#BE956C",
            front: "#A67E57",
            back: "#8F6A46",
            left: "#8F6A46",
            right: "#B18860",
        },
    },
    // Gray trash bin next to vending machine
    {
        id: "bin-left",
        x0: -3.15,
        x1: -2.45,
        y0: 0,
        y1: 0.92,
        z0: 2.35,
        z1: 3.05,
        colors: {
            top: "#868A8E",
            front: "#73777B",
            back: "#616569",
            left: "#616569",
            right: "#7E8286",
        },
    },
    // Foreground concrete planter curb on right side (bottom-right of reference!)
    {
        id: "planter-right",
        x0: 2.25,
        x1: 3.3,
        y0: 0,
        y1: 0.56,
        z0: 3.1,
        z1: 5.8,
        colors: {
            top: "#C9BA9E",
            front: "#B59C7E",
            back: "#A68C6E",
            left: "#C7AC8C",
            right: "#A68C6E",
        },
    },
    // Wall-mounted AC Condenser Units along left & right buildings
    {
        id: "ac-right-1",
        x0: 2.75,
        x1: 3.3,
        y0: 3.6,
        y1: 4.35,
        z0: -0.6,
        z1: 0.45,
        colors: {
            top: "#EAD7C3",
            front: "#DFC4A9",
            back: "#CFAF91",
            left: "#F0DEC9",
            right: "#C4A386",
        },
    },
    {
        id: "ac-right-2",
        x0: 2.75,
        x1: 3.3,
        y0: 4.9,
        y1: 5.65,
        z0: -6.8,
        z1: -5.75,
        colors: {
            top: "#EAD7C3",
            front: "#DFC4A9",
            back: "#CFAF91",
            left: "#F0DEC9",
            right: "#C4A386",
        },
    },
    {
        id: "ac-left-1",
        x0: -3.3,
        x1: -2.75,
        y0: 4.8,
        y1: 5.5,
        z0: -4.2,
        z1: -3.2,
        colors: {
            top: "#7E7772",
            front: "#6B6460",
            back: "#5C5652",
            left: "#5C5652",
            right: "#857D77",
        },
    },
    {
        id: "ac-left-2",
        x0: -3.3,
        x1: -2.75,
        y0: 6.2,
        y1: 6.9,
        z0: -10.5,
        z1: -9.4,
        colors: {
            top: "#7E7772",
            front: "#6B6460",
            back: "#5C5652",
            left: "#5C5652",
            right: "#857D77",
        },
    },
];

// 2 Glowing Warm Orange Lanterns hanging on the right wall (iconic detail from reference!)
export const ALLEY_LANTERNS: AlleyLantern[] = [
    {
        id: "lantern-1",
        anchor: { x: 3.3, y: 3.45, z: -3.5 },
        pos: { x: 2.68, y: 2.82, z: -3.5 },
        radius: 0.34,
        color: "#FFA64D",
        swayPhase: 0.4,
    },
    {
        id: "lantern-2",
        anchor: { x: 3.3, y: 3.3, z: -4.2 },
        pos: { x: 2.86, y: 2.66, z: -4.2 },
        radius: 0.28,
        color: "#FF9233",
        swayPhase: 1.8,
    },
];

// Rounded bushes along the left shaded alley wall
export const ALLEY_BUSHES: Array<{ id: string; x: number; y: number; z: number; r: number; color: string }> = [
    { id: "bush-1", x: -2.75, y: 0.65, z: -5.4, r: 0.62, color: "#9C9E74" },
    { id: "bush-2", x: -2.85, y: 0.52, z: -6.3, r: 0.52, color: "#8C8F67" },
    { id: "bush-3", x: -2.8, y: 0.48, z: -7.1, r: 0.44, color: "#A7A87F" },
];

// 11 Real 3D Overhead Sagging Power Lines criss-crossing the alley!
export const ALLEY_WIRES: AlleyWire[] = [
    { id: "w-1", a: { x: -3.3, y: 5.9, z: 2.4 }, b: { x: 3.3, y: 6.3, z: 1.6 }, sag: 0.65, swayPhase: 0.2 },
    { id: "w-2", a: { x: -3.3, y: 6.4, z: 1.2 }, b: { x: 3.3, y: 5.7, z: 2.2 }, sag: 0.55, swayPhase: 0.9 },
    { id: "w-3", a: { x: -3.3, y: 5.4, z: -1.8 }, b: { x: 3.3, y: 6.0, z: -2.6 }, sag: 0.72, swayPhase: 1.5 },
    { id: "w-4", a: { x: -3.3, y: 7.2, z: -2.8 }, b: { x: 3.3, y: 6.8, z: -1.6 }, sag: 0.6, swayPhase: 2.1 },
    { id: "w-5", a: { x: -3.3, y: 6.1, z: -5.5 }, b: { x: 3.3, y: 5.5, z: -6.4 }, sag: 0.68, swayPhase: 2.8 },
    { id: "w-6", a: { x: -3.3, y: 7.8, z: -6.8 }, b: { x: 3.3, y: 7.3, z: -5.2 }, sag: 0.75, swayPhase: 3.4 },
    { id: "w-7", a: { x: -3.3, y: 5.8, z: -9.5 }, b: { x: 3.3, y: 6.5, z: -10.5 }, sag: 0.62, swayPhase: 4.0 },
    { id: "w-8", a: { x: -3.3, y: 8.4, z: -10.8 }, b: { x: 3.3, y: 7.9, z: -9.2 }, sag: 0.8, swayPhase: 4.7 },
    { id: "w-9", a: { x: -3.3, y: 6.4, z: -13.8 }, b: { x: 3.3, y: 6.0, z: -14.6 }, sag: 0.65, swayPhase: 5.2 },
    { id: "w-10", a: { x: -3.3, y: 8.2, z: -16.2 }, b: { x: 3.3, y: 7.6, z: -15.0 }, sag: 0.7, swayPhase: 5.8 },
    // Longitudinal power cable running down the right alley eaves
    { id: "w-long-r", a: { x: 3.05, y: 5.4, z: 5.0 }, b: { x: 3.05, y: 5.4, z: -17.0 }, sag: 0.45, swayPhase: 1.1 },
];

/**
 * Samples a 3D catenary-sagging power wire into `segments + 1` real 3D world points.
 */
export function sampleCatenaryWire3D(
    wire: AlleyWire,
    time: number,
    segments = 8,
): Vec3[] {
    const sway = Math.sin(time * 1.6 + wire.swayPhase) * 0.06;
    const pts: Vec3[] = [];
    for (let i = 0; i <= segments; i++) {
        const u = i / segments;
        const dip = 4 * u * (1 - u); // parabolic catenary approximation (0 at ends, 1 at center)
        pts.push({
            x: lerp(wire.a.x, wire.b.x, u),
            y: lerp(wire.a.y, wire.b.y, u) - dip * wire.sag + dip * sway,
            z: lerp(wire.a.z, wire.b.z, u) + dip * sway * 0.5,
        });
    }
    return pts;
}

/**
 * Solves the gimbal-lock-free 360°×360° camera for the 3D Sunset Alleyway world.
 */
export function solveAlleyCamera3D(
    preset: AlleyPresetId,
    orbitYawDeg: number,
    orbitPitchDeg: number,
    orbitZoom = 1,
): { camera: Camera3D; activeShotLabel: string } {
    let basePos: Vec3 = { x: 0.0, y: 1.55, z: 6.3 };
    let baseTarget: Vec3 = { x: 0.0, y: 1.75, z: -3.2 };
    let fov = 560;
    let activeShotLabel = "Hẻm Hoàng Hôn · Mặt tiền 2 bạn thân";

    if (preset === "friends-close") {
        basePos = { x: 0.25, y: 1.48, z: 3.4 };
        baseTarget = { x: 0.0, y: 1.38, z: 0.1 };
        fov = 600;
        activeShotLabel = "Cận cảnh 2 bạn thân khoác tay cười đùa";
    } else if (preset === "bike-lanterns") {
        basePos = { x: -1.8, y: 1.75, z: 3.2 };
        baseTarget = { x: 2.3, y: 1.35, z: -2.1 };
        fov = 550;
        activeShotLabel = "Góc Xe đạp chở hàng & Đèn lồng cam";
    } else if (preset === "wires-sky") {
        basePos = { x: 0.15, y: 0.9, z: 4.5 };
        baseTarget = { x: 0.0, y: 5.8, z: -6.5 };
        fov = 520;
        activeShotLabel = "Ngước nhìn Mạng dây điện 3D & Hoàng hôn";
    } else if (preset === "alley-aerial") {
        basePos = { x: -12.5, y: 17.5, z: 16.5 };
        baseTarget = { x: 0.0, y: 2.0, z: -4.0 };
        fov = 530;
        activeShotLabel = "Bay cao Toàn cảnh Khu phố Hẻm 3D";
    }

    const safeZoom = Math.max(MIN_ORBIT_ZOOM, Math.min(MAX_ORBIT_ZOOM, orbitZoom));
    let camUp: Vec3 = { x: 0, y: 1, z: 0 };

    if (
        Math.abs(orbitYawDeg) > 0.001 ||
        Math.abs(orbitPitchDeg) > 0.001 ||
        Math.abs(safeZoom - 1) > 0.001
    ) {
        const offset = sub3(basePos, baseTarget);
        const baseRadius = Math.hypot(offset.x, offset.y, offset.z) || 1;
        const radius = baseRadius / safeZoom;

        const curYaw = Math.atan2(offset.x, offset.z);
        const curPitch = Math.asin(
            Math.max(-0.9999, Math.min(0.9999, offset.y / baseRadius)),
        );

        const nextYaw = curYaw + (orbitYawDeg * Math.PI) / 180;
        const nextPitch = curPitch + (orbitPitchDeg * Math.PI) / 180;

        const cosP = Math.cos(nextPitch);
        const sinP = Math.sin(nextPitch);
        const sinY = Math.sin(nextYaw);
        const cosY = Math.cos(nextYaw);

        basePos = {
            x: baseTarget.x + radius * cosP * sinY,
            y: baseTarget.y + radius * sinP,
            z: baseTarget.z + radius * cosP * cosY,
        };

        camUp = {
            x: -sinP * sinY,
            y: cosP,
            z: -sinP * cosY,
        };
    }

    return {
        camera: { pos: basePos, target: baseTarget, fov, up: camUp },
        activeShotLabel,
    };
}
