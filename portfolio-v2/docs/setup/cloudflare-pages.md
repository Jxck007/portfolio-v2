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

### Optional feedback tab

The home page has a small, Day 20–inspired feedback tab separate from the
original contact form. Local dev and non-production Cloudflare builds show a
mock flow; they do not post feedback or send email, even if a production
endpoint is present. In production the tab is hidden until a distinct
`PUBLIC_FEEDBACK_FORMSPREE_ENDPOINT` is configured.

Before enabling:

1. Create a separate Formspree feedback form. Verify its notification recipient
   `hello@jxcks.dev` in Aster Mail, restrict submission origins to the live
   portfolio, and enable provider-side spam protection. Set the dedicated
   Formspree endpoint in the production build settings only.
2. If the plan supports Formspree Auto Response, configure it for submissions
   with the optional `email` field, using a fixed subject and text. Authenticate
   the sending domain and verify the actual **From** address on an approved
   controlled delivery test; using a From display name or Reply-To alone is not
   equivalent. Do not replace the Aster MX or enable a mailbox-wide responder.
3. Verify that a controlled submission is delivered once to the Aster inbox
   and one acknowledgement arrives from `hello@jxcks.dev`. Also verify that
   anonymous feedback generates no acknowledgement, the ordinary contact form
   still works, and the privacy notice reflects the separate route. Do not
   enable email promises before checking these outcomes.

Only the category, message, optional email, and page path are posted. The
widget does not collect query strings, viewport dimensions, or browser details.
Removing the production endpoint hides the tab at the next deploy.
