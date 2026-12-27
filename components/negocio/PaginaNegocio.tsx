import {
  Baby,
  Camera,
  ChevronDown,
  Clock,
  MapPin,
  MessageCircle,
  ShieldPlus,
  Siren,
  Smile,
  Sparkles,
  Stethoscope,
  User,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";

import { buildContactoUrl, getNegocioJsonLd } from "@/lib/negocios";
import type { IconoServicio, Negocio } from "@/lib/negocios/tipos";

const ICONOS: Record<IconoServicio, LucideIcon> = {
  consulta: Stethoscope,
  limpieza: Sparkles,
  proteccion: ShieldPlus,
  sonrisa: Smile,
  ninos: Baby,
  urgencia: Siren,
};

const FOCO =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--negocio-acento) focus-visible:ring-offset-2";

function BotonContacto({
  negocio,
  texto = negocio.contacto.textoBoton,
  className = "",
}: {
  negocio: Negocio;
  texto?: string;
  className?: string;
}) {
  return (
    <a
      href={buildContactoUrl(negocio)}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-(--negocio-acento) px-5 py-3 font-medium text-white shadow-sm hover:opacity-90 ${FOCO} ${className}`}
    >
      <MessageCircle aria-hidden className="size-5 shrink-0" />
      {texto}
    </a>
  );
}

function Seccion({
  id,
  titulo,
  texto,
  children,
}: {
  id: string;
  titulo: string;
  texto?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="scroll-mt-28">
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
        <h2
          id={`${id}-titulo`}
          className="font-heading text-2xl font-semibold text-(--negocio-primario) sm:text-3xl"
        >
          {titulo}
        </h2>
        {texto ? <p className="mt-2 text-brand-text/80">{texto}</p> : null}
        <div className="mt-6">{children}</div>
      </div>
    </section>
  );
}

/** Foto real o, mientras no la haya, un marcador que dice qué va ahí. */
function Imagen({
  src,
  alt,
  icono: Icono,
  className,
}: {
  src?: string;
  alt: string;
  icono: LucideIcon;
  className: string;
}) {
  return (
    <div
      className={`relative overflow-hidden bg-(--negocio-suave) ${className}`}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(min-width: 640px) 33vw, 100vw"
          className="object-cover"
        />
      ) : (
        <div className="flex h-full items-center justify-center text-(--negocio-acento)">
          <Icono aria-hidden className="size-10" />
        </div>
      )}
    </div>
  );
}

/** Web de una página del paquete Presencia. Todo el contenido sale de `negocio`. */
export function PaginaNegocio({ negocio }: { negocio: Negocio }) {
  const colores = {
    "--negocio-primario": negocio.colores.primario,
    "--negocio-acento": negocio.colores.acento,
    "--negocio-suave": negocio.colores.suave,
  } as CSSProperties;
  const jsonLd = getNegocioJsonLd(negocio);

  return (
    <div
      style={colores}
      className="flex flex-1 flex-col bg-white pb-24 sm:pb-0"
    >
      {jsonLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      ) : null}

      <div className="sticky top-0 z-40">
        {negocio.esMuestra ? (
          <p className="bg-amber-300 px-4 py-2 text-center text-sm font-medium text-amber-950">
            Muestra de diseño: negocio ficticio. El botón no escribe a nadie.
          </p>
        ) : null}
        <header className="border-b border-black/5 bg-white/95 backdrop-blur-sm">
          <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-4 sm:px-6">
            <a
              href="#contenido"
              className={`inline-flex min-h-11 items-center font-heading text-lg font-semibold text-(--negocio-primario) ${FOCO}`}
            >
              {negocio.nombre}
            </a>
            <nav
              aria-label="Secciones"
              className="hidden gap-6 text-sm font-medium md:flex"
            >
              <a href="#servicios" className={FOCO}>
                {negocio.servicios.titulo}
              </a>
              <a href="#equipo" className={FOCO}>
                Equipo
              </a>
              <a href="#ubicacion" className={FOCO}>
                Horario y ubicación
              </a>
              <a href="#preguntas" className={FOCO}>
                Preguntas
              </a>
            </nav>
            <BotonContacto
              negocio={negocio}
              texto="WhatsApp"
              className="hidden sm:inline-flex"
            />
          </div>
        </header>
      </div>

      <main id="contenido" className="flex-1">
        <section className="bg-(--negocio-suave)">
          <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-24">
            <p className="text-sm font-medium text-(--negocio-acento)">
              {negocio.rubro} en {negocio.ciudad}
            </p>
            <h1 className="mt-3 max-w-2xl font-heading text-3xl font-bold text-(--negocio-primario) sm:text-5xl">
              {negocio.portada.titulo}
            </h1>
            <p className="mt-4 max-w-xl text-lg">{negocio.portada.texto}</p>
            <BotonContacto negocio={negocio} className="mt-8" />
          </div>
        </section>

        <Seccion
          id="servicios"
          titulo={negocio.servicios.titulo}
          texto={negocio.servicios.texto}
        >
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {negocio.servicios.lista.map((servicio) => {
              const Icono = ICONOS[servicio.icono];
              return (
                <li
                  key={servicio.nombre}
                  className="rounded-2xl border border-black/10 p-5"
                >
                  <Icono
                    aria-hidden
                    className="size-7 text-(--negocio-acento)"
                  />
                  <h3 className="mt-3 font-heading text-lg font-semibold">
                    {servicio.nombre}
                  </h3>
                  <p className="mt-1 text-sm text-brand-text/80">
                    {servicio.descripcion}
                  </p>
                </li>
              );
            })}
          </ul>
        </Seccion>

        <Seccion id="equipo" titulo={negocio.equipo.titulo}>
          <ul className="grid gap-4 sm:grid-cols-3">
            {negocio.equipo.personas.map((persona) => (
              <li
                key={persona.cargo}
                className="flex items-center gap-4 sm:flex-col sm:text-center"
              >
                <Imagen
                  src={persona.foto}
                  alt={persona.nombre}
                  icono={User}
                  className="size-20 shrink-0 rounded-full sm:size-28"
                />
                <div>
                  <h3 className="font-heading font-semibold">
                    {persona.nombre}
                  </h3>
                  <p className="text-sm text-brand-text/80">{persona.cargo}</p>
                </div>
              </li>
            ))}
          </ul>
        </Seccion>

        <Seccion id="fotos" titulo={negocio.fotos.titulo}>
          <ul className="grid gap-4 sm:grid-cols-3">
            {negocio.fotos.lista.map((foto) => (
              <li key={foto.descripcion}>
                <figure>
                  <Imagen
                    src={foto.src}
                    alt={foto.descripcion}
                    icono={Camera}
                    className="aspect-4/3 rounded-2xl"
                  />
                  <figcaption className="mt-2 text-sm text-brand-text/80">
                    {foto.descripcion}
                    {foto.src ? "" : " (aquí va tu foto)"}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </Seccion>

        <Seccion id="ubicacion" titulo="Horario y ubicación">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-black/10 p-5">
              <h3 className="flex items-center gap-2 font-heading text-lg font-semibold">
                <Clock aria-hidden className="size-5 text-(--negocio-acento)" />
                Horario
              </h3>
              <dl className="mt-3 divide-y divide-black/5">
                {negocio.horario.map((fila) => (
                  <div
                    key={fila.dias}
                    className="flex flex-wrap justify-between gap-x-4 py-2 text-sm"
                  >
                    <dt className="font-medium">{fila.dias}</dt>
                    <dd>{fila.horas}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 text-sm">
                Teléfono: {negocio.contacto.telefono}
              </p>
            </div>
            <div className="flex flex-col rounded-2xl border border-black/10 bg-(--negocio-suave) p-5">
              <h3 className="flex items-center gap-2 font-heading text-lg font-semibold">
                <MapPin
                  aria-hidden
                  className="size-5 text-(--negocio-acento)"
                />
                Dónde estamos
              </h3>
              <address className="mt-3 not-italic">
                {negocio.direccion.calle}, {negocio.direccion.distrito}
                {negocio.direccion.referencia ? (
                  <span className="block text-sm text-brand-text/80">
                    {negocio.direccion.referencia}
                  </span>
                ) : null}
              </address>
              {negocio.direccion.mapa ? (
                <a
                  href={negocio.direccion.mapa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-4 inline-flex min-h-11 items-center font-medium text-(--negocio-acento) underline ${FOCO}`}
                >
                  Cómo llegar en Google Maps
                </a>
              ) : (
                <p className="mt-4 text-sm">
                  Aquí va el enlace a tu ficha de Google Maps.
                </p>
              )}
            </div>
          </div>
        </Seccion>

        <Seccion id="preguntas" titulo="Preguntas frecuentes">
          <div className="max-w-3xl divide-y divide-black/10 border-y border-black/10">
            {negocio.preguntas.map((item) => (
              <details key={item.pregunta} className="group">
                <summary
                  className={`flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 py-3 font-medium [&::-webkit-details-marker]:hidden ${FOCO}`}
                >
                  {item.pregunta}
                  <ChevronDown
                    aria-hidden
                    className="size-5 shrink-0 group-open:rotate-180"
                  />
                </summary>
                <p className="pb-4 text-brand-text/80">{item.respuesta}</p>
              </details>
            ))}
          </div>
        </Seccion>

        <section className="bg-(--negocio-primario) text-white">
          <div className="mx-auto max-w-5xl px-4 py-12 text-center sm:px-6">
            <h2 className="font-heading text-2xl font-semibold">
              ¿Coordinamos tu cita?
            </h2>
            <p className="mt-2 text-white/85">
              Escríbenos y te respondemos en el horario de atención.
            </p>
            <BotonContacto
              negocio={negocio}
              className="mt-6 ring-1 ring-white/40"
            />
          </div>
        </section>
      </main>

      <footer className="mx-auto w-full max-w-5xl px-4 py-8 text-sm sm:px-6">
        <p className="font-medium">{negocio.nombre}</p>
        <p>
          {negocio.direccion.calle}, {negocio.direccion.distrito}
        </p>
        {negocio.esMuestra ? (
          <>
            <p className="mt-4">
              Libro de Reclamaciones: va incluido en la web de cada cliente. En
              esta muestra no está activo.
            </p>
            <p className="mt-4 text-brand-text/70">
              Web de muestra hecha por{" "}
              <Link href="/" className={`underline ${FOCO}`}>
                ARIQ Labs
              </Link>
              .
            </p>
          </>
        ) : null}
      </footer>

      <BotonContacto
        negocio={negocio}
        className="fixed right-4 bottom-4 left-4 z-30 shadow-lg sm:hidden"
      />
    </div>
  );
}
