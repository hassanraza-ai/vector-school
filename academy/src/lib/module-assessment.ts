import type { Question } from "../components/KnowledgeCheck";
import type { Attempt } from "./progress-model";

export type ModuleQuestion = Question & { review: { topic: string; lesson: string } };

export type ModuleAssessment = {
  id: string;
  forms: ModuleQuestion[][];
  application: Question[];
  threshold: number;
};

export function scoreModuleForm(questions: Question[], answers: Record<string, string>) {
  return questions.filter(question => answers[question.id] === String(question.correct)).length;
}

export function topicsToReview(questions: ModuleQuestion[], answers: Record<string, string>) {
  const topics = new Map<string, ModuleQuestion["review"]>();
  for (const question of questions) {
    const answer = answers[question.id];
    if (answer !== undefined && answer !== String(question.correct)) topics.set(question.review.topic, question.review);
  }
  return [...topics.values()];
}

export function validateModuleAssessment(assessment: ModuleAssessment, lessonIds: Set<string>) {
  const { id, forms, application, threshold } = assessment;
  if (!(threshold >= 0.8 && threshold <= 0.9) || forms.length < 2 || forms.some(form => !form.length) || !application.length) {
    throw new Error(`Module assessment ${id} requires comparable recall forms, an application check, and an 80–90% threshold.`);
  }
  if (forms.some(form => form.length !== forms[0].length)) throw new Error(`Module assessment ${id} has unequal recall forms.`);
  const recall = forms.flat();
  for (const question of recall) {
    if (!question.review.topic.trim() || !lessonIds.has(question.review.lesson)) {
      throw new Error(`Module question ${question.id} must link to a review lesson in its path.`);
    }
  }
  const itemIds = new Set();
  for (const question of [...recall, ...application]) {
    if (itemIds.has(question.id) || !question.prompt.trim() || question.options.length < 2 ||
      !question.options[question.correct]?.trim() || question.options.some(option => !option.trim()) ||
      question.feedback.length !== question.options.length || question.feedback.some(text => !text.trim())) {
      throw new Error(`Module assessment ${id} has an invalid or duplicate item ${question.id}.`);
    }
    itemIds.add(question.id);
  }
}

export function earnedModuleMastery(assessment: ModuleAssessment, attempts: Attempt[]) {
  const correctIds = new Set(attempts.filter(attempt => attempt.correct).map(attempt => attempt.itemId));
  const recall = assessment.forms.some((_, index) => correctIds.has(`${assessment.id}-form-${index + 1}`));
  const application = assessment.application.some(question => correctIds.has(question.id));
  return { recall, application, mastered: recall && application };
}
