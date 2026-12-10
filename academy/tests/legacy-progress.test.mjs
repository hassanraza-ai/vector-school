import { strict as assert } from "node:assert";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { addLegacyBackup, isLegacyProgress, legacyBackup } from "../src/lib/legacy-progress.ts";

const fixture = JSON.parse(readFileSync(new URL("./fixtures/vector-school-progress-v1.json", import.meta.url), "utf8"));

test("original records, review dates, project code, and checks round-trip as an archive", () => {
  assert.equal(isLegacyProgress(fixture), true);
  const archived = legacyBackup(fixture, "file");
  assert.equal(archived.lessons, 2);
  assert.equal(archived.projects, 1);
  assert.deepEqual(JSON.parse(archived.json), fixture);
});

test("repeated imports deduplicate and retain independently imported workshop drafts", () => {
  const first = legacyBackup(fixture, "file");
  const browser = legacyBackup({ ...fixture, last: null }, "browser");
  const updated = legacyBackup({ ...fixture, last: "probability" }, "browser");
  assert.deepEqual(addLegacyBackup([first], legacyBackup(fixture, "browser")), [first]);
  assert.deepEqual(addLegacyBackup([browser, first], updated), [updated, first]);
});

test("an academy backup or invalid project record is rejected as a legacy archive", () => {
  assert.equal(isLegacyProgress({ version: 1, lessons: {} }), false);
  assert.throws(() => legacyBackup({ ...fixture, projects: { ml: "invalid" } }, "file"));
});
