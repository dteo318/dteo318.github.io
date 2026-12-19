# dteo318.github.io

Personal portfolio website for Daniel Teo — Full-Stack Product Engineer based in Seattle.

Live site: [https://dteo318.github.io](https://dteo318.github.io)

## Getting started

```bash
git clone https://github.com/dteo318/dteo318.github.io.git
cd dteo318.github.io/portfolio-app
npm install
npm run dev
```

Open `http://localhost:3000`.

## Verification

Run the full verification suite from `portfolio-app/`:

```bash
npm run verify        # typecheck, lint, unit tests, static build, e2e, and a11y checks
npm run screenshots   # capture multi-viewport light/dark screenshots into artifacts/screenshots/
```

For first-time browser testing on a fresh machine, run `npx playwright install chromium`.

## Docs & agent workflow

Start with [AGENTS.md](AGENTS.md) and the docs under [docs/](docs/):

- [docs/product.md](docs/product.md)
- [docs/content.md](docs/content.md)
- [docs/design-system.md](docs/design-system.md)
- [docs/animation.md](docs/animation.md)
- [docs/architecture.md](docs/architecture.md)
- [docs/verification.md](docs/verification.md)
