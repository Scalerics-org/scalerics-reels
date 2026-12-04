# dist-sidra · revisión de sonido y ritmo · ronda 2 (revisor independiente)

**Qué medí:** `renders/dist-sidra-final.mp4` (51,88 s con el relleno del AAC; DUR 51,83). Los stems salen de una COPIA del
reel en el scratchpad (`MEDIR=1 STEMS=1 node gen.mjs` corrido allá). Esa copia da una `mezcla.wav` idéntica bit a bit a la
del reel. Las envolventes son de 10 ms y el F0 lo saqué por autocorrelación. El Google STT lo corrí **sin sesgo**: es-UY,
4 alternativas, sin `speechContexts` y sin el guion, sobre cada wav y sobre el tramo del MP4. **No escuché el audio**, así
que lo que depende del oído va marcado "ESCUCHAR".

## Números (todos pasan)
| Medida | Valor | Vara |
|---|---|---|
| Integrado del MP4 final | -14,0 LUFS | -14 |
| True peak / pico de muestra | -2,7 dBTP / -2,9 dBFS | ≤ -1,5 dBTP |
| Clipping en el MP4 | ninguno (flat factor 0) | sin clipping |
| LRA | 7,4 LU | ≤ 11 |
| Voz contra música + SFX, por tramos de 0,5 s | mediana +25,0 LU · mínimo +7,3 LU (48,0 s, el borde de la entrada de r5) · mínimo con habla plena +11,5 LU (36,0) | ≥ 6 LU |
| Tramos sin voz en el MP4 | máximo **-31,0 LUFS** (tramo 42,5, ventana 42,5-42,9) | ≤ -31 |
| Hueco después de "¿y mi sidra?" (21,62-22,08) | -38,6 LUFS | mudo |

- **-31,0 confirmado, pero justo en el límite.** La ventana que lo da (42,5-42,9) junta tres cosas: la cama de pizzicato
  (-33,6), la vibración de 42,63 y el ataque de h2b en 42,91. Todos los demás tramos sin voz quedan en -31,8 o menos.
- **SFX:** todos son reales y con crédito. No encontré ninguno sintetizado. Solo falta el crédito de uno (ver el punto 7).

## Defectos

1. **MEDIA (ESCUCHAR) · 33,53-33,95 (Q2) · n4 "Esa es de Héctor." sigue arrancando raro, y el globo sale 0,28 s antes que
   la voz.**
   - n4.wav tiene 0,24 s de ruido de sala al principio (-50/-60 dB), por eso la voz arranca en 33,81 aunque el globo
     aparece en 33,53. Es lo mismo que el punto 8 de la ronda 1 (con r2), que ahora pasa con n4.
   - El STT acierta "esa es de Héctor" sobre el wav entero. Pero el mismo wav desde 0,2 s da "pistas / pizzas / quizás /
     listas de Héctor", y el MP4 da "listas / dices / pistas / risas de Héctor" (4 de 4 mal).
   - El ataque de la "E" es seco (-36 → -19 dB en 10 ms) y ya viene así de Gemini: 16b-nico-b tiene el mismo ataque.
     Hay otra toma que sí se entiende: **16b-nico-c**. Sin contexto, el STT oye "esa es de Héctor" en las 4 alternativas
     (dos dicen "tercero" en vez de "te reservo", y el globo lo aclara).
   - **Qué cambiar:**
     - En procesar.sh, `tal 16b-nico-c n4 "atempo=1.08"`. Arranca en 0,02 s, sin aire.
     - Si se queda la toma actual, recortar 0,22 s de la cabeza de n4.wav.
     - En los dos casos, volver a correr el STT sin contexto sobre el tramo de la mezcla.

2. **MEDIA-BAJA (ESCUCHAR) · 21,05-21,23 y 43,78-43,96 · la pegadura de h2 deja una "s" doble: "¿y mis sidra?".**
   - El "sidra" ya se oye: el STT sin contexto da "Rubén y me / mis / Mi sidra" en el wav y en las dos apariciones del MP4.
     El punto 1 de la ronda 1 está resuelto.
   - **El empalme no es un crossfade: es un fade-out con fade-in.** En h2.wav, en 0,965-0,98 s, el RMS cae de 0,082 a
     0,010 (unos -18 dB) durante unos 15 ms, en el medio de la "s".
   - Además, la "s" queda larga: 0,87-1,03 s, unos 0,16 s, contra 0,12 s en h1. Esa "s" está hecha de la de 11-hector-a
     más la cola de la de h1.
   - Por eso 2 de las 4 alternativas oyen "mis sidra" ("mi s‿sidra").
   - Tono y nivel están bien: "y mi" baja de 125 a 96 Hz y "si" salta a 167-190 Hz, el mismo salto que hay en h1
     ("de" ≈ 105 → "si" 167) y en la toma original. "dra" queda unos 3 dB por encima de "Rubén", igual que en h1. No hay
     salto de timbre en el empalme.
   - **Qué cambiar:**
     - Rehacer 11c: cortar 11-hector-a en ~0,90 s (en tiempo de h2) y entrar en h1 hacia 1,80 s.
     - Unir con `acrossfade=d=0.012`, no con fades separados, para que la "s" dure ~0,11-0,12 s sin hueco.
     - Volver a pasar el STT sin contexto: tiene que dar "y mi sidra".

