---
name: editar-datos-y-textos
description: Cambiar datos generales y textos del sitio de Jack House — WhatsApp, horario, ubicación, Instagram, conceptos de la marca, reglas, manifiesto, marcas aliadas (dominios), títulos y frases de secciones, puerta +18, página 404. Úsala para cualquier cambio de texto que no sea la carta ni los eventos.
---

# Editar datos y textos

## Dónde está cada cosa

- **Datos que se repiten** → `src/data/sitio.ts`: `sitio` (nombre, conceptos, descripción, año, ubicación, mapa, whatsapp, instagram), `horario`, `notaHorario`, `reglas`, `manifiesto`, `dominios`. La guía campo por campo está en `docs/DATOS.md`.
- **Textos fijos de las secciones** → `src/pages/*.astro` y `src/components/*.astro`. Busca la frase exacta con grep. El mapa completo de qué texto vive dónde está en `docs/MAPA.md`.
- La carta y los eventos **no** van aquí: usa las skills `actualizar-carta` y `gestionar-eventos`.

## Reglas de los datos

- `whatsapp`: solo dígitos, con el indicativo 57 y sin `+` ni espacios. Ejemplo: `'573028306385'`. Si queda vacío (`''`), «Reservar» abre el chat de Instagram.
- `horario`: el índice 0 es **domingo**. `abre` y `cierra` van en horas de 24 h y aceptan decimales (`14.5` = 2:30 p. m.). Un cierre después de medianoche se escribe como 24 + horas (`25` = 1:00 a. m.). Actualiza `texto` a mano para que coincida. Un día cerrado se escribe sin `abre`/`cierra`.
- `conceptos` debe tener **4** elementos: la portada los muestra en 2 líneas de a 2.
- Comillas simples en TypeScript. Para apóstrofos dentro del texto usa `’`.

## Reglas de voz (importantes)

Lee `docs/DISENO.md#voz-y-tono` antes de escribir cualquier texto. En resumen:

- Tono **Goth Gore**: dramático, poético, un poco aterrador. Habla de tú.
- **Nunca** presentes lo oscuro como «raro». No describas la decoración. Ni solemne genérico («tapiz», «sumérgete») ni de barrio.
- Frases cortas, imágenes concretas (fuego, sangre, noche, la casa que arde).
- **Hay frases que son de Jack House**; la lista está en `docs/DISENO.md`. No las cambies sin que te lo pidan expresamente.
- Si propones textos nuevos, presenta 2 o 3 opciones y deja que la persona elija.

## Pasos

1. Ubica el texto o el dato (grep o `docs/MAPA.md`).
2. Cambia solo lo pedido.
3. Verifica:
   ```sh
   npm run check
   npm run build
   ```
4. Revisa en el navegador, en escritorio y en 375 px, porque los textos largos pueden romper la composición: los títulos en gótica, los botones y los conceptos de la portada.
5. Si agregaste o moviste algo, actualiza `docs/MAPA.md`.

No publiques sin aprobación; usa la skill `publicar-cambios`.
