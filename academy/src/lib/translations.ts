import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { z } from "astro/zod";
import { glossary } from "./glossary.ts";

export const english = {
  skip: "Skip to content", navigation: "Main navigation", lessons: "Lessons",
  paths: "Learning paths", projects: "Projects", glossary: "Glossary", search: "Search",
  progress: "My progress", resume: "Resume", original: "Original school",
  source: "English lesson, practice and sources", related: "Related concepts",
  fallback: "Items marked EN open or appear in English.",
};
const text = z.string().trim().min(1);
const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const catalogSchema = z.strictObject({
  name: text,
  labels: z.record(z.enum(Object.keys(english) as [keyof typeof english, ...(keyof typeof english)[]]), text),
  lessons: z.record(slug, z.strictObject({ title: text, summary: text, version: text })),
  terms: z.record(slug, z.strictObject({ name: text, definition: text, example: text })),
});
const approvalSchema = z.strictObject({
  humanReviewed: z.literal(true),
  reviewer: text.regex(/\p{L}/u).refine(name => !/^(?:pending|unknown|tbd|n\/a)$/i.test(name)),
  reviewedOn: z.iso.date().refine(date => date <= new Date().toISOString().slice(0, 10)),
  evidence: z.url({ protocol: /^https$/ }).refine(link => {
    const url = new URL(link);
    return !url.username && !url.password && Boolean(url.hostname);
  }),
  sha256: z.string().regex(/^[a-f0-9]{64}$/),
});

function read(path: string) {
  return readFileSync(path, "utf8").replaceAll("\r\n", "\n");
}

export function translationCandidate(lang: string, root = "src") {
  if (!/^[a-z]{2,3}(?:-[A-Z][a-z]{3})?(?:-[A-Z]{2})?$/.test(lang) ||
      new Intl.Locale(lang).baseName !== lang || lang.split("-")[0] === "en") {
    throw new Error("Expected a canonical non-English language tag");
  }
  const directory = join(root, "translations", lang);
  const raw = read(join(directory, "catalog.json"));
  const catalog = catalogSchema.parse(JSON.parse(raw));
  const digest = createHash("sha256").update(JSON.stringify([lang, english, raw]));
  for (const [id, lesson] of Object.entries(catalog.lessons)) {
    const source = read(join(root, "content", "lessons", id + ".mdx"));
    const version = source.split("\n---\n")[0].match(/^version:\s*([\d.]+)\s*$/m)?.[1];
    if (lesson.version !== version) throw new Error(`Stale source version for ${lang}/${id}`);
    const body = read(join(directory, id + ".mdx"));
    if (!body.trim()) throw new Error(`Missing translation for ${lang}/${id}`);
    digest.update(JSON.stringify([id, source, body]));
  }
  for (const id of Object.keys(catalog.terms)) {
    if (!Object.hasOwn(glossary, id)) throw new Error(`Unknown glossary term ${id}`);
    digest.update(JSON.stringify([id, glossary[id as keyof typeof glossary]]));
  }
  const locale = new Intl.Locale(lang) as Intl.Locale & { getTextInfo(): { direction: "ltr" | "rtl" } };
  return { ...catalog, lang, dir: locale.getTextInfo().direction, sha256: digest.digest("hex") };
}
export type Translation = ReturnType<typeof translationCandidate>;

export function publishedTranslations(root = "src"): Translation[] {
  const base = join(root, "translations");
  if (!existsSync(base)) return [];
  return readdirSync(base).sort().flatMap(lang => {
    const release = join(base, lang, "release.json");
    if (!existsSync(release)) return [];
    const approval = approvalSchema.parse(JSON.parse(read(release)));
    const candidate = translationCandidate(lang, root);
    if (approval.sha256 !== candidate.sha256) throw new Error(`Review out of date for ${lang}`);
    return [candidate];
  });
}

export function translatedRoute(pack: Translation, path = "") {
  if (!path || path === "glossary" || (path.startsWith("lessons/") && Object.hasOwn(pack.lessons, path.slice(8)))) {
    return ["translations", pack.lang, path].filter(Boolean).join("/");
  }
  return path;
}
