import type { Question } from "./assessment-item";

export function validateUniqueAssessmentIds(records: Iterable<{ owner: string; ids: string[] }>) {
  const owners = new Map<string, string>();
  for (const { owner, ids } of records) {
    for (const id of ids) {
      const previous = owners.get(id);
      if (previous) throw new Error(`Assessment ID ${id} is used by ${previous} and ${owner}.`);
      owners.set(id, owner);
    }
  }
}

export function validateQuestions(owner: string, groups: Record<string, Question[]>) {
  const itemIds = new Set<string>();
  for (const [name, questions] of Object.entries(groups)) {
    if (!questions.length) throw new Error(`${owner} needs at least one ${name} question.`);
    for (const question of questions) {
      const { id, prompt, concept } = question;
      const validAnswer = question.format === "number" ?
        Number.isFinite(question.expected) && Number.isFinite(question.tolerance) && question.tolerance >= 0 &&
          Boolean(question.explanation.trim() && question.hint.trim()) :
        question.options.length >= 2 && new Set(question.options).size === question.options.length &&
          Number.isInteger(question.correct) && Boolean(question.options[question.correct]?.trim()) &&
          question.options.every(option => option.trim()) && question.feedback.length === question.options.length &&
          question.feedback.every(explanation => explanation.trim());
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id) || itemIds.has(id) || !prompt.trim() ||
        (concept !== undefined && !concept.trim()) || !validAnswer) {
        throw new Error(`${owner} has an invalid or duplicate ${name} question ${id}.`);
      }
      itemIds.add(id);
    }
  }
}
