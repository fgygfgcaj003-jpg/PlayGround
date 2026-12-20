#!/usr/bin/env bash
# Capture desktop and mobile screenshots of the running preview into CAPTURE_DIR.
set -euo pipefail

if [[ -z "${CAPTURE_URL:-}" || -z "${CAPTURE_DIR:-}" ]]; then
  echo "[capture] CAPTURE_URL and CAPTURE_DIR must be set" >&2
  exit 1
fi
case "$CAPTURE_URL" in
  http://*|https://*) ;;
  *) echo "[capture] CAPTURE_URL must be an http(s) URL: $CAPTURE_URL" >&2; exit 1 ;;
esac

/usr/bin/time -p mkdir -p "$CAPTURE_DIR"
CAPTURE_DIR_ABS="$(cd "$CAPTURE_DIR" && pwd)"
PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
if [[ "$CAPTURE_DIR_ABS" == "$PROJECT_DIR" || "$CAPTURE_DIR_ABS" == "$PROJECT_DIR/"* ]]; then
  echo "[capture] CAPTURE_DIR must be outside the project source: $CAPTURE_DIR_ABS" >&2
  exit 1
fi

# The node program opens CAPTURE_URL in Chromium, waits for the rendered hangar,
# writes final-desktop.png and final-mobile.png, and closes its own browser.
# Exit codes: 0 success, 75 temporary navigation/browser infrastructure failure, 1 script/rendering defect.
exec /usr/bin/time -p node - "$CAPTURE_URL" "$CAPTURE_DIR_ABS" <<'NODE'
'use strict'
const fs = require('node:fs')
const os = require('node:os')
const path = require('node:path')

const url = process.argv[2]
const outDir = process.argv[3]
const startedAt = Date.now()

function log(message) { console.log(`[capture +${((Date.now() - startedAt) / 1000).toFixed(2)}s] ${message}`) }

class Failure extends Error {
  constructor(message, exitCode = 1, cause) {
    super(message)
    this.name = 'CaptureFailure'
    this.exitCode = exitCode
    if (cause) this.cause = cause
  }
}
const transient = (message, cause) => new Failure(message, 75, cause)
const defect = (message, cause) => new Failure(message, 1, cause)

async function timed(label, fn) {
  const start = Date.now()
  try {
    const result = await fn()
    log(`${label}: ${Date.now() - start} ms`)
    return result
  } catch (error) {
    log(`${label} failed after ${Date.now() - start} ms: ${error.message}`)
    throw error
  }
}

function playwrightRuntime() {
  const home = process.env.HOME || os.homedir()
  return process.env.OMGITHUB_PLAYWRIGHT_ROOT || path.join(home, '.local/share/omgithub-playwright')
}

function loadChromium() {
  const home = process.env.HOME || os.homedir()
  const runtime = playwrightRuntime()
  const candidates = [
    process.env.PLAYWRIGHT_MODULE,
    path.join(runtime, 'node_modules/playwright'),
    path.join(process.cwd(), 'node_modules/playwright'),
    path.join(process.cwd(), 'node_modules/playwright-core'),
  ].filter(Boolean)
  for (const candidate of candidates) {
    try {
      const resolved = require.resolve(candidate)
      const playwright = require(resolved)
      if (playwright.chromium) { log(`playwright: ${resolved}`); return playwright.chromium }
    } catch {}
  }
  throw defect(`Playwright Chromium is not available (checked: ${candidates.join(', ')})`)
}

function launchOptions() {
  const runtime = playwrightRuntime()
  let primary = {}
  try {
    const config = JSON.parse(fs.readFileSync(path.join(runtime, 'linux.json'), 'utf8'))
    primary = { ...(config.browser && config.browser.launchOptions ? config.browser.launchOptions : {}) }
  } catch (error) {
    log(`runtime browser config unavailable: ${error.message}`)
  }
  if (process.platform === 'linux' && !process.env.DISPLAY) {
    try { process.env.DISPLAY = ':' + fs.readFileSync(path.join(runtime, 'display'), 'utf8').trim() } catch {}
  }
  const fallback = {
    headless: true,
    args: ['--no-sandbox', '--disable-dev-shm-usage', '--enable-unsafe-swiftshader', '--use-angle=swiftshader'],
  }
  return { primary, fallback }
}

function classifyNavigationError(error, targetUrl) {
  if (error instanceof Failure) return error
  const message = error && error.message ? error.message : String(error)
  if (/net::ERR_|Timeout|timeout|ECONNREFUSED|ECONNRESET|ENOTFOUND|ETIMEDOUT|socket hang up|NS_ERROR/i.test(message)) {
    return transient(`navigation failed for ${targetUrl}: ${message}`, error)
  }
  return defect(`navigation failed for ${targetUrl}: ${message}`, error)
}

function assertPng(file, label) {
  let bytes
  try { bytes = fs.readFileSync(file) } catch (error) { throw defect(`screenshot missing for ${label}: ${error.message}`, error) }
  if (bytes.length < 24 || bytes.subarray(0, 8).toString('hex') !== '89504e470d0a1a0a') {
    throw defect(`screenshot is not a valid PNG for ${label}: ${file}`)
  }
  return bytes.length
}

