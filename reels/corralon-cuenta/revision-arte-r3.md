# corralon-cuenta · revisión de arte (QA visual) · ronda 3

Sobre `renders/corralon-cuenta-final.mp4` (45,78 s, 1080x1920, 30 fps, render de hoy 21:44). Cuadros cada 0,25 s (hojas 4x3) y 30 fps ±0,3 s en los 28 cortes de "Corrección ronda 2".
Cuadros en `/tmp/claude-0/-home-user-scalerics-reels/e9d2f830-263c-5d57-a3d4-840dc00d4528/scratchpad/arte-corralon-cuenta-r3/`
(`h/hNN.png` = hoja de NN*3 s a NN*3+2,75 s, reloj relativo al inicio de la hoja; `cortes/c<seg>.png` = 18 cuadros desde seg-0,3 y `cortes/gN.png` = tres cortes apilados; `full/a-e.png` y `full/q4m.png` = cuadros a 540 px).

## Defectos nuevos o que siguen

### Gravedad alta
Ninguno.

### Gravedad media
1. **P6i (18,29-19,29): la birome atraviesa la mano de Pepe.** Ya no sigue hasta la manga, pero el cuerpo navy de la birome se ve ENCIMA de la palma, con la tapa como un disco oscuro en el centro del puño: se lee como un palo clavado en la mano. Los dedos son cuatro tubos verticales y el pulgar una salchicha suelta a la derecha. Es un inserto a pantalla completa de 1 s. `full/b.png` (18,5 y 19,0), `cortes/c18.29.png`, `h/h06.png` fila 1. **Cambiar:** que la birome quede detrás de los dedos (render order / que salga solo la punta por debajo del puño hacia la hoja), o encuadrar desde arriba-atrás del puño (nudillos y dorso, sin palma).
2. **Q2c, Q2ok y Q3c (28,68-29,58, 31,37-31,99, 36,14-37,09): la mano de Mónica sigue siendo tablas.** Sin ladrillos atrás ya no se confunde con la pared, pero los dedos son tres rectángulos de esquinas rectas con borde marrón, el pulgar otro rectángulo inclinado y la palma un bloque salmón bajo el celular: se lee como un celular sostenido por maderitas. Tres planos, ~2,5 s en total, a pantalla completa. `h/h09.png` filas 2-3, `h/h10.png` fila 2, `h/h12.png` fila 1, `full/c.png` (31,5). **Cambiar:** dedos cápsula (redondeados) en tono piel sin contorno, palma que no asome como bloque abajo; o encuadre que deje solo el pulgar y el borde del celular.
3. **Q2m (29,58-31,37): el saludo de Pepe queda detrás de la cabeza de Mónica, y Mónica cortada.** El brazo de Pepe sube y la mano desaparece detrás del pelo de Mónica (nunca se ve abierta); Mónica tiene el ojo derecho contra el borde derecho. `full/c.png` (29,9, 30,3, 30,8), `h/h09.png` fila 3, `h/h10.png` fila 1. **Cambiar:** Pepe más a la izquierda o el saludo con el otro brazo (el que da al lado libre del cuadro), y cámara un poco a la derecha para que Mónica entre entera.
4. **Q4 (38,82-40,08): la burbuja "¿Algo para descontar?" tapa la cara de Gustavo.** La caja cae sobre la frente, un ojo y la nariz; además media cabeza está afuera por el borde izquierdo. 1,26 s, es el plano espejo del cuadro 0. `full/d.png` (39,4), `h/h12.png` cuadro 2,75, `h/h13.png` fila 1. **Cambiar:** burbuja arriba de la cabeza (sobre el pizarrón, cola hacia la boca) y cámara un poco a la derecha para que Gustavo entre entero.
5. **Q4m (41,15-41,35): la carretilla gira de golpe.** Al frenar, la carretilla rota ~90° en 4 cuadros (de apuntar a la izquierda a quedar de frente con las bolsas): se ve como un salto/pop. `full/q4m.png` cuadros 4-8. **Cambiar:** que ya entre de frente, o que el giro dure ≥ 0,4 s con easing.

