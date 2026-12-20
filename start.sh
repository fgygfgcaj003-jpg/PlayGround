#!/usr/bin/env bash
# Build the Vite project and serve the static bundle in the foreground.
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

PROJECT_DIR="$SCRIPT_DIR"
DIST_DIR="$PROJECT_DIR/dist"
WEB_DIR="${OPENCODE_WEB_DIR:-${RUNNER_TEMP:-/home/runner/work/_temp}/omgithub-web}"
PORT="${PORT:-3000}"
DEPLOY_FILE="$WEB_DIR/deployment-output.json"

# Install dependencies when the local install is missing or older than the manifests.
if [[ ! -d node_modules/vite || ! -f node_modules/.package-lock.json || package.json -nt node_modules/.package-lock.json || ( -f package-lock.json && package-lock.json -nt node_modules/.package-lock.json ) ]]; then
  if [[ -f package-lock.json ]]; then
    /usr/bin/time -p npm ci --no-audit --no-fund || /usr/bin/time -p npm install --no-audit --no-fund
  else
    /usr/bin/time -p npm install --no-audit --no-fund
  fi
fi

# Always build so the served files match the current source tree.
/usr/bin/time -p npm run build -- --base ./
[[ -s "$DIST_DIR/index.html" ]] || { echo "[start] build output missing: $DIST_DIR/index.html" >&2; exit 1; }

# Publish deployment metadata outside the project source tree.
/usr/bin/time -p mkdir -p "$WEB_DIR"
/usr/bin/time -p node -e '
const fs = require("node:fs")
const [file, project, directory] = process.argv.slice(1)
const tmp = file + ".tmp." + process.pid
fs.writeFileSync(tmp, JSON.stringify({ project, directory }) + "\n")
fs.renameSync(tmp, file)
' "$DEPLOY_FILE" "$PROJECT_DIR" "$DIST_DIR"
echo "[start] serving $DIST_DIR on port $PORT"

# Foreground static server for the built bundle (PORT defaults to 3000).
exec /usr/bin/time -p node - "$DIST_DIR" "$PORT" <<'NODE'
'use strict'
const http = require('node:http')
const fs = require('node:fs')
const path = require('node:path')

const root = path.resolve(process.argv[2])
const port = Number(process.argv[3] || 3000)
const mime = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.wasm': 'application/wasm',
  '.glb': 'model/gltf-binary',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.otf': 'font/otf',
  '.map': 'application/json; charset=utf-8',
  '.mp3': 'audio/mpeg',
  '.ogg': 'audio/ogg',
  '.wav': 'audio/wav',
  '.txt': 'text/plain; charset=utf-8',
}

function resolveFile(pathname) {
  let rel = pathname
  if (rel.endsWith('/')) rel += 'index.html'
  const file = path.resolve(root, '.' + rel)
  if (file !== root && !file.startsWith(root + path.sep)) return null
  let stat = null
  try { stat = fs.statSync(file) } catch {}
  if (stat && stat.isDirectory()) {
    const index = path.join(file, 'index.html')
    try { stat = fs.statSync(index) } catch { stat = null }
    return stat && stat.isFile() ? { file: index, stat } : null
  }
  if (stat && stat.isFile()) return { file, stat }
  if (!path.extname(rel)) {
    const index = path.join(root, 'index.html')
    try { const indexStat = fs.statSync(index); if (indexStat.isFile()) return { file: index, stat: indexStat } } catch {}
  }
  return null
}

const started = Date.now()
const server = http.createServer((req, res) => {
  try {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.writeHead(405, { Allow: 'GET, HEAD', 'Content-Type': 'text/plain; charset=utf-8' })
      res.end('Method not allowed')
      return
    }
    const url = new URL(req.url, 'http://localhost')
    let pathname
    try { pathname = decodeURIComponent(url.pathname) } catch {
      res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' })
      res.end('Bad request')
      return
    }
    const found = resolveFile(pathname)
    if (!found) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' })
      res.end('Not found')
      return
    }
    const type = mime[path.extname(found.file).toLowerCase()] || 'application/octet-stream'
    res.writeHead(200, {
      'Content-Type': type,
      'Content-Length': found.stat.size,
      'Cache-Control': 'no-cache',
    })
    if (req.method === 'HEAD') { res.end(); return }
    fs.createReadStream(found.file).on('error', () => res.destroy()).pipe(res)
  } catch (error) {
    res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' })
    res.end('Internal error')
  }
})
server.on('error', error => { console.error('[start] server error:', error.message); process.exit(1) })
server.listen(port, '0.0.0.0', () => {
  console.log(`[start] listening on http://0.0.0.0:${port} (${Date.now() - started} ms)`)
})
const shutdown = signal => { console.log(`[start] ${signal} received, closing server`); server.close(() => process.exit(0)); setTimeout(() => process.exit(0), 2000).unref() }
for (const signal of ['SIGTERM', 'SIGINT', 'SIGHUP']) process.on(signal, () => shutdown(signal))
NODE
