import assert from "node:assert/strict";
import { test } from "node:test";
import { answerKey, gradeAnswer, parseNumericAnswer } from "../src/lib/assessment-item.ts";
import { validateQuestions, validateUniqueAssessmentIds } from "../src/lib/assessment-validation.ts";

const position = {
  id: "gradient-transfer-3", format: "number", prompt: "Where does the update land?", concept: "Step size",
  expected: 1.98, tolerance: 0.005, explanation: "Subtract 1.02 from 3.", hint: "Subtract the step from the initial position.",
};

test("numeric items distinguish invalid entries, near misses, and valid rounding", () => {
  for (const value of ["", "1.9.8", "1.98 m", "0x2", "1e309", "Infinity", "NaN"]) {
    assert.equal(parseNumericAnswer(value), undefined);
    assert.equal(gradeAnswer(position, value), undefined);
  }
  assert.equal(parseNumericAnswer(" −.25 "), -0.25);
  assert.equal(parseNumericAnswer("1.98e0"), 1.98);
  assert.deepEqual(gradeAnswer(position, "1.984"), { correct: true, explanation: position.explanation });
  assert.deepEqual(gradeAnswer(position, "1.986"), { correct: false, explanation: position.hint });
  assert.deepEqual(answerKey(position), { answer: "1.98", explanation: position.explanation });
});

test("the build rejects incomplete numeric grading rules", () => {
  assert.doesNotThrow(() => validateQuestions("Optimizer", { application: [position] }));
  for (const broken of [
    { ...position, tolerance: -0.01 },
    { ...position, expected: Infinity },
    { ...position, explanation: "" },
  ]) assert.throws(() => validateQuestions("Optimizer", { application: [broken] }), /invalid or duplicate/);
});

test("published assessments cannot reuse an ID from another lesson or check", () => {
  const lesson = { owner: "lesson framing", ids: ["framing", "framing-recall-1"] };
  assert.doesNotThrow(() => validateUniqueAssessmentIds([lesson, { owner: "lesson leakage", ids: ["leakage-recall-1"] }]));
  assert.throws(() => validateUniqueAssessmentIds([
    lesson, { owner: "module check evaluation", ids: ["framing-recall-1"] },
  ]), /framing-recall-1 is used by lesson framing and module check evaluation/);
});
