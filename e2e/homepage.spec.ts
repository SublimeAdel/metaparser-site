import { expect, test } from "@playwright/test";

test.describe("homepage", () => {
  test("renders the hero and url form", async ({ page }) => {
    await page.goto("/");
    await expect(
      page.getByRole("heading", { name: /see how your link looks/i }),
    ).toBeVisible();
    await expect(page.getByPlaceholder(/paste any url/i).first()).toBeVisible();
  });

  test("typing a url and submitting routes to the parse page", async ({
    page,
  }) => {
    await page.goto("/");
    await page
      .getByPlaceholder(/paste any url/i)
      .first()
      .fill("example.com");
    await page
      .getByRole("button", { name: /^parse$/i })
      .first()
      .click();
    await expect(page).toHaveURL(/\/parse\?url=/);
  });

  test("a sample chip links to the parse page", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: "stripe.com" }).click();
    await expect(page).toHaveURL(/\/parse\?url=/);
  });

  test("the metaparser credit links to the repo", async ({ page }) => {
    await page.goto("/");
    const credit = page.getByRole("link", { name: /built on metaparser/i });
    await expect(credit).toHaveAttribute(
      "href",
      "https://github.com/SublimeAdel/metaparser",
    );
  });
});
