import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";
import { base } from "./scripts/site-paths.mjs";

export default defineConfig({
  output: "static",
  base,
  trailingSlash: "always",
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "base-uri 'none'",
        "form-action 'self'",
        "frame-src 'none'",
        "img-src 'self' data:",
        "object-src 'none'",
      ],
      // Pagefind compiles its local WebAssembly index engine in the browser.
      scriptDirective: { resources: ["'self'", "'wasm-unsafe-eval'"] },
      styleDirective: { resources: ["'self'", { resource: "'unsafe-inline'", kind: "attribute" }] },
    },
  },
  integrations: [mdx(), react()],
  vite: {
    plugins: [
      tailwindcss(),
      {
        name: "academy-browser-licenses",
        configEnvironment(environment) {
          if (environment === "client") {
            return { build: { license: { fileName: "licenses/browser-dependencies.md" } } };
          }
        },
      },
    ],
    define: {
      "import.meta.env.ACADEMY_RELEASE_BUILD": JSON.stringify(process.env.ACADEMY_RELEASE_BUILD ?? ""),
    },
  },
});
