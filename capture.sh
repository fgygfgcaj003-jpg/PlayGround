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
const RENDER_TIMEOUT = Number(process.env.CAPTURE_RENDER_TIMEOUT_MS) || 120000;
let browser;
const defects = [];

async function navigate(page, resetErrors) {
  let response = null;
  let navError = null;
  for (let attempt = 1; attempt <= 3; attempt++) {
    resetErrors();
    try {
      const started = performance.now();
      response = await page.goto(url, { waitUntil: 'load', timeout: 60000 });
      timing(`navigation (attempt ${attempt})`, started);
      if (response && response.ok()) {
        const type = (response.headers()['content-type'] || '').toLowerCase();
        if (type.includes('text/html')) return response;
        navError = new Error(`unexpected content-type "${type || '(none)'}" loading ${url}`);
      } else {
        navError = new Error(`HTTP ${response?.status() ?? 'no response'} loading ${url}`);
        if (response && ![404, 408, 429, 500, 502, 503, 504].includes(response.status())) {
          throw defect(navError);
        }
      }
    } catch (error) {
      if (error.exitCode) throw error;
      navError = error;
    }
    if (attempt < 3) await page.waitForTimeout(1500 * attempt);
  }
  throw transient(navError || new Error('navigation failed'));
}

async function waitForRender(page, name, errors) {
  const started = performance.now();
  try {
    await page.waitForFunction(() => {
      const fatal = document.getElementById('fatal');
      if (fatal && !fatal.classList.contains('hidden')) return true;
      const loading = document.getElementById('loading');
      const menu = document.getElementById('menu');
      return Boolean(window.game?.world) &&
        Boolean(loading?.classList.contains('hidden')) &&
        Boolean(menu) && !menu.classList.contains('hidden');
    }, null, { timeout: RENDER_TIMEOUT });
    timing(`render wait (${name})`, started);
  } catch (error) {
    timing(`render wait (${name}) failed`, started);
    await page.screenshot({
      path: join(outDir, `failure-${name}.png`),
      timeout: 30000
    }).catch(() => {});
    const state = await page.evaluate(() => ({
      hasGame: Boolean(window.game),
      hasWorld: Boolean(window.game?.world),
      loadingHidden: Boolean(document.getElementById('loading')?.classList.contains('hidden')),
      menuHidden: document.getElementById('menu')?.classList.contains('hidden') ?? true
    })).catch(() => null);
    const currentErrors = errors();
    if (currentErrors.length || state?.hasWorld || state?.loadingHidden) {
      const detail = currentErrors.length
        ? `; page errors: ${currentErrors.slice(0, 4).join(' | ')}`
        : `; state: ${JSON.stringify(state)}`;
      throw defect(new Error(`app did not render (${name}): ${error.message}${detail}`));
    }
    // The document loaded but the module bundle never started. This is usually
    // a cold/still-rolling deployment, so let the controller retry.
    throw transient(new Error(`app did not render in time (${name}): ${error.message}`));
  }
}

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
      const consoleErrors = [];
      const badResponses = [];
      const failedRequests = [];
      const resetErrors = () => {
        pageErrors.length = 0;
        consoleErrors.length = 0;
        badResponses.length = 0;
        failedRequests.length = 0;
      };
      page.on('pageerror', error => pageErrors.push(error.message));
      page.on('console', message => {
        if (message.type() === 'error') consoleErrors.push(message.text());
      });
      page.on('response', response => {
        if (response.status() >= 400) {
          badResponses.push({
            status: response.status(),
            url: response.url(),
            type: response.request().resourceType()
          });
        }
      });
      page.on('requestfailed', request => {
        failedRequests.push({
          url: request.url(),
          type: request.resourceType(),
          error: request.failure()?.errorText || 'request failed'
        });
      });

      await navigate(page, resetErrors);
      await waitForRender(page, name, () => [...pageErrors, ...consoleErrors]);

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

      const blocking = [
        ...badResponses.filter(r => ['document', 'script', 'stylesheet'].includes(r.type)),
        ...failedRequests.filter(r => ['document', 'script', 'stylesheet'].includes(r.type))
      ];
      const nonResourceConsoleErrors = consoleErrors.filter(
        message => !/^Failed to load resource:/i.test(message)
      );
      if (pageErrors.length) {
        defects.push(new Error(`${name} page errors: ${pageErrors.slice(0, 4).join(' | ')}`));
      } else if (nonResourceConsoleErrors.length) {
        defects.push(new Error(`${name} console errors: ${nonResourceConsoleErrors.slice(0, 4).join(' | ')}`));
      } else if (blocking.length) {
        defects.push(new Error(
          `${name} blocking resource failures: ${blocking.slice(0, 4).map(r => `${r.status || r.error} ${r.type} ${r.url}`).join(' | ')}`
        ));
      } else {
        const warnings = [
          ...badResponses.map(r => `HTTP ${r.status} ${r.type} ${r.url}`),
          ...failedRequests.map(r => `${r.error} ${r.type} ${r.url}`),
          ...consoleErrors.filter(message => /^Failed to load resource:/i.test(message))
        ];
        if (warnings.length) console.log(`[warning] ${name}: ${warnings.slice(0, 6).join(' | ')}`);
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
