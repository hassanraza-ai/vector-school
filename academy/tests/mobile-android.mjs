import assert from "node:assert/strict";
import { chromium, devices } from "playwright";
import { servePreview } from "./preview-server.mjs";

const deviceName = "Pixel 7a";
const device = devices[deviceName];
const profile = { latencyMs: 150, downstreamKbps: 1600, upstreamKbps: 750, cpuSlowdown: 4 };
const preview = await servePreview(process.env.ACADEMY_PREVIEW_DIR);
let browser;

try {
  browser = await chromium.launch({
    executablePath: process.env.ACADEMY_CHROMIUM_PATH,
    args: ["--disable-dev-shm-usage", "--use-gl=angle", "--use-angle=swiftshader-webgl", "--enable-unsafe-swiftshader"],
  });
  const context = await browser.newContext(device);
  context.setDefaultTimeout(15000);
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  const session = await context.newCDPSession(page);
  await session.send("Network.enable");
  await session.send("Network.setCacheDisabled", { cacheDisabled: true });
  await session.send("Network.emulateNetworkConditions", {
    offline: false,
    latency: profile.latencyMs,
    downloadThroughput: profile.downstreamKbps * 1000 / 8,
    uploadThroughput: profile.upstreamKbps * 1000 / 8,
  });
  await session.send("Emulation.setCPUThrottlingRate", { rate: profile.cpuSlowdown });

  const lesson = new URL("lessons/gradient-descent/", preview.home);
  const response = await page.goto(lesson.href);
  assert.ok(response?.ok() && !response.fromServiceWorker(), "the cold lesson navigation reaches the preview server");
  const { userAgent, maxTouchPoints } = await page.evaluate(() => ({
    userAgent: navigator.userAgent, maxTouchPoints: navigator.maxTouchPoints,
  }));
  assert.equal(userAgent, device.userAgent);
  assert.ok(maxTouchPoints > 0, "the emulated browser supports touch");
  const heading = page.getByRole("heading", { name: "Diagnose gradient descent", exact: true });
  await heading.waitFor();
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "the Android lesson fits its viewport");

  const retrieval = page.locator("#retrieval");
  await page.locator("astro-island:not([ssr])").filter({ has: retrieval }).waitFor();
  await retrieval.getByRole("radio", { name: "These steps reduced the loss." }).tap();
  await retrieval.getByRole("button", { name: "Check my answer", exact: true }).tap();
  await retrieval.getByText("Each measured loss is lower.", { exact: false }).waitFor();
  await page.getByText("Saved in this browser.", { exact: true }).waitFor();

  const lab = page.locator("#lesson-lab");
  const map = lab.getByRole("img", { name: "Convex bowl loss map.", exact: false });
  const open3D = lab.getByRole("button", { name: "Open the 3D view", exact: true });
  const step = lab.getByRole("button", { name: "Step optimizer", exact: true });
  const firstStep = lab.getByText("Step 1 · x 1 · y 0 · loss 1", { exact: true });
  const readings = lab.getByRole("table", { name: "Optimizer readings", exact: false });
  const sceneSelector = "#lesson-lab .lab-scene:not(.lab-scene-loading) canvas";
  const canvas = page.locator(sceneSelector);

  await map.waitFor();
  assert.equal(await canvas.count(), 0, "the lesson starts without a 3D scene");
  await open3D.tap();
  await canvas.waitFor();
  await page.waitForFunction(selector => {
    const element = document.querySelector(selector);
    return element?.clientWidth > 0 && element.width > element.clientWidth;
  }, sceneSelector);
  await step.tap();
  await firstStep.waitFor();
  const currentRun = await readings.innerText();
  await canvas.evaluate(element => {
    const extension = element.getContext("webgl2")?.getExtension("WEBGL_lose_context");
    if (!extension) throw new Error("The 3D lab did not expose a WebGL context that can be lost.");
    extension.loseContext();
  });
  await lab.getByText("The 3D view could not load.", { exact: false }).waitFor();
  await map.waitFor();
  assert.equal(await readings.innerText(), currentRun, "the 2D fallback preserves the optimizer run");
  await step.tap();
  await lab.getByText("Step 2 · x 0.5 · y 0 · loss 0.25", { exact: true }).waitFor();

  await session.send("Emulation.setCPUThrottlingRate", { rate: 1 });
  await session.send("Network.emulateNetworkConditions", {
    offline: false, latency: 0, downloadThroughput: -1, uploadThroughput: -1,
  });
  await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller), undefined, { timeout: 30000 });
  await context.setOffline(true);
  preview.disconnect();

  const home = await page.goto(preview.home);
  assert.ok(home?.ok() && home.fromServiceWorker(), "the service worker serves the home page offline");
  await page.getByRole("link", { name: "Resume your lesson", exact: true }).tap();
  await page.waitForURL(new URL("#retrieval", lesson).href);
  await heading.waitFor();
  await page.getByText("Recall passed · Application to do.", { exact: false }).waitFor();
  await step.tap();
  await firstStep.waitFor();

  assert.deepEqual(errors, []);
  console.log(`Chromium ${browser.version()} · emulated ${deviceName} (${device.viewport.width} × ${device.viewport.height})`);
  console.log(`User agent ${userAgent}`);
  console.log(`Cold navigation, touch recall, and on-demand 3D with SwiftShader passed at ${profile.cpuSlowdown}× CPU slowdown and ${profile.downstreamKbps}/${profile.upstreamKbps} kbps down/up with ${profile.latencyMs} ms latency.`);
  console.log("After WebGL context loss, the 2D optimizer preserved the run and advanced another step. Offline resume and the 2D optimizer step passed.");
} finally {
  await browser?.close();
  await preview.close();
}
