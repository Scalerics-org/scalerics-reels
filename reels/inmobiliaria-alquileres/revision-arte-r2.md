# inmobiliaria-alquileres · revisión de arte r2 (QA visual independiente, sobre el MP4)

Fuente: `renders/inmobiliaria-alquileres-final.mp4` (47,57 s, 1080x1920, 30 fps). Solo ffmpeg, sin Chrome.
Cuadros en `renders/qa-r2/`: `c/NNNN.jpg` (cada 0,25 s, t = (N-1)·0,25, con el pts rotulado), `hs/hNN.jpg` (hojas de 8,
hNN = 2·NN s a 2·NN+1,75 s), `cuts/kNN_<t>.jpg` (12 cuadros a 30 fps alrededor de cada corte, pts relativo a t-0,2),
`cuts/g1..g6.jpg` (las mismas tiras apiladas), `cuts/p5.jpg`, `cuts/q4.jpg`, `cuts/flash35.jpg`, `cuts/giro.jpg`,
`cuts/capu.jpg`, `full/` (cuadros a 540/1080 y recortes).
Cortes medidos (scene > 0,2): 1,77 · 3,17 · 4,70 · 7,00 · 8,47 · 9,63 · 11,70 · 12,87 · 13,90 · 15,93 · 18,23 · 19,30 ·
21,30 · 23,4-23,7 (iris) · 24,30 · 26,23 · 27,60 · 28,17 · 29,60 · 31,07 · 32,60 · 35,43 · 35,47 · 37,30 · 39,37 · 40,80 ·
42,80 · 44,17. Coinciden con "Corrección r1".

**Veredicto: sin defectos ALTA. Las 11 MEDIAS de r1 quedaron arregladas. Aparecen 3 MEDIAS nuevas, chicas y baratas
(una mano que "atiende" sin tocar el botón, y dos flashes de 1 cuadro). Entregable; si hay ronda, arreglar esas 3.**

## Verificación de r1

| r1 | Estado | Dónde se ve ahora |
|---|---|---|
| 1 cola de "Listo, le deposité." para arriba | OK: cola abajo, a la cabeza de Diego | 11,70-12,87 · `full/a.jpg` |
| 2 colas aplastadas / astilla | OK en "Listo. Pagado." (26,4-27,6), "Ella paga siempre." y "¿Y cuál es la de Agustina?" | `hs/h13.jpg`, `hs/h05.jpg`, `hs/h15.jpg` |
| 3 yema suelta sobre "Don Alberto" | OK: no hay mano; "Silenciado" con guía | 2,75-3,1 · `hs/h01.jpg` |
| 4 giro de Diego / caras pegadas | OK: gira en ~0,25 s (3,60-3,87) sin cruzarse con Silvana; P4c y P6b arrancan girado; hay aire entre las cabezas | `cuts/giro.jpg`, `hs/h06.jpg`, `hs/h09.jpg` |
| 5 "¡Cómo no!" 0,2 s | OK: 18,00-~18,60 (sigue sobre el monitor) | `cuts/g3.jpg` fila 2 |
| 6 "Depositado dos veces" 0,5 s | OK: 12,90-13,90 (1,0 s) | `hs/h06.jpg` |
| 7 Día 9 ilegible | OK: "1 para llamar" 34,53-35,43 (0,9 s); el marco no toca los bordes (queda el chip pisando la esquina, ver B4) | `full/c34.jpg` |
| 8 "Llamando…" | Texto OK ("Llamada entrante") y anillo en el verde; pero el dedo no llega (ver M1) | `full/b.jpg` |
| 9 "don" / ícono comprobante | OK ("para don Alberto", ícono de hoja) | `hs/h18.jpg` |
| 10 capuchón por la boca | OK: nada cerca de la boca | `cuts/capu.jpg` |
| 11 cierre con franja vacía / pop | OK: tarjeta abajo, línea scalerics.com al pie, pop sin tocar bordes | `full/z.jpg`, `hs/h22.jpg` |
| 15, 16, 20, 22, 24, 26 (bajas) | OK | — |

Cuadro 0: "INMOBILIARIAS" grande y entero, chip "Día 10, 9:00.", burbuja de Don Alberto con la cola al celular,
Silvana con la tira del extracto: OK (`full/z.jpg`, derecha). Ortografía de burbujas, carteles e interfaces: sin errores.
Cuentas: 30.000 − 2.400 − 1.800 = 25.800; contadores 0 → 18 → 35 → 41 → 42 → 44 → 45 de 46, coherentes.

