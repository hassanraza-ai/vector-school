import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { parseArgs } from "node:util";
import { readStudyEvent } from "../src/lib/study-events.ts";
import { assessments } from "../src/lib/module-assessments.ts";
import { objectiveEvidence } from "../src/lib/objective-evidence.ts";

const { positionals } = parseArgs({ allowPositionals: true });
const [folder] = positionals;
if (!folder || positionals.length !== 1) {
  console.error("Usage: node scripts/report-study.mjs directory-of-study-summaries");
  process.exit(1);
}

function readSummary(document) {
  if (!document || document.version !== 1 || Object.keys(document).length !== 3 ||
      !Number.isInteger(document.daysRecorded) || document.daysRecorded < 0 || document.daysRecorded > 30 ||
      !Array.isArray(document.totals) || document.totals.length > 400 ||
      Boolean(document.totals.length) !== Boolean(document.daysRecorded)) {
    throw new Error("Expected a study summary downloaded from Privacy and progress.");
  }
  const unique = new Set();
  return document.totals.map(row => {
    const event = readStudyEvent(row?.event);
    if (!event || Object.keys(row).length !== 2 || !Number.isInteger(row.count) || row.count < 1 ||
        row.count > document.daysRecorded * 10000) {
      throw new Error("Invalid event or count in the study summary.");
    }
    const key = JSON.stringify(event);
    if (unique.has(key)) throw new Error("A study summary must combine repeated events.");
    unique.add(key);
    return { event, count: row.count };
  });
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

try {
  const files = (await readdir(folder, { withFileTypes: true }))
    .filter(entry => entry.isFile() && entry.name.endsWith(".json"))
    .map(entry => entry.name).sort();
  const quizzes = new Map();
  const hints = new Map();
  const labStarts = new Map();
  const labControls = new Map();
  const fallbacks = new Map();
  const labApplications = new Map();
  for (const [index, filename] of files.entries()) {
    let events;
    try {
      events = readSummary(JSON.parse(await readFile(join(folder, filename), "utf8")));
    } catch (error) {
      throw new Error(`Study summary file ${index + 1}: ${error instanceof SyntaxError ? "Invalid JSON." : error.message}`);
    }
    for (const { event, count } of events) {
      switch (event.name) {
        case "quiz_attempted":
          addCount(quizzes, { quizId: event.quizId, itemId: event.itemId }, event.correct ? "correct" : "incorrect", count, index);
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
    hints: rows(hints),
    labStarts: rows(labStarts),
    labControls: rows(labControls),
    graphicsFallbacks: rows(fallbacks),
    labApplication: rows(labApplications),
    limitations: [
      "A contributing summary is a file with a recorded event for that row. The same learner may appear in several files, and stored counts may omit activity.",
      "Quiz counts may include repeated answers. The summaries lack answer order, chosen options, and timing. First-attempt difficulty, item discrimination, common distractors, and time to mastery require separate evidence.",
      "A lab start marks the first recorded control use for a rendered lab. Control, fallback, and application counts have separate contributors. View actions include switches in both directions, so the totals cannot establish 3D failure rates or learning outcomes by view.",
    ],
  }, null, 2));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
