"use client";

import React from "react";
import {
    Camera3D,
    Vec3,
    dot3,
    isFaceVisible,
    project3D,
    projectAxisBox,
    projectQuad,
    scale3,
    sub3,
} from "@/lib/doodle/classroom3d";
import {
    sketchCirclePath,
    sketchLinePath,
    sketchOvershootPath,
    sketchQuadPath,
} from "@/lib/doodle/sketch3d";
import {
    TRAIN_CAR_COUNT,
    TRAIN_CAR_SPACING,
    TRAIN_SPEED,
    buildOrientedShadowPoly,
    getTrainTrackSamples,
    getTrainTunnelPortals,
    orientedToWorld,
    projectOrientedBox,
    sampleTrainTrack,
    type TrainTrackSample,
} from "@/lib/doodle/train3d";
import type { CelestialState, ExpressiveMood } from "@/lib/doodle/worldSim";
import { buildExpressiveStickman3D } from "./SketchFace3D";

const INK = "#1B1918";

export interface TrainRenderItem {
    key: string;
    depth: number;
    node: React.ReactNode;
}

/**
 * Renders the continuous 3D railway ballast bed, wooden sleepers, and twin steel rails
 * along all non-tunnel ground segments.
 */
export function buildTrainTrackGroundLayer(
    cam: Camera3D,
    celestial: CelestialState,
    camUnderground: boolean,
): React.ReactNode {
    if (camUnderground) return null;

    const samples = getTrainTrackSamples(2.1);
    const n = samples.length;
    const isNight = celestial.isNight;

    const ballastFill = isNight ? "#3A3936" : "#7A746A";
    const tieStroke = isNight ? "#2B241D" : "#5B4837";
    const railStroke = isNight ? "#94A3B8" : "#4A525A";

    const nodes: React.ReactNode[] = [];

    for (let i = 0; i < n; i++) {
        const a = samples[i];
        const b = samples[(i + 1) % n];
        if (a.inTunnel && b.inTunnel) continue;

        // Only draw ground-level ballast on the ground layer; elevated bridge/viaduct rails are drawn in 3D depth-sorted pass
        if (a.pos.y > 0.65 && b.pos.y > 0.65) continue;

        const yOff = 0.025;
        const aL = orientedToWorld(a.pos, a, -0.95, yOff - a.pos.y, 0);
        const aR = orientedToWorld(a.pos, a, 0.95, yOff - a.pos.y, 0);
        const bR = orientedToWorld(b.pos, b, 0.95, yOff - b.pos.y, 0);
        const bL = orientedToWorld(b.pos, b, -0.95, yOff - b.pos.y, 0);
        const bedQ = projectQuad([aL, aR, bR, bL], cam);
        if (!bedQ.visible) continue;

        // Wooden tie across track center
        const tL = project3D(orientedToWorld(a.pos, a, -0.82, 0.04 - a.pos.y, 0), cam);
        const tR = project3D(orientedToWorld(a.pos, a, 0.82, 0.04 - a.pos.y, 0), cam);

        // Twin steel rails
        const rL1 = project3D(orientedToWorld(a.pos, a, -0.52, 0.06 - a.pos.y, 0), cam);
        const rL2 = project3D(orientedToWorld(b.pos, b, -0.52, 0.06 - b.pos.y, 0), cam);
        const rR1 = project3D(orientedToWorld(a.pos, a, 0.52, 0.06 - a.pos.y, 0), cam);
        const rR2 = project3D(orientedToWorld(b.pos, b, 0.52, 0.06 - b.pos.y, 0), cam);

        nodes.push(
            <g key={`trk-${i}`}>
                <polygon points={bedQ.pointsStr} fill={ballastFill} />
                {tL.visible && tR.visible && (
                    <line
                        x1={tL.x}
                        y1={tL.y}
                        x2={tR.x}
                        y2={tR.y}
                        stroke={tieStroke}
                        strokeWidth={Math.max(1.2, Math.min(3.0, tL.scale * 0.045))}
                        strokeLinecap="round"
                    />
                )}
                {rL1.visible && rL2.visible && (
                    <line
                        x1={rL1.x}
                        y1={rL1.y}
                        x2={rL2.x}
                        y2={rL2.y}
                        stroke={railStroke}
                        strokeWidth={Math.max(1.0, Math.min(2.2, rL1.scale * 0.028))}
                    />
                )}
                {rR1.visible && rR2.visible && (
                    <line
                        x1={rR1.x}
                        y1={rR1.y}
                        x2={rR2.x}
                        y2={rR2.y}
                        stroke={railStroke}
                        strokeWidth={Math.max(1.0, Math.min(2.2, rR1.scale * 0.028))}
                    />
                )}
            </g>,
        );
    }

    return <g>{nodes}</g>;
}

/**
 * Helper to draw an expressive mini stickman passenger/driver visibly inside a train window!
 */
