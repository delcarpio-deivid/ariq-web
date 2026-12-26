import { getWhatsAppNumber } from "@/lib/whatsapp";

export function getSiteUrl(): string {
  const url = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  return url && url.length > 0 ? url : "https://ariqlabs.com";
}

export function getLocalBusinessJsonLd(): Record<string, unknown> {
  const url = getSiteUrl();
  const phone = getWhatsAppNumber();

  const jsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "ARIQ Labs",
    description:
      "Agencia de tecnología para pymes en Arequipa. Web, ficha de Google Maps y catálogo con pedidos por WhatsApp en 10 días hábiles.",
    url,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Arequipa",
      addressCountry: "PE",
    },
    areaServed: {
      "@type": "City",
      name: "Arequipa",
    },
    priceRange: "$$",
  };

  if (phone) {
    jsonLd.telephone = `+${phone}`;
  }

  return jsonLd;
}
