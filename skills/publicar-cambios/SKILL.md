---
name: publicar-cambios
description: Verificar y publicar cambios del sitio de Jack House en GitHub Pages (check, build, revisión visual, commit, push y seguimiento del despliegue), o volver atrás un cambio publicado. Úsala al terminar cualquier cambio o cuando pidan «súbelo», «publícalo» o «despliégalo».
---

# Publicar cambios

Cada `push` a `main` publica el sitio solo (`.github/workflows/deploy.yml`) en **https://jackhouseinframundo.github.io/**. Publicar es **público e inmediato**, así que no se hace sin la aprobación explícita de la persona.

## 1. Verificar

```sh
npm run check      # 0 errores
npm run build      # debe terminar en «Complete!»
```

Si tienes un navegador disponible:
- Levanta el sitio con `npm run dev` o `npm run preview`.
- Revisa `http://localhost:4321/` y las páginas tocadas en **escritorio y en 375 px de ancho**.
- La puerta +18 aparece en cada navegador nuevo. Para saltarla en pruebas: `localStorage.setItem('jackhouse-mayor-de-edad','1')`.
- Comprueba que no haya scroll horizontal: `document.documentElement.scrollWidth` debe ser igual al ancho de la ventana.

## 2. Pedir aprobación

Resume qué cambió y pregunta si se publica. Sin un «sí», detente aquí con el commit hecho, pero sin push.

## 3. Publicar

```sh
git add -A
git commit -m "Descripción corta en español"
git push
```

- Los mensajes de commit van en español, en presente o infinitivo («Sube el precio del Negroni»).
- **No subas** `node_modules/`, `dist/` ni `.astro/`: ya están en `.gitignore`.

## 4. Confirmar el despliegue

Con GitHub CLI:

```sh
gh run list -R jackhouseinframundo/jackhouseinframundo.github.io -L 1
gh run watch <id> -R jackhouseinframundo/jackhouseinframundo.github.io --exit-status
```

O en la pestaña **Actions** del repositorio. Después comprueba el sitio en línea; por ejemplo, busca un texto nuevo con `curl -s https://jackhouseinframundo.github.io/ | grep "…"`. GitHub Pages puede tardar unos segundos más que el workflow en servir la versión nueva.

## Si falla

- **Falla «construir»:** lee el log (`gh run view <id> --log-failed`). Los errores de la carta y los eventos dicen el archivo y la línea. El sitio anterior **sigue en línea**.
- **Falla «publicar» con 404:** GitHub Pages está apagado. Debe estar en **Settings → Pages → Source: GitHub Actions**. Cambiar esa configuración es una decisión de la persona dueña del repositorio.

## Volver atrás

```sh
git revert <commit>   # crea un commit que deshace ese cambio
git push
```

No uses `git push --force` ni reescribas el historial de `main`.
