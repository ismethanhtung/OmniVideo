import { describe, expect, it } from "vitest";
import { killProcessByPid, parseLsofOutput } from "./ports";

describe("system ports helper", () => {
  it("parses lsof TCP LISTEN output and attaches command lines", () => {
    const sample = [
      "COMMAND     PID      USER   FD   TYPE             DEVICE SIZE/OFF NODE NAME",
      "node      12345 thanhtung   22u  IPv6 0x123456      0t0  TCP *:3000 (LISTEN)",
      "node      23456 thanhtung   24u  IPv4 0x234567      0t0  TCP 127.0.0.1:3001 (LISTEN)",
      "Antigravi 15757 thanhtung   18u  IPv4 0x345678      0t0  TCP 127.0.0.1:51319 (LISTEN)",
    ].join("\n");

    const parsed = parseLsofOutput(
      sample,
      {
        12345: "next-server (v15.0.0)",
        23456: "node server.js --port 3001",
        15757: "/Applications/Antigravity.app/Contents/Frameworks/Antigravity Helper --import=.../node_modules/main.mjs",
      },
      12345,
    );

    expect(parsed).toHaveLength(3);
    expect(parsed[0]).toMatchObject({
      port: 3000,
      pid: 12345,
      isCurrentApp: true,
      isDevPort: true,
      cmdLine: "next-server (v15.0.0)",
    });
    expect(parsed[1]).toMatchObject({
      port: 3001,
      pid: 23456,
      isCurrentApp: false,
      isDevPort: true,
      cmdLine: "node server.js --port 3001",
    });
    expect(parsed[2]).toMatchObject({
      port: 51319,
      pid: 15757,
      isCurrentApp: false,
      isDevPort: false,
    });
  });

  it("refuses to kill the current OmniVideo process", () => {
    const res = killProcessByPid(process.pid);
    expect(res.ok).toBe(false);
  });
});
