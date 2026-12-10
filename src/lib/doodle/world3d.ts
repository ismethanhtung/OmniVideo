import { BoxFaceColors, FILM_DURATION, Vec3 } from "./classroom3d";

export interface WorldBuilding {
    id: string;
    x0: number;
    x1: number;
    z0: number;
    z1: number;
    height: number;
    colors: BoxFaceColors;
    windowColor: string;
    hasAntenna?: boolean;
    hasRoofBox?: boolean;
}

export interface WorldTree {
    id: string;
    x: number;
    z: number;
    trunkH: number;
    canopyR: number;
    canopyColor: string;
    canopyHighlight: string;
    swayPhase: number;
}

export interface WorldFlower {
    id: string;
    x: number;
    z: number;
    color: string;
    swayPhase: number;
}

export interface WorldVehicleConfig {
    id: string;
    axis: "x" | "z";
    laneCoord: number; // fixed z (if axis === 'x') or fixed x (if axis === 'z')
    dir: 1 | -1;
    minTravel: number;
    maxTravel: number;
    speed: number;
    phaseOffset: number;
    length: number;
    width: number;
    height: number;
    bodyColor: string;
    cabinColor: string;
    isBus?: boolean;
}

export interface WorldVehicleState {
    config: WorldVehicleConfig;
    x0: number;
    x1: number;
    z0: number;
    z1: number;
    center: Vec3;
}

export interface WorldBench {
    id: string;
    x: number;
    z: number;
    rotY: "x" | "z";
}

export interface WorldLamp {
    id: string;
    x: number;
    z: number;
}

export interface WorldCloud {
    id: string;
    baseX: number;
    y: number;
    z: number;
    rx: number;
    ry: number;
    speed: number;
}

export const WORLD_GROUND_EXTENT = 105;

/**
 * Refined cinematic architectural-ink building palette (warm travertine, weathered plaster,
 * muted slate, smoked terracotta, brushed limestone — zero neon toy colors!).
 */
export const WORLD_BUILDINGS: WorldBuilding[] = [
    {
        id: "b-west-4",
        x0: -26.0,
        x1: -19.0,
        z0: 19.5,
        z1: 26.5,
        height: 12.0,
        colors: {
            top: "#D5CEC3",
            front: "#C4BCB0",
            back: "#B0A89C",
            left: "#B9B1A5",
            right: "#CEC7BC",
        },
        windowColor: "#5E717D",
    },
    {
        id: "b-north-1",
        x0: -10.0,
        x1: -2.0,
        z0: -28.0,
        z1: -20.5,
        height: 16.5,
        colors: {
            top: "#D4C2B6",
            front: "#C5B0A3",
            back: "#B29D90",
            left: "#BBA699",
            right: "#CEBCB0",
        },
        windowColor: "#5A6B75",
        hasRoofBox: true,
    },
    {
        id: "b-north-2",
        x0: 0.5,
        x1: 8.5,
        z0: -30.5,
        z1: -21.0,
        height: 21.0,
        colors: {
            top: "#BFC8C4",
            front: "#ADB7B3",
            back: "#9AA5A1",
            left: "#A3AEAA",
            right: "#B8C2BE",
        },
        windowColor: "#4F646B",
        hasAntenna: true,
    },
    {
        id: "b-north-3",
        x0: 11.5,
        x1: 19.5,
        z0: -27.5,
        z1: -20.5,
        height: 12.5,
        colors: {
            top: "#DCD2C0",
            front: "#CCC1AE",
            back: "#B8AD9B",
            left: "#C1B6A4",
            right: "#D6CCB9",
        },
        windowColor: "#5C6E78",
    },
    {
        id: "b-south-1",
        x0: -8.5,
        x1: -1.5,
        z0: 19.5,
        z1: 26.5,
        height: 9.5,
        colors: {
            top: "#CDD4D6",
            front: "#BCC4C7",
            back: "#A9B2B5",
            left: "#B2BABD",
            right: "#C6CECF",
        },
        windowColor: "#566975",
        hasRoofBox: true,
    },
    {
        id: "b-south-2",
        x0: 2.0,
        x1: 10.0,
        z0: 20.0,
        z1: 27.0,
        height: 13.5,
        colors: {
            top: "#D8C8B8",
            front: "#C8B6A5",
            back: "#B5A392",
            left: "#BEAC9B",
            right: "#D1C0AF",
        },
        windowColor: "#5D6E78",
    },
    {
        id: "b-east-1",
        x0: 48.0,
        x1: 55.5,
        z0: 19.0,
        z1: 26.5,
        height: 15.0,
        colors: {
            top: "#CCC9C2",
            front: "#BBB7B0",
            back: "#A8A49D",
            left: "#C4C0B9",
            right: "#B2AEA7",
        },
        windowColor: "#556873",
        hasAntenna: true,
    },
    {
        id: "b-east-2",
        x0: 38.0,
        x1: 44.5,
        z0: 19.5,
        z1: 26.0,
        height: 10.5,
        colors: {
            top: "#D6C5B7",
            front: "#C6B4A5",
            back: "#B3A192",
            left: "#CEBCB0",
            right: "#BCAA9B",
        },
        windowColor: "#5B6D78",
        hasRoofBox: true,
    },
];

