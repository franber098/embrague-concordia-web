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

## Etapa 4 — Animaciones nuevas elegidas por Franco (10/12/2026)

Franco quería la web más dinámica sin perder lo tradicional y eligió 4 animaciones, inspiradas en Graza, Farm Minerals y Lightship (vistas en Mobbin). Todas son lentas, y las que dependen de entrar en pantalla pasan una sola vez. Con "reducir movimiento" quedan todas quietas. No hay scroll secuestrado ni smooth-scroll, y **no usé GSAP**: alcanzó con CSS, IntersectionObserver y un script chico.

### 1. Franja de datos que corre
- Es una tira negra de 32px debajo del header blanco, en todo el sitio. Es parte del header, así que también queda pegada arriba.
- **Textos sacados de `negocio.ts`** (nada inventado): "Alvear 975 · Concordia, Entre Ríos", los horarios abreviados, "Desde 1971", "Especialistas en embragues" y "Consultas por WhatsApp". Los separa un mini disco rojo.
- **Movimiento:** de derecha a izquierda, una vuelta en 50 segundos. Para que no salte al reiniciar hay dos mitades iguales; Playwright midió las dos en 2331px exactos. Se frena con el mouse encima y con un toque en el celular.
- **Lectores de pantalla:** leen el texto una sola vez; las copias del loop van ocultas.
- Archivos: `FranjaDatos.astro` (nuevo) y `Header.astro`. Además, `--alto-franja` y `--alto-arriba` en `tokens.css`, que ajustan el alto del hero, el `scroll-padding` y el panel de Productos.

### 2. Títulos que aparecen palabra por palabra
- Aplica a todos los h2 y a los títulos grandes de inicio, nosotros y automovilismo.
- Cada palabra entra con fade y una subida chica (0,35em), en 500ms y con 75ms entre palabra y palabra.
- **Accesibilidad y SEO:** el título completo sigue estando como texto normal para lectores de pantalla y buscadores. Las palabras animadas son una copia oculta para ellos.
- Sin JavaScript o con movimiento reducido, el título se ve normal. El título del hero tiene un seguro: si el script fallara, igual aparece a los 1,5 segundos.
- Archivos: `src/scripts/titulos.ts` (nuevo), `base.css` y `Base.astro`.

### 3. Collage de fotos a distinta velocidad
- **/nosotros, tres generaciones.** Las fotos de época quedan algo torcidas y a distinta altura, como pegadas en un álbum. "Hoy" pasa a una grilla de 12 columnas con tamaños y alturas distintas, y "La generación nueva" queda desfasada.
- **/automovilismo.** El bloque de los Fiat 600 pasa a ser un collage: fotos de época con marco, tamaños distintos y giros leves, nunca más grandes que su tamaño real.
- **Movimiento:** al hacer scroll, cada foto va un poco más rápido o más lento que la página. Las velocidades van de −0,1 a +0,12 y el desplazamiento máximo es de 40px; Playwright midió como mucho 39,96px.
- **Cómo funciona:** el navegador lo hace solo con CSS (`animation-timeline: view()`), sin JavaScript en cada scroll. Para navegadores que todavía no lo soportan hay un respaldo (`profundidad.ts`).
- Solo en pantallas de 768px o más. En celular, las fotos quedan quietas en una grilla de dos columnas.
- El visor de fotos sigue abriendo al tocarlas (probado).
- **Problemas que aparecieron y arreglé:**
  - El carrusel ya usaba el atributo `data-velocidad`, así que el mío pasó a llamarse `data-profundidad`.
  - El minificador metía `animation-timeline` adentro del atajo `animation`, y el navegador lo descartaba. Va en una regla aparte.

### 4. El disco que acompaña el scroll (solo inicio, escritorio ≥1024px)
- **Disco nuevo, dibujo propio, sin copiar ningún logo:** forros negros con remaches, chapa roja, seis resortes y centro estriado (`DiscoSvg.astro`). Se usa en el hero, en el disco que viaja y como separador de la franja.
- **Recorrido:**
  - Arranca donde estaba el disco del hero.
  - Al bajar, se va en diagonal al margen derecho.
  - Baja con la página girando según el scroll (una vuelta cada 700px) y cruza la tira del taller y la franja negra.
  - Se apoya en la franja roja de marcas, a la altura del título, y ahí queda quieto.
- **Que no tape nada:** viaja por el margen derecho, y si el margen es angosto el disco se achica (en 1024px mide 32px). Playwright lo revisó cada 40px de scroll en 1024, 1280, 1440 y 1920: no toca textos, botones ni flechas, y al final queda a unos 370px del final del texto del título.
- **Fluido:** en cada cuadro solo cambia `transform`. Las medidas se toman al cargar y al cambiar el tamaño de la ventana.
- En celular, tablet o con movimiento reducido no aparece y queda el disco chico del hero, como antes.
- Archivos: `DiscoViajero.astro` y `DiscoSvg.astro` (nuevos), `DiscoScroll.astro` e `index.astro`.

