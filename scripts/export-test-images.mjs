#!/usr/bin/env node
/**
 * Exports embedded test images (base64 SVG) to test-images/ as .svg files
 * so you can upload them in the app to verify detection.
 * Run: node scripts/export-test-images.mjs
 */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const outDir = path.join(root, "test-images");
const srcPath = path.join(root, "src", "test-images-data.ts");

// Read source and extract "filename": "data:image/svg+xml;base64,..." pairs
const src = fs.readFileSync(srcPath, "utf-8");
const testImages = {};
const re = /"([^"]+\.png)"\s*:\s*"(data:image\/svg\+xml;base64,[^"]+)"/g;
let m;
while ((m = re.exec(src)) !== null) {
  testImages[m[1]] = m[2];
}

if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

for (const [filename, dataUrl] of Object.entries(testImages)) {
  const base64 = dataUrl.replace(/^data:image\/svg\+xml;base64,/, "");
  const svg = Buffer.from(base64, "base64").toString("utf-8");
  const outName = filename.replace(/\.png$/, ".svg");
  fs.writeFileSync(path.join(outDir, outName), svg, "utf-8");
  console.log("Wrote", outName);
}

console.log("\nDone. Test images are in test-images/");
