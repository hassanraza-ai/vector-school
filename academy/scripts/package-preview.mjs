import { copyFile, cp, mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const source = resolve("..");
const output = resolve(".preview/vector-school");
const entry = await readFile(resolve(source, "index.html"), "utf8");
const assets = [...entry.matchAll(/(?:src|href)="\.\/([^"]+)"/g)].map(match => match[1]);

await mkdir(output, { recursive: true });
for (const file of new Set(["index.html", "workshop-runner.html", "LICENSE", "docs", ...assets])) {
  await cp(resolve(source, file), resolve(output, file), { recursive: true });
}
if (process.env.ACADEMY_BASE_PATH && process.env.ACADEMY_BASE_PATH !== "/vector-school/academy") {
  throw new Error("Build with the default academy base path before packaging the combined preview.");
}
await cp("dist", resolve(output, "academy"), { recursive: true });
await copyFile("dist/404.html", resolve(output, "404.html"));
await writeFile(resolve(output, ".nojekyll"), "");
console.log("Combined preview staged at .preview/vector-school/");
