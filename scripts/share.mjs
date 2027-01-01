/**
 * Makes public/share.png, the card people see when the link is shared.
 *
 * It needs a browser, so it runs on your machine and not in the build:
 *   npx playwright install chromium   (once)
 *   npm run share
 */
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { ROOT, loadBrand, loadModule, shareStamp } from "./load-brand.mjs";

const brand = await loadBrand();
const { recolor } = await loadModule("src/lib/color.ts");
const ink = (hex) => recolor(hex, "primary", brand.colors);
const stop = brand.hero.stops[Math.min(brand.hero.resting, brand.hero.stops.length - 1)];
const text = (s) => s.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]);

const html = `<!doctype html><meta charset="utf-8">
<link rel="stylesheet" href="${brand.fonts.stylesheet.replace("display=swap", "display=block").replace(/&/g, "&amp;")}">
<style>
  * { margin: 0; box-sizing: border-box }
  body { position: relative; width: 1200px; height: 630px; padding: 72px 64px; overflow: hidden; color: ${ink(stop.night ? "#0B1F33" : "#05111D")}; background: ${stop.sky}; font-family: "${brand.fonts.body}", sans-serif }
  .view { position: absolute; inset: 0; background: url("../public/${stop.wide}") 100% 58% / cover; ${brand.hero.fade ? "left: 32%; -webkit-mask-image: linear-gradient(90deg, transparent, #000 34%)" : ""} }
  .words { position: relative; max-width: 500px }
  .name { display: flex; align-items: center; gap: 16px; font: 650 30px/1 "${brand.fonts.display}", serif; letter-spacing: -.02em }
  .name img { width: 62px }
  h1 { margin-top: 56px; font: 650 62px/1 "${brand.fonts.display}", serif; font-variation-settings: ${brand.fonts.displaySettings}; letter-spacing: -.034em; text-wrap: balance }
  p { margin-top: 26px; font-size: 24px; line-height: 1.45; color: ${ink("#163049")} }
</style>
<div class="view"></div>
<div class="words"><div class="name"><img src="../public/made/badge-512.png">${text(brand.business.name)}</div>
<h1>${text(brand.hero.headline)}</h1><p>${text(brand.hero.place)}</p></div>`;

const page = path.join(ROOT, "scripts/.share.html");
if (!existsSync(path.join(ROOT, "public/made/badge-512.png"))) execFileSync("node", [path.join(ROOT, "scripts/brand.mjs")], { stdio: "inherit" });
await writeFile(page, html);
try {
  execFileSync("npx", ["playwright", "screenshot", "--viewport-size=1200,630", "--wait-for-timeout=1500", `file://${page}`, path.join(ROOT, "public/share.png")], { stdio: "inherit" });
  await writeFile(path.join(ROOT, "art/share.stamp"), await shareStamp(brand));
} finally {
  await rm(page, { force: true });
}
