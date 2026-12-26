import type { WhatsAppIntent } from "./whatsapp";

export type PackageId = "presencia" | "catalogo" | "citas";

export type Package = {
  id: PackageId;
  name: string;
  audience: string;
  listPrice: number;
  /** Precio Socio Fundador. Sin valor: el paquete no entra en la promoción. */
  launchPrice?: number;
  monthly: number;
  features: string[];
  recommended?: boolean;
  /** Aún no está a la venta: se muestra como "Próximamente" con lista de espera. */
  comingSoon?: boolean;
  whatsappIntent: WhatsAppIntent;
};

/** Precios en soles con IGV incluido. */
export const PACKAGES: Package[] = [
  {
    id: "presencia",
    name: "Presencia",
    audience: "Para todos los rubros",
    listPrice: 800,
    launchPrice: 600,
    monthly: 79,
    features: [
      "Web de una página",
      "Ficha de Google Maps optimizada",
      "Botón de WhatsApp",
      "Libro de Reclamaciones",
    ],
    whatsappIntent: "presencia",
  },
  {
    id: "catalogo",
    name: "Catálogo",
    audience: "Para restaurantes, boutiques y ferreterías",
    listPrice: 1200,
    launchPrice: 900,
    monthly: 99,
    features: [
      "Todo lo de Presencia",
      "Carta o catálogo que tú mismo editas",
      "Pedido que llega armado a tu WhatsApp",
    ],
    recommended: true,
    whatsappIntent: "catalogo",
  },
  {
    id: "citas",
    name: "Citas",
    audience: "Para clínicas dentales y talleres",
    listPrice: 1500,
    monthly: 199,
    features: [
      "Todo lo de Presencia",
      "Agente de WhatsApp que responde y agenda citas",
      "Pasa la conversación a una persona de tu equipo",
    ],
    comingSoon: true,
    whatsappIntent: "citas",
  },
];

export function formatSoles(amount: number): string {
  return amount.toLocaleString("es-PE");
}

export function formatLaunchPrice(amount: number): string {
  return `S/ ${formatSoles(amount)}`;
}

/** Pago de implementación vigente: precio Socio Fundador si aplica, si no el de lista. */
export function getImplementationPrice(pkg: Package): number {
  return pkg.launchPrice ?? pkg.listPrice;
}

export function formatMonthly(amount: number): string {
  return `S/ ${formatSoles(amount)} / mes`;
}

export function formatPricesSummary(): string {
  const impl = PACKAGES.map((p) => {
    const notes = [
      p.launchPrice === undefined ? "precio de lista" : null,
      p.comingSoon ? "próximamente" : null,
    ].filter(Boolean);
    const suffix = notes.length > 0 ? ` (${notes.join(", ")})` : "";
    return `${p.name} ${formatLaunchPrice(getImplementationPrice(p))}${suffix}`;
  }).join(", ");
  const monthly = PACKAGES.map((p) => formatSoles(p.monthly)).join(" / ");
  return `${impl}. Mensualidad: S/ ${monthly}.`;
}

export function getPackageById(id: PackageId): Package | undefined {
  return PACKAGES.find((pkg) => pkg.id === id);
}
