import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { chromium } from "playwright";
import { servePreview } from "./preview-server.mjs";

const preview = await servePreview();
const account = new URL("account/", preview.home);
const provider = "https://auth.example.test";
const syncEnabled = Boolean(process.env.PUBLIC_ACADEMY_BACKUP_RETENTION?.trim());
const lesson = "what-counts-as-ai";
const button = (device, name) => device.getByRole("button", { name });
async function downloadProgress(device, name) {
  const download = device.waitForEvent("download");
  await button(device, name).click();
  return JSON.parse(await readFile(await (await download).path(), "utf8"));
}
let browser;

try {
  browser = await chromium.launch({ executablePath: process.env.ACADEMY_CHROMIUM_PATH });
  const page = await browser.newPage();
  page.setDefaultTimeout(10_000);
  const requests = [];
  const operations = [];
  let remote = { revision: 0, cleared: 0, progress: { version: 1, lessons: {} } };
  let exported;
  let unavailable = false;
  let pendingSave;
  let loseResponse = false;
  const handler = async route => {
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
      case "/rest/v1/rpc/academy_sync": {
        assert.equal(request.headers().authorization, "Bearer fixture-access-token");
        const body = request.postDataJSON();
        assert.equal(body.expected_user, "fixture-user");
        operations.push(body.operation);
        if (unavailable) return route.abort("internetdisconnected");
        if (body.operation === "save" && pendingSave) await pendingSave.promise;
        if (body.operation !== "read") {
          if (body.expected_revision !== remote.revision) return route.fulfill({ status: 409, headers });
          remote.revision++;
          if (body.operation === "clear") {
            remote.cleared = remote.revision;
            remote.progress = { version: 1, lessons: {} };
          } else {
            assert.equal(body.operation, "save");
            remote.progress = body.payload;
          }
          if (loseResponse) {
            loseResponse = false;
            return route.abort();
          }
        }
        return route.fulfill({ headers, json: remote });
      }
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
  };
  await page.route(`${provider}/**`, handler);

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
  await signOut.waitFor();
  assert.deepEqual(requests, ["/auth/v1/authorize", "/auth/v1/token"]);
  if (syncEnabled) {
    const compare = async device => {
      await button(device, "Compare copies").click();
      await device.getByText("Review both copies before saving.").waitFor();
    };
    const save = async device => {
      await button(device, "Save combined work").click();
      await device.getByText("Account and browser saved.").waitFor();
    };
    const guest = (device, notes) => device.evaluate(({ lesson, notes }) => new Promise((resolve, reject) => {
      const request = indexedDB.open("vector-school.academy", 1);
      request.onupgradeneeded = () => request.result.createObjectStore("progress");
      request.onsuccess = () => {
        const tx = request.result.transaction("progress", "readwrite");
        const store = tx.objectStore("progress");
        if (notes !== undefined) store.put({ version: 1, lessons: { [lesson]: {
          notes, attempts: [{ itemId: "recall", correct: true, at: "2026-01-01T00:00:00.000Z" }],
          prediction: "", reflection: "", lastSection: "", lastAccessed: "",
        } } }, "guest");
        const read = store.get("guest");
        tx.oncomplete = () => { request.result.close(); resolve(read.result.lessons[lesson].notes); };
        tx.onabort = () => reject(tx.error);
      };
    }), { lesson, notes });
    await guest(page, "draft");
    await compare(page);
    assert.equal(remote.revision, 0);
    // The mutation and the follow-up read both fail before reaching the account.
    unavailable = true;
    const submit = button(page, "Save combined work");
    await submit.click();
    await page.getByText(/Could not confirm account data/).waitFor();
    assert.equal(await submit.count(), 0);
    assert.equal(await guest(page), "draft");
    assert.equal(remote.revision, 0);
    assert.deepEqual(operations, ["read", "save", "read"]);

    // Retry explicitly. Hold the request open during a double-click, then lose
    // only its response. A single read should confirm the committed revision.
    unavailable = false;
    await compare(page);
    pendingSave = Promise.withResolvers();
    loseResponse = true;
    try {
      await submit.dblclick();
      assert.ok(await submit.isDisabled());
      assert.ok(await button(page, "Compare copies").isDisabled());
    } finally {
      pendingSave.resolve();
      pendingSave = undefined;
    }
    await page.getByText("Account and browser saved.").waitFor();
    assert.deepEqual(operations.slice(3), ["read", "save", "read"]);
    assert.equal(remote.revision, 1);

    const other = await browser.newPage();
    await other.route(`${provider}/**`, handler);
    await other.goto(account.href);
    await button(other, "Sign in with GitHub").click();
    await compare(other);
    await save(other);
    assert.equal(await guest(other), "draft");
    await page.context().setOffline(true);
    await guest(page, "offline edit");
    await page.context().setOffline(false);
    await compare(page);
    await guest(other, "second device");
    await compare(other);
    await save(other);
    await button(page, "Save combined work").click();
    await page.getByText(/Save not confirmed/).waitFor();
    assert.equal(await button(page, "Save combined work").isDisabled(), true);
    await page.getByLabel(/browser — offline edit/).check();
    await save(page);
    assert.equal(remote.progress.lessons[lesson].notes, "offline edit");
    assert.equal(remote.progress.lessons[lesson].attempts.length, 1);
    // Export from the device whose local copy differs from the latest account.
    exported = await downloadProgress(other, "Export account");
    assert.deepEqual(exported, remote.progress);
    assert.equal(await guest(other), "second device");
    await compare(other);
    await compare(page);
    assert.deepEqual(await downloadProgress(page, "Download and review deletion"), exported);
    await button(page, "Cancel").click();
    assert.equal(await button(page, "Confirm deletion").count(), 0);
    assert.deepEqual(remote.progress, exported);
    assert.deepEqual(await downloadProgress(page, "Download and review deletion"), exported);
    await button(page, "Confirm deletion").click();
    await page.getByText("Account work cleared. Browser work kept.").waitFor();
    await button(other, "Save combined work").click();
    await other.getByText(/This account was cleared/).waitFor();
    assert.deepEqual(remote.progress.lessons, {});
    assert.equal(await guest(page), "offline edit");
    await other.close();
  }
  const logout = page.waitForResponse(response => response.url().startsWith(`${provider}/auth/v1/logout`));
  await signOut.press("Enter");
  assert.equal((await logout).status(), 204);
  await signIn.waitFor();
  assert.equal(requests.at(-1), "/auth/v1/logout");
  assert.equal(await page.getByText("Manual sync").count(), 0);
  const afterLogout = requests.length;
  await page.reload();
  await page.getByRole("status").filter({ hasText: "Signed out." }).waitFor();
  if (syncEnabled) {
    await page.goto(new URL(`lessons/${lesson}/`, preview.home).href);
    await page.waitForFunction(() => document.querySelector("#private-lesson-notes")?.value === "offline edit");
    await page.getByLabel("Notes for this lesson").fill("guest revision");
    await button(page, "Save notes").click();
    await page.getByText("Notes saved in this browser.").waitFor();

    // Re-import the account backup twice. Guest edits win and attempts stay unique.
    for (let run = 0; run < 2; run++) {
      await page.goto(new URL("progress/", preview.home).href);
      const input = page.getByLabel("Import a Vector School backup").and(page.locator("input:enabled"));
      await input.setInputFiles({
        name: "academy-account-v1.json", mimeType: "application/json", buffer: Buffer.from(JSON.stringify(exported)),
      });
      await page.getByText("Backup imported. Existing notes were preserved.").waitFor();
    }
    const restored = await downloadProgress(page, "Export progress");
    assert.equal(restored.lessons[lesson].notes, "guest revision");
    assert.deepEqual(restored.lessons[lesson].attempts, exported.lessons[lesson].attempts);
    assert.deepEqual(remote.progress.lessons, {});
  }
  assert.deepEqual(requests.slice(afterLogout), []);
  console.log("Account flow completed GitHub PKCE, restored the browser session, and signed out using a mocked provider.");
} finally {
  await browser?.close();
  await preview.close();
}
