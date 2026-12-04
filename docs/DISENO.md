# Sistema de diseño y voz

Cómo se ve y cómo habla Jack House en la web. Sirve para que cualquier cambio nuevo, hecho por una persona o por una IA, parezca parte del mismo sitio.

---

## La idea

**Inframundo · Goth Gore.** El sitio debe dar respeto y algo de miedo, y aun así ser fácil de usar en el celular. Negro profundo, sangre, fuego y letra gótica. Bajar por la página es descender por los círculos de un infierno (Dante), y cada sección es un «Círculo».

---

## Colores

Definidos en `src/styles/global.css` (`:root`). Úsalos por su nombre (`var(--sangre)`) y no con el código.

| Variable | Color | Uso |
|---|---|---|
| `--negro` | `#080605` | Fondo general |
| `--carbon` | `#120d0b` | Fondos de tarjetas |
| `--hollin` | `#1c1412` | Fondos secundarios |
| `--sangre` | `#c0141f` | Rojo principal: botones, bordes |
| `--sangre-viva` | `#e5212d` | Rojo encendido: hover, números, acentos |
| `--vino` | `#5c080d` | Rojo oscuro de fondos |
| `--brasa` | `#f2621b` | Naranja del fuego (brillos, brasas) |
| `--oro` | `#f0b54a` | Dorado: platos destacados, foco del teclado |
| `--hueso` | `#f1e6d2` | Texto principal (blanco hueso, nunca blanco puro) |
| `--pergamino` | `#e9dcc3` | Papel claro |
| `--ceniza` | `#a89a88` | Texto secundario |
| `--humo` | `#6f645a` | Texto terciario, líneas de puntos |
| `--violeta` / `--violeta-noche` | `#7b3fd1` / `#1a0c2b` | Sección Manifiesto |
| `--magenta` | `#ff3d7f` | Vampírica Bitch |

**Por marca:**
- Café Transilvania: verde `#3fae4a` y `#6fd07a`, papel `#f4efe6`, precios `#a3101a`.
- Jason Myers: gris `#d9d9d9`.
- Niño Muerto: lila `#b88cff`.

## Tipografías

Se instalan con el proyecto (paquetes Fontsource), así que no dependen de Google Fonts.

| Variable | Letra | Uso |
|---|---|---|
| `--f-gotica` (clase `.gotica`) | **Manufacturing Consent** (un solo grosor) | Títulos, nombre de la marca, conceptos, nombres de eventos. Es una gótica textura de la familia *Old English*: la misma letra de sus afiches y publicaciones (J afilada, k con asta alta). Gratuita (licencia OFL). |
| `--f-cap` (clase `.cap`) | **Cinzel** 400/600, en MAYÚSCULAS espaciadas | Etiquetas, menú, botones, nombres de platos, precios |
| `--f-texto` | **Cormorant Garamond** (variable) | Texto corrido, descripciones, frases en cursiva |

Regla: gótica solo para lo grande y lo corto. Nunca para párrafos. No le pongas negrita: la fuente tiene un solo grosor y la negrita falsa la deforma (`font-synthesis: none`).

> En sus piezas gráficas usan *Old English Text MT*, que viene con Microsoft Office pero no se puede usar en la web (licencia). *Manufacturing Consent* es su equivalente libre y casi idéntico. Antes se usaba UnifrakturCook, una fraktur más redonda que no se parecía a su marca.

## Piezas

| Pieza | Dónde | Cómo es |
|---|---|---|
| Botón `.boton` | `global.css` | Forma de hexágono alargado, rojo sangre, letra Cinzel; al pasar el mouse brilla como fuego |
| Botón fantasma `.boton--fantasma` | `global.css` | Igual, pero transparente con borde hueso |
| Ornamentos | `components/Ornamento.astro` | `divisor` (línea con cruz), `estrella` (✦), `cruz` (cruz gótica, platos destacados), `puas` (alambre de púas entre secciones) |
| Brasas | `components/Brasas.astro` | Partículas de fuego; `densidad` = cantidad |
| Sección de carta | `components/SeccionCarta.astro` | Título, lema, platos con puntos guía; se le cambian los colores con variables (`--titulo`, `--acento`, `--precio`, `--resalte`, `--texto-plato`, `--linea`) |
| Horario | `components/Horario.astro` | Tabla con el día actual resaltado y aviso de abierto/cerrado |
| Grano | `global.css` (`body::after`) | Textura de película animada, al 7 % |

## Medidas y pantallas

