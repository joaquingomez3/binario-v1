/* ==========================================================================
   DATOS GENERALES DEL SITIO
   👉 Editá este archivo para cambiar nombre, contacto, equipo y textos.
   ========================================================================== */

export const site = {
  nombre: "Binario",
  nombreCompleto: "Binario",
  // Aparece en la pestaña del navegador y en Google
  titulo: "Binario — Sistemas y páginas web para tu negocio, listos para usar",
  descripcion:
    "Hacemos la página web, la tienda online o el sistema que tu negocio necesita. Precio cerrado, entrega en fecha y te lo explicamos en castellano.",
  email: "hola@binario.com.ar",
  telefono: "+54 9 11 0000-0000",
  // Solo números, con código de país, sin + ni espacios (para el link de WhatsApp)
  whatsapp: "5491100000000",
  ubicacion: "Buenos Aires, Argentina · Atendemos a todo el país",
  // 👉 Reemplazá por tu endpoint real de Formspree (ver CONTENIDO.md)
  formEndpoint: "https://formspree.io/f/TU-ID-DE-FORMSPREE",
  redes: {
    instagram: "https://instagram.com/tu-cuenta",
    linkedin: "https://linkedin.com/company/tu-empresa",
    github: "https://github.com/tu-usuario",
  },
  disponibilidad: "Estamos tomando trabajos para septiembre",
};

/* --- Los 4 números del inicio ------------------------------------------- */
export const stats = [
  {
    valor: "18",
    sufijo: "",
    label: "negocios ya trabajan con nuestros sistemas",
  },
  { valor: "6", sufijo: "", label: "años haciendo software para pymes" },
  {
    valor: "100",
    sufijo: "%",
    label: "de los clientes nos volvió a contratar",
  },
  { valor: "24", sufijo: " h", label: "es lo que tardamos en responderte" },
];

/* --- Rubros para los que ya trabajamos ---------------------------------- */
export const rubros = [
  "Comercios y locales",
  "Consultorios y centros médicos",
  "Restaurantes y bares",
  "Escuelas y academias",
  "Distribuidoras",
  "Estudios profesionales",
  "Gimnasios",
  "Inmobiliarias",
];

/* --- El equipo ----------------------------------------------------------- */
export type Miembro = {
  nombre: string;
  rol: string;
  bio: string;
  iniciales: string;
  ocupa: string;
};

export const equipo: Miembro[] = [
  {
    nombre: "Joaquín Gomez",
    rol: "Se ocupa de que todo funcione",
    bio: "Es el que arma la parte invisible: que los datos estén seguros, que los pagos entren bien y que el sistema no se caiga justo el día que más trabajo tenés.",
    iniciales: "JG",
    ocupa: "Pagos, datos y seguridad",
  },
  {
    nombre: "Federico González",
    rol: "Se ocupa de que sea fácil de usar",
    bio: "Diseña las pantallas pensando en la persona que las va a usar todos los días. Si tu empleado necesita un manual para entenderlo, para él está mal hecho.",
    iniciales: "FG",
    ocupa: "Diseño y facilidad de uso",
  },
];

/* --- Qué hacemos --------------------------------------------------------- */
export type Servicio = {
  titulo: string;
  descripcion: string;
  incluye: string[];
  icono: "web" | "tienda" | "sistema" | "celular";
};

export const servicios: Servicio[] = [
  {
    titulo: "Tu página web",
    descripcion:
      "Para que cuando alguien te busque en Google te encuentre y quiera escribirte. Se ve impecable en el celular.",
    incluye: [
      "Diseño propio, no una plantilla",
      "Aparecés en Google",
      "Botón de WhatsApp y formulario",
      "Carga rápido con datos móviles",
    ],
    icono: "web",
  },
  {
    titulo: "Tu tienda online",
    descripcion:
      "Para vender sin tener que contestar veinte mensajes por venta. El cliente elige, paga y a vos te llega el pedido.",
    incluye: [
      "Cobrás con Mercado Pago",
      "Control de stock automático",
      "Aviso del pedido por WhatsApp",
      "Cupones y descuentos",
    ],
    icono: "tienda",
  },
  {
    titulo: "Un sistema para tu negocio",
    descripcion:
      "Ese Excel que ya no da más, convertido en algo serio: con usuarios, permisos, historial y reportes.",
    incluye: [
      "Hecho a la medida de tu negocio",
      "Cada empleado ve lo que le toca",
      "Reportes que se arman solos",
      "Pasamos tus datos actuales",
    ],
    icono: "sistema",
  },
  {
    titulo: "Turnos, reservas y avisos",
    descripcion:
      "Para dejar de atender el teléfono todo el día. Tus clientes reservan solos y el sistema les recuerda.",
    incluye: [
      "Reservas las 24 horas",
      "Recordatorio por WhatsApp",
      "Se sincroniza con tu calendario",
      "Menos ausencias, más agenda llena",
    ],
    icono: "celular",
  },
];

