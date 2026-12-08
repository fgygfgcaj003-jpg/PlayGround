#!/usr/bin/env bash
# Build the static app and serve it in the foreground for the preview controller.
set -euo pipefail
cd "$(dirname "$0")"
PROJECT_DIR="$(pwd)"
PORT="${PORT:-3000}"
export PORT

# Per-command timing helper. Long-running commands (serve) only log their start.
timed() {
  local label="$1"
  shift
  local started ended status
  started="$(date +%s%N)"
  echo "[timing] ${label}: start"
  set +e
  "$@"
  status=$?
  set -e
  ended="$(date +%s%N)"
  echo "[timing] ${label}: $(( (ended - started) / 1000000 )) ms (exit ${status})"
  return "$status"
}

# Worker metadata lives outside the project. Fall back to the documented
# controller location when OPENCODE_WEB_DIR is not exported.
WEB_DIR="${OPENCODE_WEB_DIR:-${RUNNER_TEMP:-/home/runner/work/_temp}/omgithub-web}"
export WEB_DIR
mkdir -p "$WEB_DIR"

# 1. Dependencies: install once per worker, or whenever Vite is missing.
if [[ ! -x node_modules/.bin/vite ]]; then
  if [[ -f package-lock.json ]]; then
    timed "npm ci" npm ci --no-audit --no-fund
  else
    timed "npm install" npm install --no-audit --no-fund
  fi
else
  echo "[timing] npm install: skipped (node_modules present)"
fi

# 2. Build only when the static output is missing or older than the sources.
need_build=0
if [[ ! -f dist/index.html ]]; then
  need_build=1
else
  if find src index.html package.json package-lock.json -newer dist/index.html -print -quit 2>/dev/null | grep -q .; then
    need_build=1
  fi
fi
if [[ "$need_build" -eq 1 ]]; then
  timed "vite build" npm run build
else
  echo "[timing] vite build: skipped (dist up to date)"
fi

if [[ ! -f dist/index.html ]]; then
  echo "Build did not produce dist/index.html" >&2
  exit 1
fi

# 3. Publish the deployment metadata the controller reads. The built directory
# is always the absolute path of dist/ inside PROJECT_DIR.
timed "deployment-output" node -e '
  const fs = require("node:fs");
  const path = require("node:path");
  const root = process.cwd();
  const out = process.env.WEB_DIR;
  fs.mkdirSync(out, { recursive: true });
  fs.writeFileSync(
    path.join(out, "deployment-output.json"),
    JSON.stringify({ project: root, directory: path.join(root, "dist") })
  );
'

# 4. Serve the built directory in the foreground on the requested port.
# The runtime server accepts the public preview host and keeps the live-reload
# channel; fall back to Vite preview when the runtime is unavailable.
if [[ -n "${RUNTIME_DIR:-}" && -f "${RUNTIME_DIR}/scripts/default-start.mjs" ]]; then
  echo "[timing] serve: start via runtime server (port ${PORT})"
  exec node "${RUNTIME_DIR}/scripts/default-start.mjs"
else
  echo "[timing] serve: start via vite preview (port ${PORT})"
  exec node node_modules/vite/bin/vite.js preview --host 0.0.0.0 --port "$PORT" --strictPort
fi
