import { strict as assert } from "node:assert";
import { test } from "node:test";
import { searchAlternatives } from "../src/lib/search-terms.ts";

test("search tries the original phrase before equivalent optimization terms", () => {
  assert.deepEqual(searchAlternatives("  COST   surface "), ["cost surface", "objective surface", "loss surface"]);
  assert.deepEqual(searchAlternatives("costly"), ["costly"]);
  assert.deepEqual(searchAlternatives("  "), []);
});
