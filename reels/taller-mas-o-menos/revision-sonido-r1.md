# taller-mas-o-menos · revisión de sonido y ritmo · ronda 1 (sobre renders/taller-mas-o-menos-final.mp4, 15 fps, 50,9 s)
Medido con ffmpeg y numpy (onda, espectro, tono fundamental, saltos de muestra). NADIE lo escuchó: lo que depende del oído va marcado (oído). STT no se volvió a correr.

**ALTA: ninguna.**

## MEDIA
1. **5,80-7,25 · "Yo leo quince." suena a tres palabras pegadas, no a una frase.** Cada palabra tiene su propia entonación: "Yo" sube 146→211 Hz, hueco de ~60 ms, "leo" arranca de golpe en 111 Hz (casi una octava abajo) y sube a 195, hueco de ~70 ms, "quince" cae 200→86. No hay clic ni sílaba comida; el defecto es la prosodia de lista (más atempo 1,18). Sugerencia: usar `05-maxi-d` (1,18 s) o `05-maxi-b` (1,03 s) enteras, sin cortes: son continuas y con una sola curva. El "Julio 15" del STT es compatible con "Yo leo" dicho corrido con "y" rioplatense (sho-leo), y la burbuja lo escribe. No hace falta otra toma ni STT. Falta el oído para elegir entre b y d. Se ganan 0,25-0,4 s.
2. **4,07 · 16,49 · 45,86 · "la música se corta seca" no se nota.** La cama está ~27 LU debajo de la voz (mediana voz-resto 27,3). Al cortar, el `aire` ocupa su lugar: el nivel total queda igual (-42 → -41 · -43 → -44 · -43 → -43 dBFS RMS) y solo baja ~6 dB entre 250 y 1000 Hz, donde ya estaba en -50. En un celular el remate no tiene silencio y la música casi no existe. Sugerencia: subir la cama bajo la voz 6-8 dB (sigue muy por encima del mínimo de 6 LU; ojo con el tope de -31 en los huecos) y bajar el `aire` de las tres pausas ~10 dB.

## BAJA
3. **47,361 · clic de una muestra en la cola de "nada."** (m23.wav en 0,961 s: ... -38, -39, +12, -39 ..., milésimas de escala): es la muestra en cero de silenceremove que `deglitch.py` no agarró. Queda a la vista en el final, sin música encima. Iguales pero más chicos: 15,123 (w10 en 0,853) y 50,733 (o24 en 2,903). Sugerencia: interpolar esas tres muestras.
4. **14,275 · "¿No eran doce?" arranca con un escalón** (0 → 0,020 en una muestra, ~-34 dBFS). Sugerencia: fundido de entrada de 5-10 ms en todas las voces.
5. **4,37 y 5,74 · "tic" sin acción.** El tic es el sonido de "levanta la vista"; en el techo vacío y en el corte a los tres (que ya miran arriba) no se mueve nadie. Pico ~-13 dBFS. Sugerencia: sacar los dos; el techo vacío gana con silencio de verdad.
6. **33,2 · vibración y notificación con el celular ya en pantalla** y sin cambio visible (el presupuesto está entero desde 32,98). Sugerencia: que suene en el corte, o que la pantalla entre con el aviso.
7. **41,8 · Walter levanta el celular sin sonido propio** (solo el whoosh del corte, el pop y el ding del rótulo). Sugerencia: un roce corto (k-cloth).
8. **47,83-50,8 · la invitación va a atempo 1,22**, el más alto del reel, ~7 sílabas por segundo, y es la frase que más importa. Sugerencia: 1,12-1,15 (+0,2 s) con lo que se gana en el punto 1. (oído)

## Las tomas editadas
- **"Justos." (21,23 y 40,81):** sin clic en la unión. La "s" injertada (0,36-0,43 del wav, -28 dBFS) queda 3-4 dB debajo de la final, mismo color, y después hay un cierre corto y el golpe de la "t": la forma es la de "jus-tos". Velocidad normal. Dudoso solo el tramo 0,28-0,34, un resto de voz a -23 dBFS antes de la "s" que ya venía en la toma. (oído)
- **"Yo leo quince.":** ver punto 1.
- **"Leés mejor vos." (7,43):** corte limpio. La "s" final dura ~110 ms y cae a cero sin chasquido ni resto de la "Ó". Tempo original. "vos" termina arriba (222 → 178 Hz) porque la frase seguía: puede quedar levemente en el aire. La "s" de "Leés" es débil (aspirada), como en la toma original.
- **"Jefe, ¿y mi aumento?" (42,99):** sin clic; pausa de ~0,1 s tras "Jefe,". Están las sílabas y-mi-au-men-to, con el cierre y el golpe de la "t"; sube a 268 Hz. Atempo 1,06, natural. El "me aumento" del STT no se ve como sílaba comida; la burbuja lo aclara.

## Lo que está bien
-14,0 LUFS, pico real -2,9 dBTP, sin clipping. Voz-resto mínimo 16,2 LU. Sin voz, máximo -31,4. Voces parejas (-11,2 a -14,4). Audio del MP4 alineado con la mezcla (0 ms); burbujas y bocas miradas a 2 cuadros por segundo y "Yo leo quince." a 15: coinciden. Cartel en sincronía ("más" 23,45). Ningún plano pasa 3 s sin cambio (Q5 dura 5 s con el mismo encuadre, pero con gestos y tres voces). Pausas de 0,5 / 0,42 / 0,44 / 0,56 s. Cierre 3,03 s. Parte 2 + cierre 52 %.
"oyó:" contra guion: las tomas elegidas coinciden salvo 06-b ("Lee mejor voz"), 22-d ("me aumento") y las cifras ("18 koma 300"): errores de transcripción esperables.
No comprobado: timbre, acento y gracia de las voces (hace falta oído); sincronía fina de boca a 30 fps (el render de revisión va a 15).
