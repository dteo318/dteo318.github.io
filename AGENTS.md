# AGENTS.md

Entry point for coding agents working in Daniel Teo's portfolio repository (`dteo318.github.io`).

## What this repo is

A static-exported Next.js (App Router, TypeScript, Tailwind CSS 4) personal portfolio deployed to GitHub Pages. The Next.js app lives in `portfolio-app/`.

## Source-of-truth docs

Read only the docs relevant to your task:

- [docs/product.md](docs/product.md) — positioning, audience, page structure, and phased roadmap.
- [docs/content.md](docs/content.md) — approved narrative, career facts, personal story, and copy guardrails (do not invent achievements or publish private/proprietary details).
- [docs/design-system.md](docs/design-system.md) — Pacific Northwest / Midnight Seattle palette, work-first layout, Cartoon Miso art direction, and responsive standards.
- [docs/animation.md](docs/animation.md) — motion language, Miso state machine, timing/spring guidance, and reduced-motion requirements.
- [docs/architecture.md](docs/architecture.md) — static-export constraints, directory conventions, and deployment setup.
- [docs/verification.md](docs/verification.md) — verification commands, browser checks, screenshots, and definition of done.

## Working directory & commands

Run all `npm` commands from `portfolio-app/`:

```bash
cd portfolio-app
npm run dev            # Start Next.js dev server (Turbopack)
npm run typecheck      # TypeScript check (tsc --noEmit)
npm run lint           # ESLint
npm run test:unit      # Vitest unit tests
npm run check          # typecheck + lint + test:unit
npm run build          # Static production build into portfolio-app/out/
npm run test:e2e       # Playwright smoke & interaction tests against out/
npm run test:a11y      # Playwright + axe-core accessibility checks against out/
npm run screenshots    # Capture desktop/tablet/mobile screenshots (light + dark)
npm run verify         # Full gate: check + build + test:e2e + test:a11y
```

## Conventions

- **Keep it static-export compatible.** `next.config.ts` uses `output: "export"`. Do not add server actions, API routes, dynamic server rendering, or unconfigured `next/image` optimization that breaks `out/`.
- **Respect the approved narrative.** Follow [docs/content.md](docs/content.md). Keep DoorDash copy qualitative (no raw résumé metrics on the public page; link to `public/resume.pdf`), skip internal org-chart history, and use fictional data for interactive demos.
- **Respect the visual direction.** Work-first layout, Pacific Northwest light theme + Midnight Seattle dark theme, and Cartoon Miso. Do not introduce competing color palettes or heavy decorative chrome without approval.
- **Animate safely.** Prefer `transform` and `opacity`, avoid layout thrashing, and always respect `prefers-reduced-motion: reduce`.
- **Keep docs accurate.** When changing commands, architecture, or approved design tokens, update the matching file in `docs/`.
- **Check your work visually.** For UI, layout, or motion changes, run `npm run screenshots` (and inspect the images) in addition to `npm run verify`.

## Definition of done

1. `npm run verify` passes with zero errors (typecheck, lint, unit tests, static build, e2e, and no serious/critical axe violations).
2. For UI or animation changes: inspect fresh screenshots across desktop and mobile (light and dark), verify no horizontal overflow or console errors, and confirm reduced-motion behavior.
3. Keep diffs scoped to the task; do not modify `public/resume.pdf` or deploy workflows unless requested.
