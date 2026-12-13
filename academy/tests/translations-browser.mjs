import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { chromium } from "playwright";
import { fixture } from "./translation-fixture.mjs";

const { directory, root, release } = fixture();
let browser;
try {
  release();
  // A draft with an import that throws must never be executed, even in a released language.
  mkdirSync(join(root, "translations/es"));
  writeFileSync(join(root, "translations/trap.js"), 'throw new Error("Unreviewed module executed");');
  for (const file of ["es/intro.mdx", "ar/next.mdx"]) {
    writeFileSync(join(root, "translations", file), 'import "../trap.js";\n\nUnreviewed');
  }
  symlinkSync(resolve("node_modules"), join(directory, "node_modules"), "dir");
  for (const part of ["lib", "assets/fonts", "styles", "pages/translations",
    ...["Layout", "TemporaryProgress", "DisplayPreferences", "EarlyScript", "ResumeLesson"].map(name => "components/" + name + ".astro")]) {
    cpSync(join("src", part), join(root, part), { recursive: true });
  }
  writeFileSync(join(directory, "package.json"), '{"type":"module"}');
  writeFileSync(join(directory, "astro.config.mjs"), `
    import mdx from "@astrojs/mdx";
    import tailwindcss from "@tailwindcss/vite";
    export default { base: "/school/", security: { csp: true }, integrations: [mdx()], vite: { plugins: [tailwindcss()], cacheDir: ".cache" } };`);
  writeFileSync(join(root, "content.config.ts"), `
    import { defineCollection } from "astro:content";
    import { glob } from "astro/loaders";
    import { z } from "astro/zod";
    export const collections = { lessons: defineCollection({
      loader: glob({ base: "./src/content/lessons", pattern: "*.mdx" }),
      schema: z.object({ title: z.string(), concepts: z.array(z.string()) })
    }) };`);
  writeFileSync(join(root, "pages/index.astro"), `---
import Layout from "../components/Layout.astro";
---
<Layout title="Home" description="Home">Home</Layout>`);
  execFileSync(process.execPath, ["node_modules/astro/bin/astro.mjs", "build"], { cwd: directory, env: { ...process.env, HOME: directory, ASTRO_TELEMETRY_DISABLED: "1" }, stdio: "inherit" });
  assert.ok(!existsSync(join(directory, "dist/translations/es")));
  assert.ok(!existsSync(join(directory, "dist/translations/ar/lessons/next")));
  browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || (existsSync("/usr/bin/chromium") ? "/usr/bin/chromium" : undefined) });
  const page = await browser.newPage({ viewport: { width: 320, height: 700 }, javaScriptEnabled: false });
  await page.route("**/*", route => {
    const path = new URL(route.request().url()).pathname.replace(/^\/school\//, "");
    const file = join(directory, "dist", path || ".", path && !path.endsWith("/") ? "" : "index.html");
    return existsSync(file) ? route.fulfill({ path: file }) : route.abort();
  });
  const check = async () => {
    assert.equal(await page.locator("html").getAttribute("lang"), "ar");
    assert.equal(await page.locator("body").evaluate(el => getComputedStyle(el).direction), "rtl");
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320);
  };
  await page.goto("http://fixture.test/school/");
  await page.locator('[hreflang="ar"]').click();
  await check();
  assert.equal(await page.getByText("Second lesson (EN)").locator("..").getAttribute("href"), "/school/lessons/next/");
  await page.getByText("الدرس الأول").click();
  await check();
  assert.equal(await page.locator("code").evaluate(el => getComputedStyle(el).direction), "ltr");
  assert.equal(await page.locator("[data-lesson-id=intro]").getAttribute("data-source-version"), "1.0.0");
  assert.equal(await page.locator("header [hreflang=en]").getAttribute("href"), "/school/lessons/intro/");
  await page.getByText("الخسارة", { exact: true }).click();
  await check();
  assert.ok(page.url().endsWith("/school/translations/ar/glossary/#loss"));
  assert.equal(await page.locator("#momentum h2").evaluate(el => getComputedStyle(el).direction), "ltr");
  console.log("Arabic navigation, lesson, glossary and English fallback passed at 320px without JavaScript.");
} finally {
  await browser?.close();
  rmSync(directory, { recursive: true, force: true });
}
