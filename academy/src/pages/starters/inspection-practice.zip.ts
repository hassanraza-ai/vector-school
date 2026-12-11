import { readFile } from "node:fs/promises";
import { zipSync } from "fflate";
import type { APIRoute } from "astro";

const files = {
  "inspection-practice.ipynb": "starter-projects/inspection-practice/inspection-practice.ipynb",
  "frame_inspection.py": "public/starters/python/frame_inspection.py",
  "split_inspection.py": "public/starters/python/split_inspection.py",
  "synthetic-inspection.csv": "public/starters/synthetic-inspection.csv",
  LICENSE: "../LICENSE",
};

export const GET: APIRoute = async () => {
  const entries = await Promise.all(Object.entries(files).map(async ([name, path]) =>
    [`inspection-practice/${name}`, await readFile(path)] as const));
  const archive = zipSync(Object.fromEntries(entries), { mtime: new Date(2000, 0, 1) });
  return new Response(new Uint8Array(archive), { headers: { "Content-Type": "application/zip" } });
};
