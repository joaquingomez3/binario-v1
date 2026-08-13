/* ==========================================================================
   SISTEMAS
   👉 Cada objeto de esta lista genera automáticamente:
        · una tarjeta en la página principal
        · su propia página en /sistemas/{slug}/
   Para agregar uno, copiá un bloque entero y cambiá los datos.
   ========================================================================== */

export type Proyecto = {
  slug: string;
  nombre: string;
  /** Una línea en castellano simple: qué hace */
  tagline: string;
  categoria: 'Vender online' | 'Turnos y reservas' | 'Ordenar el negocio';
  /** Para quién es, con nombre y apellido del rubro */
  paraQuien: string;
  anio: string;
  cliente: string;
  destacado: boolean;
  /** Dibujo de la portada: dashboard | kanban | tienda | mapa | agenda | cursos */
  mockup: 'dashboard' | 'kanban' | 'tienda' | 'mapa' | 'agenda' | 'cursos';
  /** Los dos colores del degradado de la portada */
  colores: [string, string];
  /** 2 o 3 líneas para la tarjeta */
  resumen: string;
  /** Lo que se lleva el cliente, en lenguaje de todos los días */
  incluye: string[];
  /** El problema que tenía el cliente, contado como lo contaría él */
  problema: string;
  /** Cómo quedó después */
  solucion: string;
  /** Párrafos de la página de detalle */
  descripcion: string[];
  /** Funcionalidades explicadas sin tecnicismos */
  features: { titulo: string; texto: string }[];
  resultados: { valor: string; label: string }[];
  /** Frase del cliente sobre este sistema (opcional) */
  frase?: { texto: string; autor: string };
  precioDesde: string;
  plazo: string;
  /** Detalles técnicos: van al final, chiquitos, para quien los quiera ver */
  tecnico: string[];
  demoUrl?: string;
};

