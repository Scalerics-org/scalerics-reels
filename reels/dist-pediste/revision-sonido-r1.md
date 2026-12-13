# dist-pediste · revisión de SONIDO Y RITMO · ronda 1

Sobre `renders/r1/dist-pediste-final.mp4` (48,2 s). Los stems de `assets/audio/` eran de las 12:45 y la mezcla de las
13:14, así que los regeneré en una COPIA del reel en el scratchpad (`MEDIR=1 node gen.mjs`): la `mezcla.wav` que salió
es idéntica byte a byte a la del repo, o sea que los stems medidos corresponden a lo renderizado. En el repo no se tocó
nada. Herramientas: ffmpeg (ebur128 con peak=true, astats, silencedetect), `medir.py`, `medir-sfx.py`, una tabla de
cada sonido con su nivel final estimado (techo + bus + ganancia), loudness por línea en el mp4 final, hojas de cuadros
cada 0,5 s y tiras cada 0,25 s en P1, P5 y Q4, y STT de Google **sin sesgo de frases** (es-UY y es-AR, 3 alternativas,
0,6 s de silencio alrededor) sobre las 18 voces de `assets/voice/` y las tomas alternativas de `partes/rec/`.

## Medidas (cumple)
| | medido | meta |
|---|---|---|
| Integrado final | **-14,1 LUFS** | -14 |
| True peak | **-3,5 dBTP** (astats: pico -4,0 dBFS, 2 muestras, flat factor 0) | ≤ -1,5, sin clipping |
| LRA | 4,3 LU | |
| Voz sobre el resto (tramos de 0,5 s, ventanas pareadas) | mínimo **+14,9 LU**, mediana +24,6 | ≥ 6 LU |
| Máximo en tramos sin voz (`medir-sfx.py` sobre el mp4) | **-32,5 LUFS** (34,5 s) | techo -31 |
| Cada efecto (estimado en el final) | entre -36 y -48 LUFS momentáneos; la cama, -25 a -27 sin agacharse | ≤ -31 |

El "oyó:" sin sesgo coincide con el guion en las 18 voces (ver punto 9 para las dudosas). Ninguna toma perdió una
frase entera.

Pausas medidas en el stem de voz (silencios ≥ 0,15 s a -45 dB):
- Después de "Pensé que pedía Darío." (triángulo): 9,44-11,43 = **1,98 s** (0,75 s de triángulo + el montaje). Bien.
- Antes de "Quince empleados. Y el stock lo lleva Héctor.": 13,16-13,76 = **0,60 s**. Justo en la meta.
- Antes de "No. Es un equipo.": 20,02-20,56 = **0,54 s** (meta ≥ 0,6). Y adentro, entre "No." y "Es un equipo.":
  21,09-21,30 = **0,21 s**. Ver punto 2.

## Defectos

### Gravedad ALTA
Ninguno.

### Gravedad MEDIA
1. **0,0-48,2 · Duración 48,2 s**: pasa el tope duro del plan (48 s) y el "hasta ~45 s con diálogos" de CLAUDE.md.
   Recortes concretos, sin tocar ningún chiste (y devolviendo aire al remate del remate, punto 2):
   - **Q1, 24,40-26,04: 1,64 s sin voz** (vibra + entra el inserto). `T.r11` 0,5 s antes (el inserto se lee
     igual durante "¿Doscientos?") → **-0,5 s**.
   - **Q1 → Q2, 27,57-28,49: 0,92 s sin voz** después de "Dale". `T.q2` = `T.enviada + 0.25` → **-0,3 s**.
   - **Q3 panel mudo, 32,95-35,98: 3,03 s sin voz** (el tramo mudo más largo). El plan ya preveía bajar Q3 a 2,4 s;
     bajarlo a ~1,9 s (aceite ✓ y "recibida" más juntos) → **-0,55 s**.
   - **Q5, 41,06-41,75: 0,70 s** entre "Hay." / Pedido ✓ y "Quince empleados." → **-0,3 s**.
   - Total ≈ **-1,65 s**, +0,35 s del punto 2 → **~46,9 s**.
