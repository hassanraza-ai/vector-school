import assert from "node:assert/strict";
import { test } from "node:test";
import { accountRequest, commit, snapshot, previousProgress } from "../src/lib/account-sync.ts";

const progress = { version: 1, lessons: {} };
const original = { revision: 4, cleared: 1, progress };
const save = { operation: "save", payload: progress };

test("lost save response verifies the result without duplicating a write", async () => {
  const calls = [];
  const result = await commit(async change => {
    calls.push(change);
    if (change) throw new Error("connection lost");
    return { ...original, revision: 5 };
  }, original, save);
  assert.equal(result.applied, true);
  assert.deepEqual(calls, [{ ...save, expected_revision: 4 }, undefined]);
});

test("stale writes cannot restore cleared work or confirm a different revision", async () => {
  for (const remote of [{ ...original, revision: 5, cleared: 5 }, { ...original, revision: 6 }]) {
    const result = await commit(async change => {
      if (change) throw new Error("stale revision");
      return remote;
    }, original, save);
    assert.equal(result.applied, false);
    assert.deepEqual(result.current, remote);
  }
  await assert.rejects(commit(async () => { throw new Error("offline"); }, original, save), /offline/);
});

test("rejects malformed account data and a baseline from before deletion", t => {
  assert.throws(() => snapshot({ ...original, cleared: 8 }));
  assert.throws(() => snapshot({ ...original, progress: null }));
  let removed;
  const descriptor = Object.getOwnPropertyDescriptor(globalThis, "localStorage");
  Object.defineProperty(globalThis, "localStorage", { configurable: true, value: {
    getItem: () => JSON.stringify(original), removeItem: key => { removed = key; },
  } });
  t.after(() => descriptor ? Object.defineProperty(globalThis, "localStorage", descriptor) : delete globalThis.localStorage);
  assert.deepEqual(previousProgress("user", original), progress);
  assert.equal(previousProgress("user", { ...original, revision: 6, cleared: 5 }), undefined);
  assert.equal(removed, "user");
});

test("account switch prevents sending the reviewed payload", async t => {
  let sent = false;
  t.mock.method(globalThis, "fetch", () => { sent = true; });
  const auth = { getSession: async () => ({ data: { session: { user: { id: "other" } } } }) };
  await assert.rejects(accountRequest({ auth, user: "reviewer" }, save), /Session changed/);
  assert.equal(sent, false);
});
