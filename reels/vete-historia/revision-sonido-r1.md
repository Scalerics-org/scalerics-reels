# vete-historia · revisión de sonido y ritmo · ronda 1 (revisor independiente)

Medido sobre `renders/vete-historia-final.mp4` (45,27 s video / 45,23 s audio, 48 kHz estéreo) y sobre los stems
`assets/audio/stem-voz.wav` / `stem-resto.wav` (misma corrida que `mezcla.wav`, 04:00). Nada del proyecto se regeneró:
`medir.py` y `medir-sfx.py` solo leen; los recortes y transcripciones están en el scratchpad. Transcripción con
`herramientas/tiempos.mjs` (Google STT es-UY) de cada parlamento recortado del MP4 final, con un guion neutro ("zzz", sin
sesgo de frases) y con el texto del parlamento; además, de cada archivo de `assets/voice/` solo.

## Mediciones

| Qué | Resultado | Vara |
|---|---|---|
| Integrado MP4 final | **-14,0 LUFS**, LRA 6,6 LU | -14 ✓ |
| True peak MP4 final | **-5,4 dBTP** (sample peak -6,0 dBFS, flat factor 0) | ≤ -1,5 ✓ |
| Clipping en la salida | ninguno | ✓ |
| Voz contra música + SFX (medir.py, ventanas pareadas 0,5 s) | mediana **+29,5 LU**, mínimo **+16,8 LU**; criterio viejo (máximos) +15,3 | ≥ 6 ✓ |
| Voz contra resto en ventanas de 100 ms en los arranques (21,6 narrador, 4,1 f3, 26,1 f12, 39,0 f15) | +22 a +40 LU: ningún enmascaramiento | ✓ |
| Tramos sin voz en el MP4 (medir-sfx.py) | máximo **-31,3 LUFS a los 9,0 s** (vibra + whoosh de la playa) y -31,4 a los 21,0 s (ladrido) | ≤ -31 ✓ (al límite) |
| Stems con la ganancia final | voz -13,2 LUFS · resto **-37,6 LUFS** (≈ 24 LU abajo); cartel 21,64-23,99 resto -42,6 | ver 6 |
| Limitador del bus (gen.mjs, +6 dB y alimiter 0,5) | 415 de ~900 ventanas de 50 ms entran al limitador; máximo **5,2 dB** de reducción (43,85 s, 10,05 s, 13,9 s, 40,05 s, 41,8 s): parejo entre líneas, sin un pico aislado como el de dist-armado | ✓ (ver 11) |

## Transcripción (MP4 final, guion neutro · con guion · archivo solo)

| Línea | s | Guion | Oyó |
|---|---|---|---|
| f1 | 0,45 | ¿Es alérgico a algo? | "es alérgico a algo" ✓ |
| v2 | 1,73 | Eso lo sabe Inés. | "y solo Sabines" / "eso lo Sabines" (ligadura sabe-Inés) |
| f3 | 4,10 | ¿Esto dice "alérgico" o "alegre"? | mezcla: "y tú dice alérgico o alegre"; solo: "esto dice…" ✓ |
| b4 | 7,46 | Eso lo sabe Inés. | ✓ |
| i5 | 9,88 | ¡¿Qué?! ¡Hay viento! | ✓ |
| b6 | 11,69 | ¿Toto es alérgico a algo? | "tuto/toto es alérgico a algo" ✓ |
| i7 | 13,69 | ¡Está en la ficha! | ✓ |
| f8 | 15,60 | Hay una mancha de mate. | ✓ |
| f9 | 18,09 | Le hacemos todo de nuevo. | ✓ |
| narrador | 21,69 | Una historia clínica más tarde. | mezcla: "**pura** historia clínica más tarde"; solo: "una…" ✓ |
| f1 (Q1) | 24,29 | ¿Es alérgico a algo? | ✓ |
| v11 | 25,53 | Eso lo sa… | "**eso lo sabes**" (mezcla) / "**eso lo sé**" (solo) |
| f12 | 26,21 | Al pollo. | mezcla "el pollo"; solo "al pollo" ✓ |
| f13 | 27,64 | Y alegre. | ✓ |
| v14 | 32,83 | ¡Ay, ya me llegó! | ✓ |
| f15 | 39,06 | Bruno. Pollo no. | "**Bruno pulso no**" (mezcla) / "**Bruno ozono**" (solo) |
| i16 | 41,41 | Comentá FICHA y te mando… | "Comenta ficha y te mando cómo funciona para tu veterinaria" ✓ (el STT no marca tildes) |

