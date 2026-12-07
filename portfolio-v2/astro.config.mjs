import mdx from "@astrojs/mdx";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://portfolio-beta-green-89.vercel.app",
  output: "static",
  integrations: [react(), mdx()],
  vite: { plugins: [tailwindcss()] },
  server: { host: "127.0.0.1", port: 4321 },
});
