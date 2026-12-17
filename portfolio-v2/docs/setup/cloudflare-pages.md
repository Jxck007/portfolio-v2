# Cloudflare Pages

Production: [jxcks.dev](https://jxcks.dev/)

The old `jxck.pages.dev` host should permanently redirect to the same path on `jxcks.dev`, preserving query parameters. Apply the host redirect only after the new deployment serves its canonical URLs and sitemap from the custom domain. If switching domains again, update the source metadata and redirect together while the custom domain is still under your control.

| Setting | Value |
| --- | --- |
| Git repository | `Jxck007/portfolio-v2` |
| Production branch | `main` |
| Root directory | `portfolio-v2` |
| Build command | `bun install --frozen-lockfile && bun run build` |
| Output directory | `dist` |
| Environment | `NODE_VERSION=22.23.4`, `BUN_VERSION=1.4.5`, `SKIP_DEPENDENCY_INSTALL=true` |

GitHub is the source of truth. After a push to `main`, check **Workers & Pages → jxck → Deployments** for that commit. If a Git build did not start, verify the repository connection and production-branch setting. If it failed, inspect the build log before retrying. Do not create another Pages project for a routine update.

The site is static. The contact form uses the existing Formspree form. To use a different approved Formspree form, set the public `PUBLIC_FORMSPREE_ENDPOINT` build variable and redeploy; do not add an API key. For résumé changes, follow the [README’s replacement steps](../../../README.md#update-the-résumé). Verify that the homepage’s **Resume PDF** link and the legacy PDF redirect still work after deploying.

`public/_headers` and `public/_redirects` are copied into the deployed output. Test an unknown route for HTTP 404 after changing routing.