## Defectos (segundo · gravedad · medición · sugerencia)

1. **MEDIA · 39,06-40,46 s "Bruno. Pollo no." (f15, el remate de la parte 2)**: el STT oye "Bruno ozono" (archivo solo) y
   "Bruno pulso no" (mezcla); las tres tomas crudas daban "pollono"/"fusionó". La "P" de "Pollo" es floja. Con burbuja se
   entiende, con sonido el remate puede sonar a otra palabra. Escuchar; si no se oye "pollo", regenerar con tono que separe
   y explote la P ("Bruno… ¡Pollo, no!") o probar 15-fede-a/b.
2. **MEDIA · 39,48 s la burbuja "Pollo no." entra 0,4 s ANTES de que lo diga la voz**: `T.pollo = f15 + 0,42`, pero en el
   stem la voz cae a -52/-69 dB entre 39,5 y 39,8 y "Pollo" arranca a ~39,88 s (f15 + 0,82). En la hoja de 39,5 s ya se lee
   "Pollo no." en silencio: el ojo se adelanta al remate. Poner `T.pollo ≈ f15 + 0,80`.
3. **MEDIA · 25,53-26,23 s "Eso lo sa…" (v11 = v2 cortada a 0,70 s)**: el STT oye "eso lo sé" (solo) y "eso lo sabes"
   (mezcla). Si suena "eso lo sé" cambia el chiste (Vero diría que ella sabe). Escuchar; para que se oiga la interrupción,
   cortar en el medio de la "a" de "sa" (≈0,74-0,76 s, antes de la "b"), con corte seco (fundido ≤ 0,02 s) y que "Al pollo."
   pise 0,1-0,15 s (hoy se solapan 0,02 s). Alternativa: 11-vero-b (0,69 s, "eso no sé": peor) o una toma nueva cortada a mano.
4. **MEDIA · 16,55-16,59 s "…de MATE." (f8, el remate de la parte 1, con la música cortada)**: `f8.wav` viene recortada de
   Gemini (`08-fede-a`): 19 muestras a 0 dBFS en racimos de 2-4 entre 0,95 y 0,99 s del archivo, flat factor 8,1. Es el
   momento más desnudo del reel (sin música, deadpan): si se oye el crujido, se nota. Las tres tomas 08-fede-a/b/c vienen
   recortadas; bajar 3 dB no lo arregla (ya está cortada): escuchar y, si cruje, regenerar.
5. **MEDIA · 21,69-23,96 s narrador del cartel**: `narrador.wav` (10-narrador-c) viene recortada: 71 muestras a 0 dBFS,
   flat factor 6,6, racimos a 0,20-0,22 s ("historia", ≈21,9 s) y 0,69 s (≈22,4 s). En la mezcla el STT oye "**pura**
   historia" en vez de "una" (solo oye "una": no hay enmascaramiento, el resto está 26-35 LU abajo; la pop de 21,78 cae en
   la "U"). 10-narrador-b (2,60 s) y -a (3,15 s) NO están recortadas; la b alargaría el cartel 0,3 s. Escuchar y, si cruje,
   usar la b (o regenerar la c).
6. **MEDIA · la cama (música + SFX) está ~24 LU debajo de la voz en todo el reel** (stem-resto -37,6 LUFS integrado contra
   voz -13,2; mediana voz-resto +29,5 LU, mínimo +16,8). La vara es ≥ 6 LU: hay 10 LU de margen sin usar. Consecuencias: en
   un celular el pizzicato casi no se oye, así que **el corte seco de la música en 14,73 s (P4) no se percibe como gag** (lo
   que se corta audiblemente es el viento de la playa, que cambia de plano en el mismo cuadro), y el cartel (21,64-23,99,
   resto -42,6 LUFS) queda sin la "música de dibujito" que lo vende. Sugerencia: subir la música +6 dB en la parte 1 y +8 dB
   en el cartel (techo -36/-46 → -30/-38 antes del +4 de la cama; respetando ≤ -31 en tramos sin voz) y volver a medir: el
   mínimo pareado debería quedar ≥ +10 LU.
7. **MEDIA · cierre 41,31-45,23 = 3,92 s de plano, tarjeta "Comentá FICHA" 3,44 s** (desde 41,79) y línea chica 3,04 s
   (desde 42,19); vara 2,5-3 s. La línea de Inés sola dura 3,45 s (ya con atempo 1,08), así que el plano no baja de ~3,5 s
   sin recortar texto. Opciones: arrancar i16 sobre el final de Q5 (whoosh y corte a Inés ya hablando en "Comentá"), recortar
   la cola de 0,35 s después de "veterinaria" a 0,15, o acortar "y te mando cómo funciona para tu veterinaria" a "y te
   muestro cómo funciona".
