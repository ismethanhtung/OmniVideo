import { describe, expect, it } from "vitest";

import {
    signedNoise,
    sketchCirclePath,
    sketchLinePath,
    sketchQuadPath,
} from "./sketch3d";

describe("sketch3d global hand-drawn artistic path engine", () => {
    it("produces deterministic bounded noise in [-1, 1]", () => {
        const a = signedNoise(42);
        const b = signedNoise(42);
        expect(a).toBe(b);
        expect(a).toBeGreaterThanOrEqual(-1);
        expect(a).toBeLessThanOrEqual(1);
    });

    it("generates organic quadratic Bezier lines and closed quads", () => {
        const line = sketchLinePath(0, 0, 100, 0, "wall-edge-1", 1.5);
        expect(line.startsWith("M ")).toBe(true);
        expect(line).toContain(" Q ");

        const quad = sketchQuadPath(
            [
                { x: 0, y: 0 },
                { x: 100, y: 0 },
                { x: 100, y: 80 },
                { x: 0, y: 80 },
            ],
            "building-face",
            1.4,
        );
        expect(quad.startsWith("M ")).toBe(true);
        expect(quad.endsWith(" Z")).toBe(true);
        expect((quad.match(/ Q /g) || []).length).toBe(4);
    });

    it("generates organic 8-arc hand-drawn circle loops", () => {
        const circle = sketchCirclePath(200, 150, 40, "head-1", 0.045);
        expect(circle.startsWith("M ")).toBe(true);
        expect(circle.endsWith(" Z")).toBe(true);
        expect((circle.match(/ Q /g) || []).length).toBe(8);
    });

    it("returns empty string for degenerate polygons (< 3 points)", () => {
        expect(sketchQuadPath([{ x: 0, y: 0 }, { x: 10, y: 10 }], "deg")).toBe("");
    });
});
