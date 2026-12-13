import { readFile, stat } from "node:fs/promises";
import { gzipSync } from "node:zlib";
import { createServer } from "node:http";
import { resolve, sep } from "node:path";
import { base, school, previewDirectory } from "../scripts/site-paths.mjs";

export { base, school };
const contentTypes = {
  html: "text/html", js: "text/javascript", mjs: "text/javascript", css: "text/css", svg: "image/svg+xml",
  csv: "text/csv", md: "text/markdown", py: "text/plain", txt: "text/plain",
  webmanifest: "application/manifest+json", wasm: "application/wasm", woff2: "font/woff2",
};

export async function servePreview(directory = previewDirectory, { gzipScripts = false } = {}) {
  const preview = resolve(directory);
  let responsive = true;
  const server = createServer(async (request, response) => {
    if (!responsive) {
      request.socket.destroy();
      return;
    }
    const url = new URL(request.url, "http://localhost");
    const suffix = url.pathname.endsWith("/") ? "index.html" : "";
    const file = resolve(preview, url.pathname.slice(1) + suffix);
    if ((!url.pathname.startsWith(school) && url.pathname !== school.slice(0, -1)) || !file.startsWith(preview + sep)) {
      response.writeHead(404).end();
      return;
    }

    try {
      if (!suffix && (await stat(file)).isDirectory()) {
        response.writeHead(301, { Location: url.pathname + "/" + url.search }).end();
        return;
      }
      const body = await readFile(file);
      const extension = file.split(".").at(-1);
      const headers = { "Content-Type": contentTypes[extension] || "application/octet-stream" };
      if (gzipScripts && extension === "js" && request.headers["accept-encoding"]?.split(/,\s*/).includes("gzip")) {
        response.writeHead(200, { ...headers, "Content-Encoding": "gzip", Vary: "Accept-Encoding" }).end(gzipSync(body));
      } else {
        response.writeHead(200, headers).end(body);
      }
    } catch {
      if (url.pathname.startsWith(base) && request.headers["sec-fetch-mode"] === "navigate") {
        try {
          const page = await readFile(resolve(preview, base.slice(1), "404.html"));
          response.writeHead(404, { "Content-Type": contentTypes.html }).end(page);
          return;
        } catch {}
      }
      response.writeHead(404).end();
    }
  });

  await new Promise((resolveListening, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", resolveListening);
  });
  let closing;
  return {
    home: `http://127.0.0.1:${server.address().port}${base}`,
    disconnect: () => { responsive = false; },
    close: () => closing ??= new Promise((resolveClosing, reject) => {
      server.close(error => error ? reject(error) : resolveClosing());
    }),
  };
}
