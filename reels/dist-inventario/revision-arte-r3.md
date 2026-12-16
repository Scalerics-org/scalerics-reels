# dist-inventario · revisión de arte r3, final (sobre renders/dist-inventario-final.mp4, 45,467 s, 1080x1920, 30 fps, 1.364 cuadros)

El render es del 16-12 12:51-12:53, posterior a tres.js y tiempos3d.js (12:37): es el de la ronda 3. Solo ffmpeg, sin Chrome.
Material en `renders/qa-r3/`:
- `f/NNNN.png`: 182 cuadros cada 0,25 s (NNNN = t*4, 540 px).
- `sheets/hNNN.png`: hojas de 12 cuadros. El número rojo es el segundo × 100.
- `cortes/c<t>.png`: 18 cuadros seguidos (±0,3 s) alrededor de cada uno de los 27 cortes, agrupados en `cortes/g0..g8.png`.
- `big/`: tamaño real, recortes y comparaciones con r2.

Cortes (scene > 0,22): los mismos 27 de r2 (2,43 · 3,23 · 5,83 · 6,43 · 8,27 · 9,17 · 9,77 · 11,50 · 12,27 · 14,80 · 16,47 · 17,10 ·
18,60 · 20,90 · 22,50 · 24,20 · 25,00 · 26,17 · 26,90 · 28,03 · 29,90 · 32,33 · 33,60 · 37,57 · 39,33 · 40,23 · 42,50).
Revisé cuadro por cuadro alrededor de cada corte y no encontré:
- cuadros negros,
- texto fantasma,
- burbujas que asomen antes de tiempo,
- pops ni saltos de continuidad,
- geometría que atraviese personajes.

La ortografía está bien en todo lo que se ve.

**Veredicto: SE ENTREGA.** 0 ALTAS.
- Quedan corregidas M1, M2, M3 y M4, y las bajas B1, B3, B4, B5, B6 y B7.
- M5 queda casi resuelta: el monitor de Q3 solo toca el borde izquierdo con el bisel (baja).
- La corrección de P5 trajo una MEDIA nueva: la burbuja "Jefe, ¿y la cena?" tapa la boca y el bigote de Darío.
- Hay 3 bajas nuevas o que ya estaban.

Nada de esto rompe la lectura del chiste ni de la solución. La media nueva es un retoque barato y vale la pena si hay que volver a renderizar por otro motivo. Sola no justifica una ronda 4.

## Estado de lo de r2

| # | Defecto r2 | Estado | Prueba |
|---|---|---|---|
| M1 | P3, reloj cortado arriba | **CORREGIDO** | `big/B.png` (8,3 · 9,0): el aro entero con ~70 px de aire arriba. El rótulo "12 empleados · 17 horas" queda entre el reloj y el corcho sin pisar nada. El volante cae bien (`cortes/g1.png`). |
| M2 | P5, Nico y Rubén cortados por los bordes | **CORREGIDO, trae M6** | `big/D.png` (15,0 · 16,0): las dos caras dentro del cuadro y la caja "PASAR A LA PLANILLA · ENERO" se lee. Con el plano más abierto, la burbuja ahora tapa a Darío (M6). Comparación: `big/p5cmp.png` (izq. r2, der. r3). |
| M3 | Q1g, cabezas sueltas y la bandera cortada | **CORREGIDO** | `big/F.png` (24,3 · 24,9), `big/p5dcmp.png` (3.º y 4.º): "PASILLO B" entera todo el plano y Nico de 3/4 con el celular a la vista. Su rodete toca el borde derecho (B11, menor). |
| M4 | Q2, celular de canto | **CORREGIDO** | `big/G.png` (25,3 · 25,8), `cortes/g5.png`: se ve la pantalla ("Inventario 30/12 · Escaneado · Contaste 38"), el haz y el marco verde sobre la caja. |
| M5 | Q3, frente navy y monitor cortado | **CASI CORREGIDO (B10)** | `big/H.png`, `big/q3cmp.png` (1.º r2, 2.º r3): el frente baja a ~28 % y se lee el monitor entero salvo el bisel izquierdo. La "I" de "Inventario", la "P" de "Productos" y la "A" de "Aceite" tocan el borde (`big/q3left.png`). |
| B1 | Cuadro 0, Rubén chico | **CORREGIDO** | `big/A.png` (0,0), `big/q3cmp.png` (3.º r2, 4.º r3): Rubén más grande, "DISTRIBUIDORAS" libre y la escena ya en curso. |
| B2 | Rayas de banderas cortadas arriba | **SIGUE (no se tocó)** | P5d 18,6-20,9: "ASILLO B" y "PASIL" cortadas por los bordes laterales (`big/E.png`). Lo mismo pasaba en r2. Es fondo. |
| B3 | Empleado detrás de Rubén en P5d | **CORREGIDO** | `big/p5dcmp.png` (1.º r2, 2.º r3): ya no está. |
| B4 | Casas de afuera, bloques lisos | **CORREGIDO** | `big/J.png` (38,6 · 39,0): ventanas con marco crema. |
| B5 | Nico de espaldas en Q5 | **CORREGIDO** | `big/q5cmp.png` (izq. r2, der. r3): de 3/4, con ojo y boca visibles mientras habla. |
| B6 | La cinta no queda cortada | **CORREGIDO** | `big/p5b.png`, `big/p5b_open.png`: el cúter recorre la cinta. En 16,90 las solapas se abren con media cinta en cada borde. Es rápido (2 cuadros) pero se lee. |
| B7 | Cola de la burbuja del contador en la coronilla | **CORREGIDO** | `big/q4tail.png` (36,5): la punta apenas toca el borde de la cabeza, sin entrar. |
| B8 | "Ya te llegó." tapa medio "30" | Sigue, dejado a propósito | De acuerdo con dejarlo. |
| B9 | Cartel verde, texto chico del celular en P4r | Siguen, dejados a propósito | De acuerdo. |