8. **BAJA · duración total 45,23 s** (plan 44,2; "con diálogos hasta ~45 s"). Al límite. Lo de 7 + el hueco de 11 dan ~0,6 s.
9. **BAJA · 0,45 / 24,29 / 4,10 / 9,99 / 13,73 s: más tomas recortadas de Gemini, menos expuestas**: f1 (flat 5,1; 0,20 y
   0,89 s del archivo; suena dos veces, P1 y Q1), f3 (5,5; 0,04 s = la "Es" de "¿Esto", y el STT de la mezcla oye "y tú
   dice"), i5 (7,0; 56 muestras en 0,107-0,119 s, el "¡¿QUÉ?!" gritado; 05-ines-a y -c no están recortadas), i7 (4,4).
   Escuchar; i5 se cambia fácil por la a o la c.
10. **BAJA · v2 "Eso lo sabe Inés." (1,73 s)**: el STT oye "eso lo Sabines" (sabe-Inés pegado). Natural en rioplatense y
    b4 (7,46 s) se oye perfecto; como el chiste es la repetición, conviene que las dos suenen igual de claras. Escuchar.
11. **BAJA · limitador del bus trabajando hasta 5,2 dB en casi la mitad del reel** (gritos de Inés 9,9-14,1 s, f15 40,05 s,
    i16 41,8-43,9 s). Parejo y sin pico aislado; si en la escucha la voz suena "apretada", bajar el bus 2-3 dB antes del
    limitador (la ganancia final lo compensa).
12. **BAJA · 17 whooshes del mismo archivo** (`whoosh.mp3` y `whoosh-short.mp3` tienen el mismo md5): 1,57 · 3,94 · 8,85 ·
    11,53 · 13,53 · 21,60 · 23,79 · 25,39 · 26,98 · 28,78 · 29,78 · 31,33 · 31,67 · 32,67 · 35,28 · 38,05 · 41,23 s. Uno
    por corte se vuelve tic; sacar los de los contraplanos dentro del consultorio (1,57, 25,39, 32,67) y variar el resto.
13. **BAJA · 34,46 → 39,06 s, 4,6 s sin diálogo** (fin de "¡Ay, ya me llegó!" → "Bruno."): Q4 (35,36-38,11) es mudo a
    propósito (la notificación que no suena) y tiene SFX (pop 36,26, plástico 36,91, sorbo 37,51), pero sumado al rótulo de
    34,51 es el tramo más lento de la parte 2. Se puede recortar Q4 0,3-0,4 s (de `T.q5 = q4 + 2,75` a 2,4).
14. **BAJA · SFX que faltan en acciones visibles**: (a) P5 17,84-21,64: la sala de espera llena por la puerta (rótulo "Sala
    de espera: 5") sin murmullo; un murmullo/ladridos lejanos de sala CC0 muy bajo (-46) la vende con sonido. (b) Q5 40,5-41,3:
    Toto "ofendido, orejas abajo" sin sonido: un gemido corto de perro (CC0, hay varios ladridos en assets/sfx, ningún gemido).
    (c) 28,43 s el ladrido de Q2 suena con el inserto del celular en pantalla (Toto fuera de cuadro): aceptable como off, pero
    el plan decía "Toto mueve la cola"; o se ve, o se baja.
15. **BAJA · planos de más de 3 s**: P5 17,84-21,64 = 3,80 s (cambia adentro: voz 18,09, rótulos 19,54/19,99/20,44,
    ¡Guau! 20,94 · ok), Q2 27,04-30,68 = 3,64 s (Y alegre, ladrido, desliza, $ 2.800 → $ 0 · ok), Q5 38,11-41,31 = 3,20 s
    (bolsa, acerca, voz, guarda · ok), C 3,92 s (punto 7: de 42,19 a 45,23 no cambia nada, 3 s quietos).

Sincronía de burbujas con la voz: f1, v2, b4, i5 (2.ª línea a 10,50 = arranque de "¡Hay"), b6, i7, f8, f9, v11, f12, f13,
v14 e i16 coinciden (≤ 0,1 s). f3: "o alegre?" a 5,70 y el ladeo de Toto a 6,53 caen sobre la voz (o ≈ 5,7, "alegre" ≈
6,1-7,2) · ok. Solo f15 está corrida (punto 2). Textos de burbujas = guion.
