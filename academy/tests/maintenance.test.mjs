import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { test } from "node:test";
import { report } from "../scripts/report-maintenance.mjs";

const paths = [{ id: "course", sources: [{ id: "overview" }] }];
const sources = { overview: { nextReview: "2028-01-15" }, book: { nextReview: "2027-12-31" } };
function calendar(module, asOf, fields = {}) {
  return report(asOf, paths, [{ id: module, path: "course" }], [{
    id: "example", module, status: "reviewed", lastReviewed: "2024-08-31", reviewers: ["fixture"],
    sources: [{ id: "overview" }, { id: "book" }], ...fields,
  }], sources).paths[0];
}

test("reviews use calendar months and flag the due day, including leap and short months", () => {
  for (const [module, due] of [["ai-tools", "2024-11-30"], ["ml-deployment", "2025-02-28"],
    ["ml-evaluation", "2025-08-31"], ["representations", "2026-08-31"]]) {
    const path = calendar(module, due);
    assert.equal(path.nextReview, due);
    assert.equal(path.stale, true);
  }
  assert.equal(calendar("ai-tools", "2024-11-29").stale, false);
  assert.equal(calendar("ml-deployment", "2024-02-29", { lastReviewed: "2023-08-31" }).nextReview, "2024-02-29");
});

test("fast-moving technical paths use shorter review intervals", () => {
  for (const [id, months] of [["genai", 3], ["nlp", 3], ["mlops", 6], ["research", 12]]) {
    const result = report("2026-12-12", [{ id, sources: [] }], [{ id: "section", path: id }],
      [{ id: "lesson", module: "section", status: "preview", sources: [] }], {});
    assert.equal(result.paths[0].lessons[0].months, months);
  }
});

test("pending review and ownership remain distinct from stale sources and duplicate references", () => {
  const path = calendar("ai-tools", "2027-12-31", { status: "preview" });
  assert.equal(path.ownershipPending, true);
  assert.equal(path.awaitingReview, 1);
  assert.equal(path.lessons[0].nextReview, null);
  assert.equal(path.lessons[0].stale, false);
  assert.equal(path.sources.length, 2);
  assert.equal(path.sources[0].reviewPending, true);
  assert.equal(path.stale, true);
  assert.equal(calendar("ai-tools", "2024-12-31", { reviewers: [] }).awaitingReview, 1);
  assert.throws(() => calendar("ai-tools", "2025-02-29"), /Invalid date/);
  assert.throws(() => calendar("ai-tools", "2024-01-01"), /Future review/);
  assert.throws(() => calendar("ai-tools", "2024-12-31", { sources: [{ id: "unknown" }] }), /Missing source/);
});

test("CLI reads real frontmatter and resolves lesson and path citations from another directory", () => {
  const script = fileURLToPath(new URL("../scripts/report-maintenance.mjs", import.meta.url));
  const result = JSON.parse(execFileSync(process.execPath, [script, "2099-12-31"], { cwd: new URL("../../", import.meta.url) }));
  const path = result.paths.find(path => path.id === "deep-learning");
  assert.ok(path.lessons.some(lesson => lesson.id === "trace-image-axes" && lesson.version));
  assert.ok(path.sources.some(source => source.id === "deep-learning-convolutional-networks" && source.stale));
  assert.ok(path.sources.some(source => source.id === "full-stack-deep-learning"));
});