- **Ancho máximo del contenido:** 72rem (~1150 px). Márgenes laterales flexibles (`--pad`).
- **Alto del encabezado:** `--header: 4.25rem`.
- **Puntos de corte:**

| Ancho | Qué cambia |
|---|---|
| ≤ 1100 px | El menú se vuelve botón ☰ (pantalla completa) |
| ≤ 900 px | Las secciones de dos columnas (El Antro, La Barra, el evento, la tarjeta Vampírica) pasan a una |
| ≤ 760 px | El pie pasa a una columna; el índice de Transilvania se alinea a la izquierda y se desliza |
| ≤ 640 px | Los platos firma y las marcas aliadas se muestran de a una |

## Movimiento

- Los bloques aparecen al bajar (`.revelar`): suben 2rem y pasan de borroso a nítido en 1.1 s.
- La portada entra con `.entrada` (solo CSS).
- La foto de fondo de la portada «respira» con un zoom lento de 18 s.
- El escudo late con un resplandor de fuego cada 4 s.
- **Si el dispositivo pide reducir el movimiento, todo esto se apaga.** Hay que mantenerlo así.

## Accesibilidad (no negociable)

- Enlace «Saltar al contenido» para teclado.
- Foco visible en dorado al navegar con Tab.
- Toda foto con contenido lleva `alt` descriptivo; las decorativas, `alt=""`.
- Contraste: texto hueso o ceniza sobre negro. No poner texto gris sobre rojo.
- Idioma `es-CO`.

---

## Voz y tono

### Cómo habla Jack House

- **Dramático, poético y un poco aterrador. Goth Gore.** Imágenes en vez de descripciones: «la noche te acoge en un abrazo», «aquí la carne se rinde despacio».
- **Habla de tú**, con cercanía.
- **Nunca presenta lo oscuro como raro o exótico.** Para su gente, lo oscuro es su forma de ser, de entender y de vivir. No se explica ni se justifica.
- **Sin describir la decoración** («hay velas y cadenas»): se sugiere, no se inventaría.
- **No es solemne de manual ni de barrio.** Ni «tapiz de sombras» ni «parce, venga pues».
- **Directo cuando pone límites.** Así son sus propias reglas: «No es un lugar para que traigas a tus abuelos ni a tus bebés».
- **Frases cortas.** Mejor dos frases que una larga con comas.
- **Firmeza en los valores:** cero abuso y cero discriminación, sin pedir permiso.

### Frases que son de ellos (no reescribir sin preguntarles)

«Antro cultural · Cultura oscura · Alternativa · Emergente» · «Somos el refugio de la resistencia, un lugar donde la oscuridad no discrimina» · «Aquí la oscuridad es hogar» · «Acepta las reglas del inframundo y serás bien atendido en el infierno» · las 4 reglas de «Antes de venir» · los 7 títulos del manifiesto · «Gore & Goth Kitchen» · «Comida para rockstars» · «Coctelería sádica» · «Música letal» · «Bohemian & Heavy» · «Calle Muerta» · «Calle de la Buena Mesa» · «Bebidas dignas del antro más polémico de la ciudad» · la descripción de la Vampírica · los nombres y descripciones de la carta · «Las brujas no arden. Los malditos sí.» (afiche).

Otras frases suyas que se pueden usar: «Preparamos platos para almas más oscuras», «Del infierno de Dante aprendimos que hay que arder», «Solo por reserva», «vampiricotropical».

### Frases escritas para la web (se pueden ajustar)

Los párrafos de «El Antro», el cierre de la cocina («la carne se rinde despacio»), los subtítulos de Rituales y Antes de venir, las frases bajo cada principio del manifiesto, el cierre del manifiesto, el texto de Visítanos, la puerta +18, la 404, la frase de Transilvania y los textos de Jason Myers y Niño Muerto.

### Ejemplos

| ❌ Evitar | ✅ Mejor |
|---|---|
| «¿Que es raro? Pues sí. Por eso vienen.» | «Aquí la oscuridad no se explica ni se disfraza.» |
| «Velas, cadenas y retratos de vampiros en las paredes.» | «Esta casa lleva años ardiendo y nunca se ha consumido.» |
| «Bienvenido a nuestro increíble espacio único» | «Esta puerta se abre para quienes nacieron de noche.» |
| «Reserve primero, que aquí no hacemos milagros» | «Las mesas se llenan pronto: reserva antes de descender.» |
| «Buena comida para malas ideas» (no se entiende) | Conceptos: «Antro cultural ✦ Cultura oscura» |
