# Cómo cambiar la carta y los precios

La carta de la web **es un archivo de texto** que se lee casi como la carta impresa:

| Carta | Archivo |
|---|---|
| Jack House (cocina y barra) | [`contenido/carta.md`](../contenido/carta.md) |
| Café Transilvania | [`contenido/transilvania.md`](../contenido/transilvania.md) |

Lo que cambies ahí aparece en la web **unos 2 minutos después de guardar**. No hay que tocar código.

---

## Así se escribe

```md
# Cocina                                      ← grupo grande (solo en carta.md: Cocina, Barra)

## Carnes {#carnes}                           ← sección
lema: Fuego · Costillas · Pecado              ← frase corta bajo el título (opcional)
intro: Cocción lenta. Aquí nada sale rápido.  ← párrafo bajo el título (opcional)

### ★ Costillas del diablo — $79.900          ← plato destacado, con precio
porción: Entre 800 y 950 gr                   ← tamaño (opcional)
Corte largo, desde la espina (caimán)…        ← descripción (cualquier otra línea)
+ Crema bourbon — $6.000                      ← adición con precio (opcional, varias)
nota: Incluye acompañante                     ← nota en cursiva (opcional, varias)
imagen: costillas.webp                        ← foto del producto (opcional)

### Solomito antro — $59.900                  ← plato normal
Corte de solomito en cocción lenta.
```

### Cada tipo de línea

