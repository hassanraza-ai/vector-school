import assert from "node:assert/strict";
import { test } from "node:test";
import { attend, combineValues } from "../src/lib/attention.ts";

test("weights normalize over allowed keys and reflect query context", () => {
  const river = attend("water", true);
  const money = attend("finance", true);
  assert.ok(river[0].weight > river[1].weight);
  assert.ok(money[1].weight > money[0].weight);
  assert.equal(river[3].weight, 0);
  assert.ok(Math.abs(river.reduce((sum, input) => sum + input.weight, 0) - 1) < 1e-12);
});

test("unmasking the later matching token gives it a contribution and changes the combined output", () => {
  const masked = attend("finance", true);
  const visible = attend("finance", false);
  assert.equal(masked[3].contribution, 0);
  assert.ok(visible[3].weight > visible[1].weight);
  assert.ok(combineValues(visible) > combineValues(masked));
});
