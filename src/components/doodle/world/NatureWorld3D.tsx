"use client";

import React from "react";
import {
    Camera3D,
    Vec3,
    project3D,
    projectAxisBox,
    projectQuad,
} from "@/lib/doodle/classroom3d";
import {
    sketchLinePath,
    sketchOvershootPath,
    sketchQuadPath,
} from "@/lib/doodle/sketch3d";
import { buildCastShadowQuad, type CelestialState } from "@/lib/doodle/worldSim";

const INK = "#1B1918";

export interface NatureRenderItem {
    key: string;
    depth: number;
    node: React.ReactNode;
}

export function shoreZAtX(x: number): number {
    return 45.5 + Math.sin(x * 0.065) * 3.8 + Math.cos(x * 0.14) * 1.4;
}

export function riverCenterXAtZ(z: number): number {
    return 29.5 + Math.sin(z * 0.08) * 3.8;
}

/**
 * Renders the vast ground-level nature layers (Organic Curved Bay & Sandy Beach, Deep Ocean,
 * Animated Curved Rolling Waves, Winding S-Curve River & Shimmer) in a refined Studio Ghibli palette.
 */
export function buildNatureGroundLayer(
    cam: Camera3D,
    celestial: CelestialState,
    simTime: number,
    camUnderground: boolean,
): React.ReactNode {
    const isNight = celestial.isNight;

    // 1. Organic Curved Bay & Sandy Beach (multi-segment curved shoreline!)
    const xs = [-105, -75, -50, -30, -15, 0, 15, 30, 48, 70, 105];
    const beachPts: Vec3[] = [
        ...xs.map((x) => ({ x, y: -0.02, z: 35.0 + Math.sin(x * 0.04) * 1.6 })),
        ...[...xs].reverse().map((x) => ({ x, y: -0.02, z: shoreZAtX(x) })),
    ];
    const beachQ = projectQuad(beachPts, cam);

    const shallowPts: Vec3[] = [
        ...xs.map((x) => ({ x, y: -0.024, z: shoreZAtX(x) })),
        ...[...xs].reverse().map((x) => ({ x, y: -0.024, z: shoreZAtX(x) + 12.0 })),
    ];
    const shallowQ = projectQuad(shallowPts, cam);

    const oceanQ = projectQuad(
        [
            { x: -105, y: -0.028, z: 54.0 },
            { x: 105, y: -0.028, z: 54.0 },
            { x: 105, y: -0.028, z: 105.0 },
            { x: -105, y: -0.028, z: 105.0 },
        ],
        cam,
    );

    // 2. Genuine Winding S-Curve River (multi-segment curved polygon!)
    const rZs = [-80, -60, -42, -26, -12, 2, 14, 26, 38, 48];
    const riverPts: Vec3[] = [
        ...rZs.map((z) => ({ x: riverCenterXAtZ(z) - 4.2, y: -0.014, z })),
        ...[...rZs].reverse().map((z) => ({ x: riverCenterXAtZ(z) + 4.2, y: -0.014, z })),
    ];
    const riverQ = projectQuad(riverPts, cam);

    // 4. Pine Hill Meadow Pad (East of River, X: 35..85, Z: -45..10)
    const pineHillPadQ = projectQuad(
        [
            { x: 35, y: -0.016, z: -45 },
            { x: 85, y: -0.016, z: -45 },
            { x: 85, y: -0.016, z: 10 },
            { x: 35, y: -0.016, z: 10 },
        ],
        cam,
    );

    // 5. Coastal Highway (Z: 29..34) & East River Road (X: 16..21)
    const coastRoadQ = projectQuad(
        [
            { x: -45, y: -0.011, z: 29.0 },
            { x: 52, y: -0.011, z: 29.0 },
            { x: 52, y: -0.011, z: 34.0 },
            { x: -45, y: -0.011, z: 34.0 },
        ],
        cam,
    );
    const eastRoadQ = projectQuad(
        [
            { x: 16.0, y: -0.011, z: -17.5 },
            { x: 21.0, y: -0.011, z: -17.5 },
            { x: 21.0, y: -0.011, z: 34.0 },
            { x: 16.0, y: -0.011, z: 34.0 },
        ],
        cam,
    );

    // Animated Ocean Wave Crests curving along the bay shoreline!
    const waveNodes: React.ReactNode[] = [];
    if (!camUnderground) {
        for (let w = 0; w < 5; w++) {
            const phase = (simTime * 0.42 + w * 0.2) % 1;
            const offset = (1 - phase) * 10.5;
            const opacity = Math.sin(phase * Math.PI) * 0.72;
            const segs: string[] = [];
            for (let wx = -54; wx <= 64; wx += 10) {
                const wz = shoreZAtX(wx) + offset;
                const ripple = Math.sin(wx * 0.18 + simTime * 1.4 + w) * 0.55;
                const p = project3D({ x: wx, y: 0.02, z: wz + ripple }, cam);
                if (p.visible) {
                    segs.push(`${segs.length === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`);
                }
            }
            if (segs.length >= 2) {
                waveNodes.push(
                    <path
                        key={`wave-${w}`}
                        d={segs.join(" ")}
                        fill="none"
                        stroke="#F0ECE2"
                        strokeWidth={w === 0 ? "2.6" : "1.9"}
                        strokeLinecap="round"
                        opacity={opacity.toFixed(2)}
                    />,
                );
            }
        }
    }

    // Animated River Shimmer Streaks
    const riverShimmers: React.ReactNode[] = [];
    if (!camUnderground) {
        for (let i = 0; i < 6; i++) {
            const rz = -28 + ((simTime * 2.2 + i * 11) % 68);
            const rx = 27.2 + (i % 3) * 2.2;
            const a = project3D({ x: rx, y: 0.01, z: rz }, cam);
            const b = project3D({ x: rx + 0.1, y: 0.01, z: rz + 3.4 }, cam);
            if (a.visible && b.visible) {
                riverShimmers.push(
                    <line
                        key={`rsh-${i}`}
                        x1={a.x}
                        y1={a.y}
                        x2={b.x}
                        y2={b.y}
                        stroke="#D8E8EE"
                        strokeWidth="1.4"
                        strokeOpacity="0.45"
                        strokeLinecap="round"
                    />,
                );
            }
        }
    }

    return (
        <g>
            {pineHillPadQ.visible && (
                <polygon
                    points={pineHillPadQ.pointsStr}
                    fill={isNight ? "#3B4A3E" : "#7F8E73"}
                />
            )}
            {beachQ.visible && (
                <polygon
                    points={beachQ.pointsStr}
                    fill={isNight ? "#6F685B" : "#D9C9AE"}
                    stroke="#B3A084"
                    strokeWidth="1"
                />
            )}
            {shallowQ.visible && (
                <polygon
                    points={shallowQ.pointsStr}
                    fill={isNight ? "#273C4B" : "#678E9B"}
                />
            )}
            {oceanQ.visible && (
                <polygon
                    points={oceanQ.pointsStr}
                    fill={isNight ? "#1A2B38" : "#3E6275"}
                />
            )}
            {riverQ.visible && (
                <polygon
                    points={riverQ.pointsStr}
                    fill={isNight ? "#243947" : "#4E7789"}
                    stroke="#365564"
                    strokeWidth="1.2"
                />
            )}
            {coastRoadQ.visible && (
                <polygon points={coastRoadQ.pointsStr} fill="#464B52" stroke="#31353B" strokeWidth="1" />
            )}
            {eastRoadQ.visible && (
                <polygon points={eastRoadQ.pointsStr} fill="#464B52" stroke="#31353B" strokeWidth="1" />
            )}
            {waveNodes}
            {riverShimmers}
        </g>
    );
}

