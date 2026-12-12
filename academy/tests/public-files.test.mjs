import assert from "node:assert/strict";
import { mkdtemp, rm, symlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { strToU8, zipSync } from "fflate";
import { auditPublicFiles } from "../scripts/check-public-files.mjs";

async function artifact(t) {
  const directory = await mkdtemp(join(tmpdir(), "academy-public-files-"));
  t.after(() => rm(directory, { recursive: true, force: true }));
  return directory;
}

test("public artifact audit allows placeholders, certificates, and clean starters", async t => {
  const directory = await artifact(t);
  await writeFile(join(directory, ".env.example"), "API_KEY=replace-me\n");
  await writeFile(join(directory, "certificate.pem"), "-----BEGIN CERTIFICATE-----\nplaceholder\n");
  await writeFile(join(directory, "starter.zip"), zipSync({ "starter/README.md": strToU8("Run the starter.") }));
  await auditPublicFiles(directory);
});

test("public artifact audit fails for private files, keys, and learner exports without logging values", async t => {
  const directory = await artifact(t);
  const marker = `gh${"p_"}${"x".repeat(36)}`;
  const privateContents = "synthetic private text";
  await writeFile(join(directory, ".env.local"), privateContents);
  await writeFile(join(directory, "bundle.mjs"), `const hidden = "${marker}";`);
  await writeFile(join(directory, `${marker}.txt`), "filename fixture");
  await writeFile(join(directory, "starter.zip"), zipSync({
    "starter/vector-school-pilot-scores (1).json": strToU8(privateContents),
    "starter/README.md": strToU8(`-----BEGIN PRIVATE KEY-----\n${privateContents}\n`),
  }));
  await symlink(".env.local", join(directory, "resource.txt"));
  await assert.rejects(auditPublicFiles(directory), error => {
    assert.match(error.message, /\.env\.local.*private configuration/);
    assert.match(error.message, /bundle\.mjs.*possible GitHub token/);
    assert.match(error.message, /\[redacted filename\].*GitHub token in a filename/);
    assert.match(error.message, /starter\.zip!\/starter\/vector-school-pilot-scores \(1\)\.json.*learner export/);
    assert.match(error.message, /starter\.zip!\/starter\/README\.md.*possible private key/);
    assert.match(error.message, /resource\.txt.*symbolic link/);
    assert.ok(!error.message.includes(marker));
    assert.ok(!error.message.includes(privateContents));
    return true;
  });
});
