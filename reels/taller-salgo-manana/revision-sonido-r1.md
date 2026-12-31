# taller-salgo-manana · revisión de sonido y ritmo · ronda 1 (31-12)

Sobre `renders/taller-salgo-manana-final.mp4` (15 fps, 51,27 s) y los stems. Sin Speech-to-Text: el "oyó:" sale de `partes/rec/medidas.tsv`. Es medición y cuadros: nadie escuchó el audio con oído humano.

**Total: 0 ALTA · 5 MEDIA · 9 BAJA**

## MEDIA

| # | s | Defecto | Arreglo |
|---|---|---|---|
| M1 | 19,24-21,64 | El rótulo de la plata (el dolor del reel) no da tiempo: ~53 caracteres en 2,4 s (22/s) y desde 19,85 compite con la burbuja "Se está bien acá." (~70 en total, 29/s). | Sostener el plano ~0,6 s más (`P1 = T.rot + 3.0`) y achicar el texto: sacar una línea o unir "9 en la semana:". |
| M2 | 36,21-38,16 | La tablet de la revisión: ~129 caracteres en 1,95 s. "Correa · $ 2.700 · Aprobada por Walter" y "Pronto: miércoles 6" (~53) recién están enteros en 36,93 y 37,23: quedan 1,2 y 0,9 s. Es la respuesta a la correa. | Entrar con los seis tildes ya casi puestos (`T.cor = q2t + 0.3`, `T.pron = q2t + 0.55`) y +0,6 s de plano. |
| M3 | 29,08-31,05 | El turno en el celular: ~68 caracteres asentados desde 29,38, 1,67 s útiles (~40/s); "Reservado ✓" queda entero solo ~0,3 s (30,77-31,05) y se corta. | `T.q2 = T.res + 1.0`, para que "Reservado ✓" quede ~0,65 s. |
| M4 | 43,27 y 43,79 (también 4,22; 36,27-36,62; 38,24-38,76) | Los `tic()` suenan a clic digital: `k-tick-1.wav` arranca en -0,81 en la primera muestra y pasa de 0 dBFS (1,06); en el mp4 son picos de -14,7 y -15,7 dBFS de un par de muestras, sobre un fondo de ~-40 dB RMS. El techo por LUFS no los ve (duran 45 ms). En la pausa muda de la mirada es donde más se nota. | Pasabajos como en P3 (`lp: 6000` o menos) + fundido de entrada de 2 ms + tope de pico de ~-24 dBFS; en la mirada, sacarlos o cambiarlos por un sonido blando. |
| M5 | 16,80-18,56 | La playa no se oye: olas + gaviota en -36 a -40 LUFS bajo una voz de -11 a -13 (~25 LU abajo). La trampa depende de creer que es la playa, y el corte seco de las olas en 18,56, que es el chiste sonoro, pasa inadvertido (-38,6 antes, -36,4 después). | Subir olas y gaviota ~5-6 dB (hasta el techo de -31, siguen ~19 LU bajo la voz) y dejar ~0,2 s casi mudos después del corte, antes del ambiente del taller. |

Para M1-M3 hay lugar: +0,6 +0,6 +0,4 = 52,9 s (tope 53), y parte 2 + cierre queda en 52,9 %.

## BAJA

