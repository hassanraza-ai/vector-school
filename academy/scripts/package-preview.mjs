import { appendFile, copyFile, cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { auditPublicFiles } from "./check-public-files.mjs";
import { base, pagesDirectory, previewDirectory } from "./site-paths.mjs";

const source = resolve("..");
const output = resolve(pagesDirectory);
const academy = resolve(previewDirectory, base.slice(1));
const entry = await readFile(resolve(source, "index.html"), "utf8");
const assets = [...entry.matchAll(/(?:src|href)="\.\/([^"]+)"/g)].map(match => match[1]);

if (!base.endsWith("/academy/")) throw new Error("The combined site requires an /academy/ path beneath the original school.");
const academyHome = await readFile("dist/index.html", "utf8");
if (!academyHome.includes(`href="${base}app.webmanifest"`)) {
  throw new Error(`The static build uses a different base path. Build and package with ACADEMY_BASE_PATH=${base}.`);
}
await auditPublicFiles("dist");

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
// The homepage loads analytics.html through the consent script, outside its static asset links.
for (const file of new Set(["index.html", "workshop-runner.html", "analytics.html", "LICENSE", "docs", ...assets])) {
  await cp(resolve(source, file), resolve(output, file), { recursive: true });
}
await cp("dist", academy, {
  recursive: true,
  filter: path => !path.split(/[\\/]/).includes("__pycache__") && !path.endsWith(".pyc"),
});
await copyFile("dist/404.html", resolve(output, "404.html"));
await writeFile(resolve(output, ".nojekyll"), "");
await auditPublicFiles(previewDirectory);
if (process.env.GITHUB_OUTPUT) await appendFile(process.env.GITHUB_OUTPUT, `pages_directory=academy/${pagesDirectory}\n`);
console.log(`Combined preview staged at ${pagesDirectory}/`);
