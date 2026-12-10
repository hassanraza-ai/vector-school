import type { Question } from "../components/KnowledgeCheck";

export function validateQuestions(owner: string, groups: Record<string, Question[]>) {
  const itemIds = new Set<string>();
  for (const [name, questions] of Object.entries(groups)) {
    if (!questions.length) throw new Error(`${owner} needs at least one ${name} question.`);
    for (const { id, prompt, options, correct, feedback } of questions) {
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id) || itemIds.has(id) || !prompt.trim() ||
        options.length < 2 || new Set(options).size !== options.length || !options[correct]?.trim() ||
        options.some(option => !option.trim()) || feedback.length !== options.length ||
        feedback.some(explanation => !explanation.trim())) {
        throw new Error(`${owner} has an invalid or duplicate ${name} question ${id}.`);
      }
      itemIds.add(id);
    }
  }
}
