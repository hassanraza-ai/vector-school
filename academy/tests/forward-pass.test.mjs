import assert from "node:assert/strict";
import { test } from "node:test";
import { forwardPass } from "../src/lib/forward-pass.ts";

test("changing activation changes only the interpretation of the raw sums", () => {
  const relu = forwardPass(1, 2, "relu", true);
  const linear = forwardPass(1, 2, "linear", true);
  assert.deepEqual(relu, { x1: 1, x2: 2, z1: 3, z2: -1, h1: 3, h2: 0, useSecond: true, score: 3 });
  assert.equal(linear.z2, relu.z2);
  assert.equal(linear.h2, -1);
  assert.equal(linear.score, 5);
});

test("disconnecting a hidden unit removes its contribution to the score", () => {
  assert.equal(forwardPass(2, -1, "relu", true).score, -5);
  assert.equal(forwardPass(2, -1, "relu", false).score, 1);
});
