import { calendarDay, lessonEvidence, pendingReview, resumeLesson, reviewSchedule, type GuestProgress } from "./progress-model.ts";

type Evidence = { recall: string[]; application: string[] };
type Destination = { id: string; title: string; url: string };
export type DashboardLesson = Destination & Evidence & {
  objectives: (Evidence & { id: string; title: string })[];
};
export type DashboardModule = Destination & {
  lessons: DashboardLesson[];
  check?: Evidence & { id: string };
};
export type DashboardPath = Destination & {
  modules: DashboardModule[];
  projects: (Destination & { criteria: string[] })[];
};
type Action = { id: string; title: string; url: string; reason: string };

function masteryDate(progress: GuestProgress, lessonId: string, evidence: Evidence) {
  const attempts = progress.lessons[lessonId]?.attempts.filter(attempt => attempt.correct) ?? [];
  const first = (ids: string[]) => attempts.filter(attempt => ids.includes(attempt.itemId))
    .map(attempt => attempt.at).sort()[0];
  const recall = first(evidence.recall);
  const application = first(evidence.application);
  if (recall && application) return recall > application ? recall : application;
}

export function studyDashboard(
  progress: GuestProgress,
  paths: DashboardPath[],
  links: { review: string; explore: string },
  now = new Date(),
) {
  const today = calendarDay(now);
  const monday = new Date(now);
  monday.setDate(monday.getDate() - (monday.getDay() + 6) % 7);
  const weekStart = calendarDay(monday);
  const lessons = paths.flatMap(path => path.modules.flatMap(module => module.lessons));
  const byId = new Map(lessons.map(lesson => [lesson.id, lesson]));
  const latest = resumeLesson(progress, lessons.map(lesson => lesson.id));
  const resumed = latest && byId.get(latest.id);
  const active = paths.map(path => ({
    path,
    latestActivity: [
      ...path.modules.flatMap(module => [
        ...module.lessons.map(lesson => progress.lessons[lesson.id]?.lastAccessed),
        module.check && progress.lessons[module.check.id]?.lastAccessed,
      ]),
      ...path.projects.map(project => progress.projects?.[project.id]?.updatedAt),
    ].filter(Boolean).sort().at(-1),
  })).filter(path => path.latestActivity)
    .sort((first, second) => second.latestActivity!.localeCompare(first.latestActivity!))[0]?.path;
  const dueCount = lessons.filter(lesson => {
    const record = progress.lessons[lesson.id];
    const due = record && pendingReview(record);
    return due && due <= today;
  }).length;
  const masteredLessons = new Map(lessons.map(lesson => [lesson.id, masteryDate(progress, lesson.id, lesson)]));
  const weeklyMastered = [...masteredLessons.values()].filter(date => {
    const day = date && calendarDay(new Date(date));
    return day && day >= weekStart && day <= today;
  }).length;
  const skills = paths.map(path => ({
    id: path.id,
    title: path.title,
    objectives: path.modules.flatMap(module => module.lessons.flatMap(lesson => lesson.objectives.map(objective => ({
      id: objective.id,
      title: objective.title,
      url: `${lesson.url}#objective-${objective.id}`,
      masteredAt: masteryDate(progress, lesson.id, objective),
    })))),
  }));
  const recent = skills.flatMap(path => path.objectives)
    .filter(item => item.masteredAt).sort((first, second) => second.masteredAt!.localeCompare(first.masteredAt!)).slice(0, 3);
  const projects = (active?.projects ?? []).map(project => ({
    ...project,
    assessed: project.criteria.filter(criterion => progress.projects?.[project.id]?.levels[criterion]).length,
  }));
  const nextModule = active?.modules.find(module => {
    const check = module.check;
    if (check) return !masteryDate(progress, check.id, check);
    return module.lessons.some(lesson => !masteredLessons.get(lesson.id));
  });
  const actions: Action[] = [];
  if (dueCount) actions.push({
    id: "review", title: "Start spaced review", url: links.review,
    reason: `${dueCount} ${dueCount === 1 ? "lesson is" : "lessons are"} due for review.`,
  });
  if (latest && resumed && active?.modules.some(module => module.lessons.some(lesson => lesson.id === resumed.id)) &&
      !masteredLessons.get(resumed.id)) {
    const evidence = lessonEvidence(progress.lessons[resumed.id], resumed.recall, resumed.application);
    const section = !evidence.recallPassed ? "retrieval" : !evidence.applicationPassed ? "application" : "reflection";
    const target = latest.section === "practice" || latest.section === "lesson-notes"
      ? latest.section : latest.section && section;
    actions.push({
      id: `lesson-${resumed.id}`, title: "Resume unfinished lesson", url: `${resumed.url}${target ? `#${target}` : ""}`,
      reason: "This is your latest lesson with an unfinished mastery check.",
    });
  }
  if (nextModule) actions.push({
    id: `module-${nextModule.id}`, title: `Continue ${nextModule.title}`, url: nextModule.url,
    reason: "This is the first module on your current path with mastery evidence still to earn.",
  });
  const nextProject = projects.find(project => project.assessed < project.criteria.length);
  if (nextProject) actions.push({
    id: `project-${nextProject.id}`, title: `Work on ${nextProject.title}`, url: nextProject.url,
    reason: "Your capstone has criteria left to assess against your work.",
  });
  actions.push({ id: "explore", title: "Explore learning paths", url: links.explore, reason: "Choose a path when you’re ready for something new." });
  const badges = [];
  if ([...masteredLessons.values()].some(Boolean)) badges.push({
    name: "First lesson mastered",
    evidence: "Passed recall and application in a lesson.",
  });
  if (paths.some(path => path.modules.some(({ check }) => check && masteryDate(progress, check.id, check)))) badges.push({
    name: "First module check passed",
    evidence: "Passed both parts of a formal module check.",
  });
  if (lessons.some(({ id }) => {
    const record = progress.lessons[id];
    return record && reviewSchedule(record)?.reviewedOn;
  })) badges.push({
    name: "Returned for review",
    evidence: "Submitted a scheduled retrieval check after the initial lesson.",
  });
  return { today, latestLesson: resumed, dueCount, weeklyMastered, skills, recent, projects, actions, badges };
}
