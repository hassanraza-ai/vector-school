import type { Question } from "./assessment-item";
import { reviewSchedule, type GuestProgress } from "./progress-model.ts";

export const reviewSessionLimit = 5;

export type ReviewLesson = { id: string; title: string; concept: string; questions: Question[] };

export function makeReviewQueue(progress: GuestProgress, lessons: ReviewLesson[], day: string, previousConcept?: string) {
  const scheduled = lessons.flatMap(lesson => {
    const record = progress.lessons[lesson.id];
    const schedule = record && reviewSchedule(record);
    return schedule ? [{ lesson, ...schedule }] : [];
  });
  const completed = scheduled.filter(item => item.reviewedOn === day).length;
  const due = scheduled.filter(item => item.due <= day).sort((a, b) => a.due.localeCompare(b.due));
  const dueCount = due.length;
  const items = [];
  let previous = previousConcept;
  while (completed + items.length < reviewSessionLimit && due.length) {
    const candidate = due.findIndex(({ lesson }) => lesson.concept !== previous);
    const [{ lesson, count, interval }] = due.splice(Math.max(candidate, 0), 1);
    items.push({ lesson, interval, question: lesson.questions[count % lesson.questions.length] });
    previous = lesson.concept;
  }
  return { items, dueCount, completed };
}
