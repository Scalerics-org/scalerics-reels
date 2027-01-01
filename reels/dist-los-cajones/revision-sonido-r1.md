# dist-los-cajones · revisión de sonido y ritmo · ronda 1 (01-01)

Sobre `renders/dist-los-cajones-final.mp4` (15 fps, 53,0 s) y los stems. Sin Speech-to-Text: el "oyó:" sale de `partes/rec/medidas.tsv`. Es medición y cuadros: nadie escuchó el audio con oído humano.

**Total: 0 ALTA · 5 MEDIA · 9 BAJA**

## MEDIA

| # | s | Defecto | Arreglo |
|---|---|---|---|
| M1 | 23,97-25,15 | **"Tenés doce cajones." (11-b): el STT oyó "Tienes 12 cajones".** Puede ser el STT, que suele normalizar el voseo, o un "tienes" de verdad: no se puede descartar sin oírla, y el celular de 29,7 dice "Tenés". No está entre las dudosas de las notas. La 11-a no sirve de repuesto ("tenés música juré"). Es la línea que abre la solución. | Dos tomas nuevas de la frase entera con "te-NÉS" remarcado en el tono; medir cada una una vez (van 84 de 300 s) y usar la que dé "Tenés doce". Si ninguna, "Son doce cajones." en voz y burbuja. |
| M2 | 25,39-26,24 (11 veces) · 42,50 · 18,66-19,05 (12 veces, más bajo) | `k-tick-1.wav` suena a clic digital: salta de golpe en la primera muestra. Picos en el mp4: -13,6 a -15,4 dBFS en el conteo, -12,5 en la tablet, -19 a -22,5 en las filas, sobre un fondo de ~-40 dB RMS. El techo por LUFS no los ve porque duran milésimas. Es el mismo defecto (M4) de `taller-salgo-manana`. | `lp: 6000` o menos + fundido de entrada de 2 ms + tope de pico de ~-24 dBFS en los tres usos. El de la tablet (42,50) no acompaña ningún cambio visible: sacarlo. |
| M3 | 40,30-43,75 | Dos pantallas densas seguidas, sin voz. La del Ruso: ~80 caracteres en 1,7 s (~47/s), y "Confirmado por Walter ✓" recién está a los 41,1-41,3, quedan ~0,7 s. La tablet: ~90 en 1,75 s (~51/s), con cuatro datos. Se agarran "12" y "138"; "Panadería Rosa" y "Comprados este mes: 0" (el que contesta los $ 48.000) se pierden. | No hay tiempo para sumar (52,97 de 53): sacar texto. En la del Ruso, eliminar la fila "Esperando a Walter… / Confirmado" (la salida que ya prevé el plan) y bajar a 1,45 s; darle esos 0,25 s a la tablet y dejar "Panadería Rosa" en una línea. Si se saca la fila, sacar también el `ding` de 41,10. |
| M4 | 19,21 | El rótulo "$ 48.000" entra casi mudo: `glitch-1.mp3` tiene sus primeros ~0,2 s casi en silencio y está cortado a 0,4 s. En 19,21-19,34 hay -46 a -52 dB RMS; lo poco que suena (-41) llega en 19,40, 0,2 s tarde. Es el golpe de la plata. | `desde: 0.2` en ese SFX, `dur` 0,3, y verificar que dé ~-34 dB RMS en 19,21-19,35. La música cortada seca queda como está. |
| M5 | 6,50-6,76 | La mesa se mueve (2,5 cm) mientras Rubén termina "cajones" (la voz cierra en 6,59) y su golpe no se oye: -35 dB RMS contra una voz de -19 a -26. Graciela contesta 0,18 s después. "Ojo con la mesa." se queda sin su causa. | `T.mueve = fin("r1b") + 0.04`, `T.g4 = fin("r1b") + 0.28` y el golpe 5-6 dB más alto. Los 0,14 s salen de la bajada de cámara de P2 (`T.p3 = T.baja2 + 0.84`). |

## BAJA

