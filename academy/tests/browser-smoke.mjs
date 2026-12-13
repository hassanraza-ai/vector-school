import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import axe from "axe-core";
import { chromium } from "playwright";

import { base, school, servePreview } from "./preview-server.mjs";

const fixture = new URL("fixtures/vector-school-progress-v1.json", import.meta.url);
const preview = await servePreview();
const home = preview.home;
const lesson = new URL("lessons/gradient-descent/", home).href;
const release = process.env.ACADEMY_RELEASE_BUILD === "1";

async function assertAccessible(page, state) {
  if (!await page.evaluate(() => Boolean(window.axe))) {
    await page.evaluate(axe.source);
  }
  const violations = await page.evaluate(async () => (await window.axe.run({
    runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"] },
  })).violations.map(({ id, impact, nodes }) => ({ id, impact, targets: nodes.flatMap(node => node.target) })));
  assert.deepEqual(violations, [], `automated accessibility for ${state}`);
}

async function followLessons(page, ...ids) {
  for (const id of ids) {
    const next = page.locator("#lesson-next").getByRole("link", { name: /^Next · / });
    assert.equal(await next.getAttribute("href"), `${base}lessons/${id}/`);
    await next.click();
    await page.locator(`article[data-study-lesson="${id}"]`).waitFor();
  }
}

