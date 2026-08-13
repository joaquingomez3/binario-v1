# Guía de edición del contenido

Todo el texto del sitio está en **dos archivos**. No hace falta tocar nada más.

- `src/data/site.ts` → estudio, contacto, equipo, servicios, planes, testimonios,
  garantías, antes/después, proceso y preguntas frecuentes
- `src/data/proyectos.ts` → los sistemas que se muestran y se venden

Después de cada cambio, si tenés `npm run dev` corriendo, el navegador se actualiza solo.

---

## 1. Lo primero que tenés que cambiar

Abrí `src/data/site.ts` y reemplazá:

| Campo            | Qué poner                                                            |
| ---------------- | -------------------------------------------------------------------- |
| `nombre`         | El nombre del estudio (aparece en el logo y el footer)                |
| `titulo`         | Título para Google y la pestaña del navegador (60-70 caracteres)      |
| `descripcion`    | Descripción para Google (150-160 caracteres)                          |
| `email`          | Tu mail real                                                          |
| `telefono`       | Tu teléfono, como querés que se lea                                   |
| `whatsapp`       | Solo números, con código de país, **sin + ni espacios**: `54911…`     |
| `ubicacion`      | Dónde están / a quién atienden                                        |
| `formEndpoint`   | Tu endpoint de Formspree (ver punto 6)                                |
| `redes`          | Tus links de Instagram, LinkedIn y GitHub                             |
| `disponibilidad` | El cartelito verde de arriba ("Estamos tomando trabajos para…")       |
| `stats`          | Los 4 números que van debajo del inicio                               |
| `rubros`         | Los rubros con los que ya trabajaron                                  |

Después, en `equipo` cambiá los **dos** integrantes: `nombre`, `rol` (escrito como
lo entendería un cliente, no como un puesto técnico), `bio`, `iniciales` y `ocupa`.

> ⚠️ El estudio "Binario", los nombres "Joaquín Gómez" y "Martín Ríos", los
> clientes, los testimonios y todos los números son **contenido de ejemplo**.
> Reemplazalos por los reales antes de publicar. Los testimonios inventados son
> el único punto donde el sitio podría jugarte en contra: usá solo frases que un
> cliente te haya dicho de verdad.

Por último, en `astro.config.mjs` cambiá `site: 'https://tuestudio.dev'` por tu dominio.

---

## 2. Los sistemas que vendés

Están en `src/data/proyectos.ts`. Cada bloque `{ … }` genera automáticamente su
tarjeta en la página principal y su propia página en `/sistemas/{slug}/`.

Para agregar uno, copiá un bloque entero, pegalo debajo y cambiá los datos.
Para sacar uno, borrá su bloque completo: desaparece de todos lados solo.

| Campo          | Para qué sirve                                                                    |
| -------------- | --------------------------------------------------------------------------------- |
| `slug`         | La dirección de la página: `mi-sistema` → `/sistemas/mi-sistema/`. Sin espacios ni acentos. |
| `nombre`       | Cómo se llama, en criollo ("Tienda online Kioskly")                                |
| `tagline`      | Una línea que diga qué hace, sin tecnicismos                                       |
| `categoria`    | `'Vender online'`, `'Turnos y reservas'` u `'Ordenar el negocio'` (alimenta los filtros) |
| `paraQuien`    | "Ideal para locales que hoy venden por Instagram"                                  |
| `resumen`      | 2 o 3 líneas para la tarjeta                                                       |
| `incluye`      | Lo que se lleva el cliente. Las **3 primeras** se muestran en la tarjeta            |
| `problema`     | Cómo estaba el cliente antes, contado como lo contaría él                          |
| `solucion`     | Cómo quedó después                                                                 |
| `descripcion`  | Los párrafos de la página de detalle (uno por texto entre comillas)                 |
| `features`     | Qué hace, explicado sin vueltas: `titulo` + `texto`                                 |
| `resultados`   | Los 3 números grandes. `valor` corto (`3 veces`, `71%`) y `label` explicando        |
| `frase`        | Opcional: una frase textual del cliente y quién la dijo                             |
| `precioDesde`  | El precio de partida que se ve en la tarjeta y en la ficha                          |
| `plazo`        | Cuánto tarda                                                                        |
| `tecnico`      | Las tecnologías. **Solo aparecen dentro del desplegable del final**, chiquitas       |
| `mockup`       | El dibujo de la portada: `dashboard`, `kanban`, `tienda`, `mapa`, `agenda` o `cursos` |
| `colores`      | Los dos colores del degradado de la portada, en hexadecimal                          |
| `demoUrl`      | Link a la demo. Si lo dejás en `'#'`, el botón no aparece                            |

**Una regla al escribir:** si una frase la entendería tu tía que no sabe de
computación, está bien escrita. Si tiene siglas o nombres de tecnologías, va en
`tecnico`, no en el texto.

---

## 3. Los planes y precios

En `src/data/site.ts`, la lista `planes`. Cada uno tiene `nombre`, `para` (para
qué sirve, en una línea), `desde`, `plazo`, `incluye` (la lista de tildes),
`destacado` (`true` en el que quieras resaltar con borde naranja) y `nota` (el
cartelito "El que más nos piden").

