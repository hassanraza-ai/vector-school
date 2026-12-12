import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { chromium } from "playwright";
import { servePreview } from "./preview-server.mjs";

const preview = await servePreview();
const account = new URL("account/", preview.home);
const provider = "https://auth.example.test";
let browser;

try {
  browser = await chromium.launch({ executablePath: process.env.ACADEMY_CHROMIUM_PATH });
  const page = await browser.newPage();
  page.setDefaultTimeout(10_000);
  const requests = [];
  await page.route(`${provider}/**`, async route => {
    const request = route.request();
    const url = new URL(request.url());
    const headers = {
      "access-control-allow-origin": account.origin,
      "access-control-allow-headers": request.headers()["access-control-request-headers"] ?? "*",
      "access-control-allow-methods": "GET, POST, OPTIONS",
    };
    if (request.method() === "OPTIONS") return route.fulfill({ status: 204, headers });
    requests.push(url.pathname);

    switch (url.pathname) {
      case "/auth/v1/authorize":
        assert.equal(url.searchParams.get("provider"), "github");
        assert.equal(url.searchParams.get("redirect_to"), account.href);
        assert.equal(url.searchParams.get("code_challenge_method"), "s256");
        return route.fulfill({ status: 302, headers: { ...headers, location: `${account.href}?code=fixture-code` } });
      case "/auth/v1/token":
        assert.equal(url.searchParams.get("grant_type"), "pkce");
        assert.equal(request.postDataJSON().auth_code, "fixture-code");
        return route.fulfill({ headers, json: {
          access_token: "fixture-access-token", refresh_token: "fixture-refresh-token", expires_in: 3600,
          user: { id: "fixture-user" },
        } });
      case "/auth/v1/logout":
        assert.equal(url.searchParams.get("scope"), "local");
        return route.fulfill({ status: 204, headers });
      default:
        assert.fail(`Unexpected auth request to ${url.pathname}`);
    }
  });

  const worker = await readFile(new URL("../dist/service-worker.js", import.meta.url), "utf8");
  assert.doesNotMatch(worker, /_astro\/(?:AccountSignIn|account-auth-client)\./);
  await page.goto(preview.home);
  const csp = page.locator('meta[http-equiv="content-security-policy"]');
  assert.equal((await csp.getAttribute("content")).includes(provider), false);
  await page.goto(account.href);
  assert.ok((await csp.getAttribute("content")).includes(`connect-src 'self' ${provider}`));
  const signIn = page.getByRole("button", { name: "Sign in with GitHub" });
  await page.getByRole("status").filter({ hasText: "Signed out." }).waitFor();
  assert.deepEqual(requests, []);
  await signIn.press("Enter");
  const signOut = page.getByRole("button", { name: "Sign out of this browser" });
  await signOut.waitFor();
  assert.equal(page.url(), account.href);
  await page.reload();
  const logout = page.waitForResponse(response => response.url().startsWith(`${provider}/auth/v1/logout`));
  await signOut.press("Enter");
  assert.equal((await logout).status(), 204);
  await signIn.waitFor();
  assert.deepEqual(requests, ["/auth/v1/authorize", "/auth/v1/token", "/auth/v1/logout"]);
  console.log("Account flow completed GitHub PKCE, restored the browser session, and signed out using a mocked provider.");
} finally {
  await browser?.close();
  await preview.close();
}
