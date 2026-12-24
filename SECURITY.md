# Security

Report a portfolio issue privately to the contact address on [jxcks.dev](https://jxcks.dev/#contact). Do not post secrets, private messages, or personal records in a GitHub issue.

- The application is static. Formspree accepts the contact form; its public endpoint is not a credential. Browser responses are used to confirm acceptance, not inbox delivery.
- Cloudflare Pages serves headers from `public/_headers`, including form destination restrictions, frame protection, and browser permissions restrictions. There is no custom API or server credential required.
- GitHub Actions run secret, dependency, and shell-script checks. Use `bash scripts/install-security-tools.sh && bash scripts/security.sh` from the app directory on Linux x86-64 to run the pinned tools locally.
- Treat everything in `public/` as public, including the PDF and project images. Commit neither credentials nor private screenshots or client data.

## Temporary dependency resolution (2026-12-24)

The dependency scans identified six advisories in `domutils@3.2.2`, including high-severity [CVE-2026-145164](https://github.com/advisories/GHSA-67qx-9g9r-35qr) and [CVE-2026-145165](https://github.com/advisories/GHSA-42h4-gpjh-8xhf). The fixed version is 4.1.0 or later. The original resolved chain is Astro 7.4.14 → SVGO 4.1.0 → css-select 6.0.0 → domutils 3.2.2.

The added scoped overrides constrain SVGO to css-select 7.0.0 and css-select to domutils 4.1.2. SVGO 4.1.0 declares css-select ^6, so this is an out-of-range, temporary compatibility override, not an upstream-supported upgrade. Its dependent package changes are confined to this selector/parser chain. The minimum Node version of the updated packages is compatible with the pinned CI version. Do not copy this override to unrelated apps.

Remove the two overrides when a released compatible SVGO/Astro dependency chain selects a patched domutils version natively; regenerate the Bun lockfile, run the pinned security suite, compare SVG rendering and run `bun run qa` before merging. If the override causes a regression, keep the last verified production build, revert these two overrides and their lockfile changes, and investigate a supported replacement; do not redeploy a known-vulnerable lock solely to force a green build.
