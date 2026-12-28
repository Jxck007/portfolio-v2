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

The feedback tab is separate from the contact form. Local and non-production
Cloudflare builds show a no-send demo. The Pages Function does not accept
submissions unless its runtime gate and both secrets are present. It also
requires a same-origin request and a fresh Turnstile token for `jxcks.dev`.

1. Verify `jxcks.dev` for sending in Resend. Keep incoming mail on Aster; do not
   enable Resend receiving or replace the apex MX. Use a domain-scoped,
   sending-only key.
2. Use a managed Turnstile site key for `jxcks.dev`. Set
   `PUBLIC_FEEDBACK_TURNSTILE_SITEKEY` as a production build variable. Set
   `FEEDBACK_TURNSTILE_SECRET` and `FEEDBACK_RESEND_KEY` as encrypted production
   Pages bindings. Do not commit them or set them in preview.
3. Apply a narrowly scoped rate limit to POST `/api/portfolio-feedback`.
   For a short controlled production smoke test, set the runtime
   `FEEDBACK_SMOKE_ENABLED=1` and build `PUBLIC_FEEDBACK_SMOKE=1` flags with
   both normal launch flags off. Redeploy and visit `/?feedback-test=1`.
   Normal visitors do not see the tab in this mode; the API only accepts
   anonymous feedback or the owner's test email. Verify one feedback reaches
   Aster and a thank-you from `hello@jxcks.dev` reaches the test inbox. Verify
   anonymous feedback sends no thank-you. Remove both smoke flags afterward.
4. Publish with runtime `FEEDBACK_SEND_ENABLED=1` and build
   `PUBLIC_FEEDBACK_ENABLED=1` only after the checks. Redeploy and test desktop
   and mobile. Disable the runtime gate immediately if delivery needs to stop;
   remove the public build flag and redeploy to hide the tab.

`node --test tests/smoke/feedback-delivery.test.mjs` runs delivery tests with
mocked provider calls. The ordinary Formspree contact form is unaffected.
