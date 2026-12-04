// Carta de Jack House. NO SE EDITA AQUÍ: los platos y precios están en contenido/carta.md
// (guía en docs/CARTA.md). Este archivo solo la lee y la entrega al resto del sitio.
import texto from '../../contenido/carta.md?raw';
import { leerCarta } from '../lib/carta-md';

export { precio, type Plato, type Seccion, type Grupo } from '../lib/carta-md';

/** Fotos opcionales de productos de la carta: cualquier imagen dentro de src/assets/carta/ */
const fotos = import.meta.glob<{ default: ImageMetadata }>('../assets/carta/*.{webp,jpg,jpeg,png,avif}', { eager: true });
const archivo = (ruta: string) => ruta.split('/').pop()!;
export const imagenesCarta = Object.keys(fotos).map(archivo);
export const imagenCarta = (nombre: string) => Object.entries(fotos).find(([ruta]) => archivo(ruta) === nombre)?.[1].default;

/** Grupos de la carta en orden («# Cocina», «# Barra»…). */
export const gruposCarta = leerCarta(texto, 'contenido/carta.md', imagenesCarta);

/** Todas las secciones de todos los grupos, en orden. */
export const todasLasSecciones = gruposCarta.flatMap((g) => g.secciones);

/** Primer grupo (Cocina) y segundo grupo (Barra), por compatibilidad con la portada. */
export const carta = gruposCarta[0]?.secciones ?? [];
export const barra = gruposCarta[1]?.secciones ?? [];
