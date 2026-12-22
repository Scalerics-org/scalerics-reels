# gym-pausa · revisión de arte r2 (QA visual sobre el MP4 final)

Fuente: `renders/gym-pausa-final.mp4` (51,01 s, 1080x1920, 30 fps). Solo ffmpeg, sin Chrome.
Método: 204 cuadros cada 0,25 s en hojas `/tmp/claude-0/rev/gym-pausa-arte-r2/h0..h8.png` (6 s por hoja, 6x4);
tiras de 10 cuadros a 30 fps desde -0,1 s en 36 cortes (scene detection + `tiempos3d.js`): `.../cortes/c<t>.png`,
agrupadas en `g0..g11.png`; tiras extra: salida de Graciela y viaje a la puerta (`cortes/salida.png`, 2,9-4,2 s a 15 fps),
sombrero de Q4 (`cortes/sombrero.png`), iris del cartel (`cortes/iris.png`, 25,25-26,35 a 10 fps); cuadros a tamaño
completo en `.../full/` (montajes `a1..a6.png`, recorte del ventilador `z_fan.png`) y la portada.

**Veredicto: sin defectos de gravedad alta. Se puede entregar desde arte**; quedan 4 medios (recomendable arreglar
M-a y M-b si hay otra ronda) y bajos.

## Estado de los defectos de r1

| # | Estado | Nota |
|---|---|---|
| A1 ventilador atraviesa al socio | **Corregido** | El ventilador queda delante del socio de la izquierda (la rejilla trasera se dibuja por encima de su camisa: no hay intersección). Ver baja B-n3 por composición. `full/z_fan.png` |
| A2 plano a dos sin caras | **Corregido** | P1, P3, Q1 y Q5: Mauro de 3/4 y Graciela de perfil/3/4, sin taparse (`full/a1.png`, `a3.png`, h1 fila 4, h6/h7). Graciela sale limpia por la derecha antes del viaje a la puerta (3,1-3,6 s, `cortes/salida.png`). Los insertos del débito ya no tapan a Mauro. |
| A3 escoba P3e | **A medias** (baja a media, M-c) | Ya no hay puños flotando y el bollo está entero y centrado, pero no se lee escoba: un palo crema con anillo verde y un taquito blanco detrás del bollo, sin cerdas. Se lee "un palo empuja un bollo". `full/a4.png` (1.º y 2.º) |
| A4 rótulo de la plata 0,53 s | **Corregido** | Entra con "…Se descongelaron." (16,58) y sigue igual, mismo lugar y tamaño, en P4i hasta ~18,5: ~1,9 s. Puntuación ok (B7). `full/a4.png` 4.º, `full/a5.png` 1.º |
| M1 PATO encima de GRACIELA | **Corregido** | Cuatro columnas limpias, los 12 legibles. `full/a2.png` 1.º |
| M2 columna derecha cortada / manija | **Corregido** | LUCÍA, SOLE, MICA enteros, lejos de la manija. |
| M3 burbuja de Sole tapa la muda de Nacho | **Corregido** | `cortes/g11.png` |
| M4 gotas sobre FREEZER | **Corregido** | Bajan por debajo de la palabra. h2 fila 2 |
| M5 piso vacío al final de enero | **Corregido** | GRACIELA · ENERO queda en el piso hasta el corte. `full/a3.png` 1.º |
| M6 Valizas | **A medias** | Canasta visible y subtítulo arriba. Peto sigue blanco liso; el bañista sigue con la cabeza cortada por el borde derecho. Defecto nuevo ahí: M-b. |
| M7 sombrero de Sole aparece de golpe | **Corregido** | Sombrero desde el primer cuadro de Q4; lo que cambia de forma en 37,9-38,1 es la cámara que baja (se ve la copa desde arriba y luego de frente), no un cambio de modelo. `cortes/sombrero.png` |
| M8 rótulo Q4i 0,4 s | **Corregido** | De ~38,7 a 40,3 (~1,6 s). |
| M9 Q5g | **A medias** (M-a) | Sole entera, pero sigue tapando: de Mauro se ve medio ojo y una mano; Graciela asoma a medias detrás. |
| M10 tablet de dorso | **Corregido** | Se ve la pantalla "Socios" en el atril en Q1/Q5 (chica, pero se lee como sistema). |
| B1 mano que señala | Sin cambio | Dedo índice, no palma. |
| B2 mudas encimadas | **A medias** | Majo y Lucía separadas; Rodri sigue montada sobre la esquina inferior de Lucía (7,5-8,6). `full/a2.png` 1.º |
| B3 socio sin tocar la puerta / sin botellas | Sin cambio | |
| B4 textos < 36 px | Sin cambio | "Hola, Graciela/Sole", "Desde:/Vuelvo:", calendario, "dom 31/1 · 18:00", línea chica final. |
| B5 cursor tapa letras | Sin cambio | "cu(o)ta" 29,3, "Confirm(a)r" 30,0, "Vo(y)" 39,6. |
| B6 celulares con la mitad de abajo vacía | Sin cambio | 30,2-31,0, 33,0-33,7, 35,0, 38,4-40,3. |
| B7 puntuación del rótulo | **Corregido** | |
| B8 iris corta "más tarde…" | **Corregido** | El texto sale (26,0) antes del iris, que abre desde abajo. El verde sin texto ahora dura ~0,1 s antes de que asome el iris (26,07): no molesta. `cortes/iris.png` |
| B9 burbuja de Graciela en P4x | **Corregido** | "Marzo." entra con el rótulo. |
| B10 bolsa gruyere / lentes | Sin cambio | Manchas redondas tipo queso (44,5-47,9). |
| B11 cierre: franja gris, tablet cortada, sin torta | Sin cambio | Franja gris lisa y 1700-1920; tablet cortada a la derecha; la torta no se ve. `full/a6.png` 2.º |
| B12 "Quedás congelada." sin cola | Aceptable | |

