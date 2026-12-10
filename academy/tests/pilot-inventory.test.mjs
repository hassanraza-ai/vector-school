import assert from "node:assert/strict";
import { test } from "node:test";
import { pilotInventories, pilotReport } from "../src/lib/pilot-inventory.ts";

test("both pilots compare equal-length inventories tied to three available lessons", () => {
  for (const inventory of Object.values(pilotInventories)) {
    assert.equal(inventory.lessons.length, 3);
    assert.equal(inventory.before.length, inventory.after.length);
  }
});

test("a report requires a matched pair and shares scores only", () => {
  assert.equal(pilotReport({ foundations: { before: 0 } }, "foundations"), null);
  assert.deepEqual(pilotReport({ foundations: { before: 0, after: 3 } }, "foundations"), {
    version: 1, path: "foundations", before: 0, after: 3, possible: 3,
  });
});