### Gravedad baja
6. P4 (9,69-11,67): Gustavo con la mitad de la cabeza afuera por el borde izquierdo y la cola de "Te lo descuento." a la ceja. `full/a.png`.
7. P2 (4,62-6,52): la hoja ya ocupa todo el ancho, pero el texto de los renglones ronda 30 px y el 35 % de arriba es mostrador/piso. `h/h01.png` fila 3.
8. P3i (7,57-9,19): el piolín es una varilla crema recta por el borde derecho de la hoja. `h/h02.png` filas 2-3.
9. P5 (11,67-12,1): Pepe cortado por el borde derecho cuando arranca "Buenas."; 14,0-15,0 Pepe de espaldas con el casco en primer plano y la burbuja apuntando al casco; 15,2-16,1 "¿Y vos quién sos?" con Mónica chica y la burbuja sobre el cuerpo de Pepe. `full/e.png`, `full/b.png` (14,4, 15,4).
10. P6 (17,27-18,29): carretilla navy sobre el frente navy; Pepe cortado por la derecha. `h/h05.png` fila 3.
11. P6i: el rótulo "Descontado: $ 38.360" flota sin guía (el total no está en cuadro). `h/h06.png` fila 1.
12. Q1 (22,2-22,7): Pepe cortado por el borde derecho en "Buenas." `h/h07.png` filas 1-2.
13. Q3/Q3b (31,99-38,82): el gorro navy de Tito sobre la cortina navy (la cabeza pierde el contorno), cuello largo; el texto de la tablet se corta en el borde izquierdo (32,7-33,7 y Q3b, aunque el rótulo lo dice). `h/h11.png`, `full/d.png` (32,5, 37,6).
14. Q4c (41,0): "Pagado✓" sin espacio entre la palabra y la tilde. `h/h13.png` fila 2.
15. Cierre (42,86-45,78, 2,92 s: duración ya bien): pizarrón cortado detrás de la cabeza ("PO", "m³", "?80") y la tablet asomando cortada en el borde derecho (42,9-43,7). `h/h14.png`, `h/h15.png`.
16. Cuadro 0: asoma "$ 520" cortado arriba de CORRALONES; la mitad de abajo es la espalda de Mónica y el frente navy. `h/h00.png`, `full/a.png`.

## Defectos de la ronda 2

| # r2 | Defecto | Estado |
|---|---|---|
| 1 | Q4m Pepe no se ve en el callback | **resuelto** (Pepe a la derecha, suelta la carretilla y saluda con la mano abierta; nuevo: giro brusco de la carretilla, ver 5) |
| 2 | P5 cabezas de Pepe y Mónica se pisan | **resuelto** (ella sale antes, no se cruzan) |
| 3 | P5 burbuja sin hablante | **resuelto** (Pepe en cuadro durante toda la frase; queda de espaldas, baja 9) |
| 4 | P6i mano rara, birome hasta la manga, cilindro blanco | **parcial** (sin cilindro, birome corta; ahora atraviesa la palma, ver 1) |
| 5 | Mano de Mónica en bloques | **parcial** (fondo liso; los dedos siguen siendo tablas, ver 2) |
| 6 | Q2m saludo tocando el casco, Pepe cortado | **parcial** (Pepe entero; la mano queda detrás de la cabeza de Mónica, ver 3) |
| 7 | P3 Gustavo cortado y nuca de Mónica | **resuelto** |
| 8 | P2 cuaderno chico y cortado | **parcial** (entero de ancho, círculos dentro; texto chico, baja 7) |
| 9 | P5 Mónica chica en "¿Y vos quién sos?" | **no** (baja 9) |
| 10 | P6 Gustavo cortado, navy sobre navy | **parcial** (Gustavo entero; carretilla igual, baja 10) |
| 11 | Q1 Pepe cortado | **no** (baja 12) |
| 12 | Cola de "Te lo descuento." y piolín de P3i | **no** (bajas 6 y 8) |
| 13 | Tito cuello y billetera | **parcial** (billetera = puño; cuello igual, baja 13) |
| 14 | Cuadro 0 "$ 2.400" detrás del chip | **parcial** (ahora solo "$ 520" arriba, baja 16) |
| 15 | Cierre 3,3 s y pizarrón | **parcial** (2,92 s; pizarrón igual, baja 15) |
| 16 | Tilde de "Pagado" | **no** (baja 14) |
| 17 | Burbujas sobre la tablet sin hablante | aceptable |

## Lo que está bien
Ninguna burbuja ni rótulo sobrevive a un corte (los 28 revisados a 30 fps); ningún cuadro negro; el cartel limpio (rebote, salida del texto antes del iris, iris sin agujero negro, no dice Scalerics); el callback de Q4m ahora funciona (Pepe con la carretilla cargada saluda con la mano abierta y Mónica le contesta); P3 con Gustavo entero señalando la firma; P5 sin cruces; Q1t, Q1f, Q2ok, Q3t, Q3c, Q4c legibles y llenando el cuadro; ortografía de burbujas, chips, rótulos y pantallas sin errores (Firmá, figurás, Autorizás, Comentá, Retiró, Mónica, Raúl, corralón); tarjeta de cierre con CUENTA en verde y scalerics.com.

## Veredicto
**Sin defectos de gravedad alta.** Quedan cinco medios: dos de manos (la birome que atraviesa la palma en P6i y la mano-tablas de Mónica en los celulares), el saludo de Pepe escondido detrás de Mónica en Q2m, la burbuja que tapa la cara de Gustavo en Q4 y el giro de golpe de la carretilla en Q4m. Ninguno rompe la historia; 3-5 son cambios de posición/cámara/tiempo. Si hay margen, corregir 1-5 antes de publicar; si no, por la regla del brief (solo ALTA impide entregar) se puede entregar, sabiendo que las dos manos son lo que más se nota en el celular.
