"use client";

import React, { useEffect, useRef, useState } from "react";
import {
    Camera,
    Move3d,
    Pause,
    Play,
    RotateCcw,
    Sparkles,
    ZoomIn,
    ZoomOut,
} from "lucide-react";
import {
    Camera3D,
    MAX_ORBIT_ZOOM,
    MIN_ORBIT_ZOOM,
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
    ALLEY_PRESETS,
    ALLEY_PROPS,
    ALLEY_WIRES,
    AlleyBuilding,
    AlleyPresetId,
    sampleCatenaryWire3D,
    solveAlleyCamera3D,
} from "@/lib/doodle/alley3d";

const INK = "#1B1918";

interface RenderItem {
    key: string;
    depth: number;
    node: React.ReactNode;
}

/**
 * Projects a 3D circular wheel ring lying in the YZ plane (or angled slightly) into a crisp SVG polygon.
 */
function projectWheel3D(
    cx: number,
    cy: number,
    cz: number,
    radius: number,
    cam: Camera3D,
    segments = 14,
): { pointsStr: string; centerDepth: number; visible: boolean } {
    const pC = project3D({ x: cx, y: cy, z: cz }, cam);
    if (!pC.visible) return { pointsStr: "", centerDepth: 0, visible: false };
    const pts: string[] = [];
    for (let i = 0; i < segments; i++) {
        const ang = (i / segments) * Math.PI * 2;
        const p = project3D(
            {
                x: cx,
                y: cy + Math.sin(ang) * radius,
                z: cz + Math.cos(ang) * radius,
            },
            cam,
        );
        if (!p.visible) return { pointsStr: "", centerDepth: 0, visible: false };
        pts.push(`${p.x.toFixed(1)},${p.y.toFixed(1)}`);
    }
    return { pointsStr: pts.join(" "), centerDepth: pC.depth, visible: true };
}

/**
 * Renders the parked 3D Cargo Bicycle / Delivery Trike on the right side of the alley
 * (matching the exact reference detail near the rolling shutter door!).
 */
function renderAlleyBicycle3D(cam: Camera3D): RenderItem | null {
    const bx = 2.42;
    const bz = -1.7;
    const pCenter = project3D({ x: bx, y: 0.72, z: bz }, cam);
    if (!pCenter.visible) return null;

    const wheelFront = projectWheel3D(bx - 0.08, 0.34, bz + 0.56, 0.34, cam);
    const wheelBack = projectWheel3D(bx + 0.08, 0.34, bz - 0.52, 0.34, cam);

    // 3D Frame, Steering Column & Wide T-Handlebar
    const hubF = project3D({ x: bx - 0.08, y: 0.34, z: bz + 0.56 }, cam);
    const hubB = project3D({ x: bx + 0.08, y: 0.34, z: bz - 0.52 }, cam);
    const crank = project3D({ x: bx, y: 0.38, z: bz + 0.04 }, cam);
    const stemTop = project3D({ x: bx - 0.08, y: 1.28, z: bz + 0.42 }, cam);
    const barL = project3D({ x: bx - 0.46, y: 1.28, z: bz + 0.42 }, cam);
    const barR = project3D({ x: bx + 0.3, y: 1.28, z: bz + 0.42 }, cam);
    const seatPost = project3D({ x: bx + 0.02, y: 0.96, z: bz - 0.14 }, cam);

    // White Rear Cargo Basket + Stacked Mini Packages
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

    const lineW = Math.max(1.4, Math.min(2.8, pCenter.scale * 0.018));

    return {
        key: "alley-bicycle-3d",
        depth: pCenter.depth,
        node: (
            <g>
                {/* Ground shadow */}
                {(() => {
                    const shQ = projectQuad(
                        [
                            { x: bx - 0.42, y: 0.01, z: bz - 0.95 },
                            { x: bx + 0.42, y: 0.01, z: bz - 0.95 },
                            { x: bx + 0.42, y: 0.01, z: bz + 0.9 },
                            { x: bx - 0.42, y: 0.01, z: bz + 0.9 },
                        ],
                        cam,
                    );
                    return shQ.visible ? (
                        <polygon points={shQ.pointsStr} fill="#2A2018" opacity="0.22" />
                    ) : null;
                })()}

                {/* 3D Wheels */}
                {wheelBack.visible && (
                    <polygon
                        points={wheelBack.pointsStr}
                        fill="none"
                        stroke={INK}
                        strokeWidth={lineW * 1.15}
                    />
                )}
                {wheelFront.visible && (
                    <polygon
                        points={wheelFront.pointsStr}
                        fill="none"
                        stroke={INK}
                        strokeWidth={lineW * 1.15}
                    />
                )}

                {/* 3D Frame & T-Handlebars */}
                <g stroke={INK} strokeWidth={lineW} strokeLinecap="round" fill="none">
                    {hubF.visible && stemTop.visible && (
                        <line x1={hubF.x} y1={hubF.y} x2={stemTop.x} y2={stemTop.y} />
                    )}
                    {barL.visible && barR.visible && (
                        <line x1={barL.x} y1={barL.y} x2={barR.x} y2={barR.y} strokeWidth={lineW * 1.3} />
                    )}
                    {crank.visible && hubB.visible && (
                        <line x1={crank.x} y1={crank.y} x2={hubB.x} y2={hubB.y} />
                    )}
                    {crank.visible && stemTop.visible && (
                        <line x1={crank.x} y1={crank.y} x2={stemTop.x} y2={stemTop.y} />
                    )}
                    {crank.visible && seatPost.visible && (
                        <line x1={crank.x} y1={crank.y} x2={seatPost.x} y2={seatPost.y} />
                    )}
                </g>

                {/* White Cargo Box + Mini Parcel */}
                {basketFaces.map((f) => (
                    <polygon
                        key={`bk-${f.id}`}
                        points={f.pointsStr}
                        fill={f.fill}
                        stroke={INK}
                        strokeWidth="1.4"
                        strokeLinejoin="round"
                    />
                ))}
                {parcelFaces.map((f) => (
                    <polygon
                        key={`pc-${f.id}`}
                        points={f.pointsStr}
                        fill={f.fill}
                        stroke={INK}
                        strokeWidth="1.2"
                        strokeLinejoin="round"
                    />
                ))}
            </g>
        ),
    };
}

