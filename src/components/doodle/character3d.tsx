"use client";

import React from "react";
import {
    Camera3D,
    StudentConfig,
    TeacherState,
    Vec3,
    add3,
    dot3,
    isFaceVisible,
    norm3,
    project3D,
    projectQuad,
    scale3,
    smoothstep,
    sub3,
} from "@/lib/doodle/classroom3d";

const INK = "#1B1F1D";
const WHITE = "#FFFFFF";
const HEAD_BACK_FILL = "#FAF9F5";

export interface CharacterRenderItem {
    key: string;
    depth: number;
    node: React.ReactNode;
}

interface SubPart {
    key: string;
    depth: number;
    node: React.ReactNode;
}

interface CharFrame {
    origin: Vec3;
    fwd: Vec3;
    right: Vec3;
    up: Vec3;
}

function makeCharFrame(origin: Vec3, facingXZ: { x: number; z: number }): CharFrame {
    const len = Math.hypot(facingXZ.x, facingXZ.z) || 1;
    const fwd: Vec3 = { x: facingXZ.x / len, y: 0, z: facingXZ.z / len };
    // Right vector in world XZ plane (so facing -Z has right = +X)
    const right: Vec3 = { x: -fwd.z, y: 0, z: fwd.x };
    const up: Vec3 = { x: 0, y: 1, z: 0 };
    return { origin, fwd, right, up };
}

function toWorld(frame: CharFrame, lx: number, ly: number, lz: number): Vec3 {
    return {
        x: frame.origin.x + frame.right.x * lx + frame.fwd.x * lz,
        y: frame.origin.y + ly,
        z: frame.origin.z + frame.right.z * lx + frame.fwd.z * lz,
    };
}

function dirToWorld(frame: CharFrame, lx: number, ly: number, lz: number): Vec3 {
    return norm3({
        x: frame.right.x * lx + frame.fwd.x * lz,
        y: ly,
        z: frame.right.z * lx + frame.fwd.z * lz,
    });
}

function shadeHex(hex: string, factor: number): string {
    if (!hex.startsWith("#") || hex.length !== 7) return hex;
    const r = Math.max(0, Math.min(255, Math.round(parseInt(hex.slice(1, 3), 16) * factor)));
    const g = Math.max(0, Math.min(255, Math.round(parseInt(hex.slice(3, 5), 16) * factor)));
    const b = Math.max(0, Math.min(255, Math.round(parseInt(hex.slice(5, 7), 16) * factor)));
    return `rgb(${r},${g},${b})`;
}

/**
 * Adds a 3D tapered torso prism (6 faces, backface-culled & individually depth-sorted)
 * with clean bold doodle ink outlines matching the cute yellow/pastel shirt aesthetic.
 */
function pushTorsoPrism(
    parts: SubPart[],
    frame: CharFrame,
    cam: Camera3D,
    yBot: number,
    yTop: number,
    wBot: number,
    wTop: number,
    dBot: number,
    dTop: number,
    color: string,
    keyPrefix: string,
    showTie = false,
) {
    const bFL = toWorld(frame, -wBot, yBot, dBot);
    const bFR = toWorld(frame, wBot, yBot, dBot);
    const bBL = toWorld(frame, -wBot, yBot, -dBot);
    const bBR = toWorld(frame, wBot, yBot, -dBot);

    const tFL = toWorld(frame, -wTop, yTop, dTop);
    const tFR = toWorld(frame, wTop, yTop, dTop);
    const tBL = toWorld(frame, -wTop, yTop, -dTop);
    const tBR = toWorld(frame, wTop, yTop, -dTop);

    const yMid = (yBot + yTop) * 0.5;
    const faces: Array<{
        id: string;
        pts: Vec3[];
        center: Vec3;
        normal: Vec3;
        fill: string;
        isFront?: boolean;
    }> = [
        {
            id: "top",
            pts: [tBL, tBR, tFR, tFL],
            center: toWorld(frame, 0, yTop, 0),
            normal: { x: 0, y: 1, z: 0 },
            fill: shadeHex(color, 1.04),
        },
        {
            id: "bottom",
            pts: [bFL, bFR, bBR, bBL],
            center: toWorld(frame, 0, yBot, 0),
            normal: { x: 0, y: -1, z: 0 },
            fill: shadeHex(color, 0.85),
        },
        {
            id: "front",
            pts: [tFL, tFR, bFR, bFL],
            center: toWorld(frame, 0, yMid, (dBot + dTop) * 0.5),
            normal: frame.fwd,
            fill: color,
            isFront: true,
        },
        {
            id: "back",
            pts: [tBR, tBL, bBL, bBR],
            center: toWorld(frame, 0, yMid, -(dBot + dTop) * 0.5),
            normal: scale3(frame.fwd, -1),
            fill: shadeHex(color, 0.93),
        },
        {
            id: "left",
            pts: [tBL, tFL, bFL, bBL],
            center: toWorld(frame, -(wBot + wTop) * 0.5, yMid, 0),
            normal: scale3(frame.right, -1),
            fill: shadeHex(color, 0.9),
        },
        {
            id: "right",
            pts: [tFR, tBR, bBR, bFR],
            center: toWorld(frame, (wBot + wTop) * 0.5, yMid, 0),
            normal: frame.right,
            fill: shadeHex(color, 0.96),
        },
    ];

    for (const f of faces) {
        if (!isFaceVisible(f.center, f.normal, cam)) continue;
        const q = projectQuad(f.pts, cam);
        if (!q.visible) continue;

        let tieOverlay: React.ReactNode = null;
        if (showTie && f.isFront) {
            const cL = project3D(toWorld(frame, -wTop * 0.45, yTop - 0.01, dTop + 0.01), cam);
            const cM = project3D(toWorld(frame, 0, yTop - 0.14, dTop + 0.015), cam);
            const cR = project3D(toWorld(frame, wTop * 0.45, yTop - 0.01, dTop + 0.01), cam);
            const cB = project3D(toWorld(frame, 0, yBot + 0.16, dBot + 0.015), cam);
            if (cL.visible && cM.visible && cR.visible && cB.visible) {
                tieOverlay = (
                    <path
                        d={`M ${cL.x.toFixed(1)} ${cL.y.toFixed(1)} L ${cM.x.toFixed(1)} ${cM.y.toFixed(1)} L ${cR.x.toFixed(1)} ${cR.y.toFixed(1)} M ${cM.x.toFixed(1)} ${cM.y.toFixed(1)} L ${cB.x.toFixed(1)} ${cB.y.toFixed(1)}`}
                        fill="none"
                        stroke="#FCD22D"
                        strokeWidth={Math.max(1.4, Math.min(3.2, cM.scale * 0.034))}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                );
            }
        }

        parts.push({
            key: `${keyPrefix}-torso-${f.id}`,
            depth: q.avgDepth,
            node: (
                <g>
                    <polygon
                        points={q.pointsStr}
                        fill={f.fill}
                        stroke={INK}
                        strokeWidth="1.8"
                        strokeLinejoin="round"
                    />
                    {tieOverlay}
                </g>
            ),
        });
    }
}

