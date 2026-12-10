import { strict as assert } from "node:assert";
import { test } from "node:test";
import { atRunLimit, nextStep, startRun, surfaces } from "../src/lib/gradient-descent.ts";

test("the stable rate improves the worked example and the large rate diverges", () => {
  const start = startRun("bowl", "example");
  const first = nextStep("bowl", start, 0.25, 0);
  assert.equal(first.x, 1);
  assert.equal(first.loss, 1);
  const overshoot = nextStep("bowl", start, 1.25, 0);
  assert.equal(overshoot.x, -3);
  assert.equal(overshoot.loss, 9);
  assert.ok(nextStep("bowl", overshoot, 1.25, 0).loss > overshoot.loss);
});

test("momentum carries the previous update into the next step", () => {
  const start = startRun("bowl", "example");
  const first = nextStep("bowl", start, 0.25, 0.5);
  assert.equal(nextStep("bowl", first, 0.25, 0).x, 0.5);
  assert.equal(nextStep("bowl", first, 0.25, 0.5).x, 0);
});

test("a saddle has an uphill and a downhill direction around its stationary point", () => {
  const center = startRun("saddle", "center");
  assert.deepEqual(surfaces.saddle.gradient(center), { x: 0, y: 0 });
  assert.ok(surfaces.saddle.loss({ x: 0.1, y: 0 }) > center.loss);
  assert.ok(surfaces.saddle.loss({ x: 0, y: 0.1 }) < center.loss);
  const nudge = startRun("saddle", "nudge");
  assert.ok(nextStep("saddle", nudge, 0.25, 0).loss < nudge.loss);
});

test("divergent runs stop within the bounded display and playback budget", () => {
  let step = startRun("ravine", "example");
  while (!atRunLimit(step)) step = nextStep("ravine", step, 1.25, 0);
  assert.ok(Number.isFinite(step.loss));
  assert.ok(step.step < 60);
});
