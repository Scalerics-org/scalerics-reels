# dist-quien-firmo · revisión de sonido y ritmo · ronda 1 (sobre renders/dist-quien-firmo-final.mp4, 15 fps, 51,97 s)
Medido con ffmpeg y numpy (onda, espectro, tono fundamental, nivel cada 20 ms) y mirado en cuadros (3 por segundo todo el reel; a 15 fps alrededor de cada efecto). NADIE lo escuchó: lo que depende del oído va marcado (oído). STT no se volvió a correr.

**ALTA: ninguna.**

## MEDIA
1. **23,38-24,20 · el cartel se adelanta a la voz.** El texto usa los tiempos del STT, que están mal. En el espectro de narrador.wav "con" empieza en 0,74 y "más" en 1,39 (la "t" de "tarde", en 1,76); palabras-nar.json dice 0,565 y 0,968. En el video, "con nombre" sale en 23,38 y se oye en 23,55 (0,17 s antes); "más tarde…" sale en 23,78, está casi entero en 24,00 y se oye recién en 24,20 (0,42 s antes). Los dos pops van igual de corridos. Arreglo: CON = 0,06 + 0,73 y MAS = 0,06 + 1,38 a mano en gen.mjs (o corregir palabras-nar.json). El cartel termina en 24,90: "más tarde…" sigue entrando.
2. **36,15-36,57 · "¿Quién firma así?" (parte 2) se oye 0,42 s sin burbuja.** La voz arranca sobre el celular y la burbuja aparece recién en el corte a Q3r, con "¿Quién fir-" ya dicho. Sin burbuja ni boca en pantalla no se sabe quién habla. Arreglo: poner la burbuja desde 36,15 sobre el celular, como ya se hizo con "Una foto." (31,13), o arrancar r6b en el corte (36,57; el reel crece 0,4 s salvo que se recorte de Q3i).
3. **45,69-45,93 · la birome suena a escribir y no escribe.** En la hoja no aparece ningún trazo: la mano baja y frena. Con ruido de trazo se arruina el chiste ("frena a un dedo del papel"). Arreglo: sacar la birome de Q5i y dejar un roce de manga (k-cloth) mientras baja, o nada; después el tic del freno (45,93), que está bien y queda más solo.
4. **31,93 · el obturador llega tarde y no se oye.** El flash blanco es el cuadro 31,93; el golpe más fuerte del sonido cae en 32,10-32,14 (~0,17 s después), y a -35 dBFS queda apenas 2-4 dB sobre la cama (-37 a -40). Es la acción que vende el producto. Arreglo: adelantarlo ~0,15 s (T.flash - 0,18) o recortar la cabeza del archivo, bajar la cama 0,3 s y subirlo hasta el tope de -31 LUFS.
5. **22,56-22,81 · el stinger del remate "Un pescado." no se nota.** Tiene 0,25 s solo, a -37/-40 dBFS (la voz va a ~-14), y enseguida entran el corte al cartel (22,75) y el narrador (22,81), que lo tapan. Arreglo: subirlo 5-6 dB y darle ~0,3 s más antes del cartel, o cambiarlo por un golpe seco y corto pegado al final de "pescado".
6. **9,19-10,02 · "la firma sonora" queda al nivel de la música.** Es el motivo que se repite (P3, P4b, Q2c), pero en P3 la birome solo asoma en 9,20-9,28 y 9,50-9,65; el resto del trazo está a -60 dBFS o menos por encima de 1,5 kHz, con la cama a -37/-40. El tramo elegido de birome.wav (desde 0,4) tiene un hueco de ~0,1 s (0,60-0,70 del archivo, -45/-49 dB). Arreglo: usar un tramo continuo (desde 0,75), subirla ~4 dB y bajar la cama desde 9,03.

