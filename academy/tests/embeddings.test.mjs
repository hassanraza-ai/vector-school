import assert from "node:assert/strict";
import { test } from "node:test";
import { compareExamples, distance, examples } from "../src/lib/embeddings.ts";

test("projected overlap can conceal distance in a hidden dimension", () => {
  const query = examples.find(example => example.id === "bus-delay");
  const results = compareExamples(query);
  assert.equal(results[0].id, "train-delay");
  const timetable = results.find(example => example.id === "bus-timetable");
  assert.equal(timetable.fullDistance, 3);
  assert.equal(timetable.projectedDistance, 0);
  assert.equal(distance(query.vector, timetable.vector, 3), 0);
});

test("the query itself is excluded and changing the query changes the closest match", () => {
  const query = examples.find(example => example.id === "park-trail");
  const results = compareExamples(query);
  assert.equal(results.length, examples.length - 1);
  assert.ok(results.every(result => result.id !== query.id));
  assert.equal(results[0].id, "park-map");
});
