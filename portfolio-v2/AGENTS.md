# Portfolio maintenance

Start with the [repository README](../README.md) and [architecture notes](ARCHITECTURE.md). Work inside this app; keep the pinned Bun lockfile and Cloudflare Pages build settings intact.

- Preserve the editorial palette, current desktop and touch artwork behavior, reduced-motion fallbacks, and accessible navigation.
- Use public project evidence. Do not invent credentials, deployments, or production usage. Never commit credentials or private project data.
- Keep the download at `public/documents/resume.pdf`; preserve the old redirect. Keep Formspree as the static contact integration.
- Run `bun run qa` after changing behavior. Mock form submissions in tests. Do not send test mail or alter deployment settings without authorization.
