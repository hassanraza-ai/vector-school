import type { ChoiceQuestion as Question } from "./assessment-item";

type DraftItem = [prompt: string, options: [string, string, string], correct: number, feedback: [string, string, string]];

export function checks(id: string, recall: DraftItem[], transfer: DraftItem[], review: DraftItem) {
  const bank = (stage: string, items: DraftItem[]): Question[] => items.map(([prompt, options, correct, feedback], index) => ({
    id: `${id}-${stage}-${index + 1}`,
    prompt, options, correct, feedback,
  }));
  return { retrievalQuestions: bank("recall", recall), transferQuestions: bank("transfer", transfer), reviewQuestions: bank("review", [review]) };
}
