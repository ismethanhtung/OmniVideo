import { execFile } from "node:child_process";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);

export type ListeningPortEntry = {
  port: number;
  pid: number;
  command: string;
  user: string;
  address: string;
  cmdLine: string;
  isCurrentApp: boolean;
  isDevPort: boolean;
};

const DEV_COMMAND_RE =
  /\b(node|next|vite|remotion|python|python3|uvicorn|gunicorn|ruby|rails|go|bun|deno|tsx|ts-node|npm|pnpm|yarn)\b/i;

export function parseLsofOutput(
  stdout: string,
  cmdLineByPid: Record<number, string> = {},
  currentPid = process.pid,
): ListeningPortEntry[] {
  const lines = stdout.split(/\r?\n/).slice(1);
  const seen = new Set<string>();
  const entries: ListeningPortEntry[] = [];

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) continue;

    // Standard `lsof -nP -iTCP -sTCP:LISTEN` columns:
    // COMMAND PID USER FD TYPE DEVICE SIZE/OFF NODE NAME
    const parts = trimmed.split(/\s+/);
    if (parts.length < 9) continue;

    const command = parts[0] || "";
    const pid = Number.parseInt(parts[1] || "", 10);
    const user = parts[2] || "";
    const nameField = parts.slice(8).join(" ");
    if (!Number.isFinite(pid) || pid <= 0) continue;

    // Extract port from e.g. "*:3000 (LISTEN)" or "127.0.0.1:3001 (LISTEN)" or "[::1]:3000 (LISTEN)"
    const addrMatch = nameField.match(/([^\s]+):(\d+)\s*\(LISTEN\)/i);
    if (!addrMatch) continue;

    const address = `${addrMatch[1]}:${addrMatch[2]}`;
    const port = Number.parseInt(addrMatch[2] || "", 10);
    if (!Number.isFinite(port) || port <= 0) continue;

    const dedupeKey = `${pid}:${port}`;
    if (seen.has(dedupeKey)) continue;
    seen.add(dedupeKey);

    const cmdLine = cmdLineByPid[pid] || command;
    const isDevPort = port >= 3000 && port <= 9999;

    entries.push({
      port,
      pid,
      command,
      user,
      address,
      cmdLine,
      isCurrentApp: pid === currentPid,
      isDevPort,
    });
  }

  return entries.sort((a, b) => a.port - b.port || a.pid - b.pid);
}

async function readCommandLines(pids: number[]): Promise<Record<number, string>> {
  const unique = Array.from(new Set(pids)).filter((p) => Number.isFinite(p) && p > 0);
  if (unique.length === 0) return {};

  try {
    const { stdout } = await execFileAsync("ps", [
      "-p",
      unique.join(","),
      "-o",
      "pid=,command=",
    ]);
    const map: Record<number, string> = {};
    for (const line of stdout.split(/\r?\n/)) {
      const m = line.trim().match(/^(\d+)\s+(.+)$/);
      if (!m) continue;
      const pid = Number.parseInt(m[1] || "", 10);
      if (Number.isFinite(pid)) {
        map[pid] = (m[2] || "").trim();
      }
    }
    return map;
  } catch {
    return {};
  }
}

export async function listListeningPorts(): Promise<ListeningPortEntry[]> {
  try {
    const { stdout } = await execFileAsync("lsof", [
      "-nP",
      "-iTCP",
      "-sTCP:LISTEN",
    ]);
    const initial = parseLsofOutput(stdout);
    const cmdLines = await readCommandLines(initial.map((e) => e.pid));
    return parseLsofOutput(stdout, cmdLines);
  } catch (err) {
    // lsof exits 1 when no listening sockets match
    const e = err as { stdout?: string };
    if (e.stdout) {
      return parseLsofOutput(e.stdout);
    }
    return [];
  }
}

export function killProcessByPid(
  pid: number,
  signal: "SIGTERM" | "SIGKILL" = "SIGTERM",
): { ok: true } | { ok: false; error: string } {
  if (!Number.isInteger(pid) || pid <= 1) {
    return { ok: false, error: "PID không hợp lệ." };
  }
  if (pid === process.pid) {
    return {
      ok: false,
      error: "Không thể kill chính tiến trình OmniVideo đang chạy.",
    };
  }
  try {
    process.kill(pid, signal);
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Không thể kill process.",
    };
  }
}
