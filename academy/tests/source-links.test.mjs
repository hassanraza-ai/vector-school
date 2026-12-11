import assert from "node:assert/strict";
import { test } from "node:test";
import { checkSource } from "../scripts/report-source-links.mjs";

test("confirms apparent HEAD failures with GET and keeps blocking and timeouts open", async () => {
  const url = "https://example.com/source";
  const methods = [];
  const mock = (head, get) => async (_, { method }) => {
    methods.push(method);
    return new Response(null, { status: method === "HEAD" ? head : get });
  };
  assert.deepEqual(await checkSource(url, mock(404, 200)), { outcome: "reachable", status: 200 });
  assert.deepEqual(methods, ["HEAD", "GET"]);
  assert.deepEqual(await checkSource(url, mock(404, 404)), { outcome: "missing", status: 404 });
  assert.deepEqual(await checkSource(url, mock(403, 403)), { outcome: "manual-check", status: 403 });
  assert.deepEqual(await checkSource(url, async () => { throw new Error("offline"); }),
    { outcome: "manual-check", status: null });
});
