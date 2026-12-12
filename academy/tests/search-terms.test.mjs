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

test("a lesson matching the query and both synonyms survives the result limit", () => {
  const hits = prefix => Array.from({ length: 15 }, (_, index) => ({ id: `${prefix}-${index}` }));
  const lesson = { id: "optimization" };
  const lists = ["objective", "loss", "cost"].map(prefix => [...hits(prefix), lesson]);
  const results = blendSearchResults(lists, 12);
  assert.equal(results[0], lesson);
  assert.equal(results.length, 12);
  assert.equal(lists[0][0].id, "objective-0");
});
