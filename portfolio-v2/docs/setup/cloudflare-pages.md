# Cloudflare Pages

Production: https://jxck-portfolio.pages.dev/

- Git repository: `Jxck007/portfolio-v2`, production branch `main`.
- Root directory: `portfolio-v2` · Output: `dist`.
- Build: `bun install --frozen-lockfile && bun run build`.
- Build variables: `NODE_VERSION=22.23.4`, `BUN_VERSION=1.4.5`, `SKIP_DEPENDENCY_INSTALL=true`. Automatic preview deployments are disabled for the initial cutover.
- This is a static deployment. The contact form uses its existing Formspree endpoint. The optional Vercel-specific server handler is not deployed.
- `public/_headers` and `public/_redirects` preserve the production security headers and legacy case-study redirects. Astro emits `404.html` and the sitemap with the production origin.
- To retire the old deployment, update any public links first. The Vercel project remains untouched during validation of the new origin.

[Cloudflare Pages build configuration](https://developers.cloudflare.com/pages/configuration/build-configuration/)
