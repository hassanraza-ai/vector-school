import { render } from "astro:content";
import { lessonsInPath, loadCurriculum } from "./curriculum";
import { objectiveEvidence } from "./objective-evidence";
import { academyUrl } from "./routes";
import { getSource } from "./source-register";

export async function contentReviewInventory() {
  const { paths, modules, lessons } = await loadCurriculum();
  const modulesById = new Map(modules.map(module => [module.id, module]));
  const lessonsById = new Map(lessons.map(lesson => [lesson.id, lesson]));
  return Promise.all(paths.sort((first, second) => first.data.order - second.data.order)
    .map(async path => ({
      id: path.id,
      title: path.data.title,
      overview: academyUrl(`paths/${path.id}`),
      lessons: await Promise.all(lessonsInPath(path.id, modules, lessons).map(async lesson => {
        const { id, data } = lesson;
        const page = academyUrl(`lessons/${id}`);
        const { headings } = await render(lesson);
        const exerciseIndex = headings.findIndex(heading => heading.depth === 3);
        const worked = headings.slice(0, exerciseIndex).findLast(heading => heading.depth === 2);
        const exercise = headings[exerciseIndex];
        const instruction = [
          { label: "Read the prerequisite questions", href: `${page}#quick-check` },
          { label: "Read the opening problem", href: `${page}#why-this-matters` },
          ...(worked && exercise ? [
            { label: "Read the worked example", href: `${page}#${worked.slug}` },
            { label: "Try the partly worked example", href: `${page}#${exercise.slug}` },
          ] : []),
          { label: "Open the reflection prompt", href: `${page}#reflection` },
          { label: "Check the next step", href: `${page}#lesson-next` },
        ];
        const priorLessons = data.priorLessons.map(({ id }) => ({
          title: lessonsById.get(id)!.data.title,
          page: academyUrl(`lessons/${id}`),
        }));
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
          prerequisites: priorLessons.map(lesson => lesson.page),
          prerequisiteNotes: !priorLessons.length && !data.prerequisites.length
            ? path.data.prerequisites
            : data.prerequisites,
          priorLessons,
          instruction,
          objectives: objectives.map((entry, index) => ({
            id: entry.objective,
            outcome: data.objectives[index],
            practice: `${page}#practice`,
            artifact: entry.artifact,
            recallItem: entry.recallItem,
            recall: linkCheck("retrieval", entry.recallItem),
            transferItem: entry.transferItem,
            application: linkCheck("application", entry.transferItem),
            acceptance: entry.criterion,
          })),
          sources: data.sources.map(({ id: source, use }) => ({
            id: source,
            title: getSource(source).title,
            use,
            claim: `${page}#cite-${source}`,
            record: `${academyUrl("sources")}#source-${source}`,
            reference: getSource(source).url,
          })),
          ...(data.lab && { lab: `${page}#lesson-lab`, fallback: data.lab.fallback }),
        };
      })),
    })));
}
