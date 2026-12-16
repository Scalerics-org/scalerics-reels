# dist-inventario · revisión de sonido y ritmo · ronda 1 (16-12)

Revisor independiente. No se tocó nada, no se corrió tiempos.mjs ni Chrome. Medido sobre `assets/audio/mezcla.wav`,
`stem-voz.wav` y `stem-resto.wav` (ffmpeg ebur128/astats + python propio por tramos de 0,5 s, además de medir.py y
medir-sfx.py). **`renders/dist-inventario-final.mp4` todavía no existía al terminar** (render-r1.log vacío): falta medir el MP4.

## Mediciones
| Qué | Valor | Vara | |
|---|---|---|---|
| Integrado mezcla.wav | −14,1 LUFS (paso10 le suma +0,1 dB lineal) | −14 | ok |
| True peak | −1,9 dBTP (sample peak −2,5; limitador a 0,75) | ≤ −1,5 | ok (margen 0,4 antes del AAC) |
| Clipping | flat factor 0, ningún sample en 0 dBFS | 0 | ok |
| LRA | 4,6 LU | | ok |
| Voz − resto por tramo 0,5 s (mediana de voz vs máximo del resto) | mínimo +6,4 con voz real (4,5 s, cola de n2); típico +18 a +33 | ≥ 6 | ok |
| Tramos con < 6 | 26,0 s (+5,2) y 35,5 s (+5,6): son la cola de r10 y el ataque de c6b (voz mediana −25/−27, no es habla) | | no es defecto |
| medir.py (ventanas pareadas) | mínimo +8,6, mediana +25,0 | ≥ 6 | ok |
| SFX/cama sin voz (medir-sfx.py) | máximo −31,2 LUFS (35,0 s); 34,5 s −31,3; 9,5 s −31,6 | ≤ −31 | ok, **al filo** |
| Duración | 48,0 s | ~45 s con diálogos (CLAUDE.md), ~30 s el formato completo (8d) | ver defecto 3 |

Nivel por línea en la mezcla (integrado del tramo): Nico n2/n2b/n8 −11,9 · Darío d3 −14,4 · d11 −13,4 · Rubén −12,7 a
−14,2 · contador (teléfono) −15,4 · narrador del cartel −13,0.

## "Oyó:" de las tomas elegidas (de partes/rec/medidas.tsv, sin volver a medir)
Todas coinciden con el guion salvo diferencias de STT sin importancia ("cuarenta y 1", "palet", "re contamos",
"tres es así recuenten" por "¿Tres? Esas sí: recuenten.", "a las 9:00"). Dos para escuchar:
- **05 "Recuenten."** (r5 = 05-ruben-a, el STT oye "recuente"; las 6 tomas dan recuente/recuerden/frecuente). Análisis
  acústico de r5 (energía y cruces por cero cada 20 ms): "re-CUEN" (nasal 0,58-0,72) · cierre de la t 0,74-0,76 · "e"
  0,78-0,90 · **cola nasal de baja frecuencia 0,92-1,06 (−25 a −37 dB)**, el mismo dibujo que el "recuenten" de 13-ruben-c,
  que el STT sí oye entero. O sea: la ene final parece estar, pero débil y el archivo termina a −37 dB (1,076 s) con el
  fundido de 0,04 s encima: puede sonar "recuente". Ver defecto 2.
- **17 "Comentá"**: el STT escribe "Comenta" (sin tilde, como siempre). No se puede saber por el texto si la toma
  acentúa co-men-TÁ (voseo) o co-MEN-ta. Escucharla; además va a ×1,26 (defecto 4).

## Defectos (segundo · gravedad · corrección)

1. **44,64-48,00 · media · cierre de 3,36 s (vara ≤ 3); la tarjeta "Comentá INVENTARIO" dura 3,08 s (44,92-48,0).**
   Sobran 0,3 s de cola después de la voz (r17 termina 47,69; `DUR = r17 + LEN + 0,3`). Corrección: en gen.mjs bajar la
   cola a ~0,1 s (`+ 0.1` en DUR) y arrancar r17 en `T.c + 0.02` y `T.palabra = T.r17 + 0.12`: cierre ≈ 3,1 s y tarjeta
   ≈ 2,9 s. Si hace falta llegar a 3,0 justo, cortar a C 0,1 s antes del final de "contadas." (la cola de r16 es aire).