/**
 * Renders an alleyway building with sketchy double-ink architecture, rolling shutter doors,
 * recessed doorways with rain canopies, and warm sunset windows!
 */
function renderAlleyBuilding3D(b: AlleyBuilding, cam: Camera3D): RenderItem | null {
    const cx = (b.x0 + b.x1) * 0.5;
    const cz = (b.z0 + b.z1) * 0.5;
    const pC = project3D({ x: cx, y: b.height * 0.4, z: cz }, cam);
    if (!pC.visible) return null;

    const faces = projectAxisBox(b.x0, b.x1, 0, b.height, b.z0, b.z1, cam, b.colors);
    if (faces.length === 0) return null;

    const visibleIds = new Set(faces.map((f) => f.id));
    const details: React.ReactNode[] = [];

    // Right-side alley-facing facade (left face of right buildings at x = b.x0)
    if (b.side === "right" && visibleIds.has("left")) {
        const fx = b.x0 - 0.02;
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
                    <polygon
                        key={`${b.id}-shutter`}
                        points={shQ.pointsStr}
                        fill="#F0D8BE"
                        stroke={INK}
                        strokeWidth="1.6"
                    />,
                );
                // Rolling shutter horizontal slats
                for (let sy = 0.45; sy < 2.85; sy += 0.35) {
                    const pa = project3D({ x: fx, y: sy, z: zA }, cam);
                    const pb = project3D({ x: fx, y: sy, z: zB }, cam);
                    if (pa.visible && pb.visible) {
                        details.push(
                            <line
                                key={`${b.id}-slat-${sy}`}
                                x1={pa.x}
                                y1={pa.y}
                                x2={pb.x}
                                y2={pb.y}
                                stroke={INK}
                                strokeOpacity="0.4"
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
                    <polygon
                        key={`${b.id}-door`}
                        points={doorQ.pointsStr}
                        fill="#C8A27E"
                        stroke={INK}
                        strokeWidth="1.8"
                    />,
                );
            }
            // Cantilevered concrete rain canopy above door
            const canFaces = projectAxisBox(
                b.x0 - 0.65,
                b.x0,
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
                    <polygon
                        key={`${b.id}-can-${cf.id}`}
                        points={cf.pointsStr}
                        fill={cf.fill}
                        stroke={INK}
                        strokeWidth="1.2"
                    />,
                ),
            );
        }

        // Upper warm sunset windows
        for (let wy = 4.4; wy < b.height - 1.5; wy += 2.7) {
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
                    <polygon
                        key={`${b.id}-wr-${wy}`}
                        points={wq.pointsStr}
                        fill="#FCE4B8"
                        fillOpacity="0.65"
                        stroke={INK}
                        strokeWidth="1.2"
                    />,
                );
            }
        }
    }

    // Left-side alley-facing shaded facade (right face of left buildings at x = b.x1)
    if (b.side === "left" && visibleIds.has("right")) {
        const fx = b.x1 + 0.02;
        for (let wy = 4.5; wy < b.height - 1.4; wy += 2.6) {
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
                    <polygon
                        key={`${b.id}-wl-${wy}`}
                        points={wq.pointsStr}
                        fill="#454144"
                        fillOpacity="0.72"
                        stroke={INK}
                        strokeWidth="1.2"
                    />,
                );
            }
        }
    }

    return {
        key: b.id,
        depth: pC.depth,
        node: (
            <g>
                {faces.map((f) => (
                    <polygon
                        key={`${b.id}-${f.id}`}
                        points={f.pointsStr}
                        fill={f.fill}
                        stroke={INK}
                        strokeWidth="1.5"
                        strokeLinejoin="round"
                    />
                ))}
                {details}
            </g>
        ),
    };
}

