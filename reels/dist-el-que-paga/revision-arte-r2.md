# Revisión de arte · ronda 2 · dist-el-que-paga

MP4 revisado: `renders/dist-el-que-paga-final.mp4` (1080x1920, 15 fps, 51,47 s, 772 cuadros) y `portada.png`.
Hojas con un cuadro cada 0,27 s de todo el reel, tiras cuadro por cuadro en los cortes, burbujas, rótulos, giros y toques, y ampliaciones de caras, manos, cajas y textos.
Rutas relativas a `renders/rev/arte2/`: `all/fNNNN.png` = cuadro completo (NNNN = segundo x 15 + 1); `h/a*` = hojas, `h/c*` = tiras, `h/z*`, `h/y*` = ampliaciones.
Límites: solo imagen, sin escuchar el sonido. A 15 fps no se ven los cuadros intermedios: las tiras de cortes hay que repetirlas sobre el de 30.

**Conteo: 0 ALTA · 1 MEDIA · 8 BAJA.**
**Veredicto: pasa a render final de 30 fps con un retoque antes, la MEDIA 1 (está en el cuadro 0 y en la portada).** De las BAJA, conviene aprovechar para la 2 y la 3. No hace falta otra ronda completa: alcanza con mirar esos puntos y los cortes en el de 30.

## Defectos de la ronda 1
| # | Qué era | Estado |
|---|---|---|
| 1 | El Ruso habla sin boca | Arreglado al hablar: boca y lengua visibles en sus cinco frases (`h/z1.jpg`). Queda un resto con la boca cerrada: MEDIA 1 |
| 2 | Cajas que no se cuentan | Arreglado. Contadas: P1 12 (3x4), P2 6 (3x2), P3 0, Q4 12 (`h/z7.jpg`) |
| 3 | Pelo del Ruso transparente | Arreglado: opaco, pegado al cráneo, borde difuminado (`h/y6.jpg`) |
| 4 | Aro de Héctor cortado | Arreglado: los dos aros enteros, también en el primer plano (`h/y3.jpg`) |
| 5 | Colita de "Su proveedor" | Arreglado: sin colita, sobre el chaleco, 42,40-44,33, sale antes de "¿Y vos quién sos?" |
| 6 | Cierre vacío y tarde | Arreglado: las dos tarjetas desde 48,33, scalerics.com más grande |
| 7 | Dedo sobre "Pagado" | Arreglado: sale en 32,27 y la pantalla cambia en 32,40 |
| 8 | 18:00 contra 18:04 | Arreglado: 18:04 en los dos |
| 9 | Palitos entre nudillos | Arreglado (`h/z4.jpg`, 482) |
| 10 | Mano y codo de Héctor con el celular | Arreglado: dedos curvos; la costura del codo casi no se ve |
| 11 | Burbuja en el entrecejo del Ruso | Arreglado: toca apenas el pelo |
| 12 | Burbuja sobre el cartel | Arreglado: el cartel se lee entero en P3, Q1 y Q5 |
| 13 | Rótulo "cobrado" sobre las cajas | Arreglado: va sobre el toldo; las etiquetas de cantidad ya no pisan la pila |
| 14 | Dedos dentro de las cajas | Arreglado: la mano queda detrás, sin atravesar |
| 15 | "No está." antes del giro | Arreglado: la punta está fija y el desfase es de un cuadro |
| 16 | Juntas del camión en el nombre | Arreglado |
| 17 | Párpado en las cejas de Rubén | Arreglado |
| 18 | Remates sin movimiento | Arreglado: push-in en los dos. Ver BAJA 4 |
| 19 | Sello de la portada alto | Arreglado: arranca en y~297 |

## ALTA
Ninguna.

## MEDIA
1. **0,00, 1,20-2,13, 2,93-5,40, 6,47-7,27, 9,13-10,67, 25,80-29,27 y 38,93-42,13, y la portada · Con la boca cerrada y de tres cuartos, el Ruso no tiene boca.** Entre el bigote y el candado queda una franja de piel lisa: se lee como dientes apretados o como cara sin terminar. De frente (17,20-19,87) sí tiene la línea. En la portada la cara mide ~340 px y queda quieta. `all/f0001.png`, `all/f0045.png`, `h/z1.jpg` (1 y 45), `h/y6.jpg`.
   Arreglo: que la línea de boca cerrada se vea también de tres cuartos (adelantarla sobre la superficie, como la de Héctor), del bordó de las otras bocas; después, rehacer el fondo de la portada.

## BAJA
2. **Todo plano con el Ruso y la portada · El borde de la manga en el codo está mordido:** la esfera de piel del codo asoma a través de la manga con un contorno dentado (~40 px). Lo más probable es que venga del codo más grueso de la corrección. `h/y2.jpg`, `h/z3.jpg` (1 y 90), `h/y6.jpg`. Arreglo: esfera del codo del color de la manga, o un puño de manga que tape la unión.
3. **40,27-42,13 · Rayita negra vertical de 1 px en el chaleco del Ruso**, a la derecha, que crece y se corre con el push-in. `h/y2.jpg`. Arreglo: es una costura o una sombra de la malla; correr la costura del chaleco hacia atrás o subir el `bias` de la sombra.
4. **41,07-42,13 · En el push-in, la boina de Héctor llega al borde izquierdo** y al final se corta unos píxeles. `all/f0633.png`, `h/y4.jpg`. Arreglo: correr la cámara ~15 px a la izquierda; del lado del Ruso hay que mirar que el codo no toque.
5. **40,87-42,13 · La burbuja "El que paga." sube con el push-in y termina a ~10 px del rótulo "$ 26.400 cobrado".** No se pisan. `h/z6.jpg`. Arreglo: rótulo 15 px más arriba.
6. **42,20-48,27 · La pata azul de la estantería asoma justo debajo del puño del proveedor:** parece que tiene un palo en la mano. `h/y5.jpg`. Arreglo: correr la pata 15-20 cm.
7. **Todas las burbujas · La punta tiene un escalón en el lado izquierdo**, donde se encima con su sombra. `h/z1.jpg`. Arreglo: dibujar punta y sombra con el mismo contorno.
8. **9,13-9,47 · Héctor de perfil mirando el cartel: los anteojos no tienen patilla** y el aro flota delante del ojo. `h/z2.jpg` (141). Arreglo: patilla fina hasta la oreja.
9. **Portada · "Martes, 10:00." roza el borde de abajo de las etiquetas "FIDEOS".** Se lee igual. Arreglo: bajar el texto 10-15 px o subir el encuadre.

## Portada
Pasa, con 1 y 2 por retocar. Todo entra entre y 285 y 1635: el sello arranca en ~297 y la firma termina en ~1625. Sin restos de subtítulos; "¿Y el que paga?" se lee chica.

## Lo demás
- Cortes limpios: sin texto fantasma ni cuadros vacíos. En 21,93 el círculo nace sobre el cartel verde, no sobre una cara.
- Montos, nombres, días y cajas coinciden entre escenas; sin errores de ortografía.
- Textos dentro del cuadro y legibles; el cierre se lee desde el primer cuadro.
