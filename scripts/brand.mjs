/**
 * Makes the client's parts from the masters in art/.
 *
 *   art/parts/     the rendered buttons, badge and knob, in the house colors
 *   art/mark.svg   the client's mark
 *   art/rooms/     the sample rooms, for a client with no photos yet
 *   art/photos/    the client's job photos, straight from the phone
 *
 * It recolors the parts and rooms to the two colors in src/data/brand.ts, sets the mark
 * into the badge and the tape measure, makes the tab icons, and sizes the
 * photos. Runs by itself before `npm run dev`, `build` and `check`, and does
 * nothing when none of its inputs changed.
 */
import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import { copyFile, mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { ROOT, loadBrand, loadModule } from "./load-brand.mjs";

const PARTS = path.join(ROOT, "art/parts");
const ROOMS = path.join(ROOT, "art/rooms");
const PHOTOS = path.join(ROOT, "art/photos");
const MADE = path.join(ROOT, "src/assets/made");
const PUBLIC = path.join(ROOT, "public/made");
const STAMP = path.join(MADE, ".stamp");

/**
 * Which color families each part carries. Brass, oak, the yellow blade and
 * the lit garage are left alone, and the blueprint stays blue.
 */
const FAMILIES = {
  "capsule-navy": ["primary", "accent"],
  "capsule-terra": ["primary", "accent"],
  knob: ["primary", "accent"],
  "badge-blank": ["primary"],
  "tape-case-blank": ["primary", "accent"],
  "tape-blade": [],
  "print-sheet": ["accent"],
  "print-roll": ["accent"],
  "drawer-case": [],
  "drawer-front": ["primary"],
  "door-frame": ["primary"],
  "door-leaf": [],
  "tile-dry": ["accent"],
  "tile-wet": ["accent"],
  "switch-off": [],
  "switch-on": [],
};

const { recolor, rgbToLch, applyTurn, isUnturned, turn } = await loadModule("src/lib/color.ts");
const brand = await loadBrand();

const smooth = (from, to, v) => {
  const t = Math.min(1, Math.max(0, (v - from) / (to - from)));
  return t * t * (3 - 2 * t);
};

/** How much a pixel belongs to a family, so edges into brass stay soft. */
const belongs = {
  primary: (h) => smooth(195, 215, h) * (1 - smooth(290, 310, h)),
  accent: (h) => (h > 180 ? smooth(340, 355, h) : 1 - smooth(50, 62, h)),
};

const isHouseColors = ["primary", "accent"].every((family) => isUnturned(turn(family, brand.colors)));

/** In a room, only painted things take the color. Tinted walls and shade keep their own light. */
const PAINTED = { primary: [0.012, 0.03], accent: [0.1, 0.2] };

async function recolorPicture(file, families, isRoom = false) {
  const { data, info } = await sharp(file).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const moves = families.map((family) => ({ family, by: turn(family, brand.colors) }));
  if (!isHouseColors) {
    const seen = new Map();
    for (let i = 0; i < data.length; i += 4) {
      if (data[i + 3] === 0) continue;
      const key = (data[i] << 16) | (data[i + 1] << 8) | data[i + 2];
      let out = seen.get(key);
      if (out === undefined) {
        const { l, c, h } = rgbToLch(data[i] / 255, data[i + 1] / 255, data[i + 2] / 255);
        out = key;
        for (const move of moves) {
          const share = belongs[move.family](h) * (isRoom ? smooth(...PAINTED[move.family], c / l) : 1);
          if (share <= 0) continue;
          const to = applyTurn({ l, c, h }, move.by);
          const mix = [0, 1, 2].map((k) => Math.round(data[i + k] * (1 - share) + to[k] * 255 * share));
          out = (mix[0] << 16) | (mix[1] << 8) | mix[2];
          break;
        }
        seen.set(key, out);
      }
      data[i] = out >> 16;
      data[i + 1] = (out >> 8) & 255;
      data[i + 2] = out & 255;
    }
  }
  return sharp(data, { raw: info });
}

const recolorPart = (name) => recolorPicture(path.join(PARTS, `${name}.webp`), FAMILIES[name]);

/**
 * The client's mark as a raised piece: a soft shadow under it, a lit upper
 * edge and a shaded lower one, from the same light as the rendered parts.
 */
async function raisedMark(size) {
  const svg = (await readFile(path.join(ROOT, "art/mark.svg"), "utf8"))
    .replace(/(["':\s])light(["';\s])/g, "$1#f4e2c4$2")
    .replace(/(["':\s])accent(["';\s])/g, `$1${recolor("#c9501f", "accent", brand.colors)}$2`);
  const pad = Math.round(size * 0.12);
  const drawn = await sharp(Buffer.from(svg), { density: 900 }).trim().png().toBuffer();
  const flat = await sharp(drawn)
    .resize(size, size, { fit: "contain", background: "#0000" })
    .extend({ top: pad, bottom: pad, left: pad, right: pad, background: "#0000" })
    .raw()
    .ensureAlpha()
    .toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = flat.info;
  const edge = Math.max(1, Math.round(size / 60));
  const src = flat.data;
  const alphaAt = (x, y) => (y < 0 || y >= h ? 0 : src[(y * w + x) * 4 + 3]);
  const lit = Buffer.from(src);
  const shadow = Buffer.alloc(src.length);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      shadow[i + 3] = src[i + 3];
      if (!src[i + 3]) continue;
      const top = 1 - alphaAt(x, y - edge) / 255;
      const foot = 1 - alphaAt(x, y + edge) / 255;
      const light = 1.05 - 0.14 * (y / h) + 0.3 * top - 0.34 * foot;
      for (let k = 0; k < 3; k++) lit[i + k] = Math.min(255, Math.round(src[i + k] * light));
    }
  }
  const raw = { raw: { width: w, height: h, channels: 4 } };
  const under = await sharp(shadow, raw).blur(Math.max(0.6, size / 45)).png().toBuffer();
  const drop = Math.round(size / 28);
  return sharp({ create: { width: w, height: h + drop, channels: 4, background: "#0000" } })
    .composite([
      { input: under, top: drop, left: 0 },
      { input: under, top: Math.round(drop / 2), left: 0 },
      { input: await sharp(lit, raw).png().toBuffer(), top: 0, left: 0 },
    ])
    .png()
    .toBuffer({ resolveWithObject: true });
}

async function withMark(blank, size, cx, cy) {
  const mark = await raisedMark(size);
  const pad = Math.round(size * 0.12);
  return sharp(await (await recolorPart(blank)).png().toBuffer()).composite([
    { input: mark.data, left: Math.round(cx - size / 2 - pad), top: Math.round(cy - size / 2 - pad) },
  ]);
}

async function fingerprint() {
  const hash = createHash("sha1").update(JSON.stringify(brand.colors));
  const files = [path.join(ROOT, "scripts/brand.mjs"), path.join(ROOT, "src/lib/color.ts"), path.join(ROOT, "art/mark.svg")];
  for (const dir of [PARTS, ROOMS, PHOTOS]) for (const f of (await readdir(dir)).sort()) files.push(path.join(dir, f));
  for (const f of files) hash.update(path.basename(f)).update(await readFile(f));
  return hash.digest("hex");
}

const print = await fingerprint();
if (existsSync(STAMP) && existsSync(PUBLIC) && (await readFile(STAMP, "utf8")) === print) process.exit(0);

await rm(MADE, { recursive: true, force: true });
await rm(PUBLIC, { recursive: true, force: true });
await mkdir(MADE, { recursive: true });
await mkdir(path.join(PUBLIC, "photos"), { recursive: true });

await Promise.all(
  Object.keys(FAMILIES)
    .filter((name) => !name.endsWith("-blank"))
    .map(async (name) => (await recolorPart(name)).webp({ quality: 92, effort: 5 }).toFile(path.join(MADE, `${name}.webp`))),
);

const badge = await (await withMark("badge-blank", 400, 320, 320)).png().toBuffer();
await sharp(badge).resize(160).webp({ quality: 92 }).toFile(path.join(MADE, "badge.webp"));
await sharp(badge).resize(512).png().toFile(path.join(PUBLIC, "badge-512.png"));
await sharp(badge).resize(96).png().toFile(path.join(PUBLIC, "icon-96.png"));
await sharp(badge).resize(180).flatten({ background: "#e2d0be" }).png().toFile(path.join(PUBLIC, "touch-180.png"));
await (await withMark("tape-case-blank", 78, 118, 119)).webp({ quality: 90 }).toFile(path.join(MADE, "tape-case.webp"));

await mkdir(path.join(PUBLIC, "rooms"), { recursive: true });
await Promise.all(
  (await readdir(ROOMS)).map(async (file) => {
    const from = path.join(ROOMS, file);
    const to = path.join(PUBLIC, "rooms", file);
    if (isHouseColors) return copyFile(from, to);
    // The old bathroom keeps its pink tile.
    const families = file.startsWith("bath") && file.includes("before") ? ["primary"] : ["primary", "accent"];
    return (await recolorPicture(from, families, true)).removeAlpha().webp({ quality: 86 }).toFile(to);
  }),
);

// Photos lose their camera data here, which on a phone includes the address.
const photos = (await readdir(PHOTOS)).filter((f) => /\.(jpe?g|png|webp|avif|tiff?)$/i.test(f));
for (const file of photos) {
  const name = path.parse(file).name;
  const shot = sharp(path.join(PHOTOS, file)).rotate();
  for (const width of [800, 1600]) {
    await shot.clone().resize(width, (width * 3) / 4, { fit: "cover", position: "centre" }).webp({ quality: 82 })
      .toFile(path.join(PUBLIC, "photos", `${name}-${width}.webp`));
  }
}

await writeFile(STAMP, print);
console.log(`Made the parts for ${brand.business.name}${photos.length ? ` and sized ${photos.length} photos` : ""}.`);
