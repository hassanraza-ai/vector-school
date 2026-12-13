import { readFile } from "node:fs/promises";
import { zipSync } from "fflate";
import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { portfolioKit } from "../../lib/portfolio-kit";
import { fieldwork } from "../../lib/fieldwork";

import { starters } from "../../lib/starter-files";

export async function getStaticPaths() {
  const projects = await getCollection("projects");
  return [
    ...Object.entries(starters).map(([starter, files]) => ({ params: { starter }, props: { files } })),
    ...projects.map(project => ({ params: { starter: project.data.path.id + "-portfolio" }, props: { project } })),
  ];
}

async function originalStarter(starter: string, files: string[]) {
  const entries = await Promise.all(files.map(async file =>
    [`${starter}/${file}`, await readFile(`starter-projects/${starter}/${file}`)] as const,
  ));
  entries.push([`${starter}/LICENSE`, await readFile("../LICENSE")]);
  return Object.fromEntries(entries);
}

export const GET: APIRoute = async ({ params, props }) => {
  const contents = props.project
    ? await portfolioKit(props.project, fieldwork[props.project.data.path.id])
    : await originalStarter(params.starter!, props.files);
  const archive = zipSync(contents, { mtime: new Date(2000, 0, 1) });
  return new Response(new Uint8Array(archive), { headers: { "Content-Type": "application/zip" } });
};
