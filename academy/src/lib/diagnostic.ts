import type { ChoiceQuestion as Question } from "./assessment-item";
import { validateQuestions } from "./assessment-validation.ts";

export type Difficulty = 1 | 2 | 3;
export type DiagnosticItem = Question & { lesson: string; concept: string; difficulty: Difficulty };
export type DiagnosticGroup = { module: string; count: number; items: DiagnosticItem[] };
export type DiagnosticResponse = { id: string; correct: boolean };

export const difficultyLabel = { 1: "Foundational", 2: "Intermediate", 3: "Applied" } as const;

export function placementItem(
  id: string, lesson: string, concept: string, difficulty: Difficulty, prompt: string, correct: number,
  choices: [text: string, explanation: string][],
): DiagnosticItem {
  return {
    id, lesson, concept, difficulty, prompt, correct,
    options: choices.map(([text]) => text),
    feedback: choices.map(([, explanation]) => explanation),
  };
}

export function nextDiagnosticItem(
  groups: DiagnosticGroup[], responses: DiagnosticResponse[], attempt: number, seenInPriorAttempts?: ReadonlySet<string>,
) {
  const byId = new Map(responses.map(response => [response.id, response]));
  for (const { count, items } of groups) {
    const answered = responses.filter(response => items.some(item => item.id === response.id));
    if (answered.length >= count) continue;
    let difficulty = 2;
    for (const { correct } of answered) difficulty = Math.max(1, Math.min(3, difficulty + (correct ? 1 : -1)));
    const available = items.filter(item => !byId.has(item.id));
    const nearest = Math.min(...available.map(item => Math.abs(item.difficulty - difficulty)));
    const nearestItems = available.filter(item => Math.abs(item.difficulty - difficulty) === nearest);
    const unseen = nearestItems.filter(item => !seenInPriorAttempts?.has(item.id));
    const candidates = unseen.length ? unseen : nearestItems;
    return candidates[attempt % candidates.length];
  }
}

export function placementResult(groups: DiagnosticGroup[], responses: DiagnosticResponse[]) {
  const byId = new Map(responses.map(response => [response.id, response]));
  const evidence = groups.map(({ module, items, count }) => {
    const answered = items.filter(item => byId.has(item.id));
    const correct = answered.filter(item => byId.get(item.id)?.correct).length;
    const missed = answered.filter(item => !byId.get(item.id)?.correct);
    const gaps = [...new Map(missed.map(({ concept, lesson }) => [concept, { concept, lesson }])).values()];
    return { module, count, correct, gaps };
  });
  const suggested = evidence.find(group => group.correct < Math.ceil(group.count * 0.8)) ?? evidence.at(-1);
  return { suggestedModule: suggested?.module, evidence };
}

export function validateDiagnostic(path: string, groups: DiagnosticGroup[], moduleLessons: Map<string, Set<string>>) {
  const moduleIds = [...moduleLessons.keys()];
  if (groups.length !== moduleIds.length || groups.some((group, index) => group.module !== moduleIds[index])) {
    throw new Error(`The ${path} diagnostic must cover the modules in path order.`);
  }
  const total = groups.reduce((sum, group) => sum + group.count, 0);
  if (total < 20 || total > 30) throw new Error(`The ${path} diagnostic needs 20–30 questions per attempt.`);
  for (const group of groups) {
    if (!Number.isInteger(group.count) || group.count < 1 || group.count >= group.items.length ||
      ![1, 2, 3].every(level => group.items.some(item => item.difficulty === level))) {
      throw new Error(`Diagnostic group ${group.module} needs questions at each difficulty and a retake reserve.`);
    }
    for (const item of group.items) {
      if (![1, 2, 3].includes(item.difficulty)) {
        throw new Error(`Diagnostic item ${item.id} needs a difficulty of 1, 2 or 3.`);
      }
      if (!item.concept.trim() || !moduleLessons.get(group.module)?.has(item.lesson)) {
        throw new Error(`Diagnostic item ${item.id} needs a concept and an associated lesson in ${group.module}.`);
      }
    }
  }
  validateQuestions(`Diagnostic for ${path}`, Object.fromEntries(groups.map(group => [group.module, group.items])));
}
