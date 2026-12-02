# taller-garantia · revisión de sonido y ritmo · ronda 2 (revisor independiente)

Material: `renders/taller-garantia-final.mp4` (48,64 s, 1080x1920 30 fps, AAC 48 kHz estéreo), `assets/audio/mezcla.wav`,
`stem-voz.wav` / `stem-resto.wav` (21:54, los de la mezcla que está en el mp4; no regeneré nada), `assets/voice/*.wav`,
`partes/rec/*` (tomas crudas), `gen.mjs` (lista de SFX y tiempos). Medido con ffmpeg (ebur128, astats, silencedetect),
envolvente / f0 / cruces por cero en Python puro, STT con `herramientas/tiempos.mjs` (archivos sueltos, tomas crudas y
tramos de la mezcla final), y hojas de cuadros del mp4 cada 0,5 s para ver qué pasa en pantalla.
**No se escuchó con oído humano: todo es por niveles, envolvente, tono y STT.**

## Veredicto
**Se puede entregar en sonido, con correcciones MEDIAS recomendadas.** Ningún defecto ALTO: loudness, picos, relación voz /
resto y techo de SFX cumplen. Lo flojo: la voz de Óscar en el segundo remate ("La que dice ahí, Walter.") y el arranque de
"¿Y este…?" se degradan con el atempo (el STT ya no los oye, en crudo sí), el tramo mudo de la solución (32,8-38,4) con los
efectos clave tapados por la cama, "¡Dos años! Anotalo, eh." 4 LU más bajo que el resto de las líneas, turnos de diálogo
pegados a 0,06-0,10 s, y 48,6 s de duración (techo ~45 s).

## Lo que pasa
- **Integrado -14,0 LUFS**, **true peak -2,6 dBTP** (muestra -2,9 dBFS), LRA 5,8 LU, flat factor 0, 1 muestra en el pico:
  sin clipping. mezcla.wav -14,1 LUFS / -2,8 dBFS: el mp4 es esa mezcla (loudnorm lineal +0,1 dB).
- **Voz contra música + SFX** (tramos de 0,5 s, ventanas pareadas, con la ganancia final; el compresor del bus es de banda
  ancha y afecta igual a los dos, así que la diferencia se conserva): mediana **+23,6 LU**, mínimo **+9,1 LU** en 38,0-38,5
  (arranque de "¿Y este…?" en Q5 sobre el golpe de capó) y +11,0 en 33,0 (cola de "¡Cómo pasa el tiempo!" sobre la
  neumática). Con habla plena, nunca menos de +18,7. Ningún tramo con voz debajo de 6 LU.
- **Techo por efecto:** tramos sin voz, máximo **-31,0 LUFS** (37,5 s); 33,5-38,0 entre -31,0 y -33,0; montaje 13,5-14,5
  entre -32 y -33,5; 21,0 (cartel) -33,2; 40,5-41,0 -31,7/-32,4. Ninguno pasa -31.
- Todos los SFX son archivos de `assets/sfx` y `bgm/`; nada sintetizado. Cobertura en pantalla, completa: luz de batería
  (tic + glitch), llaves, whooshes en los cortes, auto en la vereda, lata + papel + chapa, papel al pasar boletas, glitch en el
  rótulo rojo, montaje (clic, ropa, pop, chapa, neumática, pop/glitch en los rótulos de plata), capó, puerta, birome, boleta
  que cae, tapa (clac), whoosh + stinger + 4 pops del cartel, whoosh del iris, teclas del buscador, ding del resultado,
  toque en el historial, neumática + flash, tics de los renglones, glitch del tachado, ding de cobrado, tics y ding del
  contador, vibración + notificación + ding del comprobante, ding de "Anotado", clic de la lata, pops de la tarjeta y de
  cada burbuja.
- **Pausa antes del remate:** "¿…garantía?" termina en 16,72 y "La que vos digas, Walter." arranca en 17,25: **0,53 s**, con
  la música fundiéndose afuera en ~16,9 y solo la calle (-36 LUFS) en el hueco. Bien. o9 sin acelerar (1,25 s), plano.
- Segundo remate (Q5): 1,41 s entre "¿…garantía?" (40,02) y "La que dice ahí, Walter." (41,43), cubierto por vibración,
  comprobante y ding. Funciona como pausa con acción.
- **"oyó:" de cada voz final** (archivo suelto): igual al guion en w1, o2, m3, o4 ("alternador w", es la W), w5, o7, o9,
  w10, narrador, m12, o13, w14, w16, o17, o18. Dudosas abajo: o6, w8, o15.
