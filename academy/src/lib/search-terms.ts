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
  // Keep the literal query prominent when the index grows. A lesson matching
  // several equivalent terms is stronger evidence than a passing mention.
  const [literal, ...alternatives] = lists;
  if (!literal) return [];
  const synonymIds = alternatives.map(results => new Set(results.map(item => item.id)));
  const support = (item: T) => synonymIds.filter(ids => ids.has(item.id)).length;
  const ranked = [[...literal].sort((a, b) => support(b) - support(a)), ...alternatives];
  const seen = new Set<string>();
  const blended: T[] = [];
  const depth = Math.max(0, ...lists.map(items => items.length));
  for (let index = 0; index < depth && blended.length < limit; index++) {
    for (const list of ranked) {
      const item = list[index];
      if (!item || seen.has(item.id)) continue;
      seen.add(item.id);
      blended.push(item);
      if (blended.length === limit) break;
    }
  }
  return blended;
}
