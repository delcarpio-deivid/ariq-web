import { ImageResponse } from "next/og";

import { getMuestra, MUESTRAS } from "@/lib/negocios";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export function generateStaticParams() {
  return MUESTRAS.map(({ slug }) => ({ slug }));
}

export default async function Icon({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const negocio = getMuestra((await params).slug) ?? MUESTRAS[0];

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: negocio.colores.acento,
        color: "#ffffff",
        borderRadius: 8,
        fontSize: 22,
        fontWeight: 700,
      }}
    >
      {negocio.nombre.charAt(0)}
    </div>,
    { ...size },
  );
}
