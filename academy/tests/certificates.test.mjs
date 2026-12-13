import assert from "node:assert/strict";
import { readdirSync } from "node:fs";
import { certificateCounts } from "../scripts/report-maintenance.mjs";
import { test } from "node:test";
import registry from "../src/content/certificates.json" with { type: "json" };
import { normalizeCertificateId, validateCertificates } from "../src/lib/certificates.ts";

const paths = new URL("../src/content/paths/", import.meta.url);
const pathIds = new Set(readdirSync(paths).filter(name => name.endsWith(".md")).map(name => name.slice(0, -3)));
const issued = {
  id: "22222222-2222-4222-8222-222222222222",
  status: "issued",
  pathId: "ai-foundations",
  hours: 12.5,
  assessmentResult: "passed",
  assessmentPassedOn: "2026-10-13",
  capstonePassedOn: "2026-10-15",
  publicationConsentedOn: "2026-10-16",
  issuedOn: "2026-10-16",
};
const revoked = { id: "33333333-3333-4333-a333-333333333333", status: "revoked" };
const unknownId = "44444444-4444-4444-8444-444444444444";

test("the empty registry is valid and the checked-in registry passes validation", () => {
  assert.deepEqual(validateCertificates([], pathIds), []);
  assert.doesNotThrow(() => validateCertificates(registry, pathIds));
});

test("approved certificates expose completion details, revoked records expose only status, and unknown IDs have no record", () => {
  const records = validateCertificates([issued, revoked], pathIds);
  assert.deepEqual(records.find(record => record.id === issued.id), {
    id: issued.id,
    status: "issued",
    pathId: issued.pathId,
    hours: issued.hours,
    assessmentResult: "passed",
    issuedOn: issued.issuedOn,
  });
  assert.deepEqual(records.find(record => record.id === revoked.id), revoked);
  assert.equal(records.find(record => record.id === unknownId), undefined);
  assert.throws(() => validateCertificates([{ ...revoked, pathId: issued.pathId }], pathIds), /unexpected fields/);
});

test("verification accepts a copied UUID and rejects non-IDs before constructing a URL", () => {
  assert.equal(normalizeCertificateId(` ${revoked.id.toUpperCase()} `), revoked.id);
  for (const invalid of ["", "../../progress/", `?id=${issued.id}`, issued.id.replace("-4222-", "-1222-")]) {
    assert.equal(normalizeCertificateId(invalid), undefined);
    assert.throws(() => validateCertificates([{ ...issued, id: invalid }], pathIds), /lowercase UUID v4/);
  }
  assert.throws(() => validateCertificates([issued, { ...revoked, id: issued.id }], pathIds), /repeats a certificate id/);
});

test("issuance requires known path, hours, documented assessment and capstone passes, and consent", () => {
  for (const [override, error] of [
    [{ pathId: "unknown" }, /unknown pathId/],
    [{ hours: 0 }, /positive finite number/],
    [{ hours: Infinity }, /positive finite number/],
    [{ assessmentResult: "failed" }, /passing assessment result/],
    [{ assessmentPassedOn: undefined }, /assessmentPassedOn must be a valid/],
    [{ capstonePassedOn: undefined }, /capstonePassedOn must be a valid/],
    [{ publicationConsentedOn: undefined }, /publicationConsentedOn must be a valid/],
    [{ issuedOn: "2026-02-29" }, /issuedOn must be a valid/],
    [{ capstonePassedOn: "2026-10-17" }, /documented passes before publication consent and issue/],
    [{ issuedOn: "2026-10-15" }, /documented passes before publication consent and issue/],
    [{ learnerEmail: "example@example.com" }, /unexpected fields/],
    [{ status: "draft" }, /unknown status/],
  ]) {
    assert.throws(() => validateCertificates([{ ...issued, ...override }], pathIds), error);
  }
});

test("the capstone link needs separate consent and a public HTTPS link", () => {
  const capstoneUrl = "https://example.com/synthetic-capstone";
  const capstoneConsentedOn = "2026-10-16";
  const [record] = validateCertificates([{ ...issued, capstoneUrl, capstoneConsentedOn }], pathIds);
  assert.equal(record.capstoneUrl, capstoneUrl);
  assert.equal(Object.hasOwn(record, "capstoneConsentedOn"), false);
  assert.throws(() => validateCertificates([{ ...issued, capstoneUrl }], pathIds), /capstoneConsentedOn must be a valid/);
  assert.throws(() => validateCertificates([{ ...issued, capstoneUrl, capstoneConsentedOn: "2026-10-17" }], pathIds), /consent between capstone review and issue/);
  for (const unsafe of ["http://example.com/", "https://user@example.com/", "https://localhost/", "https://192.168.0.1/"]) {
    assert.throws(() => validateCertificates([{ ...issued, capstoneUrl: unsafe, capstoneConsentedOn }], pathIds), /public HTTPS URL/);
  }
});

test("issuance counts use only currently attested entries and disclose just the path and count", () => {
  const second = { ...issued, id: "44444444-4444-4444-b444-444444444444", issuedOn: "2026-10-17",
    capstoneUrl: "https://example.org/work", capstoneConsentedOn: "2026-10-16" };
  const snapshot = day => certificateCounts([issued, revoked, second], pathIds, day);
  assert.deepEqual(snapshot("2026-10-15"), []);
  assert.deepEqual(snapshot("2026-10-16"), [{ event: { name: "certificate_issued", pathId: issued.pathId }, count: 1 }]);
  assert.deepEqual(snapshot("2026-10-17"), [{ event: { name: "certificate_issued", pathId: issued.pathId }, count: 2 }]);
  assert.throws(() => certificateCounts([issued, issued], pathIds, "2026-10-17"), /repeats/);
});
