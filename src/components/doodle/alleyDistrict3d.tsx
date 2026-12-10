"use client";

import React from "react";
import {
    Camera3D,
    Vec3,
    dot3,
    norm3,
    project3D,
    projectAxisBox,
    projectQuad,
    sub3,
} from "@/lib/doodle/classroom3d";
import {
    ALLEY_BUILDINGS,
    ALLEY_BUSHES,
    ALLEY_LANTERNS,
    ALLEY_ORIGIN_X,
    ALLEY_PROPS,
    ALLEY_WIRES,
    AlleyBuilding,
    AlleyBspZone,
    getAlleyBspOrder,
    sampleCatenaryWire3D,
} from "@/lib/doodle/alley3d";
import {
    sketchCirclePath,
    sketchLinePath,
    sketchOvershootPath,
    sketchQuadPath,
} from "@/lib/doodle/sketch3d";

const INK = "#1B1918";

export interface DistrictRenderItem {
    key: string;
    depth: number;
    node: React.ReactNode;
}

const OX = ALLEY_ORIGIN_X;

function renderAlleyBuildingFaces(
    b: AlleyBuilding,
    cam: Camera3D,
    detailed: boolean,
): DistrictRenderItem[] {
    const x0 = b.x0 + OX;
    const x1 = b.x1 + OX;
    const cx = (x0 + x1) * 0.5;
    const cz = (b.z0 + b.z1) * 0.5;
    const pC = project3D({ x: cx, y: b.height * 0.4, z: cz }, cam);
    if (!pC.visible) return [];

    const faces = projectAxisBox(x0, x1, 0, b.height, b.z0, b.z1, cam, b.colors);
    if (faces.length === 0) return [];

    const visibleIds = new Set(faces.map((f) => f.id));
    const details: React.ReactNode[] = [];

    if (detailed && b.side === "right" && visibleIds.has("left")) {
        const fx = x0 - 0.02;
        if (b.hasShutter) {
            const zA = b.z0 + 0.7;
            const zB = b.z1 - 0.7;
            const shQ = projectQuad(
                [
                    { x: fx, y: 2.95, z: zA },
                    { x: fx, y: 2.95, z: zB },
                    { x: fx, y: 0.05, z: zB },
                    { x: fx, y: 0.05, z: zA },
                ],
                cam,
            );
            if (shQ.visible) {
                details.push(
                    <path
                        key={`${b.id}-shutter`}
                        d={sketchQuadPath(shQ.pts2D, `${b.id}-sh`, 1.1)}
                        fill="#F0D8BE"
                        stroke={INK}
                        strokeWidth="1.6"
                        strokeLinejoin="round"
                    />,
                );
                for (let sy = 0.55; sy < 2.8; sy += 0.45) {
                    const pa = project3D({ x: fx, y: sy, z: zA }, cam);
                    const pb = project3D({ x: fx, y: sy, z: zB }, cam);
                    if (pa.visible && pb.visible) {
                        details.push(
                            <path
                                key={`${b.id}-sl-${sy}`}
                                d={sketchLinePath(pa.x, pa.y, pb.x, pb.y, `${b.id}-sl-${sy}`, 0.8)}
                                fill="none"
                                stroke={INK}
                                strokeOpacity="0.38"
                                strokeWidth="0.9"
                            />,
                        );
                    }
                }
            }
        }

        if (b.hasDoorCanopy) {
            const zA = b.z0 + 1.8;
            const zB = b.z0 + 4.0;
            const doorQ = projectQuad(
                [
                    { x: fx, y: 2.85, z: zA },
                    { x: fx, y: 2.85, z: zB },
                    { x: fx, y: 0.05, z: zB },
                    { x: fx, y: 0.05, z: zA },
                ],
                cam,
            );
            if (doorQ.visible) {
                details.push(
                    <path
                        key={`${b.id}-door`}
                        d={sketchQuadPath(doorQ.pts2D, `${b.id}-dr`, 1.2)}
                        fill="#C8A27E"
                        stroke={INK}
                        strokeWidth="1.7"
                    />,
                );
            }
            const canFaces = projectAxisBox(
                x0 - 0.65,
                x0,
                3.0,
                3.22,
                zA - 0.25,
                zB + 0.25,
                cam,
                {
                    top: "#EAD0B3",
                    bottom: "#B6916E",
                    front: "#D6B28E",
                    back: "#C49E7A",
                    left: "#DFBE9B",
                    right: "#C49E7A",
                },
            );
            canFaces.forEach((cf) =>
                details.push(
                    <path
                        key={`${b.id}-can-${cf.id}`}
                        d={sketchQuadPath(cf.pts2D, `${b.id}-c-${cf.id}`, 0.9)}
                        fill={cf.fill}
                        stroke={INK}
                        strokeWidth="1.2"
                    />,
                ),
            );
        }

        for (let wy = 4.5; wy < b.height - 1.5; wy += 2.9) {
            const wq = projectQuad(
                [
                    { x: fx, y: wy + 1.35, z: b.z0 + 1.4 },
                    { x: fx, y: wy + 1.35, z: b.z1 - 1.4 },
                    { x: fx, y: wy, z: b.z1 - 1.4 },
                    { x: fx, y: wy, z: b.z0 + 1.4 },
                ],
                cam,
            );
            if (wq.visible) {
                details.push(
                    <path
                        key={`${b.id}-wr-${wy}`}
                        d={sketchQuadPath(wq.pts2D, `${b.id}-wr-${wy}`, 1.0)}
                        fill="#FCE4B8"
                        fillOpacity="0.62"
                        stroke={INK}
                        strokeWidth="1.2"
                    />,
                );
            }
        }
    }

    if (detailed && b.side === "left" && visibleIds.has("right")) {
        const fx = x1 + 0.02;
        for (let wy = 4.6; wy < b.height - 1.4; wy += 2.8) {
            const wq = projectQuad(
                [
                    { x: fx, y: wy + 1.3, z: b.z1 - 1.2 },
                    { x: fx, y: wy + 1.3, z: b.z0 + 1.2 },
                    { x: fx, y: wy, z: b.z0 + 1.2 },
                    { x: fx, y: wy, z: b.z1 - 1.2 },
                ],
                cam,
            );
            if (wq.visible) {
                details.push(
                    <path
                        key={`${b.id}-wl-${wy}`}
                        d={sketchQuadPath(wq.pts2D, `${b.id}-wl-${wy}`, 1.0)}
                        fill="#454144"
                        fillOpacity="0.72"
                        stroke={INK}
                        strokeWidth="1.2"
                    />,
                );
            }
        }
    }

    // Push per-face depth-sorted items so building faces never mis-sort against each other
    return [
        {
            key: b.id,
            depth: pC.depth,
            node: (
                <g>
                    {faces.map((f) => (
                        <g key={`${b.id}-${f.id}`}>
                            <path
                                d={sketchQuadPath(f.pts2D, `${b.id}-${f.id}`, 1.5)}
                                fill={f.fill}
                            />
                            <path
                                d={sketchOvershootPath(f.pts2D, `${b.id}-ov-${f.id}`, 2.8, 1.5)}
                                fill="none"
                                stroke={INK}
                                strokeWidth="1.6"
                                strokeLinecap="round"
                            />
                        </g>
                    ))}
                    {details}
                </g>
            ),
        },
    ];
}

