import { readFile } from "node:fs/promises";
import { basename } from "node:path";
import type { CollectionEntry } from "astro:content";
import { serviceFiles, starters } from "./starter-files";
import type { Fieldwork } from "./fieldwork/types";

// These names are the commands printed in the packets. Keep the executable
// and the teaching copy in sync by extracting from the same Markdown.
const programs: Record<string, string> = {
  agents: "gallery.py", architect: "replay.py", dataeng: "feed.py", edge: "sorter.py",
  genai: "desk.py", media: "beacon.py", mlops: "rehearsal.py", nlp: "trial.py",
  research: "study.py", robotics: "dock.py", vision: "inspector.py",
};

async function starterFiles(path: string, file: string) {
  const entries: Record<string, Uint8Array> = {};
  if (file.endsWith(".zip")) {
    const key = file.slice(0, -4);
    const files = key === "ml-service-starter" ? serviceFiles :
      starters[key as keyof typeof starters].map(name => `starter-projects/${key}/${name}`);
    for (const source of files) entries[basename(source)] = await readFile(source);
    return entries;
  }

  const packet = await readFile(`public/starters/${file}`);
  entries["README.md"] = packet;
  const code = [...packet.toString().matchAll(/^```python\r?\n([\s\S]*?)^```\r?$/gm)];
  const script = programs[path];
  if (code.length !== (script ? 1 : 0)) throw Error(`Unexpected Python blocks in ${file}`);
  if (script) entries[script] = Buffer.from(code[0][1]);

  if (path === "domain") {
    const batches = [...packet.toString().matchAll(/^```csv\r?\n([\s\S]*?)^```\r?$/gm)];
    if (batches.length !== 3) throw Error("Domain study needs three CSV batches.");
    ["tuning", "indoor", "outdoor"].forEach((name, i) => {
      entries[name + ".csv"] = Buffer.from(batches[i][1]);
    });
  }
  return entries;
}

export async function portfolioKit(project: CollectionEntry<"projects">, guide: Fieldwork) {
  const { path: { id }, title, summary, starter, rubric } = project.data;
  const { exercise } = guide;
  const files = await starterFiles(id, starter);
  const root = id + "-portfolio";
  const contents: Record<string, Uint8Array> = {};
  for (const [name, data] of Object.entries(files)) contents[root + "/starter/" + name] = data;
  contents[root + "/LICENSE"] = await readFile("../LICENSE");
  const add = (name: string, paragraphs: string[]) => {
    contents[root + "/" + name] = Buffer.from(paragraphs.join("\n\n") + "\n");
  };
  const steps = (items: string[]) => items.map((step, i) => `${i + 1}. ${step}`).join("\n");

  add("README.md", [
    "# " + title, summary,
    "## First run",
    "Open starter/README.md and work in a copy of the starter folder." +
      (programs[id] ? ` The Python code is already saved as ${programs[id]}. Run it from that folder.` : ""),
    "Record the versions, original inputs and exact steps in EVIDENCE.md. Check your work against the rubric before you change the starter. Keep the packet private unless you decide to share a sanitized copy.",
    "## Independent challenge", "Try CHALLENGE.md before reading SOLUTION.md.",
    "## Portfolio milestones", "These are separate from your capstone score. Record your inputs, decision and supporting calculations for each.", steps(guide.portfolio),
  ]);
  add("CHALLENGE.md", ["# " + exercise.title, exercise.setup, steps(exercise.tasks),
    "## Change one assumption", exercise.extension]);
  add("SOLUTION.md", ["# " + exercise.title, exercise.result, exercise.explanation,
    "## Check the changed assumption", exercise.extensionAnswer]);
  add("EVIDENCE.md", [
    "# " + title, "## Reproduction log",
    "- Working copy and input version\n- Tools and versions\n- Steps or commands\n- Expected and observed results\n- Failure case and fallback",
    "## Self-assessment", "Choose one level per criterion. Cite a specific file, calculation or observation that supports it.",
    ...rubric.flatMap(row => [
      "### " + row.criterion,
      ["emerging", "developing", "proficient", "exemplary"].map(level =>
        `- [ ] ${level} — ${row[level as "emerging" | "developing" | "proficient" | "exemplary"]}`).join("\n"),
      "Evidence and next change",
    ]),
    "## Reflection", "Which result changed your mind? What is the smallest new test that could reverse your decision?",
  ]);
  return contents;
}
