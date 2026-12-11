import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  output: "static",
  base: process.env.ACADEMY_BASE_PATH || "/vector-school/academy",
  trailingSlash: "always",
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
