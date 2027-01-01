/**
 * Builds a brand from examples/ into dist-example/, without touching yours.
 *   npm run example            builds examples/larkmoor
 *   npm run example -- name    builds examples/name
 */
import { execFileSync } from "node:child_process";
import { cp, mkdir, readFile, symlink, writeFile } from "node:fs/promises";
import path from "node:path";
import { ROOT } from "./load-brand.mjs";

const name = process.argv[2] ?? "larkmoor";
const from = path.join(ROOT, "examples", name);
const work = path.join(ROOT, ".example", `${name}-${Date.now()}`);

await mkdir(work, { recursive: true });
for (const item of ["art", "public", "scripts", "src", "astro.config.mjs", "package.json", "tailwind.config.mjs", "tsconfig.json"]) {
  await cp(path.join(ROOT, item), path.join(work, item), { recursive: true });
}
await symlink(path.join(ROOT, "node_modules"), path.join(work, "node_modules"), "junction");

const brand = await readFile(path.join(from, "brand.ts"), "utf8");
await writeFile(path.join(work, "src/data/brand.ts"), brand.replace("../../src/data/types", "./types"));
await cp(path.join(from, "mark.svg"), path.join(work, "art/mark.svg"));
await cp(path.join(from, "photos"), path.join(work, "art/photos"), { recursive: true });

const run = (script) => execFileSync("npm", ["run", script], { cwd: work, stdio: "inherit", shell: process.platform === "win32" });
if (process.argv.includes("--share")) run("share");
run("build");
await cp(path.join(work, "dist"), path.join(ROOT, "dist-example"), { recursive: true, force: true });
console.log("\nBuilt into dist-example/. The working copy is in .example/ and can be deleted.");