/**
 * Helper to render a multi-faceted 3D Mountain Peak (2 sunlit/shaded front triangular faces + snow cap).
 */
function buildMountainPeak3D(
    id: string,
    cx: number,
    cz: number,
    baseR: number,
    height: number,
    cam: Camera3D,
    isNight: boolean,
): NatureRenderItem | null {
    const apex: Vec3 = { x: cx, y: height, z: cz };
    const pApex = project3D(apex, cam);
    if (!pApex.visible) return null;

    const bl: Vec3 = { x: cx - baseR, y: 0, z: cz + baseR * 0.45 };
    const bm: Vec3 = { x: cx + baseR * 0.08, y: 0, z: cz + baseR * 0.85 };
    const br: Vec3 = { x: cx + baseR, y: 0, z: cz + baseR * 0.35 };

    const qLeft = projectQuad([apex, bl, bm], cam);
    const qRight = projectQuad([apex, bm, br], cam);
    if (!qLeft.visible && !qRight.visible) return null;

    // Subtle snow/mist ridge near top 28%
    const snowL: Vec3 = {
        x: cx - baseR * 0.28,
        y: height * 0.72,
        z: cz + baseR * 0.13,
    };
    const snowM: Vec3 = {
        x: cx + baseR * 0.02,
        y: height * 0.7,
        z: cz + baseR * 0.24,
    };
    const snowR: Vec3 = {
        x: cx + baseR * 0.28,
        y: height * 0.72,
        z: cz + baseR * 0.1,
    };
    const qSnow = projectQuad([apex, snowL, snowM, snowR], cam);

    return {
        key: id,
        depth: pApex.depth + 6,
        node: (
            <g>
                {qLeft.visible && (
                    <path
                        d={sketchQuadPath(qLeft.pts2D, `${id}-l`, 1.8)}
                        fill={isNight ? "#2B3746" : "#6D7A7E"}
                        stroke={INK}
                        strokeWidth="1.3"
                        strokeLinejoin="round"
                    />
                )}
                {qRight.visible && (
                    <path
                        d={sketchQuadPath(qRight.pts2D, `${id}-r`, 1.8)}
                        fill={isNight ? "#3A4859" : "#979E97"}
                        stroke={INK}
                        strokeWidth="1.3"
                        strokeLinejoin="round"
                    />
                )}
                {qSnow.visible && (
                    <path
                        d={sketchQuadPath(qSnow.pts2D, `${id}-sn`, 1.1)}
                        fill={isNight ? "#8D9DB0" : "#EAE6DC"}
                        fillOpacity="0.88"
                        stroke={INK}
                        strokeWidth="1.0"
                    />
                )}
            </g>
        ),
    };
}

