import assert from "node:assert/strict";
import { test } from "node:test";
import { appendFileSync, rmSync } from "node:fs";
import { fixture } from "./translation-fixture.mjs";
import { publishedTranslations, translatedRoute, translationCandidate } from "../src/lib/translations.ts";

function setup(t) {
  const data = fixture();
  t.after(() => rmSync(data.directory, { recursive: true, force: true }));
  return data;
}

test("drafts stay private and incomplete review records block release", t => {
  const { root, release } = setup(t);
  assert.deepEqual(publishedTranslations(root), []);
  for (const invalid of [{ humanReviewed: false }, { humanReviewed: undefined }, { reviewer: "" },
    { reviewer: "pending" }, { evidence: "pending" }, { evidence: "http://review.invalid" },
    { evidence: "https://user:pass@review.invalid" }, { reviewedOn: "2999-01-01" }, { sha256: "0".repeat(64) }]) {
    release(invalid);
    assert.throws(() => publishedTranslations(root));
  }
});

test("stable translated routes fall back to English for missing lessons", t => {
  const { root, release } = setup(t);
  release();
  const [pack] = publishedTranslations(root);
  assert.equal(pack.dir, "rtl");
  assert.equal(translatedRoute(pack), "translations/ar");
  assert.equal(translatedRoute(pack, "glossary"), "translations/ar/glossary");
  assert.equal(translatedRoute(pack, "lessons/intro"), "translations/ar/lessons/intro");
  assert.equal(translatedRoute(pack, "lessons/next"), "lessons/next");
});

test("source, translation or label edits invalidate evidence even at the same version", t => {
  const { root, release, source, body, catalog, save } = setup(t);
  for (const path of [source, body]) {
    release();
    appendFileSync(path, "!");
    assert.throws(() => publishedTranslations(root), /out of date/);
  }
  release();
  catalog.labels.skip = "edited";
  save();
  assert.throws(() => publishedTranslations(root), /out of date/);
});

test("rejects missing navigation, unknown IDs, stale versions and unsafe language tags", t => {
  const { root, catalog, save } = setup(t);
  for (const lang of ["en", "../es", "AR", "ar/"]) assert.throws(() => translationCandidate(lang, root));
  for (const [obj, key, value] of [
    [catalog.labels, "glossary", undefined], [catalog.terms, "unknown", catalog.terms.loss],
    [catalog.lessons.intro, "version", "0.9.0"], [catalog.lessons, "../intro", catalog.lessons.intro],
  ]) {
    const prev = obj[key];
    obj[key] = value;
    save();
    assert.throws(() => translationCandidate("ar", root));
    obj[key] = prev;
  }
});

test("Spanish review packet tracks the source versions and glossary IDs", () => {
  const candidate = translationCandidate("es");
  assert.equal(candidate.dir, "ltr");
  assert.equal(candidate.name, "Español");
  for (const lesson of ["what-counts-as-ai", "gradient-descent"]) {
    assert.ok(candidate.lessons[lesson]);
    assert.equal(translatedRoute(candidate, "lessons/" + lesson), "translations/es/lessons/" + lesson);
  }
  assert.ok(Object.keys(candidate.terms).length >= 8);
  assert.match(candidate.sha256, /^[0-9a-f]{64}$/);
});
