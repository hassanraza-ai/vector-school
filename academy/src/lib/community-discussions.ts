const repository = "hassanraza-ai/vector-school";
const repoId = "R_kgDOWLc2nQ";
const discussionsUrl = `https://github.com/${repository}/discussions`;
export const giscusOrigin = "https://giscus.app";

const topics = [
  ["questions", "Questions and answers"],
  ["showcase", "Project showcase"],
  ["studyGroups", "Study groups"],
  ["corrections", "Content corrections"],
] as const;
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

// Set ACADEMY_DISCUSSIONS at build time after enabling Discussions, installing giscus,
// and confirming the public discussion number and four category slugs in this repository.
export function readCommunityDiscussions(setting: string | undefined) {
  if (!setting) return;

  let config: unknown;
  try {
    config = JSON.parse(setting);
  } catch {
    return;
  }
  if (!isObject(config) || Object.keys(config).length !== 2) return;
  const { discussionNumber, categories } = config;
  if (typeof discussionNumber !== "number" || !Number.isSafeInteger(discussionNumber) || discussionNumber < 1
    || !isObject(categories) || Object.keys(categories).length !== topics.length) return;

  const links = [];
  const slugs = new Set<string>();
  for (const [key, label] of topics) {
    const slug = categories[key];
    if (typeof slug !== "string" || slug.length > 80 || !slugPattern.test(slug) || slugs.has(slug)) return;
    slugs.add(slug);
    links.push({ label, href: `${discussionsUrl}/categories/${slug}` });
  }

  // Number mapping targets a discussion that already exists.
  const widget = new URL("/en/widget", giscusOrigin);
  widget.search = new URLSearchParams({
    repo: repository,
    repoId,
    number: String(discussionNumber),
    reactionsEnabled: "0",
    emitMetadata: "0",
    theme: "preferred_color_scheme",
  }).toString();

  return { links, discussion: `${discussionsUrl}/${discussionNumber}`, widget: widget.href };
}
