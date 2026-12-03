# tienda-paysandu · revisión de sonido y ritmo · ronda 2 (revisor independiente)

Material: `renders/tienda-paysandu-final.mp4` (05:19, 45,80 s, 1080x1920 30 fps, AAC 48 kHz), `assets/audio/mezcla.wav` +
`stem-voz.wav` / `stem-resto.wav` (04:34; la mezcla da lo mismo que el mp4: -14,0 LUFS, LRA 8,0 en ambos, así que son los
stems del render), `assets/voice/*.wav`, `partes/rec/*` y `partes/tomas/*`, `gen.mjs` y `assets/tiempos3d.js`. Medido con
ffmpeg (ebur128, astats, silencedetect), análisis espectral por cuadros de 16 ms en Python puro (`renders/qa-sonido-r2/fric.py`:
centroide y energía por bandas), STT de Google sin contexto en es-UY y es-AR (`renders/qa-sonido-r2/stt-libre.mjs`) y con
contexto (`herramientas/tiempos.mjs`). Cuadros cada 0,25 s: `renders/qa-sonido-r2/c025/`, hojas `renders/qa-sonido-r2/hojas/h0..h5.png`;
tiras a 30 fps en `renders/qa-sonido-r2/f30/` (mapa, contador, pagar). Tabla por tramos: `renders/qa-sonido-r2/tabla.txt`.
**No se escuchó con oído humano.**

## Veredicto
**Sonido técnico: aprobado.** 0 ALTAS · 1 MEDIA (la toma de "llevala") · 5 BAJAS. Las 3 MEDIAS de r1 quedaron resueltas.

## Puntos de r1, uno por uno
- MEDIA 1 (PAYSANDÚ 0,23 s): **resuelto.** La etiqueta está entera desde ~2,75 y se ve hasta 4,0 (1,25 s quieta). `hojas/h0.png`.
- MEDIA 2 (cierre 3,46 s): **resuelto.** QC 42,83 → 45,80 = **2,97 s**; pa7 termina en 45,79.
- MEDIA 3 (49 s): **resuelto en lo posible.** 45,8 s (parte 1 20,59 · cartel 2,3 · parte 2 + cierre 22,91 = 50 %). 0,8 s sobre
  el ~45 de CLAUDE.md: aceptable.
- BAJA 1 (pausa antes de "Tocaron."): **resuelto.** g2 termina en 10,41, "Tocaron." arranca en 11,07: **0,66 s** de silencio de
  voz (silencedetect sobre stem-voz), corte al primer plano en 10,45, la música baja a -46/-48.
- BAJA 2 ("llevala"): **sigue, ahora MEDIA 1** (ver abajo: la toma elegida es la más floja de las tres).
- BAJA 3 ("Paola en la calle"): **resuelto.** Toma 08-a: STT con y sin contexto, es-UY y es-AR: "Paola es la calle". Nada de
  "Lacalle Pou".
- BAJA 4 ("Chocaron"): **resuelto.** pa4 sin contexto (es-UY y es-AR) y con contexto: "tocaron en Paysandú".
- BAJA 5 ("Pao,"): **no verificable por STT, acústicamente presente** (BAJA 1 abajo).
- BAJA 6 (rótulo de los campos sin pop): **resuelto** (pop en 24,04, el rótulo entra en ~24,0).
- BAJA 7 (burbuja de g4 tapada): **resuelto.** La burbuja queda abajo del celular de 23,0 a 26,0.
- BAJA 8 (burbuja muda): **ya no aplica** (se sacó la escena de las transferencias).
- BAJA 9 (rótulo rojo 0,78 s): **resuelto.** "38 direcciones / a mano, hasta las 13:00": 4,0-5,2 (1,2 s).
- BAJA 10 (Q4 con filtro de teléfono): **sigue** (BAJA 2 abajo).
- BAJA 11 (signo dentro del recuadro verde): **sigue** (BAJA 5 abajo).

