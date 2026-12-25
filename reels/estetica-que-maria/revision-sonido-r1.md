# Revisión SONIDO Y RITMO · estetica-que-maria · ronda 1

Medido sobre `renders/estetica-que-maria-final.mp4` (52,3 s, 15 fps), `stem-voz.wav`, `stem-resto.wav`, `assets/voice` y `partes/rec`. Nada escuchado: es onda, espectro, tono, niveles y STT ya medido (`medidas.tsv`); no se corrió STT ni Chrome.

**Veredicto: sin defectos ALTA. 7 MEDIA y 9 BAJA.**

## MEDIA
1. **María Noel y María del Carmen quedan demasiado cerca (3,8-5,8 s, una atrás de la otra).** Tono mediano ya procesado: María José 308 Hz, María Noel 216, María del Carmen 193, Mario 168. Entre la primera y la segunda hay ~6 semitonos; entre la segunda y la tercera, solo ~2. También es el par de Marías con el timbre más parecido (distancia 1,73 contra 2,7 de los otros dos).
   La causa es el ×0,9 de María Noel: se puso para separarla y la acercó a María del Carmen. Arreglo: `MN` de 0,9 a ~1,0 (n3, n7, n10, n18): quedaría en ~240 Hz, a ~4 semitonos de cada una. No bajar más a María del Carmen: ya es la más parecida a Mario (1,49). Contra: 240 Hz queda cerca de Lorena (229), que se separa por timbre (1,88) y porque se la ve hablar.
2. **"Acá dice María." (l9, 5,82 s): el STT oyó "Manía" en la b y "acá hice María" en la a.** Es la línea que planta el chiste. Arreglo sin generar nada: "Acá dice" de la b (0-0,68 s) + "María." de la a (desde ~1,20 s). Las dos "María" arrancan a 188-190 Hz, así que el empalme cae en silencio y sin salto de tono. La "María" de la a dura ~1,0 s (la de la b, ~0,6): `atempo` ~1,15 o correr P2 ~0,25 s.
3. **"La mascarilla la agregué yo." (c25, 45,92 s): conviene la toma a.** La b dio "le agregues yo"; en la onda "-gué" es plano (~163 Hz) y sin más fuerza que lo de al lado, así que no se marca el acento. En la a, "-gué" sube de 155 a 242 Hz y es lo más fuerte de la frase; el STT oyó "la agregue yo". Con `0.72:1.62:0.24` y tempo 1,06 dura ~2,5 s, igual que la de ahora (2,47).
4. **"¡Yo!" de María José (j2, 0,93-1,28 s) está cortado:** la toma a termina a -12 dB, sin caída (viene así del TTS). Lo tapan a medias los otros dos "¡Yo!". Arreglo: la toma b, que cae sola hasta el silencio (dura 0,04 s más). El STT no oyó nada en ninguna de las dos. Si se queda la a, fundido de salida de 60 ms.
5. **"Falta el apellido" (29,44-30,12 s) dura 0,68 s para 17 letras.** Es la idea del producto. A 15 letras/s pide ~1,15. Arreglo: +0,45 s entre `falta` y `apellido`.
6. **La confirmación (31,08-32,53 s) no se llega a leer.** Son ~100 letras en 1,45 s, y el rótulo "Reserva sola y le llega la confirmación" (39 letras) está 1,25 s; pide ~2,5. Arreglo: acortar el rótulo ("Reserva sola y le confirma", ~1,7 s) y sumar ~0,5 s al plano. Hoy hay 3,7 s sin voz (28,99-32,65), así que el aire tiene que ir con un efecto o cambio en pantalla.
7. **Otros textos que pasan demasiado rápido:**
   - "ya te tengo." (8,90-9,48 s): 0,58 s. Es el remate de esa línea. Correr `j11` ~0,3 s.
   - "Quién, para qué y cuánto dura" (37,93-38,92 s): 0,99 s para 29 letras; pide ~1,9. Se pisa con cuatro turnos para leer. Entrar el rótulo antes o sacar la burbuja "Limpieza facial, una hora." al terminar "facial".
   - "Las cuatro, entonces." (27,96-28,86 s): 0,90 s para 21 letras; pide ~1,4. Dejarla hasta después de que aparece el campo del nombre.
   - "Se fueron: 0" (48,16-48,92 s): 0,76 s; es el resultado que cierra el caso. Llevar Q4r a ~1,25 s.
   - "María Noel." (3,78-4,51 s): 0,73 s, y "Perdón." (18,72-19,31): 0,59 s. Son cortas y se oyen: alcanza con +0,15 s.
   Los puntos 5, 6 y 7 suman ~2 s, y el reel ya está en 52,3. Se recupera algo en 34,1-34,45 (Mario parándose) y en 42,1-43,5 (puerta y pausa de Q4).

