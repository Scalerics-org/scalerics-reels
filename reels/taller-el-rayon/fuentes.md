# taller-el-rayon · fuentes

Casi todo es del caso inventado y las cuentas cierran entre sí. No hay estadísticas ni afirmaciones generales (no se
dice cuántos reclamos de rayones tiene un taller, ni cuánto pierde, ni que "todos los talleres" pasen por esto). No se
dice ningún precio de mercado de un pintado.

**El precio de la nafta (lo único que sale de afuera, para que "medio tanque: $ 1.900" sea creíble):**
- Precio oficial de la nafta Súper 95 fijado por el Poder Ejecutivo para octubre de 2026: $ 90,45 por litro (Presidencia,
  "Combustibles: Ejecutivo continúa estrategia de amortiguación…"):
  https://www.gub.uy/presidencia/comunicacion/noticias/combustibles-ejecutivo-continua-estrategia-amortiguacion-fija-precios-debajo
- Diciembre de 2026: la Súper baja a $ 87,01 por litro (datosuruguay.com, 01-12-2026):
  https://datosuruguay.com/actualizaciones/combustible-2026-12-01
  (Una sola fuente periodística para diciembre; con el precio oficial de octubre la cuenta da casi lo mismo.)
- La cuenta del caso: "medio tanque" de un hatchback chico ≈ 22 litros (dato del caso, no se dice en pantalla) ×
  ~$ 87 = **$ 1.914 → "$ 1.900"**. En pantalla solo dice "Medio tanque: $ 1.900"; no se dice el precio por litro ni la
  capacidad del tanque.

**Los números y datos del caso (inventados, no se presentan como estadística):**
- "Pintado de la puerta: $ 9.500": lo que Óscar paga en el caso por el pintado de una puerta trasera de un hatchback
  chico. Inventado del caso; no se dice que sea el precio de mercado.
- "Fotos del ingreso: 0": del caso (la hoja de ingreso de papel solo dice "SBC 4127 · Walter · service").
- "Pintado que pagó el taller: $ 0": la parte 2 del mismo caso.
- Orden de recepción **1.671** (sigue a la 1.652 de taller-el-repuesto), "lun 8:36", "Confirmado por Walter · lun 8:41",
  "Salida · vie 18:10", **128.450 km** (posterior a los 125.000 que marcaba el auto de Walter en taller-service),
  "Nafta: reserva", "Queda adentro: cargador · paraguas", "Lentes de sol: no · los tiene puestos".
- Panel "Recepciones de hoy": Graciela SAF 2290 (confirmado 9:05) y Daniel SDA 6182 (9:20), matrículas de la serie;
  "6 fotos" = 4 lados + tablero + interior. Inventados.
- "Mecánica Óscar", SBC 4127 y todas las matrículas: inventados.

**Sin marcas.** Ni de autos (hatchback blanco genérico, sin logo), ni de la llave (control navy genérico), ni de chat
(WhatsApp se nombra en `descripcion.txt` y en la línea chica final como el canal; en pantalla, un chat genérico sin el
logo ni el verde de la marca).

**No se promete nada fuera del producto:** al ingresar, una persona saca las fotos desde la tablet, marca sobre la foto
los rayones y golpes, carga kilómetros, nivel de nafta y lo que queda adentro; al cliente le llega por WhatsApp el
resumen con las fotos y confirma con un toque (o avisa "Hay algo distinto"); queda registrado quién confirmó y cuándo;
al entregar se sacan las fotos de salida y se ven al lado de las de entrada. El sistema no detecta rayones solo, no mide
la nafta solo, no es un seguro ni decide quién paga, no repara ni cobra.

## Voces (Gemini TTS)
Óscar Charon · Walter Umbriel · Maxi Puck (los de siempre) · narrador del cartel Rasalgethi, toma nueva ("Una recepción
con fotos más tarde."). Textos en `partes/NN-<personaje>.txt`; tonos en la tabla de `plan.md` (pasarlos a
`partes/lineas.tsv`).

## Música y efectos
Todo real y con licencia, ya en el repo: copiar `assets/sfx` y `assets/bgm` de `taller-el-repuesto` (créditos en
`reels/taller-quien-autorizo/fuentes.md`, `reels/taller-esta-pronto/fuentes.md`, `reels/taller-garantia/fuentes.md` y
`reels/taller-filtro/fuentes.md`). Los que usa este reel y ya están: `bsb-foto.wav` (el flash de la tablet,
BigSoundBank #2394, CC0), `puerta-auto.wav`, `llaves.wav`, `auto-pasa.wav`, `motor.mp3`, `papel.wav`,
`bsb-cajon-cierra.wav`, `k-plastico.wav`, `k-cloth_1.wav`, `k-cloth_2.wav`, `k-tick-1.wav`, `paso-0..4.wav`,
`calle-tramo.wav`, `bsb-neumatica.wav`, `notification.mp3`, `vibra.wav`, `cero.mp3`, `click-soft.mp3`, `pop.mp3`,
`stinger.wav`, `whoosh-short.mp3`, `glitch-1.mp3`, música pizzicato (younoise, Freesound, CC0).
**Los dos que faltaban (los buscó el constructor, 22-12; reales, CC0, Freesound, preview HQ recortado):**
- `assets/sfx/fs-llave-raya.wav` · la llave que raya la puerta: "Contact Mic - Metal on Metal 2.wav" de **JarredGibb**
  (llaves raspadas contra un portón de metal, micrófono de contacto), Freesound #219060, licencia **CC0 1.0**:
  https://freesound.org/people/JarredGibb/sounds/219060/ (tramo 6,0-10,0 s del preview; en el reel se usa ~1,2 s).
- `assets/sfx/fs-pip-pip.wav` · el "pip pip" del cierre centralizado: "Car Lock" de **hz37**, Freesound #396448, licencia
  **CC0 1.0**: https://freesound.org/people/hz37/sounds/396448/ (entero, 0,62 s: dos pitidos).
Nada sintetizado con ffmpeg (solo recorte y remuestreo).
