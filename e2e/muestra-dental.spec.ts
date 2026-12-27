import { test, expect } from "@playwright/test";

const RUTA = "/muestras/clinica-dental";

for (const width of [375, 1440]) {
  test.describe(`muestra dental @ ${width}px`, () => {
    test.use({ viewport: { width, height: 812 } });

    test("se ve como muestra, sin desbordes y sin elementos de ARIQ", async ({
      page,
    }) => {
      const response = await page.goto(RUTA);
      expect(response?.headers()["x-robots-tag"]).toBe("noindex, nofollow");

      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      await expect(
        page.getByText("Muestra de diseño: negocio ficticio.", {
          exact: false,
        }),
      ).toBeVisible();
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
        "content",
        /noindex/,
      );
      await expect(
        page.locator('script[type="application/ld+json"]'),
      ).toHaveCount(0);
      await expect(page.getByRole("button", { name: /ARIQ/i })).toHaveCount(0);

      const desborde = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth,
      );
      expect(desborde).toBe(false);
    });

    test("WhatsApp no apunta a ningún número", async ({ page }) => {
      await page.goto(RUTA);
      const enlaces = page.locator('a[href^="https://wa.me/"]');
      expect(await enlaces.count()).toBeGreaterThan(0);

      for (const enlace of await enlaces.all()) {
        await expect(enlace).toHaveAttribute(
          "href",
          /^https:\/\/wa\.me\/\?text=/,
        );
      }
    });
  });
}
