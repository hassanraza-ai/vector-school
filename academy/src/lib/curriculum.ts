import { getCollection } from "astro:content";
import { validatePrerequisites, validateSequence } from "./curriculum-validation";

export async function loadCurriculum() {
  const [paths, modules, lessons] = await Promise.all([
    getCollection("paths"),
    getCollection("modules"),
    getCollection("lessons"),
  ]);
  const pathIds = new Set(paths.map(path => path.id));
  const moduleIds = new Set(modules.map(module => module.id));
  validateSequence(paths.map(({ id, data }) => ({ id, order: data.order, parent: "paths" })));
  validateSequence(modules.map(({ id, data }) => ({ id, order: data.order, parent: data.path.id })));
  validateSequence(lessons.map(({ id, data }) => ({ id, order: data.order, parent: data.module.id })));

  for (const module of modules) {
    if (!pathIds.has(module.data.path.id)) throw new Error(`Module ${module.id} references missing path ${module.data.path.id}.`);
  }
  for (const lesson of lessons) {
    if (!moduleIds.has(lesson.data.module.id)) throw new Error(`Lesson ${lesson.id} references missing module ${lesson.data.module.id}.`);
  }
  validatePrerequisites(new Map(lessons.map(lesson => [
    lesson.id,
    lesson.data.priorLessons.map(reference => reference.id),
  ])));

  return { paths, modules, lessons };
}
