# Guía de imágenes

Todo lo que hay que saber para cambiar o agregar fotos sin que la página se vea mal ni se ponga lenta.

---

## Lo esencial en 30 segundos

1. **Para cambiar una foto, reemplaza el archivo y conserva el mismo nombre** (ejemplo: `src/assets/fotos/trago-copas.webp`). No hay que tocar nada más.
2. **Formato:** `.webp` es el preferido. También sirven `.jpg`, `.png` y `.avif`, pero si cambias la extensión, también hay que cambiar el nombre en el código (ver [más abajo](#cambiar-la-extensión-o-el-nombre-de-una-foto)).
3. **Tamaño:** el lado largo, entre **1440 y 2000 píxeles**. Más grande no sirve de nada y hace más lenta la publicación.
4. **Peso:** idealmente **menos de 400 KB** por foto. Para convertir y comprimir gratis: [squoosh.app](https://squoosh.app) → formato WebP, calidad 75–80.
5. **Límite:** ninguna imagen puede pesar más de **10 MB**. Si pesa más, la publicación se detiene y el aviso dice cuál es. Hasta ese límite, cualquier foto se ve bien aunque sea enorme (ver abajo).
6. **Orientación:** respeta la del cuadro de la tabla de abajo (vertical, cuadrada…). La web recorta la foto para llenar su espacio, así que **lo importante debe ir al centro**.

> Al publicar, el sitio genera solo varias versiones de cada foto (pequeña, mediana, grande), **nunca más grandes que el espacio donde se muestran**, y cada teléfono descarga la que necesita. Por eso conviene subir **una buena versión grande** y no varias.
>
> **¿Y si alguien sube una foto tamaño afiche?** Se ve bien igual: el sitio la reduce sola. Por ejemplo, una foto de 5000 × 7000 px para la carta termina pesando unos 25 KB en la página. Lo único que se pierde es tiempo: la publicación tarda más y el archivo grande queda guardado en el proyecto. Por eso las recomendaciones de abajo y el límite de 10 MB.

---

## Todas las imágenes del sitio

**Proporción** es la forma del espacio donde se ve (ancho : alto). **Tamaño recomendado** es lo que conviene subir.

### Portada y marca

| Archivo | Dónde sale | Proporción del espacio | Tamaño recomendado | Notas |
|---|---|---|---|---|
| `src/assets/fotos/interior-rosa.webp` | Fondo de la portada del inicio | Toda la pantalla (vertical en celular, horizontal en computador) | **1440 × 1920** o más (actual: 1440 × 1920) | Se oscurece al 35 % y hace un zoom lento. Usar una foto con el motivo **centrado**, porque se recorta distinto en cada pantalla. |
| `src/assets/marcas/jackhouse-escudo.webp` | Escudo en la portada | Libre (se respeta la forma) | **840 × 1190** (actual) o el doble | **Debe tener fondo transparente** (PNG o WebP con transparencia). Brilla con un resplandor naranja. |
| `public/og.jpg` | Vista previa al compartir el enlace en WhatsApp, Facebook, X | **1200 × 630 exactos** | 1200 × 630, JPG, < 300 KB | No se optimiza sola: se publica tal cual. Mantener el contenido importante lejos de los bordes. |
| `public/favicon.svg` | Ícono de la pestaña del navegador | Cuadrado | SVG (vector) | Cruz roja sobre negro. Si se reemplaza por PNG: 512 × 512 y cambiar la línea `rel="icon"` en `src/layouts/Base.astro`. |

### Círculo I · El Antro (collage de 3 fotos)

| Archivo | Dónde sale | Proporción | Tamaño recomendado |
|---|---|---|---|
| `fotos/interior-vampiros.webp` | Foto grande del collage (atrás) | Vertical ≈ **2 : 3** | 1440 × 1920 (actual: 1440 × 1652) |
| `fotos/interior-ataud.webp` | Foto mediana (derecha, adelante) | Casi cuadrada ≈ **5 : 6** | 1440 × 1920 |
| `fotos/interior-altar.webp` | Foto mediana (abajo, más adelante) | Casi cuadrada ≈ **5 : 6** | 1440 × 1920 |

Las tres tienen bordes finos y se acercan un poco al pasar el mouse. Fotos **verticales 3 : 4** funcionan bien en los tres espacios.

### Círculo II · La Cocina (4 tarjetas de platos)

| Archivo | Plato | Proporción | Tamaño recomendado | Notas |
|---|---|---|---|---|
| `fotos/plato-costillas.webp` | Costillas del diablo | **4 : 5** vertical | 1200 × 1500 (actual: 640 × 1136, **pequeña: conviene reemplazarla**) | Hoy se encuadra hacia abajo (`pos: '50% 88%'` en `index.astro`). Con una foto nueva, borrar ese `pos` si el plato queda centrado. |
| `fotos/plato-solomito.webp` | Solomito antro (también fondo de la portada de la carta) | **4 : 5** | 1440 × 1440 o 1200 × 1500 | |
| `fotos/plato-carne.webp` | Chata parrillera | **4 : 5** | 1440 × 1440 o 1200 × 1500 | |
| `fotos/afiche-ramen.webp` | Texas Chainsaw Ramen | **4 : 5** | 1440 × 1920 | Es un afiche: se recorta arriba y abajo. |

### Círculo III · La Barra

| Archivo | Dónde sale | Proporción | Tamaño recomendado |
|---|---|---|---|
| `fotos/trago-copas.webp` | Foto grande del collage de la barra | Vertical ≈ **5 : 6** | 1440 × 1440 o 1440 × 1920 |
| `fotos/trago-martini.webp` | Foto mediana (abajo a la izquierda) | Vertical ≈ **5 : 8** | 1440 × 1920 |
| `fotos/vampirica-botellas.webp` | Tarjeta rosada de la cerveza Vampírica | Llena la mitad de la tarjeta; en celular **16 : 10** horizontal | 1440 × 1920 (actual). Mantener las botellas **centradas**. |

### Círculo IV · Rituales

| Archivo | Dónde sale | Proporción | Tamaño recomendado |
|---|---|---|---|
| `src/assets/afiches/*.webp` | Afiche del evento (inclinado) | **Libre**: se muestra completo, sin recorte | 1440 de ancho (vertical 3 : 4 es lo ideal) |
| `fotos/gente-barra.webp` | Franja «almas», foto 1 | **3 : 4** vertical | 1080 × 1440 |
| `fotos/gente-amigas.webp` | Franja «almas», foto 2 (bajada un poco) | **3 : 4** | 1080 × 1440 (actual: 610 × 1084, **pequeña**) |
| `fotos/gente-cuero.webp` | Franja «almas», foto 3 | **3 : 4** | 1080 × 1440 |
| `fotos/gente-sombra.webp` | Franja «almas», foto 4 (bajada un poco) | **3 : 4** | 1080 × 1440 |

Las fotos de gente se ven algo desaturadas y con más contraste; al pasar el mouse recuperan todo su color y se acercan un poco.

> **Ojo con las fotos de personas:** usa solo fotos donde la gente aceptó salir. Si alguien pide que la quiten, reemplaza el archivo.

### Círculo VII · Dominios (logos)

| Archivo | Marca | Proporción | Tamaño recomendado | Notas |
|---|---|---|---|---|
| `marcas/transilvania.webp` | Café Transilvania | **Cuadrado** (el logo se ajusta sin recortarse) | 1000 × 1000 | Fondo negro. También sale en la página de Transilvania, donde el negro se funde con el fondo. |
| `marcas/vampirica.webp` | Vampírica Bitch | **Cuadrado** (llena la caja y **sí se recorta**) | 1200 × 1200 | |
| `marcas/jason-myers.webp` | Jason Myers | **Cuadrado** (se ajusta sin recortarse) | 1000 × 1000 o 1536 × 1024 | Fondo negro. |
| `marcas/nino-muerto.webp` | Niño Muerto Company | **Cuadrado** (se ajusta sin recortarse) | 1000 × 1000 | Fondo negro. |

Logos con fondo **negro o transparente**: la caja es negra.

### Fotos de productos en la carta (opcionales)

| Archivo | Dónde sale | Proporción | Tamaño recomendado | Notas |
|---|---|---|---|---|
| `src/assets/carta/*.webp` | A la izquierda de un plato o producto, en `/carta/` o `/transilvania/` (96 px; 72 px en celular). Al tocarla se abre en grande (hasta 1200 px) y se puede acercar | **Cuadrado** (la foto se muestra completa, sin recortes) | **1200 × 1200**, < 300 KB | Se activa con la línea `imagen: archivo.webp` debajo del plato en `contenido/*.md` (ver [CARTA.md](CARTA.md#poner-foto-a-un-producto)). Recuadro blanco en Transilvania; usa fotos de empaque sobre **fondo blanco**. También acepta un enlace `https://…`: al publicar, la imagen enlazada se descarga y se reduce igual que las subidas; si no se puede descargar o deja de cargar, se muestra el recuadro «Imagen no disponible» (`src/components/ImagenNoDisponible.astro`). Hoy no hay ninguna. |

### Fotos de reserva (no se usan hoy)

Están en `src/assets/fotos/` listas para cuando se quiera cambiar algo: `interior-barra.webp`, `plato-huevos.webp`, `trago-bulldog.webp`, `trago-vino.webp`.

---

## Cómo hacer los cambios más comunes

### Reemplazar una foto por otra

1. Prepara la foto nueva: tamaño y proporción según la tabla, formato WebP (en [squoosh.app](https://squoosh.app)).
2. Ponle **exactamente el mismo nombre** que la que reemplaza (por ejemplo `trago-copas.webp`).
3. Súbela a la misma carpeta, encima de la anterior.
   - **En GitHub (sin instalar nada):** abre la carpeta `src/assets/fotos/` → **Add file → Upload files** → arrastra la foto → **Commit changes**. GitHub reemplaza la anterior porque se llama igual.
4. En unos 2 minutos la web ya muestra la foto nueva.

### Cambiar la extensión o el nombre de una foto

Si la foto nueva es `.jpg` o tiene otro nombre, hay que cambiar también la línea que la carga. Busca el nombre viejo en `src/pages/` (por ejemplo `trago-copas.webp`) y cambia la línea `import tragoCopas from '../assets/fotos/trago-copas.webp';` por el nombre nuevo. Después borra la foto vieja.

### Agregar el afiche de un evento

Sube la imagen a `src/assets/afiches/` y escribe su nombre en `contenido/eventos.md` (`afiche: nombre-del-archivo.webp`). Guía completa: [EVENTOS.md](EVENTOS.md).

### Cambiar el texto alternativo de una foto

Cada foto tiene una descripción para personas ciegas y para Google, el atributo `alt="…"`. Está en la misma línea de la foto dentro de `src/pages/index.astro`. Si cambias la foto, **cambia también su descripción**: debe decir lo que se ve («Copas de vino tinto entre velas y calaveras»). Las fotos decorativas llevan `alt=""`.

### Cambiar la imagen para compartir (`og.jpg`)

Diseña una imagen de **1200 × 630 px**, guárdala como `og.jpg` (JPG, menos de 300 KB) y reemplaza `public/og.jpg`. WhatsApp y Facebook guardan la vista previa por días: para ver la nueva al instante, prueba el enlace en [developers.facebook.com/tools/debug](https://developers.facebook.com/tools/debug/).

---

## Por qué estos tamaños

Los espacios más grandes de la web miden como máximo **unos 900 píxeles** en pantalla. En pantallas de alta densidad (celulares, Mac) se necesita el doble, así que **1440–1920 px** en el lado largo cubre todo con margen. El sitio genera solo las versiones más pequeñas.

| Si subes… | Pasa esto |
|---|---|
| Una foto de 4000 px y 8 MB | Se ve bien (el sitio la reduce sola), pero la publicación tarda más y el repositorio pesa más sin ninguna ventaja. Mejor redúcela antes. |
| Una foto de más de 10 MB | **La publicación se detiene** con el aviso «La imagen pesa … MB y el límite es 10 MB». Redúcela y vuelve a subirla. La web anterior sigue en línea mientras tanto. |
| Una foto de 600 px | Se verá borrosa en pantallas grandes. |
| Una foto horizontal donde el espacio es vertical | Se recortan los lados; puede perderse lo importante. |
| Un PNG con fondo blanco para un logo | Se verá un recuadro blanco sobre el fondo negro. Usa fondo negro o transparente. |
