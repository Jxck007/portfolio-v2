# JXCK Portfolio

Jegadeesh Nandakumar’s portfolio for DevOps, cloud infrastructure, and automation. The site includes engineering case studies, including IGRIS Cinema, the DevSecOps & Reliability Lab, Portfolio Cloud Delivery, Release Desk, earlier application and learning experiments, and technical writing, along with a résumé and contact form.

**[Live portfolio](https://jxcks.dev/)** · **[Download résumé](https://jxcks.dev/documents/resume.pdf)**

[![JXCK homepage preview: “Building systems that ship” beside a portrait](docs/media/portfolio-cover.png)](https://jxcks.dev/)

## Run locally

The app is in `portfolio-v2/`. Use Node.js 22.23.4 or later and Bun 1.4.5.

```sh
cd portfolio-v2
bun install --frozen-lockfile --ignore-scripts
bun run dev
```

Astro serves the site at `http://127.0.0.1:4321`. The site builds to static HTML, CSS, and assets; WebGL and animation enhance the page without being required for its core content.

## Update the résumé

1. Open [`portfolio-v2/public/documents/`](https://github.com/Jxck007/portfolio-v2/tree/main/portfolio-v2/public/documents) in GitHub.
2. Choose **Add file → Upload files**. Upload your new PDF named exactly **`resume.pdf`** in that folder. You are replacing a public file, so remove anything you do not want published and check its links before uploading.
3. Commit to `main`, or open and merge a pull request if GitHub requires one. Wait for the `jxck` Cloudflare Pages production deployment to succeed.
4. Reopen [`jxcks.dev/documents/resume.pdf`](https://jxcks.dev/documents/resume.pdf) in a private window to verify the new copy.

No code change is needed. Astro copies files in `public/` into the deployment as-is. The contact section links to `/documents/resume.pdf` with the browser’s `download` attribute, so the button downloads the PDF with the same filename. The direct URL also opens in a browser. This updates the website, not PDFs already sent to employers.

## Maintain the site

| Change | Location |
| --- | --- |
| Homepage, layout, theme | [`portfolio-v2/src/`](portfolio-v2/src/) |
| Project descriptions and sources | [`projects.ts`](portfolio-v2/src/data/projects.ts) |
| Social preview, images, résumé, redirects | [`portfolio-v2/public/`](portfolio-v2/public/) |
| Build, deployment, form setup | [Cloudflare Pages guide](portfolio-v2/docs/setup/cloudflare-pages.md) |

From `portfolio-v2/`, run `bun x --no-install playwright install chromium` once, then `bun run qa` for type checks, lint, unit tests, production build, and browser tests. GitHub Actions run quality and security checks; Lighthouse is available as a manual workflow.

[Architecture](portfolio-v2/ARCHITECTURE.md) · [Security](portfolio-v2/SECURITY.md) · [Third-party notices](portfolio-v2/THIRD_PARTY_NOTICES.md)
