// Regenerate share previews from the same typography, illustrations and copy
// as the exported site. Run npm run preview in a second terminal first.
import { chromium } from "@playwright/test";
import { readdir } from "node:fs/promises";

const browser = await chromium.launch();
const slugs = await readdir("out/projects", { withFileTypes: true });
const pages = ["overview", ...slugs.filter(d => d.isDirectory()).map(d => d.name)];

try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, reducedMotion: "reduce" });
  for (const slug of pages) {
    const path = slug === "overview" ? "/" : "/projects/" + slug + "/";
    const response = await page.goto("http://localhost:4173" + path);
    if (!response.ok()) throw new Error("Build and serve the site before generating social images.");
    await page.locator("h1").waitFor();
    await page.addStyleTag({ content: `
      .site-header, footer, .hero-actions, .intro, .hero .socials,
      main > :not(.hero, .case-top), .case-top p, .case-top .flex, .case-top .repo-meta { display: none; }
      .wrap { width: 89%; padding: 0; }
      .hero-inner, .case-top { height: 630px; }
      .hero h1 { font-size: 63px; }
      .hero .identity p { font-size: 29px; }
      .identity span, .case-top > div > span { font-size: 22px; }
      .portrait { width: 78px; }
      .art-field { right: -13%; }
      .case h1 { font-size: 65px; text-wrap: balance; }
      .case-top { gap: 45px; }
      .case-top .tags > span { font-size: 17px; padding: 6px 12px; }
      .case-top .case-image { transform: rotate(-4deg); }
      .case-top::before { content: "Vivat Chongsomchit  /  QA Engineer"; position: absolute; top: 52px; font-size: 22px; color: var(--muted); }
    ` });
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all([...document.images].filter(img => img.getClientRects().length).map(img => img.decode()));
    });
    await page.screenshot({ path: "public/images/" + slug + ".png" });
    console.log("Rendered " + slug);
  }
} finally {
  await browser.close();
}
