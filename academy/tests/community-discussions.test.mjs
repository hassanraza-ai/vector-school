import assert from "node:assert/strict";
import { test } from "node:test";
import { giscusOrigin, readCommunityDiscussions } from "../src/lib/community-discussions.ts";

const approved = {
  discussionNumber: 123456,
  categories: {
    questions: "fixture-q-a",
    showcase: "fixture-showcase",
    studyGroups: "fixture-study-groups",
    corrections: "fixture-content-corrections",
  },
};
const read = config => readCommunityDiscussions(JSON.stringify(config));

test("empty, invalid, and incomplete settings leave Discussions disabled", () => {
  for (const raw of [undefined, "", "{", "null", "[]", "1"]) {
    assert.equal(readCommunityDiscussions(raw), undefined);
  }
  for (const config of [
    { discussionNumber: 123456 },
    { ...approved, discussionNumber: 0 },
    { ...approved, discussionNumber: "123456" },
    { ...approved, discussionNumber: 3.14 },
    { ...approved, discussionNumber: Number.MAX_SAFE_INTEGER + 1 },
    { ...approved, repo: "another/project" },
    { ...approved, categories: { ...approved.categories, corrections: undefined } },
    { ...approved, categories: { ...approved.categories, corrections: approved.categories.questions } },
    { ...approved, categories: { ...approved.categories, extra: "extra-topic" } },
  ]) {
    assert.equal(read(config), undefined);
  }
});

test("configured routes link all four categories and pin the official widget to the same project", () => {
  const config = read(approved);
  const root = "https://github.com/hassanraza-ai/vector-school/discussions";
  assert.equal(config.discussion, `${root}/123456`);
  assert.deepEqual(config.links, [
    { label: "Questions and answers", href: `${root}/categories/fixture-q-a` },
    { label: "Project showcase", href: `${root}/categories/fixture-showcase` },
    { label: "Study groups", href: `${root}/categories/fixture-study-groups` },
    { label: "Content corrections", href: `${root}/categories/fixture-content-corrections` },
  ]);
  const widget = new URL(config.widget);
  assert.equal(giscusOrigin, "https://giscus.app");
  assert.equal(widget.origin, giscusOrigin);
  assert.equal(widget.pathname, "/en/widget");
  assert.equal(widget.searchParams.get("repo"), "hassanraza-ai/vector-school");
  assert.equal(widget.searchParams.get("number"), "123456");
  assert.equal(widget.searchParams.get("emitMetadata"), "0");
  assert.equal(widget.searchParams.has("session"), false);
});

test("category slugs cannot provide a URL or override the fixed GitHub paths", () => {
  for (const slug of ["https://example.com/", "//example.com", "../issues", "q-a?tab=1", "q-a#comments", "%2e%2e", "a/b", "a".repeat(81)]) {
    assert.equal(read({ ...approved, categories: { ...approved.categories, questions: slug } }), undefined, slug);
  }
});
