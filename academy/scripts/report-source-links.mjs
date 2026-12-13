import { sourceRegister } from "../src/lib/source-register.ts";

// Supporting documentation, tools and license links outside the lesson register.
// Never fetch links supplied by learners, prefilled forms, or private URLs.
export const supportingLinks = {
  repository: "https://github.com/hassanraza-ai/vector-school",
  license: "https://github.com/hassanraza-ai/vector-school/blob/main/LICENSE",
  reporting: "https://docs.github.com/en/communities/maintaining-your-safety-on-github/reporting-abuse-or-spam",
  python: "https://www.python.org/downloads/",
  trainingNotebook: "https://colab.research.google.com/github/hassanraza-ai/vector-school/blob/6d39e5f6af1452eb220159468b680e282dd95ae0/academy/public/starters/stripe-training.ipynb",
  interpreter: "https://docs.python.org/3/tutorial/interpreter.html",
  pyodide: "https://github.com/pyodide/pyodide/releases/tag/314.0.8",
  pyodideLicense: "https://github.com/pyodide/pyodide/blob/314.0.8/LICENSE",
  numpyIndexing: "https://numpy.org/doc/2.2/user/basics.indexing.html",
  pytorchGraph: "https://docs.pytorch.org/tutorials/beginner/blitz/autograd_tutorial.html",
  stanfordKernels: "https://web.stanford.edu/class/stats202/notes/Support-vector-machines/Kernels.html",
};

export async function checkSource(url, request = fetch) {
  const options = { method: "HEAD", signal: AbortSignal.timeout(12_000) };
  try {
    let response = await request(url, options);
    if ([403, 404, 405, 501].includes(response.status)) {
      response = await request(url, { ...options, method: "GET" });
      await response.body?.cancel().catch(() => {});
    }
    const outcome = response.ok ? "reachable" :
      [404, 410].includes(response.status) ? "missing" : "manual-check";
    return { outcome, status: response.status };
  } catch {
    return { outcome: "manual-check", status: null };
  }
}

if (import.meta.main) {
  const registered = [
    ...Object.entries(sourceRegister),
    ...Object.entries(supportingLinks).map(([name, url]) => [`support-${name}`, { url }]),
  ];
  const results = [];
  while (registered.length) {
    const batch = registered.splice(0, 3);
    results.push(...await Promise.all(batch.map(async ([id, { url, nextReview }]) => ({
      id, url, nextReview, ...await checkSource(url),
    }))));
  }
  console.log(JSON.stringify({ checkedOn: new Date().toISOString().slice(0, 10), results }, null, 2));
  if (results.some(result => result.outcome === "missing")) process.exitCode = 1;
}
