# Revisión de sonido y ritmo · r1 · taller-el-del-fondo
Sobre `renders/taller-el-del-fondo-final.mp4` (15 fps, 52,07 s) y los stems. Medido con ffmpeg y leído en la onda: **no escuché el audio**. Sin STT nuevo.

## Altas
1. **30,63 s · "Donde dice." (o12) está cortada.** La toma `partes/tomas/12-oscar-a.wav` ya viene truncada de Gemini: termina a -16 dB, en plena vocal de "dice", sin cola (las demás elegidas cierran bien). En la mezcla cae de golpe, solo con el fundido de 40 ms. Propuesta: usar `12-oscar-b` (0,87 s, mismo STT, cola completa hasta -49 dB) en `procesar.sh`; corre todo 0,07 s.
2. **1,90-2,04 y 19,45-19,59 s · la burbuja "Es el del fondo." dura 0,14 s** (2 cuadros en el mp4 de 15 fps). La voz la dice hasta 2,80 y 20,35. Es la frase que da nombre al reel y sin sonido no se lee. Causa: `hasta: T.grua + 0.06` / `T.grua2 + 0.06`. Propuesta: mantenerla hasta el final de la voz (como texto fijo arriba durante la grúa, y recién ahí la etiqueta "El de Walter/Graciela"), o arrancar la grúa ~0,7 s después.

## Medias
3. **Tomas de voz a regenerar** (abajo): "¿Ya está el mío?" de Walter (0,10 y 35,21), "¿Cuál muevo?" (37,27), "¿Y este de quién es?" (10,54 y 24,11).
4. **13,43-15,76 s · rótulo de la plata:** unas 13 palabras y cifras en 2,33 s (~5,6 por segundo), sin voz que lo diga y con los autos moviéndose. Propuesta: +0,7 s de plano, o dejar "45 minutos: $ 1.200" y que "$ 24.000 al mes" entre 0,8 s después.
5. **25,18-26,58 s · tablet "Lugar 1 · Auto de Óscar · Sale 20:00 · Va a tapar a 4":** 12 palabras en 1,4 s (~8,5 por segundo), y es la primera vez que se ve el producto. Propuesta: 1,9-2,0 s.

## Bajas
6. **33,65 y 48,73 s · `k-metal-click`** (llave al gancho y faros): los primeros 50 ms del archivo son casi mudos y el golpe llega ~0,1 s tarde. Propuesta: `desde: 0.09`.
7. **27,68 s · marcha atrás:** `dur: 1.0` deja un solo pitido de 0,5 s y medio segundo mudo; el auto se mueve 1,1 s. Propuesta: `vel` 1,5 (con `dur` recalculada) para que entren dos.
8. **7,15 s · el beige sale sin sonido propio:** hay un solo `auto-pasa` (6,85) para dos autos. Propuesta: otro en `T.p3 + 0.4`.
9. **42,59-46,08 s · Q5:** 3,5 s de cámara fija (solo cambian burbujas y poses). Propuesta: push-in leve en la pausa.
10. **50,32-52,03 s · línea final:** 9 palabras en 1,7 s, encima de la tarjeta y la voz. Si se alarga algo, adelantarla a 50,0.

## Voces: qué regenerar
Hay dos tomas (a, b) de cada una; no hay ninguna tercera grabada.

| línea | elegida (STT) | la otra (STT) | veredicto |
|---|---|---|---|
| Walter "¿Ya está el mío?" (01) | b: "ya está mío" | a: "Yo también" | **Regenerar.** b es la mejor de las dos, pero el "Ya" entra muy bajo (-38/-22 dB contra -14 en "mío"). Es el gancho y se usa dos veces. Prioridad 1. |
| "¿Cuál muevo?" (13) | b: "cuál muro" | a: "muevo" (se come "cuál") | **Regenerar.** Ninguna da la frase entera. Prioridad 2. |
| "¿Y este de quién es?" (06) | b: "Y ese quién es" | a: "billete de yenes" | **Regenerar** si hay cuota: b conserva el sentido, "este de" sale comido. Se usa dos veces. Prioridad 3. |
| "Mío." (07) | b: "mío" | a: "mío" | **Dejar b:** STT correcto, 0,50 s, cola completa. |
| "Donde dice." (12) | a: truncada | b: completa | **Cambiar a b**, sin regenerar. |

Para regenerar: en el tono, pedir más lento y cada palabra separada ("¿YA está EL mío?"), 1,0-1,2 s en vez de 0,7. Medir cada toma nueva una sola vez.
"¿Ya está el mío?" de Óscar (15-b, 42,71 s) dio STT exacto: queda.

## Lo que está bien
- Integrado -14,0 LUFS, pico real -2,6 dBTP en el mp4, sin clipping. Audio del mp4 alineado con la mezcla (desfase 0).
- Voz sobre el resto, por tramos de 0,5 s: 15 a 33 LU mientras se habla. Los valores menores (6,7 a 3,0 s; 1,4 a 31,0 s; 3,1 a 49,0 s) son colas o arranques de voz que asoman en el tramo. Sin voz, máximo -30,9 LUFS a 13,5 s (techo -31: despreciable).
- Sin clics en los empalmes de voz. Los saltos de muestra que aparecen son los tics (30,8-31,7; 34,2; 40,2-41,4) y ataques de la propia voz.
- Pausas de comedia: 11,51-12,53 (1,0 s), 17,63-18,53 (0,9), 37,91-38,53 (0,6) y 45,46-46,38 (0,9), sin música y con aire de fondo, no silencio digital.
- Autos de P4b, manos en el capó (37,11) y tildes de Q4 caen con su acción. Las otras burbujas coinciden con la voz. Cierre 2,7 s.