3. **BAJA (ESCUCHAR) · 0,8-2,3 / 20,4-21,5 / 22,9-23,0 (y Q1, Q5) · las tres voces de Héctor (Sadaltager) llegan
   recortadas desde Gemini.**
   - Tramos de 1 a 3 muestras clavadas en ±1,0:
     - h1: 12 muestras en 7 tramos.
     - h2: 20 muestras en 11 tramos (0,26-0,32 s: "Rubén").
     - h3: 27 muestras en 15 tramos (0,85-0,93 s: "otro").
   - Ya vienen así en `partes/tomas/` y el MP4 final no tiene clipping propio. Con tramos tan cortos probablemente no se
     oye, pero h3 junta 15 en 80 ms.
   - **Qué cambiar:** pasar `adeclip` (ffmpeg) por h1, h2 y h3 en procesar.sh, antes del atempo, o bajar 1 dB la toma
     antes del atempo. Escuchar "otro lado".

4. **BAJA (ESCUCHAR) · 36,49 (Q3) · d3 "De Héctor." se sigue oyendo "vector".**
   - Sin contexto, el STT da "vector de los cuatro lados" en 4 de 4.
   - Con el globo se entiende. Es la misma elisión natural que tenía r2. Dejarlo, salvo que al oído suene claro "vector".
   - d2 "¿Héctor? Es de Marta." da "Héctor y de Marta / Víctor y de Marta": baja, el globo lo aclara.

5. **BAJA (ESCUCHAR) · 48,63 · r5 "Comentá" sigue sonando "comentar / comenta".**
   - Sin cambios desde la ronda 1, porque es la misma toma: la primera alternativa en el MP4 es "comentar reserva" (0,88).
   - La palabra CTA está en la tarjeta y "RESERVA" se oye bien, así que el riesgo es bajo.
   - Si se regenera, pedir "Comentá" con acento marcado en la última sílaba.

