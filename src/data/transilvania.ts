// Carta de Café Transilvania. NO SE EDITA AQUÍ: está en contenido/transilvania.md
// (guía en docs/CARTA.md). Este archivo solo la lee y la entrega a la página.
import texto from '../../contenido/transilvania.md?raw';
import { leerCarta } from '../lib/carta-md';

export const transilvania = leerCarta(texto, 'contenido/transilvania.md').flatMap((g) => g.secciones);
