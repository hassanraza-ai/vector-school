export function academyUrl(path = "") {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return path ? `${base}/${path}/` : `${base}/`;
}

export function originalSchoolUrl() {
  const home = academyUrl();
  return home.slice(0, home.lastIndexOf("/", home.length - 2) + 1) || "/";
}
