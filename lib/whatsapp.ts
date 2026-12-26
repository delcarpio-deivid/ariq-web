const DEFAULT_INTRO = "Hola, quiero más información sobre ARIQ Labs.";

export type WhatsAppIntent =
  | "generic"
  | "demo-restaurante"
  | "demo-ferreteria"
  | "demo-citas"
  | "demo-otro"
  | "auditoria"
  | "precios"
  | "presencia"
  | "catalogo"
  | "citas";

const MESSAGES: Record<WhatsAppIntent, string> = {
  generic: DEFAULT_INTRO,
  "demo-restaurante":
    "Hola, quiero ver la demo de ARIQ Labs para restaurantes (carta web + pedidos por WhatsApp).",
  "demo-ferreteria":
    "Hola, quiero ver la demo de ARIQ Labs para ferreterías (catálogo + cotizaciones por WhatsApp).",
  "demo-citas":
    "Hola, quiero ver la demo de la web con Google Maps de ARIQ Labs para clínicas dentales y talleres.",
  "demo-otro":
    "Hola, quiero ver una demo de ARIQ Labs para mi rubro en Arequipa.",
  auditoria:
    "Hola, quiero agendar una Auditoría Express en Arequipa (WhatsApp, Google Maps y web).",
  precios:
    "Hola, quiero consultar precios de los paquetes Presencia, Catálogo y Citas de ARIQ Labs.",
  presencia:
    "Hola, quiero más información sobre el paquete Presencia de ARIQ Labs.",
  catalogo:
    "Hola, quiero más información sobre el paquete Catálogo de ARIQ Labs.",
  citas:
    "Hola, quiero entrar a la lista de espera del paquete Citas de ARIQ Labs.",
};

function digitsOnly(value: string): string {
  return value.replace(/\D/g, "");
}

export function getWhatsAppNumber(): string {
  return digitsOnly(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "");
}

export function buildWhatsAppUrl(intent: WhatsAppIntent = "generic"): string {
  const text = encodeURIComponent(MESSAGES[intent] ?? DEFAULT_INTRO);
  const number = getWhatsAppNumber();
  const base = number ? `https://wa.me/${number}` : "https://wa.me/";
  return `${base}?text=${text}`;
}

export function buildWhatsAppUrlWithText(message: string): string {
  const text = encodeURIComponent(message);
  const number = getWhatsAppNumber();
  const base = number ? `https://wa.me/${number}` : "https://wa.me/";
  return `${base}?text=${text}`;
}
