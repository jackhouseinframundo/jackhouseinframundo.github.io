// Carta de Café Transilvania. NO SE EDITA AQUÍ: está en contenido/transilvania.md
// (guía en docs/CARTA.md). Este archivo solo la lee y la entrega a la página.
import texto from '../../contenido/transilvania.md?raw';
import { leerCarta } from '../lib/carta-md';
import { imagenesCarta } from './carta';

export const transilvania = leerCarta(texto, 'contenido/transilvania.md', imagenesCarta).flatMap((g) => g.secciones);
