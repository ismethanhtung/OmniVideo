import { describe, expect, it } from "vitest";

import { solveCamera3D, solveTeacherAtTime } from "./classroom3d";
import { sketchOvershootPath } from "./sketch3d";
import { WORLD_VEHICLES, solveVehicleAtTime } from "./world3d";
import {
    WORLD_BIRDS,
    WORLD_NPCS,
    buildCastShadowQuad,
    computeCelestialState,
    solveBirdAtTime,
    solveNpcAtTime,
} from "./worldSim";

describe("worldSim living 3D world simulation", () => {
    it("computes smooth 24h Day/Night Sun & Moon lighting, shadows, and night lamp glow", () => {
        const noon = computeCelestialState(12, false);
        const sunset = computeCelestialState(17.5, false);
        const midnight = computeCelestialState(23.5, false);
        const rainyNoon = computeCelestialState(12, true);

        expect(noon.isNight).toBe(false);
        expect(noon.lampGlow).toBe(0);
        expect(midnight.isNight).toBe(true);
        expect(midnight.lampGlow).toBe(1);
        expect(rainyNoon.lampGlow).toBeGreaterThan(0);
        expect(sunset.orbPos.y).toBeGreaterThan(0);

        const shadow = buildCastShadowQuad(-2, 2, 10, -2, 2, sunset.shadowSkew);
        // True convex hull of 8 projected corners has 4..6 vertices and stays anchored to the base!
        expect(shadow.length).toBeGreaterThanOrEqual(4);
        expect(shadow.length).toBeLessThanOrEqual(6);
        expect(shadow[0].y).toBeCloseTo(0.015, 3);
        const xs = shadow.map((p) => p.x);
        expect(Math.min(...xs)).toBeLessThanOrEqual(-2);
        expect(Math.max(...xs)).toBeGreaterThanOrEqual(2);
    });

    it("keeps vehicles moving smoothly past 24s without resetting and supports free camera panOffset", () => {
        const vBefore = solveVehicleAtTime(WORLD_VEHICLES[0], 23.9);
        const vAfter = solveVehicleAtTime(WORLD_VEHICLES[0], 24.1);
        expect(Math.abs(vAfter.center.x - vBefore.center.x)).toBeLessThan(1.5);

        const teacher = solveTeacherAtTime(0);
        const base = solveCamera3D("alley-hero", 0, teacher, 0, 0, 1);
        const panned = solveCamera3D("alley-hero", 0, teacher, 0, 0, 1, { x: 10, y: 2, z: -5 });
        expect(panned.camera.target.x).toBeCloseTo(base.camera.target.x + 10, 3);
        expect(panned.camera.target.y).toBeCloseTo(base.camera.target.y + 2, 3);
        expect(panned.camera.target.z).toBeCloseTo(base.camera.target.z - 5, 3);
    });

    it("drives autonomous free-roaming NPCs endlessly across multi-level elevations and reacts to rain", () => {
        expect(WORLD_NPCS.length).toBeGreaterThanOrEqual(7);
        const bridgeNpc = WORLD_NPCS.find((n) => n.id === "npc-bridge-1");
        expect(bridgeNpc).toBeDefined();

        const st0 = solveNpcAtTime(bridgeNpc!, 0, false);
        const stLate = solveNpcAtTime(bridgeNpc!, 999.5, false);
        expect(st0.pos.y).toBeCloseTo(4.6, 2); // elevated skybridge height!
        expect(Number.isFinite(stLate.pos.x)).toBe(true);

        const stRain = solveNpcAtTime(bridgeNpc!, 10, true);
        expect(["wow", "sad"]).toContain(stRain.mood);
    });

    it("animates soaring 3D birds with finite positions and wing flap", () => {
        expect(WORLD_BIRDS.length).toBeGreaterThanOrEqual(4);
        const b0 = solveBirdAtTime(WORLD_BIRDS[0], 0);
        const b1 = solveBirdAtTime(WORLD_BIRDS[0], 2.5);
        expect(b1.pos.x).not.toBe(b0.pos.x);
        expect(Math.abs(b1.wingFlap)).toBeLessThanOrEqual(1);
    });

    it("generates architectural corner-overshoot ink strokes for polygons", () => {
        const path = sketchOvershootPath(
            [
                { x: 100, y: 100 },
                { x: 200, y: 100 },
                { x: 200, y: 180 },
                { x: 100, y: 180 },
            ],
            "box-corner",
            2.8,
            1.4,
        );
        expect((path.match(/M /g) || []).length).toBe(4);
        expect((path.match(/ Q /g) || []).length).toBe(4);
    });
});