/* --- Cómo trabajamos ----------------------------------------------------- */
export const proceso = [
  {
    paso: "1",
    titulo: "Nos contás qué necesitás",
    texto:
      "Por WhatsApp, por mail o en una videollamada de media hora. No hace falta que sepas nada de tecnología: contanos cómo trabajás hoy y qué te gustaría mejorar.",
    tiempo: "El mismo día",
  },
  {
    paso: "2",
    titulo: "Te pasamos el precio por escrito",
    texto:
      "Un documento simple con qué vamos a hacer, cuándo lo entregamos y cuánto cuesta. Ese número no se mueve después. Si no te convence, no pasa nada y no pagaste nada.",
    tiempo: "En 48 horas",
  },
  {
    paso: "3",
    titulo: "Lo hacemos y lo vas viendo",
    texto:
      "Te mandamos un link cada semana para que veas cómo va quedando y nos digas qué cambiar. Nada de esperar dos meses para ver el resultado final.",
    tiempo: "Todas las semanas",
  },
  {
    paso: "4",
    titulo: "Te lo entregamos y te enseñamos a usarlo",
    texto:
      "Lo publicamos, te mostramos cómo se maneja y te dejamos un video corto por si te olvidás. Después seguimos disponibles un mes entero, sin costo.",
    tiempo: "El día de la entrega",
  },
];

/* --- Testimonios --------------------------------------------------------- */
export type Testimonio = {
  texto: string;
  nombre: string;
  negocio: string;
  iniciales: string;
};

export const testimonios: Testimonio[] = [
  {
    texto:
      "Yo anotaba los pedidos en un cuaderno y me olvidaba la mitad. Ahora entran solos al sistema y me llega el aviso al celular. En el primer mes vendí el triple y no contraté a nadie más.",
    nombre: "Carla Méndez",
    negocio: "Almacén Roble · Tienda online",
    iniciales: "CM",
  },
  {
    texto:
      "Tenía miedo de que fuera complicado y de que me hablaran en difícil. Fue todo lo contrario: me explicaron cada cosa y en dos días ya lo estaba usando sola. Mis pacientes reservan de noche, cuando yo duermo.",
    nombre: "Dr. Esteban Vera",
    negocio: "Centro Médico Sur · Sistema de turnos",
    iniciales: "EV",
  },
  {
    texto:
      "Pedí presupuesto en tres lugares. Ellos fueron los únicos que me dijeron con claridad cuánto salía y cuándo lo entregaban, y lo cumplieron. Un año después les sigo escribiendo y me contestan igual de rápido.",
    nombre: "Luis Peña",
    negocio: "Logística Peña · Sistema de entregas",
    iniciales: "LP",
  },
];

/* --- Garantías ----------------------------------------------------------- */
export const garantias = [
  {
    titulo: "El precio no se mueve",
    texto:
      "Te lo damos cerrado y por escrito antes de empezar. Si en el camino se nos complica algo, es problema nuestro, no un costo extra tuyo.",
    icono: "candado",
  },
  {
    titulo: "Si no te gusta el diseño, lo rehacemos",
    texto:
      "Antes de programar nada te mostramos cómo va a quedar. Lo ajustamos las veces que haga falta hasta que estés conforme.",
    icono: "pincel",
  },
  {
    titulo: "Un mes de soporte incluido",
    texto:
      "Después de entregarlo seguimos disponibles 30 días para cualquier duda, ajuste o problema. Sin cobrarte de nuevo.",
    icono: "escudo",
  },
  {
    titulo: "Todo queda a tu nombre",
    texto:
      "El dominio, el sistema y los datos son tuyos. Si algún día querés seguir con otra persona, te llevás todo sin pedirnos permiso.",
    icono: "llave",
  },
];

/* --- Antes y después ----------------------------------------------------- */
export const antesDespues = {
  antes: [
    "Anotás los pedidos y los turnos en un cuaderno o en un Excel",
    "Contestás los mismos veinte mensajes todos los días",
    "Te enterás de que no tenías stock después de vender",
    "Para saber cómo te fue en el mes tenés que sentarte a sumar",
    "Si te olvidás de llamar a un cliente, lo perdés",
    "Solo vendés en el horario en que estás vos",
  ],
  despues: [
    "Todo queda registrado solo, con fecha, hora y responsable",
    "El cliente se atiende solo desde su celular",
    "El stock se descuenta al instante y te avisa cuando queda poco",
    "Abrís el sistema y ves las ventas del mes al toque",
    "El sistema le manda el recordatorio por vos",
    "Tu negocio vende también a las 3 de la mañana",
  ],
};