/**
 * True 3D Tiered Conifer Pine Tree (trunk + 3 stacked 3D pyramidal pine tiers + Sun shadow!).
 */
function buildPineTree3D(
    id: string,
    x: number,
    z: number,
    h: number,
    cam: Camera3D,
    celestial: CelestialState,
    simTime: number,
): NatureRenderItem | null {
    const pBase = project3D({ x, y: 0, z }, cam);
    const pTop = project3D({ x, y: h, z }, cam);
    if (!pBase.visible || !pTop.visible) return null;

    const sway = Math.sin(simTime * 1.5 + x * 0.3) * 0.1;
    const shQ = projectQuad(
        buildCastShadowQuad(x - 0.9, x + 0.9, h * 0.75, z - 0.9, z + 0.9, celestial.shadowSkew, 0.015),
        cam,
    );

    const tiers = [
        { yBot: h * 0.22, yTop: h * 0.62, r: 1.55, fill: "#3B5547" },
        { yBot: h * 0.48, yTop: h * 0.84, r: 1.22, fill: "#486655" },
        { yBot: h * 0.72, yTop: h * 1.04, r: 0.85, fill: "#5B7A66" },
    ];

    const trunkTop = project3D({ x, y: h * 0.28, z }, cam);

    return {
        key: id,
        depth: (pBase.depth + pTop.depth) * 0.5,
        node: (
            <g>
                {shQ.visible && (
                    <polygon points={shQ.pointsStr} fill="#182019" opacity={celestial.shadowSkew.opacity * 0.75} />
                )}
                {trunkTop.visible && (
                    <path
                        d={sketchLinePath(pBase.x, pBase.y, trunkTop.x, trunkTop.y, `${id}-tr`, 0.8)}
                        stroke="#574130"
                        strokeWidth={Math.max(2.2, pBase.scale * 0.18)}
                        strokeLinecap="round"
                    />
                )}
                {tiers.map((tier, idx) => {
                    const apex = project3D({ x: x + sway * (idx + 1) * 0.4, y: tier.yTop, z: z + sway }, cam);
                    const pL = project3D({ x: x - tier.r, y: tier.yBot, z: z + tier.r * 0.35 }, cam);
                    const pR = project3D({ x: x + tier.r, y: tier.yBot, z: z - tier.r * 0.35 }, cam);
                    const pF = project3D({ x: x + tier.r * 0.2, y: tier.yBot, z: z + tier.r * 0.75 }, cam);
                    if (!apex.visible || !pL.visible || !pR.visible || !pF.visible) return null;
                    return (
                        <path
                            key={idx}
                            d={sketchQuadPath(
                                [
                                    { x: apex.x, y: apex.y },
                                    { x: pL.x, y: pL.y },
                                    { x: pF.x, y: pF.y },
                                    { x: pR.x, y: pR.y },
                                ],
                                `${id}-t-${idx}`,
                                1.1,
                            )}
                            fill={tier.fill}
                            stroke={INK}
                            strokeWidth="1.25"
                            strokeLinejoin="round"
                        />
                    );
                })}
            </g>
        ),
    };
}

/**
 * Builds all 3D Nature & Coastal Landmarks:
 * - 5 Northern Mountain Peaks
 * - 12 Tiered 3D Pine Trees + Hillside Cabin on Pine Hill
 * - Arched Stone River Bridge + Bobbing Wooden River Boat
 * - Wooden Seaside Pier, Drifting Sailboat & Red-White Striped Coastal Lighthouse with Rotating Night Beam!
 */
