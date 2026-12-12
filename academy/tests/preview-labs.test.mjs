import assert from "node:assert/strict";
import test from "node:test";
import { backpropStep } from "../src/lib/backpropagation.ts";
import { assign, decompose, images, project, samples, updateBelief } from "../src/lib/preview-models.ts";
import { experiments } from "../src/lib/preview-experiments.ts";

const close = (actual, expected) => assert.ok(Math.abs(actual - expected) < 1e-10, `${actual} differs from ${expected}`);

test("tensor positions and fixed-plane scores match the worked examples", () => {
  assert.deepEqual(images.map(grid => grid[1][2]), [7, 5]);
  assert.deepEqual(images.map(grid => grid[0][0]), [2, 4]);
  assert.deepEqual(samples.map(p => p.x * p.y), [-1, 1, 1, -1]);
  for (const p of samples) assert.equal(p.x * p.y > 0, p.label === "Agree");
});

test("both gradients precede the simultaneous update and a closed rectifier stalls", () => {
  for (const rate of [0.025, 0.1]) {
    const active = backpropStep(1, rate);
    assert.equal(active.hiddenGradient, 12);
    assert.equal(active.outputGradient, 4);
    close(active.nextLoss, rate === 0.025 ? 0.0018 : 8);
    const closed = backpropStep(-1, rate);
    assert.equal(closed.hiddenGradient, 0);
    close(closed.outputGradient, 0);
    assert.equal(closed.nextLoss, 8);
  }
});

test("PCA increases captured variance, conserves energy and discards vertical variation", () => {
  let previous = 0;
  for (const { value } of experiments["pca-playground"].runs) {
    const { points, retained } = project(value);
    assert.ok(retained > previous);
    close(points.reduce((sum, point) => sum + point.squaredError, 0), 10.5 * (1 - retained));
    assert.deepEqual(points.slice(4).map(p => p.squaredError), [0.25, 0.25]);
    previous = retained;
  }
  close(project(90).retained, 2 / 10.5);
  close(project(0).retained, 8 / 10.5);
});

test("empirical prediction error equals squared bias plus population variance", () => {
  for (const { value } of experiments["bias-variance"].runs) {
    const d = decompose(value);
    close(d.mse, d.predictions.reduce((s, p) => s + (p - 5) ** 2, 0) / 3);
    close(d.mse, [9, 2 / 3, 32 / 3][value]);
  }
});

test("posterior odds multiply the prior odds by nine", () => {
  for (const { value } of experiments["bayesian-updating"].runs) {
    const { posterior, hits, falseAlarms, faulty, working } = updateBelief(value);
    close(posterior / (1 - posterior), 9 * value / (100 - value));
    assert.equal(faulty + working, 1000);
    assert.equal(hits, 9 * value);
    assert.equal(falseAlarms, 100 - value);
  }
});

test("rescaling alters only the distance to A and switches assignments", () => {
  for (const { value } of experiments.clustering.runs) {
    const d = assign(value);
    close(d.distances[0] ** 2, 1 + 4 * value ** 2);
    close(d.distances[1] ** 2, 8);
    assert.equal(d.nearest, value >= 1.5 ? "B" : "A");
  }
});
