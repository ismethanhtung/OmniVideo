"use client";

import React from "react";
import { Camera3D, project3D } from "@/lib/doodle/classroom3d";
import { sketchCirclePath } from "@/lib/doodle/sketch3d";
import {
    WORLD_BIRDS,
    solveBirdAtTime,
    type CelestialState,
} from "@/lib/doodle/worldSim";

const INK = "#1B1918";

/**
 * Renders the 3D Sun / Moon Orb in the sky, twinkling night stars, and 6 flapping 3D Birds!
 */
export const SkyCelestialAndBirds: React.FC<{
    cam: Camera3D;
    celestial: CelestialState;
    simTime: number;
    camUnderground: boolean;
}> = ({ cam, celestial, simTime, camUnderground }) => {
    if (camUnderground) return null;

    const pOrb = project3D(celestial.orbPos, cam);
    const orbR = pOrb.visible ? Math.max(18, Math.min(54, pOrb.scale * 4.2)) : 0;

    return (
        <g>
            {/* Twinkling Night Stars when dark */}
            {celestial.isNight && (
                <g fill="#FFFBEB">
                    {[
                        [90, 48, 1.8],
                        [180, 92, 1.4],
                        [275, 42, 2.1],
                        [390, 74, 1.5],
                        [510, 38, 1.9],
                        [640, 82, 1.6],
                        [760, 44, 2.0],
                        [860, 95, 1.5],
                        [140, 150, 1.3],
                        [710, 140, 1.4],
                    ].map(([sx, sy, sr], idx) => (
                        <circle
                            key={idx}
                            cx={sx}
                            cy={sy}
                            r={sr}
                            opacity={(0.45 + Math.sin(simTime * 2.4 + idx * 1.7) * 0.45).toFixed(2)}
                        />
                    ))}
                </g>
            )}

            {/* Real 3D Sun or Moon Orb */}
            {pOrb.visible && (
                <g>
                    <circle cx={pOrb.x} cy={pOrb.y} r={orbR * 2.1} fill={celestial.orbGlow} opacity="0.22" />
                    <circle cx={pOrb.x} cy={pOrb.y} r={orbR * 1.35} fill={celestial.orbGlow} opacity="0.34" />
                    <path
                        d={sketchCirclePath(pOrb.x, pOrb.y, orbR, "celestial-orb", 0.035)}
                        fill={celestial.orbColor}
                        stroke={celestial.isNight ? "#CBD5E1" : "#E59A3D"}
                        strokeWidth="1.6"
                    />
                </g>
            )}

            {/* 6 Flapping 3D Birds soaring across the sky */}
            {WORLD_BIRDS.map((b) => {
                const { pos, wingFlap } = solveBirdAtTime(b, simTime);
                const pb = project3D(pos, cam);
                if (!pb.visible) return null;
                const span = Math.max(4, Math.min(16, pb.scale * 0.45));
                const wy = wingFlap * span * 0.55;
                return (
                    <path
                        key={b.id}
                        d={`M ${(pb.x - span).toFixed(1)} ${(pb.y - wy).toFixed(1)} Q ${(pb.x - span * 0.4).toFixed(1)} ${(pb.y - span * 0.35).toFixed(1)} ${pb.x.toFixed(1)} ${pb.y.toFixed(1)} Q ${(pb.x + span * 0.4).toFixed(1)} ${(pb.y - span * 0.35).toFixed(1)} ${(pb.x + span).toFixed(1)} ${(pb.y - wy).toFixed(1)}`}
                        fill="none"
                        stroke={celestial.isNight ? "#CBD5E1" : INK}
                        strokeWidth="1.7"
                        strokeLinecap="round"
                    />
                );
            })}
        </g>
    );
};

/**
 * Cinematic 3-Layer Parallax Rain Overlay (Far Mist + Mid Crisp + Near Foreground Streaks)
 * with soft atmospheric haze and real 3D-projected ground splash ripples on y = 0.02.
 */
export const RainWeatherOverlay: React.FC<{
    isRaining: boolean;
    simTime: number;
    cam: Camera3D;
}> = ({ isRaining, simTime, cam }) => {
    if (!isRaining) return null;

    const hash = (n: number) => {
        const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
        return x - Math.floor(x);
    };

    const renderLayer = (
        count: number,
        seedOffset: number,
        speedY: number,
        speedX: number,
        len: number,
        strokeWidth: number,
        opacity: number,
        color: string,
    ) => (
        <g stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" opacity={opacity}>
            {Array.from({ length: count }).map((_, i) => {
                const h1 = hash(i + seedOffset);
                const h2 = hash(i * 3 + seedOffset + 19);
                const rx = ((h1 * 1080 + simTime * speedX) % 1080 + 1080) % 1080 - 60;
                const ry = ((h2 * 640 + simTime * speedY) % 640 + 640) % 640 - 50;
                return (
                    <line
                        key={i}
                        x1={rx.toFixed(1)}
                        y1={ry.toFixed(1)}
                        x2={(rx - len * 0.22).toFixed(1)}
                        y2={(ry + len).toFixed(1)}
                    />
                );
            })}
        </g>
    );

    // Real 3D-projected ground splash ripples around camera target
    const splashes: React.ReactNode[] = [];
    for (let i = 0; i < 14; i++) {
        const life = (simTime * 1.9 + hash(i + 500)) % 1;
        const wx = cam.target.x + (hash(i + 600) - 0.5) * 18;
        const wz = cam.target.z + (hash(i + 700) - 0.5) * 18;
        const p = project3D({ x: wx, y: 0.02, z: wz }, cam);
        if (!p.visible) continue;
        const rx = Math.max(2, p.scale * (0.06 + life * 0.22));
        const ry = rx * 0.35;
        splashes.push(
            <ellipse
                key={`sp-${i}`}
                cx={p.x.toFixed(1)}
                cy={p.y.toFixed(1)}
                rx={rx.toFixed(1)}
                ry={ry.toFixed(1)}
                fill="none"
                stroke="#E2F1FF"
                strokeWidth="1.0"
                opacity={((1 - life) * 0.55).toFixed(2)}
            />,
        );
    }

    return (
        <g pointerEvents="none">
            <defs>
                <linearGradient id="rainHazeGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#1E293B" stopOpacity="0.22" />
                    <stop offset="65%" stopColor="#334155" stopOpacity="0.14" />
                    <stop offset="100%" stopColor="#475569" stopOpacity="0.08" />
                </linearGradient>
            </defs>
            <rect x="0" y="0" width="960" height="540" fill="url(#rainHazeGrad)" />
            {/* Far, Mid, Near Parallax Rain Streaks */}
            {renderLayer(85, 10, 420, -90, 14, 0.65, 0.24, "#CBD5E1")}
            {renderLayer(55, 200, 620, -135, 22, 1.0, 0.38, "#E2E8F0")}
            {renderLayer(20, 400, 820, -180, 34, 1.45, 0.48, "#F8FAFC")}
            {/* Real 3D Ground Splashes */}
            {splashes}
        </g>
    );
};
