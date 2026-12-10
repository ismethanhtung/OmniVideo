"use client";

import React from "react";
import {
    Camera3D,
    Vec3,
    dot3,
    norm3,
    project3D,
    projectQuad,
    sub3,
} from "@/lib/doodle/classroom3d";
import { sketchCirclePath } from "@/lib/doodle/sketch3d";
import {
    buildCastShadowQuad,
    type CelestialState,
    type ExpressiveMood,
} from "@/lib/doodle/worldSim";

const INK = "#181615";

export interface Stickman3DProps {
    id: string;
    pos: Vec3;
    facingXZ: { x: number; z: number };
    mood: ExpressiveMood;
    isWalking?: boolean;
    hasGlasses?: boolean;
    emote?: string | null;
    scaleMul?: number;
    strokeScale?: number;
    shadowIntensity?: number;
    cam: Camera3D;
    celestial: CelestialState;
    simTime: number;
}

/**
 * Reference-faithful Stickman Character Component:
 * - Exact proportions: large expressive cel-shaded head (~44% height), slender spine.
 * - 2-segment arms (shoulder -> elbow -> wrist) with crisp `X` cross hands!
 * - 2-segment legs (hip -> knee -> ankle) with horizontal flat feet!
 * - 9 ultra-expressive reference faces (`wow`, `anxious`, `angry`, `happy`, `laugh`, `smirk`, `sad`, `tired`, `calm`, `back`).
 * - Physically accurate ground cast shadow anchored flush at the feet!
 */