| Escribes | Sale en la web | ¿Obligatorio? |
|---|---|---|
| `# Cocina` | Un gran separador con alambre de púas y el nombre del grupo, en dorado | Solo en `carta.md` (hoy: Cocina y Barra) |
| `## Carnes {#carnes}` | Título de sección en gótica, con número romano automático y entrada en el índice | Sí, para cada sección |
| `lema: …` | Frase corta en mayúsculas, gris, bajo el título | No |
| `intro: …` | Párrafo en cursiva bajo el título | No |
| `pie: …` | Nota al final de la sección | No |
| `### Nombre — $45.000` | Nombre del plato, línea de puntos y precio en rojo | El nombre sí; el precio no |
| `### ★ Nombre — $45.000` | Igual, pero **destacado**: nombre en dorado con una cruz roja | No |
| `porción: …` | Texto pequeño en mayúsculas bajo el nombre | No |
| cualquier otro texto | La descripción del plato (puede ocupar varias líneas) | No |
| `+ Adición — $6.000` | Recuadro con la adición y su precio | No |
| `nota: …` | Texto en cursiva al final del plato (varias notas se unen con «·») | No |
| `imagen: archivo.webp` o `imagen: https://…` | Una foto cuadrada pequeña a la izquierda del plato, completa y sin recortes. Al tocarla se abre en grande y se puede acercar. Puede ser un archivo de `src/assets/carta/` o un enlace. Ver [Poner foto a un producto](#poner-foto-a-un-producto) | No |
| línea vacía | Nada: sirve para separar y que se lea bien | — |
| `<!-- … -->` | Nada: son comentarios para quien edita | — |

### Reglas del precio

- Siempre con **signo $**: `$45.000`, `$45000` o `$ 45.000` funcionan igual.
- Separado del nombre con una **raya**: `—` (raya larga), `–` o `-`. Con espacios alrededor.
- Sin precio (por ejemplo, «Pregunta en la barra»): escribe solo `### Nombre` y pon la información en una `nota:`.
- La web lo muestra solo con el formato colombiano: `$79.900`.

---

## Tareas comunes

### Cambiar un precio
Busca el plato y cambia el número:
```diff
- ### Negroni — $39.900
+ ### Negroni — $42.000
```

### Agregar un plato
Escribe un bloque nuevo dentro de su sección, donde quieras que aparezca (el orden del archivo es el orden de la web):
```md
### Calavera de chocolate — $25.000
Postre de chocolate amargo con centro de frutos rojos.
nota: Contiene nueces
```

### Quitar un plato
Borra su bloque completo: desde la línea `### …` hasta antes del siguiente `###` o `##`.
Si es temporal (se acabó), puedes «esconderlo» envolviéndolo en un comentario, que no sale en la web:
```md
<!--
### Codillo eslavo — $75.000
…
-->
```

### Destacar o dejar de destacar un plato
Agrega o quita la estrella `★` después de `###`. (Si no tienes la ★ a mano, un asterisco `*` funciona igual: `### * Nombre — $1.000`.)

### Poner foto a un producto

Cualquier plato, bebida o producto puede llevar una foto pequeña a su izquierda. Es ideal para el **empaque de las marcas de café** de Café Transilvania (Tierra Mágica, Chimba, Don Galo, Peligro Café, Gotanegra) o para una botella.

1. Prepara la foto **cuadrada, de unos 1200 × 1200 px**, en WebP o JPG y de menos de 300 KB. Ese tamaño es para que se vea nítida cuando alguien la abra para verla de cerca. Si es más grande no pasa nada: el sitio la reduce sola (el límite es 10 MB por archivo). Se muestra completa, sin recortes, dentro de un recuadro: blanco en Transilvania y oscuro en la carta de Jack House. Las fotos de producto sobre **fondo blanco** quedan perfectas en Transilvania.

   **Ver de cerca:** cada foto lleva una lupa pequeña en la esquina. Al tocarla (o hacer clic) se abre en grande; otro toque acerca la imagen justo donde tocaste, arrastrando te mueves por ella y otro toque la aleja. Se cierra con la ×, tocando afuera o con Esc. Funciona en las dos cartas.
2. Ponle un nombre simple (minúsculas y guiones): `tierra-magica.webp`.
3. Súbela a la carpeta **`src/assets/carta/`**. En GitHub: abre la carpeta → **Add file → Upload files** → **Commit changes**.
4. Debajo del plato, en la carta, agrega la línea:
   ```md
   ### Tierra Mágica — $12.000
   imagen: tierra-magica.webp
   Café especial colombiano de origen antioqueño…
   ```

Si el nombre no coincide con ningún archivo, la publicación se detiene y el aviso te muestra la lista de las fotos que sí existen.

#### Usar un enlace en vez de subir la foto

También puedes pegar el enlace directo a una imagen de internet (por ejemplo, la foto del empaque en la tienda de la marca):

```md
### Tierra Mágica — $12.000
imagen: https://tienda-de-la-marca.com/fotos/tierra-magica.jpg
```

- El enlace debe empezar por **`https://`** y llevar **directo a la imagen** (al abrirlo se ve solo la foto, no una página). En el navegador: clic derecho sobre la foto → **Copiar dirección de imagen**.
- Si escribes `www.…` sin `https://`, la publicación se detiene y te lo avisa.
- No importa si la imagen enlazada es enorme: al publicar, el sitio la descarga y la reduce como si la hubieras subido.
- **Riesgo:** esa imagen no es tuya. Si la otra página la borra, la mueve o cae, la web muestra en su lugar un recuadro con un marco agrietado y el texto **«Imagen no disponible»**. Nada se rompe, pero se nota. Para algo permanente, mejor sube el archivo a `src/assets/carta/`.
- Instagram, Facebook y Google Drive no sirven: sus enlaces caducan o no llevan a la imagen sola.

### Cambiar el orden
Corta y pega los bloques. El orden del archivo es el de la web.

### Agregar una sección nueva
```md
## Postres {#postres}
lema: Lo dulce también condena

### Calavera de chocolate — $25.000
…
```
- El `{#postres}` es la dirección de la sección (`/carta/#postres`): **solo minúsculas, números y guiones, sin espacios ni tildes**, y que no se repita.
- Si no pones `{#…}`, se crea solo a partir del título.
- Aparece sola en el índice de la carta, con su número romano.

### Cambiar el nombre de una sección
Cambia el texto después de `##`, pero **deja el `{#id}` igual**: otras partes del sitio y los enlaces compartidos usan ese id.

---

## Conexiones con la portada (léelo antes de renombrar cosas)

| En la carta | Se usa en la portada | Qué pasa si lo cambias |
|---|---|---|
| Sección `{#cocteles}` | La cinta roja de cócteles y la lista de los **primeros 5** de «La Barra» | Si cambias el id, la cinta y la lista quedan vacías. El orden de los cócteles decide cuáles 5 se ven. |
| Platos «Costillas del diablo», «Solomito antro», «Chata parrillera» | Las 3 tarjetas de «La Cocina de Lecter», con foto y precio (la cuadrícula se ajusta sola si son 2, 3 o 4) | El precio y la porción se actualizan solos. Si **renombras o borras** uno, su tarjeta desaparece. Para elegir otros platos firma, edita la lista `firmas` en `src/pages/index.astro` (y su foto). |
| Sección `{#cocteles}` | El botón «Toda la barra» lleva a `/carta/#cocteles` | Si cambias el id, el botón cae al inicio de la carta. |

---

## Editar sin instalar nada (desde GitHub)

1. Entra a **github.com/jackhouseinframundo/jackhouseinframundo.github.io**.
2. Abre la carpeta **`contenido`** y luego **`carta.md`** (o `transilvania.md`).
3. Clic en el **lápiz ✏️** (arriba a la derecha del archivo).
4. Haz el cambio.
5. Clic en **Commit changes…** → escribe qué cambiaste (por ejemplo «Sube precio del Negroni») → **Commit changes**.
6. Espera unos 2 minutos y recarga la web. Puedes ver el progreso en la pestaña **Actions** del repositorio: círculo amarillo = publicando, ✅ = listo, ❌ = hubo un error.

## Si algo sale mal

Si el archivo tiene un error, **la web no se rompe**: la publicación se detiene y el sitio sigue mostrando la versión anterior. En la pestaña **Actions** verás una ❌. Ábrela y busca un mensaje así:

```
[contenido/carta.md, línea 42] Al precio le falta el signo $. Escríbelo así: «### Nombre — $45.000».
  → «### Negroni — 39.900»
```

Te dice el archivo, el número de línea, el problema y la línea exacta. Corrígela, guarda otra vez y listo.

| Mensaje | Qué significa |
|---|---|
| *Al precio le falta el signo $* | Escribiste `— 39.900` en vez de `— $39.900`. |
| *No entiendo el precio* | Hay un `$` pero el precio no está al final o tiene letras. |
| *A la adición le falta el precio* | Una línea `+ …` sin `— $precio`. |
| *Este plato está antes de cualquier sección* | Hay un `###` antes del primer `##`. |
| *Ya hay otra sección con el id* | Dos secciones con el mismo `{#id}`. |
| *La carta está vacía* | No hay ninguna línea `## …`. |
| *No encuentro la imagen «…» en src/assets/carta/* | El nombre en `imagen:` no coincide con el archivo subido (revisa mayúsculas, tildes y la extensión). |

## Para quien programa

- El lector está en `src/lib/carta-md.ts` (función `leerCarta`) y produce `Grupo[] → Seccion[] → Plato[]`.
- `src/data/carta.ts` expone `gruposCarta`, `todasLasSecciones`, `carta` (grupo 1), `barra` (grupo 2) y `precio()`.
- `src/data/transilvania.ts` expone `transilvania` (todas las secciones, sin grupos).
- Los archivos `.md` se importan con `?raw` en el momento de construir: no hay nada que procesar en el navegador.
