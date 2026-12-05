---
name: cambiar-imagenes
description: Reemplazar, agregar u optimizar fotos y logos del sitio de Jack House (portada, collage, platos, tragos, gente, logos de marcas, imagen para compartir og.jpg, favicon). Úsala cuando pidan cambiar una foto, poner una imagen nueva o arreglar una imagen pesada, borrosa o mal recortada.
---

# Cambiar imágenes

Antes de empezar, lee `docs/IMAGENES.md`: tiene la tabla de **cada espacio** con su archivo, proporción, tamaño recomendado y notas. `docs/MAPA.md` dice dónde sale cada foto.

## Reglas

- Las imágenes de contenido van en `src/assets/` (`fotos/`, `afiches/`, `marcas/`). Astro las optimiza al construir con `<Image>` de `astro:assets`, así que **no las pongas en `public/`**.
- Solo `public/og.jpg` (1200 × 630) y `public/favicon.svg` se publican tal cual.
- Formato preferido: **WebP**. Lado largo de 1440 a 1920 px. Idealmente menos de 400 KB (menos de 500 KB en afiches).
- **Límite: 10 MB por archivo** en `src/assets/` (lo revisa `astro.config.mjs`; el build se detiene si se supera). Por debajo del límite el sitio reduce cualquier foto sola, pero conviértela igual: publicar es más rápido y el repo pesa menos.
- Cada `<Image>` lleva `width` igual al mayor de sus `widths` (así nunca se publica el original a tamaño completo).
- El logo del escudo (`marcas/jackhouse-escudo.webp`) **debe tener transparencia**.
- Los logos de dominios necesitan fondo negro o transparente (la caja es negra y cuadrada).
- Respeta la proporción del espacio, porque la foto se recorta con `object-fit: cover`. Si el motivo queda mal encuadrado, ajusta `object-position`; el ejemplo es `pos` en la lista `firmas` de `src/pages/index.astro`.

## Reemplazar una foto (camino más simple)

1. Convierte la nueva al mismo nombre y extensión que la actual:
   ```sh
   node -e "require('sharp')(process.argv[1]).rotate().resize({width:1440,height:1920,fit:'inside',withoutEnlargement:true}).webp({quality:80}).toFile(process.argv[2])" ORIGEN.jpg src/assets/fotos/NOMBRE.webp
   ```
   `.rotate()` aplica la orientación EXIF de las fotos tomadas con celular. Ajusta `width` y `height` según la tabla de `docs/IMAGENES.md`.
2. Actualiza el `alt` de esa imagen en `src/pages/*.astro` para que describa lo que se ve en la foto nueva. Las fotos decorativas llevan `alt=""`.
3. Si cambias el nombre o la extensión, actualiza el `import` correspondiente y borra el archivo viejo.

## Agregar una foto en un lugar nuevo

1. Ponla en `src/assets/fotos/`.
2. Impórtala en la página: `import miFoto from '../assets/fotos/mi-foto.webp';`.
3. Úsala con el patrón del sitio:
   ```astro
   <Image src={miFoto} alt="Descripción" widths={[480, 800]} sizes="(max-width: 900px) 90vw, 26rem" />
   ```
   Define `widths` según el ancho máximo en pantalla (hasta ~2×) y `sizes` según el diseño.
4. Documenta el nuevo espacio en `docs/IMAGENES.md` y `docs/MAPA.md`.

## Fotos de personas

Usa solo fotos que Jack House haya publicado o aprobado. No uses fotos de bancos de imágenes como si fueran del lugar: su antiguo sitio de Wix tenía fotos de stock que **no** son de Jack House.

## Verificación

```sh
npm run build
```

El build muestra cuánto pesaba cada imagen y cuánto pesa optimizada. Revisa la foto en el navegador, en escritorio y en un ancho de 375 px. No publiques sin aprobación; usa la skill `publicar-cambios`.
