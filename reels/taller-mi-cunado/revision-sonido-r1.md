# taller-mi-cunado · revisión de sonido y ritmo · ronda 1 (01-01)

Sobre `renders/taller-mi-cunado-final.mp4` (15 fps, 51,9 s; el audio coincide con `mezcla.wav`, desfase 0) y los stems. Sin Speech-to-Text: el "oyó:" sale de `partes/rec/medidas.tsv`. Es medición y cuadros: **nadie escuchó el audio con oído humano.** Cuadros en `renders/rev/sonido/` (`h01`-`h18`: 4 por segundo; `z-*`: cuadro por cuadro).

**Total: 0 ALTA · 5 MEDIA · 7 BAJA**

## MEDIA

| # | s | Defecto | Arreglo |
|---|---|---|---|
| M1 | 28,77-29,85 | **Toma más riesgosa: "El auto está apagado."** El STT oyó "el auto está **pagado**" en las dos tomas. La elisión es normal, pero "está pagado" es una frase con sentido propio y en un taller cambia lo que se entiende; es la línea que explica el diagnóstico. La burbuja la salva solo para el que lee. | Cambiar el texto para que no se pegue la "a": "El auto lo tengo apagado. El parlante, no." (y la burbuja). Una toma nueva, medida una vez. Si no se regenera, oído humano antes de publicar. |
| M2 | 22,73-23,40 | El cartel no respira. "más tarde…" está entero recién en 22,73 y el iris empieza a comerse el texto en ~23,07 (`z-cartel.png`): ~0,35 s de lectura. El iris abre mientras el narrador todavía dice "tarde" (la voz termina en 23,30) y Walter arranca 0,1 s después. | `P2 = P1 + LEN.nar + 0.35`: el iris empieza cuando termina la voz. +0,25 s. |
| M3 | 12,54 · 17,70 · 20,17 · 37,04 | Los golpes que marcan los remates son los más flojos de la mezcla: apagón -34,3 LUFS, rótulo de los $ 8.000 -38,4, stinger -36,6, "Yo te dije." -36,4. La batería que entra (7,09) da -31,4 y los toques del celular -31,3: suena más un botón que el apagón. Los cuatro están en tramos sin música ni voz y tienen lugar hasta el techo de -31. | Llevarlos a -31/-32: apagón +2,5 dB, rótulo +5, stinger +5, "Yo te dije." +5. Los limita el `pico` o el `techo` de cada línea en `gen.mjs`: revisar los dos. Bajar 2 dB la batería y los toques. Verificar con `medir-sfx.py`. |
| M4 | 14,05 · 18,98 · 40,13 · 42,01 · 44,48 | Eses muy fuertes: en m8 ("e**s**a luz"), w11 ("ga**s**ta"), w15, o16 ("**S**abe") y c17 la energía por encima de 4,5 kHz queda entre -1 y +1 dB de las vocales más fuertes. En w1, w7 y o19 está 3 a 5 dB por debajo. En m8 la ese llega al limitador. En el celular puede silbar, y dos caen en el silencio del apagón. No se oyó: es medición. | De-esser solo en esas cinco voces (`deesser=i=0.4` o bajar 4-5 dB la banda de 5-9 kHz durante la ese). Objetivo: eses ≥ 4 dB por debajo de las vocales. |
| M5 | 34,2-34,70 y 37,90-38,18 | Los botones "Lo que encontraron / Lo que pedí / Compartir" están quietos ~0,5 s antes del toque, y cuando vuelven, 0,28 s. Son ~50 caracteres y es el producto: el cliente elige. Se ve que toca algo, no entre qué elige. | `T.comp = T.q3b + 1.0` (+0,22 s) y `T.elige = T.q4b + 0.45` (+0,17 s). |

Cuenta: 51,9 + 0,25 (M2) + 0,39 (M5) - 0,1 (B1) = **~52,4 s**, sin contar lo que cambie la toma de M1 (tope del plan: 53). Parte 2 + cierre sigue en ~55 %.