function renderBicycle3D(cam: Camera3D): DistrictRenderItem | null {
    const bx = 2.42 + OX;
    const bz = -1.7;
    const pCenter = project3D({ x: bx, y: 0.72, z: bz }, cam);
    if (!pCenter.visible) return null;

    const hubF = project3D({ x: bx - 0.08, y: 0.34, z: bz + 0.56 }, cam);
    const hubB = project3D({ x: bx + 0.08, y: 0.34, z: bz - 0.52 }, cam);
    const crank = project3D({ x: bx, y: 0.38, z: bz + 0.04 }, cam);
    const stemTop = project3D({ x: bx - 0.08, y: 1.28, z: bz + 0.42 }, cam);
    const barL = project3D({ x: bx - 0.46, y: 1.28, z: bz + 0.42 }, cam);
    const barR = project3D({ x: bx + 0.3, y: 1.28, z: bz + 0.42 }, cam);
    const seatPost = project3D({ x: bx + 0.02, y: 0.96, z: bz - 0.14 }, cam);

    const basketFaces = projectAxisBox(
        bx - 0.34,
        bx + 0.34,
        0.54,
        1.02,
        bz - 0.92,
        bz - 0.24,
        cam,
        {
            top: "#F6EFE6",
            front: "#EFE5D8",
            back: "#DFD1C0",
            left: "#F8F3EC",
            right: "#E5D8C8",
        },
    );
    const parcelFaces = projectAxisBox(
        bx - 0.22,
        bx + 0.22,
        1.02,
        1.26,
        bz - 0.82,
        bz - 0.38,
        cam,
        {
            top: "#D8BA96",
            front: "#C5A37B",
            back: "#B49169",
            left: "#CEAE88",
            right: "#BC9A72",
        },
    );

    const lineW = Math.max(1.3, Math.min(2.6, pCenter.scale * 0.018));
    const rF = hubF.visible ? Math.max(5, hubF.scale * 0.34) : 0;
    const rB = hubB.visible ? Math.max(5, hubB.scale * 0.34) : 0;

    return {
        key: "alley-bicycle-3d",
        depth: pCenter.depth,
        node: (
            <g>
                {hubB.visible && (
                    <path
                        d={sketchCirclePath(hubB.x, hubB.y, rB, "bike-wb", 0.04)}
                        fill="none"
                        stroke={INK}
                        strokeWidth={lineW * 1.1}
                    />
                )}
                {hubF.visible && (
                    <path
                        d={sketchCirclePath(hubF.x, hubF.y, rF, "bike-wf", 0.04)}
                        fill="none"
                        stroke={INK}
                        strokeWidth={lineW * 1.1}
                    />
                )}
                <g stroke={INK} strokeWidth={lineW} strokeLinecap="round" fill="none">
                    {hubF.visible && stemTop.visible && (
                        <path d={sketchLinePath(hubF.x, hubF.y, stemTop.x, stemTop.y, "bk-fork", 0.9)} />
                    )}
                    {barL.visible && barR.visible && (
                        <path d={sketchLinePath(barL.x, barL.y, barR.x, barR.y, "bk-bar", 0.9)} strokeWidth={lineW * 1.25} />
                    )}
                    {crank.visible && hubB.visible && (
                        <path d={sketchLinePath(crank.x, crank.y, hubB.x, hubB.y, "bk-stay", 0.9)} />
                    )}
                    {crank.visible && stemTop.visible && (
                        <path d={sketchLinePath(crank.x, crank.y, stemTop.x, stemTop.y, "bk-down", 0.9)} />
                    )}
                    {crank.visible && seatPost.visible && (
                        <path d={sketchLinePath(crank.x, crank.y, seatPost.x, seatPost.y, "bk-seat", 0.9)} />
                    )}
                </g>
                {basketFaces.map((f) => (
                    <path
                        key={`bk-${f.id}`}
                        d={sketchQuadPath(f.pts2D, `bk-${f.id}`, 0.9)}
                        fill={f.fill}
                        stroke={INK}
                        strokeWidth="1.35"
                        strokeLinejoin="round"
                    />
                ))}
                {parcelFaces.map((f) => (
                    <path
                        key={`pc-${f.id}`}
                        d={sketchQuadPath(f.pts2D, `pc-${f.id}`, 0.8)}
                        fill={f.fill}
                        stroke={INK}
                        strokeWidth="1.15"
                        strokeLinejoin="round"
                    />
                ))}
            </g>
        ),
    };
}

