import type { Vec3 } from "./classroom3d";
import type { ExpressiveMood } from "./worldSim";

const ALL_MOODS: ExpressiveMood[] = [
    "calm",
    "happy",
    "smirk",
    "wow",
    "anxious",
    "laugh",
    "sad",
    "crying",
    "tired",
    "angry",
];

const RANDOM_EMOTES = [
    "Gió biển mát quá!",
    "Đồi thông đẹp ghê",
    "Đi dạo chút nào",
    "Trời sắp tối rồi",
    "Nhìn kìa!",
    "Hôm nay thật yên bình",
];

export interface FreeNpcAgent {
    id: string;
    pos: Vec3;
    target: Vec3;
    facingXZ: { x: number; z: number };
    speed: number;
    state: "walk" | "idle";
    timer: number;
    mood: ExpressiveMood;
    hasGlasses: boolean;
    emote: string | null;
    zone: "ground" | "skybridge" | "beach";
}

function randRange(min: number, max: number): number {
    return min + Math.random() * (max - min);
}

function pickRandomWalkableTarget(zone: FreeNpcAgent["zone"]): Vec3 {
    if (zone === "skybridge") {
        return { x: randRange(-21.2, -7.2), y: 4.6, z: randRange(7.4, 9.0) };
    }
    if (zone === "beach") {
        return { x: randRange(-26, 38), y: 0, z: randRange(36.5, 44.5) };
    }
    // Free-roam anywhere on walkable land (city, alley, park, riverside, hills), avoiding deep river (X: 25..34)
    for (let attempt = 0; attempt < 8; attempt++) {
        const x = randRange(-28.2, 46.0);
        const z = randRange(-24.0, 42.0);
        // Avoid walking into middle of river water unless near the River Bridge (Z: 10.5..16.5)
        const inRiver = x > 24.5 && x < 34.5 && (z < 10.5 || z > 16.5);
        // Avoid walking through solid classroom interior
        const inClassroom = x > -5.4 && x < 5.4 && z > -5.0 && z < 6.4;
        if (!inRiver && !inClassroom) {
            return { x, y: 0, z };
        }
    }
    return { x: randRange(-18, 16), y: 0, z: randRange(18, 32) };
}

export function createInitialFreeNpcs(): FreeNpcAgent[] {
    const seeds: Array<{
        id: string;
        start: Vec3;
        zone: FreeNpcAgent["zone"];
        mood: ExpressiveMood;
        hasGlasses: boolean;
    }> = [
        { id: "free-npc-1", start: { x: -25.4, y: 0, z: 3.5 }, zone: "ground", mood: "smirk", hasGlasses: false },
        { id: "free-npc-2", start: { x: -17.5, y: 0, z: -4.0 }, zone: "ground", mood: "happy", hasGlasses: true },
        { id: "free-npc-3", start: { x: -12.0, y: 0, z: 22.0 }, zone: "ground", mood: "calm", hasGlasses: false },
        { id: "free-npc-4", start: { x: 8.5, y: 0, z: 19.0 }, zone: "ground", mood: "wow", hasGlasses: false },
        { id: "free-npc-5", start: { x: 14.0, y: 0, z: -2.0 }, zone: "ground", mood: "laugh", hasGlasses: true },
        { id: "free-npc-6", start: { x: 20.5, y: 0, z: 13.5 }, zone: "ground", mood: "anxious", hasGlasses: false },
        { id: "free-npc-7", start: { x: 38.0, y: 0, z: -8.0 }, zone: "ground", mood: "calm", hasGlasses: false },
        { id: "free-npc-8", start: { x: -15.0, y: 4.6, z: 8.1 }, zone: "skybridge", mood: "wow", hasGlasses: true },
        { id: "free-npc-9", start: { x: -10.0, y: 4.6, z: 8.5 }, zone: "skybridge", mood: "sad", hasGlasses: false },
        { id: "free-npc-10", start: { x: -6.0, y: 0, z: 40.5 }, zone: "beach", mood: "happy", hasGlasses: false },
        { id: "free-npc-11", start: { x: 12.0, y: 0, z: 42.0 }, zone: "beach", mood: "laugh", hasGlasses: true },
        { id: "free-npc-12", start: { x: 28.0, y: 0, z: 41.0 }, zone: "beach", mood: "calm", hasGlasses: false },
    ];

    return seeds.map((s) => {
        const target = pickRandomWalkableTarget(s.zone);
        return {
            id: s.id,
            pos: { ...s.start },
            target,
            facingXZ: { x: target.x - s.start.x || 0, z: target.z - s.start.z || 1 },
            speed: randRange(1.15, 2.05),
            state: "walk",
            timer: randRange(2, 6),
            mood: s.mood,
            hasGlasses: s.hasGlasses,
            emote: null,
            zone: s.zone,
        };
    });
}

