import assert from "node:assert/strict";
import axe from "axe-core";
import { chromium, devices, webkit } from "playwright";
import { servePreview } from "./preview-server.mjs";

const preview = await servePreview();
const trials = [
  ["tensor-explorer", "image", "1", "batch[1, 0, 0] = 4", 1],
  ["backpropagation", "rate", "0.1", "update is 8", 2],
  ["decision-boundary-practice", "height", "lifted", "Two points above", 0],
  ["pca-playground", "value", "0", "76.2%", 1],
  ["bias-variance", "value", "2", "10.667", 2],
  ["bayesian-updating", "value", "10", "50.0%", 0],
  ["clustering", "value", "2", "Nearest center: B", 1],
];

const address = slug => new URL(slug + "/", preview.home).href;
const events = page => page.evaluate(() => JSON.parse(localStorage.getItem("vector-school.academy.study-counts") ?? "[]"));
const enable = page => page.evaluate(() => {
  localStorage.removeItem("vector-school.academy.study-counts");
  localStorage.setItem("vector-school.academy.study-consent", "enabled-v2");
});

async function answerCheck(page, index) {
  const check = page.locator("form[data-transfer]");
  await check.getByRole("radio").nth(index).press("Space");
  await check.getByRole("button").press("Enter");
  return check.getByRole("status").innerText();
}

async function fallback(page, reason, slug, answer, correct) {
  await page.getByText("The 3D view could not load.", { exact: false }).waitFor();
  if (reason === "context-lost") await page.waitForFunction(() => document.activeElement?.textContent === "Open the 3D view");
  assert.ok((await page.locator("form[data-preview]").getByRole("status").innerText()).includes(answer));
  assert.ok((await events(page)).some(({ event }) => event.labId === slug && event.name === "fallback_opened" && event.reason === reason));
  assert.match(await answerCheck(page, correct), /^Correct\./);
}

