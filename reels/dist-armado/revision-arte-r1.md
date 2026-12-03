# dist-armado · revisión de arte r1 (QA visual independiente sobre renders/dist-armado-final.mp4)

Material: cuadros cada 0,25 s (`renders/qa-r1/f/`, hojas `renders/qa-r1/hoja0-6.png`), cuadros a tamaño completo
(`renders/qa-r1/full/t<seg>.png`, pares en `renders/qa-r1/p_*.png`), y cuadro por cuadro a 30 fps ±0,5 s en los 28 cortes
(`renders/qa-r1/cortes/c_<corte>.png`, agrupados en `renders/qa-r1/v_a … v_j.png`), más tiras puntuales (`s_*.png`, `z_*.png`).

Veredicto: **no se entrega así**. Hay 3 defectos de gravedad alta (la cara de Rubén tapada por su burbuja, un cartel espejado en
el cuadro 0 y las manos de Graciela delante de la boca mientras habla) y unos 12 de gravedad media.

## ALTA (no se entrega así)

| # | Seg | Cuadro | Defecto | Arreglo |
|---|-----|--------|---------|---------|
| A1 | 0,90-1,40 | full/t1.0.png, full/t1.25.png, s_06.png | Fin de la grúa de P1: la burbuja "Darío, ¿está todo?" queda fija en y≈700-860 y la cabeza de Rubén sube por detrás: a 1,0 s tapa la boca y la nariz, a 1,25 s le tapa los ojos, y la cola de la burbuja se le clava en la nariz. Es el plano del gancho. | Que la burbuja siga a la cabeza (anclada encima, con y mínimo ≈ 230) o que la grúa termine con la cabeza de Rubén debajo de y 900. Mirar cada cuadro entre 0,8 y 1,6 s. |
| A2 | 0,00-0,35 (también en Q3, 30,45-30,8) | z_grac.png, full/t0.png | El cartón a fibra "GRACIELA" del pallet está **espejado** (se lee al revés). Está en el cuadro 0. | Dar vuelta la textura del cartel (`texture.repeat.x = -1` / `offset.x = 1`, o girar el plano 180° en Y). Revisar también el cartón "HÉCTOR". |
| A3 | 4,90-6,30 (P3) y 35,10-36,50 (Q4) | p_5.25_6.5.png, p_34.25_35.5.png, p_36.5_37.0.png | Graciela dice "Rubén, me llegó todo." con los dos puños delante de la boca y el mentón (las manos "abriendo la caja" quedan a la altura de la cara). Se lee como "dedos en la boca". El cúter no se ve. | Bajar las manos a la cinta de la caja (y debajo del mentón por lo menos 120 px en cuadro) y mostrar el cúter, o subir la cámara para que la caja quede más abajo que la cara. |

## MEDIA

