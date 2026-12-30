# parrilla-a-punto · revisión de SONIDO Y RITMO · ronda 1 (30-12)

Medido sobre `renders/parrilla-a-punto-final.mp4` (15 fps, 51,95 s) y sobre stems regenerados en una copia aparte (`MEDIR=1 node gen.mjs`; tiempos idénticos, desfase con el mp4: 0 ms). Sin STT nuevo. Nadie escuchó las voces: la entonación se juzga por la curva de tono.

**ALTA: ninguna.** 4 MEDIA, 6 BAJA.

## Lo que está bien (medido)
- -14,0 LUFS, pico real -2,5 dBTP, LRA 5,1, sin clipping. Efectos y cama sin voz: máximo -31,1 (31,5 s).
- **Voz contra resto:** mediana 22,3 LU. El mínimo de 7,4 está en **9,0 s** y no es un problema: es la cola de "menos" (voz ya en -25,7) contra la pinza de 9,00. Es el único tramo por debajo de 13 LU.
- Voces parejas: máximos entre -10,9 y -12,9 LUFS.
- **Empalmes:** sin clics ni saltos en las 25 voces ni en el cartel. Los tres avisos del detector (6,04, 8,93 y 28,13 s) son ataques de voz y un chasquido de fondo, no cortes.
- **Coro "Está frío." (15,79):** la "t" de "está" queda alineada; "frío" entra con ~35 ms de diferencia entre los dos. Se lee como coro. (La nota dice que se alinea en la "f": es en la "t"; da igual.)
- **Pausas de remate sin voz:** ~0,78 s de plano + 1,06 del cruce antes del coro; 0,58 antes de "De irse."; 0,68 antes de "De irme.". Bien.
- Burbujas: entran 0,04 s antes del audio de cada voz; ninguna adelanta el remate.
- **"De irse." cae:** sube a 259 Hz en "ir" y baja a 112. **"De irme." cae:** 145 plano, pico de 234 en "me" y baja a ~91-98. No termina subiendo, como temía la nota.
- "¿Y? ¿A punto?" (16,98) sube hasta 324 Hz: pregunta clara.
- "oyó:" contra guion: sin frases cambiadas. Cierre 2,82 s.

## MEDIA
**M1 · 5,34 "¿A punto de qué?" (Raúl) y 45,91 (Fabián): las dos bajan como una afirmación.**
Raúl: 301 Hz en "punto", 121→99 en "de", "qué" en 87→79 y ~6 dB más bajo. Es el mismo dibujo que su "A punto." de 44,52 (que también termina en ~75). Fabián: 303 → 118, "qué" en 147→~102. Una pregunta con "qué" puede bajar en rioplatense, pero acá "qué" es la palabra del chiste y queda en el piso.
Arreglo: r5 = toma `05-raul-a` (ya grabada y medida): "qué" sube de 187 a 223 Hz, y dura 0,2 s menos; el STT no le oyó la "A", pero en la onda está, a -17 dB. Para f25 no sirve la otra toma (`25-fabian-b`: 128→110, también baja): regenerar solo esa frase, pidiendo que suba en "qué", y medirla una vez.

**M2 · 26,21 y 28,15: los dos toques, que son la solución, no se oyen.**
La voz ("A punto.") arranca 0,04 s ANTES del toque y tapa el clic y el "ding" del tilde (~20-25 dB por debajo). Además la mano cubre la burbuja hasta ~26,5.
Arreglo: `T.w14 = T.toc1 + 0.28` y `T.s15 = T.toc2 + 0.28`, con el ding en +0,12. Queda toque, tilde, "A punto.", y se arreglan sonido y burbuja a la vez.

**M3 · 15,1 / 18,1 / 47,0: el corte seco de la música casi no se nota.**
Al cortar, el fondo baja solo ~7, ~5 y ~4 dB, y antes ya estaba ~25-30 dB debajo de la voz: en un celular la música no se oye, así que tampoco se oye que para. En 18,1 y 47,0 además quedan brasas y salón al mismo nivel.
Arreglo: subir la música 4-5 dB mientras hablan (sobra margen: mediana 22 LU) y bajar salón y brasas ~6 dB dentro de las tres pausas. Verificar con `partes/pausas.py`: caída ≥ 10 dB; en los huecos sin voz seguir ≤ -31.

**M4 · 34,73-35,39: "Cada plato, a su silla" está 0,66 s.** Son cinco palabras, no se llega a leer.
Arreglo: que entre en `T.q3 + 0.1` (~0,9 s).

## BAJA
- **B1 · 18,70 "De irse.":** "De" está a -30 dB y "irse" a -12: en el celular puede oírse "irse". Subir los primeros 0,14 s de f12 unos 8 dB. (La burbuja lo cubre.)
- **B2 · 36,74-43,20:** 6,5 s con el mismo encuadre de la mesa. Hay cuatro burbujas y miradas, no está muerto, pero es el plano más largo. Un push-in en "Eso está crudo." (39,95) alcanza.
- **B3 · 3,85-8,90:** 5 s con el mismo encuadre. Un push-in suave desde 6,6.
- **B4 · 24,1:** el círculo se abre mientras el narrador todavía dice "tarde" (termina ~24,25). Correrlo 0,1 s.
- **B5 · 24,33-25,01:** "Otro sábado, 21:40." dura 0,66 s y es lo que avisa que cambió el día. Mantenerlo ~0,3 s más o adelantarlo sobre el círculo.
- **B6 · 34,2-37,1:** 2,9 s sin voz, el hueco más largo. Se sostiene por el inserto; ver recorte.

## Dónde se aburre alguien y qué recortar
El riesgo está en **26,8-37,1**: tres huecos sin voz (1,3 + 2,2 + 2,9 s) justo después del cartel. La parte 1 y el final (43-49) andan bien.

| dónde | cambio | ahorro |
|---|---|---|
| 2,05-2,61 | pausa antes de "Son iguales." 0,56 → 0,42 | 0,14 |
| 5,34 | r5 = toma a | 0,20 |
| 8,90-9,68 | `r7` 0,78 → 0,62 | 0,16 |
| 26,83-27,25 | antes del barrido 0,42 → 0,25 | 0,17 |
| 27,25-28,15 | barrido a toque 0,90 → 0,72 | 0,18 |
| 28,70-29,12 | después de "A punto." 0,42 → 0,25 | 0,17 |
| 32,67-33,01 | antes de "Son distintos." 0,34 → 0,16 | 0,18 |
| 36,74-37,10 | antes de "A punto." 0,36 → 0,20 | 0,16 |
| 42,68-43,20 | sonrisa de Fabián 0,52 → 0,32 | 0,20 |

Total ~1,55 s; M2 suma ~0,65: queda en **~51,0 s**. Para bajar de 50 habría que tocar la plata (19,65-21,91) o el pedido con foto (30,91-32,67), y no lo recomiendo: hay que leerlos. No recortar las tres pausas de remate.
