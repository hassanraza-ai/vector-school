import { calendarTimestamp } from "./calendar-days.ts";

type CertificateBase = { id: string };
type RevokedCertificate = CertificateBase & { status: "revoked" };
type IssuedCertificate = CertificateBase & {
  status: "issued";
  pathId: string;
  hours: number;
  assessmentResult: "passed";
  issuedOn: string;
  capstoneUrl?: string;
};
export type Certificate = IssuedCertificate | RevokedCertificate;

const uuid4 = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
const issuedFields = new Set([
  "id", "status", "pathId", "hours", "assessmentResult", "assessmentPassedOn", "capstonePassedOn",
  "publicationConsentedOn", "issuedOn", "capstoneUrl", "capstoneConsentedOn",
]);
const revokedFields = new Set(["id", "status"]);
const domainName = /^(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z](?:[a-z0-9-]*[a-z0-9])?$/i;
const localDomain = /(?:\.(?:internal|local|localhost|test|invalid|example)|\.home\.arpa)$/i;

export function normalizeCertificateId(value: string) {
  const id = value.trim().toLowerCase();
  return uuid4.test(id) ? id : undefined;
}

function calendarDate(value: unknown, label: string) {
  if (typeof value !== "string" || !Number.isFinite(calendarTimestamp(value))) {
    throw new Error(`${label} must be a valid YYYY-MM-DD date.`);
  }
  return value;
}

function capstoneLink(value: unknown, label: string) {
  const error = `${label} must be a public HTTPS URL without credentials.`;
  if (typeof value !== "string" || value.length > 2048 || /[\s\\\p{Cc}]/u.test(value)
      || !/^https:\/\/[^/@?#]+(?:[/?#]|$)/i.test(value)) {
    throw new Error(error);
  }
  const url = URL.parse(value);
  const hostname = url?.hostname.replace(/\.$/, "") ?? "";
  if (!url || !domainName.test(hostname) || localDomain.test(hostname)) throw new Error(error);
  return url.href;
}

// The registry is public. Review evidence and consent messages belong with the maintainer,
// never in this file. Validation checks the attestation fields before creating public pages.
export function validateCertificates(input: unknown, pathIds: ReadonlySet<string>): Certificate[] {
  if (!Array.isArray(input)) throw new Error("The certificate registry must be an array.");

  const ids = new Set<string>();
  return Array.from(input, (entry: unknown, index): Certificate => {
    const label = `Certificate record ${index + 1}`;
    if (!entry || typeof entry !== "object" || Array.isArray(entry)) {
      throw new Error(`${label} must be an object.`);
    }
    const record = entry as Record<string, unknown>;
    const { id, status } = record;
    if (typeof id !== "string" || !uuid4.test(id)) throw new Error(`${label} must have a lowercase UUID v4 id.`);
    if (ids.has(id)) throw new Error(`${label} repeats a certificate id.`);
    ids.add(id);

    if (status !== "issued" && status !== "revoked") throw new Error(`${label} has an unknown status.`);
    const fields = status === "revoked" ? revokedFields : issuedFields;
    if (Object.keys(record).some(field => !fields.has(field))) throw new Error(`${label} has unexpected fields.`);
    if (status === "revoked") return { id, status };

    const { pathId, hours, assessmentResult } = record;
    if (typeof pathId !== "string" || !pathIds.has(pathId)) throw new Error(`${label} references an unknown pathId.`);
    if (typeof hours !== "number" || !Number.isFinite(hours) || hours <= 0) {
      throw new Error(`${label} hours must be a positive finite number.`);
    }
    if (assessmentResult !== "passed") throw new Error(`${label} requires a passing assessment result.`);

    const assessmentPassedOn = calendarDate(record.assessmentPassedOn, `${label} assessmentPassedOn`);
    const capstonePassedOn = calendarDate(record.capstonePassedOn, `${label} capstonePassedOn`);
    const publicationConsentedOn = calendarDate(record.publicationConsentedOn, `${label} publicationConsentedOn`);
    const issuedOn = calendarDate(record.issuedOn, `${label} issuedOn`);
    if (publicationConsentedOn < assessmentPassedOn || publicationConsentedOn < capstonePassedOn || issuedOn < publicationConsentedOn) {
      throw new Error(`${label} requires documented passes before publication consent and issue.`);
    }

    let capstoneUrl;
    if (record.capstoneUrl !== undefined || record.capstoneConsentedOn !== undefined) {
      capstoneUrl = capstoneLink(record.capstoneUrl, `${label} capstoneUrl`);
      const capstoneConsentedOn = calendarDate(record.capstoneConsentedOn, `${label} capstoneConsentedOn`);
      if (capstoneConsentedOn < capstonePassedOn || capstoneConsentedOn > issuedOn) {
        throw new Error(`${label} requires capstone link consent between capstone review and issue.`);
      }
    }

    return { id, status, pathId, hours, assessmentResult, issuedOn, ...(capstoneUrl ? { capstoneUrl } : {}) };
  });
}
