import assert from "node:assert/strict";
import { test } from "node:test";
import { diagnosticBank } from "../src/lib/diagnostic-bank.ts";
import { nextDiagnosticItem, placementResult, validateDiagnostic } from "../src/lib/diagnostic.ts";

const groups = diagnosticBank["ai-foundations"];

test("starts each module at intermediate difficulty and adjusts from an answer", () => {
  const first = nextDiagnosticItem(groups, [], 0);
  assert.equal(first.difficulty, 2);
  assert.equal(nextDiagnosticItem(groups, [{ id: first.id, correct: false }], 0).difficulty, 1);
  assert.equal(nextDiagnosticItem(groups, [{ id: first.id, correct: true }], 0).difficulty, 3);
  assert.notEqual(nextDiagnosticItem(groups, [], 1).id, first.id);
});

test("both diagnostics ask 20 unique questions with complete module coverage", () => {
  for (const [path, bank] of Object.entries(diagnosticBank)) {
    const moduleLessons = new Map(bank.map(group => [group.module, new Set(group.items.map(item => item.lesson))]));
    assert.doesNotThrow(() => validateDiagnostic(path, bank, moduleLessons));
    const answers = [];
    for (let i = 0; i < 20; i++) {
      const next = nextDiagnosticItem(bank, answers, 0);
      assert.ok(next);
      answers.push({ id: next.id, correct: i % 3 !== 0 });
    }
    assert.equal(new Set(answers.map(answer => answer.id)).size, 20);
    assert.equal(nextDiagnosticItem(bank, answers, 0), undefined);
    assert.equal(placementResult(bank, answers).suggestedModule, bank[0].module);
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