## Defectos nuevos o que quedan

### Alta
Ninguno.

### Media

| # | Segundo | Defecto | Cuadro | Arreglo |
|---|---|---|---|---|
| M-a | 46,58-47,88 (Q5g) | Sole, en primer plano, tapa a Mauro (se le ve medio ojo y la mano) y a media Graciela. El reparto de tortas fritas (Mauro agarra una) no se lee; es el último plano antes del cierre. | `full/a6.png` 1.º (`full/t47.2.png`), h7 fila 4 | Sole a la derecha de Graciela o cámara más a la izquierda y más abierta: las tres caras sin superponerse; Mauro con la torta en la mano a la vista. |
| M-b | 21,5-22,45 (P4v, Valizas) | La burbuja "Se quedó en Valizas. Vende tortas fritas." tiene la cola apuntando a la cabeza de Sole, pero lo dice Graciela (en off). Sin sonido, parece que Sole habla de sí misma en tercera persona. | `full/a5.png` 3.º (`full/t21.8.png`) | Burbuja sin cola (o con cola hacia el borde, estilo voz en off), o un zócalo/subtítulo en lugar de burbuja. |
| M-c | 15,61-16,36 (P3e) | La escoba no se lee como escoba: palo crema + taquito blanco tapado por el bollo, sin cerdas; la mitad de arriba del cuadro es puerta lisa. | `full/a4.png` 1.º-2.º (`full/t15.75.png`, `t16.1.png`) | Cepillo grande y visible (base navy con cerdas verdes/crema) al costado del bollo, no detrás; cámara un poco más baja para que el cepillo y el bollo llenen el cuadro. |
| M-d | 19,85-21,5 (P4g) vs 10,47-13,7 y 40,3-46,6 | Continuidad del tono de piel de Graciela: en el contraplano P4g se ve marrón oscuro (casi como Mauro); en P3/Q5, a metros, se ve durazno claro. Parece otra persona. | `full/a5.png` 2.º vs 4.º | Igualar la luz del contraplano (más luz de relleno sobre la cara) o el material de piel en los dos planos. |

### Baja

| # | Segundo | Defecto | Cuadro | Arreglo |
|---|---|---|---|---|
| B-n1 | 15,69 → 16,36 | El rótulo "12 congelados, en post-its" salta de arriba (P3e) a abajo (P3b) en el corte. | `cortes/g1.png` | Mismo lugar en los dos planos (abajo). |
| B-n2 | 3,6-3,7 | La burbuja "Hecho." salta de arriba a la izquierda a abajo al centro un par de cuadros antes de pasar a subtítulo "Hecho. Quedás congelada.". | `cortes/salida.png` fila 2, 2.º | Que pase directo a la posición de subtítulo. |
| B-n3 | 8,62-9,6 (Ene) | El socio de la izquierda es una nuca grande cortada por el borde con el ventilador encima del cuerpo: no se lee como "socio transpirado", solo como una mancha de pelo y oreja. | `full/a2.png` 2.º-4.º | Correrlo un poco a la izquierda/atrás para que se le vea la cara de perfil. |
| B-n4 | 3,85-4,0 | En el viaje a la puerta, un pedazo de la cara de Mauro (ojo) asoma cortado por el borde izquierdo. | `cortes/salida.png` fila 2, 5.º-6.º | Cámara 0,1 m más a la derecha en ese tramo. |
| B-n5 | 10,47-13,7, 40,3-46,6 | Graciela sostiene el celular pegado a la boca/mentón (no "mostrándoselo" a Mauro). | `full/a3.png` 2.º | Celular a la altura del pecho, girado hacia Mauro. |
| B-n6 | portada | El sello GIMNASIOS tapa "FR" de FREEZER (se lee "EEZER"); el tercio izquierdo de la mitad de arriba queda vacío. Sin personajes (vale por "el objeto con el número que duele", pero es más flojo que las cuatro de referencia). Todo lo importante dentro de y 285-1635; sin texto del video asomando. | `portada.png`, `full/a6.png` 3.º | Sello arriba a la izquierda fuera de la puerta (sobra lugar) o puerta un poco a la derecha/abajo; si se puede, un cuadro con Mauro pegando el post-it. |

## Sin defectos en
Cuadro 0 (GIMNASIOS grande, chip, las dos caras, la puerta del FREEZER al fondo); salida de Graciela; los 12 post-its en
cuatro columnas; contador 1 → 12; post-its al piso con GRACIELA al final; puerta pelada con gotas; contraplano P4g (ya no
vacío: Graciela de frente toda la toma); "SOLE · HASTA QUE VUELVA" grande; rótulos de la plata legibles ≥ 1,5 s; cartel
(no dice Scalerics) e iris; toda la parte 2 de interfaz; Valizas de Q4 con sombrero continuo; Q5 con el inserto sin tapar a
Mauro; tarjeta de cierre con PAUSA. Sin cuadros negros, texto fantasma ni saltos raros en los 36 cortes revisados.
Ortografía de burbujas, rótulos y pantallas correcta.
