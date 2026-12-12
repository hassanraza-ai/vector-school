const scope = new URL(self.registration.scope);
const accountPath = new URL("account/", scope).pathname;
const certificatePath = new URL("certificates/", scope).pathname;
const cachePrefix = `vector-school-academy:${scope.pathname}:`;
const cacheName = cachePrefix + revision;

self.addEventListener("install", event => {
  event.waitUntil(caches.open(cacheName).then(cache =>
    cache.addAll(readingFiles.map(path => new URL(path, scope).href)),
  ));
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const stored = await caches.keys();
    await Promise.all(stored.filter(key => key.startsWith(cachePrefix) && key !== cacheName).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);

  if (request.method !== "GET" || url.origin !== scope.origin || !url.pathname.startsWith(scope.pathname)) return;
  if (url.pathname === accountPath || url.pathname.startsWith(certificatePath)) return;
  if (request.mode === "navigate") {
    event.respondWith((async () => {
      const cache = await caches.open(cacheName);
      try {
        const response = await fetch(request);
        if (response.ok) await cache.put(request, response.clone()).catch(() => {});
        return response;
      } catch {
        return await cache.match(request, { ignoreSearch: true })
          ?? new Response("Open this page online once to read it offline. Your saved lessons are available from the academy home.", {
            status: 503,
            headers: { "Content-Type": "text/plain; charset=utf-8" },
          });
      }
    })());
    return;
  }

  if (!readingFiles.includes(url.pathname.slice(scope.pathname.length))) return;
  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    return await cache.match(request) ?? fetch(request);
  })());
});
