import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { english, translationCandidate } from "../src/lib/translations.ts";

// Synthetic inputs confined to a disposable root. No release in src/translations.
export function fixture() {
  const directory = mkdtempSync(join(tmpdir(), "academy-i18n-"));
  const root = join(directory, "src");
  const ar = join(root, "translations/ar");
  const sources = join(root, "content/lessons");
  mkdirSync(ar, { recursive: true });
  mkdirSync(sources, { recursive: true });
  const source = join(sources, "intro.mdx");
  writeFileSync(source, "---\nversion: 1.0.0\ntitle: First lesson\nconcepts: [loss, momentum]\n---\nEnglish.");
  writeFileSync(join(sources, "next.mdx"), "---\nversion: 1.0.0\ntitle: Second lesson\nconcepts: [loss]\n---\nNext.");
  const body = join(ar, "intro.mdx");
  writeFileSync(body, "## تمرين\n\nاحسب `loss = 2 + 3`");
  const catalog = {
    name: "العربية",
    labels: { ...english, lessons: "الدروس", glossary: "المصطلحات", navigation: "التنقل" },
    lessons: { intro: { version: "1.0.0", title: "الدرس الأول", summary: "احسب الخسارة" } },
    terms: { loss: { name: "الخسارة", definition: "مقياس الخطأ", example: "مثال" } },
  };
  const save = () => writeFileSync(join(ar, "catalog.json"), JSON.stringify(catalog));
  save();
  const release = overrides => writeFileSync(join(ar, "release.json"), JSON.stringify({
    humanReviewed: true, reviewer: "Test Fixture", reviewedOn: "2000-01-01",
    evidence: "https://review.invalid/test",
    sha256: translationCandidate("ar", root).sha256, ...overrides,
  }));
  return { directory, root, source, body, catalog, save, release };
}
