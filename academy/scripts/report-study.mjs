import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { parseArgs } from "node:util";
import { isStudyActivity, readStudyEvent } from "../src/lib/study-events.ts";
import { assessments } from "../src/lib/module-assessments.ts";
import { objectiveEvidence } from "../src/lib/objective-evidence.ts";

const { positionals } = parseArgs({ allowPositionals: true });
const [folder] = positionals;
if (!folder || positionals.length !== 1) {
  console.error("Usage: node scripts/report-study.mjs directory-of-study-summaries");
  process.exit(1);
}

function readSummary(document) {
  const detailed = document?.version === 2;
  if (!document || ![1, 2].includes(document.version) || Object.keys(document).length !== (detailed ? 4 : 3) ||
      (detailed && (![true, false, null].includes(document.observedWeek) ||
        (document.observedWeek === true && document.daysRecorded < 2))) ||
      !Number.isInteger(document.daysRecorded) || document.daysRecorded < 0 || document.daysRecorded > 30 ||
      !Array.isArray(document.totals) || document.totals.length > 400 ||
      Boolean(document.totals.length) !== Boolean(document.daysRecorded)) {
    throw new Error("Expected a study summary downloaded from Privacy and progress.");
  }
  const unique = new Set();
  const first = new Set();
  const mastered = new Set();
  const events = document.totals.map(row => {
    const event = readStudyEvent(row?.event);
    if (!event || Object.keys(row).length !== 2 || !Number.isInteger(row.count) || row.count < 1 ||
        row.count > document.daysRecorded * 10000) {
      throw new Error("Invalid event or count in the study summary.");
    }
    if (event.name === "quiz_attempted" && ("first" in event) !== detailed) {
      throw new Error("Unexpected quiz format for this summary version.");
    }
    if (!detailed && event.name === "lesson_health") throw new Error("Unexpected lesson health observation.");
    if (event.first) {
      const key = JSON.stringify([event.quizId, event.itemId]);
      if (row.count !== 1 || first.has(key)) throw new Error("Expected a single first attempt per item.");
      first.add(key);
    }
    if (event.name === "mastery_earned") {
      if (!detailed || row.count !== 1 || mastered.has(event.quizId)) throw new Error("Invalid mastery observation.");
      mastered.add(event.quizId);
    }
    const key = JSON.stringify(event);
    if (unique.has(key)) throw new Error("A study summary must combine repeated events.");
    unique.add(key);
    return { event, count: row.count };
  });
  if (detailed && document.observedWeek !== null) {
    const observations = events.reduce((sum, row) => sum + (isStudyActivity(row.event) ? row.count : 0), 0);
    if (observations < (document.observedWeek ? 2 : 1)) throw new Error("Missing activity for the reported week.");
  }
  return { events, observedWeek: document.observedWeek };
}

function addCount(groups, ids, measure, count, summary) {
  const key = JSON.stringify(ids);
  let group = groups.get(key);
  if (!group) {
    group = { ids, counts: {}, summaries: new Set() };
    groups.set(key, group);
  }
  group.counts[measure] = (group.counts[measure] ?? 0) + count;
  group.summaries.add(summary);
}

function rows(groups) {
  return [...groups.values()].map(({ ids, counts, summaries }) => ({
    ...ids, ...counts, contributorSummaries: summaries.size,
  }));
}

function correctness({ correct = 0, incorrect = 0, contributorSummaries }) {
  return { correct, incorrect, attempts: correct + incorrect, contributorSummaries };
}

const formalItems = new Map(Object.values(assessments).flatMap(({ id, forms, application }) => [
  ...forms.flat().map(({ id: item, difficulty, review }) =>
    [JSON.stringify({ quizId: id, itemId: item }), { difficulty, review }]),
  ...application.map(({ id: item, difficulty }) =>
    [JSON.stringify({ quizId: id, itemId: item }), { difficulty }]),
]));

function objectiveChecks(quizRows) {
  const counts = new Map(quizRows.map(row => [JSON.stringify({ quizId: row.quizId, itemId: row.itemId }), row]));
  return Object.entries(objectiveEvidence).flatMap(([lessonId, objectives]) => objectives.flatMap(entry => {
    const recall = counts.get(JSON.stringify({ quizId: lessonId, itemId: entry.recallItem }));
    const application = counts.get(JSON.stringify({ quizId: lessonId, itemId: entry.transferItem }));
    return recall || application ? [{
      lessonId,
      objectiveId: entry.objective,
      recall: recall ? correctness(recall) : null,
      application: application ? correctness(application) : null,
    }] : [];
  }));
}

