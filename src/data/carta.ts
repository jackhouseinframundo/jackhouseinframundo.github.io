// Carta de Jack House — Antro Cultural Inframundo · by La Cocina de Lecter
// Transcrita de las cartas publicadas por el local. Precios en pesos colombianos (COP).
// Para cambiar un precio o un plato, edita este archivo: la web se reconstruye sola al subir el cambio.

export type Plato = {
  nombre: string;
  descripcion?: string;
  precio?: number;
  /** Texto corto sobre el precio, p. ej. "Entre 800 gr y 950 gr" */
  porcion?: string;
  notas?: string[];
  extras?: { nombre: string; precio: number }[];
  destacado?: boolean;
};

export type Seccion = {
  id: string;
  titulo: string;
  lema?: string;
  intro?: string;
  platos: Plato[];
  pie?: string;
};

export const carta: Seccion[] = [
  {
    id: 'carnes',
    titulo: 'Carnes',
    lema: 'Fuego · Costillas · Pecado',
    intro: 'Cocción lenta. Aquí nada sale rápido: espera tu turno.',
    platos: [
      {
        nombre: 'Costillas del diablo',
        descripcion:
          'Corte largo, desde la espina (caimán). Cocción lenta de 14 a 16 horas. Bañadas en una salsa hecha en nuestra cocina a base de bourbon, estilo BBQ. Ahumadas y flameadas en madera de Jack N°7.',
        porcion: 'Entre 800 y 950 gr',
        precio: 79900,
        notas: ['Incluye acompañante'],
        destacado: true,
      },
      {
        nombre: 'Codillo eslavo',
        descripcion:
          'Codillo de cerdo en cocción lenta de 12 a 14 horas. Su salsa, un fondo de su propia cocción. Inolvidable.',
        porcion: 'Entre 500 y 600 gr',
        precio: 75000,
        notas: ['Incluye acompañante'],
        destacado: true,
      },
      {
        nombre: 'Solomito antro',
        descripcion: 'Corte de solomito en cocción lenta, jugoso y tierno.',
        porcion: 'Entre 250 y 300 gr',
        precio: 59900,
        notas: ['Incluye acompañante'],
        extras: [
          { nombre: 'Crema bourbon', precio: 6000 },
          { nombre: 'Demi glace', precio: 6000 },
        ],
      },
      {
        nombre: 'Chata parrillera',
        descripcion:
          'Corte de res jugoso, sellado a la parrilla, con un equilibrio perfecto entre suavidad y carácter.',
        porcion: 'Entre 300 y 350 gr',
        precio: 59900,
        notas: ['Incluye acompañante'],
        extras: [
          { nombre: 'Salsa de vino, arándanos y cereza negra', precio: 6000 },
          { nombre: 'Salsa picante Jack', precio: 4000 },
        ],
      },
    ],
  },
  {
    id: 'hamburguesas',
    titulo: 'Hamburguesas',
    lema: 'Carne · Fuego · Exceso',
    platos: [
      {
        nombre: 'Hannibal original',
        descripcion:
          '2 carnes de 200 gr, doble tocino crispy al estilo del antro, jamón en salsa teriyaki, doble mozzarella, cheddar de bloque real, tomate cherry confitado. BBQ a base de bourbon. Letal.',
        precio: 55000,
        destacado: true,
      },
      {
        nombre: 'Hannibal sencilla',
        descripcion:
          'Una carne, mozzarella, cheddar, tocino sencillo, jamón en salsa teriyaki, tomate frito confitado. BBQ a base de bourbon.',
        precio: 48000,
      },
      {
        nombre: 'Texas Cheese Saw Masacre',
        descripcion:
          '1 carne de 200 gr, tocino crispy del antro, cebolla al horno, cheddar de bloque, pepinillos, mayonesa de chipotle.',
        precio: 48000,
      },
      {
        nombre: 'Morgana',
        descripcion:
          '1 carne de 200 gr, pulled rib, cheddar de bloque, tocino crispy del antro. En una salsa mayonesa de búfalo. Brutal.',
        precio: 48000,
      },
      {
        nombre: 'Amaranta Hank',
        descripcion: '1 carne de 200 gr, triple tocino, una mayonesa a base de chipotle y relish.',
        precio: 48000,
      },
    ],
  },
  {
    id: 'especiales',
    titulo: 'Especiales de Lecter',
    lema: 'Interpretaciones oscuras',
    platos: [
      {
        nombre: 'Texas Chainsaw Ramen',
        descripcion:
          'Un caldo profundo y aromático a base de jengibre, cebolla y champiñones. Fideos bañados en esta preparación, con tocino caramelizado, huevo, un toque de cilantro y maní que aporta un contraste crujiente. Intensa, ligeramente dulce y con el carácter brutalista del inframundo.',
        precio: 55000,
        notas: ['Contiene maní'],
        destacado: true,
      },
      {
        nombre: 'Papas Pulp Fiction',
        descripcion:
          'Papas o nachos con tocino crispy, gratinados en mozzarella, sobre una cama de pulled ribs, cubos de queso frito, guacamole y sour cream.',
        precio: 48000,
      },
      {
        nombre: 'La Bruja Bien Perra',
        descripcion:
          'Papas casco doradas y especiadas, coronadas con pico de gallo fresco, con guacamole y mayonesa artesanal.',
        precio: 45900,
      },
    ],
  },
  {
    id: 'entradas',
    titulo: 'Entradas',
    platos: [
      {
        nombre: 'Sanduche de solomito',
        descripcion: 'En un pan suave y sutil, tostado, con una salsa de vino y crema de bourbon.',
        precio: 37000,
      },
      {
        nombre: 'Chicharrón del inframundo',
        descripcion:
          'Cortes de tocino a cocción lenta, luego fritos en una salsa de mango y vodka, cebolla y limón para más placer.',
        precio: 37000,
      },
    ],
  },
  {
    id: 'acompanantes',
    titulo: 'Acompañantes y salsas',
    intro: 'Cada carne incluye un acompañante.',
    platos: [
      { nombre: 'Acompañantes', descripcion: 'Papas fritas · Aros de cebolla · Piña a la parrilla · Puré · Ensalada · Nachos', notas: ['Consulta el precio de un acompañante adicional'] },
      { nombre: 'Salsas', descripcion: 'Mayo ajo · Mayo pesto · Tomate · Mostaza · BBQ · Guacamole', precio: 6000, notas: ['Precio por salsa adicional'] },
    ],
  },
];