2. **20,02-21,30 · "No. Es un equipo." sin aire.** Es el remate del remate y está apurado por los dos lados: llega
   0,54 s después de "¿Es un error?" (plan: ≥ 0,6) y entre "No." y "Es un equipo." quedan **0,21 s** porque
   `procesar.sh` le sacó 0,45 s al silencio interno (`acorta r10 0 0.45`). El chiste necesita el beat después del
   "No.". Cambiar a `acorta r10 0 0.2` (queda ~0,45 s) y `T.r10` +0,1 s.
3. **20,55-22,2 · "No. Es un equipo." es la línea más baja del reel**: **-16,6 LUFS** integrados contra -13 / -13,3
   de "Pensé que pedía Darío." y "Quince empleados… Héctor." (antes del bus: -11,2 contra -6,4 a -8,7 del resto). Es
   resignado por diseño, pero es el remate: **+2,5 dB** a r10 (`voz("r10", T.r10, 1.5)`). Mismo caso, menor: "No hay."
   (4,77, -16,6) y "Hay." (40,52, -15,5): +1,5 dB a d3 y d15 (son palabras sueltas y son el contrapunto del callback).
4. **0,0-4,89 · El rollo que rueda no se oye.** Es la acción del cuadro 0 (se ve chico, abajo al centro, de 0,5 a
   4,5 s) y `bsb-rueditas` sale en ~-48 LUFS, debajo de la cama (-27, agachada a ~-31) y del viento (-32): enmascarado.
   El frenazo contra el zapato (`k-book_place_1`, 4,89, ~-41) apenas. Subir `rueda` a techo -40 y `golpecito` a -38
   en P1 (siguen dentro de la regla de -31), o bajar el viento -3 dB mientras rueda.
5. **39,24-40,44 · SFX del rollo que rueda y se frena (Q4) SIN rollo en cuadro.** En las tiras cada 0,25 s de
   38,5-41,5 el plano es el mismo general de P1 (Darío, Rubén, Nico, el camión al fondo): no aparece ningún rollo ni
   Darío frenándolo con el pie. El golpe en 40,44 (~-41) se oye sobre nada. O se ve el rollo (corte de 0,6 s al pie
   como en P1b, que además arregla el punto 7), o salen `rueda` y `golpecito` de Q4.
6. **16,74-18,74 · Marcha atrás de camión (`bsb-marcha-atras`) sin camión.** P5 muestra la montaña de fardos y las
   tres órdenes; no hay camión ni persiana en cuadro. Además `bsb-descarga` (16,89-20,2) queda en ~-48: inaudible. Lo
   que sí se ve y no suena: la grúa por la pila (solo un whoosh de -42) y el celular en altavoz de la papelera (no hay
   ring ni click de altavoz antes de "Rubén, tres pedidos iguales"; el plan pedía "Papelera · llamando" y no aparece en
   los cuadros). Sugerencia: sacar la marcha atrás (o mostrar el camión), un ring corto de altavoz (`ring`, techo -40,
   0,4 s) en ~16,95 antes de p9, y la descarga a techo -42 o fuera.
7. **Escenas de más de 3 s sin cambio de plano:**
   - **Q4, 35,73-41,59: 5,9 s** con el mismo plano general fijo (solo cambian las burbujas; el "Pedido ✓" entra en
     41,19). Es el callback del cuadro 0 a propósito, pero 5,9 s quieto es lo más largo del reel. Un corte al pie y al
     rollo en "Hay." (que justifica el SFX del punto 5) o un push-in lento.
   - **P1, 0,0-4,55: 4,55 s** con el mismo encuadre (Nico entra en el primer medio segundo). El plan tenía un inserto
     de 0,8 s del celular de Nico ("Súper Héctor · 20 fardos de papel") que no aparece en los cuadros: ponerlo en ~1,6
     (con `vibra`/pop) rompe el plano y da el dato.
   - **P4r, 13,27-16,79: 3,5 s** primer plano de Rubén. Un corte al contraplano de Nico y Darío en "Y el stock…"
     (~14,9) como pedía el plan ("mira a Nico y Darío").
   - Q1i 25,07-28,37 (3,3 s) y P5 16,79-20,09 (3,3 s) tienen cambios adentro (Aprobar, las órdenes, la grúa): OK.

