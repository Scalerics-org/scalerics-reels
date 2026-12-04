# corralon-cuenta · revisión de arte (QA visual) · ronda 2

Sobre `renders/corralon-cuenta-final.mp4` (46,02 s, 1080x1920, 30 fps). Cuadros cada 0,25 s (hojas 4x3 a 360 px) y 30 fps ±0,3 s en los 28 cortes de "Corrección ronda 1".
Cuadros en `/tmp/claude-0/-home-user-scalerics-reels/b23d2fe2-0653-535f-91bd-f9b6b3a5574a/scratchpad/arte-cc-r2/`
(`hNN.png` = hoja de NN*3 s a NN*3+2,75 s, el reloj de cada cuadro es relativo al inicio de la hoja; `cortes/c<seg>.png` = 18 cuadros desde seg-0,3, numerados; `cortes/parN.png` = dos cortes lado a lado; `full/tX.png` y `full/a-d.png` = cuadros a 540 px).

## Defectos nuevos o que siguen

### Gravedad alta
Ninguno.

### Gravedad media
1. **Q4m (40,92-42,7): Pepe no se ve en el callback.** Mónica dice "Nada. Ya conozco a Pepe." y saluda, pero Pepe queda entero detrás de ella: solo asoman una pierna gris y un brazo (41,1) y el casco detrás del rodete (41,4). Saluda a nadie; el remate visual de la parte 2 se pierde. `full/d.png` (t41.1, t41.4, t41.8), `h13.png` fila 3, `h14.png` fila 1. **Cambiar:** Pepe con la carretilla cargada a un costado de Mónica (mitad libre del cuadro, al fondo por el portón), con la mano abierta arriba, separados ≥ 1 cabeza.
2. **P5 (13,0-13,3): las cabezas de Pepe y Mónica se pisan.** Al cruzarse, la cara de Pepe queda pegada/superpuesta a la cabeza de Mónica (nariz de él sobre el pelo de ella). Mejor que r1, pero sigue. `full/t13.2.png`, `h04.png` fila 2 cuadros 1-2. **Cambiar:** separar más en x o que ella ya esté fuera de cuadro cuando él pasa adelante.
3. **P5 (14,0-14,9): burbuja sin hablante.** Pepe salió por la izquierda y "Buenas. Cuarenta portland, a cuenta de lo de Mónica." queda arriba de Mónica (sola en cuadro) con la cola al borde izquierdo: se lee como si lo dijera ella. `full/t14.4.png`, `h04.png` fila 3. **Cambiar:** que la burbuja salga cuando Pepe deja el cuadro, o que Pepe siga en cuadro hasta terminar la frase.
4. **P6i (18,13-19,13): la mano de Pepe sigue rara.** Mejoró (nudillos, piolín que sube a la espiral, sin el cuadrado navy), pero el puño son cuatro "salchichas" con un dedo cruzado en diagonal sobre la birome, la birome navy sigue de largo por debajo del puño hasta la manga (se lee como una varilla que atraviesa la mano) y abajo al centro asoma un cilindro blanco cortado por el borde inferior. `full/b.png` (t18.6, t19.0), `cortes/c18.13.png` cuadros 9-17. **Cambiar:** que la birome termine dentro del puño (o asome solo la punta), dedos en fila sin el cruzado, sacar/ocultar el cilindro blanco.
5. **Q2c y Q3c (28,52-29,42 y 35,98-36,93): la mano de Mónica son bloques.** Los dedos de la izquierda son tres rectángulos salmón planos que se confunden con los ladrillos del fondo; el pulgar es otro rectángulo y la palma un bloque bajo el celular. Se lee como un celular sostenido por ladrillos/cartones. `h09.png` filas 2-3, `h12.png` fila 1, `full/c.png` (t31.3). **Cambiar:** fondo que no sea ladrillo detrás de los dedos (pared lisa o cielo), dedos redondeados (cápsulas) y en otro tono que los ladrillos, o encuadrar para que solo asome el pulgar.
6. **Q2m (29,42-31,21): el saludo de Pepe sigue tocando el casco.** El puño queda pegado al ala del casco (no abierto, no afuera); y Pepe está cortado por el borde izquierdo (media cara afuera). `full/b.png` (t29.6), `full/c.png` (t30.6), `h10.png` fila 1. **Cambiar:** mano abierta y brazo más afuera (≥ 1 cabeza del casco), Pepe entero en cuadro.
7. **P3 (6,52-7,57): Gustavo cortado y bulto en primer plano.** Media cabeza de Gustavo afuera por la izquierda mientras dice "Firmó acá."; a la derecha la nuca de Mónica es una masa marrón que ocupa ~30 % del cuadro (7,25-7,5). `h02.png` filas 1-2, `cortes/c7.57.png` cuadros 0-8. **Cambiar:** abrir o correr la cámara a la derecha (que entren la cara de Gustavo y el dedo en el cuaderno, y Mónica de perfil o fuera).
8. **P2 (4,62-6,52): el cuaderno sigue chico y cortado.** Ocupa ~35 % del alto; el 35 % de arriba es mostrador y piso vacío; "Noviembre" y la columna FIRMA se cortan en el borde derecho; los círculos rojos salen por los dos bordes; el texto de los renglones ronda los 30 px. `h01.png` fila 2-3, `h02.png` fila 1. **Cambiar:** acercar o girar la hoja para que llene 580-1330 entera con márgenes.

