# Architecture

## Stack

- **Framework:** Next.js 15 (App Router, static export via `output: "export"` in `portfolio-app/next.config.ts`)
- **UI:** React 19, TypeScript (strict), Tailwind CSS 4, Radix primitives / shadcn-style UI components
- **Icons:** `lucide-react` + inline SVG / `@svgr/webpack`
- **Testing & QA:** Vitest (unit), Playwright (e2e + visual captures), `@axe-core/playwright` (accessibility)
- **Hosting:** GitHub Pages (GitHub Actions publishes `portfolio-app/out/`)

## Constraints

- **Static-only hosting:** Everything must compile cleanly to `portfolio-app/out/` with no Node server at runtime.
- **Images:** Keep `unoptimized` or static asset paths under `public/` so exported HTML works cleanly on GitHub Pages.
- **SVG imports:** `turbopack.rules` in `next.config.ts` handles `*.svg` via `@svgr/webpack`; note that production `next build` uses Webpack unless `--turbopack` is passed. Prefer explicit React SVG components or `<img>` from `public/` to stay bundler-agnostic.
- **Client-side state only:** Interactive demos, Miso state, snow mode, and local pet counter run client-side. No backend or API keys required.

## Repository layout

```text
portfolio/
├── AGENTS.md
├── README.md
├── docs/                      # Product, content, design, animation, architecture, verification
├── .github/workflows/
│   ├── verify.yml             # PR & manual checks (Node 22)
│   └── deploy.yml             # Verify and publish the static export
└── portfolio-app/
    ├── src/
    │   ├── app/               # App Router entry (layout, page, globals, icon)
    │   ├── components/        # Shared UI components (evolving into ui/ + layout/)
    │   ├── content/           # (Phase 03) Typed structured content modules
    │   ├── features/          # (Phase 03-04) DoorDash funnel, Miso, Postcards, Playground
    │   └── lib/               # Hooks and utilities
    ├── public/                # Static images, SVGs, resume.pdf
    ├── tests/
    │   ├── unit/              # Vitest unit tests
    │   ├── e2e/               # Playwright smoke, interaction, and responsive tests
    │   └── a11y/              # Playwright + axe-core checks
    └── scripts/
        └── capture-screenshots.mjs   # Multi-viewport light/dark screenshot capture
```

## CI/CD

- **Node version:** Node 22 in GitHub Actions (matches modern Next.js 15 and Playwright requirements).
- **`verify.yml`:** Runs on pull requests to `main` and manual dispatch (typecheck, lint, unit tests, static build, Playwright e2e + a11y).
- **`deploy.yml`:** Runs on pushes to `main`; runs the full verification suite before deploying `./portfolio-app/out` through GitHub Pages. Failed checks block deployment.
