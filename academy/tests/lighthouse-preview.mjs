import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { resolve } from "node:path";
import { promisify } from "node:util";
import { chromium } from "playwright";
import { servePreview } from "./preview-server.mjs";

const require = createRequire(import.meta.url);
const run = promisify(execFile);
const lighthouse = require.resolve("lighthouse/cli/index.js");
const output = resolve("lighthouse-reports");
const minimum = { accessibility: 0.95, performance: 0.9 };
const routes = [
  { name: "home", route: "", samples: 1, categories: ["accessibility"] },
  { name: "ml-lesson", route: "lessons/gradient-descent/", samples: 3, categories: ["accessibility", "performance"] },
  { name: "foundations-lesson", route: "lessons/classifier-generalization/", samples: 3, categories: ["accessibility", "performance"] },
];

await mkdir(output, { recursive: true });
const preview = await servePreview(process.env.ACADEMY_PREVIEW_DIR);
const env = { ...process.env, CHROME_PATH: process.env.CHROME_PATH || chromium.executablePath() };
const summary = [];
const failures = [];

try {
  for (const { name, route, samples, categories } of routes) {
    const scores = {};
    for (const category of categories) scores[category] = [];

    for (let sample = 1; sample <= samples; sample++) {
      const report = resolve(output, `${name}-${sample}.json`);
      await run(process.execPath, [
        lighthouse, new URL(route, preview.home).href,
        "--quiet", "--output=json", `--output-path=${report}`,
        `--only-categories=${categories.join(",")}`,
        "--chrome-flags=--headless=new --no-sandbox --disable-dev-shm-usage",
      ], { env, timeout: 45000 });
      const audit = JSON.parse(await readFile(report, "utf8"));
      assert.ok(!audit.runtimeError, `${name} could not be audited: ${audit.runtimeError?.message}`);
      for (const category of categories) {
        const score = audit.categories[category]?.score;
        assert.ok(Number.isFinite(score), `${name} has no ${category} score`);
        scores[category].push(score);
      }
    }

    for (const category of categories) {
      const values = scores[category];
      const score = [...values].sort((a, b) => a - b)[Math.floor(values.length / 2)];
      const target = minimum[category];
      summary.push({ route: route || "/", category, score, target, samples: values });
      if (score < target) failures.push(`${name} ${category}: ${score} below ${target}`);
    }
  }

  await writeFile(resolve(output, "summary.json"), JSON.stringify(summary, null, 2) + "\n");
  console.table(summary);
  assert.deepEqual(failures, [], "Lighthouse scores must meet the launch budgets.");
} finally {
  await preview.close();
}
