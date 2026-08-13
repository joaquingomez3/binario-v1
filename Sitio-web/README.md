# Binario — sitio para conseguir clientes

Sitio de un estudio de dos programadores, pensado para que un **dueño de negocio
sin conocimientos técnicos** entienda qué se le ofrece, cuánto sale y cómo
contratarlo.

Hecho con **Astro + HTML + CSS puro**, sin frameworks de estilos. 100% estático.

---

## Ver el sitio ahora mismo (sin instalar nada)

Abrí `vista-previa/index.html` con doble clic. Es el sitio ya compilado, con rutas
relativas, listo para mirar en cualquier navegador.

> Esa carpeta es **solo para mirar**. Para editar, seguí los pasos de abajo.

---

## Trabajar sobre el sitio

Necesitás [Node.js 18 o superior](https://nodejs.org).

```bash
npm install         # una sola vez
npm run dev         # abre http://localhost:4321 con recarga automática
```

| Comando                | Qué hace                                                      |
| ---------------------- | ------------------------------------------------------------- |
| `npm run dev`          | Servidor de desarrollo con recarga en vivo                     |
| `npm run build`        | Compila el sitio final en `dist/` (lo que se sube al hosting)   |
| `npm run preview`      | Sirve `dist/` localmente para revisar antes de publicar         |
| `npm run vista-previa` | Compila y regenera `vista-previa/` (la versión de doble clic)   |

---

## Estructura

```
src/
├── data/
│   ├── site.ts        ← textos, contacto, equipo, planes, testimonios, garantías, FAQ
│   └── proyectos.ts   ← los sistemas a la venta (cada uno genera su página)
├── components/        ← las secciones de la página principal
├── layouts/
│   └── Layout.astro   ← <head>, SEO, fondo, menú y pie de página
├── pages/
│   ├── index.astro            ← la página principal
│   ├── 404.astro              ← página de error
│   └── sistemas/[slug].astro  ← plantilla de la página de cada sistema
├── scripts/main.js    ← animaciones, filtros, acordeón y envío del formulario
└── styles/global.css  ← colores, tipografías, botones y tarjetas
```

**Casi todo lo que vas a querer cambiar está en `src/data/`.**
El paso a paso está en `CONTENIDO.md`.

---

## Cómo está pensado el recorrido del visitante

1. **Hero** — qué hacen, en una frase que se entiende sin saber de tecnología.
2. **Rubros y números** — señales rápidas de que esto ya funciona.
3. **Sistemas** — lo concreto que puede comprar, con precio desde y filtros por
   necesidad ("vender online", "turnos y reservas", "ordenar el negocio").
4. **Antes y después** — que se reconozca en el problema.
5. **Testimonios** — gente como él que ya lo hizo.
6. **Qué hacemos** y **Precios** — la oferta completa y cuánto sale.
7. **Garantías** — sacarle el miedo a contratar.
8. **Cómo trabajamos**, **Nosotros** y **Preguntas frecuentes** — las últimas dudas.
9. **Formulario** — con el sistema o el plan elegido ya cargado.

Los botones "Lo quiero" y "Pedir presupuesto" llevan al formulario con todo
precargado, así la persona solo escribe su nombre y envía.

---

## Publicar

El sitio es estático: sirve cualquier hosting gratuito.

- **Netlify:** arrastrá la carpeta `dist/` a [app.netlify.com/drop](https://app.netlify.com/drop).
- **Vercel:** `npx vercel` en la raíz del proyecto.
- **GitHub Pages / Cloudflare Pages:** conectá el repo, build `npm run build`,
  carpeta de salida `dist`.

Antes de publicar, cambiá `site` en `astro.config.mjs` por tu dominio real y
conectá el formulario (ver `CONTENIDO.md`).
