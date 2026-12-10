const objectiveTerms = ["objective", "loss", "cost"];

export function searchAlternatives(value: string) {
  const query = value.trim().replace(/\s+/g, " ");
  if (!query) return [];
  return [...new Set([query.toLowerCase(), ...objectiveTerms.map(term =>
    query.toLowerCase().replace(/\b(?:objective|loss|cost)\b/g, term),
  )])];
}

export function pagefindQuery(term: string) {
  // Pagefind's exact mode keeps prefix matching but avoids falling back to a single letter.
  return /^[\p{L}\p{N}]+$/u.test(term) ? `"${term}"` : term;
}
