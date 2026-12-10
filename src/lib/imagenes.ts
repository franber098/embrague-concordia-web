// Busca imágenes por nombre en src/assets. Si el archivo todavía no está (fotos de Instagram, logos de marcas
// o productos que faltan), devuelve undefined y la página muestra un placeholder "pendiente".
// Para sumar una imagen: dejarla en la carpeta de material (04_instagram, 05_marcas_logos, 03_productos_marcas)
// y correr `npm run fotos`.
import type { ImageMetadata } from 'astro';

type Modulos = Record<string, { default: ImageMetadata }>;

const automovilismo = import.meta.glob<{ default: ImageMetadata }>('../assets/automovilismo/*.{jpg,jpeg,png,webp}', { eager: true });
const instagram = import.meta.glob<{ default: ImageMetadata }>('../assets/instagram/*.{jpg,jpeg,png,webp}', { eager: true });
const marcas = import.meta.glob<{ default: ImageMetadata }>('../assets/marcas/*.{jpg,jpeg,png,webp}', { eager: true });
const productos = import.meta.glob<{ default: ImageMetadata }>('../assets/productos/*.{jpg,jpeg,png,webp}', { eager: true });

/** Busca por nombre de archivo, con o sin extensión. */
function buscar(modulos: Modulos, nombre: string): ImageMetadata | undefined {
  const sinExt = nombre.replace(/\.(jpe?g|png|webp)$/i, '').toLowerCase();
  for (const [ruta, mod] of Object.entries(modulos)) {
    const archivo = ruta.split('/').pop()!.toLowerCase();
    if (archivo === nombre.toLowerCase() || archivo.replace(/\.(jpe?g|png|webp)$/i, '') === sinExt) return mod.default;
  }
  return undefined;
}

export const fotoAutomovilismo = (nombre: string) => buscar(automovilismo, nombre);
export const fotoInstagram = (nombre: string) => buscar(instagram, nombre);
export const logoMarca = (slug: string) => buscar(marcas, slug);
export const fotoProducto = (nombre: string) => buscar(productos, nombre);

/** La primera foto de Instagram que exista de una lista de candidatas. */
export const primeraFotoInstagram = (nombres: string[]) =>
  nombres.map(fotoInstagram).find((f): f is ImageMetadata => Boolean(f));

/** Las fotos de época (Facebook) miden ≤960px: nunca mostrarlas más grandes que eso. */
export const esFotoDeEpoca = (img: ImageMetadata) => img.width <= 1200;
