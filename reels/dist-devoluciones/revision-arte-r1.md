# dist-devoluciones · revisión de arte r1 (QA visual sobre el MP4 final)

Fuente: `renders/dist-devoluciones-final.mp4` (49,0 s, 1080x1920, 30 fps). Sin Chrome.
Método: 196 cuadros cada 0,25 s (hojas `/tmp/claude-0/rev/dist-devoluciones-arte/h/h00..h16.png`), tiras cuadro a cuadro
(-0,2/+0,17 s) en los 30 cortes (`.../cortes/g0..g9.png`, `c<t>.png`), la caja de Darío a 15 fps (`.../cortes/caja.png`) y
cuadros completos de lo dudoso (`.../full/t*.png`, mosaicos `m1..m5.png`).

**Veredicto: no se entrega así.** 3 defectos de gravedad alta, 9 media y 8 baja.

## Alta

| # | Segundo | Defecto | Cuadro | Corrección |
|---|---|---|---|---|
| A1 | 6,21-8,48 (P3, todo el plano) | **Rubén sale con la cara marrón oscura**, los blancos de los ojos grises: contraluz del vidrio/ventana sin luz de frente. Parece otro personaje (en P1, P4 y el cierre es piel clara). Es el plano de la llamada de Graciela, 2,3 s. | full/t7.0.png, cortes/g1.png (fila 2-3) | Luz principal de frente / relleno en P3 (o sacar el contraluz fuerte); que la piel quede igual que en P1. Revisar también P5r (19,64-21,25), un poco más oscuro. |
| A2 | 17,44-19,64 (P5) y 41,58-44,45 (Q5) | **Las cabezas de Rubén y Héctor quedan pegadas**: la nariz/bigote de Rubén tapa la boca y media cara de Héctor justo mientras Héctor dice "Y en enero te devuelvo…"; se lee como una sola cabeza doble. Además Héctor no está "en la puerta, yéndose": está detrás del escritorio pegado a Rubén. En Q5 se repite igual (no hace nada distinto). | full/t17.75.png (en m2.png, 4.º), h05/h06, h13/h14 | Separar a los dos (Héctor en la puerta, a 1-1,5 m) o contraplano; que la boca del que habla se vea. |
| A3 | 5,09-22,6 (todo el rincón: P2, P3b, P3c, P4r, P5c) | El cartón dice **"DEVOLUCIONE"**: la S queda fuera del cartón (el texto desborda el borde derecho) en TODOS los planos. Es el objeto que explica el chiste y se lee como falta de ortografía. | full/t5.75.png (m1.png, 3.º), x21.27.png (m2.png) | Achicar la letra o ensanchar el cartón para que entre "DEVOLUCIONES" con margen. |

## Media

| # | Segundo | Defecto | Cuadro | Corrección |
|---|---|---|---|---|
| M1 | 8,48-9,50 (P3b "¿Las del rincón?") | Abajo, un **domo color piel desenfocado** ocupa el cuarto inferior (la nuca de Rubén en over-shoulder): se lee como un bulto/agujero raro, no como una cabeza. | full/t8.75.png (m3.png, 1.º) | Bajar la cámara/encuadrar el hombro y la oreja, o sacarlo de cuadro. |
| M2 | 5,09-5,45 (grúa P2) | La burbuja "Las del rincón." **viaja con la cámara** y se desliza hacia abajo sobre la cabeza de Rubén (en 5,25 parece que la dice Rubén); además el parante navy cruza la izquierda (anotado por el constructor) y el rincón queda chico con media pantalla de pared/piso vacíos. | cortes/g1.png (fila 1), full/t5.25.png | Apagar la burbuja antes de la grúa (o anclarla fija arriba); grúa que no pase por el marco. |
| M3 | 29,29-30,19 (Q2n) | **Fondo marrón liso** a pantalla completa (textura sin contenido) y el celular de Graciela flota solo, sin mano ni lugar. | full/t29.5.png (m4.png, 1.º) | Fondo del mostrador/rotisería desenfocado o la mano de Graciela agarrándolo. |
| M4 | 27,67-28,09 (Q1i "enviada") | La tarjeta verde "Devolución D-118 enviada" tapa la ficha pero **asoman restos del texto de abajo** ("Producto · cantidad", trozos de "Pan dulce 400 g ×12" y de "Foto ✓") y "el jueves" queda en una pastilla aparte, montada sobre el botón Enviar gris: parece un error de maquetación. | full/t27.75.png (m3.png, 4.º) | Que la confirmación reemplace toda la pantalla (o meter "La retira el chofer el jueves" dentro de la tarjeta). |
| M5 | 37,39-40,37 (Q4, callback) | **El rincón vacío no se lee** por el vidrio: se ve pared gris, una guirnalda y un hilo verde; ni la franja "DEVOLUCIONES" ni el estante "A MERMA / A LA VENTA". El callback visual del cuadro 0 se pierde. | full/t38.0.png (m4.png, 4.º), h12/h13 | Encuadre que muestre el rincón ordenado entre Rubén y el parante (o un inserto de 0,8 s del rincón vacío). |
| M6 | 31,19-37,39 (Q3/Q3d) | Darío **de espaldas, parado en el centro del cuadro** sin hacer nada visible: no se ve que ponga las 10 cajas ni las etiquetas "D-121 ✓". Nico cortado por el borde izquierdo y Rubén por el derecho todo el plano; cámara casi fija 6 s. | full/t33.0.png (m4.png, 3.º), h10-h12 | Darío de 3/4 poniendo cajas con etiqueta verde visible; abrir el plano o reencuadrar para que entren Nico y Rubén. |
| M7 | 40,37-41,58 (Q4i) | Celular de Héctor **flotando** sobre fondo gris liso, con un dedo suelto que entra por abajo sin mano que lo sostenga. | full/t40.75.png (m5.png, 1.º) | Mano que agarre el celular o fondo de la oficina. |
| M8 | 45,8-49,0 (cierre) | El "rincón ordenado" casi no está: una sola caja "D-121 A LA VENTA" chica a la derecha, la de "A MERMA" no se ve, la franja DEVOLUCIONES tapada por la tarjeta. Rubén es una cabeza sobre la tarjeta; el tercio de arriba es pared gris vacía. | full/t45.75.png, t46.5.png (m5.png) | Cámara más baja/cerca; estante con las dos cajas legibles detrás de la cabeza de Rubén. |
| M9 | 6,21-8,48 (P3) | La burbuja de Graciela (altavoz) tiene la cola apuntando a la cabeza de Rubén: parece que lo dice él. En 9,5-10,6 "Esas." apunta a la pila de cajas. | h02, h03 | Cola hacia el celular o burbuja "teléfono" sin cola / con ícono de altavoz. |

