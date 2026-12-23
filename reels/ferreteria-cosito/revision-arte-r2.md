# ferreteria-cosito · revisión de arte r2 (QA visual independiente sobre el MP4 final)

Fuente: `renders/ferreteria-cosito-final.mp4` (53,0 s, 1080x1920, 15 fps, 795 cuadros) y `portada.png`. Solo ffmpeg y recortes.
Método: un cuadro cada 0,25 s (`renders/qa-r2/h/a*.jpg`), 8 cuadros seguidos en cada uno de los 26 cortes (`h/k*.jpg`), acciones cuadro
por cuadro y repaso (`h/z*.jpg`) y recortes de manos y objetos (`c/`). `f/NNNN` = `renders/qa-r2/f/NNNN.png`; segundo = (NNNN - 1) / 15.
Vistos: unos 453 de 795 cuadros. No vistos: intermedios de planos sostenidos; un parpadeo de un solo cuadro ahí se puede haber pasado.
Los 15 fps no se cuentan como defecto. No se escuchó el audio. La lista propia se armó antes de leer la r1; no se leyeron las NOTAS.

**Veredicto: 0 ALTAS, 4 MEDIAS, 9 BAJAS.** Las dos ALTAS de la r1 están resueltas. Nada impide entender el remate ni el producto,
pero conviene corregir las 4 MEDIAS antes del render final: tres son manos u objetos que se atraviesan o confunden.

## ALTA
Ninguna.

## MEDIA
| # | Segundo | Cuadro | Qué se ve | Qué debería verse |
|---|---|---|---|---|
| M1 | 4,13-10,53 y 43,20-49,67 | f/0063-0159, f/0649-0746 (c/dent1.jpg, c/dent4.jpg, c/gui.jpg) | La otra mano de Gustavo asoma pegada al torso de la dentista: puño blanco sobre delantal blanco, así que parece una mano de ella, marrón y sin guante, mientras la otra es celeste. Además es una bola con los dedos fundidos. En 5,33-8,67 está en primer plano, contra el borde derecho | Esa mano apoyada en la panza o el apoyabrazos de Gustavo, separada de la dentista, o fuera de cuadro |
| M2 | 33,80-34,33 | f/0508-0516 (c/gav.jpg, c/gav2.jpg) | "Gaveta 115.": el puño de Nahuel está al lado del flotador, no lo agarra: la varilla sube por detrás de la muñeca. En 34,27 la válvula atraviesa el frente cerrado de la gaveta y en 34,33 el flotador ya está en el puño, de un cuadro a otro | Mano sobre la varilla antes de que suba; que salga entero por arriba de la gaveta |
| M3 | 36,27-37,53 | f/0545-0564 (c/sus2.jpg) | El aro de pileta no cuelga del hombro de Susana: se le clava en el pecho y termina ahí, con un triángulo blanco dentado sobre la campera. Parece un tubo que le sale del cuerpo | Aro enganchado en el brazo o el hombro, por delante de la campera, sin cortes |
| M4 | 35,40-36,20 | f/0532-0544 (h/k6.jpg, h/z5.jpg) | "Y ese otro, para mi nieto.": Susana, que habla, empieza justa y el push-in la corta contra el borde derecho (pelo, mejilla y brazo); a la izquierda sobra pared | Cámara unos grados a la derecha: ella entera y el aro todavía en cuadro |

