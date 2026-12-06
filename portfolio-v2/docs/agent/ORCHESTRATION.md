# D3 agent operating model

**Authority:** Human → ChatGPT orchestrator → one writer → independent reviewer. Plane is reference/task authority where applicable; Git is code/decision authority. No agent may independently publish, purchase or access unrelated projects. User has authorized work on the new portfolio and wants a live preview; validate destination, privacy and account before first publish. Never upload private Plane content, secrets or raw logs to public GitHub.

## Roles
- Orchestrator: scope, task packets, select worker, assign files, read diffs, test, decide if another review is needed, merge and publish approved changes.
- Worker: use whichever of Codex, Claude Code or OpenCode is authenticated and suitable on D3. Verify actual installed CLI and noninteractive invocation via `--help`; the user's other agent name is ambiguous, so discover rather than guess. Never give workers concurrent write access to the same files. Use separate Git worktrees for parallel independent changes.
- Reviewer: read-only, different agent when useful; screenshot review using Hallmark/Impeccable and QA tools. No default second model call for trivial tasks.

## Token discipline
1. Read AGENTS.md and docs/agent/STATE.md. Open only the task packet and linked relevant files. Use `rg`, `git diff`, `git log`, targeted line ranges before reading entire files.
2. Use one specialist skill at a time (design, motion, testing or release). Skills and MCP documentation are retrieved only when needed. Do not send all Plane pages, full repository dumps, transcripts, dependency trees or large logs to a model.
3. Target initial task context <= 12 KiB (~3k tokens, estimate only), expandable on demand. Target worker handoff <= 2 KiB. Keep at most two active workers, one writer per area. Limit retries to two before reporting the blocker. Store artifacts on disk, return paths and concise findings instead of base64 or screenshots in text.
4. Keep durable facts in docs/agent/STATE.md, LESSONS.md and dated ADRs. Write only changed facts, not every conversation. Record evidence (path/commit/test), next action, unresolved item. No secret or personal data. Git history provides shared versioning; Obsidian may open the same folder for reading.
5. Graphify or Repomix are on-demand, scoped tools; verify package origin and excludes. No full-home indexing, background memory service, speculative database or automatic sync.

## Development loop
`task packet → bounded context → worker patch → actual tests → reviewer findings → orchestrator fixes/accepts → commit → preview → user review`.

Priority sequence: restore original bootstrap on D3, verify CLI and browser; establish editorial layout and design tokens; implement content-first portfolio; add typography/motion; add one lazy 3D scene; attach verified case studies; release QA; publish preview. Never call a technical smoke fixture the finished portfolio.

## D3 recovery and first commands
Run only after D3 bridge is connected. Confirm machine identity, cwd, RAM/disk, architecture, OS, user and tool availability; no sudo or global settings changes without approval. Prefer reuse of existing workspace; back it up and inspect changes before overlaying this package. From project root:

```sh
python3 scripts/orchestrate.py doctor
python3 scripts/orchestrate.py packet foundation
# Review scripts, pins and package sources before running:
bash scripts/bootstrap-runtime.sh
export PATH="$PWD/.cache/bin:$PATH"
bash docs/setup/restore-agent-tools.sh
# Use verified existing browser or original browser fallback instructions.
bun run qa
```

Original restore script includes a separately pinned Graphify package; inspect its upstream provenance and GSD installers before executing. If unsuitable, skip those tools; the project works with Markdown state and targeted repository search. No need to re-install skills already installed and validated on D3. Never copy authentication config from one agent into another. Test model invocation and docs/browser MCP separately. The packet script prints context; it does NOT call a paid model or run agents. The orchestrator can pass its output to a chosen verified CLI with the CLI's documented options.

## Handoff format
`task | worker | status | changed paths | verification command/result | evidence path | unresolved risk | next action`. No unsupported completion claims.
