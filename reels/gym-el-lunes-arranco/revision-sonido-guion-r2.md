# Revisión de sonido y guion · r2 · gym-el-lunes-arranco
Sobre renders/gym-el-lunes-arranco-final.mp4 (52,9 s, 30 fps) y portada.png. Todo el audio es medición (ffmpeg, numpy): nadie lo escuchó. Sin STT nuevo.
Los stems se rehicieron en una copia aparte; la mezcla sale idéntica byte a byte. Hojas y scripts en renders/qa-r2-sg/.

**Veredicto: 0 ALTAS, 0 MEDIAS. Por sonido y guion se puede publicar.** Las 6 MEDIAS de r1 están resueltas.

## Lo pendiente de r1, punto por punto
| r1 | estado | medido en r2 |
|---|---|---|
| Sonido M1 · "¡Llego!" con la 04-d | resuelto | procesar.sh usa 04-d; la burbuja entra en 8,14 y la voz en ~8,18; termina entera |
| Sonido M2 · el ¡ras! tapado | resuelto | golpe en 44,70 s, 8-9 dB sobre lo que lo rodea; la música baja antes y vuelve después; la etiqueta se suelta en ~44,63 |
| Sonido M3 · silencio digital | resuelto | ningún hueco de 0,1 s o más bajo -60 dBFS; los grillos ya no se apagan (piso -52) |
| Sonido M4 · lectura de los dos números | resuelto | $ 13.300: 1,53 s (era 1,0); $ 11.400 quieto: ~1,07 s (era 0,7) |
| Guion M1 · el rótulo contaba el remate | resuelto | "Leandro · clase 1 ✓" solo; "Próxima: miércoles 19:00" en 48,72, con "El miércoles." casi terminado |
| Guion M2 · la plata perdida no se entendía | resuelto | "7 sin anotarse × $ 1.900 / $ 13.300 / por mes que no entraron" |
| Baja · "web" tarde | resuelto | entra en 22,90, la voz en ~22,92 |
| Baja · "Elige el día, paga y queda reservado" | igual | 1,1 s, ver BAJA 2 |
| Baja · "Comentá" antes del corte | resuelto | 0,04 s |
| Baja · mordisco adelantado | mejor | golpe en 49,55; la medialuna se ve en 49,66 |
| Baja · pasan -31 LUFS | igual | ver BAJA 4 |
| Baja · tics | mejor | picos de -14 a -16 dBFS (eran -8,8 a -13,7) |
| Baja · render a 15 fps | resuelto | 30 fps |
| Baja · "Pagas" | resuelto | "Cobrado $ 11.400 ✓" |
| Baja · cartel sin dónde | resuelto | "ANOTATE en la web", se lee |
| Baja · paso de las semanas en mudo | resuelto | chip "Lunes." en cada corte |
| Baja · duración | igual | 52,9 s (plan: 52) |
| Baja · guion.txt viejo | resuelto | textos al día; los segundos de los bloques son los del plan y el encabezado lo avisa |
| Baja · portada | casi | la vincha ya no toca el borde; la etiqueta todavía asoma detrás de "EL" |

## ¿Alguna voz suena apurada por el tempo?
Sílabas por segundo sin contar pausas. Conteo a mano; como referencia propia, hasta ~7 es charla normal y desde ~8 es rápido.

| voz | tempo | síl/s | sin tempo |
|---|---|---|---|
| l5 "Decía hasta las doce." (11,5-12,4 s) | 1,07 | **~8,8** (7,7 si une "decía hasta") | ~8,2 |
| m15 "Comentá ARRANCO…" (49,6-52,8 s) | 1,16 | 7,0 | 6,0 |
| m12 "Lo elegiste vos." | 1,0 | ~8,3 (7 uniendo "lo elegiste") | igual |
| las otras trece y el cartel | 1,0-1,07 | 3-6,5 | |

- **Ninguna queda fuera de rango por el tempo.** El tempo más alto es el de m15 (1,16, el mismo que gym-clase-suspendida; gym-baja tiene 1,22) y ARRANCO dura 0,50 s, claro.
- La más rápida es l5, sobre todo por la toma: el tempo le suma 7 %. m12 es así de origen.

## BAJA
1. **11,5-12,4 s · "Decía hasta las doce."**: es la frase que explica el malentendido y es la más rápida. Con tempo 1,0 suma 0,12 s. En pantalla se lee igual.
2. **17,38-18,41 s ("9 preguntaron de noche · se anotaron 2", 1,03 s) y 30,18-31,28 s ("Elige el día, paga y queda reservado", 1,1 s)**: justos, con otra información en pantalla. +0,2 s si se vuelve a renderizar.
3. **m15 a 1,16**: bajarla alarga el cierre por encima de 3,3 s. Dejarla.
4. **5,2 / 6,0 / 44,6-45,1 s**: -30,6 a -30,9 LUFS sin voz, menos de medio LU sobre -31. El último es el tirón, a propósito.
5. **Portada**: la etiqueta asoma detrás de "EL".
6. **fuentes.md**: la fila de `cero.mp3` no dice la licencia (gym-clase-suspendida tampoco: "la de esa página"). Confirmarla.

Ninguna justifica por sí sola otro render.

## Verificado y bien
- -14,0 LUFS, pico real -2,8 dBTP, sin clipping, 0 ms de desfase entre mezcla y mp4.
- Voz-resto: mínimo 7,6 LU con ventanas pareadas, mediana 23,7.
- Chasquidos: se miraron los 25 transitorios más bruscos; los de voz son ruido de consonante, no saltos de una muestra; el resto, tics y mordisco.
- Cierre 3,24 s, voz completa. ARRANCO golpea en 50,13 y la voz lo dice en ~50,18.
- Planos de más de 3 s: solo 0-3,18, 38,39-41,57 (dos voces cada uno) y el cierre.
- "oyó:": mismas tomas que en r1 salvo la 04-d ("de 9 a 12 llegó", acento medido en r1). Regenerar: ninguna.
- Cuentas: 9 - 2 = 7; 7 × 1.900 = 13.300; 6 × 1.900 = 11.400 (y 1.900, 3.800 y 7.600 mientras cuenta). Días y horas coinciden entre pantallas.
- Voseo y ortografía de burbujas, carteles, celulares, descripción y portada. Ninguna promesa de más, ninguna marca.
- Cuadro 0 con GIMNASIOS y la escena en curso. Se entiende sin sonido. El remate mejora: "El miércoles." llega antes que el rótulo.

## No mirado
Naturalidad, acento y gracia de las voces (nadie escuchó). Boca contra voz solo en los cortes de 8,1 y 49,7 s. Arte cuadro por cuadro. El parecido con otros reels, solo por r1 y las líneas de gimnasios de ideas.md: es el séptimo de Estudio Mauro y gym-pausa es del 22-12; no publicarlos pegados.