## BAJA
7. **19,94 · la caída del cartón.** El golpe del libro está bien (-26 dBFS), pero suena ~0,05 s después de que el cartón ya está de frente (19,86-19,93). Arreglo: adelantarlo un cuadro (0,06 s). El impacto grave (-36) casi no suma.
8. **9,98 · el golpe del ojo del pescado** suena 0,02-0,05 s después del punto y a -30, sobre la cama a -37: adelantarlo 0,04 s. El archivo del golpe tiene 50 ms de cabeza muda: vale para todos los `golpe()`.
9. **21,33 · glitch de "$ 172.800":** por su cabeza muda se oye desde 21,50-21,60, con el rótulo ya puesto en 21,46. Adelantarlo ~0,1 s. Además ensucia la pausa antes de "Un pescado."
10. **30,68-31,14 · ruido de birome para un dedo sobre vidrio**, y se corta 0,14 s antes de que termine el trazo (31,28). Mejor un roce suave (k-cloth, bajo) hasta 31,28.
11. **40,57-41,05 · la pausa de "Salí bien."** (0,62 s) tiene vibración y aviso casi todo el tiempo; el silencio real es de ~0,2 s (41,05-41,25). La vibración empieza 0,06 s antes del corte, sobre el celular de Rubén. Arreglo: sacar la vibración, dejar solo el aviso en 40,68 y quedan ~0,4 s limpios.
12. **51,83 · el final es muy justo:** "funciona" termina 0,14 s antes del último cuadro, y al repetirse el reel "Rubén" entra 0,2 s después. Si el recorte de otros puntos lo permite, +0,3 s de cola.

## Las tomas dudosas
- **"¿Quién firma así?" (06-d): dejarla.** Están la "k" de "Quién", la "f" y una "s" larga y clara; "firma así" se une en una sola "a", como al hablar: por eso el STT oye "firma sí" (en las cuatro tomas). Cae al final (190 → 78 Hz): indignado, más que pregunta. En 06-a y 06-b el STT ni oye "Quién", y 06-c termina cortada. Sin clic en el recorte (era silencio).
- **"Jefe, ¿me firmás las vacaciones?" (07-a, 1,22): se entiende, va rápida.** Pausa real después de "Jefe", pico de tono en "-más" (~300 Hz): el acento está bien. La "s" de "firmás" se funde con "las" en todas las tomas. 07-b y 07-c son más largas y no mejoran nada. Si se liberan 0,2 s, bajarla a 1,15 (se usa dos veces). (oído)
- **Cartel (15-b, 1,24): velocidad normal**, con sus pausas entre grupos; 15-a dura 3,49 y no entra. El problema es el texto (punto 1).
- **"Comentá" (23-f): el acento está en "-tá"**: el tono salta de ~190 a 285 Hz y ahí está la sílaba más brillante. El "comenta" del STT es error de transcripción.
- **"Firmame, jefe." (10-d):** la sílaba más fuerte y aguda (246 Hz) es "ma": voseo. El STT escribe "fírmame"; 10-c pone el pico todavía más claro (335 Hz), por si al oído la d suena a "fírmame". (oído)
- **"¿Quién firmó?" (13-a recortada):** la "k" quedó entera; 0,55 s, corta pero completa.

## Lo que está bien
-14,0 LUFS, pico real -2,6 dBTP, pico de muestra -3,1, sin clipping. Voz-resto: mediana 22,7 LU, mínimo 6,3 (solo en colas y arranques: 15,0, 16,9 y 33,4). Sin voz, máximo -31,2 LUFS (43,0). Voces parejas (-10,9 a -13,2). Audio del mp4 alineado con la mezcla (0 ms). Todas las tomas arrancan en cero, sin clics al inicio.
Pausas: 10,31-11,17 (-51/-53 dBFS, con la cama antes a -37: el corte de la música se nota), 17,90-18,34 (-60/-50) y 47,61-48,05 (-51/-43): silenciosas de verdad.
Las demás burbujas entran con su voz (±1 cuadro) y las bocas se mueven con quien habla. Teclas, hojas, carpeta, tachado, "0" y "Pagó" coinciden con la imagen. Ningún plano pasa 3 s sin cambio. Cierre 2,70 s. Parte 2 + cierre 52 %.
"oyó:" contra guion: coincide en las tomas elegidas, salvo las letras discutidas arriba.
No comprobado: timbre, acento y gracia (hace falta oído); boca a 30 fps (el render de revisión va a 15).
