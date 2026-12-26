# parrilla-no-quedo · revisión de arte r2 (QA visual sobre el MP4)

Fuente: `renders/parrilla-no-quedo-final.mp4` (52,9 s, 15 fps, 794 cuadros) y `portada.png` (entera, recorte 4:5 y miniatura).
Método, en `renders/qa-arte-r2/`: un cuadro cada 0,25 s (`hoja0..8.jpg`), 8 cuadros seguidos en cada uno de los 29 cortes (`cortes0..9.jpg`), uno de cada dos cuadros
del reel en miniatura (`z/R0.jpg`, `z/R1.jpg`) y ampliados (`z/`). `z/nN.jpg` y `f/NNNN.jpg` = cuadro N (N/15 s).
**Límites:** los cuadros pares que no caen en un corte ni en la grilla de 0,25 s no se vieron; las miniaturas solo sirven para saltos gruesos. A 15 fps no se juzga lo que dure un cuadro a 30. Sin audio.

**Veredicto: 0 ALTAS, 4 MEDIAS, 11 BAJAS. Se puede publicar; conviene corregir las 4 medias antes del render a 30 fps.**

## ALTA
Ninguna.

## MEDIA
| # | Segundo | Cuadro | Qué se ve | Sugerencia |
|---|---|---|---|---|
| M1 | 20,13-22,13 | `z/n310.jpg` (`z/A.jpg`) | El rótulo de plata ocupa y 1460-1741, y "Pidieron: $ 0" cae en y ≈ 1590-1690: queda en la zona que tapa Instagram (y > 1600). Es el remate de la parte 1. Vino de corregir B4 | Subirlo unos 150 px (borde de abajo en 1590) y subir el encuadre de la mesa lo mismo, para que la carta tachada siga libre |
| M2 | 13,33-13,93 | `z/n206.jpg` (`z/A.jpg`) | La burbuja "¿Al pan?" le tapa el pelo y la frente a Fabián, justo antes de su "No quedó.", y medio reloj | Subirla unos 130 px, con la cola más larga |
| M3 | 49,93-52,9 | `z/n757.jpg` (`z/G.jpg`), `z/n790.jpg` (`z/C.jpg`) | La pinza está bien armada en el primer cuadro (`z/n747.jpg`), pero la tarjeta tapa puño y remache: por 3 s quedan dos palos blancos en V, quemados de luz, que salen de atrás de la tarjeta | Sacar la pinza del cierre, o levantar la mano hasta que se vean puño y remache sobre la tarjeta; metal más gris |
| M4 | 19,53-19,8 | `z/n296.jpg` (`z/G.jpg`) | En la reacción de Raúl la boca es un bloque rectangular bordó, cortado recto bajo el bigote: parece un diente o un bigotito. Es primer plano y remate mudo | Boca chica ovalada ("o") o línea curva hacia abajo, sin esquinas |

## BAJA
| # | Segundo | Cuadro | Qué se ve | Sugerencia |
|---|---|---|---|---|
| B1 | 51,0-52,9 | `z/n790.jpg` | "scalerics.com" cae en y ≈ 1640-1675, también bajo la interfaz de Instagram. "Comentá CARTA" está a salvo | Subir las dos tarjetas unos 90 px |
| B2 | 12,1-12,8 | `z/n188.jpg` | El recuadro verde marca "Un" y no "chorizo." | Resaltar "chorizo." |
| B3 | 40,53-42,9 | `z/n612.jpg`, `z/n635.jpg` (`z/C.jpg`) | "Qué faltó y a qué hora" sigue pegado al borde de abajo del celular, y ese celular es más chico que los otros dos insertos | 25 px de aire |
| B4 | 25,6-28,5 | `z/n395.jpg` (`z/F.jpg`) | El celular de Fabián es casi cuadrado, del mismo verde que todo, y la tarjeta tapa las manos: parece una cajita | Más alto y con funda navy o crema |
| B5 | 24,4-25,5 | `z/n380.jpg` (`z/F.jpg`) | El celular de Walter es una tabla marrón sobre buzo marrón: no se lee como celular | Funda navy, con cámara |
| B6 | 12,87-22,1 | `z/n206.jpg`, `z/n310.jpg` | La carta queda cerrada en la mesa (12,9-19,3) y en P6, medio segundo después, está abierta sin que nadie la toque | Se acepta, porque hace falta leer los tachones; si no, que Raúl la abra |
| B7 | 1,0-1,8 · 11,4-15,2 · 43,9-45,5 | `f/0018.jpg`, `f/0660.jpg` | Media lámpara cortada por el borde de arriba | Ocultarla en esos primeros planos |
| B8 | 12,87-13,9 · 17,6-19,3 | `z/n206.jpg` | Walter y Leandro siguen cortados por los bordes, un poco menos que en la r1 | Abrir la cámara un 5 % |
| B9 | 49,8-52,9 | `z/n747.jpg`, `z/n790.jpg` | Asoman las puntas de los zapatos en el borde de abajo, y el brazo y el codo a la derecha de la tarjeta | Cámara un poco más cerca |
| B10 | 39,4-40,2 | `f/0595.jpg` | "se terminó 22:13" gris sobre gris, chico y con poco contraste | Un gris más oscuro |
| B11 | portada | `portada.png` | El brillo del ojo derecho se sale de la pupila y el sello pisa apenas el mentón | Sello 15 px más abajo; ojo opcional |

