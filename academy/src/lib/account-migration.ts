import { emptyProgress, mergeProgress, parseProgress, type Attempt, type GuestProgress, type LessonProgress, type ProjectProgress } from "./progress-model.ts";

const privateFields = ["notes", "prediction", "reflection"] as const;
type Conflict = { record: string; field: string; browser: string; account: string };
type Decisions = Record<string, Record<string, "browser" | "account">>;

function accountLesson(lesson: LessonProgress): LessonProgress {
  const attempts = lesson.attempts.map(({ itemId, correct, at, confidence, reviewDay }): Attempt => ({
    itemId, correct, at,
    ...(confidence === undefined ? {} : { confidence }),
    ...(reviewDay === undefined ? {} : { reviewDay }),
  }));
  return {
    attempts,
    prediction: lesson.prediction,
    reflection: lesson.reflection,
    ...(lesson.notes === undefined ? {} : { notes: lesson.notes }),
    lastSection: lesson.lastSection,
    lastAccessed: lesson.lastAccessed,
    ...(lesson.reviewDue === undefined ? {} : { reviewDue: lesson.reviewDue }),
  };
}

export function accountProgress(input: unknown): GuestProgress {
  const { lessons, projects } = parseProgress(input);
  return {
    version: 1,
    lessons: Object.fromEntries(Object.entries(lessons).map(([id, lesson]) => [id, accountLesson(lesson)])),
    ...(projects && Object.keys(projects).length ? { projects } : {}),
  };
}

export function planAccountMigration({
  browser, account, previous = emptyProgress(), decisions = {},
}: {
  browser: unknown;
  account: unknown;
  previous?: unknown;
  decisions?: Decisions;
}) {
  const local = accountProgress(browser);
  const remote = accountProgress(account);
  const base = accountProgress(previous);
  const lessons: GuestProgress["lessons"] = {};
  const projects: Record<string, ProjectProgress> = {};
  const conflicts: Conflict[] = [];
  const merged = mergeProgress(remote, local);
  function reconcile<T extends string>(record: string, field: string, original: T, onDevice: T, online: T): T {
    if (onDevice === online || online === original) return onDevice;
    if (onDevice === original) return online;
    const choice = decisions[record];
    const decision = choice && Object.hasOwn(choice, field) ? choice[field] : undefined;
    if (decision !== "browser" && decision !== "account") {
      conflicts.push({ record, field, browser: onDevice, account: online });
    }
    return decision === "browser" ? onDevice : online;
  }

  function own<T>(collection: Record<string, T> | undefined, id: string) {
    return collection && Object.hasOwn(collection, id) ? collection[id] : undefined;
  }

  for (const id of Object.keys(merged.lessons).sort()) {
    const onDevice = own(local.lessons, id);
    const online = own(remote.lessons, id);
    const original = own(base.lessons, id);
    const lesson = accountLesson(merged.lessons[id]);
    for (const field of privateFields) {
      const baseline = original?.[field] ?? "";
      lesson[field] = reconcile(`lesson:${id}`, field, baseline,
        onDevice?.[field] ?? baseline, online?.[field] ?? baseline);
    }
    lessons[id] = lesson;
  }
  for (const [id, draft] of Object.entries(merged.projects ?? {})) {
    const onDevice = own(local.projects, id);
    const online = own(remote.projects, id);
    const original = own(base.projects, id);
    const levels: ProjectProgress["levels"] = {};
    const criteria = new Set([...Object.keys(draft.levels), ...Object.keys(original?.levels ?? {})]);
    for (const criterion of criteria) {
      const baseline = own(original?.levels, criterion) ?? "";
      const level = reconcile(`project:${id}`, `rubric:${criterion}`, baseline,
        onDevice ? own(onDevice.levels, criterion) ?? "" : baseline,
        online ? own(online.levels, criterion) ?? "" : baseline);
      if (level) levels[criterion] = level;
    }
    const reflection = original?.reflection ?? "";
    projects[id] = {
      ...draft,
      levels,
      reflection: reconcile(`project:${id}`, "reflection", reflection,
        onDevice?.reflection ?? reflection, online?.reflection ?? reflection),
    };
  }
  const progress: GuestProgress = { version: 1, lessons, ...(Object.keys(projects).length ? { projects } : {}) };
  return { conflicts, progress: conflicts.length ? undefined : progress };
}
