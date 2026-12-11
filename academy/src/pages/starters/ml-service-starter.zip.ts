import { readFile } from "node:fs/promises";
import { zipSync } from "fflate";
import type { APIRoute } from "astro";

const files = [
  "../LICENSE",
  "starter-projects/ml-service/.gitignore",
  "starter-projects/ml-service/README.md",
  "starter-projects/ml-service/test_service.py",
  "public/starters/inspection-evaluation.ipynb",
  "public/starters/synthetic-inspection.csv",
  "public/starters/python/requirements.txt",
  "public/starters/python/evaluate_capstone.py",
  "public/starters/python/inspection_models.py",
  "public/starters/python/inspection_service.py",
  "public/starters/python/monitor_inspection.py",
];

export const GET: APIRoute = async () => {
  const entries = await Promise.all(files.map(async file => [
    `ml-service-starter/${file.slice(file.lastIndexOf("/") + 1)}`,
    await readFile(file),
  ] as const));
  const archive = zipSync(Object.fromEntries(entries), { mtime: new Date(2000, 0, 1) });
  return new Response(new Uint8Array(archive), {
    headers: { "Content-Type": "application/zip" },
  });
};
