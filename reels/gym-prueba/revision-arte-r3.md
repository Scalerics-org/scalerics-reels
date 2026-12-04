# gym-prueba · revisión de arte r3 (QA visual independiente sobre renders/gym-prueba-final.mp4, 44,87 s)

Material en `renders/qa-arte-r3/`: cuadros cada 0,25 s (`f/`, 179), hojas de 3 s (`hoja01-15.png`, la hoja N arranca en
(N-1)·3 s, 6×2 cuadros cada 0,25 s), cuadros grandes (`full/`), 30 fps ±0,3 s en los 19 cortes (`c/cut_<seg>.png`,
agrupados en `c/va.png`, `c/vb.png`, `c/vc.png`) y recortes (`c/c_17.png`, `c/z_4.4.png`, `c/c_p2.png`).

**Veredicto: no se entrega todavía.** Lo de r2 está casi todo resuelto (N1 Perdón, N3, N4, N5, N8, N9 bien), pero el
arreglo de P4c dejó el remate visual roto: la botella de Mauro queda cortada por el borde derecho y la guía del rótulo
apunta al borde. 1 ALTA · 3 MEDIA · 8 BAJA. Ortografía revisada en burbujas, chips, rótulos, interfaz y tarjeta: sin
errores. Sin texto fantasma, sin pantallas negras, cortes limpios a 30 fps.

## Estado de r2

| r2 | Estado | Nota |
|----|--------|------|
| N1 ALTA mano en la cara en "Perdón." | Resuelto | La mano baja al pecho, lejos de la boca. Queda M2 (el celular de canto parece un palito verde atravesando el puño). |
| N2 P4c vidriera / botella | **No resuelto, empeoró** | A1. |
| N3 P4b brazos / solape / bordes | Resuelto | Separados, mano izquierda al pecho, los dos enteros (16,0-16,9). Solo el codo derecho de Mauro toca el borde (BAJA). |
| N4 Q5m puño que cruza a Graciela | Resuelto | Mano levantada del lado de afuera (`full/t39.7.png`). |
| N5 Q5 Mauro tapado | Resuelto | Mauro y Graciela en el hueco entre Flor y Vera; cartel ESTUDIO MAURO legible (`full/t37.0.png`). Bordes: B3. |
| N6 Q1 bordes / tablet / mostrador | Resuelto a medias | Tablet de frente con la ficha, bien. Nuevo: la burbuja de dos renglones tapa los ojos de Vera (M1) y la mano de Vera flota (M3). Flor toca el borde derecho y el frente crema sigue ocupando ~30 % de abajo (B4). |
| N7 mano-papa en la planilla | Resuelto | Ya no se ve la mano; mate y termo en el mostrador. |
| N8 P2 cortados | Resuelto | Los dos enteros. Queda B1 (primer instante). |
| N9 sombra de la botella | Resuelto | `c/cut_6.97.png`. |
| N10-N18 (BAJAS) | Mayormente resueltos | N12 celular más abajo, se ve la boca; N14 monitor con planilla; N11 tarjeta separada del labio. Siguen: N13 (B5), N15 (B6), N16 (botella flota en P2i, sin cambios, aceptable), N17 (B7), N18 Vera saluda con el puño (B8). |

## ALTA

| # | Seg | Cuadro | Defecto | Sugerencia |
|---|-----|--------|---------|------------|
| A1 | 16,98-17,93 (P4c, el remate "Y la botella.") | `c/c_17.png`, `full/p_17.png` (t 17,1 / 17,4 / 17,8) | La botella "ESTUDIO MAURO" queda **pegada y cortada por el borde derecho** todo el plano (en 17,8 media botella fuera de cuadro); la etiqueta no se lee; Flor no está tomando (la botella está al costado de la mejilla) y la guía del rótulo "La botella de Mauro" termina en el borde. El objeto del remate parece mal encuadrado: el espectador lo nota. | Encuadrar con la botella adentro: cámara corrida a la derecha o Flor más a la izquierda (la columna de vidrio puede quedar en el borde izquierdo), botella en la boca o delante del pecho, con "ESTUDIO MAURO" de frente y ≥ 40 px; la punta de la guía sobre la botella, ≥ 60 px del borde. |

