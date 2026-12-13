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
