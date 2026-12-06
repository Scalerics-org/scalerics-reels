# tienda-carrito · revisión de SONIDO Y RITMO · ronda 2

Revisor independiente (no lo construí). Material: `renders/tienda-carrito-final.mp4` (49,07 s). Stems regenerados con
`MEDIR=1 node gen.mjs` en una COPIA del proyecto (scratchpad); la `mezcla.wav` resultante es idéntica byte a byte a la
del reel. En el reel solo se escribió este informe.

## Medidas (MP4 final)
| medida | valor | vara | estado |
|---|---|---|---|
| Integrado | -14,0 LUFS | -14 | OK |
| True peak | -4,5 dBTP (astats -4,58 dBFS) | ≤ -1,5 | OK |
| Clipping | ninguno | 0 | OK |
| LRA | 2,5 LU | - | OK |
| Voz sobre resto (tramos 0,5 s, `medir.py`) | mínimo +1,7 en 23,0 (artefacto, ver 1); todos los demás tramos con voz real ≥ +13,9 LU | ≥ 6 | OK |
| Efectos sin voz (`medir-sfx.py` sobre el MP4 **y** sobre `mezcla.wav`) | **-30,6 en 37,5 · -30,7 en 38,0**; después -31,2 (28,0), -32,0 (27,5) | ≤ -31 | **NO (0,4 dB)** ver 2 |
| Cierre (QC) | 46,03 → 49,03 = 3,00 s; la voz termina 48,79 (0,24 s de aire) | ≤ 3 s | OK |
| Pausa antes de "Ni idea." | 0,43 s (-40 dB) | 0,35-0,6 | OK |
| Pausa antes de "Esos vuelven para Carnaval." | 0,40 s | 0,35-0,6 | OK |
| Pausa antes de "Volvieron hoy." | 0,49 s | 0,35-0,6 | OK |
| Pausa antes de "Graciela, Lucía, Rodrigo…" | 0,35 s | 0,35-0,6 | OK |
| Pausa antes de "¿Para la del año que viene?" | 0,59 s (-45 dB; era 0,63 en r1), cama a -44,7 | ≥ 0,6 (plan) | límite, ver 4 |
| Pausa después del remate | 0,56 s | ≥ 0,4 | OK |

## Puntos de r1
| r1 | estado |
|---|---|
| 1 · 31,0 s +5,8 LU (artefacto) | ya no aparece |
| 2 · "veintidós" / "Carnaval" pegados | **resuelto** (0,40 s) |
| 3 · "Carnaval?" / "Volvieron hoy." pegados | **resuelto** (0,49 s, con corte al inserto de la tablet) |
| 4 · "Ni idea." pegado | **resuelto** (0,43 s) |
| 5 · "Graciela, Lucía, Rodrigo" pegado | **resuelto** (0,35 s) |
| 6 · Mica tapada en el cuadro 0 | **resuelto**: Mica entera empujando el carrito, globo con la cola hacia ella; ahora las rueditas se ven |
| 7 · cierre 3,04 s sin aire | **resuelto** (3,00 s, 0,24 s de aire) |
| 8 · inserto del carrito quieto 3,8 s | **resuelto**: freidora → copas → total/botón resaltados con cada toque (≈ 5,5 / 6,4 / 7,4) |
| 9 · chat quieto 3,5 s | **resuelto**: se resalta "Envío a Montevideo: $ 190 · Llega el viernes 18" en "¡Justo!" |
| 10 · carritos que salen sin verse | **resuelto**: plano general nuevo, los carritos salen rodando hacia cámara (33,9-36,3), una ruedita + un golpe metálico por carrito, sin pops |
| 11 · empujón final | mejor (Q5p 45,18-46,03); sigue corto y en plano cerrado (ver 6) |
| 12 · ding de 9 → 11 sin número | **resuelto**: inserto "Recuperados 11 ✓ de 23" + rótulo "9 → 11" |
| 13 · g5 sin "Pao" | **probablemente resuelto**: nueva toma 11-graciela-a. El STT del primer segundo de la toma oye "Pao sigo": el "Pao" está; "sigo" es el "llegó" con sheísmo (pasa en las tomas a y c). Confirmar al oído |
| 14 · cama muy baja | mejora chica (SFX +3 dB); con voz el resto sigue ~20 LU abajo. No bloquea |

## Defectos de esta ronda

