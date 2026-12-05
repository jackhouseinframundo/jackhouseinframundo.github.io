# Jack House — Antro Cultural Inframundo

Sitio web de **Jack House**, antro cultural de Envigado, Antioquia.
*Antro cultural · Cultura oscura · Alternativa · Emergente.*

🔥 **https://jackhouseinframundo.github.io/**

<p align="center"><a href="qr/"><img src="qr/qr-jackhouse-tarjeta.png" alt="Código QR de Jack House: escanea y desciende" width="280"></a></p>

<p align="center"><b>Código QR de la web</b>, listo para imprimir: <a href="qr/">archivos y cómo usarlo</a>.</p>

---

## Quiero cambiar…

| Quiero… | Abre este archivo | Guía |
|---|---|---|
| 💲 **Un precio, un plato o un cóctel** | [`contenido/carta.md`](contenido/carta.md) | [Cómo cambiar la carta](docs/CARTA.md) |
| ☕ **La carta de Café Transilvania** | [`contenido/transilvania.md`](contenido/transilvania.md) | [Cómo cambiar la carta](docs/CARTA.md) |
| 🕯️ **Publicar un evento** | [`contenido/eventos.md`](contenido/eventos.md) + afiche en `src/assets/afiches/` | [Cómo publicar un evento](docs/EVENTOS.md) |
| 📱 **El WhatsApp de reservas** | [`src/data/sitio.ts`](src/data/sitio.ts) → `whatsapp` | [Datos generales](docs/DATOS.md) |
| 🕐 **El horario** | [`src/data/sitio.ts`](src/data/sitio.ts) → `horario` | [Datos generales](docs/DATOS.md#horario--el-horario-de-la-semana) |
| 📜 **Reglas, manifiesto o marcas aliadas** | [`src/data/sitio.ts`](src/data/sitio.ts) | [Datos generales](docs/DATOS.md) |
| 🖼️ **Una foto** | La carpeta `src/assets/` (mismo nombre de archivo) | [Guía de imágenes](docs/IMAGENES.md) |
| ✍️ **Un título o una frase de la página** | Búscala en `src/pages/` | [Mapa del sitio](docs/MAPA.md) |
| 🗺️ **Saber qué archivo maneja cada parte** | — | [Mapa del sitio](docs/MAPA.md) |
| 🔳 **El código QR** (o uno para la carta) | La carpeta [`qr/`](qr/) | [Cómo usarlo y crear otros](qr/LEEME.md) |

**Lo más fácil:** edita desde GitHub. Abre el archivo, pulsa el lápiz ✏️, haz el cambio y dale a **Commit changes**. La web se actualiza sola en unos 2 minutos.

> Si escribes algo mal, **la web no se rompe**: la publicación se detiene y el sitio anterior sigue en línea. En la pestaña **Actions** verás qué línea corregir.

---

## Toda la documentación

| Documento | Para qué |
|---|---|
| [docs/MAPA.md](docs/MAPA.md) | Cada parte de cada página: qué texto, foto o dato la alimenta y en qué archivo está |
| [docs/CARTA.md](docs/CARTA.md) | Cambiar la carta y sus precios, con ejemplos |
| [docs/EVENTOS.md](docs/EVENTOS.md) | Publicar eventos con su afiche |
| [docs/IMAGENES.md](docs/IMAGENES.md) | Cada foto del sitio, con proporción, tamaño, formato y peso recomendados |
| [docs/DATOS.md](docs/DATOS.md) | WhatsApp, horario, ubicación, reglas, manifiesto y marcas aliadas |
| [docs/DISENO.md](docs/DISENO.md) | Colores, letras, piezas y **cómo habla la marca** (voz y tono) |
| [docs/PUBLICAR.md](docs/PUBLICAR.md) | Cómo se publica, cómo trabajar en tu computador, dominio propio y qué hacer si algo falla |

## Con un asistente de IA

El proyecto trae instrucciones para cualquier asistente (Claude Code, Codex, Cursor, Copilot, Gemini…):

- [`AGENTS.md`](AGENTS.md): reglas generales del proyecto.
- [`skills/`](skills/): procedimientos paso a paso para cada tarea:
  - [actualizar la carta](skills/actualizar-carta/SKILL.md)
  - [gestionar eventos](skills/gestionar-eventos/SKILL.md)
  - [cambiar imágenes](skills/cambiar-imagenes/SKILL.md)
  - [editar datos y textos](skills/editar-datos-y-textos/SKILL.md)
  - [publicar cambios](skills/publicar-cambios/SKILL.md)

Abre el proyecto con tu asistente y pídele lo que necesitas en palabras normales, por ejemplo: *«sube el Negroni a 42.000»* o *«agrega el evento del 31 de octubre con este afiche»*. Revisa lo que hizo antes de publicar.

## En tu computador

Necesitas [Node.js](https://nodejs.org) 22.23.4 o más nuevo y Git.

```sh
git clone https://github.com/jackhouseinframundo/jackhouseinframundo.github.io.git jackhouse
cd jackhouse
npm install
npm run dev          # → http://localhost:4321
```

| Comando | Qué hace |
|---|---|
| `npm run dev` | Abre el sitio en tu computador y lo actualiza al guardar |
| `npm run check` | Busca errores en el código |
| `npm run build` | Construye el sitio como lo hará GitHub (si falla aquí, fallará allá) |
| `npm run preview` | Muestra la versión construida |

Al hacer `git push` a `main`, se publica solo. Más detalles en [docs/PUBLICAR.md](docs/PUBLICAR.md).

## Cómo está hecho

[Astro](https://astro.build) genera páginas estáticas, sin servidor ni base de datos: rápidas, seguras y gratis de alojar en GitHub Pages. Las fotos se optimizan solas al publicar. Las letras son Manufacturing Consent (la gótica de su marca), Cinzel y Cormorant Garamond.

```
contenido/   ← carta, Transilvania y eventos (lo que más se edita)
src/
  data/      ← datos generales (sitio.ts)
  assets/    ← fotos, afiches y logos
  pages/     ← una página por archivo
  components/← piezas que se repiten
  styles/    ← colores, letras, botones
docs/        ← esta documentación
skills/      ← instrucciones para asistentes de IA
```

---

Universo visual: **Jack House** · Sitio creado con **Niño Muerto Company**.
