# Constraints

Last reviewed: 2026-11-28

## Floor (always enforced, no setup required)

- No new suppression comments: `@ts-ignore`, `@ts-nocheck`, `eslint-disable`, `biome-ignore`, `# noqa`, `# type: ignore`
- No unimplemented stubs: `throw new Error("Not implemented")`, empty `catch {}`, `TODO` placeholders
- No skipped or deleted tests without a reason in the commit message
- No secrets in source
- This file does not get weakened to make a change pass

## Enforced with numbers

| Dimension | Rule | Checked by | Runs at |
|-----------|------|-----------|---------|
| Floor | Zero diff-scoped floor violations | `npm run check:floor` | every edit |
| Lint | Zero ESLint errors or warnings | `npm run lint` | every edit |
| Build | Clean Vite production bundle | `npm run build` | task end |
| Bundle: JS | Initial entry JS chunk <= 155 kB (keeps total < 200 kB budget) | `npm run check:size` | task end |
| Bundle: CSS | CSS bundle <= 15 kB | `npm run check:size` | task end |
| Asset: Portrait | Hero portrait WebP <= 60 kB raw (replaces 1.02 MB PNG) | `npm run check:size` | task end |
| Accessibility | Zero critical or serious WCAG 2.2 AA violations | `npm run check:a11y` | preview deploy |
| Performance | Lighthouse Performance >= 90, LCP <= 2500 ms, CLS <= 0.1 | `npm run check:perf` | preview deploy |

## Measured, not yet enforced

| Metric | Baseline (Pre-Upgrade) | Direction |
|--------|------------------------|-----------|
| Initial JS entry (gzip) | 130.63 kB (414.38 kB raw) | must stay <= 155 kB |
| Hero portrait asset | 1015.56 kB PNG | replaced by <= 60 kB WebP |
| Build time | 1.07s | track only |

## Exceptions

| ID | Rule | Path | Reason | Owner | Expires |
|----|------|------|--------|-------|---------|
