#!/usr/bin/env bash
# Installs verified upstream release binaries in the project cache only.
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/.."
[[ $(uname -s)-$(uname -m) == Linux-x86_64 ]] || { echo "These pins are for Linux x86_64." >&2; exit 2; }
mkdir -p .cache/releases .cache/bin
install_release() {
  local owner="$1" tag="$2" asset="$3" sha="$4" name="$5" member="${6:-}" file
  file=".cache/releases/$asset"
  if ! [[ -f $file ]] || ! printf '%s  %s\n' "$sha" "$file" | sha256sum --check --status; then
    curl --fail --location --silent --show-error --max-time 120 \
      "https://github.com/$owner/releases/download/$tag/$asset" --output "$file.partial" || return
    printf '%s  %s\n' "$sha" "$file.partial" | sha256sum --check --status || return
    mv "$file.partial" "$file" || return
  fi
  if [[ -n $member ]]; then
    tar -xOf "$file" "$member" > ".cache/bin/$name" || return
  else
    cp "$file" ".cache/bin/$name" || return
  fi
  chmod 755 ".cache/bin/$name"
}
rc=0
run() { if ! install_release "$@"; then rc=1; fi; }
run gitleaks/gitleaks v8.30.1 gitleaks_8.30.1_linux_x64.tar.gz 551f6fc83ea457d62a0d98237cbad105af8d557003051f41f3e7ca7b3f2470eb gitleaks gitleaks
run aquasecurity/trivy v0.77.0 trivy_0.77.0_Linux-64bit.tar.gz c9504e6ff8184b91e8e7266c84ad8538f76347f1e5488e07cb083855883cd9a6 trivy trivy
run google/osv-scanner v2.7.1 osv-scanner_linux_amd64 fb7dab19a8bd9bbe5c3189f09d4b7ee1820c9553a23bac202648a56efd2f6ee8 osv-scanner
run koalaman/shellcheck v0.12.0 shellcheck-v0.12.0.linux.x86_64.tar.xz 28827970d4166f58329182a0593f506ea54b40e34f18414ff43392baff9dc754 shellcheck shellcheck-v0.12.0/shellcheck
exit "$rc"
