# Revisión SONIDO Y RITMO · contable-todo-igual · ronda 1

Medido sobre `renders/contable-todo-igual-final.mp4` (52,8 s, 15 fps), `mezcla.wav`, los stems, `assets/voice` y las tomas crudas. **Nadie escuchó nada**: es onda, espectro, formantes, niveles, cuadros y el STT ya hecho (`medidas.tsv`). Hojas y scripts en `renders/qa-sonido-r1/`.

**Veredicto: 1 ALTA, 3 MEDIA, 7 BAJA.**

## ALTA
1. **"Todo igual." (m2, toma 02-d; 2,70 y 27,40 s): la primera sílaba está entera, lo que falta es la segunda. Hay que regenerarla.** (`todo-igual.png`)
   - **No está cortada:** en la toma cruda hay 250 ms de silencio digital antes de la "t"; el golpe de la "t" está (-20 dB) y también en `m2.wav`.
   - **No es débil:** la primera "o" está a -11/-14 dB, igual o más fuerte que "igual" (-11/-17).
   - **Falta el "do":** a los 110-160 ms la energía baja solo ~4 dB (la "d") y el segundo formante ya sube sin parar (1.130 → 1.730 Hz) hacia la "i". No hay una segunda "o" sostenida: de la "t" a la "i" pasan ~200 ms. Queda algo como "to'igual", y encima con una "i" poco abierta hacia arriba (1.730 Hz; en la toma a llega a 2.270). Coincide con el "Tú igual" del STT.
   - **Comparación:** en el "todo igual" de Adriana (a8), que el STT oyó bien, la "d" baja ~10 dB y la segunda "o" se ve antes de la "i".
   - **Las otras tomas no la salvan:** la a tiene mejor "d" (9 dB) e "i", pero también salta de la "d" a la "i"; la b y la c no muestran una "d" clara. El STT oyó "igual" en las tres.
   - Es ALTA porque es el título, suena dos veces y Adriana la cita. La burbuja se lee bien, así que sin sonido se entiende.

   **Cómo regenerarla.** Dicha sola, la frase es tan corta que el TTS la atropella: darle una frase de apoyo y quedarse con el final.
   - Texto (primera opción): `Sin novedades, Adri. Todo... igual.` y cortar desde la "T" (después del punto hay pausa). Segunda opción: `Tooodo igual.`
   - Tono: `Panadero uruguayo de 45 años, simpático, cálido. Contento, tranquilo, de memoria, como todos los meses. "Todo igual." va DESPACIO, con las cuatro sílabas separadas y claras: TO-do i-GUAL; se oye la "do" entera antes de "igual". Uruguayo de Montevideo, acento rioplatense, voz de persona común, no de locutor. Natural.` Sacar "apurado, sin pensarlo": pide justo lo que sale mal; el apuro ya lo da la imagen.
   - 3 o 4 tomas, medidas una vez cada una: van 94 s de STT y el tope es 300.
   - Aceptarla si el STT oye "todo igual" y, en la onda, "todo" dura ≥ 0,25 s hasta la "i", la "d" baja ≥ 8 dB y la segunda "o" se sostiene ≥ 40 ms. Va a durar ~0,9-1,0 s contra 0,76: suma ~0,2 s en cada una de las dos veces.
   - Si ninguna sale: "Sí, todo igual." completo, cambiando la burbuja.

## MEDIA
2. **El rótulo tapa el chiste de los bizcochos (41,69 s).** La voz dice "bizcochos" entre ~41,4 y 42,15 s, pero en 41,69 la burbuja "¿les guardo bizcochos?" ya desaparece, entra "Sueldos de Marcelo: hechos 1 vez" y suenan a la vez la puerta, los pasos y el ding. Lucas también sale antes de que termine la pregunta. (`bizcochos.png`)
   Arreglo: `T.sale` a ~41,95 (burbuja hasta ~42,05) y pasos, puerta y ding detrás. El rótulo hoy dura 1,32 s: correr también `T.q4` ~0,2 s para no bajar de 1,2.
