import { placementItem, type DiagnosticGroup, type Difficulty } from "./diagnostic.ts";
import { moduleItem, type ModuleAssessment } from "./module-assessment.ts";

type Choice = [answer: string, explanation: string];
type Item = [prompt: string, correctIndex: number, choices: Choice[]];
type Topic = [lesson: string, concept: string, difficulty: Difficulty];
type Check = [...Topic, first: Item, retry: Item];
type Placement = [...Topic, question: Item];

export function assessModule(module: string, placement: Placement[], checks: Check[], application: [Item, Item]) {
  const diagnostic: DiagnosticGroup = {
    module, count: 10,
    items: placement.map(([lesson, concept, difficulty, question], index) =>
      placementItem(`placement-${module}-${index + 1}`, lesson, concept, difficulty, ...question)),
  };
  return { diagnostic, assessment: checkModule(module, checks, application) };
}

export function checkModule(module: string, checks: Check[], application: [Item, Item]): ModuleAssessment {
  return {
    id: `module-check-${module}`,
    threshold: 0.8,
    forms: [0, 1].map(form => checks.map(([lesson, topic, difficulty, ...variants], index) =>
      moduleItem(`${module}-recall-${form + 1}-${index + 1}`, topic, lesson, difficulty, ...variants[form]))),
    application: application.map(([prompt, correct, choices], index) => ({
      id: `${module}-application-${index + 1}`,
      prompt, correct, difficulty: 3,
      options: choices.map(([answer]) => answer),
      feedback: choices.map(([, explanation]) => explanation),
    })),
  };
}
