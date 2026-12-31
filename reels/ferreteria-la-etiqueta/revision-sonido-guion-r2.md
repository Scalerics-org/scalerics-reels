# ferreteria-la-etiqueta · sonido, ritmo, guion y datos · ronda 2

Sobre `renders/ferreteria-la-etiqueta-final.mp4` (revisión a 15 fps, 788 cuadros, 52,5 s). Stems regenerados con `MEDIR=1` en una copia aparte, con la música y los efectos separados: la mezcla sale idéntica byte a byte a la del reel. Cuadros cada 0,5 s y, a 15 fps, las dos primeras despegadas, el cobro, la tablet, el riel, el salto a 900, el cartel, el billete y el cierre. Sin STT ni Chrome. **Nadie escuchó el audio: todo sale de medidas y de `medidas.tsv`.**

## Alta
Ninguna.

## Media
**M1 · 12,744 · Clic nuevo en medio de "Subió.", creado por la corrección de la "S".** La onda salta de -0,60 a -0,22 de una muestra a la otra (en `assets/voice/s7.wav`, a los 0,683 s: de -0,35 a -0,13). La toma sin el refuerzo no lo tiene: ahí el salto máximo es 0,05. En el mp4 el AAC lo reparte en unas pocas muestras, pero sigue. Causa: `volume=...:eval=frame` cambia la ganancia una vez por bloque de audio (~21 ms), no de forma continua, y el refuerzo termina de golpe cuando ya empezó la "u". Además deja ese arranque de vocal ~7 dB más fuerte de lo que era. Es el remate de la parte 1.
Arreglo (probado en la copia: sin salto, la "S" queda al mismo nivel, la "u" vuelve al suyo y no cambia ninguna duración), en la última línea de `s7` de `partes/procesar.sh`:
`-af "asetnsamples=n=48:p=0,volume='1+2.0*clip((t-0.42)/0.03,0,1)*clip((0.655-t)/0.02,0,1)':eval=frame"`
Después, `procesar.sh`, `gen.mjs` y el render. No hace falta STT.

## Baja
- **25,50-25,65 · paso del cartel a la parte 2:** el sonido cae a -58/-68 dB unos 0,15 s, justo cuando se abre el iris (viene de -13 y vuelve a -32). La música del cartel termina su fundido antes de que arranque la otra. Arreglo: `lleno(P2 - 0.2, ...)` en vez de `P2 + 0.1`, o `fin: 0.1` en `pizzicato.wav`.
- **21,27-23,14 · "8 ventas por día…":** sigue de r1. Son 10 palabras en 1,87 s y la burbuja de Rulo entra a los ~0,6 s. Opcional: `T.r12 = T.p5r + 0.85`; corre todo lo que sigue 0,23 s.
- **`fuentes.md`, créditos:** figura `k-book_place_1`, que no suena en este reel. Sacarlo.
- **Voces para que alguien las oiga antes de publicar:** "¿Cuál?" (el STT no la oyó en ninguna toma), "La de arriba." (el tono sube en el medio), "Uh." (el STT no lo oyó) y "Comentá" (oyó "Comenta"). Las medidas no lo resuelven; las burbujas y la tarjeta las cubren.

## Puntos de r1: sonido
| punto | estado |
|---|---|
| A1 "Subió." sin S | **La S volvió:** ~0,12 s, -27 dB sobre 3,5 kHz, a la par de la de "esta" (-25), y 60 dB por encima del fondo. **Pero el refuerzo dejó un clic (M1)** |
| M1 silencio digital en P5 | **Resuelto.** Entre 18,9 y 23,1 s el resto está entre -27 y -42 dB; en todo el mp4 no hay ningún tramo en cero |
| M2 despegadas tapadas | **Resuelto.** Picos de -30 a -33 dB contra una música de -38 a -46: unos 10 dB de diferencia. Las cuatro duran 0,5-0,65 s y caen con la hoja |
| M3 billete mudo | **Resuelto.** Suena de 45,65 a 45,90, mientras sube y se frena: -31 a -34 dB contra un aire de -42/-46 |
| M4 rótulo antes que el visor | **Resuelto.** 540 en 19,20; rótulo en 19,33; se lee 1,9 s |
| M5 "38 de 38 ✓" | **Resuelto.** 33,80-34,73: 0,93 s |
| Rótulo de P5r | Sigue (ver Baja) |
| "Debajo del costo: 1" | Resuelto: 1,3 s antes de cambiar, el dedo entra a 1,1 s |
| "ETIQUETA" del cierre | Resuelto: suena en 50,31 y salta en el cuadro de 50,33 |
| Cartel | Resuelto: "etiqueta" suena en 24,04 y se ve desde 24,07; "más tarde…" se lee entero ~0,9 s |
| Cierre de 3,06 s | Resuelto: 2,99 s |

