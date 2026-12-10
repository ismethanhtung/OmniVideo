"use client";

import React from "react";
import {
    Camera3D,
    project3D,
    projectAxisBox,
    projectQuad,
} from "@/lib/doodle/classroom3d";
import {
    sketchCirclePath,
    sketchLinePath,
    sketchOvershootPath,
    sketchQuadPath,
} from "@/lib/doodle/sketch3d";
import type { WorldTree } from "@/lib/doodle/world3d";
import { buildCastShadowQuad, type CelestialState } from "@/lib/doodle/worldSim";

const INK = "#1B1918";

/**
 * Volumetric 3D Hand-Drawn Tree Component:
 * - Tapered 4-sided 3D trunk prism (with architectural overshoot ink).
 * - Branching 3D wooden limbs.
 * - Multi-layered shaded & sunlit organic foliage puffs (`sketchCirclePath`).
 * - Live dynamic Sun/Moon cast shadow on the ground!
 */
export function buildVolumetricTree3D(
    tr: WorldTree,
    cam: Camera3D,
    celestial: CelestialState,
    simTime: number,
): { key: string; depth: number; node: React.ReactNode } | null {
    const base = project3D({ x: tr.x, y: 0, z: tr.z }, cam);
    const sway = Math.sin(simTime * 1.7 + tr.swayPhase) * 0.11;
    const crownC = { x: tr.x + sway * 0.5, y: tr.trunkH + tr.canopyR * 0.35, z: tr.z + sway };
    const top = project3D(crownC, cam);
    if (!base.visible || !top.visible) return null;

    // 1. Live Sun/Moon Cast Shadow on the ground
    const shQuad = projectQuad(
        buildCastShadowQuad(
            tr.x - tr.canopyR * 0.7,
            tr.x + tr.canopyR * 0.7,
            tr.trunkH * 0.9,
            tr.z - tr.canopyR * 0.7,
            tr.z + tr.canopyR * 0.7,
            celestial.shadowSkew,
            0.015,
        ),
        cam,
    );

    // 2. Volumetric 3D Trunk Prism
    const tw = 0.22;
    const trunkFaces = projectAxisBox(
        tr.x - tw,
        tr.x + tw,
        0,
        tr.trunkH * 0.85,
        tr.z - tw,
        tr.z + tw,
        cam,
        {
            top: "#7A5B40",
            front: "#8B694C",
            back: "#6B4E36",
            left: "#73543B",
            right: "#967456",
        },
    );

    // 3. 3D Wooden Branches reaching into foliage
    const forkPt = project3D({ x: tr.x, y: tr.trunkH * 0.7, z: tr.z }, cam);
    const brL = project3D({ x: tr.x - tr.canopyR * 0.52 + sway * 0.4, y: tr.trunkH + 0.1, z: tr.z + sway * 0.5 }, cam);
    const brR = project3D({ x: tr.x + tr.canopyR * 0.52 + sway * 0.4, y: tr.trunkH + 0.15, z: tr.z + sway * 0.5 }, cam);

    // 4. Layered Organic 3D Foliage Clusters (shadowed lower base + main + sunlit crown)
    const puffLowL = project3D(
        { x: tr.x - tr.canopyR * 0.56 + sway * 0.5, y: tr.trunkH + 0.05, z: tr.z + sway },
        cam,
    );
    const puffLowR = project3D(
        { x: tr.x + tr.canopyR * 0.56 + sway * 0.5, y: tr.trunkH + 0.08, z: tr.z + sway },
        cam,
    );
    const puffTop = project3D(
        { x: tr.x + sway * 0.65, y: tr.trunkH + tr.canopyR * 0.78, z: tr.z + sway },
        cam,
    );
    const rMain = Math.max(6, top.scale * tr.canopyR);
    const shadeMul = celestial.isNight ? 0.72 : 1;

    return {
        key: tr.id,
        depth: (base.depth + top.depth) * 0.5,
        node: (
            <g opacity={shadeMul < 1 ? 0.92 : 1}>
                {/* Dynamic Sun-Cast Ground Shadow */}
                {shQuad.visible && (
                    <polygon
                        points={shQuad.pointsStr}
                        fill="#182019"
                        opacity={celestial.shadowSkew.opacity * 0.85}
                    />
                )}

                {/* Volumetric 3D Trunk Prism with Manga Overshoot Ink */}
                {trunkFaces.map((f) => (
                    <g key={f.id}>
                        <path d={sketchQuadPath(f.pts2D, `${tr.id}-t-${f.id}`, 0.9)} fill={f.fill} />
                        <path
                            d={sketchOvershootPath(f.pts2D, `${tr.id}-to-${f.id}`, 1.8, 0.9)}
                            fill="none"
                            stroke={INK}
                            strokeWidth="1.35"
                            strokeLinecap="round"
                        />
                    </g>
                ))}

                {/* 3D Branches */}
                {forkPt.visible && brL.visible && (
                    <path
                        d={sketchLinePath(forkPt.x, forkPt.y, brL.x, brL.y, `${tr.id}-bl`, 1.0)}
                        fill="none"
                        stroke="#5C422C"
                        strokeWidth={Math.max(1.8, base.scale * 0.065)}
                        strokeLinecap="round"
                    />
                )}
                {forkPt.visible && brR.visible && (
                    <path
                        d={sketchLinePath(forkPt.x, forkPt.y, brR.x, brR.y, `${tr.id}-br`, 1.0)}
                        fill="none"
                        stroke="#5C422C"
                        strokeWidth={Math.max(1.8, base.scale * 0.065)}
                        strokeLinecap="round"
                    />
                )}

                {/* Layered Organic Foliage Clusters */}
                {puffLowL.visible && (
                    <path
                        d={sketchCirclePath(puffLowL.x, puffLowL.y, rMain * 0.72, `${tr.id}-fl`, 0.09)}
                        fill="#538462"
                        stroke={INK}
                        strokeWidth="1.35"
                    />
                )}
                {puffLowR.visible && (
                    <path
                        d={sketchCirclePath(puffLowR.x, puffLowR.y, rMain * 0.7, `${tr.id}-fr`, 0.09)}
                        fill={tr.canopyColor}
                        stroke={INK}
                        strokeWidth="1.35"
                    />
                )}
                <path
                    d={sketchCirclePath(top.x, top.y, rMain * 0.86, `${tr.id}-fm`, 0.08)}
                    fill={tr.canopyColor}
                    stroke={INK}
                    strokeWidth="1.5"
                />
                {puffTop.visible && (
                    <path
                        d={sketchCirclePath(puffTop.x, puffTop.y, rMain * 0.56, `${tr.id}-ft`, 0.08)}
                        fill={tr.canopyHighlight}
                        stroke={INK}
                        strokeWidth="1.25"
                    />
                )}
            </g>
        ),
    };
}