const useWebKit = process.argv.includes("--webkit");
let browser;
try {
  browser = useWebKit ? await webkit.launch() : await chromium.launch({
    executablePath: process.env.ACADEMY_CHROMIUM_PATH,
    args: ["--disable-dev-shm-usage", "--use-gl=angle", "--use-angle=swiftshader-webgl", "--enable-unsafe-swiftshader"],
  });
  const page = await browser.newPage({
    ...(useWebKit ? devices["iPhone 13"] : { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true }),
    reducedMotion: "reduce", serviceWorkers: "block",
  });
  page.setDefaultTimeout(15000);
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  const toggle = page.locator('[data-lab-control="view"]:enabled');
  const form = page.locator("form[data-preview]");
  const status = form.getByRole("status");
  const skip = page.getByRole("link", { name: "Go to the application check" });
  const canvas = page.locator(".lab-canvas canvas");
  const quality = page.getByLabel("3D quality");
  const waitForRatio = ratio => page.waitForFunction(ratio => {
    const canvas = document.querySelector(".lab-canvas canvas");
    return canvas && Math.abs(canvas.width / canvas.clientWidth - ratio) < 0.05;
  }, ratio);
  const frame = async () => {
    await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))));
    return canvas.screenshot();
  };

  if (!useWebKit) {
    let downloads = 0;
    page.on("request", request => { if (request.url().includes("LabScenes.")) downloads++; });
    for (const [slug, field, value, answer, correct] of trials) {
      const previous = downloads;
      await page.goto(address(slug));
      await form.waitFor();
      await toggle.waitFor();
      const initial = await status.innerText();
      assert.equal(await canvas.count(), 0);
      assert.equal(downloads, previous, "no scene download without intent");
      const select = form.locator(`select[name="${field}"]`);
      const steps = await select.evaluate((el, value) => Array.from(el.options).findIndex(option => option.value === value), value);
      for (let i = 0; i < steps; i++) await select.press("ArrowDown");
      assert.equal(await select.inputValue(), value);
      assert.ok((await status.innerText()).includes(answer), slug);
      const feedback = await answerCheck(page, correct);
      assert.match(feedback, /^Correct\./);
      await form.locator("[data-reset]").press("Enter");
      assert.equal(await status.innerText(), initial);
      assert.deepEqual(await events(page), [], "off by default");

      await enable(page);
      await toggle.press("Enter");
      await waitForRatio(1.25);
      await quality.selectOption("low");
      await waitForRatio(1);
      await quality.selectOption("high");
      await waitForRatio(1.5);
      await page.getByRole("slider", { name: "Camera angle" }).press("ArrowRight");
      assert.match(await answerCheck(page, (correct + 1) % 3), /^Try again\./);
      assert.ok(!(await events(page)).some(row => row.event.name === "interactive_completed"), "camera and transfer alone do not complete the experiment");
      const before = await frame();
      await select.selectOption(value);
      assert.ok((await status.innerText()).includes(answer), slug);
      assert.ok(!before.equals(await frame()), slug + " geometry must respond to the experiment");
      await page.evaluate(axe.source);
      const violations = await page.evaluate(async () => (await window.axe.run({
        runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"] },
      })).violations.map(({ id, nodes }) => ({ id, targets: nodes.flatMap(node => node.target) })));
      assert.deepEqual(violations, [], slug + " automated accessibility checks");
      await page.getByRole("button", { name: "Open lab full screen" }).press("Enter");
      await page.waitForFunction(() => document.fullscreenElement);
      await skip.press("Enter");
      await page.waitForFunction(() => !document.fullscreenElement && document.activeElement?.id === "application");
      assert.equal(await answerCheck(page, correct), feedback, slug + " identical result with 3D active");
      await toggle.press("Enter");
      await canvas.waitFor({ state: "detached" });
      assert.ok((await status.innerText()).includes(answer), slug + " retained readings");
      await toggle.tap();
      await waitForRatio(1.5);
      await quality.focus();
      await canvas.evaluate(element => element.getContext("webgl2").getExtension("WEBGL_lose_context").loseContext());
      await fallback(page, "context-lost", slug, answer, correct);
      const rows = await events(page);
      assert.deepEqual(rows.filter(row => row.event.name === "interactive_completed").map(row => [row.count, row.event]), [
        [1, { name: "interactive_completed", labId: slug, success: true }],
      ]);
      assert.equal(rows.find(row => row.event.name === "interactive_started").count, 1);
      assert.equal(rows.find(row => row.event.control === "experiment").count, 1);
      assert.equal(rows.find(row => row.event.name === "lab_application_attempted" && row.event.success).count, 2);
      assert.ok(!rows.some(row => row.event.name === "mastery_earned"));
      await page.evaluate(() => {
        localStorage.removeItem("vector-school.academy.study-consent");
        localStorage.removeItem("vector-school.academy.study-counts");
      });
      console.log(slug + " changed geometry, retained readings, and scored the same transfer with both views.");
    }

    // The five lesson labs share the same control observer and completion rule.
    // Exercise live context loss before the designated transfer in every scene.
    for (const [id, label, value, answer] of [
      ["gradient-descent", "Step optimizer", null, "Start from the same parameters with a smaller rate and compare losses."],
      ["forward-pass", "Hidden activation", "linear", "The score rises from 4 to 8."],
      ["convolution", "Filter", "rows", "−2"],
      ["embedding-space", "Selected item", "park-trail", "B, because its only difference is 1 and A’s only difference is 2."],
      ["attention-context", "Query context", "water", "3"],
    ]) {
      await page.goto(address("lessons/" + id));
      await enable(page);
      await toggle.tap();
      await waitForRatio(1.25);
      if (value) await page.getByLabel(label, { exact: true }).selectOption(value);
      else await page.getByRole("button", { name: label }).press("Enter");
      const readout = page.locator("#lesson-lab .lab-readout");
      const reading = await readout.innerText();
      await quality.focus();
      await canvas.evaluate(element => element.getContext("webgl2").getExtension("WEBGL_lose_context").loseContext());
      await page.waitForFunction(() => document.activeElement?.textContent === "Open the 3D view");
      assert.equal(await readout.innerText(), reading);
      await page.getByRole("button", { name: "Open lab full screen" }).press("Enter");
      await page.waitForFunction(() => document.fullscreenElement);
      await skip.press("Enter");
      await page.waitForFunction(() => !document.fullscreenElement && document.activeElement?.id === "application");
      const transfer = page.locator("#application");
      await transfer.getByLabel(answer, { exact: true }).check();
      await transfer.getByRole("button", { name: "Check my answer" }).press("Enter");
      const rows = await events(page);
      assert.equal(rows.find(row => row.event.name === "interactive_completed" && row.event.labId === id && row.event.success)?.count, 1, id);
      assert.equal(rows.find(row => row.event.name === "fallback_opened" && row.event.reason === "context-lost")?.count, 1, id);
    }
    console.log("All five lesson labs retained their run and counted one completion after live context loss.");

    for (const [slug, field, value, answer, correct] of trials) {
      let fail;
      const gate = new Promise(resolve => { fail = resolve; });
      await page.route("**/_astro/LabScenes.*.js", async route => { await gate; await route.abort(); });
      try {
        await page.goto(address(slug));
        await enable(page);
        await form.locator(`select[name="${field}"]`).selectOption(value);
        await toggle.press("Enter");
        await page.locator(".lab-scene-loading").getByText(answer, { exact: false }).waitFor();
        await quality.focus();
        fail();
        await page.waitForFunction(() => document.activeElement?.textContent === "Open the 3D view");
        await fallback(page, "load-failure", slug, answer, correct);
      } finally {
        fail();
        await page.unroute("**/_astro/LabScenes.*.js");
      }
    }
  }

  const staticPage = await browser.newPage({ javaScriptEnabled: false, serviceWorkers: "block" });
  for (const [slug] of trials) {
    await staticPage.goto(address(slug));
    await staticPage.getByRole("table").first().waitFor();
    assert.ok(await staticPage.locator("form[data-transfer]").isHidden());
    await staticPage.locator(".lab-application-link").click();
    await staticPage.getByText("Show the application answer", { exact: true }).click();
    assert.equal(await staticPage.locator("#application ~ details[open]").count(), 1);
  }
  await staticPage.close();

  await page.setViewportSize({ width: 320, height: 640 });
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (kind, ...args) {
      return kind.startsWith("webgl") ? null : original.call(this, kind, ...args);
    };
  });
  for (const [slug, field, value, answer, correct] of trials) {
    await page.goto(address(slug));
    await enable(page);
    await form.locator(`select[name="${field}"]`).selectOption(value);
    await toggle.tap();
    await fallback(page, "unavailable", slug, answer, correct);
    await form.locator("[data-reset]").tap();
    await skip.press("Enter");
    await page.getByText("Show the application answer", { exact: true }).press("Enter");
    assert.equal(await page.locator("#application ~ details[open]").count(), 1);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), slug);
  }
  assert.deepEqual(errors, []);
  console.log(`${browser.browserType().name()} ${browser.version()} · all seven previews recovered to the same readings at 320px without WebGL.`);
} finally {
  await browser?.close();
  await preview.close();
}