## Baja

| # | Segundo | Defecto | Cuadro | Corrección |
|---|---|---|---|---|
| B1 | 1,07-2,38 (P1i) | Arriba de la tira asoma un **cono rosado** (el dedo de Héctor) suelto, sin mano: parece una zanahoria flotando. | full/t1.5.png (m1.png, 1.º) | Sacarlo o que se vea la mano entera. |
| B2 | 0-1,07, 3,65-5,09 | Monitor de la cobranza cortado en el borde izquierdo (montos "2.000/3.000" mutilados). Confirmo, no molesta mucho. | full/t0.0.png | Correrlo o dejarlo afuera. |
| B3 | 13,07-13,96 | En el paneo la cabeza de Rubén pasa por delante de la de Nico (cara sobre cara 2-3 cuadros). | cortes/g3.png (fila 1-2) | Paneo que no cruce las cabezas. |
| B4 | 13,96 (P4d) | La burbuja "Hay. En el rincón." salta de abajo a arriba dentro del mismo plano (cuadros 0,07-0,10 de la tira). | cortes/g3.png (fila 3) | Una sola posición. |
| B5 | 24,29-26,48 (Q1) | Q1 apretado: la caja tapa medio cuerpo de Graciela y la burbuja le roza el pelo (confirmo; aceptable). La caja es gris, no kraft, y "×12" queda tapado por la cinta ("PAN DULCE 12"); no se ve aplastada. | full/t24.75.png | Caja kraft más abollada, etiqueta completa. |
| B6 | 30,19-31,19, 44,45-45,8 (monitor) | Calendario "DICIE… 2" cortado por el borde derecho; subtexto "Aceite ×12 · 10 cajas · mal enviado, sano" ~26 px. | full/t30.6.png | Calendario adentro o afuera; subtexto ≥ 32 px. |
| B7 | 26,48-28,09, 28,87-29,29 | Textos chicos de interfaz (~26-30 px): "Producto · cantidad", "Motivo", ítems "Pan dulce ×12 · 1". Lo importante (Roto/aplastado, 6 de 6, Enviar) sí se lee. | h08/h09 | Subir a ≥ 32 px. |
| B8 | 28,09-28,87 (Q2) | Plano general del chofer chico (un tercio de la altura), mitad de arriba toldo/pared. | h09 | Más cerrado sobre el escaneo. |

## Lo que pidió el coordinador, juzgado
- **Rincón de devoluciones en la parte 1:** se lee como devoluciones apiladas sin dueño (cajas abolladas, "NO TOCAR", guirnalda con estrella = arbolito), y es consistente en todos los planos; pero el cartón dice "DEVOLUCIONE" (A3). En Q4 vacío: no se lee (M5); en el cierre, pobre (M8).
- **Caja que tira Darío (21,25-22,2):** sale de su mano, vuela por delante de la pila, cae arriba y la estrella se ladea. No atraviesa nada visible. OK.
- **Cuadro 0:** "DISTRIBUIDORAS" grande, chip "29 de diciembre · Cobranza", la tira con 412.000 / −48.000 devol. / 364.000 legible. OK.
- **Pantallas de la parte 2:** se entienden (devolución, retiro 6 de 6, NC-0412, stock 0→10, Pagado, panel 23 de 23) y llenan bien el ancho; fallan los fondos (M3, M7) y la confirmación (M4).
- **Rubén:** el de distribuidora (camisa navy, sin delantal, mate) en todos los planos; pero en P3 la luz lo vuelve otro (A1).
- Anotados por el constructor: monitor cortado (B2, baja), parante en P2 (dentro de M2, media), Q1 apretado (B5, baja), Darío de espaldas (baja en P5c; media en Q3 porque ocupa el centro y no hace la acción, M6).
