import type { ChoiceQuestion as Question } from "./assessment-item";
import { validateQuestions } from "./assessment-validation.ts";
import type { Attempt } from "./progress-model";

export type Difficulty = 1 | 2 | 3 | 4;
type RatedQuestion = Question & { difficulty: Difficulty };
export type ModuleQuestion = RatedQuestion & { review: { topic: string; lesson: string } };

export type ModuleAssessment = {
  id: string;
  forms: ModuleQuestion[][];
  application: RatedQuestion[];
  threshold: number;
};

export function moduleItem(
  id: string,
  topic: string,
  lesson: string,
  difficulty: Difficulty,
  prompt: string,
  correct: number,
  choices: [answer: string, feedback: string][],
): ModuleQuestion {
  return { id, prompt, correct, difficulty, options: choices.map(([answer]) => answer),
    feedback: choices.map(([, explanation]) => explanation), review: { topic, lesson } };
}

export function scoreModuleForm(questions: Question[], answers: Record<string, string>) {
  return questions.filter(question => answers[question.id] === String(question.correct)).length;
}

export function shuffleModuleForm(questions: ModuleQuestion[], random = Math.random) {
  const ordered = [...questions];
  for (let index = ordered.length - 1; index > 0; index--) {
    const other = Math.floor(random() * (index + 1));
    [ordered[index], ordered[other]] = [ordered[other], ordered[index]];
  }
  return ordered;
}

export function topicsToReview(questions: ModuleQuestion[], answers: Record<string, string>) {
  const topics = new Map<string, ModuleQuestion["review"]>();
  for (const question of questions) {
    const answer = answers[question.id];
    if (answer !== undefined && answer !== String(question.correct)) topics.set(question.review.topic, question.review);
  }
  return [...topics.values()];
}

export function recallFormId(assessmentId: string, index: number) {
  return `${assessmentId}-form-${index + 1}`;
}

export function nextModuleAttemptIndex(itemIds: string[], attempts: Attempt[]) {
  for (let index = attempts.length - 1; index >= 0; index--) {
    const itemIndex = itemIds.indexOf(attempts[index].itemId);
    if (itemIndex !== -1) return (itemIndex + 1) % itemIds.length;
  }
  return 0;
}

export function validateModuleAssessment(assessment: ModuleAssessment, lessonIds: Set<string>) {
  const { id, forms, application, threshold } = assessment;
  if (!(threshold >= 0.8 && threshold <= 0.9) || forms.length < 2 || forms.some(form => !form.length)) {
    throw new Error(`Module assessment ${id} requires comparable recall forms, an application check, and an 80–90% threshold.`);
  }
  if (application.length < 2) throw new Error(`Module assessment ${id} needs at least two application questions for retries.`);
  if (forms.some(form => form.length !== forms[0].length)) throw new Error(`Module assessment ${id} has unequal recall forms.`);
  const recall = forms.flat();
  for (const question of [...recall, ...application]) {
    if (!Number.isInteger(question.difficulty) || question.difficulty < 1 || question.difficulty > 4) {
      throw new Error(`Module question ${question.id} needs an authored difficulty from 1 to 4.`);
    }
  }
  const coverage = (form: ModuleQuestion[]) => form.map(({ difficulty, review }) =>
    JSON.stringify([review.topic, review.lesson, difficulty])).sort().join("\n");
  const firstForm = coverage(forms[0]);
  if (forms.some(form => coverage(form) !== firstForm)) {
    throw new Error(`Module assessment ${id} must cover the same topics, lessons, and authored difficulties on each recall form.`);
  }
  if (application.some(question => question.difficulty !== application[0].difficulty)) {
    throw new Error(`Module assessment ${id} must use the same authored difficulty on application retries.`);
  }
  for (const question of recall) {
    if (!question.review.topic.trim() || !lessonIds.has(question.review.lesson)) {
      throw new Error(`Module question ${question.id} must link to a review lesson in its path.`);
    }
  }
  validateQuestions(`Module assessment ${id}`, { recall, application });
}

export function masteryItems(assessment: ModuleAssessment) {
  return {
    id: assessment.id,
    recall: assessment.forms.map((_, index) => recallFormId(assessment.id, index)),
    application: assessment.application.map(question => question.id),
  };
}

export function earnedModuleMastery(assessment: ModuleAssessment, attempts: Attempt[]) {
  return checkMasteryItems(masteryItems(assessment), attempts);
}

export function checkMasteryItems(items: ReturnType<typeof masteryItems>, attempts: Attempt[]) {
  const correctIds = new Set(attempts.filter(attempt => attempt.correct).map(attempt => attempt.itemId));
  const recall = items.recall.some(id => correctIds.has(id));
  const application = items.application.some(id => correctIds.has(id));
  return { recall, application, mastered: recall && application };
}
