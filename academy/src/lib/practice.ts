import type { Question } from "../components/KnowledgeCheck";

export const practiceModes = {
  mixed: "Mixed recall and transfer questions",
  flashcards: "Flashcards",
  written: "Written practice with a rubric",
} as const;

export type PracticeMode = keyof typeof practiceModes;

export type PracticeTopic = {
  lesson: string;
  title: string;
  concept: string;
  path: string;
};

export type LessonPracticeItems = PracticeTopic & { retrieval: Question[]; transfer: Question[] };

export type WrittenPracticeItem = {
  id: string;
  prompt: string;
  example: string;
  criteria: string[];
};

export type PracticeCard = PracticeTopic & (
  { kind: "recall" | "transfer"; question: Question } |
  { kind: "written"; item: WrittenPracticeItem }
);

function mixTopics<T extends PracticeTopic>(topics: T[], count: number, round: number) {
  const start = topics.length ? round % topics.length : 0;
  const remaining = [...topics.slice(start), ...topics.slice(0, start)];
  const deck: T[] = [];
  while (remaining.length > 0 && deck.length < count) {
    const last = deck.at(-1);
    const byConceptAndPath = remaining.findIndex(item => item.concept !== last?.concept && item.path !== last?.path);
    const byConcept = remaining.findIndex(item => item.concept !== last?.concept);
    const index = byConceptAndPath >= 0 ? byConceptAndPath : Math.max(0, byConcept);
    deck.push(remaining.splice(index, 1)[0]);
  }
  return deck;
}

export function buildPracticeDeck(
  lessons: LessonPracticeItems[],
  writing: (PracticeTopic & WrittenPracticeItem)[],
  mode: PracticeMode,
  path: string,
  round: number,
): PracticeCard[] {
  const inScope = ({ path: lessonPath }: PracticeTopic) => path === "all" || path === lessonPath;
  if (mode === "written") {
    return mixTopics(writing.filter(inScope), 3, round)
      .map(({ lesson, title, concept, path, ...item }) => ({ lesson, title, concept, path, kind: "written", item }));
  }
  return mixTopics(lessons.filter(inScope), 5, round).map((lesson, index) => {
    const transfer = mode === "mixed" && index % 2 === 1;
    const questions = transfer ? lesson.transfer : lesson.retrieval;
    const question = questions[round % questions.length];
    const { lesson: id, concept, title, path } = lesson;
    return { lesson: id, concept, title, path, kind: transfer ? "transfer" : "recall", question };
  });
}
