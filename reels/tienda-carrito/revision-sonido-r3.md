# tienda-carrito · revisión de SONIDO Y RITMO · ronda 3 (última)

Revisor independiente. Material: `renders/tienda-carrito-final.mp4` (48,38 s; timeline 48,33 s). Stems regenerados con
`MEDIR=1 node gen.mjs` en una COPIA (scratchpad); la `mezcla.wav` resultante es idéntica byte a byte a la del reel.

## Medidas obligatorias (MP4 final)
| medida | valor | vara | estado |
|---|---|---|---|
| Integrado | -14,0 LUFS | -14 | OK |
| True peak | -3,8 dBTP (astats -3,89 dBFS) | ≤ -1,5 | OK |
| Clipping | ninguno | 0 | OK |
| LRA | 2,2 LU | - | OK |
| Voz sobre resto, tramos de 0,5 s (`medir.py`) | mínimo **+6,9 LU**; medida pareada cada 0,1 s: mínimo +6,0 (20,5 s, borde de entrada del narrador) | ≥ 6 | OK |
| Efectos sin voz (`medir-sfx.py`, MP4 y `mezcla.wav`) | máximo **-31,4** (27,5 s); 37,5 → -31,9; 37,0 → -32,2 | ≤ -31 | OK (coincide con el constructor) |
| Cierre | 45,33 → 48,33 = 3,00 s; la voz termina en 48,10 (0,24 s de aire) | ≤ 3 s | OK |
| Pausa antes de "¿Para la del año que viene?" | **0,64 s** (14,79 → 15,44, -45 dB) | ≥ 0,6 | OK |
| Pausa después del remate | 0,56 s | ≥ 0,4 | OK |
| Otras pausas | "Ni idea." 0,43 · "Esos vuelven…" 0,40 · "Volvieron hoy." 0,49 · "Graciela, Lucía…" 0,35 | 0,35-0,6 | OK |

## SFX pedidos
- **9 cajitas (Q3m 37,03-37,98):** pops cada 0,08 s, de 37,09 a 37,73, con techo -47/-48. El tramo sin voz da -31,9 / -32,2.
  Ya no pasa el techo (en r2 daba -30,6). Resuelto.
- **Carritos que salen (33,63 →):** una ruedita (1,0 s) + un golpe metálico por carrito, cada 0,4 s, de 33,78 a 37,48.
  Los primeros 6 suenan con los carritos en cuadro (plano general 33,6-36,0). **Gravedad baja:** los últimos tres
  (36,18 · 36,58 · 36,98, con golpes hasta 37,48) caen sobre el inserto de la tablet y el plano de las cajitas: suenan
  rueditas sin carritos a la vista, y se pisan con los ticks del contador y los pops de las cajitas. Está bajo
  (-45/-47) y no molesta mucho. Si se quiere fino: cada 0,3 s (como en r2) o cortar los 3 últimos en `T.q3i`.

## Nuevo, fuera de sonido pero de gravedad ALTA (para arte)
- **36,73-36,80 s (3 cuadros, 36,45 + 0,28 / 0,32 / 0,35) · un bloque verde tapa la mitad de arriba del inserto de la
  tablet** (el título "Casa Pao · Carritos" y el "Recuperados 9 / $ 26.100" quedan cubiertos por una forma verde oscura con
  degradé). Por el color y el momento, parece el paragolpes verde de uno de los carritos que salen "por abajo del cuadro"
  (el k = 7 arranca en 36,58) cruzando delante de la cámara del inserto. Es un parpadeo de un instante, pero se ve justo cuando
  el contador llega a 9 con el ding. Revisar en el cuadro: `ffmpeg -ss 36.75 -i renders/tienda-carrito-final.mp4
  -frames:v 1 x.png`. **Sugerencia:** esconder los carritos que salen (o terminar su salida) antes de `T.q3i`, o sacarlos
  del frustum de la cámara del inserto.

## Puntos de r2
| r2 | estado |
|---|---|
| 1 · 23,0 s (artefacto) | ya no aparece (mínimo +6,9) |
| 2 · cajitas -30,6 | **resuelto** (-31,9) |
| 3 · contador "1 · $ 2.900" incoherente | **resuelto**: el $ avanza con el número (3 · 8.350, 5 · 14.090, 6 · 18.470 … 9 · 26.100) |
| 4 · pausa del remate 0,59 | **resuelto** (0,64) |
| 5 · g5 y pa8 para escuchar | sin cambios: la transcripción las da completas (g5 "Pao" + "llegó" con sheísmo); falta escucharlas |
| 6 · empujón | sin cambios relevantes (Q5p 44,73-45,33) |

## Veredicto
**Sonido: nada alto ni medio. Pasa todas las medidas obligatorias.** Lo único de sonido es bajo: las rueditas de los
últimos 3 carritos suenan fuera de cuadro. **Queda un defecto ALTO de imagen** (el bloque verde de 36,73-36,80 s) que
tiene que mirar el director de arte antes de entregar.
