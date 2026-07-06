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

  test("sitemap.xml lists every public route", async ({ request }) => {
    const res = await request.get("/sitemap.xml");
    expect(res.ok()).toBe(true);
    const body = await res.text();
    expect(body).toContain("<loc>");
    expect(body).toContain("/parse");
    expect(body).toContain("/about");
    expect(body).toContain("/faq");
  });

  test("the dynamic icon serves a png", async ({ request }) => {
    const res = await request.get("/icon");
    expect(res.ok()).toBe(true);
    expect(res.headers()["content-type"]).toContain("image/png");
  });

  test("the open graph image serves a png", async ({ request }) => {
    const res = await request.get("/opengraph-image");
    expect(res.ok()).toBe(true);
    expect(res.headers()["content-type"]).toContain("image/png");
  });

  test("home page exposes open graph and canonical tags", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator('meta[property="og:title"]')).toHaveCount(1);
    await expect(page.locator('meta[name="twitter:card"]')).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
    await expect(
      page.locator('script[type="application/ld+json"]'),
    ).toHaveCount(1);
  });

  test("about and faq pages are crawlable with structured data", async ({
    page,
  }) => {
    await page.goto("/about");
    await expect(page).toHaveTitle(/About/);
    await expect(page.locator("h1")).toContainText("Link metadata");
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      /\/about$/,
    );
    await expect(
      page.locator('script[type="application/ld+json"]'),
    ).toHaveCount(2);

    await page.goto("/faq");
    await expect(page).toHaveTitle(/FAQ/);
    await expect(page.locator("h1")).toContainText("Questions people ask");
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      /\/faq$/,
    );
    await expect(page.locator("article")).toHaveCount(5);
  });
});