## BAJA
| # | Segundo | Cuadro | Qué se ve | Qué debería verse |
|---|---|---|---|---|
| B1 | 19,93-20,27 | f/0300-0305 (c/saca.jpg, c/saca2.jpg) | Al sacar el flotador, el puño de Gustavo pasa por delante de otra bocha y la válvula aparece de golpe en 20,20 atravesándole el antebrazo. Desde 20,33 está bien agarrado | Que la válvula salga por arriba y por delante de la manga |
| B2 | 34,47-34,73 | f/0518-0522 (c/apoya.jpg) | Al apoyarlo, la mano pasa detrás de la varilla, sube hasta el cuello y se hunde detrás del mostrador en 4 cuadros | Soltar y retirar la mano hacia abajo o al costado |
| B3 | 34,73-34,87 | f/0522-0524 (h/z1.jpg) | De las tres bochas que asoman de la 115 desaparecen dos en un cuadro y la última en el siguiente | Que bajen con la gaveta |
| B4 | 5,33-8,67 | f/0081-0131 (c/cel1.jpg) | El celular ya está en la mano, entre pulgar y palma, pero el dorso es una bola lisa y los dedos casi no se ven | Asomar los dedos por el borde derecho del celular |
| B5 | 21,93-22,53 | f/0330-0339 (c/mate.jpg) | La boquilla de la bombilla termina delante del labio, tocando la nariz, no adentro de la boca | Punta apenas metida en la boca |
| B6 | 20,5-21,9 y 49,73-52,93 | f/0308, f/0747-0795 (c/oreja.jpg) | El lápiz detrás de la oreja de Gustavo asoma de punta: amarillo, blanco y negro, parece un ojito | Lápiz inclinado, que se vea el largo, o sacarlo |
| B7 | 41,53-43,13 | f/0624-0648 (h/k7.jpg, h/k8.jpg) | Cuña negra finita en la esquina de arriba a la izquierda: se termina la pared | Pared más alta |
| B8 | 48,53-49,67 | f/0729-0746 (c/gui.jpg) | El guiño ahora se lee, pero la cara de Gustavo queda cortada por el borde izquierdo (pelo y oreja) | Correr la cámara un poco a la izquierda |
| B9 | todo | c/pinza.jpg, c/susmano.jpg, c/indice.jpg | Bordes dentados donde se cruzan cuello, solapas y campera de Susana, y el chaleco de Gustavo; el blanco de la remera asoma en triángulos | Bordes limpios |

## Estado de las ALTAS y MEDIAS de la r1
| r1 | Estado | Detalle |
|---|---|---|
| A1 celular de Gustavo | Resuelta | Lo toma de la bandeja y queda entre pulgar y palma, delante del babero. Resta B4 |
| A2 mate y chorrito | Resuelta | Bombilla a la altura de la boca, hilo continuo por la comisura que cae justo en la mancha del babero. Resta B5 |
| M1 pinza de Susana | Resuelta | Mano entera arriba del mostrador; índice y pulgar se leen |
| M2 brazo de Nahuel junto al aro | Resuelta | Brazos al costado, enteros |
| M3 flotador que sale de la gaveta | No (mejoró) | La gaveta se abre y la bocha ya no se corta, pero sigue sin agarrarlo y la válvula atraviesa el frente. Es la M2 de esta ronda |
| M4 índice de Susana | Resuelta | Puño, manga e índice continuos |
| M5 dentista y guante | Resuelta | Ya no hay cilindro que atraviese el guante; señala la canilla con el índice |
| M6 cola sobre el ojo | Resuelta | La cola cae sobre el pelo, los dos ojos a la vista |
| M7 Gustavo cortado en "Ejtaba ahí." | Resuelta | Cara y cachete adentro, aunque muy justos contra el borde izquierdo |
| M8 dentista cortada en "El flotador." | Resuelta | Entera hasta el final del push-in |

## Foco pedido
Tubo de Nahuel: bien, puño cerrado sobre el mango y auricular en la oreja. Libreta: legible, sin nada asomando al costado; la S del caño ya
tiene aire. Dentista: barbijo, lupas y guantes bien; el problema que queda es la mano ajena delante de ella (M1).

## Portada
Sin defectos de gravedad. A 270 px se leen "FERRETERÍAS", "Lunes, 9:20." y "¿Qué coso?", y las dos caras se entienden.
Detalle menor: el triángulo blanco dentado en la campera de Susana (B9) y "LUNES, 9:20." tapa la muñeca izquierda.