| # | s | Defecto | Arreglo |
|---|---|---|---|
| B1 | 44,75-45,75 | El STT oyó "la mirada **de** gratis" en la toma usada (16-a): "es" se oye poco. La burbuja lo salva. | Que alguien lo oiga; si no se entiende, una toma nueva de la frase entera. |
| B2 | 43,99-44,75 | El empalme de las dos tomas está limpio (abajo), pero "Ya está." suena más grave (~83 Hz contra ~102) y dura 0,38 s, con 0,3 s de pausa: algo apurado para el remate, y 3,7 LU más baja. | Subir "Ya está." ~2 dB y llevar el silencio de 0,24 a ~0,4 s en `procesar.sh` (y `CORTE.o16`). |
| B3 | 19,89 y 46,94 | "Se está bien acá" (g9): el STT oyó "**Sí** está bien acá". Ambiguo de oído, claro en la burbuja. | Dejarla; oírla una vez. |
| B4 | 9,51 | El golpe de la rueda suena en el aire: apoya en 9,65 (`T.rueda + 0.34`). | `fs-rueda` en `T.rueda + 0.32`. |
| B5 | 46,32-46,64 | El segundo FLOP se oye ~0,3 s antes de que se vea la sombrilla (las notas dicen 0,14). Funciona como sonido fuera de cuadro: las cabezas giran en 46,47. | Opcional: adelantar el giro 0,1 s. |
| B6 | 13,64-14,73 | El chip "Correa: llega el lunes 11" aparece 1,1 s antes de que Óscar diga "Llega el lunes.": adelanta la noticia. | Que el chip entre en `T.o7 + CORTE.o7`. |
| B7 | 49,57-51,27 | La línea final (~53 caracteres con scalerics.com) dura 1,7 s y entra mientras Óscar habla. | Adelantarla a `T.c + 0.9`. |
| B8 | 45,95-46,40 | Walter se ríe con la boca abierta y no hay ningún sonido. | Una risita corta de la misma voz, o boca cerrada con sonrisa. |
| B9 | 21,65 · 29,75-29,95 · 48,25 | Pozos de 50-200 ms (-50 a -56 dB RMS): en el celular no hay ambiente y en los cortes la cama se va antes de que entre la otra. No es silencio digital. | Extender `aire()` hasta `T.q2` y solapar 0,1 s las camas en P1 y C. |

9,0 s (-30,7) y 46,5 s (-30,8) pasan el techo de -31 LUFS por 0,3 y 0,2: despreciable, no lo cuento.

## Lo que está bien (medido)

- **Mezcla final:** -14,0 LUFS, pico real -2,9 dBTP, LRA 8,0, sin clipping.
- **Voz sobre el resto:** mínimo 10,9 LU (10,3 con máximos del tramo), mediana 25,4. Ningún tramo de 0,5 s bajo 6. Líneas parejas: -10,6 a -12,7 LUFS.
- **Empalme "Ya está. / La mirada es gratis.":** sin clic (salto máximo entre muestras en los bordes 0,0009), colas y arranque por debajo de -52 dB, ruido de fondo igual en las dos (-69 y -67 dB), silencio cubierto por el ambiente (-43 a -50 dB en la mezcla). Nivel: picos por sílaba iguales (-13 dB RMS), aunque la sonoridad momentánea de "Ya está." es 3,7 LU menor (-15,8 contra -12,1), en parte por ser tan corta.
- **Silencio digital:** ninguno en la mezcla (solo los últimos 19 ms del AAC). El pozo de 42,85 (-64 dB, 50 ms) es el corte seco buscado.
- **Guion contra "oyó:":** las 17 líneas coinciden, salvo B1 y B3. "Comenta" por "Comentá" es lo de siempre del STT.
- **Pausas:** antes de "¿Una mirada?" 0,60 s · "perfecta / La correa" 0,28 · antes del FLOP 0,48 · la mirada 1,16, sin música · antes del segundo FLOP 0,44. Intactas.
- **Sincronía:** todas las burbujas entran a menos de 0,06 s de la voz (o15 0,16 + 0,04 antes); segundas mitades sobre su frase. Palmada (11,14), saltos de P3, FLOP de P4 (16,10 / 16,13) y toques del celular, en su cuadro.
- **Ritmo:** ningún plano de más de 3 s sin cambio (P1 dura 4,16 s con cambios en 1,5, 2,4 y 3,1). Cierre 3,0 s. Parte 2 + cierre 27,0 s = 52,7 %. Total 51,27 s.
