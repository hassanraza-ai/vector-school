import { sourceRegister } from "../src/lib/source-register.ts";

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
  const registered = Object.entries(sourceRegister);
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
