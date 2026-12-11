import react from "@astrojs/react";
import { defineConfig } from "astro/config";
import { canonicalOrigin } from "./src/data/seo.ts";

export default defineConfig({
  site: canonicalOrigin,
  output: "static",
  integrations: [react()],
  server: { host: "127.0.0.1", port: 4321 },
});
