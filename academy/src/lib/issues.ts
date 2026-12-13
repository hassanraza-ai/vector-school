// The five forms live on the repository's default branch and are shared by
// preview and release builds. Only public curriculum context belongs here.
export function academyIssue(
  form: "content" | "project" | "accessibility" | "proposal" | "showcase-removal",
  title: string,
  fields: Record<string, string> = {},
) {
  const url = new URL("https://github.com/hassanraza-ai/vector-school/issues/new");
  url.searchParams.set("title", title);
  url.searchParams.set("template", `academy-${form}.yml`);
  for (const [key, value] of Object.entries(fields)) url.searchParams.set(key, value);
  return url.href;
}

export function academyProjectIssue(title: string) {
  return academyIssue("project", `Academy project · ${title}`, { project: title });
}
