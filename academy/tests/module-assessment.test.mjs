import { readFileSync, readdirSync } from "node:fs";
import assert from "node:assert/strict";
import { test } from "node:test";
import { earnedModuleMastery, nextModuleAttemptIndex, recallFormId, scoreModuleForm, shuffleModuleForm, topicsToReview, validateModuleAssessment } from "../src/lib/module-assessment.ts";
import { validateQuestions } from "../src/lib/assessment-validation.ts";

const forms = [[{ id: "q1", correct: 1 }, { id: "q2", correct: 0 }]];
const assessment = { id: "module-check", forms, application: [{ id: "app" }], threshold: 0.8 };
const attempt = (itemId, correct) => ({ itemId, correct, at: "2026-12-10T00:00:00.000Z" });

test("unanswered and incorrect items do not count toward the score", () => {
  assert.equal(scoreModuleForm(forms[0], { q1: "1" }), 1);
  assert.equal(scoreModuleForm(forms[0], { q1: "0", q2: "0" }), 1);
});

test("changing the display order preserves the form and evidence IDs", () => {
  const ordered = shuffleModuleForm(forms[0], () => 0);
  assert.deepEqual(ordered.map(item => item.id), ["q2", "q1"]);
  assert.deepEqual(forms[0].map(item => item.id), ["q1", "q2"]);
  assert.equal(scoreModuleForm(ordered, { q1: "1", q2: "0" }), 2);
});

test("module mastery requires both recall and independent application evidence", () => {
  const recall = attempt("module-check-form-1", true);
  const application = attempt("app", true);
  assert.equal(earnedModuleMastery(assessment, [recall]).mastered, false);
  assert.equal(earnedModuleMastery(assessment, [application]).mastered, false);
  assert.equal(earnedModuleMastery(assessment, [recall, attempt("app", false)]).mastered, false);
  assert.equal(earnedModuleMastery(assessment, [recall, application]).mastered, true);
});

test("saved attempts resume with the next recall form and application question independently", () => {
  const recall = [recallFormId("module-check", 0), recallFormId("module-check", 1)];
  const application = ["application-1", "application-2"];
  const history = [attempt(recall[0], false), attempt(application[0], true), attempt(recall[1], true)];
  assert.equal(nextModuleAttemptIndex(recall, []), 0);
  assert.equal(nextModuleAttemptIndex(recall, history.slice(0, 2)), 1);
  assert.equal(nextModuleAttemptIndex(recall, history), 0);
  assert.equal(nextModuleAttemptIndex(application, history), 1);
  assert.equal(nextModuleAttemptIndex(application, [history[0]]), 0);
});

test("review feedback links answered mistakes to the concept without duplicating it", () => {
  const review = { topic: "Leakage", lesson: "prevent-data-leakage" };
  const items = [
    { id: "q1", correct: 0, review },
    { id: "q2", correct: 1, review },
    { id: "q3", correct: 1, review: { topic: "Baselines", lesson: "frame-a-prediction" } },
    { id: "q4", correct: 1, review: { topic: "Thresholds", lesson: "evaluate-classifier" } },
  ];
  assert.deepEqual(topicsToReview(items, { q1: "1", q2: "0", q3: "1" }), [review]);
});

