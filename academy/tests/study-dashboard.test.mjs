import assert from "node:assert/strict";
import { test } from "node:test";
import { emptyLesson } from "../src/lib/progress-model.ts";
import { studyDashboard } from "../src/lib/study-dashboard.ts";

const paths = [{
  id: "foundations", title: "Foundations", url: "/paths/foundations/",
  modules: [{
    id: "core", title: "Core ideas", url: "/modules/core/",
    lessons: [{
      id: "lesson", title: "Compare policies", url: "/lessons/lesson/",
      recall: ["recall-one", "recall-two"], application: ["apply-one", "apply-two"],
      objectives: [
        { id: "risks", title: "Identify risks", recall: ["recall-one"], application: ["apply-one"] },
        { id: "costs", title: "Compare costs", recall: ["recall-two"], application: ["apply-two"] },
      ],
    }],
    check: { id: "formal-check", recall: ["form-one"], application: ["project-case"] },
  }],
  projects: [{ id: "audit", title: "Audit a policy", url: "/projects/audit/", criteria: ["data", "decision"] }],
}];
const links = { review: "/review/", explore: "/paths/" };
const now = new Date(2026, 11, 9, 12);
const at = new Date(2026, 11, 8, 12).toISOString();
const attempt = itemId => ({ itemId, correct: true, at });

test("a new guest can explore and sees no mastery or due reviews", () => {
  const model = studyDashboard({ version: 1, lessons: {} }, paths, links, now);
  assert.equal(model.latestLesson, undefined);
  assert.equal(model.weeklyMastered, 0);
  assert.deepEqual(model.actions.map(action => action.id), ["explore"]);
});

test("a learner who starts with a capstone can still see its milestones", () => {
  const model = studyDashboard({
    version: 1, lessons: {},
    projects: { audit: { levels: { data: "proficient" }, reflection: "", updatedAt: at } },
  }, paths, links, now);
  assert.equal(model.projects[0].assessed, 1);
  assert.ok(model.actions.some(action => action.id === "project-audit"));
});

test("due reviews precede an unfinished lesson and a module, with no evidence from a page view", () => {
  const record = { ...emptyLesson(), lastSection: "practice", lastAccessed: at, reviewDue: "2026-12-08" };
  const model = studyDashboard({ version: 1, lessons: { lesson: record } }, paths, links, now);
  assert.equal(model.dueCount, 1);
  assert.equal(model.actions.find(action => action.id === "lesson-lesson").url, "/lessons/lesson/#practice");
  assert.deepEqual(model.actions.map(action => action.id), ["review", "lesson-lesson", "module-core", "project-audit", "explore"]);
  assert.equal(model.recent.length, 0);
});

test("counts first lesson mastery in the current week and requires both checks for an objective or module", () => {
  const lesson = { ...emptyLesson(), lastAccessed: at, attempts: ["recall-one", "apply-one", "recall-two"].map(attempt) };
  const formalCheck = { ...emptyLesson(), attempts: ["form-one", "project-case"].map(attempt) };
  const model = studyDashboard({
    version: 1, lessons: { lesson, "formal-check": formalCheck },
    projects: { audit: { levels: { data: "proficient" }, reflection: "", updatedAt: at } },
  }, paths, links, now);
  assert.equal(model.weeklyMastered, 1);
  assert.deepEqual(model.recent.map(skill => skill.id), ["risks"]);
  assert.equal(model.projects[0].assessed, 1);
  assert.deepEqual(model.actions.map(action => action.id), ["project-audit", "explore"]);
  assert.deepEqual(model.badges.map(badge => badge.name), ["First lesson mastered", "First module check passed"]);
  const later = studyDashboard({ version: 1, lessons: { lesson } }, paths, links, new Date(2026, 11, 14, 12));
  assert.equal(later.weeklyMastered, 0);
});