2. **8,30-9,38 · media (riesgo) · "Recuenten." puede oírse "recuente".** Es la palabra que vuelve como callback en Q3
   ("Esas sí: recuenten."), tiene que sonar igual las dos veces. Corrección sin gastar STT: escuchar r5; si la ene no se
   oye, reemplazar r5 por la palabra "recuenten" recortada de 13-ruben-c (ya medida, el STT la oye entera; misma voz
   Algenib, en partes/rec/13-ruben-c.wav ≈ desde el final del "sí" hasta 2,80 s), o como mínimo sacar el fundido de 0,04 s
   de r5 (`fin: 0`) y dejar 0,05 s más de cola para que no se coma la nasal.

3. **todo el reel · media · 48,0 s**, por encima del ~45 s de CLAUDE.md para diálogos y del ~30 s del formato completo
   (8d). La parte 1 sola son 22,9 s. No es un error de mezcla, pero pesa en el visionado medio (stats: explotan los de
   ≥ 17 s de media). Candidatos para recortar sin tocar chistes: P2i (5,85-6,65, inserto mudo de 0,8 s: bajar a 0,6), el
   hueco 26,11-27,45 de la grúa Q1g (1,34 s sin voz: bajar a ~0,9), Q3b 34,30-35,94 (1,64 s sin voz: los ticks entran en
   1,2), y la cola de 0,3 s del final (defecto 1). Todo junto ≈ −1,3 s.

4. **44,70-47,69 · media · r17 (el CTA) a atempo 1,26.** Es mucho para la voz grave y cansada de Rubén: arriesga sonar
   apurado/metálico justo en la línea que pide la acción, y es la peor línea para que no se entienda "INVENTARIO".
   Corrección: bajar a ×1,15 (≈ 3,27 s) y compensar con los recortes del defecto 3 y la cola del defecto 1 (el cierre
   queda ≈ 3,3 s: entonces sí cortar a C sobre la cola de r16, o aceptar 3,2 con la tarjeta ≤ 3), o regenerar la toma
   pidiendo "rápido" (es audio nuevo: se mide una vez con medir-tomas.sh).

5. **3,53-5,79 · baja-media · Nico y Darío a distinto nivel en el mismo intercambio:** n2 −11,9 LUFS, d3 −14,4 (2,5 LU
   menos, aunque d3 ya va a +1 dB). "Treinta y ocho." / "Cuarenta y uno." es el dato del chiste: tienen que pesar igual.
   Corrección: d3 a +2,5 dB (o n2 a −1 y d3 a +2). Mismo criterio para n8 (−11,9) frente a r9 (−12,7): ok.

6. **35,82-39,78 · baja-media · plano Q4 (pantalla partida) de 3,96 s sin cambio de cámara** (vara ≤ 3 s). Pasan cosas
   (recibido 36,94, burbuja de Rubén 37,62) pero el encuadre es fijo. Corrección: un push-in corto en la mitad de abajo
   sobre "Ya te llegó." (37,62) o cortar la mitad de arriba a un inserto del monitor "recibido 11:41" en 36,94.

7. **34,50-35,50 · baja · huecos sin voz a −31,2/−31,3 LUFS, 0,2 LU del techo.** paso10.sh suma +0,1 dB y el AAC puede
   mover otro poco: en el MP4 puede quedar en −31,1. Corrección preventiva: ding de "Inventario cerrado" (T.cerrado) de
   −39 a −40 y noti de "Enviado" de −42 a −43. Medir el final con medir-sfx.py sobre el MP4.

8. **44,54 → 44,70 · baja · el remate final no respira:** "Y las galletitas, contadas." termina 44,54 y "Comentá" arranca
   44,70 (0,16 s, con corte de plano en el medio). El remate pisa el CTA. Si se recorta lo del defecto 3, dar 0,3-0,4 s
   entre r16 y r17 (con el plano del pallet "38 ✓" todavía en cuadro) y que el corte a C caiga en esa pausa.

