# Portfolio v2 tooling

[Bootstrap report](BOOTSTRAP_REPORT.md) · [Exact machine-readable inventory](docs/setup/tooling-inventory.json) · [Pinned skill sources](docs/setup/skill-sources.tsv) · [Engineering and deployment checks](docs/setup/engineering.md)

## Run the existing workspace
- Keep Node 24 and Bun 1.4.5. The root lock is bun.lock. npm services only the separate, ignored .tools agent tree. No global changes.
- Use scripts/bootstrap-runtime.sh for a fresh portable checkout, then add the generated .cache/bin to the current shell's PATH if Bun is not already installed. The frozen install prohibits unreviewed lifecycle scripts.
- Use scripts/install-browser-fallback.sh only if the official Playwright browser cannot be obtained. Browser QA defaults to one worker. Stop the preview after use.
- Use docs/setup/restore-agent-tools.sh to restore the project-scoped skill catalog, isolated agent dependencies and planning support. Review the script and the pinned sources before use. It stages installers, omits third-party runtime and shell-hooks, and never copies a login or a token. This helper passed ShellCheck and syntax checks; the completed setup used the same individual pinned operations, not a second end-to-end restore.
- Use docs/setup/probe-codex-skills.mjs for actual Codex App Server discovery; it uses a clean audit home. Standalone agent skill invocation still needs a functioning Codex client context, not copied credentials.
- GSD Core 1.24.0 is the maintained replacement for the archived project. Keep phase data in .planning. Installers were staged, and only the four planning/help skills and core runtime were promoted. Automatically installed GSD agent roles, tagging, parallelism, and hooks are not enabled.
- Graphify 0.9.125: run .tools/graphify/bin/graphify extract src --code-only. Query using --graph src/graphify-out/graph.json and a qualified symbol. Delete or move the ignored graph output before future production work. The verified graph queried the import and call paths of the smoke scene. No semantic service or background hook was used.

## MCP and optional integrations

| Capability | Config and activation | Evidence |
|---|---|---|
| Context7 4.9.2 | HTTPS in project config, enabled after workspace trust. Public documentation only. | Returned Astro React hydration docs. Local npm wrapper failed to fetch, so HTTPS is the configured path. |
| Playwright MCP 0.0.86 | Isolated stdio, disabled until needed. | Server listed tools; navigation blocked on the cloud executor's Unix socket permission. The separate Playwright test runner succeeded. |
| Chrome DevTools MCP 1.15.0 | Isolated stdio, on demand; telemetry and CrUX off; only the local evidence directory is writable by file tools. | Console, network, runtime, WebGL, local screenshot and performance trace passed. Standalone Puppeteer/Chromium used a disposable profile. |
| GitHub | Existing Dot connector. Standalone official endpoint template is disabled with read-only header and env-only token. | Read access verified through the connector. Standalone gh is signed out, and the independent bearer route was not used. |
| Agent Browser 0.45.0 | Project-local fallback package; postinstall disabled. | Version verified, no separate browser run claimed. |
| Cloudflare / Wrangler 4.170.0 | Dot identity lookup and project-local Wrangler; manual auth only if deploying later. | Connector identity worked; Wrangler is signed out. Cloudflare Pages template is inactive. |
| Figma / Penpot / Stitch / OpenPencil | Optional. Figma via Dot; no login changes or personal browser attachment. | Figma identity worked. No verified operations or standalone setup for Penpot, Stitch or OpenPencil here. |

Additional candidates (Life OS, MCC, full Superpowers, WebGPU/TSL, Theatre/Rapier, and multiple UI kits) are not runtime requirements. Life OS overlaps with GSD; the identified MCC candidate is a proxy and adds a credential-bearing daemon. D3/ELK/Cobe and alternative UI primitives are postponed until an actual design requirement warrants them. SVG is preferred for static infrastructure diagrams. No hidden hooks or production deployments are enabled.
