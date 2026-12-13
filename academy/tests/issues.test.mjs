import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { academyIssue } from "../src/lib/issues.ts";

test("published forms retain only public context and prefill existing fields", () => {
  for (const [form, title, fields] of [
    ["content", "Report a correction", { page: "gradient-descent", version: "0.1.0" }],
    ["project", "Share a capstone", { project: "Audit an AI use case" }],
    ["accessibility", "Report a lab barrier", { page: "gradient-descent" }],
    ["proposal", "Propose an exercise", { path: "AI Foundations" }],
    ["showcase-removal", "Withdraw a listing", { listing: "example-listing" }],
  ]) {
    const release = new URL(academyIssue(form, title, fields));
    assert.equal(release.origin, "https://github.com");
    assert.equal(release.pathname, "/hassanraza-ai/vector-school/issues/new");
    assert.deepEqual([...release.searchParams.keys()], ["title", "template", ...Object.keys(fields)]);
    assert.equal(release.searchParams.get("title"), title);
    assert.equal(release.searchParams.get("template"), `academy-${form}.yml`);
    assert.equal(release.searchParams.has("body"), false);
    const template = readFileSync(new URL(`../../.github/ISSUE_TEMPLATE/academy-${form}.yml`, import.meta.url), "utf8");
    for (const [id, value] of Object.entries(fields)) {
      assert.equal(release.searchParams.get(id), value);
      assert.ok(template.split("\n").includes(`    id: ${id}`));
    }
    if (form === "project") assert.match(template, /- "No"\n\s+- "Yes"\n\s+default: 0/);
  }
});
