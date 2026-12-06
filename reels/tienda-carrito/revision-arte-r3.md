# tienda-carrito · revisión de arte r3 (última) · renders/tienda-carrito-final.mp4, 48,38 s

Método: cuadros cada 0,25 s (`renders/qa-arte-r3/hoja00-12.png`), cuadro por cuadro ±0,3 s en los 28 cortes (`cut/c_<t>.png`,
`cut/g0-g9.png`), selección por número de cuadro en las zonas críticas (`cut/rueda.png`, `cut/rueda2.png`, `cut/tablet.png`,
`cut/q3m.png`) y recortes a tamaño completo (`lentes.png`, `c_chk.png`, `f1113.png`). Rutas relativas a
`reels/tienda-carrito/renders/qa-arte-r3/`.

**Veredicto: QUEDA 1 ALTO → no se entrega así.** Es un arreglo chico (ver A1).

## Los 3 altos de r2
| r2 | estado |
|---|---|
| A1 barra en el lente de Graciela | **RESUELTO.** Sin puente ni patilla, los dos lentes limpios en 10,0 · 26,7 · 39,3 (`lentes.png`). |
| A2 cajas flotando / carritos atravesando vecinos | **RESUELTO.** Las cajas van dentro del canasto y se mueven con el carrito (`cut/rueda.png`, `cut/rueda2.png`). Los carritos salen por el pasillo hacia cámara sin cruzarse con las filas. |
| A3 placa verde delante de la tablet (36,08-37,03) | **Resuelto en la tablet** (1083-1110 limpios, `cut/tablet.png`), **pero el defecto se pasó al plano siguiente:** ver A1. |

## Gravedad ALTA

A1. **37,03-37,23 (cuadros ~1110-1116), comienzo de Q3m (las cajitas en la mesa).** La manija verde de un carrito que sale, con su
    tubo gris, cruza pegada a la cámara: primero como una franja verde que ocupa todo el ancho (1110-1112) y después como un
    tubo gigante en la esquina de abajo (1113-1116). Es la misma intrusión de r2, que ahora cae en el corte siguiente.
    Cuadros: `cut/q3m.png` (cuadros 3-5), `f1113.png`, `cut/tablet.png` (31-33).
    Arreglo: esconder (visible=false) los carritos que salen desde 36,08 hasta el final de Q3m, o que terminen su recorrido antes
    de 36,0.

## Gravedad MEDIA

M1. **17,2-22,8 · 42,0-45,3 · sigue de r1/r2.** El chaleco crema de Mica todavía tiene los bordes de los hombros dentados o
    rasgados (se ve como tela rota). `c_chk.png` (izquierda, 18,7). Arreglo: escala 1,02-1,03 del chaleco sobre el torso o
    bisel en los bordes.
M2. **37,03-37,98 (Q3m) · sigue.** El plano es mejor (la mesa llena el cuadro), pero se apilan unas 20-24 cajitas, no 9; no cuadra
    con "9 de 23". `cut/q3m.png`. Arreglo: exactamente 9.
M3. **26,7-31,2 y 37,98-40,6 · sigue.** Graciela con las cejas en V (cara de enojada) cuando le llega el carrito, al decir "¡Justo!
    Eso iba a preguntar." y en "¡Pao, llegó! Y es para Navidad.". `hoja06.png`, `hoja09.png`. Arreglo: cejas curvas y arriba.

## Gravedad BAJA
B1. **17,2-22,8 y 43,37-44,73.** Los globos de "Carnaval" tapan parte de la frente de Mica (en 43,4-44,7 el globo "¿Y los de
    Carnaval?" pisa la frente de Paola). `cut/g3.png`, `cut/g8.png`.
B2. **5,25-9,04 (3,8 s).** El inserto del carrito pasa los 3 s; los resaltados escalonados lo mantienen vivo, se acepta.
B3. **11,56-14,2 · 17-23 · 40,6-42,0.** El cartel "CASA PAO · IMPORTADOS" queda cortado por los bordes.
B4. **11,9-12,0.** El chip "26 de diciembre, 11:00." se funde sobre las letras del cartel. `hoja02.png`.
B5. **10,88-11,56.** En P2b el frente de la caja de copas se lee "S T D  6 CO AS" porque la rejilla tapa letras (el
    cartelito "Invitado $ 4.380" y "FREIDORA DE AIRE" sí se leen: el vínculo con Graciela quedó resuelto). `hoja02.png`.
B6. **36,08-36,3.** La tablet arranca en "0 de 23" con el 60 % de abajo vacío unos 0,25 s antes de que corra el contador.
B7. **4,55-11 · 22,8-31.** La falda de Graciela sigue siendo un bloque con textura zigzag.

## Resuelto en r3 (además de los altos)
P2b con la caja "FREIDORA DE AIRE" y el cartelito legible · cartelito "Graciela · Pagado ✓" en Q3 (antes "In ita o") · el panel
verde liso del frente del carrito ya no está · Mica empujada (44,73-45,33) con la cara entera · nada de "Terminar mi compra"
fantasma bajo "Pagado" · las manos de Mica sobre la manija en P1 · el contador 0 → 9 sin tapas. Sin errores de ortografía, sin
cuadros negros en los cortes, textos importantes ≥ 36 px y el cierre limpio.

## Totales
ALTA 1 · MEDIA 3 · BAJA 7 · total 11
