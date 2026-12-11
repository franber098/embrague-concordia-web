# Web de Embrague Concordia

Página de Embrague Concordia (Alvear 975, Concordia, Entre Ríos — desde 1971).
Son archivos **HTML, CSS y JavaScript comunes**: no hace falta instalar nada ni "compilar".
Se edita el archivo, se sube a GitHub y en uno o dos minutos la página publicada se actualiza sola.

- Página publicada: https://franber098.github.io/embrague-concordia-web/
- GitHub Pages publica la rama `main`, carpeta raíz (`/`).

## Qué hay en cada carpeta

| Archivo o carpeta | Qué es |
|---|---|
| `index.html` | Inicio |
| `nosotros.html` | Nosotros (historia, línea de tiempo, las tres generaciones) |
| `productos.html` | Catálogo con buscador y filtro por marca |
| `automovilismo.html` | Historia en el automovilismo, galerías y sponsors |
| `contacto.html` | Contacto, horarios y mapa |
| `404.html` | Página que aparece cuando una dirección no existe |
| `css/estilos.css` | Estilos de todo el sitio: colores, letras, header, franja, footer, fotos, carruseles… |
| `css/inicio.css`, `nosotros.css`, `productos.css`, `automovilismo.css` | Estilos propios de cada página |
| `js/` | Un archivo por cada cosa que se mueve o responde (ver abajo) |
| `img/fotos/` | Fotos del taller, del local y de la familia |
| `img/automovilismo/` | Fotos de las carreras |
| `img/marcas/` | Logos oficiales de las marcas (placas) |
| `img/instagram/` | Fotos sacadas del Instagram de la empresa |
| `img/productos/` | Fotos del catálogo |
| `img/logo/` | Logo de texto e isotipo |
| `fonts/` | Tipografías (Anton, Barlow Condensed y Archivo) |
| `favicon.svg`, `favicon.png`, `apple-touch-icon.png` | Íconos de la pestaña y del celular |
| `og.jpg` | Imagen que aparece al compartir el link por WhatsApp o redes |
| `.nojekyll` | Archivo vacío que le dice a GitHub que publique todo tal cual (no borrar) |
| `BITACORA.md` | Historia de todo lo que se fue haciendo |
| `CLAUDE.md` | Reglas del proyecto (diseño, datos, animaciones) |

### Los scripts de `js/`

| Archivo | Qué hace | Dónde se usa |
|---|---|---|
| `menu.js` | Abre y cierra el menú en el celular | todas |
| `franja.js` | Pausa la franja de datos al tocarla | todas |
| `aparecer.js` | Las fotos aparecen suave al bajar | todas |
| `titulos.js` | Los títulos aparecen palabra por palabra | todas |
| `lightbox.js` | Ampliar fotos al tocarlas | todas |
| `carrusel.js` | Carruseles de fotos (tira del taller, automovilismo) | inicio, automovilismo |
| `mapa.js` | Carga el mapa de Google recién cuando hace falta | inicio, contacto |
| `disco.js` | El disco de embrague que acompaña el scroll (solo en compu) | inicio |
| `collage.js` | Movimiento suave del collage de fotos | nosotros, automovilismo |
| `contador.js` | El número que cuenta hasta 55 | nosotros |
| `productos.js` | Buscador, filtro por marca y `?marca=` en la dirección | productos |

Si la persona tiene activado "reducir movimiento" en su teléfono o compu, todas las animaciones se apagan solas.

## Cómo cambiar las cosas más comunes

**Importante: el header (menú), la franja de datos y el footer están copiados en las 6 páginas.**
Si cambiás algo ahí (un link del menú, el horario, el teléfono), hay que cambiarlo en los 6 archivos `.html`.
Lo más fácil: usar "Buscar y reemplazar en todos los archivos" del editor (en VS Code: `Ctrl+Shift+H`).

- **Teléfono, horario o dirección:** buscar el texto viejo en todos los `.html` y reemplazarlo.
  La dirección es **Alvear 975** (nunca 967).
- **WhatsApp:** buscar `wa.me/5493454284472` en todos los `.html` y reemplazar por el número nuevo
  (formato: `wa.me/549` + característica sin 0 + número sin 15). Está en el header, en el botón flotante y en varias secciones.
  ⚠️ Hoy apunta al número viejo, que fue hackeado: cambiarlo apenas haya número nuevo.
- **Textos de una página:** abrir el `.html` de esa página. Las secciones están marcadas con comentarios,
  por ejemplo `<!-- HEADER -->` o `<!-- CONTENIDO DE LA PÁGINA -->`.
- **Colores y letras:** `css/estilos.css`, sección "TOKENS". Cambiar ahí cambia todo el sitio.
- **Cambiar una foto:** poner la foto nueva en la carpeta de `img/` que corresponda y cambiar el nombre en el `.html`.
  Cada foto tiene varios tamaños (por ejemplo `hero-operario-plato-640.webp`, `-1280.webp`, `-2400.webp`…) para que el celular baje la chica
  y la compu la grande: si se reemplaza una foto, conviene generar los mismos tamaños o pedírselo a Claude.

## Probar en la compu antes de subir

Abrir el `.html` con doble clic **no** sirve del todo (el navegador bloquea algunas cosas).
Hay que levantar un servidor chiquito en esta carpeta, por ejemplo:

```
npx serve .
```

y abrir la dirección que muestra (por ejemplo `http://localhost:3000`).

## La versión anterior (Astro)

Hasta diciembre de 2026 el sitio se armaba con Astro (un generador de páginas).
Ese código completo quedó guardado en la rama **`version-astro`** del repositorio, por si alguna vez se quiere volver.
