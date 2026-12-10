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
  const moduleIds = new Set(modules.map(module => module.id));
  validateSequence(paths.map(({ id, data }) => ({ id, order: data.order, parent: "paths" })));
  validateSequence(modules.map(({ id, data }) => ({ id, order: data.order, parent: data.path.id })));
  validateSequence(lessons.map(({ id, data }) => ({ id, order: data.order, parent: data.module.id })));

  for (const module of modules) {
    if (!pathIds.has(module.data.path.id)) throw new Error(`Module ${module.id} references missing path ${module.data.path.id}.`);
  }
  for (const lesson of lessons) {
    if (!moduleIds.has(lesson.data.module.id)) throw new Error(`Lesson ${lesson.id} references missing module ${lesson.data.module.id}.`);
    if (lesson.data.project && !projectsById.has(lesson.data.project.id)) {
      throw new Error(`Lesson ${lesson.id} references missing project ${lesson.data.project.id}.`);
    }
  }
  validatePrerequisites(new Map(lessons.map(lesson => [
    lesson.id,
    lesson.data.priorLessons.map(reference => reference.id),
  ])));

  for (const project of projects) {
    if (!pathIds.has(project.data.path.id)) throw new Error(`Project ${project.id} references missing path ${project.data.path.id}.`);
  }

  return { paths, modules, lessons, projects };
}
