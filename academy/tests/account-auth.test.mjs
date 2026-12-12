import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { test } from "node:test";
import { createAccountAuth } from "../src/lib/account-auth-client.ts";
import { readAccountAuthConfig } from "../src/lib/account-auth-config.mjs";

const origin = "https://auth.example.test";
const publishableKey = "sb_publishable_fixture";

test("only enables account sign-in for an HTTPS origin and a publishable key", () => {
  assert.equal(readAccountAuthConfig(), undefined);
  assert.equal(readAccountAuthConfig(origin), undefined);
  assert.equal(readAccountAuthConfig(origin, "sb_secret_fixture"), undefined);
  assert.equal(readAccountAuthConfig(origin, `${publishableKey}\n`), undefined);
  for (const url of ["http://auth.example.test", `${origin}/auth`, `${origin}?x=y`, `${origin}#hash`, "https://user@auth.example.test"]) {
    assert.equal(readAccountAuthConfig(url, publishableKey), undefined);
  }
  assert.deepEqual(readAccountAuthConfig(`${origin}/`, publishableKey), { origin, publishableKey });
});

test("uses the official SDK for GitHub S256 PKCE, code exchange and this browser's sign-out", async t => {
  const requests = [];
  t.mock.method(globalThis, "fetch", async (input, init) => {
    const url = new URL(input);
    assert.equal(url.origin, origin);
    assert.equal(init.method, "POST");
    requests.push({ url, init });
    if (url.pathname === "/auth/v1/token") {
      return Response.json({
        access_token: "fixture-access-token", refresh_token: "fixture-refresh-token", expires_in: 3600,
        user: { id: "fixture-user" },
      });
    }
    assert.equal(url.pathname, "/auth/v1/logout");
    return new Response(null, { status: 204 });
  });
  const auth = createAccountAuth(origin, publishableKey);
  t.after(() => auth.stopAutoRefresh());
  const redirectTo = "https://school.example.test/vector-school/academy/account/";
  const { data, error } = await auth.signInWithOAuth({ provider: "github", options: { redirectTo, skipBrowserRedirect: true } });
  assert.ifError(error);
  const authorize = new URL(data.url);
  assert.equal(authorize.origin, origin);
  assert.equal(authorize.pathname, "/auth/v1/authorize");
  assert.equal(authorize.searchParams.get("provider"), "github");
  assert.equal(authorize.searchParams.get("redirect_to"), redirectTo);
  assert.equal(authorize.searchParams.get("code_challenge_method"), "s256");
  assert.equal(requests.length, 0);

  const completed = await auth.exchangeCodeForSession("fixture-code");
  assert.ifError(completed.error);
  assert.equal(completed.data.session.user.id, "fixture-user");
  const token = requests[0];
  const { auth_code, code_verifier } = JSON.parse(token.init.body);
  assert.equal(token.url.searchParams.get("grant_type"), "pkce");
  assert.equal(auth_code, "fixture-code");
  assert.equal(authorize.searchParams.get("code_challenge"), createHash("sha256").update(code_verifier).digest("base64url"));

  assert.ifError((await auth.signOut({ scope: "local" })).error);
  assert.equal(requests[1].url.searchParams.get("scope"), "local");
  assert.equal((await auth.getSession()).data.session, null);
});
