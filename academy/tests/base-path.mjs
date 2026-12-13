import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { chromium } from "playwright";
import { base, school, servePreview } from "./preview-server.mjs";

const preview = await servePreview();
let browser;
try {
  browser = await chromium.launch({ executablePath: process.env.ACADEMY_CHROMIUM_PATH });
  const context = await browser.newContext();
  const page = await context.newPage();
  page.setDefaultTimeout(15000);
  const home = new URL(preview.home);

  if (process.env.ACADEMY_DISCUSSIONS) {
    const widgetRequests = [];
    await page.route("https://giscus.app/**", route => {
      widgetRequests.push(new URL(route.request().url()));
      return route.fulfill({ contentType: "text/html", body: "<title>Discussion</title><h1>Discussion preview</h1>" });
    });
    await page.goto(new URL("community/?draft=private#feedback", home).href);
    const discussions = page.getByRole("region", { name: "GitHub Discussions" });
    const toggle = discussions.getByRole("button", { name: "Load discussion from giscus" });
    await toggle.waitFor();
    assert.equal(await discussions.locator("iframe").count(), 0);
    assert.equal(widgetRequests.length, 0);
    await toggle.press("Enter");
    await page.frameLocator("iframe").getByRole("heading", { name: "Discussion preview" }).waitFor();
    assert.equal(widgetRequests.length, 1);
    assert.equal(widgetRequests[0].searchParams.get("origin"), new URL("community/", home).href);
    await discussions.getByRole("button", { name: "Hide discussion" }).press("Enter");
    assert.equal(await discussions.locator("iframe").count(), 0);
  }

  await page.goto(home.href);
  await page.getByRole("link", { name: "Original school", exact: true }).click();
  assert.equal(new URL(page.url()).pathname, school);
  await page.goto(new URL(`${school}#lesson/descent/experiment`, home).href);
  await page.getByRole("heading", { name: "Exploring gradient descent", exact: true }).waitFor();
  const direct = new URL("lessons/gradient-descent?from=bookmark#lesson-lab", home);
  const redirect = await page.goto(direct.href);
  assert.ok(redirect.request().redirectedFrom(), "the directory URL redirects to its canonical path");
  direct.pathname += "/";
  assert.equal(page.url(), direct.href);

  const missing = await page.goto(new URL("lessons/missing-preview-lesson/", home).href);
  assert.equal(missing.status(), 404);
  await page.getByRole("heading", { name: "Page unavailable", exact: true }).waitFor();
  const review = await page.request.get(new URL("content-review.json", home).href);
  assert.equal(review.status(), 200);
  const packet = await review.json();
  const lessonRows = packet.paths.flatMap(path => path.lessons);
  const reviewLessons = new Map(lessonRows.map(row => [row.id, row]));
  assert.equal(reviewLessons.size, lessonRows.length);
  assert.ok(lessonRows.length >= 168, "all core and specialization lessons are in the review packet");
  const pathSizes = Object.fromEntries(packet.paths.map(path => [path.id, path.lessons.length]));
  for (const [id, minimum] of Object.entries({
    "ai-foundations": 16, "machine-learning-engineer": 26, "data-science": 10, "deep-learning": 10,
    genai: 11, mlops: 11, vision: 11, nlp: 11, product: 11, research: 11,
    agents: 5, robotics: 5, safety: 5, edge: 5, media: 5, domain: 5, architect: 5, dataeng: 5,
  })) assert.ok(pathSizes[id] >= minimum, `${id} includes its expansion lessons`);
  for (const row of lessonRows) {
    assert.ok(Array.isArray(row.prerequisiteNotes));
    assert.deepEqual(row.priorLessons.map(prerequisite => prerequisite.page), row.prerequisites);
    for (const objective of row.objectives) {
      assert.equal(objective.practice, `${row.page}#practice`);
      assert.ok(objective.artifact && objective.recallItem && objective.transferItem && objective.acceptance);
    }
    for (const source of row.sources) {
      assert.equal(source.record, `${base}sources/#source-${source.id}`);
    }
    assert.deepEqual(row.instruction.map(({ label }) => label), [
      "Read the prerequisite questions", "Read the opening problem", "Read the worked example",
      "Try the partly worked example", "Open the reflection prompt", "Check the next step",
    ]);
  }
  const descent = reviewLessons.get("gradient-descent");
  assert.equal(descent.page, `${base}lessons/gradient-descent/`);
  assert.equal(descent.lab, `${descent.page}#lesson-lab`);
  assert.equal(descent.objectives.find(entry => entry.id === "recognize-a-saddle").application,
    `${descent.page}?apply=gradient-transfer-2#application`);
  assert.equal(descent.sources[0].claim, `${descent.page}#cite-deep-learning-numerical-computation`);
  await page.goto(new URL("content-review/", home).href);
  const reviewCard = page.locator("#review-gradient-descent");
  await reviewCard.locator("summary").press("Enter");
  await reviewCard.getByRole("link", { name: "Open the lab" }).waitFor();
  await reviewCard.getByRole("heading", { name: "Prerequisites" }).waitFor();
  assert.equal(await reviewCard.getByRole("link", { name: "Try the partly worked example" }).getAttribute("href"),
    `${descent.page}#finish-an-update-at-a-different-rate`);
  if (descent.status === "preview") await reviewCard.getByText("Independent reviewer pending.", { exact: true }).waitFor();
  const saddleReview = reviewCard.locator("#review-gradient-descent-objective-recognize-a-saddle");
  assert.equal(await saddleReview.getByRole("link", { name: "Open lesson practice" }).getAttribute("href"),
    `${descent.page}#practice`);
  assert.equal(await reviewCard.getByRole("link", { name: "Open application check", exact: true }).last().getAttribute("href"),
    `${descent.page}?apply=gradient-transfer-2#application`);
  const worksheetLink = page.getByRole("link", { name: /Download.*worksheet/i });
  assert.equal(await worksheetLink.getAttribute("href"), `${base}content-review-worksheet.md`);
  const worksheet = await page.request.get(new URL("content-review-worksheet.md", home).href);
  assert.equal(worksheet.status(), 200);
  const worksheetText = await worksheet.text();
  const expectedReviewRevision = /^[\da-f]{40}$/i.test(process.env.GITHUB_SHA ?? "")
    ? process.env.GITHUB_SHA
    : "codex/ai-academy-expansion";
  assert.ok(worksheetText.includes(`https://github.com/hassanraza-ai/vector-school/blob/${expectedReviewRevision}/academy/CONTRIBUTING.md#report-or-review-a-change`));
  let position = 0;
  for (const row of lessonRows) {
    const lesson = `Lesson ID \`${row.id}\` · Version \`${row.version}\``;
    const lessonPosition = worksheetText.indexOf(lesson, position);
    assert.ok(lessonPosition >= position, `worksheet lists ${row.id} and its version in curriculum order`);
    position = lessonPosition + lesson.length;
  }
  assert.ok(worksheetText.includes(descent.lab));
  assert.ok(worksheetText.includes(descent.sources[0].claim));
  assert.ok(worksheetText.includes(descent.objectives[0].application));

  await page.goto(new URL("paths/ai-foundations/", home).href);
  await page.getByText("Start here with no coding or AI background.", { exact: true }).waitFor();
  assert.equal(await page.getByRole("link", { name: "Start this path" }).getAttribute("href"), `${base}lessons/what-counts-as-ai/`);
  await page.getByRole("link", { name: "Prepare for Machine Learning Engineer with Python and statistics" }).click();
  await page.getByRole("heading", { name: "Python and statistics readiness", level: 1 }).waitFor();
  await page.getByText("Run your first Python script", { exact: true }).press("Enter");
  const scriptDownload = page.waitForEvent("download");
  await page.getByRole("link", { name: "Download the readiness script" }).click();
  const script = await scriptDownload;
  assert.equal(script.suggestedFilename(), "readiness.py");
  assert.match(await readFile(await script.path(), "utf8"), /readings = \[18, 20, 80, 22\]/);
  assert.equal(await page.getByRole("link", { name: "Start the first ML lesson" }).getAttribute("href"),
    `${base}lessons/prepare-reproducible-data/`);
  await page.goto(new URL("search/", home).href);
  const search = page.getByRole("searchbox", { name: "Search the academy" });
  await page.locator("astro-island:not([ssr])").filter({ has: search }).waitFor();
  await search.fill("objective");
  await search.press("Enter");
  const lesson = page.locator(".search-results").getByRole("link", { name: "Diagnose gradient descent" });
  assert.equal(await lesson.getAttribute("href"), `${base}lessons/gradient-descent/`);
  await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller));
  assert.equal(await page.evaluate(async () => (await navigator.serviceWorker.ready).scope), home.href);

  await context.setOffline(true);
  for (const path of packet.paths) {
    await page.goto(new URL(`fieldwork/${path.id}/`, home).href);
    const challenge = page.locator("article");
    await challenge.getByText("Check your reasoning", { exact: true }).press("Enter");
    assert.equal(await challenge.locator("details[open]").count(), 1);
    assert.equal(await challenge.getByRole("link", { name: "Download the portfolio kit" }).getAttribute("href"),
      `${base}starters/${path.id}-portfolio.zip`);
  }
  const downloadKit = page.waitForEvent("download");
  await page.getByRole("link", { name: "Download the portfolio kit" }).click();
  const kit = await downloadKit;
  assert.equal((await readFile(await kit.path())).subarray(0, 4).toString("hex"), "504b0304");
  await page.goto(new URL("reminders/", home).href);
  const reminders = page.getByRole("region", { name: "Calendar reminders" });
  const calendarButton = reminders.getByRole("button", { name: "Download calendar file (.ics)", exact: true });
  assert.equal(await calendarButton.isDisabled(), true);
  await reminders.getByRole("checkbox", { name: "Include a daily spaced review reminder" }).check();
  await reminders.getByLabel("Review time", { exact: true }).fill("07:15");
  const calendarDownload = page.waitForEvent("download");
  await calendarButton.press("Enter");
  const calendar = await calendarDownload;
  assert.equal(calendar.suggestedFilename(), "vector-school-reminders.ics");
  const calendarText = await readFile(await calendar.path(), "utf8");
  assert.match(calendarText, /DTSTART:\d{8}T071500\r\nRRULE:FREQ=DAILY/);
  assert.doesNotMatch(calendarText, /FREQ=WEEKLY/);
  await page.goto(new URL("labs/", home).href);
  await page.getByRole("link", { name: "Gradient Descent Landscape", exact: true }).click();
  await page.getByRole("table", { name: "Optimizer readings", exact: false }).waitFor();
  assert.equal(new URL(page.url()).pathname, `${base}lessons/gradient-descent/`);
  await page.goto(new URL("labs/", home).href);
  await page.getByRole("link", { name: "Separate points with a new feature" }).press("Enter");
  const boundary = page.getByRole("form", { name: "Compare feature lifts" });
  const feature = boundary.getByRole("combobox", { name: "Third feature" });
  await boundary.getByText("All four points are on the plane.", { exact: false }).waitFor();
  await feature.selectOption("lifted");
  await boundary.getByText("Two points above, two below.", { exact: false }).waitFor();
  const readings = page.getByRole("table", { name: "Sensor readings and classifier scores" });
  assert.deepEqual(await readings.getByRole("row").filter({ has: page.getByRole("rowheader", { name: "B", exact: true }) })
    .getByRole("cell").allTextContents(), ["(1, 1)", "Agree", "1"]);
  await boundary.getByRole("button", { name: "Reset feature" }).press("Enter");
  assert.equal(await feature.inputValue(), "flat");
  await page.getByText("Show the application answer", { exact: true }).press("Enter");
  await page.getByText("F is nearer because its distance is 2 units", { exact: false }).waitFor();

  for (const [path, label, practice] of [
    ["ai-foundations", "Interpret alerts when cases are rare", "base-rate-practice"],
    ["machine-learning-engineer", "Choose a regularization setting", "regularization-practice"],
  ]) {
    await page.goto(new URL(`paths/${path}/`, home).href);
    const link = page.getByRole("link", { name: label, exact: true });
    await link.press("Enter");
    assert.equal(new URL(page.url()).pathname, `${base}${practice}/`);
    await page.getByRole("heading", { level: 1 }).waitFor();
    assert.ok(await page.locator("main details > summary").count(), "practice includes an offline answer disclosure");
  }

  for (const [title, slug, starter, path, first] of [
    ["Data Science & Analytics", "data-science-analytics", "analytics-study.zip", "data-science", "audit-arrivals"],
    ["Deep Learning Engineer", "deep-learning-engineer", "deep-model-evaluation.zip", "deep-learning", "trace-image-axes"],
  ]) {
    await page.goto(new URL("paths/", home).href);
    await page.getByRole("link", { name: title, exact: true }).click();
    assert.equal(new URL(page.url()).pathname, `${base}paths/${path}/`);
    assert.equal(await page.getByRole("link", { name: "Start this path" }).getAttribute("href"), `${base}lessons/${first}/`);
    assert.equal(await page.getByRole("link", { name: "Take the placement diagnostic" }).getAttribute("href"), `${base}placement/${path}/`);
    await page.getByRole("link", { name: /^Explore .* exercises$/ }).click();
    await page.getByRole("heading", { name: title, level: 1 }).waitFor();
    assert.equal(new URL(page.url()).pathname, `${base}paths/previews/${slug}/`);
    for (const name of ["What practitioners do", "Before you start", "Capstone", "Common mistakes", "Advanced practice"]) {
      await page.getByRole("heading", { name, exact: true }).waitFor();
    }
    await page.getByText("First build.", { exact: true }).waitFor();
    const download = page.getByRole("link", { name: /^Download the .* starter$/ });
    assert.equal(await download.getAttribute("href"), `${base}starters/${starter}`);
    const pending = page.waitForEvent("download");
    await download.click();
    const file = await pending;
    assert.equal(file.suggestedFilename(), starter);
    assert.equal((await readFile(await file.path())).subarray(0, 4).toString("hex"), "504b0304");
  }

  await page.goto(new URL("paths/previews/data-science-analytics/", home).href);
  await page.getByRole("link", { name: "Estimate lateness with missing readings" }).click();
  const missingOutcomes = page.getByRole("form", { name: "Test the missing outcomes for Route B" });
  await missingOutcomes.getByText("Route B would have 1 of 4 scheduled arrivals late (25%).", { exact: true }).waitFor();
  await missingOutcomes.getByRole("combobox", { name: "Missing arrivals counted as late" }).selectOption("2");
  await missingOutcomes.getByText("Route B would have 3 of 4 scheduled arrivals late (75%).", { exact: true }).waitFor();

  const originalViewport = page.viewportSize();
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto(new URL("paths/previews/data-science-analytics/", home).href);
  await page.getByRole("link", { name: "Compare route reliability in a chart" }).click();
  await page.getByRole("heading", { name: "Compare bus reliability across weeks", level: 1 }).waitFor();
  assert.equal(new URL(page.url()).pathname, `${base}route-reliability-chart/`);
  const chartData = page.getByRole("table", { name: "Observed late arrivals by route, period, and week" });
  const morning = chartData.getByRole("row").filter({ hasText: "Route B, morning" }).filter({ hasText: "current" });
  assert.deepEqual(await morning.getByRole("cell").allTextContents(), ["current", "1 / 2", "50%"]);
  await page.getByText("Show the transfer answer", { exact: true }).press("Enter");
  await page.getByText("held at 25% (2 of 8 versus 3 of 12)", { exact: false }).waitFor();
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "the chart and table reflow");
  if (originalViewport) await page.setViewportSize(originalViewport);
  await page.goto(new URL("paths/previews/data-science-analytics/", home).href);
  await page.getByRole("link", { name: "Check Python and statistics readiness" }).click();
  await page.getByRole("heading", { name: "Python and statistics readiness", level: 1 }).waitFor();

  await page.goto(new URL("lessons/evaluate-classifier/", home).href);
  for (const [label, filename, contents] of [
    ["Download the exercise", "inspection_models.py", /^def /m],
    ["Download requirements.txt", "requirements.txt", /^scikit-learn==/m],
    ["Download the synthetic data", "synthetic-inspection.csv", /^batch,machine,/],
  ]) {
    const pending = page.waitForEvent("download");
    await page.getByRole("link", { name: label, exact: true }).click();
    const file = await pending;
    assert.equal(file.suggestedFilename(), filename);
    assert.match(await readFile(await file.path(), "utf8"), contents);
  }

  await page.goto(new URL("projects/", home).href);
  await page.getByRole("link", { name: "Browse the project showcase" }).click();
  await page.getByRole("heading", { name: "Project showcase", level: 1 }).waitFor();
  assert.equal(new URL(page.url()).pathname, `${base}projects/showcase/`);
  const registry = JSON.parse(await readFile(new URL("../src/content/project-showcase.json", import.meta.url), "utf8"));
  assert.equal(await page.locator("li[id^='listing-']").count(), registry.length);
  assert.equal(await page.locator("#showcase-empty").isVisible(), registry.length === 0);
  for (const path of ["AI Foundations", "Machine Learning Engineer", "Data Science & Analytics", "Deep Learning Engineer"]) {
    await page.getByRole("heading", { name: path, exact: true }).waitFor();
  }
  const submission = await page.getByRole("link", { name: "Open the GitHub submission form for Investigate bus reliability" }).getAttribute("href");
  const submissionDraft = new URL(submission);
  assert.equal(submissionDraft.origin, "https://github.com");
  assert.equal(submissionDraft.searchParams.get("template"), "academy-project.yml");
  assert.equal(submissionDraft.searchParams.get("project"), "Investigate bus reliability");
  assert.equal(submissionDraft.searchParams.has("showcase"), false);
  const removal = await page.getByRole("link", { name: "GitHub removal form", exact: true }).getAttribute("href");
  assert.equal(new URL(removal).searchParams.get("template"), "academy-showcase-removal.yml");
  assert.equal(await page.getByRole("link", { name: /private reporting option/ }).getAttribute("href"),
    `${base}community/#privacy-reporting`);
  await page.goto(new URL("projects/", home).href);
  await page.getByRole("link", { name: "Build and evaluate a small ML service" }).click();
  const notebookDownload = page.waitForEvent("download");
  await page.getByRole("link", { name: "Download the guided evaluation notebook" }).click();
  const notebook = await notebookDownload;
  assert.equal(notebook.suggestedFilename(), "inspection-evaluation.ipynb");
  const savedReport = JSON.parse(await readFile(await notebook.path(), "utf8"));
  const evaluation = savedReport.cells.find(cell => cell.cell_type === "code");
  assert.match(evaluation.outputs[0].text.join(""), /^Machine A: TP 0, FP 0, TN 9, FN 3,/m);
  const projectDownload = page.waitForEvent("download");
  await page.getByRole("link", { name: "Download starter material" }).click();
  const project = await projectDownload;
  assert.equal(project.suggestedFilename(), "ml-service-starter.zip");
  const archive = await readFile(await project.path());
  assert.equal(archive.subarray(0, 4).toString("hex"), "504b0304");
  console.log(`Legacy bookmarks, academy 404, search, offline labs, and offline starter downloads pass at ${base}.`);
} finally {
  await browser?.close();
  await preview.close();
}