/**
 * Adds a 3D multi-segment limb (hip -> knee -> foot or shoulder -> elbow -> hand).
 */
function pushLimb3D(
    parts: SubPart[],
    p0: Vec3,
    p1: Vec3,
    p2: Vec3,
    cam: Camera3D,
    thicknessWorld: number,
    key: string,
    endCapColor?: string,
) {
    const s0 = project3D(p0, cam);
    const s1 = project3D(p1, cam);
    const s2 = project3D(p2, cam);
    if (!s0.visible || !s1.visible || !s2.visible) return;

    const avgDepth = (s0.depth + s1.depth + s2.depth) / 3;
    const strokeW = Math.max(1.5, Math.min(5.0, s1.scale * thicknessWorld));

    parts.push({
        key,
        depth: avgDepth,
        node: (
            <g>
                <path
                    d={`M ${s0.x.toFixed(1)} ${s0.y.toFixed(1)} L ${s1.x.toFixed(1)} ${s1.y.toFixed(1)} L ${s2.x.toFixed(1)} ${s2.y.toFixed(1)}`}
                    fill="none"
                    stroke={INK}
                    strokeWidth={strokeW}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                {endCapColor && (
                    <circle
                        cx={s2.x}
                        cy={s2.y}
                        r={Math.max(1.6, strokeW * 0.65)}
                        fill={endCapColor}
                        stroke={INK}
                        strokeWidth="1.3"
                    />
                )}
            </g>
        ),
    });
}

/**
 * Projects a TRUE 3D Volumetric Cute Line-Art Head matching the clean white-fill + bold-ink
 * aesthetic:
 * - Pure white sphere with crisp bold ink outline & cute C-ears on left/right.
 * - Vertical oval pill eyes, big round glasses, cute u-smile or happy open D-smile projected
 *   on real 3D head-sphere coordinates with hemisphere visibility culling.
 * - Clean line-art hairstyles (parted bangs, 3-strand cowlicks, curvy white-filled ponytail,
 *   double curly pigtails, A-line bob flaps, puffy white curls) projected in true 3D!
 */
