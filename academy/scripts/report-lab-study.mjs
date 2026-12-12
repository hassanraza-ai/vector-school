import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { parseArgs } from "node:util";
import { labStudyId, labStudyItems, studyPresentations } from "../src/lib/lab-study.ts";
import { sevenDayWindow } from "../src/lib/calendar-days.ts";

const arms = ["2D", "3D"];

function fields(record, ...allowed) {
  return record && typeof record === "object" && !Array.isArray(record) &&
    Object.keys(record).every(key => allowed.includes(key));
}

function validScore(value, stage) {
  return Number.isInteger(value) && value >= 0 && value <= labStudyItems[stage].length;
}

function readReport(report) {
  if (!fields(report, "study", "assigned", "immediate", "delayed") || report.study !== labStudyId ||
      !arms.includes(report.assigned)) throw new Error("Expected a report from the presentation study.");
  if (report.immediate !== undefined && (!fields(report.immediate, "score", "used") ||
      !validScore(report.immediate.score, "immediate") || !studyPresentations.includes(report.immediate.used))) {
    throw new Error("Invalid immediate score or presentation.");
  }
  if (report.delayed !== undefined && (!report.immediate || !fields(report.delayed, "score", "elapsedDays") ||
      !validScore(report.delayed.score, "delayed") || !Number.isInteger(report.delayed.elapsedDays) ||
      report.delayed.elapsedDays < sevenDayWindow.from || report.delayed.elapsedDays > sevenDayWindow.to)) {
    throw new Error("Invalid delayed score or follow-up timing.");
  }
  return report;
}

async function readOriginalAssignments(path, files) {
  let data;
  try {
    data = JSON.parse(await readFile(path, "utf8"));
  } catch {
    throw new Error("Could not read original assignments as JSON.");
  }
  if (!data || typeof data !== "object" || Array.isArray(data) || Object.keys(data).length !== files.length ||
      files.some(file => !Object.hasOwn(data, file.name) || !arms.includes(data[file.name]))) {
    throw new Error("Original assignments must map each report filename to its original roster arm (2D or 3D).");
  }
  return data;
}

const percent = (part, total) => total ? Math.round(1000 * part / total) / 10 : null;

function summarize(records, assigned, stage) {
  const observed = records.filter(row => row[stage] !== undefined);
  const passed = observed.filter(row => row[stage].score === labStudyItems[stage].length).length;
  const missing = assigned - observed.length;
  return {
    assigned, observed: observed.length, passed, missing,
    observedPassPercent: percent(passed, observed.length),
    passPercentWithMissingAsFail: percent(passed, assigned),
    passPercentWithMissingAsPass: percent(passed + missing, assigned),
  };
}

function difference(three, two) {
  const delta = (left, leftTotal, right, rightTotal) =>
    leftTotal && rightTotal ? Math.round(1000 * (left / leftTotal - right / rightTotal)) / 10 : null;
  return {
    observedPercentagePoints: delta(three.passed, three.observed, two.passed, two.observed),
    lowestWithMissing: delta(three.passed, three.assigned, two.passed + two.missing, two.assigned),
    highestWithMissing: delta(three.passed + three.missing, three.assigned, two.passed, two.assigned),
  };
}

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    "assigned-2d": { type: "string" },
    "assigned-3d": { type: "string" },
    "original-assignments": { type: "string" },
  },
});
const [folder] = positionals;
const counts = [values["assigned-2d"], values["assigned-3d"]];
if (positionals.length !== 1 || counts.some(count => count === undefined || !/^\d{1,6}$/.test(count))) {
  console.error("Usage: node scripts/report-lab-study.mjs REPORT_DIR --assigned-2d N --assigned-3d N [--original-assignments FILE]");
  process.exit(1);
}

try {
  const [assigned2d, assigned3d] = counts.map(Number);
  const records = { "2D": [], "3D": [] };
  const reportedAssignmentDisagreements = { "2D": 0, "3D": 0 };
  const files = (await readdir(folder, { withFileTypes: true }))
    .filter(file => file.isFile() && file.name.endsWith(".json")).sort((a, b) => a.name.localeCompare(b.name));
  const originalAssignments = values["original-assignments"] === undefined
    ? undefined
    : await readOriginalAssignments(values["original-assignments"], files);
  for (const [index, file] of files.entries()) {
    try {
      const report = readReport(JSON.parse(await readFile(join(folder, file.name), "utf8")));
      const assigned = originalAssignments?.[file.name] ?? report.assigned;
      records[assigned].push(report);
      if (assigned !== report.assigned) reportedAssignmentDisagreements[assigned]++;
    } catch (error) {
      throw new Error(`Report ${index + 1}: ${error instanceof SyntaxError ? "Invalid JSON." : error.message}`);
    }
  }
  if (records["2D"].length > assigned2d || records["3D"].length > assigned3d) {
    throw new Error("The number of reports exceeds the assigned count from the facilitator roster.");
  }
  const groups = {
    "2D": {
      immediate: summarize(records["2D"], assigned2d, "immediate"),
      delayed: summarize(records["2D"], assigned2d, "delayed"),
    },
    "3D": {
      immediate: summarize(records["3D"], assigned3d, "immediate"),
      delayed: summarize(records["3D"], assigned3d, "delayed"),
    },
  };
  const used = Object.fromEntries(Object.entries(records).map(([assigned, rows]) => [
    assigned,
    Object.fromEntries(studyPresentations.map(mode => [mode, rows.filter(row => row.immediate?.used === mode).length])),
  ]));
  console.log(JSON.stringify({
    study: labStudyId, groups, presentationUsed: used,
    ...(originalAssignments && { reportedAssignmentDisagreements }),
    difference3dMinus2d: {
      immediate: difference(groups["3D"].immediate, groups["2D"].immediate),
      delayed: difference(groups["3D"].delayed, groups["2D"].delayed),
    },
  }, null, 2));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
