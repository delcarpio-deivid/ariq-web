import {
  formatLaunchPrice,
  formatMonthly,
  formatPricesSummary,
  getImplementationPrice,
  getPackageById,
} from "./packages";
import type { WhatsAppIntent } from "./whatsapp";

export type ChatRole = "bot" | "user";

export type QuickReply = {
  id: string;
  label: string;
  next: string;
};

export type BotNode = {
  id: string;
  text: string;
  replies?: QuickReply[];
  whatsappIntent?: WhatsAppIntent;
};

export type ChatMessage = {
  id: string;
  role: ChatRole;
  text: string;
};

export const WELCOME_NODE_ID = "welcome";

export const BOT_PREVIEW_TEXT = "¿En qué te ayudo hoy?";

export const HANDOFF_CONFIRMATION =
  "Te abrí WhatsApp con el mensaje listo. Si no se abrió, usa Continuar en WhatsApp.";

export function typingDelayMs(text: string, reducedMotion: boolean): number {
  if (reducedMotion) return 0;
  return Math.min(1400, Math.max(450, 400 + text.length * 12));
}

export const BOT_NODES: Record<string, BotNode> = {
  welcome: {
    id: "welcome",
    text: "Hola, soy ARIQ Bot, el asistente comercial de ARIQ Labs en Arequipa. ¿En qué te ayudo hoy?",
    replies: [
      {
        id: "opt-demo",
        label: "Ver Demos",
        next: "demo",
      },
      {
        id: "opt-audit",
        label: "Agendar Auditoría Express en Arequipa",
        next: "audit",
      },
      {
        id: "opt-prices",
        label: "Consultar Precios",
        next: "price-pain",
      },
    ],
  },
  demo: {
    id: "demo",
    text: "Perfecto. Te armamos la demo según tu negocio. ¿Cuál se parece más al tuyo?",
    replies: [
      { id: "demo-rest", label: "Restaurante", next: "demo-rest-qualify" },
      { id: "demo-ferr", label: "Ferretería", next: "demo-ferr-qualify" },
      {
        id: "demo-citas",
        label: "Clínica dental o taller",
        next: "demo-citas",
      },
      { id: "demo-other", label: "Otro rubro", next: "demo-otro-qualify" },
    ],
  },
  "demo-rest-qualify": {
    id: "demo-rest-qualify",
    text: "En restaurante, ¿hoy quién responde los pedidos por WhatsApp?",
    replies: [
      {
        id: "demo-rest-self",
        label: "Yo, entre cocina y mesa",
        next: "demo-restaurante",
      },
      {
        id: "demo-rest-backlog",
        label: "Se nos acumulan",
        next: "demo-restaurante-gap",
      },
    ],
  },
  "demo-restaurante": {
    id: "demo-restaurante",
    text: "Con la carta en tu web, el cliente elige y el pedido te llega armado al WhatsApp, aunque estés en cocina. Te mostramos cómo funciona en una llamada corta. ¿La agendamos?",
    replies: [
      { id: "demo-rest-wa", label: "Sí, ver la demo", next: "wa-demo-restaurante" },
      { id: "demo-rest-back", label: "Ver otras opciones", next: "welcome" },
    ],
    whatsappIntent: "demo-restaurante",
  },
  "demo-restaurante-gap": {
    id: "demo-restaurante-gap",
    text: "Si los mensajes se acumulan, se pierden pedidos. Con la carta en tu web, cada pedido llega completo al WhatsApp y respondes con menos idas y vueltas. ¿Lo vemos en una demo corta?",
    replies: [
      {
        id: "demo-rest-gap-wa",
        label: "Sí, ver la demo",
        next: "wa-demo-restaurante",
      },
      { id: "demo-rest-gap-back", label: "Ver otras opciones", next: "welcome" },
    ],
    whatsappIntent: "demo-restaurante",
  },
  "demo-ferr-qualify": {
    id: "demo-ferr-qualify",
    text: "En ferretería, ¿hoy te piden cotizaciones por WhatsApp?",
    replies: [
      {
        id: "demo-ferr-self",
        label: "Sí, yo desde el mostrador",
        next: "demo-ferreteria",
      },
      {
        id: "demo-ferr-backlog",
        label: "Se nos pasan mensajes",
        next: "demo-ferreteria-gap",
      },
    ],
  },
  "demo-ferreteria": {
    id: "demo-ferreteria",
    text: "Con el catálogo en tu web, el cliente arma su lista y te llega completa al WhatsApp para que la cotices. Te lo enseñamos en una demo corta. ¿La vemos juntos?",
    replies: [
      { id: "demo-ferr-wa", label: "Sí, ver la demo", next: "wa-demo-ferreteria" },
      { id: "demo-ferr-back", label: "Ver otras opciones", next: "welcome" },
    ],
    whatsappIntent: "demo-ferreteria",
  },
  "demo-ferreteria-gap": {
    id: "demo-ferreteria-gap",
    text: "Si un mensaje se queda sin respuesta, el cliente cotiza en otro lado. Con el catálogo en tu web, ve tus productos sin esperar y te envía su lista ya armada. ¿Te muestro cómo funciona?",
    replies: [
      {
        id: "demo-ferr-gap-wa",
        label: "Sí, ver la demo",
        next: "wa-demo-ferreteria",
      },
      { id: "demo-ferr-gap-back", label: "Ver otras opciones", next: "welcome" },
    ],
    whatsappIntent: "demo-ferreteria",
  },
  "demo-citas": {
    id: "demo-citas",
    text: "Hoy te armamos la web con tu ficha de Google Maps y botón de WhatsApp, para que te encuentren y te escriban. El agente que agenda citas por WhatsApp llega próximamente y ya tiene lista de espera. ¿Qué prefieres?",
    replies: [
      {
        id: "demo-citas-wa",
        label: "Ver la demo de la web",
        next: "wa-demo-citas",
      },
      {
        id: "demo-citas-wait",
        label: "Unirme a la lista de espera",
        next: "wa-citas",
      },
      { id: "demo-citas-back", label: "Ver otras opciones", next: "welcome" },
    ],
    whatsappIntent: "demo-citas",
  },
  "demo-otro-qualify": {
    id: "demo-otro-qualify",
    text: "¿Hoy atiendes las consultas de WhatsApp tú mismo?",
    replies: [
      { id: "demo-otro-self", label: "Sí, cuando puedo", next: "demo-otro" },
      {
        id: "demo-otro-backlog",
        label: "Casi no damos abasto",
        next: "demo-otro-gap",
      },
    ],
  },
  "demo-otro": {
    id: "demo-otro",
    text: "También armamos webs con Google Maps y catálogo para boutiques, servicios y otros rubros en Arequipa. Cuéntanos tu giro por WhatsApp y te proponemos qué te conviene. ¿Seguimos ahí?",
    replies: [
      { id: "demo-otro-wa", label: "Sí, hablar por WhatsApp", next: "wa-demo-otro" },
      { id: "demo-otro-back", label: "Ver otras opciones", next: "welcome" },
    ],
    whatsappIntent: "demo-otro",
  },
  "demo-otro-gap": {
    id: "demo-otro-gap",
    text: "Si WhatsApp se te junta, se enfrían cotizaciones. Una web con tus servicios y precios responde lo que más te preguntan. ¿Lo vemos por WhatsApp?",
    replies: [
      {
        id: "demo-otro-gap-wa",
        label: "Sí, hablar por WhatsApp",
        next: "wa-demo-otro",
      },
      { id: "demo-otro-gap-back", label: "Ver otras opciones", next: "welcome" },
    ],
    whatsappIntent: "demo-otro",
  },
  audit: {
    id: "audit",
    text: "La Auditoría Express es una revisión de 20–30 min de tu WhatsApp, tu Google Maps y tu web. Sin compromiso, en Arequipa. ¿Te la agendo con el equipo?",
    replies: [
      { id: "audit-yes", label: "Sí, agendar", next: "audit-maps" },
      { id: "audit-more", label: "Primero cuéntame más", next: "audit-detail" },
    ],
  },
  "audit-detail": {
    id: "audit-detail",
    text: "Revisamos si apareces cuando te buscan cerca, si respondes a tiempo y si tu web o tus redes ayudan a que te escriban. Sales con 2–3 acciones concretas. ¿Agendamos?",
    replies: [
      { id: "audit-detail-yes", label: "Sí, agendar", next: "audit-maps" },
      { id: "audit-detail-back", label: "Ver otras opciones", next: "welcome" },
    ],
  },
  "audit-maps": {
    id: "audit-maps",
    text: "¿Tu negocio ya aparece en Google Maps?",
    replies: [
      { id: "audit-maps-yes-opt", label: "Sí, ya tengo ficha", next: "audit-maps-yes" },
      {
        id: "audit-maps-no-opt",
        label: "No, o no estoy seguro",
        next: "audit-maps-no",
      },
    ],
  },
  "audit-maps-yes": {
    id: "audit-maps-yes",
    text: "Bien. En 20–30 min revisamos si te encuentran cerca y si WhatsApp responde a tiempo. ¿La agendo en Arequipa?",
    replies: [
      { id: "audit-maps-yes-book", label: "Sí, agendar", next: "audit-book" },
      { id: "audit-maps-yes-back", label: "Ver otras opciones", next: "welcome" },
    ],
  },
  "audit-maps-no": {
    id: "audit-maps-no",
    text: "Justo por eso sirve: Maps + WhatsApp + web, sin compromiso. Sales con 2–3 acciones concretas. ¿Agendamos 20–30 min en Arequipa?",
    replies: [
      { id: "audit-maps-no-book", label: "Sí, agendar", next: "audit-book" },
      { id: "audit-maps-no-back", label: "Ver otras opciones", next: "welcome" },
    ],
  },
  "audit-book": {
    id: "audit-book",
    text: "Listo. El equipo te escribe por WhatsApp para coordinar día y hora en Arequipa. ¿Abrimos el chat?",
    replies: [
      { id: "audit-wa", label: "Continuar en WhatsApp", next: "wa-auditoria" },
      { id: "audit-back", label: "Ver otras opciones", next: "welcome" },
    ],
    whatsappIntent: "auditoria",
  },
  "price-pain": {
    id: "price-pain",
    text: "¿Qué te frena más las ventas hoy?",
    replies: [
      {
        id: "pain-maps",
        label: "No aparezco en Google Maps",
        next: "price-presencia",
      },
      {
        id: "pain-orders",
        label: "Los pedidos por chat me quitan tiempo",
        next: "price-catalogo",
      },
      {
        id: "pain-appointments",
        label: "Pierdo citas por no responder",
        next: "price-citas",
      },
      { id: "pain-all", label: "Ver todos los precios", next: "prices" },
    ],
  },
  prices: {
    id: "prices",
    text: `Precios en soles (PEN) con IGV incluido. Implementación: ${formatPricesSummary()} Presencia y Catálogo ya tienen el −25% de Socios Fundadores, que aplica al pago único, no a la mensualidad. 5 cupos.`,
    replies: [
      { id: "price-presencia", label: "Ver Presencia", next: "price-presencia" },
      { id: "price-catalogo", label: "Ver Catálogo", next: "price-catalogo" },
      { id: "price-citas", label: "Ver Citas (próximamente)", next: "price-citas" },
      { id: "price-table", label: "Ver tabla en la página", next: "price-scroll" },
    ],
    whatsappIntent: "precios",
  },
  "price-presencia": {
    id: "price-presencia",
    text: `Presencia: web de una página, ficha de Google Maps optimizada, botón de WhatsApp y Libro de Reclamaciones. Implementación ${formatLaunchPrice(getImplementationPrice(getPackageById("presencia")!))} + ${formatMonthly(getPackageById("presencia")!.monthly)}, con IGV incluido. Te pasamos al equipo por WhatsApp para armar la propuesta.`,
    replies: [
      { id: "presencia-wa", label: "Continuar en WhatsApp", next: "wa-presencia" },
      { id: "presencia-back", label: "Ver otros paquetes", next: "prices" },
    ],
    whatsappIntent: "presencia",
  },
  "price-catalogo": {
    id: "price-catalogo",
    text: `Catálogo (recomendado): todo lo de Presencia más una carta o catálogo que tú editas y pedidos que llegan armados a tu WhatsApp. Implementación ${formatLaunchPrice(getImplementationPrice(getPackageById("catalogo")!))} + ${formatMonthly(getPackageById("catalogo")!.monthly)}, con IGV incluido. ¿Hablamos por WhatsApp?`,
    replies: [
      { id: "catalogo-wa", label: "Continuar en WhatsApp", next: "wa-catalogo" },
      { id: "catalogo-back", label: "Ver otros paquetes", next: "prices" },
    ],
    whatsappIntent: "catalogo",
  },
  "price-citas": {
    id: "price-citas",
    text: `Citas llega próximamente: todo lo de Presencia más un agente de WhatsApp que responde, agenda la cita y pasa a una persona. Precio previsto: ${formatLaunchPrice(getImplementationPrice(getPackageById("citas")!))} + ${formatMonthly(getPackageById("citas")!.monthly)}, con IGV incluido. Todavía no está a la venta, pero puedes entrar a la lista de espera.`,
    replies: [
      { id: "citas-wa", label: "Unirme a la lista de espera", next: "wa-citas" },
      { id: "citas-back", label: "Ver otros paquetes", next: "prices" },
    ],
    whatsappIntent: "citas",
  },
  "price-scroll": {
    id: "price-scroll",
    text: "Abajo en la página está la tabla completa (Presencia, Catálogo y Citas) con el precio Socios Fundadores de Presencia y Catálogo. Si quieres, también te lo explico por WhatsApp.",
    replies: [
      { id: "scroll-wa", label: "Consultar por WhatsApp", next: "wa-precios" },
      { id: "scroll-back", label: "Ver otras opciones", next: "welcome" },
    ],
    whatsappIntent: "precios",
  },
};

const WHATSAPP_NODES: Record<string, WhatsAppIntent> = {
  "wa-demo-restaurante": "demo-restaurante",
  "wa-demo-ferreteria": "demo-ferreteria",
  "wa-demo-citas": "demo-citas",
  "wa-demo-otro": "demo-otro",
  "wa-auditoria": "auditoria",
  "wa-precios": "precios",
  "wa-presencia": "presencia",
  "wa-catalogo": "catalogo",
  "wa-citas": "citas",
};

export function getBotNode(id: string): BotNode | undefined {
  return BOT_NODES[id];
}

export function getWhatsAppIntentForNode(id: string): WhatsAppIntent | undefined {
  return WHATSAPP_NODES[id] ?? BOT_NODES[id]?.whatsappIntent;
}

export function isWhatsAppHandoff(id: string): boolean {
  return id in WHATSAPP_NODES;
}

export function createMessage(role: ChatRole, text: string): ChatMessage {
  const id =
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : `${role}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
  return { id, role, text };
}