let browser;
try {
  browser = await chromium.launch({
    executablePath: process.env.ACADEMY_CHROMIUM_PATH,
    args: ["--disable-dev-shm-usage", "--use-gl=angle", "--use-angle=swiftshader-webgl", "--enable-unsafe-swiftshader"],
  });

  const legacyContext = await browser.newContext();
  legacyContext.setDefaultTimeout(10000);
  const legacy = await legacyContext.newPage();
  const legacyHome = new URL(school, home);
  await legacy.goto(new URL("#lesson/descent/experiment", legacyHome).href);
  await legacy.getByRole("heading", { name: "Exploring gradient descent", exact: true }).waitFor();
  await legacy.getByRole("button", { name: "Go to checkpoint", exact: true }).waitFor();
  await legacy.goto(new URL("#textbook", legacyHome).href);
  await legacy.getByRole("heading", { name: "Textbook companion", exact: true }).waitFor();
  await legacy.goto(new URL("#project/ml", legacyHome).href);
  await legacy.locator("#project-code").waitFor();
  await legacy.getByRole("button", { name: "Check this step", exact: true }).click();
  await legacy.locator("#workshop-output .workshop-result summary").first().waitFor();
  const editor = legacy.locator("#project-code");
  const starter = await editor.inputValue();
  assert.equal(await editor.getAttribute("maxlength"), "20000");
  await editor.fill("while (true) {}");
  await legacy.getByRole("button", { name: "Check this step", exact: true }).click();
  const runner = legacy.locator('iframe[title="Isolated JavaScript runner"]');
  assert.equal(await runner.getAttribute("sandbox"), "allow-scripts");
  await legacy.getByText("Time limit reached.", { exact: false }).waitFor();
  await runner.waitFor({ state: "detached" });
  assert.equal(await editor.inputValue(), "while (true) {}");
  await editor.fill(`console.log("<b>workshop-fixture</b>");\n${starter}`);
  await legacy.getByRole("button", { name: "Check this step", exact: true }).click();
  await legacy.getByText("Console output", { exact: true }).click();
  await legacy.getByText('"<b>workshop-fixture</b>"', { exact: true }).waitFor();
  assert.equal(await legacy.locator("#workshop-output b").count(), 0);
  await editor.fill(starter);
  await legacy.goto(home);
  await legacy.getByRole("link", { name: "Original school", exact: true }).click();
  assert.equal(new URL(legacy.url()).pathname, school);
  await legacy.goto(home);
  await legacy.getByRole("link", { name: "Original school and lesson guide", exact: true }).click();
  await legacy.getByRole("link", { name: "Gradient descent in the original school", exact: true }).click();
  assert.equal(new URL(legacy.url()).hash, "#lesson/descent/experiment");
  await legacy.getByRole("heading", { name: "Exploring gradient descent", exact: true }).waitFor();
  await legacy.goBack();
  await legacy.getByRole("link", { name: "Diagnose gradient descent", exact: true }).click();
  await legacy.getByRole("heading", { name: "Diagnose gradient descent", exact: true }).waitFor();
  await legacy.goBack();
  await legacy.getByRole("link", { name: "Textbook companion and its activities", exact: true }).click();
  await legacy.getByRole("heading", { name: "Textbook companion", exact: true }).waitFor();
  await legacy.goto(new URL("#lesson/search/checkpoint", legacyHome).href);
  assert.equal(new URL(legacy.url()).hash, "#lesson/search/checkpoint");
  await legacy.getByRole("heading", { name: "Recall and apply", exact: true }).waitFor();
  await legacyContext.close();
  console.log("Combined preview preserved legacy hash links, workshop isolation, and recovery after timeout.");

  const staticContext = await browser.newContext({ javaScriptEnabled: false });
  staticContext.setDefaultTimeout(10000);
  const staticPage = await staticContext.newPage();
  const missing = await staticPage.goto(new URL("lessons/no-such-lesson/", home).href);
  assert.equal(missing.status(), 404);
  await staticPage.getByRole("heading", { name: "Page unavailable" }).waitFor();
  await staticPage.goto(lesson);
  await staticPage.getByRole("heading", { name: "Diagnose gradient descent" }).waitFor();
  assert.equal(await staticPage.locator("#review[hidden]").count(), 1);
  await staticPage.getByText("What counts as evidence", { exact: true }).click();
  assert.equal(await staticPage.locator("#lesson-evidence li").count(), 3);
  await staticPage.getByText("A comparison of the saddle before and after a small nudge.", { exact: false }).waitFor();
  await staticPage.getByText("Show the update rule", { exact: true }).press("Enter");
  await staticPage.locator("math msub").first().waitFor();
  assert.equal(await staticPage.locator("math").evaluate(element => element.namespaceURI), "http://www.w3.org/1998/Math/MathML");
  await staticPage.getByText("The next position is the current position minus the learning rate", { exact: false }).waitFor();
  const guidedAnswer = staticPage.getByText("Check the location and loss", { exact: true });
  const guidedDetails = guidedAnswer.locator("..");
  assert.equal(await guidedDetails.getAttribute("open"), null);
  await guidedAnswer.press("Enter");
  await guidedDetails.getByText("The update reaches −1, with a loss of 1.", { exact: false }).waitFor();
  await staticPage.getByRole("link", { name: "Curriculum changelog", exact: true }).click();
  await staticPage.getByRole("heading", { name: "Curriculum changelog", exact: true }).waitFor();
  await staticPage.getByRole("link", { name: "Diagnose gradient descent (0.1.1)", exact: true }).click();
  assert.equal(new URL(staticPage.url()).hash, "#finish-an-update-at-a-different-rate");
  await staticPage.getByText("Use the table and example without running the lab").click();
  await staticPage.getByText("Starting at (2, 0) on the convex bowl", { exact: false }).waitFor();
  await staticPage.getByRole("link", { name: "Source record for Deep Learning, Chapter 4, Numerical Computation" }).click();
  assert.equal(new URL(staticPage.url()).hash, "#source-deep-learning-numerical-computation");
  const sourceRecord = staticPage.locator("#source-deep-learning-numerical-computation");
  assert.equal(await sourceRecord.getByRole("link", { name: "Deep Learning, Chapter 4, Numerical Computation" }).getAttribute("href"),
    "https://www.deeplearningbook.org/contents/numerical.html");
  assert.equal(await sourceRecord.locator("time").count(), 2);
  const dependencyNotice = await staticPage.getByRole("link", { name: "browser dependencies", exact: true }).getAttribute("href");
  const browserLicenses = await staticContext.request.get(new URL(dependencyNotice, home).href);
  assert.ok(browserLicenses.ok());
  assert.match(await browserLicenses.text(), /^## react-dom - .* \(MIT\)$/m);
  const fiberNotice = await staticPage.getByRole("link", { name: "React Three Fiber", exact: true }).getAttribute("href");
  assert.match(await (await staticContext.request.get(new URL(fiberNotice, home).href)).text(), /Copyright .*Poimandres/);
  await sourceRecord.getByText("Where it’s used", { exact: true }).press("Enter");
  await sourceRecord.getByRole("link", { name: "Diagnose gradient descent" }).click();
  assert.equal(new URL(staticPage.url()).hash, "#cite-deep-learning-numerical-computation");
  const inlineCitation = staticPage.getByRole("link", { name: "Deep Learning, §4.3", exact: true });
  assert.equal(await inlineCitation.getAttribute("href"), "https://www.deeplearningbook.org/contents/numerical.html");
  assert.match(await inlineCitation.locator("xpath=ancestor::p").textContent(), /The multiplier is the learning rate/);
  const intuition = staticPage.getByRole("note").filter({ hasText: "coordinates on a map" });
  await intuition.getByText("Intuition", { exact: true }).waitFor();
  for (const [path, label, citation] of [
    ["what-counts-as-ai", "Definition", "Elements of AI on related fields"],
    ["prevent-data-leakage", "Warning", "scikit-learn on leakage"],
  ]) {
    await staticPage.goto(new URL(`lessons/${path}/`, home).href);
    const callout = staticPage.getByRole("note").filter({ hasText: label });
    await callout.getByText(label, { exact: true }).waitFor();
    assert.match(await callout.getByRole("link", { name: citation, exact: true }).getAttribute("href"), /^https:\/\//);
  }
  await staticPage.goto(new URL("labs/", home).href);
  const catalog = staticPage.getByRole("main");
  await catalog.getByRole("heading", { name: "Interactive labs", exact: true }).waitFor();
  assert.equal(await catalog.getByRole("region", { name: "Lab previews" }).locator("h3 a").count(), 7);
  await catalog.getByText("Follow the contour map and compare positions and losses in the step table.", { exact: true }).waitFor();
  for (const [title, readout] of [
    ["Neural Network Builder", "Forward pass readout"],
    ["Convolution Explorer", "Filter calculation at the selected output"],
    ["Embedding Space", "Distances from"],
    ["Attention Explorer", "its weighted values"],
    ["Gradient Descent Landscape", "Optimizer readings"],
  ]) {
    await catalog.getByRole("link", { name: title, exact: true }).click();
    assert.equal(new URL(staticPage.url()).hash, "#lesson-lab");
    const lab = staticPage.locator("#lesson-lab");
    await lab.getByRole("table", { name: readout, exact: false }).waitFor();
    assert.equal(await lab.getByRole("button", { name: "Open the 3D view", exact: true }).isDisabled(), true);
    assert.equal(await lab.locator("button[data-lab-control='reset']").isDisabled(), true);
    assert.equal(await lab.getByRole("link", { name: "Go to the application check" }).getAttribute("href"), "#application");
    await staticPage.goBack();
  }
  await catalog.getByRole("link", { name: "Tensor Explorer" }).click();
  await staticPage.getByRole("table", { name: "Image 0" }).waitFor();
  await staticPage.getByRole("table", { name: "Image 1" }).waitFor();
  assert.equal(await staticPage.getByRole("form", { name: "Inspect a tensor position" }).isVisible(), false);
  await staticPage.getByText("Show the application answer", { exact: true }).press("Enter");
  await staticPage.getByText("[9, 1, 2]", { exact: true }).waitFor();
  for (const [path, title, starter] of [
    ["ai-use-case-audit", "Audit an AI use case", "ai-use-case-audit.md"],
    ["ml-service", "Build and evaluate a small ML service", "ml-service-starter.zip"],
  ]) {
    await staticPage.goto(new URL(`projects/${path}/`, home).href);
    await staticPage.getByRole("heading", { name: title, exact: true }).waitFor();
    await staticPage.getByRole("columnheader", { name: "proficient" }).waitFor();
    const uri = await staticPage.getByRole("link", { name: "Download starter material" }).getAttribute("href");
    assert.equal(uri, `${base}starters/${starter}`);
    assert.equal((await staticContext.request.get(new URL(uri, home).href)).ok(), true);
  }
  const heldOut = staticPage.getByRole("table", { name: "Cases flagged and cases missed by the fixed policy" });
  const machineA = heldOut.getByRole("row").filter({ hasText: "Fixed model, Machine A" });
  assert.deepEqual(await machineA.getByRole("cell").allTextContents(), ["12", "3", "0", "3"]);
  await staticPage.getByText("Check the recommendation", { exact: true }).press("Enter");
  await staticPage.getByText("The policy still misses five of eight", { exact: false }).waitFor();
  const staticPractice = await staticPage.goto(new URL("practice/", home).href);
  assert.equal(await staticPage.getByRole("button", { name: "Start practice", exact: true }).isDisabled(), true);
  assert.match(await staticPractice.text(), /<noscript><p>Practice sets need JavaScript\./);
  await staticPage.goto(new URL("modules/ml-evaluation/", home).href);
  await staticPage.getByRole("heading", { name: "What you’ll learn", exact: true }).waitFor();
  await staticPage.getByText("Developers ready to build and evaluate models", { exact: false }).waitFor();
  await staticPage.getByText(/^\d+ of \d+ lessons reviewed\./).waitFor();
  await staticPage.getByText("Build and verify a single prediction pipeline", { exact: false }).waitFor();
  assert.equal(await staticPage.getByRole("link", { name: "Model fitting and optimization", exact: true }).getAttribute("href"),
    `${base}modules/optimization/`);
  assert.equal(await staticPage.getByRole("link", { name: "Data and model evaluation", exact: true }).getAttribute("href"),
    `${base}projects/ml-service/#criterion-data`);
  await staticPage.getByText("Sources used in this module", { exact: true }).press("Enter");
  assert.equal(await staticPage.getByRole("link", { name: "Cross-validation, scikit-learn", exact: true }).getAttribute("href"),
    `${base}sources/#source-scikit-learn-cross-validation`);
  await staticPage.goto(new URL("paths/machine-learning-engineer/", home).href);
  await staticPage.getByRole("heading", { name: "Curriculum", exact: true }).waitFor();
  const reviewSummary = staticPage.getByText(/^\d+ of \d+ lessons reviewed\./);
  const [reviewed, total] = (await reviewSummary.textContent()).match(/\d+/g).slice(0, 2).map(Number);
  assert.ok(reviewed <= total && total > 0);
  assert.equal(await reviewSummary.locator("time").count(), Number(reviewed > 0));
  await staticPage.getByText("20–40 hours of project work", { exact: false }).waitFor();
  await staticPage.getByRole("link", { name: "Check and refresh your Python and statistics" }).click();
  await staticPage.getByRole("heading", { name: "Python and statistics readiness" }).waitFor();
  await staticPage.getByText("Check your prediction", { exact: true }).click();
  await staticPage.getByText("20.0", { exact: false }).first().waitFor();
  await staticPage.getByRole("link", { name: "Start the first ML lesson" }).click();
  await staticPage.getByRole("heading", { name: "Prepare reproducible data", exact: true }).waitFor();
  await staticPage.getByText("What counts as evidence", { exact: true }).click();
  await staticPage.getByRole("link", { name: "Data and model evaluation in the capstone", exact: true }).click();
  assert.equal(new URL(staticPage.url()).hash, "#criterion-data");
  await staticPage.locator("#criterion-data").getByRole("rowheader", { name: "Data and model evaluation" }).waitFor();
  await staticPage.goBack();
  await staticPage.goBack();
  await staticPage.goBack();
  await staticPage.getByRole("link", { name: "Prepare reproducible data" }).click();
  await staticPage.getByRole("heading", { name: "Prepare reproducible data", exact: true }).waitFor();
  const codeUri = await staticPage.getByRole("link", { name: "Download prepare_readings.py" }).getAttribute("href");
  assert.equal((await staticContext.request.get(new URL(codeUri, home).href)).ok(), true);
  await staticPage.getByRole("link", { name: "Next · Frame a prediction problem" }).click();
  await staticPage.getByRole("link", { name: "Next · Prevent data leakage" }).click();
  await followLessons(staticPage, "audit-table-joins", "design-labels");
  await staticPage.getByRole("link", { name: "Next · Fit a first supervised model" }).click();
  const maeDisclosure = staticPage.getByText("Show the mean absolute error formula", { exact: true });
  await maeDisclosure.press("Enter");
  const mae = maeDisclosure.locator("..");
  await mae.locator("math mfrac").waitFor();
  await mae.getByText(/number of held-out cases/).waitFor();
  await mae.getByText(/median baseline gives/).waitFor();
  await staticPage.getByRole("link", { name: "Next · Diagnose gradient descent" }).click();
  await followLessons(staticPage, "linear-residuals", "logistic-scores", "regularization");
  await staticPage.getByRole("link", { name: "Next · Estimate generalization" }).click();
  await staticPage.getByRole("link", { name: "Next · Evaluate a classifier" }).click();
  for (const [label, denominator] of [["Show the precision formula", "FP"], ["Show the recall formula", "FN"]]) {
    const disclosure = staticPage.getByText(label, { exact: true });
    await disclosure.press("Enter");
    const formula = disclosure.locator("..").locator("math mfrac");
    await formula.waitFor();
    assert.equal((await formula.locator("mrow").textContent()).trim(), `TP+${denominator}`);
  }
  await staticPage.getByRole("link", { name: "scikit-learn on precision and recall", exact: true }).waitFor();
  await staticPage.getByRole("link", { name: "Next · Build a leak-resistant feature pipeline" }).click();
  await followLessons(staticPage, "roc-ranking", "check-calibration", "measure-score-uncertainty", "feature-ablation");
  await staticPage.getByRole("link", { name: "Next · Compare a tree ensemble to a baseline" }).click();
  await staticPage.getByRole("link", { name: "Next · Evaluate a clustering result" }).click();
  await followLessons(staticPage, "tune-boosting", "pca-projection", "anomaly-alerts");
  await staticPage.getByRole("link", { name: "Next · Serve a model locally" }).click();
  await staticPage.getByRole("link", { name: "Next · Plan for deployment failures" }).click();
  await followLessons(staticPage, "container-release");
  await staticPage.getByRole("link", { name: "Next · Build a small ML service" }).click();
  await staticPage.getByText("Rehearse a go or pause decision", { exact: true }).click();
  await staticPage.getByText("assigns the data owner to remove identifiers", { exact: false }).waitFor();
  await staticPage.getByRole("link", { name: "Open capstone brief" }).click();
  await staticPage.getByText("Download individual files", { exact: true }).press("Enter");
  await staticPage.getByRole("link", { name: "Local HTTP service" }).waitFor();

  await staticPage.goto(new URL("glossary/", home).href);
  const loss = staticPage.locator("#loss");
  await loss.getByRole("heading", { name: "Loss", exact: true }).waitFor();
  assert.equal(await loss.getByRole("link", { name: "Gradient descent", exact: true }).getAttribute("href"), "#gradient-descent");
  await staticContext.close();
  console.log("Static lesson, no-script alternative, glossary, and project starter files passed.");

  const blockedStorage = await browser.newContext();
  await blockedStorage.addInitScript(() => {
    Object.defineProperty(window, "indexedDB", {
      get() { throw new DOMException("Storage blocked by this browser", "SecurityError"); },
    });
  });
  const temporary = await blockedStorage.newPage();
  await temporary.goto(new URL("lessons/what-counts-as-ai/", home).href);
  const temporaryNotice = temporary.locator("#temporary-progress");
  await temporaryNotice.getByText(/Work is kept on this page only/).waitFor();
  await temporary.getByLabel("Notes for this lesson").fill("A trained detector uses past examples.");
  await temporary.getByRole("button", { name: "Save notes" }).click();
  await temporary.getByText("Notes kept on this page.", { exact: false }).waitFor();
  const temporaryRecall = temporary.locator("#retrieval");
  await temporaryRecall.getByLabel("Its prediction rule was fitted using examples.").check();
  await temporaryRecall.getByRole("button", { name: "Check my answer" }).click();
  await temporary.getByText("Recall passed · Application to do.", { exact: false }).waitFor();
  const backupEvent = temporary.waitForEvent("download");
  await temporaryNotice.getByRole("button", { name: "Download temporary progress" }).click();
  const temporaryBackup = await readFile(await (await backupEvent).path(), "utf8");
  const temporaryLesson = JSON.parse(temporaryBackup).lessons["what-counts-as-ai"];
  assert.equal(temporaryLesson.notes, "A trained detector uses past examples.");
  assert.equal(temporaryLesson.attempts.length, 1);
  assert.equal(temporaryLesson.attempts[0].correct, true);
  await blockedStorage.close();

  const interruptedStorage = await browser.newContext();
  const interrupted = await interruptedStorage.newPage();
  const backupPage = await interruptedStorage.newPage();
  await backupPage.goto(new URL("progress/", home).href);
  const importField = backupPage.getByLabel("Import a Vector School backup").and(backupPage.locator("input:enabled"));
  await importField.setInputFiles({
    name: "temporary-progress.json", mimeType: "application/json", buffer: Buffer.from(temporaryBackup),
  });
  await backupPage.getByText("Backup imported. Existing notes were preserved.").waitFor();
  await interrupted.goto(new URL("lessons/what-counts-as-ai/", home).href);
  const interruptedNotes = interrupted.getByLabel("Notes for this lesson");
  await interrupted.waitForFunction(() => document.querySelector("#private-lesson-notes")?.value === "A trained detector uses past examples.");
  await interrupted.evaluate(() => {
    const original = IDBObjectStore.prototype.put;
    IDBObjectStore.prototype.put = function (...args) {
      const request = original.apply(this, args);
      this.transaction.abort();
      return request;
    };
  });
  await interruptedNotes.fill("An interrupted edit still belongs in the download.");
  await interrupted.getByRole("button", { name: "Save notes" }).click();
  await interrupted.getByText("Notes kept on this page.", { exact: false }).waitFor();
  const interruptedBackupEvent = interrupted.waitForEvent("download");
  await interrupted.getByRole("button", { name: "Download temporary progress" }).click();
  const interruptedBackup = JSON.parse(await readFile(await (await interruptedBackupEvent).path(), "utf8"));
  assert.equal(interruptedBackup.lessons["what-counts-as-ai"].notes, "An interrupted edit still belongs in the download.");
  await interrupted.reload();
  await interrupted.waitForFunction(() => document.querySelector("#private-lesson-notes")?.value === "A trained detector uses past examples.");
  const applicationTab = await interruptedStorage.newPage();
  await applicationTab.goto(new URL("lessons/what-counts-as-ai/", home).href);
  await interruptedNotes.fill("My newer notes describe the evidence for model training.");
  const concurrentApplication = applicationTab.locator("#application");
  await concurrentApplication.getByLabel("Machine learning, because a decision rule was fitted from examples.").check();
  await Promise.all([
    interrupted.getByRole("button", { name: "Save notes" }).click(),
    concurrentApplication.getByRole("button", { name: "Check my answer" }).click(),
  ]);
  await interrupted.getByText("Notes saved in this browser.").waitFor();
  await applicationTab.getByText("Lesson mastery earned.", { exact: false }).waitFor();

  for (const [content, error] of [
    ["{ invalid", "The file is not valid JSON."],
    ['{"version":2,"lessons":{}}', "Choose a version 1 academy backup."],
  ]) {
    await importField.setInputFiles({ name: "invalid.json", mimeType: "application/json", buffer: Buffer.from(content) });
    await backupPage.getByText(error, { exact: true }).waitFor();
  }
  await importField.setInputFiles({
    name: "temporary-progress.json", mimeType: "application/json", buffer: Buffer.from(temporaryBackup),
  });
  await backupPage.getByText("Backup imported. Existing notes were preserved.").waitFor();
  await backupPage.getByRole("button", { name: "Reset progress…" }).click();
  await backupPage.getByRole("button", { name: "Cancel", exact: true }).click();
  const mergedBackupEvent = backupPage.waitForEvent("download");
  await backupPage.getByRole("button", { name: "Export progress" }).click();
  const merged = JSON.parse(await readFile(await (await mergedBackupEvent).path(), "utf8")).lessons["what-counts-as-ai"];
  assert.equal(merged.notes, "My newer notes describe the evidence for model training.");
  assert.equal(merged.attempts.length, 2);

  await backupPage.getByRole("button", { name: "Reset progress…" }).click();
  await backupPage.getByRole("button", { name: "Clear academy progress" }).click();
  await backupPage.getByText("Academy preview progress was cleared.", { exact: true }).waitFor();
  await backupPage.reload();
  await backupPage.getByText("Your saved lessons will appear here.", { exact: true }).waitFor();
  await interruptedStorage.close();
  console.log("Guest backups passed blocked and interrupted storage, concurrent edits, invalid files, and reset.");

  const foundations = await browser.newContext({ viewport: { width: 320, height: 800 } });
  foundations.setDefaultTimeout(10000);
  const beginner = await foundations.newPage();
  await beginner.goto(home);
  await beginner.getByRole("link", { name: "AI Foundations", exact: true }).click();
  await beginner.getByText("275 min of available lessons, plus project work.", { exact: true }).waitFor();
  await beginner.getByRole("link", { name: "What counts as AI?", exact: true }).click();
  await beginner.getByText("No prior experience needed.", { exact: true }).waitFor();
  assert.ok(await beginner.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "Foundations lesson fits at 320px");

  const beginnerRecall = beginner.locator("#retrieval");
  await beginnerRecall.getByLabel("Its prediction rule was fitted using examples.").check();
  await beginnerRecall.getByRole("button", { name: "Check my answer" }).click();
  await beginner.getByText("Recall passed · Application to do.", { exact: false }).waitFor();
  const beginnerTransfer = beginner.locator("#application");
  await beginnerTransfer.getByLabel("Machine learning, because a decision rule was fitted from examples.").check();
  await beginnerTransfer.getByRole("button", { name: "Check my answer" }).click();
  await beginner.getByText("Lesson mastery earned.", { exact: false }).waitFor();

  await beginner.getByRole("link", { name: "Next · Who is missing from the data?" }).click();
  await beginner.getByRole("heading", { name: "Who is missing from the data?" }).waitFor();
  await beginner.locator("article").getByRole("link", { name: "What counts as AI?", exact: true }).waitFor();
  await beginner.getByText("Recall to do · Application to do.", { exact: false }).waitFor();
  await beginner.getByLabel("A transit survey covers weekday mornings", { exact: false }).fill("Weekend riders may be missing.");
  await beginner.getByRole("button", { name: "Save prediction" }).click();
  await beginner.getByText("Saved in this browser.", { exact: true }).waitFor();
  await beginner.goto(new URL("paths/ai-foundations/", home).href);
  const pathResume = beginner.getByRole("link", { name: "Resume this path", exact: true });
  await pathResume.waitFor();
  assert.equal(await pathResume.getAttribute("href"), `${base}lessons/sampling-gaps/#practice`);
  await beginner.goto(new URL("paths/machine-learning-engineer/", home).href);
  await beginner.getByRole("link", { name: "Start this path", exact: true }).waitFor();
  const shellResume = beginner.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "Resume", exact: true });
  await shellResume.click();
  assert.equal(new URL(beginner.url()).hash, "#practice");
  await beginner.goto(home);
  const resumed = beginner.getByRole("link", { name: "Resume your lesson" });
  await resumed.waitFor();
  assert.equal(await resumed.getAttribute("href"), `${base}lessons/sampling-gaps/#practice`);
  await beginner.goto(new URL("lessons/classifier-generalization/", home).href);
  const testBatch = beginner.getByRole("button", { name: "Test on a new batch" });
  assert.equal(await testBatch.isDisabled(), true);
  await beginner.getByRole("button", { name: "Train on six parts" }).click();
  await beginner.getByText("Training: 6 of 6 correct.", { exact: false }).waitFor();
  assert.equal(await beginner.getByRole("table", { name: "Held-out examples from a new batch" }).count(), 0);
  await testBatch.click();
  await beginner.getByText("New batch: 3 of 6 correct.", { exact: false }).waitFor();
  await beginner.getByRole("table", { name: "Held-out examples from a new batch" }).waitFor();
  await beginner.getByRole("button", { name: "Reset classifier" }).click();
  assert.equal(await testBatch.isDisabled(), true);
  await followLessons(beginner, "rules-or-learning", "base-rates", "spot-overfitting");
  await beginner.getByRole("link", { name: "Next · How layers change an output" }).click();
  await beginner.locator("astro-island:not([ssr])").filter({ has: beginner.locator("#lesson-lab") }).waitFor();
  await beginner.getByText("Output score 3", { exact: true }).waitFor();
  const hiddenActivation = beginner.getByLabel("Hidden activation", { exact: true });
  await hiddenActivation.selectOption("linear");
  await beginner.getByText("Output score 5", { exact: true }).waitFor();
  await beginner.getByRole("button", { name: "Open the 3D view" }).click();
  await beginner.locator(".lab-scene:not(.lab-scene-loading) canvas").waitFor();
  await beginner.getByText("Output score 5", { exact: true }).waitFor();
  await beginner.getByLabel("Connect hidden unit 2").uncheck();
  await beginner.getByText("Output score 3", { exact: true }).waitFor();
  await beginner.getByRole("button", { name: "Use the 2D map" }).click();
  await beginner.getByText("h₂ disconnected", { exact: false }).waitFor();
  await beginner.getByRole("link", { name: "Next · How a filter finds a pattern" }).click();
  await beginner.locator("astro-island:not([ssr])").filter({ has: beginner.locator("#lesson-lab") }).waitFor();
  await beginner.getByText("Response 2 at row 1, column 2", { exact: false }).waitFor();
  await beginner.getByLabel("Filter", { exact: true }).selectOption("rows");
  await beginner.getByText("Response 0 at row 1, column 2", { exact: false }).waitFor();
  await beginner.getByRole("button", { name: "Open the 3D view" }).click();
  await beginner.locator(".lab-scene:not(.lab-scene-loading) canvas").waitFor();
  await beginner.getByText("Response 0 at row 1, column 2", { exact: false }).waitFor();
  await beginner.getByRole("button", { name: "Use the 2D map" }).click();
  await beginner.getByLabel("Add a border of zeros").check();
  await beginner.getByText("5 × 5 output", { exact: false }).waitFor();
  assert.ok(await beginner.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "Convolution lesson fits at 320px");
  await beginner.getByRole("link", { name: "Next · How numbers represent similarity" }).click();
  await beginner.getByText("Closest to Bus delay in four dimensions: Train delay, distance 0.43.", { exact: true }).waitFor();
  await beginner.getByRole("rowheader", { name: "Bus timetable", exact: true }).waitFor();
  await beginner.getByRole("button", { name: "Open the 3D view" }).click();
  await beginner.locator(".lab-scene:not(.lab-scene-loading) canvas").waitFor();
  await beginner.getByLabel("Selected item", { exact: true }).selectOption("park-trail");
  await beginner.getByText("Closest to Park trail in four dimensions: Park map", { exact: false }).waitFor();
  await beginner.getByRole("link", { name: "Next · Write a prompt without exposing private data" }).click();
  await beginner.getByText("Compare with a sample rewrite").click();
  await beginner.getByText("Draft a friendly return reminder", { exact: false }).waitFor();
  await beginner.getByRole("link", { name: "Next · How attention weighs context" }).click();
  await beginner.locator("astro-island:not([ssr])").filter({ has: beginner.locator("#lesson-lab") }).waitFor();
  await beginner.getByText("Largest weight: money", { exact: false }).waitFor();
  await beginner.getByLabel("Query context", { exact: true }).selectOption("water");
  await beginner.getByText("Largest weight: river", { exact: false }).waitFor();
  await beginner.getByRole("button", { name: "Open the 3D view" }).click();
  await beginner.locator(".lab-scene:not(.lab-scene-loading) canvas").waitFor();
  await beginner.getByLabel("Query context", { exact: true }).selectOption("finance");
  await beginner.getByLabel("Mask the later token", { exact: false }).uncheck();
  await beginner.getByText("Largest weight: loan", { exact: false }).waitFor();
  await beginner.getByRole("link", { name: "Next · Verify a generated claim" }).click();
  await beginner.getByText("Compare your verification").click();
  await beginner.getByText("requires advance booking", { exact: false }).first().waitFor();
  await followLessons(beginner, "check-a-generated-table");
  await beginner.getByRole("link", { name: "Next · Decide who bears the risk" }).click();
  await beginner.getByRole("heading", { name: "Choose who owns the intervention", exact: true }).waitFor();
  await beginner.getByText("Apply the same reasoning to staffing", { exact: true }).click();
  await beginner.getByText("15 minutes of additional work", { exact: false }).waitFor();
  await followLessons(beginner, "compare-pilot-costs");
  await beginner.getByRole("link", { name: "Next · Audit an AI use case" }).click();
  const capstoneLesson = beginner.url();
  await beginner.getByRole("link", { name: "Take the module check" }).click();
  const moduleCheck = beginner.locator("#mastery-check");
  for (const answer of [
    "Whether evening visitors face the same barriers.",
    "A fictional name and the necessary scheduling rules.",
    "Evening lessons are unverified.",
    "Ask the team to pay more attention.",
    "Have staff draft the same announcements using their current process.",
  ]) await moduleCheck.getByLabel(answer, { exact: true }).check();
  await moduleCheck.getByRole("button", { name: "Score recall" }).click();
  await moduleCheck.getByText("Recall score: 4 of 5.", { exact: true }).waitFor();
  assert.equal(await moduleCheck.getByRole("link", { name: "Ownership of mitigations" }).getAttribute("href"), `${base}lessons/ai-risk-decisions/#retrieval`);
  await beginner.waitForFunction(() => document.activeElement?.textContent === "Recall score: 4 of 5.");
  await moduleCheck.getByText("Recall passed · Application to do.", { exact: false }).waitFor();
  await assertAccessible(beginner, "module feedback, missed-topic links, and retry");
  await moduleCheck.getByRole("button", { name: "Try a different set" }).click();
  await moduleCheck.getByText("A housing office tests its online assistant only with desktop users.", { exact: false }).waitFor();
  assert.equal(await moduleCheck.getByText("A museum surveys only visitors", { exact: false }).count(), 0);
  await beginner.waitForFunction(() => document.activeElement === document.querySelector("#mastery-check input[type=radio]"));
  assert.equal(await moduleCheck.getByRole("link", { name: "Ownership of mitigations" }).count(), 0);
  await moduleCheck.getByLabel("Pilot a limited routine FAQ", { exact: false }).check();
  await moduleCheck.getByRole("button", { name: "Check my answer" }).click();
  await moduleCheck.getByText("Module mastery earned.", { exact: false }).waitFor();
  await beginner.reload();
  await moduleCheck.getByText("Module mastery earned.", { exact: false }).waitFor();
  await moduleCheck.getByText("A housing office tests its online assistant only with desktop users.", { exact: false }).waitFor();
  await moduleCheck.getByText("A repair cooperative tests an assistant", { exact: false }).waitFor();
  await beginner.goto(capstoneLesson);
  await beginner.getByRole("link", { name: "Open capstone brief" }).click();
  await beginner.getByRole("link", { name: "Download starter material" }).waitFor();
  await beginner.getByRole("heading", { name: "Check your evidence", exact: true }).waitFor();
  await beginner.getByText("Compare with a sample finding", { exact: true }).click();
  const sampleFinding = beginner.getByText("In C1, the assistant", { exact: false });
  await sampleFinding.waitFor();
  assert.match(await sampleFinding.innerText(), /omitted that condition.*directly contradicts P1.*miss the return deadline/);
  const ranking = beginner.getByLabel("Scope and stakeholders", { exact: true });
  await beginner.waitForFunction(() => document.querySelector(".self-assessment select:enabled"));
  await beginner.getByText(/Draft · 3 of 3 criteria/).waitFor();
  await ranking.selectOption("proficient");
  await beginner.getByLabel("Evidence and remaining limitations").fill("My draft compared the assistant with the library policy.");
  await beginner.getByRole("button", { name: "Save self-assessment" }).click();
  await beginner.getByText(/Draft · 2 of 3 criteria/).waitFor();
  await beginner.getByText("Project self-assessment saved in this browser.", { exact: true }).waitFor();
  await beginner.reload();
  await ranking.scrollIntoViewIfNeeded();
  await beginner.waitForFunction(() => Array.from(document.querySelectorAll(".self-assessment select")).some(select => select.value === "proficient"));
  const capstoneExport = beginner.waitForEvent("download");
  await beginner.getByRole("button", { name: "Download self-assessment" }).click();
  assert.equal(JSON.parse(await readFile(await (await capstoneExport).path())).levels.scope, "proficient");
  const submission = beginner.getByRole("link", { name: "Open the GitHub submission form" });
  assert.equal(await submission.getAttribute("aria-describedby"), "public-submission");
  await beginner.locator("#public-submission").getByText("The GitHub issue is public and optional.", { exact: false }).waitFor();
  const capstoneIssue = new URL(await submission.getAttribute("href"));
  assert.equal(capstoneIssue.pathname, "/hassanraza-ai/vector-school/issues/new");
  if (release) {
    assert.equal(capstoneIssue.searchParams.get("template"), "academy-project.yml");
    assert.equal(capstoneIssue.searchParams.get("project"), "Audit an AI use case");
    assert.equal(capstoneIssue.searchParams.has("body"), false);
    assert.equal(capstoneIssue.searchParams.has("artifact"), false);
  } else {
    assert.match(capstoneIssue.searchParams.get("body"), /Contact me here about featuring this work\? No/);
  }
  assert.ok(!capstoneIssue.href.includes("My+draft"), "Private capstone notes stay out of the draft issue");
  await beginner.route(url => url.href === capstoneIssue.href, route => route.fulfill({
    contentType: "text/html",
    body: "<title>GitHub draft</title><h1>GitHub draft</h1>",
  }));
  await submission.press("Enter");
  await beginner.getByRole("heading", { name: "GitHub draft", exact: true }).waitFor();
  await beginner.goto(new URL("modules/ml-evaluation/#mastery-check", home).href);
  const mlCheck = beginner.locator("#mastery-check");
  for (const answer of [
    "The median delivery time from the held-out set.",
    "The warehouse departure hour.",
    "Keep all readings from each meter in a single fold.",
    "How many cases the threshold would flag.",
    "From that fold’s training records only.",
  ]) await mlCheck.getByLabel(answer, { exact: true }).check();
  await mlCheck.getByRole("button", { name: "Score recall" }).click();
  await mlCheck.getByText("Recall score: 3 of 5.", { exact: true }).waitFor();
  assert.equal(await mlCheck.getByRole("link", { name: "Data leakage", exact: true }).getAttribute("href"), `${base}lessons/prevent-data-leakage/#retrieval`);
  await mlCheck.getByText("Recall to do · Application to do.", { exact: false }).waitFor();
  await mlCheck.getByLabel("Split individual readings at random and learn replacement values", { exact: false }).check();
  await mlCheck.getByRole("button", { name: "Check my answer" }).press("Enter");
  await mlCheck.getByText("the same building’s readings can still appear on both sides", { exact: false }).waitFor();
  await mlCheck.getByRole("button", { name: "Try a similar question" }).press("Enter");
  await beginner.waitForFunction(() => document.activeElement?.matches("#mastery-check legend") &&
    document.activeElement.textContent.includes("several pages per book"));
  await mlCheck.getByLabel("Hold out whole books in each fold and learn scaling parameters from that fold’s training books.", { exact: true }).check();
  await mlCheck.getByRole("button", { name: "Check my answer" }).click();
  await mlCheck.getByText("Recall to do · Application passed.", { exact: false }).waitFor();
  await mlCheck.getByRole("button", { name: "Try a different set" }).click();
  for (const answer of [
    "Learn the median on training days and score both predictors on the same reserved days.",
    "The final amount charged on the completed invoice.",
    "Keep all photos of a plant together and hold out entire plants.",
    "Whether the resulting review count fits the team’s available capacity.",
    "Rebuild the columns from the validation records.",
  ]) await mlCheck.getByLabel(answer, { exact: true }).check();
  await mlCheck.getByRole("button", { name: "Score recall" }).click();
  await mlCheck.getByText("Recall score: 4 of 5.", { exact: true }).waitFor();
  await mlCheck.getByText("Module mastery earned.", { exact: false }).waitFor();
  await foundations.close();
  console.log("Foundations route, accessible labs, responsible tool practice, and capstone handoff passed.");

  const pilotContext = await browser.newContext({ viewport: { width: 320, height: 800 } });
  pilotContext.setDefaultTimeout(10000);
  const pilot = await pilotContext.newPage();
  await pilot.clock.setFixedTime(new Date("2026-12-30T12:00:00"));
  await pilot.goto(new URL("pilot/", home).href);
  const pilotPost = pilot.getByRole("button", { name: "Start the post-check" });
  assert.equal(await pilotPost.isDisabled(), true);
  const pilotPre = pilot.getByRole("button", { name: "Start the pre-check" });
  await pilotPre.press("Enter");
  await pilot.waitForFunction(() => document.activeElement?.textContent === "Pre-check");
  await pilot.getByRole("button", { name: "Cancel this check" }).press("Enter");
  await pilot.waitForFunction(() => document.activeElement?.textContent === "Start the pre-check");
  await pilotPre.press("Enter");
  for (const answer of [
    "A rule was fitted from the labeled examples.",
    "People who already answered the survey.",
    "Labels and outcomes from new examples not used in fitting.",
  ]) await pilot.getByRole("radio", { name: answer, exact: true }).check();
  await pilot.getByLabel("Confidence (optional)").nth(0).selectOption("2");
  await pilot.getByLabel("Confidence (optional)").nth(1).selectOption("3");
  await pilot.getByRole("button", { name: "Save pre-check" }).click();
  await pilot.getByText("First check saved.", { exact: false }).waitFor();
  await pilot.waitForFunction(() => document.activeElement?.getAttribute("role") === "status");
  await pilot.reload();
  await pilot.getByText("Lessons for this pilot").click();
  await pilot.getByRole("link", { name: "Will the classifier generalize?" }).waitFor();
  await pilotPost.click();
  for (const answer of [
    "Only the fitted filter.",
    "Residents who cannot use the app.",
    "They give independent evidence about predictions on those new parts.",
  ]) await pilot.getByRole("radio", { name: answer, exact: true }).check();
  await pilot.getByLabel("Confidence (optional)").nth(1).selectOption("3");
  await pilot.getByRole("button", { name: "Save post-check" }).click();
  await pilot.getByText("Before 2 of 3 · After 3 of 3", { exact: true }).waitFor();
  const pilotDownload = pilot.waitForEvent("download");
  await pilot.getByRole("button", { name: "Download paired scores" }).click();
  const pairedScores = {
    version: 3, path: "foundations", before: 2, after: 3, possible: 3,
    calibration: { early: { 2: { correct: 1, attempts: 1 }, 3: { correct: 0, attempts: 1 } }, later: { 3: { correct: 1, attempts: 1 } } },
  };
  assert.deepEqual(JSON.parse(await readFile(await (await pilotDownload).path())), { ...pairedScores, followups: {} });
  assert.equal(await pilot.getByRole("button", { name: "Start the 7-day check" }).count(), 0);
  await pilot.clock.setFixedTime(new Date("2027-01-06T12:00:00"));
  await pilot.reload();
  await pilot.getByRole("button", { name: "Start the 7-day check" }).click();
  for (const answer of ["The package labeler.", "People who stopped riding.", "Separately labeled night pictures."]) {
    await pilot.getByRole("radio", { name: answer, exact: true }).check();
  }
  await pilot.getByRole("button", { name: "Save 7-day check" }).click();
  await pilot.getByText("7-day check · 3 of 3 on day 7", { exact: true }).waitFor();
  await pilot.clock.setFixedTime(new Date("2027-01-29T12:00:00"));
  await pilot.reload();
  await pilot.getByRole("button", { name: "Start the 30-day check" }).click();
  for (const answer of ["The decision thresholds were fitted using data.", "Members already attending the club.", "Keep an independent labeled sample from the new department."]) {
    await pilot.getByRole("radio", { name: answer, exact: true }).check();
  }
  await pilot.getByRole("button", { name: "Save 30-day check" }).click();
  const delayedDownload = pilot.waitForEvent("download");
  await pilot.getByRole("button", { name: "Download paired scores" }).click();
  assert.deepEqual(JSON.parse(await readFile(await (await delayedDownload).path())), {
    ...pairedScores,
    followups: { day7: { score: 3, elapsedDays: 7 }, day30: { score: 2, elapsedDays: 30 } },
  });
  await pilot.getByText("Clear saved pilot scores", { exact: true }).click();
  await pilot.getByRole("button", { name: "Clear both paths’ pilot scores" }).click();
  await pilot.getByText("Pilot scores cleared.", { exact: true }).waitFor();
  assert.equal(await pilotPost.isDisabled(), true);
  await pilotContext.close();

  const studyContext = await browser.newContext();
  try {
    const studyPage = await studyContext.newPage();
    const requests = [];
    studyPage.on("request", request => requests.push({ method: request.method(), url: request.url() }));
    const privacy = new URL("privacy/", home).href;
    await studyPage.goto(lesson);
    assert.equal(await studyPage.evaluate(() => localStorage.getItem("vector-school.academy.study-counts")), null);
    await studyPage.goto(privacy);
    const otherPrivacy = await studyContext.newPage();
    await otherPrivacy.goto(privacy);
    const turnOn = otherPrivacy.getByRole("button", { name: "Turn on study counts" });
    await turnOn.click({ trial: true });
    await studyPage.getByRole("button", { name: "Turn on study counts" }).click();
    await otherPrivacy.getByRole("button", { name: "Turn off and clear study counts" }).waitFor();
    await studyPage.getByText("Study counts are on", { exact: false }).waitFor();
    await studyPage.goto(lesson);
    const prediction = studyPage.getByLabel("What do you expect a much larger learning rate to do", { exact: false });
    const privatePrediction = "Private study prediction for this browser";
    await prediction.fill(privatePrediction);
    await studyPage.getByRole("button", { name: "Save prediction" }).click();
    await studyPage.getByText("Saved in this browser.", { exact: true }).waitFor();
    await studyPage.getByRole("button", { name: "Step optimizer" }).click();
    await studyPage.getByText("Step 1 · x 1 · y 0 · loss 1", { exact: true }).waitFor();

    const recall = studyPage.locator("#retrieval");
    await recall.getByRole("radio").nth(1).check();
    await recall.getByRole("button", { name: "Check my answer" }).click();
    await recall.getByRole("button", { name: "Try a similar question" }).waitFor();
    await studyPage.goto(new URL("?apply=gradient-transfer-3#application", lesson).href);
    const application = studyPage.locator("#application");
    await application.getByText("Show a hint", { exact: true }).click();
    const privateNumber = "1.982471";
    await application.getByRole("textbox", { name: "Your answer" }).fill(privateNumber);
    await application.getByRole("button", { name: "Check my answer" }).click();
    await application.getByText(/^Correct\./).waitFor();
    await recall.getByRole("radio").first().check();
    await recall.getByRole("button", { name: "Check my answer" }).click();
    await studyPage.getByText("Lesson mastery earned.", { exact: false }).waitFor();

    await studyPage.goto(new URL("search/", home).href);
    const search = studyPage.getByRole("searchbox");
    await studyPage.locator("astro-island:not([ssr])").filter({ has: search }).waitFor();
    const privateSearch = "zzprivatestudytermx";
    await search.fill(privateSearch);
    await studyPage.getByRole("button", { name: "Search", exact: true }).click();
    await studyPage.getByText("No matching lessons", { exact: false }).waitFor();

    await studyPage.goto(privacy);
    const summaryDownload = studyPage.waitForEvent("download");
    await studyPage.getByRole("button", { name: "Download study count summary" }).click();
    const raw = await readFile(await (await summaryDownload).path(), "utf8");
    const { totals, daysRecorded, version } = JSON.parse(raw);
    assert.equal(version, 2);
    assert.ok(totals.some(({ event }) => event.name === "lesson_health" && !event.scriptError));
    const quiz = totals.map(row => row.event).filter(event => event.name === "quiz_attempted");
    assert.ok(quiz.some(event => event.first && !event.correct && event.distractor === 2));
    assert.ok(quiz.some(event => !event.first && event.correct && event.itemId === "gradient-recall-1"));
    assert.ok(quiz.some(event => event.hinted && event.distractor === 0 && event.itemId === "gradient-transfer-3"));
    assert.ok(totals.some(row => row.event.name === "mastery_earned" && row.event.quizId === "gradient-descent"));
    assert.ok(!raw.includes(privateNumber) && !raw.includes("These steps increased the loss."));
    assert.ok(daysRecorded >= 1);
    for (const event of [
      { name: "lesson_started", lessonId: "gradient-descent", pathId: "machine-learning-engineer" },
      { name: "section_completed", lessonId: "gradient-descent", section: "practice" },
      { name: "interactive_interaction", labId: "gradient-descent", control: "step" },
      { name: "search_performed", resultCount: 0 },
    ]) assert.ok(totals.some(row => JSON.stringify(row.event) === JSON.stringify(event) && row.count === (event.name === "lesson_started" ? 2 : 1)), event.name);
    assert.ok(!raw.includes(privatePrediction) && !raw.includes(privateSearch));
    assert.ok(requests.every(request => ["GET", "HEAD"].includes(request.method) &&
      new URL(request.url).origin === new URL(home).origin && !request.url.includes(privateSearch)));
    await studyPage.getByRole("button", { name: "Turn off and clear study counts" }).click();
    await studyPage.getByText("Study counts are off", { exact: false }).waitFor();
    await turnOn.waitFor();
    assert.equal(await otherPrivacy.getByRole("button", { name: "Download study count summary" }).count(), 0);
    await otherPrivacy.close();
    await studyPage.goto(lesson);
    await prediction.waitFor();
    await studyPage.waitForFunction(value => document.querySelector("#prediction")?.value === value, privatePrediction);
    assert.equal(await studyPage.evaluate(() => localStorage.getItem("vector-school.academy.study-counts")), null);
  } finally {
    await studyContext.close();
  }
  console.log("Optional study counts passed local export, opt-out, and progress isolation checks.");
  console.log("Pilot pre/post sequence, local persistence, score export, and deletion passed.");

  const desktop = await browser.newContext({ viewport: { width: 1300, height: 850 }, colorScheme: "light" });
  desktop.setDefaultTimeout(10000);
  const reader = await desktop.newPage();
  await reader.goto(lesson);
  await reader.getByRole("button", { name: "Focus mode" }).click();
  assert.equal(await reader.getByRole("button", { name: "Focus mode" }).getAttribute("aria-pressed"), "true");
  assert.equal(await reader.locator("#lesson-outline").isVisible(), false);
  await reader.getByRole("button", { name: "Focus mode" }).click();
  assert.equal(await reader.locator("#lesson-outline").isVisible(), true);

  await reader.getByText("Reading preferences", { exact: true }).click();
  await reader.getByLabel("Color theme", { exact: true }).selectOption("dark");
  await reader.getByLabel("Increase text spacing", { exact: true }).check();
  await reader.getByLabel("Lesson reading font", { exact: true }).selectOption("serif");
  await reader.getByLabel("Text size", { exact: true }).selectOption("200");
  assert.equal(await reader.locator("html").getAttribute("data-theme"), "dark");
  await reader.reload();
  assert.equal(await reader.locator("html").getAttribute("data-theme"), "dark");
  assert.equal(await reader.locator("html").getAttribute("data-spacing"), "loose");
  assert.equal(await reader.locator("html").getAttribute("data-reading-face"), "serif");
  assert.equal(await reader.locator("html").getAttribute("data-reading-size"), "200");
  assert.match(await reader.locator(".lesson-layout article").evaluate(element => getComputedStyle(element).fontFamily), /Georgia/);
  assert.equal(await reader.locator("html").evaluate(element => getComputedStyle(element).fontSize), "34px");
  await reader.setViewportSize({ width: 640, height: 850 });
  assert.ok(await reader.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "lesson remains usable at double text size");
  await reader.locator("fieldset.lab-frame-content:enabled").getByRole("button", { name: "Step optimizer" }).press("Enter");
  await reader.getByText("Step 1 · x 1 · y 0 · loss 1", { exact: true }).waitFor();
  await reader.evaluate(axe.source);
  const darkContrast = await reader.evaluate(() => window.axe.run({ runOnly: ["color-contrast"] }));
  assert.deepEqual(darkContrast.violations.map(({ id }) => id), [], "dark theme contrast");
  await reader.getByText("Reading preferences", { exact: true }).click();
  await reader.getByLabel("Color theme", { exact: true }).selectOption("contrast");
  await reader.getByLabel("Text size", { exact: true }).selectOption("100");
  await reader.getByLabel("Lesson reading font", { exact: true }).selectOption("sans");
  await reader.setViewportSize({ width: 320, height: 800 });
  assert.equal(await reader.locator("html").getAttribute("data-theme"), "contrast");
  for (const route of [
    "", "paths/ai-foundations/", "paths/machine-learning-engineer/", "modules/ai-use-case-audit/", "modules/ml-evaluation/",
    "lessons/gradient-descent/", "labs/", "projects/ai-use-case-audit/", "projects/ml-service/", "progress/", "pilot/",
    "sources/", "changelog/", "glossary/", "search/", "practice/", "review/", "privacy/",
    "paths/data-science/", "paths/deep-learning/", "projects/analytics-study/", "projects/deep-model-evaluation/",
    "lessons/audit-arrivals/", "lessons/trace-image-axes/", "lessons/check-calibration/",
    "tensor-explorer/", "backpropagation/", "pca-playground/", "bias-variance/", "bayesian-updating/", "clustering/",
    "base-rate-practice/", "regularization-practice/", "decision-boundary-practice/",
  ]) {
    await reader.goto(new URL(route, home).href);
    if (route === "progress/") {
      const file = reader.getByLabel("Import a Vector School backup");
      await file.waitFor();
      const bounds = await file.boundingBox();
      assert.ok(bounds.x >= 0 && bounds.x + bounds.width <= 320, "the native file picker stays inside the mobile page");
      await reader.getByRole("button", { name: "Reset progress…" }).click();
    }
    if (route === "projects/ai-use-case-audit/") {
      const submission = reader.getByRole("link", { name: "Open the GitHub submission form" });
      const bounds = await submission.boundingBox();
      assert.ok(bounds && bounds.width >= 44 && bounds.height >= 44, "the project submission link has a 44 × 44 px touch target");
    }
    assert.ok(await reader.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${route || "home"} fits at 320 px`);
    await assertAccessible(reader, route === "progress/" ? "progress reset dialog" : route || "home");
  }
  await reader.setViewportSize({ width: 1300, height: 850 });
  await reader.goto(home);
  await reader.keyboard.press("Tab");
  assert.equal(await reader.locator(".skip-link").evaluate(element =>
    document.activeElement === element && element.matches(":focus-visible")), true);
  await reader.keyboard.press("Enter");
  assert.equal(await reader.locator("main").evaluate(element => document.activeElement === element), true);
  await reader.getByText("Reading preferences", { exact: true }).click();
  await reader.getByLabel("Color theme", { exact: true }).selectOption("system");
  await reader.emulateMedia({ colorScheme: "dark" });
  assert.equal(await reader.locator("html").evaluate(element => getComputedStyle(element).colorScheme), "dark");
  await desktop.grantPermissions(["clipboard-read", "clipboard-write"]);
  await reader.goto(new URL("readiness/", home).href);
  const readinessCode = await reader.locator(".lesson pre code").first().textContent();
  await reader.getByRole("button", { name: "Copy code", exact: true }).first().press("Enter");
  await reader.getByText("Copied.", { exact: true }).waitFor();
  assert.equal(await reader.evaluate(() => navigator.clipboard.readText()), readinessCode);
  await reader.evaluate(() => Object.defineProperty(navigator, "clipboard", { value: undefined }));
  await reader.getByRole("button", { name: "Copy code", exact: true }).first().press("Enter");
  await reader.getByText("Code selected. Use your device’s copy command.", { exact: true }).waitFor();
  assert.equal(await reader.evaluate(() => window.getSelection().toString()), readinessCode);
  await reader.reload();
  assert.equal(await reader.locator("html").evaluate(element => getComputedStyle(element).colorScheme), "dark");
  await desktop.close();

  const context = await browser.newContext({ viewport: { width: 320, height: 800 }, reducedMotion: "reduce" });
  context.setDefaultTimeout(10000);
  const page = await context.newPage();
  const requests = [];
  const browserErrors = [];
  const policyViolations = [];
  page.on("request", request => requests.push(request.url()));
  page.on("pageerror", error => browserErrors.push(error.message));
  await page.exposeFunction("recordPreviewPolicyViolation", violation => policyViolations.push(violation));
  await page.addInitScript(() => document.addEventListener("securitypolicyviolation", event => {
    void window.recordPreviewPolicyViolation({ directive: event.effectiveDirective, resource: event.blockedURI });
  }));
  await page.goto(home);
  const policy = await page.locator('head meta[http-equiv="content-security-policy" i]').getAttribute("content");
  assert.match(policy, /script-src 'self' 'wasm-unsafe-eval'[^;]*'sha256-/);
  assert.doesNotMatch(policy, /'unsafe-eval'|script-src [^;]*'unsafe-inline'/);
  assert.match(policy, /object-src 'none'/);
  assert.match(policy, /child-src 'none'/);
  assert.match(policy, /worker-src 'self'/);
  assert.doesNotMatch(policy, /frame-src[^;]*giscus/);
  await page.keyboard.press("Control+k");
  const searchInput = page.getByRole("searchbox", { name: "Search the academy" });
  await page.locator("astro-island:not([ssr])").filter({ has: searchInput }).waitFor();
  await searchInput.fill("objective");
  await searchInput.press("Enter");
  const lessonResult = page.locator(".search-results").getByRole("link", { name: "Diagnose gradient descent" });
  assert.equal(await lessonResult.getAttribute("href"), `${base}lessons/gradient-descent/`);
  assert.ok(requests.every(url => !url.includes("objective")), "search terms stay in the browser");
  await searchInput.fill("zxqnonexistentconcept");
  await page.getByRole("search").getByRole("button", { name: "Search", exact: true }).click();
  try {
    await page.getByText("No matching lessons, glossary entries, or projects.", { exact: false }).waitFor();
  } catch (error) {
    console.error("Search status:", await page.getByRole("status").textContent());
    throw error;
  }

  await page.goto(home);
  assert.equal(await page.getByRole("link", { name: "Start AI Foundations", exact: true }).getAttribute("href"), `${base}lessons/what-counts-as-ai/`);
  await page.getByRole("link", { name: "Try Gradient Descent", exact: true }).click();
  await page.getByRole("heading", { name: "Diagnose gradient descent" }).waitFor();
  const correction = new URL(await page.getByRole("link", { name: "Report a lesson correction" }).getAttribute("href"));
  if (release) {
    assert.equal(correction.searchParams.get("template"), "academy-content.yml");
    assert.equal(correction.searchParams.get("page"), "gradient-descent");
    assert.match(correction.searchParams.get("version"), /^\d+\.\d+\.\d+$/);
    assert.equal(correction.searchParams.has("body"), false);
  } else {
    assert.match(correction.searchParams.get("body"), /Diagnose gradient descent \(gradient-descent\)\nVersion \d+\.\d+\.\d+/);
  }
  const reflow = await page.evaluate(() => ({
    page: document.documentElement.scrollWidth,
    viewport: innerWidth,
    overflow: [...document.querySelectorAll("body *")].flatMap(element => {
      const { right } = element.getBoundingClientRect();
      return right > innerWidth + 1 ? [{ tag: element.tagName, class: element.getAttribute("class"), right }] : [];
    }).slice(0, 12),
  }));
  assert.ok(reflow.page <= reflow.viewport, `lesson fits at 320px: ${JSON.stringify(reflow)}`);
  for (const name of ["Outline", "Notes", "Next"]) {
    const control = page.getByRole("navigation", { name: "Quick lesson navigation" }).getByRole("link", { name, exact: true });
    const bounds = await control.boundingBox();
    assert.ok(bounds.width >= 44 && bounds.height >= 44, `${name} has a 44 px touch target`);
  }

  const prediction = page.getByLabel("What do you expect a much larger learning rate to do", { exact: false });
  await prediction.fill("Cross the valley and increase the loss.");
  await page.getByRole("button", { name: "Save prediction" }).click();
  await page.getByText("Saved in this browser.", { exact: true }).waitFor();
  assert.ok(requests.every(url => !url.includes("LabScenes")), "3D bundle stays lazy");

  const step = page.getByRole("button", { name: "Step optimizer" });
  await step.focus();
  await step.press("Enter");
  await page.getByText("Step 1 · x 1 · y 0 · loss 1", { exact: true }).waitFor();
  const fullscreen = page.getByRole("button", { name: "Open lab full screen" });
  await fullscreen.press("Enter");
  await page.waitForFunction(() => document.fullscreenElement?.classList.contains("lab"));
  await page.getByText("Step 1 · x 1 · y 0 · loss 1", { exact: true }).waitFor();
  await page.getByRole("button", { name: "Exit full screen", exact: true }).click();
  await page.waitForFunction(() => !document.fullscreenElement && document.activeElement?.textContent === "Open lab full screen");
  await page.getByText("Step 1 · x 1 · y 0 · loss 1", { exact: true }).waitFor();
  const rate = page.getByLabel("Learning rate", { exact: true });
  await rate.focus();
  await rate.press("End");
  assert.equal(await rate.inputValue(), "1.25");
  assert.match(await page.locator("[data-previous-run]").innerText(), /Rate 0.25 .*4 → 1/);
  await step.focus();
  await step.press("Enter");
  await page.getByText("Step 1 · x -3 · y 0 · loss 9", { exact: true }).waitFor();

  await page.getByRole("button", { name: "Open the 3D view" }).click();
  await page.locator(".lab-scene:not(.lab-scene-loading) canvas").waitFor();
  await page.getByRole("slider", { name: "Camera angle" }).press("ArrowRight");
  await page.getByText("Step 1 · x -3 · y 0 · loss 9", { exact: true }).waitFor();
  await page.getByRole("button", { name: "Use the 2D map" }).click();

  await rate.selectOption("0.25");
  await page.getByText("Landscape, starting position, and momentum", { exact: true }).click();
  await page.getByLabel("Momentum", { exact: true }).selectOption("0.5");
  await step.press("Enter");
  await step.press("Enter");
  await page.getByText("Step 2 · x 0 · y 0 · loss 0", { exact: true }).waitFor();

  console.log("Mobile reflow and equivalent 2D/3D optimizer runs passed.");
  const recall = page.locator("#retrieval");
  await recall.getByLabel("These steps increased the loss.").check();
  await recall.getByRole("button", { name: "Check my answer" }).click();
  await recall.getByText("Both changes are decreases.", { exact: false }).waitFor();
  const retryRecall = recall.getByRole("button", { name: "Try a similar question" });
  await page.waitForFunction(() => document.activeElement?.textContent === "Try a similar question");
  await retryRecall.press("Enter");
  await page.waitForFunction(() => document.activeElement?.tagName === "LEGEND");
  await recall.getByRole("radio", { name: "1.5", exact: true }).check();
  await recall.getByRole("button", { name: "Check my answer" }).click();
  await page.getByText("Pass both checks to earn lesson mastery.", { exact: false }).waitFor();

  const application = page.locator("#application");
  await application.getByLabel("Start from the same parameters", { exact: false }).check();
  await application.getByRole("button", { name: "Check my answer" }).click();
  await page.getByText("Lesson mastery earned.", { exact: false }).waitFor();
  await page.getByText("First review due", { exact: false }).waitFor();
  const outlineTrigger = page.getByRole("link", { name: "Outline", exact: true });
  assert.equal(await page.locator("#lesson-outline").isVisible(), false);
  await outlineTrigger.press("Enter");
  const outline = page.getByRole("dialog", { name: "Path outline" });
  await outline.getByText("Mastered", { exact: true }).waitFor();
  await page.keyboard.press("Escape");
  await outline.waitFor({ state: "hidden" });
  await page.waitForFunction(() => document.activeElement?.textContent === "Outline");
  assert.equal(await page.locator("#review").getByRole("button", { name: "Check my answer" }).count(), 0);

  const reflection = page.getByLabel("Why did the large-rate run behave differently?", { exact: false });
  await reflection.fill("The larger update crosses the valley and moves farther away.");
  await page.getByRole("button", { name: "Save reflection" }).click();
  await page.getByText("Saved in this browser.", { exact: true }).waitFor();
  await page.reload();
  await page.getByText("Lesson mastery earned.", { exact: false }).waitFor();
  assert.equal(await prediction.inputValue(), "Cross the valley and increase the loss.");
  assert.equal(await reflection.inputValue(), "The larger update crosses the valley and moves farther away.");
  await assertAccessible(page, "the completed mobile lesson");

  const notesTrigger = page.getByRole("link", { name: "Notes", exact: true });
  await notesTrigger.click();
  const notesSheet = page.getByRole("dialog", { name: "Your lesson" });
  await notesSheet.waitFor();
  await notesSheet.getByRole("link", { name: "Review due", exact: false }).waitFor();
  const notesViolations = await notesSheet.evaluate(async element => (await window.axe.run(element, {
    runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"] },
  })).violations.map(({ id, impact }) => ({ id, impact })));
  assert.deepEqual(notesViolations, [], "automated accessibility for the open mobile notes sheet");
  const notes = page.getByLabel("Notes for this lesson");
  await notes.fill("Compare the two runs at the same start and momentum.");
  await page.getByRole("button", { name: "Save notes" }).click();
  await page.getByText("Notes saved in this browser.", { exact: true }).waitFor();
  await notesSheet.getByRole("button", { name: "Close", exact: true }).click();
  await notesSheet.waitFor({ state: "hidden" });
  await page.waitForFunction(() => document.activeElement?.textContent === "Notes");
  await page.evaluate(() => { window.location.hash = "lesson-notes"; });
  await notesSheet.waitFor();
  const bookmarked = await context.newPage();
  await bookmarked.goto(new URL("#lesson-notes", lesson).href);
  const bookmarkedNotes = bookmarked.getByRole("dialog", { name: "Your lesson" });
  await bookmarkedNotes.waitFor();
  await bookmarkedNotes.scrollIntoViewIfNeeded();
  await bookmarked.waitForFunction(() => document.querySelector("#private-lesson-notes")?.value === "Compare the two runs at the same start and momentum.");
  await bookmarked.close();
  await page.goto(home);
  assert.equal(await page.getByRole("link", { name: "Resume your lesson" }).getAttribute("href"), `${base}lessons/gradient-descent/#reflection`);
  await page.getByRole("link", { name: "My progress", exact: true }).click();
  await page.getByRole("heading", { name: "Suggested next step", exact: true }).waitFor();
  await page.getByLabel("Lessons to master per week").selectOption("2");
  await page.getByText("1 of 2 lessons mastered this week.", { exact: true }).waitFor();
  const nextStep = page.getByRole("heading", { name: "Suggested next step" }).locator("..");
  await page.getByLabel("Show my mastery badges").check();
  await page.getByText("First lesson mastered", { exact: true }).waitFor();
  const originalSuggestion = await nextStep.locator("a.button").textContent();
  await nextStep.getByRole("button", { name: "Skip for today" }).click();
  assert.notEqual(await nextStep.locator("a.button").textContent(), originalSuggestion);
  await page.reload();
  await page.getByText("1 of 2 lessons mastered this week.", { exact: true }).waitFor();
  assert.equal(await page.getByLabel("Show my mastery badges").isChecked(), true);
  await nextStep.getByRole("button", { name: "Restore skipped suggestions" }).click();
  assert.equal(await nextStep.locator("a.button").textContent(), originalSuggestion);
  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "Export progress" }).click();
  const download = await downloadPromise;
  const backup = await readFile(await download.path());
  assert.equal(JSON.parse(backup).lessons["gradient-descent"].attempts.length, 3);
  assert.equal(JSON.parse(backup).lessons["gradient-descent"].notes, "Compare the two runs at the same start and momentum.");
  await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller));
  await context.setOffline(true);
  await page.goto(new URL("labs/", home).href);
  await page.getByRole("heading", { name: "Interactive labs", exact: true }).waitFor();
  await page.getByRole("link", { name: "Gradient Descent Landscape" }).click();
  await page.getByRole("heading", { name: "Diagnose gradient descent" }).waitFor();
  await page.getByLabel("These steps reduced the loss.").check();
  await page.locator("#retrieval").getByRole("button", { name: "Check my answer" }).click();
  await page.getByText("Each measured loss is lower.", { exact: false }).waitFor();
  await context.setOffline(false);
  assert.deepEqual(browserErrors, []);
  assert.deepEqual(policyViolations, [], "learning, search and offline study satisfy the academy content policy");
  await context.close();
  console.log("Recall, application, accessibility, and backup export passed.");

  const clean = await browser.newContext();
  clean.setDefaultTimeout(10000);
  await clean.addInitScript(() => {
    const getContext = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, ...options) {
      if (type.startsWith("webgl")) return null;
      return getContext.call(this, type, ...options);
    };
  });
  const original = await readFile(fixture);
  await clean.addInitScript(raw => localStorage.setItem("vector-school.progress.v1", raw), original.toString("utf8"));
  const restored = await clean.newPage();
  await restored.goto(new URL("progress/", home).href);
  const importInput = restored.getByLabel("Import a Vector School backup").and(restored.locator("input:enabled"));
  await restored.getByText("From this browser · 2 lessons · 1 project").waitFor();
  await importInput.setInputFiles({ name: "academy-progress.json", mimeType: "application/json", buffer: backup });
  await restored.getByText("Backup imported.", { exact: false }).waitFor();
  const importedOriginal = JSON.parse(original);
  importedOriginal.projects.ml.notes = "Keep this second draft from the exported file.";
  await importInput.setInputFiles({
    name: "original-school.json",
    mimeType: "application/json",
    buffer: Buffer.from(JSON.stringify(importedOriginal)),
  });
  await restored.getByText("Original school backup archived.", { exact: false }).waitFor();
  const archivedDownload = restored.waitForEvent("download");
  await restored.getByRole("listitem").filter({ hasText: "Imported · 2 lessons · 1 project" })
    .getByRole("button", { name: "Download original backup" }).click();
  assert.deepEqual(JSON.parse(await readFile(await (await archivedDownload).path())), importedOriginal);
  assert.equal(await restored.evaluate(() => localStorage.getItem("vector-school.progress.v1")), original.toString("utf8"));

  await restored.getByRole("button", { name: "Remove archived copies…" }).click();
  await restored.getByRole("button", { name: "Clear archived copies" }).click();
  await restored.getByText("Archived backup copies cleared from the academy.", { exact: true }).waitFor();
  await restored.reload();
  assert.equal(await restored.getByRole("button", { name: "Download original backup" }).count(), 0);
  assert.equal(await restored.evaluate(() => localStorage.getItem("vector-school.progress.v1")), original.toString("utf8"));

  await restored.getByRole("link", { name: "Diagnose gradient descent" }).click();
  await restored.getByText("Lesson mastery earned.", { exact: false }).waitFor();
  await restored.getByRole("button", { name: "Open the 3D view" }).click();
  await restored.getByText("The 3D view could not load.", { exact: false }).waitFor();
  await restored.getByRole("img", { name: "Convex bowl loss map.", exact: false }).waitFor();
  const fallbackStep = restored.getByRole("button", { name: "Step optimizer" });
  await fallbackStep.focus();
  await fallbackStep.press("Enter");
  await restored.getByText("Step 1 · x 1 · y 0 · loss 1", { exact: true }).waitFor();
  const reviewDay = new Date();
  reviewDay.setDate(reviewDay.getDate() + 2);
  await restored.clock.setFixedTime(reviewDay);
  await restored.goto(new URL("progress/", home).href);
  await restored.getByRole("link", { name: "Review Diagnose gradient descent" }).click();
  const review = restored.locator("#review");
  await review.getByLabel("The large updates can overshoot useful positions.").check();
  await review.getByRole("button", { name: "Check my answer" }).click();
  await review.getByText("Next review due", { exact: false }).waitFor();
  await restored.goto(new URL("progress/", home).href);
  assert.equal(await restored.getByRole("heading", { name: "Reviews due", exact: true }).count(), 0);

  for (const [id, table] of [
    ["forward-pass", "Forward pass readout"],
    ["convolution", "Filter calculation at the selected output"],
    ["embedding-space", "Distances from Bus delay"],
    ["attention-context", "Query vector"],
  ]) {
    await restored.goto(new URL(`lessons/${id}/#practice`, home).href);
    await restored.getByRole("button", { name: "Open the 3D view" }).click();
    await restored.getByText("The 3D view could not load.", { exact: false }).waitFor();
    await restored.getByRole("table", { name: table, exact: false }).waitFor();
    await restored.locator("#application").getByRole("button", { name: "Check my answer" }).waitFor();
  }
  await clean.close();

  const failedSceneContext = await browser.newContext({ serviceWorkers: "block" });
  failedSceneContext.setDefaultTimeout(10000);
  try {
    const failedScene = await failedSceneContext.newPage();
    let failDownload;
    const waitBeforeFailing = new Promise(resolve => { failDownload = resolve; });
    await failedScene.route("**/_astro/LabScenes.*.js", async request => {
      await waitBeforeFailing;
      await request.abort();
    });
    try {
      await failedScene.goto(lesson);
      await failedScene.getByRole("button", { name: "Step optimizer" }).click();
      await failedScene.getByRole("button", { name: "Open the 3D view" }).click();
      const loading = failedScene.locator(".lab-scene-loading");
      await loading.getByText("Compare how rate and momentum change the optimizer’s path and loss.").waitFor();
      await loading.getByRole("img", { name: "Convex bowl loss map.", exact: false }).waitFor();
      await failedScene.getByText("Step 1 · x 1 · y 0 · loss 1", { exact: true }).waitFor();
      failDownload();
      await failedScene.getByText("The 3D view could not load.", { exact: false }).waitFor();
      await failedScene.getByRole("button", { name: "Step optimizer" }).click();
      await failedScene.getByText("Step 2 · x 0.5 · y 0 · loss 0.25", { exact: true }).waitFor();
    } finally {
      failDownload();
    }
  } finally {
    await failedSceneContext.close();
  }

  const labContext = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, reducedMotion: "reduce" });
  labContext.setDefaultTimeout(10000);
  const labPage = await labContext.newPage();
  for (const [id, table, reset, changeControl, answer] of [
    ["gradient-descent", "Optimizer readings", "Reset run", async () => {
      await labPage.getByRole("button", { name: "Step optimizer" }).press("Enter");
    }, "Start from the same parameters with a smaller rate and compare losses."],
    ["forward-pass", "Forward pass readout", "Reset network", async () => {
      await labPage.getByLabel("Hidden activation", { exact: true }).selectOption("linear");
    }, "The score rises from 4 to 8."],
    ["convolution", "Filter calculation at the selected output", "Reset filter", async () => {
      await labPage.getByLabel("Filter", { exact: true }).selectOption("rows");
    }, "−2"],
    ["embedding-space", "Distances from", "Reset embedding", async () => {
      await labPage.getByLabel("Selected item", { exact: true }).selectOption("park-trail");
    }, "B, because its only difference is 1 and A’s only difference is 2."],
    ["attention-context", "Query vector", "Reset attention", async () => {
      await labPage.getByLabel("Query context", { exact: true }).selectOption("water");
    }, "3"],
  ]) {
    const location = new URL(`lessons/${id}/#practice`, home).href;
    await labPage.goto(location);
    const readings = labPage.getByRole("table", { name: table, exact: false });
    await labPage.locator("astro-island:not([ssr])").filter({ has: readings }).waitFor();
    const initial = await readings.innerText();
    await changeControl();
    const experiment = await readings.innerText();
    assert.notEqual(experiment, initial, `${id} responds to the input change`);
    await labPage.getByRole("link", { name: "Go to the application check" }).press("Enter");
    assert.equal(new URL(labPage.url()).hash, "#application");
    const transfer = labPage.locator("#application");
    await transfer.getByLabel(answer, { exact: true }).check();
    await transfer.getByRole("button", { name: "Check my answer" }).click();
    const feedback = await transfer.getByRole("status").innerText();
    assert.match(feedback, /^Correct\./);

    await labPage.goto(location);
    await labPage.reload();
    await labPage.getByRole("button", { name: "Open the 3D view" }).and(labPage.locator("button:enabled")).press("Enter");
    const canvas = labPage.locator(".lab-scene:not(.lab-scene-loading) canvas");
    await canvas.waitFor();
    await changeControl();
    assert.equal(await readings.innerText(), experiment, `${id} preserves readings in both views`);
    if (id === "attention-context") {
      const labels = labPage.locator(".lab-scene .lab-token-label");
      await labPage.waitForFunction(() => document.querySelectorAll(".lab-scene .lab-token-label").length === 4);
      assert.deepEqual(await labels.allTextContents(), ["river", "money", "bank", "loan"]);
      const riverLabel = await labels.first().boundingBox();
      assert.ok(riverLabel, "the river label is visible in the scene");
      await labPage.getByLabel(/^Camera angle\b/).press("Home");
      await labPage.waitForFunction(previousX => {
        const label = document.querySelector(".lab-scene .lab-token-label");
        return label && Math.abs(label.getBoundingClientRect().x - previousX) > 5;
      }, riverLabel.x);
    }
    if (id === "gradient-descent") {
      await assertAccessible(labPage, "the open 3D lab and equivalent readings");
      for (const target of [
        labPage.getByRole("slider", { name: "Camera angle" }),
        labPage.getByRole("slider", { name: "Camera distance" }),
        labPage.getByRole("link", { name: "Go to the application check" }),
      ]) {
        const bounds = await target.boundingBox();
        assert.ok(bounds && bounds.width >= 44 && bounds.height >= 44, "lab camera and application controls have a 44 × 44 px touch target");
      }
      const quality = labPage.getByLabel("3D quality");
      await quality.selectOption("high");
      await labPage.waitForFunction(() => {
        const canvas = document.querySelector(".lab-scene:not(.lab-scene-loading) canvas");
        return canvas && Math.abs(canvas.width / canvas.clientWidth - 1.5) < 0.05;
      });
      await quality.selectOption("low");
      await labPage.waitForFunction(() => {
        const canvas = document.querySelector(".lab-scene:not(.lab-scene-loading) canvas");
        return canvas && Math.abs(canvas.width / canvas.clientWidth - 1) < 0.05;
      });
      const previousWidth = await canvas.evaluate(element => element.width);
      await labPage.setViewportSize({ width: 480, height: 844 });
      await labPage.waitForFunction(width => {
        const canvas = document.querySelector(".lab-scene:not(.lab-scene-loading) canvas");
        return canvas && canvas.width !== width && Math.abs(canvas.width / canvas.clientWidth - 1) < 0.05;
      }, previousWidth);
      await labPage.evaluate(() => localStorage.setItem("vector-school.academy.study-consent", "enabled"));
      await quality.focus();
      await canvas.evaluate(element => element.getContext("webgl2").getExtension("WEBGL_lose_context").loseContext());
      await labPage.getByText("The 3D view could not load.", { exact: false }).waitFor();
      await labPage.waitForFunction(() => document.activeElement?.textContent === "Open the 3D view");
      assert.equal(await readings.innerText(), experiment, "WebGL context loss preserves the current run");
      assert.ok(await labPage.evaluate(() => JSON.parse(localStorage.getItem("vector-school.academy.study-counts") ?? "[]")
        .some(row => row.event.name === "fallback_opened" && row.event.reason === "context-lost" && row.event.labId === "gradient-descent")));
      await assertAccessible(labPage, "the 2D fallback and its live announcement");
    }
    await labPage.getByRole("button", { name: reset, exact: true }).press("Enter");
    assert.equal(await readings.innerText(), initial, `${id} restores its default readings`);
    await transfer.getByLabel(answer, { exact: true }).check();
    await transfer.getByRole("button", { name: "Check my answer" }).click();
    assert.equal(await transfer.getByRole("status").innerText(), feedback, `${id} scores the same transfer answer in both views`);
  }
  await labContext.close();
  console.log("All five labs passed reset and view-independent transfer checks. Rendering quality and live context loss passed.");

  const masteryEvidence = [];
  for (const view of ["2D", "3D"]) {
    const fresh = await browser.newContext({ reducedMotion: "reduce" });
    try {
      const learner = await fresh.newPage();
      await learner.clock.setFixedTime(new Date("2026-12-15T12:00:00"));
      await learner.goto(lesson);
      const open3D = learner.getByRole("button", { name: "Open the 3D view" }).and(learner.locator("button:enabled"));
      await open3D.waitFor();
      if (view === "3D") {
        await open3D.press("Enter");
        await learner.locator(".lab-scene:not(.lab-scene-loading) canvas").waitFor();
      }
      await learner.getByRole("button", { name: "Step optimizer" }).press("Enter");
      await learner.getByText("Step 1 · x 1 · y 0 · loss 1", { exact: true }).waitFor();
      await learner.getByText("Recall to do · Application to do.", { exact: false }).waitFor();

      for (const [section, response] of [
        ["retrieval", "These steps reduced the loss."],
        ["application", "Start from the same parameters with a smaller rate and compare losses."],
      ]) {
        const check = learner.locator(`#${section}`);
        await check.getByRole("radio", { name: response, exact: true }).check();
        await check.getByRole("button", { name: "Check my answer" }).press("Enter");
        await check.getByText(/^Correct\./).waitFor();
      }
      await learner.getByText("Lesson mastery earned.", { exact: false }).waitFor();
      await learner.goto(new URL("progress/", home).href);
      const download = learner.waitForEvent("download");
      await learner.getByRole("button", { name: "Export progress" }).click();
      masteryEvidence.push(JSON.parse(await readFile(await (await download).path())).lessons["gradient-descent"]);
    } finally {
      await fresh.close();
    }
  }
  assert.deepEqual(masteryEvidence[0], masteryEvidence[1], "Independent 2D and 3D sessions record equivalent lesson mastery and next review.");

  const objectiveContext = await browser.newContext();
  try {
    const objectivePage = await objectiveContext.newPage();
    await objectivePage.addInitScript(() => localStorage.setItem("vector-school.academy.study-consent", "enabled"));
    const evidence = objectivePage.locator("#lesson-evidence");
    const saddle = evidence.locator("#objective-recognize-a-saddle");
    await objectivePage.goto(lesson);
    // Finish the initial offline install before navigating through several query URLs.
    await objectivePage.waitForFunction(() => Boolean(navigator.serviceWorker.controller), null, { timeout: 45000 });
    await evidence.getByText("What counts as evidence", { exact: true }).click();
    await saddle.getByText("Recall evidence needed · Application evidence needed.", { exact: true }).waitFor();
    await saddle.getByRole("link", { name: "Check recall", exact: true }).click();
    assert.equal(new URL(objectivePage.url()).hash, "#retrieval");
    const recallQuestion = objectivePage.locator("#retrieval");
    await recallQuestion.getByLabel("The point is stationary, and its type is still unknown.", { exact: true }).check();
    await recallQuestion.getByRole("button", { name: "Check my answer" }).click();
    await evidence.getByText("What counts as evidence", { exact: true }).click();
    await saddle.getByText("Recall evidence recorded · Application evidence needed.", { exact: true }).waitFor();
    await saddle.getByRole("link", { name: "Check application", exact: true }).press("Enter");
    assert.equal(new URL(objectivePage.url()).hash, "#application");
    const applicationQuestion = objectivePage.locator("#application");
    await applicationQuestion.getByLabel("The point is a saddle and a small change along y can lower loss.", { exact: true }).check();
    await applicationQuestion.getByRole("button", { name: "Check my answer" }).click();
    await evidence.getByText("What counts as evidence", { exact: true }).click();
    await saddle.getByText("Recall evidence recorded · Application evidence recorded.", { exact: true }).waitFor();
    const divergence = evidence.locator("#objective-diagnose-divergence");
    await divergence.getByText("Recall evidence needed · Application evidence needed.", { exact: true }).waitFor();
    await objectivePage.reload();
    await evidence.getByText("What counts as evidence", { exact: true }).click();
    await saddle.getByText("Recall evidence recorded · Application evidence recorded.", { exact: true }).waitFor();
    const studyEvents = () => objectivePage.evaluate(() => JSON.parse(localStorage.getItem("vector-school.academy.study-counts") ?? "[]")
      .map(row => row.event));
    const before = await studyEvents();
    assert.ok(before.some(event => event.name === "quiz_attempted" && event.itemId === "gradient-transfer-2" && event.correct));
    assert.ok(!before.some(event => event.name === "lab_application_attempted"), "the saddle item is not the designated lab transfer");
    await objectivePage.waitForFunction(() => Boolean(navigator.serviceWorker.controller));
    await objectiveContext.setOffline(true);
    await divergence.getByRole("link", { name: "Check application", exact: true }).click();
    assert.equal(new URL(objectivePage.url()).searchParams.get("apply"), "gradient-transfer-1");
    await applicationQuestion.getByLabel("Start from the same parameters with a smaller rate and compare losses.", { exact: true }).check();
    await applicationQuestion.getByRole("button", { name: "Check my answer" }).click();
    await applicationQuestion.getByText(/^Correct\./).waitFor();
    assert.ok((await studyEvents()).some(event => event.name === "lab_application_attempted" && event.success));
  } finally {
    await objectiveContext.close();
  }

  const numericContext = await browser.newContext();
  const numeric = await numericContext.newPage();
  await numeric.goto(new URL("#application", lesson).href);
  const numericCheck = numeric.locator("#application");
  for (let round = 0; round < 2; round++) {
    await numericCheck.getByRole("radio").first().check();
    await numericCheck.getByRole("button", { name: "Check my answer" }).click();
    await numericCheck.getByRole("button", { name: "Try a similar question" }).press("Enter");
  }
  await numericCheck.getByText("Learning rate and update size", { exact: true }).waitFor();
  const answer = numericCheck.getByRole("textbox", { name: "Your answer" });
  await answer.fill("1.98 units");
  await answer.press("Enter");
  await numericCheck.getByText("Enter a finite number", { exact: false }).waitFor();
  assert.equal(await answer.getAttribute("aria-invalid"), "true");
  await assertAccessible(numeric, "numeric response validation and feedback");
  await answer.fill("1.982");
  await numericCheck.getByLabel("Confidence (optional)").selectOption("2");
  await numericCheck.getByRole("button", { name: "Check my answer" }).click();
  await numericCheck.getByText("The new position is 1.98.", { exact: false }).waitFor();
  await numeric.getByText("Recall to do · Application passed.", { exact: false }).waitFor();
  await numeric.goto(new URL("progress/", home).href);
  const numericBackup = numeric.waitForEvent("download");
  await numeric.getByRole("button", { name: "Export progress", exact: true }).click();
  const numericAttempts = JSON.parse(await readFile(await (await numericBackup).path(), "utf8")).lessons["gradient-descent"].attempts;
  assert.equal(numericAttempts.length, 3, "Invalid input is not counted as an attempt");
  assert.deepEqual(numericAttempts.map(({ itemId, correct, confidence }) => [itemId, correct, confidence]), [
    ["gradient-transfer-1", false, undefined], ["gradient-transfer-2", false, undefined], ["gradient-transfer-3", true, 2],
  ]);
  await numericContext.close();

  const finderContext = await browser.newContext({ viewport: { width: 320, height: 800 } });
  finderContext.setDefaultTimeout(10000);
  const finder = await finderContext.newPage();
  await finder.goto(home);
  await finder.getByRole("link", { name: "Find your learning path" }).click();
  await finder.getByRole("link", { name: "Choose a path directly" }).waitFor();
  for (const [id, value] of Object.entries({
    interest: "models", python: "none", math: "none", hours: "3",
    goal: "curiosity", domain: "education", style: "guided", work: "build",
  })) await finder.locator(`#${id}`).selectOption(value);
  await finder.getByRole("button", { name: "Show my study plan" }).press("Enter");
  await finder.waitForFunction(() => document.activeElement?.id === "finder-results");
  const ranked = finder.locator(".path-finder-results article");
  assert.equal(await ranked.first().getByRole("link", { name: "AI Foundations", exact: true }).getAttribute("href"), `${base}paths/ai-foundations/`);
  await ranked.nth(1).getByRole("link", { name: "Try the Python and statistics warm-up" }).waitFor();
  assert.equal(await finder.locator(".path-finder-results ol > li").count(), 7);
  assert.ok(await finder.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "Path Finder fits at 320 px");
  await finder.getByRole("button", { name: "Edit my answers" }).click();
  await finder.waitForFunction(() => document.activeElement?.id === "interest");
  await finder.locator("#python").selectOption("fluent");
  await finder.locator("#math").selectOption("fluent");
  await finder.locator("#hours").selectOption("10");
  await finder.locator("#work").selectOption("deploy");
  await finder.getByRole("button", { name: "Show my study plan" }).click();
  await ranked.first().getByRole("link", { name: "Machine Learning Engineer", exact: true }).waitFor();
  assert.equal(new URL(finder.url()).search, "");
  await finder.evaluate(axe.source);
  const finderViolations = await finder.evaluate(async () => (await window.axe.run({
    runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"] },
  })).violations.map(({ id, impact }) => ({ id, impact })));
  assert.deepEqual(finderViolations, [], "Path Finder accessibility at 320 px");
  await finderContext.close();

  const reviewContext = await browser.newContext({ viewport: { width: 320, height: 800 } });
  reviewContext.setDefaultTimeout(10000);
  const queuePage = await reviewContext.newPage();
  await queuePage.clock.setFixedTime(new Date(2027, 0, 12, 14));
  await queuePage.goto(new URL("progress/", home).href);
  await queuePage.waitForFunction(() => Boolean(navigator.serviceWorker.controller), undefined, { timeout: 30000 });
  const overdue = Object.fromEntries([
    ["gradient-descent", "2027-01-09"], ["sampling-gaps", "2027-01-10"], ["what-counts-as-ai", "2027-01-11"],
  ].map(([id, reviewDue]) => [id, { attempts: [], prediction: "", reflection: "", lastSection: "", lastAccessed: "", reviewDue }]));
  const queueImport = queuePage.getByLabel("Import a Vector School backup").and(queuePage.locator("input:enabled"));
  await queueImport.setInputFiles({
    name: "review-fixture.json", mimeType: "application/json", buffer: Buffer.from(JSON.stringify({ version: 1, lessons: overdue })),
  });
  await queuePage.getByRole("link", { name: "Start a mixed review session" }).click();
  await queuePage.getByRole("button", { name: "Start review", exact: true }).click();
  await queuePage.getByRole("heading", { name: "Diagnose gradient descent", exact: true }).waitFor();
  await queuePage.getByLabel("The original training data changed during the trial.", { exact: true }).check();
  await queuePage.getByRole("button", { name: "Check my answer" }).click();
  await queuePage.getByText("Next review due 2027-01-13.", { exact: true }).waitFor();
  await queuePage.getByRole("button", { name: "Pause review" }).click();
  await queuePage.getByRole("button", { name: "Resume review" }).waitFor();
  assert.ok(await queuePage.evaluate(() => Boolean(navigator.serviceWorker.controller)));
  await reviewContext.setOffline(true);
  await queuePage.reload();
  const cachedFont = await queuePage.evaluate(async () => {
    const faces = await document.fonts.load('17px "Atkinson Hyperlegible"');
    return faces.some(face => face.status === "loaded");
  });
  assert.ok(cachedFont, "The embedded reading font remains available offline.");
  await queuePage.getByRole("button", { name: "Resume review" }).click();
  await queuePage.getByRole("heading", { name: "Who is missing from the data?", exact: true }).waitFor();
  await queuePage.getByLabel("People who use the library but rarely go to the website.", { exact: true }).check();
  await queuePage.getByRole("button", { name: "Check my answer" }).click();
  await queuePage.getByText("Next review due 2027-01-15.", { exact: true }).waitFor();
  await queuePage.getByRole("button", { name: "Next review" }).click();
  await queuePage.getByRole("heading", { name: "What counts as AI?", exact: true }).waitFor();
  await reviewContext.close();

  const placementContext = await browser.newContext({ viewport: { width: 320, height: 800 } });
  placementContext.setDefaultTimeout(10000);
  const placement = await placementContext.newPage();
  await placement.goto(new URL("paths/ai-foundations/", home).href);
  await placement.getByRole("link", { name: "Take the placement diagnostic" }).click();
  const skip = placement.getByRole("link", { name: "Skip placement and open the path" });
  await skip.click();
  assert.equal(new URL(placement.url()).pathname, `${base}paths/ai-foundations/`);
  await placement.getByRole("link", { name: "Take the placement diagnostic" }).click();
  await placement.getByRole("button", { name: "Start the 20-question diagnostic" }).click();
  await placement.getByText("Difficulty · Intermediate", { exact: true }).waitFor();
  const firstQuestion = await placement.locator(".knowledge-check legend").innerText();
  await placement.getByRole("radio", { name: "It uses a threshold.", exact: true }).check();
  await placement.getByRole("button", { name: "Check my answer" }).click();
  await placement.getByText("Review this idea.", { exact: false }).waitFor();
  await placement.getByRole("button", { name: "Next question" }).press("Enter");
  await placement.getByText("Difficulty · Foundational", { exact: true }).waitFor();
  await placement.waitForFunction(() => document.activeElement?.textContent === "Question 2 of 20");
  for (let step = 2; step <= 20; step++) {
    await placement.getByRole("heading", { name: `Question ${step} of 20`, exact: true }).waitFor();
    await placement.getByRole("radio").first().check();
    await placement.getByRole("button", { name: "Check my answer" }).click();
    await placement.getByRole("button", { name: step === 20 ? "Show my placement" : "Next question" }).click();
  }
  await placement.getByRole("link", { name: "AI literacy and evidence", exact: true }).waitFor();
  await placement.getByRole("link", { name: "Learned and written rules", exact: true }).waitFor();
  assert.ok(await placement.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "Placement fits at 320 px");
  await placement.getByRole("button", { name: "Retake the diagnostic" }).press("Enter");
  await placement.waitForFunction(() => document.activeElement?.textContent === "Question 1 of 20");
  assert.notEqual(await placement.locator(".knowledge-check legend").innerText(), firstQuestion);
  await placement.goto(new URL("placement/machine-learning-engineer/", home).href);
  await placement.getByRole("button", { name: "Start the 20-question diagnostic" }).click();
  await placement.getByRole("radio", { name: "Parse numeric strings and represent unknown as missing using a documented rule.", exact: true }).check();
  await placement.getByRole("button", { name: "Check my answer" }).click();
  await placement.getByRole("button", { name: "Next question" }).click();
  await placement.getByText("Difficulty · Applied", { exact: true }).waitFor();
  await placement.goto(new URL("progress/", home).href);
  await placement.getByText("Your saved lessons will appear here.", { exact: true }).waitFor();
  await placementContext.close();

  const practiceContext = await browser.newContext({ viewport: { width: 320, height: 800 } });
  practiceContext.setDefaultTimeout(10000);
  const practice = await practiceContext.newPage();
  await practice.goto(new URL("paths/", home).href);
  await practice.getByRole("link", { name: "Practise concepts across paths" }).click();
  await practice.getByRole("button", { name: "Start practice", exact: true }).click();
  await practice.getByRole("heading", { name: "Practice item 1 of 5", exact: true }).waitFor();
  await practice.getByRole("link", { name: "What counts as AI?", exact: true }).waitFor();
  await practice.getByRole("radio").first().check();
  await practice.getByRole("button", { name: "Check my answer" }).click();
  await practice.getByRole("button", { name: "Next practice item" }).press("Enter");
  await practice.getByRole("link", { name: "Prepare reproducible data", exact: true }).waitFor();
  await practice.getByText("Apply in a new example", { exact: false }).waitFor();
  await practice.getByRole("button", { name: "End practice set" }).click();
  await practice.getByLabel("Practice format").selectOption("flashcards");
  await practice.getByLabel("Learning path").selectOption("machine-learning-engineer");
  await practice.getByRole("button", { name: "Start practice", exact: true }).click();
  await practice.getByRole("button", { name: "Reveal answer" }).click();
  await practice.getByRole("heading", { name: "Answer", exact: true }).waitFor();
  await practice.getByRole("button", { name: "I recalled it" }).click();
  await practice.getByRole("button", { name: "Next practice item" }).waitFor();
  await practice.getByRole("button", { name: "End practice set" }).click();

  await practice.waitForFunction(() => Boolean(navigator.serviceWorker.controller));
  await practiceContext.setOffline(true);
  await practice.reload();
  await practice.getByLabel("Practice format").selectOption("written");
  await practice.getByLabel("Learning path").selectOption("ai-foundations");
  await practice.getByRole("button", { name: "Start practice", exact: true }).click();
  await practice.getByRole("textbox").fill("Invite participants who are unavailable on weekday mornings and compare both groups.");
  await practice.getByRole("button", { name: "See the worked answer and rubric" }).click();
  await practice.getByRole("heading", { name: "Worked answer" }).waitFor();
  for (const choice of (await practice.getByRole("checkbox").all()).slice(0, 2)) await choice.check();
  await practice.getByRole("button", { name: "Record my self-check" }).click();
  await practice.getByText("2 of 3 rubric criteria met.", { exact: true }).waitFor();
  assert.ok(await practice.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "Practice fits at 320 px");
  await practice.getByRole("button", { name: "Next practice item" }).click();
  await practice.getByRole("heading", { name: "Practice item 2 of 3" }).waitFor();
  await practiceContext.setOffline(false);
  await practice.goto(new URL("progress/", home).href);
  await practice.getByText("Your saved lessons will appear here.", { exact: true }).waitFor();
  await practiceContext.close();

  const progressContext = await browser.newContext();
  const progressPage = await progressContext.newPage();
  const pathPage = new URL("paths/ai-foundations/", home).href;
  const firstLesson = new URL("lessons/what-counts-as-ai/", home).href;
  await progressPage.goto(pathPage);
  const firstStatus = progressPage.locator('[data-progress-lesson="what-counts-as-ai"]');
  await firstStatus.getByText("Not started", { exact: true }).waitFor();
  await progressPage.getByText("About 275 min of published lesson work remains", { exact: false }).waitFor();
  await progressPage.goto(firstLesson);
  const recallCheck = progressPage.locator("#retrieval");
  await recallCheck.getByRole("radio", { name: "Its prediction rule was fitted using examples.", exact: true }).check();
  await recallCheck.getByRole("button", { name: "Check my answer" }).click();
  await progressPage.locator('[data-progress-lesson="what-counts-as-ai"]').getByText("In progress", { exact: true }).waitFor();
  const applicationCheck = progressPage.locator("#application");
  await applicationCheck.getByRole("radio", { name: "A fixed threshold written by hand.", exact: true }).check();
  await applicationCheck.getByRole("button", { name: "Check my answer" }).click();
  await progressPage.locator("#reflection textarea").fill("The answer depends on where the decision rule came from.");
  await progressPage.getByRole("button", { name: "Save reflection" }).click();
  await progressPage.getByText("Lesson completed. To earn mastery, pass application.", { exact: true }).waitFor();
  await progressPage.goto(pathPage);
  await firstStatus.getByText("Completed", { exact: true }).waitFor();
  await firstStatus.getByText("Pass application", { exact: false }).waitFor();
  await progressPage.getByText("About 260 min of published lesson work remains", { exact: false }).waitFor();
  await progressPage.goto(firstLesson);
  await applicationCheck.getByRole("radio", { name: "Machine learning, because a decision rule was fitted from examples.", exact: true }).check();
  await applicationCheck.getByRole("button", { name: "Check my answer" }).click();
  await progressPage.locator('[data-progress-lesson="what-counts-as-ai"]').getByText("Mastered", { exact: true }).waitFor();
  await progressContext.close();

  console.log("Static reading, 320px reflow, 2D and 3D equivalence, WebGL fallback, mastery, review, accessibility, resume, and both backup formats passed.");
} finally {
  await browser?.close();
  await preview.close();
}
