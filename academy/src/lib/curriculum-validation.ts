type OrderedRecord = { id: string; parent: string; order: number };

export function validateSequence(records: OrderedRecord[]) {
  const ids = new Set<string>();
  const occupied = new Map<string, string>();
  for (const { id, parent, order } of records) {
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

type LessonReview = {
  id: string;
  data: { status: "preview" } | { status: "reviewed"; lastReviewed: string };
};

export function validateReleaseLessonReviews(lessons: readonly LessonReview[], today = new Date().toISOString().slice(0, 10)) {
  const awaitingReview: string[] = [];
  const futureReviews: string[] = [];
  for (const { id, data } of lessons) {
    if (data.status === "preview") {
      awaitingReview.push(id);
    } else if (data.lastReviewed > today) {
      futureReviews.push(`${id} (${data.lastReviewed})`);
    }
  }

  const errors: string[] = [];
  if (awaitingReview.length) errors.push(`Release lessons awaiting review: ${awaitingReview.join(", ")}.`);
  if (futureReviews.length) errors.push(`Release lessons with a future lastReviewed date: ${futureReviews.join(", ")}.`);
  if (errors.length) throw new Error(errors.join("\n"));
}
