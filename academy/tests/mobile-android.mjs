import assert from "node:assert/strict";
import { chromium, devices } from "playwright";
import { servePreview } from "./preview-server.mjs";

const deviceName = "Pixel 7a";
const device = devices[deviceName];
const profile = { latencyMs: 150, downstreamKbps: 1600, upstreamKbps: 750, cpuSlowdown: 4 };
const preview = await servePreview(process.env.ACADEMY_PREVIEW_DIR);
let browser;

try {
  browser = await chromium.launch({ executablePath: process.env.ACADEMY_CHROMIUM_PATH });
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
  await page.getByRole("button", { name: "Step optimizer", exact: true }).tap();
  await page.getByText("Step 1 · x 1 · y 0 · loss 1", { exact: true }).waitFor();

  assert.deepEqual(errors, []);
  console.log(`Chromium ${browser.version()} · emulated ${deviceName} (${device.viewport.width} × ${device.viewport.height})`);
  console.log(`User agent ${userAgent}`);
  console.log(`Cold navigation and touch recall passed at ${profile.cpuSlowdown}× CPU slowdown and ${profile.downstreamKbps}/${profile.upstreamKbps} kbps down/up with ${profile.latencyMs} ms latency. Offline resume and the 2D optimizer step passed.`);
} finally {
  await browser?.close();
  await preview.close();
}