## MEDIA

| # | Seg | Cuadro | Defecto | Sugerencia |
|---|-----|--------|---------|------------|
| M1 | 21,9-22,33 (Q1, "¡Me mató! Me encantó.") | `full/p_q1.png` (3er cuadro, t 22,2), `hoja08.png` | Cuando la burbuja pasa a dos renglones, **tapa los ojos y la frente de Vera**; solo se le ve la boca. Regresión de M5 de r1. | Burbuja más arriba (hay lugar entre el chip de fecha y el cartel VERA) o cola desde la derecha sobre el fondo, sin pisar la cara de Vera. |
| M2 | 3,45-4,37 ("Perdón.") | `full/p_3.6_4.5.png` | El celular bajado queda de canto: se ve como un palito verde que **atraviesa el puño** de lado a lado y tapa los renglones Tati/Fede/Romi de la planilla. Se lee como una birome o un objeto clavado en la mano. | Celular de dorso o 3/4 a cámara (se ve como celular), con los dedos alrededor, y la mano un poco más abajo/afuera de la planilla. |
| M3 | 20,69-22,33 (Q1) | `full/p_q1.png` | La mano de Vera aparece sola a la altura de la tablet, sin brazo visible (el cuerpo de Vera está detrás del mostrador): mano suelta flotando. | Sacar la mano o mostrar el antebrazo apoyado en el mostrador hasta la tablet. |

## BAJA

| # | Seg | Cuadro | Defecto | Sugerencia |
|---|-----|--------|---------|------------|
| B1 | 4,37-4,65 (primer instante de P2) | `c/z_4.4.png`, `c/c_p2.png` | Flor arranca inclinada con el pelo sobre el ojo y la mano de Mauro con la botella a centímetros de su cara; la botella está al lado de la mano, no en ella. Dura ~0,3 s. | Arrancar el plano con Flor ya derecha o la mano de Mauro más baja; la botella dentro de los dedos. |
| B2 | 3,4-3,9 | `hoja02.png` | La burbuja "Gomería, buenas." sigue mientras Mauro ya bajó el celular. | Que baje el celular cuando se va la burbuja. |
| B3 | 36,0-39,4 (Q5) y 39,43-40,13 (Q5m) | `full/p_q5.png` | Flor toca/corta el borde izquierdo y Vera el derecho; ~17 % de arriba navy vacío. En Q5m Graciela cortada a la mitad por el borde izquierdo. | Cámara un poco más baja y abierta. |
| B4 | 20,69-22,33 (Q1) | `full/p_q1.png` | Flor (pelo y brazo) toca el borde derecho; el frente crema del mostrador ocupa ~30 % de abajo. En los 2 primeros cuadros tras el iris el cartel VERA aparece a medias (`c/cut_20.5.png`). | Correr a Flor ~40 px a la izquierda; cartel presente desde el primer cuadro. |
| B5 (N13) | 29,98-33,48 (Q3v) | `hoja11.png` | Cartel VERA · FUNCIONAL cortado a la derecha y tapado por la burbuja ("NCIONAL"); la tablet cortada por el borde derecho. | Cámara un poco a la izquierda o cartel fuera de cuadro del todo. |
| B6 (N15) | 33,48-35,98 (Q4) | `hoja12.png` | Arriba, el renglón "Romi" y un trozo del círculo verde de SOCIO cortados por el borde superior. | Bajar la planilla medio renglón o arrancar en "Juan P.". |
| B7 (N17) | 11,8-13,8 (P4 push-in) | `hoja04.png`, `hoja05.png` | El vinilo "VERA · FUNCIONAL" se corta arriba durante el push-in. | Cámara un poco más alta en el tramo final. |
| B8 (N18) | 38,9-39,4 (Q5) | `full/t39.2.png` | Vera saluda con el puño cerrado (no mano abierta). | Mano abierta. |

## Portada (`portada.png`)
Sin cambios respecto de r2 y correcta: Mauro con el celular "Llamando… 099 4??" llenando la mitad de arriba, cuadro
limpio, "VIERNES, 20:10." / "¿FLOR? ¿FLAVIA?" / sello GIMNASIOS verde, fondo navy, texto dentro de y 285-1635.
