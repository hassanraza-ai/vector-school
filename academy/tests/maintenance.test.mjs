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

const assignment = { name: "fixture", accepted: "2026-01-01", evidence: "private-reference" };
const review = { reviewer: "fixture", date: "2026-12-01", evidence: "private-reference" };
const costs = {
  month: "2026-11", phase: "mvp", evidence: "private-reference",
  maintainerHours: 12, reviewHours: 4.5, reviewCapacityHours: 4,
  cents: { pages: 100, domains: 1000, analytics: 500, accounts: 200, media: 800, ci: 300, design: 100 },
};

function snapshot(records) {
  return report("2026-12-12", paths, [{ id: "module", path: "course" }], [{
    id: "example", module: "module", status: "preview", sources: [], lab: { title: "Example" },
  }], sources, records);
}

test("monthly ledger compares exact cash totals to each phase and retains overcommitted review hours", () => {
  assert.deepEqual(snapshot().costs.months, []);
  const result = snapshot({ months: [costs, { ...costs, month: "2026-10", phase: "growth" }] });
  assert.deepEqual(result.costs.months.map(m => [m.month, m.totalCents, m.comparison, m.reviewHoursRemaining]),
    [["2026-10", 3000, "within", -0.5], ["2026-11", 3000, "within", -0.5]]);
  for (const [phase, pages, expected] of [["growth", 99, "below"], ["growth", 22100, "within"],
    ["growth", 22101, "above"], ["mvp", 101, "above"]]) {
    const row = { ...costs, phase, cents: { ...costs.cents, pages } };
    assert.equal(snapshot({ months: [row] }).costs.months[0].comparison, expected);
  }
  assert.ok(!JSON.stringify(result).includes("private-reference"));
});

test("path and lab decisions are independent of lesson status and reviewer commitments", () => {
  const completion = { targetPercent: 30, cohorts: [
    { end: "2026-09-30", starts: 10, completions: 1 }, { end: "2026-10-31", starts: 10, completions: 2 },
  ] };
  const records = {
    paths: { course: { owner: assignment, review: { ...review, checks: {
      distinct: "issue", assessment: "issue", completion,
    } } } },
    labs: { example: { sme: assignment, review: { ...review, checks: {
      transfer: "issue", alternatives: "issue", mobile: "issue",
    } } } },
  };
  const { paths: [path], labs: [lab] } = snapshot(records);
  assert.equal(path.owner, assignment.name);
  assert.equal(path.awaitingReview, 1);
  assert.deepEqual(path.triggers, ["missingReviewer", "distinct", "assessment", "completion"]);
  assert.equal(lab.assignedReviewer, assignment.name);
  assert.deepEqual(lab.triggers, ["missingOwner", "transfer", "alternatives", "mobile"]);
  completion.cohorts[1].completions = 3;
  assert.deepEqual(snapshot(records).paths[0].passedChecks, ["completion"]);
  assert.deepEqual(snapshot().labs[0].pendingChecks, ["transfer", "alternatives", "mobile"]);
  assert.ok(calendar("ai-tools", "2024-11-30").triggers.includes("stale"));
  completion.targetPercent = 16.1;
  Object.assign(completion.cohorts[1], { starts: 1000, completions: 161 });
  assert.deepEqual(snapshot(records).paths[0].passedChecks, ["completion"]);
  completion.cohorts[1].end = "2026-12-02";
  assert.throws(() => snapshot(records), /after review/);
});

test("reject untraceable assignments, unknown IDs, malformed reviews and incomplete cost records", () => {
  for (const input of [
    { paths: { course: { owner: { ...assignment, evidence: " " } } } },
    { labs: { example: { sme: { ...assignment, accepted: "2026-12-13" } } } },
    { paths: { unknown: {} } }, { labs: { course: {} } },
    { labs: { example: { review: { ...review, checks: { mobile: true } } } } },
    { months: [costs, costs] }, { months: [{ ...costs, month: "2027-01" }] },
    { months: [{ ...costs, reviewHours: 13 }] },
    ...[undefined, -1, 0.5].map(ci => ({ months: [{ ...costs, cents: { ...costs.cents, ci } }] })),
  ]) assert.throws(() => snapshot(input), /maintenance|month|Future/);
});

test("only explicit private mode reads stdin and evidence references stay out of reports", () => {
  const script = fileURLToPath(new URL("../scripts/report-maintenance.mjs", import.meta.url));
  const input = JSON.stringify({ labs: { "tensor-explorer": { owner: assignment } }, months: [costs] });
  for (const args of [[], ["--private"]]) {
    const output = execFileSync(process.execPath, [script, "2026-12-12", ...args], { input, encoding: "utf8" });
    assert.ok(!output.includes("private-reference"));
    const { labs, costs } = JSON.parse(output);
    assert.equal(labs.length, 12);
    assert.equal(labs.find(lab => lab.id === "gradient-descent").path, "machine-learning-engineer");
    assert.equal(labs.find(lab => lab.id === "tensor-explorer").ownershipPending, !args.length);
    assert.equal(costs.months.length, args.length);
  }
});

test("invalid private input does not echo evidence or unknown keys", () => {
  const script = fileURLToPath(new URL("../scripts/report-maintenance.mjs", import.meta.url));
  for (const input of ['{"private-reference":', JSON.stringify({ months: [{ ...costs, "private-reference": true }] })]) {
    assert.throws(() => execFileSync(process.execPath, [script, "--private"], {
      input, encoding: "utf8", stdio: "pipe",
    }), error => {
      assert.equal(error.stdout, "");
      assert.match(error.stderr, /Expected private JSON|Invalid maintenance records/);
      assert.doesNotMatch(error.stderr, /private-reference/);
      return true;
    });
  }
});
