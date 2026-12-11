# Web de Embrague Concordia — reglas del proyecto

Web conceptual (propuesta para la familia) de **Embrague Concordia**: empresa familiar de Concordia, Entre Ríos, fundada en **1971** (55 años en 2026). **Especialistas en embragues, no un taller mecánico general.**

El material fuente (fotos, datos, estructura) está en la carpeta de arriba (`../`): `datos_del_negocio.md` es la fuente de verdad de los datos y `estructura_web.md` define las secciones y qué foto va en cada lugar.

## Stack (desde diciembre de 2026: HTML puro, sin Astro)
- **Trabajar directo sobre los archivos de la raíz**: `index.html`, `nosotros.html`, `productos.html`, `automovilismo.html`, `contacto.html`, `404.html`, `css/*.css` y `js/*.js`. Sin Astro, sin build, sin npm. Sin React, sin Tailwind.
- El código Astro anterior está en la rama `version-astro` (no tocar salvo que se pida volver).
- **Header, franja de datos y footer están repetidos en las 6 páginas**: cualquier cambio ahí se hace en los 6 archivos.
- Rutas siempre **relativas** (`href="nosotros.html"`, `src="img/…"`). Nunca rutas que empiecen con `/` ni con `/embrague-concordia-web`. El menú marca la página actual con `aria-current="page"`.
- CSS: `css/estilos.css` (tokens, base y componentes comunes) + un archivo por página. Legible y comentado, nombres de clase claros.
- JS: un archivo por función en `js/`, comentado, cargado con `<script defer>` solo en las páginas que lo usan.
- Imágenes en `img/` con nombres legibles y el ancho al final (`img/fotos/hero-operario-plato-1280.webp`), con `srcset`/`sizes`, `width`/`height`, `loading="lazy"` (salvo el hero) y `decoding="async"`. Nunca subir originales.
- Datos del negocio: fuente de verdad en `../datos_del_negocio.md`; en el sitio están escritos en cada página (buscar y reemplazar en todas).
- Deploy: GitHub Pages "Deploy from a branch → main → / (root)". Push a `main` = publicado en https://franber098.github.io/embrague-concordia-web/ (1–2 min). Mantener `.nojekyll`. No hay workflow de Actions.
- Probar en la compu con un servidor (`npx serve .`), nunca abriendo el archivo con doble clic.

## Tono y diseño
- Tradicional, familiar, cercano: un **álbum de fotos de la familia**, nada corporativo ni de agencia. Referencias: capurro.group, garagisti.com.au.
- Paleta provisoria en `css/estilos.css`, sección TOKENS (siempre usar variables, **no agregar colores nuevos**): carbón `#161616`/`#1F1F1F`, crema `#EDE8E0`, gris `#8A8580`, gris oscuro `#2A2826`, rojo `#C8202B` y `#E5545C` (rojo para letra chica sobre carbón). Contraste mínimo WCAG AA. Nada de gris oscuro sobre negro; en fondo claro el texto secundario es `#2A2826` (el `#8A8580` no llega al AA).

### Tipografía: mecánica, dura, firme (decisión de Franco)
- **Cero serif en todo el sitio.** Nada de letras "dibujadas" (Young Serif descartada).
- Títulos: **Anton**, en mayúsculas. Elegida frente a Archivo Black (prueba con Playwright): es condensada como Barlow, parece cartel de taller o número de auto y deja respirar las fotos. Archivo Black era tan ancha que tapaba las fotos.
- Menú, botones, datos técnicos, pies de foto y años: **Barlow Condensed** 600–700, en mayúsculas.
- Texto corrido: **Archivo** (variable).
- Máximo 3 familias, `font-display: swap`.

