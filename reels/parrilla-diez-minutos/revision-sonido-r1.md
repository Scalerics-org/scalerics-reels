# parrilla-diez-minutos · revisión de sonido y ritmo · ronda 1 (01-01)

Sobre `renders/parrilla-diez-minutos-final.mp4` (15 fps, 52,8 s; el audio es idéntico a `mezcla.wav`, desfase 0) y los stems. Sin Speech-to-Text: el "oyó:" sale de `partes/rec/medidas.tsv`. Es medición y cuadros: nadie escuchó el audio con oído humano.

**Total: 1 ALTA · 6 MEDIA · 9 BAJA**

## ALTA

| # | s | Defecto | Arreglo |
|---|---|---|---|
| A1 | 38,39-38,68 | El aviso "Tu mesa está lista" (con "Voy" / "Ya no voy") está en pantalla 0,29 s, y el primer cuadro todavía entra con el pop. No se puede leer, y es el único momento en que se ve lo que recibe el cliente: la mitad de la solución. Además `w19.wav` empieza con 0,13 s mudos, así que la burbuja "¡Somos nosotros!" (38,75) sale ~0,25 s antes de que se oiga la voz. | Recortar 0,12 s mudos al principio de `w19` y poner `T.w19 = T.q3b + 0.95`: el aviso queda ~0,68 s. Cuesta +0,27 s; se recuperan 0,2 con `T.avisa = T.q3i + 0.66` y `T.q3b = T.q3i + 1.1`. La burbuja, en `T.w19 - 0.04` como las demás. |

## MEDIA

| # | s | Defecto | Arreglo |
|---|---|---|---|
| M1 | 2,48 · 4,68 · 11,88 · 13,30 · 15,42 · 32,72 · 37,00 · 40,16 (y los 4 de la tablet, 35,78-36,14) | El tic del reloj suena a clic digital: `k-tick-1.wav` arranca en -0,81 en la primera muestra y llega a 1,06. En el mp4 son picos de -11,3 a -13,6 dBFS de ~1 ms sobre un fondo de -30 a -51 dB RMS (los de la tablet, -14,5). El techo por LUFS no los ve. Es el mismo defecto que el M4 de `taller-salgo-manana`, pero acá es el sonido que se repite en todo el reel. | `tic()` con `lp: 5000`, fundido de entrada de 2 ms y tope de pico ~-22 dBFS en el final. Si queda apagado, un tic con cuerpo (`k-tick-2` filtrado o un minutero de reloj CC0). |
| M2 | 48,15-49,67 | **Toma más riesgosa: "Estos son nuevos." final (23-d, 1,18×).** El STT la oyó bien antes de acelerar. Entre "Estos" y "son" el recorte dejó dos eses separadas por ~40 ms de silencio digital (48,63-48,67): "Estos · son nuevos", mientras la de Fabián (f5) funde las dos en una. Sin clic, pero suena a empalme, y el eco de P3 es todo el chiste. Aun acelerada dura 1,52 s contra 1,12 de la f5. | En `procesar.sh`, segundo recorte en `0.6:0.726:0` con fundido cruzado de ~20 ms entre las dos eses (o cortar en 0,57 y 0,75), y bajar a 1,12-1,14×: queda de la misma duración. Oído humano antes de publicar; si no convence, una toma nueva, medida una vez. |
| M3 | 49,62-49,93 | El remate final no respira: desde que Walter termina "nuevos." hasta que Raúl arranca con "Comentá" pasan ~0,33 s, con corte y música nueva en el medio (49,83). Se pisa la risa. | `T.c = fin("w23") + 0.44` y que la música entre en `T.c`, no antes. +0,2 s. |
| M4 | 31,69-32,71 | El rótulo "Ve cuántas mesas faltan, no minutos inventados" (~46 caracteres) dura 1,02 s (45/s) y convive con la burbuja "Tres mesas.". Es la frase que explica el producto. | Acortar a una línea de ~20 caracteres ("Mesas, no minutos") y que entre en `T.f16 + 0.05`. |
| M5 | 28,64-30,04 | La pantalla del celular: ~95 caracteres en 1,4 s. El "3" se lee; "Andá a dar una vuelta: te avisamos." casi seguro que no, y es lo que explica por qué después la vereda está vacía. | Sin costo: `T.tocN = T.q1i + 0.4`, `T.tocA = + 0.72`, `T.num = + 1.0` (1,6 s quietos) y sacar "Walter · Mesa para 2". |
| M6 | 42,01-43,43 | El rótulo de la plata recuperada ("Esperaron lo mismo. / No se fueron. / $ 13.500", ~41 caracteres) dura 1,42 s (29/s); el de la plata perdida tuvo 2,24. | Sin costo: que entre con la voz, `T.rot4 = T.w9b + 0.12` (41,66): 1,77 s. El ding y el pop van con él. |

