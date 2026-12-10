import { strict as assert } from "node:assert";
import { test } from "node:test";
import { blendSearchResults, pagefindQuery, searchAlternatives } from "../src/lib/search-terms.ts";

test("search tries the original phrase before equivalent optimization terms", () => {
  assert.deepEqual(searchAlternatives("  COST   surface "), ["cost surface", "objective surface", "loss surface"]);
  assert.deepEqual(searchAlternatives("costly"), ["costly"]);
  assert.deepEqual(searchAlternatives("  "), []);
});


test("single terms use Pagefind’s stricter mode while phrases keep their syntax", () => {
  assert.equal(pagefindQuery("objective"), '"objective"');
  assert.equal(pagefindQuery("loss surface"), "loss surface");
  assert.equal(pagefindQuery('"loss surface"'), '"loss surface"');
});

test("exact-term hits leave space for strong synonym hits", () => {
  const results = blendSearchResults([
    Array.from({ length: 12 }, (_, index) => ({ id: `exact-${index}` })),
    [{ id: "same-loss" }, { id: "gradient-descent" }],
    [{ id: "same-loss" }, { id: "cost-example" }],
  ], 6);
  assert.deepEqual(results.map(result => result.id), [
    "exact-0", "same-loss", "exact-1", "gradient-descent", "cost-example", "exact-2",
  ]);
});