/**
 * Advances every free-roaming NPC autonomously by `dt` seconds.
 * NPCs freely pick random destinations, pause to look around, change moods, and react to rain!
 */
export function stepFreeNpcs(
    npcs: FreeNpcAgent[],
    dt: number,
    isRaining: boolean,
): void {
    for (const npc of npcs) {
        npc.timer -= dt;

        if (npc.state === "idle") {
            if (npc.timer <= 0) {
                npc.state = "walk";
                npc.target = pickRandomWalkableTarget(npc.zone);
                npc.speed = randRange(1.15, 2.15);
                npc.timer = randRange(4.0, 11.0);
                npc.mood = isRaining
                    ? Math.random() < 0.5
                        ? "wow"
                        : "anxious"
                    : ALL_MOODS[Math.floor(Math.random() * ALL_MOODS.length)];
                npc.emote =
                    Math.random() < 0.22
                        ? isRaining
                            ? "Ơ mưa rồi!"
                            : RANDOM_EMOTES[Math.floor(Math.random() * RANDOM_EMOTES.length)]
                        : null;
            }
            continue;
        }

        const dx = npc.target.x - npc.pos.x;
        const dz = npc.target.z - npc.pos.z;
        const dist = Math.hypot(dx, dz);

        if (dist < 0.55 || npc.timer <= 0) {
            npc.state = "idle";
            npc.timer = randRange(1.2, 3.8);
            if (isRaining) {
                npc.mood = Math.random() < 0.5 ? "anxious" : "sad";
            } else {
                npc.mood = ALL_MOODS[Math.floor(Math.random() * ALL_MOODS.length)];
            }
            continue;
        }

        const stepDist = Math.min(dist, npc.speed * dt * (isRaining ? 1.35 : 1));
        const ux = dx / dist;
        const uz = dz / dist;
        npc.pos.x += ux * stepDist;
        npc.pos.z += uz * stepDist;
        npc.facingXZ = { x: ux, z: uz };
    }
}

// ─── AUTONOMOUS ROAD-NETWORK VEHICLES (Randomly choose turns at intersections!) ───

interface RoadNode {
    id: string;
    x: number;
    z: number;
    neighbors: string[];
}

const ROAD_NODES: Record<string, RoadNode> = {
    nw: { id: "nw", x: -13.5, z: -15.0, neighbors: ["ne", "sw", "n_far_w"] },
    n_far_w: { id: "n_far_w", x: -38.0, z: -15.0, neighbors: ["nw"] },
    ne: { id: "ne", x: 18.5, z: -15.0, neighbors: ["nw", "se"] },
    sw: { id: "sw", x: -13.5, z: 13.5, neighbors: ["nw", "se", "s_far_w", "coast_w"] },
    s_far_w: { id: "s_far_w", x: -38.0, z: 13.5, neighbors: ["sw"] },
    se: { id: "se", x: 18.5, z: 13.5, neighbors: ["ne", "sw", "bridge_e", "coast_e"] },
    bridge_e: { id: "bridge_e", x: 46.0, z: 13.5, neighbors: ["se", "coast_far_e"] },
    coast_w: { id: "coast_w", x: -13.5, z: 31.5, neighbors: ["sw", "coast_e"] },
    coast_e: { id: "coast_e", x: 18.5, z: 31.5, neighbors: ["se", "coast_w", "coast_far_e"] },
    coast_far_e: { id: "coast_far_e", x: 46.0, z: 31.5, neighbors: ["coast_e", "bridge_e"] },
};

