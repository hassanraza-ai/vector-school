import type { Question } from "../components/KnowledgeCheck";
import type { Attempt } from "./progress-model";

export type ModuleAssessment = {
  id: string;
  forms: Question[][];
  application: Question[];
  threshold: number;
};

export function scoreModuleForm(questions: Question[], answers: Record<string, string>) {
  return questions.filter(question => answers[question.id] === String(question.correct)).length;
}

export function earnedModuleMastery(assessment: ModuleAssessment, attempts: Attempt[]) {
  const correctIds = new Set(attempts.filter(attempt => attempt.correct).map(attempt => attempt.itemId));
  const recall = assessment.forms.some((_, index) => correctIds.has(`${assessment.id}-form-${index + 1}`));
  const application = assessment.application.some(question => correctIds.has(question.id));
  return { recall, application, mastered: recall && application };
}