### Logo (decisión de Franco, actualizada)
- Fuentes en vector en `logo-fuentes/` de la rama `version-astro`. Las que usa el sitio están en `img/logo/`: `logo-texto.svg` (EMBRAGUE negro, CONCORDIA rojo, banda verde; lienzo recortado al contenido) e `isotipo.svg` (flechas rojas y "e" negra sobre disco blanco).
- **Header blanco** (`--blanco`) con el **logo de texto** a la izquierda (46px en celular, 54px en escritorio). Sin isotipo ni nombre escrito en Anton. Menú en Barlow Condensed carbón; botón de WhatsApp rojo. Línea gris fina y sombra suave abajo.
- **Footer gris claro** (`--gris-claro` #E4E1DC) con el **isotipo original** (108px), texto carbón y links con hover rojo.
- **Nunca la versión invertida** ("e" blanca), en ningún lugar. **Nunca el logo de los paralelogramos.**
- (En la rama `version-astro`, `npm run logo` generaba desde el SVG: `favicon.svg`, `favicon.png`, `apple-touch-icon.png` y `og.jpg`.)

### Logos de marcas
- Placas reales en `../05_marcas_logos/`: LUK, IAR, Valeo, BMR-THE, Taranto y Castellano (web vieja de la empresa); DBH (sitio oficial), Sachs y Corven (Wikimedia Commons). La rama `version-astro` (`npm run fotos`) montó DBH, Sachs y Corven en una placa roja igual a las demás **sin tocar el logo**. Todas las marcas van con logo: nada de nombres escritos.

### Más fotos, más luz, menos apagado (decisión de Franco)
- Alternar secciones **oscuras** (`.tema-oscuro`) y **claras** (`.tema-claro`, fondo crema, texto carbón). Ejemplo: Nosotros y Productos en claro; Hero, Línea de tiempo y Automovilismo en oscuro.
- **Rojo en bloques** (`.tema-rojo`): franja de marcas, "55" gigante en rojo, años de la línea de tiempo en placa roja.
- **Muchas fotos**: hero a pantalla completa (sin overlay que la apague; como mucho un degradé abajo), mosaicos de 3–5 fotos, tira de fotos del taller entre secciones, galería grande en Automovilismo.
- **Fotos actuales a color y con buena luz**: nunca oscurecerlas ni desaturarlas. Solo las fotos de época van con marco de copia y sepia→color.
- Menos espacio vacío negro: aire sí, pantallas enteras sin fotos no.

## Animaciones (solo estas)
- Fotos que aparecen suave (fade + 12–20px, 600–900ms, una vez, IntersectionObserver).
- Sepia → color en la línea de tiempo.
- Contador hasta 55.
- Carruseles continuos y lentos (marcas, tira del taller, Automovilismo): pausa en hover, foco y toque; flechas y arrastre; quietos con reduced-motion.
- Disco de embrague girando lento como indicador de scroll en el hero (dibujo propio en SVG dentro del HTML: forros, resortes y centro estriado; no es logo de ninguna marca).
- Hover suave en tarjetas de producto.
- **Nuevas (decisión de Franco, inspiradas en Graza, Farm Minerals y Lightship):**
  1. **Franja de datos que corre** debajo del header, en todo el sitio (`js/franja.js`, estilos en `css/estilos.css`): carbón, Barlow Condensed 600, textos con los datos del negocio, loop sin saltos de ~50 s, pausa en hover y al tocar, quieta con reduced-motion. Texto una sola vez para lectores de pantalla.
  2. **Títulos palabra por palabra**: los h2 de todas las páginas y los h1 con `data-palabras` (`js/titulos.js`). Fade + subida de 0.35em, 500 ms por palabra, 75 ms entre palabras, una sola vez. Frase entera en un span para lectores; las palabras animadas con `aria-hidden`. Solo títulos de texto plano.
  3. **Collage con profundidad** en /nosotros (tres generaciones) y /automovilismo (Fiat 600): `data-profundidad` + `style="--v: …"`. Velocidad entre −0.1 y +0.12, máx. ±40 px. CSS `animation-timeline: view()` con respaldo en `js/collage.js`. Solo ≥768 px; en celular, grilla quieta. No usar `data-velocidad` (es del carrusel).
  4. **Disco que acompaña el scroll** en el inicio (`js/disco.js`), solo ≥1024 px: sale del hero, baja por el margen derecho girando (1 vuelta cada 700 px), se apoya en la franja roja de marcas, vuelve al carril más grande y queda quieto abajo a la derecha del footer. Solo `transform`; nunca tapar textos ni botones. En celular/tablet queda el disco chico del hero.
- Todas lentas y suaves; las que dependen de entrar en pantalla, una sola vez. Sin GSAP.
- NO: scroll secuestrado, smooth-scroll, textos volando, parallax exagerado (solo el collage suave de arriba), 3D/WebGL/partículas, cursor custom, loops permanentes (salvo carruseles, franja y disco), preloaders.
- `prefers-reduced-motion` apaga todo. Sin animaciones la página tiene que funcionar y verse bien.
- Lighthouse móvil: medir con un servidor estático (`npx serve .`) sobre los archivos de la raíz.

## Datos: reglas duras
- **Dirección: Alvear 975, Concordia, Entre Ríos.** Nunca "967" (error de la web vieja y de flyers).
- **No inventar datos**: fechas, nombres, premios, precios, productos. Si falta algo, placeholder visible ("Foto pendiente", "Info pendiente", "A confirmar").
- WhatsApp: el número viejo (+54 9 345 428-4472) fue hackeado. Los botones usan provisoriamente el viejo (buscar `wa.me/5493454284472` en los 6 `.html`). **Confirmar con Franco antes de publicar.**
- **No recrear ni dibujar logos de marcas.** Solo logos oficiales descargados (ver "Logos de marcas").
- No usar fotos de stock: solo las de las carpetas.

## Calidad de imagen
- Fotos actuales: se sacaron de los originales a 2400px (JPEG q92, una sola vez). Hay WebP q88 hasta 2400px en varios anchos (sin AVIF: a esa calidad pesaba más).
- Fotos de época (≤ ~960px): nunca más grandes que su tamaño real (`max-width` y alturas de carrusel acotadas).
- Fotos que llenan toda la pantalla en celular: `sizes` con `(max-aspect-ratio: 3/2) 150vh` para que no se sirvan chicas.
- Heroes a pantalla completa: prop `vertical` de `<Foto>` → en celular parado se sirve un recorte 9:16 del centro (900 px, nítido a 2x y ~100–215 KB en vez de ~470 KB). Nunca `decoding="sync"`.
- El mapa de Google (~460 KB) se carga recién cuando "Dónde estamos" está por entrar en pantalla.
- Verificar con Playwright a 2x (`deviceScaleFactor: 2`).

## Forma de trabajo
- Escribir al usuario en español rioplatense, claro.
- Por etapas: setup/layout → Inicio → Productos → Automovilismo → pulido. Mostrar cada una antes de seguir.
- **Bitácora:** mantener `BITACORA.md`. Al terminar cada etapa, agregar una sección con: qué se hizo, qué archivos se crearon o cambiaron, qué decisiones se tomaron y por qué, y qué quedó pendiente. En español simple.
- Verificar cada etapa con Playwright (servidor estático, capturas a 390px y 1440px, consola sin errores).
- Objetivo final: Lighthouse móvil ≥ 90 en Performance y Accesibilidad.
