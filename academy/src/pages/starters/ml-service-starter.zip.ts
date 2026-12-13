import { readFile } from "node:fs/promises";
import { zipSync } from "fflate";
import type { APIRoute } from "astro";

import { serviceFiles as files } from "../../lib/starter-files";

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
