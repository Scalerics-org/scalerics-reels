# taller-la-traje-yo · revisión de sonido y ritmo · ronda 1 (sobre renders/taller-la-traje-yo-final.mp4, 15 fps, 51,53 s)
Medido con ffmpeg y numpy (onda, bandas, tono fundamental, nivel cada 20-50 ms) y mirado en cuadros (5 por segundo todo el reel; los 15 por segundo en P2, la palmada, los clics y las dos llaves). NADIE lo escuchó: lo que depende del oído va marcado (oído). STT no se volvió a correr.

## ALTA
Ninguna.

## MEDIA
1. **16,03 · 34,37 · 47,05 · "Del anterior." no cierra hacia abajo, y es el remate tres veces.** NOTAS dice que 08-c es "la que más cae": la medición dice lo contrario. En 08-c el tono sube de 124 a 160 Hz en "-rior", baja apenas a ~136 y el final queda irregular y fuerte (-15/-17 dB, corte en 40 ms), así que puede sonar en suspenso. 08-d cae de verdad (170 → 138 → 92 → 79 Hz) y 08-a también (180 → 143 → 101 → 81); f0.py marcaba "x" justo en ese tramo.
   Arreglo: w8 = 08-d (0,92 s, casi lo mismo que ahora: 0,93; el crudo termina en silencio; el STT ya la oyó bien). Segunda opción, 08-a (1,02). (oído)
2. **11,28 y 45,00 · "¿Esto de qué auto es?" (06-e, a 1,14): "qué" casi no tiene "e".** Después de la "k" hay ~20 ms de vocal y ya entra la "a": suena a "de qu'auto"; el STT oyó "autor". Además el "to" de "Esto" dura ~0,3 s y cae a ~80 Hz antes de saltar a ~330.
   Arreglo: usar 06-f: "qué" tiene ~0,1 s de vocal clara y el STT oyó la frase exacta. El crudo termina en silencio. Recortarle los huecos (0,17-0,32 a 0,05; 0,58-0,70 a 0,03) y atempo 1,10: ~1,6 s, 0,2 más que ahora en cada una de las dos veces. Su final es plano (~96 Hz), no cae tanto como 06-e. (oído)
3. **48,36-51,53 · cierre de 3,17 s (tope 3) y es la frase más apurada:** o17 a 1,16 va a ~7 sílabas por segundo. No sirve cortar la toma en "funciona": ahí el tono está alto (~190 Hz) y queda sin terminar.
   Arreglo: regenerar la 17 corta, "Comentá PIEZA y te mando cómo funciona." ("para tu taller" ya está en la tarjeta), a 1,05-1,08: cierre de ~2,8 s con 0,3 de cola (hoy quedan ~0,15). Una medición por toma; van 98 s de STT de 300. Sin regenerar: llevar a 0,04 las pausas de 0,38-0,51 y 0,96-1,03 de o17.wav (~0,12 s) deja el cierre en ~3,05.
4. **16,94-17,12 · el remate de la parte 1 no respira.** La voz de "Del anterior." termina en ~16,92, el corte está en 17,06 y "Pido otra" entra en 17,12: 0,2 s. La pausa de antes (0,68, sin música) está bien; falta la de después (en Q6w hay 0,4).
   Arreglo: T.p4 = fin(w8) + 0,37 (+0,25 s) con el aire solo. Los otros cambios casi no mueven el total.
5. **47,47 · la segunda llave, el remate del remate, no se oye.** Sube entre 47,5 y 47,67, en plena "anterior": por encima de 2 kHz las llaves están ~30 dB debajo de la voz. **45,68 · el llavero del sedán,** igual: ~25 dB debajo de "auto es".
   Arreglo: que la llave verde llegue arriba en T.w8c + LEN.w8 + 0,02 (≈ 47,98), con un sacudón y su tintineo solo en la pausa (techo -34, atacar el archivo desde 0,04), y T.c + 0,15. En Q6k, un segundo tintineo al terminar la voz (~46,40) y 0,15 s más de plano.
6. **7,97 · la chapa suena antes de que el disco llegue al piso.** Los pedazos siguen en el aire, a la altura de la cajonera, y recién salen del cuadro en ~8,20.
   Arreglo: T.cae + 0,55 (8,22). El corte a P2i (8,37) puede quedar igual.