function pushVolumetricHead3D(
    parts: SubPart[],
    frame: CharFrame,
    cam: Camera3D,
    headY: number,
    headZ: number,
    headR: number,
    hair: StudentConfig["hair"] | "teacher",
    glasses: boolean,
    isBlinking: boolean,
    openSmile: boolean,
    keyPrefix: string,
) {
    const headC = toWorld(frame, 0, headY, headZ);
    const pHead = project3D(headC, cam);
    if (!pHead.visible) return;

    const rPx = Math.max(4, headR * pHead.scale);
    const strokeW = Math.max(1.4, Math.min(2.8, rPx * 0.135));
    const camDir = norm3(sub3(cam.pos, headC));
    const camFwd = dot3(camDir, frame.fwd);
    const camUp = camDir.y;

    const headPt = (lx: number, ly: number, lz: number): Vec3 =>
        add3(
            headC,
            add3(
                scale3(frame.right, lx * headR),
                add3({ x: 0, y: ly * headR, z: 0 }, scale3(frame.fwd, lz * headR)),
            ),
        );

    const isSurfaceVisible = (lx: number, ly: number, lz: number, threshold = 0.08): boolean => {
        const worldNormal = dirToWorld(frame, lx, ly, lz);
        return dot3(worldNormal, camDir) > threshold;
    };

    // 1. Cute small C-Ears on Left & Right (±1.02 R)
    for (const side of [-1, 1] as const) {
        const earW = headPt(side * 1.02, -0.06, 0);
        const pEar = project3D(earW, cam);
        if (pEar.visible) {
            parts.push({
                key: `${keyPrefix}-ear-${side}`,
                depth: pEar.depth,
                node: (
                    <circle
                        cx={pEar.x}
                        cy={pEar.y}
                        r={Math.max(1.8, rPx * 0.21)}
                        fill={WHITE}
                        stroke={INK}
                        strokeWidth={strokeW}
                    />
                ),
            });
        }
    }

    // 2. Clean Line-Art 3D Hair Silhouettes (White-filled with crisp bold ink outlines!)
    if (hair === "bob") {
        // Flared A-line white bob flaps on left & right (like Kid #1 in reference!)
        for (const side of [-1, 1] as const) {
            const qBob = projectQuad(
                [
                    headPt(side * 0.86, 0.25, 0.12),
                    headPt(side * 1.18, -0.78, 0.05),
                    headPt(side * 0.72, -0.88, -0.35),
                    headPt(side * 0.75, 0.25, -0.35),
                ],
                cam,
            );
            if (qBob.visible) {
                parts.push({
                    key: `${keyPrefix}-bob-${side}`,
                    depth: qBob.avgDepth + 0.02,
                    node: (
                        <polygon
                            points={qBob.pointsStr}
                            fill={WHITE}
                            stroke={INK}
                            strokeWidth={strokeW}
                            strokeLinejoin="round"
                        />
                    ),
                });
            }
        }
    } else if (hair === "ponytail") {
        // Big bouncy curvy white-filled swooping ponytail (like Kid #3 in reference!)
        const pBase = project3D(headPt(-0.35, 0.78, -0.58), cam);
        const pArch = project3D(headPt(-0.98, 1.38, -0.72), cam);
        const pMid = project3D(headPt(-1.42, 0.86, -0.85), cam);
        const pTip = project3D(headPt(-1.28, 0.18, -0.78), cam);
        const pInner = project3D(headPt(-0.88, 0.56, -0.68), cam);
        if (pBase.visible && pArch.visible && pMid.visible && pTip.visible && pInner.visible) {
            parts.push({
                key: `${keyPrefix}-ponytail`,
                depth: (pBase.depth + pMid.depth) * 0.5,
                node: (
                    <path
                        d={`M ${pBase.x.toFixed(1)} ${pBase.y.toFixed(1)} Q ${pArch.x.toFixed(1)} ${pArch.y.toFixed(1)} ${pMid.x.toFixed(1)} ${pMid.y.toFixed(1)} Q ${(pMid.x - rPx * 0.12).toFixed(1)} ${((pMid.y + pTip.y) * 0.5).toFixed(1)} ${pTip.x.toFixed(1)} ${pTip.y.toFixed(1)} Q ${pInner.x.toFixed(1)} ${pInner.y.toFixed(1)} ${pBase.x.toFixed(1)} ${pBase.y.toFixed(1)} Z`}
                        fill={WHITE}
                        stroke={INK}
                        strokeWidth={strokeW}
                        strokeLinejoin="round"
                    />
                ),
            });
        }
    } else if (hair === "pigtails") {
        // Double curly bouncy pigtails on both sides (like Kid #5 in reference!)
        for (const side of [-1, 1] as const) {
            const pRoot = project3D(headPt(side * 0.88, 0.34, -0.18), cam);
            const pLoop = project3D(headPt(side * 1.48, 0.62, -0.25), cam);
            const pEnd = project3D(headPt(side * 1.36, -0.52, -0.22), cam);
            const pIn = project3D(headPt(side * 1.12, -0.42, -0.2), cam);
            const pInTop = project3D(headPt(side * 1.14, 0.22, -0.2), cam);
            if (pRoot.visible && pLoop.visible && pEnd.visible && pIn.visible && pInTop.visible) {
                parts.push({
                    key: `${keyPrefix}-pigtail-${side}`,
                    depth: (pRoot.depth + pEnd.depth) * 0.5,
                    node: (
                        <path
                            d={`M ${pRoot.x.toFixed(1)} ${pRoot.y.toFixed(1)} Q ${pLoop.x.toFixed(1)} ${pLoop.y.toFixed(1)} ${pEnd.x.toFixed(1)} ${pEnd.y.toFixed(1)} M ${pInTop.x.toFixed(1)} ${pInTop.y.toFixed(1)} Q ${((pLoop.x + pInTop.x) * 0.5).toFixed(1)} ${pLoop.y.toFixed(1)} ${pIn.x.toFixed(1)} ${pIn.y.toFixed(1)}`}
                            fill="none"
                            stroke={INK}
                            strokeWidth={strokeW}
                            strokeLinecap="round"
                        />
                    ),
                });
            }
        }
    } else if (hair === "tufts") {
        // 3 adorable curved cowlick strands sprouting from crown (like Kids #2 & #4 in reference!)
        const root = project3D(headPt(0, 0.96, 0.02), cam);
        const strands: [number, number, number, number, number, number][] = [
            [-0.12, 1.38, 0.05, 0.08, 1.46, 0.06],
            [0.05, 1.34, 0.02, 0.34, 1.38, 0.02],
            [0.14, 1.24, -0.04, 0.42, 1.22, -0.06],
        ];
        if (root.visible) {
            const pathSegments: string[] = [];
            for (const [cx, cy, cz, tx, ty, tz] of strands) {
                const pc = project3D(headPt(cx, cy, cz), cam);
                const pt = project3D(headPt(tx, ty, tz), cam);
                if (pc.visible && pt.visible) {
                    pathSegments.push(
                        `M ${root.x.toFixed(1)} ${root.y.toFixed(1)} Q ${pc.x.toFixed(1)} ${pc.y.toFixed(1)} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`,
                    );
                }
            }
            if (pathSegments.length > 0) {
                parts.push({
                    key: `${keyPrefix}-tufts`,
                    depth: root.depth - 0.02,
                    node: (
                        <path
                            d={pathSegments.join(" ")}
                            fill="none"
                            stroke={INK}
                            strokeWidth={strokeW}
                            strokeLinecap="round"
                        />
                    ),
                });
            }
        }
    } else if (hair === "curly") {
        // Puffy white cloud curls outlined in bold ink
        const puffOffsets: [number, number, number][] = [
            [-0.82, 0.65, -0.15],
            [0.82, 0.65, -0.15],
            [0, 1.02, -0.12],
            [-0.45, 0.92, -0.25],
            [0.45, 0.92, -0.25],
            [0, 0.32, -0.92],
        ];
        puffOffsets.forEach(([ox, oy, oz], idx) => {
            const pp = project3D(headPt(ox, oy, oz), cam);
            if (pp.visible) {
                parts.push({
                    key: `${keyPrefix}-curl-${idx}`,
                    depth: pp.depth,
                    node: (
                        <circle
                            cx={pp.x}
                            cy={pp.y}
                            r={Math.max(2.4, rPx * 0.34)}
                            fill={WHITE}
                            stroke={INK}
                            strokeWidth={strokeW * 0.9}
                        />
                    ),
                });
            }
        });
    }

    // 3. 3D Surface-Projected Hair Bangs Lines (drawn crisp ON the head sphere!)
    const bangsNodes: React.ReactNode[] = [];
    const crownPt = project3D(headPt(0, 0.99, 0.06), cam);
    const lookingAtBackOrTop = camFwd < -0.22 || camUp > 0.58;

    if (!lookingAtBackOrTop) {
        if (hair === "bob" || hair === "ponytail" || hair === "pigtails") {
            // Cute center-parted curved bangs (like Kids #1, #3, #5 in reference!)
            const pTop = project3D(headPt(0, 0.98, 0.22), cam);
            const pML = project3D(headPt(-0.46, 0.56, 0.72), cam);
            const pEL = project3D(headPt(-0.92, 0.22, 0.35), cam);
            const pMR = project3D(headPt(0.46, 0.56, 0.72), cam);
            const pER = project3D(headPt(0.92, 0.22, 0.35), cam);
            if (pTop.visible && pML.visible && pEL.visible && isSurfaceVisible(-0.35, 0.6, 0.65, 0.04)) {
                bangsNodes.push(
                    <path
                        key="bang-l"
                        d={`M ${pTop.x.toFixed(1)} ${pTop.y.toFixed(1)} Q ${pML.x.toFixed(1)} ${pML.y.toFixed(1)} ${pEL.x.toFixed(1)} ${pEL.y.toFixed(1)}`}
                        fill="none"
                        stroke={INK}
                        strokeWidth={strokeW * 0.95}
                        strokeLinecap="round"
                    />,
                );
            }
            if (pTop.visible && pMR.visible && pER.visible && isSurfaceVisible(0.35, 0.6, 0.65, 0.04)) {
                bangsNodes.push(
                    <path
                        key="bang-r"
                        d={`M ${pTop.x.toFixed(1)} ${pTop.y.toFixed(1)} Q ${pMR.x.toFixed(1)} ${pMR.y.toFixed(1)} ${pER.x.toFixed(1)} ${pER.y.toFixed(1)}`}
                        fill="none"
                        stroke={INK}
                        strokeWidth={strokeW * 0.95}
                        strokeLinecap="round"
                    />,
                );
            }
        } else if (hair === "spiky" || hair === "teacher") {
            // Cute side-parted swept bangs (like Kid #6 in reference!)
            const pPart = project3D(headPt(0.28, 0.94, 0.24), cam);
            const pMid1 = project3D(headPt(-0.26, 0.68, 0.72), cam);
            const pEnd1 = project3D(headPt(-0.88, 0.34, 0.38), cam);
            const pEnd2 = project3D(headPt(0.88, 0.36, 0.38), cam);
            const pMid2 = project3D(headPt(0.64, 0.68, 0.64), cam);
            if (pPart.visible && pMid1.visible && pEnd1.visible && isSurfaceVisible(-0.2, 0.65, 0.68, 0.04)) {
                bangsNodes.push(
                    <path
                        key="sweep-l"
                        d={`M ${pPart.x.toFixed(1)} ${pPart.y.toFixed(1)} Q ${pMid1.x.toFixed(1)} ${pMid1.y.toFixed(1)} ${pEnd1.x.toFixed(1)} ${pEnd1.y.toFixed(1)}`}
                        fill="none"
                        stroke={INK}
                        strokeWidth={strokeW * 0.95}
                        strokeLinecap="round"
                    />,
                );
            }
            if (pPart.visible && pMid2.visible && pEnd2.visible && isSurfaceVisible(0.45, 0.65, 0.6, 0.04)) {
                bangsNodes.push(
                    <path
                        key="sweep-r"
                        d={`M ${pPart.x.toFixed(1)} ${pPart.y.toFixed(1)} Q ${pMid2.x.toFixed(1)} ${pMid2.y.toFixed(1)} ${pEnd2.x.toFixed(1)} ${pEnd2.y.toFixed(1)}`}
                        fill="none"
                        stroke={INK}
                        strokeWidth={strokeW * 0.95}
                        strokeLinecap="round"
                    />,
                );
            }
        }
    } else if (crownPt.visible) {
        // Cute clean line-art crown swirl & hair part lines when viewed from TOP-DOWN or BACK!
        const pBackL = project3D(headPt(-0.65, 0.42, -0.65), cam);
        const pBackR = project3D(headPt(0.65, 0.42, -0.65), cam);
        bangsNodes.push(
            <g key="crown-lines">
                <circle
                    cx={crownPt.x}
                    cy={crownPt.y}
                    r={Math.max(1.5, rPx * 0.14)}
                    fill="none"
                    stroke={INK}
                    strokeWidth={strokeW * 0.7}
                    strokeOpacity="0.55"
                />
                {pBackL.visible && (
                    <line
                        x1={crownPt.x}
                        y1={crownPt.y}
                        x2={pBackL.x}
                        y2={pBackL.y}
                        stroke={INK}
                        strokeWidth={strokeW * 0.65}
                        strokeOpacity="0.45"
                        strokeLinecap="round"
                    />
                )}
                {pBackR.visible && (
                    <line
                        x1={crownPt.x}
                        y1={crownPt.y}
                        x2={pBackR.x}
                        y2={pBackR.y}
                        stroke={INK}
                        strokeWidth={strokeW * 0.65}
                        strokeOpacity="0.45"
                        strokeLinecap="round"
                    />
                )}
            </g>,
        );
    }

    // 4. 3D Surface-Projected Cute Face Features (ONLY visible on front camera-facing hemisphere!)
    const leftEyeVis = isSurfaceVisible(-0.34, 0.02, 0.94, 0.14);
    const rightEyeVis = isSurfaceVisible(0.34, 0.02, 0.94, 0.14);
    const mouthVis = isSurfaceVisible(0, -0.36, 0.93, 0.14);

    const pEyeL = leftEyeVis ? project3D(headPt(-0.34, 0.02, 0.98), cam) : null;
    const pEyeR = rightEyeVis ? project3D(headPt(0.34, 0.02, 0.98), cam) : null;
    const pMouthL = mouthVis ? project3D(headPt(openSmile ? -0.32 : -0.15, -0.32, 0.94), cam) : null;
    const pMouthM = mouthVis ? project3D(headPt(0, openSmile ? -0.56 : -0.45, 0.96), cam) : null;
    const pMouthR = mouthVis ? project3D(headPt(openSmile ? 0.32 : 0.15, -0.32, 0.94), cam) : null;

    parts.push({
        key: `${keyPrefix}-head-sphere`,
        depth: pHead.depth,
        node: (
            <g>
                {/* Clean White Volumetric Head Sphere with Bold Ink Outline */}
                <circle
                    cx={pHead.x}
                    cy={pHead.y}
                    r={rPx}
                    fill={lookingAtBackOrTop ? HEAD_BACK_FILL : WHITE}
                    stroke={INK}
                    strokeWidth={strokeW}
                />

                {/* Crisp Line-Art Bangs / Crown Lines */}
                {bangsNodes}

                {/* Big Round Cute Glasses (like Kids #2 & #3 in reference!) */}
                {glasses && pEyeL && pEyeL.visible && (
                    <circle
                        cx={pEyeL.x}
                        cy={pEyeL.y}
                        r={Math.max(2.6, rPx * 0.34)}
                        fill={WHITE}
                        fillOpacity="0.45"
                        stroke={INK}
                        strokeWidth={strokeW * 0.9}
                    />
                )}
                {glasses && pEyeR && pEyeR.visible && (
                    <circle
                        cx={pEyeR.x}
                        cy={pEyeR.y}
                        r={Math.max(2.6, rPx * 0.34)}
                        fill={WHITE}
                        fillOpacity="0.45"
                        stroke={INK}
                        strokeWidth={strokeW * 0.9}
                    />
                )}
                {glasses && pEyeL && pEyeL.visible && pEyeR && pEyeR.visible && (
                    <line
                        x1={pEyeL.x + rPx * 0.34}
                        y1={pEyeL.y}
                        x2={pEyeR.x - rPx * 0.34}
                        y2={pEyeR.y}
                        stroke={INK}
                        strokeWidth={strokeW * 0.85}
                    />
                )}

                {/* Cute Vertical Oval Pill Eyes (exact style of reference image!) */}
                {pEyeL && pEyeL.visible && (
                    isBlinking ? (
                        <line
                            x1={pEyeL.x - rPx * 0.11}
                            y1={pEyeL.y}
                            x2={pEyeL.x + rPx * 0.11}
                            y2={pEyeL.y}
                            stroke={INK}
                            strokeWidth={strokeW}
                            strokeLinecap="round"
                        />
                    ) : (
                        <ellipse
                            cx={pEyeL.x}
                            cy={pEyeL.y}
                            rx={Math.max(1.2, rPx * 0.085)}
                            ry={Math.max(1.8, rPx * 0.145)}
                            fill={INK}
                        />
                    )
                )}
                {pEyeR && pEyeR.visible && (
                    isBlinking ? (
                        <line
                            x1={pEyeR.x - rPx * 0.11}
                            y1={pEyeR.y}
                            x2={pEyeR.x + rPx * 0.11}
                            y2={pEyeR.y}
                            stroke={INK}
                            strokeWidth={strokeW}
                            strokeLinecap="round"
                        />
                    ) : (
                        <ellipse
                            cx={pEyeR.x}
                            cy={pEyeR.y}
                            rx={Math.max(1.2, rPx * 0.085)}
                            ry={Math.max(1.8, rPx * 0.145)}
                            fill={INK}
                        />
                    )
                )}

                {/* Cute Smile (Happy Open D-Smile or Adorable Tiny u-Smile!) */}
                {pMouthL && pMouthM && pMouthR && pMouthL.visible && pMouthM.visible && pMouthR.visible && (
                    openSmile ? (
                        <path
                            d={`M ${pMouthL.x.toFixed(1)} ${pMouthL.y.toFixed(1)} L ${pMouthR.x.toFixed(1)} ${pMouthR.y.toFixed(1)} Q ${pMouthM.x.toFixed(1)} ${pMouthM.y.toFixed(1)} ${pMouthL.x.toFixed(1)} ${pMouthL.y.toFixed(1)} Z`}
                            fill={WHITE}
                            stroke={INK}
                            strokeWidth={strokeW * 0.88}
                            strokeLinejoin="round"
                        />
                    ) : (
                        <path
                            d={`M ${pMouthL.x.toFixed(1)} ${pMouthL.y.toFixed(1)} Q ${pMouthM.x.toFixed(1)} ${pMouthM.y.toFixed(1)} ${pMouthR.x.toFixed(1)} ${pMouthR.y.toFixed(1)}`}
                            fill="none"
                            stroke={INK}
                            strokeWidth={strokeW * 0.92}
                            strokeLinecap="round"
                        />
                    )
                )}
            </g>
        ),
    });
}

