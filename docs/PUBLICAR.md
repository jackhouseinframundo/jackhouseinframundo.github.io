# Cómo se publica la web

La web vive en **GitHub Pages**. Funciona así: **cada vez que se guarda un cambio en la rama `main`, el sitio se reconstruye y se publica solo** en unos 2 minutos.

- Sitio: **https://jackhouseinframundo.github.io/**
- Repositorio: **https://github.com/jackhouseinframundo/jackhouseinframundo.github.io**
- Publicación: `.github/workflows/deploy.yml` (GitHub Actions)

---

## Opción A · Desde el navegador (sin instalar nada)

Ideal para cambiar precios, eventos, textos o fotos.

1. Abre el archivo en GitHub y haz clic en el lápiz ✏️. Para subir fotos: **Add file → Upload files**.
2. Haz el cambio y pulsa **Commit changes**.
3. Ve a la pestaña **Actions**: amarillo = publicando · ✅ = publicado · ❌ = error (el sitio anterior sigue en línea).
4. Recarga la web. Si no ves el cambio, fuerza la recarga con **Ctrl + Shift + R** (en el celular, abre el enlace en una pestaña de incógnito).

## Opción B · En tu computador (para cambios grandes)

Necesitas **Node.js 22.23.4 o más nuevo** (la versión LTS actual sirve) ([nodejs.org](https://nodejs.org)) y **Git**.

```sh
git clone https://github.com/jackhouseinframundo/jackhouseinframundo.github.io.git jackhouse
cd jackhouse
npm install          # solo la primera vez
npm run dev          # abre http://localhost:4321 y se actualiza al guardar
```

Antes de subir:

```sh
npm run check        # revisa errores de código
npm run build        # construye el sitio como en GitHub (si falla aquí, fallará allá)
npm run preview      # muestra la versión construida en http://localhost:4321
```

Subir:

```sh
git add -A
git commit -m "Describe el cambio"
git push
```

## Opción C · Con un asistente de IA

Abre el proyecto con tu asistente (Claude Code, Codex, Cursor, Copilot, Gemini…) y pídele lo que necesitas: «sube el Negroni a 42.000», «agrega el evento del 31 de octubre con este afiche». El archivo `AGENTS.md` y la carpeta `skills/` le explican cómo trabajar en este proyecto. **Revisa lo que hizo antes de publicar.**

---

## Si algo sale mal

| Problema | Qué hacer |
|---|---|
| ❌ en Actions | Abre la ejecución fallida y luego el paso **construir**. El mensaje dice qué archivo y qué línea fallaron. Corrige y guarda otra vez. |
| La web muestra algo roto y quieres volver atrás | En GitHub, abre **Commits**, busca el cambio que la dañó y revisa qué cambió. Para deshacerlo: `git revert <código-del-commit>` y `git push`, o edita el archivo y déjalo como estaba. |
| No veo el cambio | Espera a que Actions termine (✅) y recarga con Ctrl + Shift + R. |
| La página se ve sin estilos (texto azul subrayado) | Copia guardada vieja en el navegador: Ctrl + Shift + R o una ventana de incógnito. |

---

## Dominio propio (por ejemplo `jackhouse.co`)

1. Compra el dominio (en Namecheap, GoDaddy, el registrador .co, etc.).
2. En GitHub: **Settings → Pages → Custom domain** → escribe el dominio → **Save**. Activa **Enforce HTTPS** cuando aparezca disponible.
3. En el registrador del dominio, crea los registros DNS que indica GitHub ([guía oficial](https://docs.github.com/es/pages/configuring-a-custom-domain-for-your-github-pages-site)): cuatro registros `A` hacia las IP de GitHub Pages y un `CNAME` de `www` hacia `jackhouseinframundo.github.io`.
4. En `.github/workflows/deploy.yml`, cambia `SITE_URL` a `https://tudominio.com` y `BASE_PATH` a `/`.
5. En `astro.config.mjs`, cambia el valor por defecto de `site` al dominio nuevo.

## Cómo funciona por dentro

- **Astro** genera páginas HTML estáticas (no hay servidor ni base de datos), así que es rápida, segura y gratis de alojar.
- El workflow tiene dos pasos: **construir** (`withastro/action`, Node 22) y **publicar** (`actions/deploy-pages`).
- La dirección del sitio se calcula sola a partir del nombre de la organización y del repositorio: el repo `<org>.github.io` se publica en la raíz.
- Pages está configurado en **Settings → Pages → Source: GitHub Actions**.
