#!/usr/bin/env node
// Runs axe-core WCAG 2.2 AA audit against PREVIEW_URL via puppeteer-core + chrome-launcher
// and writes a report array compatible with scripts/quality-gate.mjs.
import { writeFileSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { launch } from 'chrome-launcher';
import puppeteer from 'puppeteer-core';

const require = createRequire(import.meta.url);
const url = process.argv[2] || process.env.PREVIEW_URL;
const outFile = process.argv[3] || 'axe-results.json';

if (!url || !/^https?:\/\//.test(url)) {
  console.error('run-axe: provide a valid http(s) URL via argv or PREVIEW_URL');
  process.exit(2);
}

let chrome;
let browser;
try {
  chrome = await launch({
    chromeFlags: ['--headless=new', '--no-sandbox', '--disable-gpu']
  });
  browser = await puppeteer.connect({
    browserURL: `http://127.0.0.1:${chrome.port}`,
    defaultViewport: { width: 1280, height: 800 }
  });
  const page = await browser.newPage();
  const response = await page.goto(url, { waitUntil: 'networkidle2', timeout: 20000 });
  if (!response || !response.ok()) {
    throw new Error(`HTTP ${response?.status() ?? 'unknown'} loading ${url}`);
  }
  await page.waitForSelector('main', { timeout: 10000 });

  const axeSource = readFileSync(require.resolve('axe-core'), 'utf8');
  await page.evaluate(axeSource);
  const results = await page.evaluate(async () => {
    return globalThis.axe.run(globalThis.document, {
      runOnly: {
        type: 'tag',
        values: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']
      }
    });
  });

  writeFileSync(outFile, JSON.stringify([{ url: page.url(), violations: results.violations }], null, 2));
  console.log(`run-axe: audited ${page.url()}, found ${results.violations.length} violation(s)`);
} catch (err) {
  console.error('run-axe: failed:', err.message);
  process.exitCode = 2;
} finally {
  if (browser) await browser.disconnect().catch(() => {});
  if (chrome) chrome.kill();
}
