// Converts every PNG in public/img to WebP (max 2048px wide) and deletes the PNG.
// Run after adding new exports:  npm run images
import { readdir, unlink, stat } from "node:fs/promises";
import { join, extname } from "node:path";
import sharp from "sharp";

const root = new URL("../public/img", import.meta.url).pathname;

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(p);
    else yield p;
  }
}

for await (const file of walk(root)) {
  if (extname(file).toLowerCase() !== ".png") continue;
  const out = file.replace(/\.png$/i, ".webp");
  await sharp(file).resize({ width: 2048, withoutEnlargement: true }).webp({ quality: 82 }).toFile(out);
  const [a, b] = [(await stat(file)).size, (await stat(out)).size];
  await unlink(file);
  console.log(`${file.replace(root, "img")}  ${(a / 1024).toFixed(0)}KB → ${(b / 1024).toFixed(0)}KB`);
}
