# tienda-reyes · revisión de arte · ronda 2

Sobre `renders/tienda-reyes-final.mp4` (53,0 s, 795 cuadros) y `portada.png`. Primero a ciegas: hojas cada 0,25 s (`h01`-`h22`), 3 cuadros antes y 4 desde cada corte (`c01`-`c14`), zooms (`z*`, `y*`). Después, contra r1.
Evidencia en `/tmp/qa-tienda-reyes-arte2/` (`f/NNNN.jpg` = cuadro N, segundo (N-1)/15). No abrí NOTAS-constructor.md.

**Veredicto: 0 ALTA, 4 MEDIAS, 9 BAJAS. Falta una corrección corta y el render a 30 fps.**

## Antes de publicar
- **El MP4 está a 15 fps** (el maestro también); `paso10.sh` usa 30 por defecto. El de entrega tiene que ser a 30, y hay que mirar otra vez los cortes: la mitad de esos cuadros todavía no existe.

## MEDIA
1. **0-4,87, 11,20-11,87 y 14,73-16,67 · quedan restos del dedo sobre la pantalla del celular de Melchor:** dos astillas color piel sueltas al lado del micrófono. Es el resto del punto 3 de r1. En el primer plano de 14,73 se ven bien; también están en la portada. Alejar ese dedo del vidrio u ocultarlo. `z1.jpg` (15,5), `p.jpg`.
2. **17,33 → 17,40 · la mano y el brazo de Paola desaparecen de un cuadro al otro** apenas cierran el círculo del 11. Tienen que salir de cuadro por la izquierda en 3-5 cuadros. `y1.jpg`, f/0261, f/0262.
3. **21,00-21,13 · el camello desaparece detrás de Baltasar en dos cuadros:** entero en 21,00, solo las orejas en 21,07, nada en 21,13, y el arnés verde se hunde con él. Se lee como un error justo antes de "Ese no se corre.". Dejarlo quieto o sacarlo desde el corte de 20,47. `z3.jpg`, f/0316-0318.
4. **41,27-42,27 · brazos de Paola en "¿A nombre de quién?":** el antebrazo derecho del cuadro es un cilindro verde con punta redonda que no se une al hombro. Bajar el codo detrás del mostrador o acercarlo al cuerpo. `z1.jpg` (41,6), f/0625.

## BAJA
5. 36,47-38,07 · la mano de Mica parece suelta sobre el mostrador: la manga navy se pierde contra la tapa navy y se hunde en ella. Subir la muñeca o aclarar el puño. `z1.jpg` (37,6), `y3.jpg`.
6. 33,93-35,47 · entre Gaspar y Baltasar, a la altura del hombro, asoma un bulto beige: es el camello agachado. Ocultarlo en ese plano. `z5.jpg` (34,5).
7. 17,80-20,40 · la punta del marcador atraviesa el puño de Paola: un triangulito rojo debajo de la manga. `z1.jpg` (18,5).
8. 13,40-14,67 · el 7 no está centrado en su círculo y lo toca a la derecha; por el borde derecho asoman pedazos del almanaque y de letras. Centrar el 7 y tapar el fondo. `z5.jpg`, `y2.jpg` (14,6).
9. 44,47-46,47 · la tablet, de canto, toca el pelo de Mica y parece una varilla; Mica queda cortada por el borde derecho. `z1.jpg` (45).
10. 9,60-11,13 · el rótulo de la plata queda pegado al contador y al borde del cuaderno. Unos 20 px de aire. `h05.jpg`.
11. 51,47-53 · la tarjeta de scalerics.com queda pegada a la de "Comentá REYES". Separarla unos 20 px. `y2.jpg` (51,8).
12. 49,87 · la esquina de la capa muestra el ribete mezclado con el blanco. Se ve un instante. `z4.jpg`.
13. 40-41,20 · Paola toca el borde izquierdo en el general. `z4.jpg` (40,5).

## Contra r1
| r1 | estado |
|---|---|
| 1 marcador flota (ALTA) | Corregido: va en el puño, y el trazo sale de la punta. Quedó la desaparición de la mano (2) |
| 2 el 11 cortado | Corregido: 6, flecha y 11 se leen enteros en los dos planos |
| 3 pulgar en la pantalla | A medias: ver 1 |
| 4 brazo en el mostrador, cierre | Corregido |
| 5 mangas hundidas en el mostrador | Corregido el hundimiento; queda el codo suelto (4) |
| 6 burbuja sobre el camello | Mejor: se le ve la cara, la burbuja le roza una oreja |
| 7 general chico | Mejor: los monopatines llenan el tercio de abajo |
| 8 Paola con el ojo cortado | Corregido |
| 9 tablet que desaparece | Corregido: está en todo Q3 y en el cierre |
| 10 plazo vencido | Corregido: 20:00 |
| 11 datos del cuaderno | Corregido: Tacuarembó 4, Cerro Largo ¿5? |
| 12 lana y motas del camello | Sin motas; la lana sigue leyéndose algo a escamas, aceptable |
| 13 cola de la burbuja de Mica | Corregido |
| 14 monopatín en el zócalo | Corregido |
| 15 orejas detrás de la corona | Sigue: ver 3 |
| 16 rótulo sobre el encabezado | Corregido: va abajo del botón |
| 17 pulso sobre el texto | Corregido |
| 18 "1 llegan" | Corregido: arranca en 2 |
| 19 rótulo sobre el cuaderno, REYES sobre el 8 | Corregido; queda el aire (10) |
| 20 chip del encuadre repetido | Corregido: misma posición |

## Continuidad de Mica
Mismo peinado, ropa y lugar respecto de Paola en P2, Q2, Q3 y el paseo. En 43,67 parece pegada a Paola y en 44,47 separada: es el cambio de ángulo, no un salto de posición.

## Portada
Aprobada, salvo las astillas del dedo (1), que a 360 px no se ven. Sello, "Miércoles 30." y "¿Llega para Reyes?" se leen a 360 px, caras limpias, todo dentro de 285-1635. `p.jpg`

## Lo que está bien
Cortes sin cuadros vacíos ni texto fantasma, iris limpio, boca de Melchor sincronizada en "Melchor.", negación del camello clara, chips legibles, paseo con las manos en el manubrio, sin errores de ortografía.