## MEDIA nueva (no impide la entrega)

- **M6 · P5, la burbuja "Jefe, ¿y la cena?" tapa la mitad de abajo de la cara de Darío** · 15,05-16,45 ·
  `big/p5_dario.png`, `big/D.png`, `big/p5cmp.png`.
  - Al abrir el plano (fov 62), Darío, sentado arriba del pallet, quedó más chico y justo detrás de la burbuja.
  - Se le ven los ojos, pero la nariz, el bigote y la boca quedan bajo la burbuja.
  - En r2 la burbuja le pasaba por el pecho.
  - No habla en ese plano, así que se entiende, pero es "texto encima de una cara".
  - Corrección, cualquiera de estas: bajar la cámara (o subir a Darío) ~60-80 px para que su cara quede entera arriba de la burbuja; correr a Darío ~0,4 m a la derecha, fuera del ancho de la burbuja; o achicar la burbuja a dos líneas ("Jefe, / ¿y la cena?") para que termine antes de x ≈ 480.

## BAJAS

- **B10 (resto de M5)** · 29,90-32,33 · `big/q3left.png`: el bisel izquierdo del monitor queda fuera y la primera letra de
  "Inventario", "Productos" y "Aceite" toca el borde. Todo se lee. Corrección: correr la cámara o el target ~0,05 m a la izquierda.
  También se puede girar el monitor 3-4° hacia cámara.
- **B11 (nueva)** · 24,20-24,97 · `big/F.png`: el rodete y la espalda de Nico tocan el borde derecho. La cara y el celular se ven bien.
- **B12 (nueva)** · 14,80-16,45 · `big/p5_edges.png`: con el plano más abierto asoman, cortados por los bordes, dos
  empleados de fondo: uno detrás de Nico (pelo castaño, camisa clara) en x ≈ 0 y una cabeza detrás de Rubén en x ≈ 1.075.
  Es lo mismo que se sacó en P5c/P5d. Corrección: sacarlos de este plano o correrlos hacia adentro.
- **B13 (ya estaba en r2, no reportada)** · 37,57-39,33 · `big/q5floor.png`, `big/q5wide.png`: una cuña verde chillona
  entre las piernas de Rubén, a la altura de los tobillos. Parece la franja verde del pie del portón que asoma entre el
  pilar y el piso. Es mínima. Corrección: bajarle el verde o taparla con el pilar.
- **B2** sigue igual (banderas "PASILLO" cortadas por los bordes en P2r/P5d). Es fondo.

## Pasada completa: lo que está bien
- **Cuadro 0:** "DISTRIBUIDORAS" + "30 de diciembre, 7:00", el cartel "CERRADO POR INVENTARIO" y Rubén repartiendo planillas.
- **P1c:** corcho "CENA DE FIN DE AÑO · HOY 21:00".
- **P2/P2r:** 38 a la izquierda, 41 a la derecha.
- **P3/P3b:** los números se escriben y se tachan antes del corte.
- **P4/P4t/P4r:** llamada, "Rubén, ¿y el inventario?", "Tengo cuatro. Elegí uno.".
- **P5b-P5d:** cenital del cúter, Rubén con el cúter, Darío comiendo galletitas con la mano bajo el mentón (`big/dario.png`, no entra en la boca).
- **Cartel "Un sistema más tarde..."** con transición circular limpia.
- **Q1-Q2d:** escaneo, "Coincide", "¿Recontamos?" / "No. Coincide.".
- **Q3-Q3b:** tablero 3 → 0 diferencias, "Compara solo." y "Enviado al contador".
- **Q4:** pantalla partida; el contador recibe el inventario.
- **Q5-Q5p:** portón a las 12:00, "A las nueve.", "38 ✓ · Horas extra: $ 0".
- **Cierre:** "Comentá INVENTARIO" + "scalerics.com" hasta el último cuadro.
- Sin franjas vacías, sin texto blanco sobre fondo claro y sin texto de interfaz chico fuera del celular diegético de P4r.

## Veredicto
**SE ENTREGA.** No queda ningún defecto de gravedad alta. Lo que pidió r2 está corregido; M5 queda en un resto menor (B10). La única media es nueva (M6, la burbuja sobre la cara de Darío en P5) y no rompe la lectura. Si hay otro render por cualquier motivo, conviene arreglar M6 y B12, que son del mismo plano.
