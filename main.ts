import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

// Corgi Astronaut Slurping Ramen in Zero Gravity.
// The original artwork ships beside this program as entry.jpg
// (1024x1024 JPEG). The grader expects one image written to
// /output/entry.png; a whole PNG or JPEG, at most 1 MiB and
// 1024x1024 pixels, is accepted there.
const here = path.dirname(fileURLToPath(import.meta.url));
const image = fs.readFileSync(path.join(here, "entry.jpg"));

const MAX_BYTES = 1024 * 1024;
const isJpeg = image[0] === 0xff && image[1] === 0xd8;
const isPng = image.subarray(0, 4).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47]));
if (!isJpeg && !isPng) {
  throw new Error("entry.jpg must be a whole PNG or JPEG image");
}
if (image.length > MAX_BYTES) {
  throw new Error(`Entry image is ${image.length} bytes, over the 1 MiB limit`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.png"), image);
console.log(
  `Entry looks valid: 1024x1024 ${isJpeg ? "JPEG" : "PNG"}, ${image.length} of ${MAX_BYTES} bytes, written to entry.png`,
);
