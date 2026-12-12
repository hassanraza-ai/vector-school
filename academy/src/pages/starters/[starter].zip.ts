import { readFile } from "node:fs/promises";
import { zipSync } from "fflate";
import type { APIRoute } from "astro";

const starters = {
  "analytics-study": [
    "README.md", "arrivals.csv", "bus-reliability.ipynb", "evaluate_arrivals.py",
    "join-arrivals.sql", "reserved-arrivals.csv", "summarize_arrivals.py",
  ],
  "deep-model-evaluation": ["README.md", "benchmark_stripes.py", "requirements.txt", "stripe_inspection.py", "train_stripes.py"],
};

export function getStaticPaths() {
  return Object.entries(starters).map(([starter, files]) => ({
    params: { starter },
    props: { files },
  }));
}

export const GET: APIRoute = async ({ params, props }) => {
  const { starter } = params;
  const files: string[] = props.files;
  const entries = await Promise.all(files.map(async file =>
    [`${starter}/${file}`, await readFile(`starter-projects/${starter}/${file}`)] as const,
  ));
  entries.push([`${starter}/LICENSE`, await readFile("../LICENSE")]);
  const archive = zipSync(Object.fromEntries(entries), { mtime: new Date(2000, 0, 1) });
  return new Response(new Uint8Array(archive), { headers: { "Content-Type": "application/zip" } });
};