function renderWindowPassenger(
    cx: number,
    cy: number,
    r: number,
    mood: ExpressiveMood,
    isDriver: boolean,
    hasGlasses: boolean,
    isWaving: boolean,
    simTime: number,
    seed: string,
): React.ReactNode {
    if (r < 2.2) return null;
    const sw = Math.max(0.85, Math.min(1.8, r * 0.16));
    const headCy = cy - r * 0.12;
    const wave = isWaving ? Math.sin(simTime * 8 + cx) * r * 0.35 : 0;

    return (
        <g key={seed}>
            {/* Shoulders / torso hint */}
            <line
                x1={cx}
                y1={headCy + r * 0.92}
                x2={cx}
                y2={headCy + r * 1.95}
                stroke={INK}
                strokeWidth={sw}
            />
            {isWaving && (
                <path
                    d={`M ${cx} ${(headCy + r * 1.25).toFixed(1)} L ${(cx + r * 0.85).toFixed(1)} ${(headCy + r * 0.55 + wave).toFixed(1)}`}
                    stroke={INK}
                    strokeWidth={sw}
                    strokeLinecap="round"
                />
            )}
            {/* Hand-drawn head */}
            <path
                d={sketchCirclePath(cx, headCy, r, seed, 0.04)}
                fill="#F7F1E5"
                stroke={INK}
                strokeWidth={sw}
            />
            {/* Driver peaked cap */}
            {isDriver && (
                <g>
                    <path
                        d={`M ${(cx - r * 0.92).toFixed(1)} ${(headCy - r * 0.45).toFixed(1)} Q ${cx.toFixed(1)} ${(headCy - r * 1.38).toFixed(1)} ${(cx + r * 0.95).toFixed(1)} ${(headCy - r * 0.45).toFixed(1)} Z`}
                        fill="#2E3F47"
                        stroke={INK}
                        strokeWidth={sw * 0.9}
                    />
                    <line
                        x1={cx - r * 0.3}
                        y1={headCy - r * 0.45}
                        x2={cx + r * 1.25}
                        y2={headCy - r * 0.32}
                        stroke={INK}
                        strokeWidth={sw * 1.1}
                        strokeLinecap="round"
                    />
                </g>
            )}
            {/* Expressive face */}
            {mood === "wow" ? (
                <g>
                    <circle cx={cx - r * 0.32} cy={headCy - r * 0.12} r={r * 0.24} fill="#FFFFFF" stroke={INK} strokeWidth={sw * 0.8} />
                    <circle cx={cx + r * 0.32} cy={headCy - r * 0.12} r={r * 0.24} fill="#FFFFFF" stroke={INK} strokeWidth={sw * 0.8} />
                    <circle cx={cx - r * 0.32} cy={headCy - r * 0.12} r={r * 0.07} fill={INK} />
                    <circle cx={cx + r * 0.32} cy={headCy - r * 0.12} r={r * 0.07} fill={INK} />
                    <ellipse cx={cx} cy={headCy + r * 0.44} rx={r * 0.18} ry={r * 0.24} fill="#5B2323" stroke={INK} strokeWidth={sw * 0.8} />
                </g>
            ) : mood === "laugh" ? (
                <g>
                    <path
                        d={`M ${(cx - r * 0.5).toFixed(1)} ${(headCy - r * 0.08).toFixed(1)} Q ${(cx - r * 0.3).toFixed(1)} ${(headCy - r * 0.32).toFixed(1)} ${(cx - r * 0.1).toFixed(1)} ${(headCy - r * 0.08).toFixed(1)}`}
                        fill="none"
                        stroke={INK}
                        strokeWidth={sw}
                    />
                    <path
                        d={`M ${(cx + r * 0.1).toFixed(1)} ${(headCy - r * 0.08).toFixed(1)} Q ${(cx + r * 0.3).toFixed(1)} ${(headCy - r * 0.32).toFixed(1)} ${(cx + r * 0.5).toFixed(1)} ${(headCy - r * 0.08).toFixed(1)}`}
                        fill="none"
                        stroke={INK}
                        strokeWidth={sw}
                    />
                    <path
                        d={`M ${(cx - r * 0.42).toFixed(1)} ${(headCy + r * 0.22).toFixed(1)} Q ${cx.toFixed(1)} ${(headCy + r * 0.72).toFixed(1)} ${(cx + r * 0.42).toFixed(1)} ${(headCy + r * 0.22).toFixed(1)} Z`}
                        fill="#7B2D2D"
                        stroke={INK}
                        strokeWidth={sw * 0.85}
                    />
                </g>
            ) : (
                <g>
                    <circle cx={cx - r * 0.3} cy={headCy - r * 0.1} r={Math.max(0.8, r * 0.11)} fill={INK} />
                    <circle cx={cx + r * 0.3} cy={headCy - r * 0.1} r={Math.max(0.8, r * 0.11)} fill={INK} />
                    {hasGlasses && (
                        <g fill="none" stroke={INK} strokeWidth={sw * 0.75}>
                            <circle cx={cx - r * 0.3} cy={headCy - r * 0.1} r={r * 0.24} />
                            <circle cx={cx + r * 0.3} cy={headCy - r * 0.1} r={r * 0.24} />
                            <line x1={cx - r * 0.06} y1={headCy - r * 0.1} x2={cx + r * 0.06} y2={headCy - r * 0.1} />
                        </g>
                    )}
                    <path
                        d={`M ${(cx - r * 0.32).toFixed(1)} ${(headCy + r * 0.32).toFixed(1)} Q ${cx.toFixed(1)} ${(headCy + r * 0.56).toFixed(1)} ${(cx + r * 0.32).toFixed(1)} ${(headCy + r * 0.32).toFixed(1)}`}
                        fill="none"
                        stroke={INK}
                        strokeWidth={sw}
                        strokeLinecap="round"
                    />
                </g>
            )}
        </g>
    );
}

/**
 * Builds all 3D depth-sorted Railway World elements:
 * 1. Elevated Pine-Hill Stone Viaduct & Elevated Track Deck
 * 2. 3D Stone Mountain Tunnel + 2 Stone Arch Portals (with real train occlusion!)
 * 3. 3D Steel Truss Railway Bridge spanning the Winding River
 * 4. Vintage Coastal Train Station ("GA ĐẠI LỤC") + Waiting Passenger
 * 5. 4-Car Articulated 3D Steam-Electric Train with rotating bogie wheels,
 *    billowing 3D steam puffs, night headlight cone, accordion couplers,
 *    glowing windows with visible expressive stickman passengers, and exact Sun/Moon shadows!
 */
