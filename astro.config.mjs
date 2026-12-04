// @ts-check
import process from "node:process";
import { defineConfig } from 'astro/config';

// La web vive hoy en https://ninomuertocompany.github.io/jackhouse.github.io/
// Si algún día usan dominio propio, cambia SITE_URL y deja BASE_PATH en "/" (en el flujo de GitHub Actions).
const site = process.env.SITE_URL ?? 'https://ninomuertocompany.github.io';
const base = process.env.BASE_PATH ?? '/jackhouse.github.io';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  build: { format: 'directory' },
  image: { layout: 'constrained', responsiveStyles: true },
});
