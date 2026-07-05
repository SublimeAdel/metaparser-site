import { expect, test } from "@playwright/test";

test.describe("not found", () => {
  test("renders a branded 404 with recovery links", async ({ page }) => {
    const res = await page.goto("/this-route-does-not-exist");
    expect(res?.status()).toBe(404);

    const main = page.getByRole("main");
    await expect(
      main.getByRole("heading", { name: /slipped through the cracks/i }),
    ).toBeVisible();
    await expect(
      main.getByRole("link", { name: /parse a url/i }),
    ).toBeVisible();
    await expect(main.getByRole("link", { name: /back home/i })).toBeVisible();
  });

  test("keeps the light theme (paper background, not dark)", async ({
    page,
  }) => {
    await page.goto("/this-route-does-not-exist");
    const scheme = await page.evaluate(
      () => getComputedStyle(document.documentElement).colorScheme,
    );
    expect(scheme).toBe("light");
  });
});
