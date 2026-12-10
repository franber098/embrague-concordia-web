# Bitácora — Web de Embrague Concordia

Un registro por etapa: qué se hizo, qué archivos se tocaron, qué se decidió y por qué, y qué quedó pendiente.

---

## Etapa 1 — Setup, tokens y layout base (10/12/2026)

### Qué hice
- Ordené la carpeta de material: no había archivos `EC__` sueltos en Descargas (los únicos tres ya estaban en su lugar) y borré `_tmp` (restos de la copia de los originales, ~380 MB).
- Armé el proyecto Astro en `EMBRAGUE/web/` con su propio git (todavía sin commits).
- Definí los colores, tipografías, tamaños y espacios en un solo archivo de variables.
- Hice el layout que comparten todas las páginas: header con menú, botón de WhatsApp, footer y botón flotante en celular.
- Preparé las fotos de Inicio achicadas y una versión del logo para fondo oscuro.
- La portada por ahora es una **muestra de estilos** para revisar tipografías, botones, marco de foto y placa de año. Las otras páginas dicen "En construcción".
- Verifiqué con Playwright a 390px y 1440px: sin errores en consola, menú de celular funcionando con teclado, sin scroll horizontal. Chequeo de tipos y build sin errores.

### Archivos creados
- `CLAUDE.md`: reglas del proyecto para futuras sesiones.
- `package.json`, `astro.config.mjs`, `tsconfig.json`, `netlify.toml`, `.gitignore`, `public/robots.txt`.
- `scripts/preparar-fotos.mjs`: achica y copia a `src/assets/fotos/` solo las fotos que se usan (`npm run fotos`).
- `scripts/logo-oscuro.mjs`: genera el logo provisorio para fondo oscuro, `public/apple-touch-icon.png` y `public/favicon.png`.
- `src/data/negocio.ts`: dirección, teléfonos, WhatsApp, horarios, redes y menú, en un solo lugar.
- `src/styles/tokens.css` (variables de diseño) y `src/styles/base.css` (estilos generales, botones, "pendiente", aparecer).
- `src/layouts/Base.astro`: estructura de cada página, SEO, Open Graph, datos para Google (AutoPartsStore) y fuentes.
- `src/components/`: `Header`, `Footer`, `WhatsAppFlotante`, `Foto` (foto con marco de álbum), `Icono`.
- `src/scripts/aparecer.ts`: fotos que aparecen suave al entrar en pantalla.
- `src/pages/`: `index` (muestra de estilos), `productos`, `automovilismo`, `contacto` (provisorias) y `404`.

### Decisiones y por qué
- **Tipografías:** Young Serif para títulos (cálida, con aire de los 70), Barlow Condensed para menú, botones y datos (se parece a la letra de la fachada y de los calcos) y Source Sans 3 para el texto. Descarté Fraunces porque hoy se usa en todos lados.
- **Dos rojos:** `#C8202B` para botones y líneas, y `#E5545C` para letra chica, porque el primero sobre negro no llega al contraste mínimo para texto.
- **Fuentes servidas desde el propio sitio** (Fontsource), sin depender de Google Fonts; ya traen `font-display: swap`.
- **Ícono de WhatsApp:** un globito de chat genérico, no el logo de WhatsApp, por la regla de no dibujar logos de marcas.
- **Logo:** el PNG original tiene fondo blanco y letras negras, que no se ven sobre negro. Hice una versión provisoria con fondo transparente y el negro pasado a blanco cálido. Hay que reemplazarlo por el SVG oficial.
- **Fotos:** entran a `src/assets` ya achicadas (máx. 2000px) y Astro genera AVIF/WebP en varios tamaños. En git nunca van los originales.
- **Sin smooth-scroll** y con las animaciones apagadas si el usuario pide menos movimiento. Sin JavaScript, todo se ve igual.
- **Header opaco:** primero era apenas transparente, pero con el menú de celular abierto se veía el texto de atrás.
- **Teléfono 422-2213:** no se muestra hasta que lo confirmen.
- **Node 24 en Netlify**, porque Astro 7 pide Node 22.23 o más nuevo.

