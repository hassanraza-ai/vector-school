import assert from "node:assert/strict";
import { chromium } from "playwright";
import { servePreview } from "./preview-server.mjs";

const additions = {
  agents: ["planning", "mcp"], architect: ["deadline", "pilot"],
  dataeng: ["checkpoint", "warehouse"], domain: ["agreement", "pairs"],
  edge: ["arena", "parity"], media: ["graph", "synthesis"],
  robotics: ["policy-gradient", "transfer"], safety: ["alignment", "challenges"],
  genai: ["adapter", "monitoring", "repeats", "scope", "vectors"],
  mlops: ["delivery", "grounding", "image", "index", "spans"],
  nlp: ["languages", "merges", "pretrain", "rank", "recurrence"],
  product: ["access", "bounds", "drill", "interviews", "pilot"],
  research: ["noise", "projection", "replication", "sign-test", "synthesis"],
  vision: ["adapt", "detector", "sample", "segment", "track"],
};

const preview = await servePreview();
let browser;
try {
  browser = await chromium.launch({ executablePath: process.env.ACADEMY_CHROMIUM_PATH });
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
  page.setDefaultTimeout(15000);
  await page.goto(preview.home);
  await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller), null, { timeout: 45000 });
  await page.context().setOffline(true);
  let lessons = 0;
  for (const [path, suffixes] of Object.entries(additions)) {
    const module = await import(`../src/lib/${path}-questions.ts`);
    const bank = module.bank ?? module.productBank;
    for (const suffix of suffixes) {
      const id = path + "-" + suffix;
      const { retrievalQuestions, transferQuestions, reviewQuestions } = bank[id];
      assert.deepEqual([retrievalQuestions.length, transferQuestions.length, reviewQuestions.length], [2, 2, 1], id);
      const response = await page.goto(new URL("lessons/" + id + "/", preview.home).href);
      assert.ok(response?.ok() && response.fromServiceWorker(), id);
      for (const [section, questions] of [["retrieval", retrievalQuestions], ["application", transferQuestions]]) {
        const check = page.locator("#" + section);
        for (const [i, item] of questions.entries()) {
          if (i) await check.getByRole("button", { name: "Try a similar question" }).click();
          const answer = i ? item.correct : (item.correct + 1) % item.options.length;
          await check.locator(`input[name="${item.id}"][value="${answer}"]`).check();
          await check.getByRole("button", { name: "Check my answer" }).click();
          const feedback = await check.locator('form [role="status"]').innerText();
          const retry = i ? "Another question is optional." : "Trying again opens a different question.";
          assert.equal(feedback.trim(), (i ? "Correct. " : "Try another. ") + item.feedback[answer].trim() + " " + retry, id);
        }
      }
      await page.getByText("Lesson mastery earned.", { exact: false }).waitFor();
      lessons++;
    }
    await page.goto(new URL("paths/" + path + "/", preview.home).href);
    for (const suffix of suffixes) {
      await page.locator(`[data-progress-lesson="${path}-${suffix}"][data-state="Mastered"]`).first().waitFor({ state: "attached" });
    }
  }
  console.log("%d offline lessons passed recall, transfer, retry feedback and saved mastery across %d paths.", lessons, Object.keys(additions).length);
} finally {
  await browser?.close();
  await preview.close();
}
