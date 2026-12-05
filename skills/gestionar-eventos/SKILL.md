---
name: gestionar-eventos
description: Agregar, cambiar o quitar eventos («Rituales») de la portada de Jack House, con su afiche, fecha, frase y detalles. Úsala cuando pidan publicar un evento, una fiesta, un concierto o una noche temática, o cambiar su afiche.
---

# Gestionar eventos

Los eventos están en `contenido/eventos.md` y los afiches en `src/assets/afiches/`. La guía completa está en `docs/EVENTOS.md`.

## Formato

```md
## Nombre del evento
fecha: AAAA-MM-DD                      ← obligatoria
frase: Texto grande en cursiva         ← opcional
afiche: nombre-del-archivo.webp        ← opcional; debe existir en src/assets/afiches/
- Detalle 1                            ← cada «- » es un punto de la lista
- Detalle 2
```

Solo se aceptan esas líneas. Cualquier otra cosa detiene el build con un mensaje claro.

## Pasos para un evento nuevo

1. **Afiche** (si lo hay):
   - Conviértelo a WebP, unos 1440 px de ancho y menos de 500 KB (límite duro: 10 MB). Con `sharp`, que ya está instalado:
     ```sh
     node -e "require('sharp')(process.argv[1]).resize({width:1440,withoutEnlargement:true}).webp({quality:80}).toFile(process.argv[2])" ORIGEN.jpg src/assets/afiches/nombre-del-evento.webp
     ```
   - Nombre en minúsculas, con guiones, sin tildes ni espacios.
2. **Fecha:** si te dicen «el sábado» o «el 31», calcula la fecha completa en hora de Colombia (America/Bogota) y **confírmala** con la persona si hay ambigüedad.
3. **Escribe el bloque** en `contenido/eventos.md`. El orden no importa: se ordenan por fecha.
4. **No inventes** bandas, precios, horarios ni artistas. Si falta un dato, pregunta o déjalo fuera. La `frase` puede proponerse en el tono de `docs/DISENO.md#voz-y-tono`, avisando que es una propuesta.
5. **Verifica:**
   ```sh
   npm run build
   ```
   Si tienes servidor de desarrollo, revisa la sección `#rituales` de `http://localhost:4321/`.

## Comportamiento automático

- El evento se oculta solo al día siguiente de su fecha (script al final de `src/pages/index.astro`). No hace falta borrarlo, aunque puedes hacerlo para mantener el archivo limpio.
- Si no quedan eventos vigentes, se muestra el aviso de Instagram.
- El botón «Reserva tu lugar» usa el WhatsApp de `src/data/sitio.ts`.

## Al terminar

Resume el evento tal como quedó: nombre, fecha legible y afiche. No publiques sin aprobación; usa la skill `publicar-cambios`.
