import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { gzipSync } from "node:zlib";
import { isAccountAuthAsset } from "../src/lib/account-auth-config.mjs";

const assets = resolve("dist/_astro");
const files = (await readdir(assets)).filter(name => name.endsWith(".js"));
const scene = files.filter(name => name.startsWith("LabScenes."));
assert.equal(scene.length, 1, "Expected one lazy 3D scene entry point.");
const sceneSources = await readFile(join(assets, scene[0]), "utf8");
const sceneImports = new Set([...sceneSources.matchAll(/(?:from|import)\s*["']\.\/([^"']+\.js)["']/g)].map(match => match[1]));
const threeHeavy = files.filter(name => /^(?:three[.-]|react-three[.-])/.test(name) || (sceneImports.has(name) && /(?:WebGLRenderer|threejs)/i.test(name)));
const sceneFiles = new Set([...scene, ...threeHeavy]);
const sizes = await Promise.all(files.map(async name => [name, gzipSync(await readFile(join(assets, name))).length]));
const sceneBytes = sizes.filter(([name]) => sceneFiles.has(name)).reduce((total, [, bytes]) => total + bytes, 0);
const authBytes = sizes.filter(([name]) => isAccountAuthAsset(name)).reduce((total, [, bytes]) => total + bytes, 0);
const generalBytes = sizes.filter(([name]) => !sceneFiles.has(name) && !isAccountAuthAsset(name)).reduce((total, [, bytes]) => total + bytes, 0);

console.log(`Non-3D JavaScript across the academy: ${(generalBytes / 1024).toFixed(1)} KiB gzipped.`);
console.log(`Lazy 3D JavaScript: ${(sceneBytes / 1024).toFixed(1)} KiB gzipped.`);
if (authBytes) console.log(`Optional account JavaScript: ${(authBytes / 1024).toFixed(1)} KiB gzipped.`);
assert.ok(generalBytes < 150 * 1024, "Non-3D JavaScript exceeds 150 KiB gzipped.");
assert.ok(sceneBytes < 500 * 1024, "Lazy 3D JavaScript exceeds 500 KiB gzipped.");
assert.ok(authBytes < 100 * 1024, "Optional account JavaScript exceeds 100 KiB gzipped.");
