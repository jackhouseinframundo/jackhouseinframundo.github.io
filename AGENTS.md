# Instrucciones para asistentes de IA

Este archivo es para cualquier asistente de programación: Claude Code, Codex, Cursor, GitHub Copilot, Gemini, Windsurf, Aider, etc. Las personas tienen su propia guía en `README.md` y `docs/`.

## El proyecto

Sitio web de **Jack House — Antro Cultural Inframundo**, un bar de cultura oscura en Envigado, Antioquia, Colombia. Estética Goth Gore e Inframundo. El contenido está en **español de Colombia**.

- **Stack:** Astro 7, sitio 100 % estático, TypeScript y CSS propio. No usa frameworks de UI ni Tailwind.
- **Publicación:** GitHub Pages con GitHub Actions. Cada push a `main` publica en https://jackhouseinframundo.github.io/.
- **Las personas que lo mantienen pueden no ser programadoras.** Explica los cambios en lenguaje simple.

## Comandos

```sh
npm install
npm run dev        # http://localhost:4321 (base "/")
npm run check      # astro check: debe dar 0 errores
npm run build      # genera dist/; falla con mensajes claros si la carta o los eventos están mal escritos
npm run preview
```

Requiere Node ≥ 22.23.4.

## Dónde está cada cosa

| Qué | Dónde | Notas |
|---|---|---|
| Carta Jack House | `contenido/carta.md` | Markdown con formato propio, que lee `src/lib/carta-md.ts`. **No edites la carta en `src/data/carta.ts`**: ese archivo solo la lee. |
| Carta Café Transilvania | `contenido/transilvania.md` | Mismo formato. |
| Eventos («Rituales») | `contenido/eventos.md` + `src/assets/afiches/` | Los lee `src/lib/eventos-md.ts`. |
| WhatsApp, horario, ubicación, reglas, manifiesto, marcas | `src/data/sitio.ts` | |
| Páginas y sus textos fijos | `src/pages/` | `index.astro`, `carta.astro`, `transilvania.astro`, `404.astro` |
| Componentes | `src/components/` | Encabezado, Pie, PuertaEdad, Horario, Brasas, Ornamento, SeccionCarta |
| Estilos globales y tokens | `src/styles/global.css` | |
| Imágenes | `src/assets/{fotos,afiches,marcas,carta}` | Siempre con `<Image>` de `astro:assets`. `carta/` = fotos opcionales de productos, referenciadas con `imagen:` en `contenido/*.md` (también acepta enlaces `https://`, que usan `<img>` con respaldo «Imagen no disponible»). |
| Código QR | `qr/` | Tarjeta e imagen del QR de la web y el programa que los genera (`qr/generar-qr.mjs`, instrucciones en `qr/LEEME.md`). No forma parte del sitio publicado. Si tocas el diseño, verifica que se escanee. |
| Publicación | `.github/workflows/deploy.yml` | `SITE_URL` y `BASE_PATH` se calculan del nombre del repo. |

**Mapa detallado, sección por sección:** `docs/MAPA.md`. Imágenes y tamaños: `docs/IMAGENES.md`. Diseño y voz: `docs/DISENO.md`.

## Skills (procedimientos paso a paso)

Antes de una tarea de estos tipos, **lee el `SKILL.md` correspondiente y síguelo**:

| Tarea | Skill |
|---|---|
| Precios, platos y secciones de la carta | `skills/actualizar-carta/SKILL.md` |
| Eventos y afiches | `skills/gestionar-eventos/SKILL.md` |
| Fotos, logos, og.jpg | `skills/cambiar-imagenes/SKILL.md` |
| WhatsApp, horario, textos, manifiesto, marcas | `skills/editar-datos-y-textos/SKILL.md` |
| Verificar, commit, push y despliegue | `skills/publicar-cambios/SKILL.md` |

## Reglas

1. **No publiques sin permiso.** `git push` a `main` pone el cambio en línea para todo el mundo. Haz commit local y pregunta.
2. **Verifica siempre** con `npm run check` y `npm run build`. Si hay navegador, revisa también en escritorio y en 375 px de ancho.
3. **Enlaces internos:** usa `url()` o `base` de `src/lib/url.ts`, nunca rutas escritas a mano que empiecen con `/`. Así el sitio funciona con dominio propio o en un subdirectorio. `trailingSlash: 'always'`.
4. **Imágenes:** en `src/assets/` y con `<Image>` (con `widths`, `sizes` y `width` igual al mayor de los `widths`, para que nunca se publique el original a tamaño completo), salvo `public/og.jpg` y `public/favicon.svg`. Siempre con `alt` descriptivo, o `alt=""` si son decorativas. Límite: 10 MB por archivo (`astro.config.mjs` detiene el build si se supera).
5. **No rompas los ids:** las secciones `{#id}` de la carta y los ids de la portada (`#antro`, `#cocina`, `#barra`, `#rituales`, `#reglas`, `#manifiesto`, `#dominios`, `#visitanos`) se usan en enlaces.
6. **Voz:** lee `docs/DISENO.md#voz-y-tono` antes de escribir textos. Goth Gore, dramático y poético, en tú. Nunca presentes lo oscuro como «raro». Hay frases que son de Jack House y no se reescriben sin pedirlo.
7. **No inventes datos de negocio:** precios, horarios, direcciones, bandas o ingredientes. Si falta un dato, pregunta. Si propones un texto, dilo.
8. **Accesibilidad:** conserva el foco visible, `prefers-reduced-motion`, el contraste y la estructura de encabezados.
9. **Diseño:** usa las variables de `global.css` (`--sangre`, `--hueso`…) y las clases `.gotica`, `.cap`, `.boton`, `.revelar`. No agregues dependencias si no son necesarias.
10. **Documentación:** si agregas una sección, un espacio de imagen o un dato, actualiza `docs/MAPA.md` (y `docs/IMAGENES.md` si es una imagen).
11. **Archivos:** UTF-8. Los commits van en español.

## Referencias de Astro

- Rutas y páginas: https://docs.astro.build/en/guides/routing/
- Componentes: https://docs.astro.build/en/basics/astro-components/
- Imágenes: https://docs.astro.build/en/guides/images/
- Estilos: https://docs.astro.build/en/guides/styling/
