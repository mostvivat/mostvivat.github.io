# Local validation report

**31 December 2026 · Development branch · Windows · Node.js 24.19.0 · Next.js 16.5.3 · Playwright 1.66.1**

The local production export passed the full [validation command](../package.json). This is a point-in-time local report, not a claim that GitHub Actions has run or that a release was published.

| Check | Result |
| --- | --- |
| ESLint, zero-warning policy | Passed |
| Strict TypeScript and Next route generation | Passed |
| Node tests for GitHub data | 5 passed |
| Static export | Passed: homepage, six project pages, 404, sitemap, robots, favicon |
| Chromium 161 | 16 passed |
| Firefox 162 | 9 passed |
| WebKit 27.2 | 9 passed |
| Mobile Chromium (Pixel 7 emulation) | 9 passed |
| **Playwright total** | **43 passed, 0 failed, 0 skipped** |
| Workflow syntax and expressions | Passed with actionlint 1.7.12 |
| Dependency audit | No known vulnerabilities reported by npm audit at the time of review |

## Evidence and limitations

- The shared browser suite covers desktop and mobile navigation, theme persistence, command search and keyboard focus, project filters, case study routing, the timeline, profile URLs, the PDF signature, custom 404, keyboard tabs, the seeded checkout defect, recovery and downloaded JSON contents.
- Additional Chromium checks verify the configured employment records, live DOM links to source files, canonical URLs, Open Graph assets, clipboard behavior, and page width at 320, 375, 768 and 1024 CSS pixels. Local requests are monitored for HTTP errors during the case-study journey.
- axe-core checked the dark homepage, command palette, light homepage and a project detail page using WCAG A/AA tags through 2.2. No automated violations were reported. Automated tests do not establish full accessibility conformance or replace assistive-technology testing.
- Inspected desktop, tablet and phone layouts, the public PDF, and social images. A Windows-only Next.js prefetch filename mismatch initially caused 404s; export normalization fixed it and a regression test now monitors local responses.
- All six repository links, their revision-pinned evidence and the Vercel demo returned HTTP 200 during a separate link check. LinkedIn blocked automated retrieval. The LinkedIn target matches the profile README; the browser tests check the configured destination, not LinkedIn availability.
- The deployed artifact does not contain the archived portfolio. A direct unknown local URL returned the custom HTML with HTTP 404. The original Pages deployment was not modified.

## Reproduce and inspect

Run `npm ci`, install the three Playwright engines, and run `npm run validate`. Run `npm run report` to inspect the latest Playwright HTML report on the local machine. Generated reports are not tracked in Git. After an authorized GitHub run, the same report is available under **Artifacts → playwright-report** on the [workflow run](https://github.com/mostvivat/mostvivat.github.io/actions/workflows/portfolio.yml).
