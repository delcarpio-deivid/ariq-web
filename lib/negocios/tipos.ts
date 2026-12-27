/**
 * Datos de un negocio para la plantilla Presencia.
 * Para un cliente nuevo: copiar un archivo de esta carpeta, cambiar los datos
 * y las fotos, y registrarlo en `index.ts`.
 */

export type IconoServicio =
  "consulta" | "limpieza" | "proteccion" | "sonrisa" | "ninos" | "urgencia";

export type Servicio = {
  nombre: string;
  descripcion: string;
  icono: IconoServicio;
};

export type Persona = {
  nombre: string;
  cargo: string;
  /** Ruta en /public. Sin foto se muestra un marcador. */
  foto?: string;
};

export type Foto = {
  descripcion: string;
  /** Ruta en /public. Sin foto se muestra un marcador. */
  src?: string;
};

export type Negocio = {
  slug: string;
  /** Negocio ficticio: muestra el aviso, no se indexa y no publica datos para Google. */
  esMuestra: boolean;
  nombre: string;
  rubro: string;
  /** Tipo de schema.org para Google, por ejemplo "Dentist" o "AutoRepair". */
  tipoSchema: string;
  ciudad: string;
  /** Título y descripción de la página. */
  seo: { titulo: string; descripcion: string };
  colores: {
    primario: string;
    /** Debe leerse con texto blanco encima. */
    acento: string;
    suave: string;
  };
  portada: { titulo: string; texto: string };
  contacto: {
    /** Solo dígitos con código de país (51…). Vacío: el enlace no escribe a nadie. */
    whatsapp: string;
    mensaje: string;
    textoBoton: string;
    /** Como se muestra en pantalla. */
    telefono: string;
  };
  direccion: {
    calle: string;
    distrito: string;
    referencia?: string;
    /** Enlace a la ficha de Google Maps. */
    mapa?: string;
  };
  horario: { dias: string; horas: string }[];
  servicios: {
    titulo: string;
    texto: string;
    lista: Servicio[];
  };
  equipo: { titulo: string; personas: Persona[] };
  fotos: { titulo: string; lista: Foto[] };
  preguntas: { pregunta: string; respuesta: string }[];
};
