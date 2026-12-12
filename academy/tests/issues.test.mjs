import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { academyIssue } from "../src/lib/issues.ts";

test("preview drafts and release forms retain the correct public context", () => {
  for (const [form, title, fields, draft] of [
    ["content", "Report a correction", { page: "gradient-descent", version: "0.1.0" }, "Correction draft"],
    ["project", "Share a capstone", { project: "Audit an AI use case" }, "Showcase permission: No"],
    ["accessibility", "Report a lab barrier", { page: "gradient-descent" }, "Accessibility draft"],
    ["proposal", "Propose an exercise", { path: "AI Foundations" }, "Proposal draft"],
    ["showcase-removal", "Withdraw a listing", { listing: "example-listing" }, "Listing ID or link"],
  ]) {
    const preview = new URL(academyIssue(form, title, fields, draft, false));
    assert.equal(preview.pathname, "/hassanraza-ai/vector-school/issues/new");
    assert.equal(preview.searchParams.get("title"), title);
    assert.equal(preview.searchParams.get("body"), draft);
    assert.equal(preview.searchParams.has("template"), false);

    const release = new URL(academyIssue(form, title, fields, draft, true));
    assert.equal(release.pathname, preview.pathname);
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