export function buildTrainWorld3D(
    cam: Camera3D,
    celestial: CelestialState,
    simTime: number,
    strokeScale = 1,
    shadowIntensity = 1,
): TrainRenderItem[] {
    const items: TrainRenderItem[] = [];
    const isNight = celestial.isNight;
    const swBase = Math.max(0.8, strokeScale);

    // =========================================================================
    // 1. ELEVATED VIADUCT DECK & STONE SUPPORT PILLARS (where Y > 0.65 outside tunnel)
    // =========================================================================
    const samples = getTrainTrackSamples(2.1);
    const n = samples.length;
    for (let i = 0; i < n; i++) {
        const a = samples[i];
        const b = samples[(i + 1) % n];
        if (a.inTunnel && b.inTunnel) continue;
        if (a.pos.y <= 0.65 && b.pos.y <= 0.65) continue;

        const mid: Vec3 = {
            x: (a.pos.x + b.pos.x) * 0.5,
            y: (a.pos.y + b.pos.y) * 0.5,
            z: (a.pos.z + b.pos.z) * 0.5,
        };
        const pMid = project3D(mid, cam);
        if (!pMid.visible) continue;

        const aL = orientedToWorld(a.pos, a, -1.05, 0, 0);
        const aR = orientedToWorld(a.pos, a, 1.05, 0, 0);
        const bR = orientedToWorld(b.pos, b, 1.05, 0, 0);
        const bL = orientedToWorld(b.pos, b, -1.05, 0, 0);
        const deckQ = projectQuad([aL, aR, bR, bL], cam);

        const rL1 = project3D(orientedToWorld(a.pos, a, -0.52, 0.05, 0), cam);
        const rL2 = project3D(orientedToWorld(b.pos, b, -0.52, 0.05, 0), cam);
        const rR1 = project3D(orientedToWorld(a.pos, a, 0.52, 0.05, 0), cam);
        const rR2 = project3D(orientedToWorld(b.pos, b, 0.52, 0.05, 0), cam);

        // Stone support pier every 3 segments on non-bridge elevated sections
        const pillarFaces =
            !a.onBridge && i % 3 === 0 && a.pos.y > 0.85
                ? projectAxisBox(
                      a.pos.x - 0.65,
                      a.pos.x + 0.65,
                      0,
                      a.pos.y - 0.04,
                      a.pos.z - 0.65,
                      a.pos.z + 0.65,
                      cam,
                      {
                          top: "#9E978B",
                          front: isNight ? "#5C5954" : "#8E877B",
                          back: "#787268",
                          left: "#7D766B",
                          right: "#9A9386",
                      },
                  )
                : [];

        if (deckQ.visible || pillarFaces.length > 0) {
            items.push({
                key: `viaduct-${i}`,
                depth: pMid.depth + 0.8,
                node: (
                    <g>
                        {pillarFaces.map((f) => (
                            <path
                                key={f.id}
                                d={sketchQuadPath(f.pts2D, `vp-${i}-${f.id}`, 0.7)}
                                fill={f.fill}
                                stroke={INK}
                                strokeWidth={1.0 * swBase}
                            />
                        ))}
                        {deckQ.visible && (
                            <polygon
                                points={deckQ.pointsStr}
                                fill={a.onBridge ? (isNight ? "#4B4E54" : "#7E7B74") : isNight ? "#484540" : "#8A8275"}
                                stroke={INK}
                                strokeWidth={0.9 * swBase}
                            />
                        )}
                        {rL1.visible && rL2.visible && (
                            <line x1={rL1.x} y1={rL1.y} x2={rL2.x} y2={rL2.y} stroke="#C7CED6" strokeWidth={1.4 * swBase} />
                        )}
                        {rR1.visible && rR2.visible && (
                            <line x1={rR1.x} y1={rR1.y} x2={rR2.x} y2={rR2.y} stroke="#C7CED6" strokeWidth={1.4 * swBase} />
                        )}
                    </g>
                ),
            });
        }
    }

    // =========================================================================
    // 2. 3D STEEL TRUSS RAILWAY BRIDGE OVER THE WINDING RIVER (X: 19.2..34.2, Z = -26, Y = 2.6)
    // =========================================================================
    const bridgeX0 = 19.2;
    const bridgeX1 = 34.2;
    const bridgeZ = -26.0;
    const bridgeY = 2.6;
    const trussTopY = 5.45;
    const halfW = 1.35;

    // 3 heavy stone masonry bridge piers planted in the winding river
    for (const px of [20.6, 26.7, 32.8]) {
        const pP = project3D({ x: px, y: 1.3, z: bridgeZ }, cam);
        if (!pP.visible) continue;
        const pierFaces = projectAxisBox(
            px - 0.85,
            px + 0.85,
            0,
            bridgeY - 0.05,
            bridgeZ - 1.55,
            bridgeZ + 1.55,
            cam,
            {
                top: "#9E978B",
                front: isNight ? "#595754" : "#969086",
                back: "#7B766E",
                left: "#827D74",
                right: "#A19B90",
            },
        );
        if (pierFaces.length > 0) {
            items.push({
                key: `rail-bridge-pier-${px}`,
                depth: pP.depth + 0.3,
                node: (
                    <g>
                        {pierFaces.map((f) => (
                            <path
                                key={f.id}
                                d={sketchOvershootPath(f.pts2D, `rbp-${px}-${f.id}`, 0.7, 1.8)}
                                fill={f.fill}
                                stroke={INK}
                                strokeWidth={1.2 * swBase}
                            />
                        ))}
                    </g>
                ),
            });
        }
    }

    // Twin Steel Truss Side Girders (North & South sides depth-sorted independently so train passes cleanly BETWEEN them!)
    const trussColor = isNight ? "#6D3A31" : "#9E4B3B";
    const bays = 5;
    for (const side of [-1, 1] as const) {
        const tz = bridgeZ + side * halfW;
        const sideCenterP = project3D({ x: (bridgeX0 + bridgeX1) * 0.5, y: 4.0, z: tz }, cam);
        if (!sideCenterP.visible) continue;

        const trussLines: React.ReactNode[] = [];
        for (let b = 0; b < bays; b++) {
            const xA = bridgeX0 + (b / bays) * (bridgeX1 - bridgeX0);
            const xB = bridgeX0 + ((b + 1) / bays) * (bridgeX1 - bridgeX0);
            const pBL = project3D({ x: xA, y: bridgeY, z: tz }, cam);
            const pBR = project3D({ x: xB, y: bridgeY, z: tz }, cam);
            const pTL = project3D({ x: xA, y: trussTopY, z: tz }, cam);
            const pTR = project3D({ x: xB, y: trussTopY, z: tz }, cam);

            const drawBeam = (k: string, p1: typeof pBL, p2: typeof pBL, w: number) => {
                if (!p1.visible || !p2.visible) return;
                trussLines.push(
                    <path
                        key={k}
                        d={sketchLinePath(p1.x, p1.y, p2.x, p2.y, k, 0.75)}
                        stroke={trussColor}
                        strokeWidth={w * swBase}
                        strokeLinecap="round"
                    />,
                );
                trussLines.push(
                    <path
                        key={`${k}-ink`}
                        d={sketchLinePath(p1.x, p1.y, p2.x, p2.y, `${k}i`, 0.5)}
                        stroke={INK}
                        strokeWidth={Math.max(0.75, w * 0.34 * swBase)}
                        strokeOpacity="0.65"
                    />,
                );
            };

            drawBeam(`tr-bot-${side}-${b}`, pBL, pBR, 3.2);
            drawBeam(`tr-top-${side}-${b}`, pTL, pTR, 3.0);
            drawBeam(`tr-vL-${side}-${b}`, pBL, pTL, 2.5);
            if (b === bays - 1) drawBeam(`tr-vR-${side}-${b}`, pBR, pTR, 2.5);
            // Diagonal X cross-bracing
            drawBeam(`tr-d1-${side}-${b}`, pBL, pTR, 1.9);
            drawBeam(`tr-d2-${side}-${b}`, pTL, pBR, 1.9);
        }

        // Overhead portal cross-beams on the northern girder pass
        if (side === -1) {
            for (let b = 0; b <= bays; b++) {
                const xb = bridgeX0 + (b / bays) * (bridgeX1 - bridgeX0);
                const pN = project3D({ x: xb, y: trussTopY, z: bridgeZ - halfW }, cam);
                const pS = project3D({ x: xb, y: trussTopY, z: bridgeZ + halfW }, cam);
                if (pN.visible && pS.visible) {
                    trussLines.push(
                        <line
                            key={`tr-ov-${b}`}
                            x1={pN.x}
                            y1={pN.y}
                            x2={pS.x}
                            y2={pS.y}
                            stroke={trussColor}
                            strokeWidth={2.4 * swBase}
                        />,
                    );
                }
            }
        }

        items.push({
            key: `rail-truss-${side}`,
            depth: sideCenterP.depth,
            node: <g>{trussLines}</g>,
        });
    }

    // =========================================================================
    // 3. 3D STONE MOUNTAIN TUNNEL & 2 STONE ARCH PORTALS (X: 37.5..51.8, Z ≈ -26.5)
    // =========================================================================
    const tunnelCenterP = project3D({ x: 44.6, y: 4.5, z: -26.6 }, cam);
    if (tunnelCenterP.visible) {
        // Stepped rocky mountain hill enclosing the tunnel
        const hillBaseFaces = projectAxisBox(
            37.6,
            51.6,
            0,
            6.8,
            -32.2,
            -21.0,
            cam,
            {
                top: isNight ? "#3D4F3E" : "#6E8262",
                front: isNight ? "#4E4D49" : "#878278",
                back: "#6C6860",
                left: "#767168",
                right: "#8D887E",
            },
        );
        const hillCrownFaces = projectAxisBox(
            39.8,
            49.6,
            6.8,
            10.2,
            -30.6,
            -22.8,
            cam,
            {
                top: isNight ? "#344636" : "#627858",
                front: isNight ? "#484744" : "#7D786F",
                back: "#635F58",
                left: "#6B6760",
                right: "#858077",
            },
        );

        items.push({
            key: "train-mountain-tunnel-hill",
            depth: tunnelCenterP.depth + 0.5,
            node: (
                <g>
                    {hillBaseFaces.map((f) => (
                        <path
                            key={`hb-${f.id}`}
                            d={sketchOvershootPath(f.pts2D, `thb-${f.id}`, 1.2, 2.2)}
                            fill={f.fill}
                            stroke={INK}
                            strokeWidth={1.3 * swBase}
                        />
                    ))}
                    {hillCrownFaces.map((f) => (
                        <path
                            key={`hc-${f.id}`}
                            d={sketchOvershootPath(f.pts2D, `thc-${f.id}`, 1.1, 2.0)}
                            fill={f.fill}
                            stroke={INK}
                            strokeWidth={1.25 * swBase}
                        />
                    ))}
                </g>
            ),
        });
    }

    // Two detailed Stone Arch Portals (East Entry + West Exit)
    const { entry: entryPortal, exit: exitPortal } = getTrainTunnelPortals();
    for (const [label, portal, dirSign] of [
        ["entry", entryPortal, -1],
        ["exit", exitPortal, 1],
    ] as const) {
        const pCenter = orientedToWorld(portal.pos, portal, 0, 1.85, 0);
        const pProj = project3D(pCenter, cam);
        if (!pProj.visible) continue;

        const outNormal = scale3(portal.fwd, dirSign);
        const portalFaceVisible = isFaceVisible(pCenter, outNormal, cam);

        // Stone frame surround around tunnel mouth
        const frameOuter = projectQuad(
            [
                orientedToWorld(portal.pos, portal, -2.05, 0, dirSign * 0.25),
                orientedToWorld(portal.pos, portal, 2.05, 0, dirSign * 0.25),
                orientedToWorld(portal.pos, portal, 2.05, 3.85, dirSign * 0.25),
                orientedToWorld(portal.pos, portal, -2.05, 3.85, dirSign * 0.25),
            ],
            cam,
        );
        // Dark arched cave interior opening
        const archPts: Vec3[] = [
            orientedToWorld(portal.pos, portal, -1.35, 0, dirSign * 0.3),
            orientedToWorld(portal.pos, portal, -1.35, 2.0, dirSign * 0.3),
            orientedToWorld(portal.pos, portal, -0.95, 2.9, dirSign * 0.3),
            orientedToWorld(portal.pos, portal, 0, 3.25, dirSign * 0.3),
            orientedToWorld(portal.pos, portal, 0.95, 2.9, dirSign * 0.3),
            orientedToWorld(portal.pos, portal, 1.35, 2.0, dirSign * 0.3),
            orientedToWorld(portal.pos, portal, 1.35, 0, dirSign * 0.3),
        ];
        const archQ = projectQuad(archPts, cam);

        if (frameOuter.visible) {
            items.push({
                key: `tunnel-portal-${label}`,
                depth: pProj.depth - 0.15,
                node: (
                    <g>
                        <path
                            d={sketchOvershootPath(frameOuter.pts2D, `tp-${label}`, 0.9, 2.0)}
                            fill={isNight ? "#5D5A54" : "#9E978B"}
                            stroke={INK}
                            strokeWidth={1.5 * swBase}
                        />
                        {portalFaceVisible && archQ.visible && (
                            <polygon
                                points={archQ.pointsStr}
                                fill="#161514"
                                stroke={INK}
                                strokeWidth={1.6 * swBase}
                            />
                        )}
                    </g>
                ),
            });
        }
    }

    // =========================================================================
    // 4. VINTAGE COASTAL TRAIN STATION ("GA ĐẠI LỤC") AT X: -3..+7, Z = 33.8
    // =========================================================================
    const stationCenterP = project3D({ x: 2.0, y: 1.5, z: 33.9 }, cam);
    if (stationCenterP.visible) {
        const platFaces = projectAxisBox(-3.2, 7.2, 0, 0.48, 32.8, 34.9, cam, {
            top: isNight ? "#6D6860" : "#C9C0B1",
            front: "#9E9587",
            back: "#8A8275",
            left: "#8E8679",
            right: "#B4AA9B",
        });
        const roofFaces = projectAxisBox(-3.4, 7.4, 2.95, 3.45, 32.6, 35.1, cam, {
            top: isNight ? "#5D3730" : "#9E5343",
            front: "#854336",
            back: "#783B2F",
            left: "#7D3F33",
            right: "#964E3F",
        });
        const signQ = projectQuad(
            [
                { x: 0.2, y: 2.35, z: 34.95 },
                { x: 3.8, y: 2.35, z: 34.95 },
                { x: 3.8, y: 2.9, z: 34.95 },
                { x: 0.2, y: 2.9, z: 34.95 },
            ],
            cam,
        );
        const signTextP = project3D({ x: 2.0, y: 2.62, z: 34.98 }, cam);
        const lampP = project3D({ x: 6.4, y: 2.75, z: 34.7 }, cam);

        const pillars: React.ReactNode[] = [];
        for (const px of [-2.6, 2.0, 6.6]) {
            const bP = project3D({ x: px, y: 0.48, z: 33.85 }, cam);
            const tP = project3D({ x: px, y: 2.98, z: 33.85 }, cam);
            if (bP.visible && tP.visible) {
                pillars.push(
                    <line
                        key={`st-p-${px}`}
                        x1={bP.x}
                        y1={bP.y}
                        x2={tP.x}
                        y2={tP.y}
                        stroke="#4E3F33"
                        strokeWidth={Math.max(1.8, Math.min(4.2, bP.scale * 0.06))}
                        strokeLinecap="round"
                    />,
                );
            }
        }

        items.push({
            key: "vintage-train-station",
            depth: stationCenterP.depth,
            node: (
                <g>
                    {platFaces.map((f) => (
                        <path
                            key={`sp-${f.id}`}
                            d={sketchQuadPath(f.pts2D, `stplat-${f.id}`, 0.7)}
                            fill={f.fill}
                            stroke={INK}
                            strokeWidth={1.15 * swBase}
                        />
                    ))}
                    {pillars}
                    {roofFaces.map((f) => (
                        <path
                            key={`sr-${f.id}`}
                            d={sketchOvershootPath(f.pts2D, `stroof-${f.id}`, 0.9, 2.0)}
                            fill={f.fill}
                            stroke={INK}
                            strokeWidth={1.3 * swBase}
                        />
                    ))}
                    {signQ.visible && (
                        <polygon
                            points={signQ.pointsStr}
                            fill="#F4EBD9"
                            stroke={INK}
                            strokeWidth={1.2 * swBase}
                        />
                    )}
                    {signTextP.visible && signTextP.scale > 10 && (
                        <text
                            x={signTextP.x}
                            y={signTextP.y + 3}
                            textAnchor="middle"
                            fontSize={Math.max(5.5, Math.min(11, signTextP.scale * 0.25))}
                            fontWeight="800"
                            fill="#2C3E3B"
                        >
                            GA ĐẠI LỤC
                        </text>
                    )}
                    {lampP.visible && celestial.lampGlow > 0.08 && (
                        <circle
                            cx={lampP.x}
                            cy={lampP.y}
                            r={Math.max(6, lampP.scale * 0.45)}
                            fill="#FDE68A"
                            opacity={celestial.lampGlow * 0.45}
                        />
                    )}
                </g>
            ),
        });

        // Waiting stickman passenger on the station platform watching the train!
        const waitingNpc = buildExpressiveStickman3D({
            id: "station-waiting-passenger",
            pos: { x: 4.5, y: 0.48, z: 34.4 },
            facingXZ: { x: 0, z: 1 },
            mood: "happy",
            isWalking: false,
            hasGlasses: true,
            emote: "🚂",
            scaleMul: 0.95,
            strokeScale,
            shadowIntensity,
            cam,
            celestial,
            simTime,
        });
        if (waitingNpc) items.push(waitingNpc);
    }

    // =========================================================================
    // 5. 4-CAR ARTICULATED 3D STEAM-ELECTRIC TRAIN
    // =========================================================================
    const headDist = simTime * TRAIN_SPEED + 18;
    const carSamples: TrainTrackSample[] = [];
    for (let c = 0; c < TRAIN_CAR_COUNT; c++) {
        carSamples.push(sampleTrainTrack(headDist - c * TRAIN_CAR_SPACING));
    }

    // Passenger roster for Cars 1, 2, 3 (3 windows per carriage, distinct moods & waving!)
    const passengerMoods: ExpressiveMood[][] = [
        ["wow", "happy", "laugh"],
        ["calm", "smirk", "happy"],
        ["laugh", "wow", "calm"],
    ];

    for (let c = 0; c < TRAIN_CAR_COUNT; c++) {
        const s = carSamples[c];
        if (s.inTunnel) continue; // Real tunnel occlusion inside the mountain!

        const isLoco = c === 0;
        const hx = 0.86;
        const hy = isLoco ? 0.96 : 0.92;
        const hz = isLoco ? 2.15 : 2.1;
        const bodyCenter = orientedToWorld(s.pos, s, 0, hy + 0.34, 0);
        const pCar = project3D(bodyCenter, cam);
        if (!pCar.visible) continue;

        // Exact convex-hull Sun/Moon shadow for the oriented carriage
        const shPoly = buildOrientedShadowPoly(
            bodyCenter,
            { hx, hy: hy + 0.3, hz },
            s,
            celestial.shadowSkew,
            s.pos.y,
        );
        const shQ = projectQuad(shPoly, cam);
        const shOpacity = Math.min(0.62, celestial.shadowSkew.opacity * 0.78 * shadowIntensity);

        // Main oriented 3D carriage hull
        const bodyColors = isLoco
            ? {
                  top: isNight ? "#242D2C" : "#354543",
                  bottom: "#232A29",
                  front: isNight ? "#2B3736" : "#2D3B3A",
                  back: "#293534",
                  left: isNight ? "#283635" : "#374B49",
                  right: isNight ? "#2D3C3B" : "#405654",
              }
            : {
                  top: isNight ? "#33363A" : "#4B4F54",
                  bottom: "#2A2C2E",
                  front: "#35494C",
                  back: "#35494C",
                  left: isNight ? "#2F4346" : "#3E575B",
                  right: isNight ? "#364B4F" : "#486469",
              };

        const bodyFaces = projectOrientedBox(bodyCenter, { hx, hy, hz }, s, cam, bodyColors);

        // Cream upper window band & red-terracotta trim on passenger cars
        const trimNodes: React.ReactNode[] = [];
        const windowNodes: React.ReactNode[] = [];
        const wheelNodes: React.ReactNode[] = [];

        // Determine which side(s) face camera for windows & wheels
        const camToCar = sub3(cam.pos, bodyCenter);
        const rightFacing = dot3(s.right, camToCar) > 0;
        const sideSign = rightFacing ? 1 : -1;

        // Rotating undercarriage bogie wheels along the visible side
        const wheelZOffsets = isLoco ? [-1.45, -0.35, 0.65, 1.55] : [-1.4, -0.82, 0.82, 1.4];
        const wheelSpin = simTime * TRAIN_SPEED * 1.9;
        for (let wi = 0; wi < wheelZOffsets.length; wi++) {
            const wPos = orientedToWorld(s.pos, s, sideSign * (hx + 0.04), 0.34, wheelZOffsets[wi]);
            const pw = project3D(wPos, cam);
            if (!pw.visible) continue;
            const wr = Math.max(2.2, Math.min(11, pw.scale * 0.28));
            const spokeAng = wheelSpin + wi * 0.8;
            wheelNodes.push(
                <g key={`wh-${c}-${wi}`}>
                    <circle cx={pw.x} cy={pw.y} r={wr} fill="#2A2D30" stroke={INK} strokeWidth={1.1 * swBase} />
                    <circle cx={pw.x} cy={pw.y} r={wr * 0.42} fill="#A85242" />
                    <line
                        x1={pw.x - Math.cos(spokeAng) * wr * 0.72}
                        y1={pw.y - Math.sin(spokeAng) * wr * 0.72}
                        x2={pw.x + Math.cos(spokeAng) * wr * 0.72}
                        y2={pw.y + Math.sin(spokeAng) * wr * 0.72}
                        stroke="#DCD4C4"
                        strokeWidth={Math.max(0.7, wr * 0.16)}
                    />
                </g>,
            );
        }

        // Windows + Expressive Stickman Passengers / Driver on the visible side face!
        const sideX = sideSign * (hx + 0.025);
        if (isLoco) {
            // Locomotive red-terracotta chassis skirt stripe
            const stripeQ = projectQuad(
                [
                    orientedToWorld(bodyCenter, s, sideX, -hy + 0.08, -hz + 0.08),
                    orientedToWorld(bodyCenter, s, sideX, -hy + 0.08, hz - 0.08),
                    orientedToWorld(bodyCenter, s, sideX, -hy + 0.36, hz - 0.08),
                    orientedToWorld(bodyCenter, s, sideX, -hy + 0.36, -hz + 0.08),
                ],
                cam,
            );
            if (stripeQ.visible) {
                trimNodes.push(
                    <polygon key="loco-stripe" points={stripeQ.pointsStr} fill="#A84E3E" stroke={INK} strokeWidth={0.9 * swBase} />,
                );
            }

            // Cab window on rear half of locomotive showing the Driver!
            const cabWinQ = projectQuad(
                [
                    orientedToWorld(bodyCenter, s, sideX, 0.02, -1.75),
                    orientedToWorld(bodyCenter, s, sideX, 0.02, -0.55),
                    orientedToWorld(bodyCenter, s, sideX, 0.72, -0.55),
                    orientedToWorld(bodyCenter, s, sideX, 0.72, -1.75),
                ],
                cam,
            );
            if (cabWinQ.visible) {
                const winC = project3D(orientedToWorld(bodyCenter, s, sideX, 0.34, -1.15), cam);
                windowNodes.push(
                    <g key="loco-cab-win">
                        <polygon
                            points={cabWinQ.pointsStr}
                            fill={celestial.lampGlow > 0.2 ? "#FFE8A3" : "#D6E8F0"}
                            stroke={INK}
                            strokeWidth={1.2 * swBase}
                        />
                        {winC.visible &&
                            renderWindowPassenger(
                                winC.x,
                                winC.y + winC.scale * 0.08,
                                Math.min(11, winC.scale * 0.22),
                                "happy",
                                true,
                                false,
                                true,
                                simTime,
                                `drv-${c}`,
                            )}
                    </g>,
                );
            }
        } else {
            // Passenger Carriage: warm cream upper window band + terracotta belt stripe
            const bandQ = projectQuad(
                [
                    orientedToWorld(bodyCenter, s, sideX, -0.05, -hz + 0.04),
                    orientedToWorld(bodyCenter, s, sideX, -0.05, hz - 0.04),
                    orientedToWorld(bodyCenter, s, sideX, 0.76, hz - 0.04),
                    orientedToWorld(bodyCenter, s, sideX, 0.76, -hz + 0.04),
                ],
                cam,
            );
            const beltQ = projectQuad(
                [
                    orientedToWorld(bodyCenter, s, sideX, -0.22, -hz + 0.04),
                    orientedToWorld(bodyCenter, s, sideX, -0.22, hz - 0.04),
                    orientedToWorld(bodyCenter, s, sideX, -0.04, hz - 0.04),
                    orientedToWorld(bodyCenter, s, sideX, -0.04, -hz + 0.04),
                ],
                cam,
            );
            if (bandQ.visible) {
                trimNodes.push(
                    <polygon key={`band-${c}`} points={bandQ.pointsStr} fill={isNight ? "#B8B09C" : "#E5DCC8"} stroke={INK} strokeWidth={0.85 * swBase} />,
                );
            }
            if (beltQ.visible) {
                trimNodes.push(
                    <polygon key={`belt-${c}`} points={beltQ.pointsStr} fill="#A85242" stroke={INK} strokeWidth={0.75 * swBase} />,
                );
            }

            // 3 Large Passenger Windows with visible expressive stickman passengers inside!
            const winCentersZ = [-1.32, 0.0, 1.32];
            const moods = passengerMoods[(c - 1) % passengerMoods.length];
            for (let wi = 0; wi < winCentersZ.length; wi++) {
                const wz = winCentersZ[wi];
                const wq = projectQuad(
                    [
                        orientedToWorld(bodyCenter, s, sideX + sideSign * 0.01, 0.05, wz - 0.46),
                        orientedToWorld(bodyCenter, s, sideX + sideSign * 0.01, 0.05, wz + 0.46),
                        orientedToWorld(bodyCenter, s, sideX + sideSign * 0.01, 0.66, wz + 0.46),
                        orientedToWorld(bodyCenter, s, sideX + sideSign * 0.01, 0.66, wz - 0.46),
                    ],
                    cam,
                );
                if (!wq.visible) continue;
                const wc = project3D(orientedToWorld(bodyCenter, s, sideX + sideSign * 0.02, 0.34, wz), cam);
                windowNodes.push(
                    <g key={`pwin-${c}-${wi}`}>
                        <polygon
                            points={wq.pointsStr}
                            fill={celestial.lampGlow > 0.15 ? "#FFF0B8" : "#D4E6EE"}
                            stroke={INK}
                            strokeWidth={1.1 * swBase}
                        />
                        {wc.visible &&
                            renderWindowPassenger(
                                wc.x,
                                wc.y + wc.scale * 0.06,
                                Math.min(10.5, wc.scale * 0.19),
                                moods[wi],
                                false,
                                (c + wi) % 2 === 0,
                                c === 1 && wi === 2,
                                simTime,
                                `pass-${c}-${wi}`,
                            )}
                    </g>,
                );
            }
        }

        // Locomotive-exclusive details: Brass Smokestack, Billowing 3D Steam Puffs, Cowcatcher & Headlight Beam!
        const locoExtras: React.ReactNode[] = [];
        if (isLoco) {
            // Brass-rimmed smokestack on front boiler
            const chimneyCenter = orientedToWorld(bodyCenter, s, 0, hy + 0.38, 1.35);
            const chimneyFaces = projectOrientedBox(
                chimneyCenter,
                { hx: 0.24, hy: 0.38, hz: 0.24 },
                s,
                cam,
                {
                    top: "#C9A25B",
                    front: "#262E2D",
                    back: "#262E2D",
                    left: "#2B3534",
                    right: "#364240",
                },
            );
            for (const f of chimneyFaces) {
                locoExtras.push(
                    <path
                        key={`ch-${f.id}`}
                        d={sketchQuadPath(f.pts2D, `ch-${f.id}`, 0.5)}
                        fill={f.fill}
                        stroke={INK}
                        strokeWidth={1.0 * swBase}
                    />,
                );
            }

            // 6 Animated Billowing 3D Steam Puffs drifting up and backward from the chimney!
            for (let sp = 0; sp < 6; sp++) {
                const age = (simTime * 1.15 + sp / 6) % 1;
                const puffPos = orientedToWorld(
                    chimneyCenter,
                    s,
                    Math.sin(simTime * 2 + sp * 1.7) * 0.32 * age,
                    0.45 + age * 2.95,
                    -age * 4.4,
                );
                const pp = project3D(puffPos, cam);
                if (!pp.visible) continue;
                const pr = Math.max(2.5, pp.scale * (0.24 + age * 0.58));
                const puffOp = Math.sin(age * Math.PI) * 0.72;
                locoExtras.push(
                    <path
                        key={`steam-${sp}`}
                        d={sketchCirclePath(pp.x, pp.y, pr, `stm-${sp}`, 0.09)}
                        fill={isNight ? "#CBD5E1" : "#F8F6F0"}
                        fillOpacity={puffOp}
                        stroke={INK}
                        strokeOpacity={puffOp * 0.38}
                        strokeWidth={0.85 * swBase}
                    />,
                );
            }

            // Front Cowcatcher wedge
            const cowQ = projectQuad(
                [
                    orientedToWorld(bodyCenter, s, -0.78, -hy + 0.15, hz),
                    orientedToWorld(bodyCenter, s, 0.78, -hy + 0.15, hz),
                    orientedToWorld(bodyCenter, s, 0.52, -hy - 0.25, hz + 0.65),
                    orientedToWorld(bodyCenter, s, -0.52, -hy - 0.25, hz + 0.65),
                ],
                cam,
            );
            if (cowQ.visible) {
                locoExtras.push(
                    <polygon key="cowcatcher" points={cowQ.pointsStr} fill="#A84E3E" stroke={INK} strokeWidth={1.15 * swBase} />,
                );
            }

            // Glowing Headlight + Volumetric Night Light Cone ahead on the rails!
            const hlPos = orientedToWorld(bodyCenter, s, 0, 0.22, hz + 0.06);
            const pHl = project3D(hlPos, cam);
            if (pHl.visible && isFaceVisible(hlPos, s.fwd, cam)) {
                const hr = Math.max(2.5, Math.min(8, pHl.scale * 0.2));
                locoExtras.push(
                    <circle
                        key="loco-headlight"
                        cx={pHl.x}
                        cy={pHl.y}
                        r={hr}
                        fill="#FFF6CC"
                        stroke="#C9A25B"
                        strokeWidth={1.3 * swBase}
                    />,
                );
            }
            if (celestial.lampGlow > 0.08) {
                const beamQ = projectQuad(
                    [
                        orientedToWorld(bodyCenter, s, -0.25, 0.15, hz + 0.1),
                        orientedToWorld(bodyCenter, s, 0.25, 0.15, hz + 0.1),
                        orientedToWorld(s.pos, s, 2.2, 0.12, hz + 10.5),
                        orientedToWorld(s.pos, s, -2.2, 0.12, hz + 10.5),
                    ],
                    cam,
                );
                if (beamQ.visible) {
                    locoExtras.push(
                        <polygon
                            key="loco-headlight-cone"
                            points={beamQ.pointsStr}
                            fill="#FDE68A"
                            fillOpacity={celestial.lampGlow * 0.26}
                        />,
                    );
                }
            }
        } else {
            // Passenger car rooftop ventilator cowls
            for (const vz of [-1.1, 1.1]) {
                const vP = project3D(orientedToWorld(bodyCenter, s, 0, hy + 0.14, vz), cam);
                if (!vP.visible) continue;
                const vr = Math.max(1.8, Math.min(6, vP.scale * 0.16));
                locoExtras.push(
                    <ellipse
                        key={`vent-${c}-${vz}`}
                        cx={vP.x}
                        cy={vP.y}
                        rx={vr * 1.4}
                        ry={vr * 0.7}
                        fill="#373B3E"
                        stroke={INK}
                        strokeWidth={0.85 * swBase}
                    />,
                );
            }
        }

        // Accordion flexible coupler connecting this car to the previous visible car!
        let couplerNode: React.ReactNode = null;
        if (c > 0 && !carSamples[c - 1].inTunnel) {
            const prevS = carSamples[c - 1];
            const prevRear = orientedToWorld(prevS.pos, prevS, 0, 1.2, -2.12);
            const currFront = orientedToWorld(s.pos, s, 0, 1.2, 2.12);
            const cQ = projectQuad(
                [
                    { x: prevRear.x - s.right.x * 0.48, y: prevRear.y + 0.65, z: prevRear.z - s.right.z * 0.48 },
                    { x: currFront.x - s.right.x * 0.48, y: currFront.y + 0.65, z: currFront.z - s.right.z * 0.48 },
                    { x: currFront.x - s.right.x * 0.48, y: currFront.y - 0.55, z: currFront.z - s.right.z * 0.48 },
                    { x: prevRear.x - s.right.x * 0.48, y: prevRear.y - 0.55, z: prevRear.z - s.right.z * 0.48 },
                ],
                cam,
            );
            if (cQ.visible) {
                couplerNode = (
                    <polygon points={cQ.pointsStr} fill="#26282A" stroke={INK} strokeWidth={1.0 * swBase} />
                );
            }
        }

        items.push({
            key: `train-car-${c}`,
            depth: pCar.depth,
            node: (
                <g>
                    {shQ.visible && (
                        <polygon points={shQ.pointsStr} fill="#0F172A" fillOpacity={shOpacity} />
                    )}
                    {couplerNode}
                    {bodyFaces.map((f) => (
                        <path
                            key={`bf-${c}-${f.id}`}
                            d={sketchOvershootPath(f.pts2D, `tc-${c}-${f.id}`, 0.75, 1.8)}
                            fill={f.fill}
                            stroke={INK}
                            strokeWidth={1.35 * swBase}
                            strokeLinejoin="round"
                        />
                    ))}
                    {trimNodes}
                    {windowNodes}
                    {wheelNodes}
                    {locoExtras}
                </g>
            ),
        });
    }

    return items;
}