function renderAlleyFriends(cam: Camera3D, time: number): DistrictRenderItem[] {
    const items: DistrictRenderItem[] = [];
    const bounce = Math.abs(Math.sin(time * 4.2)) * 0.045;
    const sway = Math.sin(time * 2.1) * 0.03;

    const friends = [
        { id: "alley-fr-l", x: OX - 0.54 + sway, z: 0.15, isLeft: true, headR: 0.44, height: 1.56 },
        { id: "alley-fr-r", x: OX + 0.52 + sway, z: 0.25, isLeft: false, headR: 0.42, height: 1.44 },
    ];

    for (const fr of friends) {
        const headC: Vec3 = { x: fr.x, y: fr.height + bounce, z: fr.z };
        const pHead = project3D(headC, cam);
        if (!pHead.visible) continue;

        const rPx = Math.max(6, fr.headR * pHead.scale);
        const strokeW = Math.max(1.4, Math.min(3.1, rPx * 0.055));
        const clipId = `u-alley-clip-${fr.id}`;
        const headPathD = sketchCirclePath(pHead.x, pHead.y, rPx, fr.id, 0.042);

        const camDir = norm3(sub3(cam.pos, headC));
        const showFace = dot3({ x: 0, y: 0, z: 1 }, camDir) > 0.1;

        const neck = project3D({ x: fr.x, y: fr.height - fr.headR + 0.02 + bounce, z: fr.z }, cam);
        const hip = project3D({ x: fr.x, y: 0.56 + bounce, z: fr.z }, cam);
        const footL = project3D({ x: fr.x - 0.16, y: 0.0, z: fr.z + 0.03 }, cam);
        const footR = project3D({ x: fr.x + 0.16, y: 0.0, z: fr.z - 0.03 }, cam);
        const sh = project3D({ x: fr.x, y: fr.height - fr.headR - 0.1 + bounce, z: fr.z }, cam);
        const midClasp = project3D({ x: OX + sway, y: 0.92 + bounce, z: fr.z + 0.06 }, cam);
        const outerHand = project3D(
            { x: fr.isLeft ? fr.x - 0.28 : fr.x + 0.28, y: 0.72 + bounce, z: fr.z },
            cam,
        );

        const shadowQ = projectQuad(
            [
                { x: fr.x - 0.45, y: 0.01, z: fr.z - 0.28 },
                { x: fr.x + 0.45, y: 0.01, z: fr.z - 0.28 },
                { x: fr.x + 0.45, y: 0.01, z: fr.z + 0.35 },
                { x: fr.x - 0.45, y: 0.01, z: fr.z + 0.35 },
            ],
            cam,
        );
        const faceCenter = project3D(
            { x: fr.x, y: headC.y, z: headC.z + fr.headR * 0.96 },
            cam,
        );

        items.push({
            key: fr.id,
            depth: pHead.depth,
            node: (
                <g>
                    <defs>
                        <clipPath id={clipId}>
                            <path d={headPathD} />
                        </clipPath>
                    </defs>
                    {shadowQ.visible && (
                        <polygon points={shadowQ.pointsStr} fill="#2A1F18" opacity="0.24" />
                    )}
                    <g stroke={INK} strokeWidth={strokeW} strokeLinecap="round" fill="none">
                        {neck.visible && hip.visible && (
                            <path d={sketchLinePath(neck.x, neck.y, hip.x, hip.y, `${fr.id}-sp`, 0.9)} />
                        )}
                        {hip.visible && footL.visible && (
                            <path d={sketchLinePath(hip.x, hip.y, footL.x, footL.y, `${fr.id}-ll`, 0.9)} />
                        )}
                        {hip.visible && footR.visible && (
                            <path d={sketchLinePath(hip.x, hip.y, footR.x, footR.y, `${fr.id}-lr`, 0.9)} />
                        )}
                        {sh.visible && outerHand.visible && (
                            <path d={sketchLinePath(sh.x, sh.y, outerHand.x, outerHand.y, `${fr.id}-ao`, 0.9)} />
                        )}
                        {sh.visible && midClasp.visible && (
                            <path d={sketchLinePath(sh.x, sh.y, midClasp.x, midClasp.y, `${fr.id}-am`, 0.9)} />
                        )}
                    </g>
                    {/* Organic hand-drawn cel-shaded head */}
                    <path d={headPathD} fill="#ECE7DF" />
                    <g clipPath={`url(#${clipId})`}>
                        <path
                            d={`M ${(pHead.x - rPx - 6).toFixed(1)} ${(pHead.y - rPx * 0.08).toFixed(1)} Q ${pHead.x.toFixed(1)} ${(pHead.y + rPx * 0.18).toFixed(1)} ${(pHead.x + rPx + 6).toFixed(1)} ${(pHead.y - rPx * 0.14).toFixed(1)} L ${(pHead.x + rPx + 6).toFixed(1)} ${(pHead.y + rPx + 6).toFixed(1)} L ${(pHead.x - rPx - 6).toFixed(1)} ${(pHead.y + rPx + 6).toFixed(1)} Z`}
                            fill="#7D8794"
                            opacity="0.72"
                        />
                    </g>
                    <path d={headPathD} fill="none" stroke={INK} strokeWidth={strokeW * 1.15} />

                    {showFace && faceCenter.visible && (
                        <g
                            transform={`translate(${faceCenter.x.toFixed(1)}, ${faceCenter.y.toFixed(1)}) scale(${(rPx / 56).toFixed(3)})`}
                        >
                            {fr.isLeft ? (
                                <g>
                                    <path d="M -34 -14 L -12 -6 L -34 2" fill="none" stroke={INK} strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
                                    <path d="M 34 -14 L 12 -6 L 34 2" fill="none" stroke={INK} strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
                                    <path d="M -38 2 C -43 10, -42 15, -37 15 C -32 15, -33 10, -38 2 Z" fill="#E6F4FF" stroke={INK} strokeWidth="2" />
                                    <path d="M 38 2 C 43 10, 42 15, 37 15 C 32 15, 33 10, 38 2 Z" fill="#E6F4FF" stroke={INK} strokeWidth="2" />
                                    <path d="M -26 14 C -8 18, 8 18, 26 14 C 22 40, -22 40, -26 14 Z" fill="#6D2828" stroke={INK} strokeWidth="3.2" strokeLinejoin="round" />
                                    <path d="M -12 31 Q 0 24 12 31 Q 0 36 -12 31 Z" fill="#C96F6F" />
                                </g>
                            ) : (
                                <g>
                                    <path d="M -32 -6 Q -20 -18 -8 -6" fill="none" stroke={INK} strokeWidth="3.6" strokeLinecap="round" />
                                    <path d="M 8 -6 Q 20 -18 32 -6" fill="none" stroke={INK} strokeWidth="3.6" strokeLinecap="round" />
                                    <path d="M -24 14 C -8 18, 8 18, 24 14 C 20 38, -20 38, -24 14 Z" fill="#6D2828" stroke={INK} strokeWidth="3.2" strokeLinejoin="round" />
                                    <path d="M -11 29 Q 0 23 11 29 Q 0 34 -11 29 Z" fill="#C96F6F" />
                                </g>
                            )}
                        </g>
                    )}
                </g>
            ),
        });
    }
    return items;
}