Si preferís no mostrar precios, borrá `<Planes />` de `src/pages/index.astro` y
el link "Precios" del menú en `src/components/Nav.astro`.

---

## 4. Testimonios, garantías y antes/después

Los tres están en `src/data/site.ts`:

- `testimonios`: `texto` (la frase del cliente), `nombre`, `negocio` e `iniciales`
  (las 2 letras del circulito). Poné solo frases reales.
- `garantias`: `titulo`, `texto` e `icono` (`candado`, `pincel`, `escudo` o `llave`).
- `antesDespues`: dos listas, `antes` y `despues`. Conviene que tengan la misma
  cantidad de puntos y que cada punto de una responda al de la otra.

---

## 5. Usar capturas reales en vez de los dibujos

Las portadas son dibujos hechos con código: cargan al instante y no dependen de
ninguna imagen. Cuando tengas capturas reales de los sistemas:

1. Guardá las imágenes en `public/sistemas/` (por ejemplo `kioskly.webp`).
   Tamaño recomendado: **1600 × 1000 px**, en `.webp` o `.jpg`.
2. En `src/components/SistemaCard.astro`, reemplazá la línea del `<Mockup … />` por:

   ```astro
   <img src={`/sistemas/${p.slug}.webp`} alt={`Pantalla de ${p.nombre}`} width="1600" height="1000" loading="lazy" />
   ```

3. Hacé lo mismo en `src/pages/sistemas/[slug].astro`.

---

## 6. Hacer que el formulario llegue a tu mail

El formulario está listo; solo falta conectarlo. La forma más simple y gratuita:

1. Entrá a [formspree.io](https://formspree.io) y creá una cuenta.
2. Creá un formulario nuevo y copiá el endpoint que te dan
   (algo como `https://formspree.io/f/xwkgabcd`).
3. Pegalo en `formEndpoint`, dentro de `src/data/site.ts`.

Listo: cada consulta te llega por mail con todos los campos. El envío se hace sin
recargar la página y la persona ve el mensaje de confirmación.

Mientras no lo configures, el formulario avisa que todavía no está conectado en
vez de fallar en silencio. El campo oculto `_gotcha` filtra spam automáticamente.

**Un detalle importante:** los botones "Lo quiero" y "Pedir presupuesto" llevan al
formulario con el sistema o el plan ya elegido y el mensaje escrito. Eso funciona
solo; no toques los links `?sistema=…` ni `?plan=…`.

---

## 7. Cambiar los colores o las tipografías

Todo el sistema visual está en las primeras 50 líneas de `src/styles/global.css`:

```css
--accent: #c8461f;   /* terracota: botones y precios */
--deep: #163a4f;     /* azul profundo: la franja oscura */
--bg: #fdfaf6;       /* crema del fondo */
--bg-warm: #f7efe5;  /* crema de las franjas */
--text: #1e1a17;     /* texto principal */
```

Cambiá esos valores y se actualiza el sitio entero. Si cambiás el naranja por un
color más claro, revisá que el texto blanco de los botones siga leyéndose bien.

Las tipografías se cargan en `src/layouts/Layout.astro`: **Fraunces** para los
títulos (le da el aire cálido y editorial) e **Inter** para los textos.

---

## 8. Cambiar el orden de las secciones

En `src/pages/index.astro` están todas, en orden. Para moverlas, movés la línea;
para sacar una, la borrás.

```astro
<Hero />          <!-- título principal + números -->
<Rubros />        <!-- "Ya trabajamos con…" -->
<Sistemas />      <!-- los sistemas a la venta -->
<AntesDespues />  <!-- cómo se trabaja antes y después -->
<Testimonios />   <!-- lo que dicen los clientes -->
<Servicios />     <!-- las 4 cosas que hacen -->
<Planes />        <!-- precios -->
<Garantias />     <!-- la franja oscura del compromiso -->
<Proceso />       <!-- los 4 pasos -->
<Nosotros />      <!-- los dos -->
<Faq />           <!-- preguntas frecuentes -->
<Contacto />      <!-- el formulario -->
```

Si sacás una sección, acordate de sacar también su link del menú
(`src/components/Nav.astro`) y del footer (`src/components/Footer.astro`).

---

## 9. Publicar el sitio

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

Antes de publicar, revisá que hayas cambiado: el dominio en `astro.config.mjs`, el
dominio en `public/robots.txt` y el endpoint del formulario.

---

## 10. Cosas que ya vienen resueltas

- Responsive real: probado en 390 px (celular), 768 px (tablet) y 1440 px.
- Contraste de colores verificado según las pautas WCAG AA.
- Accesibilidad: se navega con el teclado, todos los campos tienen etiqueta y las
  imágenes tienen descripción.
- Respeta "reducir movimiento" del sistema operativo: si la persona lo tiene
  activado, se apagan las animaciones.
- SEO: títulos y descripciones por página, canonical, vista previa al compartir en
  redes y datos estructurados de negocio.
- Página 404 propia.
- Sin librerías de terceros en el navegador: carga muy rápido y no se rompe con el
  tiempo.
