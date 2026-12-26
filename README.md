# levijkuhn.github.io

My personal website, live at https://levijkuhn.github.io/. Built with [Astro](https://astro.build) and published to GitHub Pages on every push to `master`.

## Setup

Needs Node 24.

```sh
npm ci
npx playwright install chromium   # once, and again after a Playwright update
```

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Starts the site locally and reloads as you edit |
| `npm run build` | Builds the site into `dist/` |
| `npm run preview` | Serves the built site |
| `npm test` | Builds the site and tests it in Chromium |
| `npm run lint` | Checks types and code style; any warning fails |
| `npm run demo` | Records a captioned video and screenshots into `demo-results/` |

Pull requests run the build, linting and tests (`.github/workflows/checks.yml`).
