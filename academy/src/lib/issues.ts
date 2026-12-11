export function academyIssue(
  form: "content" | "project" | "accessibility" | "proposal",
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
