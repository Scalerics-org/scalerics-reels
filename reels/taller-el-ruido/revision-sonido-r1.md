# Revisión SONIDO Y RITMO · taller-el-ruido · ronda 1

Medido sobre `renders/taller-el-ruido-final.mp4` (53,0 s), `stem-voz.wav`, `stem-resto.wav` y `assets/voice`. Nada escuchado: es onda, niveles y STT ya medido. Hojas y scripts en `/tmp/qa-taller-el-ruido-sonido/` (S1, S2 y S3.png; an.py, an2.py, an3.py).

**Veredicto: sin defectos ALTA. 6 MEDIA y 7 BAJA.**

## MEDIA
1. **16 de los 17 audios de voz usados tienen una muestra en cero cerca del final** (clic). A 45,0 ms del final en g12, m15, narrador, o14, o5, o7, w10, w13, w3, w4, w6, w8, w9; o19 a 42,0; w1 a 35,7; o2 a 17,9. o16 está limpio. Llega al MP4: 8,80 · 10,58 · 11,83 · 15,46 · 16,87 · 20,49 · 22,94 · 27,05 · 36,66 · 39,16 · 41,60 · 52,79 s, entre otros.
   Causa: `procesar.sh` corre `deglitch.py` al principio, pero el `silenceremove` del bucle final vuelve a meter la muestra. Arreglo: `deglitch.py` también después de ese bucle (ojo: su ventana es de 900 a 3600 muestras del final, y la de o2 está a ~860), o recortar la cola con `atrim`.
2. **"¡Óscar! ¡Escuchá!" (w9, 15,59 s).** Las cuatro tomas dieron "Buscar". En la onda, la "s" de "Óscar" casi no existe en b, c y d (100-160 ms, de -21 a -45 dB): suena "Ócar". Y la d termina con un rebrote grave de ~60 ms (toma 1,54-1,60 s; w9 1,21-1,27 s; reel 16,80-16,86 s), candidato a la "r" de "escuchar".
   - Entre lo medido, **la d sigue siendo la mejor**: "chá" larga y fuerte (~220 ms). La c no tiene "r" ("escucha"), pero "chá" dura ~140 ms. La a tiene algo más de "s", pero también dio "Buscar escuchar".
   - Ya, sin STT: fundido de salida de la d en 1,53 s de la toma (w9 en 1,20 s).
   - Conviene **regenerar solo "¡Óscar!"** (2 tomas, grafía "¡Óssscar!" u "¡Óskar!") y pegarlo con "¡Escuchá!" de la d. Van 91 s de STT de 300.
3. **"Óscar" de w1 (0,1 s y 31,79 s) tiene el mismo problema.** Es la primera palabra del reel; en la toma b el STT la perdió ("hace Tac Tac tac") y en la a oyó "Buscar". Si se regenera el "¡Óscar!" del punto 2, sacar otro en tono serio para acá.
4. **El TAC del termo queda 10-14 dB por debajo del "tac" de Walter.** 60 ms en 500 Hz-4 kHz: TAC -28/-29 dB; Walter -18 (w1) y -14 (w3, w4). Se despega bien del fondo (~25 dB), así que se oye en un celular, pero el ruido protagonista es más chico que su imitación. Ya está en el techo de -31 LUFS (-31,4 en P3).
   Arreglo dentro de la regla: más cuerpo y menos pico (el 1 y el 3 pican ~7 dB más que el 2 con el mismo RMS). Subirlo a unos -27 LUFS, sin voz encima, sería una excepción que decide el coordinador.
5. **El TAC de la grabación (26,85 s) queda tapado.** El primero cae sobre "grabo" (voz ~15 dB arriba). El segundo y el tercero (27,26 y 27,67) se oyen, 7-8 dB más bajos que en P3. Es el momento del producto. Arreglo: correr `tac3` a después de "grabo" (≥ 27,1) y subirlos al nivel de Q3 (`techo` -40 → ~-32).
6. **Las palmadas no se oyen (19,25 · 19,59 · 40,36 · 40,70 s).** En la banda media están al nivel del fondo (-50 a -53 dB) y las primeras de cada par caen bajo la voz (-16). El gesto se ve. Arreglo: subir la segunda de cada par, que cae en un hueco de la voz, y correr la primera a otro hueco.

## BAJA
7. **P4 (16,93 s): el corte de música casi no se oye.** Sobre 300 Hz: -46 antes, -51 después (5 dB), porque la música entra a 15,54 ya bajada por la voz. El silencio está; lo que falta es música que cortar. Subirla en 15,54-16,9 sin bajar de 6 LU.
8. **"Fue el termo." (39,20 s) no tiene corte:** la música ya se cortó en 34,07, al tocar play. La pausa (0,8 s, -47 dB) funciona como silencio. Opcional: que vuelva en "¡Ese no fui yo!" y corte seco después de "termo".
9. **El clac de Sergio (42,05-42,60 s) son 6 golpes y los últimos 3 caen bajo "¿Otro termo".** Quedan 3 limpios. Correr m15 ~0,25 s o hacer 4 golpes.
10. **Los toques suenan ~55 ms tarde** (26,67 · 28,41 · 34,16 s): `click-soft.mp3` tiene aire al principio. Usar `desde: 0.055`.
11. **w3 (3,21 s): los cortes 1,34 y 2,15 de `procesar.sh` se comen la "c" final** de los dos primeros "tac" (lo recortado llega a -23,5 dB). Empezarlos en ~1,40 y ~2,30.
12. **"Yo grabo." está escrito en la burbuja desde 25,46 s** y se dice a los ~26,5. No quema el remate; mejor en dos tiempos, como w6 y o14.
13. **El cierre dura 3,3 s** (49,66-52,97): apenas pasado.

**Aviso:** este MP4 está a 15 fps (795 cuadros). `paso10.sh` usa 30 por defecto: el que se entregue tiene que salir a 30.

## Lo que está bien
- -14,0 LUFS, pico real -2,1 dBFS, sin clipping.
- Voz sobre el resto: mínimo 9,2 LU en ventanas pareadas, mediana 25,3; ningún tramo bajo 6.
- SFX: máximo -30,9 LUFS (34,5 s, TAC de la tablet), 0,1 sobre el techo; el resto cumple.
- Los "tac" de Walter: tres golpes separados en w1, w3 y w4, con 0,39-0,43 s entre golpes, y a ±7 ms del tiempo que usa la burbuja. Mismo ritmo que el termo (0,41).
- El TAC real arranca a 0-5 ms de su tiempo en P3, Q1 y Q3; en los cuadros, el contacto, las rayitas y la palabra entran juntos.
- Timbre: TAC con 69-88 % de la energía sobre 300 Hz en 700-1200 Hz; el "tac" de boca se reparte hasta 2,5 kHz; el clac se distingue sobre todo por el ritmo (0,11 s).
- Cortes de música que sí se notan (sobre 300 Hz): P2 5,57 s, 15 dB; play 34,07 s, 8 dB; Q5 49,02 s, 12 dB.
- "Ese fui yo.", "¡Escuchá!" y "Fue el termo." aparecen con su voz: ninguna burbuja adelanta un remate.
- El resto de las tomas elegidas coincide con la burbuja, salvo diferencias menores del STT ("lo hará" por "lo haga", "maneja" por "manejá"): no pide regenerar.
- Ningún plano pasa 3 s sin un cambio en pantalla o en el sonido.
