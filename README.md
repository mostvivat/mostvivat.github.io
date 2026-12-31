# Vivat Chongsomchit · QA Engineer

[![Portfolio CI](https://github.com/mostvivat/mostvivat.github.io/actions/workflows/portfolio.yml/badge.svg?event=push)](https://github.com/mostvivat/mostvivat.github.io/actions/workflows/portfolio.yml)
[![GitHub Pages deployment](https://img.shields.io/github/deployments/mostvivat/mostvivat.github.io/github-pages?label=Pages)](https://github.com/mostvivat/mostvivat.github.io/deployments)
[![Test report](https://img.shields.io/badge/Playwright-test%20report-7254dd)](./docs/validation.md)

A static portfolio for a Bangkok-based software QA engineer. It pairs seven source-linked case studies with an interactive checkout lab, employment history, technical skills, a public résumé and build-time GitHub activity.

**Target:** [mostvivat.github.io](https://mostvivat.github.io/) · **Review branch:** `develop/qa-portfolio`. The target URL and badges describe GitHub, not the local preview. This branch does not automatically publish on a push, pull request, or merge. The original site is preserved in [legacy](./legacy) and at commit `b3fda5a`.

![Vivat Chongsomchit — Engineering Quality. Building Confidence.](./public/images/overview.png)

## Run locally

Use Node.js 24 LTS and npm. From this repository's root:

```sh
npm ci
npx playwright install chromium firefox webkit
npm run dev
```

Visit [localhost:3000](http://localhost:3000). For Linux CI or a fresh Linux workstation, use `npx playwright install --with-deps chromium firefox webkit`. The dev server uses the existing GitHub snapshot. Press **Ctrl+K** or **⌘K** for navigation. The first visit is dark; the theme button stores a preference in the browser.

To inspect the same artifact that Pages receives:

```sh
npm run build
npm run preview
```

Open [localhost:4173](http://localhost:4173). Next.js writes a static export to `out/`; no production Node server or runtime secrets are needed.

## Verify

```sh
npm run validate
```

This runs lint, strict type checking, Node tests, a production build and the Playwright suite in order. Each step is also available separately:

| Command | What to check |
| --- | --- |
| `npm run lint` | Next.js, React and TypeScript rules, zero warnings |
| `npm run typecheck` | App Router route types and application/test types |
| `npm run test:unit` | Public metadata allowlist, contribution parsing and fallback behavior |
| `npm run build` | GitHub refresh, static rendering and export finalization |
| `npm test` | Browser tests against an existing production export; starts the preview if needed |
| `npm test -- --project=chromium --headed` | Focused local debugging |
| `npm run report` | Open the latest interactive Playwright HTML report |

See the [local validation report](./docs/validation.md). The full report is generated at `playwright-report/index.html`. For CI, open a [workflow run](https://github.com/mostvivat/mostvivat.github.io/actions/workflows/portfolio.yml), download **playwright-report** from Artifacts, unzip it, then run `npx playwright show-report <extracted-folder>`. Failure screenshots and retained traces are linked from the report. Reports expire after 14 days and are never served with the portfolio.

## Update content

- [Profile and navigation](./src/data/profile.ts): copy, social links, contact, photo and download path.
- [Experience](./src/data/experience.ts), [education](./src/data/education.ts), [certificates](./src/data/certifications.ts) and [skills](./src/data/skills.ts): verified public details only. Replace the [downloadable PDF](./public/Vivat-Chongsomchit-Resume.pdf) with a public-safe copy when changing the résumé. Do not commit a private CV.
- [Projects](./src/data/projects.ts): editorial fields, category, technologies, demo and revision-pinned evidence. Update the selection in [the GitHub loader](./scripts/github.mjs) if adding a repository, then run `npm run github:refresh`. Supply artwork in [ProjectArt](./src/components/projects.tsx) and regenerate share cards.
- [QA lab](./src/data/lab.ts): illustrative test snippets, deterministic fixtures and expected checkout values. The browser demo does not run Playwright or use a real store.
- To refresh social previews after an editorial or design change, run `npm run build`, start `npm run preview`, then run `npm run social` in another terminal. Check the generated 1200 × 630 PNGs and rebuild. The share previews are committed so routine builds need no browser before the testing step.

No environment variables are required. See [.env.example](./.env.example) for the optional server-only `GITHUB_TOKEN` and `GITHUB_DATA_OFFLINE=1`. Use shell environment variables or a local, ignored `.env.local`. A failed or incomplete GitHub refresh preserves the [validated snapshot](./src/data/github.json); its dates remain visible rather than pretending it is current.

## Release to GitHub Pages

1. Review the development branch locally and approve the public content, including the photo, employment summary, résumé and contact links. Do not push or merge before authorization.
2. Once approved for GitHub review, push the separate branch without force, open a pull request against `main` and verify **Validate static site**. Keep the existing publishing source in place during review.
3. At approved cutover, check **Settings → Pages → Build and deployment**. If Pages currently serves directly from a branch, switch the source to **GitHub Actions** before merging the Next.js source so the branch publisher cannot publish an unbuilt tree. Merge the reviewed pull request. Restrict the `github-pages` environment to `main`; add a required reviewer if desired.
4. Go to **Actions → Portfolio CI and Pages → Run workflow**. Choose `main` and enable **Publish this reviewed main build to GitHub Pages**. Without that explicit input the workflow validates only. The deploy job receives the exact `out/` artifact tested by the successful validation job.
5. Inspect the deployment URL, a deep link such as [the Playwright case study](https://mostvivat.github.io/projects/playwright/), a nonexistent path, the theme toggle, and the PDF download. To roll back, restore the previously approved revision through a reviewed revert and redeploy it. For the original static site, use the preserved legacy tree with its original Pages publishing method. Never rewrite branch history.

[Architecture and data flow](./docs/architecture.md) · [Source review](./docs/sources.md) · [CI workflow](./.github/workflows/portfolio.yml)
