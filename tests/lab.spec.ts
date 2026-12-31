import { readFile } from "node:fs/promises";
import { expect, test } from "./portfolio";

test("the QA examples support roving keyboard focus and labelled panels", async ({ portfolio }) => {
  const lab = portfolio.page.locator("#lab");
  const start = lab.getByRole("tab", { name: "E2E test" });
  const pageObject = lab.getByRole("tab", { name: "Page object" });
  await start.press("ArrowRight");
  await expect(pageObject).toBeFocused();
  await expect(pageObject).toHaveAttribute("aria-selected", "true");
  await expect(lab.getByRole("tabpanel", { name: "Page object" })).toContainText("class CartPage");
  await pageObject.press("End");
  const pipeline = lab.getByRole("tab", { name: "CI/CD" });
  await expect(pipeline).toBeFocused();
  await pipeline.press("ArrowRight");
  await expect(start).toBeFocused();
  await lab.getByRole("tab", { name: "Defect" }).click();
  await expect(lab.getByRole("tabpanel", { name: "Defect" })).toContainText("Severity");
  await portfolio.expectNoOverflow();
});

test("checkout checks expose a discount regression, export evidence and recover", async ({ portfolio }) => {
  const { page } = portfolio;
  const lab = page.locator("#lab");
  const toggle = lab.getByRole("switch", { name: "Simulate a discount bug" });
  const run = lab.getByRole("button", { name: "Run checks" });
  const report = lab.getByRole("link", { name: "Download JSON report" });
  await expect(report).toBeHidden();
  await run.click();
  await expect(lab.getByRole("status")).toHaveText("3 passed, 0 failed");
  await expect(report).toBeVisible();
  await toggle.click();
  await expect(toggle).toBeChecked();
  await expect(report).toBeHidden();
  await run.click();
  await expect(lab.getByRole("status")).toHaveText("2 passed, 1 failed");
  await expect(lab.getByText("Expected ฿450")).toBeVisible();
  const download = page.waitForEvent("download");
  await report.click();
  const file = await download;
  expect(file.suggestedFilename()).toBe("checkout-bug.json");
  const result = JSON.parse(await readFile(await file.path(), "utf8"));
  expect(result).toMatchObject({
    currency: "THB",
    simulatedBug: true,
    passed: 2,
    failed: 1,
    checks: [
      { label: "Subtotal", actual: 500, passed: true },
      { label: "Discount", actual: -50, passed: true },
      { label: "Amount due", actual: 500, expected: 450, passed: false },
    ],
  });
  await toggle.click();
  await run.click();
  await expect(lab.getByRole("status")).toHaveText("3 passed, 0 failed");
  await expect(lab.getByText("Expected ฿450")).toBeHidden();
});
