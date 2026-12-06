#!/usr/bin/env bash
# Run via bash from this project's checkout. Installs Bun locally and verifies the lock.
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/.."
mkdir -p .cache/bin .cache/npm .cache/downloads .cache/bun
export NPM_CONFIG_CACHE="$PWD/.cache/npm" BUN_INSTALL_CACHE_DIR="$PWD/.cache/bun"
if [[ -x .cache/bin/bun ]] && [[ $(.cache/bin/bun --version) == 1.4.5 ]]; then
  export PATH="$PWD/.cache/bin:$PATH"
elif ! command -v bun >/dev/null || [[ $(bun --version) != 1.4.5 ]]; then
  [[ $(uname -s)-$(uname -m) == Linux-x86_64 ]] || { echo "Install Bun 1.4.5 from its upstream distribution on this platform." >&2; exit 2; }
  npm pack @oven/bun-linux-x64@1.4.5 --ignore-scripts --pack-destination .cache/downloads >/dev/null
  archive=".cache/downloads/oven-bun-linux-x64-1.4.5.tgz"
  node - "$archive" <<'JS'
const fs = require('node:fs'), crypto = require('node:crypto');
const expected = 'IWX9BELoGHAUtMonkeSaNaZwXzRk+oDw6Mk+HBFXd3KHYIBNBsIGRupMZPcgNoDbJpLu6gAJjIoIVPZtt1aJ1g==';
if (crypto.createHash('sha512').update(fs.readFileSync(process.argv[2])).digest('base64') !== expected) {
  throw Error('Upstream integrity mismatch for Bun release archive');
}
JS
  tar -xOzf "$archive" package/bin/bun > .cache/bin/bun.partial
  chmod 755 .cache/bin/bun.partial
  mv .cache/bin/bun.partial .cache/bin/bun
  export PATH="$PWD/.cache/bin:$PATH"
fi
bun install --frozen-lockfile --ignore-scripts
printf '%s\n' "Bootstrap installed Bun $(bun --version) dependencies with the frozen lockfile."
