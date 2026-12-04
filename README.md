# Jack House — Antro Cultural Inframundo

Sitio web de Jack House (Envigado, Antioquia). Hecho con [Astro](https://astro.build) y publicado en GitHub Pages.

## Desarrollo

```sh
npm install
npm run dev      # http://localhost:4321/jackhouse.github.io/
npm run build    # genera dist/
```

## Dónde se edita el contenido

| Qué | Archivo |
| --- | --- |
| Carta de cocina y barra (platos, precios) | `src/data/carta.ts` |
| Carta de Café Transilvania | `src/data/transilvania.ts` |
| Horario, eventos, reglas, manifiesto, WhatsApp, enlaces | `src/data/sitio.ts` |
| Fotos | `src/assets/fotos/` |

Los eventos se ocultan solos cuando pasa su fecha.

## Publicación

Cada push a `main` construye y publica con GitHub Actions (`.github/workflows/deploy.yml`).
En el repositorio: **Settings → Pages → Source: GitHub Actions**.

Para un dominio propio, cambia `SITE_URL` y `BASE_PATH` (a `/`) en el workflow.
