# gym-que-me-toca · revisión de sonido y ritmo · ronda 1 (13-12)

Revisor independiente. Medido sobre `assets/audio/mezcla.wav` y los stems `stem-voz.wav` / `stem-resto.wav` (los de las 11:00,
misma tanda que la mezcla), con ffmpeg (ebur128, astats, silencedetect), numpy y Speech-to-Text. No se abrió Chrome, no se
tocó ningún archivo del reel. **Nadie escuchó el audio, yo tampoco:** todo lo de pronunciación sale del STT y de envolventes.

Veredicto: los niveles cumplen todos. No hay defecto de gravedad alta. Hay 7 de gravedad media (4 de SFX, 2 de voz, 1 de
ritmo) que conviene corregir antes del render final.

## Defectos

1. **[media] 3,50-4,78 · el cartón de las fichas suena 0,56 s tarde.** `sfx/k-book_flip_1.wav` dura 0,77 s y su chasquido
   está en 0,56 s (antes solo roce a -45/-52 dB). Las fichas pasan en 3,50 / 3,74 / 3,98 / 4,22 y los chasquidos caen en
   4,06 / 4,30 / 4,54 / 4,78: los dos primeros planos de ficha quedan mudos (3,64-4,04 a -45/-51 dB, el piso de la cama) y
   los dos últimos chasquidos caen ya en P2b (corte en 4,48), encima de los pops de las burbujas y el tic del contador.
   Corrección: en `carton()` agregar `desde: 0.5` (o disparar en `t - 0.54`).
2. **[media] 11,28 · la ficha que se da vuelta suena 0,54 s tarde.** `k-page-turn.wav` es el mismo archivo (misma envolvente,
   chasquido en 0,56): suena en 11,84-11,86, en medio de los tics del dedo, y el giro (11,30) queda mudo (11,30-11,62 a
   -49/-55 dB). Corrección: `desde: 0.5`.
3. **[media] 21,06 · el stinger no se oye: lo tapa el narrador.** El stinger entra en 21,06 a -32/-36 dB y la voz del
   narrador arranca en 21,10 a -11 dB (40 ms después). El "[stinger]" del guion va ANTES del narrador. Corrección: stinger en
   ~20,80 (con la música cortando seca ahí) o narrador 0,25 s más tarde; ojo que el narrador ya termina en 22,80 (P2 = 22,78).
4. **[media] 7,93 · "saca la ficha de un tirón" no tiene sonido audible.** `papel.wav` (dur 0,4) no asoma de la cama: resto
   plano en -44/-45 dB de 7,80 a 8,20; recién aparece el pop de P3f en 8,24 (-32). El archivo tiene su energía en 0,28-0,48 y
   es flojo. Corrección: `desde: 0.26`, o un roce más seco (el chasquido de `k-book_flip_1` desde 0,5), al techo.
5. **[media] 30,50 · n12 "¿Ya? ¿Cuántas van?": el "¿Ya?" es dudoso. Regrabar.** Hay sonido en 30,57-31,02 (0,45 s) y pausa
   de 0,12 s, pero el STT sin pistas oye solo "Cuántas van" (0,86), en el archivo final y en la toma cruda `12-nacho-f`.
   Con 0,4 s de silencio adelante: "ya cuentas van" (0,66). Recortado solo el tramo 0-0,62: "ya" con 0,55 (0,39 más lento),
   alternativas "yo", "chao", "cha". "Cuántas" sale "cuentas" en 2 de 4 pruebas. Es el callback del remate: no puede
   quedar a medias. Corrección: regrabar; mejor en dos tomas ("¿Ya?" sola, bien abierta, y "¿Cuántas van?") y pegarlas con
   0,2-0,25 s; sin atempo 1,15.
6. **[media] 44,98 · m18 (el CTA) va a 7,9 sílabas/s.** 21 sílabas en 2,67 s de habla (2,76 con una pausa de 0,09), con
   atempo 1,12: es la línea más rápida del reel y es la que tiene que entenderse. El STT oye "comentar rutina…" (0,89) /
   "Comenta rutina" (0,90); recortado el inicio y más lento: "comenzar rutina" (0,79). RUTINA se oye; el acento de
   "Comentá" no se puede verificar por STT. Corrección: `A18=1.0` (3,09 s, 6,8 síl/s); los 0,33 s salen del hueco
   44,12-45,00 (defecto 11). Si al escucharla suena "comenta", regrabar marcando "comen-TÁ".
