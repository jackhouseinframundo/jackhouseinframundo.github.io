import type { Seccion } from './carta';

// Carta de Café Transilvania — Coffee Shop. Precios en COP.
export const transilvania: Seccion[] = [
  {
    id: 'cafe',
    titulo: 'Carta de café',
    platos: [
      { nombre: 'Tinto', descripcion: 'El café cotidiano de los vivos. Simple, directo y necesario… como el primer aliento después de una larga noche.', precio: 4000 },
      { nombre: 'Americano', descripcion: 'Largo, intenso y sin distracciones. El favorito de los viajeros, escritores y cazadores de monstruos.', precio: 8000 },
      { nombre: 'Espresso', descripcion: 'Una dosis breve y poderosa. El elixir que despierta incluso a los muertos.', precio: 7500 },
      { nombre: 'Capuchino', descripcion: 'Espuma, calor y equilibrio. Un clásico de los cafés europeos donde, dicen, el Conde solía refugiarse antes del anochecer.', precio: 12000, notas: ['Caliente o frío'] },
      { nombre: 'Milo', descripcion: 'El consuelo de la infancia, pero en nuestro castillo. Cremoso, dulce y reparador.', precio: 12000, notas: ['Caliente o frío'] },
    ],
  },
  {
    id: 'especiales',
    titulo: 'Cafés especiales',
    lema: 'Nuestra selección',
    platos: [
      { nombre: 'Tierra Mágica', descripcion: 'Café especial colombiano de origen antioqueño. Balanceado, con notas dulces y achocolatadas, cuerpo medio y final suave.', precio: 12000 },
      { nombre: 'Chimba', descripcion: 'Alegre y versátil, con perfil dulce, notas a caramelo y frutos rojos.', precio: 12000 },
      { nombre: 'Don Galo', descripcion: '100% arábica. Tostión media, con notas a panela, frutos secos y un cuerpo sedoso.', precio: 13000 },
      { nombre: 'Peligro Café', descripcion: 'Intenso y con carácter. Tostión alta, notas a cacao amargo y especias.', precio: 13000 },
      { nombre: 'Gotanegra', descripcion: 'Café de origen con procesos especiales y micro-lotes. Notas frutales, florales y una acidez vibrante.', precio: 12000 },
    ],
  },
  {
    id: 'sandwiches',
    titulo: 'Sándwiches',
    intro: 'Tostados o sin tostar.',
    platos: [
      { nombre: 'Sándwich de queso', descripcion: 'Mozzarella fundida y mermelada de cereza negra.', precio: 13900 },
      { nombre: 'Sándwich de pulled rib', descripcion: 'Costilla desmechada de cocción lenta y queso cheddar.', precio: 17000 },
      { nombre: 'Sándwich de cheddar', descripcion: 'Queso cheddar fundido, intenso y cremoso.', precio: 13900 },
      { nombre: 'Sándwich de jamón y queso', descripcion: 'Tradicional, equilibrado y siempre infalible.', precio: 15900 },
      { nombre: 'Sándwich tipo croissant', descripcion: 'En croissant, suave y hojaldrado.', precio: 21000 },
    ],
  },
  {
    id: 'panaderia',
    titulo: 'Panadería',
    platos: [
      { nombre: 'Pan de queso', precio: 2500 },
      { nombre: 'Pan de bono', precio: 3000 },
      { nombre: 'Torta de almojábana con bocadillo', precio: 8500 },
    ],
  },
  {
    id: 'sodas',
    titulo: 'Sodas',
    platos: [
      { nombre: 'Maracuyá', descripcion: 'Tropical, cítrica y vibrante. Despierta hasta a los vampiros más sedientos.', precio: 19900 },
      { nombre: 'Frutos rojos', descripcion: 'Intensa y misteriosa. El dulzor prohibido de los bosques oscuros.', precio: 19900 },
      { nombre: 'Liche', descripcion: 'Exótico, dulce y seductor. Digno de un banquete en Transilvania.', precio: 19900 },
      { nombre: 'Flor de Jamaica', descripcion: 'Refrescante, floral y ligeramente ácida, como las viejas recetas de los monasterios europeos.', precio: 19900 },
    ],
  },
  {
    id: 'aromaticas',
    titulo: 'Aromáticas',
    lema: 'Selecciona tus ingredientes',
    intro:
      'Mango · Naranja · Toronja · Canela · Arándanos · Frutos rojos · Frutos amarillos · Flores azules · Flor de Jamaica · Pimienta mix · Manzana verde · Brotes de rosa · Limoncillo mix.',
    platos: [
      { nombre: '1 ingrediente', precio: 4000 },
      { nombre: '2 ingredientes', precio: 5000 },
      { nombre: '3 ingredientes', precio: 6000 },
      { nombre: 'Mezclas de la casa', descripcion: 'Bosques eslavos · Frutos amarillos · Frutos rojos nórdicos' },
    ],
  },
];