/**
 * Renders a TRUE 3D Volumetric Student in the cute crisp white-fill + bold-ink line-art style.
 */
export function renderVolumetricStudent3D(
    st: StudentConfig,
    cam: Camera3D,
    t: number,
): CharacterRenderItem | null {
    let stand = 0;
    if (st.standWindow) {
        const [s0, s1] = st.standWindow;
        if (t >= s0 && t <= s1) {
            const rampIn = smoothstep((t - s0) / 0.45);
            const rampOut = smoothstep((s1 - t) / 0.45);
            stand = Math.min(rampIn, rampOut);
        }
    }

    const hasExam = t >= st.receiveTime;
    const justReceived = t >= st.receiveTime && t <= st.receiveTime + 2.0;
    const isAsking = stand > 0.5 && st.id === 3;
    const isWriting = hasExam && stand < 0.25;

    const seatOrigin: Vec3 = { x: st.x, y: 0, z: st.z + 0.44 };
    const torsoCenter: Vec3 = { x: st.x, y: 0.72 + stand * 0.24, z: st.z + 0.44 };
    const pTorso = project3D(torsoCenter, cam);
    if (!pTorso.visible) return null;

    const frame = makeCharFrame(seatOrigin, { x: 0, z: -1 });
    const parts: SubPart[] = [];

    // 1. TRUE 3D CHAIR
    const chW = 0.22;
    const chD = 0.2;
    const chSeatY = 0.42;
    const chBackY = 0.78;
    const chairLegs: [Vec3, Vec3][] = [
        [toWorld(frame, -chW, chSeatY, -chD), toWorld(frame, -chW, 0, -chD)],
        [toWorld(frame, chW, chSeatY, -chD), toWorld(frame, chW, 0, -chD)],
        [toWorld(frame, -chW, chSeatY, chD), toWorld(frame, -chW, 0, chD)],
        [toWorld(frame, chW, chSeatY, chD), toWorld(frame, chW, 0, chD)],
    ];
    chairLegs.forEach(([a, b], idx) => {
        const pa = project3D(a, cam);
        const pb = project3D(b, cam);
        if (!pa.visible || !pb.visible) return;
        parts.push({
            key: `st-${st.id}-cleg-${idx}`,
            depth: (pa.depth + pb.depth) * 0.5,
            node: (
                <line
                    x1={pa.x}
                    y1={pa.y}
                    x2={pb.x}
                    y2={pb.y}
                    stroke={INK}
                    strokeWidth={Math.max(1.1, Math.min(2.2, pa.scale * 0.022))}
                    strokeLinecap="round"
                    opacity="0.8"
                />
            ),
        });
    });

    const seatQ = projectQuad(
        [
            toWorld(frame, -chW, chSeatY, -chD),
            toWorld(frame, chW, chSeatY, -chD),
            toWorld(frame, chW, chSeatY, chD),
            toWorld(frame, -chW, chSeatY, chD),
        ],
        cam,
    );
    if (seatQ.visible) {
        parts.push({
            key: `st-${st.id}-cseat`,
            depth: seatQ.avgDepth,
            node: (
                <polygon
                    points={seatQ.pointsStr}
                    fill="#DFC3A5"
                    stroke={INK}
                    strokeWidth="1.3"
                    strokeLinejoin="round"
                />
            ),
        });
    }

    const backQ = projectQuad(
        [
            toWorld(frame, -chW, chBackY, -chD),
            toWorld(frame, chW, chBackY, -chD),
            toWorld(frame, chW, chSeatY + 0.14, -chD),
            toWorld(frame, -chW, chSeatY + 0.14, -chD),
        ],
        cam,
    );
    if (backQ.visible) {
        parts.push({
            key: `st-${st.id}-cback`,
            depth: backQ.avgDepth,
            node: (
                <polygon
                    points={backQ.pointsStr}
                    fill="#D4B391"
                    stroke={INK}
                    strokeWidth="1.3"
                    strokeLinejoin="round"
                />
            ),
        });
    }

    // 2. TRUE 3D LEGS
    const yLift = stand * 0.28;
    const hipY = 0.46 + yLift;
    const kneeZ = (1 - stand) * 0.25;
    const kneeY = 0.43 * (1 - stand) + 0.36 * stand;
    const footZ = (1 - stand) * 0.23;

    pushLimb3D(
        parts,
        toWorld(frame, -0.1, hipY, 0),
        toWorld(frame, -0.11, kneeY, kneeZ),
        toWorld(frame, -0.11, 0.02, footZ),
        cam,
        0.042,
        `st-${st.id}-legL`,
    );
    pushLimb3D(
        parts,
        toWorld(frame, 0.1, hipY, 0),
        toWorld(frame, 0.11, kneeY, kneeZ),
        toWorld(frame, 0.11, 0.02, footZ),
        cam,
        0.042,
        `st-${st.id}-legR`,
    );

    // 3. TRUE 3D VOLUMETRIC TORSO PRISM
    const torsoBot = 0.45 + yLift;
    const torsoTop = 0.9 + yLift;
    pushTorsoPrism(
        parts,
        frame,
        cam,
        torsoBot,
        torsoTop,
        0.2,
        0.16,
        0.12,
        0.11,
        st.shirtColor,
        `st-${st.id}`,
    );

    // 4. TRUE 3D ARMS
    const writeBob = isWriting ? Math.sin(t * 7 + st.id) * 0.03 : 0;
    const shY = torsoTop - 0.05;
    pushLimb3D(
        parts,
        toWorld(frame, -0.17, shY, 0.02),
        toWorld(frame, -0.24, shY - 0.16 + writeBob, 0.14),
        toWorld(frame, -0.14, 0.7 + yLift * 0.5 + writeBob, 0.26),
        cam,
        0.034,
        `st-${st.id}-armL`,
        WHITE,
    );
    const raise = isAsking ? 1 : stand > 0.4 ? 0.35 : 0;
    const waveX = isAsking ? Math.sin(t * 6) * 0.04 : 0;
    pushLimb3D(
        parts,
        toWorld(frame, 0.17, shY, 0.02),
        toWorld(frame, 0.24 + waveX * 0.5, shY - 0.14 + raise * 0.36, 0.12),
        toWorld(frame, 0.18 + waveX, 0.7 + raise * 0.72 + writeBob, 0.22 - raise * 0.1),
        cam,
        0.034,
        `st-${st.id}-armR`,
        WHITE,
    );

    // 5. TRUE 3D VOLUMETRIC CUTE LINE-ART HEAD
    const blinkCycle = (t + st.id * 1.17) % 4.3;
    const isBlinking = blinkCycle > 4.14;
    const headLeanZ = isWriting ? 0.06 : 0;
    pushVolumetricHead3D(
        parts,
        frame,
        cam,
        torsoTop + 0.25,
        headLeanZ,
        0.24,
        st.hair,
        st.glasses,
        isBlinking,
        st.id % 2 === 0,
        `st-${st.id}`,
    );

    // 6. Reaction Speech Bubble
    if (justReceived || isAsking) {
        const bubblePos = project3D(toWorld(frame, 0, torsoTop + 0.7, 0), cam);
        if (bubblePos.visible) {
            const bScale = Math.max(0.45, Math.min(1.2, bubblePos.scale / 85));
            parts.push({
                key: `st-${st.id}-bubble`,
                depth: bubblePos.depth - 0.15,
                node: (
                    <g
                        transform={`translate(${bubblePos.x.toFixed(1)}, ${bubblePos.y.toFixed(1)}) scale(${bScale.toFixed(3)})`}
                    >
                        <rect
                            x="-44"
                            y="-16"
                            width="88"
                            height="20"
                            rx="10"
                            fill="#FFFFFF"
                            stroke="var(--note-coral)"
                            strokeWidth="1.5"
                        />
                        <text
                            x="0"
                            y="-3"
                            textAnchor="middle"
                            fontSize="9.5"
                            fontWeight="700"
                            fill="#1A2824"
                        >
                            {st.reaction}
                        </text>
                    </g>
                ),
            });
        }
    }

    parts.sort((a, b) => b.depth - a.depth);

    return {
        key: `student-${st.id}`,
        depth: pTorso.depth,
        node: (
            <g>
                {parts.map((p) => (
                    <React.Fragment key={p.key}>{p.node}</React.Fragment>
                ))}
            </g>
        ),
    };
}

