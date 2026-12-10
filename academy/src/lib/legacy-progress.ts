export const originalProgressKey = "vector-school.progress.v1";

export type LegacyBackup = {
  json: string;
  lessons: number;
  projects: number;
  source: "browser" | "file";
  savedAt: string;
};

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function isLegacyProgress(value: unknown): boolean {
  return isObject(value) && value.version === 1 && Object.hasOwn(value, "records");
}

export function legacyBackup(value: unknown, source: LegacyBackup["source"], now = new Date()): LegacyBackup {
  if (!isObject(value) || value.version !== 1 || !isObject(value.records) ||
      !Object.values(value.records).every(isObject) ||
      (value.projects !== undefined && (!isObject(value.projects) || !Object.values(value.projects).every(isObject))) ||
      (value.last !== undefined && value.last !== null && typeof value.last !== "string")) {
    throw new Error("Choose a valid Vector School version 1 backup.");
  }

  return {
    json: JSON.stringify(value, null, 2),
    lessons: Object.keys(value.records).length,
    projects: isObject(value.projects) ? Object.keys(value.projects).length : 0,
    source,
    savedAt: now.toISOString(),
  };
}

export function addLegacyBackup(archives: LegacyBackup[], incoming: LegacyBackup): LegacyBackup[] {
  if (archives.some(archive => archive.json === incoming.json)) return archives;
  const retained = incoming.source === "browser" ? archives.filter(archive => archive.source !== "browser") : archives;
  return [incoming, ...retained];
}
