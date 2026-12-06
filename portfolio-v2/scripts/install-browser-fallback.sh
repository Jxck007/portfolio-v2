#!/usr/bin/env bash
# Local Linux x86_64 Chromium fallback when the official Playwright CDN cannot be reached.
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/.."
[[ $(uname -s)-$(uname -m) == Linux-x86_64 ]] || { echo "This fallback pin is Linux x86_64 only." >&2; exit 2; }
mkdir -p .cache/npm .cache/browser-fallback/chromium
export NPM_CONFIG_CACHE="$PWD/.cache/npm"
base="$PWD/.cache/browser-fallback"
pkg="$base/sparticuz-chromium-158.0.0.tgz"
if [[ ! -f $pkg ]]; then
  npm pack @sparticuz/chromium@158.0.0 --ignore-scripts --pack-destination "$base" >/dev/null
fi
node - "$pkg" <<'JS'
const fs = require('node:fs'), crypto = require('node:crypto');
const expected = 'Rm/Jg2u7SVYAz/GTqAg4IqGoa1VDZEuqW8OPIe92T/vUa32r+Y5nIM7MnkFIXmjkBBEj/4OezoUnU+rsLxYz/g==';
if (crypto.createHash('sha512').update(fs.readFileSync(process.argv[2])).digest('base64') !== expected) {
  throw Error('Upstream integrity mismatch for Chromium release archive');
}
JS
dest="$base/chromium"
decompress() {
  tar -xOzf "$pkg" "package/bin/$1.br" | node -e 'require("node:stream").pipeline(process.stdin,require("node:zlib").createBrotliDecompress(),process.stdout,error=>{if(error)throw error})'
}
decompress chromium > "$dest/chromium.partial"
chmod 755 "$dest/chromium.partial"
mv "$dest/chromium.partial" "$dest/chromium"
decompress swiftshader.tar | tar -C "$dest" -xf - libEGL.so libGLESv2.so libvk_swiftshader.so libvulkan.so.1 vk_swiftshader_icd.json
"$dest/chromium" --version
printf 'PORTFOLIO_CHROMIUM=%s\n' "$dest/chromium"
