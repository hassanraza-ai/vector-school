import { writeFile } from "node:fs/promises";
import { chromium } from "playwright";
import { servePreview } from "./preview-server.mjs";

const routes = ["", "paths/ai-foundations/", "lessons/gradient-descent/", "lessons/classifier-generalization/"];
const profile = {
  viewport: { width: 390, height: 844 },
  cpuSlowdown: 4,
  latencyMs: 150,
  downstreamKbps: 1600,
  upstreamKbps: 750,
  samples: 3,
};

const preview = await servePreview(process.env.ACADEMY_PREVIEW_DIR);
let browser;
const results = [];
try {
  browser = await chromium.launch({ executablePath: process.env.ACADEMY_CHROMIUM_PATH, args: ["--disable-dev-shm-usage"] });
  for (const route of routes) {
    const samples = [];
    for (let sample = 0; sample < profile.samples; sample++) {
      const context = await browser.newContext({
        viewport: profile.viewport, isMobile: true, hasTouch: true, serviceWorkers: "block",
      });
      try {
        await context.addInitScript(() => {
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
        await page.goto(new URL(route, preview.home).href, { waitUntil: "networkidle" });
        await page.waitForFunction(() => window.academyPerformance.lcpMs > 0);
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
        samples.push({ lcpMs: Math.round(lcpMs), cls: Number(cls.toFixed(3)) });
      } finally {
        await context.close();
      }
    }

    const median = metric => samples.map(sample => sample[metric]).sort((a, b) => a - b)[1];
    results.push({ route: route || "/", medianLcpMs: median("lcpMs"), medianCls: median("cls"), samples });
  }
  const report = { browser: browser.version(), profile, results };
  await writeFile("mobile-performance.json", JSON.stringify(report, null, 2) + "\n");
  console.table(results.map(({ route, medianLcpMs, medianCls }) => ({ route, medianLcpMs, medianCls })));
} finally {
  await browser?.close();
  await preview.close();
}
