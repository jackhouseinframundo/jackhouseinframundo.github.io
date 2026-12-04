/** Ruta base del sitio, siempre terminada en "/" (funciona en GitHub Pages y en dominio propio). */
export const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
/** Construye una ruta interna: url('carta/') → /jackhouse.github.io/carta/ */
export const url = (ruta = '') => base + ruta.replace(/^\//, '');