export function buildExpressiveStickman3D({
    id,
    pos,
    facingXZ,
    mood,
    isWalking = false,
    hasGlasses = false,
    emote = null,
    scaleMul = 1,
    strokeScale = 1,
    shadowIntensity = 1,
    cam,
    celestial,
    simTime,
}: Stickman3DProps): { key: string; depth: number; node: React.ReactNode } | null {
    const walkPhase = isWalking ? simTime * 6.5 : simTime * 2.2;
    const bounce = isWalking
        ? Math.abs(Math.cos(walkPhase)) * 0.045
        : Math.sin(walkPhase) * 0.014;
    const stride = isWalking ? Math.sin(walkPhase) * 0.24 : 0;

    // Exact proportions matching reference images
    const headR = 0.45 * scaleMul;
    const headY = pos.y + 1.52 * scaleMul + bounce;
    const neckY = headY - headR + 0.01;
    const shY = neckY - 0.14 * scaleMul;
    const hipY = pos.y + 0.58 * scaleMul + bounce;

    const headC: Vec3 = { x: pos.x, y: headY, z: pos.z };
    const pHead = project3D(headC, cam);
    if (!pHead.visible) return null;

    const rPx = Math.max(6, headR * pHead.scale);
    const strokeW = Math.max(1.2, Math.min(3.4, rPx * 0.062 * strokeScale));

    const fLen = Math.hypot(facingXZ.x, facingXZ.z) || 1;
    const fx = facingXZ.x / fLen;
    const fz = facingXZ.z / fLen;
    const rx = -fz;
    const rz = fx;

    const camDir = norm3(sub3(cam.pos, headC));
    const frontDot = dot3({ x: fx, y: 0, z: fz }, camDir);
    const showFace = mood !== "back" && frontDot > 0.05;

    // ─── 2-SEGMENT LEGS (Hip -> Knee -> Ankle) + HORIZONTAL FLAT FEET ───
    const pNeck = project3D({ x: pos.x, y: neckY, z: pos.z }, cam);
    const pHip = project3D({ x: pos.x, y: hipY, z: pos.z }, cam);

    const kneeL3 = {
        x: pos.x - rx * 0.14 + fx * stride * 0.65,
        y: pos.y + 0.30 * scaleMul + Math.max(0, stride * 0.18),
        z: pos.z - rz * 0.14 + fz * stride * 0.65,
    };
    const ankleL3 = {
        x: pos.x - rx * 0.15 + fx * stride,
        y: pos.y + 0.01,
        z: pos.z - rz * 0.15 + fz * stride,
    };
    const footTipL3 = {
        x: ankleL3.x - rx * 0.14 + fx * 0.06,
        y: pos.y + 0.01,
        z: ankleL3.z - rz * 0.14 + fz * 0.06,
    };

    const kneeR3 = {
        x: pos.x + rx * 0.14 - fx * stride * 0.65,
        y: pos.y + 0.30 * scaleMul + Math.max(0, -stride * 0.18),
        z: pos.z + rz * 0.14 - fz * stride * 0.65,
    };
    const ankleR3 = {
        x: pos.x + rx * 0.15 - fx * stride,
        y: pos.y + 0.01,
        z: pos.z + rz * 0.15 - fz * stride,
    };
    const footTipR3 = {
        x: ankleR3.x + rx * 0.14 + fx * 0.06,
        y: pos.y + 0.01,
        z: ankleR3.z + rz * 0.14 + fz * 0.06,
    };

    const pKneeL = project3D(kneeL3, cam);
    const pAnkleL = project3D(ankleL3, cam);
    const pFootL = project3D(footTipL3, cam);
    const pKneeR = project3D(kneeR3, cam);
    const pAnkleR = project3D(ankleR3, cam);
    const pFootR = project3D(footTipR3, cam);

    // ─── 2-SEGMENT ARMS (Shoulder -> Elbow -> Wrist) + CRISP `X` CROSS HANDS ───
    const pSh = project3D({ x: pos.x, y: shY, z: pos.z }, cam);
    const excitedArms = mood === "wow" || mood === "happy" || mood === "laugh";
    const elbowLift = excitedArms ? 0.06 : mood === "anxious" ? 0.1 : -0.02;
    const wristLift = excitedArms ? 0.24 : mood === "anxious" ? -0.26 : -0.22;

    const elbowL3 = {
        x: pos.x - rx * 0.34 - fx * stride * 0.3,
        y: shY + elbowLift * scaleMul,
        z: pos.z - rz * 0.34 - fz * stride * 0.3,
    };
    const wristL3 = {
        x: pos.x - rx * (excitedArms ? 0.56 : 0.40) - fx * stride * 0.55,
        y: shY + wristLift * scaleMul,
        z: pos.z - rz * (excitedArms ? 0.56 : 0.40) - fz * stride * 0.55,
    };

    const elbowR3 = {
        x: pos.x + rx * 0.34 + fx * stride * 0.3,
        y: shY + elbowLift * scaleMul,
        z: pos.z + rz * 0.34 + fz * stride * 0.3,
    };
    const wristR3 = {
        x: pos.x + rx * (excitedArms ? 0.56 : 0.40) + fx * stride * 0.55,
        y: shY + wristLift * scaleMul,
        z: pos.z + rz * (excitedArms ? 0.56 : 0.40) + fz * stride * 0.55,
    };

    const pElbowL = project3D(elbowL3, cam);
    const pWristL = project3D(wristL3, cam);
    const pElbowR = project3D(elbowR3, cam);
    const pWristR = project3D(wristR3, cam);

    // Physically accurate Convex-Hull Sun/Moon Cast Shadow anchored at feet!
    const shadowHullPts = buildCastShadowQuad(
        pos.x - 0.24,
        pos.x + 0.24,
        1.55 * scaleMul,
        pos.z - 0.18,
        pos.z + 0.18,
        celestial.shadowSkew,
        pos.y + 0.015,
    );
    const shadowQ = projectQuad(shadowHullPts, cam);

    const headPathD = sketchCirclePath(pHead.x, pHead.y, rPx, id, 0.038);
    const clipId = `sf-clip-${id}`;

    const facePos = project3D(
        { x: pos.x + fx * headR * 0.92, y: headY, z: pos.z + fz * headR * 0.92 },
        cam,
    );

    // Crisp `X` cross hand helper (exact detail from uploaded Images #2 & #3!)
    const drawCrossHand = (hx: number, hy: number) => {
        const s = Math.max(2.6, rPx * 0.15);
        return (
            <g stroke={INK} strokeWidth={Math.max(1.1, strokeW * 0.85)} strokeLinecap="round">
                <line x1={hx - s} y1={hy - s} x2={hx + s} y2={hy + s} />
                <line x1={hx - s} y1={hy + s} x2={hx + s} y2={hy - s} />
            </g>
        );
    };

    const shadeFill = celestial.isNight ? "#4B5D7A" : "#778290";
    const shOpacity = Math.min(0.65, celestial.shadowSkew.opacity * shadowIntensity);

    return {
        key: id,
        depth: pHead.depth,
        node: (
            <g>
                <defs>
                    <clipPath id={clipId}>
                        <path d={headPathD} />
                    </clipPath>
                </defs>

                {/* Physically Accurate Sun/Moon Cast Shadow */}
                {shadowQ.visible && shOpacity > 0.01 && (
                    <polygon points={shadowQ.pointsStr} fill="#1A1716" opacity={shOpacity} />
                )}

                {/* Exact 2-Segment Stickman Skeleton: Spine, 2-Segment Arms + X Hands, 2-Segment Legs + Flat Feet */}
                <g stroke={INK} strokeWidth={strokeW} strokeLinecap="round" strokeLinejoin="round" fill="none">
                    {/* Spine */}
                    {pNeck.visible && pHip.visible && (
                        <line x1={pNeck.x} y1={pNeck.y} x2={pHip.x} y2={pHip.y} />
                    )}
                    {/* Left 2-Segment Leg + Horizontal Flat Foot */}
                    {pHip.visible && pKneeL.visible && pAnkleL.visible && (
                        <path
                            d={`M ${pHip.x.toFixed(1)} ${pHip.y.toFixed(1)} L ${pKneeL.x.toFixed(1)} ${pKneeL.y.toFixed(1)} L ${pAnkleL.x.toFixed(1)} ${pAnkleL.y.toFixed(1)}${pFootL.visible ? ` L ${pFootL.x.toFixed(1)} ${pFootL.y.toFixed(1)}` : ""}`}
                        />
                    )}
                    {/* Right 2-Segment Leg + Horizontal Flat Foot */}
                    {pHip.visible && pKneeR.visible && pAnkleR.visible && (
                        <path
                            d={`M ${pHip.x.toFixed(1)} ${pHip.y.toFixed(1)} L ${pKneeR.x.toFixed(1)} ${pKneeR.y.toFixed(1)} L ${pAnkleR.x.toFixed(1)} ${pAnkleR.y.toFixed(1)}${pFootR.visible ? ` L ${pFootR.x.toFixed(1)} ${pFootR.y.toFixed(1)}` : ""}`}
                        />
                    )}
                    {/* Left 2-Segment Arm (Shoulder -> Elbow -> Wrist) */}
                    {pSh.visible && pElbowL.visible && pWristL.visible && (
                        <path
                            d={`M ${pSh.x.toFixed(1)} ${pSh.y.toFixed(1)} L ${pElbowL.x.toFixed(1)} ${pElbowL.y.toFixed(1)} L ${pWristL.x.toFixed(1)} ${pWristL.y.toFixed(1)}`}
                        />
                    )}
                    {/* Right 2-Segment Arm (Shoulder -> Elbow -> Wrist) */}
                    {pSh.visible && pElbowR.visible && pWristR.visible && (
                        <path
                            d={`M ${pSh.x.toFixed(1)} ${pSh.y.toFixed(1)} L ${pElbowR.x.toFixed(1)} ${pElbowR.y.toFixed(1)} L ${pWristR.x.toFixed(1)} ${pWristR.y.toFixed(1)}`}
                        />
                    )}
                </g>

                {/* Crisp `X` Cross Hands */}
                {pWristL.visible && drawCrossHand(pWristL.x, pWristL.y)}
                {pWristR.visible && drawCrossHand(pWristR.x, pWristR.y)}

                {/* Large Cel-Shaded Head */}
                <path d={headPathD} fill={celestial.isNight ? "#D7DDE6" : "#F2ECE4"} />
                <g clipPath={`url(#${clipId})`}>
                    <path
                        d={`M ${(pHead.x - rPx - 6).toFixed(1)} ${(pHead.y + rPx * 0.25).toFixed(1)} Q ${(pHead.x + rPx * 0.14).toFixed(1)} ${(pHead.y + rPx * 0.42).toFixed(1)} ${(pHead.x + rPx + 6).toFixed(1)} ${(pHead.y - rPx * 0.22).toFixed(1)} L ${(pHead.x + rPx + 6).toFixed(1)} ${(pHead.y + rPx + 6).toFixed(1)} L ${(pHead.x - rPx - 6).toFixed(1)} ${(pHead.y + rPx + 6).toFixed(1)} Z`}
                        fill={shadeFill}
                        opacity="0.68"
                    />
                </g>
                <path d={headPathD} fill="none" stroke={INK} strokeWidth={strokeW * 1.15} />

                {/* 9 Reference-Faithful Ultra-Expressive Faces */}
                {showFace && facePos.visible && rPx > 7 && (
                    <g
                        transform={`translate(${facePos.x.toFixed(1)}, ${facePos.y.toFixed(1)}) scale(${(rPx / 54).toFixed(3)})`}
                    >
                        {hasGlasses && (
                            <g stroke={INK} strokeWidth="2.8" fill="#FFFFFF" fillOpacity="0.18">
                                <circle cx="-22" cy="-4" r="20" />
                                <circle cx="22" cy="-4" r="20" />
                                <line x1="-2" y1="-4" x2="2" y2="-4" />
                            </g>
                        )}

                        {mood === "wow" && (
                            /* Exact Reference Image #1: huge round eyes, tiny dot pupils, high arched floating brows, dark crimson O mouth! */
                            <g>
                                <path d="M -36 -44 Q -20 -58 -4 -44" fill="none" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
                                <path d="M 4 -44 Q 20 -58 36 -44" fill="none" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
                                <circle cx="-22" cy="-8" r="21" fill="#FFFFFF" stroke={INK} strokeWidth="3.2" />
                                <circle cx="22" cy="-8" r="21" fill="#FFFFFF" stroke={INK} strokeWidth="3.2" />
                                <circle cx="-22" cy="-8" r="3.1" fill={INK} />
                                <circle cx="22" cy="-8" r="3.1" fill={INK} />
                                <ellipse cx="0" cy="30" rx="11.5" ry="15.5" fill="#5D1E1E" stroke={INK} strokeWidth="3.2" />
                            </g>
                        )}

                        {mood === "anxious" && (
                            /* Exact Reference Image #2: huge round eyes, tiny dots, wavy ~~~ mouth, 2 crisp white sweat drops! */
                            <g>
                                <path d="M -34 -42 Q -18 -48 -6 -42" fill="none" stroke={INK} strokeWidth="3.0" strokeLinecap="round" />
                                <path d="M 6 -42 Q 18 -48 34 -42" fill="none" stroke={INK} strokeWidth="3.0" strokeLinecap="round" />
                                <circle cx="-21" cy="-8" r="20" fill="#FFFFFF" stroke={INK} strokeWidth="3.2" />
                                <circle cx="21" cy="-8" r="20" fill="#FFFFFF" stroke={INK} strokeWidth="3.2" />
                                <circle cx="-20" cy="-7" r="2.6" fill={INK} />
                                <circle cx="20" cy="-7" r="2.6" fill={INK} />
                                <path d="M -20 22 Q -11 14 -3 22 T 12 22 T 22 20" fill="none" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
                                {/* 2 crisp white sweat drops */}
                                <path d="M 42 -36 C 50 -20, 50 -10, 42 -10 C 34 -10, 34 -20, 42 -36 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
                                <path d="M 48 -6 C 53 4, 53 10, 48 10 C 43 10, 43 4, 48 -6 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
                            </g>
                        )}

                        {mood === "happy" && (
                            /* Exact Reference Image #3 Left: big eyes with relaxed top lids, rosy blush hatches, wide crimson smile! */
                            <g>
                                <path d="M -34 -34 Q -20 -42 -8 -34" fill="none" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
                                <path d="M 8 -34 Q 20 -42 34 -34" fill="none" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
                                <path d="M -42 -12 L -4 -12 A 19 19 0 1 1 -42 -12 Z" fill="#FFFFFF" stroke={INK} strokeWidth="3.2" />
                                <path d="M 4 -12 L 42 -12 A 19 19 0 1 1 4 -12 Z" fill="#FFFFFF" stroke={INK} strokeWidth="3.2" />
                                <circle cx="-21" cy="-2" r="3.0" fill={INK} />
                                <circle cx="21" cy="-2" r="3.0" fill={INK} />
                                {/* Cute blush lines */}
                                <g stroke="#E07A5F" strokeWidth="2" opacity="0.65">
                                    <line x1="-38" y1="14" x2="-34" y2="20" />
                                    <line x1="-31" y1="14" x2="-27" y2="20" />
                                    <line x1="27" y1="14" x2="31" y2="20" />
                                    <line x1="34" y1="14" x2="38" y2="20" />
                                </g>
                                <path d="M -26 16 C -8 20, 8 20, 26 16 C 22 40, -22 40, -26 16 Z" fill="#5D1E1E" stroke={INK} strokeWidth="3.2" strokeLinejoin="round" />
                                <path d="M -11 32 Q 0 26 11 32 Q 0 36 -11 32 Z" fill="#C96F6F" />
                            </g>
                        )}

                        {mood === "smirk" && (
                            /* Exact Reference Image #3 Center: half-lids + confident curved smile! */
                            <g>
                                <path d="M -42 -12 L -4 -12 A 19 19 0 1 1 -42 -12 Z" fill="#FFFFFF" stroke={INK} strokeWidth="3.2" />
                                <path d="M 4 -12 L 42 -12 A 19 19 0 1 1 4 -12 Z" fill="#FFFFFF" stroke={INK} strokeWidth="3.2" />
                                <circle cx="-21" cy="-3" r="3.0" fill={INK} />
                                <circle cx="21" cy="-3" r="3.0" fill={INK} />
                                <path d="M -18 22 Q 0 32 20 18" fill="none" stroke={INK} strokeWidth="3.4" strokeLinecap="round" />
                            </g>
                        )}

                        {mood === "calm" && (
                            /* Exact Reference Image #3 Right: huge round eyes + warm gentle wide smile! */
                            <g>
                                <circle cx="-22" cy="-8" r="20" fill="#FFFFFF" stroke={INK} strokeWidth="3.2" />
                                <circle cx="22" cy="-8" r="20" fill="#FFFFFF" stroke={INK} strokeWidth="3.2" />
                                <circle cx="-22" cy="-8" r="3.0" fill={INK} />
                                <circle cx="22" cy="-8" r="3.0" fill={INK} />
                                <path d="M -22 20 Q 0 36 22 20" fill="none" stroke={INK} strokeWidth="3.4" strokeLinecap="round" />
                            </g>
                        )}

                        {(mood === "sad" || mood === "tired") && (
                            <g>
                                <path d="M -34 -28 Q -20 -35 -8 -32" fill="none" stroke={INK} strokeWidth="3.8" strokeLinecap="round" />
                                <path d="M 8 -32 Q 20 -35 34 -28" fill="none" stroke={INK} strokeWidth="3.8" strokeLinecap="round" />
                                <path d="M -40 -10 L -6 -12 C -4 14, -38 14, -40 -10 Z" fill="#FFFFFF" stroke={INK} strokeWidth="3.4" strokeLinejoin="round" />
                                <path d="M 6 -12 L 40 -10 C 38 14, 4 14, 6 -12 Z" fill="#FFFFFF" stroke={INK} strokeWidth="3.4" strokeLinejoin="round" />
                                <circle cx="-21" cy="-1" r="2.8" fill={INK} />
                                <circle cx="21" cy="-1" r="2.8" fill={INK} />
                                <path d={mood === "sad" ? "M -18 28 Q 0 16 18 28" : "M -16 24 Q 0 21 16 24"} fill="none" stroke={INK} strokeWidth="3.6" strokeLinecap="round" />
                            </g>
                        )}

                        {mood === "laugh" && (
                            <g>
                                <path d="M -34 -14 L -12 -6 L -34 2" fill="none" stroke={INK} strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M 34 -14 L 12 -6 L 34 2" fill="none" stroke={INK} strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M -24 14 C -6 18, 6 18, 24 14 C 20 38, -20 38, -24 14 Z" fill="#5D1E1E" stroke={INK} strokeWidth="3.2" strokeLinejoin="round" />
                                <path d="M -11 29 Q 0 23 11 29 Q 0 34 -11 29 Z" fill="#C96F6F" />
                            </g>
                        )}

                        {mood === "crying" && (
                            /* Streaming tears + tight shut >< eyes + quivering crying mouth! */
                            <g>
                                <path
                                    d="M -26 2 L -30 42 M -18 2 L -20 44 M 18 2 L 20 44 M 26 2 L 30 42"
                                    stroke="#93C5FD"
                                    strokeWidth="5.2"
                                    strokeLinecap="round"
                                    opacity="0.88"
                                />
                                <path d="M -34 -14 L -14 -4 L -34 6" fill="none" stroke={INK} strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M 34 -14 L 14 -4 L 34 6" fill="none" stroke={INK} strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M -16 32 Q 0 16 16 32 Z" fill="#5D1E1E" stroke={INK} strokeWidth="3.2" strokeLinejoin="round" />
                            </g>
                        )}

                        {mood === "angry" && (
                            <g>
                                <path d="M -38 -24 L -6 -10 M 38 -24 L 6 -10" stroke={INK} strokeWidth="4.2" strokeLinecap="round" />
                                <circle cx="-20" cy="-2" r="15" fill="#FFFFFF" stroke={INK} strokeWidth="3.2" />
                                <circle cx="20" cy="-2" r="15" fill="#FFFFFF" stroke={INK} strokeWidth="3.2" />
                                <circle cx="-18" cy="-1" r="3.0" fill={INK} />
                                <circle cx="18" cy="-1" r="3.0" fill={INK} />
                                <rect x="-20" y="18" width="40" height="15" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="3.2" />
                                <line x1="-20" y1="25.5" x2="20" y2="25.5" stroke={INK} strokeWidth="2.2" />
                                <line x1="-7" y1="18" x2="-7" y2="33" stroke={INK} strokeWidth="2.2" />
                                <line x1="7" y1="18" x2="7" y2="33" stroke={INK} strokeWidth="2.2" />
                                <path d="M -36 -38 Q -28 -32 -36 -26 M -26 -38 Q -32 -32 -26 -26" fill="none" stroke="#DC2626" strokeWidth="3.2" strokeLinecap="round" />
                            </g>
                        )}
                    </g>
                )}

                {/* Optional Live NPC Thought / Emote Pill */}
                {emote && rPx > 9 && (
                    <g transform={`translate(${pHead.x.toFixed(1)}, ${(pHead.y - rPx - 14).toFixed(1)})`}>
                        <rect x="-48" y="-13" width="96" height="18" rx="9" fill="#FFFFFF" fillOpacity="0.92" stroke={INK} strokeWidth="1.2" />
                        <text x="0" y="-1" textAnchor="middle" fontSize="8.5" fontWeight="700" fill={INK}>
                            {emote}
                        </text>
                    </g>
                )}
            </g>
        ),
    };
}