9. **30,22 → 30,36 y 37,50 → 37,62 · baja · respuestas a 0,12-0,14 s** ("¿Recontamos?" / "No." y "Rubén, ¿y el
   inventario?" / "Ya te llegó."). Rápido es el chiste (contraste con la pausa de 0,66 s de P4), está bien; solo
   escucharlas para confirmar que no suenan encimadas. Sin cambio salvo que se oigan pegadas (entonces +0,1 s).

10. **SFX que faltan · baja:**
    - 20,5-22,1: Darío se lleva el paquete a la boca y come arriba del pallet (es el remate del remate) y no hay mordida
      ni crujido; solo k-plastico. No hay crunch en assets/sfx: uno CC0 real (anotar en fuentes.md), en ~22,05-22,1
      junto al stinger, techo −40.
    - 26,15-27,07 (Q1g): cada pasillo con una persona y su celular, solo se oyen pasos; un tick/clic suave de escaneo
      (k-tick-1 o click-soft a −46) en 1-2 de los que se ven escanear.
    - Las segundas frases de las burbujas dobles (r1 1,79 · r7 15,30 · r9 20,30 · r12 30,95 · r13 32,90 · r14 38,65 ·
      r16b 42,52) entran sin pop: opcional, pop a −48, o dejarlo (entran con m = 1, sin animación).
    - El rótulo "Compara solo..." (34,47) entra sin pop propio (queda tapado por los ticks: aceptable).
    Presentes y bien ubicados: persiana (bsb-cortina en Q5), lapiceras (P2 y los 4 tachones), planillas (papel ×2 en P1,
    page-turn en P2i, papel en P4t, volante que cae), reloj (tick en cada salto + reloj.wav de noche + chips), cúter
    (bsb-cinta 18,24 + solapas), celular que vibra/atiende (P4), escaneo (click + tick en Q2), "Coincide", ticks de las 3
    diferencias, dings, "Mandar" y "Enviado", recibido, glitch de la partida, cartel (whoosh + pops), tarjeta y línea
    chica (pop), stinger.

11. **8,20-8,26 · baja (visual de 2 cuadros) · parpadeo de burbuja:** la de "¿El mismo pallet?" se apaga en `T.r5 − 0,1`
    y la de "Recuenten." aparece en `T.r5 − 0,04`: 2 cuadros sin burbuja en el mismo plano, mismo personaje. Corrección:
    `di("r4", ..., T.r5 - 0.04, ...)` en tres.js.

12. **todo · observación · la cama queda ~22 LU debajo de la voz** (resto ≈ −30 vs voz ≈ −8 momentáneo): en el celular la
    música bajo los diálogos casi no se oye. Cumple la vara; si se quiere más "sonido de verdad", subir CAMA ~4 dB solo
    bajo voz (el margen sigue en ≥ +14) sin tocar los huecos.

## Burbujas contra la voz (tres.js, GL)
Todas entran 0,04 s antes de su voz y salen después de que termina (o con el corte de plano), sin cortes de palabra raros:
r1 en dos tiempos (corte 1,64 en el silencio real 1,34-1,66), r7 "Tengo cuatro." / "Elegí uno." (corte en el silencio
0,87-1,38), r9 en tres renglones a 62 px (la segunda parte aparece 20,30, la voz "Total" arranca 20,54: bien), r12, r13,
r14, r16 (r16a + r16b en Q5p, la voz "Y las galletitas" arranca 42,60). La burbuja del contador en Q4 queda 2,3 s después
de su voz (hasta 39,78) junto a la de Rubén: correcto en la partida. Ortografía de las burbujas: bien (Recuenten.,
¿Recontamos?, Elegí, Comentá). Tamaños ≥ 60 px.

## Pausas de remate
Antes de "Tengo cuatro.": 0,66 s (plan ≥ 0,6) ok · entre "Tengo cuatro." y "Elegí uno.": 0,50 s ok · antes de "Abrí una
de galletitas.": 0,76 s (plan ≥ 0,7) ok, con la cama casi afuera · "¿Tres?" / "Esas sí": 0,39 s ok · empalmes de r13
(−0,4 s) y r14 (−0,2 s) con acrossfade de 10 ms en el centro del silencio: sin palabras comidas.

## Planos (duración)
Todos ≤ 3 s salvo Q4 (3,96 s, defecto 6) y C (3,36 s, defecto 1). Los más largos: P2r 2,89 · P2 2,60 · P5d 2,57 · P4r
2,53 · Q3 2,51.

## Pendiente
Medir `renders/dist-inventario-final.mp4` cuando exista: integrado, true peak después del AAC (margen 0,4 dB),
medir-sfx.py sobre el MP4 (defecto 7) y que el audio no esté desfasado del video (paso10 toma el audio de mezcla.wav).
