import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { devices, webkit } from "playwright";
import { servePreview } from "./preview-server.mjs";

const preview = await servePreview();
let browser;

try {
  browser = await webkit.launch();
  const context = await browser.newContext(devices["iPhone 13"]);
  context.setDefaultTimeout(15000);
  await context.addInitScript(() => {
    const getContext = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, ...options) {
      if (type === "webgl2") return null;
      return getContext.call(this, type, ...options);
    };
  });

  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  const lesson = new URL("lessons/gradient-descent/", preview.home);
  await page.goto(new URL("search/", preview.home).href);
  const search = page.getByRole("searchbox", { name: "Search the academy" });
  await page.locator("astro-island:not([ssr])").filter({ has: search }).waitFor();
  await search.fill("objective");
  await page.getByRole("button", { name: "Search", exact: true }).tap();
  await page.locator(".search-results").getByRole("link", { name: "Diagnose gradient descent", exact: true }).tap();
  await page.getByRole("heading", { name: "Diagnose gradient descent", exact: true }).waitFor();
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "the mobile lesson fits its viewport");

  await page.getByRole("navigation", { name: "Quick lesson navigation" }).getByRole("link", { name: "Outline" }).tap();
  const outline = page.getByRole("dialog", { name: "Path outline" });
  await outline.waitFor();
  await outline.getByRole("button", { name: "Close", exact: true }).tap();
  await outline.waitFor({ state: "hidden" });

  await page.getByRole("button", { name: "Open the 3D view" }).tap();
  await page.getByText("The 3D view could not load.", { exact: false }).waitFor();
  await page.getByRole("button", { name: "Step optimizer" }).tap();
  await page.getByText("Step 1 · x 1 · y 0 · loss 1", { exact: true }).waitFor();
  await page.getByRole("link", { name: "Go to the application check" }).tap();
  assert.equal(new URL(page.url()).hash, "#application");
  const application = page.locator("#application");
  await application.getByRole("radio", { name: "Start from the same parameters with a smaller rate and compare losses." }).check();
  await application.getByRole("button", { name: "Check my answer" }).tap();
  await application.getByText(/^Correct\./).waitFor();
  await page.getByText("Saved in this browser.", { exact: true }).waitFor();

  await page.goto(new URL("progress/", preview.home).href);
  const download = page.waitForEvent("download");
  await page.getByRole("button", { name: "Export progress" }).tap();
  const backup = JSON.parse(await readFile(await (await download).path(), "utf8"));
  assert.deepEqual(backup.lessons["gradient-descent"].attempts.map(({ itemId, correct }) => ({ itemId, correct })), [
    { itemId: "gradient-transfer-1", correct: true },
  ]);
  await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller));
  // Stop the origin so WebKit can use its service worker after a refused connection.
  await preview.close();
  await assert.rejects(fetch(preview.home), error => error.cause?.code === "ECONNREFUSED");
  await page.goto(lesson.href);
  await page.getByRole("heading", { name: "Diagnose gradient descent", exact: true }).waitFor();
  await page.locator("#retrieval").getByRole("radio", { name: "These steps reduced the loss." }).check();
  await page.locator("#retrieval").getByRole("button", { name: "Check my answer" }).tap();
  await page.getByText("Lesson mastery earned.", { exact: false }).waitFor();

  const classifier = await page.goto(new URL("lessons/evaluate-classifier/", preview.home).href);
  assert.ok(classifier?.ok() && classifier.fromServiceWorker(), "the service worker serves the classifier lesson");
  const precision = page.getByText("Show the precision formula", { exact: true });
  await precision.tap();
  const formula = precision.locator("..").locator("math mfrac");
  await formula.waitFor();
  assert.equal(await formula.locator("mrow").textContent(), "TP+FP");
  const exercise = page.waitForEvent("download");
  await page.getByRole("link", { name: "Download the synthetic data" }).tap();
  const dataset = await exercise;
  assert.equal(dataset.suggestedFilename(), "synthetic-inspection.csv");
  assert.match(await readFile(await dataset.path(), "utf8"), /^batch,machine,/);

  await page.goto(new URL("projects/", preview.home).href);
  for (const [label, filename] of [
    ["Download the bus reliability starter", "analytics-study.zip"],
    ["Download the deep model starter", "deep-model-evaluation.zip"],
  ]) {
    const starter = page.waitForEvent("download");
    await page.getByRole("link", { name: label }).tap();
    const archive = await starter;
    assert.equal(archive.suggestedFilename(), filename);
    const bytes = await readFile(await archive.path());
    assert.equal(bytes.readUInt32LE(), 0x04034b50, `${filename} is available offline`);
  }

  await page.goto(new URL("labs/", preview.home).href);
  await page.getByRole("link", { name: "Tensor Explorer" }).tap();
  await page.getByRole("heading", { name: "Tensor Explorer" }).waitFor();
  const tensor = page.getByRole("form", { name: "Inspect a tensor position" });
  await tensor.getByRole("combobox", { name: "Image index" }).selectOption("1");
  await tensor.getByRole("combobox", { name: "Row index" }).selectOption("1");
  await tensor.getByRole("combobox", { name: "Column index" }).selectOption("2");
  await tensor.getByText("batch[1, 1, 2] = 5. Across images: [7, 5].", { exact: true }).waitFor();
  assert.equal(await page.locator("table[data-image='1'] [data-selected]").textContent(), "5");
  await tensor.getByRole("button", { name: "Reset indices" }).tap();
  await tensor.getByText("batch[0, 0, 0] = 2. Across images: [2, 4].", { exact: true }).waitFor();
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "the tensor tables fit the mobile viewport");
  await page.getByText("Show the application answer", { exact: true }).tap();
  await page.getByText("[9, 1, 2]", { exact: true }).waitFor();

  await page.goto(new URL("labs/", preview.home).href);
  await page.getByRole("link", { name: "Trace one backpropagation step" }).tap();
  const backprop = page.getByRole("form", { name: "Compare one backpropagation step" });
  await backprop.getByText("Loss after one update is 0.0018.", { exact: true }).waitFor();
  await backprop.getByRole("combobox", { name: "Learning rate" }).selectOption("0.1");
  await backprop.getByText("Loss after one update is 8.", { exact: true }).waitFor();
  assert.equal(await page.locator('[data-reading="hiddenGradient"]').textContent(), "12");
  await backprop.getByRole("combobox", { name: "Starting hidden weight" }).selectOption("-1");
  assert.equal(await page.locator('[data-reading="hiddenGradient"]').textContent(), "0");
  await backprop.getByRole("button", { name: "Reset settings" }).tap();
  await backprop.getByText("Loss after one update is 0.0018.", { exact: true }).waitFor();

  assert.deepEqual(errors, []);
  console.log(`WebKit ${browser.version()} · emulated iPhone 13 · local search, mobile reflow, dialog, 2D fallback, progress export, offline mastery, and offline exercise passed.`);
} finally {
  await browser?.close();
  await preview.close();
}
