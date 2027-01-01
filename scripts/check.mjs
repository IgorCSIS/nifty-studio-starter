/**
 * Lists what stands between this build and a real client launch.
 *
 * With the demo block filled in it only reports broken things. With `demo`
 * set to null it treats every leftover from a sample brand as an error.
 */
import { existsSync } from "node:fs";
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { ROOT, loadBrand, loadModule, shareStamp } from "./load-brand.mjs";

const brand = await loadBrand();
const { recolor, contrast } = await loadModule("src/lib/color.ts");
const broken = [];
const leftover = [];
const { business, services, reviews, estimator, hero, demo } = brand;

// Text on its background, after recoloring. 4.5 is the reading minimum.
const ink = (hex) => recolor(hex, "primary", brand.colors);
const ember = (hex) => recolor(hex, "accent", brand.colors);
for (const [what, text, back] of [
  ["Small text on the page", ink("#36516E"), "#E2D0BE"],
  ["Accent text on a card", ember("#9A3208"), "#F1E3CF"],
  ["Light text on the dark band", "#C9BCA6", ink("#1D3F60")],
  ["Button text on the accent", "#FFF8EC", ember("#B0451F")],
  ["Text on the chosen estimator key", "#FFF6E6", ink("#1C4163")],
]) {
  const ratio = contrast(text, back);
  if (ratio < 4.5) broken.push(`${what} is too faint: ${ratio.toFixed(2)} to 1, and it needs 4.5. Try another color.`);
}

// Pictures that are named but missing.
const photos = (await readdir(path.join(ROOT, "art/photos"))).map((f) => path.parse(f).name);
const need = (name) => {
  if (!name) return;
  const found = name.includes("/") ? existsSync(path.join(ROOT, "public", name)) : photos.includes(name.replace(/\.\w+$/, ""));
  if (!found) broken.push(`Missing picture: ${name.includes("/") ? `public/${name}` : `art/photos/${name}`}`);
};
hero.stops.forEach((s) => [s.wide, s.tall].forEach(need));
const ids = new Set();
for (const { id, name, picture, estimate } of services.items) {
  if (ids.has(id)) broken.push(`Two services share the id "${id}"`);
  ids.add(id);
  if (picture.style === "scene") {
    for (const s of ["before", "after"]) for (const f of [`wide-${s}`, `wide-${s}-1280`, `tall-${s}`]) need(`${picture.folder}-${f}.webp`);
  } else if (picture.style === "photo") [picture.before, picture.after].forEach(need);
  else [picture.wide, picture.tall].forEach(need);
  need(estimate.picture);
  for (const size of estimate.sizes) {
    if (size.ranges.length !== estimator.finishes.length) broken.push(`${name}, "${size.label}": ${size.ranges.length} ranges for ${estimator.finishes.length} finishes`);
    for (const r of size.ranges) if (!(r.min > 0 && r.min < r.max)) broken.push(`${name}, "${size.label}": ${r.min} to ${r.max} is not a range`);
  }
}

// Anything that still belongs to a sample brand.
if (/555[-. ]?01\d\d/.test(business.phone)) leftover.push(`The phone number ${business.phone} is a made-up one`);
if (/\.example$|@example\./.test(business.email)) leftover.push(`The email ${business.email} is a made-up one`);
if (/^YOUR_/.test(brand.form.accessKey) && !process.env.PUBLIC_WEB3FORMS_ACCESS_KEY) leftover.push("The quote form has no Web3Forms key, so it cannot send");
if (reviews?.sample) leftover.push("The reviews are samples. Use real ones, or set reviews to null");
if (JSON.stringify(brand).includes("(demo)")) leftover.push('Some text still says "(demo)"');
const usedByName = ["Ridgeview", "Larkmoor"].filter((n) => JSON.stringify({ ...brand, demo: null }).includes(n));
usedByName.forEach((n) => leftover.push(`Some text still says ${n}`));
if (JSON.stringify([hero.stops, services.items]).match(/"(made\/rooms|pictures\/hero)\//)) leftover.push("Some pictures are still the sample models. Say so on the page, or use the client's photos");
if (!process.env.SITE_URL) leftover.push("SITE_URL is not set, so links and the sitemap point at example.pages.dev");
const stamp = path.join(ROOT, "art/share.stamp");
if (!existsSync(stamp) || (await readFile(stamp, "utf8")) !== (await shareStamp(brand))) leftover.push("The share picture is out of date. Run npm run share");

const list = (title, items) => items.length && console.log(`\n${title}\n${items.map((i) => `  - ${i}`).join("\n")}`);
list("Fix these:", broken);
list(demo ? "Still from the sample brand (fine while this is a demo):" : "Still from the sample brand:", leftover);
if (!broken.length && !leftover.length) console.log("\nReady to launch. Now work through CLIENT_LAUNCH_CHECKLIST.md.");
process.exit(broken.length || (!demo && leftover.length) ? 1 : 0);
