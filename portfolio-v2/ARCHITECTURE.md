# Architecture

- Astro builds a static site. React islands are limited to interactive components such as the portrait, wordmark, logo tracks, project folder, and contact lighting. Navigation, experience, project links, and the résumé are present in HTML.
- OGL powers the desktop portrait reveal; static imagery and touch and reduced-motion paths avoid a required WebGL context. GSAP orchestrates the opening and contact-button feedback.
- Project data lives in `src/data/projects.ts`. Astro produces current project case studies and a sitemap. The homepage preserves the three featured projects and offers a plain crawlable list of the remaining published cases. Technical articles are Markdown in `src/content/articles/`, and published articles link back to related cases. Legacy project URLs redirect to their source repositories. Private projects are represented by sanitized architectural notes rather than access links or source repository URLs.
- The contact form submits to Formspree. Validation, an abort timeout, accessible status feedback, and the native form path do not require a server maintained by this repository.
- Cloudflare Pages builds the `portfolio-v2/` directory and serves `dist/`. See [deployment and content updates](docs/setup/cloudflare-pages.md).
