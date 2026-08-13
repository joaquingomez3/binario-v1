// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // 👉 Cambiá esto por tu dominio real cuando publiques el sitio.
  site: 'https://tuestudio.dev',
  build: {
    // Genera /proyectos/mi-proyecto/index.html -> funciona abriendo los
    // archivos directamente o en cualquier hosting estático.
    format: 'directory',
  },
});
