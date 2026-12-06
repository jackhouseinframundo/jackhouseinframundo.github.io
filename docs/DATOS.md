# Datos generales y textos fijos

Hay dos lugares para los textos que no son ni la carta ni los eventos:

1. **[`src/data/sitio.ts`](../src/data/sitio.ts)**: datos que se repiten en varias partes, como el WhatsApp, el horario, la ubicación, las reglas, el manifiesto y las marcas aliadas.
2. **Las páginas en `src/pages/`**: los títulos y frases fijas de cada sección (ver [MAPA.md](MAPA.md)).

---

## Cómo editar `sitio.ts` sin romperlo

Es un archivo de código, pero los datos están escritos de forma muy simple. Hay tres cosas que cuidar:

- Los textos van **entre comillas simples**: `'así'`.
- Si el texto lleva un apóstrofo (como en *Jack Daniel’s*), usa el apóstrofo curvo `’` y no `'`. Si no, se corta el texto.
- No borres las comas `,` del final de cada línea ni las llaves `{ }` y corchetes `[ ]`.

Si algo queda mal, la publicación se detiene en GitHub (❌ en Actions) y la web sigue como estaba.

---

## Cada dato

### `sitio` — datos básicos

| Campo | Qué es | Dónde sale | Ejemplo |
|---|---|---|---|
| `nombre` | Nombre corto | Varias partes | `'Jack House'` |
| `nombreLargo` | Nombre completo | Título de la pestaña y Google | `'Jack House — Antro Cultural Inframundo'` |
| `conceptos` | **4** conceptos de la marca | Portada (2 líneas de a 2) y pie | `['Antro cultural', 'Cultura oscura', 'Alternativa', 'Emergente']` |
| `descripcion` | Resumen de 1–2 frases (máx. ~160 caracteres) | Google y vista previa al compartir | |
| `desde` | Año de fundación | «Envigado · desde 2018» y ficha de Google | `2018` |
| `ubicacion` | Dirección visible | Sección Visítanos | `'Calle de la Buena Mesa · Envigado, Antioquia'` |
| `mapa` | Enlace de Google Maps | Botón «Cómo llegar» | Pega el enlace de «Compartir» en Google Maps |
| `whatsapp` | Número para reservas: **57 + número, sin espacios ni +** | Todos los botones «Reservar» | `'573028306385'` |
| `instagramUsuario` | Usuario de Instagram de Jack House, **sin @** (hoy `jack_house_antro`). Con él se arman solos el enlace al perfil (pie, aviso de eventos, ficha para Google), el @ que se ve en la página y el chat de Instagram (plan B de «Reservar» si `whatsapp` queda vacío `''`). | Pie, aviso de eventos, Reservar | Si cambia la cuenta, **solo se cambia aquí**. |

> **Mensaje de reserva:** el texto que llega escrito al abrir WhatsApp («Hola Jack House, quiero reservar en el Inframundo.») está justo debajo, en `reservarHref`.

### `horario` — el horario de la semana

```ts
{ dia: 'Jueves', abre: 14, cierra: 25, texto: '2:00 p. m. – 1:00 a. m.' },
```

| Campo | Qué es |
|---|---|
| `dia` | Nombre del día. **El orden importa:** la lista empieza en **domingo** y termina en sábado. |
| `abre` | Hora de apertura en formato 24 h: `14` = 2:00 p. m., `18` = 6:00 p. m. Media hora: `14.5` = 2:30 p. m. |
| `cierra` | Hora de cierre. **Después de medianoche se sigue contando**: `24` = 12:00 a. m., `25` = 1:00 a. m., `26` = 2:00 a. m. |
| `texto` | Lo que se lee en la tabla. Escríbelo a mano para que coincida con `abre` y `cierra`. |

- **Día cerrado:** quita `abre` y `cierra` y deja solo el texto: `{ dia: 'Lunes', texto: 'Cerrado · abrimos lunes festivo' }`.
- `abre` y `cierra` alimentan el aviso automático «Abierto ahora» / «Cerrado · hoy abrimos a las…». El `texto` es solo lo que se ve.
- `notaHorario` es la línea pequeña bajo la tabla (festivos, excepciones).

### `reglas` — «Antes de venir»

Lista de reglas: `{ t: 'Título corto', d: 'Explicación.' }`. Se muestran en el orden de la lista, con el sello ⊘. Las 4 actuales son textos de Jack House.

### `manifiesto` — los principios

Lista de principios: `{ t: 'Principio', d: 'Frase.' }`. El número romano se pone solo. Los títulos son de Jack House; las frases se escribieron para la web siguiendo el tono de [DISENO.md](DISENO.md#voz-y-tono).

### `dominios` — las marcas aliadas

```ts
{
  id: 'vampirica',                 // identificador (no cambiar: define el color de la tarjeta)
  nombre: 'Vampírica Bitch',
  rol: 'Bukowski Beer',            // la etiqueta pequeña de color
  texto: 'Cerveza de la casa…',
  href: 'https://www.instagram.com/vampiricabitchbukowskibeer/',
  logo: 'vampirica',               // nombre del logo (ver abajo)
},
```

**Agregar una marca nueva** requiere también su logo y su color:

1. Sube el logo (cuadrado, fondo negro, ver [IMAGENES.md](IMAGENES.md)) a `src/assets/marcas/nombre.webp`.
2. En `src/pages/index.astro`, agrega `import logoNombre from '../assets/marcas/nombre.webp';` y súmalo a la línea `const logos = { … }`.
3. En el mismo archivo, define su color junto a los otros: `.dominio--nombre { --c: #hexcolor; }`.
4. Agrega la entrada en `dominios`.

`interno: true` hace que el enlace abra una página del propio sitio (como Transilvania), en la misma pestaña.

---

## Textos fijos de cada sección

Los títulos y frases de las secciones están dentro de las páginas. Para encontrarlos, **busca la frase** en la carpeta `src/` (en GitHub: tecla `t` o la lupa; en VS Code: `Ctrl + Shift + F`).

| Texto | Archivo |
|---|---|
| Portada, El Antro, La Cocina, La Barra, Rituales, Antes de venir, Manifiesto (título y cierre), Dominios, Visítanos | `src/pages/index.astro` |
| Portada de la carta y aviso final | `src/pages/carta.astro` |
| Portada de Transilvania | `src/pages/transilvania.astro` |
| Página 404 | `src/pages/404.astro` |
| Puerta +18 | `src/components/PuertaEdad.astro` |
| Menú | `src/components/Encabezado.astro` |
| Pie | `src/components/Pie.astro` |

**¿Cuáles textos son de Jack House y cuáles se escribieron para la web?** Lo detalla [DISENO.md → Voz y tono](DISENO.md#voz-y-tono). Antes de reescribir un texto de ellos, conviene preguntarles.
