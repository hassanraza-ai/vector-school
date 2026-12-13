import type { getSource } from "./source-register";
import { lessonLabs } from "./study-events.ts";

// Astro normally normalizes filenames and accepts slug overrides. A collision can
// discard an entry before getCollection() has a chance to check the sequence.
export function curriculumId({ entry, data }: { entry: string; data: Record<string, unknown> }) {
  const id = entry.replace(/\.mdx?$/, "");
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id) ||
    ("slug" in data && data.slug !== id) || ("id" in data && data.id !== id)) {
    throw new Error(`Use the lowercase, hyphenated filename as the curriculum ID for ${entry}.`);
  }
  return id;
}

type OrderedRecord = { id: string; parent: string; order: number };

export function validateSequence(records: OrderedRecord[]) {
  const ids = new Set<string>();
  const occupied = new Map<string, string>();
  for (const { id, parent, order } of records) {
    if (!id?.trim() || !parent?.trim() || !Number.isInteger(order) || order < 1) {
      throw new Error(`Invalid curriculum ID, parent or position for ${id} in ${parent}.`);
    }
    if (ids.has(id)) throw new Error(`Duplicate curriculum ID ${id}.`);
    ids.add(id);
    const position = `${parent}/${order}`;
    const existing = occupied.get(position);
    if (existing) throw new Error(`${existing} and ${id} both use position ${order} in ${parent}.`);
    occupied.set(position, id);
  }
}

export function validatePrerequisites(graph: Map<string, string[]>) {
  const visited = new Set<string>();
  const visiting = new Set<string>();

  function visit(id: string) {
    if (visited.has(id)) return;
    if (visiting.has(id)) throw new Error(`Circular lesson prerequisites: ${[...visiting, id].join(" → ")}.`);
    visiting.add(id);
    for (const prerequisite of graph.get(id) ?? []) {
      if (!graph.has(prerequisite)) throw new Error(`Lesson ${id} references missing prerequisite ${prerequisite}.`);
      visit(prerequisite);
    }
    visiting.delete(id);
    visited.add(id);
  }

  for (const id of graph.keys()) visit(id);
}

export function validatePrerequisiteOrder(sequence: string[], graph: Map<string, string[]>) {
  const remaining = new Set(sequence);
  for (const id of sequence) {
    remaining.delete(id);
    for (const prerequisite of graph.get(id) ?? []) {
      if (remaining.has(prerequisite)) {
        throw new Error(`Lesson ${id} requires ${prerequisite}, which comes later in the same path.`);
      }
    }
  }
}

export function validateLabFallback(id: string, lab?: { fallback: string }) {
  if ((lessonLabs.some(lesson => lesson === id) || lab) && !lab?.fallback?.trim()) {
    throw new Error(`Lesson ${id} requires lab metadata describing the 2D fallback.`);
  }
}

type LessonReview = {
  id: string;
  data: { status: "preview" } | { status: "reviewed"; lastReviewed: string; reviewers: string[] };
};

function isDate(value: string) {
  return /^\d{4}-\d{2}-\d{2}$/.test(value) && Number.isFinite(Date.parse(value)) &&
    new Date(value).toISOString().slice(0, 10) === value;
}

export function validateReleaseReviews(
  lessons: readonly LessonReview[],
  sources: Record<string, ReturnType<typeof getSource>>,
  today = new Date().toISOString().slice(0, 10),
) {
  const awaitingReview: string[] = [];
  const futureReviews: string[] = [];
  for (const { id, data } of lessons) {
    if (data.status !== "reviewed" || !isDate(data.lastReviewed) ||
      !data.reviewers?.length || data.reviewers.some(name => !name.trim())) {
      awaitingReview.push(id);
    } else if (data.lastReviewed > today) {
      futureReviews.push(`${id} (${data.lastReviewed})`);
    }
  }

  const pendingSources: string[] = [];
  const futureSources: string[] = [];
  for (const [id, { review }] of Object.entries(sources)) {
    if (!review?.reviewer?.trim() || !isDate(review.date)) pendingSources.push(id);
    else if (review.date > today) futureSources.push(`${id} (${review.date})`);
  }

  const errors: string[] = [];
  if (awaitingReview.length) errors.push(`Release lessons awaiting review: ${awaitingReview.join(", ")}.`);
  if (futureReviews.length) errors.push(`Release lessons with a future lastReviewed date: ${futureReviews.join(", ")}.`);
  if (pendingSources.length) errors.push(`Release sources awaiting review: ${pendingSources.join(", ")}.`);
  if (futureSources.length) errors.push(`Release sources with a future review date: ${futureSources.join(", ")}.`);
  if (errors.length) throw new Error(errors.join("\n"));
}