| # | s | Defecto | Arreglo |
|---|---|---|---|
| B1 | 4,90 y 49,58 | Suena un sorbo y nadie toma: en los dos planos el mate recién pasa de mano. Está bajo (pico -30 a -34 dBFS). | Sacarlo, o cambiarlo por un roce de ropa. |
| B2 | 1,44 y 45,33 | "¿Qué cajones?" / "¿Qué cajón?" (h2 y r18): el STT oyó solo "cajones" y "cajón". El "Qué" está en el audio (~0,1 s, -10 a -17 dB, no está cortado), pero es muy corto. Además r18 es la línea más baja del reel (-13,3 LUFS, ~1,5 menos que el promedio) y muy grave (~75 Hz). | Oírlas. Subir r18 ~1,5 dB. Las burbujas las salvan. |
| B3 | 38,57 | "Es retornable." (u16): el STT oyó "retornable". Cierra un chiste. | Oírla; la burbuja la salva. |
| B4 | 25,39-26,24 | El conteo va a 12 números por segundo: no se puede seguir, y el 10 y el 11 saltan con Héctor ya hablando (26,11). El resultado queda quieto ~1 s (26,3-27,3) y alcanza. | Opcional: `T.h12 = T.cuenta + 0.86`, recortando 0,14 de la vuelta de cámara. |
| B5 | 23,80-23,99 | Entre el narrador y el Ruso hay 0,19 s, con cambio de lugar, de voz y de chip. | +0,1 s en `T.u11` si se libera tiempo. |
| B6 | 31,67-33,87 | El aviso: ~95 caracteres en 2,2 s. "20 cajones" se agarra solo; el resto, a medias. | Sacar "Distribuidora Rubén" o unir el saludo en una línea. |
| B7 | 50,64 | "Comentá CAJONES" (r20): oyó "Comenta", como siempre. La toma b perdió "cajones", así que la elegida es la correcta. | Oírla una vez. |
| B8 | 52,82-52,97 | La voz termina 0,15 s antes del final y la música ya está en -61 dB: el corte al repetir el reel es justo. | Fundido final de 0,25 s en vez de 0,5. |
| B9 | 13,30 · 31,65 · 33,65 · 40,30 · 42,45 · 46,30 · 49,00 | Pozos de 50-100 ms (-51 a -59 dB RMS) en los cortes: una cama se va antes de que entre la otra. No es silencio digital. 46,30 es el corte buscado de la pausa. | Solapar 0,1 s las camas en los otros. |

## Tomas más riesgosas, para que alguien las oiga
1. **u11** (M1) · 2. **r18** · 3. **h2** · 4. **u16** · 5. **r20**.

## Lo que está bien (medido)

- **Mezcla final:** -14,1 LUFS, pico real -3,0 dBTP, LRA 11,6, sin clipping.
- **Voz sobre el resto:** mínimo 11,8 LU (10,9 con máximos del tramo), mediana 22,5. Ningún tramo de 0,5 s bajo 6. Sin voz, el máximo es -31,9 LUFS: nada pasa el techo de -31. Líneas entre -11,2 y -13,3 LUFS.
- **Voces:** sin clics en los empalmes ni arranques o finales cortados (colas por debajo de -48 dB); los saltos que marca el detector son las oclusivas de "cuánto" y "Parate".
- **Guion contra "oyó:":** las demás líneas coinciden (g4, toma b, es la que dijo "Ni uno").
- **Silencios de los remates:** antes de "Vení, sentate." 0,72 s · "Ya la conocía." 0,54 · los 120 cajones 1,86 sin música, hasta el stinger · "Parate, Héctor." 0,67 · entre "¿Veinte?" y "¿Dónde?" 0,32 · el cajón crema 1,37, sin música. Intactos.
- **Sincronía:** todas las burbujas entran a menos de 0,06 s de la voz; las segundas mitades, sobre su frase. Pie (2,80 / 47,49), giro de Nico (17,78), columnas de la barra (36,71 / 37,07), la última (39,07), toque (30,71) y "12" verde (29,12), en su cuadro.
- **Ritmo:** ningún tramo de más de 3 s sin cambio (el más largo quieto es el rótulo de la plata, 2,36 s, a propósito). Cierre 2,97 s. Total 52,97 s (tope 53). Parte 2 + cierre 55 %.