Cuenta: +0,27 (A1) -0,2 (A1) +0,2 (M3) -0,1 (`T.q2 = fin("f16") + 0.32`) = **~52,9 s** (tope 53). Parte 2 + cierre ~52,6 %.

## BAJA

| # | s | Defecto | Arreglo |
|---|---|---|---|
| B1 | 5,29 y 46,89 | "¿Los mismos diez?" (w4 y r22): el STT oyó "lo mismo 10" en las dos elegidas: se pierden las eses. La burbuja lo salva. | Oírlas una vez. |
| B2 | 44,09 | La segunda mitad de la burbuja ("¿cuánto falta?") entra ~0,3 s antes que la voz: Raúl todavía dice "-ter" y el "cuánto" suena en ~44,39. | `c = T.r20 + 0.74` en `06-render.js` (hoy 0,5). |
| B3 | 7,82-8,09 | El primer remate ("Estos son nuevos.") tiene ~0,27 s de aire antes de "Raúl,". | Si sobra tiempo, +0,1 s en `T.p4`. |
| B4 | 11,92-13,22 | Los pasos de P5 también son picos de 1 ms (-13 a -15 dBFS): suenan a golpecitos parejos cada 0,26 s, y son tres personas caminando. | `lp: 3500`, 4-5 dB menos de pico y la cadencia un poco irregular. |
| B5 | 12,37 | El tono de llamada suena cuando Walter ya está pidiendo ("Una muzza." desde 12,11): primero llama y después pide. El mismo archivo vuelve en 20,25 con la plata. | Adelantarlo a `T.p5 + 0.05` o sacarlo; en la plata, otro sonido. |
| B6 | 17,40 | El segundo mordisco no tiene mordida en pantalla: Walter ya bajó la porción (17,13) y solo mastican. El primero (17,01) está en su cuadro. | Bajarlo ~4 dB y filtrarlo (masticar), o dejar uno solo. |
| B7 | 36,65-36,95 | Pozo en la tablet: -43 a -60 dB RMS, sin ambiente (`noche` termina en 35,49). En 22,45, antes del cartel, otro de 50 ms (-58). No es silencio digital. | Extender `aire()` de `T.q2i` a `T.q3b`. |
| B8 | 4,69-5,27 | "Somos cinco." está 0,58 s, junto con el salto del reloj y Leandro que aparece. | Que siga mientras habla Walter (no se pisan), al menos hasta 5,7. |
| B9 | 43,45 | Ruido de silla sin que nadie mueva una: las sillas ya están arriba de las mesas. | Sacarlo, o correrlo antes del corte como sonido de cierre. |

## Tomas, de más a menos riesgo

23-d final (M2) · 04-b y 22-a, "lo mismo 10" (B1) · 11-b "demoró" (oyó "demoro": puede ser del STT) · 24-b "Comentá" (oyó "Comenta", lo de siempre). El resto coincide con el guion.

## Lo que está bien (medido)

- **Mezcla final:** -14,0 LUFS, pico real -2,3 dBTP, LRA 5,3, sin clipping. (Las notas dicen -3,1: es la estimación de loudnorm antes del AAC; cumple igual.)
- **Voz sobre el resto:** mínimo 15,2 LU (13,2 con máximos del tramo), mediana 22,1. Ningún tramo de 0,5 s bajo 6. Líneas entre -10,6 y -12,9 LUFS. Sin voz, máximo -31,7.
- **Voces:** ninguna cortada: colas por debajo de -39 dB y arranques desde cero. Los picos altos dentro de las voces son consonantes, no clics.
- **Silencios de los remates:** "¿Los mismos diez?" / "Estos son nuevos." 0,42 s · masticada 0,96 s sin música, solo los mordiscos · pausa de Q5 0,80 s a ~-58 dB RMS · antes del último "Estos son nuevos." 0,38 s. Todos se notan.
- **Sincronía:** las burbujas entran 0,04 s antes de la voz, salvo A1 y B2. Puerta (15,53), primer mordisco, pocillos, scooter, toques del celular y ding del "3", en su cuadro.
- **Ritmo:** ningún plano de más de 3 s sin cambio (el más largo sin corte es Q5, 2,72 s, con dos burbujas). Cierre 2,82 s. Parte 2 + cierre 52,4 %. Total 52,73 s.