async function captureView(browser, label, contextOptions) {
  const context = await timed(`newContext(${label})`, () => browser.newContext({ ...contextOptions, ignoreHTTPSErrors: true }))
  const page = await timed(`newPage(${label})`, () => context.newPage())
  page.setDefaultTimeout(30000)
  page.setDefaultNavigationTimeout(45000)

  const failures = []
  page.on('pageerror', error => failures.push(`pageerror: ${error.message}`))
  page.on('console', message => { if (message.type() === 'error') failures.push(`console.error: ${message.text()}`) })
  page.on('crash', () => failures.push('page crashed'))
  page.on('response', response => {
    try {
      if (new URL(response.url()).origin === new URL(url).origin && response.status() >= 400) {
        failures.push(`HTTP ${response.status()}: ${response.url()}`)
      }
    } catch {}
  })

  try {
    const response = await timed(`goto(${label})`, () => page.goto(url, { waitUntil: 'load', timeout: 45000 })
      .catch(error => { throw classifyNavigationError(error, url) }))
    if (!response) throw transient(`no HTTP response for ${url}`)
    const status = response.status()
    log(`${label} HTTP ${status} ${response.url()}`)
    if (status >= 400) {
      if ([408, 429, 500, 502, 503, 504].includes(status)) throw transient(`temporary HTTP ${status} for ${url}`)
      throw defect(`preview responded with HTTP ${status} for ${url}`)
    }

    await timed(`fonts(${label})`, () => page.evaluate(() => document.fonts.ready.then(() => document.fonts.status))
      .catch(error => { throw defect(`document fonts failed for ${label}: ${error.message}`, error) }))

    await timed(`render(${label})`, () => page.waitForFunction(() => {
      const sub = document.querySelector('.loader-sub')
      if (sub && /ОШИБКА ЗАПУСКА/.test(sub.textContent || '')) throw new Error(sub.textContent.trim())
      const app = window.__ironFront
      const loader = document.querySelector('#loader')
      return !!(app && app.state && app.state.mode === 'hangar' && loader && loader.classList.contains('done'))
    }, null, { timeout: 30000 }).catch(error => {
      const message = error && error.message ? error.message : String(error)
      if (/ОШИБКА ЗАПУСКА/.test(message)) throw defect(`application boot failed for ${label}: ${message}`, error)
      throw defect(`rendered content did not become ready for ${label}: ${message}`, error)
    }))

    // Let the hangar animation settle and make sure frames are actually being rendered.
    await page.waitForTimeout(1200)
    const state = await page.evaluate(() => {
      const app = window.__ironFront
      const canvas = document.querySelector('#viewport')
      const renderer = app && app.renderer
      const render = renderer && renderer.info && renderer.info.render
      return {
        mode: app && app.state ? app.state.mode : null,
        frames: render ? render.frame : 0,
        triangles: render ? render.triangles : 0,
        canvas: canvas ? [canvas.width, canvas.height] : null,
        coarse: matchMedia('(pointer: coarse)').matches,
      }
    })
    log(`${label} rendered state: ${JSON.stringify(state)}`)
    if (state.mode !== 'hangar' || !state.canvas || state.canvas[0] < 10 || state.canvas[1] < 10 || !(state.frames > 0) || !(state.triangles > 0)) {
      throw defect(`rendering check failed for ${label}: ${JSON.stringify(state)}`)
    }
    if (failures.length) throw defect(`page errors during ${label} capture: ${failures.join('; ')}`)

    const file = path.join(outDir, `final-${label}.png`)
    await timed(`screenshot(${label})`, () => page.screenshot({ path: file, timeout: 30000 }).catch(error => {
      if (error.name === 'TimeoutError' || !browser.isConnected()) throw transient(`screenshot failed for ${label}: ${error.message}`, error)
      throw defect(`screenshot failed for ${label}: ${error.message}`, error)
    }))
    const size = assertPng(file, label)
    log(`wrote ${file} (${size} bytes)`)
  } finally {
    await context.close().catch(error => log(`context close warning (${label}): ${error.message}`))
  }
}

async function main() {
  fs.mkdirSync(outDir, { recursive: true })
  for (const name of ['final-desktop.png', 'final-mobile.png']) {
    try { fs.rmSync(path.join(outDir, name), { force: true }) } catch {}
  }

  const chromium = loadChromium()
  const { primary, fallback } = launchOptions()
  log(`launching chromium (config: ${JSON.stringify(primary)})`)
  let browser
  try {
    browser = await timed('browser.launch', () => chromium.launch({ ...primary, timeout: 30000 }))
  } catch (primaryError) {
    log(`primary browser launch failed: ${primaryError.message}`)
    try {
      browser = await timed('browser.launch(fallback)', () => chromium.launch({ ...fallback, timeout: 30000 }))
    } catch (fallbackError) {
      throw transient(`browser launch failed: ${primaryError.message}; fallback: ${fallbackError.message}`, fallbackError)
    }
  }

  try {
    await captureView(browser, 'desktop', { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 })
    await captureView(browser, 'mobile', { viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true })
  } finally {
    await timed('browser.close', () => browser.close().catch(error => { log(`browser close warning: ${error.message}`) }))
  }
  log('capture complete')
}

main().then(() => { process.exitCode = 0 }).catch(error => {
  const exitCode = error instanceof Failure ? error.exitCode : 1
  console.error(`[capture] ${exitCode === 75 ? 'transient failure' : 'failure'}: ${error && error.stack ? error.stack : error}`)
  process.exitCode = exitCode
})
NODE
