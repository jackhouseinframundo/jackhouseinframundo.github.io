// Datos generales del sitio. Edita aquí horarios, enlaces y textos (guía: docs/DATOS.md).
// La carta y los eventos NO están aquí: van en la carpeta /contenido (guías en docs/CARTA.md y docs/EVENTOS.md).
import textoEventos from '../../contenido/eventos.md?raw';
import { leerEventos } from '../lib/eventos-md';
export type { Evento } from '../lib/eventos-md';

/** Afiches disponibles: todo archivo de imagen dentro de src/assets/afiches/ */
export const afiches = import.meta.glob<{ default: ImageMetadata }>('../assets/afiches/*.{webp,jpg,jpeg,png,avif}', { eager: true });
const nombreArchivo = (ruta: string) => ruta.split('/').pop()!;
export const aficheDe = (nombre: string) =>
  Object.entries(afiches).find(([ruta]) => nombreArchivo(ruta) === nombre)?.[1].default;

export const sitio = {
  nombre: 'Jack House',
  nombreLargo: 'Jack House — Antro Cultural Inframundo',
  conceptos: ['Antro cultural', 'Cultura oscura', 'Alternativa', 'Emergente'],
  descripcion:
    'Antro cultural en Envigado: cocina de cocción lenta by La Cocina de Lecter, coctelería sádica, cerveza Vampírica Bitch y música pesada. Cultura oscura, alternativa y emergente desde 2018.',
  desde: 2018,
  ubicacion: 'Calle de la Buena Mesa · Envigado, Antioquia',
  mapa: 'https://www.google.com/maps/search/?api=1&query=Jack+House+Antro+Cultural+Envigado',
  // WhatsApp de reservas (formato 57XXXXXXXXXX). Vacío = los botones de reservar van al DM de Instagram.
  whatsapp: '573028306385',
  // Usuario de Instagram de Jack House, sin @. Si cambia, basta con cambiarlo aquí: todos los enlaces y textos lo usan.
  instagramUsuario: 'jack_house_antro',
  get instagram() {
    return `https://www.instagram.com/${this.instagramUsuario}/`;
  },
  get instagramDM() {
    return `https://ig.me/m/${this.instagramUsuario}`;
  },
};

export const reservarHref = sitio.whatsapp
  ? `https://wa.me/${sitio.whatsapp}?text=${encodeURIComponent('Hola Jack House, quiero reservar en el Inframundo.')}`
  : sitio.instagramDM;

/** 0 = domingo … 6 = sábado. Horas en formato 24 h; un cierre de 25 significa 1:00 a. m. del día siguiente. */
export const horario: { dia: string; abre?: number; cierra?: number; texto: string }[] = [
  { dia: 'Domingo', abre: 14, cierra: 24, texto: '2:00 p. m. – 12:00 a. m.' },
  { dia: 'Lunes', texto: 'Cerrado · abrimos lunes festivo' },
  { dia: 'Martes', abre: 18, cierra: 24, texto: '6:00 p. m. – 12:00 a. m.' },
  { dia: 'Miércoles', abre: 14, cierra: 24, texto: '2:00 p. m. – 12:00 a. m.' },
  { dia: 'Jueves', abre: 14, cierra: 25, texto: '2:00 p. m. – 1:00 a. m.' },
  { dia: 'Viernes', abre: 14, cierra: 25, texto: '2:00 p. m. – 1:00 a. m.' },
  { dia: 'Sábado', abre: 14, cierra: 25, texto: '2:00 p. m. – 1:00 a. m.' },
];
export const notaHorario = 'Domingo antes de lunes festivo: 2:00 p. m. – 1:00 a. m. Abrimos festivos.';

export const reglas = [
  { t: 'No es un lugar familiar', d: 'No es un lugar para que traigas a tus abuelos ni a tus bebés.' },
  { t: 'No es un restaurante de mantel', d: 'Nuestra cocina es llamativa y de nivel, pero esto es un antro.' },
  { t: 'No pidas cambiar la música', d: 'Ni que le bajen el volumen. Ni que pongan rock menos pesado.' },
  { t: 'Cocción lenta', d: 'No vengas a exigir que salgan rápido los platos. Espera tu turno.' },
];

export const manifiesto = [
  { t: 'Propalestina', d: 'Lo decimos en voz alta, y no lo vamos a callar.' },
  { t: 'Pro diversidad sexual', d: 'Ama a quien ames. Aquí nadie te pide que te escondas.' },
  { t: 'No al racismo', d: 'La sangre es roja en todas las venas.' },
  { t: 'No a la xenofobia', d: 'Para quien llega de lejos, siempre hay una vela encendida.' },
  { t: 'No al machismo', d: 'Quien venga a someter a alguien, que no cruce la puerta.' },
  { t: 'Sí al arte y la libertad', d: 'El grito, la tinta y la guitarra también son plegarias.' },
  { t: 'Sí a los animales', d: 'Los gatos negros y todas las criaturas de la noche son familia.' },
];

/** Eventos de la sección «Rituales». Se editan en contenido/eventos.md */
export const eventos = leerEventos(
  textoEventos,
  'contenido/eventos.md',
  Object.keys(afiches).map(nombreArchivo),
);

export const dominios = [
  {
    id: 'transilvania',
    nombre: 'Café Transilvania',
    rol: 'Coffee shop',
    texto: 'El café del inframundo: tinto, cafés especiales, sándwiches y pan para quienes despiertan cuando el sol se rinde.',
    href: 'transilvania/',
    interno: true,
    logo: 'transilvania',
  },
  {
    id: 'vampirica',
    nombre: 'Vampírica Bitch',
    rol: 'Bukowski Beer',
    texto: 'Cerveza de la casa, sacada de lo más profundo del inframundo, a base de Jack Daniel’s.',
    href: 'https://www.instagram.com/vampiricabitchbukowskibeer/',
    logo: 'vampirica',
  },
  {
    id: 'jason',
    nombre: 'Jason Myers',
    rol: 'Clothing',
    texto: 'Ropa oscura nacida en Envigado, para llevar el inframundo sobre la piel.',
    href: 'https://www.instagram.com/jason.myers666/',
    logo: 'jason-myers',
  },
  {
    id: 'nino',
    nombre: 'Niño Muerto Company',
    rol: 'Estudio creativo',
    texto: 'Branding, fotografía, diseño y proyectos culturales. Dan forma a los universos donde viven las marcas, empezando por este.',
    href: 'https://www.instagram.com/ninomuertoco/',
    logo: 'nino-muerto',
  },
];
