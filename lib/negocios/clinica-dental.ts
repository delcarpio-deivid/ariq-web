import type { Negocio } from "./tipos";

/** Clínica ficticia: ningún dato de esta muestra pertenece a un negocio real. */
export const clinicaDental: Negocio = {
  slug: "clinica-dental",
  esMuestra: true,
  nombre: "Alba Sillar Dental",
  rubro: "Clínica dental",
  tipoSchema: "Dentist",
  ciudad: "Arequipa",
  seo: {
    titulo: "Alba Sillar Dental (muestra) | Clínica dental en Arequipa",
    descripcion:
      "Web de muestra para una clínica dental ficticia en Arequipa: servicios, equipo, horario y contacto por WhatsApp.",
  },
  colores: {
    primario: "#0f3d4c",
    acento: "#0f766e",
    suave: "#e6f4f1",
  },
  portada: {
    titulo: "Tu dentista en Arequipa, a un mensaje de distancia",
    texto:
      "Atención para adultos y niños. Escríbenos por WhatsApp y coordina tu cita en el horario que mejor te acomode.",
  },
  contacto: {
    whatsapp: "",
    mensaje: "Hola, vi su página web y quiero separar una cita.",
    textoBoton: "Separar cita por WhatsApp",
    telefono: "+51 9XX XXX XXX",
  },
  direccion: {
    calle: "Calle de Ejemplo 000",
    distrito: "Arequipa",
    referencia: "A media cuadra del parque de ejemplo",
  },
  horario: [
    { dias: "Lunes a viernes", horas: "9:00 a. m. a 7:00 p. m." },
    { dias: "Sábado", horas: "9:00 a. m. a 1:00 p. m." },
    { dias: "Domingo", horas: "Cerrado" },
  ],
  servicios: {
    titulo: "Servicios",
    texto: "Lo que atendemos en el consultorio.",
    lista: [
      {
        nombre: "Evaluación dental",
        descripcion:
          "Revisamos tu boca y te explicamos el plan y el costo antes de empezar.",
        icono: "consulta",
      },
      {
        nombre: "Limpieza dental",
        descripcion:
          "Retiro de sarro y consejos para cuidar tus encías en casa.",
        icono: "limpieza",
      },
      {
        nombre: "Curaciones",
        descripcion:
          "Tratamiento de caries con resinas del color de tu diente.",
        icono: "proteccion",
      },
      {
        nombre: "Ortodoncia",
        descripcion: "Brackets y controles para alinear tus dientes.",
        icono: "sonrisa",
      },
      {
        nombre: "Odontopediatría",
        descripcion: "Atención para niños, con calma y a su ritmo.",
        icono: "ninos",
      },
      {
        nombre: "Dolor o urgencia",
        descripcion: "Escríbenos y te decimos cuándo podemos verte.",
        icono: "urgencia",
      },
    ],
  },
  equipo: {
    titulo: "Nuestro equipo",
    personas: [
      { nombre: "Nombre y apellido", cargo: "Odontología general" },
      { nombre: "Nombre y apellido", cargo: "Ortodoncia" },
      { nombre: "Nombre y apellido", cargo: "Odontopediatría" },
    ],
  },
  fotos: {
    titulo: "El consultorio",
    lista: [
      { descripcion: "Fachada" },
      { descripcion: "Sala de espera" },
      { descripcion: "Sillón de atención" },
    ],
  },
  preguntas: [
    {
      pregunta: "¿Cómo separo una cita?",
      respuesta:
        "Escríbenos por WhatsApp con tu nombre, el servicio que buscas y el horario que prefieres. Te confirmamos por el mismo chat.",
    },
    {
      pregunta: "¿Atienden niños?",
      respuesta: "Sí. Los menores deben venir con un adulto.",
    },
    {
      pregunta: "¿Qué medios de pago aceptan?",
      respuesta: "Efectivo, Yape, Plin y tarjeta.",
    },
    {
      pregunta: "¿Cuánto cuesta un tratamiento?",
      respuesta:
        "Depende de cada caso. Primero hacemos una evaluación y te damos el costo antes de empezar.",
    },
  ],
};
