# corralon-cuenta · revisión de sonido y ritmo · ronda 2 (revisor independiente)

Medido sobre `renders/corralon-cuenta-final.mp4` (15:21, 46,016 s de audio, video 46,000 s / 1380 cuadros) y, para la
relación voz/resto, sobre `assets/audio/stem-voz.wav` y `stem-resto.wav` (14:01, la misma mezcla que lleva el MP4;
las voces no cambiaron desde 13:56 y `tiempos3d.js` de 14:34 da los mismos T). STT: Speech-to-Text de Google,
es-UY, **sin speechContexts** (más exigente que `tiempos.mjs`, que sesga hacia el guion), 3 alternativas.

## Números (MP4 final)

| medida | valor | vara | ok |
|---|---|---|---|
| integrado | -14,0 LUFS | -14 | sí |
| true peak | -1,6 dBTP (sample peak -1,63 dBFS) | ≤ -1,5 | sí |
| LRA | 5,2 LU | | |
| clipping | no (flat factor 0, 2 muestras en el pico, -1,6 dB) | | sí |
| voz − resto, tramos de 0,5 s (medir.py) | mediana +25,0 LU, mínimo +4,8 LU en 11,5 s | ≥ 6 | sí (ver abajo) |
| voz − resto, ventanas de 200 ms con voz > -32 dBFS | mínimo +8,5 dB (8,8 s, 4,4 s, 37,4 s: colas de palabra) | ≥ 6 | sí |
| tramos sin voz, máximo | -32,1 LUFS (6,0 s y 40,5 s) | ≤ -31 | sí |
| duración | 46,0 s | ~45 con diálogos | casi |
| cierre (T.c 42,70 → 46,00) | 3,30 s; tarjeta CUENTA desde 42,98: 3,02 s | ≤ 3,3 | justo |

**El +4,8 LU de 11,5 s es artefacto del borde, no real.** "Buenas." arranca en 11,88; la ventana de 400 ms del tramo
11,5-12,0 agarra solo el ataque (-29,3) y lo compara con el resto. Por ventanas de 50 ms: 11,90 voz -20,5 / resto -48,8;
11,95 -12,7 / -43,7; 12,00 -12,0 / -42,4; 12,10 -14,8 / -38,7: la voz está 25-30 dB arriba desde el primer cuadro.

**Limitador (limit 0,8, ataque 3 ms):** reconstruí la cadena sin el limitador (stems → +6 dB → acompressor del bus →
+1,8 dB): pico previo +1,7 dBTP. Reducción RMS en ventanas de 50 ms (alineadas, latencia 3 ms): solo 7 ventanas pasan
1 dB, máximo 2,9 dB (9,70 "Te", 37,85 "Pago", 38,90 "¿Algo"). Antes eran 5-8 dB en 70 de 98 tramos: resuelto.

## Sincro burbuja / voz (stem de voz contra T de tiempos3d.js; la burbuja y su pop salen en T − 0,04)

Todas las líneas: la voz arranca 0,05-0,11 s después de la burbuja (m1 +0,05, g4 +0,07, m5 +0,07, **g6 +0,08**, p7
+0,06, m8 +0,07, g10 +0,07, narrador +0,11, p7b +0,06, g10b +0,07, m13 +0,07, t14 +0,05, g15 +0,07, t16 +0,07, g17
+0,07, m18 +0,07). Segundas mitades (CORTE) en el hueco real de la voz: p7 12,57 / voz 12,68 · p7b 22,20 / 22,31 ·
m13 30,51 / 30,62 ("¡Ah!" 29,60-30,52) · t14 33,31 / 33,46 · t16 37,79 / 37,87 · m18 41,58 / 41,69 · m1 0,88 / 0,98.
"CUENTA" en la voz ≈ 43,08 (STT con tiempos: 0,30 s del archivo); la tarjeta entra en 42,98: bien.

## STT (sin contexto)

