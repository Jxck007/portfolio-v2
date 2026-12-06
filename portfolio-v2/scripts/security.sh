#!/usr/bin/env bash
set -u
cd "$(dirname "${BASH_SOURCE[0]}")/.." || exit
export PATH="$PWD/.cache/bin:$PATH"
mkdir -p artifacts/security
status=0
run() {
  local label="$1" rc=0
  shift
  "$@" > "artifacts/security/$label.log" 2>&1 || rc=$?
  printf '%s: exit %d (%s)\n' "$label" "$rc" "artifacts/security/$label.log"
  (( rc == 0 )) || status=1
}
# Worktree-only scan deliberately excludes third-party downloads, generated artifacts and credentials.
run gitleaks gitleaks dir --redact --no-banner --config .gitleaks.toml .
run dependency-osv osv-scanner scan source --lockfile bun.lock
run dependency-trivy trivy fs --cache-dir .cache/trivy --scanners vuln --include-dev-deps --severity HIGH,CRITICAL --exit-code 1 --skip-dirs .research --skip-dirs .cache --skip-dirs .tools --skip-dirs node_modules --skip-dirs .git .
run shellcheck shellcheck scripts/install-security-tools.sh scripts/security.sh scripts/bootstrap-runtime.sh scripts/install-browser-fallback.sh
exit "$status"
