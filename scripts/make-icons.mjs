// Builds the site icons from scripts/icon-source.jpg: a square crop around the artwork, masked to a circle.
//   app/icon.png        512×512, transparent corners (browser tab, PWA)
//   app/favicon.ico     16/32/48 PNG-in-ICO, transparent corners (legacy /favicon.ico requests)
//   app/apple-icon.png  180×180 on the artwork's dark background (iOS rounds it itself; no transparency there)
// Run after changing the source or the crop:  node scripts/make-icons.mjs
import { writeFile } from "node:fs/promises";
import sharp from "sharp";

const src = new URL("./icon-source.jpg", import.meta.url).pathname;
// Square around the crystal in the 2560×1440 source.
const CROP = { left: 800, top: 170, width: 1080, height: 1080 };
const BG = "#14161c";

const square = (size) => sharp(src).extract(CROP).resize(size, size);
const circle = async (size) => {
  const mask = Buffer.from(`<svg width="${size}" height="${size}"><circle cx="${size / 2}" cy="${size / 2}" r="${size / 2}" fill="#fff"/></svg>`);
  return square(size).ensureAlpha().composite([{ input: mask, blend: "dest-in" }]).png().toBuffer();
};

const appDir = (f) => new URL(`../app/${f}`, import.meta.url).pathname;

await writeFile(appDir("icon.png"), await circle(512));

const sizes = [16, 32, 48];
const images = await Promise.all(sizes.map(circle));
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
await writeFile(appDir("favicon.ico"), Buffer.concat([header, ...entries, ...images]));

await square(180).flatten({ background: BG }).png().toFile(appDir("apple-icon.png"));
console.log("icon.png, favicon.ico, apple-icon.png written");