| línea | archivo solo | en el MP4 (mezcla) |
|---|---|---|
| g10 "Firmá acá." (toma j nueva) | "firma acá" / fiaca / pijama vaca | 17,25: **"firma acá"** / maca / clima acá · 26,6: **"firma acá"** / fimaca / fiaca |
| g2 "Tu peón." | "peón" / León / beon | 1,85: **"tú peón"** / "tu peón" / su peón |
| m13 "¡Ah! Ese es Pepe." | "Ese es Pepe" / "a ese es Pepe" / "Ah Ese es Pepe" | 29,5: **"a ese es Pepe"** / "Ah Ese es Pepe" |
| g19 cierre | "Comenta cuenta y te mando cómo funciona para tu corralón" | 42,7: igual |
| g6 "Te lo descuento." | "Te lo descuento" | 9,62: **"Te lo descuento"** / que lo descuento |
| g4 "Firmó acá." | | 6,8: "firmó acá" |
| **m5 "Eso es un resorte."** | **"esos hombres arte"** / eso es un resorte / Qué es un resorte | 7,8: **"esos hombres arte"** / besos hombres arte / sos un resorte |
| narrador | | "una cuenta clara más tarde" |
| p7 / m8 / p9 | | "buenas 40 portland a cuenta de lo de Mónica" / "Y vos quién sos" / "Pepe" |

(El STT no escribe tildes de voseo: "firma"/"Comenta" no dicen nada del acento.)

## Defectos

1. **Media · 7,87-8,89 s · "Eso es un resorte." (m5) se oye "esos hombres arte".** Es el primer tiempo del remate y la
   primera alternativa del STT sin contexto, sola y en la mezcla, es "esos hombres arte" (la buena queda segunda). En la
   ronda 1 pasó porque `tiempos.mjs` sesga hacia el guion. La burbuja lo salva sin sonido, pero con sonido es el chiste.
   Escuchar 7,8-9,0; si suena a "esos hombre(s) arte", retomar m5 con indicación "despacio y separado: Eso es. Un
   resorte." (3-5 tomas) y elegir la que el STT oiga "eso es un resorte" como primera alternativa sin contexto.
   Mantener el CORTE de la pausa (m5 termina ≈ 8,89; con otra toma recalcula solo).

2. **Baja · 46,0 s de duración** (CLAUDE.md: con diálogos hasta ~45 s). Bajó de 48,9. Si se quiere el segundo que
   falta sin tocar remates: Q1 dura 3,09 s (21,29-24,38) con Pepe entrando; Q4c 1,0 s entre "¿Algo para descontar?" y
   "Nada."; o atempo 1,04 en p7 (se usa dos veces: -0,2 s). No es bloqueante.

3. **Baja · 14,67-15,04 s · el frenazo de Mónica no suena.** El hueco antes de "¿Y vos quién sos?" ya es de 0,37 s
   (r1 #8 pedía ≥ 0,35: hecho), pero el `paso` seco de la frenada que sugería r1 no está (los pasos de P5 terminan en
   12,76). Opcional: `s("sfx/paso-3.wav", fin("p7") + 0.05, 0, { techo: -44 })`.

4. **Baja · 42,78 s · "Comentá" con el acento a oír.** El STT escribe "Comenta" (normal: no pone tildes de voseo), y la
   primera palabra es corta (0-0,30 s del archivo). Escuchar que suene "comenTÁ" y no "coMENta"; si suena tuteo,
   retomar solo esa palabra.

5. **Baja · 11,51-16,01 s · P5 es un solo plano de 4,5 s.** Adentro cambia algo cada ≤ 2,4 s (burbuja 11,86, segunda
   mitad 12,61, Mónica que cruza, Pepe que entra, "¿Y vos quién sos?" 15,01), así que el ritmo se sostiene; anotado por
   la regla de 3 s. Q1 (3,09 s) y Q3 (3,00 s) están en el límite, también con acción adentro. El cierre, 3,30 s, justo
   en el tope: no alargar.

