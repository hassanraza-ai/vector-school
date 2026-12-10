import assert from "node:assert/strict";
import { test } from "node:test";
import { earnedModuleMastery, scoreModuleForm } from "../src/lib/module-assessment.ts";

const forms = [[{ id: "q1", correct: 1 }, { id: "q2", correct: 0 }]];
const assessment = { id: "module-check", forms, application: [{ id: "app" }], threshold: 0.8 };
const attempt = (itemId, correct) => ({ itemId, correct, at: "2026-12-10T00:00:00.000Z" });

test("unanswered and incorrect items do not count toward the score", () => {
  assert.equal(scoreModuleForm(forms[0], { q1: "1" }), 1);
  assert.equal(scoreModuleForm(forms[0], { q1: "0", q2: "0" }), 1);
});

test("module mastery requires both recall and independent application evidence", () => {
  const recall = attempt("module-check-form-1", true);
  const application = attempt("app", true);
  assert.equal(earnedModuleMastery(assessment, [recall]).mastered, false);
  assert.equal(earnedModuleMastery(assessment, [application]).mastered, false);
  assert.equal(earnedModuleMastery(assessment, [recall, attempt("app", false)]).mastered, false);
  assert.equal(earnedModuleMastery(assessment, [recall, application]).mastered, true);
});
