import assert from "node:assert/strict";
import { chromium } from "playwright";
import { assessments } from "../src/lib/module-assessments.ts";
import { servePreview } from "./preview-server.mjs";

const preview = await servePreview();
let browser;
try {
  browser = await chromium.launch({ executablePath: process.env.ACADEMY_CHROMIUM_PATH });
  const page = await browser.newPage();
  page.setDefaultTimeout(15000);
  const open = route => page.goto(new URL(route + "/", preview.home).href);
  const toggle = page.getByLabel("Require mastery before the next module");
  const barrier = page.locator("[data-blocked] a");
  const content = page.locator("[data-module-content]");
  await open("lessons/genai-budget");
  await content.waitFor();
  await open("paths/genai");
  await toggle.check();
  await open("modules/genai-operations");
  await barrier.waitFor();
  assert.equal(await content.isVisible(), false);
  await open("lessons/genai-budget");
  await barrier.waitFor();
  assert.equal(await content.isVisible(), false);
  await toggle.uncheck();
  await content.waitFor();
  await open("paths/genai");
  await toggle.check();
  await open("lessons/genai-budget");
  await barrier.click();
  assert.ok(page.url().endsWith("/modules/genai-grounding/#mastery-check"));

  const check = assessments["genai-grounding"];
  const region = page.locator("#mastery-check");
  for (const question of check.forms[0]) {
    await region.locator(`input[name="${question.id}"][value="${question.correct}"]`).check();
  }
  await region.getByRole("button", { name: "Score recall" }).click();
  await region.getByText("Recall passed · Application to do.", { exact: false }).waitFor();
  await open("lessons/genai-budget");
  await barrier.click();
  const task = check.application[0];
  await region.getByLabel(task.options[task.correct], { exact: true }).check();
  await region.getByRole("button", { name: "Check my answer" }).click();
  await region.getByText("Module mastery earned.", { exact: false }).waitFor();
  await open("lessons/genai-budget");
  await toggle.waitFor();
  assert.ok(await toggle.isChecked());
  assert.ok(await content.isVisible());
  await open("paths/vision");
  await toggle.waitFor();
  assert.equal(await toggle.isChecked(), false);
  console.log("Mastery progression is optional, scoped by path and requires both kinds of evidence.");
} finally {
  await browser?.close();
  await preview.close();
}
