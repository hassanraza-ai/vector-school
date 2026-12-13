import { readdirSync, readFileSync } from "node:fs";
import { parseFrontmatter } from "astro/markdown";
import { validateCertificates } from "../src/lib/certificates.ts";
import registry from "../src/content/certificates.json" with { type: "json" };
import { sourceRegister } from "../src/lib/source-register.ts";
import { experiments } from "../src/lib/preview-experiments.ts";
import { assessMaintenance } from "./maintenance-records.mjs";

function collection(name) {
  const directory = new URL(`../src/content/${name}/`, import.meta.url);
  return readdirSync(directory).filter(file => /\.mdx?$/.test(file)).sort().map(file => {
    const { frontmatter } = parseFrontmatter(readFileSync(new URL(file, directory), "utf8"));
    return { ...frontmatter, id: file.replace(/\.mdx?$/, "") };
  });
}

function date(value) {
  if (!/^\d{4}-\d\d-\d\d$/.test(value) || !Number.isFinite(Date.parse(value)) ||
      new Date(value).toISOString().slice(0, 10) !== value) throw Error(`Invalid date: ${value}`);
  return value;
}

function dueDate(last, months) {
  const day = new Date(date(last));
  const end = new Date(day);
  end.setUTCMonth(day.getUTCMonth() + months + 1, 0);
  end.setUTCDate(Math.min(day.getUTCDate(), end.getUTCDate()));
  return end.toISOString().slice(0, 10);
}

function interval(module, path) {
  if (["genai", "nlp", "agents", "media"].includes(path)) return 3;
  if (["mlops", "safety", "domain"].includes(path)) return 6;
  if (["ai-tools", "deep-attention"].includes(module)) return 3;
  if (["ml-deployment", "ai-use-case-audit"].includes(module)) return 6;
  if (["ai-literacy", "representations"].includes(module)) return 24;
  return 12;
}

export function report(asOf, paths, modules, lessons, register, records, previews = {}) {
  const labs = Object.entries(previews).map(([id, { title }]) => ({
    id, title, path: null, owner: null, ownershipPending: true,
  }));
  date(asOf);
  const byPath = new Map(paths.map(({ id, title, owner, ownerAcceptance, sources }) => [id, {
    id, title, owner: owner?.trim() || null, ownerAcceptance: ownerAcceptance?.trim() || null,
    ownershipPending: !owner?.trim() || !ownerAcceptance?.trim(), lessons: [], sources: new Set(sources.map(s => s.id)),
  }]));
  const parents = new Map(modules.map(m => [m.id, m.path]));
  for (const { id, module, status, version, lastReviewed, reviewers, sources, lab } of lessons) {
    const path = byPath.get(parents.get(module));
    if (!path) throw Error(`Missing path for ${id}`);
    if (lab) labs.push({ id, title: lab.title, path: path.id, version, owner: null, ownershipPending: true });
    const months = interval(module, path.id);
    const reviewed = status === "reviewed" && lastReviewed && reviewers?.some(name => name.trim());
    const nextReview = reviewed ? dueDate(lastReviewed, months) : null;
    if (reviewed && lastReviewed > asOf) throw Error(`Future review for ${id}`);
    path.lessons.push({ id, version, status, months, lastReviewed: reviewed ? lastReviewed : null,
      reviewers: reviewed ? reviewers : [], nextReview, reviewPending: !reviewed, stale: nextReview !== null && nextReview <= asOf });
    for (const source of sources) path.sources.add(source.id);
  }
  for (const path of byPath.values()) {
    path.sources = [...path.sources].sort().map(id => {
      if (!Object.hasOwn(register, id)) throw Error(`Missing source ${id}`);
      const { nextReview, review } = register[id];
      return { id, nextReview, stale: date(nextReview) <= asOf, reviewPending: !review?.reviewer?.trim() || !review.date || date(review.date) > asOf };
    });
    const items = [...path.lessons, ...path.sources];
    path.stale = items.some(item => item.stale);
    path.nextReview = items.map(item => item.nextReview).filter(Boolean).sort()[0] ?? null;
    path.awaitingReview = path.lessons.filter(item => item.reviewPending).length;
  }
  return assessMaintenance({ asOf, paths: [...byPath.values()], labs }, records);
}

// Count each attested issue once, independently of visits to the verifier.
export function certificateCounts(records, pathIds, asOf) {
  date(asOf);
  const counts = new Map();
  for (const record of validateCertificates(records, pathIds)) {
    if (record.status !== "issued" || record.issuedOn > asOf) continue;
    counts.set(record.pathId, (counts.get(record.pathId) ?? 0) + 1);
  }
  return Array.from(counts, ([pathId, count]) => ({ event: { name: "certificate_issued", pathId }, count }));
}

if (import.meta.main) {
  const args = process.argv.slice(2);
  const local = args.at(-1) === "--private";
  if (local) args.pop();
  if (args.length > 1) throw Error("Usage: node scripts/report-maintenance.mjs [YYYY-MM-DD] [--private]");
  const asOf = args[0] ?? new Date().toISOString().slice(0, 10);
  let records;
  if (local) {
    try {
      records = JSON.parse(readFileSync(0, "utf8"));
    } catch {
      throw Error("Expected private JSON on standard input");
    }
  }
  const previews = {
    "tensor-explorer": { title: "Tensor Explorer" },
    backpropagation: { title: "Backpropagation" },
    "decision-boundary-practice": { title: "Decision Boundary" },
    ...experiments,
  };
  const result = report(asOf, collection("paths"), collection("modules"), collection("lessons"),
    sourceRegister, records, previews);
  result.certificateCounts = certificateCounts(registry, new Set(result.paths.map(path => path.id)), asOf);
  console.log(JSON.stringify(result, null, 2));
}