- **w1 "Óscar, esto me lo cambiaste vos."**: resuelta. El STT oye "Óscar Esto me lo cambiaste vos hace 2 meses" (antes "Óscar
  y tú"); la coma quedó en 0,20 s (0,56-0,76). No regenerar.
- **o6 "O Washington. O Wilson."**: las dos "O" están. Antes de cada nombre hay ~80-100 ms de vocal a f0 ~111 Hz, un valle
  corto (-8 dB, 0,10-0,12 y 1,10-1,12) y la subida a la sílaba tónica "WA"/"WIL" (225 / 281 Hz). Es "o-wa…", con la /o/
  pegada al glide /w/; por eso el STT la come (ninguna de las 3 tomas la escribe). Con la burbuja alcanza. No regenerar.
- **o7 "Cambiáselo"**: tónica en "-biá-" (pico de f0 232 Hz y de nivel -9 dB en 0,16-0,28): voseo correcto aunque el STT
  escriba "cámbiaselo". **w10 "Anotalo"**: la sílaba "-ta-" (1,20-1,34) es la de f0 más alta (280-360 Hz) y más fuerte:
  a-no-TÁ-lo, voseo correcto aunque el STT escriba "anótalo".
- Atempo: o2, m3, m12, w14 y o18 a ×1,20; w1 ×1,15; w8, w10 ×1,14. Los de ×1,20 se siguen entendiendo (STT limpio), pero
  ver defectos 1 y 2: dos de los ×1,04-1,14 sí perdieron palabras.

## Defectos

### Gravedad alta
Ninguno.

### Gravedad media
1. **41,43-42,68 s · o15 "La que dice ahí, Walter." (el remate del callback): el STT oye "la que dice igual te / igual
   ter"**, tres veces sobre el archivo y una sobre la mezcla final. La toma cruda 15-oscar-c a ×1,0 se oye bien ("la que dice
   ahí Walter"); a ×1,04 se pierde. En la señal no hay coma: "ahí" (0,54-0,74, f0 250 → 118 Hz) pasa sin corte a "Wal"
   (0,76-0,92) y "-ter" queda débil (1,02-1,16): suena "ai-gual-ter". Es la línea que espeja a "La que vos digas, Walter."
   y tiene que pegar igual. **Arreglo:** procesar.sh con o15 a atempo 1.0 y un silencio de 0,10-0,12 s en la coma (cortar en
   ~0,72-0,74 de la toma cruda, donde el f0 de "ahí" baja a ~120 Hz), como se hizo en w1. Cuesta ~0,15 s. Si sigue sin
   oírse "Walter", probar 15-oscar-a ("ahí wolter") o regenerar con "ahí… Walter" marcado.
2. **15,05-16,71 y 38,35-40,01 s · w8 "¿Y este cuánto tiene de garantía?" (el pie de los dos remates): a ×1,14 el STT oye
   "Cuánto tiene garantía"** (3 de 3 pasadas; sobre la mezcla, "Cuánto tiene de garantía"). La toma cruda 08-walter-b a ×1,0
   la oye entera ("y este cuánto tiene de garantía"): el atempo achica el cierre de "este" (s aspirada) de 60 a 40 ms y el
   "¿Y e-" queda como un quejido agudo (f0 sube a ~390 Hz en 0,10-0,20, ya en crudo). **Arreglo:** w8 a ×1,0-1,05 (+0,15-0,2 s
   en cada uso) y escucharla: si el "¿Y e-" a 390 Hz suena a chillido, regenerar 08 con tono más llano.
3. **32,83-38,35 s · 5,5 s sin voz en el corazón de la solución (Q3 orden nueva + Q4 panel), con los efectos clave tapados.**
   Todo el tramo queda plano en -31/-36 LUFS momentáneos (20 LU debajo del diálogo, -10/-12): en el celular parece que bajó el
   volumen justo cuando se ve el producto. Peor: el **ding de "cobrado ✓" (34,81)** no se distingue de la cama ni en banda
   completa (-34 en 34,8) ni filtrando arriba de 3 kHz (-47, igual que el fondo); los **tics de los renglones** (techo -49 ≈
   -47 LUFS final) quedan ~15 dB debajo de la cama. Solo el contador del panel asoma (36,6-37,2, -38/-40 arriba de 3 kHz).
   **Arreglo:** subir ding de cobrado a techo -33/-34 y el de $ 0 a -35 (hoy -42/-45), tics de renglones a -42, glitch del
   tachado a -40; y bajar la cama 2-3 dB más en esos 2 s para que los efectos queden adelante sin pasar -31. Alternativa de
   ritmo: un "Listo." o "Anotado." de Maxi al sacar la foto (33,0) para que no haya 5,5 s mudos.
4. **18,91-20,55 s · w10 "¡Dos años! Anotalo, eh." 4 LU más bajo que el resto de las líneas** (integrado de la línea en la
   mezcla -11,2 LUFS contra -7,5 de promedio; el archivo crudo está en -23,6 LUFS, el más bajo de todos). Es la línea
   festejando ("¡Dos años!") y suena como lejana; en el otro extremo, m3 "¿Al blanco? Jefe…" (5,0-7,2) va en -3,9/-4,7, 3 LU
   arriba del promedio. Todas las voces entran a -1 dB sin normalizar (spread de 11,7 LU en los archivos). **Arreglo:** en
   gen.mjs, ganancia por línea para dejar cada voz en ±1,5 LU del promedio: w10 +3,5 dB, m3 -3 dB, w5 +1,5 dB (la mezcla
   igual queda en -14 por la ganancia final). Volver a correr medir.py y medir-sfx.py.
5. **Turnos de diálogo pegados.** Entre personajes distintos: 2,90-2,99 (Walter → Óscar, 0,09 s), 4,98-5,08 (Óscar → Maxi,
   0,10 s), 9,03-9,14 (Óscar → Walter, 0,11 s) y sobre todo **26,41-26,47 (Walter "…Hace dos meses." → Maxi "Blancos hay
   nueve.", 0,06 s)**. Con 0,06-0,10 s un personaje le habla encima a la respiración del otro y el chiste no respira (el
   natural es 0,2-0,35 s). "¿Dos años, no?" → "Seis meses." (43,78-43,90, 0,11 s) sí funciona como respuesta seca: dejarla.
   **Arreglo:** +0,15-0,2 s en esos cuatro turnos (T.o2, T.m3, T.w5, T.m12 en gen.mjs). Para no alargar, pagar con el defecto 6.
6. **Duración 48,64 s** (techo de CLAUDE.md con diálogos: ~45 s) y parte 1 de 21,4 s. El ritmo de imagen está bien (ningún
   plano de más de ~2,5 s sin cambio salvo Q1i, 24,84-28,85, que cambia todo el tiempo), pero el reel es largo. Recortes que
   no tocan el chiste: "¡Ese soy yo!" a burbuja muda (0,81 s, lo propone el constructor), Q1 (23,49-24,84) 0,3 s más corto, y
   Q4 de 2,3 a 1,9 s (el panel queda quieto 37,1-38,3).

### Gravedad baja
7. **45,60-48,64 s · cierre de 3,04 s** (vara: 2,5-3 s). La tarjeta entra en 45,96 y o18 termina en 48,44. Si se recorta,
   empezar el corte a C 0,05-0,1 s más tarde o terminar el fundido de la música en 48,55.
8. **25,0-26,4 s · "Hace dos meses." de Walter suena en Q1 sin burbuja**: la burbuja de Q1 solo dice "Óscar, esto me lo
   cambiaste vos." y a los 24,84 entra el buscador. Sin sonido no se pierde nada importante (es el callback), pero el
   subtítulo y la voz no coinciden en ese tramo. Opcional: chip chico "Hace dos meses." arriba del buscador.
9. **o18 (CTA) a ×1,20 con tono "Rápido"**: el STT oye "HISTORIAL" bien, pero es la palabra que el que mira tiene que
   escribir; escuchar si "historial" queda marcado. Si suena atropellado, ×1,10 (+0,25 s, y entonces sí recortar el cierre
   por otro lado).
10. **o6**: las "O" son vocales cortas pegadas al nombre (ver arriba). No hace falta regenerar; si al escucharla se pierden,
    una pausa de 0,05 s entre "o" y "Wa-" (en ~0,09 y ~1,09 del archivo) las despega.
11. **13,15-15,05 s · montaje sin voz en -32/-33,5 LUFS**, mismo efecto que el defecto 3 en chico (1,9 s): la neumática
    (techo -42) podría ir a -36 para que el cambio de alternador se oiga.

## Medidas de apoyo
- Por tramo (voz / resto / final, LUFS momentáneo máx.): 0-13 s voz -3,1…-9,2, resto -27…-31,6; 15-20,5 voz -5,5…-10,7,
  resto -31…-36,6 (la pausa del remate: resto -36); 21,5-32,5 voz -4,5…-9,9, resto -28,4…-35; 38,5-48,5 voz -5…-10,4, resto
  -28,2…-32,3.
- Integrado por voz suelta: m3 -11,9 · m12 -14,0 · o7 -14,2 · o15 -14,3 · w16 -14,4 · narrador -15,0 · o4 -15,1 · w8 -16,1
  · o9 -16,2 · o18 -17,2 · w14 -18,1 · o6/o17 -18,4 · o2 -18,7 · w1 -19,1 · o13 -19,2 · w5 -20,6 · **w10 -23,6**.
- STT de tomas crudas: 08-walter-b "y este cuánto tiene de garantía" (a/c sin "y este"); 15-oscar-a "…ahí wolter", b "…ahí o
  entera", c "…ahí Walter".
- Trabajo (scripts y hojas) en el scratchpad de la sesión del revisor; no se tocó nada del proyecto salvo este archivo.