### Pendiente
- **WhatsApp:** los botones apuntan al número viejo (hackeado), como pide el prompt. Hay que confirmar el número antes de publicar.
- **Faltan fotos de Instagram:** camioneta, Medio Siglo, 50 años y sponsors (autódromo, triatlón, autos clásicos, expo rural). Por ahora van como "Foto pendiente".
- **Productos:** hay solo 2 imágenes (DBH y LUK).
- **Logos oficiales** de la empresa (SVG) y de las marcas.
- **Dominio definitivo:** en `astro.config.mjs` quedó `embrague-concordia.netlify.app` provisorio.
- Etapa 2: la portada real.

---

## Etapa 1 (v2) — Cambio de dirección de diseño de Franco (10/12/2026)

### Qué hice
- Saqué Young Serif y toda letra serif. Probé **Anton** y **Archivo Black** en los títulos con Playwright, en la misma página, y elegí **Anton**.
- Cambié al **logo oficial** (isotipo circular): header, footer, favicon, ícono para celulares y la imagen para compartir en redes.
- Limpié los **puntitos de las esquinas del marco** en el logo negativo.
- Borré el logo viejo de los paralelogramos (`src/assets/logo/logo-oscuro.png`) y el script que lo generaba.
- Rehíce la muestra de estilos con la nueva dirección:
  - hero a pantalla completa con foto y solo un degradé abajo;
  - "Nosotros" en fondo claro, con el "55" gigante en rojo y un mosaico de 4 fotos actuales a color;
  - tira de 7 fotos del taller de borde a borde;
  - línea de tiempo en oscuro, con los años en placa roja;
  - franja roja de marcas.
- Verifiqué con Playwright a 390px y 1440px: sin errores en consola y sin scroll horizontal. El chequeo de tipos y el build dan sin errores.

### Archivos creados o cambiados
- Nuevo `scripts/logo.mjs` (`npm run logo`): limpia el negativo, recorta los dos isotipos en `src/assets/logo/` (`isotipo-negativo.png`, `isotipo.png`) y genera `public/favicon.png`, `public/apple-touch-icon.png` y `public/og.jpg`.
- Borrados: `scripts/logo-oscuro.mjs` y `src/assets/logo/logo-oscuro.png`.
- `src/styles/tokens.css`: fuentes nuevas, escala más grande y temas por sección (`.tema-claro`, `.tema-oscuro`, `.tema-rojo`) que cambian los colores sin agregar colores nuevos.
- `src/styles/base.css`: títulos en Anton en mayúsculas, botones en Barlow Condensed 700, botón crema nuevo y clase `.pie` para los pies de foto.
- `src/components/Foto.astro`: el marco de copia queda solo para fotos de época. Opción `llenar` para mosaicos y tiras. Pie de foto en Barlow Condensed.
- `src/components/Header.astro` y `Footer.astro`: isotipo y "EMBRAGUE CONCORDIA" en Anton, con raya roja.
- `src/layouts/Base.astro`: fuentes nuevas; la imagen para redes ahora es `/og.jpg`.
- `scripts/preparar-fotos.mjs`: 9 fotos más (familia, oficio y detalles).
- `src/pages/index.astro`: muestra de estilos nueva.
- `package.json`: fuentes Anton, Archivo y Barlow Condensed; sin Young Serif ni Source Sans 3. Script `logo`.
- `CLAUDE.md`: reglas nuevas de tipografía, logo y "más fotos, más luz".

### Decisiones y por qué
- **Anton en vez de Archivo Black:**
  - Anton es condensada, como Barlow Condensed, así que las dos se sienten de la misma familia, y tiene aire de cartel de taller o número de auto.
  - Archivo Black es tan ancha que en el hero tapaba medio cuerpo del operario.
  - En mayúsculas, Anton ocupa poco y deja respirar las fotos.
- **Texto secundario en fondo claro: `#2A2826`.** El gris `#8A8580` sobre crema da 3:1 y no alcanza el contraste mínimo. `#2A2826` ya está en la paleta.
- **Limpieza del logo:**
  - Los puntitos eran rectangulitos negros metidos en las esquinas del marco.
  - El script ubica el marco por sus barras largas color crema, porque los brillos blancos de las flechas confundían la búsqueda.
  - Rellena los puntitos con crema de afuera hacia adentro, sin tocar las flechas ni la forma.
  - Lo revisé sobre fondo azul para que se notara cualquier resto.
