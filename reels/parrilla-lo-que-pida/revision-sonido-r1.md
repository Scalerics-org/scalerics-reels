# Revisión de sonido y ritmo · ronda 1 · parrilla-lo-que-pida
Sobre `renders/parrilla-lo-que-pida-final.mp4` (15 fps, 53,0 s) y los stems. Sin STT ni oído: onda, espectro, f0 y loudness; "oyó:" leído de `partes/rec/medidas.tsv`.

**ALTA 0 · MEDIA 4 · BAJA 8**

## Lo que está bien (medido)
- -14,0 LUFS, pico real -2,8 dBTP, sin clipping (flat factor 0). Mp4 y `mezcla.wav` alineados (0 ms).
- Voz sobre el resto por tramos de 0,5 s: mínimo 6,1 LU (36,9, arranque de "¿Y este…?"), mediana 23,4. Ningún tramo bajo 6.
- Sin voz, máximo -31,7 LUFS (26,5, el visor).
- Líneas entre -11,1 y -12,9 LUFS momentáneos; "¿Ajo?" -13,8, a propósito. Ningún clic de edición: los transitorios que saltan son los dos tic de los 40 minutos, los del visor y el plato.
- Burbujas: texto igual al guion en todas las líneas y a ±1-2 cuadros de su voz (salvo BAJA 4).
- Visor 4 / 9 / 12 g (26,14 · 26,46 · 26,78), glup (suena ~45,55; la burbujita revienta entre 45,53 y 45,60), aviso de suba, rótulos, palabra y cierre: en sincronía.
- La música se corta donde pide el guion: P1 (2,1-4,2), después de "¿Ajo?", pausa de "Raúl.", entrecot y las dos orejas de Q4. Pausas antes del remate: 0,62 s antes de "No pide nada.", 0,63 s antes de "Raúl.", 1,24 s antes de "Que te vayas."
- Cierre 2,79 s; la voz termina 0,27 s antes del final.

## MEDIA
1. **49,40-50,21 · "Tiene razón." no tiene aire y la salida va atropellada.** La voz termina en ~49,40 y en 49,53 la burbuja ya no está y los dos se están levantando: 0,1 s para el remate final del reel. Después, en 0,7 s, pasan enderezarse, los lentes que bajan (un cuadro, 49,60-49,67), el giro, la salida y el saludo; los lentes no se llegan a ver caer ni suenan. **Arreglo:** `T.seva` = fin de r24 + 0,40 (hoy 0,04), con los dos quietos, la burbuja puesta y sin música; `T.c` = `T.seva` + 1,0 (hoy 0,76); un `tic` bajo cuando los lentes llegan a los ojos. Suma 0,6 s: se recuperan en MEDIA 3 y 4.
2. **32,88-33,86 · "Este es." suena a "Estés"/"Este".** La onda tiene "es", el hueco de la t (0,20-0,34) y una sola vocal larga de 0,38 s que cae pareja de 122 a 80 Hz, sin nuevo acento, más la s final. El STT oyó "este" en las cuatro tomas. Es la respuesta a "Este no es." de P3: si no se oye el "es", se pierde la comparación (la burbuja lo cubre, por eso no es ALTA). **Arreglo:** probar `17-walter-a` (ya medida, 1,42 s): en la segunda parte la voz cae de 188 a 112 Hz y vuelve a apoyarse en 118 con más fuerza, o sea que las dos palabras se separan mejor; con `atempo` 1,15 queda en ~1,23 s y corre "¡Vino Raúl!" ~0,2 s. Si no convence, regenerar solo esa línea (mismo texto en la burbuja) pidiendo "Este. Es.", con punto en el medio, y recortar la pausa a 0,08 s.
3. **18,87-21,32 · la plata cae en un pozo.** Es el dolor del reel y son 2,45 s sin voz ni música, con el fuego en -49 dB: entre 18,98-19,75 y 20,05-20,80 no se oye nada en un celular. La música está afuera desde 16,40 (5 s seguidos), y eso el guion solo lo pide durante la oreja. El stinger (20,82) entra a -35 LUFS, 23 por debajo de la voz, y se corta a los 0,5 s, con una caída a -60 dB justo antes del cartel. **Arreglo:** volver a meter la música en `T.rot1`, a -32/-33 y más grave o más lenta; cortarla en `T.sting`; stinger a techo -33 y dejarlo correr 0,3 s debajo del cartel. Con eso se puede acortar el segundo rótulo 0,2 s.
4. **30,72-32,60 · la primera tablet no hace nada.** Entra y en 1,9 s no cambia ningún dato: ni el "Listo" se toca ni el paso avanza, sin voz, y de 32,2 a 32,53 la imagen queda congelada. Es la mitad "solución" del reel y es donde más se cae el ritmo. **Arreglo:** que se toque "Listo" hacia 31,9 (`toque` a -38, el botón se hunde, "Paso 4 de 6" o un tilde verde con `ding`) y cortar 0,3 s después; total ~1,6 s.

## BAJA
1. **39,73-40,40 · la tablet del entrecot queda idéntica cuadro a cuadro** 0,67 s, mientras Raúl ya dice "Cuatrocientos…". Mantener un push-in suave hasta el corte.
2. **38,25-39,05 · media tablet vacía durante 0,8 s.** Adelantar "Antes" y el aviso ~0,25 s (con su pop y su ding).
3. **9,55-9,68 · la última "a" de "¿Qué le falta?" termina cortada** (-24 dB y silencio): la toma ya viene así de Gemini. El fundido de 40 ms evita el clic; con 80-90 ms queda más natural.
4. **40,00-40,45 · "Cuatrocientos" suena 0,45 s antes de su burbuja**, sobre la tablet y sin que se vea quién habla. Se entiende por el $ 410. Si sobra tiempo, `T.q3r` 0,2 s antes.
5. **23,50-23,72 · entre "más tarde" y "¿Cuánto orégano lleva?" hay 0,2 s**, y la voz arranca apenas se termina de abrir el iris. Sumar 0,15-0,2 s.
6. **3,98-4,32 y 13,85-14,22 · "No pide nada." y "Estaba." se quedan con 0,35 s** antes de la pregunta siguiente. Son dos remates: 0,15 s más en cada uno.
7. **11,7-14,1 · Raúl echa orégano y no suena** (solo un roce de tela al entrar). En Q1 sí tiene: poner el mismo `k-cloth_2` con `hp: 1200` a ~-42.
8. **7,24-7,70 · 45,1-45,5 · 46,8-47,25 · 47,6-48,45: los silencios quedan en -57/-60 dB**, con el fuego bajado 8 dB en 0,06 s: más que "el bol no contesta", con auriculares se nota que se apagó la pista. Bajar el fuego solo 3-4 dB (k 0,35) y en 0,2 s.

## "Oyó" contra guion
Coinciden todas las elegidas salvo: w17 (MEDIA 2); r13 sin el "El" (en la onda está: vocal y l de 0,18 s a 158-117 Hz, no hace falta tocarla); r25 "Comenta" por "Comentá", como siempre (el tono sube en la última sílaba, 150 a 266-282 Hz: es aguda).
"¿Ajo?" completo (102 a 231 Hz, sube como pregunta). "Ahí te avisa.": la "sa" final es corta y áspera (75 Hz) pero está.

Límite: nadie escuchó las voces. Conviene oír 32,8-35,8 y 48,5-50,3 antes de publicar.
