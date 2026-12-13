// Verify the dated project snapshot without accessing a live service.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = file => readFileSync(new URL(file, import.meta.url), "utf8");
const checklist = read("REVAMP-CHECKLIST.md");
const report = read("REVAMP-CLOSEOUT.md");
const phases = [];
const decisions = new Map();
for (const line of checklist.split("\n")) {
  const heading = line.match(/^## Phase (\d+) /);
  if (heading) {
    assert.equal(Number(heading[1]), phases.length, "Phase order");
    phases.push({ evidence: 0, waiver: 0 });
  }
  if (!line.startsWith("- [")) continue;
  assert.ok(line.startsWith("- [x] "), line);
  const waiver = line.startsWith("- [x] **Waived · ");
  phases.at(-1)[waiver ? "waiver" : "evidence"]++;
  const ref = line.match(/\[Record (\d\.\d{2})\]\(REVAMP-CLOSEOUT\.md#phase-(\d)\)/);
  if (ref) {
    assert.equal(Number(ref[2]), phases.length - 1, ref[1]);
    assert.equal(ref[1][0], ref[2], ref[1]);
    assert.ok(!decisions.has(ref[1]), "Duplicate reference " + ref[1]);
    decisions.set(ref[1], waiver ? "Waiver" : "Evidence");
  }
}
const ledger = [...report.matchAll(/^\| (\d\.\d{2}) \| [^|]+ \| (Waiver|Evidence) \| .+ \|$/gm)];
assert.deepEqual(ledger.map(([, id, result]) => [id, result]), [...decisions], "Ledger disagrees with checklist");
assert.equal(ledger.length, 44);
assert.equal(ledger.filter(row => row[2] === "Waiver").length, 39);
assert.equal(phases.length, 5);
const total = key => phases.reduce((sum, phase) => sum + phase[key], 0);
assert.deepEqual([total("evidence"), total("waiver")], [95, 50]);
for (const [i, { evidence, waiver }] of phases.entries()) {
  const row = report.split("\n").find(s => s.startsWith("| [" + i + " · "));
  assert.ok(row?.endsWith(`| ${evidence} | ${waiver} | ${evidence + waiver} | 0 |`), "Incorrect phase total " + i);
}
for (const file of ["12-delivery-plan.md", "backlog.md"]) assert.doesNotMatch(read(file), /^- \[ \]/m);
const links = JSON.parse(read("evidence/source-links-2026-12-13.json"));
assert.equal(new Set(links.results.map(item => item.id)).size, 66);
assert.ok(links.results.every(item => item.outcome === "reachable" && item.status >= 200 && item.status < 300));
const perf = JSON.parse(read("evidence/pages-performance-2026-12-13.json"));
assert.equal(perf.hostedUrl, "https://hassanraza-ai.github.io/vector-school/academy/");
assert.equal(new Set(perf.results.map(item => item.route)).size, 4);
for (const { samples, medianLcpMs, medianCls } of perf.results) {
  assert.equal(samples.length, 3);
  const median = key => samples.map(item => item[key]).sort((a, b) => a - b)[1];
  assert.equal(medianLcpMs, median("lcpMs"));
  assert.equal(medianCls, median("cls"));
  assert.ok(medianLcpMs > 0 && medianLcpMs < 2500 && medianCls >= 0 && medianCls < 0.1);
}
console.table(phases);
console.log("Verified 145 rows, 44 closeout records, 66 link checks and 12 hosted page measurements.");