- **Isotipo a 48–54px en el header** y 88px en el footer: se ve bien y no molesta; el límite es ~120px.
- **Hero:** sigue con DSC_0747, que es una foto en blanco y negro original del fotógrafo, como pide la estructura. Solo tiene un degradé abajo, que alargué para que el título se lea entero.
- **El "55"** lo achiqué un poco (máximo 14rem) porque a 18rem quedaba pegado al texto.
- **Tira del taller:** en celular se desliza de costado con el dedo; en escritorio entran las 7 fotos.

### Pendiente
- Los PNG de `public/logo/` se publican tal cual (unos 500 KB) aunque la web no los use. Se pueden mover fuera de `public/` cuando Franco lo apruebe.
- Logo en SVG: no lo vectoricé. Si Franco lo quiere, se hace respetando la forma exacta.
- Contador animado, disco girando y carrusel de marcas: etapa 2.
- Lo que ya estaba pendiente: WhatsApp, fotos de Instagram, productos y dominio.

---

## Actualización 2 — en curso (10/12/2026). Cortado por límite de uso

### Qué hice
- **Orden de archivos:** en Descargas solo había `EC__marca-logo__castellano.jpg` → movido a `05_marcas_logos/` (carpeta nueva). Quedó así:
  - `03_productos_marcas`: 2 productos (DBH y LUK).
  - `04_instagram`: solo `trofeos_sponsors`.
  - `05_marcas_logos`: solo Castellano.
  - Los logos de LUK, IAR, Valeo, BMR-THE y Taranto, y las fotos de Instagram (camioneta, Medio Siglo, 50 años, sponsors), **no existen en la computadora**.
- **Fotos (calidad):** `scripts/preparar-fotos.mjs` rehecho:
  - Fotos actuales tomadas de los originales de alta resolución, a 2400px con calidad 92 (única compresión intermedia). Astro genera variantes hasta 2400px con calidad 88.
  - Automovilismo, Instagram, logos y productos se copian tal cual, sin recomprimir.
- **Automovilismo:** quedan 54 fotos únicas de 60. Descarté 3 duplicados exactos (detectados por hash) y 3 copias más chicas de la misma foto (fórmula azul n°68, fórmula Nogoyá y buggy n°10). Los datos están en `src/data/automovilismo.ts`, en 6 grupos con texto, y los sponsors en `src/data/sponsors.ts` (campo `enlace` vacío).
- **Componentes nuevos:**
  - `Carrusel` (se mueve solo, pausa, flechas, arrastre, reduced-motion) y `Lightbox`;
  - `CarruselMarcas` y `LogoMarca` (logo real o placeholder con TODO);
  - `FotoPendiente`, `DondeEstamos`, `TiraTaller`, `LineaTiempo` y `DiscoScroll`;
  - `src/lib/imagenes.ts` y `src/scripts/contador.ts`.
- `Foto.astro`: las fotos de época nunca se muestran más grandes que su tamaño real; opción `ampliable`.
- **Inicio:** Hero (con el disco) → tira del taller → Marcas (foto con pie, texto, franja roja con carrusel) → Dónde estamos.
- **/nosotros:**
  - abre con la foto grande de la familia (DSC_0838);
  - sigue con "Tres generaciones" (de época, hoy y la generación nueva) y "Quiénes somos" con el contador de 55;
  - termina con la línea de tiempo.
- **/contacto:** reutiliza "Dónde estamos".
- `marcas.json` (con Castellano), `categorias.json` y `productos.json` escritos.
- El chequeo de tipos da 0 errores y las páginas responden.

### Decisiones
- La foto que abre /nosotros es DSC_0838 y no DSC_0840: en la 0840 la pareja mira hacia abajo.
- Para no repetir fotos en la misma página, en la línea de tiempo cambié la foto de las copas por la de los corredores, porque las copas ya están en "Tres generaciones".
- No aplico zoom al pasar el mouse sobre las fotos, porque no está en la lista de animaciones permitidas.

### Pendiente (lo que sigue)
- **Sin revisar visualmente:** el inicio nuevo, /nosotros y /contacto. Faltan las capturas con Playwright y la revisión de calidad a 2x.
- **Página /productos:** el catálogo con filtros, buscador, URL, panel móvil y estado vacío. Los datos ya están.
- **Página /automovilismo:** armar las secciones con `Carrusel` y mosaicos, el Fiat 600 destacado y las tarjetas de sponsors. Los datos y componentes ya están.
- Conseguir los logos de marcas y las fotos de Instagram que faltan, y después correr `npm run fotos`.

