import { describe, expect, it } from "vitest";

import { dot3, getCamBasis, project3D, sub3 } from "./classroom3d";
import {
    ALLEY_BUILDINGS,
    ALLEY_LANTERNS,
    ALLEY_LEFT_WALL_X,
    ALLEY_ORIGIN_X,
    ALLEY_PRESETS,
    ALLEY_PROPS,
    ALLEY_RIGHT_WALL_X,
    ALLEY_WIRES,
    getAlleyBspOrder,
    sampleCatenaryWire3D,
    solveAlleyCamera3D,
} from "./alley3d";

describe("alley3d Sunset Alleyway 3D world", () => {
    it("supports unclamped 360x360 orbit and zoom without gimbal lock", () => {
        const angles = [
            { yaw: 0, pitch: 0 },
            { yaw: 90, pitch: 90 },
            { yaw: -180, pitch: -90 },
            { yaw: 360, pitch: 180 },
        ];

        for (const { yaw, pitch } of angles) {
            const { camera } = solveAlleyCamera3D("hero-alley", yaw, pitch, 1);
            const basis = getCamBasis(camera);
            expect(Math.abs(dot3(basis.forward, basis.up))).toBeLessThan(1e-4);
            expect(Math.abs(dot3(basis.forward, basis.right))).toBeLessThan(1e-4);
            const pT = project3D(camera.target, camera);
            expect(pT.visible).toBe(true);
            expect(Number.isFinite(pT.x)).toBe(true);
        }

        const { camera: base } = solveAlleyCamera3D("hero-alley", 0, 0, 1);
        const { camera: zoomedOut } = solveAlleyCamera3D("hero-alley", 0, 0, 0.5);
        const dBase = Math.hypot(
            sub3(base.pos, base.target).x,
            sub3(base.pos, base.target).y,
            sub3(base.pos, base.target).z,
        );
        const dOut = Math.hypot(
            sub3(zoomedOut.pos, zoomedOut.target).x,
            sub3(zoomedOut.pos, zoomedOut.target).y,
            sub3(zoomedOut.pos, zoomedOut.target).z,
        );
        expect(dOut).toBeCloseTo(dBase * 2, 2);
    });

    it("samples sagging 3D catenary power lines with maximum sag at midpoint", () => {
        const wire = ALLEY_WIRES[0];
        const pts = sampleCatenaryWire3D(wire, 0, 8);
        expect(pts.length).toBe(9);
        const mid = pts[4];
        const linearMidY = (wire.a.y + wire.b.y) * 0.5;
        expect(mid.y).toBeLessThan(linearMidY);
    });

    it("provides complete alleyway architecture, lanterns, props, and 5 camera presets", () => {
        expect(ALLEY_PRESETS.length).toBe(5);
        expect(ALLEY_BUILDINGS.filter((b) => b.side === "left").length).toBe(4);
        expect(ALLEY_BUILDINGS.filter((b) => b.side === "right").length).toBe(4);
        expect(ALLEY_LANTERNS.length).toBe(2);
        expect(ALLEY_PROPS.length).toBeGreaterThanOrEqual(6);
        expect(ALLEY_WIRES.length).toBeGreaterThanOrEqual(10);
    });

    it("computes mathematically exact 2-plane BSP order so walls never occlude interior alley props", () => {
        // Inside the alley corridor: both walls draw strictly BEFORE alley-interior props!
        expect(getAlleyBspOrder(ALLEY_ORIGIN_X)).toEqual([
            "left-buildings",
            "right-buildings",
            "alley-interior",
        ]);
        // Viewing from west of left buildings: left buildings draw last (closest)
        expect(getAlleyBspOrder(ALLEY_LEFT_WALL_X - 5)).toEqual([
            "right-buildings",
            "alley-interior",
            "left-buildings",
        ]);
        // Viewing from east (classroom side): right buildings draw last (closest)
        expect(getAlleyBspOrder(ALLEY_RIGHT_WALL_X + 5)).toEqual([
            "left-buildings",
            "alley-interior",
            "right-buildings",
        ]);
    });
});
