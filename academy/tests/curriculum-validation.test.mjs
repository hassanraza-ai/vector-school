import assert from "node:assert/strict";
import { test } from "node:test";
import {
  curriculumId,
  validateLabFallback,
  validatePrerequisiteOrder,
  validatePrerequisites,
  validateReleaseReviews,
  validateSequence,
} from "../src/lib/curriculum-validation.ts";

test("filename IDs cannot collapse into a different record during content loading", () => {
  assert.equal(curriculumId({ entry: "gradient-descent.mdx", data: {} }), "gradient-descent");
  assert.equal(curriculumId({ entry: "ai-tools.md", data: { id: "ai-tools" } }), "ai-tools");
  for (const record of [
    { entry: "AI Tools.md", data: {} },
    { entry: ".mdx", data: {} },
    { entry: "other.md", data: { slug: "ai-tools" } },
    { entry: "other.md", data: { id: "ai-tools" } },
  ]) assert.throws(() => curriculumId(record), /filename as the curriculum ID/);
});

test("ordered records need unique IDs and positive positions", () => {
  const record = { id: "loss", parent: "optimization", order: 1 };
  for (const broken of [{ id: "" }, { parent: " " }, { order: 0 }, { order: 1.5 }]) {
    assert.throws(() => validateSequence([{ ...record, ...broken }]), /Invalid curriculum/);
  }
  assert.throws(() => validateSequence([record, { ...record, parent: "baselines" }]), /Duplicate curriculum ID loss/);
});

test("ordered records can reuse positions in different modules", () => {
  assert.doesNotThrow(() => validateSequence([
    { id: "baseline", parent: "framing", order: 1 },
    { id: "loss", parent: "optimization", order: 1 },
  ]));
  assert.throws(() => validateSequence([
    { id: "loss", parent: "optimization", order: 1 },
    { id: "gradient", parent: "optimization", order: 1 },
  ]), /both use position 1/);
});

test("prerequisites require existing lesson IDs and an acyclic graph", () => {
  assert.doesNotThrow(() => validatePrerequisites(new Map([["loss", []], ["gradient", ["loss"]]])));
  assert.throws(() => validatePrerequisites(new Map([["loss", ["gradient"]]])), /missing prerequisite gradient/);
  assert.throws(() => validatePrerequisites(new Map([["loss", ["gradient"]], ["gradient", ["loss"]]])), /loss → gradient → loss/);
});

test("a path introduces its own prerequisites before the lesson that needs them", () => {
  const graph = new Map([
    ["classify", []],
    ["frame", ["classify"]],
    ["leakage", ["frame"]],
    ["tune", ["leakage"]],
  ]);
  assert.doesNotThrow(() => validatePrerequisiteOrder(["frame", "leakage", "tune"], graph));
  assert.throws(() => validatePrerequisiteOrder(["frame", "tune", "leakage"], graph), /tune requires leakage/);
});

test("launch lessons cannot lose the entire lab block or its alternative", () => {
  assert.doesNotThrow(() => validateLabFallback("fit-a-first-model"));
  for (const id of ["gradient-descent", "forward-pass", "convolution", "embedding-space", "attention-context"]) {
    assert.doesNotThrow(() => validateLabFallback(id, { fallback: "Read the step table." }));
    assert.throws(() => validateLabFallback(id), /2D fallback/);
    assert.throws(() => validateLabFallback(id, { fallback: " " }), /2D fallback/);
  }
});

const today = "2026-12-12";
const reviewed = { status: "reviewed", lastReviewed: today, reviewers: ["Test reviewer"] };
const source = { accessed: "2026-12-11", nextReview: "2027-12-11" };
const review = { reviewer: "Test reviewer", date: today };

test("release reviews can be completed on or before the UTC build day", () => {
  assert.doesNotThrow(() => validateReleaseReviews([
    { id: "classify", data: { ...reviewed, lastReviewed: "2026-12-11" } },
    { id: "frame", data: reviewed },
  ], { reference: { ...source, review } }, today));
});

test("release diagnostics list pending and future reviews across lessons and sources together", () => {
  assert.throws(() => validateReleaseReviews([
    { id: "leakage", data: { status: "preview" } },
    { id: "tune", data: { ...reviewed, lastReviewed: "2026-12-13" } },
  ], { book: source, paper: { ...source, review: { ...review, date: "2026-12-13" } } }, today), {
    message: [
      "Release lessons awaiting review: leakage.",
      "Release lessons with a future lastReviewed date: tune (2026-12-13).",
      "Release sources awaiting review: book.",
      "Release sources with a future review date: paper (2026-12-13).",
    ].join("\n"),
  });
});

test("an access check, blank name or impossible review date cannot clear the release check", () => {
  for (const broken of [{ reviewers: [] }, { reviewers: [" "] }, { lastReviewed: "2026-02-29" }]) {
    assert.throws(() => validateReleaseReviews([{ id: "frame", data: { ...reviewed, ...broken } }],
      { book: { ...source, review } }, today), /lessons awaiting review: frame/);
  }
  for (const invalid of [undefined, { ...review, reviewer: " " }, { ...review, date: "2026-02-29" }, { reviewer: "Test" }]) {
    assert.throws(() => validateReleaseReviews([{ id: "frame", data: reviewed }],
      { book: { ...source, review: invalid } }, today), /sources awaiting review: book/);
  }
});
