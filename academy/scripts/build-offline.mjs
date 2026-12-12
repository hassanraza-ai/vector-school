import { createHash } from "node:crypto";
import { copyFile, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { relative, resolve, sep } from "node:path";
import { isAccountAuthAsset } from "../src/lib/account-auth-config.mjs";

const output = resolve("dist");
const shellFiles = [
  "index.html", "404.html", "app.webmanifest", "icon.svg", "labs/index.html", "changelog/index.html",
  "review/index.html", "practice/index.html", "reminders/index.html", "tensor-explorer/index.html", "backpropagation/index.html",
  "paths/index.html", "paths/ai-foundations/index.html", "paths/machine-learning-engineer/index.html",
  "paths/previews/data-science-analytics/index.html", "paths/previews/deep-learning-engineer/index.html",
  "arrivals-missing-data/index.html", "route-reliability-chart/index.html", "readiness/index.html",
  "base-rate-practice/index.html", "regularization-practice/index.html", "decision-boundary-practice/index.html",
];

await copyFile("../brand.svg", resolve(output, "icon.svg"));
await copyFile("../LICENSE", resolve(output, "licenses/vector-school.txt"));
await copyFile("node_modules/tailwindcss/LICENSE", resolve(output, "licenses/tailwindcss.txt"));
await copyFile("node_modules/pagefind/LICENSE/LICENSE", resolve(output, "licenses/pagefind.txt"));
await copyFile("node_modules/pagefind/LICENSE/LICENSE-vscode-ripgrep", resolve(output, "licenses/pagefind-vscode-ripgrep.txt"));
// The custom search page uses the Pagefind API. Its optional UIs and highlighter are unused.
const unusedSearchFiles = [
  "pagefind-component-ui.css", "pagefind-component-ui.js", "pagefind-highlight.js",
  "pagefind-modular-ui.css", "pagefind-modular-ui.js", "pagefind-ui.css", "pagefind-ui.js",
];
for (const file of unusedSearchFiles) await rm(resolve(output, "pagefind", file), { force: true });
const bundledFiles = await readdir(resolve(output, "_astro"));
const readingAssets = bundledFiles
  .filter(file => /\.(css|js|woff2)$/.test(file) && !file.startsWith("LabScenes.") && !isAccountAuthAsset(file))
  .map(file => `_astro/${file}`);
const lessonRoutes = (await readdir(resolve(output, "lessons"), { withFileTypes: true }))
  .filter(entry => entry.isDirectory())
  .map(entry => `lessons/${entry.name}/index.html`);
const projectRoutes = (await readdir(resolve(output, "projects"), { withFileTypes: true }))
  .filter(entry => entry.isDirectory())
  .map(entry => `projects/${entry.name}/index.html`);
const starterFiles = (await readdir(resolve(output, "starters"), { recursive: true, withFileTypes: true }))
  .filter(entry => entry.isFile() && /\.(csv|ipynb|md|py|txt|zip)$/.test(entry.name))
  .map(entry => relative(output, resolve(entry.parentPath, entry.name)).split(sep).join("/"));
const files = [...shellFiles, ...readingAssets, ...lessonRoutes, "projects/index.html", ...projectRoutes, ...starterFiles].sort();
const version = createHash("sha256");

for (const file of files) {
  version.update(file);
  version.update(await readFile(resolve(output, file)));
}

const worker = await readFile("scripts/offline-worker.js", "utf8");
version.update(worker);
const routes = files.map(file => file === "index.html" ? "./" : file.replace(/\/index\.html$/, "/"));
await writeFile(resolve(output, "service-worker.js"), [
  `const revision = "${version.digest("hex").slice(0, 16)}";`,
  `const readingFiles = ${JSON.stringify(routes)};`,
  worker,
].join("\n"));
console.log(`Prepared ${lessonRoutes.length} lessons, ${projectRoutes.length} projects and ${starterFiles.length} starter files for offline use.`);
