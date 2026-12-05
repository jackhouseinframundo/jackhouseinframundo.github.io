// @ts-check
import process from "node:process";
import { readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { defineConfig } from 'astro/config';

// La web vive hoy en https://ninomuertocompany.github.io/jackhouse.github.io/
// Si algún día usan dominio propio, cambia SITE_URL y deja BASE_PATH en "/" (en el flujo de GitHub Actions).
const site = process.env.SITE_URL ?? 'https://jackhouseinframundo.github.io';
const base = process.env.BASE_PATH ?? '/';

// Límite de peso por imagen en src/assets/. El sitio reduce solo cada foto al tamaño en que se muestra,
// pero un archivo gigante hace lenta la publicación y pesa en el repositorio. Ver docs/IMAGENES.md.
const LIMITE_MB = 10;
const limiteImagenes = {
  name: 'limite-imagenes',
  hooks: {
    'astro:config:setup': () => {
      const raiz = 'src/assets';
      /** @param {string} dir */
      const revisar = (dir) => readdirSync(dir, { withFileTypes: true }).forEach((e) => {
        const ruta = join(dir, e.name);
        if (e.isDirectory()) return revisar(ruta);
        const mb = statSync(ruta).size / 1024 / 1024;
        if (mb > LIMITE_MB)
          throw new Error(
            `\n\n[${relative('.', ruta).split('\\').join('/')}] La imagen pesa ${mb.toFixed(1)} MB y el límite es ${LIMITE_MB} MB.\n` +
              '  Redúcela antes de subirla (tamaños ideales en docs/IMAGENES.md), por ejemplo en https://squoosh.app.\n',
          );
      });
      revisar(raiz);
    },
  },
};

export default defineConfig({
  integrations: [limiteImagenes],
  site,
  base,
  trailingSlash: 'always',
  build: { format: 'directory' },
  image: {
    layout: 'constrained',
    responsiveStyles: true,
    // Permite optimizar las imágenes enlazadas con «imagen: https://…» en la carta.
    remotePatterns: [{ protocol: 'https' }],
  },
});