export const proyectos: Proyecto[] = [
  {
    slug: 'kioskly',
    nombre: 'Tienda online Kioskly',
    tagline: 'Vendé por internet y cobrá con Mercado Pago',
    categoria: 'Vender online',
    paraQuien: 'Ideal para locales que hoy venden por Instagram o WhatsApp',
    anio: '2026',
    cliente: 'Almacén Roble',
    destacado: true,
    mockup: 'tienda',
    colores: ['#f0a35e', '#c8461f'],
    resumen:
      'Tu propia tienda, con tus productos y tus precios. El cliente elige, paga con tarjeta y a vos te llega el pedido al celular. El stock se descuenta solo.',
    incluye: [
      'Tu tienda con tu logo y tus colores',
      'Cobro con Mercado Pago, en cuotas',
      'Aviso de cada pedido por WhatsApp',
      'Control de stock automático',
      'Panel para cargar productos vos mismo',
      'Cupones de descuento',
    ],
    problema:
      'Vendía por Instagram y anotaba los pedidos en un cuaderno. Cada venta le llevaba veinte mensajes y a veces vendía cosas que ya no tenía.',
    solucion:
      'Ahora el cliente entra, elige, paga y listo. El pedido le llega al celular con todo el detalle y el stock se ajusta solo.',
    descripcion: [
      'Antes, cada venta era una conversación larga: "¿tenés esto?", "¿cuánto sale?", "¿cómo te pago?". Después había que anotar el pedido, acordarse de descontar el producto y perseguir la transferencia. Muchas ventas se caían en el camino, simplemente porque nadie contestaba a las once de la noche.',
      'Le armamos su propia tienda. El cliente entra desde el celular, ve los productos con foto y precio, arma el carrito y paga con tarjeta en cuotas o con dinero en cuenta. Cuando el pago se acredita, al dueño le llega un WhatsApp con el pedido listo para preparar y el sistema descuenta el producto del stock automáticamente.',
      'La tienda es de él: puede cambiar precios, subir productos nuevos y sacar los que se agotaron desde el celular, en menos de un minuto. No depende de nosotros para nada del día a día.',
    ],
    features: [
      { titulo: 'Comprar es rápido', texto: 'El cliente no tiene que crearse una cuenta ni completar diez campos. Elige, paga y termina en tres pasos.' },
      { titulo: 'El stock se cuida solo', texto: 'Cuando alguien compra, el producto se descuenta al instante. Y te avisa cuando queda poco de algo.' },
      { titulo: 'Te enterás al toque', texto: 'Cada pedido te llega por WhatsApp con qué compraron, cuánto pagaron y a dónde hay que enviarlo.' },
      { titulo: 'Descuentos cuando quieras', texto: 'Armás un cupón para una fecha especial, le ponés vencimiento y lo publicás sin llamar a nadie.' },
      { titulo: 'Cargar productos es fácil', texto: 'Foto, nombre, precio y publicar. Si sabés usar WhatsApp, sabés usar esto.' },
      { titulo: 'Aparecés en Google', texto: 'Tus productos salen en las búsquedas con su precio, así te encuentra gente que no te conocía.' },
    ],
    resultados: [
      { valor: '3 veces', label: 'más ventas por mes' },
      { valor: '10 días', label: 'desde que empezamos hasta el primer cobro' },
      { valor: '0', label: 'ventas perdidas por falta de stock' },
    ],
    frase: {
      texto:
        'Lo que más me cambió la vida es que ahora vendo mientras duermo. Me levanto y tengo tres pedidos pagados esperando.',
      autor: 'Carla, Almacén Roble',
    },
    precioDesde: 'USD 1.600',
    plazo: '3 a 5 semanas',
    tecnico: ['Astro', 'TypeScript', 'API de Mercado Pago', 'Prisma', 'SQLite', 'Cloudflare'],
    demoUrl: '#',
  },
  {
    slug: 'turnera-pro',
    nombre: 'Turnos Turnera Pro',
    tagline: 'Tus clientes sacan turno solos, a cualquier hora',
    categoria: 'Turnos y reservas',
    paraQuien: 'Ideal para consultorios, peluquerías, estudios y centros de salud',
    anio: '2025',
    cliente: 'Centro Médico Sur',
    destacado: true,
    mockup: 'agenda',
    colores: ['#6ea3bd', '#163a4f'],
    resumen:
      'Dejá de atender el teléfono para dar turnos. Tus clientes reservan desde el celular, el sistema les manda el recordatorio y tu agenda deja de tener huecos.',
    incluye: [
      'Página donde reservan en 4 toques',
      'Recordatorio automático por WhatsApp',
      'Agenda propia para cada profesional',
      'Lista de espera si alguien cancela',
      'Se sincroniza con Google Calendar',
      'Pantalla simple para la recepción',
    ],
    problema:
      'Nueve profesionales, un teléfono que sonaba todo el día y una agenda de papel. Dos de cada diez pacientes no se presentaban y esa hora se perdía.',
    solucion:
      'El paciente reserva solo, recibe un recordatorio el día antes y, si cancela, el lugar se le ofrece automáticamente al que estaba esperando.',
    descripcion: [
      'La recepción se pasaba el día entero atendiendo llamadas para dar y cambiar turnos. Como la agenda estaba en papel, cada cambio era un tachón, y nadie tenía forma de saber si el paciente iba a venir. Uno de cada cinco no aparecía, y esa hora ya no se recuperaba.',
      'Con Turnera Pro el paciente entra desde el celular, ve solo los horarios que están realmente libres del profesional que quiere y reserva en cuatro toques, sin crear ninguna cuenta. Recibe la confirmación por mail y, un día antes, un WhatsApp que le recuerda el turno y le deja cancelar con un solo clic si no va a poder ir.',
      'Cuando alguien cancela, el sistema le ofrece ese lugar a la primera persona de la lista de espera sin que nadie tenga que llamar. La recepción pasó de atender el teléfono a ocuparse de la gente que está en el mostrador.',
    ],
    features: [
      { titulo: 'Reservan sin llamar', texto: 'A las once de la noche, un domingo o desde el trabajo. La página está disponible siempre.' },
      { titulo: 'El recordatorio lo manda el sistema', texto: 'Un WhatsApp el día anterior. Con eso solo, las ausencias bajan muchísimo.' },
      { titulo: 'Nunca se superponen dos turnos', texto: 'Cada profesional define sus horarios y sus días libres, y el sistema no deja reservar fuera de eso.' },
      { titulo: 'La lista de espera funciona sola', texto: 'Si se libera un lugar, se le ofrece al primero de la fila automáticamente.' },
      { titulo: 'Lo ves en tu propio calendario', texto: 'Los turnos aparecen en el Google Calendar de cada profesional, como cualquier otro evento.' },
      { titulo: 'La recepción lo maneja fácil', texto: 'Ver el día, la semana o buscar a un paciente por nombre lleva dos segundos.' },
    ],
    resultados: [
      { valor: '71%', label: 'menos pacientes que faltan' },
      { valor: '24 h', label: 'por día disponible para reservar' },
      { valor: '9', label: 'agendas ordenadas en un mismo lugar' },
    ],
    frase: {
      texto:
        'Mis pacientes reservan de noche, cuando yo estoy durmiendo. Y a la mañana ya tengo el día armado.',
      autor: 'Dr. Vera, Centro Médico Sur',
    },
    precioDesde: 'USD 2.200',
    plazo: '4 a 6 semanas',
    tecnico: ['Astro', 'Node.js', 'Prisma', 'PostgreSQL', 'Twilio', 'API de Google Calendar'],
    demoUrl: '#',
  },
  {
    slug: 'nimbus-crm',
    nombre: 'Ventas Nimbus',
    tagline: 'Todos tus clientes y presupuestos en un solo lugar',
    categoria: 'Ordenar el negocio',
    paraQuien: 'Ideal para negocios con dos o más vendedores',
    anio: '2026',
    cliente: 'Distribuidora Andes',
    destacado: true,
    mockup: 'dashboard',
    colores: ['#8fb8a0', '#1f7a5c'],
    resumen:
      'Sabé en qué anda cada cliente sin preguntarle a nadie. Quién llamó, qué le prometiste, cuánto falta para cerrar y cuánto vas a facturar este mes.',
    incluye: [
      'Ficha de cada cliente con todo su historial',
      'Tablero de oportunidades para arrastrar',
      'Avisos cuando un cliente se enfría',
      'Reportes de ventas listos para descargar',
      'Cada vendedor ve solo lo suyo',
      'Pasamos tus planillas de Excel',
    ],
    problema:
      'Siete vendedores compartían una planilla que nadie actualizaba. Se pisaban clientes entre ellos y nadie sabía cuánto iba a entrar a fin de mes.',
    solucion:
      'Ahora cada cliente tiene su ficha con todo lo que se habló, y el número del mes se actualiza solo a medida que el equipo trabaja.',
    descripcion: [
      'Cuando el equipo de ventas creció, la planilla compartida dejó de alcanzar. Dos vendedores llamaban al mismo cliente, alguien prometía un descuento que nadie más sabía y armar el reporte de los lunes se llevaba media mañana. Sobre todo, el dueño no tenía manera de saber cuánto trabajo real había por cerrar.',
      'Le hicimos un sistema con las etapas de venta que ellos usan de verdad. Cada oportunidad se arrastra de una columna a la otra y el pronóstico del mes se recalcula solo. Si un cliente lleva demasiados días sin que nadie lo contacte, el sistema avisa antes de que se enfríe.',
      'Se usa igual desde la computadora de la oficina y desde el celular en la calle. Hoy es lo primero que abre el equipo cuando empieza el día.',
    ],
    features: [
      { titulo: 'Un tablero que se entiende de un vistazo', texto: 'Arrastrás al cliente de "presupuestado" a "cerrado" y el número del mes se actualiza solo.' },
      { titulo: 'Todo lo del cliente, junto', texto: 'Llamadas, mails, presupuestos y notas en una sola pantalla. Cualquiera del equipo se pone al día en un minuto.' },
      { titulo: 'Te avisa antes de perderlo', texto: 'Si pasaron muchos días sin contacto, te llega el aviso por mail y por WhatsApp.' },
      { titulo: 'Reportes sin sentarse a sumar', texto: 'Cuánto vendió cada uno, qué producto salió más y cómo viene el mes. Se descarga en Excel o PDF.' },
      { titulo: 'Cada uno ve lo que le toca', texto: 'El vendedor ve sus clientes; vos ves todo, y queda registrado quién cambió qué.' },
      { titulo: 'Tus datos viejos no se pierden', texto: 'Pasamos años de planillas al sistema antes de arrancar, sin que se pierda un contacto.' },
    ],
    resultados: [
      { valor: '34%', label: 'más ventas cerradas' },
      { valor: '6 horas', label: 'de trabajo administrativo ahorradas por semana' },
      { valor: '0', label: 'clientes contactados dos veces por error' },
    ],
    precioDesde: 'USD 2.900',
    plazo: '6 a 8 semanas',
    tecnico: ['Astro', 'Node.js', 'PostgreSQL', 'Prisma', 'Chart.js', 'Docker'],
    demoUrl: '#',
  },
  {
    slug: 'mesavip',
    nombre: 'Carta y reservas MesaVIP',
    tagline: 'Carta con código QR que cambiás en dos minutos',
    categoria: 'Turnos y reservas',
    paraQuien: 'Ideal para restaurantes, bares y cafeterías',
    anio: '2024',
    cliente: 'Parrilla Don Beto',
    destacado: false,
    mockup: 'kanban',
    colores: ['#e8a33d', '#c8461f'],
    resumen:
      'Cambiás un precio desde el celular y la carta de todas las mesas se actualiza al instante. Además, tus clientes reservan mesa por internet.',
    incluye: [
      'Carta digital con código QR',
      'Cambiás precios desde el celular',
      'Fotos de los platos',
      'Reservas de mesa por internet',
      'Plano del salón para el encargado',
      'Carta en español e inglés',
    ],
    problema:
      'Cada cambio de precio significaba reimprimir todas las cartas, y las reservas se anotaban en un cuaderno al lado del teléfono.',
    solucion:
      'La carta se edita desde el celular y se actualiza en todas las mesas al instante. Las reservas entran solas y se ven en un plano del salón.',
    descripcion: [
      'El restaurante reimprimía la carta cada vez que cambiaba un precio, que en el último tiempo era todo el tiempo. Y las reservas se anotaban en un cuaderno: los fines de semana, más de una vez, dos familias llegaban para la misma mesa.',
      'Con MesaVIP hay un código QR en cada mesa. El cliente lo escanea y ve la carta con fotos de los platos y las marcas de apto celíaco, vegetariano o picante. Cuando el dueño cambia un precio desde el celular, la carta cambia en todas las mesas al mismo tiempo, sin imprimir nada.',
      'Las reservas ahora entran por internet, se confirman solas por mail y se ven en un plano del salón, así el encargado sabe cómo viene el turno antes de que arranque el servicio.',
    ],
    features: [
      { titulo: 'Un QR por mesa y listo', texto: 'No hay que reimprimir nunca más. El cambio de precio se ve al instante en todas las mesas.' },
      { titulo: 'Los platos con foto', texto: 'La gente pide más cuando ve el plato. Y las marcas de sin TACC o vegano evitan preguntas.' },
      { titulo: 'Reservan sin llamar', texto: 'Eligen día, horario y cantidad de personas. Reciben la confirmación por mail y el recordatorio el mismo día.' },
      { titulo: 'El salón, de un vistazo', texto: 'Un plano con las mesas ocupadas del turno, mesas que se pueden juntar y notas por reserva.' },
      { titulo: 'Anda aunque falle el wifi', texto: 'La carta queda guardada en el celular del cliente, así que se ve igual si la conexión del local se cae.' },
      { titulo: 'También en inglés', texto: 'Si tenés turistas, la misma carta se muestra en el idioma del visitante.' },
    ],
    resultados: [
      { valor: '$0', label: 'gastados en imprimir cartas' },
      { valor: '28%', label: 'más reservas anticipadas' },
      { valor: '2 minutos', label: 'para cambiar toda la carta' },
    ],
    precioDesde: 'USD 1.200',
    plazo: '2 a 4 semanas',
    tecnico: ['Astro', 'TypeScript', 'Supabase', 'PWA', 'Cloudinary'],
    demoUrl: '#',
  },
  {
    slug: 'aula-viva',
    nombre: 'Cursos Aula Viva',
    tagline: 'Vendé tus cursos online con cobro automático',
    categoria: 'Vender online',
    paraQuien: 'Ideal para escuelas, academias y profesionales que enseñan',
    anio: '2025',
    cliente: 'Escuela Ludo',
    destacado: false,
    mockup: 'cursos',
    colores: ['#b98ec4', '#6b4d8f'],
    resumen:
      'Tus videos protegidos, tus alumnos organizados y la cuota que se cobra sola todos los meses. Los certificados se emiten automáticamente.',
    incluye: [
      'Campus con tus cursos y tus videos',
      'Videos que no se pueden descargar',
      'Cobro automático de la cuota mensual',
      'Cada alumno ve por dónde va',
      'Certificados en PDF automáticos',
      'Panel para ver quién avanza y quién no',
    ],
    problema:
      'Los cursos estaban en Google Drive y se cobraban por transferencia. Los videos se filtraban y había que perseguir los pagos uno por uno.',
    solucion:
      'Ahora los videos están protegidos, la cuota se cobra sola y el acceso se activa o se corta según el pago, sin que nadie tenga que revisar nada.',
    descripcion: [
      'La escuela vendía sus cursos por Drive y cobraba por transferencia. Los links terminaban circulando por WhatsApp entre gente que no había pagado, y cada mes había que revisar uno por uno quién estaba al día. Tampoco había forma de saber si los alumnos estaban mirando las clases o las habían abandonado.',
      'Aula Viva es su propio campus. Los videos se reproducen protegidos: no se pueden descargar ni compartir el link. Cada alumno entra con su usuario, retoma donde había dejado y ve claramente qué le falta.',
      'La cuota mensual se cobra sola. Si un pago falla, el sistema reintenta y, si aun así no entra, suspende el acceso sin que nadie tenga que estar mirando. Cuando el alumno termina el curso, el certificado se emite solo, con un código para que cualquiera pueda verificar que es real.',
    ],
    features: [
      { titulo: 'Los videos no se filtran', texto: 'Cada alumno tiene su propio acceso. No hay link que se pueda pasar a un grupo de WhatsApp.' },
      { titulo: 'La cuota se cobra sola', texto: 'Alta, baja y reintento de cobro, todo automático. Vos solo mirás cuánto entró.' },
      { titulo: 'El alumno sabe por dónde va', texto: 'Retoma donde dejó y ve el porcentaje que lleva completado del curso.' },
      { titulo: 'Certificados automáticos', texto: 'Al terminar, el alumno descarga su certificado en PDF con un código verificable.' },
      { titulo: 'Evaluaciones que se corrigen solas', texto: 'Cuestionarios con nota mínima configurable, corregidos al instante.' },
      { titulo: 'Ves quién se está por ir', texto: 'El panel muestra quién avanza, quién se atrasó y en qué clase abandona la mayoría.' },
    ],
    resultados: [
      { valor: '120', label: 'alumnos pagando todos los meses' },
      { valor: '92%', label: 'de los cobros entran sin intervenir' },
      { valor: '0', label: 'videos filtrados desde que arrancó' },
    ],
    precioDesde: 'USD 3.100',
    plazo: '7 a 9 semanas',
    tecnico: ['Astro', 'Prisma', 'PostgreSQL', 'Stripe', 'Mux', 'Resend'],
    demoUrl: '#',
  },
  {
    slug: 'rutaflex',
    nombre: 'Entregas RutaFlex',
    tagline: 'Sabé dónde está cada pedido, sin preguntar por WhatsApp',
    categoria: 'Ordenar el negocio',
    paraQuien: 'Ideal para distribuidoras y negocios con reparto propio',
    anio: '2025',
    cliente: 'Logística Peña',
    destacado: false,
    mockup: 'mapa',
    colores: ['#7fa9c9', '#2c5f88'],
    resumen:
      'Un mapa con todas tus entregas del día. El repartidor lleva la hoja de ruta en el celular y deja foto y firma de cada entrega.',
    incluye: [
      'Mapa con todas las entregas del día',
      'Recorrido armado para gastar menos nafta',
      'App para el repartidor, anda sin señal',
      'Foto y firma de cada entrega',
      'Link de seguimiento para tu cliente',
      'Reportes por repartidor y por zona',
    ],
    problema:
      'Doce camionetas coordinadas por un grupo de WhatsApp. Nadie sabía dónde estaba un pedido hasta que el chofer contestaba.',
    solucion:
      'Ahora se ve todo en un mapa, el recorrido se arma solo y cada entrega queda con foto y firma como comprobante.',
    descripcion: [
      'Todo se coordinaba por un grupo de WhatsApp: los pedidos, los cambios de último momento y los "¿ya entregaste?". Cuando un cliente llamaba preguntando por su pedido, había que escribirle al chofer y esperar. Y si algo se discutía después, no había ningún comprobante de que la entrega se había hecho.',
      'RutaFlex ordena el día completo. Se cargan las entregas y el sistema arma el recorrido más corto; cada repartidor lo ve en su celular, en orden. Al entregar, saca una foto y toma la firma de quien recibe, y las dos cosas quedan guardadas con la hora y el lugar exactos.',
      'El cliente final recibe un link donde ve el punto en el mapa y una hora estimada. Los llamados preguntando por el pedido prácticamente desaparecieron.',
    ],
    features: [
      { titulo: 'Todo en un mapa', texto: 'Dónde está cada camioneta y cómo viene cada entrega del día, en vivo.' },
      { titulo: 'Menos kilómetros', texto: 'El sistema ordena las paradas para que el recorrido sea el más corto posible.' },
      { titulo: 'Funciona sin señal', texto: 'El repartidor sigue trabajando en zonas sin cobertura y todo se sincroniza cuando vuelve la conexión.' },
      { titulo: 'Comprobante de cada entrega', texto: 'Foto, firma, hora y ubicación quedan guardadas. Se acabaron las discusiones.' },
      { titulo: 'Tu cliente se fija solo', texto: 'Le llega un link donde sigue su pedido, sin instalar ninguna aplicación.' },
      { titulo: 'Números por repartidor', texto: 'Cuántas entregas hizo cada uno, cuántos kilómetros y dónde se demora la ruta.' },
    ],
    resultados: [
      { valor: '19%', label: 'menos kilómetros por día' },
      { valor: '98%', label: 'de las entregas con comprobante' },
      { valor: '12', label: 'vehículos coordinados sin WhatsApp' },
    ],
    frase: {
      texto:
        'Dejé de ser el que contesta "ya sale". Ahora el cliente mira el link y listo.',
      autor: 'Luis, Logística Peña',
    },
    precioDesde: 'USD 3.400',
    plazo: '8 a 10 semanas',
    tecnico: ['React', 'Node.js', 'PostgreSQL + PostGIS', 'Leaflet', 'PWA', 'Docker'],
    demoUrl: '#',
  },
];

export const categorias = [
  'Todos',
  'Vender online',
  'Turnos y reservas',
  'Ordenar el negocio',
] as const;

export const proyectosDestacados = proyectos.filter((p) => p.destacado);