/**
 * Renders the 2 Cel-Shaded Laughing Stickman Friends standing arm-in-arm in the sunlit alley
 * (exact color, cel-shading, joyful > < / ^ ^ laughing faces & cast shadow from reference!).
 */
function renderAlleyFriends3D(cam: Camera3D, time: number): RenderItem[] {
    const items: RenderItem[] = [];
    const bounce = Math.abs(Math.sin(time * 4.2)) * 0.045;
    const sway = Math.sin(time * 2.1) * 0.03;

    const friends: Array<{
        id: string;
        x: number;
        z: number;
        isLeft: boolean;
        headR: number;
        height: number;
    }> = [
        { id: "friend-left", x: -0.54 + sway, z: 0.15, isLeft: true, headR: 0.44, height: 1.56 },
        { id: "friend-right", x: 0.52 + sway, z: 0.25, isLeft: false, headR: 0.42, height: 1.44 },
    ];

    for (const fr of friends) {
        const headC: Vec3 = { x: fr.x, y: fr.height + bounce, z: fr.z };
        const pHead = project3D(headC, cam);
        if (!pHead.visible) continue;

        const rPx = Math.max(8, fr.headR * pHead.scale);
        const strokeW = Math.max(1.5, Math.min(3.2, rPx * 0.055));
        const clipId = `alley-fclip-${fr.id}`;

        // Both friends face +Z (toward foreground camera)
        const camDir = norm3(sub3(cam.pos, headC));
        const frontDot = dot3({ x: 0, y: 0, z: 1 }, camDir);
        const showFace = frontDot > 0.1;

        // 3D Stickman Skeleton Points
        const neck = project3D({ x: fr.x, y: fr.height - fr.headR + 0.02 + bounce, z: fr.z }, cam);
        const hip = project3D({ x: fr.x, y: 0.56 + bounce, z: fr.z }, cam);
        const footL = project3D({ x: fr.x - 0.16, y: 0.0, z: fr.z + 0.03 }, cam);
        const footR = project3D({ x: fr.x + 0.16, y: 0.0, z: fr.z - 0.03 }, cam);

        // Arms reaching across to clasp/hug each other in the middle!
        const sh = project3D({ x: fr.x, y: fr.height - fr.headR - 0.1 + bounce, z: fr.z }, cam);
        const midClasp = project3D({ x: 0.0 + sway, y: 0.92 + bounce, z: fr.z + 0.06 }, cam);
        const outerHand = project3D(
            {
                x: fr.isLeft ? fr.x - 0.28 : fr.x + 0.28,
                y: 0.72 + bounce,
                z: fr.z,
            },
            cam,
        );

        // Ground Cast Shadow
        const shadowQ = projectQuad(
            [
                { x: fr.x - 0.45, y: 0.01, z: fr.z - 0.28 },
                { x: fr.x + 0.45, y: 0.01, z: fr.z - 0.28 },
                { x: fr.x + 0.45, y: 0.01, z: fr.z + 0.35 },
                { x: fr.x - 0.45, y: 0.01, z: fr.z + 0.35 },
            ],
            cam,
        );

        // 3D Surface-Projected Face Anchor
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
                            <circle cx={pHead.x} cy={pHead.y} r={rPx} />
                        </clipPath>
                    </defs>

                    {/* Soft Cast Shadow */}
                    {shadowQ.visible && (
                        <polygon points={shadowQ.pointsStr} fill="#2A1F18" opacity="0.26" />
                    )}

                    {/* Thin Expressive 3D Stickman Limbs */}
                    <g stroke={INK} strokeWidth={strokeW} strokeLinecap="round" fill="none">
                        {neck.visible && hip.visible && (
                            <line x1={neck.x} y1={neck.y} x2={hip.x} y2={hip.y} />
                        )}
                        {hip.visible && footL.visible && (
                            <line x1={hip.x} y1={hip.y} x2={footL.x} y2={footL.y} />
                        )}
                        {hip.visible && footR.visible && (
                            <line x1={hip.x} y1={hip.y} x2={footR.x} y2={footR.y} />
                        )}
                        {sh.visible && outerHand.visible && (
                            <line x1={sh.x} y1={sh.y} x2={outerHand.x} y2={outerHand.y} />
                        )}
                        {sh.visible && midClasp.visible && (
                            <line x1={sh.x} y1={sh.y} x2={midClasp.x} y2={midClasp.y} />
                        )}
                    </g>

                    {/* Iconic 2-Tone Cel-Shaded 3D Head Sphere (Exact colors of reference!) */}
                    <circle
                        cx={pHead.x}
                        cy={pHead.y}
                        r={rPx}
                        fill="#ECE7DF"
                        stroke={INK}
                        strokeWidth={strokeW * 1.15}
                    />
                    <g clipPath={`url(#${clipId})`}>
                        {/* Cool-slate shaded lower hemisphere matching backlit sunset! */}
                        <path
                            d={`M ${(pHead.x - rPx - 6).toFixed(1)} ${(pHead.y - rPx * 0.08).toFixed(1)} Q ${pHead.x.toFixed(1)} ${(pHead.y + rPx * 0.18).toFixed(1)} ${(pHead.x + rPx + 6).toFixed(1)} ${(pHead.y - rPx * 0.14).toFixed(1)} L ${(pHead.x + rPx + 6).toFixed(1)} ${(pHead.y + rPx + 6).toFixed(1)} L ${(pHead.x - rPx - 6).toFixed(1)} ${(pHead.y + rPx + 6).toFixed(1)} Z`}
                            fill="#7D8794"
                            opacity="0.72"
                        />
                    </g>
                    {/* Crisp outer head ink rim */}
                    <circle
                        cx={pHead.x}
                        cy={pHead.y}
                        r={rPx}
                        fill="none"
                        stroke={INK}
                        strokeWidth={strokeW * 1.15}
                    />

                    {/* 3D Surface-Projected Laughing Faces (only on camera-facing front hemisphere!) */}
                    {showFace && faceCenter.visible && (
                        <g
                            transform={`translate(${faceCenter.x.toFixed(1)}, ${faceCenter.y.toFixed(1)}) scale(${(rPx / 56).toFixed(3)})`}
                        >
                            {fr.isLeft ? (
                                /* Left Friend: > < laughing eyes + tiny joyful tear drops + big crimson laugh! */
                                <g>
                                    <path
                                        d="M -34 -14 L -12 -6 L -34 2"
                                        fill="none"
                                        stroke={INK}
                                        strokeWidth="3.6"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                    <path
                                        d="M 34 -14 L 12 -6 L 34 2"
                                        fill="none"
                                        stroke={INK}
                                        strokeWidth="3.6"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                    {/* Joyful laugh tears */}
                                    <path
                                        d="M -38 2 C -43 10, -42 15, -37 15 C -32 15, -33 10, -38 2 Z"
                                        fill="#E6F4FF"
                                        stroke={INK}
                                        strokeWidth="2"
                                    />
                                    <path
                                        d="M 38 2 C 43 10, 42 15, 37 15 C 32 15, 33 10, 38 2 Z"
                                        fill="#E6F4FF"
                                        stroke={INK}
                                        strokeWidth="2"
                                    />
                                    {/* Wide laughing mouth */}
                                    <path
                                        d="M -26 14 C -8 18, 8 18, 26 14 C 22 40, -22 40, -26 14 Z"
                                        fill="#6D2828"
                                        stroke={INK}
                                        strokeWidth="3.2"
                                        strokeLinejoin="round"
                                    />
                                    <path
                                        d="M -12 31 Q 0 24 12 31 Q 0 36 -12 31 Z"
                                        fill="#C96F6F"
                                    />
                                </g>
                            ) : (
                                /* Right Friend: ^ ^ smiling eyes + wide happy laughing mouth! */
                                <g>
                                    <path
                                        d="M -32 -6 Q -20 -18 -8 -6"
                                        fill="none"
                                        stroke={INK}
                                        strokeWidth="3.6"
                                        strokeLinecap="round"
                                    />
                                    <path
                                        d="M 8 -6 Q 20 -18 32 -6"
                                        fill="none"
                                        stroke={INK}
                                        strokeWidth="3.6"
                                        strokeLinecap="round"
                                    />
                                    <path
                                        d="M -24 14 C -8 18, 8 18, 24 14 C 20 38, -20 38, -24 14 Z"
                                        fill="#6D2828"
                                        stroke={INK}
                                        strokeWidth="3.2"
                                        strokeLinejoin="round"
                                    />
                                    <path
                                        d="M -11 29 Q 0 23 11 29 Q 0 34 -11 29 Z"
                                        fill="#C96F6F"
                                    />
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

export default function SunsetAlleyStage({
    headerExtra,
}: {
    headerExtra?: React.ReactNode;
}) {
    const [playing, setPlaying] = useState(true);
    const [time, setTime] = useState(0);
    const [preset, setPreset] = useState<AlleyPresetId>("hero-alley");

    const [orbitYaw, setOrbitYaw] = useState(0);
    const [orbitPitch, setOrbitPitch] = useState(0);
    const [orbitZoom, setOrbitZoom] = useState(1);

    const stageRef = useRef<HTMLDivElement>(null);
    const dragRef = useRef<{ active: boolean; x: number; y: number }>({
        active: false,
        x: 0,
        y: 0,
    });
    const gestureBaseZoomRef = useRef<number>(1);

    useEffect(() => {
        if (!playing) return;
        let rafId = 0;
        let last = performance.now();
        const step = (now: number) => {
            const dt = Math.min(0.05, (now - last) / 1000);
            last = now;
            setTime((prev) => prev + dt);
            rafId = requestAnimationFrame(step);
        };
        rafId = requestAnimationFrame(step);
        return () => cancelAnimationFrame(rafId);
    }, [playing]);

    // Native non-passive listeners for Mac 2-finger pinch-to-zoom!
    useEffect(() => {
        const el = stageRef.current;
        if (!el) return;

        const handleWheel = (e: WheelEvent) => {
            if (e.ctrlKey || e.metaKey || e.altKey) {
                e.preventDefault();
                const zoomFactor = Math.exp(-e.deltaY * 0.011);
                setOrbitZoom((z) =>
                    Math.max(
                        MIN_ORBIT_ZOOM,
                        Math.min(MAX_ORBIT_ZOOM, z * zoomFactor),
                    ),
                );
            }
        };
        const handleGestureStart = (e: Event) => {
            e.preventDefault();
            gestureBaseZoomRef.current = orbitZoom;
        };
        const handleGestureChange = (e: Event) => {
            e.preventDefault();
            const scale = (e as unknown as { scale?: number }).scale ?? 1;
            setOrbitZoom(
                Math.max(
                    MIN_ORBIT_ZOOM,
                    Math.min(MAX_ORBIT_ZOOM, gestureBaseZoomRef.current * scale),
                ),
            );
        };

        el.addEventListener("wheel", handleWheel, { passive: false });
        el.addEventListener("gesturestart", handleGestureStart, { passive: false });
        el.addEventListener("gesturechange", handleGestureChange, { passive: false });
        return () => {
            el.removeEventListener("wheel", handleWheel);
            el.removeEventListener("gesturestart", handleGestureStart);
            el.removeEventListener("gesturechange", handleGestureChange);
        };
    }, [orbitZoom]);

    const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
        dragRef.current = { active: true, x: e.clientX, y: e.clientY };
        e.currentTarget.setPointerCapture(e.pointerId);
    };
    const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
        if (!dragRef.current.active) return;
        const dx = e.clientX - dragRef.current.x;
        const dy = e.clientY - dragRef.current.y;
        dragRef.current.x = e.clientX;
        dragRef.current.y = e.clientY;
        setOrbitYaw((y) => y - dx * 0.38);
        setOrbitPitch((p) => p + dy * 0.34);
    };
    const handlePointerUp = () => {
        dragRef.current.active = false;
    };

    const adjustZoom = (mult: number) => {
        setOrbitZoom((z) =>
            Math.max(MIN_ORBIT_ZOOM, Math.min(MAX_ORBIT_ZOOM, z * mult)),
        );
    };

    const { camera, activeShotLabel } = solveAlleyCamera3D(
        preset,
        orbitYaw,
        orbitPitch,
        orbitZoom,
    );
    const camUnderground = camera.pos.y < 0;

    // ─── 1. SUNSET ALLEY GROUND & SUNLIGHT GLOW ───
    const alleyGroundQ = projectQuad(
        [
            { x: -12, y: 0, z: -24 },
            { x: 12, y: 0, z: -24 },
            { x: 12, y: 0, z: 12 },
            { x: -12, y: 0, z: 12 },
        ],
        camera,
    );
    const sunBeamFloorQ = projectQuad(
        [
            { x: -2.4, y: 0.01, z: -22 },
            { x: 2.6, y: 0.01, z: -22 },
            { x: 2.1, y: 0.01, z: 8 },
            { x: -2.1, y: 0.01, z: 8 },
        ],
        camera,
    );

    // ─── 2. DEPTH-SORTED 3D ALLEY WORLD ───
    const renderables: RenderItem[] = [];

    // 2A. 8 Alley Buildings (Left shaded umber + Right sunlit peach)
    for (const b of ALLEY_BUILDINGS) {
        const item = renderAlleyBuilding3D(b, camera);
        if (item) renderables.push(item);
    }

    // 2B. Red-Terracotta Striped Shop Awning (Top-Left foreground!)
    const awningCenter = project3D({ x: -2.6, y: 3.65, z: 3.4 }, camera);
    if (awningCenter.visible) {
        const stripes = 6;
        const zStart = 1.5;
        const zEnd = 5.6;
        const stripeQuads: React.ReactNode[] = [];
        for (let i = 0; i < stripes; i++) {
            const za = zStart + (i / stripes) * (zEnd - zStart);
            const zb = zStart + ((i + 1) / stripes) * (zEnd - zStart);
            const sq = projectQuad(
                [
                    { x: -3.3, y: 4.35, z: za },
                    { x: -1.9, y: 3.15, z: za },
                    { x: -1.9, y: 3.15, z: zb },
                    { x: -3.3, y: 4.35, z: zb },
                ],
                camera,
            );
            if (sq.visible) {
                stripeQuads.push(
                    <polygon
                        key={i}
                        points={sq.pointsStr}
                        fill={i % 2 === 0 ? "#B85F4E" : "#C9725F"}
                        stroke={INK}
                        strokeWidth="1.2"
                    />,
                );
            }
        }
        renderables.push({
            key: "left-striped-awning",
            depth: awningCenter.depth,
            node: <g>{stripeQuads}</g>,
        });
    }

    // 2C. Tall Brownish-Red Vending Machine with Glowing White Display Front!
    const vmCenter = project3D({ x: -2.75, y: 1.1, z: 1.4 }, camera);
    if (vmCenter.visible) {
        const vmFaces = projectAxisBox(-3.26, -2.32, 0, 2.25, 0.72, 2.22, camera, {
            top: "#6B4134",
            front: "#7C4C3D",
            back: "#5C362B",
            left: "#5C362B",
            right: "#FFF7EA", // Glowing white front display facing into the alley!
        });
        const drinkRows: React.ReactNode[] = [];
        if (vmFaces.some((f) => f.id === "right")) {
            const colors = ["#E06C5A", "#6EA8D6", "#F2C94C", "#7BB686"];
            for (let row = 0; row < 3; row++) {
                const ry = 1.95 - row * 0.34;
                for (let col = 0; col < 4; col++) {
                    const rz = 0.92 + col * 0.28;
                    const dq = projectQuad(
                        [
                            { x: -2.3, y: ry, z: rz },
                            { x: -2.3, y: ry, z: rz + 0.18 },
                            { x: -2.3, y: ry - 0.18, z: rz + 0.18 },
                            { x: -2.3, y: ry - 0.18, z: rz },
                        ],
                        camera,
                    );
                    if (dq.visible) {
                        drinkRows.push(
                            <polygon
                                key={`${row}-${col}`}
                                points={dq.pointsStr}
                                fill={colors[(row + col) % colors.length]}
                                stroke={INK}
                                strokeWidth="0.7"
                            />,
                        );
                    }
                }
            }
        }
        renderables.push({
            key: "vending-machine",
            depth: vmCenter.depth,
            node: (
                <g>
                    {vmFaces.map((f) => (
                        <polygon
                            key={f.id}
                            points={f.pointsStr}
                            fill={f.fill}
                            stroke={INK}
                            strokeWidth="1.5"
                            strokeLinejoin="round"
                        />
                    ))}
                    {drinkRows}
                </g>
            ),
        });
    }

    // 2D. Boxes, Trash Bin, Concrete Planter, AC Units
    for (const pr of ALLEY_PROPS) {
        const pC = project3D(
            {
                x: (pr.x0 + pr.x1) * 0.5,
                y: (pr.y0 + pr.y1) * 0.5,
                z: (pr.z0 + pr.z1) * 0.5,
            },
            camera,
        );
        if (!pC.visible) continue;
        const faces = projectAxisBox(pr.x0, pr.x1, pr.y0, pr.y1, pr.z0, pr.z1, camera, pr.colors);
        if (faces.length > 0) {
            renderables.push({
                key: pr.id,
                depth: pC.depth,
                node: (
                    <g>
                        {faces.map((f) => (
                            <polygon
                                key={f.id}
                                points={f.pointsStr}
                                fill={f.fill}
                                stroke={INK}
                                strokeWidth="1.3"
                                strokeLinejoin="round"
                            />
                        ))}
                    </g>
                ),
            });
        }
    }

    // 2E. Sidewalk Rounded Bushes on Left
    for (const bs of ALLEY_BUSHES) {
        const pb = project3D({ x: bs.x, y: bs.y, z: bs.z }, camera);
        if (!pb.visible) continue;
        renderables.push({
            key: bs.id,
            depth: pb.depth,
            node: (
                <circle
                    cx={pb.x}
                    cy={pb.y}
                    r={Math.max(6, pb.scale * bs.r)}
                    fill={bs.color}
                    stroke={INK}
                    strokeWidth="1.4"
                />
            ),
        });
    }

    // 2F. Streetlight Arm & Warm Glowing Lamp on Left Wall
    const lampBase = project3D({ x: -3.3, y: 4.5, z: -4.2 }, camera);
    const lampHead = project3D({ x: -2.1, y: 4.85, z: -4.2 }, camera);
    if (lampBase.visible && lampHead.visible) {
        renderables.push({
            key: "alley-streetlight",
            depth: lampHead.depth,
            node: (
                <g>
                    <line
                        x1={lampBase.x}
                        y1={lampBase.y}
                        x2={lampHead.x}
                        y2={lampHead.y}
                        stroke={INK}
                        strokeWidth="2.4"
                        strokeLinecap="round"
                    />
                    <ellipse
                        cx={lampHead.x}
                        cy={lampHead.y}
                        rx={Math.max(5, lampHead.scale * 0.24)}
                        ry={Math.max(2.5, lampHead.scale * 0.09)}
                        fill="#FFF2B8"
                        stroke={INK}
                        strokeWidth="1.4"
                    />
                </g>
            ),
        });
    }

    // 2G. 2 Glowing Warm Orange Hanging Lanterns on Right Wall!
    for (const ln of ALLEY_LANTERNS) {
        const sway = Math.sin(time * 2.0 + ln.swayPhase) * 0.06;
        const pAnc = project3D(ln.anchor, camera);
        const pPos = project3D({ x: ln.pos.x + sway, y: ln.pos.y, z: ln.pos.z }, camera);
        if (!pAnc.visible || !pPos.visible) continue;
        const rPx = Math.max(5, pPos.scale * ln.radius);
        renderables.push({
            key: ln.id,
            depth: pPos.depth,
            node: (
                <g>
                    <line
                        x1={pAnc.x}
                        y1={pAnc.y}
                        x2={pPos.x}
                        y2={pPos.y - rPx}
                        stroke={INK}
                        strokeWidth="1.6"
                    />
                    {/* Soft warm glow */}
                    <circle cx={pPos.x} cy={pPos.y} r={rPx * 1.65} fill={ln.color} opacity="0.22" />
                    <circle
                        cx={pPos.x}
                        cy={pPos.y}
                        r={rPx}
                        fill={ln.color}
                        stroke={INK}
                        strokeWidth="1.5"
                    />
                </g>
            ),
        });
    }

    // 2H. Parked 3D Cargo Bicycle on Right!
    const bikeItem = renderAlleyBicycle3D(camera);
    if (bikeItem) renderables.push(bikeItem);

    // 2I. 11 Real 3D Catenary Sagging Overhead Power Lines!
    for (const wire of ALLEY_WIRES) {
        const pts3D = sampleCatenaryWire3D(wire, time, 8);
        const projPts = pts3D.map((p) => project3D(p, camera)).filter((p) => p.visible);
        if (projPts.length < 2) continue;
        const avgDepth =
            projPts.reduce((sum, p) => sum + p.depth, 0) / projPts.length;
        const pathD = projPts
            .map((p, idx) => `${idx === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
            .join(" ");
        renderables.push({
            key: wire.id,
            depth: avgDepth,
            node: (
                <path
                    d={pathD}
                    fill="none"
                    stroke={INK}
                    strokeWidth="1.35"
                    strokeOpacity="0.72"
                    strokeLinecap="round"
                />
            ),
        });
    }

    // 2J. The 2 Cel-Shaded Laughing Stickman Friends!
    const friendItems = renderAlleyFriends3D(camera, time);
    renderables.push(...friendItems);

    renderables.sort((a, b) => b.depth - a.depth);

    const hasOrbitOffset =
        Math.abs(orbitYaw) > 0.5 ||
        Math.abs(orbitPitch) > 0.5 ||
        Math.abs(orbitZoom - 1) > 0.02;
    const normalizedYaw = (((Math.round(orbitYaw) % 360) + 360) % 360);
    const normalizedPitch = Math.round(orbitPitch);
    const zoomPercent = Math.round(orbitZoom * 100);

    const groundNode = (
        <g opacity={camUnderground ? 0.45 : 1}>
            {alleyGroundQ.visible && (
                <polygon points={alleyGroundQ.pointsStr} fill="#C7A37D" />
            )}
            {sunBeamFloorQ.visible && (
                <polygon
                    points={sunBeamFloorQ.pointsStr}
                    fill="#F2D4A4"
                    opacity="0.72"
                />
            )}
        </g>
    );

    return (
        <section className="flex flex-col w-full h-full min-h-0 overflow-hidden bg-bg-base text-left select-none">
            {/* Compact Top Cinema Bar */}
            <div className="shrink-0 flex flex-wrap items-center justify-between gap-2 border-b border-main bg-main px-4 py-2">
                <div className="flex items-center gap-2 min-w-0">
                    {headerExtra}
                    <Sparkles className="w-4 h-4 text-amber-500 shrink-0" />
                    <h2 className="font-serif font-bold text-base sm:text-lg text-main tracking-tight truncate">
                        Hẻm Hoàng Hôn 3D
                    </h2>
                    <span className="hidden lg:inline-block px-2 py-0.5 rounded-md bg-amber-500/15 text-[11px] font-mono font-bold text-amber-700 dark:text-amber-300 truncate">
                        {activeShotLabel}
                    </span>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                    <button
                        type="button"
                        onClick={() => setPlaying((p) => !p)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-secondary hover:bg-secondary/80 border border-main text-[11px] font-bold text-main cursor-pointer"
                    >
                        {playing ? (
                            <>
                                <Pause className="w-3 h-3" />
                                <span>Tạm dừng</span>
                            </>
                        ) : (
                            <>
                                <Play className="w-3 h-3" />
                                <span>Chạy gió &amp; cười</span>
                            </>
                        )}
                    </button>
                    {hasOrbitOffset && (
                        <button
                            type="button"
                            onClick={() => {
                                setOrbitYaw(0);
                                setOrbitPitch(0);
                                setOrbitZoom(1);
                            }}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-secondary hover:bg-secondary/80 border border-main text-[11px] font-bold text-main cursor-pointer"
                        >
                            <RotateCcw className="w-3 h-3" />
                            <span>
                                Đặt lại ({normalizedYaw}° / {normalizedPitch}° · {zoomPercent}%)
                            </span>
                        </button>
                    )}
                </div>
            </div>

            {/* FULL-BLEED 100% W x H 3D Sunset Alleyway Viewport */}
            <div
                ref={stageRef}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                className="relative flex-1 min-h-0 w-full overflow-hidden cursor-grab active:cursor-grabbing touch-none"
            >
                <svg
                    viewBox="0 0 960 540"
                    preserveAspectRatio="xMidYMid slice"
                    className="w-full h-full block"
                    role="img"
                    aria-label="Khu phố hẻm hoàng hôn 3D với 2 người que cười đùa, xe đạp, dây điện, máy bán nước và đèn lồng cam"
                >
                    <defs>
                        <linearGradient id="sunsetAlleySky" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#6B6263" />
                            <stop offset="32%" stopColor="#B89378" />
                            <stop offset="68%" stopColor="#F5CFA0" />
                            <stop offset="100%" stopColor="#FFF8DE" />
                        </linearGradient>
                        <radialGradient id="sunsetHaze" cx="50%" cy="62%" r="48%">
                            <stop offset="0%" stopColor="#FFFBE8" stopOpacity="0.92" />
                            <stop offset="55%" stopColor="#FAD59C" stopOpacity="0.45" />
                            <stop offset="100%" stopColor="#FAD59C" stopOpacity="0" />
                        </radialGradient>
                        <linearGradient id="alleyUnderground" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#463E3A" />
                            <stop offset="100%" stopColor="#7C6D63" />
                        </linearGradient>
                    </defs>

                    {/* Sunset Sky + Warm Horizon Sun Haze */}
                    <rect
                        x="0"
                        y="0"
                        width="960"
                        height="540"
                        fill={
                            camUnderground
                                ? "url(#alleyUnderground)"
                                : "url(#sunsetAlleySky)"
                        }
                    />
                    {!camUnderground && (
                        <ellipse cx="480" cy="340" rx="340" ry="220" fill="url(#sunsetHaze)" />
                    )}

                    {!camUnderground && groundNode}

                    {/* Depth-Sorted 3D Alleyway World */}
                    {renderables.map((item) => (
                        <React.Fragment key={item.key}>{item.node}</React.Fragment>
                    ))}

                    {camUnderground && groundNode}
                </svg>

                {/* Top-Left Orbit & Pinch Hint */}
                <div className="pointer-events-none absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/90 dark:bg-bg-card/90 backdrop-blur-xs border border-slate-200 text-[10px] font-bold text-slate-700">
                    <Move3d className="w-3.5 h-3.5 text-amber-600" />
                    <span>Kéo xoay 360°×360° mọi hướng · Chụm/mở 2 ngón Mac để zoom</span>
                </div>

                {/* Bottom-Right Quick Zoom Controls */}
                <div
                    className="absolute bottom-3 right-3 flex items-center gap-1 rounded-full bg-white/90 dark:bg-bg-card/90 backdrop-blur-xs border border-slate-200 p-1 shadow-xs"
                    onPointerDown={(e) => e.stopPropagation()}
                >
                    <button
                        type="button"
                        onClick={() => adjustZoom(0.75)}
                        title="Thu nhỏ (Zoom Out)"
                        className="p-1 rounded-full hover:bg-slate-100 text-slate-700 cursor-pointer"
                    >
                        <ZoomOut className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-1.5 text-[10px] font-mono font-bold text-slate-700 min-w-[38px] text-center">
                        {zoomPercent}%
                    </span>
                    <button
                        type="button"
                        onClick={() => adjustZoom(1.32)}
                        title="Phóng to (Zoom In)"
                        className="p-1 rounded-full hover:bg-slate-100 text-slate-700 cursor-pointer"
                    >
                        <ZoomIn className="w-3.5 h-3.5" />
                    </button>
                </div>
            </div>

            {/* Compact Bottom Camera Presets Bar */}
            <div className="shrink-0 border-t border-main bg-main px-4 py-2">
                <div className="flex flex-wrap items-center gap-1.5">
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-muted mr-1">
                        <Camera className="w-3 h-3" />
                        Góc máy Hẻm 3D:
                    </span>
                    {ALLEY_PRESETS.map((p) => {
                        const active = preset === p.id;
                        return (
                            <button
                                key={p.id}
                                type="button"
                                title={p.shortDesc}
                                onClick={() => {
                                    setPreset(p.id);
                                    setOrbitYaw(0);
                                    setOrbitPitch(0);
                                    setOrbitZoom(1);
                                }}
                                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-all cursor-pointer ${
                                    active
                                        ? "bg-amber-600 text-white border-amber-600"
                                        : "bg-secondary/60 text-muted hover:text-main border-main"
                                }`}
                            >
                                {p.label}
                            </button>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
