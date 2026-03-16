import { expect, test } from "@playwright/test";

test("homepage has no console errors", async ({ page }) => {
  const errors: string[] = [];

  page.on("console", (msg) => {
    if (msg.type() === "error") {
      errors.push(msg.text());
    }
  });

  page.on("pageerror", (err) => {
    errors.push(err.message);
  });

  await page.goto("http://localhost:3000");
  await page.waitForLoadState("domcontentloaded");

  // Wait for content to load
  await page.waitForTimeout(3000);

  console.log("Console errors found:", errors);

  // Check for issues
  expect(errors).toHaveLength(0);
});
