import { expect, test } from "@playwright/test";

test.describe("seo routes", () => {
  test("robots.txt allows crawling and lists the sitemap", async ({
    request,
  }) => {
    const res = await request.get("/robots.txt");
    expect(res.ok()).toBe(true);
    const body = await res.text();
    expect(body).toContain("Allow: /");
    expect(body).toMatch(/Sitemap:.*\/sitemap\.xml/);
  });

  test("sitemap.xml lists the home and parse routes", async ({ request }) => {
    const res = await request.get("/sitemap.xml");
    expect(res.ok()).toBe(true);
    const body = await res.text();
    expect(body).toContain("<loc>");
    expect(body).toContain("/parse");
  });

  test("the dynamic icon serves a png", async ({ request }) => {
    const res = await request.get("/icon");
    expect(res.ok()).toBe(true);
    expect(res.headers()["content-type"]).toContain("image/png");
  });

  test("home page exposes open graph and canonical tags", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator('meta[property="og:title"]')).toHaveCount(1);
    await expect(page.locator('meta[name="twitter:card"]')).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
  });
});
