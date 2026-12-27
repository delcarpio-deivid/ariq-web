import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PaginaNegocio } from "@/components/negocio/PaginaNegocio";
import { getMuestra, MUESTRAS } from "@/lib/negocios";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return MUESTRAS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const negocio = getMuestra((await params).slug);

  if (!negocio) {
    return {};
  }

  const { titulo, descripcion } = negocio.seo;

  return {
    title: { absolute: titulo },
    description: descripcion,
    alternates: { canonical: `/muestras/${negocio.slug}` },
    robots: negocio.esMuestra ? { index: false, follow: false } : undefined,
    openGraph: {
      type: "website",
      locale: "es_PE",
      siteName: negocio.nombre,
      title: titulo,
      description: descripcion,
    },
    twitter: {
      card: "summary_large_image",
      title: titulo,
      description: descripcion,
    },
  };
}

export default async function MuestraPage({ params }: Props) {
  const negocio = getMuestra((await params).slug);

  if (!negocio) {
    notFound();
  }

  return <PaginaNegocio negocio={negocio} />;
}