/* --- Planes -------------------------------------------------------------- */
export type Plan = {
  nombre: string;
  para: string;
  desde: string;
  plazo: string;
  incluye: string[];
  destacado: boolean;
  nota?: string;
};

export const planes: Plan[] = [
  {
    nombre: "Presencia",
    para: "Para que te encuentren y te escriban",
    desde: "USD 600",
    plazo: "Listo en 1 o 2 semanas",
    incluye: [
      "Página web de una sola sección",
      "Diseño propio para tu marca",
      "Botón de WhatsApp y formulario",
      "Optimizada para Google",
      "Se ve perfecta en el celular",
      "1 mes de soporte incluido",
    ],
    destacado: false,
  },
  {
    nombre: "Vender",
    para: "Para empezar a cobrar por internet",
    desde: "USD 1.600",
    plazo: "Listo en 3 a 5 semanas",
    incluye: [
      "Todo lo del plan Presencia",
      "Tienda online completa",
      "Cobros con Mercado Pago",
      "Control de stock automático",
      "Aviso de cada pedido por WhatsApp",
      "Panel para cargar productos vos mismo",
      "Te enseñamos a usarlo",
    ],
    destacado: true,
    nota: "El que más nos piden",
  },
  {
    nombre: "A medida",
    para: "Para ordenar cómo trabaja tu negocio",
    desde: "USD 2.500",
    plazo: "Listo en 6 a 10 semanas",
    incluye: [
      "Sistema hecho para tu negocio",
      "Usuarios y permisos por empleado",
      "Reportes que se arman solos",
      "Pasamos tus datos de Excel",
      "Conexión con lo que ya usás",
      "Capacitación a todo tu equipo",
      "1 mes de soporte incluido",
    ],
    destacado: false,
  },
];

/* --- Preguntas frecuentes ------------------------------------------------ */
export const faqs = [
  {
    p: "No entiendo nada de tecnología, ¿es un problema?",
    r: "Para nada, es lo más común. Vos nos contás cómo trabajás y qué te gustaría mejorar; de lo técnico nos ocupamos nosotros. Nunca te vamos a hablar en difícil ni te vamos a pedir que decidas algo que no entendés. Y cuando te lo entregamos, te enseñamos a usarlo con calma.",
  },
  {
    p: "¿Cuánto sale?",
    r: "Una página web arranca en USD 600, una tienda online en USD 1.600 y un sistema a medida en USD 2.500. Cada sistema de esta página tiene su precio de partida indicado. El precio final depende de lo que necesites, pero te lo damos cerrado y por escrito antes de empezar: no cambia después.",
  },
  {
    p: "¿Cuánto tardan?",
    r: "Una página, entre una y dos semanas. Una tienda, entre tres y cinco. Un sistema a medida, entre seis y diez. Como somos dos y tomamos pocos trabajos a la vez, normalmente arrancamos dentro de la semana de aprobado el presupuesto.",
  },
  {
    p: "¿Puedo comprar uno de los sistemas que ya hicieron?",
    r: "Sí, y es la opción más conveniente. Varios de los sistemas que ves acá son nuestros y los adaptamos a tu negocio: tu logo, tus colores, tus productos y tu forma de trabajar. Como la base ya está hecha y probada, sale bastante menos y lo tenés funcionando mucho antes.",
  },
  {
    p: "¿Cómo se paga?",
    r: "La mitad para arrancar y la otra mitad cuando te lo entregamos. Podés pagar por transferencia en pesos o en dólares, y te hacemos factura. Si el trabajo es largo, lo dividimos en pagos mensuales para que no te pese.",
  },
  {
    p: "¿Y después quién lo mantiene?",
    r: "El primer mes estamos nosotros, incluido. Después podés contratar un plan mensual para que nos ocupemos de todo, o simplemente llamarnos cuando necesites un cambio y te pasamos el presupuesto de ese cambio puntual. No te obligamos a nada.",
  },
  {
    p: "¿Qué pasa si dejo de trabajar con ustedes?",
    r: "Te llevás todo: el dominio, el sistema, los datos y los accesos, todo a tu nombre desde el primer día. No usamos plataformas que te dejen atado a nosotros. Nos parece que un cliente se queda porque está contento, no porque no pueda irse.",
  },
  {
    p: "¿Trabajan con negocios de otras provincias?",
    r: "Sí, la mayoría de nuestros clientes están fuera de donde vivimos nosotros. Todo se hace por videollamada y WhatsApp, y funciona igual de bien. Si estás cerca y preferís vernos en persona, también se puede.",
  },
];
