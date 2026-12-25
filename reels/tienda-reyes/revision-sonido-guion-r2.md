# tienda-reyes · revisión de sonido, ritmo y guion · r2
Sobre renders/tienda-reyes-final.mp4 (53,0 s, 15 fps), los stems de assets/audio y portada.png. Sin STT, sin Chrome, sin abrir NOTAS-constructor.md. Nadie escuchó el audio: es medición, espectro y cuadros. El plan y los informes r1 se leyeron para comparar. Material: /tmp/qa-tienda-reyes-sonido-guion/ (hoja01-09, ent1-3, te.png, c98.png).

**Veredicto: 0 ALTA · 0 MEDIA · 4 BAJA. De sonido y guion se puede publicar, con el render final a 30 fps.**

## BAJA
1. **El MP4 está a 15 fps (795 cuadros).** Hay que entregar el render a 30; este sirve solo para revisar. Las bocas siguen a la voz con pasos de 67 ms.
2. **SFX apenas sobre el techo de -31 LUFS (momentánea de 400 ms, todo lo que no es voz):** 25,35-25,65 s, cartel y whoosh del iris, -28,2 (la voz queda 9 LU arriba); 24,6-24,9 s, cartel, -29,2; 39,1-39,65 s, campanita con puerta y pasos, -29,7. Son sumas con música, no un efecto solo. `medir-sfx.py` no los ve porque descarta los tramos con voz cerca. Arreglo opcional: campanita -1,5 dB, whoosh de P2 -3 dB.
3. **5,42 y 7,74 s "Te averiguo.": la T no está.** Detalle abajo. La burbuja alcanza; no regenerar.
4. **Duración 53,0 s,** 1 s sobre el tope del plan (52). No hay un tramo muerto claro; no lo tocaría.

## Voz sobre el resto: CUMPLE
- Mientras se habla, ningún tramo de 0,5 s baja de 6 LU. Por línea, la diferencia va de 17,9 (narrador) a 30,3 LU ("Melchor."). Peor ventana de 400 ms dentro de una línea: 9,0 LU, en 25,62 s, la cola del narrador contra el whoosh.
- Por energía en grilla de 0,5 s, el mínimo es 7,7 LU, en 39,0 s, donde solo quedan 0,18 s de voz.
- **El 5,2 no es un incumplimiento.** Sale en 8,5 s (5,2) y 31,0 s (5,3): la frase ya terminó (8,35 y 30,76) y se compara la cola de la ventana de voz con el máximo de resto de otro instante. No bajar la música.

## Cortes de música: ahora se notan
- 20,42 s: de -34/-38 a -44 LUFS. 42,30 s: de -34/-36 a -44. 46,50 s: de -34 a -44. Son 8 a 10 dB, con 0,6 a 0,8 s de hueco antes de "Ese no se corre.", "Melchor." y "Ese es mío.". En r1 eran 0 a 3 dB.
- En un celular con ruido alrededor va a ser sutil: la música vive cerca de -35.

## "Te averiguo."
- Toma elegida (04-paola-d, pa4.wav): hay ~50 ms de vocal tipo "e" (F1 ~360, F2 ~2290 Hz) y se pasa enseguida a la "a" (F1 ~700, F2 ~1600). No hay oclusión ni explosión de T: antes de la vocal queda apenas un soplo a -57 dB. Las otras tres tomas arrancan igual, directo en vocal.
- Se va a oír "(e)averiguo". La burbuja alcanza: dice "Te averiguo." desde el arranque, y "Averiguo." solo también contesta la pregunta y repite el latiguillo.

## Mezcla
- -14,0 LUFS, pico real -3,0 dBTP, LRA 3,7, sin clipping. MP4 y mezcla alineados (0 muestras).
- Clics: ninguno. Los saltos bruscos que aparecen son las teclas de "escribiendo…" (11,35, 11,57, 11,79) y consonantes (18,32, 29,96, 34,63, 45,42).

## Sincronía
- Todas las burbujas entran a un cuadro (67 ms) de su voz o menos. Bocas abiertas con voz y cerradas en las pausas.
- Remates: "Ese es…" pasa a "mío." en 48,1 con la voz; "A Rivera llega…" no da el número y el 7 aparece en 14,08 con "siete" (~14,1); "¡Llega!" 30,09; "REYES" 50,23. Ninguna burbuja adelanta un remate. "Reyes es el 6." y "Ese no se corre." entran enteras, como corresponde a frases cortas.
- Cierre 3,09 s: dentro del tope.

## Guion y datos
- Fechas verificadas: 30/12/2026 miércoles, 31 jueves, 4/1/2027 lunes, 5 martes, 6 miércoles, 7 jueves, 11 lunes. Almanaque de enero 2027 correcto.
- 12 × $ 1.890 = $ 22.680. Lista de 19 nombres: 18 con tilde y Artigas en rojo.
- Coherencia: Rivera 5 → 7 en cuaderno, ficha (martes 5) y tablet; Salto lunes 4 en caja y tablet; Canelones jueves 31; Artigas jueves 7 y "Retirás el martes 5" → "Martes 5, 18:00."; "retira 2" y dos monopatines. Las dudas "¿?" del cuaderno son de Paola y no contradicen la ficha.
- "Hasta hoy, 20:00" ya no choca con "Oriente, 18:00.".
- Ortografía, voseo y tildes bien; sin rayas largas, emojis ni marcas.
- descripcion.txt: palabra en la primera línea, producto bien explicado sin prometer de más, videollamada, 6 hashtags. Portada bien ("Miércoles 30." / "¿Llega para Reyes?" / "TIENDAS ONLINE").
- Publicar antes del miércoles 30/12.

## Contra r1 · sonido
1. Clics al final de las voces: **resuelto**. 2. "Venimos a retirar." cortada: **resuelto** (toma a, cola limpia). 3. Cortes que no se oían: **resuelto**. 4. "Ese es mío.": **resuelto**. 5. "¡Averigüé!…": **resuelto**. 6. "Te averiguo.": toma nueva, la T sigue sin estar; **se acepta con burbuja**. 7. "a qué departamento": **resuelto** (toma 18-a). 8. Camello: **resuelto** (plano de 1,06 s, mira fijo antes de negar). 9. Pops de "¡Llega!" y "Ya lo leyeron.": **resuelto**. 10. 15 fps: **pendiente**.

## Contra r1 · guion
1. Fecha y los dos "18:00": **resuelto**. 2. La plata: **resuelto** ("que no vendiste"). 3. Flecha del almanaque: **resuelto** (0,5 s sostenida y el 11 entero en el plano siguiente). 4. Cuaderno contra ficha: **resuelto**. 5. El 7 en verde: **resuelto** (rojo). 6. "Listo para retirar": **resuelto** ("Pagado / Retirás el martes 5"). 7. 53 s: **igual, se acepta**. 8. Vence el 30/12: **sigue valiendo**.
