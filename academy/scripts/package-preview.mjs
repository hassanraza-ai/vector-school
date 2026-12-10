import { copyFile, cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const source = resolve("..");
const output = resolve(".preview/vector-school");
const entry = await readFile(resolve(source, "index.html"), "utf8");
const assets = [...entry.matchAll(/(?:src|href)="\.\/([^"]+)"/g)].map(match => match[1]);

if (process.env.ACADEMY_BASE_PATH && process.env.ACADEMY_BASE_PATH.replace(/\/$/, "") !== "/vector-school/academy") {
  throw new Error("Build with the default academy base path before packaging the combined preview.");
}
const academyHome = await readFile("dist/index.html", "utf8");
if (!academyHome.includes('href="/vector-school/academy/')) {
  throw new Error("The static build uses a different base path. Rebuild with the default before packaging.");
}

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
for (const file of new Set(["index.html", "workshop-runner.html", "LICENSE", "docs", ...assets])) {
  await cp(resolve(source, file), resolve(output, file), { recursive: true });
}
await cp("dist", resolve(output, "academy"), {
  recursive: true,
  filter: path => !path.split(/[\\/]/).includes("__pycache__") && !path.endsWith(".pyc"),
});
await copyFile("dist/404.html", resolve(output, "404.html"));
await writeFile(resolve(output, ".nojekyll"), "");
console.log("Combined preview staged at .preview/vector-school/");
