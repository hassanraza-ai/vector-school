import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { claimLimits } from "../src/lib/claim-limits.ts";

// If a worked example changes, revisit its conclusions as well.
const examples = {
  "what-counts-as-ai": "invoice",
  "sampling-gaps": "Four in five respondents",
  "classifier-generalization": "51 mm",
  "forward-pass": "3 − 2 × 0",
  convolution: "give −2",
  "embedding-space": "full distance is 3",
  "safe-prompting": "appointment reminder",
  "attention-context": "6 + 1 = 7",
  "verify-generated-claims": "Saturday opening is 10",
  "ai-risk-decisions": "18 of 20",
  "audit-an-ai-use-case": "four opening-hours questions",
  "prepare-reproducible-data": "two `A03` rows",
  "frame-a-prediction": "a miss costing four units",
  "prevent-data-leakage": "Reserve batches 7 and 8",
  "fit-a-first-model": "errors 4 and 8 and mean 6",
  "gradient-descent": "1 to 4 to 16",
  "estimate-generalization": "0.8, 0.6 and 0.7",
  "evaluate-classifier": "8 and 15 alerts",
  "build-a-pipeline": "median temperature of 50",
  "compare-tree-ensemble": "0.07, −0.03 and 0.01",
  "evaluate-clusters": "score rises to 0.35",
  "serve-a-model": "0.21355 is below 0.5",
  "plan-for-deployment-failures": "9 of 60 requests",
  "build-an-ml-service": "Machine A: TP 0, FP 0, TN 9, FN 3",
};

test("each launch example has a conclusion, uncertainty and judgment tied to its lesson", () => {
  assert.deepEqual(Object.keys(claimLimits).sort(), Object.keys(examples).sort());
  for (const [id, excerpt] of Object.entries(examples)) {
    const lesson = readFileSync(new URL(`../src/content/lessons/${id}.mdx`, import.meta.url), "utf8");
    assert.ok(lesson.includes(excerpt), `Recheck the worked example for ${id}`);
    const { mistake, established, unknown, judgment } = claimLimits[id];
    for (const statement of [mistake, established, unknown, judgment]) assert.ok(statement.trim(), id);
    assert.equal(new Set([mistake, established, unknown, judgment]).size, 4, id);
  }
});
