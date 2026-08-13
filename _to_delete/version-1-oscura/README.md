# Binario Studio — sitio web del estudio

Sitio de presentación y contratación para un estudio de dos desarrolladores.
Hecho con **Astro + HTML + CSS puro** (sin frameworks de estilos), 100% estático.

---

## Ver el sitio ahora mismo (sin instalar nada)

Abrí `vista-previa/index.html` con doble clic. Es el sitio ya compilado, con rutas
relativas, listo para mirar en cualquier navegador.

> Esa carpeta es **solo para mirar**. Para editar el sitio, seguí los pasos de abajo.

---

## Trabajar sobre el sitio

Necesitás [Node.js 18 o superior](https://nodejs.org).

```bash
npm install         # una sola vez
npm run dev         # abre http://localhost:4321 con recarga automática
```

Otros comandos:

| Comando                | Qué hace                                                        |
| ---------------------- | --------------------------------------------------------------- |
| `npm run dev`          | Servidor de desarrollo con recarga en vivo                       |
| `npm run build`        | Compila el sitio final en `dist/` (lo que se sube al hosting)     |
| `npm run preview`      | Sirve `dist/` localmente para revisar antes de publicar           |
| `npm run vista-previa` | Compila y regenera `vista-previa/` (versión de doble clic)        |

---

## Estructura

```
src/
├── data/
│   ├── site.ts        ← nombre, contacto, equipo, servicios, proceso, FAQ
│   └── proyectos.ts   ← TODOS los proyectos (cada uno genera su propia página)
├── components/        ← secciones de la home (Hero, Proyectos, Nosotros, …)
├── layouts/
│   └── Layout.astro   ← <head>, SEO, fondo animado, nav y footer
├── pages/
│   ├── index.astro            ← la home
│   ├── 404.astro              ← página de error
│   └── proyectos/[slug].astro ← plantilla de la página de cada proyecto
├── scripts/main.js    ← animaciones, filtros, acordeón y envío del formulario
└── styles/global.css  ← sistema de diseño (colores, tipografías, botones, cards)
```

**Casi todo lo que vas a querer cambiar está en `src/data/`.**
Mirá `CONTENIDO.md` para el paso a paso.

---

## Publicar

El sitio es estático: sirve cualquier hosting gratuito.

- **Netlify:** arrastrá la carpeta `dist/` a [app.netlify.com/drop](https://app.netlify.com/drop).
- **Vercel:** `npx vercel` en la raíz del proyecto.
- **GitHub Pages / Cloudflare Pages:** conectá el repo y usá `npm run build` con
  carpeta de salida `dist`.

Antes de publicar, cambiá `site` en `astro.config.mjs` por tu dominio real.
