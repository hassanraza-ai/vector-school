import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { test } from "node:test";
import { objectiveEvidence, validateObjectiveEvidence } from "../src/lib/objective-evidence.ts";

const directory = new URL("../src/content/lessons/", import.meta.url);

test("the preview has two to four prerequisite questions and evidence for every objective", () => {
  const files = readdirSync(directory).filter(file => file.endsWith(".mdx"));
  assert.equal(Object.keys(objectiveEvidence).length, files.length);
  for (const file of files) {
    const lesson = file.slice(0, -4);
    const text = readFileSync(new URL(file, directory), "utf8");
    const quickCheck = text.match(/^## Quick check\s*([\s\S]*?)(?=^## )/m)?.[1] ?? "";
    const promptCount = [...quickCheck.matchAll(/<summary>/g)].length;
    assert.ok(promptCount >= 2 && promptCount <= 4, `${lesson} has ${promptCount} prerequisite checks`);
    const objectives = text.match(/^objectives:\n((?:  - .*\n)+)/m)?.[1] ?? "";
    assert.equal([...objectives.matchAll(/^  - /gm)].length, objectiveEvidence[lesson]?.length, lesson);
  }
});

test("objective evidence links recall, transfer, and an available rubric criterion", () => {
  const outcomes = ["Classify a system"];
  const recall = ["ai-systems-recall-1"];
  const transfer = ["ai-systems-transfer-1"];
  const path = new Map([["ai-use-case-audit", new Set(["scope"])]]);
  assert.doesNotThrow(() => validateObjectiveEvidence("what-counts-as-ai", outcomes, recall, transfer, path));
  assert.throws(() => validateObjectiveEvidence("what-counts-as-ai", [], recall, transfer, path), /one evidence record/);
  assert.throws(() => validateObjectiveEvidence("what-counts-as-ai", outcomes, recall, recall, path), /matching recall and application/);
  assert.throws(() => validateObjectiveEvidence("what-counts-as-ai", outcomes, recall, transfer, new Map()), /unavailable capstone criterion/);
});
