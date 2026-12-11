import { readdir, readFile, stat } from "node:fs/promises";
import { join, resolve } from "node:path";
import { createHash } from "node:crypto";
import { base as pathPrefix, previewDirectory } from "./site-paths.mjs";

const root = resolve(previewDirectory);
const academy = join(root, pathPrefix.slice(1));
const host = "https://preview.invalid";

const files = (await readdir(academy, { recursive: true, withFileTypes: true }))
  .filter(entry => entry.isFile() && entry.name.endsWith(".html"));
const pages = new Map();
for (const file of files) {
  const filename = join(file.parentPath, file.name);
  const html = await readFile(filename, "utf8");
  const anchors = new Set([...html.matchAll(/<[a-z][\w-]*\b[^>]*?\sid="([^"]+)"/gi)].map(match => match[1]));
  pages.set(filename, { html, anchors });
}

const checked = new Map();
const broken = [];
let checkedAnchors = 0;

async function exists(filename) {
  try {
    return (await stat(filename)).isFile();
  } catch (error) {
    if (error.code !== "ENOENT" && error.code !== "ENOTDIR") throw error;
    return false;
  }
}

for (const [filename, { html }] of pages) {
  const documentPath = filename.slice(root.length).replace(/\/index\.html$/, "/");
  const page = `${host}${documentPath}`;
  const policy = html.match(/<meta http-equiv="content-security-policy" content="([^"]+)"/i)?.[1];
  if (!policy) throw new Error(`${documentPath} is missing its content security policy.`);
  for (const [, tag, attributes, source] of html.matchAll(/<(script|style)\b([^>]*)>([\s\S]*?)<\/\1>/gi)) {
    if (!source.trim() || /\bsrc=|\btype="application\/json"/.test(attributes)) continue;
    const digest = createHash("sha256").update(source).digest("base64");
    if (!policy.includes(`'sha256-${digest}'`)) {
      throw new Error(`${documentPath} contains an inline ${tag} missing from its content security policy.`);
    }
  }
  for (const match of html.matchAll(/\b(?:href|src|component-url|renderer-url)="([^"]+)"/g)) {
    const href = match[1].replaceAll("&amp;", "&");
    const url = new URL(href, page);
    if (url.origin !== host) continue;
    const publicPath = resolve(root, url.pathname.slice(1) + (url.pathname.endsWith("/") ? "index.html" : ""));
    const linkedPage = pages.get(publicPath);
    if (!checked.has(publicPath)) checked.set(publicPath, Boolean(linkedPage) || await exists(publicPath));
    if (!checked.get(publicPath)) broken.push(`${documentPath} → ${href}`);
    const fragment = url.hash.slice(1).split(":~:", 1)[0];
    if (linkedPage && fragment && fragment.toLowerCase() !== "top") {
      checkedAnchors++;
      if (!linkedPage.anchors.has(decodeURIComponent(fragment))) {
        broken.push(`${documentPath} → ${href} (missing anchor)`);
      }
    }
  }
}

if (broken.length > 0) throw new Error(`Missing links or assets in the combined preview:\n${broken.join("\n")}`);
console.log(`Checked ${pages.size} HTML pages, ${checked.size} local paths and assets, and ${checkedAnchors} fragment links in the combined preview.`);