## BAJA
7. **19,84 · el golpe del rótulo "$ 38.400" llega tarde:** glitch-1 tiene la cabeza muda y su máximo cae en 20,16-20,20, debajo de "Dejalo". Usar `desde: 0.18`, así cae con el rótulo, en el final de la pausa.
8. **28,08 · "¿Le sirve?" pisa el obturador:** el segundo golpe de bsb-foto cae en 28,13-28,20, con la voz ya empezada. T.w13 + 0,1.
9. **32,51 · la notificación** tiene el primer ataque en ~32,56 y la nota fuerte en 32,71; la pantalla está desde 32,51. Adelantarla 0,08 s.
10. **23,09 · cartel: "de la caja" se adelanta ~0,1 s.** En narrador.wav la sílaba de 0,56 parece ser el "-to" de "foto"; "de" empieza en ~0,68. DLC = 0,06 + 0,66. (oído)
11. **43,79 y 44,05 · los clics de la llave se oyen bien** (30 dB sobre la cama en agudos), pero el dedo casi no se mueve en pantalla: marcar más el gesto.
12. **35,62 · la segunda palmada** cae debajo de "Cerrada" (35,50) y se pierde. La primera (35,38) entra limpia. Se puede dejar.
13. **14,45-15,35 · "Sedán rojo 2009"** entra con un pop igual al de las burbujas; es el dato que explica el chiste. Un sonido propio, más grave, lo separaría.

## Las tomas
- **Crudos de las 17 elegidas: ninguno viene cortado a mitad de palabra.** Todos bajan antes del final. El que menos margen tiene es 04-walter-a (-42 dB en los últimos 20 ms), pero "devuelve" ya terminó de caer. Los que terminan con la voz todavía fuerte no están elegidos: 10-oscar-a, 07-walter-b y 11-walter-b.
- **"Avisale antes de que venga." (14-f): el corte está bien puesto.** La "a" termina en 1,34 de la toma, la "M" de "Maxi" empieza ahí y el fundido (1,325-1,375) deja ~30 ms a -27/-36 dB: no llega a oírse una sílaba. El tono ya venía bajo (108 → 89 Hz), o sea que cierra. La "-ga" queda corta (~0,08 s). No cambiar por 14-e: es más larga y el STT oye "venda". (oído)
- **"Comentá" (17-b): el acento está en "-tá":** 254-258 Hz contra 106-165 en las otras dos sílabas. El "Comenta" del STT es error de transcripción. "PIEZA" y "taller" están completas. Pedir lo mismo si se regenera.
- **Cortes de 01 y 04 para la parte 2: limpios.** w1c termina en -50 dB después de un "yo" que ya cae (127 → 100 Hz); w4c arranca con la "s" entera desde -50 dB. Sin clic ni resto de la otra frase.
- **Tempos:** 1,04 a 1,09 (w1, w4, m5, w11) sin problema. o6 a 1,14 no suena apurada por el tempo, el problema es la toma (punto 2). La única apurada es o17 (punto 3).
- "oyó:" contra guion, en las elegidas: coincide salvo "autor" (06-e, punto 2), "massi" (14-f, se corta) y "Comenta" (17-b).

## Lo que está bien
-14,0 LUFS, pico real -3,0 dBTP, pico de muestra -3,2, sin clipping. Voz-resto: mediana 22,0 LU, mínimo 7,3. Sin voz, máximo -31,1. Voces parejas (-11,1 a -12,5). Audio del mp4 alineado con la mezcla (0 ms).
Sin clics: los saltos que aparecen en la onda son consonantes que ya están en los crudos.
Pausas con la música cortada de verdad: 15,35-16,03 y 46,45-47,05 (de -35/-40 a -47/-60 dBFS). La de Q3 (0,46 s, con música baja) y la de "Dejalo arriba" (0,42) alcanzan.
Los dos golpes de maza, los dos choques del disco, el toque de "Los consigo yo", el "clac" de Q4i y la primera palmada caen con su imagen. Las burbujas entran con su voz (±0,1 s), también las partidas ("Cerrada…", "Llega…", "A mí…", "Acá dice.").
Ritmo: ningún tramo de más de 3 s sin cambio. P1 dura 2,69 s con cambio de burbuja; el más largo, el presupuesto (25,29-27,64), cambia con el toque. Tramos sin voz: 24,57-28,08 y 41,23-44,27, los dos con efectos.
No comprobado: timbre, acento y gracia (hace falta oído); boca a 30 fps (el render va a 15).
