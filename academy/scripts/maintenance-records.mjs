import { z } from "astro/zod";

const estimates = { mvp: [0, 3000], growth: [3000, 25000] };
const count = z.int().nonnegative();
const hours = z.number().nonnegative();
const text = z.string().trim().min(1);
const month = z.strictObject({
  month: z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/),
  phase: z.enum(["mvp", "growth"]),
  evidence: text,
  maintainerHours: hours,
  reviewHours: hours,
  reviewCapacityHours: hours,
  cents: z.strictObject({
    pages: count, domains: count, analytics: count, accounts: count, ci: count, media: count, design: count,
  }),
}).refine(row => row.reviewHours <= row.maintainerHours, "Review hours exceed total hours");

const decision = z.enum(["pass", "issue"]);
const cohort = z.strictObject({ end: z.iso.date(), starts: count.positive(), completions: count })
  .refine(row => row.completions <= row.starts);
const completion = z.strictObject({
  targetPercent: z.number().positive().max(100),
  cohorts: z.tuple([cohort, cohort]),
}).refine(({ cohorts: [a, b] }) => a.end < b.end);

const commitment = z.strictObject({ name: text, accepted: z.iso.date(), evidence: text });

function inventory(checks) {
  return z.record(z.string().regex(/^[a-z0-9-]+$/), z.strictObject({
    owner: commitment.optional(),
    sme: commitment.optional(),
    review: z.strictObject({
      reviewer: text, date: z.iso.date(), evidence: text, checks: z.strictObject(checks).partial(),
    }).optional(),
  }));
}

const records = z.strictObject({
  months: z.array(month).default([]),
  paths: inventory({ distinct: decision, assessment: decision, completion }).default({}),
  labs: inventory({ transfer: decision, alternatives: decision, mobile: decision }).default({}),
});

function monthlyCosts(rows, asOf) {
  const seen = new Set();
  return rows.sort((a, b) => a.month.localeCompare(b.month)).map(({ evidence, ...row }) => {
    if (seen.has(row.month) || row.month > asOf.slice(0, 7)) throw Error("Duplicate or future month");
    seen.add(row.month);
    const totalCents = Object.values(row.cents).reduce((sum, amount) => sum + amount, 0);
    if (!Number.isSafeInteger(totalCents)) throw Error("Invalid cost total");
    const [low, high] = estimates[row.phase];
    return { ...row, totalCents, estimateCents: [low, high],
      comparison: totalCents > high ? "above" : totalCents < low ? "below" : "within",
      reviewHoursRemaining: row.reviewCapacityHours - row.reviewHours };
  });
}

function completionResult({ cohorts, targetPercent }, reviewed) {
  if (cohorts[1].end > reviewed) throw Error("Completion period ends after review");
  return cohorts.every(row => row.completions * 100 / row.starts < targetPercent) ? "issue" : "pass";
}

function screen(items, inputs, checks, asOf) {
  for (const id of Object.keys(inputs)) {
    if (!items.some(item => item.id === id)) throw Error("Unknown maintenance ID");
  }
  for (const item of items) {
    const { owner, sme, review } = inputs[item.id] ?? {};
    if (owner?.accepted > asOf || sme?.accepted > asOf || review?.date > asOf) {
      throw Error("Future acceptance or review");
    }
    if (owner) {
      item.owner = owner.name;
      item.ownerAcceptance = null;
      item.ownerAcceptedOn = owner.accepted;
      item.ownershipPending = false;
    }
    item.assignedReviewer = sme?.name ?? null;
    item.riskReviewer = review?.reviewer ?? null;
    item.riskReviewDate = review?.date ?? null;
    item.triggers = [];
    item.pendingChecks = [];
    item.passedChecks = [];
    if (item.ownershipPending) item.triggers.push("missingOwner");
    if (!sme) item.triggers.push("missingReviewer");
    if (item.stale) item.triggers.push("stale");
    for (const key of checks) {
      const value = review?.checks[key];
      if (!value) item.pendingChecks.push(key);
      else if ((key === "completion" ? completionResult(value, review.date) : value) === "issue") {
        item.triggers.push(key);
      } else item.passedChecks.push(key);
    }
  }
}

export function assessMaintenance(result, input = {}) {
  const parsed = records.safeParse(input);
  if (!parsed.success) {
    // Keep operator values, private links and unknown keys out of diagnostics.
    const [issue] = parsed.error.issues;
    throw Error(`Invalid maintenance records (${issue.code} in ${issue.path[0] ?? "input"})`);
  }
  const { months, paths, labs } = parsed.data;
  result.costs = { estimatesCents: estimates, months: monthlyCosts(months, result.asOf) };
  screen(result.paths, paths, ["distinct", "assessment", "completion"], result.asOf);
  screen(result.labs, labs, ["transfer", "alternatives", "mobile"], result.asOf);
  return result;
}