### Gravedad baja
9. P5 (15,0-16,0): "¿Y vos quién sos?": Mónica chica (~25 % del alto) y la mitad inferior es piso vacío; asoman en el borde izquierdo un pedazo de casco y una mano sueltos. `h05.png` fila 1.
10. P6 (17,11-18,13): Gustavo cortado por el borde izquierdo, carretilla navy sobre el frente navy; a 17,33 el brazo de Pepe queda colgando largo hasta la rodilla al girar. `cortes/c17.11.png` cuadros 9-17, `full/t17.33.png`.
11. Q1 (21,5-22,3): Pepe cortado por el borde derecho y chico mientras dice "Buenas." `h07.png` filas 1-2.
12. P4 (9,75-10,0) y P3i: la cola de "Te lo descuento." apunta a la ceja, no a la boca; en P3i una varilla crema recta (el piolín) baja por el borde derecho de la hoja. `h03.png` fila 1, `h02.png` filas 2-3.
13. Q3/Q3b: el cuello de Tito es un palito largo sobre el mostrador (cabeza tipo chupetín); la billetera es una tablita marrón junto al mentón, apenas se lee. `full/c.png` (t32.3, t37.8).
14. Cuadro 0 (0-1,85): detrás del chip asoma a medias "$ 2.400" del pizarrón; la mitad inferior es la espalda de Mónica y el frente navy. `h00.png`, `full/t0.0.png`.
15. Cierre (42,7-46,0): 3,3 s (vara 2,5-3); pizarrón cortado detrás de la cabeza ("PO", "m³", "?80") y la tablet asoma cortada en el borde derecho. `h14.png` filas 2-3, `h15.png`.
16. Q4c (40,7): en "Pagado $ 33.800 ✓" la tilde queda pegada al borde del botón. `h13.png` fila 2.
17. Q1f/Q3t: "Firmá acá." y "No figurás." flotan sobre la tablet con la cola hacia la pantalla (hablante fuera de cuadro). Aceptable, pero mejor con la cola hacia el borde por donde está Gustavo.

## Defectos de la ronda 1

| # r1 | Defecto | Estado |
|---|---|---|
| 1 | Carretilla atraviesa las piernas de Pepe (P5, Q1) | **resuelto** (puños en las manos, fuera de las piernas) |
| 2 | P6i mano-bulto, piolín a la manga, cuadrado navy | **parcial** (piolín y cuadrado bien; mano y birome siguen raras, ver 4) |
| 3 | Burbuja "Firmá acá." fantasma en el corte a P6i | **resuelto** |
| 4 | P5 Pepe y Mónica se funden | **parcial** (ver 2) |
| 5 | Burbujas con la cola al vacío ("Buenas.", "…") | **parcial** ("Buenas." ahora con Pepe en cuadro y "…" con cola al borde; nuevo: burbuja sin hablante 14,0-14,9, ver 3) |
| 6 | Nucas en primer plano (P5p, Q1) | **resuelto** |
| 7 | Saludos "mano en la cabeza" (Q2m, Q4m) | **parcial** (Mónica bien; Pepe en Q2m sigue tocando el casco, y en Q4m no se ve, ver 1 y 6) |
| 8 | Celular colgado del andamio | **parcial** (sin andamio, con mano; la mano son bloques, ver 5) |
| 9 | "Confirmado" ilegible | **resuelto** (Q2ok) |
| 10 | Tito tapado por la tablet, manos-papa, textos chicos | **resuelto** (baja: cuello y billetera, ver 13) |
| 11 | Cuadro 0 con mitad vacía y gancho chico | **resuelto** (CORRALONES grande, los dos y el cuaderno; resto bajo, ver 14) |
| 12 | P3p Gustavo cortado | **resuelto** (pero P3 sí lo corta, ver 7) |
| 13 | P3 forma crema cortada abajo a la derecha | **parcial** (ahora es la nuca de Mónica, ver 7) |
| 14 | P2 cuaderno chico, círculos que se salen, texto chico | **no** (ver 8) |
| 15 | P3i burbuja tapa "Noviembre" | **resuelto** |
| 16 | P6 carretilla navy sobre navy, Pepe/Gustavo cortados | **no** (ver 10) |
| 17 | Q1 Pepe chico | **parcial** (ver 11) |
| 18 | Q4c total antes de los renglones | **resuelto** |
| 19 | Textos de interfaz chicos | **resuelto** (≥ ~38 px) |
| 20 | "+ Nuevo retiro" y "¿Autorizás a Tito" desbordados | **resuelto** |
| 21 | Cierre 3,3 s y pizarrón cortado | **no** (ver 15) |

## Lo que está bien
Ninguna burbuja sobrevive a un corte (revisados los 28 a 30 fps); cartel limpio (rebote, salida del texto antes del iris, iris sin agujero negro, no dice Scalerics); carretilla bien agarrada en P5 y Q1; Q1 y P5p terminan de frente; insertos de tablet y celular (Q1t, Q1f, Q2ok, Q3t, Q3c, Q4c) llenan el cuadro y se leen; Q3b con el rótulo "Rechazado" grande; estado de cuenta con los renglones entrando antes del total; ortografía de burbujas, chips, rótulos y pantallas sin errores (Firmá, figurás, Autorizás, Comentá, Retiró, Mónica); tarjeta de cierre con CUENTA en verde y scalerics.com; cuadro 0 con el rubro gigante y la escena en curso.

## Veredicto
**Todavía no se entrega.** No quedan defectos de gravedad alta (los tres de r1 se arreglaron o bajaron a media), pero hay medios que se ven en el celular y uno pega en la historia: en el callback final Pepe no se ve y Mónica saluda a nadie (1). Con 1-6 corregidos (son cambios de posición y de cámara, más la mano del inserto y la del celular) y idealmente 7-8, otra pasada rápida de arte sobre el render y se entrega.
