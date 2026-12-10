import { getCollection } from "astro:content";
import { validatePrerequisites, validateSequence } from "./curriculum-validation";

export async function loadCurriculum() {
  const [paths, modules, lessons, projects] = await Promise.all([
    getCollection("paths"),
    getCollection("modules"),
    getCollection("lessons"),
    getCollection("projects"),
  ]);
  const pathIds = new Set(paths.map(path => path.id));
  const projectsById = new Map(projects.map(project => [project.id, project]));
  const modulesById = new Map(modules.map(module => [module.id, module]));
  validateSequence(paths.map(({ id, data }) => ({ id, order: data.order, parent: "paths" })));
  validateSequence(modules.map(({ id, data }) => ({ id, order: data.order, parent: data.path.id })));
  validateSequence(lessons.map(({ id, data }) => ({ id, order: data.order, parent: data.module.id })));

  for (const module of modules) {
    if (!pathIds.has(module.data.path.id)) throw new Error(`Module ${module.id} references missing path ${module.data.path.id}.`);
  }
  for (const lesson of lessons) {
    const module = modulesById.get(lesson.data.module.id);
    if (!module) throw new Error(`Lesson ${lesson.id} references missing module ${lesson.data.module.id}.`);
    if (lesson.data.project) {
      const project = projectsById.get(lesson.data.project.id);
      if (!project || project.data.path.id !== module.data.path.id) {
        throw new Error(`Lesson ${lesson.id} must reference a project in ${module.data.path.id}.`);
      }
    }
  }
  validatePrerequisites(new Map(lessons.map(lesson => [
    lesson.id,
    lesson.data.priorLessons.map(reference => reference.id),
  ])));

  for (const project of projects) {
    if (!pathIds.has(project.data.path.id)) throw new Error(`Project ${project.id} references missing path ${project.data.path.id}.`);
    const criteria = project.data.rubric.map(row => row.id);
    if (new Set(criteria).size !== criteria.length) throw new Error(`Project ${project.id} uses a rubric ID more than once.`);
  }

  if (import.meta.env.ACADEMY_RELEASE_BUILD === "1") {
    const awaitingReview = lessons.filter(lesson => lesson.data.status !== "reviewed").map(lesson => lesson.id);
    if (awaitingReview.length) throw new Error(`Release lessons awaiting review: ${awaitingReview.join(", ")}.`);
  }

  return { paths, modules, lessons, projects };
}