export const WORLD_TREES: WorldTree[] = [
    // School Courtyard Trees (right outside the classroom's left windows!)
    { id: "tr-yard-1", x: -6.9, z: -2.6, trunkH: 2.3, canopyR: 1.05, canopyColor: "#7BB686", canopyHighlight: "#9CD0A5", swayPhase: 0.2 },
    { id: "tr-yard-2", x: -7.6, z: -0.2, trunkH: 2.7, canopyR: 1.25, canopyColor: "#659E76", canopyHighlight: "#86BC96", swayPhase: 1.1 },
    { id: "tr-yard-3", x: -6.8, z: 2.5, trunkH: 2.4, canopyR: 1.1, canopyColor: "#88BDA4", canopyHighlight: "#A8D4BF", swayPhase: 2.0 },
    { id: "tr-yard-4", x: -7.8, z: 4.9, trunkH: 2.6, canopyR: 1.15, canopyColor: "#6EA97D", canopyHighlight: "#8EC49B", swayPhase: 2.9 },
    { id: "tr-yard-5", x: -6.7, z: 7.4, trunkH: 2.1, canopyR: 0.95, canopyColor: "#7BB686", canopyHighlight: "#9CD0A5", swayPhase: 3.7 },

    // City Park Trees (East side X: 9.5..22.5)
    { id: "tr-park-1", x: 10.6, z: -7.2, trunkH: 2.6, canopyR: 1.25, canopyColor: "#659E76", canopyHighlight: "#88BE98", swayPhase: 0.6 },
    { id: "tr-park-2", x: 14.5, z: -8.0, trunkH: 3.1, canopyR: 1.45, canopyColor: "#7BB686", canopyHighlight: "#9CD0A5", swayPhase: 1.4 },
    { id: "tr-park-3", x: 20.5, z: -6.8, trunkH: 2.8, canopyR: 1.3, canopyColor: "#5C946D", canopyHighlight: "#7EB48E", swayPhase: 2.2 },
    { id: "tr-park-4", x: 21.2, z: 0.2, trunkH: 3.0, canopyR: 1.35, canopyColor: "#7BB686", canopyHighlight: "#9CD0A5", swayPhase: 3.0 },
    { id: "tr-park-5", x: 19.8, z: 6.8, trunkH: 2.5, canopyR: 1.2, canopyColor: "#88BDA4", canopyHighlight: "#A8D4BF", swayPhase: 3.8 },
    { id: "tr-park-6", x: 11.4, z: 7.2, trunkH: 2.4, canopyR: 1.15, canopyColor: "#6EA97D", canopyHighlight: "#8EC49B", swayPhase: 4.5 },

    // Street-side Boulevard Trees
    { id: "tr-st-1", x: -18.0, z: -8.5, trunkH: 2.4, canopyR: 1.05, canopyColor: "#7BB686", canopyHighlight: "#9CD0A5", swayPhase: 0.9 },
    { id: "tr-st-2", x: -18.0, z: 7.5, trunkH: 2.5, canopyR: 1.1, canopyColor: "#659E76", canopyHighlight: "#86BC96", swayPhase: 1.8 },
    { id: "tr-st-3", x: -3.5, z: 18.0, trunkH: 2.3, canopyR: 1.0, canopyColor: "#88BDA4", canopyHighlight: "#A8D4BF", swayPhase: 2.7 },
    { id: "tr-st-4", x: 10.5, z: 18.0, trunkH: 2.5, canopyR: 1.1, canopyColor: "#7BB686", canopyHighlight: "#9CD0A5", swayPhase: 3.5 },
];

export const WORLD_FLOWERS: WorldFlower[] = [
    // Courtyard Flower Bed (right under classroom windows!)
    { id: "fl-1", x: -5.9, z: -2.9, color: "#F28B82", swayPhase: 0.1 },
    { id: "fl-2", x: -6.1, z: -1.5, color: "#FCD22D", swayPhase: 0.8 },
    { id: "fl-3", x: -5.9, z: 0.1, color: "#FF9AA2", swayPhase: 1.5 },
    { id: "fl-4", x: -6.1, z: 1.9, color: "#FCD22D", swayPhase: 2.2 },
    { id: "fl-5", x: -5.9, z: 3.4, color: "#F28B82", swayPhase: 2.9 },
    { id: "fl-6", x: -6.1, z: 4.8, color: "#C4B5FD", swayPhase: 3.6 },
    // Park Flower Clusters around the pond
    { id: "fl-7", x: 12.2, z: -2.8, color: "#F28B82", swayPhase: 0.5 },
    { id: "fl-8", x: 13.0, z: 3.6, color: "#FCD22D", swayPhase: 1.3 },
    { id: "fl-9", x: 18.4, z: -2.6, color: "#FF9AA2", swayPhase: 2.1 },
    { id: "fl-10", x: 18.2, z: 3.5, color: "#C4B5FD", swayPhase: 2.8 },
];

