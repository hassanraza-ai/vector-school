import { checkMasteryItems, type masteryItems } from "./module-assessment.ts";
import type { GuestProgress } from "./progress-model.ts";

export type ChecklistPath = {
  id: string;
  title: string;
  modules: { title: string; url: string; check: ReturnType<typeof masteryItems> }[];
  project: { id: string; title: string; url: string; criteria: { id: string; title: string }[] };
};

// Select only curriculum labels and coarse completion states. Never export
// reflections, timestamps, raw attempts or an assertion of verified mastery.
export function completionChecklist(path: ChecklistPath, progress: GuestProgress) {
  const modules = path.modules.map(({ title, check }) => {
    const { recall, application } = checkMasteryItems(check, progress.lessons[check.id]?.attempts ?? []);
    return { title, recall, application };
  });
  const levels = progress.projects?.[path.project.id]?.levels;
  const criteria = path.project.criteria.map(({ id, title }) => ({
    title, selfRatedProficient: levels?.[id] === "proficient" || levels?.[id] === "exemplary",
  }));
  return {
    description: "Private study checklist. Self-reported progress only. No credential or verification.",
    path: path.title,
    modules,
    project: path.project.title,
    criteria,
    localChecksMet: modules.length > 0 && modules.every(row => row.recall && row.application)
      && criteria.length > 0 && criteria.every(row => row.selfRatedProficient),
    remainingEvidence: [
      "Document your study hours and retain the original assessment results.",
      "Prepare the individual capstone and evidence for each criterion for maintainer review.",
      "Decide separately whether to publish the certificate and whether to include a capstone link.",
    ],
  };
}
