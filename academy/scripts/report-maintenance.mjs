import { readdirSync, readFileSync } from "node:fs";
import { parseFrontmatter } from "astro/markdown";
import { sourceRegister } from "../src/lib/source-register.ts";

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

export function report(asOf, paths, modules, lessons, register) {
  date(asOf);
  const byPath = new Map(paths.map(({ id, title, owner, ownerAcceptance, sources }) => [id, {
    id, title, owner: owner?.trim() || null, ownerAcceptance: ownerAcceptance || null,
    ownershipPending: !owner?.trim() || !ownerAcceptance, lessons: [], sources: new Set(sources.map(s => s.id)),
  }]));
  const parents = new Map(modules.map(m => [m.id, m.path]));
  for (const { id, module, status, version, lastReviewed, reviewers, sources } of lessons) {
    const path = byPath.get(parents.get(module));
    if (!path) throw Error(`Missing path for ${id}`);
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
      return { id, nextReview, stale: date(nextReview) <= asOf, reviewPending: !review?.reviewer };
    });
    const items = [...path.lessons, ...path.sources];
    path.stale = items.some(item => item.stale);
    path.nextReview = items.map(item => item.nextReview).filter(Boolean).sort()[0] ?? null;
    path.awaitingReview = path.lessons.filter(item => item.reviewPending).length;
  }
  return { asOf, paths: [...byPath.values()] };
}

if (import.meta.main) {
  if (process.argv.length > 3) throw Error("Usage: node scripts/report-maintenance.mjs [YYYY-MM-DD]");
  const asOf = process.argv[2] ?? new Date().toISOString().slice(0, 10);
  console.log(JSON.stringify(report(asOf, collection("paths"), collection("modules"), collection("lessons"), sourceRegister), null, 2));
}
