import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import {
  CalendarCheck,
  MapPin,
  ShoppingBag,
  type LucideIcon,
} from "lucide-react";

type Pillar = {
  icon: LucideIcon;
  title: string;
  description: string;
  comingSoon?: boolean;
};

const PILLARS: Pillar[] = [
  {
    icon: MapPin,
    title: "SEO Local + Web ultrarrápida",
    description:
      "Aparece en Google Maps y en las búsquedas de tu zona. Tu negocio visible cuando te buscan cerca.",
  },
  {
    icon: ShoppingBag,
    title: "Carta o catálogo con pedido por WhatsApp",
    description:
      "Tus clientes eligen en tu web y el pedido te llega armado al WhatsApp. Tú mismo cambias productos y precios.",
  },
  {
    icon: CalendarCheck,
    title: "Agente de citas por WhatsApp",
    description:
      "Responderá a tus clientes, agendará la cita y pasará la conversación a una persona cuando haga falta. Ya puedes entrar a la lista de espera.",
    comingSoon: true,
  },
];

export function Servicios() {
  return (
    <section className="bg-[#EDF2FB] px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <h2 className="font-heading text-3xl font-bold text-brand-primary sm:text-4xl">
            Todo lo que tu pyme necesita
          </h2>
          <p className="mt-3 font-body text-lg text-brand-text">
            Que te encuentren, que te escriban y que pedirte sea fácil.
          </p>
        </div>

        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PILLARS.map(({ icon: Icon, title, description, comingSoon }) => (
            <li key={title}>
              <Card className="h-full">
                <span
                  className="mb-4 inline-flex size-12 items-center justify-center rounded-xl bg-brand-secondary/10 text-brand-secondary"
                  aria-hidden
                >
                  <Icon className="size-6" strokeWidth={2} />
                </span>
                {comingSoon ? (
                  <Badge className="mb-3 self-start">Próximamente</Badge>
                ) : null}
                <h3 className="font-heading text-xl font-semibold text-brand-primary">
                  {title}
                </h3>
                <p className="mt-2 font-body text-base leading-relaxed text-brand-text">
                  {description}
                </p>
              </Card>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
