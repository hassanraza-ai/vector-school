import assert from "node:assert/strict";
import { chromium } from "playwright";
import { base, school, servePreview } from "./preview-server.mjs";

const preview = await servePreview();
let browser;
try {
  browser = await chromium.launch({ executablePath: process.env.ACADEMY_CHROMIUM_PATH });
  const context = await browser.newContext();
  const page = await context.newPage();
  page.setDefaultTimeout(15000);
  const home = new URL(preview.home);

  await page.goto(home.href);
  await page.getByRole("link", { name: "Original school", exact: true }).click();
  assert.equal(new URL(page.url()).pathname, school);
  await page.goto(new URL(`${school}#lesson/descent/experiment`, home).href);
  await page.getByRole("heading", { name: "Exploring gradient descent", exact: true }).waitFor();
  const direct = new URL("lessons/gradient-descent?from=bookmark#lesson-lab", home);
  const redirect = await page.goto(direct.href);
  assert.ok(redirect.request().redirectedFrom(), "the directory URL redirects to its canonical path");
  direct.pathname += "/";
  assert.equal(page.url(), direct.href);

  const missing = await page.goto(new URL("lessons/missing-preview-lesson/", home).href);
  assert.equal(missing.status(), 404);
  await page.getByRole("heading", { name: "Page unavailable", exact: true }).waitFor();
  await page.goto(new URL("search/", home).href);
  const search = page.getByRole("searchbox", { name: "Search the academy" });
  await page.locator("astro-island:not([ssr])").filter({ has: search }).waitFor();
  await search.fill("objective");
  await search.press("Enter");
  const lesson = page.locator(".search-results").getByRole("link", { name: "Diagnose gradient descent" });
  assert.equal(await lesson.getAttribute("href"), `${base}lessons/gradient-descent/`);
  await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller));
  assert.equal(await page.evaluate(async () => (await navigator.serviceWorker.ready).scope), home.href);

  await context.setOffline(true);
  await page.goto(new URL("labs/", home).href);
  await page.getByRole("link", { name: "Gradient Descent Landscape", exact: true }).click();
  await page.getByRole("table", { name: "Optimizer readings", exact: false }).waitFor();
  assert.equal(new URL(page.url()).pathname, `${base}lessons/gradient-descent/`);
  console.log(`Legacy bookmarks, academy 404, search, and offline lab routes pass at ${base}.`);
} finally {
  await browser?.close();
  await preview.close();
}
