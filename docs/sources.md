# Content and asset sources

## Public portfolio audit

| Source | Decision |
| --- | --- |
| [Profile and README](https://github.com/mostvivat/mostvivat) | Used the testing categories and tools. Checked the actual automation source where README wording differed. |
| [Original Pages site](https://github.com/mostvivat/mostvivat.github.io/tree/b3fda5a) | Reviewed the single-page HTML, Bootstrap layout, scripts, project and certification JSON, and existing assets. Reused the owner's unmasked portrait, not the old design, personal details or old résumé. |
| [React portfolio](https://mostvivat.vercel.app/) | Reviewed the public project and education content and contact email. The outdated student introduction was not reused. |
| [LinkedIn](https://www.linkedin.com/in/vivatchongsomchit/) | The owner supplied the updated URL. The public excerpt corroborates outsourced banking QA through Apar and manual/API testing. Job titles and dates follow the CV. |
| December 2026 CV | Used the latest available résumé for the role dates, employers, education, QA training and technical scope. Distinguished employers from on-site clients in the timeline as requested. Excluded private contact details and internal product names. The original file and Drive link are intentionally not included. |

## Case-study selection

The [project records](../src/data/projects.ts) contain links to the specific revisions reviewed. Counts describe the public code, not business impact or successful runs.

- [Playwright Automation Testing](https://github.com/mostvivat/Playwright_Automation_Testing): TypeScript page objects, fixtures, browser and API specs, and CI reporting. The 11 browser and five API checks are declarations, not a pass rate.
- [Postman API Automation Exercise](https://github.com/mostvivat/Postman-API-automationexercise): 14 saved requests and collection variables. Described as a manual collection, not an automated assertion suite.
- [Robot Framework Lab](https://github.com/mostvivat/RobotFramework_Lab): CloudNC practice suites. Only the saved May 2023 CSV run supports the two reported passes.
- [Keptang](https://github.com/mostvivat/Cloud-Mobile-Project-Keptang): team attribution, Rust handler, database operations, API Blueprint and six manual request examples. The regression scenario is a proposal.
- [PostAir](https://github.com/mostvivat/PostAir_Weather_API): OpenAPI contract and workflow configuration. Identified as a learning demonstration, not a hosted production service.
- [BuddyBot](https://github.com/mostvivat/Project-Dialogflow-Flutter): Flutter chat interface and Dialogflow response handling. The widget test approach is proposed. No APK, credentials or service configuration are copied.
- [React Portfolio](https://github.com/mostvivat/Select-Topic-ReactJS-Portfolio): route and card architecture, linked to the existing Vercel portfolio. Proposed browser checks are separate from actual verified results.

The [previous JavaScript automation suite](https://github.com/mostvivat/Playwright_AutomationExerciseTestscript) was reviewed but overlaps the TypeScript suite. The older HTML site is retained as the migration baseline rather than a second portfolio case study. The profile also contains experiments, learning projects and forks; these are not represented as professional client work.

## Assets

- Photograph: original Pages portrait, locally encoded as [WebP](../public/images/vivat.webp). The profile layout handles the circular crop.
- Project illustrations: local CSS compositions representing each project, not screenshots or run logs. The [Playwright mark](https://playwright.dev/img/playwright-logo.svg) is sourced from its official website. Other brand paths come from Simple Icons, and controls use Lucide. Inter is provided by Fontsource. Marks belong to their respective owners.
- [Hero artwork](../public/images/quality-stack.webp): generated with the built-in image generation tool, then encoded as WebP. The [share-card script](../scripts/social.mjs) renders the interface and project artwork in Chromium.

### Hero illustration prompt

Create a single high-end 3D product illustration asset for a software quality engineer, square format. On a uniform almost pitch BLACK backdrop (RGB 6,7,10) without floor, an exploded isometric stack of exactly three levitating, aligned, large thick square glass plates with smoothly rounded corners. The plates look like three wide diamond lozenges viewed from above at 30 degrees, with deep generous visible air gaps between them. At the very center of the TOP surface, in the same perspective and lying flat on the glass plane, is a single bold brilliant opal-white checkmark in a clean continuous thin white circle, like a machined inlay. Very simple iconic graphic, no other icons, NO text. This clear check-in-circle is the focal point. Top plate is translucent smoked indigo glass with a deep luminous periwinkle-violet core and fine lavender bevel highlights, middle plate is glowing vivid saturated ultraviolet with delicate reflections and tiny technical pin dots along one edge, bottom plate is dark blue smoked glass with icy blue edge lighting, grounded by a subtle pool of violet light. Pristine sharp glossy bevels, internal refraction and iridescent caustic glints at the rounded corners. Cinematic unreal engine rendering, Apple industrial precision, sophisticated black-on-black look, high contrast without excessive bloom. A handful of hairline thin dotted vertical registration lines connect the corners of the plates, and sparse extremely fine blueprint-like circuit lines with a few tiny hot points extend out horizontally into the surrounding darkness and fade to pure black before reaching image edges. Centered single object occupying about 73 percent of width and 71 percent of height; ample dark negative space around it. No stars, no bubbles, no typography, no labels, no letters, no interface, no people, no large floor, no shield, no unnecessary features. Fully three dimensional and photorealistic, not flat vector, no watermark.
