import react from "@astrojs/react";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://jxck.pages.dev",
  output: "static",
  integrations: [react()],
  server: { host: "127.0.0.1", port: 4321 },
});
