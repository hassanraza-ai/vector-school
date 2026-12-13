import assert from "node:assert/strict";
import { test } from "node:test";
import { diagnosticBank } from "../src/lib/diagnostic-bank.ts";
import { nextDiagnosticItem, placementResult, validateDiagnostic } from "../src/lib/diagnostic.ts";

const groups = diagnosticBank["ai-foundations"];

test("every placement item needs a valid level even when its group still covers all three", () => {
  const moduleLessons = new Map(groups.map(group => [group.module, new Set(group.items.map(item => item.lesson))]));
  const invalid = structuredClone(groups);
  for (const difficulty of [undefined, 0, 1.5, 4]) {
    invalid[0].items[0].difficulty = difficulty;
    assert.throws(() => validateDiagnostic("ai-foundations", invalid, moduleLessons), /placement-f01 needs a difficulty/);
  }
});

test("starts each module at intermediate difficulty and adjusts from an answer", () => {
  const first = nextDiagnosticItem(groups, [], 0);
  assert.equal(first.difficulty, 2);
  assert.equal(nextDiagnosticItem(groups, [{ id: first.id, correct: false }], 0).difficulty, 1);
  assert.equal(nextDiagnosticItem(groups, [{ id: first.id, correct: true }], 0).difficulty, 3);
  const rotated = nextDiagnosticItem(groups, [], 1);
  assert.notEqual(rotated.id, first.id);
  assert.equal(nextDiagnosticItem(groups, [], 1, new Set([rotated.id])).id, first.id);
});

test("all paths retain coverage and prefer unseen questions at the nearest difficulty over three attempts", () => {
  for (const [path, bank] of Object.entries(diagnosticBank)) {
    const moduleLessons = new Map(bank.map(group => [group.module, new Set(group.items.map(item => item.lesson))]));
    assert.doesNotThrow(() => validateDiagnostic(path, bank, moduleLessons));
    const seen = new Set();
    for (let attempt = 0; attempt < 3; attempt++) {
      const answers = [];
      for (const { module, count, items } of bank) {
        const remaining = new Map(items.map(item => [item.id, item]));
        let target = 2;
        for (let index = 0; index < count; index++) {
          const next = nextDiagnosticItem(bank, answers, attempt, seen);
          assert.ok(next && remaining.has(next.id), `${path} should ask a new question from ${module}`);
          const nearest = Math.min(...[...remaining.values()].map(item => Math.abs(item.difficulty - target)));
          assert.equal(Math.abs(next.difficulty - target), nearest);
          const unseenIsAvailable = [...remaining.values()].some(item => (
            Math.abs(item.difficulty - target) === nearest && !seen.has(item.id)
          ));
          if (unseenIsAvailable) assert.ok(!seen.has(next.id), `${path} should prefer unseen questions`);
          remaining.delete(next.id);
          const correct = answers.length % 3 !== 0;
          answers.push({ id: next.id, correct });
          target = correct ? Math.min(3, target + 1) : Math.max(1, target - 1);
        }
      }
      assert.equal(new Set(answers.map(answer => answer.id)).size, 20);
      assert.equal(nextDiagnosticItem(bank, answers, attempt, seen), undefined);
      assert.equal(placementResult(bank, answers).suggestedModule, bank[0].module);
      if (attempt === 1) {
        assert.ok(answers.some(answer => !seen.has(answer.id)), `${path} should draw from its reserve`);
        assert.ok(answers.some(answer => seen.has(answer.id)), `${path} can reuse questions as needed`);
      }
      for (const { id } of answers) seen.add(id);
    }
  }
});

test("placement points to the first evidenced gap, with the final module as the all-pass option", () => {
  const answers = groups.flatMap(group => group.items.slice(0, group.count).map(item => ({
    id: item.id, correct: true,
  })));
  assert.equal(placementResult(groups, answers).suggestedModule, "ai-use-case-audit");
  answers[5].correct = false;
  answers[6].correct = false;
  const result = placementResult(groups, answers);
  assert.equal(result.suggestedModule, "representations");
  assert.deepEqual(result.evidence[1].gaps, [
    { concept: "Activation functions", lesson: "forward-pass" },
    { concept: "Signed filter responses", lesson: "convolution" },
  ]);
});

test("a gap in any specialist module routes back to the relevant lesson", () => {
  for (const path of ["data-science", "deep-learning"]) {
    const bank = diagnosticBank[path];
    for (const target of bank) {
      const answers = [];
      for (const group of bank) {
        for (let i = 0; i < group.count; i++) {
          const item = nextDiagnosticItem(bank, answers, 0);
          answers.push({ id: item.id, correct: group !== target });
        }
      }
      const result = placementResult(bank, answers);
      assert.equal(result.suggestedModule, target.module);
      const gaps = result.evidence.find(group => group.module === target.module).gaps;
      assert.ok(gaps.length > 0);
      for (const gap of gaps) assert.ok(target.items.some(item => item.lesson === gap.lesson && item.concept === gap.concept));
    }
  }
});
