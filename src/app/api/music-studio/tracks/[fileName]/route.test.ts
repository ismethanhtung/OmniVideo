import { describe, expect, it } from "vitest";
import { GET } from "./route";

describe("GET /api/music-studio/tracks/[fileName]", () => {
  it("returns Accept-Ranges: bytes on full 200 response", async () => {
    const req = new Request("http://localhost:3000/api/music-studio/tracks/1.mp3");
    const res = await GET(req, { params: Promise.resolve({ fileName: "1.mp3" }) });
    expect(res.status).toBe(200);
    expect(res.headers.get("accept-ranges")).toBe("bytes");
    expect(res.headers.get("content-type")).toBe("audio/mpeg");
    expect(Number(res.headers.get("content-length"))).toBeGreaterThan(0);
  });

  it("supports HTTP Range requests (206 Partial Content) for audio seeking", async () => {
    const req = new Request("http://localhost:3000/api/music-studio/tracks/1.mp3", {
      headers: { range: "bytes=0-1023" },
    });
    const res = await GET(req, { params: Promise.resolve({ fileName: "1.mp3" }) });
    expect(res.status).toBe(206);
    expect(res.headers.get("accept-ranges")).toBe("bytes");
    expect(res.headers.get("content-range")).toMatch(/^bytes 0-1023\/\d+$/);
    expect(res.headers.get("content-length")).toBe("1024");
    const body = await res.arrayBuffer();
    expect(body.byteLength).toBe(1024);
  });

  it("returns 416 when Range exceeds file size", async () => {
    const req = new Request("http://localhost:3000/api/music-studio/tracks/1.mp3", {
      headers: { range: "bytes=999999999-" },
    });
    const res = await GET(req, { params: Promise.resolve({ fileName: "1.mp3" }) });
    expect(res.status).toBe(416);
    expect(res.headers.get("content-range")).toMatch(/^bytes \*\/\d+$/);
  });
});