1. **23,0 s · NO es un problema real (artefacto de ventana) · +1,7 LU.** Desglose cada 0,1 s: la voz cae -13,7 (22,4) →
   -22,2 (22,9) → -34,2 (23,0) → silencio; es la **cola del narrador del cartel** ("…más tarde", que termina ≈ 22,65), no el
   arranque de "¿Y el envío…?" como dice NOTAS (`g1c` entra recién en 23,74; entre 22,63 y 23,76 la voz está muda). En la
   ventana de 400 ms queda un resto de cola a -34 contra las teclas de los campos a -36. Mientras el narrador habla, el
   margen es +18,9 a +21,6 LU. **Sugerencia:** nada en la mezcla; corregir la explicación en NOTAS.

2. **37,6-38,1 s · gravedad MEDIA-BAJA · efectos sin voz -30,6 LUFS (techo -31).** Lo mide el propio `medir-sfx.py`, tanto en
   el MP4 como en `mezcla.wav`: el -31,2 que reporta el constructor no corresponde a esta mezcla. Momentánea: -32,2 (37,7) →
   -31,7 → **-30,6 (37,9)** → -30,7 (38,0) → -31,4 (38,1). Son las **9 cajitas de Q3m**: 9 pops cada 0,05 s
   (37,63-38,03) con el +2 dB del tramo `q3m-0,1 → q4`, más el whoosh. Cada pop respeta el techo por separado, pero en
   0,45 s se suman en un solo golpe de -30,6. **Sugerencia:** bajar esos pops 1,5 dB (techo -46/-47 en vez de -45/-46,
   o sacar `q3m` de la regla +2), o espaciarlos a 0,08 s. Volver a medir con `medir-sfx.py`.

3. **36,5 s · gravedad baja (dato, no sonido) · el contador muestra "Recuperados 1 ✓ · $ 2.900"** con el renglón de
   Graciela en $ 4.570. Los $ se interpolan aparte del contador y en ese cuadro no cierran. Pasárselo a arte/guion:
   que el $ avance por suma de renglones (4.570 → 6.860 → …) o que no se vea un número intermedio incoherente.

4. **14,79-15,39 s · gravedad baja · la pausa del remate quedó en 0,59 s** (-45 dB; en r1 era 0,63). El plan pide mínimo
   0,6 s. Funciona igual (cama a -44,7 LUFS, corte al primer plano en 15,22), pero está 10 ms debajo del mínimo
   escrito. **Sugerencia:** `pa3` +0,05 s.

5. **Para escuchar · gravedad baja.** `g5` (38,5 s): confirmar "¡Pao, llegó!" (ver r1-13). `pa8` con atempo 1,2: el STT lo
   oye entero ("comentá carrito y te mando cómo funciona para tu tienda"); confirmar que no suene acelerado/ardilla.

6. **45,18-46,03 s · gravedad baja · el empujón.** Plano cerrado de Mica en el carrito, el carrito apenas se mueve en 0,85 s,
   con 0,8 s de rueditas; además Mica queda cortada arriba (la frente fuera de cuadro, eso es de arte). Se entiende,
   pero el sonido promete más movimiento del que se ve.

## Duración (49,07 s): recortes baratos
Tramos sin voz y lo que se puede sacar sin tocar los remates ni las pausas medidas:
- **Q3m, las 9 cajitas (36,74-38,51, 1,77 s sin voz):** el plano de las cajitas (37,48-38,38) es el más chato del reel y
  repite lo que ya dijo el contador. Acortarlo a ~0,4 s o fundirlo con el final del inserto: **-0,5 s** (además arregla el
  punto 2 si se sacan pops).
- **Q1, campos que se llenan (22,63-23,76, 1,12 s sin voz):** las teclas y el ✓ entran en 0,7 s: **-0,3 / -0,4 s**.
- **Q5p, el empujón (44,85-46,07, 1,22 s sin voz):** **-0,3 s** (o dejarlo, si arte lo hace más visible).
- **Q2, 22:40 (26,91-28,66, 1,76 s sin voz):** hay que leer el mensaje; como mucho **-0,2 s**.
- No recortar: la pausa del remate, P2b (bisagra del cartelito, 0,85 s), el cartel (2,3 s) ni el cierre.
Total barato: **~1,2-1,4 s → ~47,7 s**, todo en la parte 2 (sigue en ~52 %).

## Lo que está bien
Medidas finales con margen. Las cuatro pausas entre parlamentos ahora están en 0,35-0,49 s y los dos remates respiran.
Los SFX coinciden con lo que se ve (carritos que salen rodando, toques que resaltan, ding con el 11 en pantalla). Ninguna
escena pasa 3 s sin un cambio. El cierre dura exactamente 3,0 s y tiene aire al final.

## Resumen de gravedad
Alta: ninguna. Media-baja: 2 (techo de efectos pasado por 0,4 dB en las cajitas, 37,9 s). Baja: 3, 4, 5, 6.
El 1 (23,0 s) es un artefacto de la medición.
