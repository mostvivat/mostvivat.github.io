type Example = {
  tab: string;
  title: string;
  description: string;
} & (
  | { code: string }
  | { details: [label: string, value: string][] }
);

export const examples: Example[] = [
  {
    tab: "E2E test",
    title: "Apply a coupon at checkout",
    description:
      "This Playwright example uses a cart fixture to start each test with two items. The page object handles the clicks, so the test reads like a shopper’s journey.",
    code: `test("discount both items", async ({ cart }) => {
  await cart.open();
  await cart.applyCoupon("SAVE10");

  await expect(cart.subtotal).toHaveText("฿500");
  await expect(cart.discount).toHaveText("−฿50");
  await expect(cart.total).toHaveText("฿450");
});`,
  },
  {
    tab: "Page object",
    title: "One place for cart interactions",
    description:
      "The Page Object Model separates controls from assertions. If the coupon field changes, only this method needs updating.",
    code: `class CartPage {
  constructor(readonly page: Page) {}

  get subtotal() { return this.page.getByTestId("subtotal"); }
  get discount() { return this.page.getByTestId("discount"); }
  get total() { return this.page.getByTestId("total"); }

  async open() {
    await this.page.goto("/checkout");
  }

  async applyCoupon(code: string) {
    await this.page.getByLabel("Promo code").fill(code);
    await this.page.getByRole("button", {
      name: "Apply"
    }).click();
  }
}`,
  },
  {
    tab: "API test",
    title: "Check the price before the UI",
    description:
      "A successful HTTP status alone won’t catch an overcharge. This API example also checks the response currency and amounts against the same cart.",
    code: `test("price the cart", async ({ request }) => {
  const result = await request.post("/api/quote", {
    data: { cart: "two-items", coupon: "SAVE10" }
  });
  expect(result.status()).toBe(200);
  expect(await result.json()).toMatchObject({
    currency: "THB", subtotal: 500,
    discount: 50, total: 450
  });
});`,
  },
  {
    tab: "Test case",
    title: "Verify the amount due",
    description:
      "A repeatable manual check for a high-risk checkout rule: the discount shown to the shopper must also reduce the payment.",
    details: [
      ["Setup", "Add two items at ฿250 each. Start with no coupons, tax or shipping charges."],
      ["Steps", "Enter SAVE10, select Apply, then review the payment summary."],
      ["Expected", "The subtotal stays at ฿500. The discount is ฿50 and the amount due is ฿450."],
      ["Regression", "Remove the code and confirm the total returns to ฿500."],
    ],
  },
  {
    tab: "Defect",
    title: "Coupon shown but not deducted",
    description:
      "Sample defect report for the buggy cart. A shopper could be charged more than the advertised price.",
    details: [
      ["Severity", "High · Incorrect payment amount"],
      ["Reproduce", "Turn on “Simulate a discount bug” and select Run checks with SAVE10 applied."],
      ["Expected", "The amount due is ฿450 after the 10% discount."],
      ["Actual", "The discount line shows −฿50, but the total remains ฿500."],
      ["Retest", "Turn off the bug, run the checks again and compare the JSON reports."],
    ],
  },
  {
    tab: "CI/CD",
    title: "Gate deployment on test results",
    description:
      "In a GitHub Actions workflow, a failed checkout test should block deployment without losing the evidence needed to reproduce it.",
    details: [
      ["Validate", "Install locked dependencies, lint, type-check and build the release candidate."],
      ["Test", "Run Playwright against the build. Capture a trace on the first retry."],
      ["Report", "Upload the HTML report even on failure. Inspect the trace and API responses."],
      ["Deploy", "Allow the release job only after validation passes and the release is approved."],
    ],
  },
];

// Whole baht only. The fault fixture deliberately skips the discount at payment.
export function sampleCart(simulateBug: boolean) {
  const subtotal = 2 * 250;
  const discount = subtotal * 0.1;
  const total = simulateBug ? subtotal : subtotal - discount;
  return [
    { label: "Subtotal", actual: subtotal, expected: 500 },
    { label: "Discount", actual: -discount, expected: -50 },
    { label: "Amount due", actual: total, expected: 450 },
  ];
}

export function checkCart(cart: ReturnType<typeof sampleCart>) {
  const checks = cart.map((row) => ({ ...row, passed: row.actual === row.expected }));
  const passed = checks.filter((check) => check.passed).length;
  return { passed, failed: checks.length - passed, checks };
}
