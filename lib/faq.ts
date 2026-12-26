export type FaqItem = {
  question: string;
  answer: string;
};

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "¿Tengo que saber de tecnología?",
    answer:
      "No. Nosotros implementamos y te enseñamos lo básico para usar tu web y actualizar tu catálogo. Tú te enfocas en vender.",
  },
  {
    question: "¿Qué pasa si no me gusta el resultado?",
    answer:
      "Trabajamos contigo durante la implementación (10 días). Si algo no cumple lo acordado en la propuesta, lo ajustamos antes de la entrega final.",
  },
  {
    question: "¿El pago es en soles?",
    answer:
      "Sí. Todos los precios están en soles (S/) y ya incluyen IGV. La implementación se paga 50% al inicio y 50% al entregar, según acuerdo por WhatsApp.",
  },
  {
    question: "¿Qué incluye el Programa Socios Fundadores?",
    answer:
      "Descuento del −25% en la implementación de los paquetes Presencia y Catálogo, a cambio de tu testimonio como cliente fundador. Son 5 cupos y no incluye el paquete Citas. Ver nota legal en tabla de precios.",
  },
  {
    question: "¿Cuánto demora la implementación?",
    answer:
      "El paquete está diseñado para entregarse en 10 días hábiles desde que confirmas la propuesta y el pago inicial.",
  },
  {
    question: "¿Tienen un agente que agende citas por WhatsApp?",
    answer:
      "Estará en el paquete Citas, que todavía no está a la venta. Puedes entrar a la lista de espera por WhatsApp y, mientras tanto, empezar con el paquete Presencia.",
  },
  {
    question: "¿Incluye sistema de caja o inventario?",
    answer:
      "No, ningún paquete lo incluye y no desarrollamos un sistema propio. Si ya eres cliente y lo necesitas, podemos instalarte uno que ya existe en el mercado. Se cotiza aparte y la licencia la pagas tú.",
  },
];
