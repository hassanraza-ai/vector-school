import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";
import { base } from "./scripts/site-paths.mjs";
import { accountAuthChunkName, readAccountAuthConfig } from "./src/lib/account-auth-config.mjs";

const accountAuth = readAccountAuthConfig(process.env.ACADEMY_SUPABASE_URL, process.env.ACADEMY_SUPABASE_PUBLISHABLE_KEY);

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
        "child-src 'none'",
        "worker-src 'self'",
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
      {
        name: "academy-account-auth-chunk",
        configEnvironment(environment) {
          if (environment === "client" && accountAuth) {
            return {
              build: {
                rolldownOptions: {
                  output: { codeSplitting: { groups: [
                    { name: accountAuthChunkName, test: /(?:[/\\]@supabase[/\\]|[/\\]account-auth-client\.ts$)/ },
                  ] } },
                },
              },
            };
          }
        },
      },
    ],
    define: {
      "import.meta.env.ACADEMY_RELEASE_BUILD": JSON.stringify(process.env.ACADEMY_RELEASE_BUILD ?? ""),
      "import.meta.env.ACADEMY_ACCOUNT_AUTH": JSON.stringify(accountAuth ?? null),
    },
  },
});