export interface FreeVehicleAgent {
    id: string;
    x: number;
    z: number;
    fromNode: string;
    toNode: string;
    axis: "x" | "z";
    dir: 1 | -1;
    speed: number;
    length: number;
    width: number;
    height: number;
    bodyColor: string;
    cabinColor: string;
    isBus?: boolean;
}

/**
 * Refined cinematic vehicle palette (slate, vintage cream, smoked terracotta, deep cedar, brushed ochre).
 */
export function createInitialFreeVehicles(): FreeVehicleAgent[] {
    return [
        {
            id: "fv-slate",
            x: -13.5,
            z: 2.0,
            fromNode: "nw",
            toNode: "sw",
            axis: "z",
            dir: 1,
            speed: 4.8,
            length: 2.9,
            width: 1.45,
            height: 1.24,
            bodyColor: "#4A5562",
            cabinColor: "#9BA8B4",
        },
        {
            id: "fv-cream",
            x: 4.0,
            z: 13.5,
            fromNode: "sw",
            toNode: "se",
            axis: "x",
            dir: 1,
            speed: 4.4,
            length: 2.8,
            width: 1.42,
            height: 1.22,
            bodyColor: "#DCD3C4",
            cabinColor: "#B7C3C9",
        },
        {
            id: "fv-bus",
            x: 28.0,
            z: 13.5,
            fromNode: "bridge_e",
            toNode: "se",
            axis: "x",
            dir: -1,
            speed: 3.4,
            length: 5.0,
            width: 1.68,
            height: 2.05,
            bodyColor: "#4F6B7A",
            cabinColor: "#B7C9D1",
            isBus: true,
        },
        {
            id: "fv-terracotta",
            x: 18.5,
            z: 22.0,
            fromNode: "se",
            toNode: "coast_e",
            axis: "z",
            dir: 1,
            speed: 4.6,
            length: 2.8,
            width: 1.42,
            height: 1.22,
            bodyColor: "#A65D4E",
            cabinColor: "#C8B8AE",
        },
        {
            id: "fv-forest",
            x: -2.0,
            z: 31.5,
            fromNode: "coast_w",
            toNode: "coast_e",
            axis: "x",
            dir: 1,
            speed: 4.5,
            length: 2.9,
            width: 1.45,
            height: 1.26,
            bodyColor: "#496154",
            cabinColor: "#B4C2BA",
        },
        {
            id: "fv-ochre",
            x: 6.0,
            z: -15.0,
            fromNode: "ne",
            toNode: "nw",
            axis: "x",
            dir: -1,
            speed: 4.7,
            length: 2.85,
            width: 1.44,
            height: 1.24,
            bodyColor: "#C29958",
            cabinColor: "#D6CFC2",
        },
    ];
}

export function stepFreeVehicles(vehicles: FreeVehicleAgent[], dt: number): void {
    for (const v of vehicles) {
        const target = ROAD_NODES[v.toNode];
        if (!target) continue;

        // Right-hand lane offset so oncoming cars never collide!
        const laneOff = 1.25;
        const tx = v.axis === "z" ? target.x + (v.dir === 1 ? -laneOff : laneOff) : target.x;
        const tz = v.axis === "x" ? target.z + (v.dir === 1 ? laneOff : -laneOff) : target.z;

        const dx = tx - v.x;
        const dz = tz - v.z;
        const dist = Math.hypot(dx, dz);

        if (dist < 0.7) {
            // Reached intersection: randomly pick next outgoing road (prefer not immediate U-turn)
            const candidates = target.neighbors.filter((n) => n !== v.fromNode);
            const pool = candidates.length > 0 ? candidates : target.neighbors;
            const nextId = pool[Math.floor(Math.random() * pool.length)];
            const nextNode = ROAD_NODES[nextId];

            v.fromNode = v.toNode;
            v.toNode = nextId;
            if (Math.abs(nextNode.x - target.x) >= Math.abs(nextNode.z - target.z)) {
                v.axis = "x";
                v.dir = nextNode.x >= target.x ? 1 : -1;
            } else {
                v.axis = "z";
                v.dir = nextNode.z >= target.z ? 1 : -1;
            }
            continue;
        }

        const step = Math.min(dist, v.speed * dt);
        v.x += (dx / dist) * step;
        v.z += (dz / dist) * step;
    }
}

