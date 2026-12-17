---
title: "How I verify a Cloudflare Pages release after GitHub CI passes"
slug: "verify-cloudflare-pages-release"
description: "A three-step release checklist for a Git-connected Astro site: GitHub CI, the Cloudflare Pages production commit, and the live HTTP response."
theme: "DEPLOYMENT"
tags: ["devops","cloudflare","github-actions","astro"]
diagram: [["GitHub checks","Commit SHA","Pages production","Public URL"],["Branch build","Preview URL","Separate environment"]]
caption: "Match the production deployment to the tested revision, then inspect the response readers receive."
laneLabels: ["Production release", "Preview deployment"]
coverPath: "/images/writing/verify-cloudflare-pages-release.png"
publishedOn: "2026-12-11"
---

When GitHub Actions turns green, I know which commit passed. Then I check that Cloudflare Pages deployed that same commit to production and that the public URL serves what I expected.

The portfolio is an Astro application inside the `portfolio-v2/` directory. The GitHub workflow runs quality and security jobs. The quality job installs dependencies from the Bun lockfile, then runs type checks, lint, unit tests, a build, and Playwright tests. It declares `contents: read`; the job tests the repository and uploads browser evidence, but it does not call a Pages deployment command. Cloudflare Pages is connected to the repository separately. Its production configuration builds from `main`, uses `portfolio-v2/` as the root, and publishes `dist`.

During an SEO release, the right commit was already on GitHub, but Pages hadn’t started a build for it. After the existing Git-connected build ran, I could match the commit in the production deployment record and check the live site. A new hosting project would have given me another URL while leaving the original one out of date.

Here’s the release checklist I’d reuse:

1. **Source:** Copy the full SHA from GitHub. Confirm the quality run belongs to that commit, rather than a nearby PR revision.
2. **Deployment:** In Pages, look for a successful **production** deployment with the same SHA. A successful preview is a different environment. If there’s no production build, check the Git connection and production-branch settings; if the build failed, inspect its logs before retrying.
3. **Public response:** Fetch the URL readers will use and check the behavior you changed. For this release, that meant the homepage canonical, the sitemap and one missing route that should return HTTP 404. A successful fetch proves the server response, not that a search engine has indexed it.

For a small static site, I’d record those three results together: commit, production deployment, and checked URLs. If the next edit doesn’t show up, that record tells me whether to look at GitHub, the build system, or the response the public actually receives.

Sources: [Portfolio CI workflow](https://github.com/Jxck007/portfolio-v2/blob/cc4ebe84bb8f286a4b66739ec205f0e6fbbae0ed/.github/workflows/quality.yml) · [Project deployment guide](https://github.com/Jxck007/portfolio-v2/blob/cc4ebe84bb8f286a4b66739ec205f0e6fbbae0ed/portfolio-v2/docs/setup/cloudflare-pages.md) · [Cloudflare Git integration](https://developers.cloudflare.com/pages/configuration/git-integration/).
