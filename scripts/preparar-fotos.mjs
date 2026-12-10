// Copia a src/assets/ SOLO lo que usa la web. Las fuentes están en la carpeta de arriba (EMBRAGUE/).
// Uso: npm run fotos
//
// Reglas de calidad (decisión de Franco):
//  - Fotos actuales (DSC_, IMG_): se toman de los ORIGINALES de alta resolución y se guardan a 2400px
//    con calidad 92. Es la única compresión intermedia; Astro genera las variantes finales (calidad 88).
//  - Fotos de automovilismo (Facebook, ≤960px), Instagram, logos de marcas y productos: se COPIAN TAL CUAL,
//    sin recomprimir. Nunca se agrandan.
import sharp from 'sharp';
import { mkdir, copyFile, readdir, access, readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const material = path.resolve(raiz, '..');
const assets = path.join(raiz, 'src/assets');
const TALLER = '01_fotos_originales/taller';

const existe = (p) => access(p).then(() => true, () => false);
let faltan = 0;

/** Fotos actuales: [archivo original en 01_fotos_originales/taller, destino en src/assets/fotos] */
const actuales = [
  ['DSC_0747.JPG', 'hero/operario-plato.jpg'],
  ['DSC_0840.JPG', 'familia/duenos-de-frente.jpg'],
  ['DSC_0838.JPG', 'familia/duenos-pared-discos.jpg'],
  ['DSC_0845.JPG', 'familia/mostrador.jpg'],
  ['IMG_20210505_101631432.jpg', 'familia/equipo-2021.jpg'],
  ['DSC_0868.JPG', 'familia/chico-yunque.jpg'],
  ['DSC_0871.JPG', 'familia/chico-yunque-risa.jpg'],
  ['DSC_0872.JPG', 'familia/chico-pasillo.jpg'],
  ['IMG_2753.JPG', 'oficio/banco-de-trabajo.jpg'],
  ['IMG_2710.JPG', 'oficio/armando-disco.jpg'],
  ['DSC_0659.JPG', 'oficio/dos-senores.jpg'],
  ['DSC_0663.JPG', 'oficio/manos-prensa.jpg'],
  ['IMG_2740.JPG', 'oficio/remachando-pastillas.jpg'],
  ['DSC_0681.JPG', 'oficio/remera-45-anios.jpg'],
  ['DSC_0851.JPG', 'detalles/banco-morsa.jpg'],
  ['DSC_0848.JPG', 'productos/stock-corven.jpg'],
  ['DSC_0836.JPG', 'contacto/fachada.jpg'],
];

for (const [origen, salida] of actuales) {
  const src = path.join(material, TALLER, origen);
  const out = path.join(assets, 'fotos', salida);
  if (!(await existe(src))) { console.warn(`FALTA: ${TALLER}/${origen}`); faltan++; continue; }
  if (await existe(out)) continue; // ya está: no se vuelve a comprimir
  await mkdir(path.dirname(out), { recursive: true });
  await sharp(src)
    .rotate()
    .resize({ width: 2400, height: 2400, fit: 'inside', withoutEnlargement: true })
    .jpeg({ quality: 92, mozjpeg: true, chromaSubsampling: '4:4:4' })
    .toFile(out);
  console.log(`ok  fotos/${salida}`);
}

/** Copia sin recomprimir. */
async function copiar(src, out) {
  await mkdir(path.dirname(out), { recursive: true });
  if (await existe(out)) return false;
  await copyFile(src, out);
  return true;
}

// ---------- Automovilismo: todas, sin duplicados ----------
// Duplicados exactos (mismo archivo): se detectan por hash.
// Misma foto en menor resolución (mismo código de Facebook, versión _n chica): se descartan a mano.
const MISMA_FOTO_MAS_CHICA = new Set([
  '12798902_587667538048080_6637642933434862820_n.jpg', // = 10263972 (_o, más grande)
  '12801517_587667438048090_8870292325635063964_n.jpg', // = 12748146 (_o, más grande)
  '12805699_587687388046095_4177319461561955144_n.jpg', // = PHOTO-2021-05-20-08-32-12 (1).jpg (buggy n°10)
]);
const dirAuto = path.join(material, '01_fotos_originales/automovilismo');
const vistos = new Map();
const descartadas = [];
let copiadasAuto = 0;
for (const f of (await readdir(dirAuto)).filter((f) => /\.jpe?g$/i.test(f)).sort()) {
  if (MISMA_FOTO_MAS_CHICA.has(f)) { descartadas.push(`${f} (misma foto, más chica)`); continue; }
  const hash = createHash('md5').update(await readFile(path.join(dirAuto, f))).digest('hex');
  if (vistos.has(hash)) { descartadas.push(`${f} (idéntica a ${vistos.get(hash)})`); continue; }
  vistos.set(hash, f);
  // Nombre corto: el primer número de Facebook. Dos fotos distintas empiezan con 12805666: se les suma un trozo más.
  const NOMBRES_WHATSAPP = {
    'PHOTO-2021-05-20-08-32-12 (1).jpg': 'whatsapp-buggy-10.jpg',
    'PHOTO-2021-05-20-08-32-12_1.jpg': 'whatsapp-dos-hermanos.jpg',
  };
  const partes = f.split('_');
  const nombre = NOMBRES_WHATSAPP[f] ?? (partes[0] === '12805666' ? `12805666-${partes[1].slice(0, 7)}.jpg` : `${partes[0]}.jpg`);
  if (await copiar(path.join(dirAuto, f), path.join(assets, 'automovilismo', nombre))) copiadasAuto++;
}
console.log(`automovilismo: ${vistos.size} fotos únicas (${copiadasAuto} copiadas ahora), ${descartadas.length} descartadas:`);
descartadas.forEach((d) => console.log(`   - ${d}`));

// ---------- Placas de marcas ----------
// Las placas de la web vieja (LUK, IAR, Valeo, BMR-THE, Taranto, Castellano) se usan tal cual.
// DBH, Sachs y Corven vienen como logo suelto: se montan en una placa del mismo tamaño y rojo,
// SIN redibujar ni recolorear el logo. 'directo' = sobre el rojo; 'panel' = dentro de un recuadro blanco
// (para logos oscuros o azules que no se leen sobre rojo).
const PLACA = { dbh: 'directo', sachs: 'panel', corven: 'panel' };
const ROJO_PLACA = '#a12a2b'; // promedio del fondo de las placas de la web vieja
async function armarPlaca(src, out, modo) {
  const [W, H] = [2948, 1020];
  const logo = await sharp(src, { density: 300 })
    .resize({ width: modo === 'panel' ? 1800 : 2000, height: modo === 'panel' ? 500 : 560, fit: 'inside' })
    .toBuffer({ resolveWithObject: true });
  const capas = [];
  if (modo === 'panel') {
    const [pw, ph] = [Math.max(logo.info.width + 360, 2100), 740];
    const panel = Buffer.from(`<svg width="${pw}" height="${ph}"><rect width="${pw}" height="${ph}" rx="36" fill="#ffffff"/></svg>`);
    capas.push({ input: panel, left: Math.round((W - pw) / 2), top: Math.round((H - ph) / 2) });
  }
  capas.push({ input: logo.data, left: Math.round((W - logo.info.width) / 2), top: Math.round((H - logo.info.height) / 2) });
  await mkdir(path.dirname(out), { recursive: true });
  await sharp({ create: { width: W, height: H, channels: 3, background: ROJO_PLACA } }).composite(capas).png().toFile(out);
}

// ---------- Instagram, logos de marcas y productos: lo que haya en cada carpeta ----------
const carpetas = [
  // [carpeta, prefijo a quitar, destino]
  ['04_instagram', 'EC__instagram__', 'instagram'],
  ['05_marcas_logos', 'EC__marca-logo__', 'marcas'],
  ['03_productos_marcas', 'EC__', 'productos'],
];
for (const [carpeta, prefijo, destino] of carpetas) {
  const dir = path.join(material, carpeta);
  if (!(await existe(dir))) { console.warn(`FALTA la carpeta ${carpeta}`); continue; }
  const archivos = (await readdir(dir)).filter((f) => f.startsWith(prefijo) && /\.(jpe?g|png|webp|svg)$/i.test(f));
  for (const f of archivos) {
    const nombre = f.slice(prefijo.length).toLowerCase();
    const slug = nombre.replace(/\.\w+$/, '');
    if (destino === 'marcas' && PLACA[slug]) {
      // Logo suelto (sitio oficial / Wikimedia): se monta sin tocarlo en una placa igual a las de la web vieja.
      const out = path.join(assets, 'marcas', `${slug}.png`);
      if (await existe(out)) continue;
      await armarPlaca(path.join(dir, f), out, PLACA[slug]);
      console.log(`ok  marcas/${slug}.png (placa armada)`);
      continue;
    }
    if (await copiar(path.join(dir, f), path.join(assets, destino, nombre))) console.log(`ok  ${destino}/${nombre}`);
  }
  console.log(`${carpeta}: ${archivos.length} archivo(s)`);
}

console.log(faltan ? `\n${faltan} foto(s) faltan.` : '\nListo.');
