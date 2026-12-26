# Revisión SONIDO Y RITMO · taller-hoy-paso · ronda 1

Medido sobre `renders/taller-hoy-paso-final.mp4` (54,5 s, 15 fps), `mezcla.wav`, los stems, `assets/voice` y las tomas crudas. **Nada escuchado**: es onda, espectro, niveles, cuadros y el STT ya hecho (`medidas.tsv`). Hojas y scripts en `renders/qa-sonido-r1/`.

**Veredicto: 1 ALTA, 5 MEDIA, 8 BAJA.**

## ALTA
1. **"Es prolijo." está cortado al final, las dos veces (21,25 y 46,19 s).** La toma 09-walter-b ya vino truncada del TTS: el archivo crudo termina en plena "o", a -28 dB (casi todas las demás bajan de -45; la otra excepción es 13-walter-b, que no se usa). A la "o" le quedan ~80 ms y cae a silencio digital en un cuadro. Es el remate de la parte 1.
   Arreglo sin STT nuevo: "No lo apures." de la b (0 a ~1,06 s) + 0,22 s + "Es prolijo." de la a (1,22 s al final), que termina bien ("o" de ~180 ms con su caída; el STT le oyó "es prolijo"). Son tomas distintas: comparar nivel y tono en el empalme. Alarga w9 ~0,1 s.

## MEDIA
2. **El MP4 no suena como la mezcla: `loudnorm` pasó a modo dinámico y bombea.** `paso10.sh` pide LRA 14, pero la mezcla mide 16,0; con eso `linear=true` se ignora (ffmpeg responde `normalization_type: dynamic`). Sube hasta **+4,1 dB** entre 25,5 y 30,9 s y **+3,7 dB** entre 36,0 y 38,0 s, y vuelve a bajar cuando entra la voz. Los tramos sin voz llegan a **-27,4 LUFS** (29,0 s); 14 tramos de 0,5 s pasan el techo de -31. El -31,6 de las NOTAS es de `mezcla.wav`.
   Arreglo: la mezcla ya está en -14,1 LUFS y -3,1 dBTP: sacar `loudnorm` del paso 10, o usar LRA=20 y comprobar que diga `linear`. Después correr `medir-sfx.py` sobre el MP4.
3. **P4, la plata (10,79 y 11,49 s): los rótulos entran sin sonido que se note.** El glitch de "$ 58.500" queda al nivel del fondo (-44 contra -43 dB en 300 Hz-6 kHz) y "sin cobrar" no tiene efecto. El tramo baja a -43 LUFS por 1,5 s, sin voz ni música: es el dato que duele y pasa mudo. Arreglo: un golpe seco en 10,79 y otro más grave en 11,49, a ~-32 LUFS.
4. **El auto de Walter arranca y llena el cuadro (46,2-46,7 s) casi sin motor.** `auto-pasa` queda a ~-39 dB contra -41 del fondo previo. Arreglo: elegir otro `desde` (el paso más fuerte del archivo) y llevarlo a ~-32 LUFS desde 46,2, donde no hay voz.
5. **"Óscar" sin "s" en g4 (6,60-6,70 s) y g14 (42,91-43,00 s).** Entre la "Ó" y la "c" hay 90-100 ms de silencio digital: suena "Ó-car". Viene de la toma. El STT oyó "Óscar" en las dos. En g8 la "s" es débil, pero está. Arreglo: tapar ese hueco con una "s" suave de otra toma de Graciela (~70 ms, a ~-35 dB), o regenerar solo la palabra. No regenerar las frases enteras.
6. **Rótulos con poco tiempo de lectura.** "Lugar libre: entra el que sigue", 1,08 s (41,61-42,69), a la vez que aparece el auto nuevo: llevarlo a ≥ 1,5 s. "El arreglo de Walter: sin cobrar", 1,3 s (11,49-12,79), con el otro rótulo encima: entrarlo en +0,45 en vez de +0,7. "Te esperamos hoy 17:30 · Pagado $ 14.800", 0,9 s (30,24-31,14): pasarle 0,3 s del tramo quieto 27,7-28,6.

## BAJA
7. **"¿A qué hora?" (50,44 s) va muy rápido:** 7,6 y 8,0 sílabas por segundo contra 4-6 del resto, y el cierre entra 0,3 s después. Es el remate final. Arreglo: `atempo` 0,92 en las dos y 0,45 s antes del cierre.
8. **La llave en "Y pasó." (3,17 s) no se oye:** -56 dB, igual que el aire. Subirla o sacarla.
9. **La bolsa de pan (4,59 s) y la tela (19,32 s) quedan tapadas.** La bolsa está al nivel del fondo; la tela, bajo la voz.
10. **Q3 (37,72 s): Walter dobla y nada lo marca.** Es el giro. Opcional: un paso más fuerte o cortar la música ahí.
11. **P4 (10,59 s): el corte de música es chico** (5 dB: -42 a -47). En los otros es de 8 a 15 dB.
12. **Dos burbujas adelantan la segunda mitad:** "¿y el mío?" (42,73; se dice a los ~43,4) y "¿me lo mirás?" (6,39; ~7,2). No queman un remate.
13. **La línea final dura 1,7 s** (52,8-54,5) para 9 palabras y la web, mientras la voz dice otra cosa. Entrarla 0,3 s antes.
14. **El cierre dura 3,15 s** (51,35-54,5): apenas pasado de 3.

**Aviso:** este MP4 está a 15 fps; el que se entregue tiene que salir a 30.

## Lo que está bien
- -14,0 LUFS, pico real -2,3 dBFS, sin clipping.
- Voz sobre el resto (stems): mínimo 12,0 LU, mediana 26,1. Voces parejas: -11,0 a -12,4.
- Ninguna muestra en cero en las 19 voces: el `deglitch` del final funcionó. Sin clics en los empalmes de `procesar.sh`.
- **"Y pasó." parece "pasó" y no "paso":** la "so" es más fuerte y más larga que la "pa" (al revés que en "¡Hoy paso!"). Indicio por energía, no por oído.
- Pausas de los remates: "Y pasó." 0,80 s (y 0,48 la segunda), "No lo apures." 0,92, "¿A qué hora?" 1,0. Con corte de música: 3,07 s, 15 dB; 18,41 s, 8 dB; 39,67 s, 8 dB; 49,74 s, 12 dB.
- El coro "¿A qué hora?" arranca con ~30 ms de diferencia: se lee como dicho a la vez.
- "Hace dos meses.", "Es prolijo.", "Y pasó." y "¿A qué hora?" aparecen con su voz.
- Toques, vibración, notificación y tildes caen a menos de ~70 ms (un cuadro) de su acción.
- Tomas elegidas contra el guion: solo o5 ("wolter") y o19 ("comentar") difieren en el STT; no pide regenerar.
- Ningún plano pasa 3 s sin un cambio. El tramo más quieto es el celular, 27,7-28,6 s.
