# JXCK Portfolio v2 — bootstrap report

**Status:** The cloud workspace is ready for visual design and local development. Full bootstrap acceptance is **not** claimed: CachyOS migration, Codex model invocation, Playwright MCP navigation and parts of external design-reference capture remain unverified or blocked. The final website was not started. Nothing was pushed, published, deployed or purchased.

## Environment

- Workspace: separate **portfolio-v2/** on the Dot cloud computer, local Git branch main. Origin is [Jxck007/portfolio-v2](https://github.com/Jxck007/portfolio-v2). Remote still has no refs. [Legacy -portfolio](https://github.com/Jxck007/-portfolio) was read only, and remote HEAD stayed at 86e7ad11c6ae2ac75628be81ea0b6cef12f1912a.
- Only the cloud computer was available. The CachyOS / Wayland laptop was not touched. Cloud: Debian 13 x86-64, 9 vCPUs, 9.7 GiB RAM, 20 GiB workspace disk. New directory was approximately 4 KiB; baseline disk had ~19 GiB free. Peak project usage measured 5.8 GiB; after package-cache cleanup, ~5.0 GiB project usage with ~14 GiB free. Includes the large Trivy DB and local tooling. The portable source package is much smaller.
- Reused: Node 24.22.3, npm/npx 11.19.1, pnpm 11.25.0 (not selected), Git 2.56.1, gh 2.46.0 (signed out), Python 3.12.16, uv 0.13.9, Codex CLI 0.172.0-alpha.2. No usable system Chromium; Bun and Chromium were installed locally. pipx, platform CLIs and infra tools were not assumed from the laptop. No sudo or changes to the global Codex config.

## Dependencies, skills and planning

- Bun 1.4.5 with one frozen root lockfile. Astro 7.4.14, React 19.3.1, TypeScript 6.0.3, Tailwind 4.3.5, Vite, MDX, GSAP 3.15.1, Three.js 0.187.0 / R3F 9.8.2, diagram libraries, accessibility and browser test tooling were installed. Optional motion and 3D dependencies do not run by default. The large Three.js chunk is lazy and exceeds the 500 KiB Vite threshold; optimize before release. gltfjsx executed against a real fixture, but re-check generated types for React 19 before import.
- **36 project skills recognized by Codex App Server**: 5 original, 4 GSD, 1 Graphify, 26 selected upstream skills. Exact names, sources, versions/pins, directories, licenses and script presence are in the inventory. The real read-only Codex invocation was attempted, but managed Codex could not start a model session on its read-only client filesystem; discovery is verified, not invocation. No global trust or login settings were changed.
- GSD Core 1.24.0 replaced the archived GSD source. Isolated install, planning config and roadmap lookup passed; planning is local and auto-advance is false. Graphify 0.9.125 ran code-only against src, extracted 20 nodes / 27 edges, and returned a source-linked SmokeScene query. It did not reliably resolve symbols within .astro pages. Generated hooks were examined and left disabled.
- [Tooling and MCP matrix](TOOLING.md) · [Machine-readable versions and licenses](docs/setup/tooling-inventory.json).

## Verification

| Check | Result |
|---|---|
| Frozen install, Astro dev and static build | Passed. Dev fixture returned HTML, and / and /smoke/ were generated. |
| Astro/TypeScript check, Biome, Vitest | Passed. Astro check: 0 errors/warnings/hints; unit test: 1 passed. |
| Browser, mobile, motion and accessibility | **6 passed.** Real Chromium screenshots at 390×844, 768×1024, 1366×768 and 1920×1080. Verified hydration, Tailwind styles, local Geist font, GSAP timeline, SplitText, ScrollTrigger, diagram, actual WebGL rendering, reduced-motion and static fallback. Axe checks exercised. |
| Independent browser diagnostics | Chrome DevTools MCP reached the local page, inspected console/network/runtime and WebGL, took a screenshot and saved a performance trace. Lighthouse local fixture: 98 performance, 100 accessibility; SEO is intentionally lowered by noindex. Not a production benchmark. |
| Defensive scanning | Gitleaks 8.30.1, OSV-Scanner 2.7.1, Trivy 0.77.0 and ShellCheck 0.12.0 ran and returned success after resolving dev transitive findings and documenting exact public example-string exceptions. This is a point-in-time scan, not a security certification. |
| MCP docs and tools | Context7 HTTPS resolved Astro and retrieved real React hydration docs. Playwright MCP loaded, but Unix socket permission blocked navigation. Standalone Playwright does not rely on that MCP server and passed without changing platform policy. Official Playwright Chromium CDN returned 403; used the pinned project-local fallback. |
| Cleanup | Development and preview servers stopped and shared personal browser sessions were not used. Deployment workflow is inert under docs/setup/templates. |

Evidence in the workspace: artifacts/verification, artifacts/screenshots, artifacts/security and artifacts/lighthouse. A compressed Chrome trace is retained locally under .research/verification; the source handoff includes smaller textual evidence and screenshots, not browser traces or caches.

## Research and assets

The pinned, license-aware reference matrix covers seven portfolio implementations and relevant frontend, 3D and DevOps projects. Source-based case-study notes distinguish JLPT Seat Watcher CI and automation from uptime, and Forge Resume beta functionality from paused features. Benchmarks include a verified desktop Linear observation and partial Lusion/Obys observations; full external mobile screenshots were blocked by DNS in the isolated browser. See [reference index](REFERENCES.md).

Prepared three local OFL font specimens (Geist, Space Grotesk, IBM Plex Mono) and one verified 1K CC0 Poly Haven HDRI. Only Geist is in the smoke build. No other production imagery, logo, model or font has been selected. No unlicensed source or stock media was copied into the app.

## Next phase

Design can start from the cloud workspace once requested. No sign-in is needed for local design or QA. To reproduce on CachyOS, connect the intended computer or unpack the portable handoff there and verify against its own toolchain. For real Codex skill invocation, use a writable authenticated Codex session. For standalone GitHub MCP or provider CLI work, authorize the relevant account only when actually needed. Cloudflare Pages is the later primary candidate; Vercel is fallback. No deploy approval or credentials were requested.

The portable handoff contains source, the Bun lockfile, original project skills, pinned third-party restore manifests, selected evidence, and research-only samples. Installed binaries, installed third-party skill copies, trace data and dependency caches remain in the cloud workspace and are not bundled.