export function buildNatureLandmarks3D(
    cam: Camera3D,
    celestial: CelestialState,
    simTime: number,
    strokeScale = 1,
): NatureRenderItem[] {
    const items: NatureRenderItem[] = [];

    // 1. NORTHERN MOUNTAIN RANGE (Z: -86..-56)
    const peaks = [
        { id: "mt-1", x: -48, z: -72, r: 28, h: 34 },
        { id: "mt-2", x: -12, z: -80, r: 34, h: 42 },
        { id: "mt-3", x: 24, z: -76, r: 30, h: 37 },
        { id: "mt-4", x: 58, z: -68, r: 28, h: 32 },
    ];
    for (const pk of peaks) {
        const m = buildMountainPeak3D(pk.id, pk.x, pk.z, pk.r, pk.h, cam, celestial.isNight);
        if (m) items.push(m);
    }

    // 2. PINE HILLS & CONIFER FOREST (East of River, X: 37..62, Z: -34..+4)
    const pines = [
        { id: "pine-1", x: 38, z: -30, h: 6.2 },
        { id: "pine-2", x: 43, z: -26, h: 7.4 },
        { id: "pine-3", x: 49, z: -31, h: 6.8 },
        { id: "pine-4", x: 55, z: -24, h: 7.8 },
        { id: "pine-5", x: 40, z: -18, h: 6.5 },
        { id: "pine-6", x: 47, z: -16, h: 7.2 },
        { id: "pine-7", x: 54, z: -14, h: 6.9 },
        { id: "pine-8", x: 39, z: -8, h: 5.8 },
        { id: "pine-9", x: 46, z: -5, h: 6.6 },
        { id: "pine-10", x: 52, z: -2, h: 6.0 },
        { id: "pine-11", x: 42, z: 3, h: 5.5 },
        { id: "pine-12", x: 56, z: 2, h: 6.4 },
    ];
    for (const pn of pines) {
        const pt = buildPineTree3D(pn.id, pn.x, pn.z, pn.h, cam, celestial, simTime);
        if (pt) items.push(pt);
    }

    // 3. ARCHED STONE RIVER BRIDGE (Spanning River X: 23.5..35.5 at Z: 10.4..16.6!)
    const bridgeC = project3D({ x: 29.5, y: 1.1, z: 13.5 }, cam);
    if (bridgeC.visible) {
        const deckFaces = projectAxisBox(23.5, 35.5, 0.55, 1.05, 10.4, 16.6, cam, {
            top: "#555A61",
            bottom: "#464B52",
            front: "#B8AEA0",
            back: "#A69B8D",
            left: "#AEA496",
            right: "#AEA496",
        });
        const pierL = projectAxisBox(25.2, 26.8, -0.2, 0.55, 10.6, 16.4, cam, {
            top: "#9E9486",
            front: "#ACA294",
            back: "#968C7E",
            left: "#9E9486",
            right: "#B5ABA0",
        });
        const pierR = projectAxisBox(32.2, 33.8, -0.2, 0.55, 10.6, 16.4, cam, {
            top: "#9E9486",
            front: "#ACA294",
            back: "#968C7E",
            left: "#9E9486",
            right: "#B5ABA0",
        });
        const railF1 = project3D({ x: 23.5, y: 1.95, z: 16.5 }, cam);
        const railF2 = project3D({ x: 35.5, y: 1.95, z: 16.5 }, cam);
        const railB1 = project3D({ x: 23.5, y: 1.95, z: 10.5 }, cam);
        const railB2 = project3D({ x: 35.5, y: 1.95, z: 10.5 }, cam);

        items.push({
            key: "river-bridge-3d",
            depth: bridgeC.depth,
            node: (
                <g>
                    {[...pierL, ...pierR, ...deckFaces].map((f, i) => (
                        <g key={i}>
                            <path d={sketchQuadPath(f.pts2D, `rbr-${i}`, 1.1)} fill={f.fill} />
                            <path
                                d={sketchOvershootPath(f.pts2D, `rbr-o-${i}`, 2.2, 1.1)}
                                fill="none"
                                stroke={INK}
                                strokeWidth={(1.35 * strokeScale).toFixed(2)}
                                strokeLinecap="round"
                            />
                        </g>
                    ))}
                    {railF1.visible && railF2.visible && (
                        <path
                            d={sketchLinePath(railF1.x, railF1.y, railF2.x, railF2.y, "rbr-rf", 1.1)}
                            stroke={INK}
                            strokeWidth={(2.0 * strokeScale).toFixed(2)}
                            fill="none"
                        />
                    )}
                    {railB1.visible && railB2.visible && (
                        <path
                            d={sketchLinePath(railB1.x, railB1.y, railB2.x, railB2.y, "rbr-rb", 1.1)}
                            stroke={INK}
                            strokeWidth={(2.0 * strokeScale).toFixed(2)}
                            fill="none"
                        />
                    )}
                </g>
            ),
        });
    }

    // 4. BOBBING WOODEN BOAT ON THE RIVER (X = 29.5, Z = -2.5)
    const boatZ = -3.0 + Math.sin(simTime * 0.55) * 3.5;
    const boatBob = Math.sin(simTime * 2.4) * 0.08;
    const pBoat = project3D({ x: 29.5, y: 0.35 + boatBob, z: boatZ }, cam);
    if (pBoat.visible) {
        const hull = projectAxisBox(28.7, 30.3, 0.05 + boatBob, 0.52 + boatBob, boatZ - 1.6, boatZ + 1.6, cam, {
            top: "#A87E5B",
            front: "#8B6444",
            back: "#7A5639",
            left: "#966E4C",
            right: "#825D3F",
        });
        items.push({
            key: "river-boat",
            depth: pBoat.depth,
            node: (
                <g>
                    {hull.map((f) => (
                        <path
                            key={f.id}
                            d={sketchQuadPath(f.pts2D, `boat-${f.id}`, 0.8)}
                            fill={f.fill}
                            stroke={INK}
                            strokeWidth="1.2"
                        />
                    ))}
                </g>
            ),
        });
    }

    // 5. WOODEN SEASIDE PIER / DOCK (X: -2.2..+2.2, Z: 43.5..57.5)
    const pierC = project3D({ x: 0, y: 0.5, z: 50.5 }, cam);
    if (pierC.visible) {
        const pierDeck = projectAxisBox(-2.2, 2.2, 0.45, 0.72, 43.5, 57.5, cam, {
            top: "#A98967",
            bottom: "#735A40",
            front: "#8E7051",
            back: "#8E7051",
            left: "#826648",
            right: "#997A5A",
        });
        items.push({
            key: "seaside-pier",
            depth: pierC.depth,
            node: (
                <g>
                    {pierDeck.map((f) => (
                        <g key={f.id}>
                            <path d={sketchQuadPath(f.pts2D, `pier-${f.id}`, 1.0)} fill={f.fill} />
                            <path
                                d={sketchOvershootPath(f.pts2D, `pier-o-${f.id}`, 2.0, 1.0)}
                                fill="none"
                                stroke={INK}
                                strokeWidth="1.3"
                            />
                        </g>
                    ))}
                </g>
            ),
        });
    }

    // 6. RED-AND-WHITE STRIPED 3D COASTAL LIGHTHOUSE (X = 44, Z = 43) + ROTATING NIGHT BEAM!
    const lhX = 44;
    const lhZ = 43;
    const pLh = project3D({ x: lhX, y: 6.5, z: lhZ }, cam);
    if (pLh.visible) {
        const lhSh = projectQuad(
            buildCastShadowQuad(lhX - 1.8, lhX + 1.8, 13.5, lhZ - 1.8, lhZ + 1.8, celestial.shadowSkew, 0.02),
            cam,
        );
        const tier1 = projectAxisBox(lhX - 1.7, lhX + 1.7, 0, 4.4, lhZ - 1.7, lhZ + 1.7, cam, {
            top: "#EAE5DC",
            front: "#EAE5DC",
            back: "#D1CAC0",
            left: "#DBD5CB",
            right: "#F0ECE4",
        });
        const tier2 = projectAxisBox(lhX - 1.4, lhX + 1.4, 4.4, 8.6, lhZ - 1.4, lhZ + 1.4, cam, {
            top: "#B24E42",
            front: "#A8493E",
            back: "#8F3C32",
            left: "#994137",
            right: "#BC564A",
        });
        const tier3 = projectAxisBox(lhX - 1.15, lhX + 1.15, 8.6, 12.2, lhZ - 1.15, lhZ + 1.15, cam, {
            top: "#EAE5DC",
            front: "#EAE5DC",
            back: "#D1CAC0",
            left: "#DBD5CB",
            right: "#F0ECE4",
        });
        const lampRoom = projectAxisBox(lhX - 1.0, lhX + 1.0, 12.2, 13.9, lhZ - 1.0, lhZ + 1.0, cam, {
            top: "#8F3C32",
            front: "#FCE9A8",
            back: "#F5D985",
            left: "#FCE9A8",
            right: "#FFF3C4",
        });

        // Rotating Lighthouse Beacon Beam at dusk/night!
        const beamAngle = simTime * 0.85;
        const pLantern = project3D({ x: lhX, y: 13.1, z: lhZ }, cam);
        const pBeam1 = project3D(
            { x: lhX + Math.cos(beamAngle - 0.14) * 32, y: 11.5, z: lhZ + Math.sin(beamAngle - 0.14) * 32 },
            cam,
        );
        const pBeam2 = project3D(
            { x: lhX + Math.cos(beamAngle + 0.14) * 32, y: 11.5, z: lhZ + Math.sin(beamAngle + 0.14) * 32 },
            cam,
        );

        items.push({
            key: "coastal-lighthouse",
            depth: pLh.depth,
            node: (
                <g>
                    {lhSh.visible && (
                        <polygon points={lhSh.pointsStr} fill="#181C22" opacity={celestial.shadowSkew.opacity * 0.72} />
                    )}
                    {celestial.lampGlow > 0.1 && pLantern.visible && pBeam1.visible && pBeam2.visible && (
                        <polygon
                            points={`${pLantern.x.toFixed(1)},${pLantern.y.toFixed(1)} ${pBeam1.x.toFixed(1)},${pBeam1.y.toFixed(1)} ${pBeam2.x.toFixed(1)},${pBeam2.y.toFixed(1)}`}
                            fill="#FFF3B0"
                            opacity={(celestial.lampGlow * 0.34).toFixed(2)}
                        />
                    )}
                    {[...tier1, ...tier2, ...tier3, ...lampRoom].map((f, idx) => (
                        <g key={idx}>
                            <path d={sketchQuadPath(f.pts2D, `lh-${idx}`, 1.1)} fill={f.fill} />
                            <path
                                d={sketchOvershootPath(f.pts2D, `lh-o-${idx}`, 2.3, 1.1)}
                                fill="none"
                                stroke={INK}
                                strokeWidth={(1.35 * strokeScale).toFixed(2)}
                            />
                        </g>
                    ))}
                </g>
            ),
        });
    }

    // 7. DRIFTING 3D SAILBOAT ON THE SOUTHERN OCEAN
    const sbX = -26 + ((simTime * 1.1) % 72);
    const sbZ = 66 + Math.sin(simTime * 0.5) * 1.4;
    const pSb = project3D({ x: sbX, y: 2.2, z: sbZ }, cam);
    if (pSb.visible) {
        const hullQ = projectQuad(
            [
                { x: sbX - 2.4, y: 0.6, z: sbZ },
                { x: sbX + 2.4, y: 0.6, z: sbZ },
                { x: sbX + 1.6, y: 0.05, z: sbZ },
                { x: sbX - 1.6, y: 0.05, z: sbZ },
            ],
            cam,
        );
        const sailQ = projectQuad(
            [
                { x: sbX, y: 5.4, z: sbZ },
                { x: sbX + 2.1, y: 1.0, z: sbZ },
                { x: sbX - 0.1, y: 1.0, z: sbZ },
            ],
            cam,
        );
        items.push({
            key: "ocean-sailboat",
            depth: pSb.depth,
            node: (
                <g>
                    {hullQ.visible && (
                        <path d={sketchQuadPath(hullQ.pts2D, "sb-hull", 0.9)} fill="#7A563C" stroke={INK} strokeWidth="1.3" />
                    )}
                    {sailQ.visible && (
                        <path d={sketchQuadPath(sailQ.pts2D, "sb-sail", 1.1)} fill="#F2EDE4" stroke={INK} strokeWidth="1.3" />
                    )}
                </g>
            ),
        });
    }

    return items;
}

