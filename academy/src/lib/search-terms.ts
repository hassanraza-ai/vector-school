const objectiveTerms = ["objective", "loss", "cost"];

export function searchAlternatives(value: string) {
  const query = value.trim().replace(/\s+/g, " ");
  if (!query) return [];
  return [...new Set([query.toLowerCase(), ...objectiveTerms.map(term =>
    query.toLowerCase().replace(/\b(?:objective|loss|cost)\b/g, term),
  )])];
}
