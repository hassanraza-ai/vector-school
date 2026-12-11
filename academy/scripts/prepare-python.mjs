import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { access, mkdir, mkdtemp, readFile, rename, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";

const version = "314.0.8";
const sha256 = "ff3e5f9d9bc8e98ff30b99515535fc24d375994f47a978c61975d653e162ca37";
const filename = `pyodide-core-${version}.tar.bz2`;
const url = `https://github.com/pyodide/pyodide/releases/download/${version}/${filename}`;
const destination = "public/python-runtime";
const checksumPath = join(destination, ".release");
const files = ["pyodide.mjs", "pyodide.asm.mjs", "pyodide.asm.wasm", "python_stdlib.zip", "pyodide-lock.json"];

async function prepared() {
  try {
    if (await readFile(checksumPath, "utf8") !== sha256) return false;
    await Promise.all(files.map(file => access(join(destination, file))));
    return true;
  } catch (error) {
    if (error.code === "ENOENT") return false;
    throw error;
  }
}

if (!await prepared()) {
  await mkdir(".astro", { recursive: true });
  const temporary = await mkdtemp(".astro/python-runtime-");
  try {
    const archive = process.env.ACADEMY_PYTHON_ARCHIVE ?? join(temporary, filename);
    if (!process.env.ACADEMY_PYTHON_ARCHIVE) {
      const response = await fetch(url, { signal: AbortSignal.timeout(180000) });
      if (!response.ok) throw new Error(`Could not fetch Pyodide ${version} (HTTP ${response.status}).`);
      await writeFile(archive, Buffer.from(await response.arrayBuffer()));
    }
    const actual = createHash("sha256").update(await readFile(archive)).digest("hex");
    if (actual !== sha256) throw new Error(`Checksum mismatch for ${filename}.`);
    const output = join(temporary, "runtime");
    await mkdir(output);
    execFileSync("tar", ["-xjf", archive, "-C", output, "--strip-components=1", ...files.map(file => `pyodide/${file}`)]);
    await writeFile(join(output, ".release"), sha256);
    await mkdir(destination, { recursive: true });
    for (const file of files) {
      await rename(join(output, file), join(destination, file));
    }
    await rename(join(output, ".release"), checksumPath);
    console.log(`Prepared Pyodide ${version} for on-demand exercises.`);
  } finally {
    await rm(temporary, { recursive: true, force: true });
  }
}
