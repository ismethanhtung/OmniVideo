import { describe, expect, it } from "vitest";

import {
    CAMERA_PRESETS,
    MAX_ORBIT_ZOOM,
    MIN_ORBIT_ZOOM,
    dot3,
    getCamBasis,
    isFaceVisible,
    project3D,
    projectAxisBox,
    projectQuad,
    solveCamera3D,
    solveTeacherAtTime,
    sub3,
} from "./classroom3d";
import {
    WORLD_BUILDINGS,
    WORLD_TREES,
    WORLD_VEHICLES,
    solveVehicleAtTime,
} from "./world3d";

describe("classroom3d open-world engine", () => {
    const teacher = solveTeacherAtTime(4.0);

    it("supports unclamped 360x360 spherical orbit including overhead, underneath, and upside-down without gimbal lock", () => {
        const testAngles = [
            { yaw: 0, pitch: 90 },
            { yaw: 45, pitch: -90 },
            { yaw: 180, pitch: 180 },
            { yaw: -270, pitch: -135 },
            { yaw: 720, pitch: 270 },
        ];

        for (const { yaw, pitch } of testAngles) {
            const { camera } = solveCamera3D("wide", 0, teacher, yaw, pitch, 1);
            const basis = getCamBasis(camera);

            // Basis vectors must be finite, unit-length, and mutually orthogonal
            expect(Number.isFinite(camera.pos.x)).toBe(true);
            expect(Number.isFinite(camera.pos.y)).toBe(true);
            expect(Number.isFinite(camera.pos.z)).toBe(true);
            expect(Math.abs(dot3(basis.forward, basis.up))).toBeLessThan(1e-4);
            expect(Math.abs(dot3(basis.forward, basis.right))).toBeLessThan(1e-4);
            expect(Math.abs(dot3(basis.up, basis.right))).toBeLessThan(1e-4);

            // Target must project cleanly onto screen center
            const pTarget = project3D(camera.target, camera);
            expect(pTarget.visible).toBe(true);
            expect(Number.isFinite(pTarget.x)).toBe(true);
            expect(Number.isFinite(pTarget.y)).toBe(true);
        }

        // Negative pitch orbits genuinely below the floor (y < 0)
        const { camera: underCam } = solveCamera3D("wide", 0, teacher, 0, -90, 1);
        expect(underCam.pos.y).toBeLessThan(0);
    });

    it("scales camera distance smoothly with orbitZoom and clamps extreme zoom inputs", () => {
        const { camera: baseCam } = solveCamera3D("wide", 0, teacher, 0, 0, 1);
        const { camera: zoomOutCam } = solveCamera3D("wide", 0, teacher, 0, 0, 0.25);
        const { camera: zoomInCam } = solveCamera3D("wide", 0, teacher, 0, 0, 2.0);
        const { camera: tooFarCam } = solveCamera3D("wide", 0, teacher, 0, 0, 0.001);
        const { camera: tooCloseCam } = solveCamera3D("wide", 0, teacher, 0, 0, 99);

        const dist = (c: typeof baseCam) => {
            const d = sub3(c.pos, c.target);
            return Math.hypot(d.x, d.y, d.z);
        };

        const dBase = dist(baseCam);
        expect(dist(zoomOutCam)).toBeCloseTo(dBase / 0.25, 2);
        expect(dist(zoomInCam)).toBeCloseTo(dBase / 2.0, 2);
        expect(dist(tooFarCam)).toBeCloseTo(dBase / MIN_ORBIT_ZOOM, 2);
        expect(dist(tooCloseCam)).toBeCloseTo(dBase / MAX_ORBIT_ZOOM, 2);
    });

    it("backface-culls and projects 3D axis boxes cleanly", () => {
        const { camera } = solveCamera3D("city-aerial", 0, teacher, 0, 0, 1);
        const faces = projectAxisBox(-2, 2, 0, 6, -2, 2, camera, {
            top: "#eee",
            front: "#ddd",
            back: "#ccc",
            left: "#bbb",
            right: "#aaa",
        });

        // At most 3 faces of a convex axis-aligned box are visible at once
        expect(faces.length).toBeGreaterThan(0);
        expect(faces.length).toBeLessThanOrEqual(3);
        expect(
            isFaceVisible({ x: 0, y: 6, z: 0 }, { x: 0, y: 1, z: 0 }, camera),
        ).toBe(true);
        expect(
            isFaceVisible({ x: 0, y: 0, z: 0 }, { x: 0, y: -1, z: 0 }, camera),
        ).toBe(false);
    });

    it("handles near-plane clipping when quad sits completely behind camera", () => {
        const { camera } = solveCamera3D("wide", 0, teacher, 0, 0, 1);
        const behind = projectQuad(
            [
                { x: -1, y: 0, z: 30 },
                { x: 1, y: 0, z: 30 },
                { x: 1, y: 2, z: 30 },
                { x: -1, y: 2, z: 30 },
            ],
            camera,
        );
        expect(behind.visible).toBe(false);
    });

    it("exposes open-world camera presets, skyscrapers, trees, and animated vehicles", () => {
        const presetIds = CAMERA_PRESETS.map((p) => p.id);
        expect(presetIds).toContain("alley-hero");
        expect(presetIds).toContain("city-aerial");
        expect(presetIds).toContain("street-level");
        expect(WORLD_BUILDINGS.length).toBeGreaterThanOrEqual(8);
        expect(WORLD_TREES.length).toBeGreaterThanOrEqual(10);
        expect(WORLD_VEHICLES.length).toBeGreaterThanOrEqual(4);

        const v0 = solveVehicleAtTime(WORLD_VEHICLES[0], 0);
        const v1 = solveVehicleAtTime(WORLD_VEHICLES[0], 3);
        expect(v1.center.x).not.toBe(v0.center.x);
    });
});
