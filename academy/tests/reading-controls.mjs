import assert from "node:assert/strict";
import { chromium } from "playwright";
import { servePreview } from "./preview-server.mjs";

const routes = [
  "", "paths/ai-foundations/", "modules/optimization/", "lessons/gradient-descent/",
  "lessons/what-counts-as-ai/", "lessons/evaluate-classifier/", "lessons/build-an-ml-service/",
  "labs/", "backpropagation/", "practice/", "review/", "projects/ai-use-case-audit/",
  "projects/ml-service/", "fieldwork/ai-foundations/", "search/", "glossary/", "progress/", "privacy/",
];

const preview = await servePreview();
let browser;
try {
  browser = await chromium.launch({ executablePath: process.env.ACADEMY_CHROMIUM_PATH });
  const context = await browser.newContext({
    viewport: { width: 320, height: 720 }, reducedMotion: "reduce", serviceWorkers: "block",
  });
  await context.addInitScript(() => {
    localStorage.setItem("vector-school.academy.reading-size", "200");
    localStorage.setItem("vector-school.academy.theme", "contrast");
  });
  const inventory = await context.request.get(new URL("content-review.json", preview.home).href);
  for (const path of (await inventory.json()).paths) routes.push("paths/" + path.id + "/");
  const errors = [];
  for (const route of new Set(routes)) {
    const page = await context.newPage();
    page.setDefaultTimeout(8000);
    const response = await page.goto(new URL(route, preview.home).href);
    assert.ok(response.ok(), route);
    await page.evaluate(() => document.fonts.ready);
    const inspectFocus = () => page.evaluate(() => {
      const active = document.activeElement;
      const style = getComputedStyle(active);
      const rect = active.getBoundingClientRect();
      return {
        id: active.id, skip: active.matches(".skip-link"),
        visible: style.outlineStyle !== "none" && parseFloat(style.outlineWidth) >= 2 &&
          rect.top < innerHeight && rect.bottom > 0 && rect.right > 0 && rect.left < innerWidth,
      };
    });
    await page.keyboard.press("Tab");
    const skip = await inspectFocus();
    if (!skip.skip || !skip.visible) errors.push([route, "first focus", skip]);
    await page.keyboard.press("Enter");
    if ((await inspectFocus()).id !== "main") errors.push([route, "skip destination"]);
    await page.keyboard.press("Tab");
    const first = await inspectFocus();
    if (!first.visible) errors.push([route, "focus after skip", first]);
    const issues = await page.evaluate(() => {
      const problems = [];
      if (document.documentElement.dataset.readingSize !== "200") problems.push("text size");
      if (document.documentElement.scrollWidth > innerWidth) problems.push("page overflow");
      for (const selector of ["main", "h1", "header.site-header", "footer.site-footer"]) {
        if (document.querySelectorAll(selector).length !== 1) problems.push(selector);
      }
      for (const target of document.querySelectorAll("button, select, textarea, input:not([type=hidden]), summary, .button, .lab-application-link, .project-submission-link")) {
        if (!target.getClientRects().length) continue;
        const tap = target.matches("input[type=radio],input[type=checkbox]") ? target.labels?.[0] ?? target : target;
        const rect = tap.getBoundingClientRect();
        if (rect.width < 44 || rect.height < 44) problems.push([target.outerHTML.slice(0, 85), rect.width, rect.height]);
      }
      return problems;
    });
    if (issues.length) errors.push([route, issues]);
    await page.close();
  }
  assert.deepEqual(errors, []);
  console.log("Checked focus, skip destinations, landmarks, reflow and control sizes on %d routes at 320 px and 200%% text.", new Set(routes).size);
} finally {
  await browser?.close();
  await preview.close();
}
