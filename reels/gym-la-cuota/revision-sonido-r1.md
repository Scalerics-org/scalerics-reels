# gym-la-cuota · revisión de sonido y ritmo · ronda 1 (sobre renders/gym-la-cuota-final.mp4, 15 fps, 51,47 s)
Medido con ffmpeg y numpy (onda, espectro, tono fundamental, nivel cada 20-40 ms) y mirado en cuadros (5 a 10 por segundo en P1, P2, P3d, P4m, cartel, Q1, Q2, Q4, Q5g y cierre). NADIE lo escuchó: lo que depende del oído va marcado (oído). STT no se volvió a correr.

## ALTA
1. **51,14-51,25 · la última palabra sale cortada: "para tu gimnas…".** La toma 17-a ya vino cortada de Gemini: el archivo crudo (partes/tomas/17-mauro-a.wav) termina en plena "s" (los últimos 100 ms son solo ruido por encima de 3 kHz, a -29/-35 dB) y falta "-io". En 17-b, después de la misma "s" (3,56-3,66 s de la toma) hay ~0,18 s de vocal que en 17-a no existen. El STT completó la palabra solo. Es la última palabra del reel y la llamada a la acción.
   Arreglo, junto con el punto 2: regenerar la 17 con la frase corta "Comentá SENTADILLA y te mando cómo funciona." ("para tu gimnasio" ya está en el cartel) y revisar que el crudo termine en silencio. Sin regenerar: 17-b está completa, pero dura 3,87 s y alarga el cierre.

## MEDIA
2. **48,09-51,47 · cierre de 3,38 s (tope 3).** Con esta frase no baja a 3 s sin apurarla más (ya va a 1,14): recortar la pausa de "SENTADILLA | y te" (~0,15 s) ahorra 0,1. Con la frase corta del punto 1 la voz queda en ~2,5 s y el cierre en ~2,8, con 0,3 de cola y el tempo en 1,05-1,08. No sirve cortar 17-a después de "funciona": el tono viene alto (~180 Hz) y suena a frase sin terminar.
3. **40,03-40,07 · "Descansá" termina de golpe.** El crudo de 12-b también viene cortado: la "a" está a -25 dB cuando se acaba el archivo, y en la voz final la última muestra vale 0,046 en vez de 0 (posible clic). La palabra se entiende. Arreglo: fundido de salida de 30-40 ms, o usar 12-a, que termina en silencio (más larga: 1,77 contra 1,45; recortarle la pausa del medio).
4. **38,98 · el ding del "10 ✓" no se oye.** Es el pago de todo el chiste y cae encima de "Diez." (39,00): por encima de 1,5 kHz queda ~25 dB debajo de la voz. Arreglo: llevar el verde, el tilde y el ding al hueco entre "Diez." y "Descansá." (39,24-39,50; T.ok ≈ 39,26).
5. **20,22-20,50 · falta la pausa antes de "Por las dudas, hacé diez."** El guion pide que cierre el cuaderno y después 0,5 s. El cuaderno golpea en 20,22, termina de cerrarse en ~20,3 y la voz entra en 20,50: quedan ~0,2 s. Arreglo: T.m9 + 0,25.
6. **22,79-23,25 · el "1" de Graciela, remate de la parte 1, dura 0,46 s** y el stinger 0,35 s antes de que lo tape el cartel. Arreglo: +0,25-0,3 s entre T.uno y P1, y dejar que el stinger caiga solo.
   Cuenta: 5 y 6 suman ~0,55 s a la parte 1 y el cierre pierde ~0,6: el total queda casi igual, pero parte 2 + cierre baja a ~49 %. Compensar con 0,3 s de P4i (2,3 s) o de P3.
7. **23,97 · el cartel se adelanta a la voz en "automático".** Las primeras letras salen en 23,97-24,00 y, por las oclusivas del espectro (la "t" de "-torio" en 0,63 s de narrador.wav, la de "auto" en 1,02), "automático" empieza en ~0,88 s: 24,19 en el video, 0,2 s después. "más tarde…" se adelanta menos (~0,1 s: la voz en ~24,85, las letras en 24,68-24,73). Arreglo: AUT = 0,06 + 0,86 y MAS = 0,06 + 1,52; los pops van con ellos. Confirmar (oído).

