import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { chromium } from "playwright";
import { pagesDirectory } from "../scripts/site-paths.mjs";

// Exercise the production hostname guard using only files from the combined build.
// No page visit, tag request or measurement leaves this browser.
const origin = "https://hassanraza-ai.github.io";
const home = origin + "/vector-school/";
const browser = await chromium.launch({ executablePath: process.env.ACADEMY_CHROMIUM_PATH });
try {
  const page = await browser.newPage({ serviceWorkers: "block" });
  page.setDefaultTimeout(10000);
  const requests = [];
  await page.route("**/*", async route => {
    const url = new URL(route.request().url());
    if (url.origin === "https://www.googletagmanager.com") {
      requests.push(url);
      return route.fulfill({ contentType: "text/javascript", body: "" });
    }
    if (!url.href.startsWith(home)) return route.abort();
    const file = url.pathname.slice("/vector-school/".length);
    if (!["", "analytics-consent.js", "analytics.html"].includes(file)) return route.abort();
    return route.fulfill({
      contentType: file.endsWith(".js") ? "text/javascript" : "text/html",
      body: await readFile(join(pagesDirectory, file || "index.html")),
    });
  });
  const tag = page.waitForResponse(response => response.url().startsWith("https://www.googletagmanager.com/"));
  await page.goto(home);
  await tag;
  await page.getByRole("button", { name: "Analytics on" }).click();
  assert.equal(requests.length, 1);
  assert.equal(requests[0].searchParams.get("id"), "G-SHWY9FXZK6");
  await page.getByRole("button", { name: "Turn off" }).click();
  await page.reload();
  await page.getByRole("button", { name: "Analytics off" }).waitFor();
  assert.equal(await page.locator('iframe[src$="analytics.html"]').count(), 0);
  assert.equal(requests.length, 1);
  console.log("Original school analytics kept its measurement ID and honored opt-out after reload.");
} finally {
  await browser.close();
}
