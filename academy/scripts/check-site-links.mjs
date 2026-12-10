import { readdir, readFile, stat } from "node:fs/promises";
import { join, resolve } from "node:path";

const root = resolve(".preview");
const pathPrefix = "/vector-school/academy/";
const academy = join(root, pathPrefix.slice(1));
const host = "https://preview.invalid";

const files = (await readdir(academy, { recursive: true, withFileTypes: true }))
  .filter(entry => entry.isFile() && entry.name.endsWith(".html"));
const checked = new Map();
const broken = [];

async function exists(filename) {
  try {
    return (await stat(filename)).isFile();
  } catch (error) {
    if (error.code !== "ENOENT" && error.code !== "ENOTDIR") throw error;
    return false;
  }
}

for (const file of files) {
  const filename = join(file.parentPath, file.name);
  const documentPath = filename.slice(root.length).replace(/\/index\.html$/, "/");
  const page = `${host}${documentPath}`;
  const html = await readFile(filename, "utf8");
  for (const match of html.matchAll(/\b(?:href|src|component-url|renderer-url)="([^"]+)"/g)) {
    const href = match[1].replaceAll("&amp;", "&");
    const url = new URL(href, page);
    if (url.origin !== host || /^#/.test(href)) continue;
    const publicPath = resolve(root, url.pathname.slice(1) + (url.pathname.endsWith("/") ? "index.html" : ""));
    if (!checked.has(publicPath)) checked.set(publicPath, await exists(publicPath));
    if (!checked.get(publicPath)) broken.push(`${documentPath} → ${href}`);
  }
}

if (broken.length > 0) throw new Error(`Missing links or assets in the combined preview:\n${broken.join("\n")}`);
console.log(`Checked ${files.length} HTML pages and ${checked.size} local paths and assets in the combined preview.`);