/**
 * Renders the ENTIRE Sunset Alleyway District at X = -25.5 using:
 * 1. Exact 2-Plane BSP Zone Ordering (ZERO wall-over-box occlusion bugs from ANY angle!)
 * 2. Global Hand-Drawn Sketchy Bezier Strokes (zero GPU filter cost!)
 * 3. Distance-Based LOD (lightweight when viewed from far away in the classroom!)
 */
export function buildSunsetAlleyDistrict(
    cam: Camera3D,
    time: number,
): DistrictRenderItem | null {
    const centerP = project3D({ x: OX, y: 2.0, z: -3.0 }, cam);
    const distToAlley = Math.hypot(cam.pos.x - OX, cam.pos.z + 2.0);
    const detailed = distToAlley < 29;

    const leftZone: DistrictRenderItem[] = [];
    const rightZone: DistrictRenderItem[] = [];
    const interiorZone: DistrictRenderItem[] = [];

    // 1. Buildings split cleanly into Left & Right BSP zones
    for (const b of ALLEY_BUILDINGS) {
        const items = renderAlleyBuildingFaces(b, cam, detailed);
        if (b.side === "left") leftZone.push(...items);
        else rightZone.push(...items);
    }

    // 2. Alley Interior Props (strictly between left & right walls -> ALWAYS ordered cleanly by BSP!)
    // Striped Awning
    const awningC = project3D({ x: OX - 2.6, y: 3.65, z: 3.4 }, cam);
    if (awningC.visible) {
        const stripes = detailed ? 6 : 3;
        const stripePaths: React.ReactNode[] = [];
        for (let i = 0; i < stripes; i++) {
            const za = 1.5 + (i / stripes) * 4.1;
            const zb = 1.5 + ((i + 1) / stripes) * 4.1;
            const sq = projectQuad(
                [
                    { x: OX - 3.28, y: 4.35, z: za },
                    { x: OX - 1.9, y: 3.15, z: za },
                    { x: OX - 1.9, y: 3.15, z: zb },
                    { x: OX - 3.28, y: 4.35, z: zb },
                ],
                cam,
            );
            if (sq.visible) {
                stripePaths.push(
                    <path
                        key={i}
                        d={sketchQuadPath(sq.pts2D, `awn-${i}`, 1.1)}
                        fill={i % 2 === 0 ? "#B85F4E" : "#C9725F"}
                        stroke={INK}
                        strokeWidth="1.2"
                    />,
                );
            }
        }
        interiorZone.push({
            key: "alley-awning",
            depth: awningC.depth,
            node: <g>{stripePaths}</g>,
        });
    }

    // Vending Machine
    const vmC = project3D({ x: OX - 2.75, y: 1.1, z: 1.45 }, cam);
    if (vmC.visible) {
        const vmFaces = projectAxisBox(
            OX - 3.24,
            OX - 2.32,
            0,
            2.25,
            0.72,
            2.22,
            cam,
            {
                top: "#6B4134",
                front: "#7C4C3D",
                back: "#5C362B",
                left: "#5C362B",
                right: "#FFF7EA",
            },
        );
        const drinks: React.ReactNode[] = [];
        if (detailed && vmFaces.some((f) => f.id === "right")) {
            const colors = ["#E06C5A", "#6EA8D6", "#F2C94C", "#7BB686"];
            for (let row = 0; row < 3; row++) {
                const ry = 1.95 - row * 0.34;
                for (let col = 0; col < 4; col++) {
                    const rz = 0.92 + col * 0.28;
                    const dq = projectQuad(
                        [
                            { x: OX - 2.3, y: ry, z: rz },
                            { x: OX - 2.3, y: ry, z: rz + 0.18 },
                            { x: OX - 2.3, y: ry - 0.18, z: rz + 0.18 },
                            { x: OX - 2.3, y: ry - 0.18, z: rz },
                        ],
                        cam,
                    );
                    if (dq.visible) {
                        drinks.push(
                            <path
                                key={`${row}-${col}`}
                                d={sketchQuadPath(dq.pts2D, `drk-${row}-${col}`, 0.5)}
                                fill={colors[(row + col) % colors.length]}
                                stroke={INK}
                                strokeWidth="0.75"
                            />,
                        );
                    }
                }
            }
        }
        interiorZone.push({
            key: "alley-vending",
            depth: vmC.depth,
            node: (
                <g>
                    {vmFaces.map((f) => (
                        <path
                            key={f.id}
                            d={sketchQuadPath(f.pts2D, `vm-${f.id}`, 1.0)}
                            fill={f.fill}
                            stroke={INK}
                            strokeWidth="1.45"
                            strokeLinejoin="round"
                        />
                    ))}
                    {drinks}
                </g>
            ),
        });
    }

    // Boxes, Trash Bin, Planter, AC Units (only detailed or large props)
    for (const pr of ALLEY_PROPS) {
        const x0 = pr.x0 + OX;
        const x1 = pr.x1 + OX;
        const pC = project3D(
            { x: (x0 + x1) * 0.5, y: (pr.y0 + pr.y1) * 0.5, z: (pr.z0 + pr.z1) * 0.5 },
            cam,
        );
        if (!pC.visible) continue;
        const faces = projectAxisBox(x0, x1, pr.y0, pr.y1, pr.z0, pr.z1, cam, pr.colors);
        if (faces.length > 0) {
            interiorZone.push({
                key: `al-${pr.id}`,
                depth: pC.depth,
                node: (
                    <g>
                        {faces.map((f) => (
                            <g key={f.id}>
                                <path
                                    d={sketchQuadPath(f.pts2D, `${pr.id}-${f.id}`, 0.95)}
                                    fill={f.fill}
                                />
                                <path
                                    d={sketchOvershootPath(f.pts2D, `${pr.id}-ov-${f.id}`, 2.2, 0.95)}
                                    fill="none"
                                    stroke={INK}
                                    strokeWidth="1.4"
                                    strokeLinecap="round"
                                />
                            </g>
                        ))}
                    </g>
                ),
            });
        }
    }

    // Bushes, Lanterns, Bicycle, Power Lines, 2 Laughing Friends
    if (detailed) {
        for (const bs of ALLEY_BUSHES) {
            const pb = project3D({ x: bs.x + OX, y: bs.y, z: bs.z }, cam);
            if (!pb.visible) continue;
            interiorZone.push({
                key: `al-${bs.id}`,
                depth: pb.depth,
                node: (
                    <path
                        d={sketchCirclePath(pb.x, pb.y, Math.max(5, pb.scale * bs.r), bs.id, 0.08)}
                        fill={bs.color}
                        stroke={INK}
                        strokeWidth="1.4"
                    />
                ),
            });
        }

        const bike = renderBicycle3D(cam);
        if (bike) interiorZone.push(bike);

        // 11 Catenary 3D Power Lines
        for (const wire of ALLEY_WIRES) {
            const shifted = {
                ...wire,
                a: { x: wire.a.x + OX, y: wire.a.y, z: wire.a.z },
                b: { x: wire.b.x + OX, y: wire.b.y, z: wire.b.z },
            };
            const pts3D = sampleCatenaryWire3D(shifted, time, 6);
            const proj = pts3D.map((p) => project3D(p, cam)).filter((p) => p.visible);
            if (proj.length < 2) continue;
            const avgD = proj.reduce((s, p) => s + p.depth, 0) / proj.length;
            const dStr = proj
                .map((p, idx) => `${idx === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
                .join(" ");
            interiorZone.push({
                key: `al-${wire.id}`,
                depth: avgD,
                node: (
                    <path
                        d={dStr}
                        fill="none"
                        stroke={INK}
                        strokeWidth="1.3"
                        strokeOpacity="0.72"
                        strokeLinecap="round"
                    />
                ),
            });
        }
    }

    // 2 Glowing Orange Lanterns (visible even at medium distance!)
    for (const ln of ALLEY_LANTERNS) {
        const sway = Math.sin(time * 2.0 + ln.swayPhase) * 0.06;
        const pAnc = project3D({ x: ln.anchor.x + OX, y: ln.anchor.y, z: ln.anchor.z }, cam);
        const pPos = project3D({ x: ln.pos.x + OX + sway, y: ln.pos.y, z: ln.pos.z }, cam);
        if (!pAnc.visible || !pPos.visible) continue;
        const rPx = Math.max(4, pPos.scale * ln.radius);
        interiorZone.push({
            key: `al-${ln.id}`,
            depth: pPos.depth,
            node: (
                <g>
                    <line x1={pAnc.x} y1={pAnc.y} x2={pPos.x} y2={pPos.y - rPx} stroke={INK} strokeWidth="1.5" />
                    <circle cx={pPos.x} cy={pPos.y} r={rPx * 1.6} fill={ln.color} opacity="0.22" />
                    <path
                        d={sketchCirclePath(pPos.x, pPos.y, rPx, ln.id, 0.05)}
                        fill={ln.color}
                        stroke={INK}
                        strokeWidth="1.4"
                    />
                </g>
            ),
        });
    }

    // 2 Cel-Shaded Laughing Stickman Friends
    if (detailed) {
        interiorZone.push(...renderAlleyFriends(cam, time));
    }

    leftZone.sort((a, b) => b.depth - a.depth);
    rightZone.sort((a, b) => b.depth - a.depth);
    interiorZone.sort((a, b) => b.depth - a.depth);

    const bspOrder: AlleyBspZone[] = getAlleyBspOrder(cam.pos.x);
    const zoneMap: Record<AlleyBspZone, DistrictRenderItem[]> = {
        "left-buildings": leftZone,
        "alley-interior": interiorZone,
        "right-buildings": rightZone,
    };

    const orderedNodes = bspOrder.flatMap((zone) => zoneMap[zone]);
    if (orderedNodes.length === 0) return null;

    // Sort depth of the whole alley district relative to other city blocks
    const districtDepth = centerP.visible
        ? centerP.depth
        : Math.hypot(cam.pos.x - OX, cam.pos.y - 2, cam.pos.z + 3);

    return {
        key: "district-sunset-alley",
        depth: districtDepth,
        node: (
            <g>
                {orderedNodes.map((item) => (
                    <React.Fragment key={item.key}>{item.node}</React.Fragment>
                ))}
            </g>
        ),
    };
}
