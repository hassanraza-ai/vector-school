import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  output: "static",
  base: process.env.ACADEMY_BASE_PATH || "/vector-school/academy",
  trailingSlash: "always",
  integrations: [mdx(), react()],
  vite: { plugins: [tailwindcss()] },
});
