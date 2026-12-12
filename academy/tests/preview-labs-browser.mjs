import assert from "node:assert/strict";
import { chromium } from "playwright";
import { servePreview } from "./preview-server.mjs";

const preview = await servePreview();
const trials = [
  ["tensor-explorer", "image", "1", "batch[1, 0, 0] = 4"],
  ["backpropagation", "rate", "0.1", "update is 8"],
  ["decision-boundary-practice", "height", "lifted", "Two points above"],
  ["pca-playground", "value", "0", "76.2%"],
  ["bias-variance", "value", "2", "10.667"],
  ["bayesian-updating", "value", "10", "50.0%"],
  ["clustering", "value", "2", "Nearest center: B"],
];

let browser;
try {
  browser = await chromium.launch({
    executablePath: process.env.ACADEMY_CHROMIUM_PATH,
    args: ["--disable-dev-shm-usage", "--use-gl=angle", "--use-angle=swiftshader-webgl", "--enable-unsafe-swiftshader"],
  });
  const page = await browser.newPage({ reducedMotion: "reduce" });
  page.setDefaultTimeout(15000);
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  for (const [slug, field, value, answer] of trials) {
    await page.goto(new URL(slug + "/", preview.home).href);
    const form = page.locator("form[data-preview]");
    const select = form.locator(`select[name="${field}"]`);
    const status = form.getByRole("status");
    await form.waitFor();
    const initial = await status.innerText();
    const toggle = page.locator('[data-lab-control="view"]');
    await toggle.scrollIntoViewIfNeeded();
    await page.waitForSelector('[data-lab-control="view"]:enabled');
    assert.equal(await page.locator("canvas").count(), 0);
    await toggle.press("Enter");
    const canvas = page.locator(".lab-canvas canvas");
    await page.waitForFunction(() => document.querySelector(".lab-canvas canvas")?.width > 1);
    // Let the demand renderer submit the frame after configuration.
    const frame = async () => {
      await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))));
      return canvas.screenshot();
    };
    const before = await frame();
    await select.selectOption(value);
    assert.ok((await status.innerText()).includes(answer), slug);
    assert.ok(!before.equals(await frame()), slug + " geometry must respond to the experiment");
    await page.getByRole("slider", { name: "Camera angle" }).press("ArrowRight");
    await toggle.press("Enter");
    await canvas.waitFor({ state: "detached" });
    assert.ok((await status.innerText()).includes(answer), slug + " retained readings");
    await form.locator("[data-reset]").press("Enter");
    assert.equal(await status.innerText(), initial);
    await page.getByRole("link", { name: "Go to the application check" }).press("Enter");
    await page.getByText("Show the application answer", { exact: true }).press("Enter");
    assert.equal(await page.locator("#application ~ details[open]").count(), 1);
    console.log(slug + " changed geometry, preserved readings, reset and transfer passed.");
  }
  await page.setViewportSize({ width: 320, height: 640 });
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (kind, ...args) {
      return kind.startsWith("webgl") ? null : original.call(this, kind, ...args);
    };
  });
  for (const [slug, field, value, answer] of trials) {
    await page.goto(new URL(slug + "/", preview.home).href);
    await page.locator(`form[data-preview] select[name="${field}"]`).selectOption(value);
    await page.locator('[data-lab-control="view"]').click();
    await page.getByText("The 3D view could not load.", { exact: false }).waitFor();
    assert.ok((await page.locator("form[data-preview]").getByRole("status").innerText()).includes(answer));
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), slug);
  }
  assert.deepEqual(errors, []);
  console.log("All seven previews recovered to the same readings at 320px without WebGL.");
} finally {
  await browser?.close();
  await preview.close();
}