6. **Info · 16,66 s · la burbuja muda "…" entra sin pop.** Las demás burbujas tienen su pop; esta no. Está bien si es a
   propósito (el silencio es el chiste); si no, un pop a -48.

SFX pedidos: **carretilla** real (BigSoundBank #2516) en P5 (11,31-13,16), Q1 (21,34-23,79), Q2m (29,42-30,17) y Q4m
(40,92-42,90); **flash** con obturador real (#2394) en 27,68 y el destello en 27,70; **ding** en encontrado 26,23,
registrado 28,14, OK 31,38 y Pagado 40,62; **birome** en los 4 círculos de P2, la firma de P6i (18,25) y la del dedo en
la tablet (26,90). **Camioneta nueva**: está quieta en el patio y en la obra (no se mueve ni se cargan bolsas en
cuadro), no necesita sonido propio. Corte a Q4 con whoosh + pop (38,61/38,68). Ningún SFX sintetizado (sin
sine/aevalsrc/anoisesrc en gen.mjs ni en partes/*.sh); zumbido.wav con crédito (gchase, Freesound, CC0) en fuentes.md.

Pausas antes de los remates: "Eso es un resorte." termina 8,89 → "Te lo descuento." 9,72: **0,83 s** de voz muda (antes
1,19), con el camión. La música corta seca: el resto pasa de -34,9 a -45,8 dB (stem) y el final de -30,0 a -38,2 (≈ 8
dB, antes 5): se oye. "Pepe." termina 16,55 → "Firmá acá." 17,36: 0,81 s (la "…"): justa.

## Ronda 1: resuelto o no

| r1 | defecto | estado |
|---|---|---|
| 1 | burbuja "Te lo descuento." 0,30 s antes de la voz | **resuelto** (burbuja 9,64, voz 9,72: +0,08) |
| 2 | "Firmá acá." no se entiende | **resuelto** (toma j: "firma acá" primera alternativa sola y en los dos usos de la mezcla) |
| 3 | limitador aplasta 5-8 dB | **resuelto** (máx. 2,9 dB en 3 ataques; TP final -1,6) |
| 4 | pausa antes del remate 1,19 s | **resuelto** (0,83 s) |
| 5 | el corte seco de la música no se oye | **resuelto** (≈ 8 dB de caída en el final) |
| 6 | 48,87 s | **parcial** (46,0 s; ver 2) |
| 7 | corte a Q4 sin sonido | **resuelto** (whoosh + pop) |
| 8 | "¿Y vos quién sos?" pisa a Pepe | **resuelto** el hueco (0,37 s); falta el paso de la frenada (opcional, ver 3) |
| 9 | "Te" débil | **resuelto** ("Te lo descuento" primera alternativa en la mezcla) |
| 10 | "¡Ah!" no se oye | **resuelto** (2.ª/3.ª alternativa "Ah Ese es Pepe", la 1.ª "a ese es Pepe": hay un "ah" de 0,92 s) |
| 11 | "corralón" cortado | **resuelto** (0,12 s de cola + fundido 0,1; la voz termina 45,78, el video 46,00) |
| 12 | cierre 3,29 s | **igual** (3,30 s; en el tope, no alargar) |
| 13 | zumbido-largo.wav sin origen | **resuelto** (zumbido.wav con crédito CC0) |

Además, el +4,8 LU de 11,5 s que dejó anotado el constructor: **artefacto confirmado** (ver Números).

## Veredicto
Mezcla dentro de la vara en todo (-14,0 LUFS, -1,6 dBTP, sin clipping, voz ≥ +8,5 dB sobre el resto en ventanas reales,
sin voz ≤ -32,1). Nada de gravedad alta. Lo único que conviene arreglar antes de entregar es el punto 1 (m5 "Eso es un
resorte." que el STT oye "esos hombres arte"): escucharlo y, si se confunde, retomarlo. El resto es baja u opcional.
