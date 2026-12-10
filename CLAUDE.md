# Web de Embrague Concordia — reglas del proyecto

Web conceptual (propuesta para la familia) de **Embrague Concordia**: empresa familiar de Concordia, Entre Ríos, fundada en **1971** (55 años en 2026). **Especialistas en embragues, no un taller mecánico general.**

El material fuente (fotos, datos, estructura) está en la carpeta de arriba (`../`): `datos_del_negocio.md` es la fuente de verdad de los datos y `estructura_web.md` define las secciones y qué foto va en cada lugar.

## Stack
- Astro (estático) + CSS propio + TypeScript liviano. Sin React, sin Tailwind.
- Imágenes con `<Picture>`/`<Image>` de `astro:assets` (AVIF/WebP, `srcset`, `width`/`height`, `loading="lazy"` salvo el hero).
- Las fotos entran a `src/assets/` **solo achicadas** con `npm run fotos` (`scripts/preparar-fotos.mjs`). Nunca copiar ni commitear originales.
- Datos: `src/data/negocio.ts` (dirección, teléfonos, WhatsApp, horarios, redes: un solo lugar), `productos.json`, `marcas.json`.
- Deploy: Netlify (`npm run build`, carpeta `dist`).

## Tono y diseño
- Tradicional, familiar, cercano: un **álbum de fotos de la familia**, nada corporativo ni de agencia. Referencias: capurro.group, garagisti.com.au.
- Paleta provisoria en `src/styles/tokens.css` (siempre usar variables, **no agregar colores nuevos**): carbón `#161616`/`#1F1F1F`, crema `#EDE8E0`, gris `#8A8580`, gris oscuro `#2A2826`, rojo `#C8202B` y `#E5545C` (rojo para letra chica sobre carbón). Contraste mínimo WCAG AA. Nada de gris oscuro sobre negro; en fondo claro el texto secundario es `#2A2826` (el `#8A8580` no llega al AA).

### Tipografía: mecánica, dura, firme (decisión de Franco)
- **Cero serif en todo el sitio.** Nada de letras "dibujadas" (Young Serif descartada).
- Títulos: **Anton**, en mayúsculas. Elegida frente a Archivo Black (prueba con Playwright): es condensada como Barlow, parece cartel de taller o número de auto y deja respirar las fotos. Archivo Black era tan ancha que tapaba las fotos.
- Menú, botones, datos técnicos, pies de foto y años: **Barlow Condensed** 600–700, en mayúsculas.
- Texto corrido: **Archivo** (variable).
- Máximo 3 familias, `font-display: swap`.

### Logo (decisión de Franco, actualizada)
- Fuentes en vector en `logo-fuentes/` (no se publican). Las que usa el sitio están en `src/assets/logo/`: `logo-texto.svg` (EMBRAGUE negro, CONCORDIA rojo, banda verde; lienzo recortado al contenido) e `isotipo.svg` (flechas rojas y "e" negra sobre disco blanco).
- **Header blanco** (`--blanco`) con el **logo de texto** a la izquierda (46px en celular, 54px en escritorio). Sin isotipo ni nombre escrito en Anton. Menú en Barlow Condensed carbón; botón de WhatsApp rojo. Línea gris fina y sombra suave abajo.
- **Footer gris claro** (`--gris-claro` #E4E1DC) con el **isotipo original** (108px), texto carbón y links con hover rojo.
- **Nunca la versión invertida** ("e" blanca), en ningún lugar. **Nunca el logo de los paralelogramos.**
- `npm run logo` genera desde el SVG: `favicon.svg`, `favicon.png`, `apple-touch-icon.png` y `og.jpg`.

### Logos de marcas
- Placas reales en `../05_marcas_logos/`: LUK, IAR, Valeo, BMR-THE, Taranto y Castellano (web vieja de la empresa); DBH (sitio oficial), Sachs y Corven (Wikimedia Commons). `npm run fotos` monta DBH, Sachs y Corven en una placa roja igual a las demás **sin tocar el logo**. Todas las marcas van con logo: nada de nombres escritos.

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
- Disco de embrague girando lento como indicador de scroll en el hero.
- Hover suave en tarjetas de producto.
- NO: scroll secuestrado, smooth-scroll, textos volando, parallax, 3D/WebGL/partículas, cursor custom, loops permanentes (salvo carrusel y disco), preloaders.
- `prefers-reduced-motion` apaga todo. Sin animaciones la página tiene que funcionar y verse bien.

## Datos: reglas duras
- **Dirección: Alvear 975, Concordia, Entre Ríos.** Nunca "967" (error de la web vieja y de flyers).
- **No inventar datos**: fechas, nombres, premios, precios, productos. Si falta algo, placeholder visible ("Foto pendiente", "Info pendiente", "A confirmar").
- WhatsApp: el número viejo (+54 9 345 428-4472) fue hackeado. `WHATSAPP = "PENDIENTE"` en `negocio.ts`; los botones usan provisoriamente el viejo con TODO. **Confirmar con Franco antes de publicar.**
- **No recrear ni dibujar logos de marcas.** Solo logos oficiales descargados (ver "Logos de marcas").
- No usar fotos de stock: solo las de las carpetas.

## Calidad de imagen
- Fotos actuales: `npm run fotos` las saca de los originales a 2400px (JPEG q92, una sola vez). Astro genera WebP q88 hasta 2400px (sin AVIF: a esa calidad pesaba más).
- Fotos de época (≤ ~960px): nunca más grandes que su tamaño real (`max-width` y alturas de carrusel acotadas).
- Fotos que llenan toda la pantalla en celular: `sizes` con `(max-aspect-ratio: 3/2) 150vh` para que no se sirvan chicas.
- Verificar con Playwright a 2x (`deviceScaleFactor: 2`).

## Forma de trabajo
- Escribir al usuario en español rioplatense, claro.
- Por etapas: setup/layout → Inicio → Productos → Automovilismo → pulido. Mostrar cada una antes de seguir.
- **Bitácora:** mantener `BITACORA.md`. Al terminar cada etapa, agregar una sección con: qué se hizo, qué archivos se crearon o cambiaron, qué decisiones se tomaron y por qué, y qué quedó pendiente. En español simple.
- Verificar cada etapa con Playwright (`npm run dev`, capturas a 390px y 1440px, consola sin errores).
- Objetivo final: Lighthouse móvil ≥ 90 en Performance y Accesibilidad.