## Defectos de la r1, uno por uno
| r1 | Estado | Nota |
|---|---|---|
| A1 oscuridad | Resuelto | Píxeles bajo 40/255 en mi medición: 12 % en el plano del reloj; máximo 27 % en la carta de Q2 (el marco del celular). Las siluetas se leen |
| A2 carta tapada y renglón vacío | Resuelto | Avisos y rótulo fuera del celular; ningún plato tapado |
| A3 sello encimado | Resuelto | |
| M1 portada: reloj cortado | Resuelto | Reloj entero, también en el 4:5 |
| M2 pared vacía | Resuelto | Lámparas y luz; en los primeros planos de Fabián queda pared lisa, sin molestar |
| M3 Fabián tapado | A medias | Bien en el cuadro 0 y en Q1; falta "¿Al pan?" (M2 de esta ronda) |
| M4 "Tira de asado$ 800" | Resuelto | |
| M5 "quedan 9" | Resuelto | |
| M6 domingo y 23:40 | Resuelto | Dice "Sábado, 23:40." |
| M7 puntas de la boca sobre el bigote | Resuelto | Queda la boca rectangular de 19,5 (M4 de esta ronda) |
| M8 manos y pinza | A medias | Bien en P5, Q3 y Q3r: remache, puño y lejos de la cara. Falta el cierre (M3 de esta ronda) |
| M9 chaleco | Resuelto | Tirantes hasta el cuello, sin astillas |
| M10 celular de Susana | Resuelto | Los cuatro platos se leen; la mano lo sostiene desde abajo |
| B1 cola de "¡Quedó!" | Resuelto | |
| B2 birome | Resuelto | |
| B3 colas de "¿Tira?" y "¿Provoleta?" | Resuelto | |
| B4 rótulo sobre la carta | Resuelto | Pero bajó a la zona de Instagram (M1 de esta ronda) |
| B5 24 → 32 | A medias | Los números, bien; el rótulo sigue pegado (B3) |
| B6 insertos de Raúl | Resuelto | Azul liso |
| B7 celular y pinza de Raúl | Resuelto | |
| B8 y B9 mirada al reloj | Resuelto | |
| B10 cabezas cortadas | A medias | B8 de esta ronda |
| B11 mano en "A vos." | Resuelto | |
| B12 zapatos y brazo en el cierre | A medias | B9 de esta ronda |

## Lo que se pidió mirar
- **Zona de Instagram:** fuera de lugar, "Pidieron: $ 0" (M1) y "scalerics.com" (B1). "El mozo ve cuánto queda", "Qué faltó y a qué hora" y el rótulo de Q2 terminan en y ≈ 1652-1667, pero el texto cae casi todo por encima de 1620: justos, se aceptan.
- **"Ensalada" que sube** (30,93-31,13, `z/D.jpg`): entra desde abajo como un scroll, cortada solo mientras se mueve, y termina entera. Queda una franja clara de unos 45 px debajo: no parece un renglón vacío.
- **Colas de burbujas:** todas apuntan a quien habla, incluidas las tres del coro.
- **Cortes:** los 29 sin cuadro negro, texto fantasma ni salto. Raúl entra caminando desde el borde en 15,27 y 32,47: se lee como entrada.
- **Portada en 4:5 (y 285-1635):** todo el texto, la cara y el reloj quedan adentro; en miniatura se leen el título y el reloj.
