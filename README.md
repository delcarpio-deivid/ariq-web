# ARIQ Labs — Landing

Sitio comercial de ARIQ Labs (agencia B2B de tecnología, software e IA — Arequipa, Perú).

## Desarrollo local

Requisitos: Node.js 22+, pnpm 9+.

```bash
pnpm install
pnpm dev
```

Abre [http://localhost:3000](http://localhost:3000) en el navegador.

## Muestras y plantilla Presencia

`/muestras/clinica-dental` es la web de muestra de una clínica dental ficticia. No se indexa en buscadores.

Para otro rubro u otro negocio:

1. Copia `lib/negocios/clinica-dental.ts` y cambia los datos, colores y preguntas.
2. Si hay fotos, ponlas en `public/` y escribe su ruta en `foto` o `src`.
3. Agrega el archivo a `MUESTRAS` en `lib/negocios/index.ts`. La ruta es `/muestras/<slug>`.

La plantilla está en `components/negocio/PaginaNegocio.tsx`. Con `esMuestra: false` se quitan el aviso y el `noindex` de la página, y se publican los datos para Google.
