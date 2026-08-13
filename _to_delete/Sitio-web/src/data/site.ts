/* ==========================================================================
   DATOS GENERALES DEL SITIO
   👉 Editá este archivo para cambiar nombre del estudio, contacto y equipo.
   ========================================================================== */

export const site = {
  nombre: 'Binario',
  nombreCompleto: 'Binario Studio',
  // Aparece en la pestaña del navegador y en Google
  titulo: 'Binario Studio — Software a medida para negocios que quieren crecer',
  descripcion:
    'Somos dos desarrolladores. Diseñamos y construimos sistemas web, e-commerce y aplicaciones a medida, listos para producción y pensados para vender.',
  email: 'hola@binariostudio.dev',
  telefono: '+54 9 11 0000-0000',
  // Solo números, formato internacional, sin + ni espacios (para el link de WhatsApp)
  whatsapp: '5491100000000',
  ubicacion: 'Buenos Aires, Argentina · Trabajamos 100% remoto',
  // 👉 Reemplazá por tu endpoint real de Formspree (ver CONTENIDO.md)
  formEndpoint: 'https://formspree.io/f/TU-ID-DE-FORMSPREE',
  redes: {
    github: 'https://github.com/tu-usuario',
    linkedin: 'https://linkedin.com/company/tu-estudio',
    instagram: 'https://instagram.com/tu-estudio',
  },
  disponibilidad: 'Tomando proyectos para septiembre',
};

export const stats = [
  { valor: '18+', label: 'Proyectos entregados' },
  { valor: '6', label: 'Años programando' },
  { valor: '100%', label: 'Clientes que repiten' },
  { valor: '< 24h', label: 'Tiempo de respuesta' },
];

export type Miembro = {
  nombre: string;
  rol: string;
  bio: string;
  foco: string[];
  iniciales: string;
  links: { label: string; url: string }[];
};

export const equipo: Miembro[] = [
  {
    nombre: 'Joaquín Gómez',
    rol: 'Full-stack · Backend & arquitectura',
    bio: 'Diseña la parte que no se ve: bases de datos, APIs, integraciones de pago y despliegues. Le obsesiona que un sistema aguante el día que el negocio explota de trabajo.',
    foco: ['Node.js', 'PostgreSQL', 'APIs REST', 'Prisma', 'Docker'],
    iniciales: 'JG',
    links: [
      { label: 'GitHub', url: 'https://github.com/tu-usuario' },
      { label: 'LinkedIn', url: 'https://linkedin.com/in/tu-usuario' },
    ],
  },
  {
    nombre: 'Martín Ríos',
    rol: 'Full-stack · Frontend & producto',
    bio: 'Traduce la idea del cliente en pantallas que se entienden solas. Trabaja el detalle de la interfaz, la performance y la accesibilidad hasta que el producto se siente caro.',
    foco: ['React', 'Astro', 'TypeScript', 'UI/UX', 'Animación'],
    iniciales: 'MR',
    links: [
      { label: 'GitHub', url: 'https://github.com/tu-socio' },
      { label: 'LinkedIn', url: 'https://linkedin.com/in/tu-socio' },
    ],
  },
];

export type Servicio = {
  titulo: string;
  descripcion: string;
  incluye: string[];
  icono: 'code' | 'cart' | 'gear' | 'phone';
};

export const servicios: Servicio[] = [
  {
    titulo: 'Sitios y landings de alto impacto',
    descripcion:
      'Tu presencia online, hecha a mano. Rápida, medible y pensada para que el visitante termine escribiéndote.',
    incluye: ['Diseño propio, sin plantillas', 'SEO técnico y metadatos', 'Carga en menos de 1s', 'Formularios y analítica'],
    icono: 'code',
  },
  {
    titulo: 'Sistemas de gestión a medida',
    descripcion:
      'Ese Excel que ya no da más convertido en un sistema real, con usuarios, permisos, reportes e historial.',
    incluye: ['Panel de administración', 'Roles y permisos', 'Reportes exportables', 'Migración de tus datos'],
    icono: 'gear',
  },
  {
    titulo: 'Tiendas online y pagos',
    descripcion:
      'E-commerce con cobros reales: Mercado Pago o Stripe, control de stock y avisos automáticos por WhatsApp o mail.',
    incluye: ['Checkout optimizado', 'Mercado Pago / Stripe', 'Gestión de stock', 'Facturación y envíos'],
    icono: 'cart',
  },
  {
    titulo: 'Apps web y automatizaciones',
    descripcion:
      'Aplicaciones que se usan desde el celular y bots o integraciones que hacen solos el trabajo repetitivo.',
    incluye: ['PWA instalable', 'Integraciones por API', 'Notificaciones automáticas', 'Tareas programadas'],
    icono: 'phone',
  },
];

export const proceso = [
  {
    paso: '01',
    titulo: 'Charla inicial',
    texto:
      'Una videollamada de 30 minutos, sin costo. Nos contás el problema, te decimos con honestidad si podemos resolverlo y cómo.',
  },
  {
    paso: '02',
    titulo: 'Propuesta cerrada',
    texto:
      'En 48 horas recibís alcance, plazo y precio final por escrito. Sin letra chica ni "depende": si el número cambia, lo hablamos antes.',
  },
  {
    paso: '03',
    titulo: 'Construcción a la vista',
    texto:
      'Trabajamos en entregas semanales con un link donde vas viendo el avance real. Ajustamos con vos, no después de vos.',
  },
  {
    paso: '04',
    titulo: 'Entrega y acompañamiento',
    texto:
      'Publicamos, te capacitamos y quedamos 30 días para soporte incluido. El código y los accesos son tuyos desde el día uno.',
  },
];

export const faqs = [
  {
    p: '¿Cuánto sale un proyecto?',
    r: 'Depende del alcance, pero para que tengas una referencia: una landing profesional arranca en USD 600, una tienda online en USD 1.400 y un sistema de gestión a medida en USD 2.500. Cada proyecto de esta página tiene su precio de partida indicado.',
  },
  {
    p: '¿Cuánto tardan en entregar?',
    r: 'Una landing entre 1 y 2 semanas; una tienda o sistema, entre 4 y 8 semanas según la complejidad. Al ser dos personas dedicadas, no hacemos cola de espera larga: normalmente arrancamos dentro de los 7 días de aprobada la propuesta.',
  },
  {
    p: '¿Puedo contratar un proyecto que ya hicieron?',
    r: 'Sí. Varios de los sistemas que ves acá los tenemos como base propia y los adaptamos a tu marca, tus reglas de negocio y tus datos. Eso baja bastante el costo y el plazo respecto de arrancar de cero.',
  },
  {
    p: '¿Cómo se paga?',
    r: '50% para arrancar y 50% contra entrega. Aceptamos transferencia en pesos, dólares o cripto, y emitimos factura. En proyectos largos lo dividimos en hitos mensuales.',
  },
  {
    p: '¿El código queda mío?',
    r: 'Siempre. Te entregamos el repositorio completo, la documentación y los accesos a hosting y dominio a tu nombre. No trabajamos con plataformas que te dejen atado a nosotros.',
  },
  {
    p: '¿Hacen mantenimiento después?',
    r: 'Los primeros 30 días de soporte van incluidos. Después podés contratar un plan mensual de mantenimiento y mejoras, o llamarnos solo cuando lo necesites.',
  },
];
