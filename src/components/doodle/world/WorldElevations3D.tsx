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
import { WORLD_LAMPS } from "@/lib/doodle/world3d";
import { buildCastShadowQuad, type CelestialState } from "@/lib/doodle/worldSim";

const INK = "#1B1918";

interface WorldItem {
    key: string;
    depth: number;
    node: React.ReactNode;
}

function renderSketchyBox(
    key: string,
    x0: number,
    x1: number,
    y0: number,
    y1: number,
    z0: number,
    z1: number,
    cam: Camera3D,
    celestial: CelestialState,
    colors: {
        top: string;
        bottom?: string;
        front: string;
        back: string;
        left: string;
        right: string;
    },
    castShadow = true,
): WorldItem | null {
    const pC = project3D(
        { x: (x0 + x1) * 0.5, y: (y0 + y1) * 0.5, z: (z0 + z1) * 0.5 },
        cam,
    );
    if (!pC.visible) return null;
    const faces = projectAxisBox(x0, x1, y0, y1, z0, z1, cam, colors);
    if (faces.length === 0) return null;

    const shQ =
        castShadow && y0 < 0.2
            ? projectQuad(
                  buildCastShadowQuad(x0, x1, y1 - y0, z0, z1, celestial.shadowSkew, 0.015),
                  cam,
              )
            : null;

    return {
        key,
        depth: pC.depth,
        node: (
            <g>
                {shQ && shQ.visible && (
                    <polygon
                        points={shQ.pointsStr}
                        fill="#1A1716"
                        opacity={celestial.shadowSkew.opacity * 0.78}
                    />
                )}
                {faces.map((f) => (
                    <g key={f.id}>
                        <path d={sketchQuadPath(f.pts2D, `${key}-${f.id}`, 1.2)} fill={f.fill} />
                        <path
                            d={sketchOvershootPath(f.pts2D, `${key}-o-${f.id}`, 2.4, 1.2)}
                            fill="none"
                            stroke={INK}
                            strokeWidth="1.45"
                            strokeLinecap="round"
                        />
                    </g>
                ))}
            </g>
        ),
    };
}

/**
 * Multi-Level 3D World Structures + Volumetric Streetlamps with Night Light Pools:
 * 1. Elevated Pedestrian Skybridge Overpass (Y = 4.6) spanning across West Avenue (X: -22..-7)
 *    with 3D support columns, railings, and staircases!
 * 2. Raised City Park Terrace (Y = 1.4) with 3D stone steps overlooking the pond!
 * 3. Volumetric 3D Streetlamps that automatically illuminate with warm glow cones at dusk/night!
 */
