import { clinicaDental } from "./clinica-dental";
import type { Negocio } from "./tipos";

/** Muestras publicadas en /muestras/[slug]. */
export const MUESTRAS: Negocio[] = [clinicaDental];

export function getMuestra(slug: string): Negocio | undefined {
  return MUESTRAS.find((negocio) => negocio.slug === slug);
}

export function buildContactoUrl({ contacto }: Negocio): string {
  return `https://wa.me/${contacto.whatsapp}?text=${encodeURIComponent(contacto.mensaje)}`;
}

/** Datos para Google. No se publican en muestras, porque el negocio no existe. */
export function getNegocioJsonLd(
  negocio: Negocio,
): Record<string, unknown> | null {
  if (negocio.esMuestra) {
    return null;
  }

  return {
    "@context": "https://schema.org",
    "@type": negocio.tipoSchema,
    name: negocio.nombre,
    description: negocio.seo.descripcion,
    telephone: negocio.contacto.whatsapp
      ? `+${negocio.contacto.whatsapp}`
      : undefined,
    hasMap: negocio.direccion.mapa,
    address: {
      "@type": "PostalAddress",
      streetAddress: negocio.direccion.calle,
      addressLocality: negocio.direccion.distrito,
      addressRegion: negocio.ciudad,
      addressCountry: "PE",
    },
  };
}