## ALTA

Ninguna.

## MEDIA

1. **13,95-14,35 y 37,33-37,75 · la mano que "atiende" no toca el botón.** Entra desde el borde izquierdo un puño sin
   brazo visible; el anillo de toque aparece en el botón verde sin ningún dedo encima, y recién DESPUÉS de atender
   (14,28-14,32 y 37,70) asoma un índice que baja al lado del celular, sobre el escritorio, lejos de la pantalla (se ve
   como un dedo suelto). Es el mismo tipo de bug que la yema de r1-3. `cuts/p5.jpg` (filas 1-2), `full/b.jpg`,
   `cuts/q4.jpg`. Arreglo: sacar la mano en los dos planos y dejar solo el anillo + el clic (como se hizo con el
   silenciar), o que el índice llegue al botón verde ANTES del anillo y se quede ahí hasta "0:00".
2. **37,30 · un cuadro con la pantalla de bloqueo.** En el primer cuadro del plano del celular (Q4b) la pantalla dice
   "9:00 / día 10" y al cuadro siguiente pasa a "Llamada entrante"; en ese cuadro tampoco está el puño. Flash de 33 ms.
   `full/lock.jpg`, `cuts/q4.jpg` (fila 1, 0,100). Arreglo: que el estado "Llamada entrante" esté desde el cuadro 0 del
   plano (en P5, 13,90, ya está bien).
3. **35,43 · un cuadro de la oficina vacía antes de la liquidación.** El primer cuadro de Q4a muestra el plano general
   (Diego de espaldas, Silvana con la taza, chip "Día 9." apagándose) sin la tarjeta; al cuadro siguiente la tarjeta de
   liquidación ya está volando hacia cámara. `cuts/flash35.jpg`, `cuts/g6.jpg` (fila 1). Arreglo: que la tarjeta esté
   desde el cuadro 0 del plano (o arrancar el plano 1 cuadro más tarde).

## BAJA

1. **27,60-28,17 y 35,43 · Diego de espaldas = respaldo de silla como bloque negro liso** al lado de Silvana de perfil
   (labios saliendo del costado). Lo mismo en la portada (izquierda). `hs/h13.jpg`, `cuts/flash35.jpg`. Arreglo: si se
   toca, un poco de luz/relieve en el respaldo o encuadre con Diego de tres cuartos.
2. **28,17-29,0 · "Pagos sin identificar: 0" mientras las cuatro filas dicen "identificando…" y Cobrados 0-18.** Se lee
   como contradicción por un instante. `cuts/g5.jpg` (fila 1). Arreglo: que el recuadro entre recién cuando la última
   fila tiene nombre (o que diga "identificando…" hasta ahí).
3. **8,75-9,60 · "Una." de Diego:** la mano con el índice levantado queda de canto, cerca del pecho; se entiende, pero
   a primera vista parece que se señala a sí mismo. `full/a.jpg`. Opcional: índice vertical, de frente a cámara.
4. **34,0-35,4 · el chip "Día 9." pisa la esquina superior izquierda del marco del monitor.** `full/c34.jpg`.
5. **4,50-4,70 · el chip "Día 10, 9:00." se corta en el borde izquierdo** durante el push-in al extracto. `hs/h02.jpg`.
6. **42,80-44,17 · panel final:** "Liquidaciones enviadas", "Pagos sin identificar" y "día 10" miden ~25-30 px; desde
   43,6 el título del monitor toca el borde superior. `hs/h21.jpg`, `full/z.jpg` (izquierda). (r1-25, sigue.)
7. **Planos del celular (13,9-15,9 · 37,3-42,8):** "propietario", "altavoz / silenciar / colgar" < 20 px; mancha color piel
   desenfocada en la esquina superior izquierda. (r1-12/19, siguen.) `full/b.jpg`.
8. **44,17-47,57 · cierre:** Diego cortado por el borde izquierdo y el costado de la cabeza de Silvana por el derecho.
   Plano cerrado a propósito; aceptable. `full/z.jpg` (centro).
9. **Portada:** cumple (Silvana, el extracto y el celular arriba; chica "Día 10 del mes.", grande "¿Me depositaste?",
   sello "INMOBILIARIAS"; textos entre y 300 y 1590). Detalles: el rodete de Silvana queda arriba de y 285 (en la grilla
   4:5 se corta), y a la izquierda el bloque negro del respaldo de Diego ocupa un 15 % del ancho. `full/portada.jpg`
   (líneas rojas = 285 y 1635).
