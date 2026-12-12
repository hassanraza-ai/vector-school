export function academyIssue(
  form: "content" | "project" | "accessibility" | "proposal" | "showcase-removal",
  title: string,
  fields: Record<string, string>,
  draft: string,
  release = import.meta.env.ACADEMY_RELEASE_BUILD === "1",
) {
  const url = new URL("https://github.com/hassanraza-ai/vector-school/issues/new");
  url.searchParams.set("title", title);
  if (release) {
    url.searchParams.set("template", `academy-${form}.yml`);
    for (const [key, value] of Object.entries(fields)) url.searchParams.set(key, value);
  } else {
    url.searchParams.set("body", draft);
  }
  return url.href;
}

export function academyProjectIssue(title: string, release?: boolean) {
  return academyIssue(
    "project",
    `Academy project · ${title}`,
    { project: title },
    `## Capstone\n${title}\n\n## Public repository or write-up\n\n## Evidence and limits\n\n## Optional showcase\nContact me here about featuring this work? No\n`,
    release,
  );
}
