# parrilla-lo-que-pida · sonido, ritmo, guion y datos · ronda 2
Sobre `renders/parrilla-lo-que-pida-final.mp4` (15 fps, 53,27 s, 02-01 07:27 UTC) y los stems. Cuadros cada 0,5 s y tiras a 15 fps en `renders/rev/sg2/`. Sin STT y sin oído: onda, espectro, f0 y loudness.

**ALTA 0 · MEDIA 1 · BAJA 6.** Ningún arreglo pide voz nueva.

## Medido
- -14,0 LUFS, pico real -3,0 dBTP, sin clipping; mp4 y mezcla alineados (0 ms).
- Voz-resto por tramos de 0,5 s: mínimo 14,7 LU (12,0 con máximos del tramo), mediana 23,0. Sin voz, máximo -31,1 LUFS.
- Ninguna línea tiene la punta cortada: todas arrancan y terminan por debajo de -32 dB. Sin clics de edición: los saltos grandes de la onda son eses (4-8 kHz).
- Burbujas, 9 → 12 g, "Anotado", "Listo", aviso, lentes y cierre: a ±1 cuadro de su sonido. El glup, no (MEDIA 1).

## MEDIA
1. **45,30-45,55 · el glup suena tarde (es nuevo de esta ronda).** La burbujita revienta en 45,30-45,33 y el sonido recién se oye en 45,55: 0,22-0,25 s después, con el bol ya quieto. Además queda a 0,14 s de "Que te vayas." (45,69) y su segundo golpe (45,65) se pega con la voz: el bol "contesta" encima de Fabián. En r1 estaba en hora; se adelantó la burbuja y no el audio. `gota.wav` trae 0,24 s mudos al principio. **Arreglo:** en `gen.mjs`, `desde: 0.23` en `sfx/gota.wav`, con el mismo inicio (`T.baja4 + BJ + 0.5`). Queda en 45,32 y deja 0,37 s de silencio antes del remate.

## BAJA
1. **29,92-30,52 · "Fabián la anota: 12 g ✓".** No hay ningún "la" al que referirse: en pantalla dice "Orégano" y "12 g". Poner **"Fabián lo anota:"**.
2. **29,86-29,93 · el campo está vacío y "12 g" aparece al tocar [Anotar].** El rótulo aclara que anota una persona, pero el gesto todavía deja pensar que el número vino solo de la balanza. Si es barato: "12 g" en gris 0,2 s antes del toque (como recién escrito) y en verde al tocar.
3. **38,97-40,09 · el aviso está entero 1,1 s** ("La carne subió: + $ 42 / ¿Revisás el precio?"), y los últimos 0,3 s compiten con la voz. Es la pantalla que vende los costos. Sumar 0,2 s (`T.q3i + 1.56` → `+ 1.76`), que se sacan de los 0,3 s quietos después de los 12 g en Q2 (31,1-31,4).
4. **33,6-33,7 · la s de "sí" es la más filosa del reel** (90 % de la energía en 4-8 kHz, pico 0,88; la línea queda en -10,5 LUFS, la más alta). Bajar w17 1,5 dB, o un de-esser suave en w17 y r25.
5. **34,25-34,38 · "¡Vino Raúl!" entra 0,1 s después de "Este sí es."** Es el elogio que devuelve el "Este no es." de la parte 1: 0,15 s más de aire, si sobra.
6. **Portada · "Lleva lo que pida. / ¿Qué te pide?"** se entiende y pica. Solo recordar que `$ 410` sigue pendiente de un parrillero y que nadie escuchó las voces.

## Ronda 1, punto por punto
**Sonido, MEDIA**
| r1 | estado | ahora |
|---|---|---|
| 1 · "Tiene razón." sin aire | resuelto | 0,36 s quietos (49,06-49,42); se enderezan, lentes (49,77, tic 49,80), pausa y sale: se lee cada paso |
| 2 · "Este es." sonaba "Este" | resuelto | "Este sí es.": tres partes separadas en la onda (hueco, s de "sí" a 0,54 s, vocal larga); STT "este si es" en las dos tomas |
| 3 · la plata en un pozo | resuelto | música grave y golpes entre -30 y -38 dB todo el tramo; el stinger sigue bajo el cartel |
| 4 · primera tablet sin acción | resuelto | 1,2 s, el dedo toca [Listo] y sale el tilde |

**Sonido, BAJA:** 1 push-in en la tablet: resuelto · 2 media tablet vacía: resuelto, "Antes" a 0,27 s y aviso a 0,47 s · 3 "¿Qué le falta?": resuelto, fundido de 90 ms, cae hasta -32 dB · 4 "Cuatrocientos" antes de su burbuja: mejor (0,3 s), pasa · 5 aire antes de Q1: mejor, pasa · 6 "No pide nada." y "Estaba.": casi igual (0,30 s), pasa · 7 orégano en P4: resuelto, tres roces a -33/-36 dB · 8 silencios: resuelto, quedan en -50 y no en -60.

**Guion, MEDIA**
| r1 | estado | ahora |
|---|---|---|
| M1 · la balanza anota sola | resuelto | se ve la tablet vacía, el dedo de Fabián y el rótulo. Quedan BAJA 1 y 2 |
| M2 · rótulo de la plata ilegible | resuelto | "La carne: + $ 42 por plato / Tu carta, igual" queda 2,1 s y $ 12.600 entra debajo |
| M3 · $ 410 sin decir qué incluye | resuelto | "Te cuesta en mercadería", "La carne subió", y también en la descripción |
| M4 · no se ve que cocina Fabián | resuelto | 0,94 s solo echando orégano, 9 → 12 g, y "Cocina: Fabián · 1 litro" |

**Guion, BAJA:** B1 cuchara en la barba: resuelto (sin cuchara en Q4) · B2 cabeza y comida: mejor, hay borde entre la oreja y el bol · B3 frasco tapado: resuelto · B4 "Paso 6 de 6": resuelto · B5 "La misma receta, la haga quien la haga": resuelto · B6: resuelto con "Este sí es." · B7 y B9: son de quien publica · B8 `fuentes.md`: resuelto.

## Como un parrillero que no oye
- **Se entiende y pega.** La oreja en el bol (2,5 s), "Raúl.", el entrecot, el jueves que Raúl no está y Walter que lo elogia igual, y "Que te vayas." / "Tiene razón.": cada vuelta retoma la anterior. "Este sí es." contesta a "Este no es." mejor que el texto viejo.
- **Qué compra queda claro:** la receta con sus gramos en una tablet, para que la siga cualquiera, y cuánto cuesta cada plato, con aviso. Parte 2 + cierre, 56 %.
- **No promete de más:** el número lo anota una persona, el precio de la carta lo decide Raúl ("¿Revisás el precio?"), costo solo de mercadería, sin "perdés" ni "ganancia".
- **Cuentas:** 368 + 42 = 410; 42 × 300 = 12.600. Iguales en las dos partes, el guion y `fuentes.md`.
- **Días y ropa:** cierran. El 12 g fijo en el visor de Q4 es coherente con la receta.
- **Textos:** ortografía y voseo bien, salvo BAJA 1. RECETA está en la voz, la tarjeta y la primera línea de la descripción.

## Veredicto
**Aprobado con MEDIA 1 y BAJA 1 corregidos** (un parámetro y una palabra) antes del render de 30 fps. El resto es optativo. No hace falta otra ronda de sonido y guion: alcanza con mirar y medir 45,2-45,8 y 29,9-30,5 en el final.
