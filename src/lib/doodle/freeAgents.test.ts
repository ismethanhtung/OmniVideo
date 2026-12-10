import { describe, expect, it } from "vitest";

import { CAMERA_PRESETS } from "./classroom3d";
import {
    createInitialFreeAnimals,
    createInitialFreeNpcs,
    createInitialFreeVehicles,
    stepFreeAnimals,
    stepFreeNpcs,
    stepFreeVehicles,
} from "./freeAgents";

describe("freeAgents autonomous open-world NPCs & vehicles", () => {
    it("wanders NPCs freely across ground, skybridge, and beach zones and reacts to rain", () => {
        const npcs = createInitialFreeNpcs();
        expect(npcs.length).toBeGreaterThanOrEqual(10);

        const initialX = npcs[0].pos.x;
        const initialZ = npcs[0].pos.z;

        for (let i = 0; i < 60; i++) {
            stepFreeNpcs(npcs, 0.1, false);
        }

        // NPC must have moved away from starting spot
        const moved = Math.hypot(npcs[0].pos.x - initialX, npcs[0].pos.z - initialZ);
        expect(moved).toBeGreaterThan(0.5);

        // Skybridge NPCs stay elevated on Y = 4.6
        const bridgeNpc = npcs.find((n) => n.zone === "skybridge");
        expect(bridgeNpc?.pos.y).toBeCloseTo(4.6, 2);

        // Trigger rain and step until idle/walk transitions apply rain moods
        for (let i = 0; i < 120; i++) {
            stepFreeNpcs(npcs, 0.1, true);
        }
        const rainMoods = npcs.map((n) => n.mood);
        expect(rainMoods.some((m) => m === "wow" || m === "anxious" || m === "sad")).toBe(true);
    });

    it("drives autonomous vehicles through road intersections and picks random outgoing turns", () => {
        const vehicles = createInitialFreeVehicles();
        expect(vehicles.length).toBeGreaterThanOrEqual(5);

        const startNodes = vehicles.map((v) => v.toNode);
        for (let i = 0; i < 200; i++) {
            stepFreeVehicles(vehicles, 0.1);
        }

        // At least some vehicles must have crossed intersections and picked new targets
        const changedTargets = vehicles.filter((v, idx) => v.toNode !== startNodes[idx]);
        expect(changedTargets.length).toBeGreaterThan(0);
        for (const v of vehicles) {
            expect(Number.isFinite(v.x)).toBe(true);
            expect(Number.isFinite(v.z)).toBe(true);
        }
    });

    it("exposes new coastal and river/pine-hill camera presets", () => {
        const ids = CAMERA_PRESETS.map((p) => p.id);
        expect(ids).toContain("coast-lighthouse");
        expect(ids).toContain("river-pines");
    });

    it("roams dogs, cats, and swimming ducks freely across the world", () => {
        const animals = createInitialFreeAnimals();
        expect(animals.filter((a) => a.kind === "dog").length).toBeGreaterThanOrEqual(3);
        const dog0 = animals[0];
        const x0 = dog0.x;
        const z0 = dog0.z;
        for (let i = 0; i < 40; i++) {
            stepFreeAnimals(animals, 0.1);
        }
        expect(Math.hypot(dog0.x - x0, dog0.z - z0)).toBeGreaterThan(0.5);
    });
});
