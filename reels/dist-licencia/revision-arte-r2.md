# dist-licencia · revisión de arte · ronda 2 (independiente)

Mirado: `renders/dist-licencia-final.mp4` (15 fps, 54,07 s, 811 cuadros) y `portada.png`. Cuadros cada 0,25 s, 3 antes y 5 desde cada uno de los 38 cortes, Q4 cuadro por cuadro y ampliaciones.
Rutas en `partes/tmp/ra2/`: `f####.jpg` = cuadro a tamaño real (número = segundo x 15) · `h00-h18` = cada 0,25 s · `c00-c09` = cortes · `q2`, `q4`, `z0-z4` = ampliaciones.
A 15 fps no se ven bugs de un solo cuadro de los 30 fps: repetir los cortes sobre el render final. El sonido no lo revisé.

**Veredicto: pasa. 0 altas, 1 media (solo la portada, no pide render), 14 bajas.** Ninguna baja justifica por sí sola otra ronda.

## Media
| # | seg | qué se ve | sugerencia | cuadro |
|---|---|---|---|---|
| N1 | portada | Nueva: una línea gris de 2 px cruza todo el ancho en y 262-263, justo donde termina el rectángulo que tapa el letrero. Contrasta con el navy de arriba y de abajo. En la grilla 4:5 no entra (empieza en y 285); en la portada entera, sí. | Bajar el `drawbox` de 262 a 266 px y rehacer `portada.png`. | portada.png, z4 |

## Bajas
| # | seg | qué se ve | sugerencia | cuadro |
|---|---|---|---|---|
| B1 | 9,60-9,87 y 37,60-37,87 | La mano del Ruso ya toca la hoja, pero queda pegada a su nariz: por un instante parece que se la toca. | Mano 10-15 cm a la derecha, hacia el centro de la hoja. | f0147, f0566, z0 |
| B2 | 20,53-22,53 | El rótulo de la plata tapa la primera letra del paquete: se lee "PAGHETTI" y después "AGHETTI". | Paquete un poco más arriba o rótulo 40 px más abajo. | f0330, z4 |
| B3 | 43,33 y 43,53-43,80 | Al subir los brazos, un cuadro sin antebrazos; después la persiana sigue sola y las manos quedan arriba 0,3 s. Se lee como que la soltó. | Bajar los brazos 0,1 s antes. | f0650, f0656, q4 |
| B4 | 45,80-46,13 | El recuadro "De vuelta al depósito" está vacío 0,35 s; en el primer cuadro falta la tercera fila. Funciona como espera del 0. | Nada, o las tres filas desde el primer cuadro. | f0687, c08 |
| B5 | 45,80-47,73 | "De vuelta al depósito" queda a unos 8 px del borde verde de cada lado. | Letra 6-8 % más chica. | f0694, z4 |
| B6 | 44,60-45,73 | La burbuja "Dijiste el dieciocho." tapa el letrero del camión y deja "DORA"; el de abajo se corta en "REP". | Camión corrido o sin letrero en ese plano. | f0675 |
| B7 | 50,73-54,00 | El pulgar cae entre "Vuelvo" y "14:30." y roza el 1. Se lee igual. | Mano 30 px más abajo. | f0790, z2 |
| B8 | 35,67-36,33 | En "Pará." Rubén mira a la ventanilla y no se le ve la boca. La burbuja lo salva. | Girarlo un poco a cámara. | f0540, q2 |
| B9 | 49,53-50,67 | La cola larga de "Media hora." cruza la cinta y el canto del cartel. | Nacer 40 px más a la derecha. | f0758, z2 |
| B10 | 0-1,47 | Arriba de "DISTRIBUIDORAS" asoma "GRACIELA" cortada por el borde. | Subir la cámara o el letrero. | f0000 |
| B11 | 3,13-4,07 | "Todos, jefe." sigue cortando "LICENCIA" al medio. | Sobre el letrero. | f0056 |
| B12 | 7,67-9,1 | La burbuja sigue sobre el cuerpo de Rubén, con la cola en el cuello. | Arriba, junto al cartel. | f0120 |
| B13 | 40,07-40,40 | "Se acomoda la camisa": siguen los dos puños cerrados. | Dejar los brazos en jarra. | f0604, z3 |
| B14 | varios | Picos en los hombros de los chalecos; Graciela vuelve a pasar a los 35,3; las dos tarjetas del cierre quedan pegadas. | Opcional. | f0672, f0532, f0795 |