test("module forms require practice links, feedback, and matched authored difficulty", () => {
  const item = { id: "first", prompt: "Which example leaks?", options: ["A", "B"], correct: 1, feedback: ["Explain A.", "Explain B."], difficulty: 2 };
  const review = { topic: "Leakage", lesson: "prevent-data-leakage" };
  const check = {
    id: "assessment", threshold: 0.8, forms: [[{ ...item, review }], [{ ...item, id: "second", review }]],
    application: [{ ...item, id: "application" }, { ...item, id: "application-retry" }],
  };
  assert.doesNotThrow(() => validateModuleAssessment(check, new Set([review.lesson])));
  assert.throws(() => validateModuleAssessment(check, new Set()), /review lesson in its path/);
  assert.throws(() => validateModuleAssessment({ ...check, application: [check.application[0]] }, new Set([review.lesson])), /two application questions/);
  assert.throws(() => validateModuleAssessment({ ...check, application: [{ ...check.application[0], feedback: [] }, check.application[1]] }, new Set([review.lesson])), /invalid or duplicate/);
  const uneven = { ...check, forms: [check.forms[0], [{ ...check.forms[1][0], review: { ...review, topic: "Metrics" } }]] };
  assert.throws(() => validateModuleAssessment(uneven, new Set([review.lesson])), /same topics, lessons, and authored difficulties/);
  const mismatched = { ...check, forms: [check.forms[0], [{ ...check.forms[1][0], difficulty: 1 }]] };
  assert.throws(() => validateModuleAssessment(mismatched, new Set([review.lesson])), /authored difficulties/);
  const unrated = { ...check, application: [{ ...check.application[0], difficulty: undefined }, check.application[1]] };
  assert.throws(() => validateModuleAssessment(unrated, new Set([review.lesson])), /needs an authored difficulty/);
});

test("recall, application, and review need distinct, complete questions", () => {
  const item = { id: "review-1", prompt: "Which example leaks?", options: ["A", "B"], correct: 1, feedback: ["Explain A.", "Explain B."] };
  assert.throws(() => validateQuestions("Lesson", { review: [] }), /needs at least one review question/);
  assert.throws(() => validateQuestions("Lesson", { recall: [item], review: [item] }), /duplicate review question/);
  assert.throws(() => validateQuestions("Lesson", { review: [{ ...item, correct: 2 }] }), /invalid or duplicate review question/);
});

test("specialist modules have matched retries and application tasks distinct from placement", async () => {
  const { assessments } = await import("../src/lib/module-assessments.ts");
  const { diagnosticBank } = await import("../src/lib/diagnostic-bank.ts");
  const prompts = new Set();
  for (const path of ["data-science", "deep-learning"]) {
    for (const { module, items } of diagnosticBank[path]) {
      const check = assessments[module];
      const lessons = new Set(items.map(item => item.lesson));
      validateModuleAssessment(check, lessons);
      for (const form of check.forms) {
        assert.equal(form.length, 5);
        assert.deepEqual(new Set(form.map(item => item.review.lesson)), lessons);
      }
      for (const item of [...items, ...check.forms.flat(), ...check.application]) {
        assert.ok(!prompts.has(item.prompt), item.id);
        prompts.add(item.prompt);
      }
    }
  }
});

test("every curriculum module has a matched check and placement coverage in path order", async () => {
  const { assessments } = await import("../src/lib/module-assessments.ts");
  const { diagnosticBank } = await import("../src/lib/diagnostic-bank.ts");
  const { validateDiagnostic } = await import("../src/lib/diagnostic.ts");
  function entries(folder) {
    const dir = new URL(`../src/content/${folder}/`, import.meta.url);
    return readdirSync(dir).filter(name => /\.mdx?$/.test(name)).map(name => {
      const source = readFileSync(new URL(name, dir), "utf8");
      return { id: name.split(".")[0], field: key => source.match(new RegExp(`^${key}: (.+)$`, "m"))?.[1] };
    });
  }
  const modules = entries("modules");
  const lessons = entries("lessons");
  assert.deepEqual(Object.keys(assessments).sort(), modules.map(entry => entry.id).sort());
  for (const { id, field } of entries("paths")) {
    const sequence = modules.filter(module => module.field("path") === id)
      .sort((a, b) => Number(a.field("order")) - Number(b.field("order")));
    const links = new Map(sequence.map(module => [module.id, new Set(
      lessons.filter(lesson => lesson.field("module") === module.id).map(lesson => lesson.id),
    )]));
    if (field("specializationOf")) {
      assert.ok(entries("paths").some(path => path.id === field("specializationOf") && !path.field("specializationOf")));
    } else {
      validateDiagnostic(id, diagnosticBank[id], links);
    }
    const allLessons = new Set([...links.values()].flatMap(ids => [...ids]));
    for (const module of sequence) {
      const assessment = assessments[module.id];
      validateModuleAssessment(assessment, allLessons);
      assert.ok(assessment.forms.every(form => form.length === 5));
    }
  }
});
