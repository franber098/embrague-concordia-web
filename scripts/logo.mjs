// Genera los íconos y la imagen para redes a partir del isotipo oficial en vector
// (logo-fuentes/isotipo-embrague-concordia.svg: flechas rojas y "e" negra sobre disco blanco).
// Nunca se usa la versión invertida ("e" blanca). Decisión de Franco.
//  - public/favicon.svg (vector, nítido en cualquier pantalla) y public/favicon.png (64px, respaldo);
//  - public/apple-touch-icon.png (180px, fondo blanco);
//  - public/og.jpg (1200×630: foto del hero con el logo de texto en una placa blanca).
// Uso: npm run logo
import sharp from 'sharp';
import path from 'node:path';
import { copyFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const isotipo = path.join(raiz, 'src/assets/logo/isotipo.svg');
const logoTexto = path.join(raiz, 'src/assets/logo/logo-texto.svg');
const publico = (f) => path.join(raiz, 'public', f);

// Rasteriza el SVG a un tamaño exacto (density alta para que salga nítido).
const png = (svg, ancho) => sharp(svg, { density: 600 }).resize({ width: ancho }).png().toBuffer();

// 1. Favicon
await copyFile(isotipo, publico('favicon.svg'));
await sharp(await png(isotipo, 64)).toFile(publico('favicon.png'));

// 2. Apple touch icon: el isotipo con aire sobre blanco (iOS no admite transparencia).
await sharp({ create: { width: 180, height: 180, channels: 3, background: '#ffffff' } })
  .composite([{ input: await png(isotipo, 152), gravity: 'center' }])
  .png()
  .toFile(publico('apple-touch-icon.png'));

// 3. Open Graph: foto del hero a color + placa blanca con el logo de texto abajo a la izquierda.
const [W, H] = [1200, 630];
const foto = await sharp(path.join(raiz, 'src/assets/fotos/hero/operario-plato.jpg'))
  .resize(W, H, { fit: 'cover', position: 'attention' })
  .toBuffer();
const logo = await png(logoTexto, 360);
const { height: altoLogo } = await sharp(logo).metadata();
const [pw, ph] = [360 + 56, altoLogo + 56];
const placa = Buffer.from(`<svg width="${pw}" height="${ph}"><rect width="${pw}" height="${ph}" rx="6" fill="#ffffff"/></svg>`);
const iso = await png(isotipo, 120);
await sharp(foto)
  .composite([
    { input: placa, left: 48, top: H - ph - 48 },
    { input: logo, left: 48 + 28, top: H - ph - 48 + 28 },
    { input: iso, left: W - 120 - 48, top: H - 120 - 48 },
  ])
  .jpeg({ quality: 88, mozjpeg: true })
  .toFile(publico('og.jpg'));

console.log('Listo: favicon.svg, favicon.png, apple-touch-icon.png y og.jpg en public/.');
