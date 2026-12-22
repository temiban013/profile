import { test, expect } from "@playwright/test";

test.describe("Navigation", () => {
  test("homepage loads correctly", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/Mario/i);
  });

  test("services page loads correctly", async ({ page }) => {
    await page.goto("/servicios");
    await expect(page.locator("h1")).toBeVisible();
    // Check CTA form is present
    await expect(page.locator("form")).toBeVisible();
  });

  test("blog page loads correctly", async ({ page }) => {
    await page.goto("/blog");
    await expect(page.locator("h1")).toBeVisible();
    // Check blog posts are listed
    await expect(page.locator("article").first()).toBeVisible();
  });

  test("the retired resume URLs redirect to the founder block", async ({
    request,
  }) => {
    for (const path of [
      "/resume",
      "/Mario-R-Ayala-Resume-EN.pdf",
      "/Mario-R-Ayala-Resume-ES.pdf",
    ]) {
      const response = await request.get(path, { maxRedirects: 0 });
      expect(response.status()).toBe(308);
      expect(response.headers()["location"]).toBe("/#fundador");
    }
  });

  test("homepage shows every section in order", async ({ page }) => {
    await page.goto("/");
    const ids = await page
      .locator("main section[id]")
      .evaluateAll((sections) => sections.map((section) => section.id));
    expect(ids).toEqual([
      "inicio",
      "que-hacemos",
      "casos-de-estudio",
      "fundador",
      "contacto",
    ]);
    await expect(page.locator("#casos-de-estudio article")).toHaveCount(5);
  });

  test("navigation between pages works", async ({ page }) => {
    await page.goto("/");

    // Navigate to blog via nav
    const blogLink = page.locator('header nav a[href="/blog"]');
    if (await blogLink.isVisible()) {
      await blogLink.click();
      await expect(page).toHaveURL(/\/blog/);
    }
  });
});