### Verificación con Playwright
- **390 y 1440px, las 5 páginas:** sin errores en consola y sin scroll horizontal. Los títulos aparecen todos al bajar (4 en inicio, 4 en nosotros, 8 en automovilismo). La franja se frena con hover y con toque.
- **Movimiento reducido, 390 y 1440:**
  - la franja queda quieta en "Alvear 975 · Concordia, Entre Ríos";
  - los títulos se ven completos y sin partir;
  - el disco del hero queda quieto y no aparece el que viaja;
  - el collage queda quieto y no hay fotos escondidas.
- Capturas en `capturas/e4_*`:
  - inicio en varios puntos del scroll: `e4_inicio_1440_0` a `_2700`;
  - celular: `e4_*_390_*`;
  - collages: `e4_nosotros_1440_collage_*` y `e4_auto_1440_collage_*`;
  - movimiento reducido: `e4_reducido_*`.

### Lighthouse móvil (build + preview)

**Puntajes:**

| Página | Performance | Accesibilidad |
|---|---|---|
| Inicio | 87 | 100 |
| Nosotros | 80 | 100 |
| Automovilismo | 93 | 100 |
| Productos | 97 | 98 |
| Contacto | 100 | 100 |

**Antes de tocar nada.** Comparé con la versión anterior (el último commit, sin las animaciones): inicio ya daba **79–80**. **Las animaciones no bajaron el puntaje.** Las páginas simples, que también tienen la franja y los títulos, dan 97–100.

**Lo que mejoré:**
- **Hero sin `decoding="sync"`.** Obligaba a decodificar la foto de 2400px antes de pintar.
- **Recorte vertical del hero para celular** (prop `vertical`). En un celular parado se ve solo el centro de la foto, pero se bajaba el archivo apaisado entero de 2400px (471 KB en /nosotros). Ahora baja un recorte 9:16 de 900px: 100 KB en inicio y 215 KB en nosotros, con la misma nitidez (2,16 píxeles por punto a 2x).
- **Mapa de Google** (460 KB). Se cargaba al abrir la página aunque esté al final, porque el `loading="lazy"` del navegador igual lo bajaba. Ahora se carga cuando falta poco para verlo. Sin JavaScript se usa un mapa normal dentro de `<noscript>`.

**Lo que queda.** Inicio y nosotros siguen por debajo de 90. Lo que pesa es una tarea larga de cálculo de estilos al cargar, que ya estaba antes. Además, la compu tenía poca memoria durante las pruebas y eso infla los tiempos. Conviene medir de nuevo en la etapa 5 con PageSpeed Insights sobre el sitio publicado.

### Otros
- El servidor de desarrollo viejo seguía prendido aunque el sistema avisó que lo había frenado: lo apagué. Las pruebas finales se hicieron sobre el build.

### Pendiente
- Lighthouse ≥90 en inicio y nosotros (etapa 5).
- La foto de apertura de /nosotros dice "la pareja de dueños", pero en celular el recorte muestra solo a la señora. Esto ya pasaba antes. ¿Elegir otro encuadre u otra foto?
- Lo pendiente de la etapa 3 sigue igual: WhatsApp, camioneta y productos.

## Urgente — "La página está rota" (diagnóstico, 10/12/2026)

Franco abrió la página y vio imágenes que no cargaban, y al ir al Inicio "se rompía todo".

### Qué pasó
**El código y las fotos estaban bien.** No faltaba ningún archivo. El problema fue **cómo se estaba abriendo la página**. Hay tres causas posibles, y las tres dan exactamente ese síntoma:

1. **No había ningún servidor prendido.** Al terminar la etapa 4 apagué todos los servidores de prueba que había prendido. Sin servidor, `localhost` no responde y ningún link funciona.
2. **Una pestaña vieja de la vista previa.** Durante la etapa 4 regeneré `dist` varias veces. Cada build les pone a las fotos un nombre nuevo (por ejemplo, `operario-plato.65loWbSo_1jiuY1.webp`) y borra los viejos. Una pestaña abierta antes del último build sigue pidiendo los nombres viejos, y esas fotos ya no existen.
3. **Abrir `dist/index.html` con doble clic.** La página queda abierta como archivo (`file:///…`) y no desde un servidor. Lo reproduje con Playwright:
   - 10 de 39 imágenes rotas;
   - la página sin estilos;
   - el menú lleva a una página de error, porque "/" apunta a la raíz del disco C: y no a la web.

   Captura: `capturas/diagnostico_abierto_como_archivo.png`.