/**
 * Renders the 20+ distinct crafted 3D world entities:
 * Windmill, Ferris Wheel, Hot Air Balloon, Clock Tower, Café + Umbrellas,
 * Beach Umbrellas + Chairs, Flickering Campfire, Park Gazebo, Plaza Fountain,
 * Hillside Cabin + Smoke, Wooden Fence, Bus Stop, Coastal Rocks, Fishing Boat, Traffic Lights.
 */
export function buildCraftedWorldEntities3D(
    cam: Camera3D,
    celestial: CelestialState,
    simTime: number,
    strokeScale = 1,
): NatureRenderItem[] {
    const items: NatureRenderItem[] = [];
    const sw = (1.3 * strokeScale).toFixed(2);

    const addBox = (
        key: string,
        x0: number,
        x1: number,
        y0: number,
        y1: number,
        z0: number,
        z1: number,
        colors: { top: string; front: string; back: string; left: string; right: string },
        shadow = true,
    ) => {
        const pC = project3D({ x: (x0 + x1) * 0.5, y: (y0 + y1) * 0.5, z: (z0 + z1) * 0.5 }, cam);
        if (!pC.visible) return;
        const faces = projectAxisBox(x0, x1, y0, y1, z0, z1, cam, colors);
        const shQ = shadow
            ? projectQuad(buildCastShadowQuad(x0, x1, y1 - y0, z0, z1, celestial.shadowSkew, 0.016), cam)
            : null;
        items.push({
            key,
            depth: pC.depth,
            node: (
                <g>
                    {shQ && shQ.visible && (
                        <polygon points={shQ.pointsStr} fill="#181C22" opacity={celestial.shadowSkew.opacity * 0.7} />
                    )}
                    {faces.map((f) => (
                        <g key={f.id}>
                            <path d={sketchQuadPath(f.pts2D, `${key}-${f.id}`, 1.0)} fill={f.fill} />
                            <path d={sketchOvershootPath(f.pts2D, `${key}-o-${f.id}`, 2.1, 1.0)} fill="none" stroke={INK} strokeWidth={sw} />
                        </g>
                    ))}
                </g>
            ),
        });
    };

    // 1. ROTATING 3D WINDMILL ON PINE HILL (X = 52, Z = -20)
    const wmX = 52;
    const wmZ = -20;
    const pWm = project3D({ x: wmX, y: 5, z: wmZ }, cam);
    if (pWm.visible) {
        const tower = projectAxisBox(wmX - 1.6, wmX + 1.6, 0, 8.2, wmZ - 1.6, wmZ + 1.6, cam, {
            top: "#9E4D3E",
            front: "#E5DDD0",
            back: "#C9C0B3",
            left: "#D4CCC0",
            right: "#EFE8DC",
        });
        const hub = project3D({ x: wmX, y: 7.2, z: wmZ + 1.75 }, cam);
        const bladeNodes: React.ReactNode[] = [];
        if (hub.visible) {
            for (let b = 0; b < 4; b++) {
                const ang = simTime * 0.9 + (b * Math.PI) / 2;
                const tip = project3D(
                    { x: wmX + Math.cos(ang) * 4.2, y: 7.2 + Math.sin(ang) * 4.2, z: wmZ + 1.85 },
                    cam,
                );
                if (tip.visible) {
                    bladeNodes.push(
                        <path
                            key={b}
                            d={sketchLinePath(hub.x, hub.y, tip.x, tip.y, `wmb-${b}`, 1.0)}
                            stroke="#6E5038"
                            strokeWidth="3.2"
                            strokeLinecap="round"
                        />,
                    );
                }
            }
        }
        items.push({
            key: "ent-windmill",
            depth: pWm.depth,
            node: (
                <g>
                    {tower.map((f) => (
                        <path key={f.id} d={sketchQuadPath(f.pts2D, `wm-${f.id}`, 1.1)} fill={f.fill} stroke={INK} strokeWidth={sw} />
                    ))}
                    {bladeNodes}
                </g>
            ),
        });
    }

    // 2. ROTATING 3D FERRIS WHEEL IN COASTAL PARK (X = -22, Z = 26)
    const fwX = -22;
    const fwZ = 26;
    const pFw = project3D({ x: fwX, y: 7.5, z: fwZ }, cam);
    if (pFw.visible) {
        const hub = project3D({ x: fwX, y: 8.2, z: fwZ }, cam);
        const legL = project3D({ x: fwX - 3.2, y: 0, z: fwZ }, cam);
        const legR = project3D({ x: fwX + 3.2, y: 0, z: fwZ }, cam);
        const spokeNodes: React.ReactNode[] = [];
        const rimPts: string[] = [];
        if (hub.visible) {
            for (let i = 0; i < 8; i++) {
                const ang = simTime * 0.35 + (i * Math.PI) / 4;
                const px = fwX + Math.cos(ang) * 5.6;
                const py = 8.2 + Math.sin(ang) * 5.6;
                const pRim = project3D({ x: px, y: py, z: fwZ }, cam);
                if (pRim.visible) {
                    rimPts.push(`${rimPts.length === 0 ? "M" : "L"} ${pRim.x.toFixed(1)} ${pRim.y.toFixed(1)}`);
                    spokeNodes.push(
                        <g key={i}>
                            <line x1={hub.x} y1={hub.y} x2={pRim.x} y2={pRim.y} stroke={INK} strokeWidth="1.2" opacity="0.65" />
                            <rect x={pRim.x - 4} y={pRim.y} width="8" height="7" rx="1.5" fill={i % 2 === 0 ? "#A65D4E" : "#5F7E8A"} stroke={INK} strokeWidth="1" />
                        </g>,
                    );
                }
            }
        }
        items.push({
            key: "ent-ferris",
            depth: pFw.depth,
            node: (
                <g>
                    {hub.visible && legL.visible && <line x1={hub.x} y1={hub.y} x2={legL.x} y2={legL.y} stroke={INK} strokeWidth="2.4" />}
                    {hub.visible && legR.visible && <line x1={hub.x} y1={hub.y} x2={legR.x} y2={legR.y} stroke={INK} strokeWidth="2.4" />}
                    {rimPts.length >= 3 && <path d={`${rimPts.join(" ")} Z`} fill="none" stroke={INK} strokeWidth="2.0" />}
                    {spokeNodes}
                </g>
            ),
        });
    }

    // 3. DRIFTING 3D HOT AIR BALLOON IN THE SKY
    const hbX = -32 + Math.sin(simTime * 0.14) * 28;
    const hbY = 23 + Math.sin(simTime * 0.4) * 1.8;
    const hbZ = -22 + Math.cos(simTime * 0.11) * 18;
    const pHb = project3D({ x: hbX, y: hbY, z: hbZ }, cam);
    if (pHb.visible) {
        const r = Math.max(8, pHb.scale * 2.4);
        const basket = project3D({ x: hbX, y: hbY - 3.6, z: hbZ }, cam);
        items.push({
            key: "ent-balloon",
            depth: pHb.depth + 8,
            node: (
                <g>
                    {basket.visible && (
                        <>
                            <line x1={pHb.x - r * 0.4} y1={pHb.y + r * 0.7} x2={basket.x} y2={basket.y} stroke={INK} strokeWidth="1" />
                            <line x1={pHb.x + r * 0.4} y1={pHb.y + r * 0.7} x2={basket.x} y2={basket.y} stroke={INK} strokeWidth="1" />
                            <rect x={basket.x - 4} y={basket.y} width="8" height="6" fill="#8B6B4F" stroke={INK} strokeWidth="1" />
                        </>
                    )}
                    <circle cx={pHb.x} cy={pHb.y} r={r} fill="#C9735B" stroke={INK} strokeWidth="1.5" />
                    <ellipse cx={pHb.x} cy={pHb.y} rx={r * 0.48} ry={r} fill="#E5C898" stroke={INK} strokeWidth="1.1" />
                </g>
            ),
        });
    }

    // 4. TOWN CLOCK TOWER (X = -8, Z = -8)
    addBox("ent-clock-tower", -9.6, -6.4, 0, 14.0, -9.6, -6.4, {
        top: "#7A4E42",
        front: "#CFC6B8",
        back: "#B5ACA0",
        left: "#BEB5A8",
        right: "#DBD2C4",
    });

    // 5. HILLSIDE WOODEN CABIN + CHIMNEY SMOKE (X = 43, Z = -12)
    addBox("ent-cabin", 41, 46.5, 0, 3.6, -14, -9.5, {
        top: "#7A4D3E",
        front: "#A68464",
        back: "#8C6D50",
        left: "#967657",
        right: "#B39170",
    });

    // 6. WOODEN FENCE BY CABIN (X: 39..47, Z: -8)
    const f1 = project3D({ x: 39, y: 0.9, z: -8 }, cam);
    const f2 = project3D({ x: 47, y: 0.9, z: -8 }, cam);
    if (f1.visible && f2.visible) {
        items.push({
            key: "ent-fence",
            depth: (f1.depth + f2.depth) * 0.5,
            node: <path d={sketchLinePath(f1.x, f1.y, f2.x, f2.y, "fence", 1.2)} stroke="#7D5E44" strokeWidth="2.4" />,
        });
    }

    // 7. COFFEE SHOP / BAKERY KIOSK (X = 7.5, Z = 19)
    addBox("ent-cafe", 6.5, 11.0, 0, 3.2, 18.0, 21.5, {
        top: "#8F4E42",
        front: "#E8DEC9",
        back: "#CFC5B2",
        left: "#D8CEBB",
        right: "#EFE6D4",
    });

    // 8. PARK WOODEN GAZEBO (X = 11.5, Z = 4.5)
    addBox("ent-gazebo", 10.2, 13.0, 0, 2.8, 3.2, 6.0, {
        top: "#6B4F3B",
        front: "#C4B49E",
        back: "#ACA08D",
        left: "#B5A894",
        right: "#CFC0AA",
    });

    // 9. PLAZA WATER FOUNTAIN WITH ANIMATED ARCS (X = -10, Z = 22)
    addBox("ent-fountain", -11.5, -8.5, 0, 0.85, 20.5, 23.5, {
        top: "#678E9B",
        front: "#BEB7AC",
        back: "#A8A196",
        left: "#B3ACA1",
        right: "#C7C0B5",
    });

    // 10. BEACH UMBRELLAS & LOUNGE CHAIRS (Z = 39)
    for (const [idx, ux] of [-10, -2, 6, 14].entries()) {
        const pTop = project3D({ x: ux, y: 2.3, z: 39.2 }, cam);
        const pBase = project3D({ x: ux, y: 0, z: 39.2 }, cam);
        if (pTop.visible && pBase.visible) {
            const ur = Math.max(7, pTop.scale * 1.15);
            items.push({
                key: `ent-umb-${idx}`,
                depth: pBase.depth,
                node: (
                    <g>
                        <line x1={pBase.x} y1={pBase.y} x2={pTop.x} y2={pTop.y} stroke={INK} strokeWidth="1.6" />
                        <path
                            d={`M ${(pTop.x - ur).toFixed(1)} ${(pTop.y + ur * 0.25).toFixed(1)} Q ${pTop.x.toFixed(1)} ${(pTop.y - ur * 0.8).toFixed(1)} ${(pTop.x + ur).toFixed(1)} ${(pTop.y + ur * 0.25).toFixed(1)} Z`}
                            fill={idx % 2 === 0 ? "#B85D4E" : "#5B7D8C"}
                            stroke={INK}
                            strokeWidth="1.2"
                        />
                    </g>
                ),
            });
        }
    }

    // 11. FLICKERING BEACH CAMPFIRE (X = 20, Z = 40)
    const cfP = project3D({ x: 20, y: 0.4, z: 40 }, cam);
    if (cfP.visible) {
        const fl = Math.sin(simTime * 14) * 3;
        const r = Math.max(4, cfP.scale * 0.42);
        items.push({
            key: "ent-campfire",
            depth: cfP.depth,
            node: (
                <g>
                    <ellipse cx={cfP.x} cy={cfP.y + r * 0.4} rx={r * 1.2} ry={r * 0.4} fill="#5C4432" stroke={INK} strokeWidth="1" />
                    <path
                        d={`M ${(cfP.x - r * 0.7).toFixed(1)} ${(cfP.y + r * 0.3).toFixed(1)} Q ${(cfP.x + fl).toFixed(1)} ${(cfP.y - r * 1.9).toFixed(1)} ${(cfP.x + r * 0.7).toFixed(1)} ${(cfP.y + r * 0.3).toFixed(1)} Z`}
                        fill="#E87A3E"
                        stroke="#9E3A1E"
                        strokeWidth="1.1"
                    />
                </g>
            ),
        });
    }

    // 12. BUS STOP SHELTER ON SOUTH BOULEVARD (X = -4, Z = 17.6)
    addBox("ent-bus-stop", -5.6, -2.4, 0, 2.5, 17.1, 18.2, {
        top: "#4E616E",
        front: "#9FB4C2",
        back: "#7B8E9B",
        left: "#889CA8",
        right: "#889CA8",
    });

    // 13. COASTAL BOULDERS & ROCKS (X = 36, Z = 43)
    addBox("ent-rock-1", 35.0, 37.6, 0, 1.5, 42.2, 44.4, {
        top: "#8E8A82",
        front: "#7A766E",
        back: "#68645D",
        left: "#706C65",
        right: "#858179",
    });

    // 14. CYCLING 3D TRAFFIC LIGHT AT MAIN INTERSECTION (X = -10.5, Z = 10.5)
    const tlP = project3D({ x: -10.5, y: 3.4, z: 10.5 }, cam);
    const tlB = project3D({ x: -10.5, y: 0, z: 10.5 }, cam);
    if (tlP.visible && tlB.visible) {
        const phase = Math.floor(simTime * 0.35) % 3;
        const lightColor = phase === 0 ? "#4CAF50" : phase === 1 ? "#F59E0B" : "#EF4444";
        items.push({
            key: "ent-traffic-light",
            depth: tlB.depth,
            node: (
                <g>
                    <line x1={tlB.x} y1={tlB.y} x2={tlP.x} y2={tlP.y} stroke="#334155" strokeWidth="2.4" />
                    <rect x={tlP.x - 4} y={tlP.y - 10} width="8" height="16" rx="2" fill="#1E293B" stroke={INK} strokeWidth="1" />
                    <circle cx={tlP.x} cy={tlP.y - 2} r="2.6" fill={lightColor} />
                </g>
            ),
        });
    }

    return items;
}
