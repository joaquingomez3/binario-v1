# Guía de edición del contenido

Todo el texto del sitio está en **dos archivos**. No hace falta tocar nada más.

- `src/data/site.ts` → estudio, contacto, equipo, servicios, proceso y preguntas frecuentes
- `src/data/proyectos.ts` → los proyectos

Después de cada cambio, si tenés `npm run dev` corriendo, el navegador se actualiza solo.

---

## 1. Lo primero que tenés que cambiar

Abrí `src/data/site.ts` y reemplazá:

| Campo               | Qué poner                                                        |
| ------------------- | ---------------------------------------------------------------- |
| `nombre`            | El nombre corto del estudio (aparece en el logo y el footer)      |
| `nombreCompleto`    | Nombre completo, para el título de la pestaña y Google            |
| `titulo`            | Título SEO de la home (60-70 caracteres)                          |
| `descripcion`       | Descripción SEO (150-160 caracteres)                              |
| `email`             | Tu mail real                                                      |
| `telefono`          | Tu teléfono, como querés que se lea                               |
| `whatsapp`          | Solo números, con código de país, **sin + ni espacios**: `54911…` |
| `ubicacion`         | Dónde están / cómo trabajan                                       |
| `formEndpoint`      | Tu endpoint de Formspree (ver punto 4)                            |
| `redes`             | Tus links de GitHub, LinkedIn e Instagram                         |
| `disponibilidad`    | El cartelito verde de arriba ("Tomando proyectos para…")          |
| `stats`             | Los 4 números grandes del inicio                                  |

Después, en `equipo` cambiá los **dos** miembros: `nombre`, `rol`, `bio`, `foco`
(las tecnologías), `iniciales` (las 2 letras del avatar) y `links`.

> Los nombres "Joaquín Gómez" y "Martín Ríos", el estudio "Binario" y todos los
> clientes y números que aparecen son **contenido de ejemplo**. Reemplazalos por
> los reales antes de publicar.

Y en `astro.config.mjs`, cambiá `site: 'https://tuestudio.dev'` por tu dominio.

---

## 2. Cambiar, agregar o borrar un proyecto

Abrí `src/data/proyectos.ts`. Cada proyecto es un bloque entre llaves `{ … }`.
Para agregar uno nuevo, copiá un bloque entero, pegalo debajo y cambiá los datos.

| Campo          | Para qué sirve                                                                     |
| -------------- | ---------------------------------------------------------------------------------- |
| `slug`         | La dirección de la página: `mi-proyecto` → `/proyectos/mi-proyecto/`. Sin espacios ni acentos. |
| `nombre`       | El título del proyecto                                                              |
| `tagline`      | Una línea que resume el valor (se ve en celeste)                                     |
| `categoria`    | `'Sistema'`, `'E-commerce'`, `'Web'` o `'App'` — alimenta los filtros                |
| `anio`         | Año de entrega                                                                       |
| `cliente`      | Nombre del cliente                                                                   |
| `destacado`    | `true` o `false` (reservado para futuros destacados)                                 |
| `mockup`       | Qué dibujo de interfaz usa la portada: `dashboard`, `kanban`, `tienda`, `mapa`, `agenda` o `cursos` |
| `colores`      | Los dos colores del degradado de la portada, en hexadecimal                          |
| `resumen`      | 1-2 oraciones para la tarjeta de la home                                             |
| `descripcion`  | Los párrafos de la página de detalle (uno por cada texto entre comillas)              |
| `problema`     | Qué le pasaba al cliente                                                             |
| `solucion`     | Qué construyeron ustedes                                                             |
| `stack`        | Tecnologías. En la tarjeta se muestran las primeras 4                                |
| `features`     | Las funcionalidades: `titulo` + `texto`. Podés poner las que quieras                 |
| `resultados`   | Los 3 números grandes. `valor` corto (`+34%`, `6 h`) y `label` explicando            |
| `precioDesde`  | El precio de partida que se muestra en la tarjeta y en la ficha                       |
| `plazo`        | Tiempo estimado de entrega                                                            |
| `demoUrl`      | Link a la demo. Si lo dejás en `'#'`, el botón "Ver demo" no aparece                  |

Para **borrar** un proyecto, borrá su bloque completo (desde `{` hasta `},`).
La página, la tarjeta y el link del footer desaparecen solos.

