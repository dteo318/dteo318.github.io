# Verification

How agents and humans prove a change is ready before merging or deploying.

## Verification loop

**Implement → `npm run check` → `npm run build` → `npm run test:e2e` / `test:a11y` → `npm run screenshots` (inspect images) → Report**

All commands run from `portfolio-app/`.

## Command reference

| Command | What it does |
| --- | --- |
| `npm run typecheck` | Runs `tsc --noEmit` across the app and tests |
| `npm run lint` | Runs ESLint (`next/core-web-vitals`, `next/typescript`) |
| `npm run test:unit` | Runs Vitest unit tests (`tests/unit/**/*.test.{ts,tsx}`) |
| `npm run check` | Runs `typecheck`, `lint`, and `test:unit` |
| `npm run build` | Builds the static export into `portfolio-app/out/` |
| `npm run test:e2e` | Serves `out/` locally and runs Playwright functional + responsive checks |
| `npm run test:a11y` | Runs Playwright + `@axe-core/playwright` WCAG checks against `out/` |
| `npm run screenshots` | Captures full-page and above-the-fold screenshots in `artifacts/screenshots/` |
| `npm run verify` | Complete gate: `check` + `build` + `test:e2e` + `test:a11y` |

> First-time Playwright setup on a fresh machine: `npx playwright install chromium`.

## Quality gates

- **Zero TypeScript or ESLint errors.**
- **Zero unit test failures.**
- **Zero browser console errors or uncaught page errors** during e2e navigation.
- **Zero failed same-origin network requests** (broken images, fonts, PDFs, CSS/JS).
- **Zero horizontal overflow** across tested viewports (`320×568`, `390×844`, `768×1024`, `1440×900`).
- **Zero serious or critical axe-core accessibility violations** (WCAG 2.1 A/AA) in light and dark modes.
- **Reduced motion:** interactive controls remain functional with `prefers-reduced-motion: reduce`.
- **Target for Phase 05 launch:** Lighthouse Performance ≥ 95, Accessibility ≥ 95, SEO ≥ 95.

## Screenshots & visual inspection

`npm run screenshots` builds-free serves `portfolio-app/out/` and saves PNGs under `portfolio-app/artifacts/screenshots/` (gitignored):

- `desktop-light-fold.png` / `desktop-light-full.png` (1440×900)
- `desktop-dark-fold.png` / `desktop-dark-full.png` (1440×900)
- `tablet-light-fold.png` (768×1024)
- `mobile-light-fold.png` / `mobile-light-full.png` (390×844)
- `mobile-320-fold.png` (320×568)

Whenever you change layout, colors, typography, imagery, or animations, run `npm run build && npm run screenshots` and inspect the captured PNGs before concluding.

## What to run by change type

- **Docs only:** confirm links and formatting; no full browser run needed.
- **Content / copy:** `npm run verify` + inspect desktop and mobile screenshots.
- **UI / styling / layout / animation:** `npm run verify` + `npm run screenshots` (inspect all viewports and dark mode).
- **CI / build config:** run `npm run verify` locally and verify workflow YAML syntax.