## Defectos de la r1, uno por uno
| r1 | estado | qué se ve ahora |
|---|---|---|
| A1 antebrazo cortado | **resuelto** | Remera más clara, codo pegado, la mano agarra el manillar y el antebrazo baja detrás de la caja (f0672). |
| M1 reacción a "Sí, a vos." | **resuelto** | 0,73 s sin parpadeo, y el Ruso mirándolo de atrás suma (f0262). |
| M2 jerarquía de "Sí, a vos." | **resuelto** | Letra claramente mayor, al centro, 1,5 s, aire a los lados al final (f0255). |
| M3 palma abierta | **resuelto** | Brazos caídos, boca abierta, la mirada se va: se lee "me quedé sin palabras" (f0641). |
| M4 plata opaca | **resuelto** | Cifra crema, es lo primero que se ve; los "Cerrados" también se leen (f0306, f0075). |
| M5 rótulo sobre la carga | **resuelto** | El camión queda libre 0,5 s y después el rótulo va abajo (f0296-f0303). |
| M6 hoja de ruta | **resuelto** | Completa desde que entra, 1,8 s. |
| M7 "Para la vuelta ✓" | **resuelto** | 0,5 s elegido, texto y tilde despejados. |
| M8 rótulo de las cajas | **resuelto** | Tres renglones enormes, lo que mejor se lee del plano (f0675). |
| M9 Héctor y la persiana | **resuelto** | Las manos llegan al borde y la acompañan; queda B3. |
| M10 mano del Ruso | **a medias** | Mano abierta y tocando la hoja, pero pegada a la nariz: B1. |
| M11 quién habla en la cabina | **resuelto** | Rubén cierra la boca y el Ruso mueve la cabeza (q2). |
| M12 colas de Q5 | **resuelto** | Cada una llega a su cabeza. |
| M13 piernas de Rubén | **resuelto** | Muslos, rodillas y botas sobre la caja sin etiqueta (f0750, z2). |
| M14 cartel en la mano | **resuelto** | Agarrado desde abajo, sin cinta, separado de la cara; queda B7. |
| M15 texto tenue en la portada | **resuelto** | Sin rótulos detrás; aparece N1. |

Bajas de la r1. Resueltas: persiana lisa abajo de los insertos, círculo del toque sobre el texto, fondo del panel, "pregunta antes" sin sujeto, sello bajo y 285. Mejor: planos de 0,4 s, que ahora duran 0,5. Siguen: B10 a B14 y los lentes de Héctor.

## Datos y ortografía de los textos cambiados
- **Hoja de ruta:** "Hoy: 5 de 14". Paradas 1 y 2 + "+ 3 paradas" = 5. Graciela + Héctor + "y 7 más · licencia" = 9. 5 + 9 = 14. Bien.
- **Panel:** 5 + 6 + 3 = 14; 6 + 3 = 9 cerrados, igual que "9 de 14, cerrados". El 0 es coherente.
- **$ 216.000:** misma cifra en los dos rótulos, 9 x 24.000. "de vuelta al depósito" calca el renglón del panel y ya no se lee como plata devuelta.
- **Fechas:** "Del 4 al 17", "hasta el 17", "Va el lunes 18.", "Lunes 18, 8:00." y "Dijiste el dieciocho." coinciden. El reloj del cierre marca 14:30.
- **Ortografía:** tildes, signos de apertura y voseo bien en todo lo cambiado. "el sistema pregunta antes" ya no parece un imperativo.

## Defectos nuevos de la corrección
Uno medio (N1) y cinco bajos (B1, B2, B3, B7, B9). Sin texto fantasma ni cuadros vacíos en los cortes.
