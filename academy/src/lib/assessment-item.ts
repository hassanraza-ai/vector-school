type QuestionPrompt = { id: string; prompt: string; concept?: string };

export type ChoiceQuestion = QuestionPrompt & {
  format?: "choice";
  options: string[];
  correct: number;
  feedback: string[];
};

export type NumericQuestion = QuestionPrompt & {
  format: "number";
  expected: number;
  tolerance: number;
  explanation: string;
  hint: string;
};

export type Question = ChoiceQuestion | NumericQuestion;

export function parseNumericAnswer(answer: string) {
  const decimal = answer.trim().replaceAll("−", "-");
  if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(decimal)) return undefined;
  const value = Number(decimal);
  return Number.isFinite(value) ? value : undefined;
}

export function gradeAnswer(question: Question, answer: string) {
  if (question.format === "number") {
    const number = parseNumericAnswer(answer);
    if (number === undefined) return undefined;
    const correct = Math.abs(number - question.expected) <= question.tolerance;
    return { correct, explanation: correct ? question.explanation : question.hint };
  }
  const selected = question.options.findIndex((_, index) => String(index) === answer);
  if (selected === -1) return undefined;
  return { correct: selected === question.correct, explanation: question.feedback[selected] };
}

export function answerKey(question: Question) {
  return question.format === "number"
    ? { answer: String(question.expected), explanation: question.explanation }
    : { answer: question.options[question.correct], explanation: question.feedback[question.correct] };
}