## BAJA
8. **29,24 · el aviso de Graciela suena tarde:** el mensaje está desde el corte y la nota más fuerte cae en 29,53-29,58 (~0,3 s después). La notificación tiene cabeza muda: adelantarla ~0,25 s.
9. **28,12 · el ding de "Pagada ✓" de Leandro** suena bien ubicado pero queda debajo de "Listo" (28,16). Adelantarlo a 28,03, con el cambio de pantalla en 28,00, o atrasar "Listo" 0,15 s.
10. **32,65 · "Pagada ✓" de Graciela, con toque y ding, entra antes de que termine "debo"** (32,78): le pisa el chiste. Correr T.pago13 a 32,85; Q2g termina en 33,33 y alcanza.
11. **47,49 · la mancuerna golpea sobre la "-to" de "Listo."** (47,48-47,60), 16 dB debajo de la voz: casi no se oye. Correr T.deja a ~47,68.
12. **1,82 · la gota de "la cuota"** se oye en 2,05 y 2,20, mucho después del cartel rojo (1,78). Recortarle la cabeza o adelantarla 0,2 s.
13. **3,98-4,50 · pausa de "¿Diez qué?":** la música sigue a -32/-37 dBFS mientras Mauro abre la boca. En las otras pausas se corta; cortarla también acá haría más claro el "no le sale".
14. **25,85-26,27 · la vibración llega con Leandro ya leyendo** el celular (desde 25,55). Adelantarla al iris (25,45).
15. **51,26-51,47 · 0,2 s de cola** antes de que el reel se repita: llevarla a 0,3 con el punto 1.

## Las tomas dudosas
- **"¿Diez qué?" (02-a): dejarla.** Dos sílabas claras, corte de ~0,08 s y "k" con su golpe en 0,33 s; el tono sube de 229 a 320 Hz: es pregunta. La "z" casi no está (un solo tramo de 30 ms), como en "dié' qué": por eso el STT oye "10 kg". 02-d tiene la "s" más marcada pero cae al final (151 → 90 Hz) y deja de ser pregunta; 02-c también cae; 02-b sube parecido y tampoco tiene la "z". La burbuja lo aclara las dos veces. (oído)
- **"Descansá" (12-b): el acento está al final.** "-sá" es la sílaba más fuerte (-11 dB contra -15) y más aguda (269 Hz contra ~200). La "r" que oye el STT no aparece en el espectro. Problema: el corte (punto 3).
- **"Comentá" (17-a): el acento está en "-tá":** de ~113 a 197 Hz y 6 dB más fuerte. El "Comenta" del STT es error de transcripción. Pedir lo mismo si se regenera.
- **01 sin "la cuota" (Q4): el corte está limpio.** "Nueve" ya terminó, quedan ~0,5 s de silencio y "diez" entra entera, con su arranque sonoro; sin clic. La pausa (0,5) es apenas más larga que entre "ocho" y "nueve" (0,39): suena a conteo.
- **Tempos altos:** "Once. Doce." (1,12), g8 (1,12) y g11 (1,10) conservan sus pausas y consonantes. En g8, "yo estoy" va muy pegado ("yo'stoy"), pero el STT lo oyó bien. La única apurada es la 17 (1,14, ~7 sílabas por segundo): se arregla con la frase corta. (oído)

## Lo que está bien
-14,0 LUFS, pico real -2,9 dBTP, pico de muestra -3,2, sin clipping. Voz-resto: mediana 21,2 LU, mínimo 13,3. Sin voz, máximo -31,1 LUFS (33,5). Voces parejas (-11,0 a -12,5). Audio del mp4 alineado con la mezcla (0 ms). Todas las voces arrancan en cero.
Pausas con la música cortada de verdad: 12,42-13,13 (-42/-49 dBFS), 19,94-20,50 (salvo el cuaderno) y 43,38-43,86 (-41/-49).
Los números y su pop caen con la palabra (±0,1 s) en P1, Q4 y Q5g; las burbujas revisadas entran con su voz; los tres golpes del montaje caen con 15, 19 y 24. El toque de "Pagar" (27,79) coincide.
Ritmo: ningún tramo de más de 3 s sin cambio. P1 (5,72 s) y Q4 (4,82 s) son plano fijo, pero el número o una burbuja cambian cada ~1 s; Q3 (2,36 s) es el tramo más quieto y entra en el límite.
"oyó:" contra guion: coincide en las tomas elegidas, salvo "10 kg", "descansar" y "Comenta" (arriba), "gimnasio", que el STT dio por completa y no lo está, y "por las dudas hace 10" (09-b, tilde).
No comprobado: timbre, acento y gracia (hace falta oído); boca a 30 fps (el render va a 15).