6. **BAJA · 38,53-40,13 (Q3i) · el rótulo "avisa" sigue con 11 palabras en 1,6 s** ("Si prometés más de lo que hay, te
   avisa a tiempo, no el 23"). No se acortó.
   - Va justo. "Te avisa el 9, no el 23" entra holgado.
   - El de la plata ya quedó bien: 2 líneas, unas 6 palabras, 1,22 s, y el narrador lo pisa solo en los últimos 0,1 s.

7. **BAJA · fuentes.md · falta el crédito de `k-cloth_1.wav`** (8,33, Marta en P3). Es de Kenney (kenney.nl, CC0 1.0), como
   figura en `reels/contable-consultas/fuentes.md`. Hay que sumarlo a la lista de la línea 64-65.

8. **BAJA (opcional) · 2,31 → 2,36 · el turno h1 → r1 sigue sin aire (0,05 s).** g1 → n1 ya tiene 0,14 s. Es el mismo
   punto 12 de la ronda 1, opcional; no tiene costo si se deja.

9. **BAJA (opcional) · 33,45 · el corte Q1p → Q2 (Nico) no tiene sonido de transición.** El whoosh de Q2 cae recién en
   34,22 (Q2i). Sumar un `whoosh(T.q2 - 0.03, -48)` o dejarlo como corte seco.

Ningún defecto es de gravedad alta. Desde el lado del sonido, el 1 y el 2 conviene resolverlos antes de entregar: son
líneas que se leen, pero se oyen mal y son 10 segundos de voz.

## Tabla de la ronda 1 (verificación uno por uno)
| # r1 | Qué era | Estado en r2 | Medición |
|---|---|---|---|
| 1 | h2 "sidra" se oía "sida" | **RESUELTO** (queda la "s" doble, punto 2) | STT sin contexto: "sidra" en 4/4, en el wav y en las dos del MP4; aparece el cierre de la "d" (-31 dB en 1,04-1,06 s) |
| 2 | "¿y mi sidra?" pegado a "Conseguí…" | **RESUELTO** | hueco de 0,47 s (voz 21,61 → 22,08; 0,50 s si se mide al ataque); -38,6 LUFS; la música se apaga adentro (21,63-21,88) |
| 3 | pausa interna de n3 de 0,15 s | **RESUELTO** | "jefe." termina en 0,94 s y "Le" arranca en 1,32 s: 0,38-0,40 s (el silencio insertado es de cero digital, igual que las pausas propias de Gemini). Pausa antes de toda la línea: 1,2 s (16,44 → 17,66) |
| 4 | globos de dos tiempos r4 / d3 / r1 | **RESUELTO** | globo completo → voz: r1 3,37 → 3,43 · r1b 31,38 → 31,44 · n3 18,91 → 18,97 · d3 37,42 → 37,48 · r4 45,43 → 45,49 (todos de 0,06 s antes) |
| 5 | rótulo de la plata ilegible | **RESUELTO**; "avisa" no (punto 6) | 2 líneas ("Ventas perdidas: 200 cajas" / "$ 180.000"), 24,62-25,84 |
| 6 | n4 "Esa es" arranca raro | **NO RESUELTO** | punto 1: en el MP4, "pistas / listas" en 4/4 |
| 7 | r2 "la de Thor" | **RESUELTO** | 07b-ruben-b: "Darío carga la de Héctor" en 4/4 (wav y MP4) |
| 8 | r2 con 0,22 s de aire | **RESUELTO** para r2 (ataque en 0,02 s) | pero n4 tiene ahora 0,24 s (punto 1) |
| 9 | cierre de 3,47 s | **RESUELTO, en el límite** | C 48,53-51,83 = 3,30 s; la voz termina en 51,64 y la cola es de 0,19 s |
| 10 | palmada encima de "¿Te vendo?" | **RESUELTO** | la palmada cae en 23,49, dentro de la pausa (h3 termina en 23,12, h4 arranca en 23,72: 0,58 s); el stinger entra en 24,53 |
| 11 | el teléfono no suena a teléfono | **RESUELTO** | energía relativa por encima de 4,5 kHz: -29,2 dB en P1 y Q1 (en la ronda 1 era -22,7; el crudo da -20,2; Héctor en persona en P5, -13,4). Por debajo de 250 Hz: -17,1 (contra -6,9 en persona). Octava de 1,7 kHz: -5,4 (contra -10,9). Se diferencia claramente de la voz en persona |
| 12 | turnos sin aire | h1 → r1 **igual** (0,05 s) · g1 → n1 **mejor** (0,14 s) | opcional (punto 8) |
| 13 | el globo h1b se iba antes de tiempo | **RESUELTO** | `T.q1i = fin(h1b)` = 30,26 |
| 14 | P5h y Q3 sin whoosh | **RESUELTO** | whoosh en 23,17 y en 36,34 |
| 15 | "Comentá" se oía "comentar" | **NO RESUELTO** (misma toma) | punto 5, baja |

## Ritmo
- **Pausas de los remates:**
  - Antes de "Le queda un costado.": 0,38-0,40 s dentro de la línea, más 1,2 s antes de "Tranquilo, jefe." (la grúa).
  - Antes de "¿Te vendo?": 0,58 s, con la palmada y el corte a P5h adentro.
  - Las dos están bien.
- **Hueco mudo después de "¿y mi sidra?":** 0,47 s, en -38,6 LUFS. La música se corta adentro. Funciona.
- **Planos de más de 3 s:**
  - P1 (4,38 s): cambia en 0 (globo), 2,1 (escribe), 2,35 (r1), 3,37 (globo completo) y 3,61 (cinta).
  - P2 (3,93 s): cambia en 4,44, 6,55 y 7,5.
  - P5 (3,1 s): cambia en 20,18 y 22,08.
  - Q5 (4,95 s): cambia en 42,91, 44,40, 45,43 y 46,75.
  - En ninguno pasa más de 2,1 s sin un cambio.
- **Cartel:** 2,09 s, con el narrador entero adentro (25,74-27,91).
- **Cierre:** 3,30 s, en el límite pedido.
- **SFX:** hay en todas las acciones visibles (fibra, cinta y pop en cada cartón, ruedas, pasos, whoosh en la órbita y las
  grúas, glitch con los rótulos rojos, vibración antes de cada llamada, palmada y caja, stinger, toques, notificaciones,
  ticks y cero en el panel, camión). El único corte sin sonido es el del punto 9.
- **STT sin contexto, bien:** n3 ("tranquilo jefe le queda un costado", 0,94), h3, h4, h5, r4 ("en el camión te vendo pan
  dulce", 0,93), r2 y h2 ("sidra").
