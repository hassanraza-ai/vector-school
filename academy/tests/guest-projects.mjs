import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import { parseFrontmatter } from "astro/markdown";
import { chromium } from "playwright";
import { decisionChecks } from "../src/lib/fieldwork/decision-checks.ts";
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
    await page.goto(new URL("certificates/#readiness", preview.home).href);
    const readiness = page.locator("#readiness");
    await readiness.getByRole("combobox").selectOption(path);
    await readiness.getByText(rubric[0].criterion + " · Check your evidence", { exact: true }).waitFor();
    const checking = page.waitForEvent("download");
    await readiness.getByRole("button", { name: "Download my study checklist" }).click();
    const checklist = JSON.parse(await readFile(await (await checking).path(), "utf8"));
    assert.ok(checklist.modules.length > 0);
    assert.equal(checklist.criteria.length, rubric.length);
    assert.equal(checklist.localChecksMet, false);
    assert.ok(!JSON.stringify(checklist).includes(note));
    await page.goto(new URL("fieldwork/" + path + "/", preview.home).href);
    const solution = page.getByText(fieldwork[path].exercise.extensionAnswer, { exact: true });
    assert.equal(await solution.isVisible(), false);
    await page.getByText("Check the changed assumption", { exact: true }).click();
    await solution.waitFor();
    const check = page.locator("#decision-check");
    const amount = check.getByRole("spinbutton");
    await amount.fill("0");
    await check.getByRole("button").click();
    await check.getByRole("status").getByText(/Try again/).waitFor();
    await amount.fill(String(decisionChecks[path].answer));
    await amount.press("Enter");
    await check.getByRole("status").getByText(/Correct/).waitFor();
    await check.getByText("Compare your decision", { exact: true }).click();
    await check.getByText(decisionChecks[path].decision, { exact: true }).waitFor();
    await page.close();
    checked.add(path);
    console.log("Verified guest draft, export and fieldwork solution for", path);
  }
  assert.deepEqual([...checked].sort(), Object.keys(fieldwork).sort());
} finally {
  await browser?.close();
  await preview.close();
}
