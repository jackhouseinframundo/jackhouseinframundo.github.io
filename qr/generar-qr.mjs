// Genera el código QR de Jack House con la J gótica en el centro (ver CENTRO más abajo).
// Uso (desde la carpeta web/):
//   npm install --no-save qrcode opentype.js
//   node qr/generar-qr.mjs                                         → QR de la portada
//   node qr/generar-qr.mjs https://jackhouseinframundo.github.io/carta/ carta  → otro enlace, con sufijo en el nombre
// Crea qr/qr-jackhouse[-sufijo].svg/.png y la tarjeta para imprimir. Instrucciones en qr/LEEME.md.
import QRCode from 'qrcode';
import opentype from 'opentype.js';
import sharp from 'sharp';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const WEB = fileURLToPath(new URL('..', import.meta.url)).replace(/[\\/]$/, '');
const URL_QR = process.argv[2] ?? 'https://jackhouseinframundo.github.io/';
const SUFIJO = process.argv[3] ? '-' + process.argv[3] : '';
/** Qué va en el centro del QR: jota | cruz | escudo | nada */
const CENTRO = process.env.CENTRO ?? 'jota';
const SALIDA = `${WEB}/qr`;

const C = { fondo: '#0b0808', hueso: '#f1e6d2', papel: '#efe3cb', tinta: '#140b0b', sangre: '#b0121d', viva: '#e5212d', ceniza: '#a89a88' };

// --- Escudo: la casa en llamas recortada en círculo ---
const escudo = `${WEB}/src/assets/marcas/jackhouse-escudo.webp`;
const D = 600;
const mascara = Buffer.from(`<svg width="${D}" height="${D}"><circle cx="${D / 2}" cy="${D / 2}" r="${D / 2}" fill="#fff"/></svg>`);
const casa = await sharp(escudo).extract({ left: 150, top: 95, width: 540, height: 540 }).resize(D, D).flatten({ background: '#1a0606' })
  .composite([{ input: mascara, blend: 'dest-in' }]).png().toBuffer();
const casaB64 = 'data:image/png;base64,' + casa.toString('base64');

// --- Texto convertido en trazos (no depende de fuentes instaladas) ---
const fuente = (f) => { const b = readFileSync(`${WEB}/node_modules/@fontsource/${f}`); return opentype.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength)); };
const gotica = fuente('manufacturing-consent/files/manufacturing-consent-latin-400-normal.woff');
const cinzel = fuente('cinzel/files/cinzel-latin-600-normal.woff');
function texto(f, s, size, cx, y, color, espacio = 0) {
  const escala = size / f.unitsPerEm;
  const glifos = f.stringToGlyphs(s);
  const ancho = glifos.reduce((a, g) => a + g.advanceWidth * escala, 0) + espacio * (glifos.length - 1);
  let x = cx - ancho / 2, d = '';
  for (const g of glifos) { d += g.getPath(x, y, size).toPathData(2); x += g.advanceWidth * escala + espacio; }
  return `<path d="${d}" fill="${color}"/>`;
}

/** Dibuja una letra con su contorno real centrado en (cx, cy), no su línea base. */
function letraCentrada(f, letra, size, cx, cy, color) {
  const g = f.charToGlyph(letra), bb = g.getBoundingBox(), s = size / f.unitsPerEm;
  const x = cx - ((bb.x1 + bb.x2) / 2) * s, y = cy + ((bb.y1 + bb.y2) / 2) * s;
  return `<path d="${g.getPath(x, y, size).toPathData(2)}" fill="${color}"/>`;
}
// La J gótica carga su peso abajo (el rizo): centrada al milímetro se ve baja.
// Se sube un poco (en fracción del radio) para que se vea centrada.
const AJUSTE_J = Number(process.env.AJUSTE_J ?? 0.04);

// --- El código QR ---
const qr = QRCode.create(URL_QR, { errorCorrectionLevel: 'H' });
const n = qr.modules.size, m = (r, c) => qr.modules.get(r, c);
const esOjo = (r, c) => (r < 7 && c < 7) || (r < 7 && c >= n - 7) || (r >= n - 7 && c < 7);
const centro = (n - 1) / 2, radioLogo = n * 0.17; // tamaño de referencia del logo
// Círculo del centro: con la J es más pequeño (la J conserva su tamaño). Tapa ~8 % del código; el nivel H aguanta 30 %.
const radioDisco = radioLogo * (CENTRO === 'jota' ? 0.72 : 1);

