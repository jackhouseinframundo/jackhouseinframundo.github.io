// Lee contenido/eventos.md (formato explicado en docs/EVENTOS.md y en la cabecera del archivo).
// Un error de formato detiene la construcción con el archivo y la línea: nunca se publica roto.

export type Evento = { titulo: string; fecha: string; lema?: string; detalle: string[]; afiche?: string };

export function leerEventos(texto: string, archivo: string, afichesDisponibles: string[]): Evento[] {
  const limpio = texto.replace(/<!--[\s\S]*?-->/g, (c) => '\n'.repeat(c.split('\n').length - 1));
  const lineas = limpio.split(/\r?\n/);
  const eventos: Evento[] = [];
  let ev: Evento | undefined;
  const error = (n: number, msg: string): never => {
    throw new Error(`\n\n[${archivo}, línea ${n + 1}] ${msg}\n  → «${lineas[n].trim()}»\n  Revisa docs/EVENTOS.md para ver el formato.\n`);
  };

  lineas.forEach((original, n) => {
    const linea = original.trim();
    if (!linea || linea === '---' || /^#\s/.test(linea)) return;
    if (/^##\s/.test(linea)) {
      ev = { titulo: linea.replace(/^##+\s*/, ''), fecha: '', detalle: [] };
      eventos.push(ev);
      return;
    }
    if (!ev) return error(n, 'Este texto está antes del primer evento. Empieza cada evento con «## Nombre del evento».');
    if (/^[-*]\s/.test(linea)) {
      ev.detalle.push(linea.slice(2).trim());
      return;
    }
    const kv = linea.match(/^([a-zá-ú]+)\s*:\s*(.*)$/i);
    const clave = kv?.[1].toLowerCase();
    if (clave === 'fecha') {
      const f = kv![2].trim();
      if (!/^\d{4}-\d{2}-\d{2}$/.test(f) || Number.isNaN(Date.parse(f))) error(n, 'La fecha va como año-mes-día, por ejemplo «fecha: 2026-12-05».');
      ev.fecha = f;
    } else if (clave === 'frase' || clave === 'lema') {
      ev.lema = kv![2].trim();
    } else if (clave === 'afiche') {
      const a = kv![2].trim();
      if (!afichesDisponibles.includes(a))
        error(n, `No encuentro el afiche «${a}» en src/assets/afiches/. Los que hay: ${afichesDisponibles.join(', ') || '(ninguno)'}.`);
      ev.afiche = a;
    } else {
      error(n, 'No reconozco esta línea. Usa «fecha:», «frase:», «afiche:» o empieza con «- » para un detalle.');
    }
  });

  for (const e of eventos) if (!e.fecha) throw new Error(`\n\n[${archivo}] Al evento «${e.titulo}» le falta la línea «fecha: AAAA-MM-DD».\n`);
  return eventos.sort((a, b) => a.fecha.localeCompare(b.fecha));
}
