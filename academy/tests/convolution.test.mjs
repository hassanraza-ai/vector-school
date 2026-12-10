import assert from "node:assert/strict";
import { test } from "node:test";
import { filterImage, filteredPatch } from "../src/lib/convolution.ts";

test("output uses position-specific weighted pixel products", () => {
  const result = filteredPatch("columns", 1, 0, 0, 1);
  assert.equal(result.response, 2);
  assert.deepEqual(result.terms.map(term => term.contribution), [1, 0, 1, 0]);
  assert.equal(filterImage("columns", 1, 0)[0][1], result.response);
  assert.equal(filterImage("rows", 1, 0)[0][1], 0);
});

test("stride skips positions and padding supplies zeros outside the image", () => {
  assert.equal(filterImage("columns", 2, 0).length, 2);
  assert.equal(filterImage("columns", 1, 1).length, 5);
  const patch = filteredPatch("sum", 1, 1, 0, 0);
  assert.equal(patch.response, 1);
  assert.equal(patch.terms.filter(term => term.row < 0 || term.column < 0).length, 3);
});
