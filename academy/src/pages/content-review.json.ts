import type { APIRoute } from "astro";
import { lessonsInPath, loadCurriculum } from "../lib/curriculum";
import { objectiveEvidence } from "../lib/objective-evidence";
import { academyUrl } from "../lib/routes";
import { getSource } from "../lib/source-register";

export const GET: APIRoute = async () => {
  const { paths, modules, lessons } = await loadCurriculum();
  const modulesById = new Map(modules.map(module => [module.id, module]));
  const report = paths.sort((first, second) => first.data.order - second.data.order)
    .map(path => ({
      id: path.id,
      title: path.data.title,
      overview: academyUrl(`paths/${path.id}`),
      lessons: lessonsInPath(path.id, modules, lessons).map(({ id, data }) => {
        const page = academyUrl(`lessons/${id}`);
        const objectives = objectiveEvidence[id];
        const linkCheck = (section: "retrieval" | "application", question: string) =>
          objectives.length > 1
            ? `${page}?${section === "retrieval" ? "recall" : "apply"}=${question}#${section}`
            : `${page}#${section}`;
        return {
          id,
          title: data.title,
          page,
          module: modulesById.get(data.module.id)!.data.title,
          version: data.version,
          status: data.status,
          ...(data.status === "reviewed" && { lastReviewed: data.lastReviewed, reviewers: data.reviewers }),
          prerequisites: data.priorLessons.map(lesson => academyUrl(`lessons/${lesson.id}`)),
          objectives: objectives.map((entry, index) => ({
            id: entry.objective,
            outcome: data.objectives[index],
            recall: linkCheck("retrieval", entry.recallItem),
            application: linkCheck("application", entry.transferItem),
            acceptance: entry.criterion,
          })),
          sources: data.sources.map(({ id: source, use }) => ({
            id: source,
            use,
            claim: `${page}#cite-${source}`,
            reference: getSource(source).url,
          })),
          ...(data.lab && { lab: `${page}#lesson-lab`, fallback: data.lab.fallback }),
        };
      }),
    }));
  return Response.json({ version: 1, paths: report });
};
