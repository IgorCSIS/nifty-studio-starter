/** Reads src/data/brand.ts from plain Node, so the scripts and the site share one file. */
import { build } from "esbuild";
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

export async function loadModule(file) {
  const result = await build({
    entryPoints: [path.join(ROOT, file)],
    bundle: true,
    write: false,
    format: "esm",
    logLevel: "error",
  });
  const code = Buffer.from(result.outputFiles[0].text).toString("base64");
  return import(`data:text/javascript;base64,${code}`);
}

export const loadBrand = async () => (await loadModule("src/data/brand.ts")).brand;

/** Changes whenever the share card would look different. */
export async function shareStamp({ business, hero, colors, fonts }) {
  const mark = await readFile(path.join(ROOT, "art/mark.svg"));
  const parts = [business.name, hero.headline, hero.place, hero.stops, hero.resting, colors, fonts];
  return createHash("sha1").update(JSON.stringify(parts)).update(mark).digest("hex");
}