## Puntos de r1: guion
| punto | estado |
|---|---|
| Media 1, "= $ 18 de hoy" | **Resuelto.** "N$ 18.000 = $ 18 / En 1993 le sacaron tres ceros", 2,9 s. Correcto y respaldado: volví a consultar el Decreto 636/992 en IMPO, art. 1: desde el 1-3-1993 el peso uruguayo equivale a N$ 1.000, símbolo $. No sugiere poder de compra |
| Media 2, rótulo de plata | **Resuelto.** "Le cobró la de arriba: $ 540. / Al local le cuesta $ 570." |
| Media 3, señala la etiqueta equivocada | **Resuelto.** Susana señala el marco, y el exhibidor de $ 900 no está en el plano |
| Media 4, no se nombra el producto | **Resuelto.** "Sistema de precios a medida: / igual en la caja y en la góndola", 1,9 s |
| Baja 1, cuenta de los $ 30.000 | Sin cambio en pantalla, por decisión anotada; 8 × $ 150 × 25 = $ 30.000 está en `fuentes.md` |
| Baja 2, "llevo dos" | Resuelto: dos candados en la mano, también en Q3 |
| Baja 3, voces | Sigue: falta oírlas |
| Baja 4, `fuentes.md` | Resuelto |
| Baja 5, publicación | Sigue: no pegarlo a `taller-mas-o-menos` ni a otra ferretería |

## Medido y bien
- Integrado -14,0 LUFS, pico real -3,2 dBTP. Audio del mp4 alineado con la mezcla (0 ms).
- Voz sobre el resto: mínimo 14,0 LU en ventanas pareadas (11,4 con el criterio más duro), mediana 23,7; ningún tramo por debajo de 6. Todas las voces entre -11,0 y -12,3 LUFS. Sin voz, máximo -31,2.
- Clics: aparte de M1, ninguno. Los otros saltos bruscos son golpes de consonante (24,20 y 49,97) o los tics, el pip y el papel.
- Sincronía: pip con 540 y con 900, toque con el dedo, tilde, riel de salida y de entrada, a menos de un cuadro o dos de 15 fps. Repetir el control a 30.
- Pausas de remate: N$ 18.000 0,8 s; "Me llevo este." 0,7 s; billete 0,95 s, a ~-43 dB y sin música.
- Cuentas: 18.000 ÷ 1.000 = 18; 570 − 540 = 30; 820 × 1,10 = 902 → 900; la canilla pasa de 450 (cuesta 480) a 690; 38 en la pantalla, en el botón y en el rótulo. Lunes 18:00 → "mañana, 7:30" → martes 7:20 y 7:30.
- Burbujas iguales al guion; tildes, signos y voseo bien; sin rayas largas ni marcas. El billete no imita al real.
- Descripción: ETIQUETA en la primera línea, videollamada y 6 hashtags; ningún otro reel usa esa palabra. No promete de más: las etiquetas las pega el comercio.
- Portada: "¿Cuál vale?", con el 540 y el 820 a la vista; no quema el remate.
- Parte 2 + cierre: 51 %.

## Veredicto
**Guion y datos: aprobado. Sonido y ritmo: aprobado con una corrección obligatoria, M1**, que es una línea. No pide otra ronda completa: alcanza con volver a medir el salto en 12,74 s después de regenerar la mezcla. Lo demás es opcional. Falta el render a 30 fps y que alguien escuche las voces dudosas.
