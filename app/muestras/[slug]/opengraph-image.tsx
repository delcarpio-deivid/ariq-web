import { ImageResponse } from "next/og";

import { getMuestra, MUESTRAS } from "@/lib/negocios";

export const alt = "Web de muestra de un negocio ficticio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return MUESTRAS.map(({ slug }) => ({ slug }));
}

/** Vista previa al compartir el enlace, sin la marca de ARIQ. */
export default async function OpenGraphImage({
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
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: negocio.colores.primario,
        color: "#ffffff",
        padding: "64px",
      }}
    >
      <div style={{ display: "flex", fontSize: 72, fontWeight: 700 }}>
        {negocio.nombre}
      </div>
      <div style={{ display: "flex", fontSize: 36, marginTop: 24 }}>
        {`${negocio.rubro} en ${negocio.ciudad}`}
      </div>
      <div
        style={{ display: "flex", fontSize: 28, marginTop: 48, opacity: 0.8 }}
      >
        Muestra de diseño: negocio ficticio
      </div>
    </div>,
    { ...size },
  );
}
