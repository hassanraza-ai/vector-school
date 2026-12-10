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

export function blendSearchResults<T extends { id: string }>(lists: T[][], limit: number) {
  const seen = new Set<string>();
  const blended: T[] = [];
  const depth = Math.max(0, ...lists.map(items => items.length));
  for (let index = 0; index < depth && blended.length < limit; index++) {
    for (const list of lists) {
      const item = list[index];
      if (!item || seen.has(item.id)) continue;
      seen.add(item.id);
      blended.push(item);
      if (blended.length === limit) break;
    }
  }
  return blended;
}
