import { expect, test as base, type Page } from "@playwright/test";
import type { sections } from "../src/data/profile";

type Section = (typeof sections)[number];

class Portfolio {
  constructor(readonly page: Page) {}

  async open() {
    await this.page.goto("/");
    // The export's HTML arrives before React attaches interaction handlers.
    await expect(this.page.locator("html")).toHaveAttribute("data-hydrated", "true");
  }

  async navigate(section: Section) {
    const menu = this.page.getByRole("button", { name: "Open menu" });
    if (await menu.isVisible()) await menu.click();
    await this.page.getByRole("link", { name: section.label, exact: true }).first().click();
    await expect(this.page).toHaveURL(new RegExp(`#${section.id}$`));
    await expect(this.page.locator(`#${section.id}`)).toBeInViewport();
  }

  async expectNoOverflow() {
    const dimensions = await this.page.evaluate(async () => {
      await document.fonts.ready;
      return { content: document.documentElement.scrollWidth, viewport: document.documentElement.clientWidth };
    });
    expect(dimensions.content).toBeLessThanOrEqual(dimensions.viewport + 1);
  }
}

export const test = base.extend<{ portfolio: Portfolio }>({
  portfolio: async ({ page }, runTest) => {
    const portfolio = new Portfolio(page);
    await portfolio.open();
    await runTest(portfolio);
  },
});

export { expect };
