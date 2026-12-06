# Reproducing engineering checks

From the project root in Linux with Node 24 and npm available:

1. `bash scripts/bootstrap-runtime.sh` checks or extracts Bun 1.4.5 and installs the frozen dependency graph. If it installed Bun locally, add `$PWD/.cache/bin` to PATH for this shell.
2. `bun x --no-install playwright install chromium` is the standard browser setup. Its download domain was blocked in the cloud executor; the verified alternative here is `bash scripts/install-browser-fallback.sh`. Export the printed `PORTFOLIO_CHROMIUM` path for Playwright and set `CHROME_PATH` to that same path for Lighthouse.
3. `bun run qa` runs check, lint, unit test, static build, and browser checks. `bun run test:performance` runs Lighthouse against the built fixture and saves reports locally. Nothing is uploaded by this command.
4. `bash scripts/install-security-tools.sh` installs verified Linux x86_64 upstream releases, or reuse those same tools already installed. `bash scripts/security.sh` runs redacted secret scanning, dependency vulnerability scans, and ShellCheck. Scanners need their public vulnerability data sources; they do not need app secrets.
5. To run an interactive development preview yourself, use `bun run dev --ignore-lock` and select `/smoke/`. Use the actual foreground process and close it after inspection. `bun run preview` serves the generated static directory, and the browser test runner kills its own process on completion.

## Deployment later

[Cloudflare Pages Direct Upload](https://developers.cloudflare.com/pages/get-started/direct-upload/) can serve `dist/`; [Vercel's Astro integration](https://vercel.com/docs/frameworks/frontend/astro) is the fallback. The disabled workflow template requires an already provisioned project, a reviewed pinned Wrangler version, provider credentials, and production approval. It cannot run as placed. No provider credentials are needed to run the fixture locally.

The asset smoke check converted an original triangle fixture with glTF Transform and generated a TSX adapter with gltfjsx. gltfjsx 6.5.3's generated type template is older than React 19 / TypeScript 6: never move raw output into `src/` without fixing its JSX namespace and type-only imports, removing any stale GLTFAction type, and passing `astro check`. Generated QA code stays under `artifacts/`.
