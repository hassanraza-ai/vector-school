import assert from "node:assert/strict";
import { chromium } from "playwright";
import { servePreview } from "./preview-server.mjs";

const preview = await servePreview();
let browser;

try {
  browser = await chromium.launch({ executablePath: process.env.ACADEMY_CHROMIUM_PATH });
  const page = await browser.newPage({ viewport: { width: 320, height: 800 } });
  page.setDefaultTimeout(15_000);
  const requests = [];
  page.context().on("request", request => requests.push(request.url()));
  await page.goto(new URL("lessons/frame-a-prediction/", preview.home).href);
  const practice = page.locator("[data-python-exercise]");
  await practice.getByText("Run this example with Python", { exact: true }).press("Enter");
  assert.equal(requests.some(url => url.includes("/python-runtime/") || url.endsWith("/python-worker.mjs")), false);
  const alertCost = practice.getByLabel("Cost of a false alert");
  await alertCost.fill("9");
  await practice.getByRole("button", { name: "Run Python" }).click();
  await practice.getByText("Run finished. Python output is below.", { exact: true }).waitFor();
  assert.match(await practice.locator("pre").textContent(), /^Never flag: accuracy=0.750, recall=0.00, cost=8\nRule: accuracy=0.875, recall=1.00, cost=9$/);
  await practice.getByRole("button", { name: "Reset inputs" }).click();
  assert.equal(await alertCost.inputValue(), "1");
  assert.equal(await practice.locator("pre").isVisible(), false);
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));

  await page.goto(new URL("lessons/prevent-data-leakage/", preview.home).href);
  await practice.getByText("Run this example with Python", { exact: true }).press("Enter");
  await practice.getByLabel("First test batch").fill("6");
  await practice.getByRole("button", { name: "Run Python" }).click();
  await practice.getByText("Run finished. Python output is below.", { exact: true }).waitFor();
  assert.match(await practice.locator("pre").textContent(), /Training: 60 rows, batches \['1', '2', '3', '4', '5'\]\nTest: 36 rows, batches \['6', '7', '8'\]/);

  await practice.getByRole("button", { name: "Reset inputs" }).click();
  await page.route("**/python-worker.mjs", route => route.abort());
  await practice.getByRole("button", { name: "Run Python" }).click();
  await practice.getByText("Python is unavailable. Try again or use the downloaded example.", { exact: true }).waitFor();
  assert.ok(await page.getByRole("link", { name: "Download split_inspection.py" }).isVisible());
  const notebook = practice.getByRole("link", { name: "Download the Jupyter practice notebook and files" });
  const archive = new URL(await notebook.getAttribute("href"), preview.home);
  assert.equal((await page.request.get(archive.href)).status(), 200);
  console.log("Python started on demand, ran both lessons, reset inputs, and preserved downloads after a worker failure.");
} finally {
  await browser?.close();
  await preview.close();
}
