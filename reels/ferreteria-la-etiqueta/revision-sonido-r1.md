# ferreteria-la-etiqueta · revisión de sonido y ritmo · ronda 1

Medido sobre `renders/ferreteria-la-etiqueta-final.mp4` (15 fps, de revisión). Los stems se regeneraron con `MEDIR=1` en una copia aparte (la mezcla sale idéntica byte a byte). Sin STT y sin Chrome. **Nadie escuchó el audio: todo sale de medidas, espectro, F0, cuadros y `medidas.tsv`.**

## Alta
**A1 · 12,84 · "Subió." perdió la "S": queda "Uh. …ubió." (s7).** El recorte `0.28:0.84:0.30` de `procesar.sh` no cae en silencio: en la toma a la "S" va de ~0,64 a ~0,86 (-34/-38 dB, casi toda la energía sobre 3,5 kHz) y el corte se la lleva entera salvo ~20 ms, en fundido. Es el remate de la parte 1. El "oyó: subió" es de la toma sin cortar, por eso el STT no lo delató.
Arreglo: `v 07-susana-a s7 1.0 0.28:0.62:0.14` (probado: vuelve la "S" completa; 1,18 s antes de recortar la cola contra 1,12 de ahora, o sea +0,06 s). La "S" quedó baja en la toma, ~27 dB bajo la vocal: conviene subir solo ese tramo unos 6 dB. Seguir con la toma a: en la b el "Uh" dura 0,7 s, no es el "Uh" corto del guion.

## Media
**M1 · 20,5-20,8 y 21,6-22,4 · Silencio digital en P5.** `aire()` termina en `T.p5` y nada lo reemplaza: entre efectos, y debajo de "A ver el taladro.", el resto cae a cero absoluto (-120 dB) cuando venía en ~-45. Se nota como un agujero, no como una pausa.
Arreglo: `aire(T.vieja, P1, -58)` o `calle(T.p5, P1, -50)`. A decidir: la música falta desde 11,48 hasta el cartel (11,3 s); si vuelve con el visor (19,71), P5 deja de sonar vacío y el corte de N$ 18.000 pega más.

**M2 · 3,5 · 6,7 · 10,0 · 10,9 · Las despegadas casi no se separan de la música.** Es la acción central del reel. En ventanas de 50 ms el rasgado llega a -35, -32, -35 y -31 dB contra una música de -33 a -41: entre 0 y 8 dB de diferencia, solo en el pico. Además la 2 y la 4 (`bsb-rasga2`) suenan ~0,15 s en una acción de ~0,7 s, y el plan pedía cada una más larga que la anterior.
Arreglo: bajar la música ~8 dB durante cada despegada (`duck`) en vez de subir el efecto, que ya roza el techo; y sumar `bsb-rasga` debajo de la 2 y la 4 para que duren lo que dura la hoja.

**M3 · 45,4 · El billete se apoya casi sin sonido.** Es el gesto que arma el remate final, sin música. `papel.wav` tiene su golpe a los ~0,45 s del archivo: cuando el billete ya está quieto (~45,4) el papel mide -46, igual o por debajo del aire (-42/-49), y el pico (-34) cae en ~45,85.
Arreglo: `papel.wav` con `desde: 0.28` y un apoyo suave (`k-book_place_1` bajo) en `T.apoya`; el estirado puede quedar.

**M4 · 19,37-20,79 · El rótulo se adelanta al visor y dura poco.** "Salió $ 540." aparece ~0,34 s antes de que la caja pase de 820 a 540 (19,71): cuenta el chiste antes de que se vea. El glitch del rótulo suena en 20,05, 0,7 s después de que apareció. Y son 8 palabras con dos cifras en 1,4 s mientras cambia el número.
Arreglo: rótulo y glitch en `T.cobra + 0.25`, y `T.p5r = T.p5 + 2.1`.

**M5 · 33,44-33,88 · "Etiquetas: 38 de 38 ✓" está 0,44 s en pantalla.** No se llega a leer, y es el dato que cierra la promesa de "Cambian 38".
Arreglo: `T.q2b = T.q2 + 2.0` (queda ~0,95 s), o llevarlo al plano siguiente antes de "Lo cargás una vez".

## Baja
- **20,81-22,80 · P5r:** 10 palabras del rótulo en 2,0 s, y a los 0,65 s entra la burbuja de Rulo. Atrasar `T.r12` 0,25 s.
- **29,50-30,48 · "Debajo del costo: 1":** 0,98 s para el aviso, la canilla y dos precios antes del toque, con el dedo entrando a los 0,7 s. +0,3 s a `T.toca`.
- **49,69 · cierre:** el salto de "ETIQUETA" y su pop caen ~0,2 s antes que la palabra (en `g21.wav` arranca en ~0,77), encima de "-tá". `T.palabra = T.g21 + 0.76`, sin mover `T.cierre`.
- **23,52 · cartel:** "etiqueta" entra ~0,18 s antes que la voz (en `narrador.wav` arranca en ~0,84). `CON = 0.06 + 0.82`. "Más tarde…" está bien: entra con la voz y queda ~0,9 s.
- **49,11 · cierre:** 3,06 s (tope 3,0).

**Duración:** A1 + M4 + M5 + las dos esperas de Baja suman ~1,7 s y el reel iría a ~53,9 s; el plan pone 52,5 de tope. Para compensar: P4b (3,4 s), la espera antes de "Acá dice otro precio." en Q4 (0,8 s), y la cola de Q2b (1,1 s). Si no entra todo, primero A1, M4 y M5.

## Tomas dudosas
| línea | veredicto |
|---|---|
| "Uh. Subió." (s7) | dejar la a, arreglar el recorte (A1) |
| "¿Cuál?" (s3) | dejar la c. El STT no oyó ninguna de las cuatro; todas arrancan arriba y caen (c: 271 a 131 Hz), así que ninguna sube como pedía el plan. La burbuja la salva. Que alguien la oiga |
| "La de arriba." (g4) | dejar la c: es la única que el STT oyó entera. El tono sube a ~275 Hz en el medio; el final no se puede medir. La a cae mejor, pero se oyó solo "arriba". Que alguien la oiga |
| "Seguí, que llevo dos." (r6), "¿Nuevos?" (n9), "Madera." (g18), "¿No tenés más chico?" (g20) | bien elegidas: la otra toma se oyó peor |

## Está bien (medido)
- Integrado -14,0 LUFS, pico real -3,2 dBTP, sin recorte. Audio del mp4 alineado con la mezcla (0 ms).
- Voz sobre el resto: mínimo 16,6 LU (13,9 con el criterio de máximos), mediana 23,3. Sin voz, máximo -31,8 LUFS.
- Nivel entre voces: de -11,1 a -12,5 LUFS momentáneos, 1,4 LU de diferencia.
- No se detectaron clics en la voz. Los saltos del stem de efectos coinciden con tics, pip y riel. El otro recorte interno (g21, después de "ETIQUETA") cae en silencio.
- Pausas: N$ 18.000 0,8 s, con la música cortada junto con la última hoja · antes de "Me llevo este." 0,7 s · billete 0,95 s, a ~-43 dB. "Uh." y "Subió." entran por separado en la burbuja.
- Pip del visor, toque, tildes, riel, impresora y salto a 900 caen con su acción (mp4 de 15 fps: repetir a 30).
- Burbujas iguales al guion. Ningún plano pasa 3 s sin un cambio (P4b dura 3,4 s, con tres burbujas).
- "Oyó" contra guion: aparte de la tabla, la única diferencia es "Comenta" por "Comentá" (g21).
