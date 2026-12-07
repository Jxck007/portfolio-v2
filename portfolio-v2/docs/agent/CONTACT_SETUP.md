# Contact delivery

- Provider: Formspree Free, owner supplied the public endpoint `https://formspree.io/f/xjyrkbzy`.
- Recipient configured and verified by the owner: `jdnk007@gmail.com`.
- No private credential, paid plan, custom server endpoint or public CAPTCHA key is required for this selected hosted path. The endpoint can be overridden with the public build variable `PUBLIC_FORMSPREE_ENDPOINT`.
- The contact UI posts multipart data and requests Formspree's JSON response. A native POST remains available without JavaScript. It uses a honeypot, browser validation, accessible sending/success/failure states, preserves input on failure and prevents duplicate submission. Success means Formspree accepted the message; it does not itself prove inbox delivery.
- The authorized test “JXCK Portfolio delivery test” received Formspree's HTTP 200 / `ok: true` response. The owner confirmed it arrived in the inbox. V2.2 retains the same endpoint; no repeat email was sent.
- Automated browser tests mock accepted, rejected and network-error responses. They do not send email.
- Provider-side spam protection, allowed-domain restrictions, quota and notification settings are owned by the Formspree account and were not independently inspected. Configure/confirm those in Formspree before broad publicity; no CAPTCHA or rate-limit protection is claimed by this implementation.
- The project also contains an optional `/api/contact` server route for a separately configured provider. It is not the active path and must not be enabled without its documented server-only secrets and origin/rate-limit controls.

## Public contact details

- Email: `jdnk007@gmail.com`
- LinkedIn and resume URLs are read from the owner-approved resume and are published by the portfolio.
- GitHub profile: `https://github.com/Jxck007`
