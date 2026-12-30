# gym-no-veo-cambios · revisión de sonido y ritmo · ronda 1 (30-12)
Medido sobre `renders/gym-no-veo-cambios-final.mp4` (52,0 s, 15 fps). El audio del mp4 coincide con `mezcla.wav` (desfase 0 ms) y los stems corresponden. Son mediciones y cuadros: nadie lo escuchó con oído humano, y no se volvió a correr STT.

## ALTA
1. **13,12-13,51 · el chip "Hace cuatro meses." dura 0,39 s y lo tapa la burbuja.** Es la bisagra del chiste: sin leerlo no se entiende que Nacho, colorado con la de 20, es el pasado. Arreglo sin gastar tiempo: dejar el chip hasta 14,89 (todo P3f), arriba, con la burbuja de n10 más abajo, como ya conviven en P1 y Q4. Lo mismo, más leve, con "Lunes, 19:00." en 14,89-15,46 (0,57 s): dejarlo hasta 16,7.

## MEDIA
2. **33,03-35,90 · la frase entera de P1 repetida (2,9 s), mismo encuadre, mismo audio.** Es donde más se cae el ritmo. Dejar solo "No veo cambios." (segunda mitad de n1, desde 1,95 de la toma; hay 0,19 s de silencio ahí, el corte es limpio). Encuadre, chip y "40" ya hacen el callback. Ahorra ~1,95 s.
3. **8,88-9,16 · el primer remate no respira: 0,28 s** entre el segundo "¿No las anotás vos?" y "¿Y con cuánto empezaste?", y encima habla el mismo Mauro. Sumar 0,3 s, los dos quietos y enfrentados, sin música.
4. **21,92-22,19 · "¿Vos levantás esto?" y nadie contesta: no hay silencio.** El stinger entra en 21,91, pegado a la voz, y el cartel a los 0,27 s. Sumar 0,3 s de sala vacía y recién ahí el stinger.
5. **18,91-19,39 · el rótulo de $ 68.400 sigue arriba mientras Mauro prueba con una mano.** Se lee el cartel y se pierde el primer intento. Rótulo de 16,95 a 18,95 (2,0 s), con la burbuja de n11 afuera en 16,90.
6. **46,5 (y 11,6) · "sin música" casi no se nota.** La música bajo la voz está a unos -37 dB RMS y en la pausa queda en -45; antes de "¿Levantar la persiana cuenta?" cae solo 5-7 dB. La voz le saca 23 LU de mediana al resto. Subir la cama bajo la voz 3-4 dB (techo -42 → -38): queda margen de sobra contra los 6 LU y los cortes se sienten.
7. **15,25 y 20,05 · el ¡PUM! es corto y no pesa.** El golpe dura 50 ms (-21 dB RMS) y a los 100 ms ya está en -36; los pasos de 16,85-17,45 tienen casi el mismo pico (-11 contra -8 dBFS). Sin pasar el techo de -31 LUFS: alargar el cuerpo grave a 0,25-0,3 s y bajar los pasos 4-5 dB.
8. **40,87-41,41 · los tics de las columnas no van con las columnas.** Suenan cada 0,18 s; las columnas crecen cada 0,225 s (arrancan en 40,69 · 40,92 · 41,14 · 41,37). El desfase va cambiando: +0,18 · +0,13 · +0,09 · +0,04 s. Usar `T.col + i*0.225 + 0.04`; el primero cae justo antes del corte: ponerlo en 40,80. Además son secos y con pico de -10 dBFS, casi como el ¡PUM!: bajarlos 4 dB o darles `lp`.
9. **31,66-32,93 · la fila de Sole, que es la que vende, tiene ~1,05 s de lectura** (entra completa en 31,88). Adelantar `T.f2` a 31,40, sin alargar.

## BAJA
10. **20,07-20,5 · las mancuernas saltan otra vez en la segunda caída, sin sonido** (en 15,37 sí lo tienen). Repetir `k-metal-liviano-2` 3 dB más bajo.
11. **38,17 "¿Y esa?" y 12,25 "Con menos.": inteligibilidad dudosa** (el STT falló en tres de cuatro tomas de la primera; en la segunda oyó solo "menos"). La burbuja las cubre. No pedir más tomas por esto; que alguien las oiga.
12. **27,17-33,06 · 5,9 s sin voz.** Funciona, porque cambia algo cada 0,5-1 s. Solo recortar 0,2 s al final del celular (28,85-29,05).

## Qué recortar
| dónde | cambio |
|---|---|
| 33,03-34,98 "Mauro, vengo hace cuatro meses." | -1,95 |
| 28,85-29,05 cola del celular | -0,20 |
| 42,90-43,15 cola del gráfico | -0,25 |
| 8,88 y 21,95 aire de los remates | +0,30 y +0,30 |

Queda en ~50,2 s, con parte 2 + cierre ≈ 25,4 s = 50,6 %. Está justo: no sumar más a la parte 1.

## Lo que está bien
- **Las dos "¿No las anotás vos?" son parejas:** 1,18 y 1,14 s, misma curva (sube, baja, termina arriba): Nacho 140 → 300 → 131 → 307 Hz, Mauro 133 → 208 → 91 → 197 Hz. Mauro sube menos (8 semitonos contra 13-15), más seco. No tocar.
- -14,0 LUFS, pico -3,2 dBTP, sin clipping. Voz contra resto por tramos de 0,5 s: mínimo 15,4 LU. Sin voz, máximo -31,2 LUFS.
- Voces parejas entre sí (-11,1 a -13,1 LUFS momentánea).
- Sin clics ni cortes en los empalmes (revisé los candidatos en la onda: son pulsos de la voz).
- Pausas de remate: 0,54 s (5,71) · 0,38 (7,39) · 0,64 (11,62) · 0,84 (38,64) · 0,74 (46,48).
- Burbujas 0,04 s antes de cada voz, y los cambios de mitad en su silencio. Toque, "Anotado", tildes de los meses, filas y ¡PUM! coinciden con su acción (tiempos del código y cuadros a 15 fps; a 30 no se miró).
- Cierre 2,65 s, línea final 1,75 s, PROGRESO sobre su palabra.