### Gravedad BAJA
8. **44,72-48,2 · Cierre de 3,48 s** (vara 2,5-3). r17 sola dura 3,12 s (atempo 1,12), así que no baja de ~3,4 s
   sin tocar la voz: atempo 1,2 en r17 (~2,9 s) y cola final de 0,2 s → ~3,1 s. La tarjeta arranca sobre "Comentá"
   (45,1): bien.
9. **Tomas dudosas (STT sin sesgo; nadie las escuchó, confirmar al oído):**
   - **2,95 r2 "Darío, cargale veinte."** (02-ruben-a): las dos primeras lecturas son "carga levin" / "carga levité"
     (0,70); "cárgale 20" recién en la 3.ª (0,97). El "veinte" final sale débil o comido. **02-ruben-b** no es mejor
     ("carga l20", "carga lu20"). Si al oído "veinte" no se entiende: regenerar 02 pidiendo "veinte" claro y sin
     atempo (hoy 1,12). Se oye dos veces (P1 y Q4), por eso importa.
   - **13,74 r8 "…y el stock lo lleva Héctor."** (08-ruben-c): "el stock" está bien, pero con el atempo 1,12 la
     confianza cae (0,71, alternativas "el establo", "lo lleva esto") contra 0,87 de la misma toma cruda. Todas las
     tomas meten un "lo lleva **a** Héctor" (unión de vocales, aceptable). Bajar el atempo de r8 a 1,05.
   - **11,41 h7 "¿sabías…?"** (07-hector-b): primera lectura "sabía" (0,83). **07-hector-a** da "sabías" limpio
     (0,90) pero dura 0,55 s más. Aceptable como está; si sobra tiempo, la a.
   - **31,28 r14 "Pidió este."**: "pidió este" (0,92) en la 1.ª; la 2.ª es "esté", nunca "esto". OK. (14-ruben-b
     peor: "yo dije Messi".)
   - **5,57 r4 "¿No pediste?"**: "no pediste" (0,83). OK. **6,71 d5 / 29,99 d13 "pedías"**: "pensé que pedía vos"
     (0,84-0,85), la "s" se pierde en la unión con "vos" (normal). OK. **8,14 n6**: "pedí a Darío" / "pedía Darío",
     igual al oído.
   - **26,02 r11 "¿Doscientos? Dale."**: "doscientos Dale" (0,84). OK.
   - **40,52 d15 "Hay."**: "hay" (0,60) / "ahí" (0,83) / "ay". Todas las tomas igual de ambiguas (15-dario-d muda).
     Con la burbuja "Hay." se entiende; OK.
   - **44,8 r17 "Comentá"**: el STT escribe "comentar", señal de la sílaba final marcada (aguda): OK. "reponer" claro.
10. **2,85-2,95 · Rubén pisa a Nico**: entre el final de "…de papel." y "Darío," quedan ~0,1 s (sin silencio ≥ 0,15).
    Suena encimado; +0,15 s a `T.r2` (se compensa con lo del punto 1).
11. **Mezcla limitada en -4,4 dBFS.** El limitador final (`alimiter=limit=0.6`) deja el pico en -3,5 dBTP con -14
    integrado; hay ~2 dB de margen sin usar (meta -1,5) y LRA 4,3. No hay clipping ni bombeo; no bloquea. Subir el
    `limit` a ~0,75 daría algo más de aire a las voces.
12. **Efectos de cámara casi inaudibles**: los whoosh cortos de los cortes salen en -45 a -48, los pasos en -46.
    Bien como textura; si se quiere que el corte al primer plano del rollo (4,52) y la grúa (9,46) se sientan, techo
    -42.

## Veredicto
**Pasa con correcciones** (ninguna ALTA): la mezcla cumple todas las medidas y la voz manda con mucho margen. Lo que
hay que arreglar es de ritmo y de coherencia imagen-sonido: el remate del remate apurado y bajo (2 y 3), los SFX que
no se oyen o suenan sobre nada (4, 5, 6), los planos quietos largos (7) y recortar ~1,6 s (1). Antes de entregar,
alguien tiene que escuchar r2 ("cargale veinte"), que es la única toma con riesgo real de no entenderse.
