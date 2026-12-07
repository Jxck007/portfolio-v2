# Contact delivery configuration
Implemented static accessible form plus Vercel Node endpoint api/contact.mjs. Until configured, send is disabled with an honest explanation. Never report delivery success without a Resend accepted ID; accepted does not itself prove inbox receipt.

Required server-only deployment variables: CONTACT_ORIGIN (exact HTTPS origin), CONTACT_TO (owner-confirmed recipient), CONTACT_FROM (verified sending identity), RESEND_API_KEY, TURNSTILE_SECRET_KEY, UPSTASH_REDIS_REST_URL, UPSTASH_REDIS_REST_TOKEN. Public build variable PUBLIC_TURNSTILE_SITE_KEY. Do not commit values. Configure Turnstile allowed hostname and action contact. Upstash provides shared serverless rate limiting (5/hour/IP hash); endpoint fails closed when provider unavailable. No account or purchase was created.

Provider setup and free quotas must be confirmed in owner accounts before enabling. Confirm recipient, sender domain and public email/LinkedIn/resume with owner; those details are not invented. Test authorized delivery and verify actual inbox receipt. No delivery test has yet occurred.

Validation: exact Origin; JSON only; 12KB app limit; bounded fields; honeypot; CAPTCHA verification; distributed rate limit; fixed recipient; sanitized reply address; provider failure surfaced. API should be deployed at /api/contact under Vercel root portfolio-v2. Astro preview does not execute this endpoint.

Owner email now confirmed by the attached resume: jdnk007@gmail.com. LinkedIn and resume download integrated. Remaining delivery blockers are provider account/sender verification, server-only credentials, public CAPTCHA key and shared rate-limit configuration. Email and LinkedIn links work independently of the unconfigured form. Do not send test messages until provider configuration is ready; requested portfolio delivery testing authorizes one clearly labeled test to this owner recipient.
