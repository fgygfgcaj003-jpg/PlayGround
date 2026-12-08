#!/usr/bin/env bash
# Capture the published app in desktop and mobile Chromium viewports.
set -euo pipefail
cd "$(dirname "$0")"

: "${CAPTURE_URL:?CAPTURE_URL must be set}"
: "${CAPTURE_DIR:?CAPTURE_DIR must be set}"
mkdir -p "$CAPTURE_DIR"

echo "[timing] capture: start (${CAPTURE_URL})"
set +e
/usr/bin/time -p node --input-type=module <<'NODE'
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { performance } from 'node:perf_hooks';

const url = process.env.CAPTURE_URL;
const outDir = resolve(process.env.CAPTURE_DIR || '');
if (!url || !outDir) {
  console.error('CAPTURE_URL and CAPTURE_DIR are required.');
  process.exit(1);
}
mkdirSync(outDir, { recursive: true });

const timing = (label, started) =>
  console.log(`[timing] ${label}: ${Math.round(performance.now() - started)} ms`);
const transient = error => Object.assign(error, { exitCode: 75 });
const defect = error => Object.assign(error, { exitCode: 1 });

const runtime = process.env.OMGITHUB_PLAYWRIGHT_DIR ||
  join(process.env.HOME, '.local/share/omgithub-playwright');
const require = createRequire(join(runtime, 'package.json'));
let chromium;
try {
  ({ chromium } = require('playwright'));
} catch (error) {
  console.error('Cannot load Playwright:', error.message);
  process.exit(75);
}

const views = [['desktop', 1440, 900], ['mobile', 390, 844]];
let browser;
const defects = [];

try {
  const launchStarted = performance.now();
  browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || '/usr/bin/chromium',
    headless: true,
    timeout: 30000,
    args: [
      '--no-sandbox',
      '--use-gl=angle',
      '--use-angle=swiftshader',
      '--enable-unsafe-swiftshader',
      '--disable-dev-shm-usage',
      '--disable-gpu-sandbox'
    ]
  }).catch(error => { throw transient(error); });
  timing('browser launch', launchStarted);

  for (const [name, width, height] of views) {
    const viewStarted = performance.now();
    let page;
    try {
      page = await browser.newPage({
        viewport: { width, height },
        deviceScaleFactor: 1
      }).catch(error => { throw transient(error); });
      page.setDefaultTimeout(30000);

      const pageErrors = [];
      page.on('pageerror', error => pageErrors.push(error.message));
      page.on('console', message => {
        if (message.type() === 'error') pageErrors.push(message.text());
      });

      // The public preview can briefly return 404 while a deployment rolls.
      // Retry that and 5xx/network failures, then report them as transient.
      let response = null;
      let navError = null;
      for (let attempt = 1; attempt <= 3; attempt++) {
        try {
          response = await page.goto(url, { waitUntil: 'load', timeout: 60000 });
          if (response && response.ok()) break;
          navError = new Error(`HTTP ${response?.status() ?? 'no response'} loading ${url}`);
          if (response && ![404, 408, 429, 500, 502, 503, 504].includes(response.status())) {
            throw defect(navError);
          }
        } catch (error) {
          if (error.exitCode) throw error;
          navError = error;
        }
        if (attempt < 3) await page.waitForTimeout(1500 * attempt);
      }
      if (!response || !response.ok()) throw transient(navError || new Error('navigation failed'));

      const renderStarted = performance.now();
      try {
        await page.waitForFunction(() => {
          const fatal = document.getElementById('fatal');
          if (fatal && !fatal.classList.contains('hidden')) return true;
          const loading = document.getElementById('loading');
          const menu = document.getElementById('menu');
          return Boolean(window.game?.world) &&
            Boolean(loading?.classList.contains('hidden')) &&
            Boolean(menu) && !menu.classList.contains('hidden');
        }, null, { timeout: 90000 });
      } catch (error) {
        throw defect(new Error(`app did not render (${name}): ${error.message}`));
      }
      timing(`render wait (${name})`, renderStarted);

      const fatalText = await page.evaluate(() => {
        const fatal = document.getElementById('fatal');
        if (!fatal || fatal.classList.contains('hidden')) return '';
        return document.getElementById('fatal-msg')?.textContent || 'renderer offline';
      });
      if (fatalText) throw defect(new Error(`renderer offline (${name}): ${fatalText}`));

      await page.waitForTimeout(1200);
      const shotStarted = performance.now();
      await page.screenshot({
        path: join(outDir, `final-${name}.png`),
        timeout: 30000
      }).catch(error => { throw transient(error); });
      timing(`screenshot (${name})`, shotStarted);

      if (pageErrors.length) {
        defects.push(new Error(`${name} page errors: ${pageErrors.slice(0, 4).join(' | ')}`));
      }
    } catch (error) {
      if (error.exitCode === 75) throw error;
      defects.push(error);
    } finally {
      await page?.close().catch(() => {});
      timing(`view (${name})`, viewStarted);
    }
  }

  if (defects.length) throw defects[0];
  console.log(`Captured ${join(outDir, 'final-desktop.png')} and ${join(outDir, 'final-mobile.png')}`);
} catch (error) {
  console.error(error?.stack || error);
  process.exitCode = error?.exitCode || 1;
} finally {
  if (browser) await browser.close().catch(() => {});
}
NODE
status=$?
set -e
echo "[timing] capture: exit ${status}"
exit "$status"
