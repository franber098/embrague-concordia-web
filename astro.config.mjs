// @ts-check
import { defineConfig } from 'astro/config';

// TODO: reemplazar por el dominio definitivo cuando esté el deploy en Netlify.
export default defineConfig({
  site: 'https://embrague-concordia.netlify.app',
  image: {
    layout: 'constrained',
  },
});