function qrSVG(t, x0, y0) { // t = tamaño de cada módulo
  let s = '';
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
    if (!m(r, c) || esOjo(r, c)) continue;
    if (CENTRO !== 'nada' && Math.hypot(r - centro, c - centro) < radioDisco + 0.8) continue;
    s += `<circle cx="${(x0 + (c + 0.5) * t).toFixed(1)}" cy="${(y0 + (r + 0.5) * t).toFixed(1)}" r="${(t * 0.5).toFixed(2)}"/>`;
  }
  let ojos = '';
  for (const [r, c] of [[0, 0], [0, n - 7], [n - 7, 0]]) {
    const x = x0 + c * t, y = y0 + r * t;
    ojos += `<rect x="${x + t / 2}" y="${y + t / 2}" width="${6 * t}" height="${6 * t}" rx="${1.8 * t}" fill="none" stroke="${C.sangre}" stroke-width="${t}"/>`;
    // centro del ojo: cuadro de 3×3 (los lectores lo necesitan así para orientarse)
    const cx = x + 3.5 * t, cy = y + 3.5 * t;
    ojos += `<rect x="${cx - 1.5 * t}" y="${cy - 1.5 * t}" width="${3 * t}" height="${3 * t}" rx="${0.7 * t}" fill="${C.tinta}"/>`;
  }
  const lx = x0 + (centro + 0.5) * t, ly = y0 + (centro + 0.5) * t, R = radioLogo * t, Rd = radioDisco * t;
  const disco = `<circle cx="${lx}" cy="${ly}" r="${Rd + 0.55 * t}" fill="${C.tinta}"/>` +
    `<circle cx="${lx}" cy="${ly}" r="${Rd + 0.2 * t}" fill="none" stroke="${C.viva}" stroke-width="${0.18 * t}"/>`;
  // Centro: «J» gótica (como en el logo), la cruz de la web, el escudo en llamas o nada
  const k = (R * 1.5) / 36; // la cruz mide 24 × 36
  const centros = {
    jota: disco + letraCentrada(gotica, 'J', R * 1.5, lx, ly - R * AJUSTE_J, C.hueso),
    cruz: `<circle cx="${lx}" cy="${ly}" r="${R + 0.55 * t}" fill="${C.papel}"/>` +
      `<g transform="translate(${lx - 12 * k} ${ly - 18 * k}) scale(${k})" fill="${C.sangre}">` +
      `<path d="M10.5 0h3v8.5H22v3h-8.5V36h-3V11.5H2v-3h8.5Z"/><path d="M0 10l2-1.5V13Z M24 10l-2-1.5V13Z M12 36l-2.2-2h4.4Z"/></g>`,
    escudo: disco + `<image href="${casaB64}" x="${lx - R}" y="${ly - R}" width="${2 * R}" height="${2 * R}"/>`,
    nada: '',
  };
  const logo = centros[CENTRO];
  return `<g fill="${C.tinta}">${s}</g>${ojos}${logo}`;
}

// 1) QR solo (papel hueso, margen de 4 módulos)
{
  const t = 24, borde = 4 * t, L = n * t + 2 * borde;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${L} ${L}" width="${L}" height="${L}">` +
    `<rect width="${L}" height="${L}" rx="${t * 1.5}" fill="${C.papel}"/>${qrSVG(t, borde, borde)}</svg>`;
  writeFileSync(`${SALIDA}/qr-jackhouse${SUFIJO}.svg`, svg);
  await sharp(Buffer.from(svg), { density: 150 }).resize(2000, 2000).png().toFile(`${SALIDA}/qr-jackhouse${SUFIJO}.png`);
}

// 2) Tarjeta completa (para imprimir en mesas, volantes o pantalla)
{
  const W = 1200, H = 1840, t = 22, lado = n * t, panel = lado + 8 * t;
  const px = (W - panel) / 2, py = 360;
  const esquina = (x, y, sx, sy) => `<path d="M${x} ${y + sy * 70}V${y}H${x + sx * 70}" fill="none" stroke="${C.sangre}" stroke-width="3"/>` +
    `<path d="M${x + sx * 14} ${y + sy * 40}V${y + sy * 14}H${x + sx * 40}" fill="none" stroke="${C.sangre}" stroke-width="1.5" opacity=".7"/>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
<defs><radialGradient id="brasa" cx="50%" cy="45%" r="65%"><stop offset="0" stop-color="#3a0b0e"/><stop offset=".55" stop-color="#160909"/><stop offset="1" stop-color="${C.fondo}"/></radialGradient></defs>
<rect width="${W}" height="${H}" fill="url(#brasa)"/>
<rect x="34" y="34" width="${W - 68}" height="${H - 68}" fill="none" stroke="${C.hueso}" stroke-opacity=".14"/>
${esquina(56, 56, 1, 1)}${esquina(W - 56, 56, -1, 1)}${esquina(56, H - 56, 1, -1)}${esquina(W - 56, H - 56, -1, -1)}
${texto(gotica, 'Jack House', 150, W / 2, 215, C.hueso)}
${texto(cinzel, 'INFRAMUNDO', 30, W / 2, 285, C.viva, 14)}
<rect x="${px - 10}" y="${py - 10}" width="${panel + 20}" height="${panel + 20}" rx="30" fill="none" stroke="${C.sangre}" stroke-width="2"/>
<rect x="${px}" y="${py}" width="${panel}" height="${panel}" rx="24" fill="${C.papel}"/>
${qrSVG(t, px + 4 * t, py + 4 * t)}
${texto(cinzel, 'ESCANEA', 46, W / 2, py + panel + 120, C.hueso, 12)}
<path d="M${W / 2 - 150} ${py + panel + 162}H${W / 2 - 24}M${W / 2 + 24} ${py + panel + 162}H${W / 2 + 150}" stroke="${C.sangre}" stroke-width="2"/>
<path d="M${W / 2} ${py + panel + 150}l9 12l-9 12l-9-12z" fill="${C.viva}"/>
${texto(cinzel, 'Y DESCIENDE', 46, W / 2, py + panel + 228, C.viva, 12)}
${texto(cinzel, 'ANTRO CULTURAL · ENVIGADO', 22, W / 2, H - 92, C.ceniza, 6)}
</svg>`;
  writeFileSync(`${SALIDA}/qr-jackhouse${SUFIJO}-tarjeta.svg`, svg);
  await sharp(Buffer.from(svg), { density: 144 }).resize(W * 2, H * 2).png().toFile(`${SALIDA}/qr-jackhouse${SUFIJO}-tarjeta.png`);
}
console.log(`QR de ${URL_QR} listo en qr/ (versión ${qr.version}, ${n}×${n} módulos). Pruébalo con varios celulares antes de imprimir.`);
