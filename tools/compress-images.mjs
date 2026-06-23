// Comprime in place tutte le foto (jpg/jpeg/png) in src/assets e public.
// Mantiene formato/estensione (non rompe gli import), riscrive solo se più piccola.
// Nessun video presente nel progetto.
import sharp from "sharp";
import { readdirSync, statSync, readFileSync, writeFileSync } from "fs";
import { join, extname } from "path";

const ROOTS = ["src/assets", "public"];
const MAX_W = 2200; // downscale solo le immagini enormi
const RASTER = new Set([".jpg", ".jpeg", ".png"]);

function walk(dir) {
  const out = [];
  let entries;
  try {
    entries = readdirSync(dir, { withFileTypes: true });
  } catch {
    return out;
  }
  for (const e of entries) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...walk(p));
    else if (RASTER.has(extname(e.name).toLowerCase())) out.push(p);
  }
  return out;
}

const files = ROOTS.flatMap(walk);
let before = 0,
  after = 0,
  changed = 0;

for (const file of files) {
  const input = readFileSync(file);
  const ext = extname(file).toLowerCase();
  let img = sharp(input).rotate(); // rispetta EXIF
  const meta = await img.metadata();
  if (meta.width && meta.width > MAX_W) img = img.resize({ width: MAX_W });

  let out;
  if (ext === ".png") {
    out = await img
      .png({ quality: 78, compressionLevel: 9, effort: 9, palette: true })
      .toBuffer();
  } else {
    out = await img.jpeg({ quality: 80, mozjpeg: true }).toBuffer();
  }

  before += input.length;
  const kbIn = (input.length / 1024).toFixed(0);
  if (out.length < input.length) {
    writeFileSync(file, out);
    after += out.length;
    changed++;
    const kbOut = (out.length / 1024).toFixed(0);
    const pct = (100 - (out.length / input.length) * 100).toFixed(0);
    console.log(`OK   ${kbIn}KB -> ${kbOut}KB  (-${pct}%)  ${file}`);
  } else {
    after += input.length;
    console.log(`SKIP ${kbIn}KB (già ottimale)  ${file}`);
  }
}

console.log(
  `\n==== ${changed}/${files.length} compresse · ${(before / 1024 / 1024).toFixed(2)}MB -> ${(after / 1024 / 1024).toFixed(2)}MB ====`
);
