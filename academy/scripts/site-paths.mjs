export const defaultBasePath = "/vector-school/academy";

const configured = process.env.ACADEMY_BASE_PATH || defaultBasePath;
if (configured !== "/" && !/^\/(?:[a-zA-Z0-9_-]+\/)*[a-zA-Z0-9_-]+\/?$/.test(configured)) {
  throw new Error("ACADEMY_BASE_PATH must be an absolute URL path such as /vector-school/academy or /academy.");
}

export const base = configured.replace(/\/?$/, "/");
const separator = base.lastIndexOf("/", base.length - 2);
export const school = base.slice(0, separator + 1);
export const previewDirectory = ".preview";
export const pagesDirectory = previewDirectory + school.replace(/\/$/, "");
