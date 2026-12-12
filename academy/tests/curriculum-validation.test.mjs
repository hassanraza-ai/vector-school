import assert from "node:assert/strict";
import { test } from "node:test";
import {
  validatePrerequisiteOrder,
  validatePrerequisites,
  validateReleaseLessonReviews,
  validateSequence,
} from "../src/lib/curriculum-validation.ts";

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

test("release lessons require completed reviews dated on or before the build day", () => {
  assert.doesNotThrow(() => validateReleaseLessonReviews([
    { id: "classify", data: { status: "reviewed", lastReviewed: "2026-12-11" } },
    { id: "frame", data: { status: "reviewed", lastReviewed: "2026-12-12" } },
  ], "2026-12-12"));
  assert.throws(() => validateReleaseLessonReviews([
    { id: "leakage", data: { status: "preview" } },
    { id: "tune", data: { status: "reviewed", lastReviewed: "2026-12-13" } },
  ], "2026-12-12"), {
    message: "Release lessons awaiting review: leakage.\nRelease lessons with a future lastReviewed date: tune (2026-12-13).",
  });
});
