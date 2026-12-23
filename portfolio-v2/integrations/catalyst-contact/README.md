# Optional Catalyst contact mail adapter (not deployed)

The current static portfolio keeps its existing Formspree action and delivery. This directory is independent staging code for a future migration. It is NOT deployed by Astro and does not create API routes, change DNS, enable a sender, or send a message by itself. The Aster mailbox remains the inbox for hello@jxcks.dev.

## Intended behavior
- A validated visitor inquiry goes only to the fixed owner mailbox, hello@jxcks.dev, with a validated reply-to. No arbitrary recipients, subjects or headers.
- Only after the provider accepts the owner message, send a fixed, short thank-you from the same verified address to the visitor. No visitor input is echoed in the acknowledgment.
- Exact origin, JSON-only, content limit, input validation, honeypot, and successful server-side Cloudflare Turnstile verification with the exact hostname/action are required.
- One reservation per normalized email per UTC day; atomic unique keys limit reservations to 40 per UTC month (up to 80 outgoing messages), leaving nominal headroom below the published 100/month free allowance. Other services may consume that allowance; check the account's actual terms and usage before enabling.
- An unknown storage or send outcome is not retried automatically. Review retained intake state; do not claim inbox delivery from an API acceptance response.

## Test locally
From portfolio-v2 run:
```sh
node --test integrations/catalyst-contact/handler.test.cjs
```
These tests use mocked storage, challenge and transport, including the HTTP entry point. No network mail is sent.

## Provision deliberately, only after account authorization
1. Create a dedicated Catalyst development project and a Node 24 Advanced I/O function using the official CLI/console. Copy index.cjs to the generated entry point (index.js if required by the generated configuration), and handler.cjs alongside it. Install official SDK packages in that function: `npm install --save-exact @zcatalyst/auth @zcatalyst/datastore @zcatalyst/mail`. Keep its generated configuration and lockfile private. Verify supported SDK versions in the actual project.
2. Create the private, admin-only DataStore table ContactIntake. The following exact column names and types are required:
   - BudgetMonth, mandatory Var Char (7)
   - BudgetSlot, mandatory UNIQUE Var Char (10)
   - DedupKey, mandatory UNIQUE Var Char (64)
   - State, mandatory Var Char (32)
   - Payload, mandatory encrypted Text (mark as PII; restrict access, no public read)
   Unique constraints are mandatory for concurrency safety; do not enable if the server does not enforce them. Verify the actual table query, constraint and row update behavior in the development project.
3. Create a Turnstile widget restricted to jxcks.dev, with client action portfolio_contact. Configure the secret as CONTACT_TURNSTILE_SECRET privately in the development function. Configure CONTACT_DEDUPE_SECRET privately with a randomly generated stable high-entropy secret, at least 32 characters. Keep secrets out of frontend bundles, Git, screenshots and logs. Changing the dedupe secret invalidates daily deduplication; rotate only with an explicit migration plan.
4. Verify sender/domain in Catalyst CloudScale Mail and prove authorization to use hello@jxcks.dev. Keep Aster's existing MX intact; do not replace SPF or DKIM blindly. If another sending provider requires records, review exact requirements and merge SPF correctly, add its separate DKIM selector and verify DMARC alignment. No DNS edit is part of this PR.
5. Configure only the development integration when all controls above are verified. CONTACT_INTEGRATION_ENABLED=yes is opt-in, and absent by default. With owner authorization, conduct a controlled inbox round-trip to an approved test address. Verify both receipt in Aster and receipt of the thank-you with passing SPF, DKIM and DMARC; check API acceptance shape. Test duplicate, concurrency, payload limit and rejected challenge against the actual function. Re-disable after test.
6. Only then propose a separate frontend switch. Add the Turnstile public site key and action portfolio_contact to the existing ContactForm; send the validated JSON fields shown by the handler and tests. Update CSP connect-src only for the actual endpoint, or use a same-origin proxy. Update the privacy notice for Zoho/Turnstile and retention. Test keyboard/mobile, timeout, 409/429/503 and animation recovery. Do not submit to two providers concurrently. Keep a documented rollback to the existing Formspree endpoint.

## Owner-only operations
The retained encrypted payload permits manual reconciliation of ambiguous sends. Review failed/uncertain records, never retry automatically. Minimize retention: remove inquiry payload after 30 days, retaining only necessary reservation metadata during the budget period; do not delete current-month quota rows. Restrict access and never log raw submissions, secrets, or provider errors. Confirm retention controls before production.

## Official documentation
- [Catalyst auth in a Node function](https://docs.catalyst.zoho.com/en/sdk/javascript/v1/auth-config/node-consideration/)
- [Catalyst datastore query](https://docs.catalyst.zoho.com/en/sdk/javascript/v1/cloudscale/datastore/query-datastore/)
- [Catalyst row insertion](https://docs.catalyst.zoho.com/en/sdk/javascript/v1/cloudscale/datastore/insert-rows/)
- [Catalyst row update](https://docs.catalyst.zoho.com/en/sdk/javascript/v1/cloudscale/datastore/update-rows/)
- [Catalyst columns](https://docs.catalyst.zoho.com/en/cloud-scale/help/data-store/columns/)
- [Catalyst mail](https://docs.catalyst.zoho.com/en/sdk/javascript/v1/cloudscale/mail/send-email/)
- [Catalyst free tier](https://catalyst.zoho.com/free-tier/)
- [Turnstile server validation](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/)

The provider is not yet authenticated or verified for this project. The current live portfolio and mailbox are unchanged.