| # | Seg | Cuadro | Defecto | Arreglo |
|---|-----|--------|---------|---------|
| M1 | 0,00-0,35 | full/t0.1.png, z_grac.png | En el pallet GRACIELA de P1 se leen frentes de ACEITE ("EITE", "12 × 9…" y la botella del ícono) antes del error de P2. Contesta lo pedido: **sí se ve**, chico y en el borde izquierdo, pero se ve. | Girar esas cajas para que el frente con la etiqueta mire al fondo, o tapar el pallet con film opaco o un cartón hasta P2. |
| M2 | 0,0-0,3 · 10,7-10,9 · 24,0-24,9 · 13,x | z_p1.png, p_10.75_13.5.png, p_24.0_25.0.png | La gorra de Darío (personaje nuevo): la visera verde aparece como una barra suelta, despegada del casquete (de espaldas y de perfil flota a un costado; de frente se ve como una vincha más un bloque oscuro arriba). Parece un casquete con piezas que no encajan. | Pegar la visera al borde del casquete (mismo pivote, sin hueco) y que la franja verde siga la curva de la copa; revisarla de espaldas, de perfil y de frente. |
| M3 | 3,40-3,98 | p_3.25_3.5.png | P2: la caja de ACEITE sale de B-3 "pegada" al brazo de Darío: el antebrazo la atraviesa y la mano no la agarra. Además el estante B-2 (con su cartel) queda fuera de cuadro: el rótulo "estante de al lado" no tiene el B-2 a la vista. | Que la mano agarre la caja por el borde (la caja como hija de la mano, con offset), sin cruzar el brazo. Abrir un poco el plano o correrlo a la izquierda para que entren B-2 y B-3. |
| M4 | 3,98-4,64 | p_4.0_5.0.png, v_a.png (última fila) | P2b: la caja del camión está **vacía** cuando las puertas se cierran: los dos pallets "ya subidos" no están adentro. Después de "cierra" el camión no se mueve ("sale" 4,33 no se ve). | Poner los dos pallets (con su film y los cartones) dentro de la caja; que el camión arranque antes del corte. |
| M5 | 4,64-6,59 | p_4.0_5.0.png, p_5.25_6.5.png | P3, mitad de abajo: Rubén no tiene el celular a la vista (la mano está detrás de la cabeza). En la pantalla partida no se entiende que están hablando por teléfono. | Celular en la mano, delante de la oreja, girado un poco hacia la cámara. |
| M6 | 14,48-21,6 y 38,1-42,0 | p_14.5_16.75.png, p_38.5_41.0.png | Héctor: el celular queda tapado por la mano, solo asoma la punta (se confirma la duda del constructor). Se entiende por el corte, pero en P5 abre el plano. | Pasar el celular delante de la mano, más grande, o rotar la muñeca para que se vea la pantalla de canto. |
| M7 | 10,97-11,07 | s_p4b.png | P4b: el remito HÉCTOR en la mano izquierda de Darío aparece de canto (una tira fina) y en un cuadro salta a plano (pop). | Que arranque ya plano en el primer cuadro de P4b, o que gire con easing en 0,3 s. |
| M8 | 23,75-23,95 | s_cartel_out.png | La transición del cartel a Q1 abre un iris centrado en la nuca y la gorra oscura de Darío: un círculo oscuro sobre "Un sistema de armado más tarde…", que todavía se lee. A 23,9 el chip "Martes, 7:20." aparece sobre el verde antes que el iris. | Centrar el iris en la tablet o en la cara de perfil (algo claro), sacar el texto del cartel antes de que abra el iris y mostrar el chip cuando el iris ya cubrió la esquina. |
| M9 | 26,13-26,95 | p_26.25_29.0.png, v_e.png | Q1c: media cabeza de Darío (oreja y gorra) cortada por el borde derecho, como una mancha marrón (se confirma la duda del constructor). En el plano no se ve el lector. | Que la cabeza no entre (cámara más a la izquierda o más cerca de las cajas) y que se vea la mano con el lector y el haz. |
| M10 | 28,95-29,70 | p_29.25_33.0.png, s_q2p.png | Q2p: la cabeza y la oreja de Darío ocupan la esquina de arriba a la izquierda, cortadas (se confirma). La caja que faltaba vuela sola al pallet en 0,1 s mientras el brazo la atraviesa: la mano nunca la agarra. El frente "ACEITE" de abajo queda cortado por el borde inferior. | Plano sin la cabeza (o con la cabeza entera), la caja como hija de la mano durante el gesto y suelta recién al apoyarla; subir el encuadre para que entre el frente. |
| M11 | 36,90-38,10 | p_36.5_37.0.png | "Todo arroz.": el paquete de arroz queda medio detrás de la solapa de la caja (la solapa lo cruza) y se lee "RROZ" u "OZ". Es el remate de la parte 2 y no se lee como en "Todo aceite." (6,9 s, la botella entera al costado de la cara). | Subirlo al mismo lugar y tamaño que la botella de P3b (al costado de la cara, delante de la solapa) con el frente "ARROZ" entero de cara a la cámara. |
| M12 | 45,90-49,23 | p_44.5_46.5.png, hoja5/hoja6 | Cierre: la mitad de abajo es una franja navy vacía (y≈1350-1920 hasta 47,3; después queda vacío y≈1660-1920). Rubén queda como una cabeza sola arriba de la tarjeta, contra una pared gris y una puerta: no es "la baranda con el depósito ordenado y el camión atrás" del plan, y no cierra el callback visual. | Bajar la tarjeta (y≈1180-1520) y la línea de scalerics.com (y≈1560-1700) y agrandar a Rubén con el depósito de fondo (la cámara de P1 o Q3 desde la baranda), sin pisarle la boca. |
| M13 | 2,56-3,98 | p_3.25_3.5.png | P2: el remito "GRACIELA · Arroz 10x1 · x 10" se lee (Caveat ~35-40 px), pero es chico y está apretado contra el pecho; Darío mira a la cámara, no al remito ni a la caja. La duda del constructor se confirma a medias: se lee pero cuesta. | Remito ×1,4 y levantado a la altura de la cara mientras lo lee, o un push-in de 0,4 s al remito. |