## Mezcla (tabla completa en `renders/qa-sonido-r2/tabla.txt`)
- **Integrado -14,0 LUFS · true peak -4,0 dBTP** (muestra -4,4 dBFS) · LRA 8,0 · flat factor 0: sin clipping, 2,5 dB de margen.
- **Voz contra música + SFX** (momentánea 400 ms, máximo por tramo de 0,5 s, stems con la ganancia del bus de 4,7 dB): **mínimo
  +7,9 LU** (26,5-27,0: cola de "…clarito." contra el whoosh y el tic de Q2); 33,5 +10,1 (arranque de g5 sobre el timbre);
  con habla plena nunca menos de +15,8. Mediana ~+24. **Ningún tramo con voz por debajo de 6 LU.** El cartel (20,5-21,0)
  queda en +16,3 con el stinger.
- **Techo por efecto** (tramos sin voz, `medir-sfx.py`): máximo **-31,3 LUFS** (29,0, contador; 28,5 -31,5 impresora; 4,0 -32,0
  reloj). Ninguno pasa -31.
- Música: en la parte 1 -36/-43 bajo las voces, -46/-48 en el remate; en la parte 2 -34/-38. Sin defectos.

## STT por parlamento (cortes del mp4 final · sin contexto es-UY = es-AR)
pa1 "Graciela paysandú 1234" ✓ · g1 "cuándo llega el regalo de mi nieta" (sin "Pao") · pa3 "ya llegó Graciela" ✓ · g2 "seguro no
tocaron el timbre" ✓ · pa4 "tocaron en paysandú" ✓ · g3 "Paola es la calle" ✓ · mi2 "y Colonia 1450" ✓ · **pa5 "esa se va la voz
caminando"** (también con contexto) · narrador "una tienda online más tarde" ✓ · g4 ✓ · g1b igual que g1 · g5 "el timbre el de
casa" ✓ · mi2b ✓ · pa6 "Montevideo sale con el resto" ✓ · mi4 "Y yo que me puse championes" ✓ · pa7 "Comenta envíos y te mando
cómo funciona para tu tienda" ✓ (sin tilde, cosa del STT).

## "llevala" (pa5): análisis
La fricativa de "lle-" contra la [s] de "Esa" de la MISMA toma (centroide espectral y nivel por cuadros de 16 ms, `partes/rec/`):

| toma | [s] de "Esa" | [ʃ] de "lle-" | duración [ʃ] | vocal "a" de "Esa" | STT |
|---|---|---|---|---|---|
| 10-paola-a | 8,2 kHz · -29 dB | 5,9 kHz · **-17 dB** (+12) | 80 ms | ~80 ms (comprimida) | "es así va la voz" |
| **10-paola-b (la elegida)** | 8,5 kHz · -19 dB | 5,3 kHz · **-22/-30 dB** (3-11 dB **por debajo**) | 90 ms | ~300 ms + pausa | "esa se va la voz" |
| 10-paola-c | 8,5 kHz · -24/-35 dB | 5,7 kHz · **-18/-23 dB** (+10) | 100 ms | ~180 ms | "esa se va la voz" |

En las tres la consonante está 2,8-3,2 kHz más grave que su [s] y con la energía en 4,5-6,5 kHz (la [s] la tiene en 6-10 kHz):
es una [ʃ] rehilada rioplatense, no una [s]. Un uruguayo oye "shevala vos" = "llevala vos"; el STT de Google no tiene el
yeísmo rehilado y la escribe "se". **No suena a "se va la" para el oído local, pero la toma elegida (b) es la más floja:** su [ʃ]
es la más débil (más baja que la [s] anterior) y la más aguda (5,3 kHz, más cerca de [s]), y con atempo 1,12 queda en ~80 ms.
En el pa5 final la [ʃ] (0,52-0,61 s) queda en -22/-30 dB contra -19 de la [s] (0,13-0,23). Al revés de lo que dicen las notas
del constructor ("la sh con más energía"): eso vale para la toma a, no para la b.

## Defectos

