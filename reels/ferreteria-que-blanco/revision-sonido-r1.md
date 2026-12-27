# ferreteria-que-blanco · revisión de sonido y ritmo · ronda 1 (sobre renders/ferreteria-que-blanco-final.mp4, 15 fps, 52,0 s)
Medido con ffmpeg y numpy (onda, bandas, tono fundamental, saltos de muestra) y cuadros a 4 por segundo, más tiras de 15 cuadros en siete cortes. NADIE lo escuchó: lo que depende del oído va marcado (oído). STT no se volvió a correr.

**ALTA: ninguna.**

## MEDIA
1. **2,01 y 30,81 · "¿Qué blanco?" puede oírse "¿Qué manco?"** (toma g2-d; es lo que oyó el STT, y es la frase del título, dos veces). La onda lo respalda: entre "qué" y "-anco" hay ~100 ms de murmullo grave (0,12-0,20 del wav) tan fuerte como la vocal que sigue (-13 dB contra -13), sin cierre: forma de "m", no de "b". Arreglo: usar `02-gustavo-c` entera (0,72 s, casi la misma duración): ahí el nivel cae ~10 dB antes de la "b" (-7 → -18), el STT oye "blanco" bien, y el "Qué" que el STT omitió está en la onda (vocal clara a 210 Hz, 0,04-0,12, lo más fuerte de la toma). Es menos aguda que la d (217 contra 290 Hz). No hace falta STT. (oído, si alguien puede)
2. **14,52-16,54 · los dos rótulos de la plata duran 1,0 s cada uno** ("5 litros que no eran: $ 3.250" · "3 Susanas por mes: $ 117.000 al año"), sin voz que los diga. Es el único momento donde el dolor tiene número y no da para leer dos renglones y entender la cuenta. Arreglo: 1,3 s el primero y 1,5 s el segundo (+0,8 s). La parte 2 + cierre queda en 51,5 %.

## BAJA
3. **11,9 y 34,0 · el resto sin voz llega a -30,4 y -30,5 LUFS** (medido también en el MP4; tope -31). `medir-sfx.py` no lo ve: descarta el tramo de 0,5 s entero si lo roza la cola de una voz. Arreglo: rodillo y pop de los litros 3 y 4, y el ding de 33,75, 1 dB menos.
4. **37,17 · el golpe del tarro de 1 litro llega ~0,1 s tarde:** el tarro toca el mostrador en ~37,07. Arreglo: `T.listo + 0.1`.
5. **37,51 · pasada de rodillo sin acción:** la pared ya está pareja y el rodillo quieto en la mano. Arreglo: sacarla o dejar solo un whoosh suave.
6. **39,40-39,65 · Susana cruza hasta la pared sin ningún sonido.** Arreglo: un paso o un roce (`paso-*`, `k-cloth`) a -44.
7. **35,17 · el tarro pasa de la mano de Susana al mostrador en el corte, sin sonido.** Arreglo: `k-metal-liviano-2` bajo en el corte, antes de "Blanco pared.".
8. **49,09-51,89 · la invitación termina 0,11 s antes del final** y va a atempo 1,1. Arreglo: si sobra tiempo, 0,2 s de aire al final.

## Las tomas cortas dudosas
- **"¿Qué blanco?" (g2):** ver punto 1.
- **"Ahí." (g19, 38,84):** bien. Se ve el paso de "a" (energía en 500-2000 Hz hasta 0,12) a "í" (2-4 kHz desde 0,10), tono 137 → 90 Hz, ~0,27 s de voz: corta pero completa. El STT no la oyó por la duración.
- **"Para el living." (s16, 26,07):** bien. "Para el" sale contraído ("para'l"), normal al hablar; "living" completo, tono 260 → 361 → 136 Hz. La burbuja lo escribe.
- **"¿Qué blancos son?" (c12, 18,13):** bien. "Qué" está: golpe de la "k" en 0,02 y vocal de 0,04 a 0,12 a 304 Hz, la parte más fuerte de la toma. La "s" de "blancos" y "son" se ven en 4-10 kHz (0,70-0,82). Termina en tono bajo (144 Hz): pregunta con "qué", correcto.

## Lo que está bien
- -14,0 LUFS, pico real -3,0 dBTP, sin clipping. Voz-resto mínimo 9,2 LU, mediana 21,1. Voces parejas (-11,0 a -13,4). Audio del MP4 alineado con la mezcla (0 muestras).
- Sin clics al inicio ni al final de las tomas: todas arrancan con fundido y terminan en -49 dB o menos. "Blanco tiza." (cortada antes de "Cuatro litros") y "Quiero la pared de Susana." (sin "Gustavo,") no dejan restos.
- Pausas: la música sí se corta. En 250-1000 Hz baja de ~-38 a -59 ("Pistacho.", 0,50 s, con el tic a propósito), -51 (P3, 0,80 s) y -57 dB (Q4, 0,65 s). Queda solo aire grave, que un celular casi no reproduce.
- Burbujas a menos de 0,1 s de su voz; bocas abiertas y cerradas donde corresponde (a 15 fps). Cartel en sincronía. Tecleo, guardado, etiqueta y foto, en su acción.
- Ningún plano pasa 3 s sin cambio: el más largo sin inserto es Q4d (3,07 s), con dos voces, la pausa y el giro de Gustavo. Cierre 2,95 s. Parte 2 + cierre 52 %.
- "oyó:" contra guion: las demás tomas elegidas coinciden, salvo la 21-b, que omite "Qué" ("blanco es"): la sílaba está en la onda.

No comprobado: timbre, acento y gracia de las voces (hace falta oído); sincronía fina de boca a 30 fps.
