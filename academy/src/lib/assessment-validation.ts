import type { Question } from "./assessment-item";

const validId = (id: string) => typeof id === "string" && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id);
const hasText = (value: string) => typeof value === "string" && Boolean(value.trim());

export function validateUniqueAssessmentIds(records: Iterable<{ owner: string; ids: string[] }>) {
  const owners = new Map<string, string>();
  for (const { owner, ids } of records) {
    for (const id of ids) {
      if (!validId(id)) throw new Error(`Missing or invalid assessment ID for ${owner}.`);
      const previous = owners.get(id);
      if (previous) throw new Error(`Assessment ID ${id} is used by ${previous} and ${owner}.`);
      owners.set(id, owner);
    }
  }
}

export function validateQuestions(owner: string, groups: Record<string, Question[]>) {
  const itemIds = new Set<string>();
  for (const [name, questions] of Object.entries(groups)) {
    if (!questions?.length) throw new Error(`${owner} needs at least one ${name} question.`);
    for (const question of questions) {
      const { id, prompt, concept } = question;
      const validAnswer = question.format === "number" ?
        Number.isFinite(question.expected) && Number.isFinite(question.tolerance) && question.tolerance >= 0 &&
          hasText(question.explanation) && hasText(question.hint) :
        (question.format === undefined || question.format === "choice") &&
          question.options?.length >= 2 && [...question.options].every(hasText) &&
          new Set(question.options.map(option => option.trim().replace(/\s+/g, " "))).size === question.options.length &&
          Number.isInteger(question.correct) && hasText(question.options[question.correct]) &&
          question.feedback?.length === question.options.length && [...question.feedback].every(hasText);
      if (!validId(id) || itemIds.has(id) || !hasText(prompt) ||
        (concept !== undefined && !hasText(concept)) || !validAnswer) {
        throw new Error(`${owner} has an invalid or duplicate ${name} question ${id}.`);
      }
      itemIds.add(id);
    }
  }
}