// Pair evidence within each export before aggregating. Results never include a file identifier.
function pairEvidence(events, index, objectives, itemRest) {
  const attempts = events.map(({ event }) => event).filter(event => event.name === "quiz_attempted");
  for (const [lessonId, entries] of Object.entries(objectiveEvidence)) {
    const items = attempts.filter(item => item.quizId === lessonId);
    if (!items.length) continue;
    const seen = new Set(items.map(item => item.itemId));
    const passed = new Set(items.filter(item => item.correct).map(item => item.itemId));
    for (const { objective, recallItem, transferItem } of entries) {
      if (!seen.has(recallItem) || !seen.has(transferItem)) continue;
      const both = passed.has(recallItem) && passed.has(transferItem);
      addCount(objectives, { lessonId, objectiveId: objective }, "bothPassed", Number(both), index);
    }
  }
  for (const { id, forms } of Object.values(assessments)) {
    const first = new Map(attempts.filter(item => item.quizId === id && item.first)
      .map(item => [item.itemId, Number(item.correct)]));
    for (const form of forms) {
      if (!form.every(item => first.has(item.id))) continue;
      const sum = form.reduce((total, item) => total + first.get(item.id), 0);
      for (const item of form) {
        const score = first.get(item.id);
        if (!itemRest.has(item.id)) itemRest.set(item.id, []);
        itemRest.get(item.id).push([score, sum - score]);
      }
    }
  }
}

function discrimination(pairs = []) {
  const n = pairs.length;
  if (n < 3) return { contributorSummaries: n, correlation: null };
  const meanX = pairs.reduce((s, [x]) => s + x, 0) / n;
  const meanY = pairs.reduce((s, [, y]) => s + y, 0) / n;
  let xx = 0, yy = 0, xy = 0;
  for (const [x, y] of pairs) {
    xx += (x - meanX) ** 2;
    yy += (y - meanY) ** 2;
    xy += (x - meanX) * (y - meanY);
  }
  return { contributorSummaries: n, correlation: xx && yy ? xy / Math.sqrt(xx * yy) : null };
}