## BAJA

| # | Seg | Cuadro | Defecto | Arreglo |
|---|-----|--------|---------|---------|
| B1 | 1,55 (1-2 cuadros) | g_ghost.png | Texto fantasma: la burbuja de Rubén "Darío, ¿está todo?" sigue un cuadro sobre el plano de Darío (P1b). | Sacarla en el mismo cuadro del corte. |
| B2 | 35,05 (1 cuadro) | v_h.png (fila 2, cuadro 1) | Primer cuadro de Q4: Graciela con otra pose (inclinada, mirando abajo) que salta en el cuadro siguiente. | Fijar la pose de arranque antes del corte. |
| B3 | 24,9-28,1 · 33,0-35,0 | p_24.0_25.0.png, p_29.25_33.0.png, p_34.25_35.5.png | Tablet y celulares sostenidos por un pulgar suelto con la uña blanca para arriba, sin mano visible: se ve raro, casi como un dedo solo flotando. | Mano entera agarrando el borde, o sacar el pulgar del cuadro. |
| B4 | 24,9-28,1 | p_24.0_25.0.png | El cartel del estante "B-2" sale cortado por el borde izquierdo ("-2") detrás de la tablet, que dice "Buscá en B-2". | Que entre entero o que salga de cuadro. |
| B5 | 28,25-30,45 | v_f.png, p_26.25_29.0.png | El rótulo "Incompleto no sube al camión" salta de abajo (Q2) a arriba (Q2p) y otra vez abajo (Q2t), y sigue en pantalla con "10 de 10 · Pedido completo · Cargar ✓" (se contradice). | Una sola posición, y que se vaya cuando el pedido se completa. |
| B6 | 38,1-40,8 | p_38.5_41.0.png | Las cajas de aceite de Héctor tienen la tilde o sticker "2319 · 10 de 10" encima de la palabra ACEITE ("ACE✓E"). | Pasar el sticker a la esquina de abajo a la derecha, sin pisar la palabra. |
| B7 | 44,12-45,44 | p_44.5_46.5.png, v_i.png | Panel del mes: el monitor toca el borde izquierdo; el almanaque "NOVIEMBRE" sale cortado a la derecha; "Atrapados 23" ya está en 23 mientras "pedidos armados" cuenta desde 0. | Cámara un poco más atrás; que los tres valores cuenten juntos o que "23" entre después de 486. |
| B8 | 32,9-34,1 | p_29.25_33.0.png | Q3c: una barra blanca (el tubo de luz) flota arriba del celular, y la burbuja "Ya lo vi." clava la cola en el celular (Rubén fuera de cuadro). | Correr la luz o el encuadre; la burbuja sin cola o apuntando hacia afuera del cuadro (voz en off). |
| B9 | 16,6-17,0 | p_14.5_16.75.png | Sorbo de mate de Rubén: la punta de la bombilla toca el mentón, no la boca. | Subir el mate unos cm o inclinar la bombilla hacia los labios. |
| B10 | 13,28-14,48 | p_10.75_13.5.png | El rótulo de los cruces tapa el remito HÉCTOR que tiene Darío en la mano. | Correrlo 80 px a la izquierda o arriba del pecho, sin tapar la boca. |
| B11 | 0,0-0,3 | z_p1.png | Los remitos de la carrera de P1 casi no se ven (un papel blanco chico en la mano). Se confirma; no molesta porque se leen en P2 y P4b. | Opcional: un remito más grande en la mano libre. |

