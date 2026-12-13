import { writeFile } from "node:fs/promises";
import assert from "node:assert/strict";
import { chromium } from "playwright";
import { servePreview } from "./preview-server.mjs";

const routes = ["", "paths/ai-foundations/", "lessons/gradient-descent/", "lessons/classifier-generalization/"];
const labRoutes = [
  "lessons/gradient-descent/", "lessons/forward-pass/", "lessons/convolution/", "lessons/embedding-space/",
  "lessons/attention-context/", "tensor-explorer/", "backpropagation/", "decision-boundary-practice/",
  "pca-playground/", "bias-variance/", "bayesian-updating/", "clustering/",
];
const profile = {
  viewport: { width: 390, height: 844 },
  cpuSlowdown: 4,
  latencyMs: 150,
  downstreamKbps: 1600,
  upstreamKbps: 750,
  samples: 3,
  captureMs: 3000,
};

// Opt in explicitly so regular CI stays offline and never benchmarks someone else's server.
const hosted = process.argv.includes("--pages");
const pages = { home: "https://hassanraza-ai.github.io/vector-school/academy/", close: async () => {} };
const preview = hosted ? pages : await servePreview(process.env.ACADEMY_PREVIEW_DIR);
const compressed = hosted ? pages : await servePreview(process.env.ACADEMY_PREVIEW_DIR, { gzipScripts: true });
let browser;
const results = [];
const labs = [];

async function coldMobile(run, deviceScaleFactor = 1) {
  const context = await browser.newContext({
    viewport: profile.viewport, deviceScaleFactor, isMobile: true, hasTouch: true, serviceWorkers: "block",
  });
  try {
    const page = await context.newPage();
    const session = await context.newCDPSession(page);
    await session.send("Network.enable");
    await session.send("Network.setCacheDisabled", { cacheDisabled: true });
    await session.send("Network.emulateNetworkConditions", {
      offline: false, latency: profile.latencyMs,
      downloadThroughput: profile.downstreamKbps * 1000 / 8,
      uploadThroughput: profile.upstreamKbps * 1000 / 8,
    });
    await session.send("Emulation.setCPUThrottlingRate", { rate: profile.cpuSlowdown });
    return await run(page);
  } finally {
    await context.close();
  }
}

