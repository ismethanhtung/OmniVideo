import { describe, expect, it } from "vitest";
import {
    CAMERA_PRESETS,
    dot3,
    solveCamera3D,
    solveTeacherAtTime,
} from "./classroom3d";
import {
    TRAIN_TRACK_LENGTH,
    buildOrientedShadowPoly,
    getLocomotiveStateAtTime,
    getTrainTrackSamples,
    getTrainTunnelPortals,
    projectOrientedBox,
    sampleTrainTrack,
} from "./train3d";

describe("3D Scenic Railway & Articulated Train (train3d)", () => {
    it("forms a smooth closed loop with valid orthonormal frames", () => {
        expect(TRAIN_TRACK_LENGTH).toBeGreaterThan(220);

        const start = sampleTrainTrack(0);
        const end = sampleTrainTrack(TRAIN_TRACK_LENGTH);
        expect(Math.hypot(start.pos.x - end.pos.x, start.pos.y - end.pos.y, start.pos.z - end.pos.z)).toBeLessThan(0.05);

        const samples = getTrainTrackSamples(4.0);
        expect(samples.length).toBeGreaterThan(50);

        for (const s of samples) {
            expect(Math.abs(dot3(s.fwd, s.right))).toBeLessThan(1e-4);
            expect(Math.abs(dot3(s.fwd, s.up))).toBeLessThan(1e-4);
            expect(Math.abs(dot3(s.right, s.up))).toBeLessThan(1e-4);
            expect(s.up.y).toBeGreaterThan(0.5);
        }
    });

    it("passes through both the Mountain Tunnel and the River Steel Truss Bridge", () => {
        const samples = getTrainTrackSamples(1.5);
        const tunnelSamples = samples.filter((s) => s.inTunnel);
        const bridgeSamples = samples.filter((s) => s.onBridge);
        const openSamples = samples.filter((s) => !s.inTunnel && !s.onBridge);

        expect(tunnelSamples.length).toBeGreaterThan(4);
        expect(bridgeSamples.length).toBeGreaterThan(4);
        expect(openSamples.length).toBeGreaterThan(30);

        const { entry, exit } = getTrainTunnelPortals();
        expect(Math.hypot(entry.pos.x - exit.pos.x, entry.pos.z - exit.pos.z)).toBeGreaterThan(8);
    });

    it("backface-culls oriented 3D train carriages to at most 3 visible faces", () => {
        const s = sampleTrainTrack(25);
        const cam = {
            pos: { x: s.pos.x + 8, y: s.pos.y + 5, z: s.pos.z + 9 },
            target: s.pos,
            fov: 540,
        };
        const faces = projectOrientedBox(
            { x: s.pos.x, y: s.pos.y + 1.2, z: s.pos.z },
            { hx: 0.86, hy: 0.92, hz: 2.1 },
            s,
            cam,
            {
                top: "#4B4F54",
                bottom: "#2A2C2E",
                front: "#35494C",
                back: "#35494C",
                left: "#3E575B",
                right: "#486469",
            },
        );
        expect(faces.length).toBeGreaterThanOrEqual(1);
        expect(faces.length).toBeLessThanOrEqual(3);
    });

    it("projects convex-hull oriented shadows onto track elevation", () => {
        const s = sampleTrainTrack(40);
        const poly = buildOrientedShadowPoly(
            { x: s.pos.x, y: s.pos.y + 1.2, z: s.pos.z },
            { hx: 0.86, hy: 1.2, hz: 2.1 },
            s,
            { x: -0.7, z: 0.5 },
            s.pos.y,
        );
        expect(poly.length).toBeGreaterThanOrEqual(4);
        for (const p of poly) {
            expect(p.y).toBeCloseTo(s.pos.y + 0.02, 4);
        }
    });

    it("exposes train-follow and train-bridge camera presets and tracks live motion", () => {
        const ids = CAMERA_PRESETS.map((p) => p.id);
        expect(ids).toContain("train-follow");
        expect(ids).toContain("train-bridge");

        const teacher = solveTeacherAtTime(0);
        const t0 = getLocomotiveStateAtTime(0);
        const t5 = getLocomotiveStateAtTime(5);
        expect(Math.hypot(t5.pos.x - t0.pos.x, t5.pos.z - t0.pos.z)).toBeGreaterThan(10);

        const c0 = solveCamera3D("train-follow", 0, teacher, 0, 0, 1, undefined, t0);
        const c5 = solveCamera3D("train-follow", 5, teacher, 0, 0, 1, undefined, t5);
        expect(Math.hypot(c5.camera.target.x - c0.camera.target.x, c5.camera.target.z - c0.camera.target.z)).toBeGreaterThan(10);

        const bridgeCam = solveCamera3D("train-bridge", 0, teacher, 0, 0, 1);
        expect(bridgeCam.activeShotLabel).toContain("Cầu Sắt");
    });
});
