import { publishedTranslations } from "./translations";

// Read once for the static build. Drafts never enter the route list.
export const translations = publishedTranslations();
