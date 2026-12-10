"use client";

import React from "react";
import { Camera3D } from "@/lib/doodle/classroom3d";
import {
    WORLD_NPCS,
    solveNpcAtTime,
    type CelestialState,
    type ExpressiveMood,
} from "@/lib/doodle/worldSim";
import { buildExpressiveStickman3D } from "./SketchFace3D";

/**
 * Builds all autonomous free-roaming NPC citizens across sidewalks, park terraces,
 * elevated skybridge overpass, and the Sunset Alleyway.
 */
export function buildAutonomousNpcs3D(
    cam: Camera3D,
    celestial: CelestialState,
    simTime: number,
    isRaining: boolean,
    moodOverride: ExpressiveMood | "auto" = "auto",
    strokeScale = 1,
    shadowIntensity = 1,
): Array<{ key: string; depth: number; node: React.ReactNode }> {
    const items: Array<{ key: string; depth: number; node: React.ReactNode }> = [];

    for (const cfg of WORLD_NPCS) {
        const st = solveNpcAtTime(cfg, simTime, isRaining);
        const dist = Math.hypot(cam.pos.x - st.pos.x, cam.pos.z - st.pos.z);
        if (dist > 55) continue;

        const item = buildExpressiveStickman3D({
            id: cfg.id,
            pos: st.pos,
            facingXZ: st.facingXZ,
            mood: moodOverride === "auto" ? st.mood : moodOverride,
            isWalking: st.isWalking,
            hasGlasses: cfg.hasGlasses,
            emote: st.emote,
            scaleMul: 0.96,
            strokeScale,
            shadowIntensity,
            cam,
            celestial,
            simTime,
        });
        if (item) items.push(item);
    }

    return items;
}
