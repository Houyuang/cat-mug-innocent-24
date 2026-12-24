import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";

// Square picture: grey tabby beside a toppled mug and coffee spill,
// wide innocent eyes straight at camera, one paw politely tucked.
// Revision: resized 1024->768 so the PNG fits the 1 MiB gate.
const asset = new URL("./cat.png", import.meta.url).pathname;
const data = readFileSync(asset);
if (data.length > 1048576) {
  console.error(`gate check failed: ${data.length} bytes over 1 MiB`);
  process.exit(1);
}
if (data.subarray(0, 8).toString("hex") !== "89504e470d0a1a0a") {
  console.error("gate check failed: asset is not a PNG");
  process.exit(1);
}
const width = data.readUInt32BE(16);
const height = data.readUInt32BE(20);
if (width !== height || width > 1024) {
  console.error(`gate check failed: ${width}x${height} not square <=1024`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output/entry.png";
const outPath = outDir.endsWith("entry.png") ? outDir : join(outDir, "entry.png");
mkdirSync(dirname(outPath), { recursive: true });
copyFileSync(asset, outPath);
process.stdout.write(`entry.png ${width}x${height} ${data.length} bytes\n`);
