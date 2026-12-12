import { readdir, readFile } from "node:fs/promises";
import { basename, extname, join, relative } from "node:path";
import { unzipSync } from "fflate";

const privateFile = /^(?:\.git|\.env(?:\.(?!(?:example|sample|template)$).+)?|\.netrc|\.npmrc|\.pypirc|id_(?:rsa|dsa|ecdsa|ed25519)|.+\.(?:key|p12|pfx))$/i;
const learnerExport = /^(?:vector-school-(?:academy-progress|progress(?:-\d{4}-\d{2}-\d{2})?|pilot-scores|study-counts|lab-study)|[a-z0-9-]+-self-assessment)(?: \(\d+\))?\.json$/i;
const textExtension = /\.(?:html?|css|[cm]?js|json|map|svg|webmanifest|mdx?|txt|csv|tsv|ya?ml|toml|xml|ini|cfg|pem|py|ipynb|sh)$/i;
const credentials = [
  ["private key", /-----BEGIN (?:[A-Z0-9]+ ){0,4}PRIVATE KEY-----/],
  ["GitHub token", /\b(?:gh[pousr]_[a-zA-Z0-9]{36}|github_pat_[a-zA-Z0-9_]{82})\b/],
  ["AWS access key ID", /\b(?:AKIA|ASIA)[A-Z0-9]{16}\b/],
  ["OpenAI API key", /\bsk-(?:proj|svcacct)-[A-Za-z0-9_-]{40,}/],
];

function credentialType(text) {
  return credentials.find(([, pattern]) => pattern.test(text))?.[0];
}

function pathIssue(path) {
  const credential = credentialType(path);
  if (credential) return `${credential} in a filename`;
  const parts = path.split(/[\\/]/);
  if (parts.some(part => privateFile.test(part))) return "private configuration or key filename";
  if (learnerExport.test(parts.at(-1))) return "learner export filename";
}

function isText(path) {
  return textExtension.test(path) || /(?:^|[\\/])(?:Dockerfile|Makefile|LICENSE|README|\.env\.(?:example|sample|template))$/i.test(path);
}

export async function auditPublicFiles(directory) {
  const issues = [];
  const report = (path, reason) => {
    const location = credentialType(path) ? "[redacted filename]" : JSON.stringify(path);
    issues.push(`${location}: ${reason}`);
  };
  const scanText = (path, contents) => {
    const credential = credentialType(contents.toString("utf8"));
    if (credential) report(path, `possible ${credential}`);
  };

  const entries = await readdir(directory, { recursive: true, withFileTypes: true });
  for (const entry of entries) {
    const filename = join(entry.parentPath, entry.name);
    const path = relative(directory, filename);
    const reason = pathIssue(path);
    if (reason) {
      report(path, reason);
    } else if (entry.isSymbolicLink()) {
      report(path, "symbolic link in the public artifact");
    } else if (entry.isFile() && isText(path)) {
      scanText(path, await readFile(filename));
    } else if (entry.isFile() && extname(path).toLowerCase() === ".zip") {
      const archive = await readFile(filename);
      try {
        const contents = unzipSync(archive, {
          filter({ name }) {
            const embeddedIssue = pathIssue(name);
            if (embeddedIssue) report(`${path}!/${name}`, embeddedIssue);
            return !embeddedIssue && isText(name);
          },
        });
        for (const [name, data] of Object.entries(contents)) scanText(`${path}!/${name}`, Buffer.from(data));
      } catch {
        report(path, "ZIP contents could not be audited");
      }
    }
  }
  if (issues.length) throw new Error(`Potential sensitive material in ${basename(directory)}:\n${issues.join("\n")}`);
}