try {
  browser = await chromium.launch({
    executablePath: process.env.ACADEMY_CHROMIUM_PATH,
    args: ["--disable-dev-shm-usage", "--use-gl=angle", "--use-angle=swiftshader-webgl", "--enable-unsafe-swiftshader"],
  });
  for (const route of routes) {
    const samples = [];
    for (let sample = 0; sample < profile.samples; sample++) {
      samples.push(await coldMobile(async page => {
        await page.addInitScript(() => {
          const performanceSample = { lcpMs: 0, shifts: [] };
          window.academyPerformance = performanceSample;
          new PerformanceObserver(list => {
            const latest = list.getEntries().at(-1);
            if (latest) performanceSample.lcpMs = latest.startTime;
          }).observe({ type: "largest-contentful-paint", buffered: true });
          new PerformanceObserver(list => {
            for (const entry of list.getEntries()) {
              if (!entry.hadRecentInput) performanceSample.shifts.push([entry.startTime, entry.value]);
            }
          }).observe({ type: "layout-shift", buffered: true });
        });
        const response = await page.goto(new URL(route, preview.home).href);
        assert.ok(response?.ok(), `Missing performance route: ${route || "/"}`);
        await page.waitForFunction(captureMs =>
          performance.now() >= captureMs && document.fonts.status === "loaded" && window.academyPerformance.lcpMs > 0,
        profile.captureMs);
        const { lcpMs, shifts } = await page.evaluate(() => window.academyPerformance);
        let cls = 0;
        let windowStart = 0;
        let last = 0;
        let sum = 0;
        for (const [time, value] of shifts) {
          if (sum === 0 || time - last >= 1000 || time - windowStart >= 5000) {
            windowStart = time;
            sum = 0;
          }
          sum += value;
          last = time;
          cls = Math.max(cls, sum);
        }
        return { lcpMs: Math.round(lcpMs), cls: Number(cls.toFixed(3)) };
      }));
    }

    const median = metric => samples.map(sample => sample[metric]).sort((a, b) => a - b)[1];
    results.push({ route: route || "/", medianLcpMs: median("lcpMs"), medianCls: median("cls"), samples });
  }
  async function measureLab(route, server) {
    return coldMobile(async page => {
      const url = new URL(route, server.home);
      const initial = [];
      const lazy = [];
      let opening = false;
      page.on("request", request => {
        if (request.resourceType() === "script" && request.url().endsWith(".js")) {
          (opening ? lazy : initial).push(request);
        }
      });
      if (route.startsWith("lessons/")) url.hash = "practice";
      const response = await page.goto(url.href, { waitUntil: "domcontentloaded" });
      assert.ok(response?.ok(), `Missing lab performance route: ${route}`);
      const open = page.getByRole("button", { name: "Open the 3D view" });
      await open.evaluate(button => button.addEventListener("click", () => performance.mark("open-3d"), { once: true }));
      await open.waitFor();
      assert.ok(!initial.some(request => request.url().includes("/LabScenes.")), route);
      opening = true;
      await open.click();
      const canvas = page.locator(".lab-scene:not(.lab-scene-loading) canvas");
      await canvas.waitFor();
      await page.waitForFunction(() => {
        const canvas = document.querySelector(".lab-scene:not(.lab-scene-loading) canvas");
        return canvas && canvas.clientWidth > 0 && canvas.width > canvas.clientWidth;
      });
      const clickToCanvasMs = await page.evaluate(() =>
        Math.round(performance.now() - performance.getEntriesByName("open-3d")[0].startTime));
      const transfer = async requests => {
        const sizes = await Promise.all(requests.map(async request => {
          const response = await request.response();
          assert.ok(response?.ok(), route);
          await response.finished();
          if (server === compressed) assert.equal(response.headers()["content-encoding"], "gzip", route);
          return (await request.sizes()).responseBodySize;
        }));
        return sizes.reduce((sum, bytes) => sum + bytes, 0);
      };
      const initialScriptBytes = await transfer(initial);
      const lazyScriptBytes = await transfer(lazy);
      assert.ok(lazy.some(request => request.url().includes("/LabScenes.")) && lazyScriptBytes > 0,
        `${route} loads the 3D scripts after the learner opens the view`);
      if (server === compressed) {
        assert.ok(initialScriptBytes > 0 && initialScriptBytes < 150_000, `${route} pre-scene script budget`);
        assert.ok(lazyScriptBytes < 500_000, `${route} optional 3D script budget`);
      }
      return { clickToCanvasMs, initialScriptBytes, lazyScriptBytes };
    }, 2);
  }
  for (const route of hosted ? [] : labRoutes) {
    const raw = await measureLab(route, preview);
    const gzip = await measureLab(route, compressed);
    labs.push({ route, ...raw, gzipInitialBytes: gzip.initialScriptBytes,
      gzipSceneBytes: gzip.lazyScriptBytes, gzipClickToCanvasMs: gzip.clickToCanvasMs });
  }
  const report = {
    browser: browser.version(), profile, results,
    labProfile: hosted ? undefined : { samples: 1, deviceScaleFactor: 2, renderer: "SwiftShader", scriptEncoding: "local identity and gzip, one cold sample per encoding" },
    labs,
    hostedUrl: hosted ? pages.home : undefined,
  };
  await writeFile(hosted ? "pages-performance.json" : "mobile-performance.json", JSON.stringify(report, null, 2) + "\n");
  console.table(results.map(({ route, medianLcpMs, medianCls }) => ({ route, medianLcpMs, medianCls })));
  console.table(labs);
  for (const { route, medianLcpMs, medianCls } of results) {
    assert.ok(medianLcpMs < 2500, `${route} exceeds the 2.5 s mobile LCP budget`);
    assert.ok(medianCls < 0.1, `${route} exceeds the 0.1 mobile CLS budget`);
  }
} finally {
  await browser?.close();
  await Promise.all([preview.close(), compressed.close()]);
}