// ─── AUTONOMOUS ROAMING ANIMALS (Dogs, Cats, Swimming Ducks!) ─────────────────

export interface FreeAnimalAgent {
    id: string;
    kind: "dog" | "cat" | "duck";
    x: number;
    z: number;
    targetX: number;
    targetZ: number;
    facingX: number;
    facingZ: number;
    speed: number;
    timer: number;
    color: string;
}

export function createInitialFreeAnimals(): FreeAnimalAgent[] {
    return [
        { id: "dog-1", kind: "dog", x: -16.0, z: 4.0, targetX: -12.0, targetZ: 19.0, facingX: 0.4, facingZ: 0.9, speed: 2.1, timer: 4, color: "#C89B63" },
        { id: "dog-2", kind: "dog", x: 13.5, z: 3.0, targetX: 18.0, targetZ: -3.0, facingX: 0.7, facingZ: -0.7, speed: 2.3, timer: 5, color: "#EAE3D5" },
        { id: "dog-3", kind: "dog", x: 4.0, z: 39.0, targetX: 16.0, targetZ: 41.0, facingX: 0.9, facingZ: 0.2, speed: 2.4, timer: 3.5, color: "#8B684C" },
        { id: "cat-1", kind: "cat", x: -25.0, z: -1.5, targetX: -26.2, targetZ: 4.5, facingX: -0.2, facingZ: 0.9, speed: 1.3, timer: 4.5, color: "#D99B58" },
        { id: "cat-2", kind: "cat", x: 11.5, z: -4.0, targetX: 15.0, targetZ: 2.0, facingX: 0.5, facingZ: 0.8, speed: 1.2, timer: 5.5, color: "#646970" },
        { id: "duck-1", kind: "duck", x: 28.5, z: 2.0, targetX: 30.5, targetZ: 18.0, facingX: 0.1, facingZ: 0.9, speed: 0.85, timer: 6, color: "#F2EDE4" },
        { id: "duck-2", kind: "duck", x: 15.2, z: -0.5, targetX: 16.8, targetZ: 1.5, facingX: 0.6, facingZ: 0.8, speed: 0.7, timer: 5, color: "#F2EDE4" },
        { id: "duck-3", kind: "duck", x: 29.8, z: -12.0, targetX: 28.0, targetZ: -2.0, facingX: -0.2, facingZ: 0.9, speed: 0.8, timer: 5.5, color: "#E8D59E" },
    ];
}

export function stepFreeAnimals(animals: FreeAnimalAgent[], dt: number): void {
    for (const a of animals) {
        a.timer -= dt;
        const dx = a.targetX - a.x;
        const dz = a.targetZ - a.z;
        const dist = Math.hypot(dx, dz);

        if (dist < 0.45 || a.timer <= 0) {
            a.timer = randRange(3.0, 8.0);
            if (a.kind === "duck") {
                if (a.id === "duck-2") {
                    a.targetX = randRange(13.8, 17.6);
                    a.targetZ = randRange(-2.0, 2.4);
                } else {
                    const tz = randRange(-22, 34);
                    const riverCenter = 29.5 + Math.sin(tz * 0.08) * 3.8;
                    a.targetX = riverCenter + randRange(-2.2, 2.2);
                    a.targetZ = tz;
                }
            } else if (a.kind === "cat") {
                a.targetX = a.id === "cat-1" ? randRange(-27.5, -23.5) : randRange(10, 20);
                a.targetZ = randRange(-8, 8);
            } else {
                a.targetX = randRange(-26, 44);
                a.targetZ = randRange(-18, 43);
            }
            continue;
        }

        const step = Math.min(dist, a.speed * dt);
        const ux = dx / dist;
        const uz = dz / dist;
        a.x += ux * step;
        a.z += uz * step;
        a.facingX = ux;
        a.facingZ = uz;
    }
}
