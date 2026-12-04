// Datos generales del sitio. Edita aquí horarios, enlaces y textos.

export const sitio = {
  nombre: 'Jack House',
  nombreLargo: 'Jack House — Antro Cultural Inframundo',
  lema: 'Buena comida para malas ideas',
  descripcion:
    'Antro cultural en Envigado: cocina de cocción lenta by La Cocina de Lecter, coctelería sádica, cerveza Vampírica Bitch y música pesada. Cultura oscura, alternativa y emergente desde 2018.',
  desde: 2018,
  ubicacion: 'Calle de la Buena Mesa · Envigado, Antioquia',
  mapa: 'https://www.google.com/maps/search/?api=1&query=Jack+House+Antro+Cultural+Envigado',
  // TODO: cuando haya número de WhatsApp, cámbialo aquí (formato 57XXXXXXXXXX) y el botón de reservar lo usará.
  whatsapp: '',
  instagram: 'https://www.instagram.com/jackhouseinframundo/',
  instagramDM: 'https://ig.me/m/jackhouseinframundo',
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
  { t: 'Propalestina', d: 'Y lo decimos duro, sin pena.' },
  { t: 'Pro diversidad sexual', d: 'Venga como sea y con quien quiera. Al que le moleste, la puerta es bien ancha.' },
  { t: 'No al racismo', d: 'Aquí nadie le mira el color a nadie. Bueno, solo al vino.' },
  { t: 'No a la xenofobia', d: 'Venga de donde venga, aquí tiene mesa.' },
  { t: 'No al machismo', d: 'El que se ponga faltón con alguien, se va. Así de sencillo.' },
  { t: 'Sí al arte y la libertad', d: 'Pinte, toque, grite, baile. Pa’ eso está el antro.' },
  { t: 'Sí a los animales', d: 'Los de cuatro patas también son de la casa.' },
];

export type Evento = { titulo: string; fecha: string; lema?: string; detalle: string[]; afiche?: string };
// Fecha en formato AAAA-MM-DD. Un evento se oculta solo al día siguiente de su fecha.
export const eventos: Evento[] = [
  {
    titulo: 'La Candelada del Diablo',
    fecha: '2026-12-05',
    lema: 'Las brujas no arden. Los malditos sí.',
    detalle: ['Banda en vivo: Paralel — rock clásico en inglés', 'Cumbia dark en vivo, diciembrina y melancólica'],
    afiche: 'afiche-candelada',
  },
];

export const dominios = [
  {
    id: 'transilvania',
    nombre: 'Café Transilvania',
    rol: 'Coffee shop',
    texto: 'El cafecito del antro: tinto, cafés especiales, sánduches y pan, pa’ los que se levantan cuando ya está oscureciendo.',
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
    texto: 'Ropa oscura hecha en Envigado, pa’ que el inframundo se le note también en la calle.',
    href: 'https://www.instagram.com/jason.myers666/',
    logo: 'jason-myers',
  },
  {
    id: 'nino',
    nombre: 'Niño Muerto Company',
    rol: 'Estudio creativo',
    texto: 'Branding, foto, diseño y proyectos culturales. Le inventan el universo a las marcas, empezando por esta.',
    href: 'https://www.instagram.com/ninomuertoco/',
    logo: 'nino-muerto',
  },
];