---

## Etapa 3 — Imágenes, logos, correcciones y Productos / Contacto / Automovilismo (10/12/2026)

Pedidos: `MENSAJE_ETAPA3.md` (A, B, C, D) y `MENSAJE_LOGOS.md`.

### A) Imágenes que faltaban
- **En Descargas no había archivos `EC__`** para mover.
- **Logos de marcas** (en `05_marcas_logos/`):
  - Bajé las 6 placas de la web vieja: LUK, IAR, Valeo, BMR-THE, Taranto y Castellano. La de Castellano era idéntica a la que ya teníamos, así que borré la copia.
  - DBH: logo oficial de dbh.com.ar (`Logo-DBH.png`).
  - Sachs: `ZF Sachs logo.svg` de Wikimedia Commons (dominio público). Antes de usarlo revisé que no tuviera código.
  - Corven: `Logo corven.png` de Wikimedia Commons (CC BY-SA 4.0).
  - `npm run fotos` monta esos tres en una placa del mismo tamaño y del mismo rojo que las de la web vieja (#A12A2B, promedio de esas placas). El logo no se redibuja ni se recolorea. Sachs y Corven van dentro de un recuadro blanco porque sobre rojo no se leen.
  - Resultado: **todas las marcas tienen logo**, sin nombres escritos.
- **Instagram** (en `04_instagram/`): bajé las 12 fotos con Playwright, en la resolución más alta que da Instagram. Nada estuvo bloqueado.
  - Cuatro posts son **videos**: camioneta_con_reinas, camioneta_conferencia_autos_clasicos, sponsor_formula_autodromo y expo_rural_stand. Su miniatura venía a 640px y con el botón de "play" pegado. Por eso guardé un **cuadro del video en resolución completa** (720×1280, 1280×720 o 1080×1920).
  - **Ojo:** el post de `camioneta_1` no muestra la camioneta: es un operario de espaldas con la remera de la empresa. El video de `camioneta_con_reinas` tampoco la muestra (son tomas del taller) y no aparecen reinas. **Franco: ¿estarán mal esos dos links?**
  - `flyer_camioneta` dice "Alvear **967**", así que **no se usa** en el sitio.
- **La camioneta en "Dónde estamos"**: es el cuadro del video de la conferencia de autos clásicos, con el pie "La camioneta de Embrague Concordia". Es la única foto real de la camioneta que encontré. Mide 720px de ancho, así que en pantallas de alta densidad se ve un poco menos nítida que las demás.

### B) Correcciones del inicio
- La **tira de fotos del taller ahora se mueve sola** también en escritorio, lenta y continua. Usa el mismo carrusel que Automovilismo: se pausa con el mouse o el dedo, tiene flechas y se puede arrastrar. Con reduced-motion queda quieta.
- **Franja negra** entre la tira y la foto grande de las cajas: el fondo carbón de la tira sigue abajo, en un bloque de 2,5rem.

### C) Línea de tiempo
- Saqué el hito "1971" que tenía el cuadro vacío. Ahora la línea arranca en **1985 · A las pistas**.
- El hito **2022** ahora tiene sus fotos reales: la placa de los 50 años y la del reconocimiento "Más de Medio Siglo" en la Fiesta del Comercio (CCISC). El hito **Hoy** tiene la fachada y la camioneta.

### Logos de la empresa (MENSAJE_LOGOS.md)
- **Header blanco** con el logo de texto en vector (EMBRAGUE / CONCORDIA / banda verde), sin isotipo ni nombre en Anton. Menú en carbón, botón de WhatsApp rojo, línea gris fina y sombra suave. El menú de celular también es blanco con letras carbón.
- **Footer gris claro (#E4E1DC)**. Lo elegí en lugar del crema porque "Dónde estamos", que está justo arriba, ya es crema. Lleva el **isotipo original** (flechas rojas y "e" negra) a 108px, todo el texto en carbón y los links con hover rojo.
- La versión invertida ("e" blanca) no se usa en ningún lado.
- `npm run logo` (reescrito) genera desde el SVG: `favicon.svg`, `favicon.png`, `apple-touch-icon.png` y `og.jpg`. El og.jpg es la foto del hero con el logo de texto en una placa blanca y el isotipo.
- Archivos de logo:
  - Borré los PNG viejos: los 3 de `public/logo/` y los 2 isotipos de `src/assets/logo/`.
  - Las fuentes nuevas pasaron a `logo-fuentes/`, que no se publica en la web.
  - El logo de texto se usa con el lienzo recortado al contenido; solo cambié el `viewBox`, sin redibujar nada.
- Sumé dos colores a la paleta, por pedido de Franco: `--blanco` (header) y `--gris-claro` (footer).

### D) Etapa 3
- **Productos** (`src/pages/productos.astro` + `src/scripts/catalogo.ts`):
  - Marcas a la izquierda con su logo y "Ver todo". Al tocar una marca se despliegan sus categorías; solo una abierta a la vez.
  - Buscador grande arriba a la derecha. Busca por producto, marca y vehículo, sin importar tildes ni mayúsculas.
  - Tarjetas con foto, marca, categoría, aplicación y "Consultar por WhatsApp" con el mensaje armado, más la etiqueta "Imagen provisoria".
  - El filtro queda en la URL (`?marca=&cat=&q=`).
  - Si no hay resultados: "No encontramos ese producto. Escribinos y lo buscamos".
  - En celular, el botón "Filtrar por marca" abre un panel lateral: se cierra con Escape y el foco queda dentro mientras está abierto.
  - Las marcas sin productos cargados muestran "Todavía no cargamos productos…". **Hoy hay solo 2 productos (LUK y DBH)**, que son las únicas imágenes de `03_productos_marcas/`.
- **Contacto**: reutiliza "Dónde estamos", con el mapa de Alvear 975, datos, fachada y camioneta.
- **Automovilismo** (`src/pages/automovilismo.astro`):
  - Intro "Desde 1971 junto al deporte de Concordia" con el Fiat 600 n°1 grande, en marco de copia y nunca más grande que su tamaño real.
  - Seis bloques numerados que alternan oscuro y claro:
    - Fórmulas y Rally: carrusel que se mueve solo.
    - Fiat 600, En la pista y Más que autos: mosaicos con fotos de distintos tamaños y un bloque rojo de texto.
    - Autos, boxes y gente: doble carrusel en direcciones opuestas.
  - **Las 54 fotos** están, y todas se amplían en el visor.
  - **Sponsors y eventos** en un bloque rojo, con tarjetas con foto (autódromo, triatlón, autos clásicos, Expo Rural y trofeos). Sin links: el campo `enlace` está vacío. TC2000 y fútbol quedan con "Info pendiente".

### Calidad de imagen (verificado con Playwright a 2x)
- Medí el archivo real que baja el navegador en cada foto de las 5 páginas, a 390 y 1440px con densidad 2x.
  - **Problema encontrado y corregido:** en celular, el hero y la foto de familia de /nosotros se servían a la mitad de lo necesario (0,69x), porque llenan toda la altura y se recortan a lo ancho. Lo arreglé ajustando el `sizes` (150vh en pantallas verticales).
  - Ninguna foto se ve agrandada por encima del archivo servido, y no hay desborde horizontal.
  - Lo que queda por debajo de 2x se debe al tamaño del original: fotos de época de 960px, hero en 1440 limitado a 2400px y la camioneta de 720px.
- Corregí un desborde en Automovilismo: el doble carrusel estiraba la página a 5000px.
- **Formato:** dejé solo WebP calidad 88. AVIF a esa calidad pesaba más que el JPG, y además se generaban JPG de respaldo que nadie baja. La carpeta `dist` pasó de **179 MB a 66 MB**.
- `astro check`: 0 errores. Build OK (6 páginas). La consola no muestra errores en ninguna página.

### GitHub
- Repositorio **privado**: https://github.com/franber098/embrague-concordia-web
- Solo la carpeta `web/`. El `.gitignore` excluye `node_modules`, `dist`, `capturas`, `.astro` y `.netlify`.
- No se suben fotos originales: solo las copias de `src/assets/`.

### Pendiente
- **WhatsApp**: sigue el número viejo provisorio. Confirmarlo antes de cualquier deploy público.
- Revisar con Franco los links de `camioneta_1` y `camioneta_con_reinas`, y conseguir una foto de la camioneta en mejor resolución.
- Cargar más productos: hoy hay solo 2.
- Etapa 5: pulido y Lighthouse.