---

## 3. Usar capturas reales en vez de los dibujos

Las portadas son dibujos SVG generados por código: cargan al instante y no
dependen de ninguna imagen. Cuando tengas capturas reales:

1. Guardá las imágenes en `public/proyectos/` (por ejemplo `nimbus.webp`).
   Tamaño recomendado: **1600 × 1000 px**, formato `.webp` o `.jpg`.
2. En `src/components/ProjectCard.astro`, reemplazá la línea del `<Mockup … />` por:

   ```astro
   <img src={`/proyectos/${p.slug}.webp`} alt={`Pantalla de ${p.nombre}`} width="1600" height="1000" loading="lazy" />
   ```

3. Hacé lo mismo en `src/pages/proyectos/[slug].astro`.

---

## 4. Hacer que el formulario llegue a tu mail

El formulario está listo; solo falta conectarlo. La forma más simple y gratuita:

1. Entrá a [formspree.io](https://formspree.io) y creá una cuenta.
2. Creá un formulario nuevo y copiá el endpoint que te dan
   (algo como `https://formspree.io/f/xwkgabcd`).
3. Pegalo en `formEndpoint`, dentro de `src/data/site.ts`.

Listo: cada consulta te llega por mail con todos los campos. El envío se hace sin
recargar la página y el visitante ve el mensaje de confirmación.

Mientras no lo configures, el formulario avisa que todavía no está conectado en
vez de romperse. El campo oculto `_gotcha` filtra spam automáticamente.

Alternativas equivalentes: Web3Forms, Getform o Basin. Todas usan el mismo
sistema: pegás la URL en `formEndpoint` y funciona.

---

## 5. Cambiar los colores o las tipografías

Todo el sistema visual vive en las primeras 40 líneas de `src/styles/global.css`:

```css
--accent: #7c5cff;    /* violeta: botones, degradados, detalles */
--accent-2: #22d3ee;  /* celeste: acentos y links */
--bg: #06060a;        /* fondo general */
--text: #f2f2f7;      /* texto principal */
```

Cambiá esos valores y se actualiza el sitio entero. Las tipografías se cargan
desde Google Fonts en `src/layouts/Layout.astro` (Space Grotesk para títulos,
Inter para textos y JetBrains Mono para las etiquetas).

---

## 6. Cambiar las secciones de la home

En `src/pages/index.astro` están las secciones en orden. Para reordenarlas,
movés la línea; para sacar una, la borrás (o la comentás con `{/* … */}`).

```astro
<Hero />
<Marquee />
<Proyectos />
<Servicios />
<Nosotros />
<Proceso />
<Faq />
<Contacto />
```

- Los servicios, el proceso y las preguntas frecuentes se editan en `src/data/site.ts`.
- Las tecnologías del cartel que se desplaza están en `src/components/Marquee.astro`.

---

## 7. Publicar el sitio

```bash
npm run build     # genera la carpeta dist/
```

Después subí **el contenido de `dist/`** a donde prefieras:

- **Netlify (lo más rápido):** arrastrá la carpeta `dist` a
  [app.netlify.com/drop](https://app.netlify.com/drop). Sale online en segundos y
  después le conectás tu dominio.
- **Vercel:** ejecutá `npx vercel` desde la raíz del proyecto.
- **Cloudflare Pages / GitHub Pages:** conectá el repositorio; comando de build
  `npm run build`, carpeta de salida `dist`.

Antes de publicar, revisá que hayas cambiado: el dominio en `astro.config.mjs`,
el dominio en `public/robots.txt` y el endpoint del formulario.

---

## 8. Detalles que ya vienen resueltos

- Responsive real: probado en 390 px (celular), 768 px (tablet) y 1440 px.
- Accesibilidad: navegación por teclado con foco visible, link "saltar al
  contenido", etiquetas en todos los campos y textos alternativos.
- Respeta "reducir movimiento" del sistema operativo: si el visitante lo tiene
  activado, se apagan las animaciones.
- SEO: títulos y descripciones por página, canonical, Open Graph para redes y
  datos estructurados de negocio.
- Página 404 propia.
- Sin dependencias de terceros en el navegador: no hay librerías de animación ni
  de estilos, así que el sitio carga muy rápido y no se rompe con el tiempo.
