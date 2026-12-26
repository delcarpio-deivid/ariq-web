import { test, expect } from "@playwright/test";

import { buildWhatsAppUrl } from "../lib/whatsapp";

function getWhatsAppText(urlString: string): string {
  const text = new URL(urlString).searchParams.get("text");
  if (!text) {
    return "";
  }

  return decodeURIComponent(text.replace(/\+/g, "%20"));
}

test("Elegir Catálogo abre WhatsApp con mensaje canónico del paquete Catálogo", async ({
  page,
  context,
}) => {
  await page.goto("/");

  await page.locator("#precios").scrollIntoViewIfNeeded();
  await expect(
    page.getByRole("heading", { name: "Paquetes y precios" }),
  ).toBeVisible();

  const catalogoLink = page.getByRole("link", {
    name: /Elegir paquete Catálogo/,
  });
  const expectedUrl = buildWhatsAppUrl("catalogo");
  await expect(catalogoLink).toHaveAttribute("href", expectedUrl);

  const popupPromise = context.waitForEvent("page");
  await catalogoLink.click();
  const popup = await popupPromise;

  const navigated = await popup
    .waitForURL(/wa\.me|whatsapp\.com/, { timeout: 5000 })
    .then(() => true)
    .catch(() => false);

  if (navigated) {
    expect(getWhatsAppText(popup.url())).toBe(getWhatsAppText(expectedUrl));
  }
});

test("Citas se muestra como próximamente, a precio de lista, y lleva a la lista de espera", async ({
  page,
}) => {
  await page.goto("/");

  const precios = page.locator("#precios");
  await expect(
    precios.getByText("Próximamente", { exact: true }),
  ).toBeVisible();
  const citasPrice = precios.getByText("S/ 1,500", { exact: true });
  await expect(citasPrice).toHaveCount(1);
  await expect(citasPrice).not.toHaveClass(/line-through/);
  await expect(
    page.getByRole("link", { name: /Elegir paquete Citas/ }),
  ).toHaveCount(0);
  await expect(
    page.getByRole("link", { name: /lista de espera del paquete Citas/ }),
  ).toHaveAttribute("href", buildWhatsAppUrl("citas"));
});
