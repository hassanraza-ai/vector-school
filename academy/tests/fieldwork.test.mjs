import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { parseFrontmatter } from "astro/markdown";
import { fieldwork } from "../src/lib/fieldwork/index.ts";

const paths = new URL("../src/content/paths/", import.meta.url);
const projects = new URL("../src/content/projects/", import.meta.url);

test("each path links one challenge, one worked answer and three portfolio milestones to its capstone", () => {
  const ids = readdirSync(paths).filter(file => file.endsWith(".md")).map(name => name.slice(0, -3));
  const projectPaths = readdirSync(projects).filter(file => file.endsWith(".mdx")).map(file =>
    parseFrontmatter(readFileSync(new URL(file, projects), "utf8")).frontmatter.path);
  assert.deepEqual(Object.keys(fieldwork).sort(), ids.sort());
  const titles = new Set();
  for (const [path, guide] of Object.entries(fieldwork)) {
    assert.equal(projectPaths.filter(id => id === path).length, 1, path);
    assert.ok(!titles.has(guide.exercise.title));
    titles.add(guide.exercise.title);
    const { title, setup, tasks, result, explanation, extension, extensionAnswer } = guide.exercise;
    assert.equal(new Set(tasks).size, 3);
    assert.equal(new Set(guide.portfolio).size, 3);
    assert.equal(new Set(guide.pitfalls).size, 2);
    for (const text of [guide.role, guide.firstBuild, guide.dailyWork, guide.evaluation, ...guide.pitfalls,
      title, setup, ...tasks, result, explanation, extension, extensionAnswer, ...guide.portfolio]) {
      assert.ok(text.trim().length > 0, path);
    }
  }
});

import { decisionChecks } from "../src/lib/fieldwork/decision-checks.ts";
import { examples } from "../src/lib/rubric-examples.ts";

test("all project examples refer to real rubric criteria with separate numerical practice", () => {
  const expected = {
    "ai-foundations": 90, "machine-learning-engineer": 5, "data-science": 60, "deep-learning": 28800,
    genai: 48, mlops: 30, nlp: 10240, vision: 50, product: 12, research: 2,
    agents: 4, safety: 40, robotics: 4, edge: 6800, media: 72000, domain: 75, architect: 120, dataeng: 20,
  };
  for (const data of [expected, examples, decisionChecks]) assert.deepEqual(Object.keys(data).sort(), Object.keys(fieldwork).sort());
  for (const file of readdirSync(projects).filter(file => file.endsWith(".mdx"))) {
    const { frontmatter: { path, rubric } } = parseFrontmatter(readFileSync(new URL(file, projects), "utf8"));
    const example = examples[path];
    assert.ok(rubric.find(row => row.id === example.criterion)?.proficient, path);
    assert.equal(decisionChecks[path].answer, expected[path], path);
    for (const value of Object.values(decisionChecks[path])) {
      if (typeof value === "string") assert.ok(value.trim().length, path);
    }
  }
});
