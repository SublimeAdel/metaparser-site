import { expect, test } from "@playwright/test";

test.describe("parse page", () => {
  test("auto-parses a ?url= deep link and shows previews", async ({ page }) => {
    await page.goto("/parse?url=https://example.com");

    // google preview tab is selected by default
    await expect(page.getByRole("tab", { name: "Google" })).toBeVisible();
    await expect(
      page.getByRole("heading", { name: /example domain/i }),
    ).toBeVisible({ timeout: 15_000 });
  });

  test("switching tabs shows the matching preview", async ({ page }) => {
    await page.goto("/parse?url=https://example.com");
    await expect(
      page.getByRole("heading", { name: /example domain/i }),
    ).toBeVisible({ timeout: 15_000 });

    await page.getByRole("tab", { name: "Tags & SEO" }).click();
    await expect(page.getByText(/SEO health/i)).toBeVisible();
  });

  test("editing the title updates the preview live", async ({ page }) => {
    await page.goto("/parse?url=https://example.com");
    await expect(
      page.getByRole("heading", { name: /example domain/i }),
    ).toBeVisible({ timeout: 15_000 });

    await page.getByLabel("Title", { exact: true }).fill("Edited Title");
    await expect(
      page.getByRole("heading", { name: "Edited Title" }),
    ).toBeVisible();
    // reset becomes enabled once edited
    await expect(page.getByRole("button", { name: /reset/i })).toBeEnabled();
  });

  test("advanced mode exposes raw og and twitter tags", async ({ page }) => {
    await page.goto("/parse?url=https://example.com");
    await expect(
      page.getByRole("heading", { name: /example domain/i }),
    ).toBeVisible({ timeout: 15_000 });

    await page.getByRole("tab", { name: "Advanced" }).click();
    await expect(page.getByText("OPENGRAPH")).toBeVisible();
    await expect(page.getByLabel("og:title")).toBeVisible();
  });

  test("an invalid typed url shows an inline error", async ({ page }) => {
    await page.goto("/parse");
    await page.getByPlaceholder(/paste any url/i).fill("http://localhost:3000");
    await page.getByRole("button", { name: /^parse$/i }).click();
    await expect(page.getByText(/private and local addresses/i)).toBeVisible();
  });
});
