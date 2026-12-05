# Cómo publicar un evento («Rituales»)

Los eventos salen en la portada, en el **Círculo IV · Rituales**, con afiche, fecha, nombre, una frase y una lista de detalles.

Se editan en **[`contenido/eventos.md`](../contenido/eventos.md)**. Los afiches van en **`src/assets/afiches/`**.

---

## Formato

```md
## La Candelada del Diablo                    ← nombre del evento
fecha: 2026-12-05                             ← año-mes-día (obligatoria)
frase: Las brujas no arden. Los malditos sí.  ← frase grande en cursiva (opcional)
afiche: candelada-del-diablo.webp             ← imagen en src/assets/afiches/ (opcional)
- Banda en vivo: Paralel — rock clásico       ← cada «- » es un punto de la lista
- Cumbia dark en vivo, diciembrina y melancólica
```

| Línea | Qué hace |
|---|---|
| `## Nombre` | Empieza un evento. Sale en letra gótica grande. |
| `fecha: AAAA-MM-DD` | Día del evento. La web la muestra como «sábado, 5 de diciembre». **Obligatoria.** |
| `frase: …` | Texto grande en cursiva bajo el nombre. |
| `afiche: archivo.webp` | El afiche. El archivo debe existir en `src/assets/afiches/` (si no, la publicación avisa cuál falta). |
| `- …` | Un detalle (banda, horario, cover, invitados…). Cada uno sale con una estrella roja. |

Debajo de cada evento, el botón **«Reserva tu lugar»** lleva al WhatsApp de reservas.

## Cómo funciona solo

- **Al día siguiente de la fecha, el evento desaparece de la web** (con la hora de Colombia). No hay que borrarlo.
- Si hay varios eventos, se muestran **en orden de fecha**.
- Si no queda ninguno vigente, la sección dice: *«El próximo ritual aún no tiene fecha. Se anuncia primero en @jackhouseinframundo.»*

> Detalle técnico: el evento vencido se quita apenas se abre la página, aunque el sitio no se haya vuelto a publicar.

---

## Paso a paso: un evento nuevo

1. **Prepara el afiche**: vertical (3 : 4 es lo ideal), unos **1440 px de ancho**, en WebP o JPG, de menos de 500 KB ([squoosh.app](https://squoosh.app) lo convierte). Si pesa más, el sitio lo reduce solo, pero el límite es 10 MB por archivo. Se muestra completo, sin recortes, un poco inclinado y con sombra roja.
2. **Ponle un nombre simple**: minúsculas y guiones, sin espacios ni tildes. Ejemplo: `noche-de-brujas.webp`.
3. **Súbelo** a `src/assets/afiches/`. En GitHub: abre esa carpeta → **Add file → Upload files** → **Commit changes**.
4. **Escribe el evento** en `contenido/eventos.md` (en GitHub: abre el archivo → lápiz ✏️):
   ```md
   ## Noche de Brujas
   fecha: 2027-10-31
   frase: Ven disfrazado de lo que realmente eres.
   afiche: noche-de-brujas.webp
   - Desde las 8:00 p. m.
   - DJ invitado: …
   ```
5. **Commit changes**. En unos 2 minutos está en la web.

## Errores frecuentes

| Mensaje en Actions | Solución |
|---|---|
| *La fecha va como año-mes-día* | Escribe `fecha: 2027-10-31`, no «31 de octubre». |
| *No encuentro el afiche «…»* | El nombre en `afiche:` no coincide con el archivo subido (revisa mayúsculas, tildes y la extensión `.webp`/`.jpg`). El mensaje lista los afiches que sí existen. |
| *Al evento «…» le falta la línea fecha* | Agrega `fecha: AAAA-MM-DD`. |
| *No reconozco esta línea* | Solo se aceptan `fecha:`, `frase:`, `afiche:` y líneas que empiecen con `- `. |

## Para quien programa

Lector: `src/lib/eventos-md.ts` (`leerEventos`). `src/data/sitio.ts` lo llama y busca los afiches en `src/assets/afiches/` con `import.meta.glob`, mediante `aficheDe(nombre)`. La plantilla está en `src/pages/index.astro` (sección `#rituales`) y el script que oculta los eventos pasados, al final de ese archivo.
