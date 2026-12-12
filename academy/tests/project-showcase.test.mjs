import assert from "node:assert/strict";
import { readdirSync } from "node:fs";
import { test } from "node:test";
import registry from "../src/content/project-showcase.json" with { type: "json" };
import { validateProjectShowcase } from "../src/lib/project-showcase.ts";

const projects = new URL("../src/content/projects/", import.meta.url);
const projectIds = new Set(readdirSync(projects).filter(name => name.endsWith(".mdx")).map(name => name.slice(0, -4)));
const approved = {
  id: "inspection-service-demo",
  projectId: "ml-service",
  title: "Inspection service demo",
  summary: "A service that reports its inspection threshold and the cost of false alerts.",
  byline: "Example learner",
  url: "https://example.com/inspection-demo",
  consentOn: "2026-12-09",
  reviewedOn: "2026-12-10",
  reviewRecord: "https://github.com/hassanraza-ai/vector-school/issues/123456#issuecomment-123456",
};

test("the showcase accepts reviewed entries and optional attribution", () => {
  assert.deepEqual(validateProjectShowcase([approved], projectIds), [approved]);

  const withoutByline = {
    ...approved,
    reviewRecord: "https://github.com/hassanraza-ai/vector-school/pull/123456",
  };
  delete withoutByline.byline;
  assert.deepEqual(validateProjectShowcase([withoutByline], projectIds), [withoutByline]);
});

test("the showcase accepts an empty registry and validates the checked-in entries", () => {
  assert.deepEqual(validateProjectShowcase([], projectIds), []);
  assert.doesNotThrow(() => validateProjectShowcase(registry, projectIds));
});

test("entries refer to known projects and have unique slug IDs", () => {
  assert.throws(() => validateProjectShowcase([{ ...approved, projectId: "missing-project" }], projectIds), /unknown projectId/);
  assert.throws(() => validateProjectShowcase([approved, approved], projectIds), /repeats showcase id/);
  assert.throws(() => validateProjectShowcase([{ ...approved, id: "Invalid ID" }], projectIds), /lowercase slug/);
});

test("display fields contain bounded nonblank plain text", () => {
  assert.throws(() => validateProjectShowcase([{ ...approved, title: "  " }], projectIds), /title must be nonblank plain text/);
  assert.throws(() => validateProjectShowcase([{ ...approved, summary: "a".repeat(301) }], projectIds), /summary must be nonblank plain text/);
  assert.throws(() => validateProjectShowcase([{ ...approved, byline: "<a>Someone</a>" }], projectIds), /byline must be nonblank plain text/);
});

test("showcase URLs must be public HTTPS links without credentials", () => {
  for (const url of [
    "javascript:alert(1)",
    "http://example.com/demo",
    "https://user:password@example.com/demo",
    "https://@example.com/demo",
    "https://localhost/demo",
    "https://192.168.0.2/demo",
  ]) {
    assert.throws(() => validateProjectShowcase([{ ...approved, url }], projectIds), /url must be a public HTTPS URL/, url);
  }
});

test("consent and review require real calendar dates in chronological order", () => {
  for (const field of ["consentOn", "reviewedOn"]) {
    const error = new RegExp(`${field} must be a valid YYYY-MM-DD date`);
    assert.throws(() => validateProjectShowcase([{ ...approved, [field]: "" }], projectIds), error);
    assert.throws(() => validateProjectShowcase([{ ...approved, [field]: "2026-02-29" }], projectIds), error);
  }
  assert.throws(() => validateProjectShowcase([{ ...approved, reviewedOn: "2026-12-08" }], projectIds), /reviewedOn must be on or after consentOn/);
  assert.doesNotThrow(() => validateProjectShowcase([{ ...approved, reviewedOn: approved.consentOn }], projectIds));
});

test("review records point to public issues or PRs in the Vector School repository", () => {
  for (const reviewRecord of [
    "https://github.com/hassanraza-ai/other-repo/issues/123",
    "https://github.com/hassanraza-ai/vector-school/issues/new",
    "https://github.com.example.com/hassanraza-ai/vector-school/pull/123",
  ]) {
    assert.throws(() => validateProjectShowcase([{ ...approved, reviewRecord }], projectIds), /reviewRecord must link to a Vector School GitHub issue or pull request/, reviewRecord);
  }
});
