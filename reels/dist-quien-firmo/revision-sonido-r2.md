# dist-quien-firmo · revisión de sonido y ritmo · ronda 2 (renders/dist-quien-firmo-final.mp4, 30 fps, 1560 cuadros, 52,00 s)
Medido con ffmpeg y numpy (onda, bandas, nivel cada 40 ms, ventanas de 400 ms) y mirado en cuadros: 4 por segundo todo el reel y cuadro por cuadro en 39 tramos (cortes, burbujas, efectos). Nadie lo escuchó. STT no se corrió.

**ALTA: ninguna.**

## MEDIA
1. **24,73-24,87 · el cartel no deja leer "más tarde…" (consecuencia del arreglo 1 de r1).** El texto ahora va con la voz, pero la última letra termina de entrar en ~24,73 y el iris se abre en el centro en 24,867: el cartel completo dura ~0,13 s. En 24,97 el texto ya está tapado y el narrador sigue diciendo "tarde" (se oye de 24,80 a 25,12) sobre Rubén y el Ruso. Es la bisagra del reel, y sin sonido no se llega a leer.
   Arreglo sin alargar: entrar "más tarde…" de una (0,1 s en vez de 0,27, completo en ~24,58) y abrir el iris en ~24,97 y en 0,17 s. Quedan ~0,4 s de cartel entero. No hace falta tocar voces ni P2.

## BAJA
2. **9,34-9,50 · la firma sonora todavía tiene un hueco:** por encima de 1,5 kHz cae a -50/-55 dBFS (el resto del trazo está en -38/-46) mientras la birome dibuja la panza del pescado. El total queda en -39/-40, a la altura de la cama. Mejoró mucho; si se vuelve a mezclar, bajar la cama otros 3 dB ahí o usar un tramo más parejo.
3. **30,72-31,10 · el roce del dedo en el vidrio casi no se oye:** -56/-63 dBFS sobre 1,5 kHz, tapado por la cama. No molesta; +4 dB si se vuelve a mezclar.
4. **27,63-28,63 · 1,0 s de cuadro congelado** (celular "Reparto de hoy"), y **39,70-40,60 · 0,9 s** (foto ampliada). Lejos de 3 s, pero son las únicas dos imágenes sin nada que se mueva: un push-in leve alcanza.
5. **Lectura justa:** "Nombre, firma, foto, hora" (32,2-33,2, letra chica, 1,0 s) y "Pagó" (43,17-43,77, 0,6 s). Se entienden por la imagen.
6. **Cola final:** "funciona" termina en ~51,78 y quedan 0,2 s. Aceptable con el tope de 52 s.

## Ronda 1, punto por punto
| r1 | estado | medido ahora |
|---|---|---|
| 1 cartel adelantado | **resuelto, abre el punto 1** | "con" se ve en 23,80 (voz ~23,79) y "más" en 24,47 (voz 24,42) |
| 2 "¿Quién firma así?" sin burbuja | resuelto | burbuja con franja "Rubén" en 36,10; voz en 36,15; sigue tras el corte |
| 3 birome que no escribe | resuelto | roce y tic en 45,89 con la mano ya frenada; después -50/-55 dBFS |
| 4 obturador | resuelto | flash en 31,933; sonido de 31,92 a 32,01, -31 dBFS, con la cama abajo (-55 después) |
| 5 stinger | resuelto | -33/-36 dBFS, ~0,4 s solo antes del cartel (antes -37/-40 y 0,25 s) |
| 6 firma sonora | mejoró, queda el punto 2 | -33/-40 dBFS |
| 7 caída del cartón | resuelto | de frente en 20,00; golpe en 19,98-20,00 |
| 8 ojo del pescado | resuelto | punto en 9,967; golpe en 9,95-9,96 |
| 9 glitch de la plata | resuelto | va con el corte (20,55); la pausa de 21,20-21,60 queda en -41/-56 |
| 10 birome en el vidrio | resuelto | ahora es un roce (punto 3) |
| 11 "Salí bien." | resuelto | sin vibración; -51/-61 dBFS de 40,80 a 41,18 (~0,4 s limpios) |
| 12 cola final | parcial | 0,2 s (punto 6) |

## Desde cero: lo que está bien
- **Nivel:** -14,0 LUFS; pico real -2,7 dBTP, de muestra -2,8 dBFS; sin clipping. Audio del mp4 y mezcla alineados (0 ms).
- **Voz-resto:** mediana 22,7 LU, mínimo 6,3 por tramos de 0,5 s. En ventanas deslizantes, lo más bajo con voz es 6,0 (9,30, cola de "Dame."); el 3,2 de 32,2 es la ventana que mezcla el final de "foto" con el obturador, no habla tapada.
- **Sin voz:** máximo -31,4 LUFS (30,5), también en ventana deslizante. Voces parejas: -10,8 a -13,1.
- **Clics:** ninguno. Los saltos bruscos de la onda son efectos con acción en pantalla (tic 45,89, teclas, golpes) o el ataque de la "C" de "Comentá" (49,23). Los pasos de 16,54 y 16,80 tienen pico de -12 dBFS, pero duran un instante y no pasan -33 LUFS.
- **Pausas:** 10,34-11,20 (-50/-58), 18,01-18,37 (-46/-68), 21,20-21,60 (-41/-56), 40,80-41,18 (-51/-61), 47,56-47,98 (-42/-56): silenciosas.
- **Sincronía a 30 fps:** en los tramos vistos las burbujas entran entre 0 y 2 cuadros antes de la voz, y la boca se mueve con quien habla. "Dice abajo." aparece en 38,10, con su voz. Carpeta (15,80), "0" (42,83), "Pagó" (43,17), toques del celular y remito que gira coinciden con su sonido.
- **Ritmo:** ningún plano pasa 3 s sin cambio. Rótulo de plata 2,4 s; "Recibió: Lucía" 1,1 s limpio. Cierre 2,77 s, con scalerics.com 1,7 s. Parte 2 + cierre 26,9 s = 52 %.
- **"oyó:"** contra guion: mismas tomas que en r1, sin novedades (dudas de r6, n7 y r23 ya explicadas ahí).

No comprobado: timbre, acento y gracia (hace falta oído).
