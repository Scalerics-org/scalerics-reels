# ferreteria-cosito · revisión de arte r3 (FINAL, QA visual independiente sobre el MP4 definitivo)

Fuente: `renders/ferreteria-cosito-final.mp4` (53,0 s, 1080x1920, 30 fps, 1590 cuadros) y `portada.png`. Solo ffmpeg.
Método: un cuadro cada 0,25 s, otro cada 0,2 s en los planos sostenidos, 8 cuadros seguidos en cada corte, y TODOS los cuadros de 19,40-22,97,
33,50-35,33 y 25,73-26,50; recortes a tamaño real en `renders/qa-r3/z/`. Vistos: unos 717 de 1590, casi todos en miniatura de 225 px. No vistos:
intermedios de planos sostenidos (la diferencia cuadro a cuadro, medida en los 1590, no muestra saltos sueltos ahí). No se escuchó el audio.
Cuadro n = segundo x 30.

**Veredicto: 0 ALTAS, 0 MEDIAS, 7 BAJAS. Se entrega así.**

## ALTA
Ninguna.
## MEDIA
Ninguna.
## BAJA (ninguna frena la entrega)
| # | Segundo | Cuadros | Qué se ve | Qué debería verse |
|---|---|---|---|---|
| B1 | 19,83-20,07 | 595-602 | La mano de Gustavo se mete por detrás del frente de la 115, por el costado, y no por arriba (z/brazo.png) | Que entre por arriba |
| B2 | 33,80-33,93 | 1014-1018 | Nahuel ya tiene el flotador en la mano y recién ahí se abre la 115, sola, detrás de él (z/gav.png) | Gaveta ya abierta en el primer cuadro del plano |
| B3 | 33,73-35,00 | 1012-1050 | La muñeca de Nahuel termina en una bola más alta que los nudillos: la mano parece colgada del brazo (z/apoya.png) | Muñeca y puño en línea |
| B4 | 34,43 contra 34,56 | 1033-1037 | El flotador ya está quieto en el mostrador y el único pico de sonido cercano llega ~0,13 s después (medido, no oído) | Golpe en el contacto |
| B5 | 37,2-37,53 | 1116-1126 | Con el push-in, la válvula de bronce toca el borde izquierdo (z/ceja.png) | Aire a la izquierda |
| B6 | 41,53-41,75 | 1246-1252 | "cosi..." se escribe pegado arriba de la caja, porque ya reserva dos renglones | Centrado hasta que haga falta el segundo renglón |
| B7 | todo | - | Bordes dentados en cuello y solapas de Susana (modelo de siempre) | Bordes limpios |

## Empalmes (19,60 / 21,87 / 33,73 / 35,00)
- Los cuatro caen justo en cortes de plano: cuadros 588, 657, 1012 y 1051. Sin cuadro repetido, negro ni mezclado; el movimiento sigue desde el cuadro siguiente.
- Color y brillo contra el render original en las mismas zonas fijas: 0 a 3 niveles sobre 255 (mostrador 177/132/79 contra 175/132/78). No se ve.
- Fuera de los dos tramos el empalmado es igual al render original (PSNR mínimo 52,5 dB). Los cuadros casi quietos (19,40-19,57, 33,60-33,70) son la
  libreta y la ficha sostenidas, ya fuera de los tramos.
## Audio y video
- Video 53,000 s (1590 cuadros, sin saltos de tiempo); audio 53,013 s: 13 ms de más, el relleno del AAC. Los dos arrancan en 0.
- Desfase del audio del final contra el del render: 0 ms en 1, 19, 33 y 45 s. Las voces arrancan donde dice `tiempos3d.js`, antes y después de los empalmes.

## Estado de la r2 (0 ALTAS, 4 MEDIAS)
| r2 | Estado | Detalle |
|---|---|---|
| M1 mano de Gustavo sobre la dentista | Resuelta | Delante de ella solo hay guantes celestes |
| M2 Nahuel no agarraba el flotador | Resuelta | Puño cerrado en la varilla todo el plano; nada atraviesa la 115. Restan B2 y B3 |
| M3 aro clavado en Susana | Resuelta | Cuelga del antebrazo, delante de la campera |
| M4 Susana cortada en "para mi nieto" | Resuelta | Entera, con el aro en cuadro |

## Portada
Sin defectos. A 270 px se leen "FERRETERÍAS", "LUNES, 9:20." y "¿QUÉ COSO?" y se entienden las dos caras.
