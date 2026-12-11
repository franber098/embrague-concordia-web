// @ts-check
import { defineConfig } from 'astro/config';

// Publicado en GitHub Pages: https://franber098.github.io/embrague-concordia-web/
// `base` es la carpeta donde vive el sitio dentro de ese dominio. Todos los links internos usan ruta()
// (src/lib/ruta.ts) para sumarla. Si algún día pasa a un dominio propio, base vuelve a '/'.
export default defineConfig({
  site: 'https://franber098.github.io',
  base: '/embrague-concordia-web',
  image: {
    layout: 'constrained',
  },
});
