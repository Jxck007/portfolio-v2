import mdx from "@astrojs/mdx";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://jxck-portfolio.pages.dev",
  output: "static",
  integrations: [react(), mdx()],
  vite: { plugins: [tailwindcss()] },
  server: { host: "127.0.0.1", port: 4321 },
});
