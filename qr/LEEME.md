# Código QR de Jack House

El QR lleva a **https://jackhouseinframundo.github.io/** y lleva en el centro la **J gótica** de Jack House.
La dirección de la web no cambia, así que **un QR impreso sirve para siempre**: aunque cambien la carta, los precios o los eventos, lleva a la versión actual.

| Archivo | Para qué |
|---|---|
| [`qr-jackhouse-tarjeta.png`](qr-jackhouse-tarjeta.png) | Tarjeta lista para imprimir (mesas, barra, volantes) o mostrar en pantalla. 2400 × 3680 px. |
| [`qr-jackhouse-tarjeta.svg`](qr-jackhouse-tarjeta.svg) | La misma tarjeta en vector: **la que hay que mandar a la imprenta** (se amplía sin perder calidad). |
| [`qr-jackhouse.png`](qr-jackhouse.png) | Solo el QR, 2000 × 2000 px, para meterlo en un afiche, un post o un diseño propio. |
| [`qr-jackhouse.svg`](qr-jackhouse.svg) | Solo el QR, en vector. |
| [`generar-qr.mjs`](generar-qr.mjs) | El programa que los crea (para hacer otros, ver abajo). |

<img src="qr-jackhouse-tarjeta.png" alt="Tarjeta con el QR de Jack House" width="320">

## Para imprimir

- **Tamaño mínimo del QR:** 2,5 × 2,5 cm en mesas y volantes. Para escanear de lejos (pared, afiche), unos **10 cm por cada metro** de distancia.
- **No le cambies los colores** a algo de menos contraste ni lo pongas sobre una foto: el fondo hueso es parte del código.
- **No lo estires** ni le recortes el borde claro.
- **Pruébalo siempre** con varios celulares (iPhone y Android, con la cámara normal) antes de mandar a imprimir muchos.

## Hacer un QR para otra página

Por ejemplo, uno que lleve directo a la carta (ideal para las mesas). Desde la carpeta `web/`, en una terminal:

```sh
npm install --no-save qrcode opentype.js
node qr/generar-qr.mjs https://jackhouseinframundo.github.io/carta/ carta
node qr/generar-qr.mjs https://jackhouseinframundo.github.io/transilvania/ transilvania
```

Se crean `qr-jackhouse-carta.png`, `qr-jackhouse-carta-tarjeta.png`, etc. en esta carpeta.

**Si cambias el diseño** en `generar-qr.mjs`, ten cuidado con los «ojos» (los tres cuadros rojos de las esquinas): su centro debe ser un cuadro de 3 × 3. Con otras formas (rombos, estrellas) muchos celulares dejan de leerlo. El círculo del centro tapa cerca del 8 % del código; el QR aguanta hasta el 30 %, pero no conviene agrandarlo mucho más.

Para cambiar lo que va en el centro, antepón `CENTRO=` al comando (en PowerShell: `$env:CENTRO="nada"; node qr/generar-qr.mjs`). Opciones: `jota` (la J gótica, la de ahora), `cruz` (la cruz roja de la web), `escudo` (la casa en llamas; con tanto detalle se pierde en tamaños pequeños) y `nada` (QR limpio).