try {
  const files = (await readdir(folder, { withFileTypes: true }))
    .filter(entry => entry.isFile() && entry.name.endsWith(".json"))
    .map(entry => entry.name).sort();
  const quizzes = new Map();
  const hints = new Map();
  const firstAttempts = new Map();
  const retries = new Map();
  const distractors = new Map();
  const itemRest = new Map();
  const objectives = new Map();
  const mastery = new Map();
  const projects = new Map();
  const reviews = new Map();
  const lessons = new Map();
  const health = new Map();
  const completions = new Map();
  const week = { returned: 0, contributorSummaries: 0 };
  const labStarts = new Map();
  const labControls = new Map();
  const fallbacks = new Map();
  const labApplications = new Map();
  for (const [index, filename] of files.entries()) {
    let summary;
    try {
      summary = readSummary(JSON.parse(await readFile(join(folder, filename), "utf8")));
    } catch (error) {
      throw new Error(`Study summary file ${index + 1}: ${error instanceof SyntaxError ? "Invalid JSON." : error.message}`);
    }
    const { events, observedWeek } = summary;
    if (typeof observedWeek === "boolean") {
      week.contributorSummaries++;
      week.returned += Number(observedWeek);
    }
    pairEvidence(events, index, objectives, itemRest);
    for (const { event, count } of events) {
      switch (event.name) {
        case "quiz_attempted": {
          const ids = { quizId: event.quizId, itemId: event.itemId };
          const outcome = event.correct ? "correct" : "incorrect";
          addCount(quizzes, ids, outcome, count, index);
          if ("first" in event) {
            const group = event.first ? firstAttempts : retries;
            addCount(group, ids, outcome, count, index);
            if (event.hinted) addCount(group, ids, event.correct ? "hintedCorrect" : "hintedIncorrect", count, index);
            if (event.first && event.distractor) addCount(distractors, { ...ids, option: event.distractor }, "selections", count, index);
          }
          break;
        }
        case "mastery_earned": {
          const ids = { quizId: event.quizId };
          addCount(mastery, ids, "timed", Number(event.elapsedDays !== null), index);
          addCount(mastery, ids, "days", event.elapsedDays ?? 0, index);
          break;
        }
        case "lesson_health":
          addCount(health, { load: event.load }, "pages", count, index);
          addCount(health, { load: event.load }, "withScriptError", event.scriptError ? count : 0, index);
          break;
        case "lesson_started":
        case "lesson_completed":
          addCount(lessons, { lessonId: event.lessonId, milestone: event.name }, "events", count, index);
          break;
        case "project_started":
        case "project_self_assessed":
        case "submission_draft_opened":
          addCount(projects, { projectId: event.projectId, milestone: event.name }, "events", count, index);
          break;
        case "flashcard_reviewed":
          addCount(reviews, { itemId: event.itemId, interval: event.interval }, event.correct ? "correct" : "incorrect", count, index);
          break;
        case "interactive_completed":
          addCount(completions, { labId: event.labId }, event.success ? "passed" : "missed", count, index);
          break;
        case "hint_used":
          addCount(hints, { lessonId: event.lessonId, itemId: event.itemId }, "opens", count, index);
          break;
        case "interactive_started":
          addCount(labStarts, { labId: event.labId }, "starts", count, index);
          break;
        case "interactive_interaction":
          addCount(labControls, { labId: event.labId, control: event.control }, "interactions", count, index);
          break;
        case "fallback_opened":
          addCount(fallbacks, { labId: event.labId }, event.reason, count, index);
          break;
        case "lab_application_attempted":
          addCount(labApplications, { labId: event.labId }, event.success ? "passed" : "missed", count, index);
          break;
      }
    }
  }
  const quizItems = rows(quizzes).map(row => ({
    quizId: row.quizId,
    itemId: row.itemId,
    ...correctness(row),
    ...formalItems.get(JSON.stringify({ quizId: row.quizId, itemId: row.itemId })),
  }));
  console.log(JSON.stringify({
    sharedSummaries: files.length,
    quizItems,
    objectiveChecks: objectiveChecks(quizItems),
    objectiveMastery: rows(objectives),
    firstAttempts: rows(firstAttempts).map(row => ({
      ...row, proportionCorrect: (row.correct ?? 0) / row.contributorSummaries,
      ...(formalItems.get(JSON.stringify({ quizId: row.quizId, itemId: row.itemId }))?.review
        ? { itemRest: discrimination(itemRest.get(row.itemId)) } : {}),
    })),
    retries: rows(retries),
    firstDistractors: rows(distractors),
    mastery: rows(mastery).map(({ days, ...row }) => ({ ...row, meanElapsedDays: row.timed ? days / row.timed : null })),
    lessons: rows(lessons),
    lessonHealth: rows(health).map(row => ({ ...row, errorRate: row.withScriptError / row.pages })),
    projects: rows(projects),
    reviews: rows(reviews),
    observedSevenDayReturn: week,
    hints: rows(hints),
    labCompletions: rows(completions),
    labStarts: rows(labStarts),
    labControls: rows(labControls),
    graphicsFallbacks: rows(fallbacks),
    labApplication: rows(labApplications),
    limitations: [
      "A contributing summary is a file with a recorded event for that row. The same learner may appear in several files, and stored counts may omit activity.",
      "Quiz totals include retries. Only newer opt-ins distinguish first observed attempts from repeats, wrong choice positions (one-based), and hints opened before submission. Missing count fields mean zero within a row.",
      "First observed means no prior attempt for the item remained in the local log at submission. Item-rest correlation uses complete first observations of the same formal recall form, excluding the item from the total. Fewer than three cases or no variation gives null. Small samples are unstable.",
      "Objective mastery pairs designated attempts within one file and counts any pass on both. Mastery timing counts UTC day boundaries from the earliest retained quiz attempt to newly earned mastery. Prior learning may contribute.",
      "Seven-day return uses the earliest retained study day and seven subsequent full UTC days. It cannot establish new-learner return, 30-day return, or retention. Project drafts do not verify submission. Review intervals omit unattempted reviews.",
      "Lesson load buckets use navigation through the load event. Only documents that record a page hide contribute. Script errors include unhandled rejections after observation begins. These counts miss early errors and crashes.",
      "A lab start marks the first recorded control use for a rendered lab. Control, fallback, and application counts have separate contributors. View actions include switches in both directions, so the totals cannot establish 3D failure rates or learning outcomes by view.",
    ],
  }, null, 2));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