/**
 * Renders the walking TRUE 3D Volumetric Teacher in the cute crisp line-art style.
 */
export function renderVolumetricTeacher3D(
    teacher: TeacherState,
    cam: Camera3D,
    t: number,
): CharacterRenderItem | null {
    const torsoCenter: Vec3 = { x: teacher.pos.x, y: 0.95, z: teacher.pos.z };
    const pTorso = project3D(torsoCenter, cam);
    if (!pTorso.visible) return null;

    const frame = makeCharFrame(teacher.pos, teacher.facingVec);
    const parts: SubPart[] = [];

    const walkPhase = teacher.isWalking ? t * 7.2 : t * 2.2;
    const legSwing = teacher.isWalking ? Math.sin(walkPhase) * 0.24 : 0;
    const bounce = teacher.isWalking
        ? Math.abs(Math.cos(walkPhase)) * 0.05
        : Math.sin(walkPhase) * 0.015;

    // 1. Floor shadow
    const shadowQ = projectQuad(
        [
            toWorld(frame, -0.26, 0.01, -0.22),
            toWorld(frame, 0.26, 0.01, -0.22),
            toWorld(frame, 0.26, 0.01, 0.22),
            toWorld(frame, -0.26, 0.01, 0.22),
        ],
        cam,
    );
    if (shadowQ.visible) {
        parts.push({
            key: "teacher-shadow",
            depth: shadowQ.avgDepth + 0.1,
            node: <polygon points={shadowQ.pointsStr} fill={INK} opacity="0.12" />,
        });
    }

    // 2. Walking 3D legs
    const hipY = 0.64 + bounce;
    pushLimb3D(
        parts,
        toWorld(frame, -0.1, hipY, 0),
        toWorld(frame, -0.11, hipY * 0.52, legSwing * 0.55),
        toWorld(frame, -0.11, 0.02, legSwing),
        cam,
        0.048,
        "teacher-legL",
    );
    pushLimb3D(
        parts,
        toWorld(frame, 0.1, hipY, 0),
        toWorld(frame, 0.11, hipY * 0.52, -legSwing * 0.55),
        toWorld(frame, 0.11, 0.02, -legSwing),
        cam,
        0.048,
        "teacher-legR",
    );

    // 3. Volumetric Blazer Prism
    const torsoBot = 0.62 + bounce;
    const torsoTop = 1.24 + bounce;
    pushTorsoPrism(
        parts,
        frame,
        cam,
        torsoBot,
        torsoTop,
        0.23,
        0.2,
        0.15,
        0.14,
        "#4B726B",
        "teacher",
        true,
    );

    // 4. Arms + 3D exam paper stack
    const shY = torsoTop - 0.06;
    const armReach = teacher.isHandingOut ? 0.36 : 0.22;

    pushLimb3D(
        parts,
        toWorld(frame, -0.22, shY, 0),
        toWorld(frame, -0.28, shY - 0.22, -legSwing * 0.6),
        toWorld(frame, -0.24, shY - 0.42, -legSwing * 0.9),
        cam,
        0.042,
        "teacher-armL",
        WHITE,
    );

    const handR = toWorld(frame, 0.2, shY - 0.16, armReach);
    pushLimb3D(
        parts,
        toWorld(frame, 0.22, shY, 0),
        toWorld(frame, 0.28, shY - 0.18, armReach * 0.5),
        handR,
        cam,
        0.042,
        "teacher-armR",
        WHITE,
    );

    if (teacher.papersLeft > 0) {
        const stackQ = projectQuad(
            [
                toWorld(frame, 0.06, shY - 0.14, armReach - 0.1),
                toWorld(frame, 0.34, shY - 0.14, armReach - 0.1),
                toWorld(frame, 0.34, shY - 0.14, armReach + 0.16),
                toWorld(frame, 0.06, shY - 0.14, armReach + 0.16),
            ],
            cam,
        );
        if (stackQ.visible) {
            parts.push({
                key: "teacher-papers",
                depth: stackQ.avgDepth - 0.02,
                node: (
                    <polygon
                        points={stackQ.pointsStr}
                        fill={WHITE}
                        stroke={INK}
                        strokeWidth="1.4"
                    />
                ),
            });
        }
    }

    // 5. Cute Line-Art 3D Teacher Head
    const blinkCycle = (t + 0.7) % 4.6;
    const isBlinking = blinkCycle > 4.46;
    pushVolumetricHead3D(
        parts,
        frame,
        cam,
        torsoTop + 0.28,
        0,
        0.26,
        "teacher",
        true,
        isBlinking,
        true,
        "teacher",
    );

    parts.sort((a, b) => b.depth - a.depth);

    return {
        key: "teacher-main",
        depth: pTorso.depth - 0.05,
        node: (
            <g>
                {parts.map((p) => (
                    <React.Fragment key={p.key}>{p.node}</React.Fragment>
                ))}
            </g>
        ),
    };
}
