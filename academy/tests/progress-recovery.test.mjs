import assert from "node:assert/strict";
import { test } from "node:test";
import { baselineKey, previousProgress } from "../src/lib/account-sync.ts";
import { planAccountMigration } from "../src/lib/account-migration.ts";
import { emptyLesson, emptyProgress, mergeProgress, parseProgress } from "../src/lib/progress-model.ts";
import { maxBackupBytes, progressBackup, readBackup } from "../src/lib/progress-backup.ts";
import { resetProgress } from "../src/lib/progress.ts";

test("large account, guest and earlier indented backups restore into an empty browser", async () => {
  const lesson = { ...emptyLesson(), notes: "é".repeat(3900) };
  for (const count of [600, 800]) {
    const progress = { version: 1, lessons: Object.fromEntries(Array.from({ length: count }, (_, i) => [`lesson-${i}`, lesson])) };
    for (const file of [progressBackup(progress), new Blob([JSON.stringify(progress, null, 2)])]) {
      assert.ok(file.size > 2_000_000);
      assert.deepEqual(mergeProgress(emptyProgress(), parseProgress(await readBackup(file))), progress);
    }
  }
});

test("oversize backups are rejected before reading", async () => {
  await assert.rejects(readBackup({ size: maxBackupBytes + 1, text: () => assert.fail() }), /16 MiB/);
});

test("guest reset forgets every account baseline before a new lesson is compared", async t => {
  function stub(name, value) {
    const descriptor = Object.getOwnPropertyDescriptor(globalThis, name);
    Object.defineProperty(globalThis, name, { configurable: true, value });
    t.after(() => descriptor ? Object.defineProperty(globalThis, name, descriptor) : delete globalThis[name]);
  }
  const account = { version: 1, lessons: { demo: { ...emptyLesson(), prediction: "Keep this" } } };
  const remote = { revision: 3, cleared: 0, progress: account };
  const key = baselineKey("https://example.org", "one");
  const values = new Map([[key, JSON.stringify(remote)], [baselineKey("https://example.org", "two"), JSON.stringify(remote)], ["preference", "keep"]]);
  stub("localStorage", {
    get length() { return values.size; }, key: index => [...values.keys()][index],
    getItem: id => values.get(id), removeItem: id => values.delete(id),
  });
  stub("window", new EventTarget());
  let deleted;
  const transaction = { objectStore: () => ({ delete: id => {
    deleted = id;
    queueMicrotask(() => transaction.oncomplete());
  } }) };
  stub("indexedDB", { open() {
    const request = { result: { transaction: () => transaction } };
    queueMicrotask(() => request.onsuccess());
    return request;
  } });
  assert.deepEqual(previousProgress(key, remote), account);
  await resetProgress();
  assert.equal(deleted, "guest");
  assert.deepEqual([...values], [["preference", "keep"]]);
  const browser = { version: 1, lessons: { demo: emptyLesson() } };
  const result = planAccountMigration({ account, browser, previous: previousProgress(key, remote) });
  assert.equal(result.progress.lessons.demo.prediction, "Keep this");
});
