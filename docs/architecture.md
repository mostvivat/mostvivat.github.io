# Portfolio architecture

## Request and build boundaries

The site is exported by Next.js App Router. [Next configuration](../next.config.ts) enables static output, unoptimized local images and trailing slashes. The production host serves files only. No middleware, server actions, sessions or runtime API routes are required.

1. The [prebuild script](../scripts/github.mjs) fetches public repository metadata and the public GitHub contribution calendar. It matches dates to tooltips by ID, sorts them, checks contiguity and the published total, validates repository names and URLs and writes an allowlisted snapshot by atomic rename. Only the REST request can receive a token. Redirects are rejected and requests have a timeout.
2. On network error, rate limiting, unknown markup or an incomplete response, the loader validates and uses the existing [snapshot](../src/data/github.json). An invalid cache without a valid replacement fails the build rather than fabricating activity. The calendar is a rolling year and can include a partial extra week. GitHub can change its HTML format; start with the parser tests if the snapshot stops advancing.
3. Server components render the [homepage](../src/app/page.tsx), [case studies](../src/app/projects/%5Bslug%5D/page.tsx), metadata, sitemap, robots instructions and [404](../src/app/not-found.tsx). Project slugs drive static route generation and the sitemap. A missing slug cannot trigger on-demand server rendering.
4. [Export finalization](../scripts/export.mjs) writes a Pages marker. On Windows only, it also supplies flat filenames for nested Next 16.5 prefetch segments. This matches the URLs requested by the client and the native Linux output. The resource regression test covers this behavior.
5. Playwright serves the export at port 4173. The deployment workflow can package **only** the validated output. Branch pushes and pull requests have no Pages deployment step. A manual main-branch release grants Pages and OIDC write permissions only to the dedicated deployment job.

## UI and content model

- [Typed data modules](../src/data) keep personal information and project copy outside page layout. The private source CV is not a web asset. The public PDF is a separate edited summary.
- [Header](../src/components/header.tsx) owns active-section tracking, the mobile menu, Ctrl/Cmd+K search, arrow/Enter shortcuts and the native modal dialog. A small pre-paint script restores only validated theme values, with dark as fallback. The application uses no analytics or tracking cookies.
- The [projects grid](../src/components/projects.tsx) passes pre-rendered cards to a [client filter](../src/components/project-filter.tsx). Motion animates layout changes. A card title links to its case study; the GitHub link is a separate interactive target. GitHub's detected language may differ from authored application code; JSON and OpenAPI labels identify formats when no language is reported.
- [Experience](../src/components/experience.tsx) uses native disclosures for keyboard-friendly exploration. [QA Lab](../src/components/qa-lab.tsx) supports roving tab focus and runs a local calculation against expected values. A deliberately faulty fixture skips the discount. The downloadable report is generated from each actual check, never from hard-coded success counts. The tutorial snippets are not the automated website tests.
- [Activity](../src/components/activity.tsx) renders GitHub intensity levels and includes an accessible list of active dates. [Contact](../src/components/contact.tsx) supports email copying and manual selection when clipboard permissions are missing.
- Tailwind v4 provides utilities and preflight. [Global styles](../src/app/globals.css) define dark/light tokens, typography, responsive layout, focus and motion preferences. Project and section styles are split by purpose. The lab uses scoped CSS Modules. Inter is bundled locally. Fixed image dimensions, local WebP artwork and prebuilt social cards avoid image services.
- [Legacy files](../legacy) preserve the earlier site for comparison. They are neither imported nor copied into the exported application. Do not serve the repository root as the new website.

## Verification layers

[Node tests](../scripts/github.test.mjs) isolate remote data parsing. A shared [Playwright fixture and page object](../tests/portfolio.ts) waits for hydration and navigates desktop and mobile headers using semantic controls. [User journeys](../tests/portfolio.spec.ts) and [lab tests](../tests/lab.spec.ts) run on all four browser profiles. [Chromium audits](../tests/audit.spec.ts) cover accessibility, metadata, source links, local network failures, employment, clipboard and narrow layouts. External sites are not a dependency for the browser suite. See the [validation report](./validation.md).
