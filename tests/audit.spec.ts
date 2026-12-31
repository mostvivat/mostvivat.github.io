import AxeBuilder from "@axe-core/playwright";
import type { Page } from "@playwright/test";
import { profile } from "../src/data/profile";
import { projects } from "../src/data/projects";
import { positions } from "../src/data/experience";
import { expect, test } from "./portfolio";

// Run the full-page and content audits once, alongside the cross-engine journeys.
test.use({ reducedMotion: "reduce" });

async function audit(page: Page, label: string) {
  await page.evaluate(() => document.fonts.ready);
  const { violations } = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  if (violations.length) {
    await test.info().attach(`axe-${label}`, {
      body: JSON.stringify(violations, null, 2),
      contentType: "application/json",
    });
  }
  expect.soft(violations.map(({ id, nodes }) => ({ id, targets: nodes.map((node) => node.target) })), label).toEqual([]);
}

test("homepage and case study meet automated accessibility checks", async ({ portfolio }) => {
  const { page } = portfolio;
  await expect(page.locator("html")).toHaveCSS("scroll-behavior", "auto");
  await audit(page, "home-dark");
  await page.keyboard.press("ControlOrMeta+k");
  await expect(page.getByRole("combobox")).toBeFocused();
  await audit(page, "command-palette");
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: "Switch to light mode" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await audit(page, "home-light");
  await page.goto("/projects/playwright/");
  await audit(page, "case-study");
});

test("no broken local resources, including case-study prefetches", async ({ page }) => {
  const failures: string[] = [];
  page.on("response", response => {
    if (response.status() >= 400) failures.push(response.status() + " " + response.url());
  });
  page.on("pageerror", error => failures.push(error.message));
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-hydrated", "true");
  await page.locator("#projects").scrollIntoViewIfNeeded();
  await page.waitForLoadState("networkidle");
  await page.getByRole("link", { name: "Playwright Test Suite", exact: true }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Playwright Test Suite");
  await page.waitForLoadState("networkidle");
  expect(failures).toEqual([]);
});

test("canonical and share metadata point at the exported site", async ({ page, request }) => {
  for (const path of ["/", ...projects.map(p => "/projects/" + p.slug + "/")]) {
    await page.goto(path);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", profile.site + path);
    const image = await page.locator('meta[property="og:image"]').getAttribute("content");
    expect(image).toMatch(/^https:\/\/mostvivat\.github\.io\/images\/[a-z]+\.png$/);
    const response = await request.get(new URL(image!).pathname);
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toContain("image/png");
  }
  expect((await request.get("/legacy/index.html")).status()).toBe(404);
});

test("each job on the timeline shows the configured evidence", async ({ portfolio }) => {
  const timeline = portfolio.page.locator("#experience details");
  await expect(timeline).toHaveCount(positions.length);
  for (const [index, position] of positions.entries()) {
    const entry = timeline.nth(index);
    await expect(entry.locator("summary")).toContainText(position.company);
    await expect(entry.locator("summary")).toContainText(position.period);
    if (position.clientSite) await expect(entry.locator("summary")).toContainText(`On-site at ${position.clientSite}`);
    if (!(await entry.evaluate(node => node.hasAttribute("open")))) await entry.locator("summary").click();
    for (const fact of [position.focus, ...position.contributions.flatMap(({ area, detail }) => [area, detail])]) {
      await expect(entry.getByText(fact, { exact: true })).toBeVisible();
    }
  }
});

test("all exported case studies retain their source links and evidence", async ({ page }) => {
  for (const project of projects) {
    await test.step(project.title, async () => {
      const response = await page.goto(`/projects/${project.slug}/`);
      expect(response?.ok()).toBe(true);
      await expect(page.getByRole("heading", { level: 1, name: project.title })).toBeVisible();
      const sources = [`${profile.social.github}/${project.repo}`, ...project.evidence.map((entry) => entry.url)];
      if (project.demo) sources.push(project.demo);
      for (const url of sources) {
        await expect(page.locator(`a[href="${url}"]`).first()).toBeVisible();
      }
    });
  }
});

test("the contact action copies the configured address", async ({ portfolio, context }) => {
  const { page } = portfolio;
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.bringToFront();
  await page.getByRole("button", { name: /Copy email/i }).first().click();
  await expect(page.getByText(/Copied/i).first()).toBeVisible();
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toBe(profile.email);
});

test("small phones and tablets have no horizontal page overflow", async ({ portfolio }) => {
  for (const width of [320, 375, 768, 1024]) {
    await portfolio.page.setViewportSize({ width, height: 850 });
    await portfolio.expectNoOverflow();
  }
});