## Lo que pidió el coordinador confirmar
- **Cabeza o brazo de Darío en Q1c y Q2p:** confirmado, media (M9, M10).
- **Rótulo "GRACIELA · Arroz" chico en P2:** se lee con esfuerzo (M13).
- **Brazo de Héctor tapando el celular en P5:** confirmado (M6). Lo mismo con Rubén en P3 (M5).
- **Remitos poco visibles en P1:** confirmado, baja (B11).
- **Frentes ARROZ/ACEITE en P1 antes de P2:** **sí** se lee "…EITE" con la botella en el pallet GRACIELA entre 0,0 y 0,35 s (M1). Y el cartel GRACIELA está espejado (A2).
- Ortografía de burbujas, rótulos e interfaz: sin errores ("Darío, ¿está todo?", "¡Todo, jefe!", "Rotisería", "Súper Héctor", "Buscá en B-2", "Comentá ARMADO", "scalerics.com"). Ningún texto blanco sobre fondo claro. Textos de interfaz ≥ ~36 px, salvo "Distribuidora Rubén · Remito 2318" en el celular de Graciela (~30 px, secundario) y la línea "Pedidos escaneados caja por caja, antes del camión" del cierre (~32 px): subirlas a 36.

## Portada (portada.png)
- Se confirma que la tilde de "¿ESTÁ" pisa el "7:40." de la chica (`renders/qa-r1/portada_chk.png`, con líneas rojas en y 285 y 1635).
  Todo lo importante está entre 285 y 1635. Pero el fondo es solo la cabeza de Rubén contra la pared gris: no muestra el dolor,
  y la regla 7 pide la escena del dolor en la mitad de arriba.
- **Mejor segundo del MP4: 6,75 s** (`renders/qa-r1/full/t6.75.png`). Es el primer tramo de P3b: Graciela de frente con la botella
  de ACEITE en la mano y la caja ACEITE abierta, **ya limpio en el video** (6,59-6,85 sin chip, burbuja ni subtítulo). Es el cuadro
  que más dice del dolor y que más pide "¿qué pasó acá?".
  - Como en el video la caja ocupa y 1180-1700 y quedaría debajo del texto, conviene el fondo limpio de la cámara de P3b un poco
    más atrás y más arriba (`LIMPIO=1 … VER=cam:` en t 6,75): la cara en y≈380-850, la botella con "ACEITE" entera en y≈700-1000,
    el borde de la caja en y≈1000-1100, y el texto debajo (1150-1600).
  - Texto: `chica` "Martes, 11:20.", `grande` "Todo aceite." (dos palabras, la frase que el dueño escucha; la alternativa es
    "¿Está todo?" si se quiere mantener el gancho), `sello` "DISTRIBUIDORAS". Agregar `"separacion": 40` (opción de portada.mjs) para
    que la tilde no pise la chica.
- Alternativa con Darío, la zorra y los pallets: el cuadro 0 (t 0,0-0,2) tiene a Darío de espaldas, el cartel GRACIELA espejado y
  al Rubén chico. Sirve solo si se arregla A2 y se re-renderiza el fondo limpio con Darío de tres cuartos y los dos pallets a la vista.
  Es más flojo que Graciela con la botella.
