// Lee las cartas escritas en Markdown (carpeta /contenido) y las convierte en datos para la web.
// El formato está explicado en docs/CARTA.md y en la cabecera de cada archivo de la carta.
//
// Si un archivo tiene un error, la construcción del sitio se detiene con un mensaje que dice
// el archivo y la línea. Así nunca se publica una carta rota: el sitio anterior sigue en línea.

export type Plato = {
  nombre: string;
  descripcion?: string;
  precio?: number;
  /** Texto corto bajo el nombre, p. ej. "Entre 800 y 950 gr" */
  porcion?: string;
  notas?: string[];
  extras?: { nombre: string; precio: number }[];
  destacado?: boolean;
  /** Nombre de archivo de una foto en src/assets/carta/ (p. ej. el empaque de una marca de café) */
  imagen?: string;
};

export type Seccion = {
  id: string;
  titulo: string;
  lema?: string;
  intro?: string;
  platos: Plato[];
  pie?: string;
};

export type Grupo = { titulo?: string; secciones: Seccion[] };

/** "Nombre — $45.000": separador (— – -) y precio con signo $ al final. */
const CON_PRECIO = /^(.*?)\s+[—–-]+\s*\$\s*([\d.,\s]+)$/;
const DESTACADO = /^[★*]\s*/;
const ID = /\s*\{#([a-z0-9-]+)\}\s*$/;

const aNumero = (texto: string) => Number(texto.replace(/[^\d]/g, ''));
const sinTildes = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const crearId = (titulo: string) => sinTildes(titulo).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/**
 * @param imagenes Archivos disponibles en src/assets/carta/. Si se pasa, cada «imagen:» se valida contra esta lista.
 */
export function leerCarta(texto: string, archivo: string, imagenes?: string[]): Grupo[] {
  // Quita los comentarios <!-- --> pero conserva los saltos de línea para que los números de línea cuadren.
  const limpio = texto.replace(/<!--[\s\S]*?-->/g, (c) => '\n'.repeat(c.split('\n').length - 1));
  const lineas = limpio.split(/\r?\n/);

  const grupos: Grupo[] = [];
  let grupo: Grupo | undefined;
  let seccion: Seccion | undefined;
  let plato: Plato | undefined;
  const ids = new Set<string>();

  const error = (n: number, msg: string): never => {
    throw new Error(`\n\n[${archivo}, línea ${n + 1}] ${msg}\n  → «${lineas[n].trim()}»\n  Revisa docs/CARTA.md para ver el formato.\n`);
  };

  lineas.forEach((original, n) => {
    const linea = original.trim();
    if (!linea || linea === '---') return;

    // # Grupo (solo en la carta principal: Cocina, Barra…)
    if (/^#\s/.test(linea)) {
      grupo = { titulo: linea.slice(2).trim(), secciones: [] };
      grupos.push(grupo);
      seccion = plato = undefined;
      return;
    }

    // ## Sección {#id}
    if (/^##\s/.test(linea)) {
      let titulo = linea.slice(3).trim();
      const m = titulo.match(ID);
      const id = m ? m[1] : crearId(titulo);
      if (m) titulo = titulo.replace(ID, '');
      if (!titulo) error(n, 'La sección no tiene nombre.');
      if (ids.has(id)) error(n, `Ya hay otra sección con el id «${id}». Cada {#id} debe ser único.`);
      ids.add(id);
      if (!grupo) {
        grupo = { secciones: [] };
        grupos.push(grupo);
      }
      seccion = { id, titulo, platos: [] };
      grupo.secciones.push(seccion);
      plato = undefined;
      return;
    }

    // ### Plato — $precio
    if (/^###\s/.test(linea)) {
      if (!seccion) error(n, 'Este plato está antes de cualquier sección. Escribe primero una línea «## Nombre de la sección».');
      let titulo = linea.slice(4).trim();
      const destacado = DESTACADO.test(titulo);
      titulo = titulo.replace(DESTACADO, '');
      const m = titulo.match(CON_PRECIO);
      plato = { nombre: m ? m[1].trim() : titulo };
      if (m) plato.precio = aNumero(m[2]);
      if (!m && /\s[—–-]+\s*[\d.,]+$/.test(titulo)) error(n, 'Al precio le falta el signo $. Escríbelo así: «### Nombre — $45.000».');
      if (titulo.includes('$') && !m) error(n, 'No entiendo el precio. Escríbelo así: «### Nombre — $45.000».');
      if (!plato.nombre) error(n, 'El plato no tiene nombre.');
      if (destacado) plato.destacado = true;
      seccion!.platos.push(plato);
      return;
    }

    // + Adición — $precio
    if (/^\+\s/.test(linea)) {
      if (!plato) error(n, 'Esta adición no está debajo de ningún plato.');
      const m = linea.slice(2).trim().match(CON_PRECIO);
      if (!m) error(n, 'A la adición le falta el precio. Escríbela así: «+ Salsa extra — $6.000».');
      (plato!.extras ??= []).push({ nombre: m![1].trim(), precio: aNumero(m![2]) });
      return;
    }

    // clave: valor
    const kv = linea.match(/^([a-záéíóúñ]+)\s*:\s*(.*)$/i);
    const clave = kv ? sinTildes(kv[1]) : '';
    if (kv && ['lema', 'intro', 'pie'].includes(clave) && seccion && !plato) {
      seccion[clave as 'lema' | 'intro' | 'pie'] = kv[2].trim();
      return;
    }
    if (kv && plato && (clave === 'imagen' || clave === 'foto')) {
      const nombre = kv[2].trim();
      // Un enlace (https://…) se acepta tal cual: si algún día se cae, la web muestra «Imagen no disponible».
      if (esEnlace(nombre)) {
        plato.imagen = nombre;
        return;
      }
      if (/^www\.|\.(com|co|net|org)\//i.test(nombre))
        error(n, 'Si la imagen es un enlace, debe empezar por «https://». Ejemplo: «imagen: https://ejemplo.com/foto.jpg».');
      if (imagenes && !imagenes.includes(nombre))
        error(n, `No encuentro la imagen «${nombre}» en src/assets/carta/. Las que hay: ${imagenes.join(', ') || '(ninguna)'}.`);
      plato.imagen = nombre;
      return;
    }
    if (kv && plato && (clave === 'porcion' || clave === 'nota' || clave === 'notas')) {
      if (clave === 'porcion') plato.porcion = kv[2].trim();
      else (plato.notas ??= []).push(kv[2].trim());
      return;
    }

    // Texto libre: descripción del plato, o intro de la sección si aún no hay platos.
    if (plato) {
      plato.descripcion = plato.descripcion ? `${plato.descripcion} ${linea}` : linea;
      return;
    }
    if (seccion) {
      seccion.intro = seccion.intro ? `${seccion.intro} ${linea}` : linea;
      return;
    }
    error(n, 'No sé dónde va este texto: está antes de la primera sección.');
  });

  if (!grupos.some((g) => g.secciones.length)) throw new Error(`\n\n[${archivo}] La carta está vacía: no encontré ninguna sección «## …».\n`);
  return grupos;
}

/** ¿La imagen es un enlace de internet (y no un archivo de src/assets/carta/)? */
export const esEnlace = (imagen: string) => /^https?:\/\//i.test(imagen);

export const precio = (n: number) => '$' + n.toLocaleString('es-CO');
