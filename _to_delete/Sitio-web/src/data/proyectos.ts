/* ==========================================================================
   PROYECTOS
   👉 Cada objeto de esta lista genera automáticamente:
        · una tarjeta en la home
        · su propia página en /proyectos/{slug}/
   Para agregar un proyecto, copiá un bloque entero y cambiá los datos.
   ========================================================================== */

export type Proyecto = {
  slug: string;
  nombre: string;
  tagline: string;
  categoria: 'Sistema' | 'E-commerce' | 'Web' | 'App';
  anio: string;
  cliente: string;
  destacado: boolean;
  /** Tipo de mockup que se dibuja como portada: dashboard | kanban | tienda | mapa | agenda | cursos */
  mockup: 'dashboard' | 'kanban' | 'tienda' | 'mapa' | 'agenda' | 'cursos';
  /** Colores del degradado de la portada [inicio, fin] */
  colores: [string, string];
  resumen: string;
  /** Párrafos de la página de detalle */
  descripcion: string[];
  problema: string;
  solucion: string;
  stack: string[];
  features: { titulo: string; texto: string }[];
  resultados: { valor: string; label: string }[];
  precioDesde: string;
  plazo: string;
  demoUrl?: string;
};

export const proyectos: Proyecto[] = [
  {
    slug: 'nimbus-crm',
    nombre: 'Nimbus CRM',
    tagline: 'El seguimiento comercial de una PyME, sin planillas',
    categoria: 'Sistema',
    anio: '2026',
    cliente: 'Distribuidora Andes',
    destacado: true,
    mockup: 'dashboard',
    colores: ['#7c5cff', '#22d3ee'],
    resumen:
      'CRM a medida para equipos de venta chicos: contactos, embudo de oportunidades, recordatorios automáticos y reportes que se entienden de un vistazo.',
    descripcion: [
      'Una distribuidora con siete vendedores manejaba todo su pipeline en una planilla compartida que nadie actualizaba. Se perdían pedidos, se pisaban clientes entre vendedores y nadie sabía cuánto había realmente por cerrar en el mes.',
      'Construimos un CRM propio, adaptado a cómo trabajan ellos y no al revés: los estados del embudo son los de su negocio, las alertas suenan cuando un cliente lleva demasiados días sin contacto y el reporte que antes armaban a mano cada lunes ahora se genera solo.',
      'El sistema se usa desde la computadora del escritorio y desde el celular en la calle, con la misma velocidad. Hoy es la herramienta donde el equipo entra apenas empieza el día.',
    ],
    problema:
      'Información comercial dispersa en planillas, sin trazabilidad ni forma confiable de proyectar el mes.',
    solucion:
      'Un CRM propio con embudo visual, historial por cliente, tareas automáticas y reportes en tiempo real.',
    stack: ['Astro', 'Node.js', 'PostgreSQL', 'Prisma', 'Chart.js', 'Docker'],
    features: [
      { titulo: 'Embudo arrastrable', texto: 'Mové oportunidades entre etapas y el pronóstico del mes se recalcula al instante.' },
      { titulo: 'Ficha de cliente única', texto: 'Todo el historial de llamadas, mails, presupuestos y notas en una sola pantalla.' },
      { titulo: 'Alertas automáticas', texto: 'Avisa por mail y WhatsApp cuando una oportunidad se enfría o vence un seguimiento.' },
      { titulo: 'Reportes exportables', texto: 'Cierre por vendedor, por producto y por período, descargable en Excel o PDF.' },
      { titulo: 'Roles y permisos', texto: 'Cada vendedor ve lo suyo; la gerencia ve todo. Con registro de auditoría.' },
      { titulo: 'Importación desde Excel', texto: 'Migramos años de planillas al sistema sin que pierdan un solo contacto.' },
    ],
    resultados: [
      { valor: '+34%', label: 'Oportunidades cerradas' },
      { valor: '6 h', label: 'Ahorradas por semana' },
      { valor: '0', label: 'Clientes duplicados' },
    ],
    precioDesde: 'USD 2.900',
    plazo: '6 a 8 semanas',
    demoUrl: '#',
  },
  {
    slug: 'kioskly',
    nombre: 'Kioskly',
    tagline: 'Tienda online con cobro real en 10 días',
    categoria: 'E-commerce',
    anio: '2026',
    cliente: 'Almacén Roble',
    destacado: true,
    mockup: 'tienda',
    colores: ['#22d3ee', '#34d399'],
    resumen:
      'E-commerce liviano con Mercado Pago, control de stock, cupones y avisos de pedido por WhatsApp. Pensado para vender desde el celular.',
    descripcion: [
      'El cliente vendía por Instagram y anotaba los pedidos en un cuaderno. Cada venta le costaba veinte mensajes y, cuando se le acababa un producto, se enteraba después de haberlo vendido.',
      'Kioskly es la tienda que armamos para resolver eso: catálogo propio, carrito, checkout con Mercado Pago y descuento de stock automático. Cuando entra un pedido, llega un mensaje de WhatsApp al dueño y un mail al comprador con el detalle.',
      'La tienda carga en menos de un segundo en 4G, se ve perfecta en cualquier celular y el panel de administración se maneja sin saber nada de tecnología: subir un producto lleva menos de un minuto.',
    ],
    problema:
      'Ventas manuales por mensajería privada, sin control de stock ni forma de cobrar online.',
    solucion:
      'Tienda propia optimizada para móvil, con pagos, stock y notificaciones automáticas.',
    stack: ['Astro', 'TypeScript', 'Mercado Pago API', 'Prisma', 'SQLite', 'Cloudflare'],
    features: [
      { titulo: 'Checkout en 3 pasos', texto: 'Sin registro obligatorio, con validación en vivo y pago en cuotas.' },
      { titulo: 'Stock en tiempo real', texto: 'Descuenta al confirmarse el pago y avisa cuando algo está por agotarse.' },
      { titulo: 'Cupones y promos', texto: 'Descuentos por código, por monto mínimo o por categoría, con vencimiento.' },
      { titulo: 'Aviso por WhatsApp', texto: 'Cada pedido nuevo llega al celular del dueño con el detalle listo para preparar.' },
      { titulo: 'Panel simple', texto: 'Cargar producto, foto, precio y publicar. Sin manuales de 40 páginas.' },
      { titulo: 'Optimizado para Google', texto: 'Datos estructurados de producto para aparecer con precio en los resultados.' },
    ],
    resultados: [
      { valor: '3,1x', label: 'Ventas mensuales' },
      { valor: '0,8 s', label: 'Carga en móvil' },
      { valor: '10 días', label: 'De la idea al primer cobro' },
    ],
    precioDesde: 'USD 1.600',
    plazo: '3 a 5 semanas',
    demoUrl: '#',
  },
  {
    slug: 'turnera-pro',
    nombre: 'Turnera Pro',
    tagline: 'Agenda de turnos que corta el ausentismo',
    categoria: 'App',
    anio: '2025',
    cliente: 'Centro Médico Sur',
    destacado: true,
    mockup: 'agenda',
    colores: ['#f472b6', '#7c5cff'],
    resumen:
      'Reserva de turnos online 24/7 con recordatorios automáticos, agenda por profesional, lista de espera y sincronización con Google Calendar.',
    descripcion: [
      'Un centro con nueve profesionales atendía el teléfono todo el día para dar turnos, y aun así el 22% de los pacientes no se presentaba. Cada ausencia era una hora perdida que no se podía recuperar.',
      'Turnera Pro deja que el paciente reserve solo, desde el celular, viendo únicamente los horarios realmente disponibles de cada profesional. El sistema confirma por mail, recuerda por WhatsApp 24 horas antes y, si alguien cancela, ofrece el hueco a la lista de espera automáticamente.',
      'La recepción pasó de atender llamadas a resolver casos. La agenda dejó de tener huecos y los profesionales la ven sincronizada en su propio Google Calendar.',
    ],
    problema:
      'Turnos por teléfono, agenda en papel y un 22% de pacientes que no se presentaba.',
    solucion:
      'Reserva online con recordatorios automáticos, lista de espera inteligente y agenda sincronizada.',
    stack: ['Astro', 'Node.js', 'Prisma', 'PostgreSQL', 'Twilio', 'Google Calendar API'],
    features: [
      { titulo: 'Reserva en 4 toques', texto: 'Elegir profesional, día, horario y confirmar. Sin crear cuenta.' },
      { titulo: 'Recordatorio automático', texto: 'WhatsApp 24 h antes con opción de confirmar o cancelar en un clic.' },
      { titulo: 'Lista de espera', texto: 'Si se libera un turno, se ofrece solo al primero de la lista.' },
      { titulo: 'Agenda por profesional', texto: 'Cada uno define sus horarios, duración de consulta y días bloqueados.' },
      { titulo: 'Sincronía con Google', texto: 'Los turnos aparecen en el calendario personal de cada profesional.' },
      { titulo: 'Panel de recepción', texto: 'Vista diaria, semanal y mensual, con búsqueda de paciente al instante.' },
    ],
    resultados: [
      { valor: '-71%', label: 'Ausentismo' },
      { valor: '24/7', label: 'Reservas sin teléfono' },
      { valor: '9', label: 'Agendas coordinadas' },
    ],
    precioDesde: 'USD 2.200',
    plazo: '4 a 6 semanas',
    demoUrl: '#',
  },
  {
    slug: 'rutaflex',
    nombre: 'RutaFlex',
    tagline: 'Seguimiento de flota y entregas en un mapa',
    categoria: 'Sistema',
    anio: '2025',
    cliente: 'Logística Peña',
    destacado: false,
    mockup: 'mapa',
    colores: ['#38bdf8', '#7c5cff'],
    resumen:
      'Panel logístico con seguimiento en vivo, hojas de ruta optimizadas, prueba de entrega con foto y firma, y link de rastreo para el cliente final.',
    descripcion: [
      'Una empresa de distribución con doce camionetas coordinaba las entregas por grupo de WhatsApp. Nadie sabía con certeza dónde estaba un pedido hasta que el chofer contestaba.',
      'RutaFlex ordena el día completo: se cargan las entregas, el sistema arma la hoja de ruta más corta y cada chofer la ve en su celular. Al entregar, saca foto y toma la firma del receptor, que quedan guardadas como comprobante.',
      'El cliente final recibe un link de rastreo con el punto en el mapa y una ventana horaria estimada. Los llamados de "¿dónde está mi pedido?" prácticamente desaparecieron.',
    ],
    problema:
      'Coordinación por WhatsApp, rutas armadas a ojo y ningún comprobante digital de entrega.',
    solucion:
      'Panel con rutas optimizadas, seguimiento en vivo y prueba de entrega firmada desde el celular.',
    stack: ['React', 'Node.js', 'PostgreSQL + PostGIS', 'Leaflet', 'PWA', 'Docker'],
    features: [
      { titulo: 'Mapa en vivo', texto: 'Posición de cada vehículo actualizada y estado de cada entrega del día.' },
      { titulo: 'Ruta optimizada', texto: 'Ordena las paradas para reducir kilómetros y tiempo en calle.' },
      { titulo: 'App del chofer', texto: 'Funciona sin señal y sincroniza cuando vuelve la conexión.' },
      { titulo: 'Prueba de entrega', texto: 'Foto, firma y geolocalización guardadas en cada remito.' },
      { titulo: 'Rastreo público', texto: 'Link para el destinatario, sin instalar nada.' },
      { titulo: 'Reportes de flota', texto: 'Kilómetros, entregas por chofer y demoras por zona.' },
    ],
    resultados: [
      { valor: '-19%', label: 'Kilómetros recorridos' },
      { valor: '98%', label: 'Entregas con comprobante' },
      { valor: '12', label: 'Vehículos coordinados' },
    ],
    precioDesde: 'USD 3.400',
    plazo: '8 a 10 semanas',
    demoUrl: '#',
  },
  {
    slug: 'aula-viva',
    nombre: 'Aula Viva',
    tagline: 'Plataforma de cursos con cobro por suscripción',
    categoria: 'Web',
    anio: '2025',
    cliente: 'Escuela Ludo',
    destacado: false,
    mockup: 'cursos',
    colores: ['#fbbf24', '#f472b6'],
    resumen:
      'Campus virtual con video protegido, progreso por alumno, certificados automáticos y suscripción mensual con Stripe.',
    descripcion: [
      'Una escuela de oficios vendía sus cursos por Drive y cobraba por transferencia. Los videos se filtraban, los pagos había que perseguirlos y no había forma de saber quién estaba realmente cursando.',
      'Aula Viva es su campus propio: los videos se sirven protegidos, cada alumno ve su avance, y el acceso se activa y desactiva solo según el estado de la suscripción.',
      'Al terminar un curso el sistema emite el certificado en PDF con código de verificación público. La escuela pasó de perseguir pagos a mirar un panel donde ve altas, bajas e ingresos del mes.',
    ],
    problema:
      'Contenido en Drive, cobros manuales por transferencia y cero visibilidad del avance de los alumnos.',
    solucion:
      'Campus propio con video protegido, suscripción automática y certificados verificables.',
    stack: ['Astro', 'Prisma', 'PostgreSQL', 'Stripe', 'Mux', 'Resend'],
    features: [
      { titulo: 'Video protegido', texto: 'Reproducción con token: no se puede descargar ni compartir el link.' },
      { titulo: 'Progreso por alumno', texto: 'Retoma donde dejó y marca módulos completados automáticamente.' },
      { titulo: 'Suscripción automática', texto: 'Alta, baja y reintento de cobro gestionados por Stripe.' },
      { titulo: 'Certificados en PDF', texto: 'Se emiten solos al completar el curso, con código de verificación.' },
      { titulo: 'Evaluaciones', texto: 'Cuestionarios con corrección automática y nota mínima configurable.' },
      { titulo: 'Panel del docente', texto: 'Quién avanza, quién se atrasó y qué módulo abandona la gente.' },
    ],
    resultados: [
      { valor: '+120', label: 'Alumnos activos' },
      { valor: '92%', label: 'Cobros sin intervención' },
      { valor: '0', label: 'Filtraciones de contenido' },
    ],
    precioDesde: 'USD 3.100',
    plazo: '7 a 9 semanas',
    demoUrl: '#',
  },
  {
    slug: 'mesavip',
    nombre: 'MesaVIP',
    tagline: 'Carta digital y reservas para gastronomía',
    categoria: 'App',
    anio: '2024',
    cliente: 'Parrilla Don Beto',
    destacado: false,
    mockup: 'kanban',
    colores: ['#fb7185', '#fbbf24'],
    resumen:
      'Carta por QR que se actualiza al instante, reservas de mesa con confirmación automática y panel de salón para el encargado.',
    descripcion: [
      'El restaurante reimprimía la carta cada vez que cambiaba un precio y anotaba las reservas en un cuaderno junto al teléfono. Los fines de semana se superponían mesas.',
      'MesaVIP resuelve las dos cosas con una sola herramienta: la carta se edita desde el celular y el cambio se ve al instante en el QR de todas las mesas, sin reimprimir nada. Las reservas entran online, se confirman solas y se ven en un plano del salón.',
      'Sumamos fotos de los platos, marcadores de aptos celíaco y vegetariano, y un pequeño panel donde el encargado ve la ocupación del turno antes de que empiece el servicio.',
    ],
    problema:
      'Cartas impresas que quedaban desactualizadas y reservas en papel que se superponían.',
    solucion:
      'Carta digital editable en vivo por QR y sistema de reservas con plano de salón.',
    stack: ['Astro', 'TypeScript', 'Supabase', 'PWA', 'Cloudinary'],
    features: [
      { titulo: 'Carta por QR', texto: 'Un solo QR por mesa; los cambios de precio se ven al instante.' },
      { titulo: 'Fotos y etiquetas', texto: 'Imagen de cada plato y marcas de sin TACC, vegano o picante.' },
      { titulo: 'Reservas online', texto: 'Confirmación automática por mail y recordatorio el mismo día.' },
      { titulo: 'Plano del salón', texto: 'Ocupación por turno, con mesas juntables y notas por reserva.' },
      { titulo: 'Modo sin conexión', texto: 'La carta queda cacheada: se ve aunque el wifi del local falle.' },
      { titulo: 'Multi-idioma', texto: 'Español e inglés desde el mismo panel, para zonas turísticas.' },
    ],
    resultados: [
      { valor: '-100%', label: 'Costo de impresión' },
      { valor: '+28%', label: 'Reservas anticipadas' },
      { valor: '2 min', label: 'Para cambiar la carta' },
    ],
    precioDesde: 'USD 1.200',
    plazo: '2 a 4 semanas',
    demoUrl: '#',
  },
];

export const categorias = ['Todos', 'Sistema', 'E-commerce', 'Web', 'App'] as const;

export const proyectosDestacados = proyectos.filter((p) => p.destacado);