7. **[media] 20,06-21,04 · el remate del remate dura 0,98 s.** La sentadilla a la par (P4s) es el chiste visual que cierra
   la parte 1 y tiene menos de un segundo; el "2…" entra a los 0,72 s y vive 0,26 s. Corrección: llevarlo a 1,4-1,5 s
   (dos sentadillas completas), sacando de Q4g (2,96 s) o de P3x (1,72 s).
8. **[baja-media] 35,22 · la vibración del celular de Nacho casi no asoma.** -38/-39 dB de 35,18 a 35,42 contra una cama
   de -41/-45; lo que se oye es la notificación (35,46-35,58, -32/-34). En parlante de celular un zumbido grave a ese nivel
   desaparece. Corrección: subirla al techo (`full: true`) y/o `hp: 150`.
9. **[baja] 5,36-5,60 · el desplome de Nacho se pierde entre tres golpes.** Tic del contador 5,36 (-34), pop del rótulo 5,48
   (-30), golpe 5,60 (-30, con pasabajos 1800): tres transitorios en 0,25 s y el "golpe sordo" no es más fuerte que el pop.
   Corrección: rótulo y su pop a ~5,75, o bajar ese pop 4 dB; subir el corte del golpe a ~2500 Hz.
10. **[baja] 32,52-38,98 · 6,46 s sin voz** (editor, celular, panel, sala). Es del guion y hay un efecto cada ≤ 0,5 s, pero
    el tramo queda en -31/-37 LUFS contra una voz en -10: 38,0 s a -37,1 y 38,5 s a -35,3 son los puntos más flacos (y
    14,0-15,0 s a -35/-36 en los rótulos de la plata). Corrección: cama más pareja en los huecos (≈ -32), sin pasar -31.
11. **[baja] 44,12-45,00 · 0,88 s sin voz** entre "Dale cuatro semanas." y "Comentá…" (pasa el límite de 0,8). Lo cubren
    el toque y el pop del celular (44,45 / 44,65). Corrección: achicarlo a 0,5-0,6 s (sirve para el defecto 6).
12. **[baja] 15,71 · m7 sin pausa entre las dos frases.** "…no aparece. Hacé la de Nacho." va de corrido (ningún silencio
    > 0,08 s; 17 sílabas en 2,52 s = 6,7 síl/s). El STT oye "hace la de Nacho" (no distingue "hacé"). Escuchar; si suena
    "hace", regrabar la segunda frase.
13. **[baja] planos.** P1 0-3,44 (3,44 s) y Q1 22,78-25,81 (3,03 s) pasan los 3 s (los dos con acción: grúa en 1,59, Nacho
    que se levanta). Muy cortos para lo que muestran: Q2 27,59-28,09 (0,50 s, la caja con BANDAS), Q2c 35,24-36,12 (0,88 s
    para leer la rutina B), Q3 36,12-37,42 (1,30 s para tres datos y un contador).
14. **[baja] atempo > 1,15:** m9 ×1,2 · m11 ×1,2 (huecos a 0,15-0,2) · g14 ×1,25 · g16 ×1,2. Por ritmo quedan naturales
    (m9 5,9 · m11 ~6,5 · g14 ~4 · g16 4,5 síl/s), así que no se puede marcar como artificial midiendo; g14 a 1,25 es la más
    expuesta a artefactos. Escuchar esas cuatro.

## Transcripción (STT sin pistas del guion; con 0,4 s de silencio adelante donde se indica)

