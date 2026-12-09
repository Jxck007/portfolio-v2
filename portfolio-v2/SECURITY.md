# Security

Report a portfolio issue privately to the contact address on [jxck.pages.dev](https://jxck.pages.dev/#contact). Do not post secrets, private messages, or personal records in a GitHub issue.

- The application is static. Formspree accepts the contact form; its public endpoint is not a credential. Browser responses are used to confirm acceptance, not inbox delivery.
- Cloudflare Pages serves headers from `public/_headers`, including form destination restrictions, frame protection, and browser permissions restrictions. There is no custom API or server credential required.
- GitHub Actions run secret, dependency, and shell-script checks. Use `bash scripts/install-security-tools.sh && bash scripts/security.sh` from the app directory on Linux x86-64 to run the pinned tools locally.
- Treat everything in `public/` as public, including the PDF and project images. Commit neither credentials nor private screenshots or client data.
