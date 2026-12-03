// Builds app/favicon.ico (16/32/48, PNG-in-ICO) and app/apple-icon.png (180) from app/icon.svg.
// Run after changing the icon:  node scripts/make-icons.mjs
import { readFile, writeFile } from "node:fs/promises";
import sharp from "sharp";

const svg = await readFile(new URL("../app/icon.svg", import.meta.url));
const png = (size, pad = 0) =>
  sharp(svg).resize(size - pad * 2, size - pad * 2).extend({ top: pad, bottom: pad, left: pad, right: pad, background: "#2563eb" }).png().toBuffer();

const sizes = [16, 32, 48];
const images = await Promise.all(sizes.map((s) => png(s)));
const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(sizes.length, 4);
let offset = 6 + 16 * sizes.length;
const entries = sizes.map((s, i) => {
  const e = Buffer.alloc(16);
  e.writeUInt8(s, 0); e.writeUInt8(s, 1); e.writeUInt16LE(1, 4); e.writeUInt16LE(32, 6);
  e.writeUInt32LE(images[i].length, 8); e.writeUInt32LE(offset, 12);
  offset += images[i].length;
  return e;
});
await writeFile(new URL("../app/favicon.ico", import.meta.url), Buffer.concat([header, ...entries, ...images]));
// Apple touch icon: full-bleed square (iOS rounds the corners itself).
await sharp(svg).resize(180, 180).flatten({ background: "#2563eb" }).png().toFile(new URL("../app/apple-icon.png", import.meta.url).pathname);
console.log("favicon.ico + apple-icon.png written");