| línea | guion | oyó | |
|---|---|---|---|
| g1 | Mauro, ¿qué me toca hoy? | Mauro que me toca hoy (0,80) | ok |
| m2 | Ya te digo. Busco tu ficha. | ya te digo Busco tu ficha (0,92) | ok |
| n3 | Mauro, ¿me cambiás la rutina? | con silencio: Mauro me cambias la rutina (0,90); sin: "duro me cambia…" | ok; "Mauro" entra flojo |
| m4 | Acá dice: cambiar en cuatro semanas. | con silencio: acá dice cambiar en 4 semanas (0,93) | ok |
| n5 | ¿Y cuántas van? | Y cuántas van (0,84) | ok |
| m6 | …Treinta y cinco. | 35 (0,73) | ok |
| m7 | …no aparece. Hacé la de Nacho. | …no aparece hace la de Nacho (0,88) | ok; defecto 12 |
| g8 | Esa la sé de memoria. | con silencio: esa la sé de memoria (0,85); sin: "SD memoria" | ok, no regrabar |
| m9 | Graciela, ¿qué te toca hoy? | Graciela que te toca hoy (0,88) | ok |
| g10 | Piernas. Acá la tengo. | piernas acá la tengo (0,92) | ok |
| m11 | Nacho. Semana cuatro. Te toca cambio. | con silencio: Nacho semana 4 te toca cambio (0,81); sin: "de hecho semana 4…" | ok |
| n12 | ¿Ya? ¿Cuántas van? | Cuántas van / ya cuentas van | **regrabar** (5) |
| m13 | Cuatro. | 4 | ok |
| g14 | Nacho, ¿y eso? | Nacho y eso (0,87) | ok |
| n15 | Rutina nueva. | rutina nueva (0,97) | ok |
| g16 | Esa no la sé. | esa no la sé (0,91; alternativa "esa no la hace") | ok |
| m17 | Dale cuatro semanas. | Dale 4 semanas | ok |
| m18 | Comentá RUTINA y te mando… | comentar / Comenta rutina y te mando cómo funciona para tu gimnasio | sin acelerar (6) |
| nar | Un sistema más tarde. | un sistema más tarde (0,97) | ok |

## Lo que está bien (medido)

- Mezcla: **-14,0 LUFS** integrado, pico verdadero **-2,4 dBFS**, pico de muestra -2,5 dBFS (7 muestras en el techo del
  limitador, 0,75), 0 muestras recortadas, LRA 11,2 (8,3 según loudnorm). `PRUEBA=1 bash paso10.sh`: linear, -13,96 LUFS,
  TP -2,46.
- Voz contra música + SFX, tramos de 0,5 s con voz: mediana **+27,8 LU**, mínimo **+13,5 LU** (ventanas pareadas); con el
  máximo del resto en todo el tramo, el peor tramo hablado da +16,0 (12,0 s). El +3,1 de 11,5 s es la cola de n5, no habla.
- Tramos sin voz (24 tramos): máximo **-31,0 LUFS** (4,5 s y 34,5 s); máximo momentáneo del stem resto en todo el reel:
  -31,0 (4,90 s). Cumple, sin margen.
- Sin parlamentos encimados: el más justo es m11 → n12, 0,18 s (30,33 → 30,51). Sin silencio digital (mínimo -52,8 dB).
- Pausas obligatorias: antes de "Treinta y cinco." **1,08 s** (≥ 0,7) · antes de "Esa la sé de memoria." **0,47 s** (≥ 0,4)
  · antes de "Dale cuatro semanas." **0,34 s** (~0,3). La música baja en la pausa de las tildes y hay 7 tics (11,66-12,22).
- Cierre 45,10-47,97 = **2,87 s**; la voz termina en 47,71 (cola de 0,25 s). La música de la parte 1 corta seca en 21,02.
- SFX presentes y en su sitio (8-20 dB sobre la cama): tics del cronómetro y del contador, pops de burbujas y rótulos,
  golpe del desplome (5,60), caja volcada (15,50), pops "1…" / "2…", ding 0:30 (23,20), toque y ✓ del celular de Graciela
  (26,76 / 26,84-26,92), toques del editor (33,6 / 34,0 / 34,4), ding "Enviada" (34,57), notificación (35,5), tics y ding
  de "23 de 23", toque y ✓ de "3 de 5" (44,45 / 44,65), pop de RUTINA (bajo la voz).
- Burbujas y voz coinciden en las hojas de `renders/snap/pasa2`.
