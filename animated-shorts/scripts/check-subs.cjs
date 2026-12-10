const fs = require("fs");
const timing = require("../episodes/ep16/timing.json");
const src = fs.readFileSync("src/ep16/ui.tsx", "utf8");
const start = src.indexOf("export const SUBS");
const bodyStart = src.indexOf("{", start);
const bodyEnd = src.indexOf("\n};", bodyStart);
const body = src.slice(bodyStart, bodyEnd + 2);
const subs = eval("(" + body + ")");

let ok = true;
for (const shot of timing.shots) {
  const lines = subs[shot.id];
  if (!lines) {
    console.log(`shot ${shot.id}: MISSING SUBS`);
    ok = false;
    continue;
  }
  const words = shot.words.map((w) => w.w);
  const subWords = lines.flatMap((l) => l.split(" "));
  const equal = words.length === subWords.length && words.every((w, i) => w === subWords[i]);
  console.log(
    `shot ${shot.id}: lines=${lines.length} words=${words.length}/${subWords.length} ${equal ? "OK" : "MISMATCH"}`
  );
  if (!equal) {
    ok = false;
    for (let i = 0; i < Math.max(words.length, subWords.length); i++) {
      if (words[i] !== subWords[i]) {
        console.log(`   first diff @${i}: timing="${words[i]}" subs="${subWords[i]}"`);
        break;
      }
    }
  }
}
console.log(ok ? "ALL SUBS MATCH" : "SUBS NEED FIX");
process.exit(ok ? 0 : 1);
