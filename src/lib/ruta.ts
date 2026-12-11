// Rutas internas con la "base" del sitio.
// En GitHub Pages el sitio no vive en la raíz del dominio sino en /embrague-concordia-web/
// (https://franber098.github.io/embrague-concordia-web/). Un link fijo a "/nosotros" llevaría a
// https://franber098.github.io/nosotros, que no existe. Por eso TODOS los links internos y los archivos
// de /public (favicon, og.jpg) pasan por ruta(). Las imágenes de astro:assets ya salen con la base sola.
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

/** "/" → "/embrague-concordia-web/", "/nosotros" → "/embrague-concordia-web/nosotros/", "/og.jpg" → ".../og.jpg". */
export function ruta(href: string): string {
  if (!href.startsWith('/')) return href; // #anclas, https://, tel:, mailto:
  const [camino, ancla = ''] = href.split('#');
  const esArchivo = /\.[a-z0-9]+$/i.test(camino);
  const limpio = camino === '/' ? '/' : esArchivo ? camino : `${camino.replace(/\/$/, '')}/`;
  return `${BASE}${limpio}${ancla ? `#${ancla}` : ''}`;
}

/** La ruta actual sin la base, para marcar la página activa del menú ("/", "/nosotros", ...). */
export function rutaSinBase(pathname: string): string {
  const sin = pathname.startsWith(BASE) ? pathname.slice(BASE.length) : pathname;
  return sin.replace(/\/$/, '') || '/';
}
