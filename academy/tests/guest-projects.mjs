import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import { parseFrontmatter } from "astro/markdown";
import { chromium } from "playwright";
import { fieldwork } from "../src/lib/fieldwork/index.ts";
import { servePreview } from "./preview-server.mjs";

const projects = new URL("../src/content/projects/", import.meta.url);
const preview = await servePreview();
let browser;
try {
  browser = await chromium.launch({ executablePath: process.env.ACADEMY_CHROMIUM_PATH });
  const checked = new Set();
  for (const file of (await readdir(projects)).filter(name => name.endsWith(".mdx"))) {
    const { frontmatter: { path, rubric } } = parseFrontmatter(await readFile(new URL(file, projects), "utf8"));
    const id = file.slice(0, -4);
    const page = await browser.newPage({ serviceWorkers: "block" });
    page.setDefaultTimeout(15000);
    await page.goto(new URL("paths/" + path + "/", preview.home).href);
    await page.getByText(/Plan for .* including lessons and this project/).waitFor();
    await page.locator('main a[href$="/projects/' + id + '/"]').click();
    // A guest should not have to scroll a disabled control into view to load their work.
    await page.waitForFunction(() => document.querySelector(".self-assessment select:enabled"));
    const form = page.locator(".self-assessment");
    assert.equal(await form.locator("select:enabled").count(), rubric.length, path);
    const first = form.locator("select").first();
    await first.selectOption("developing");
    const note = "Test evidence for " + rubric[0].criterion;
    await form.locator("textarea").fill(note);
    await form.getByRole("button", { name: "Save self-assessment" }).click();
    await form.getByText("Project self-assessment saved in this browser.").waitFor();
    await page.reload();
    await page.waitForFunction(() => document.querySelector(".self-assessment select:enabled"));
    assert.equal(await first.inputValue(), "developing");
    assert.equal(await form.locator("textarea").inputValue(), note);
    await form.getByText("Draft · " + (rubric.length - 1) + " of " + rubric.length, { exact: false }).waitFor();
    const downloading = page.waitForEvent("download");
    await form.getByRole("button", { name: "Download self-assessment" }).click();
    const download = await downloading;
    const record = JSON.parse(await readFile(await download.path(), "utf8"));
    assert.equal(record.project, id);
    assert.deepEqual(record.levels, { [rubric[0].id]: "developing" });
    assert.equal(record.reflection, note);
    await page.goto(new URL("fieldwork/" + path + "/", preview.home).href);
    const solution = page.getByText(fieldwork[path].exercise.extensionAnswer, { exact: true });
    assert.equal(await solution.isVisible(), false);
    await page.getByText("Check the changed assumption", { exact: true }).click();
    await solution.waitFor();
    await page.close();
    checked.add(path);
    console.log("Verified guest draft, export and fieldwork solution for", path);
  }
  assert.deepEqual([...checked].sort(), Object.keys(fieldwork).sort());
} finally {
  await browser?.close();
  await preview.close();
}