3. **P5p (18,91 s): "la música se corta seca" casi no se nota.** En 250 Hz-6 kHz el fondo pasa de -46 a -52 dB, porque ya venía bajado por la voz de Adriana (-15): baja sobre algo que no se oía. En Q4p (45,94 s) es todavía menos: -50 a -52. Son las dos pausas de remate.
   Arreglo: que la música vuelva a subir en la última palabra (sacar el duck en los ~0,35 s finales de a8 y de r16) y cortar ahí, buscando ≥ 10 dB de caída. Cuidar los 6 LU sobre la cola de la voz.
4. **P5a (12,62 s): la entrega del recibo a Brian no se oye.** La hoja sube solo 4 dB sobre el fondo (-36 contra -40), en un tramo sin voz. Es la acción que prepara "me sobra uno". Arreglo: la hoja a ~-32 LUFS, o bajar la música 4 dB en esos 0,8 s.

## BAJA
5. **"dijiste" sin "s" en a8 (17,6 s):** entre "diji" y "te" hay ~80 ms de silencio digital y ningún soplo de "s". En el Río de la Plata se aspira, y el STT oyó "dijiste". La toma 08-a tiene un resto de soplo y un "todo" más marcado (la "o" y la "d" más claras): conviene probarla; dura casi lo mismo (2,07 contra 1,99 s). (`extra-dijiste.png`)
6. **P4 (9,96 y 10,08 s): los dos golpes de la plata caen a 120 ms** y suenan casi como uno; después queda un segundo largo casi mudo (~-42,8 LUFS, 11,3-12,3). Opcional: entrar el segundo en +0,3.
7. **P4: 2,24 s para leer dos rótulos y dos cifras.** Justo. Si se hace lo de arriba, contar los 2,2 s desde el segundo.
8. **"Voy." (36,74 s) entra muy pegada:** ~70 ms de silencio después de "Rodrigo", y dura 0,37 s. No se atropellan. Con 0,1 s más se separan mejor.
9. **Q2p (36,70-39,05 s): mucho para leer en 2,35 s:** cuatro filas, el contador que cambia (37,65), "Voy." y el rótulo. El "24" y el tilde sí tienen sonido.
10. **El rótulo "Al que no contestó, le vuelve a escribir solo" (37,0 s) entra sin sonido.** Un pop a -42 alcanza.
11. **El cierre dura 3,06 s** (49,67-52,73): apenas pasado de 3. La línea final está 2,15 s en pantalla.

**Aviso:** este MP4 está a 15 fps; el que se entregue tiene que salir a 30.

## Lo que está bien
- -14,0 LUFS, pico real -2,7 dBFS, sin clipping. `loudnorm` quedó lineal: la ganancia del MP4 contra la mezcla no varía más de ±0,2 dB.
- Voz sobre el resto, por tramos de 0,5 s: mínimo 6,3 LU (42,5 s, la cola de "bizcochos"), mediana 26,6. Los demás tramos con voz, ≥ 14,6.
- Sin voz, el máximo es -31,0 LUFS (10,0 s): dentro del techo.
- Voces parejas: -11,3 a -12,4 LUFS.
- Sin clics en las 18 voces. **El empalme de m3** cae en 120 ms de silencio, con niveles parejos a los dos lados; que el timbre no cambie no se puede asegurar sin oído.
- **Sacar "Ocho." no cortó "extra":** la "a" baja sola hasta -54 dB antes del corte.
- **"setiembre" parece sin "p":** antes de la "t" hay solo ~60 ms de cierre. El "septiembre" del STT parece normalización.
- El resto de lo oído coincide con el guion. "Comenta" (a18) y el "Ah" que falta en 04-a son dudas del STT; la "Ah" está entera en la onda (0,3 s).
- Burbujas partidas en su lugar: "Y sí." / "El mes pasado…", "Adri." / "Tengo una novedad.", "¡Me dijiste" / "«todo igual»!".
- Toques, notificaciones, picaporte, cajón, campanita y tildes están y suben entre 7 y 22 dB sobre el fondo.
- Pausas: 0,70 s antes de "Y sí."; ~1,6 s antes de "Adri."; ~1,1 s entre "Todo igual." y "Ah, no.".
- Ningún plano pasa 3 s sin un cambio. El más quieto es P4 (2,2 s).
