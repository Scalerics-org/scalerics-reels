# gym-pausa · revisión de arte r3 (QA visual sobre el MP4 final)

Fuente: `renders/gym-pausa-final.mp4` (51,29 s, 1080x1920, 30 fps). Solo ffmpeg, sin Chrome.
Método: 205 cuadros cada 0,25 s en hojas `/tmp/claude-0/rev/gym-pausa-arte-r3/h/h0..h8.png` (6 s por hoja; el reloj de
cada hoja arranca en 0: sumar 6·n); tiras de 12 cuadros a 30 fps desde -0,2 s en 38 cortes (scene detection +
`tiempos3d.js`): `.../cortes/c<t>.png`, agrupadas en `.../cortes/g_00..g_09.png`; cuadros a tamaño completo en `.../full/`
(`a1..a4.png` y `t<seg>.png`), la portada con la guía 285-1635 (`full/portada-guia.png`) y su mitad de arriba
(`full/portada-arriba.png`).

**Veredicto: SE ENTREGA desde arte.** Ningún defecto de gravedad alta. Los 4 medios de r2 están corregidos. Queda un medio
en la portada (Mauro cortado por el borde) que conviene arreglar si hay tiempo, pero no frena la entrega; el resto, bajos.

## Estado de los defectos de r2

| # | Estado | Nota |
|---|---|---|
| M-a Q5g, Sole tapa a Mauro | **Corregido** | 46,87-48,26: las tres caras separadas (Mauro · Graciela · Sole), Mauro con una torta frita a la altura del pecho, Graciela con otra, Sole con la bolsa. `full/t47.4.png`, `full/t48.0.png`. Ver B-r3c (Sole rozando el borde). |
| M-b Valizas, cola hacia Sole | **Corregido** | Caja navy sin cola, "Graciela:" en verde arriba: se lee como voz en off. `full/t21.9.png` |
| M-c escoba ilegible | **Corregido** | Cepillo navy con cerdas verdes y crema, al costado del bollo, cámara baja: se lee escoba. `full/t15.8.png`, `full/t16.1.png` |
| M-d piel de Graciela en P4g | **Corregido** | En el contraplano (19,87-21,5) la piel es durazno claro, igual que en P3/Q5. `full/t20.5.png` |
| B-n1 "12 congelados" salta | **Corregido** | Abajo al centro en P3e (entra 15,70) y en P3b (16,37): mismo lugar y tamaño. `cortes/c16.37.png` |
| B-n2 "Hecho." salta | **Corregido** | La burbuja queda arriba a la izquierda durante la salida de Graciela y el viaje, y pasa directo a subtítulo con "Quedás congelada." (3,73). `cortes/c3.6.png` |
| B-n3 socio de enero (nuca) | Sin cambio (bajo) | 8,63-10,47. |
| B-n4 Mauro asoma en el viaje | **A medias** (bajo) | 3,73-3,95: media cabeza de Mauro (oreja, barba, sin ojo) entra por el borde izquierdo mientras pega el post-it; se lee como "su cabeza en primer plano", no molesta. `cortes/c3.6.png` cuadros 8-11 |
| B-n5 celular en la boca | **Corregido** | Celular a la altura del pecho en P3 y Q5. |
| B-n6 portada | **A medias** | Ver M-r3a. FREEZER se lee entero y el sello ya no lo tapa. |
| B1, B3, B4, B5, B6, B10, B11 | Sin cambio (bajos) | Bolsa con manchas tipo gruyere (44,7-48,2); cierre con franja gris lisa abajo (~1700-1920), tablet cortada a la derecha y sin torta frita en la mano de Mauro. |
| M6 Valizas (bañista y peto) | Sin cambio (bajo) | El bañista de la derecha sigue cortado por arriba (sin cabeza) y el peto de Sole es un rectángulo blanco liso. `full/t21.9.png` |

## Defectos nuevos o que quedan

### Alta
Ninguno.

### Media

| # | Segundo | Defecto | Cuadro | Arreglo |
|---|---|---|---|---|
| M-r3a | portada | Mauro no está entero: la mitad izquierda de su cabeza queda cortada por el borde (se ve un ojo, la nariz y el bigote), y la mitad de abajo de la cara cae en sombra fuerte. La puerta del freezer también toca el borde derecho (LUCÍA, SOLE y MICA pegados al borde). Lo demás está bien: los 12 post-its pegados, planos sobre la puerta y en grilla, nada flotando; FREEZER grande y legible; sello, "Diciembre, 19:00." y "¿Me congelás?" dentro de y 285-1635 sin pisar nada importante; sin texto del video asomando. Detalle menor: en la portada Mauro pega GRACIELA (el primer post-it) con los otros 11 ya puestos; no se nota. | `portada.png`, `full/portada-guia.png`, `full/portada-arriba.png` | Volver a sacar el fondo limpio con la cámara ~0,25 m más atrás o 10-15° abierta (o `zoom` < 1 si portada.mjs lo deja): la cabeza de Mauro entera a la izquierda y la puerta con un margen a la derecha; si la cara queda oscura, la luz de cara (`caraL`) también en VER=portada. No frena la entrega. |

### Baja

| # | Segundo | Defecto | Cuadro | Arreglo |
|---|---|---|---|---|
| B-r3a | 48,20-48,26 | La tarjeta "Comentá PAUSA" entra (chica, escalando) sobre el plano general Q5g, encima de Graciela, 2 cuadros antes del corte al cierre. | `full/t48.2.png`, `cortes/c48.27.png` cuadros 3-4 | Que la tarjeta arranque en el corte (`c`) aunque la voz de m18 empiece 0,14 s antes. |
| B-r3b | 38,03-38,40 | En la bajada de cámara de Q4 el sombrero de Sole cambia mucho de aspecto en ~0,1 s (de ala ancha marrón vista de arriba a canotier tostado con cinta navy); es la cámara, pero el movimiento es tan rápido que parece cambio de modelo. | `full/t38.2.png` vs `t38.3.png` (`full/a2.png`) | Bajada más lenta (0,4-0,5 s) o arrancar el plano ya a la altura final. |
| B-r3c | 46,87-48,26 | En Q5g la nuca de Sole roza el borde derecho del cuadro. | `full/t47.4.png` | Cámara 0,1-0,15 m a la izquierda o un poco más abierta. |
| B-r3d | 15,7-16,36 | El bollo tiene una ranura gris ovalada en el medio (parece un ojo o una moneda). | `full/t16.1.png` | Sacar/ocultar esa pieza o darle color de post-it. |

## Sin defectos en
Cuadro 0 (GIMNASIOS, chip, las dos caras, la heladera con FREEZER); push-in a la puerta; los 12 post-its en cuatro
columnas y el contador 1 → 12; la caída de enero con GRACIELA · ENERO al final; puerta pelada con gotas; la escoba; los
rótulos de la plata (≥ 1,5 s, abajo, mismo lugar); "SOLE · HASTA QUE VUELVA" grande; contraplano P4g; Valizas con la caja
de off; "Marzo." y los dos rótulos; cartel (no dice Scalerics) y el iris; toda la interfaz de la parte 2 (pausa, calendario,
panel, cobro del 1/1, avisos, "Voy"); Q5 partido en dos con el contraplano Q5m ("Febrero, sí." limpio, tablet con la
pantalla Socios); "¡Volví!" con push-in; Q5g con las tres caras y las tortas; tarjeta de cierre con PAUSA y la línea chica
con scalerics.com. Sin cuadros negros, texto fantasma ni saltos en los 38 cortes revisados. Ortografía correcta.