export function buildMultiLevelStructures3D(
    cam: Camera3D,
    celestial: CelestialState,
): WorldItem[] {
    const items: WorldItem[] = [];

    // 1. ELEVATED SKYBRIDGE OVERPASS (Y = 4.6) spanning across West Avenue!
    const deck = renderSketchyBox(
        "skybridge-deck",
        -22.2,
        -6.8,
        4.15,
        4.6,
        7.1,
        9.3,
        cam,
        celestial,
        {
            top: "#E4DDD3",
            bottom: "#A89F94",
            front: "#D4C9BC",
            back: "#C2B6A8",
            left: "#C7BBB0",
            right: "#DDD3C7",
        },
        false,
    );
    if (deck) items.push(deck);

    // Skybridge Support Pillars
    for (const px of [-21.4, -17.0, -10.0, -7.4]) {
        const pil = renderSketchyBox(
            `bridge-pil-${px}`,
            px - 0.35,
            px + 0.35,
            0,
            4.15,
            7.4,
            9.0,
            cam,
            celestial,
            {
                top: "#BFB5A8",
                front: "#CFC6BA",
                back: "#B3A99C",
                left: "#B8AEA1",
                right: "#D6CEC2",
            },
        );
        if (pil) items.push(pil);
    }

    // Skybridge Safety Railings (projected 3D sketchy handrails)
    for (const rz of [7.18, 9.22]) {
        const rA = project3D({ x: -22.1, y: 5.5, z: rz }, cam);
        const rB = project3D({ x: -6.9, y: 5.5, z: rz }, cam);
        if (rA.visible && rB.visible) {
            items.push({
                key: `bridge-rail-${rz}`,
                depth: (rA.depth + rB.depth) * 0.5 - 0.2,
                node: (
                    <path
                        d={sketchLinePath(rA.x, rA.y, rB.x, rB.y, `br-${rz}`, 1.2)}
                        fill="none"
                        stroke={INK}
                        strokeWidth="2.1"
                        strokeLinecap="round"
                    />
                ),
            });
        }
    }

    // 3D Staircase Steps rising on East side of Skybridge (X: -6.8..-4.2)
    for (let st = 0; st < 5; st++) {
        const sy = st * 0.85;
        const sx = -4.2 - st * 0.52;
        const stepBox = renderSketchyBox(
            `bridge-step-${st}`,
            sx - 0.52,
            sx,
            0,
            sy + 0.85,
            7.2,
            9.2,
            cam,
            celestial,
            {
                top: "#E2DACF",
                front: "#CEC4B7",
                back: "#B8AEA1",
                left: "#C4B9AC",
                right: "#D9D0C4",
            },
            false,
        );
        if (stepBox) items.push(stepBox);
    }

    // 2. RAISED CITY PARK TERRACE (Y = 1.4) overlooking the pond!
    const terrace = renderSketchyBox(
        "park-terrace",
        13.2,
        19.8,
        0,
        1.4,
        -9.2,
        -5.8,
        cam,
        celestial,
        {
            top: "#D8E5CD",
            front: "#C4B8A5",
            back: "#B3A794",
            left: "#BCB09D",
            right: "#CFC3B0",
        },
    );
    if (terrace) items.push(terrace);

    // 3. VOLUMETRIC 3D STREETLAMPS WITH AUTOMATIC NIGHT GLOW CONES!
    for (const lm of WORLD_LAMPS) {
        const pBase = project3D({ x: lm.x, y: 0, z: lm.z }, cam);
        const pTop = project3D({ x: lm.x, y: 3.6, z: lm.z }, cam);
        const pArm = project3D({ x: lm.x + 0.65, y: 3.55, z: lm.z }, cam);
        const pGround = project3D({ x: lm.x + 0.65, y: 0.02, z: lm.z }, cam);
        if (!pBase.visible || !pTop.visible) continue;

        const plinth = projectAxisBox(
            lm.x - 0.22,
            lm.x + 0.22,
            0,
            0.48,
            lm.z - 0.22,
            lm.z + 0.22,
            cam,
            {
                top: "#94A3B8",
                front: "#64748B",
                back: "#475569",
                left: "#526072",
                right: "#758599",
            },
        );

        items.push({
            key: `vol-${lm.id}`,
            depth: (pBase.depth + pTop.depth) * 0.5,
            node: (
                <g>
                    {/* Night Volumetric Light Pool on the Street */}
                    {celestial.lampGlow > 0.05 && pGround.visible && pArm.visible && (
                        <g opacity={celestial.lampGlow}>
                            <polygon
                                points={`${pArm.x.toFixed(1)},${pArm.y.toFixed(1)} ${(pGround.x - Math.max(18, pGround.scale * 1.4)).toFixed(1)},${pGround.y.toFixed(1)} ${(pGround.x + Math.max(18, pGround.scale * 1.4)).toFixed(1)},${pGround.y.toFixed(1)}`}
                                fill="#FFE8A3"
                                opacity="0.22"
                            />
                            <ellipse
                                cx={pGround.x}
                                cy={pGround.y}
                                rx={Math.max(16, pGround.scale * 1.35)}
                                ry={Math.max(6, pGround.scale * 0.48)}
                                fill="#FFE599"
                                opacity="0.32"
                            />
                        </g>
                    )}

                    {/* 3D Base Plinth */}
                    {plinth.map((f) => (
                        <path
                            key={f.id}
                            d={sketchQuadPath(f.pts2D, `${lm.id}-pl-${f.id}`, 0.7)}
                            fill={f.fill}
                            stroke={INK}
                            strokeWidth="1.2"
                        />
                    ))}

                    {/* 3D Pole & Arm */}
                    <path
                        d={sketchLinePath(pBase.x, pBase.y, pTop.x, pTop.y, `${lm.id}-pole`, 0.9)}
                        fill="none"
                        stroke="#334155"
                        strokeWidth={Math.max(2.0, pBase.scale * 0.06)}
                        strokeLinecap="round"
                    />
                    {pArm.visible && (
                        <path
                            d={sketchLinePath(pTop.x, pTop.y, pArm.x, pArm.y, `${lm.id}-arm`, 0.7)}
                            fill="none"
                            stroke="#334155"
                            strokeWidth={Math.max(1.8, pTop.scale * 0.05)}
                            strokeLinecap="round"
                        />
                    )}

                    {/* Glowing Lantern Bulb */}
                    {pArm.visible && (
                        <g>
                            {celestial.lampGlow > 0.05 && (
                                <circle
                                    cx={pArm.x}
                                    cy={pArm.y}
                                    r={Math.max(7, pArm.scale * 0.42)}
                                    fill="#FDE047"
                                    opacity={celestial.lampGlow * 0.42}
                                />
                            )}
                            <path
                                d={sketchCirclePath(pArm.x, pArm.y, Math.max(3, pArm.scale * 0.17), `${lm.id}-bulb`, 0.05)}
                                fill={celestial.lampGlow > 0.2 ? "#FEF08A" : "#E2E8F0"}
                                stroke={INK}
                                strokeWidth="1.2"
                            />
                        </g>
                    )}
                </g>
            ),
        });
    }

    return items;
}
