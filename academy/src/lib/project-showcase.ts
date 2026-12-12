import { calendarTimestamp } from "./calendar-days.ts";

export type ShowcaseEntry = {
  id: string;
  projectId: string;
  title: string;
  summary: string;
  byline?: string;
  url: string;
  consentOn: string;
  reviewedOn: string;
  reviewRecord: string;
};

const slug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const domainName = /^(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z](?:[a-z0-9-]*[a-z0-9])?$/i;
const localDomain = /(?:\.(?:internal|local|localhost|test|invalid|example)|\.home\.arpa)$/i;
const reviewPath = /^\/hassanraza-ai\/vector-school\/(?:issues|pull)\/[1-9]\d*\/?$/i;

function plainText(value: unknown, label: string, limit: number) {
  if (typeof value !== "string" || !value.trim() || value.length > limit || /[<>\p{Cc}]/u.test(value)) {
    throw new Error(`${label} must be nonblank plain text of at most ${limit} characters.`);
  }
  return value.trim();
}

function publicHttpsUrl(value: unknown, label: string) {
  const error = `${label} must be a public HTTPS URL without credentials.`;
  if (typeof value !== "string" || value.length > 2048 || /[\s\\\p{Cc}]/u.test(value)
    || !/^https:\/\/[^/@?#]+(?:[/?#]|$)/i.test(value)) {
    throw new Error(error);
  }
  const url = URL.parse(value);
  if (!url) throw new Error(error);

  const hostname = url.hostname.replace(/\.$/, "");
  if (!domainName.test(hostname) || localDomain.test(hostname)) {
    throw new Error(error);
  }
  return url;
}

function calendarDate(value: unknown, label: string) {
  if (typeof value !== "string" || !Number.isFinite(calendarTimestamp(value))) {
    throw new Error(`${label} must be a valid YYYY-MM-DD date.`);
  }
  return value;
}

export function validateProjectShowcase(input: unknown, projectIds: ReadonlySet<string>): ShowcaseEntry[] {
  if (!Array.isArray(input)) throw new Error("Project showcase must be an array.");

  const ids = new Set<string>();
  return Array.from(input, (entry: unknown, index) => {
    const label = `Project showcase entry ${index + 1}`;
    if (!entry || typeof entry !== "object" || Array.isArray(entry)) {
      throw new Error(`${label} must be an object.`);
    }
    const record = entry as Record<string, unknown>;
    const id = plainText(record.id, `${label} id`, 80);
    if (id !== record.id || !slug.test(id)) throw new Error(`${label} id must be a lowercase slug.`);
    if (ids.has(id)) throw new Error(`${label} repeats showcase id "${id}".`);
    ids.add(id);

    const projectId = plainText(record.projectId, `${label} projectId`, 80);
    if (!projectIds.has(projectId)) throw new Error(`${label} references an unknown projectId.`);

    const title = plainText(record.title, `${label} title`, 100);
    const summary = plainText(record.summary, `${label} summary`, 300);
    const byline = record.byline === undefined ? undefined : plainText(record.byline, `${label} byline`, 80);
    const url = publicHttpsUrl(record.url, `${label} url`);
    const consentOn = calendarDate(record.consentOn, `${label} consentOn`);
    const reviewedOn = calendarDate(record.reviewedOn, `${label} reviewedOn`);
    if (reviewedOn < consentOn) throw new Error(`${label} reviewedOn must be on or after consentOn.`);

    const reviewRecord = publicHttpsUrl(record.reviewRecord, `${label} reviewRecord`);
    if (reviewRecord.origin !== "https://github.com" || !reviewPath.test(reviewRecord.pathname)) {
      throw new Error(`${label} reviewRecord must link to a Vector School GitHub issue or pull request.`);
    }
    return {
      id, projectId, title, summary,
      ...(byline === undefined ? {} : { byline }),
      url: url.href,
      consentOn,
      reviewedOn,
      reviewRecord: reviewRecord.href,
    };
  });
}
