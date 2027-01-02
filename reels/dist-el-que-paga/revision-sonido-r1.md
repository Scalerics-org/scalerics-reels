# dist-el-que-paga · revisión de sonido y ritmo · ronda 1 (02-01)

Sobre `renders/dist-el-que-paga-final.mp4` (15 fps, 52,13 s), los stems y las voces. No corrí Speech-to-Text. Medí con ffmpeg y python: **no escuché el audio**. Lo de entonación sale de la curva de tono y la energía; donde digo "oír", hace falta un oído humano.

**ALTA 0 · MEDIA 3 · BAJA 7**

## MEDIA
1. **28,4-36,8 · pozo de 8,4 s sin voz.** Entre "Me lo dejó." (termina 28,42) y "¿Está el que recibe?" (36,84) solo hay música y efectos a -32/-40 LUFS: unas 20 LU debajo de la voz (-11/-13). En el celular se siente como que se cortó el audio, justo en la demostración del producto.
   Arreglo: subir la cama ~2-3 dB solo en 29,3-36,7, hasta rozar el techo de -31, con rampa de bajada antes de 36,8. Si además se puede, recortar ~0,5 s en 30,7-32,2 (celular quieto antes del dedo) y ~0,4 s en 35,2-36,7 (tablet quieta).
2. **0,16 y 5,50 contra 36,84 · el Ruso cambia de registro en la frase espejo.** "¿Está el que paga?" (u1) tiene mediana 255-265 Hz y pico 328; "¿Está el que recibe?" (u12), 196-205 Hz y pico 243: 4-5 semitonos menos. Sus otras líneas están en 186 (u3) y 150 (u10): la aguda es u1, y es la que abre el reel. El volumen está bien (-12,0 y -11,4).
   Arreglo: bajar u1 unos 2 semitonos y subir u12 1 semitono, sin cambiar la duración (rubberband). Otra opción, sin tomas nuevas: `12-ruso-a` tiene un p90 de 307 Hz, más cerca de u1 (313), pero su "oyó:" no trae "está": oírla antes.
3. **49,12-49,60 · "Comentá" suena a "Comenta".** El STT oyó "Comenta" en las dos tomas (medidas.tsv) y la señal va en el mismo sentido: "-men-" está a -19,7 LUFS y ~107 Hz; "-tá", a -24,1 y ~85 Hz. La fuerza cae en "men". Es la palabra de la acción.
   Arreglo: oírla; si se confirma, pedir otra toma solo de "Comentá PAGADO" con "comenTÁ" marcado en el tono y pegarla.

## BAJA
1. **20,46 y 20,73 · cartel adelantado a la voz.** "de pago" aparece en 20,46 y se oye desde ~20,64; "más tarde…" aparece en 20,73 y se oye desde ~20,9-21,0 (el corte exacto de "más" es estimado). Los tiempos del STT vienen redondeados. Arreglo: `CON` +0,15 y `MAS` +0,2, con sus pops.
2. **0,186 y 5,526 · ataque muy seco en u1.** Pasa de casi silencio a ±0,5 en 2 ms, con un pico de ~6-8 kHz. Viene de la toma (no es un corte ni una muestra rota), pero es lo primero que se oye. Arreglo: suavizar ~5 ms ahí, o bajar 4 dB esos 3 ms.
3. **47,723 · chasquido en la "q" de "El que cobra."** Un solo pico de -0,50 y 0,1 ms en la oclusiva. También viene de la toma. Arreglo: atenuar ese pico 6 dB.
4. **39,91-40,61 · pausa antes de "El que paga." con música.** En P3, en el bolsillo y en Q5 la música se corta; acá sigue a ~-37 dBFS y el remate pega menos. Arreglo: cortar la cama al final de "¿Y vos quién sos?" y devolverla con el rótulo (41,59).
5. **19,29-19,89 · stinger sin acción propia.** Suena 2 s después del rótulo (17,26), sobre un cuadro casi quieto. Arreglo: atarlo a un gesto de Rubén o del Ruso.
6. **51,95-52,10 · final justo.** La voz termina ~0,15 s antes del corte. Arreglo: sumar 0,15-0,2 s de cola, recortándolos del medio para que el cierre siga en ~3 s.
7. **22,23 (u10) y 27,55 (h11) · para oír.** El STT oyó "del que pala" y "me lo dejo". En h11 la energía máxima está en la última sílaba: a favor de "dejó". En u10 no hay corte ni hueco raro en "paga". No pido cambiarlas por medición.

## Lo que está bien
- **Nivel:** -14,1 LUFS, pico real -2,8 dBTP, sin saturación. Sin clics de edición: los picos detectados son oclusivas de las voces o efectos de toque.
- **Voz sobre el resto:** mínimo 13,0 LU en ventanas pareadas (12,3 con los máximos del tramo), mediana 22,3; ningún tramo de 0,5 s con voz por debajo de 6.
- **Sin voz:** máximo -31,0 LUFS (19,5), en el límite del techo.
- **Líneas iguales, volumen:** "¿Está el que paga?" u1 -12,0 / p14 -12,5; "¿Y vos quién sos?" u3 -11,0 / p16 -11,4; "No está." h2 -12,5 / r15 -13,2. Las repeticiones de u1, h2 y u3 son el mismo audio. Todas las preguntas suben en la sílaba fuerte final. p14 es más grave que u1, pero es otro personaje.
- **Sincronía:** las 23 voces están en su tiempo (±2 ms). Las burbujas entran 0,04 s antes de la voz, con el texto exacto del guion.
- **Efectos:** cortes, toques (25,03 y 32,37), vibración (26,05 y 26,65), "Enviada", "Pagado", rótulos y PAGADO (49,75) están y coinciden con la imagen.
- **Pausas de remate:** 0,60 s (El que recibe) · 0,80 (Hoy no) · 1,00 (Héctor / No está) · 0,55 (Se va a alegrar) · 0,70 (El que paga) · 1,00 (El que cobra). El corte de música después de "Héctor." y en Q5 se nota.
- **Ritmo:** ninguna imagen queda más de 3 s sin un cambio; la más larga es P4 desde el rótulo (2,6 s).
- **Cierre:** 3,02 s; "scalerics.com" queda 1,85 s.
