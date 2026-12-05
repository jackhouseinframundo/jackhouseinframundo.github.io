# Mapa del sitio

Este documento dice **qué hay en cada parte de la web y de dónde sale**: qué archivo tiene cada texto, cada foto y cada dato. Si quieres cambiar algo, busca aquí la parte de la página y te dirá exactamente qué archivo tocar.

> **Convención de este documento**
> 📝 = texto · 🖼️ = imagen · ⚙️ = comportamiento automático · 🔗 = enlace
> Las rutas de archivo empiezan desde la carpeta del proyecto (`web/`).

---

## Índice

1. [Las carpetas, en una mirada](#1-las-carpetas-en-una-mirada)
2. [Partes que salen en todas las páginas](#2-partes-que-salen-en-todas-las-páginas)
3. [Página de inicio, sección por sección](#3-página-de-inicio-sección-por-sección)
4. [Página «La Carta»](#4-página-la-carta)
5. [Página «Café Transilvania»](#5-página-café-transilvania)
6. [Página de error 404](#6-página-de-error-404)
7. [Lo que no se ve: buscadores y redes sociales](#7-lo-que-no-se-ve-buscadores-y-redes-sociales)
8. [Comportamientos automáticos](#8-comportamientos-automáticos)
9. [Direcciones de cada página y sección](#9-direcciones-de-cada-página-y-sección)

---

## 1. Las carpetas, en una mirada

```
web/
├── contenido/            ← ✏️ LO QUE MÁS SE EDITA (archivos de texto sencillos)
│   ├── carta.md              La carta de Jack House: platos, precios, secciones
│   ├── transilvania.md       La carta de Café Transilvania
│   └── eventos.md            Los eventos («Rituales») de la portada
│
├── src/
│   ├── data/
│   │   └── sitio.ts          ✏️ Horario, WhatsApp, ubicación, reglas, manifiesto, marcas aliadas
│   ├── assets/               🖼️ IMÁGENES (el sitio las optimiza solas)
│   │   ├── fotos/                Fotos del antro, platos, tragos y gente
│   │   ├── afiches/              Afiches de eventos (se usan desde eventos.md)
│   │   ├── carta/                Fotos opcionales de productos (se usan desde carta.md / transilvania.md)
│   │   └── marcas/               Logos: escudo de Jack House, Transilvania, Vampírica…
│   ├── pages/                📄 UNA PÁGINA POR ARCHIVO (y sus textos fijos)
│   │   ├── index.astro           Inicio
│   │   ├── carta.astro           La Carta
│   │   ├── transilvania.astro    Café Transilvania
│   │   └── 404.astro             «Te perdiste en la oscuridad»
│   ├── components/           🧩 Piezas que se repiten (encabezado, pie, horario…)
│   ├── layouts/Base.astro    🧱 El esqueleto común de todas las páginas
│   ├── styles/global.css     🎨 Colores, letras, botones, animaciones
│   └── lib/                  ⚙️ Lectores de la carta y los eventos (no se tocan)
│
├── public/               Archivos que se publican tal cual
│   ├── favicon.svg           Ícono de la pestaña del navegador
│   └── og.jpg                Imagen al compartir el enlace en WhatsApp/redes
│
├── docs/                 📚 Esta documentación
├── skills/               🤖 Instrucciones paso a paso para asistentes de IA
└── .github/workflows/    🚀 Publicación automática en GitHub Pages
```

**Regla general:** casi todo lo que se cambia con frecuencia está en `contenido/` o en `src/data/sitio.ts`. Los textos fijos de cada sección (títulos, frases) están dentro de las páginas en `src/pages/`.

---

## 2. Partes que salen en todas las páginas

### 2.1 Puerta de mayoría de edad (+18)

Lo primero que ve un visitante nuevo: una pantalla roja que pregunta si es mayor de edad.

| | Qué | Dónde se cambia |
|---|---|---|
| 📝 | «Solo mayores de 18», «Esta puerta solo se abre para adultos», texto y botones | `src/components/PuertaEdad.astro` |
| ⚙️ | Se recuerda la respuesta en ese navegador (no vuelve a preguntar) | `src/components/PuertaEdad.astro`, clave `jackhouse-mayor-de-edad` |
| 🔗 | «Todavía no» lleva a google.com | `src/components/PuertaEdad.astro` |

> Los buscadores (Google) sí ven todo el contenido: la puerta solo tapa la página visualmente.

### 2.2 Encabezado (barra superior)

| | Qué | Dónde se cambia |
|---|---|---|
| 📝 | «Jack House / INFRAMUNDO» (izquierda, enlace al inicio) | `src/components/Encabezado.astro` |
| 🔗 | Menú: El Antro · La Carta · Rituales · Manifiesto · Transilvania · Visítanos | `src/components/Encabezado.astro`, lista `enlaces` |
| 🔗 | Botón «Reservar» → WhatsApp | número en `src/data/sitio.ts` → `whatsapp` |
| ⚙️ | Transparente arriba; se vuelve oscuro al bajar | `src/components/Encabezado.astro` |
| ⚙️ | En pantallas de **1100 px o menos** el menú se esconde y aparece el botón ☰ | `src/components/Encabezado.astro` (`@media (max-width: 1100px)`) |

### 2.3 Menú del celular (pantalla completa)

Se abre con el botón ☰. Muestra las mismas secciones numeradas I–VI en letra gótica y el botón «Reservar en el Inframundo». Se cierra con ✕, con la tecla Escape o al tocar un enlace.
Todo en `src/components/Encabezado.astro` (está fuera de la etiqueta `<header>` a propósito: si se mete dentro, el menú queda atrapado en la franja superior).

### 2.4 Pie de página

| | Qué | Dónde se cambia |
|---|---|---|
| 📝 | «Jack House» + conceptos («Antro cultural · Cultura oscura · Alternativa · Emergente») | conceptos en `src/data/sitio.ts` → `conceptos` |
| 📝 | «Aquí la oscuridad es hogar.» | `src/components/Pie.astro` |
| 🔗 | Enlaces: La carta · Café Transilvania · Manifiesto · Horario y ubicación | `src/components/Pie.astro` |
| 🔗 | Botón «Reservar» y @jackhouseinframundo | `src/data/sitio.ts` → `whatsapp`, `instagram` |
| 📝 | Aviso legal de alcohol y año (el año se pone solo) | `src/components/Pie.astro` |
| 📝 | «Universo creado con Niño Muerto Company» | `src/components/Pie.astro` |
| 🖼️ | Línea de alambre de púas arriba del pie | dibujo SVG en `src/components/Ornamento.astro` (tipo `puas`) |

---

## 3. Página de inicio, sección por sección

Archivo: **`src/pages/index.astro`**. Las secciones van en este orden de arriba hacia abajo. Cada una tiene un «círculo» numerado (I–VII), como los círculos del infierno de Dante.

```
┌─────────────────────────────────────────┐
│  PORTADA (hero)                          │  escudo, conceptos, Ver la carta / Reservar
├─────────────────────────────────────────┤
│  CÍRCULO I    · El Antro        #antro   │  texto + 3 fotos en collage
│  ─ alambre de púas ─                     │
│  CÍRCULO II   · La Cocina       #cocina  │  4 platos firma
│  CÍRCULO III  · La Barra        #barra   │  cinta de cócteles + lista + 2 fotos + Vampírica
│  CÍRCULO IV   · Rituales        #rituales│  evento con afiche + 4 fotos de gente
│  CÍRCULO V    · Antes de venir  #reglas  │  4 reglas
│  CÍRCULO VI   · Manifiesto   #manifiesto │  7 principios (fondo morado)
│  CÍRCULO VII  · Dominios       #dominios │  4 marcas aliadas
│  EL FONDO     · Visítanos     #visitanos │  ubicación, botones, horario
└─────────────────────────────────────────┘
```

### Portada (hero)

| | Qué | Dónde se cambia |
|---|---|---|
| 🖼️ | Foto de fondo (rosas marchitas), oscurecida y con zoom lento | `src/assets/fotos/interior-rosa.webp` |
| ⚙️ | Brasas que suben (90 partículas) | `src/components/Brasas.astro`, `densidad={90}` en `index.astro` |
| 📝 | «Envigado · desde 2018» (letra pequeña arriba) | `index.astro` (clase `kicker`); el año en `sitio.ts` → `desde` |
| 🖼️ | Escudo de Jack House (casa en llamas), con fondo transparente | `src/assets/marcas/jackhouse-escudo.webp` |
| 📝 | «Antro cultural ✦ Cultura oscura / Alternativa ✦ Emergente» (2 líneas, gótica) | `src/data/sitio.ts` → `conceptos` (deben ser **4**: se muestran de a dos) |
| 🔗 | Botón «Ver la carta» → `/carta/` · Botón «Reservar» → WhatsApp | `index.astro` |
| 📝 | «Desciende» con una línea roja animada | `index.astro` (clase `descender`) |

### Círculo I · El Antro (`#antro`)

| | Qué | Dónde se cambia |
|---|---|---|
| 📝 | Título «El Antro» y «Somos el refugio de la resistencia…» (frase de ellos) | `index.astro` |
| 📝 | Dos párrafos («Desde 2018, en la Calle de la Buena Mesa…», «Trae lo que cargas por dentro…») | `index.astro` |
| 📝 | Tres sellos: Cocina · de cocción lenta / Barra · coctelería sádica / Música · bohemian & heavy | `index.astro` (lista `sellos`) |
| 🖼️ | Foto grande: pared con retratos de vampiros | `src/assets/fotos/interior-vampiros.webp` |
| 🖼️ | Foto mediana: florero-ataúd con rosa | `src/assets/fotos/interior-ataud.webp` |
| 🖼️ | Foto mediana: altar con neón | `src/assets/fotos/interior-altar.webp` |

### Círculo II · La Cocina de Lecter (`#cocina`)

| | Qué | Dónde se cambia |
|---|---|---|
| 📝 | «La Cocina de Lecter», «Gore & Goth Kitchen», párrafo de cocción lenta | `index.astro` |
| 📝 | **4 platos firma**: nombre, porción y precio | Se leen solos de `contenido/carta.md`. Qué platos se muestran: lista `firmas` en `index.astro` |
| 🖼️ | Costillas del diablo | `src/assets/fotos/plato-costillas.webp` (se encuadra hacia abajo: `pos: '50% 88%'`) |
| 🖼️ | Solomito antro | `src/assets/fotos/plato-solomito.webp` |
| 🖼️ | Chata parrillera | `src/assets/fotos/plato-carne.webp` |
| 🖼️ | Texas Chainsaw Ramen (es su afiche) | `src/assets/fotos/afiche-ramen.webp` |
| 🔗 | Botón «La carta completa» | `index.astro` |

> ⚙️ Si un plato firma se renombra o se borra de `carta.md`, su tarjeta desaparece sola (no se rompe nada). Para que vuelva, el nombre en la lista `firmas` debe coincidir con el de la carta (sin el ★; mayúsculas no importan).

### Círculo III · La Barra (`#barra`)

| | Qué | Dónde se cambia |
|---|---|---|
| 📝 | Cinta roja inclinada que corre con los nombres de los cócteles | Sale sola de la sección `{#cocteles}` de `contenido/carta.md` |
| 📝 | «La Barra», «Coctelería sádica · Música letal», «Bebidas dignas del antro más polémico de la ciudad» | `index.astro` |
| 📝 | Lista de los **primeros 5 cócteles** con su descripción | Orden de la sección `{#cocteles}` en `contenido/carta.md` |
| 🖼️ | Foto grande: copas de vino entre velas y calaveras | `src/assets/fotos/trago-copas.webp` |
| 🖼️ | Foto mediana: martini con libro de Stephen King | `src/assets/fotos/trago-martini.webp` |
| 🖼️ | Tarjeta rosada **Vampírica Bitch**: foto de botellas | `src/assets/fotos/vampirica-botellas.webp` |
| 📝 | Texto de la tarjeta Vampírica (frase de ellos) y enlace a su Instagram | `index.astro` |

### Círculo IV · Rituales (`#rituales`)

| | Qué | Dónde se cambia |
|---|---|---|
| 📝 | «Rituales», «Noches que no se olvidan, aunque lo intentes» | `index.astro` |
| 📝 | Evento: fecha, nombre, frase, lista de detalles | `contenido/eventos.md` (guía: [EVENTOS.md](EVENTOS.md)) |
| 🖼️ | Afiche del evento (inclinado, con sombra roja) | `src/assets/afiches/` (el nombre se pone en `eventos.md`) |
| 🔗 | Botón «Reserva tu lugar» → WhatsApp | `sitio.ts` → `whatsapp` |
| ⚙️ | El evento desaparece al día siguiente de su fecha (hora de Colombia) | `index.astro` (script al final) |
| 📝 | Si no hay eventos: «El próximo ritual aún no tiene fecha. Se anuncia primero en @jackhouseinframundo.» | `index.astro` (clase `sin-eventos`) |
| 🖼️ | Franja de 4 fotos de gente («las almas del antro») | `gente-barra.webp`, `gente-amigas.webp`, `gente-cuero.webp`, `gente-sombra.webp` en `src/assets/fotos/` |

### Círculo V · Antes de venir (`#reglas`)

| | Qué | Dónde se cambia |
|---|---|---|
| 📝 | «Antes de venir», «Léelo antes de cruzar la puerta» | `index.astro` |
| 📝 | Las 4 reglas (título + explicación) — son de ellos | `src/data/sitio.ts` → `reglas` |
| 📝 | «Acepta las reglas del inframundo y serás bien atendido en el infierno.» — de ellos | `index.astro` |

### Círculo VI · Manifiesto (`#manifiesto`) — fondo morado

| | Qué | Dónde se cambia |
|---|---|---|
| 📝 | «Manifiesto» y «Somos el refugio de la resistencia. Un lugar donde la oscuridad no discrimina.» | `index.astro` |
| 📝 | 7 principios numerados (título de ellos + frase corta) | `src/data/sitio.ts` → `manifiesto` |
| 📝 | Cierre: «Entra como eres: la noche te acoge en un abrazo. Aquí la oscuridad es hogar.» | `index.astro` |

### Círculo VII · Los dominios del Inframundo (`#dominios`)

Cuatro tarjetas de las marcas del universo Jack House. Cada tarjeta tiene su color.

| Marca | Rol | Logo (🖼️) | Enlace | Color |
|---|---|---|---|---|
| Café Transilvania | Coffee shop | `marcas/transilvania.webp` | página interna `/transilvania/` | verde `#3fae4a` |
| Vampírica Bitch | Bukowski Beer | `marcas/vampirica.webp` (llena la caja) | Instagram | magenta `#ff3d7f` |
| Jason Myers | Clothing | `marcas/jason-myers.webp` | Instagram | gris claro `#d9d9d9` |
| Niño Muerto Company | Estudio creativo | `marcas/nino-muerto.webp` | Instagram | lila `#b88cff` |

Textos, roles y enlaces: `src/data/sitio.ts` → `dominios`. Colores: `index.astro` (clases `dominio--…`).

### El fondo · Visítanos (`#visitanos`)

| | Qué | Dónde se cambia |
|---|---|---|
| 📝 | «Calle de la Buena Mesa · Envigado, Antioquia» | `src/data/sitio.ts` → `ubicacion` |
| 📝 | «La puerta está en la Calle Muerta. Las mesas se llenan pronto: reserva antes de descender.» | `index.astro` |
| 🔗 | «Reservar» → WhatsApp · «Cómo llegar» → Google Maps | `sitio.ts` → `whatsapp`, `mapa` |
| 📝 | Tabla de horario (lunes a domingo), con el día de hoy resaltado | `src/data/sitio.ts` → `horario` |
| ⚙️ | Aviso «Abierto ahora» / «Cerrado · hoy abrimos a las…» | `src/components/Horario.astro` (hora de Colombia) |
| 📝 | Nota bajo el horario (festivos) | `src/data/sitio.ts` → `notaHorario` |
| ⚙️ | Brasas (40 partículas) | `densidad={40}` en `index.astro` |

---

## 4. Página «La Carta»

Archivo: **`src/pages/carta.astro`** · Dirección: `/carta/`

| | Qué | Dónde se cambia |
|---|---|---|
| 🖼️ | Foto de fondo de la portada (solomito, muy oscurecida) | `src/assets/fotos/plato-solomito.webp` |
| 📝 | «Jack House · by La Cocina de Lecter», «La Carta», «Gore & Goth Kitchen · Cocción lenta» | `carta.astro` |
| 📝 | Índice pegajoso de categorías (se queda arriba al bajar y marca dónde estás) | Sale solo de las secciones `##` de `contenido/carta.md` |
| 📝 | Grupos «Cocina» y «Barra», con su alambre de púas | Líneas `# Cocina` y `# Barra` de `contenido/carta.md` |
| 📝 | Cada sección: número romano (automático), título, lema, intro, platos | `contenido/carta.md` (guía: [CARTA.md](CARTA.md)) |
| 📝 | Aviso final: precios en pesos, cocción lenta, aviso legal | `carta.astro` |
| 🔗 | «Reservar mesa» → WhatsApp | `sitio.ts` → `whatsapp` |

**Cómo se ve un plato:**

```
✝ COSTILLAS DEL DIABLO ·································· $79.900   ← ★ = dorado + cruz roja
  ENTRE 800 Y 950 GR                                                ← porción:
  Corte largo, desde la espina (caimán). Cocción lenta…             ← descripción
  ┌──────────────────────────────────────────────┐
  │ + Crema bourbon                       $6.000 │                  ← adiciones (+)
  └──────────────────────────────────────────────┘
  Incluye acompañante                                               ← nota:
```

Con `imagen:` (opcional), el plato lleva una foto cuadrada pequeña a la izquierda, completa y sin recortes (por ejemplo, el empaque de una marca de café). Las fotos van en `src/assets/carta/`, o puede ser un enlace `https://…`; si el enlace se cae, se muestra «Imagen no disponible» (`src/components/ImagenNoDisponible.astro`).

La pieza que dibuja cada sección es `src/components/SeccionCarta.astro` (la comparten la carta y Transilvania). También contiene el **visor de fotos**: al tocar la foto de un plato se abre en grande (versión de hasta 1200 px), con zoom de 2,5× al tocar y arrastre para moverse.

---

## 5. Página «Café Transilvania»

Archivo: **`src/pages/transilvania.astro`** · Dirección: `/transilvania/`

Tiene su propio estilo: portada negra con brillo verde y la carta sobre papel claro (como sus cartas impresas), con títulos negros, acentos verdes y precios rojos.

| | Qué | Dónde se cambia |
|---|---|---|
| 🖼️ | Logo Transilvania Coffee Shop (su fondo negro se funde con la portada) | `src/assets/marcas/transilvania.webp` |
| 📝 | «Para quienes despiertan cuando el sol se rinde.» y «Un dominio de Jack House…» | `transilvania.astro` |
| 📝 | Índice pegajoso (verde) y secciones con platos | `contenido/transilvania.md` |
| 🔗 | «Volver al Inframundo» | `transilvania.astro` |
| 🎨 | Colores del papel y acentos | `transilvania.astro` (bloque `.pergamino`) |

---

## 6. Página de error 404

Archivo: **`src/pages/404.astro`**. Sale cuando alguien abre una dirección que no existe.
📝 «Error 404 · Te perdiste en la oscuridad · Aquí no hay nada. O nada que quieras encontrar.» · 🔗 «Volver a la luz» · ⚙️ brasas (60).

---

## 7. Lo que no se ve: buscadores y redes sociales

Todo en `src/layouts/Base.astro`, con datos de `src/data/sitio.ts`:

| Qué | De dónde sale |
|---|---|
| Título de la pestaña: «La Carta · Jack House — Antro Cultural Inframundo» | `titulo` de cada página + `sitio.nombreLargo` |
| Descripción para Google | `sitio.descripcion` (o la `descripcion` propia de la carta y de Transilvania) |
| Imagen al compartir el enlace (WhatsApp, Facebook, X) | `public/og.jpg` — **1200 × 630 px** |
| Ícono de la pestaña | `public/favicon.svg` (cruz roja sobre negro) |
| Ficha para Google como bar (BarOrPub): nombre, ciudad, Instagram, año | `Base.astro` (bloque `application/ld+json`) |
| Idioma | `es-CO` |

---

## 8. Comportamientos automáticos

| ⚙️ | Qué hace | Dónde vive |
|---|---|---|
| Puerta +18 | Pregunta una vez por navegador | `components/PuertaEdad.astro` |
| Abierto / cerrado | Calcula con la hora de Colombia si está abierto, incluidos los cierres después de medianoche | `components/Horario.astro` |
| Eventos que caducan | Oculta los eventos pasados y muestra el aviso de Instagram si no queda ninguno | script al final de `pages/index.astro` |
| Brasas | Partículas de fuego en un `<canvas>`; se pausan cuando no se ven | `components/Brasas.astro` |
| Aparición al bajar | Los bloques con clase `revelar` aparecen con un desenfoque suave al entrar en pantalla | `layouts/Base.astro` + `styles/global.css` |
| Entrada de la portada | El escudo y los conceptos aparecen al cargar (solo CSS, no depende de JavaScript) | clase `entrada` en `styles/global.css` |
| Grano de película | Textura animada muy sutil sobre todo el sitio | `body::after` en `styles/global.css` |
| Movimiento reducido | Si el teléfono/computador pide «reducir movimiento», se apagan las animaciones | `styles/global.css` (`prefers-reduced-motion`) |
| Índice activo de la carta | Marca la categoría que estás viendo y la desplaza a la vista | script en `pages/carta.astro` |
| Botón Reservar | Va a WhatsApp con el mensaje «Hola Jack House, quiero reservar en el Inframundo.»; si `whatsapp` está vacío, va al chat de Instagram | `src/data/sitio.ts` → `reservarHref` |
| Imágenes | Se convierten y se hacen en varios tamaños al publicar; cada teléfono baja la que le sirve | `astro:assets` (automático) |

---

## 9. Direcciones de cada página y sección

Sitio: **https://jackhouseinframundo.github.io/**

| Para enlazar a… | Dirección |
|---|---|
| Inicio | `/` |
| Una sección del inicio | `/#antro` · `/#cocina` · `/#barra` · `/#rituales` · `/#reglas` · `/#manifiesto` · `/#dominios` · `/#visitanos` |
| La carta | `/carta/` |
| Una sección de la carta | `/carta/#carnes`, `/carta/#cocteles`… (el `{#id}` de cada sección en `carta.md`) |
| Café Transilvania | `/transilvania/` (y `/transilvania/#cafe`, `#especiales`, `#sandwiches`…) |

> Útil para la bio de Instagram o para un código QR en las mesas: `https://jackhouseinframundo.github.io/carta/`
