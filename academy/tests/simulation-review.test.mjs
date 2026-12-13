import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { test } from "node:test";

const reports = new URL("../reviews/simulation/", import.meta.url);

function rows(file, idPattern) {
  const report = readFileSync(new URL(file, reports), "utf8");
  assert.match(report, /simulat/i);
  assert.match(report, /af8dd72/);
  return [...report.matchAll(/^\|\s*([^|]+?)\s*\|(.+)$/gm)]
    .filter(([, id]) => idPattern.test(id))
    .map(([, id, detail]) => {
      assert.ok(detail.trim().length > 20, id);
      return id;
    });
}

test("the af8dd72 simulation records 168 distinct lesson checks", () => {
  const available = new Set(readdirSync(new URL("../src/content/lessons/", import.meta.url)));
  const reviewed = ["data", "deep", "foundations", "language", "ml", "research"]
    .flatMap(name => rows(name + ".md", /^[a-z][a-z0-9-]+$/));
  assert.equal(reviewed.length, 168);
  assert.equal(new Set(reviewed).size, 168);
  for (const id of reviewed) assert.ok(available.has(id + ".mdx"), id);
});

test("each simulated guest report contains its five distinct journey records", () => {
  for (let group = 1; group <= 10; group++) {
    const id = String(group).padStart(2, "0");
    const journeys = rows("learners/" + id + ".md", /^S\d+-\d+$/);
    assert.deepEqual(journeys.sort(), [1, 2, 3, 4, 5].map(i => "S" + id + "-" + i));
  }
});