## BAJA

| # | s | Defecto | Arreglo |
|---|---|---|---|
| B1 | 48,83-51,90 | El cierre dura 3,07 s; el tope es 3. La voz termina en 51,41. | `T.c + LEN.o19 + 0.4`. |
| B2 | 5,58 | "Ya la miró él.": el STT nunca lo oyó entero con acento en la toma elegida ("ya la miro el"). El tono vuelve a subir en la sílaba "ró" y cae en "él", lo que apoya "miró", pero no lo prueba. | Oírla una vez. |
| B3 | 13,01 | "Jefe… ¿y esa luz?" estaba pensada "bajito, intrigado", y queda en -11,0 LUFS, de las más fuertes del reel, justo después del corte de la música. | m8 a -2,5 dB. |
| B4 | 26,82-26,86 | La cola de "miramos" cruza el corte a la tablet; ahí están los 8,1 LU mínimos (4,6 con los máximos del tramo). Cumple y no se corta. | Nada obligatorio. Si se toca, `T.q1t = fin("o13")`. |
| B5 | 25,25-25,95 | Suena una birome sobre papel y Óscar anota en una tablet. | Sacarla, o dos toques suaves. |
| B6 | 31,0-39,4 | 8,4 s seguidos sin voz. Es a propósito y el chat mudo funciona, pero la música queda en -31/-34 LUFS, unos 20 LU por debajo de las voces: en un celular ese tramo casi no suena. | Dejar el chat como está. En 31,25-34,9 la música ya roza el techo de -31: subirla es decisión del coordinador. |
| B7 | 32,5-33,9 | El mensaje del taller (~85 caracteres) queda entero ~1,4 s. Lo grande ("El parlante queda prendido", "$ 2.400") se lee; lo demás, no todo. | Si sobra tiempo, +0,2 s; si no, sacar "Orden 1.731". |

## Para oír antes de publicar, de más a menos riesgo

m14 (M1) · w5 (B2) · m8 y o16 (eses, M4) · o13 (en la otra toma se oyó "miremos"; en la elegida, "miramos"). El resto coincide con el guion. El STT se comió la "Es" de "¿Es mecánico?" en las dos tomas, pero la sílaba está en la onda (1,92-2,15).

## Lo que está bien (medido)

- **Mezcla final:** -14,0 LUFS, pico real -2,8 dBTP, LRA 4,8, sin clipping.
- **Voz sobre el resto:** mínimo 8,1 LU, mediana 25,2. Ningún tramo de 0,5 s bajo 6. Líneas entre -10,9 y -12,8 LUFS. Sin voz, máximo -31,1.
- **Voces:** ninguna cortada; las colas bajan solas. Los picos altos dentro de las voces son eses, no clics. Las pausas recortadas de m8, o13, m14 y o16 (0,23-0,26 s) no dejan escalón.
- **La serie:** w1, w6, w7, w15 y c17 suben en "dice que" y caen al final; w3 y c18 hacen la misma curva (sube a ~225 Hz, cae a ~95). Por tono, es la misma frase.
- **Silencios de los remates:** antes de "Tiene auto." 0,55 s y 0,70 s · después de "Me lo puso mi cuñado." 1,19 s · antes de "Sabe, tu cuñado." 0,74 s · antes del cierre ~1 s. Todos se notan.
- **Sincronía:** alternador (8,49), burro (10,79), batería (7,09), apagón (12,54), portón (15,03) y toques del celular, en su cuadro. Las burbujas entran con la voz y las partidas cambian donde suena la segunda mitad.
- **Música:** se corta seca en el apagón, en el chat y en la pausa de Q6, y vuelve donde dice el plan.
- **Ritmo:** ningún plano de más de 3 s sin un cambio en pantalla (P1 dura 4,56 s, con tres burbujas y el chip). Parte 2 + cierre 55 %.