## BAJA
8. **"Comentá" (l26, 48,94 s):** las cuatro tomas dan "Comenta", pero en la onda la última sílaba sube en todas (b: 211 → 314 Hz; c: 225 → 364; d: 193 → 308). El acento está; no regenerar. En la b esa sílaba no es más fuerte que "Co-". La c la marca más (+6 dB) y la d deja ~0,2 s de aire antes de "MARÍA". Si se cambia, la d; el cierre se alarga ~0,2 s.
9. **El recuadro de MARÍA crece ~0,15 s antes de que se diga** (49,28 contra ~49,44 en la onda). Correr `palabra`, que sale del tiempo aproximado del STT.
10. **c8 arranca de golpe (4,56 s)**: pasa de 0 a 443 en una muestra, un clic chico (~-37 dB). Fundido de entrada de 5-10 ms a todas las voces.
11. **Una muestra en cero en `narrador.wav`** a 2,034 s (26,11 s del reel), en la cola. Pasarle `deglitch.py`.
12. **Los cortes de música casi no se oyen** sobre 300 Hz: antes de "Pero yo venía" (14,17 s) pasa de -43 a -49 dB, y tras "Mario." (21,44 s) de -44 a -49/-55. El silencio está; falta música que cortar.
13. **Efectos que quedan tapados por la voz:** los pasos de María del Carmen al irse (7,39 s, -38 contra -17), la revista de Mario (32,99 s, -44 contra -12) y la birome (22,68 s, -39 contra -15). La birome importa: que siga ~0,3 s después de "una o".
14. **"¡Yo!" de María del Carmen (c4):** "yo" en la b, "su" en la a. Dejar la b.
15. **El toque en "Reservar" (30,84 s) llega a -30,8 LUFS**, 0,2 sobre el techo.
16. **El cierre dura 3,38 s**, 0,4 de más, y la línea chica (45 letras) está 1,65 s. Se puede dejar.

**Aviso:** este MP4 está a 15 fps; el que se entregue tiene que salir a 30 (`paso10.sh` sin `FPS=15`).

## Lo que está bien
- -14,0 LUFS, pico real -3,3 dBTP, sin clipping en la mezcla.
- Voz sobre el resto: mínimo 16,6 LU en ventanas pareadas, mediana 25,9; ningún tramo bajo 6.
- Niveles parejos: cada parlamento entre -11,4 y -13,2 LUFS (los tres "¡Yo!" juntos, -10,3).
- Los recortes de `procesar.sh` no se comen sílabas: todo lo sacado está por debajo de -30 dB.
- "Era una o." y "Con o." se oyen enteras, con la "o" larga; el resto de las tomas elegidas coincide con la burbuja.
- Sincronía: puertas, campanita, toques, tecleo, los que se paran en Q2, Q3 y el cierre, y el "más tarde" del cartel entran con su acción. No encontré acciones importantes sin efecto.
- "Mario.", "Era una o." y "la agregué yo" aparecen con su voz: ninguna burbuja adelanta el remate.
- Pausas con sentido: 0,58 s hasta el inserto de la letra y 1,3 s antes de "¿Y la depilación?". Ningún plano pasa 3 s sin un cambio.
