import assert from "node:assert/strict";
import { test } from "node:test";
import { finderQuestions, findPaths, readFinderAnswers } from "../src/lib/path-finder.ts";

const foundation = "ai-foundations";
const engineer = "machine-learning-engineer";
const catalog = Object.fromEntries([foundation, engineer, "data-science", "deep-learning", "genai", "mlops", "vision", "nlp", "product", "research"].map(id => [id, {
  id,
  title: id,
  lessons: Array.from({ length: 11 }, (_, index) => ({ id: `${id}-${index + 1}`, title: `Lesson ${index + 1}`, minutes: 25 })),
  project: { id: `${id}-project`, title: "Project", hours: [4, 6] },
}]));
const beginner = {
  interest: "models", python: "none", math: "none", hours: "3",
  goal: "curiosity", domain: "education", style: "guided", work: "build",
};

test("requires exactly the eight known answer categories and rejects an unknown choice", () => {
  assert.equal(finderQuestions.length, 8);
  const answers = new FormData();
  for (const [id, value] of Object.entries(beginner)) answers.set(id, value);
  assert.deepEqual(readFinderAnswers(answers), beginner);
  answers.delete("style");
  assert.equal(readFinderAnswers(answers), undefined);
  answers.set("style", "__proto__");
  assert.equal(readFinderAnswers(answers), undefined);
});

test("starts a no-code learner in Foundations and fits a limited week", () => {
  const plan = findPaths(beginner, catalog);
  assert.deepEqual(plan.ranked.map(path => path.id), [foundation, engineer]);
  assert.equal(plan.ranked[1].gaps.length, 2);
  assert.equal(plan.week.length + 2, 7);
  assert.ok(plan.week.reduce((total, day) => total + day.minutes, 0) + plan.projectMinutes + 10 <= 180);
  assert.deepEqual(plan.week.flatMap(day => day.lessons.map(lesson => lesson.id)),
    catalog[foundation].lessons.slice(0, 3).map(lesson => lesson.id));
  assert.match(plan.projectTask, /library/);
});

test("starts a prepared learner with a technical goal in the engineer path", () => {
  const plan = findPaths({ ...beginner, python: "fluent", math: "fluent", hours: "10", goal: "job", style: "explore", work: "deploy" }, catalog);
  assert.deepEqual(plan.ranked.map(path => path.id), [engineer, foundation]);
  assert.equal(plan.ranked[0].gaps.length, 0);
  assert.ok(plan.week.flatMap(day => day.lessons).length > 3);
  assert.match(plan.projectTask, /Sketch your own example/);
  assert.match(plan.wrapUp, /interview/);
});

test("calls out the missing prerequisite and keeps the route open", () => {
  const plan = findPaths({ ...beginner, python: "scripts", work: "analyze" }, catalog);
  assert.equal(plan.ranked[0].id, foundation);
  assert.equal(plan.ranked[1].id, "data-science");
  assert.deepEqual(plan.ranked[1].gaps, ["Compare means and variation and explain what a sample represents."]);
});

test("specialist interests lead to the corresponding lessons and stay within budget", () => {
  for (const [interest, id] of [["networks", "deep-learning"], ["analytics", "data-science"],
    ["genai", "genai"], ["mlops", "mlops"], ["vision", "vision"], ["nlp", "nlp"], ["experiments", "research"]]) {
    const paths = structuredClone(catalog);
    paths[id].lessons.forEach(lesson => { lesson.minutes = 50; });
    const plan = findPaths({ ...beginner, interest, python: "scripts", math: "statistics" }, paths);
    assert.equal(plan.ranked[0].id, id);
    assert.equal(plan.week[0].lessons[0].id, paths[id].lessons[0].id);
    assert.ok(plan.week.reduce((total, day) => total + day.minutes, 0) + plan.projectMinutes + 10 <= 180);
    assert.deepEqual(findPaths({ ...beginner, interest }, paths).ranked.map(path => path.id), [foundation, id]);
  }
});

test("product decisions offer a no-code capstone", () => {
  const plan = findPaths({ ...beginner, interest: "product", work: "lead" }, catalog);
  assert.deepEqual(plan.ranked.map(path => path.id), ["product", foundation]);
  assert.deepEqual(plan.ranked[0].gaps, []);
});
