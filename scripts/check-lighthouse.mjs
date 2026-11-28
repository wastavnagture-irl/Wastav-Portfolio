#!/usr/bin/env node
// Runs Lighthouse against PREVIEW_URL (if http* arg or PREVIEW_URL is set) and enforces budgets.
// Exit 0: passes; 1: budget exceeded; 2: invalid/incomplete report.
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const arg = process.argv[2];
const isUrlArg = typeof arg === 'string' && /^https?:\/\//.test(arg);
const previewUrl = isUrlArg ? arg : (!arg && process.env.PREVIEW_URL ? process.env.PREVIEW_URL : null);
const reportFile = (!isUrlArg && arg) ? arg : (process.argv[3] || 'lighthouse-results.json');

if (previewUrl) {
  try {
    const lhEntry = resolve('node_modules/lighthouse/cli/index.js');
    execFileSync(
      process.execPath,
      [
        lhEntry,
        previewUrl,
        '--output=json',
        `--output-path=${reportFile}`,
        '--quiet',
        '--chrome-flags=--headless=new --no-sandbox'
      ],
      { stdio: 'inherit' }
    );
  } catch (err) {
    console.error('check-lighthouse: failed running Lighthouse:', err.message);
    process.exit(2);
  }
}

try {
  const report = JSON.parse(readFileSync(reportFile, 'utf8'));
  const perfScore = report?.categories?.performance?.score;
  const lcp = report?.audits?.['largest-contentful-paint']?.numericValue;
  const cls = report?.audits?.['cumulative-layout-shift']?.numericValue;

  if (typeof perfScore !== 'number' || typeof lcp !== 'number' || typeof cls !== 'number') {
    throw new Error('Incomplete Lighthouse report');
  }

  const perfPct = Math.round(perfScore * 100);
  console.log(`lighthouse: performance=${perfPct}, LCP=${Math.round(lcp)}ms, CLS=${cls.toFixed(4)}`);

  const failures = [];
  if (perfPct < 90) failures.push(`performance ${perfPct} < 90`);
  if (lcp > 2500) failures.push(`LCP ${Math.round(lcp)}ms > 2500ms`);
  if (cls > 0.1) failures.push(`CLS ${cls.toFixed(4)} > 0.1`);

  if (failures.length > 0) {
    console.error('lighthouse gate failed:', failures.join(', '));
    process.exitCode = 1;
  }
} catch (err) {
  console.error('check-lighthouse: unreadable or incomplete report:', err.message);
  process.exitCode = 2;
}