### Lo que revisé
- **Git:** no hay archivos borrados. Solo hay un commit (`ded4f2e`) y los cambios sin subir de la etapa 4.
- **Carpetas `fotos/historia` y `fotos/instagram`:**
  - `src/assets/fotos/historia` existió solo en la primera etapa. Después esas fotos pasaron a `src/assets/automovilismo` y ningún código la usa.
  - Las fotos de Instagram **siempre estuvieron en `src/assets/instagram`**, fuera de `fotos`. Ahí están las 13.
  - No hizo falta restaurar nada ni correr `npm run fotos`.
- **Imágenes:** los 21 imports de imágenes en `src/` apuntan a archivos que existen. Las 61 fotos de automovilismo que se piden por nombre están todas.
- **Build y tipos:** `npm run build` sin errores (6 páginas) y `astro check` con 0 errores.
- **Playwright, 5 páginas a 390 y 1440px, en desarrollo y en vista previa:**
  - todas responden 200;
  - **0 imágenes rotas** (`naturalWidth = 0`) y **0 errores en consola**.
  - La única imagen "vacía" es la del visor de fotos, que se llena recién al tocar una foto. No es un error.
- **Links:** probé todos los del menú, el logo, el footer, los botones y las anclas (`/#taller`, `#contenido`). También navegué con clicks reales por el menú: Inicio → Nosotros → Productos → Automovilismo → Contacto → Inicio. Funcionan todos.
- Capturas: `capturas/arreglo_*_390.png` y `capturas/arreglo_*_1440.png`.

