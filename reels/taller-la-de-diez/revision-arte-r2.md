# taller-la-de-diez · revisión de arte r2 (QA visual independiente sobre el MP4 final)

Fuente: `renders/taller-la-de-diez-final.mp4` (1080x1920, 30 fps, 1604 cuadros, 53,47 s) y `portada.png`. Solo ffmpeg.
Método: cuadros cada 0,25 s (`renders/qa-arte-r2/h_NN.jpg`), 6 cuadros antes (`a`) y 6 después (`b`) de los 39 cortes y cambios
(`c/NNa.jpg`, `c/NNb.jpg`), y ampliados de lo sospechoso (`t/`). Rutas relativas a `renders/qa-arte-r2/`; `f/NNNN.jpg` = segundo x 30.
No se miraron los 1604 cuadros uno por uno.

**Veredicto: todavía no se entrega. 1 ALTA, 4 MEDIAS, 9 BAJAS.** La ALTA y N1 son nuevas, del plano de Q3 que se agregó, y se arreglan ahí.

## ALTA
| # | Segundo | Cuadro | Qué se ve | Qué debería verse |
|---|---|---|---|---|
| A1 (nueva) | 33,10-33,37 (9 cuadros) y 36,67-36,77 (4) | f/0998, f/1100 (t/s1.jpg, t/q3baja.jpg) | Al alejarse la cámara con el capó cerrándose, Walter es una cabeza que brota de una losa blanca: el interior del auto está relleno hasta la ventanilla y del cuerpo asoman solo el cuello y dos pedazos de hombro sueltos. Es la única cara del cuadro y los últimos 6 cuadros están casi quietos | Tablero o interior oscuro con el torso entero detrás, o el parabrisas opaco, o Walter oculto en este plano (con cuidado: en 36,7 le están hablando a él) |

## MEDIA
| # | Segundo | Cuadro | Qué se ve | Qué debería verse |
|---|---|---|---|---|
| N1 (nueva) | 33,10-33,20 (4 cuadros) y 36,70-36,73 (2) | f/0994, f/1102 (t/full1.jpg) | Con el capó todavía levantado, el hueco del motor ya es chapa blanca lisa: el motor y la llave desaparecen de golpe al bajar y aparecen de golpe al subir. Se pierde que la llave quede tapada por el capó | El vano con el motor y la llave hasta que el capó apoya, y desde el primer cuadro en que sube |
| N2 (nueva) | 37,33-37,80 | f/1125, f/1134 (t/q3mano.jpg, t/s2.jpg) | La mano de Maxi no agarra la llave: se mete en el aro por un costado (se ve piel por el agujero), el pulgar queda parado al lado y la llave sube pegada. El borde de la manga sale en picos | La llave dentro del puño, como en 38,0 (f/1140), y manga de borde liso |
| M2 (sigue, mejoró) | 14,83-16,07 | f/0450, f/0470 (t/pausa.jpg) | Las caras ya son grandes, pero el tercio de abajo son planos navy borrosos que no se leen como motor, y las dos cabezas quedan cortadas por los bordes | Una pieza reconocible (batería, tapa) en el borde de abajo y las dos cabezas enteras |
| M5 (sigue, mejoró) | 31,57-32,30 | f/0951 (t/s2.jpg, t/osc.jpg) | Ahora tiene un destornillador, pero la otra mano queda abierta junto a la cara, sin tocar el auto y con el pulgar contra la sien: se lee como saludo. Además pasa de puño a palma en un cuadro (31,53 a 31,57) | Esa mano apoyada en la panza del auto o en el brazo del elevador, lejos de la cara |

## BAJA
| # | Segundo | Cuadro | Qué se ve | Qué debería verse |
|---|---|---|---|---|
| b1 (B1 de r1) | 0,25-1,25 | f/0008 (t/s5.jpg) | La cola de la burbuja sigue pisando la ceja de Óscar. En 28,2 ya está bien | Igual que en 28,2 |
| b2 (B5 de r1) | 3,17-3,27 · 19,57-20,47 · 22,03-22,10 | f/0608 (t/dientes_z.jpg), f/0095 | La boca cerrada de perfil asoma en puntas rojas bajo el bigote | Boca oculta de perfil |
| b3 (nueva) | 47,57-48,03 | f/1440 (t/s4.jpg) | El pelo de Walter atraviesa el techo y asoma como un bulto marrón sobre el marco | Cabeza un poco más abajo |
| b4 (nueva) | 39,43-39,67 | f/1185 (t/s3.jpg) | En la entrega, el pulgar de Maxi tapa el "10" y su mano no sostiene la llave | Mano más abajo o ya soltando |
| b5 (B8 de r1) | 24,6-25,1 | h_13.jpg | "más tarde…" se lee completo unos 0,4 s: mejor, todavía justo | 0,6 s |
| b6 (B9 de r1) | 44,70-46,40 | f/1385 (t/full3.jpg) | La cara ya no se corta, pero la palma abierta se lee como saludo, no como "escuchando" | Mano ahuecada junto a la oreja |
| b7 | 35,73-36,63 | f/1074 (t/full4.jpg) | Franja blanca lisa abajo (14 % del alto): es el capó, no se reconoce | Cámara más alta o un borde del capó |
| b8 | 46,43-46,60 | c/33b.jpg | Punta blanca del auto asoma abajo y se va con el push-in | Fuera de cuadro desde el principio |
| b9 | portada | portada.png | Arriba de todo asoma apenas la matrícula cortada (y 0-50), y el reloj se corta a la derecha. Queda fuera del recorte 4:5 | Tapar la matrícula del todo |

## Estado de r1
| r1 | Estado |
|---|---|
| A1 cuadro roto al cerrar el capó | Corregida: ahora se ve el auto entero; el plano nuevo trajo A1 y N1 de esta ronda |
| A2 dedo separado | Corregida (t/toque.jpg): dedo unido, mano delante del pie |
| M1 jamba que parpadea | Corregida: lisa y quieta en los tres tramos (t/jamba.jpg) |
| M2 pausa vacía | Parcial, sigue MEDIA |
| M3 puño de Óscar en el cachete | Corregida: ya no aparece; el capó sube solo en 4 cuadros y se entiende |
| M4 manga que atraviesa la llave | Corregida: arranca con la llave en la mano |
| M5 manos arriba | Parcial, sigue MEDIA |
| M6 de dónde sale la llave | Corregida en historia: queda bajo el capó, el capó sube, Maxi la saca, la muestra y se la da a Óscar. Quedan N1, N2 y b4 |
| M7 rótulo de la plata | Corregida: dos tiempos (1,0 s y 1,3 s), montos grandes, sin guía encima del panel |
| M8 portada | Corregida: palma entera, renglones separados |
| Bajas | Corregidas B2, B4, B6, B7, B10, B11, B12, y B3 en lo principal (la cabeza de Óscar roza el borde izquierdo desde 2,97). Siguen B1 y B5; mejoraron B8 y B9 |

## Lo que está bien
Rótulo de la plata, inserto de las siete llaves, toque de [Cerrar orden], pantallas de la tablet, salida del auto y cierre:
"DIEZ" grande, "scalerics.com" ahora en y ~1585, llave de 10 colgada a la vista. Sin texto fantasma, cuadros negros ni
faltas de ortografía en los cortes. Datos consistentes (SBC 4127, SAF 2290, 9:31, 9:56, orden 1.684).
