import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { createContext, runInContext } from "node:vm";
import { attend, combineValues } from "../src/lib/attention.ts";
import { filterImage, filteredPatch } from "../src/lib/convolution.ts";
import { compareExamples, distance, examples } from "../src/lib/embeddings.ts";
import { forwardPass } from "../src/lib/forward-pass.ts";
import { nextStep, startRun } from "../src/lib/gradient-descent.ts";
import { legacyComparisons } from "../src/lib/legacy-links.ts";
import { objectiveEvidence } from "../src/lib/objective-evidence.ts";

const legacy = createContext({});
legacy.window = legacy;
for (const file of ["curriculum.js", "labs.js", "advanced.js", "surface.js"]) {
  const source = readFileSync(new URL(`../../${file}`, import.meta.url), "utf8");
  runInContext(source, legacy, { filename: file, timeout: 2000 });
}

test("the original guide maps exercises to matching new objectives and preserves distinct retrieval work", () => {
  for (const [id, lesson, objective] of [
    ["descent", "gradient-descent", "calculate-an-update"],
    ["activation", "forward-pass", "trace-an-activation"],
    ["xor", "forward-pass", "trace-an-activation"],
    ["edges", "convolution", "calculate-filter-response"],
    ["stride", "convolution", "calculate-filter-response"],
    ["attention", "attention-context", "explain-attention-weights"],
    ["causal", "attention-context", "explain-attention-weights"],
    ["vectors", "embedding-space", "compare-vector-neighbors"],
  ]) {
    assert.ok(legacy.lessons[id] && legacy.labs[id], id);
    assert.equal(legacyComparisons.find(link => link.legacy === id)?.academy, lesson);
    assert.ok(objectiveEvidence[lesson].some(record => record.objective === objective));
  }
  assert.match(legacy.labs.retrieval.run({ k: 4 }).metric, /Recall 1 · Precision 0.5/);
  assert.equal(legacyComparisons.some(link => link.legacy === "retrieval"), false);
});

test("controlled downhill steps carry forward while the loss surfaces differ", () => {
  const x = 1.3;
  const y = -0.85;
  const gradient = legacy.lossGrad(x, y);
  const next = coordinate => Math.max(-2, Math.min(2, coordinate));
  const legacyLoss = legacy.lossAt(next(x - 0.12 * gradient.x), next(y - 0.12 * gradient.y));
  assert.ok(legacyLoss < legacy.lossAt(x, y));
  assert.equal(legacy.labs.descent.run({ x, y, steps: 0 }).ok, false);
  const start = startRun("bowl", "example");
  const controlled = nextStep("bowl", start, 0.25, 0);
  assert.equal(controlled.x, 1);
  assert.ok(controlled.loss < start.loss);
  assert.ok(nextStep("bowl", start, 1.25, 0).loss > start.loss);
});

test("activation and signed filter examples retain distinct instructional boundaries", () => {
  assert.match(legacy.labs.activation.run({ w: 1, b: -3 }).metric, /= 0$/);
  assert.match(legacy.labs.xor.run({ w: 2 }).metric, /0, 1, 1, 0$/);
  assert.equal(forwardPass(1, 2, "relu", true).h2, 0);
  assert.equal(forwardPass(1, 2, "linear", true).h2, -1);
  assert.match(legacy.labs.edges.run({ col: 4 }).metric, /response 3$/);
  assert.equal(filteredPatch("columns", 1, 0, 0, 1).response, 2);
  assert.match(legacy.labs.stride.run({ s: 2, p: 1 }).metric, /4 windows/);
  assert.equal(filterImage("columns", 2, 1).length, 3);
});

test("normalized attention, masking, and full-coordinate distance keep their learning intent", () => {
  assert.ok(legacy.labs.attention.run({ t: 0.25 }).ok);
  assert.equal(legacy.labs.causal.run({ q: 3, mask: "On" }).metric, "Query 3 can use keys 1, 2, 3");
  const masked = attend("finance", true);
  assert.equal(masked.at(-1).weight, 0);
  assert.ok(Math.abs(masked.reduce((total, token) => total + token.weight, 0) - 1) < 1e-12);
  assert.ok(combineValues(attend("finance", false)) > combineValues(masked));
  assert.match(legacy.labs.vectors.run({ x: 3, y: 2 }).metric, /length 3.61$/);
  assert.equal(distance([3, 2, 0, 0], [0, 0, 0, 0]), Math.hypot(3, 2));
  const neighbors = compareExamples(examples[0]);
  assert.equal(neighbors[0].id, "train-delay");
  assert.equal(neighbors.find(row => row.id === "bus-timetable").projectedDistance, 0);
});
