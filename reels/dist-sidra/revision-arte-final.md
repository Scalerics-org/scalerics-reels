# dist-sidra · revisión de arte FINAL (sobre renders/dist-sidra-final.mp4, 50,77 s, después de la ronda 3)

Método: solo ffmpeg/python/node (sin Chrome). Hojas cada 0,25 s (h0-h8), cuadro por cuadro a 30 fps ±0,3 s en los 24
cortes de la tabla de la ronda 3 (c/cut_<t>.png, c/g0-g7.png), la órbita entera a 30 fps (full/orb.png 9,6-11,0), la grúa
entera (full/grua.png 15,73-16,6), recortes a tamaño completo de lo dudoso (full/). blackdetect: 0 cuadros negros.
Carpeta: /tmp/claude-0/-home-user-scalerics-reels/e9d2f830-263c-5d57-a3d4-840dc00d4528/scratchpad/arte-dist-sidra-final/

## ALTA
Ninguno.

## MEDIA
1. 19,50-22,43 s · P5, mitad de arriba (Súper Héctor) · la burbuja "Rubén, ¿y mi sidra?" y después "Conseguí en otro lado."
   tapa la cara de Héctor entera: solo asoman el borde de los anteojos y la cola de la burbuja se clava en la nariz. Es el
   que habla y es el remate ("Conseguí en otro lado"), y no se le ve la cara en 3 s. full/p5.png, full/p5face.png (20,5 y 21,8).
   Cambiar: cámara de arriba un poco más abierta/baja (Héctor más abajo en su mitad) o burbuja más arriba y más chata
   (hay lugar: el cartel SÚPER HÉCTOR ocupa solo los primeros ~120 px).
2. 41,69-46,53 s · Q5, mitad de abajo (oficina de Rubén) · dos mates a la vez: uno en la mano de Rubén y otro idéntico en el
   escritorio justo delante, encimados (bombillas paralelas). Se lee como objeto duplicado. full/mates.png (44,0), full/q5full.png.
   Cambiar: sacar el mate del escritorio en Q5 (o que Rubén no tenga el de la mano en este plano).

## BAJA
1. 30,25-31,06 s · Q1i · la burbuja "Héctor. Es tuyo." tapa el título del celular ("Sidra 6 × 750 ml"); lo importante (0 / Reservado ✓) se lee. full/q1i.png. Aceptable.
2. 9,77 / 10,30 / 10,80 s · P3o · cada cuarto de giro de la órbita se ve en solo 2-3 cuadros (látigo); MARTA (~0,4 s), HÉCTOR (~0,47 s) y GRACIELA (~0,45 s) quietos se leen bien a velocidad real. El último cuarto termina en la cara sin cartón (10,87-11,32) con el rótulo "1 pallet / 100 cajas"; se entiende. full/orb.png. Aceptable.
3. 41,7-46,5 s · Q5 abajo · el borde del monitor toca el borde izquierdo del cuadro; "Reservas de fiestas", "38" y "38 de 38" enteros y legibles. full/q5low.png. Aceptable.
4. 45,5-46,5 s · Q5 arriba · "Mandame dos cajas." sigue tapando "DISTRIBUIDORA" del camión (queda "…RUBÉN"). Aceptable (ya anotado).
5. 17,0-19,4 s · P4n · zona celeste lisa del portón arriba a la izquierda (~15 %). Aceptable.
6. portada.png · la curva de abajo del "¿" toca la "S" de SIDRA; "23 DE DICIEMBRE." blanco queda sobre el saco de Héctor pero se lee. Aceptable.

## Lo pedido para esta pasada
| Punto | Estado | Nota |
|---|---|---|
| Órbita recortada P3o | OK | MARTA 9,37-9,75, HÉCTOR 9,80-10,27, GRACIELA 10,33-10,77 quietos; los tres se leen a velocidad real (BAJA 2). |
| Grúa de P4 | OK | 15,73-16,58 cuadro a cuadro: pallet HÉCTOR, Rubén y Nico enteros, ningún plano atravesado; corte limpio a P4n. |
| Rótulo Q3i | OK | "Te avisa a tiempo, / no el 23" entra 37,57, legible, no tapa el celular. |
| "Cubierto: 300 de 300" | OK | 38,5-39,1, entero. |
| Reloj Q4/Q4m en 7:00 | OK | Q4m 40,0-41,7 en 7:00 (full/clock.png); en Q5 vuelve a 11:20. En Q4 (39,1-40,0) el reloj no está en cuadro. |
| Q5i | OK | "Sidra · 100 cajas", "En camino ✓", "Pan dulce × 2 cajas ✓", "Va en el camión ✓" enteros. |
| Panel Q5 con 38 | OK | "38 clientes / 1.240 cajas / 38 de 38 / Sin sidra 0" entero todo el plano (BAJA 3). Contador 0 → 38 en Q4m. |
| Chip P5 | OK | "23 de diciembre." en la mitad de abajo; "SÚPER HÉCTOR / AUTOSERVICIO" entero arriba. Nuevo: la burbuja tapa la cara (MEDIA 1). |
| Rótulo de la plata y cartel | OK | "Ventas perdidas: 200 cajas / $ 180.000" entra 23,7 al terminar "¿Te vendo?", ~1,1 s a la vista; cartel verde 24,8 con letras que rebotan e iris a Q1 en 26,7-26,9. |
| Cierre | OK | Tarjeta "Comentá RESERVA" entra 47,73 sobre la voz; línea chica "Lo que prometés, reservado con nombre · scalerics.com" desde 48,97 hasta el último cuadro. 3,09 s. |
| Lo que no se rompió | OK | Sin cuadros negros, sin texto fantasma, sin pops, nada atraviesa personajes, burbujas mueren con su plano; ortografía de burbujas, chips, rótulos, cartel, insertos y tarjeta correcta. |
| portada.png | OK | Héctor llenando la mitad de arriba, sello DISTRIBUIDORAS (y ~285-410), "23 DE DICIEMBRE." y "¿Y MI SIDRA?" entre y 1040 y 1590; todo dentro de 285-1635; sin texto del video. |

## Audio del MP4
- Integrado -14,1 LUFS, true peak -2,7 dBTP, LRA 6,7 LU. OK.
- Tramos de 0,5 s sin voz (93 ventanas, voces de assets/tiempos3d.js T+LEN con 50 ms de margen): todos ≤ -31 salvo dos de
  borde: 24,2-24,7 (-17,8: el whoosh del cartel arranca en 24,65, pegado al narrador de 24,8) y 41,2-41,7 (-29,6: la
  vibración del celular 41,49 justo antes de "Rubén, ¿y mi sidra?" 41,77). El resto ≤ -31,7. Aceptable.
- Sincro voz/burbuja (inicio de voz medido en el MP4 vs. entrada de la burbuja): "Darío, cargá…" 11,44 / 11,40; "De Graciela."
  14,99 / 14,93; "Esa es de Héctor…" 32,54 / 32,50; "Rubén, ¿y mi sidra?" (Q5) 41,79 / 41,73. Todas dentro de 60 ms. OK.

## Veredicto
**Se puede publicar.** Ningún ALTA. Dos MEDIA nuevas (no las marcó nadie antes, no son regresiones de la ronda 3): la cara de
Héctor tapada por su burbuja en P5 y el mate duplicado en la oficina de Q5. Arreglarlas mejora el reel, pero ninguna impide
publicar. Todo lo tocado en la ronda 3 quedó bien.
