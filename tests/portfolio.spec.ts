import { readFile } from "node:fs/promises";
import { profile, sections } from "../src/data/profile";
import { projects } from "../src/data/projects";
import { expect, test } from "./portfolio";

test("the header reaches every section on desktop and mobile", async ({ portfolio, isMobile }) => {
  const { page } = portfolio;
  await expect(page.getByRole("main")).toBeVisible();
  await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
  if (isMobile) await expect(page.getByRole("button", { name: "Open menu" })).toBeVisible();
  await portfolio.expectNoOverflow();
  for (const section of [...sections.slice(1), sections[0]]) {
    await test.step(section.label, () => portfolio.navigate(section));
  }
});

test("dark is the default; an explicit theme survives reload", async ({ portfolio }) => {
  const { page } = portfolio;
  const root = page.locator("html");
  await expect(root).toHaveAttribute("data-theme", "dark");
  await page.getByRole("button", { name: "Switch to light mode" }).click();
  await expect(root).toHaveAttribute("data-theme", "light");
  await page.reload();
  await expect(root).toHaveAttribute("data-hydrated", "true");
  await expect(root).toHaveAttribute("data-theme", "light");
  await page.getByRole("button", { name: "Switch to dark mode" }).click();
  await expect(root).toHaveAttribute("data-theme", "dark");
});

test("command palette handles dismissal, focus, search and keyboard navigation", async ({ portfolio }) => {
  const { page } = portfolio;
  const dialog = page.getByRole("dialog");
  const trigger = page.getByRole("button", { name: "Open command palette" });
  await trigger.focus();
  await trigger.press("Enter");
  await expect(dialog.locator("input")).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
  await page.keyboard.press("ControlOrMeta+k");
  await dialog.locator("input").fill("Expertise");
  await page.keyboard.press("Enter");
  await expect(dialog).toBeHidden();
  await expect(page).toHaveURL(/#expertise$/);
  await expect(page.locator("#expertise")).toBeInViewport();
});

test("visitors can narrow the work and return from the automation case study", async ({ portfolio }) => {
  const { page } = portfolio;
  const work = page.locator("#projects");
  await page.getByRole("link", { name: "View projects", exact: true }).first().click();
  await expect(work.getByRole("heading", { name: "Featured projects" })).toBeInViewport();
  const titles = work.getByRole("heading", { level: 3 });
  await expect(titles).toHaveCount(projects.length);
  for (const category of ["Development", "API testing", "All", "Automation"]) {
    const filter = work.getByRole("button", { name: category, exact: true });
    await filter.click();
    const selected = projects.filter((project) => category === "All" || project.category === category);
    await expect(titles).toHaveCount(selected.length);
    for (const project of selected) {
      await expect(work.getByRole("heading", { level: 3, name: project.title })).toBeVisible();
    }
  }
  await work.getByRole("link", { name: "Playwright Test Suite", exact: true }).click();
  await expect(page).toHaveURL(/\/projects\/playwright\/?$/);
  await expect(page.getByRole("heading", { level: 1, name: "Playwright Test Suite" })).toBeVisible();
  await portfolio.expectNoOverflow();
  await page.getByRole("link", { name: /Back to projects/i }).first().click();
  await expect(page).toHaveURL(/\/#projects$/);
  await expect(work).toBeInViewport();
});

test("timeline details open and close from the keyboard", async ({ portfolio }) => {
  const entry = portfolio.page.locator("#experience details").first();
  const summary = entry.locator("summary");
  const initiallyOpen = await entry.evaluate((node) => node.hasAttribute("open"));
  await summary.press("Enter");
  await expect(entry).toHaveJSProperty("open", !initiallyOpen);
  await summary.press("Space");
  await expect(entry).toHaveJSProperty("open", initiallyOpen);
});

test("social links and the downloadable résumé point to the public profile", async ({ portfolio }) => {
  const { page } = portfolio;
  for (const [name, url] of Object.entries(profile.social)) {
    const link = page.locator(`a[href="${url}"]`).first();
    await expect(link).toBeVisible();
    await expect(link).toHaveAccessibleName(new RegExp(name, "i"));
  }
  const resume = page.getByRole("link", { name: /Download résumé/i }).first();
  await expect(resume).toHaveAttribute("href", profile.resume);
  const downloading = page.waitForEvent("download");
  await resume.click();
  const file = await downloading;
  expect(file.suggestedFilename()).toMatch(/\.pdf$/i);
  const bytes = await readFile(await file.path());
  expect(bytes.subarray(0, 5).toString()).toBe("%PDF-");
});

test("the static not-found page is available outside the app router", async ({ page }) => {
  await page.goto("/404.html");
  await expect(page.getByRole("heading", { name: /Page not found/i })).toBeVisible();
});
