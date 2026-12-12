import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { test } from "node:test";
import { parseFrontmatter } from "astro/markdown";
import { objectiveEvidence, validateObjectiveEvidence } from "../src/lib/objective-evidence.ts";

const directory = new URL("../src/content/lessons/", import.meta.url);

test("the preview has two to four prerequisite questions and evidence for every objective", () => {
  const files = readdirSync(directory).filter(file => file.endsWith(".mdx"));
  assert.equal(Object.keys(objectiveEvidence).length, files.length);
  for (const file of files) {
    const lesson = file.slice(0, -4);
    const text = readFileSync(new URL(file, directory), "utf8");
    const quickCheck = text.match(/^## Quick check\s*([\s\S]*?)(?=^## )/m)?.[1] ?? "";
    const promptCount = [...quickCheck.matchAll(/<summary>/g)].length;
    assert.ok(promptCount >= 2 && promptCount <= 4, `${lesson} has ${promptCount} prerequisite checks`);
    const objectives = text.match(/^objectives:\n((?:  - .*\n)+)/m)?.[1] ?? "";
    assert.equal([...objectives.matchAll(/^  - /gm)].length, objectiveEvidence[lesson]?.length, lesson);
  }
});

test("each launch lesson has a worked example and a practice step before its independent checks", () => {
  for (const file of readdirSync(directory).filter(file => file.endsWith(".mdx"))) {
    const lesson = readFileSync(new URL(file, directory), "utf8");
    const sections = [...lesson.matchAll(/^## (.+)$/gm)];
    assert.equal(sections[0]?.[1], "Quick check", file);
    assert.equal(sections[1]?.[1], "Why this matters", file);
    const start = /<[A-Z]\w*Practice\b/.exec(lesson);
    assert.ok(start, `${file} needs independent practice`);
    const example = sections.filter(section => section.index < start.index).at(-1);
    assert.ok(example && example.index > sections[1].index, `${file} needs a worked example before independent practice`);
    const beforePractice = lesson.slice(example.index, start.index);
    const step = beforePractice.match(/^### (.+)\n+([\s\S]+?)<details>\s*<summary>([^<]+)<\/summary>\s*<p>([\s\S]+?)<\/p>\s*<\/details>/m);
    assert.ok(step && beforePractice.slice(example[0].length, step.index).trim(), `${file} needs a worked example before the practice prompt`);
    assert.ok(step?.[2].trim() && step[4].trim(), `${file} needs a practice prompt and a worked answer before independent practice`);
  }
});

test("objective evidence links recall, transfer, and an available rubric criterion", () => {
  const outcomes = ["Classify a system"];
  const recall = ["ai-systems-recall-1"];
  const transfer = ["ai-systems-transfer-1"];
  const path = new Map([["ai-use-case-audit", new Set(["scope"])]]);
  assert.doesNotThrow(() => validateObjectiveEvidence("what-counts-as-ai", outcomes, recall, transfer, path));
  assert.throws(() => validateObjectiveEvidence("what-counts-as-ai", [], recall, transfer, path), /one evidence record/);
  assert.throws(() => validateObjectiveEvidence("what-counts-as-ai", outcomes, recall, recall, path), /matching recall and application/);
  assert.throws(() => validateObjectiveEvidence("what-counts-as-ai", outcomes, recall, transfer, new Map()), /unavailable capstone criterion/);
});

test("every project reference uses a current rubric ID", () => {
  const projects = new URL("../src/content/projects/", import.meta.url);
  const criteria = new Map(readdirSync(projects).filter(file => file.endsWith(".mdx")).map(file => {
    const { frontmatter } = parseFrontmatter(readFileSync(new URL(file, projects), "utf8"));
    return [file.slice(0, -4), new Set(frontmatter.rubric.map(row => row.id))];
  }));
  for (const [lesson, rows] of Object.entries(objectiveEvidence)) {
    for (const { project } of rows) {
      if (project) assert.ok(criteria.get(project.project)?.has(project.criterion), lesson);
    }
  }
});
