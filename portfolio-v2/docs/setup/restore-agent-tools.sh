#!/usr/bin/env bash
# Restore the exact isolated agent tooling. Run from the portfolio-v2 repository.
# No remote Git changes, global install, login, deployment or automatic hooks.
set -euo pipefail
cd "$(dirname "$0")/../.."
root="$PWD"
export DISABLE_TELEMETRY=1 DO_NOT_TRACK=1 CI=1
export npm_config_cache="$root/.tools/npm-cache"
export UV_CACHE_DIR="$root/.tools/uv-cache" UV_PYTHON_DOWNLOADS=never
mkdir -p .tools/agent .research/sources .research/verification .agents/skills .codex .planning
cp docs/setup/agent-packages.json .tools/agent/package.json
(cd .tools/agent && npm install --ignore-scripts --no-audit --no-fund)
bin="$root/.tools/agent/node_modules/.bin"
while IFS=$'\t' read -r repository commit source selected _license; do
  [[ "$repository" = repository || -z "$repository" ]] && continue
  dest="$root/.research/sources/${repository//\//__}"
  if [[ ! -d "$dest/.git" ]]; then
    git init -q "$dest"
    git -C "$dest" remote add origin "https://github.com/$repository.git"
    git -C "$dest" config remote.origin.promisor true
    git -C "$dest" config remote.origin.partialclonefilter blob:none
    git -C "$dest" fetch -q --depth=1 --filter=blob:none origin "$commit"
    git -C "$dest" sparse-checkout set "$source"
    git -C "$dest" checkout -q --detach FETCH_HEAD
  fi
  [[ "$(git -C "$dest" rev-parse HEAD)" = "$commit" ]] || { echo "Existing checkout does not match $repository pin" >&2; exit 1; }
  [[ -d "$dest/$source" ]] || git -C "$dest" sparse-checkout add "$source"
  "$bin/skills" add "$dest/$source" --list
  IFS=',' read -r -a names <<<"$selected"
  picks=()
  for name in "${names[@]}"; do picks+=(--skill "$name"); done
  "$bin/skills" add "$dest/$source" --agent codex --copy -y "${picks[@]}"
done <docs/setup/skill-sources.tsv

# Stage installers away from the active project. Only promote reviewed outputs.
staging="$root/.tools/install-staging"
mkdir -p "$staging/home" "$staging/gsd" "$staging/graphify"
(cd "$staging/gsd"; HOME="$staging/home" "$bin/gsd-core" --codex --local --profile=core --no-legacy-cleanup)
if [[ ! -d .codex/gsd-core ]]; then cp -a "$staging/gsd/.codex/gsd-core" .codex/gsd-core; fi
mkdir -p .codex/scripts
install -m 0644 "$staging/gsd/.codex/scripts/fix-slash-commands.cjs" .codex/scripts/fix-slash-commands.cjs
for name in gsd-discuss-phase gsd-phase gsd-plan-phase gsd-help; do
  mkdir -p ".agents/skills/$name"
  sed "s|$staging/gsd/.codex/|.codex/|g" "$staging/gsd/.codex/skills/$name/SKILL.md" > ".agents/skills/$name/SKILL.md"
done
if [[ ! -x .tools/graphify/bin/python ]]; then uv venv --python "$(command -v python3)" .tools/graphify; fi
uv pip install --python .tools/graphify/bin/python graphifyy==0.9.125
(cd "$staging/graphify"; HOME="$staging/home" "$root/.tools/graphify/bin/graphify" codex install --project)
if [[ ! -d .agents/skills/graphify ]]; then cp -a "$staging/graphify/.codex/skills/graphify" .agents/skills/graphify; fi
if [[ ! -e .codex/config.toml ]]; then cp docs/setup/codex-project-config.toml .codex/config.toml; fi
node docs/setup/probe-codex-skills.mjs
