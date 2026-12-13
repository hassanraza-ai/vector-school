import { getCollection, type CollectionEntry } from "astro:content";
import { validateLabFallback, validatePrerequisiteOrder, validatePrerequisites, validateReleaseReviews, validateSequence } from "./curriculum-validation";
import { diagnosticBank } from "./diagnostic-bank";
import { validateModuleAssessment } from "./module-assessment";
import { assessments } from "./module-assessments";
import { objectiveEvidence, validateObjectiveEvidence } from "./objective-evidence";
import { practiceBank } from "./practice-bank";
import { sourceRegister } from "./source-register";
import { validateQuestions, validateUniqueAssessmentIds } from "./assessment-validation";

export function lessonsInPath(pathId: string, modules: CollectionEntry<"modules">[], lessons: CollectionEntry<"lessons">[]) {
  return modules.filter(module => module.data.path.id === pathId)
    .sort((a, b) => a.data.order - b.data.order)
    .flatMap(module => lessons.filter(lesson => lesson.data.module.id === module.id)
      .sort((a, b) => a.data.order - b.data.order));
}

export async function loadCurriculum() {
  const [paths, modules, lessons, projects] = await Promise.all([
    getCollection("paths"),
    getCollection("modules"),
    getCollection("lessons"),
    getCollection("projects"),
  ]);
  const pathIds = new Set(paths.map(path => path.id));
  const corePaths = new Set(paths.filter(path => !path.data.specializationOf).map(path => path.id));
  for (const { id, data } of paths) {
    if (data.specializationOf && !corePaths.has(data.specializationOf.id)) {
      throw new Error(`Specialization ${id} needs an available core path as its prerequisite.`);
    }
    if (!modules.some(module => module.data.path.id === id)) throw new Error(`Path ${id} needs at least one module.`);
    if (!data.specializationOf && !Object.hasOwn(diagnosticBank, id)) throw new Error(`Path ${id} needs a placement diagnostic.`);
  }
  const lessonIds = new Set(lessons.map(lesson => lesson.id));
  const projectsById = new Map(projects.map(project => [project.id, project]));
  const modulesById = new Map(modules.map(module => [module.id, module]));
  const criteriaByPath = new Map<string, Map<string, Set<string>>>();
  for (const { id, data } of projects) {
    const byProject = criteriaByPath.get(data.path.id) ?? new Map<string, Set<string>>();
    byProject.set(id, new Set(data.rubric.map(item => item.id)));
    criteriaByPath.set(data.path.id, byProject);
  }
  validateSequence(paths.map(({ id, data }) => ({ id, order: data.order, parent: "paths" })));
  validateSequence(modules.map(({ id, data }) => ({ id, order: data.order, parent: data.path.id })));
  validateSequence(lessons.map(({ id, data }) => ({ id, order: data.order, parent: data.module.id })));

  for (const module of modules) {
    if (!pathIds.has(module.data.path.id)) throw new Error(`Module ${module.id} references missing path ${module.data.path.id}.`);
    if (!lessons.some(lesson => lesson.data.module.id === module.id)) throw new Error(`Module ${module.id} needs at least one lesson.`);
    if (!Object.hasOwn(assessments, module.id)) throw new Error(`Module ${module.id} needs a mastery assessment.`);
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
    const bank = practiceBank[lesson.id];
    if (!bank?.retrievalQuestions || bank.retrievalQuestions.length < 2 || bank.retrievalQuestions.length > 4) {
      throw new Error(`Lesson ${lesson.id} needs two to four formative retrieval items.`);
    }
    const { retrievalQuestions, transferQuestions, reviewQuestions } = bank;
    validateQuestions(`Lesson ${lesson.id}`, { retrievalQuestions, transferQuestions, reviewQuestions });
    validateObjectiveEvidence(
      lesson.id, lesson.data.objectives,
      bank.retrievalQuestions.map(item => item.id),
      bank.transferQuestions.map(item => item.id),
      criteriaByPath.get(module.data.path.id) ?? new Map(),
    );
    validateLabFallback(lesson.id, lesson.data.lab);
    if (lesson.data.lab) {
      const { objective, transferItem } = lesson.data.lab;
      const target = objectiveEvidence[lesson.id].find(entry => entry.objective === objective);
      if (!target || target.transferItem !== transferItem) {
        throw new Error(`Lesson ${lesson.id} must link its lab to an objective and that objective’s application item.`);
      }
    }
  }
  if (Object.keys(objectiveEvidence).length !== lessons.length) throw new Error("The evidence register contains an unpublished lesson.");
  const unpublishedBank = Object.keys(practiceBank).find(id => !lessonIds.has(id));
  if (unpublishedBank) throw new Error(`The practice bank ${unpublishedBank} belongs to an unpublished lesson.`);
  const prerequisites = new Map(lessons.map(lesson => [
    lesson.id,
    lesson.data.priorLessons.map(reference => reference.id),
  ]));
  validatePrerequisites(prerequisites);
  for (const path of paths) {
    const sequence = lessonsInPath(path.id, modules, lessons).map(lesson => lesson.id);
    validatePrerequisiteOrder(sequence, prerequisites);
  }
  for (const [id, assessment] of Object.entries(assessments)) {
    const module = modulesById.get(id);
    if (!module) throw new Error(`Assessment references missing module ${id}.`);
    const moduleIds = new Set(modules.filter(candidate => candidate.data.path.id === module.data.path.id).map(candidate => candidate.id));
    validateModuleAssessment(assessment, new Set(lessons.filter(lesson => moduleIds.has(lesson.data.module.id)).map(lesson => lesson.id)));
    const lessonItems = lessons.filter(lesson => moduleIds.has(lesson.data.module.id)).flatMap(lesson => {
      const { retrievalQuestions, transferQuestions, reviewQuestions } = practiceBank[lesson.id];
      return [...retrievalQuestions, ...transferQuestions, ...reviewQuestions];
    });
    const lessonItemIds = new Set(lessonItems.map(question => question.id));
    const lessonPrompts = new Set(lessonItems.map(question => question.prompt));
    for (const question of [...assessment.forms.flat(), ...assessment.application]) {
      if (lessonItemIds.has(question.id) || lessonPrompts.has(question.prompt)) {
        throw new Error(`Module assessment question ${question.id} repeats a lesson question.`);
      }
    }
  }
  validateUniqueAssessmentIds([
    ...Object.entries(diagnosticBank).map(([id, groups]) => ({
      owner: `placement ${id}`,
      ids: groups.flatMap(group => group.items.map(question => question.id)),
    })),
    ...lessons.map(({ id }) => ({
      owner: `lesson ${id}`,
      ids: [id, ...Object.values(practiceBank[id]).flat().map(question => question.id)],
    })),
    ...Object.entries(assessments).map(([id, assessment]) => ({
      owner: `module check ${id}`,
      ids: [
        assessment.id,
        ...assessment.forms.map((_, index) => `${assessment.id}-form-${index + 1}`),
        ...[...assessment.forms.flat(), ...assessment.application].map(question => question.id),
      ],
    })),
  ]);

  for (const project of projects) {
    if (!pathIds.has(project.data.path.id)) throw new Error(`Project ${project.id} references missing path ${project.data.path.id}.`);
    const criteria = project.data.rubric.map(row => row.id);
    if (new Set(criteria).size !== criteria.length) throw new Error(`Project ${project.id} uses a rubric ID more than once.`);
  }

  if (import.meta.env.ACADEMY_RELEASE_BUILD === "1") {
    validateReleaseReviews(lessons, sourceRegister);
  }

  return { paths, modules, lessons, projects };
}
