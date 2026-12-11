import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { chromium } from "playwright";
import { servePreview } from "./preview-server.mjs";

const preview = await servePreview();
let browser;

try {
  browser = await chromium.launch({ executablePath: process.env.ACADEMY_CHROMIUM_PATH });
  const page = await browser.newPage({ viewport: { width: 320, height: 800 } });
  page.setDefaultTimeout(15_000);
  await page.clock.setFixedTime(new Date("2026-12-28T12:00:00"));
  await page.goto(new URL("lab-study/", preview.home).href);
  await page.getByRole("button", { name: "Join and receive an assignment" }).press("Enter");
  await page.getByRole("heading", { name: "Your starting presentation" }).waitFor();
  const assignment = await page.getByText(/first\. Both views/).textContent();
  const labLink = page.getByRole("link", { name: "Open Gradient Descent in a new tab" });
  assert.equal(await labLink.getAttribute("href"), new URL("lessons/gradient-descent/", preview.home).pathname + "#lesson-lab");
  await page.reload();
  assert.equal(await page.getByText(/first\. Both views/).textContent(), assignment);
  await page.getByLabel("Which presentation did you use?").selectOption("Text and table");
  await page.getByRole("radio", { name: "The updates are diverging in this run. The crossings widen and the loss grows." }).check();
  await page.getByRole("radio", { name: "Change the optimizer and the data together, then see whether the loss is lower." }).check();
  await page.getByRole("button", { name: "Save transfer check" }).click();
  await page.getByText("Return on days 7–13", { exact: false }).waitFor();
  await page.clock.setFixedTime(new Date("2027-01-04T12:00:00"));
  await page.reload();
  await page.getByRole("heading", { name: "Seven-day transfer check" }).waitFor();
  await page.getByRole("radio", { name: "The growing losses and increasing distances are evidence that the run is diverging." }).check();
  await page.getByRole("radio", { name: "Hold the start, loss, and momentum fixed, lower the rate, and compare losses after the same number of updates." }).check();
  await page.getByRole("button", { name: "Save seven-day check" }).click();
  const download = page.waitForEvent("download");
  await page.getByRole("button", { name: "Download lab study report" }).click();
  const report = JSON.parse(await readFile(await (await download).path(), "utf8"));
  assert.deepEqual(report, {
    study: "gradient-descent-presentation-v1", assigned: assignment.includes("2D first") ? "2D" : "3D",
    immediate: { score: 1, used: "Text and table" }, delayed: { score: 2, elapsedDays: 7 },
  });
  await page.getByText("Remove this browser’s lab study data", { exact: true }).press("Enter");
  await page.getByRole("button", { name: "Clear lab study data" }).click();
  await page.getByRole("button", { name: "Join and receive an assignment" }).waitFor();
  console.log("Lab study preserved the assignment, accepted an accessible alternative, and exported both transfer scores.");
} finally {
  await browser?.close();
  await preview.close();
}
