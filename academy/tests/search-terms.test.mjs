import { strict as assert } from "node:assert";
import { test } from "node:test";
import { pagefindQuery, searchAlternatives } from "../src/lib/search-terms.ts";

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
