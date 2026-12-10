import assert from "node:assert/strict";
import { test } from "node:test";
import { countCorrect, fitThreshold, testParts, trainingParts } from "../src/lib/threshold-classifier.ts";

test("fit uses only training examples and the same rule scores both sets", () => {
  const threshold = fitThreshold(trainingParts);
  assert.equal(threshold, 48);
  assert.equal(countCorrect(trainingParts, threshold), 6);
  assert.equal(countCorrect(testParts, threshold), 3);
  assert.equal(fitThreshold([...trainingParts].reverse()), threshold);
});

test("constant classifications work and an empty sample is rejected", () => {
  assert.equal(fitThreshold([{ width: 2, passes: false }]), Infinity);
  assert.equal(countCorrect([{ width: 3, passes: false }], Infinity), 1);
  assert.throws(() => fitThreshold([]), /training example/);
});