### MEDIA 1 · 18,86-18,95 s · `assets/voice/pa5.wav` 0,52-0,61 · "llevala" con la [ʃ] más débil de las tres tomas
Es el remate del remate y la burbuja lo dice bien ("Esa llevala vos."), así que sin sonido se entiende. Con sonido, la "ll" de la
toma b es 3-11 dB más baja que la "s" de "Esa" y la más aguda: es la versión que más se acerca a "se va la". **Recomiendo
10-paola-c**: [ʃ] de 100 ms, ~10 dB por encima de su [s], 5,7 kHz, "Esa" completa con su vocal (la a también tiene la [ʃ] fuerte,
pero comprime "Esa" a "es así"). Si se cambia: recortar el silencio interno de c como se hizo con b y ver que no pase de ~2,2 s
con atempo; confirmar de oído.

### BAJAS
1. 5,28 y 31,09 · "Pao," (04-graciela-c): el STT no lo transcribe (no conoce el apodo), pero está: burst de [p] de ~5 ms en
   0,255 de la toma cruda (`partes/tomas/04-graciela-c.wav`), diptongo a→o de 0,30 s (0,02-0,10 energía en 1-3 kHz = a; 0,11-0,30
   bajo 1 kHz = o) y pausa de 0,2 s antes de "¿cuándo". Con el pasabanda de chat el burst se ablanda: se oirá "Ao,"/"Pao," según
   el oído. Escuchar; no bloquea (la burbuja dice "Pao,").
2. 31,09-32,99 · Q4: Graciela en cuadro en su living con el MISMO audio filtrado de teléfono de P4, y la burbuja ya no dice
   "Graciela · audio": se lee como que habla en persona pero suena a celular. Es el callback buscado; menor.
3. 25,60 · `f30/pagar.png` · el toque de "Pagar" suena sobre un botón tapado por la burbuja de g4; el botón "Pagar con tarjeta o
   débito" recién se ve en 26,25, DESPUÉS del "Pagado ✓" (25,80, el ding en 25,79 coincide). Orden visual raro (para el de arte).
4. 30,78 → 30,91 · `f30/contador.png` · el contador llega a "38 ✓" en 30,78 y el ding suena en 30,91 (0,13 s tarde, 0,08 s antes
   del corte a Q4); los tics terminan en 30,66 mientras los números siguen bajando. Adelantar el ding ~0,1 s.
5. 7,25 / 11,0 / 16,3 / 18,3 · `hojas/h0-h2.png` · la puntuación dentro del recuadro verde ("llegó,", "Paysandú.", "1450?",
   "Caminando.", "timbre."). Cosmético, igual que en r1.

## SFX contra pantalla
Cubierto y en sincro (±0,1 s): pop del cuadro 0, marcador en P1/P1i/P5, whoosh en cada corte, 6 tics del reloj + glitch con
el rótulo (4,1), whoosh-short + tick antes de cada audio de Graciela, ding del "Entregado" (7,3), whoosh doble del mapa, pop del
"Paysandú" y del km (14,28, la cajita llega en 14,28) + book_place (14,38), pop + glitch del "Reenvío" (14,98), stinger + 4 pops
del cartel, 12 teclas en los 4 campos (23,64-25,1), pop del pin, ding del Pagado (25,79), tic + pop de la tablet, impresora x3
(27,92-28,48, la etiqueta sale en 28,5), pop de la etiqueta impresa, 6 tics + ding del contador, vibra + notificación (32,6-32,8),
timbre (33,56, corte en 33,61), interruptor de la lámpara (35,67), ropa + madera al sentarse (40,82), pops del cierre y de la
línea chica (43,78). No falta ninguno en una acción visible.

## Ritmo
Ningún plano de más de 3 s sin cambio: lo más largo es el mapa (13,18-16,23, 3,05 s, con el viaje hasta 14,3 y rótulos en 14,28 y
14,98; quieto 1,25 s al final), Q1i (2,9 s con los campos que se llenan), P4c (2,73 s, el remate con su pausa) y Q5r (2,16 s).
Cierre 2,97 s. Parte 1 sin huecos de voz salvo 2,82-5,29 (etiqueta + reloj, 2,5 s con marcador, tics y rótulo: funciona como
respiro y lectura de "PAYSANDÚ").