export const WORLD_BENCHES: WorldBench[] = [
    { id: "bench-1", x: 11.4, z: 0.4, rotY: "z" },
    { id: "bench-2", x: 15.6, z: 4.8, rotY: "x" },
    { id: "bench-3", x: 15.6, z: -4.2, rotY: "x" },
];

export const WORLD_LAMPS: WorldLamp[] = [
    { id: "lamp-1", x: -9.8, z: -6.0 },
    { id: "lamp-2", x: -9.8, z: 8.5 },
    { id: "lamp-3", x: 1.5, z: 9.8 },
    { id: "lamp-4", x: 11.0, z: 9.8 },
    { id: "lamp-5", x: 20.0, z: 9.8 },
];

export const WORLD_VEHICLES: WorldVehicleConfig[] = [
    // South Boulevard (Eastbound & Westbound)
    {
        id: "car-taxi",
        axis: "x",
        laneCoord: 14.9,
        dir: 1,
        minTravel: -34,
        maxTravel: 34,
        speed: 3.8,
        phaseOffset: 2.0,
        length: 2.9,
        width: 1.45,
        height: 1.25,
        bodyColor: "#FCD22D",
        cabinColor: "#FFF5C0",
    },
    {
        id: "car-bus",
        axis: "x",
        laneCoord: 12.1,
        dir: -1,
        minTravel: -34,
        maxTravel: 34,
        speed: 2.8,
        phaseOffset: 9.0,
        length: 5.2,
        width: 1.7,
        height: 2.1,
        bodyColor: "#6EA8D6",
        cabinColor: "#CFE7F7",
        isBus: true,
    },
    {
        id: "car-coral",
        axis: "x",
        laneCoord: 14.9,
        dir: 1,
        minTravel: -34,
        maxTravel: 34,
        speed: 3.8,
        phaseOffset: 13.5,
        length: 2.7,
        width: 1.4,
        height: 1.2,
        bodyColor: "#E07A5F",
        cabinColor: "#F7CFC4",
    },
    // West Avenue (Northbound & Southbound — visible right past the courtyard trees!)
    {
        id: "car-mint",
        axis: "z",
        laneCoord: -12.1,
        dir: -1,
        minTravel: -32,
        maxTravel: 32,
        speed: 3.4,
        phaseOffset: 4.5,
        length: 2.8,
        width: 1.45,
        height: 1.25,
        bodyColor: "#88BDA4",
        cabinColor: "#D8EFE4",
    },
    {
        id: "car-violet",
        axis: "z",
        laneCoord: -14.9,
        dir: 1,
        minTravel: -32,
        maxTravel: 32,
        speed: 3.1,
        phaseOffset: 15.0,
        length: 3.0,
        width: 1.5,
        height: 1.3,
        bodyColor: "#A78BFA",
        cabinColor: "#E4DAFF",
    },
    // North Avenue
    {
        id: "car-north",
        axis: "x",
        laneCoord: -14.2,
        dir: 1,
        minTravel: -34,
        maxTravel: 34,
        speed: 3.5,
        phaseOffset: 6.0,
        length: 2.8,
        width: 1.4,
        height: 1.2,
        bodyColor: "#F5A623",
        cabinColor: "#FCE2B3",
    },
];

export const WORLD_CLOUDS: WorldCloud[] = [
    { id: "cl-1", baseX: -22, y: 17, z: -16, rx: 3.4, ry: 1.1, speed: 0.45 },
    { id: "cl-2", baseX: 4, y: 20, z: -24, rx: 4.2, ry: 1.3, speed: 0.35 },
    { id: "cl-3", baseX: 22, y: 18, z: 8, rx: 3.6, ry: 1.15, speed: 0.4 },
    { id: "cl-4", baseX: -14, y: 19, z: 22, rx: 3.8, ry: 1.2, speed: 0.3 },
];

/**
 * Computes the animated 3D world bounding box of a vehicle at endless simulation time `simTime`.
 * Never resets at 24s!
 */
export function solveVehicleAtTime(
    cfg: WorldVehicleConfig,
    simTime: number,
): WorldVehicleState {
    const span = cfg.maxTravel - cfg.minTravel;
    const rawOffset = ((((simTime + cfg.phaseOffset) * cfg.speed) % span) + span) % span;
    const posAlong =
        cfg.dir === 1 ? cfg.minTravel + rawOffset : cfg.maxTravel - rawOffset;

    if (cfg.axis === "x") {
        const hl = cfg.length * 0.5;
        const hw = cfg.width * 0.5;
        return {
            config: cfg,
            x0: posAlong - hl,
            x1: posAlong + hl,
            z0: cfg.laneCoord - hw,
            z1: cfg.laneCoord + hw,
            center: { x: posAlong, y: cfg.height * 0.5, z: cfg.laneCoord },
        };
    }

    const hl = cfg.length * 0.5;
    const hw = cfg.width * 0.5;
    return {
        config: cfg,
        x0: cfg.laneCoord - hw,
        x1: cfg.laneCoord + hw,
        z0: posAlong - hl,
        z1: posAlong + hl,
        center: { x: cfg.laneCoord, y: cfg.height * 0.5, z: posAlong },
    };
}