export const barra: Seccion[] = [
  {
    id: 'cocteles',
    titulo: 'Coctelería sádica',
    lema: 'Bebidas dignas del antro más polémico de la ciudad',
    platos: [
      { nombre: 'Nosferatu', descripcion: 'Cerezas, leche de coco y granadina, mezclados y acompañados con frutos amarillos. Fresco, confortable y elegante.', precio: 58900, destacado: true },
      { nombre: 'Rosa Gore', descripcion: 'Maracuyá, Aperol, agave, prosecco y tequila.', precio: 42000, destacado: true },
      { nombre: 'Sundaze Goth', descripcion: 'Agave, Aperol, gin y flor de Jamaica.', precio: 42000 },
      { nombre: 'Infernal Blue Oasis', descripcion: 'Coco cream, curaçao y vodka.', precio: 42000 },
      { nombre: 'Darkness Mojito Jäger', descripcion: 'Mojito con Jägermeister.', precio: 42000 },
      { nombre: 'Margarita', descripcion: 'Tequila 100% agave, limón y sal.', precio: 42000 },
      { nombre: 'Loba Spritz', descripcion: 'Aperol spritz a la manera del inframundo.', precio: 43000 },
      { nombre: 'Mojito Brazilian', descripcion: 'Leche condensada, coco cream, triple sec y ron.', precio: 39900 },
      { nombre: 'Negroni', descripcion: 'El clásico amargo, servido con naranja.', precio: 39900 },
    ],
  },
  {
    id: 'gin',
    titulo: 'Jack House Gin',
    intro: 'Elige con qué ginebra quieres tu gin: Hendrick’s $49.000 · Bombay $42.000. Pregunta en la barra por Opihr, Bulldog y Puerto de Indias.',
    platos: [
      { nombre: 'Colombian Soul', descripcion: 'Frutos amarillos y pétalos de rosa.' },
      { nombre: 'Warsaw', descripcion: 'Limoncillo, lavanda, mango y butterfly pea.' },
      { nombre: 'Transilvania', descripcion: 'Flor de Jamaica, arándanos y cereza.' },
      { nombre: 'Judith', descripcion: 'Arándano, pimienta de temporada (no pica), rosa y naranja seca.' },
      { nombre: 'Vaffanculo', descripcion: 'Hierbabuena, cereza y flores azules.' },
    ],
  },
  {
    id: 'sodas',
    titulo: 'Sodas',
    lema: 'El inframundo también brinda',
    intro: 'Cada soda $19.900.',
    platos: [
      { nombre: 'Frutos rojos', descripcion: 'Mezcla refrescante de frutos rojos, con un toque cítrico y hierbabuena.' },
      { nombre: 'Maracuyá', descripcion: 'Equilibrio entre dulzura y acidez, con pulpa natural de maracuyá y hierbabuena.' },
      { nombre: 'Liche', descripcion: 'Suave, aromática y exótica, con liche natural y un toque de hierbabuena.' },
      { nombre: 'Flor de Jamaica', descripcion: 'Intensa y refrescante, con flor de Jamaica natural y hierbabuena.' },
    ],
  },
  {
    id: 'cerveza',
    titulo: 'Cerveza de la casa',
    platos: [
      {
        nombre: 'Vampírica Bitch',
        descripcion:
          'Bukowski Beer. No es una cerveza común: es una cerveza sacada de lo más profundo del inframundo, a base de Jack Daniel’s.',
        notas: ['Pregunta el precio en la barra'],
        destacado: true,
      },
    ],
  },
];

export const precio = (n: number) => '$' + n.toLocaleString('es-CO');
