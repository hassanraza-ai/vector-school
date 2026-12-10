import { useState, type SubmitEvent } from "react";
import { pagefindQuery, searchAlternatives } from "../lib/search-terms";
import { academyUrl } from "../lib/routes";

type SearchResult = { url: string; excerpt: string; meta: { title?: string } };
type SearchIndex = {
  options(options: { baseUrl: string }): Promise<void>;
  search(query: string): Promise<{ results: Array<{ id: string; data(): Promise<SearchResult> }> }>;
};

let indexPromise: Promise<SearchIndex> | undefined;

function loadIndex() {
  indexPromise ??= (async () => {
    const path = `${academyUrl()}pagefind/pagefind.js`;
    const index: SearchIndex = await import(/* @vite-ignore */ path);
    await index.options({ baseUrl: academyUrl() });
    return index;
  })().catch(error => {
    indexPromise = undefined;
    throw error;
  });
  return indexPromise;
}

export default function SearchBox() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function search(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const alternatives = searchAlternatives(query);
    if (alternatives.length === 0 || busy) return;
    setBusy(true);
    setResults([]);
    setMessage("Searching…");

    try {
      const index = await loadIndex();
      const matches = new Map<string, Awaited<ReturnType<SearchIndex["search"]>>["results"][number]>();
      for (const term of alternatives) {
        for (const result of (await index.search(pagefindQuery(term))).results.slice(0, 12)) {
          if (!matches.has(result.id)) matches.set(result.id, result);
        }
      }
      const first = await Promise.all([...matches.values()].slice(0, 12).map(result => result.data()));
      const linked = first.filter(result => {
        const address = new URL(result.url, window.location.origin);
        return address.origin === window.location.origin && address.pathname.startsWith(academyUrl());
      });
      setResults(linked);
      if (linked.length === 0) setMessage("No matching lessons, glossary entries, or projects. Try another term.");
      else setMessage(`${linked.length === 12 ? "First " : ""}${linked.length} ${linked.length === 1 ? "result" : "results"}.`);
    } catch {
      setMessage("Search is unavailable. You can browse the learning paths, glossary, or projects.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <form role="search" onSubmit={search} className="academy-search">
        <label htmlFor="search-query">Search the academy</label>
        <div className="button-row">
          <input id="search-query" type="search" value={query} onChange={event => setQuery(event.currentTarget.value)} />
          <button type="submit" disabled={busy || query.trim() === ""}>Search</button>
        </div>
      </form>
      <p role="status">{message}</p>
      <ul className="search-results">
        {results.map(result => (
          <li key={result.url}>
            <a href={result.url}>{result.meta.title ?? result.url}</a>
            <p>{new DOMParser().parseFromString(result.excerpt, "text/html").body.textContent}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
