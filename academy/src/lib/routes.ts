export function academyUrl(path = "") {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return path ? `${base}/${path}/` : `${base}/`;
}
