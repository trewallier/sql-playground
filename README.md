# SQL Playground

Frontend-only SQL learning app. A real **SQLite** database (via [sql.js](https://sql.js.org/)) runs entirely in your browser — including on mobile. No backend, no accounts.

**Live site (after Pages is enabled):** https://trewallier.github.io/sql-playground/

## Features

- In-browser SQLite with resettable sample data
- Guided lessons covering SELECT, filtering, joins, and aggregates
- Multiple sample datasets (Bookstore, Cafe, Sports league, Film club)
- Free **Playground** against any registered dataset
- Extensible content registry for more lessons and datasets

## Local development

Requires Node.js 22+ (`.nvmrc` tracks current Node LTS).

```bash
npm ci
npm run dev
```

Other scripts:

| Script | Purpose |
| --- | --- |
| `npm run lint` | Oxlint |
| `npm run typecheck` | TypeScript project build check |
| `npm test` | Vitest (SqlEngine + content registry) |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Preview the production build |

## GitHub Pages setup

1. Repo **Settings → Pages → Build and deployment → Source**: **GitHub Actions**
2. Merge to `main` (or run the **Deploy to GitHub Pages** workflow manually)
3. Optional: protect `main` and require the **CI** workflow

The deploy workflow sets Vite `base` from `actions/configure-pages` so project-site paths (`/sql-playground/`) work.

## Low-maintenance automation

| Workflow / config | Role |
| --- | --- |
| `.github/workflows/ci.yml` | Lint, typecheck, test, build on PRs and `main` |
| `.github/workflows/pages.yml` | Build + deploy static site to Pages |
| `.github/workflows/codeql.yml` | Code scanning (push/PR + weekly) |
| `.github/dependabot.yml` | Weekly npm + GitHub Actions updates |
| `.github/workflows/dependency-review.yml` | PR dependency review (opt-in via repo variable) |

Also under **Settings → Code security**:

- Enable **Dependency graph**
- Enable **Dependabot alerts** / security updates
- Enable **Code scanning** if prompted

Then set repository variable `DEPENDENCY_REVIEW_ENABLED=true` (**Settings → Secrets and variables → Actions → Variables**) to turn on the dependency-review workflow.



## Adding content

Content lives under `src/content/`:

1. **Dataset** — add `src/content/datasets/<id>.sql` and a small module exporting a `Dataset`, then register it in `src/content/index.ts`.
2. **Lesson** — add `src/content/lessons/<id>.ts` with `datasetId` pointing at a registered dataset, then register it in `src/content/index.ts`.
3. Link the lesson from the home page or nav if you want it discoverable.

Soft checks on lesson steps use optional `expectedColumns` / `minRows`. Stronger checkers can be added later without changing the registry shape.

## Architecture notes

- `src/db/SqlEngine.ts` wraps sql.js (`init` / `exec` / `reset` / `getSchema`). Swap engines later behind this API if needed.
- WASM assets are served from `public/` (`sql-wasm.wasm` and `sql-wasm-browser.wasm`); `postinstall` refreshes them from `sql.js`.
- Database state is **in-memory only**; Reset DB reloads the seed SQL.

## License

GPL-3.0 — see [LICENSE](LICENSE).
