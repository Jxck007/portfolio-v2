---
title: "How I verify a Cloudflare Pages release after GitHub CI passes"
slug: "verify-cloudflare-pages-release"
description: "A three-step release checklist for a Git-connected Astro site: GitHub CI, the Cloudflare Pages production commit, and the live HTTP response."
theme: "DEPLOYMENT"
relatedCase: "portfolio-cloud-delivery"
tags: ["devops","cloudflare","github-actions","astro"]
diagram: [["GitHub checks","Commit SHA","Pages production","Public URL"],["Branch build","Preview URL","Separate environment"]]
caption: "Match the production deployment to the tested revision, then inspect the response readers receive."
laneLabels: ["Production release", "Preview deployment"]
coverPath: "/images/writing/verify-cloudflare-pages-release.png"
publishedOn: "2026-12-11"
updatedOn: "2026-12-27"
---

A green GitHub Actions run tells me that the workflow passed for a particular commit. For my portfolio, there are two more things I want to see: Cloudflare Pages deployed that commit to production, and the public URL behaves the way I expect.

The portfolio is an Astro application inside the `portfolio-v2/` directory. The GitHub workflow runs quality and security jobs. The quality job installs dependencies from the Bun lockfile, then runs type checks, lint, unit tests, a build, and Playwright tests. It declares `contents: read`; the job tests the repository and uploads browser evidence, but it does not call a Pages deployment command. Cloudflare Pages is connected to the repository separately. Its production configuration builds from `main`, uses `portfolio-v2/` as the root, and publishes `dist`.

That separation mattered during an SEO release. The repository had the intended revision, but a Pages build had not started for it. The useful thing to check was whether Pages had a production deployment record for that exact commit. After triggering the existing Git-connected build, the release check compared the production deployment record with the commit and then fetched the live site. Starting another hosting project would have added a second URL without fixing that missing deployment.

Here’s the release checklist I’d reuse:

1. **Source:** Copy the full SHA from GitHub. Confirm the quality run belongs to that commit, rather than a nearby PR revision.
2. **Deployment:** In Pages, look for a successful **production** deployment with the same SHA. A successful preview is a different environment. If there’s no production build, check the Git connection and production-branch settings; if the build failed, inspect its logs before retrying.
3. **Public response:** Fetch the exact URL readers will use and check the contract you changed. For this release, that meant the homepage canonical, the sitemap and one missing route that should return HTTP 404. A successful fetch proves the server response, not that a search engine has indexed it.

For a small static site, I’d record those three results together: commit, production deployment, and checked URLs. If the next edit doesn’t show up, that record tells me whether to look at GitHub, the build system, or the response the public actually receives.

## 27 December release verification

The compact portfolio archive release ([PR 20](https://github.com/Jxck007/portfolio-v2/pull/20)) passed all 100 Playwright tests and its security job on the exact reviewed source. The merged main [quality run](https://github.com/Jxck007/portfolio-v2/actions/runs/52003081405) also passed. After promotion, the live homepage had the two new archive links, the old full listing was absent, and all eight case-study routes returned HTTP 200 with self-canonical URLs. The [case-study archive](/work/) and [writing index](/articles/) were reachable; the sitemap contained 17 URLs, and the served résumé byte digest matched the approved document. This was a public-response verification of the release, not a claim about search-engine rankings or indexing.

The actual before/after browser work found a project-folder height shift and an icon fallback mismatch, corrected both, and retested the result. That illustrates why type checks and a successful build are necessary but not sufficient.

Sources: [Portfolio CI workflow](https://github.com/Jxck007/portfolio-v2/blob/cc4ebe84bb8f286a4b66739ec205f0e6fbbae0ed/.github/workflows/quality.yml) · [Project deployment guide](https://github.com/Jxck007/portfolio-v2/blob/cc4ebe84bb8f286a4b66739ec205f0e6fbbae0ed/portfolio-v2/docs/setup/cloudflare-pages.md) · [Cloudflare Git integration](https://developers.cloudflare.com/pages/configuration/git-integration/).

The distinction between a fresh response and a verified background operation also applies to my [private inbox sync notes](/articles/privacy-first-inbox-sync/).