### Cómo ver la página
- **Mientras se trabaja:** `npm run dev` dentro de `web/` y abrir **http://localhost:4321/**. Se actualiza sola con cada cambio. Si se cierra la terminal, se apaga.
- **Para ver la versión final:** `npm run build` y después `npm run preview`, y abrir la dirección que muestra (normalmente **http://localhost:4321/**). La terminal tiene que quedar abierta.
  - Para dejarla prendida sin depender de esta terminal, abrir una ventana aparte de PowerShell en la carpeta `web` y correr ahí `npm run preview`.
- **Nunca abrir `dist/index.html` con doble clic:** el sitio necesita un servidor.
- **Después de cada `npm run build`, recargar la pestaña** (Ctrl+F5).

### Cambios de código
- Ninguno: no había nada roto en el código.

## Cambios de Franco: el disco sigue hasta el footer y sponsors sin tarjetas vacías (11/12/2026)

### 1. El disco que viaja ahora sigue hasta el footer (escritorio, `DiscoViajero.astro`)
**Recorrido nuevo:**
1. Sale del hero y se corre en diagonal al carril del margen derecho.
2. Baja girando por la tira del taller.
3. Se mete en la franja roja de marcas, junto al título, y queda quieto 220px de scroll.
4. Sale de ahí y vuelve al carril, agrandándose.
5. Baja girando por "Dónde estamos".
6. Se apoya en el footer, abajo a la derecha, debajo de los textos de la última columna y alineado con el borde del contenido. Ahí queda quieto y deja de girar.

**Decisiones:**
- **Más grande en el segundo tramo, hasta 80px**, según el margen libre de cada pantalla:
  - a 1440 y 1920 hay lugar y mide 80px;
  - a 1280 el margen libre es de solo 47px, así que en el carril mide 37px para no pisar la foto de la camioneta ni los datos de contacto, y crece a 80px recién al apoyarse en el footer.
- **Al salir de marcas pasa por detrás del carrusel de logos**, para no tapar ninguna marca.
- **Al llegar al footer lo hace en dos pasos:** primero baja por el carril hasta quedar debajo de los textos, y recién ahí se corre hacia adentro. Así no roza "embragueconcordia71@gmail.com" ni "Instagram".
- **El elemento mide 80px y se achica con `scale`**, en vez de agrandarse desde 56px: así se ve nítido cuando es grande.
- **Arreglo de paso:** las flechas de los carruseles (por ejemplo, las de la tira del taller) quedaban más a la derecha que el resto del contenido y el disco pasaba por encima. Ahora están alineadas con el borde del contenido (`Carrusel.astro`), lo que también queda más prolijo.
- Sigue usando solo `transform` en cada cuadro. En celular, tablet o con movimiento reducido no cambia nada.

**Verificación con Playwright (1024, 1280, 1440 y 1920):**
- Barrido cada 20px de scroll, de arriba hasta el final: **0 roces** con textos, botones, fotos o el mapa, y ningún logo tapado.
- Solo quedan afuera de esa revisión las fotos que van de borde a borde (hero, tira del taller y foto grande de marcas), que el recorrido cruza por definición.
- Capturas: `capturas/disco2_{1440|1280}_{hero|llegaMarcas|saleMarcas|bajando|footer}.png`.

### 2. Sponsors sin tarjetas vacías (`/automovilismo`)
- Saqué por completo "TC2000 en Concordia" y "Equipo de fútbol" de `sponsors.ts`, junto con el campo `pendiente` y su "Info pendiente". Quedan 5 tarjetas.
- **Grilla sin huecos:**
  - en escritorio, 3 arriba y 2 abajo; las 2 de abajo son más anchas y horizontales (foto a la izquierda, texto a la derecha), porque sus fotos son verticales y estiradas quedaban enormes;
  - en tablet, 2 + 2 + 1 a lo ancho;
  - en celular, una debajo de la otra.
- Funciona con cualquier cantidad de tarjetas.
- Capturas: `capturas/sponsors_1440_grilla.png`, `sponsors_800.png` y `sponsors_390.png`.

---

## Cambio de Astro a HTML común (diciembre 2026)

### Por qué
Franco quiere poder abrir los archivos y cambiar cosas él mismo, sin instalar nada ni "compilar".
Con Astro, cada página se armaba a partir de muchos componentes y había que correr un programa para generar la página final.
Ahora la página **es** directamente lo que está en la carpeta: se edita un `.html`, se sube a GitHub y listo.

### Dónde quedó la versión Astro
En la rama **`version-astro`** del repositorio (https://github.com/franber098/embrague-concordia-web/tree/version-astro).
Tiene todo: componentes, scripts para achicar fotos, logos en vector (`logo-fuentes/`), etc. Si algún día se quiere volver, está ahí.

### Cómo se hizo
1. Se generó el sitio con Astro en modo "un archivo por página" (`automovilismo.html` en vez de `automovilismo/index.html`).
2. Un script tomó esas páginas y:
   - las dejó **legibles** (con sangría, sin comprimir) y con comentarios en español marcando las partes (`<!-- HEADER -->`, `<!-- FOOTER -->`…);
   - sacó todas las marcas internas de Astro (`data-astro-cid-…`) y los nombres raros de clases;
   - armó el CSS a partir de los archivos originales, **con sus comentarios**: `css/estilos.css` (lo común) + uno por página;
   - pasó cada script a un archivo de `js/` con nombre claro (menú, franja, títulos, disco, carrusel, collage, productos, lightbox, mapa, contador, aparecer);
   - renombró las 520 imágenes con nombres legibles (`img/fotos/hero-operario-plato-1280.webp`) — **mismos archivos y misma calidad** que antes;
   - copió solo las tipografías `.woff2`;
   - cambió todas las rutas a **relativas** (`nosotros.html`, `img/…`, `css/…`): ya no hay `/embrague-concordia-web` en ningún link.
3. Se borró de `main` todo lo de Astro (`src/`, `public/`, `scripts/`, `astro.config.mjs`, `package.json`, `tsconfig.json`, `netlify.toml`) y el workflow de GitHub Actions (no hace falta: GitHub Pages publica la rama `main` tal cual).
4. `404.html` tiene una sola excepción a las rutas relativas: un `<base>` con la dirección del sitio publicado, porque GitHub la muestra en cualquier dirección que no existe (por ejemplo `.../a/b/c`) y sin eso no encontraría los estilos ni las fotos.
5. Se agregó `.nojekyll` (para que GitHub no toque nada) y un `README.md` que explica qué hay en cada carpeta.

### Cómo se verificó
- Comparación automática elemento por elemento (posición, tamaño, colores, letras…) entre la versión Astro y la HTML, en las 6 páginas a 390 y 1440 px: **idénticas**
  (la única diferencia era el link "activo" del menú, que se corrigió).
- El disco que viaja queda en la misma posición que antes en cada punto del scroll.
- Funcionan: franja que corre, títulos palabra por palabra, collage, carruseles, lightbox, mapa diferido, contador, menú del celular,
  buscador y filtro por marca (incluido `productos.html?marca=luk`).
- 0 errores en consola, 0 imágenes rotas, 0 archivos faltantes, todos los links internos responden.

### Cómo editar ahora (qué archivo tocar)
| Quiero cambiar… | Archivo |
|---|---|
| Un texto de una página | el `.html` de esa página |
| El menú, la franja de datos o el footer | **los 6 `.html`** (están repetidos; usar "buscar y reemplazar en todos") |
| El número de WhatsApp | los 6 `.html`: buscar `wa.me/5493454284472` |
| Colores, tipografías, medidas | `css/estilos.css`, sección TOKENS |
| El diseño de una página | `css/inicio.css`, `nosotros.css`, `productos.css` o `automovilismo.css` |
| Una animación | el archivo de `js/` con su nombre |
| Una foto | `img/…` (y el nombre en el `.html`) |

Para probar en la compu: `npx serve .` dentro de la carpeta y abrir la dirección que muestra. **No** abrir con doble clic.

### Pendiente
- **WhatsApp:** los botones siguen apuntando al número viejo (hackeado). Cambiarlo en las 6 páginas apenas haya número nuevo.
