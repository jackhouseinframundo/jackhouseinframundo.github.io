---
name: actualizar-carta
description: Cambiar la carta de Jack House o de Café Transilvania — precios, platos, descripciones, porciones, adiciones, notas, platos destacados, orden o secciones. Úsala cuando pidan subir o bajar precios, agregar, quitar o renombrar un plato o cóctel, o reorganizar la carta.
---

# Actualizar la carta

La carta **no está en código**: está en dos archivos Markdown con un formato propio y estricto.

| Carta | Archivo |
|---|---|
| Jack House (grupos `# Cocina` y `# Barra`) | `contenido/carta.md` |
| Café Transilvania (sin grupos) | `contenido/transilvania.md` |

El formato completo está en `docs/CARTA.md` y en la cabecera de cada archivo. Léelo antes de editar.

## Formato (resumen)

```md
## Título de sección {#id-de-seccion}
lema: frase corta          (opcional)
intro: párrafo             (opcional)
pie: nota final            (opcional)

### ★ Nombre del plato — $45.000     ← ★ = destacado; precio opcional, siempre con $
porción: Entre 300 y 350 gr          (opcional)
Descripción en texto libre.          (cualquier línea que no sea otra cosa)
+ Adición — $6.000                   (opcional, varias)
nota: Texto de la nota               (opcional, varias)
imagen: archivo.webp                 (opcional; foto en src/assets/carta/ o enlace https://…)
```

**Fotos de producto:** para poner una, guarda la imagen cuadrada (unos 1200 × 1200 px, WebP, menos de 300 KB; se ve de cerca en el visor) en `src/assets/carta/` y agrega `imagen: archivo.webp` debajo del plato. Para convertirla: `node -e "require('sharp')(process.argv[1]).rotate().resize(1200,1200,{fit:'contain',background:'#fff',withoutEnlargement:true}).webp({quality:80}).toFile(process.argv[2])" ORIGEN.jpg src/assets/carta/nombre.webp`. Si el archivo no existe, el build falla y muestra la lista de las fotos disponibles. Límite: 10 MB por archivo; por debajo, el sitio la reduce sola.

**Enlaces:** `imagen: https://…` también funciona (debe empezar por `https://` y apuntar directo al archivo de imagen). Al construir, `SeccionCarta.astro` la descarga y la reduce con `getImage` (por eso `image.remotePatterns` permite cualquier `https`). Si no se puede descargar, el build avisa y sigue con el enlace directo; si el enlace se cae, la web muestra «Imagen no disponible» (`src/components/ImagenNoDisponible.astro`). Si la persona puede, recomiéndale subir el archivo: es permanente y se optimiza.

## Pasos

1. Abre el archivo que corresponda y ubica el plato o la sección. Busca por nombre sin importar mayúsculas.
2. Haz **solo** el cambio pedido. Conserva el formato exacto: `### `, raya ` — `, `$`, puntos de miles.
3. Escribe los precios como `$42.000` (punto de miles, sin decimales).
4. **No cambies ningún `{#id}` existente**: lo usan enlaces externos y la portada. En una sección nueva, usa un id en minúsculas, sin tildes ni espacios y que no se repita.
5. Respeta el texto de Jack House. Los nombres y descripciones de la carta son suyos: no los «mejores» ni los reescribas si no te lo piden.
6. Si es una descripción nueva y no te dan el texto, escribe una corta, concreta (ingredientes y preparación) y en el tono de `docs/DISENO.md#voz-y-tono`. Avisa que es inventada para que la confirmen.
7. Verifica:
   ```sh
   npm run build
   ```
   Si el formato está mal, el build se detiene con `[contenido/carta.md, línea N] …`. Corrige esa línea.
8. Si hay servidor de desarrollo (`npm run dev`), revisa `http://localhost:4321/carta/`. En Transilvania es `/transilvania/`.

## Dependencias que no debes romper

- La sección `{#cocteles}` alimenta la cinta de cócteles y la lista de los **primeros 5** en la portada (`src/pages/index.astro`).
- Los platos firma de la portada se buscan por nombre en la lista `firmas` de `src/pages/index.astro`: Costillas del diablo, Solomito antro y Chata parrillera (la cuadrícula se ajusta sola de 1 a 4 platos). Si renombras uno en la carta, **actualiza también su nombre en `firmas`**, o su tarjeta desaparecerá.
- Los números romanos de las secciones y el índice de la carta se generan solos.

## Al terminar

Resume qué cambió (plato → precio anterior → precio nuevo). No publiques (`git push`) sin que la persona lo apruebe; usa la skill `publicar-cambios`.
