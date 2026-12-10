const sharp = require("sharp");

const path = process.argv[2];
const W = 96;
const H = 40;
const ramp = " .:-=+*#%@";

(async () => {
  const { data, info } = await sharp(path)
    .resize(W, H, { fit: "fill" })
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  let out = "";
  for (let y = 0; y < info.height; y++) {
    let line = "";
    for (let x = 0; x < info.width; x++) {
      const i = (y * info.width + x) * 3;
      const l = 0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2];
      line += ramp[Math.min(ramp.length - 1, Math.round((l / 255) * (ramp.length - 1)))];
    }
    out += line + "\n";
  }
  console.log(out);
  // colour grid 12x7
  const gw = 12, gh = 7;
  const meta = await sharp(path).metadata();
  console.log("COLORS", meta.width + "x" + meta.height);
  for (let gy = 0; gy < gh; gy++) {
    let row = [];
    for (let gx = 0; gx < gw; gx++) {
      const left = Math.floor((gx * meta.width) / gw);
      const top = Math.floor((gy * meta.height) / gh);
      const w = Math.floor(meta.width / gw);
      const h = Math.floor(meta.height / gh);
      const st = await sharp(path).extract({ left, top, width: w, height: h }).stats();
      const [r, g, b] = st.channels.map((c) => Math.round(c.mean));
      row.push(`#${r.toString(16).padStart(2, "0")}${g.toString(16).padStart(2, "0")}${b.toString(16).padStart(2, "0")}`);
    }
    console.log(row.join(" "));
  }
})();
